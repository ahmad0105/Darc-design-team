import { getCookie, setCookie, deleteCookie } from 'hono/cookie';

export const SESSION_COOKIE_NAME = 'darc_session';
export const HOST_SESSION_COOKIE_NAME = '__Host-darc_session';
export const CLIENT_INDICATOR_COOKIE = 'darc_logged_in';
export const WEBAUTHN_CHALLENGE_COOKIE_NAME = 'darc_webauthn_ch';
export const HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME = '__Host-darc_webauthn_ch';
export const WEBAUTHN_MFA_COOKIE_NAME = 'darc_mfa_ch';
export const HOST_WEBAUTHN_MFA_COOKIE_NAME = '__Host-darc_mfa_ch';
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

export function getActiveSessionCookieName(c) {
  return isSecureRequest(c) ? HOST_SESSION_COOKIE_NAME : SESSION_COOKIE_NAME;
}

export function getActiveWebAuthnChallengeCookieName(c) {
  return isSecureRequest(c) ? HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME : WEBAUTHN_CHALLENGE_COOKIE_NAME;
}

export function getActiveWebAuthnMfaCookieName(c) {
  return isSecureRequest(c) ? HOST_WEBAUTHN_MFA_COOKIE_NAME : WEBAUTHN_MFA_COOKIE_NAME;
}

/**
 * Sets an enterprise-grade hardened session cookie suite:
 * - __Host-darc_session on HTTPS (RFC 6265bis __Host- prefix: Secure, Path=/, NO Domain, HttpOnly, SameSite=Strict)
 * - darc_session fallback ONLY on plain-HTTP localhost dev
 * - Non-HttpOnly darc_logged_in presence indicator (never contains JWT or secrets)
 */
export function setSessionCookie(c, token, maxAgeSeconds = DEFAULT_SESSION_MAX_AGE) {
  const secure = isSecureRequest(c);

  // Dynamic domain targeting for client indicator cookie on *.darc-design.bond
  let cookieDomain = undefined;
  try {
    const host = new URL(c.req.url).hostname;
    if (host === 'darc-design.bond' || host.endsWith('.darc-design.bond')) {
      cookieDomain = '.darc-design.bond';
    }
  } catch (e) {}

  // Clean up any legacy domain-scoped and host-only darc_session cookies on HTTPS so browsers never send duplicates
  if (cookieDomain) {
    deleteCookie(c, SESSION_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: secure,
      sameSite: 'Strict',
      domain: cookieDomain
    });
  }
  if (secure) {
    deleteCookie(c, SESSION_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'Strict'
    });
  }

  // 1. Primary HttpOnly JWT session cookie (__Host- prefixed on HTTPS, Host-Only)
  const activeName = secure ? HOST_SESSION_COOKIE_NAME : SESSION_COOKIE_NAME;
  setCookie(c, activeName, token, {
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
 * Clears all session and auth-challenge cookies definitively across both __Host- prefixed
 * and legacy cookie names, across domain-scoped and host-only scopes (RFC 6265bis).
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

  // 1. Delete legacy domain-scoped cookies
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

  // 2. Delete host-only cookies (both __Host- prefixed and legacy)
  if (secure) {
    deleteCookie(c, HOST_SESSION_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'Strict'
    });
  }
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

  // 3. Clear any active WebAuthn challenge or MFA preauth cookies
  for (const name of [HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME, WEBAUTHN_CHALLENGE_COOKIE_NAME, HOST_WEBAUTHN_MFA_COOKIE_NAME, WEBAUTHN_MFA_COOKIE_NAME]) {
    if (getCookie(c, name)) {
      deleteCookie(c, name, {
        path: '/',
        httpOnly: true,
        secure: name.startsWith('__Host-') ? true : secure,
        sameSite: 'Strict'
      });
    }
  }
}

/**
 * Retrieves the session JWT strictly from the HttpOnly session cookie.
 * Prefers __Host-darc_session with dual-read fallback to legacy darc_session during rollout.
 * Never accepts tokens from Authorization headers or query parameters.
 */
export function getSessionToken(c) {
  const hostToken = getCookie(c, HOST_SESSION_COOKIE_NAME);
  if (hostToken) return hostToken;
  const legacyToken = getCookie(c, SESSION_COOKIE_NAME);
  return legacyToken || null;
}
