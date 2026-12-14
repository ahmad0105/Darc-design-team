import { getCookie, setCookie, deleteCookie } from 'hono/cookie';

export const SESSION_COOKIE_NAME = 'darc_session';
export const CLIENT_INDICATOR_COOKIE = 'darc_logged_in';
export const WEBAUTHN_CHALLENGE_COOKIE_NAME = 'darc_webauthn_ch';
export const WEBAUTHN_MFA_COOKIE_NAME = 'darc_mfa_ch';
export const DEFAULT_SESSION_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

/**
 * Fail-secure HTTPS / TLS detection across Cloudflare Workers, Netlify reverse proxy, and local dev.
 * Always enforces Secure=true except on explicit plain-HTTP localhost development servers.
 */
export function isSecureRequest(c) {
  if (c.env?.NODE_ENV === 'production' || c.env?.ENVIRONMENT === 'production') return true;
  if (c.req.url?.startsWith('https://')) return true;
  if (c.req.header('x-forwarded-proto') === 'https') return true;
  if (c.req.header('cf-visitor')?.includes('"scheme":"https"')) return true;

  try {
    const url = new URL(c.req.url);
    if (url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost')) {
      return false;
    }
  } catch (e) {}

  return true;
}

/**
 * Sets an enterprise-grade hardened session cookie suite:
 * - HttpOnly darc_session: Inaccessible to JavaScript, immunizing against token theft via XSS
 * - Non-HttpOnly darc_logged_in: Light presence indicator, allows client-side zero-trust cookie deletion detection
 * - Secure: Sent exclusively over TLS (HTTPS) in production and staging environments
 * - SameSite: 'Strict': Maximum defense against cross-site request forgery (CSRF)
 * - Path: '/': Accessible across the entire workspace API
 * - MaxAge: Strict lifetime enforcement
 */
export function setSessionCookie(c, token, maxAgeSeconds = DEFAULT_SESSION_MAX_AGE) {
  const secure = isSecureRequest(c);

  // Dynamic domain targeting: when on *.darc-design.bond, bind cookie to parent domain .darc-design.bond
  let cookieDomain = undefined;
  try {
    const host = new URL(c.req.url).hostname;
    if (host === 'darc-design.bond' || host.endsWith('.darc-design.bond')) {
      cookieDomain = '.darc-design.bond';
    }
  } catch (e) {}

  // Clean up any legacy domain-scoped darc_session cookie so browsers never send duplicate cookies
  if (cookieDomain) {
    deleteCookie(c, SESSION_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: secure,
      sameSite: 'Strict',
      domain: cookieDomain
    });
  }

  // 1. Primary HttpOnly JWT session cookie (Host-Only on API origin so it is never sent to unrelated subdomains)
  setCookie(c, SESSION_COOKIE_NAME, token, {
    path: '/',
    httpOnly: true,
    secure: secure,
    sameSite: 'Strict',
    maxAge: maxAgeSeconds
  });

  // 2. Client-side presence indicator cookie (never contains JWT or sensitive data)
  setCookie(c, CLIENT_INDICATOR_COOKIE, '1', {
    path: '/',
    httpOnly: false,
    secure: secure,
    sameSite: 'Strict',
    domain: cookieDomain,
    maxAge: maxAgeSeconds
  });
}

/**
 * Clears the session cookies definitively across all browsers by precisely matching
 * the path, secure, sameSite, and httpOnly flags across both domain-scoped and host-only cookies (RFC 6265bis).
 */
export function clearSessionCookie(c) {
  const secure = isSecureRequest(c);
  let cookieDomain = undefined;
  try {
    const host = new URL(c.req.url).hostname;
    if (host === 'darc-design.bond' || host.endsWith('.darc-design.bond')) {
      cookieDomain = '.darc-design.bond';
    }
  } catch (e) {}

  // 1. Delete domain-scoped cookies
  if (cookieDomain) {
    deleteCookie(c, SESSION_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: secure,
      sameSite: 'Strict',
      domain: cookieDomain
    });
    deleteCookie(c, CLIENT_INDICATOR_COOKIE, {
      path: '/',
      httpOnly: false,
      secure: secure,
      sameSite: 'Strict',
      domain: cookieDomain
    });
  }

  // 2. Delete host-only cookies (without domain attribute)
  deleteCookie(c, SESSION_COOKIE_NAME, {
    path: '/',
    httpOnly: true,
    secure: secure,
    sameSite: 'Strict'
  });
  deleteCookie(c, CLIENT_INDICATOR_COOKIE, {
    path: '/',
    httpOnly: false,
    secure: secure,
    sameSite: 'Strict'
  });
  if (getCookie(c, WEBAUTHN_CHALLENGE_COOKIE_NAME)) {
    deleteCookie(c, WEBAUTHN_CHALLENGE_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: secure,
      sameSite: 'Strict'
    });
  }
  if (getCookie(c, WEBAUTHN_MFA_COOKIE_NAME)) {
    deleteCookie(c, WEBAUTHN_MFA_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: secure,
      sameSite: 'Strict'
    });
  }
}

/**
 * Retrieves the session JWT strictly from the HttpOnly session cookie.
 * Never accepts tokens from Authorization headers or query parameters so
 * frontend/localStorage token transport cannot resurrect or bypass cookie-only auth.
 */
export function getSessionToken(c) {
  const cookieToken = getCookie(c, SESSION_COOKIE_NAME);
  return cookieToken || null;
}
