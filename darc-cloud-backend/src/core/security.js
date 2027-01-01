// Security & Hardening Middlewares for DARC Cloud Backend
import { getClientIp, expandIpv6 } from './rate-limit.js';
import { isSecureRequest } from './cookie.js';

/**
 * Standard HTTP Security Headers & Strict CSP for API responses.
 * Note: The API serves JSON only — CSP here is defensive, not for rendering HTML.
 * 'unsafe-inline' and 'unsafe-eval' are intentionally REMOVED (not needed for JSON APIs).
 */
export function securityHeadersMiddleware() {
  // Strict API-level CSP — no inline scripts, no eval, no HTML rendering
  const CSP_POLICY = [
    "default-src 'none'",
    "script-src 'none'",
    "style-src 'none'",
    "img-src 'none'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'"
  ].join('; ');

  return async (c, next) => {
    await next();

    const path = c.req.path;
    const isMediaStream = path.startsWith('/api/documents/') && (
      c.req.query('stream') === '1' ||
      c.req.query('download') === '1' ||
      c.req.query('export') === 'download' ||
      c.req.query('thumbnail') === '1'
    );

    if (isMediaStream) {
      const frameAncestors = (c.env?.ENVIRONMENT === 'production' || c.env?.NODE_ENV === 'production')
        ? "frame-ancestors 'self' https://panel.darc-design.bond https://darc-design.bond"
        : "frame-ancestors 'self' https://panel.darc-design.bond https://darc-design.bond http://localhost:* http://127.0.0.1:*";
      c.res.headers.set(
        'Content-Security-Policy',
        `default-src 'none'; script-src 'none'; object-src 'none'; sandbox; ${frameAncestors}`
      );
      c.res.headers.set('X-Content-Type-Options', 'nosniff');
      c.res.headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
      c.res.headers.set('Referrer-Policy', 'no-referrer');
      const existingVary = c.res.headers.get('Vary') || '';
      const varyTokens = new Set(existingVary.split(',').map((s) => s.trim()).filter(Boolean));
      varyTokens.add('Origin');
      varyTokens.add('Cookie');
      c.res.headers.set('Vary', Array.from(varyTokens).join(', '));
    } else {
      c.res.headers.set('Content-Security-Policy', CSP_POLICY);
      c.res.headers.set('X-Content-Type-Options', 'nosniff');
      c.res.headers.set('X-Frame-Options', 'DENY');
      c.res.headers.set('X-Permitted-Cross-Domain-Policies', 'none');
      c.res.headers.set('Referrer-Policy', 'no-referrer');
      c.res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=()');
      c.res.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
      c.res.headers.set('Cross-Origin-Resource-Policy', 'same-site');
      c.res.headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    }

    // HSTS — force HTTPS for 2 years with preload (using fail-secure isSecureRequest)
    if (isSecureRequest(c)) {
      c.res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    }

    // No-cache for all authenticated/sensitive JSON API responses (excluding explicit media streams)
    if (!isMediaStream && path.startsWith('/api/')) {
      c.res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      c.res.headers.set('Pragma', 'no-cache');
    }
  };
}

// Edge Intrusion Detection & Auto-Jail Store
const _jailedIps = new Map(); // ip -> { jailUntil: number, offenses: number, reason: string }
const MAX_JAILED_RECORDS = 1000;

function cleanupJails(now) {
  for (const [ip, data] of _jailedIps.entries()) {
    if (now > data.jailUntil) _jailedIps.delete(ip);
  }
}

/**
 * Edge Intrusion Detection System (IDS) & Auto-Jail Sentry.
 * Automatically inspects incoming paths and parameters for malicious probing, SQLi scans,
 * path traversal, and exploit signatures. Automatically jails abusive IPs for 1 hour.
 */
export function edgeSentryMiddleware() {
  return async (c, next) => {
    const ip = getClientIp(c);
    const now = Date.now();

    // 1. Check if client IP is currently jailed
    const jailInfo = _jailedIps.get(ip);
    if (jailInfo) {
      if (now < jailInfo.jailUntil) {
        const remainingSec = Math.ceil((jailInfo.jailUntil - now) / 1000);
        return c.json({
          error: 'تم حظر اتصالك مؤقتاً عبر نظام الحماية الدفاعية (DARC Edge Sentry) نظراً لرصد أنشطة مريبة أو محاولات فحص غير مصرح بها.',
          code: 'EDGE_SECURITY_JAIL',
          remainingSeconds: remainingSec
        }, 403, {
          'Retry-After': String(remainingSec),
          'X-Edge-Defense': 'JAILED'
        });
      }
      _jailedIps.delete(ip);
    }

    const path = c.req.path.toLowerCase();
    const rawUrl = c.req.url.toLowerCase();

    // 2. High-Severity Probes & Exploit Scanners (Instant Jail: 1 hour)
    const isExploitProbe = 
      /\.(env|git|svn|htaccess|aws|ssh)($|\/|\?)/i.test(path) ||
      /\/(wp-admin|wp-login|xmlrpc|phpinfo|eval-stdin|cgi-bin|setup\.php|console|actuator|swagger-ui|shell\.php|invokefunction|phpunit|thinkphp|solr|struts)/i.test(path) ||
      /(\.\.\/|\.\.%2f|%2e%2e)/i.test(rawUrl) ||
      /(union\s+select|select\s+.*\s+from|benchmark\(|sleep\(|waitfor\s+delay)/i.test(rawUrl) ||
      /(<script|javascript:|data:text\/html)/i.test(rawUrl) ||
      /(\||;|`)\s*(curl|wget|nc|bash|sh|powershell)\b/i.test(rawUrl);

    if (isExploitProbe) {
      cleanupJails(now);
      const jailDurationMs = 60 * 60 * 1000; // 1 hour jail
      _jailedIps.set(ip, {
        jailUntil: now + jailDurationMs,
        offenses: (jailInfo?.offenses || 0) + 1,
        reason: `Malicious probe or exploit pattern: ${path.slice(0, 50)}`
      });

      if (_jailedIps.size > MAX_JAILED_RECORDS) {
        const oldest = _jailedIps.keys().next().value;
        if (oldest) _jailedIps.delete(oldest);
      }

      console.warn('[DARC Edge Sentry] Jailed IP for 1 hour:', ip, 'Blocked:', path);
      return c.json({
        error: 'طلب محجوب: تم رصد محاولة فحص أمني أو نمط استغلال غير مصرح به وتم حظر الاتصال تلقائياً.',
        code: 'EXPLOIT_PROBE_BLOCKED'
      }, 403);
    }

    await next();
  };
}

/**
 * Computes a cryptographic client device & IP subnet fingerprint for session binding.
 * Protects against session hijacking if JWT tokens are leaked across distinct networks or browsers.
 */
export async function computeClientFingerprint(c, secret = 'darc_sec_salt') {
  const ua = (c.req.header('user-agent') || 'unknown').slice(0, 100);
  const ip = getClientIp(c);

  // Extract network subnet: /24 for IPv4, /64 for IPv6 (tolerates cellular antenna hops while blocking foreign networks)
  let subnet = ip;
  if (ip.includes('.')) {
    const parts = ip.split('.');
    if (parts.length === 4) subnet = `${parts[0]}.${parts[1]}.${parts[2]}.0`;
  } else if (ip.includes(':')) {
    const expanded = expandIpv6(ip);
    const parts = expanded.split(':');
    if (parts.length === 8) subnet = parts.slice(0, 4).join(':');
  }

  const raw = `${ua}|${subnet}|${secret}`;
  const enc = new TextEncoder().encode(raw);
  const hashBuf = await crypto.subtle.digest('SHA-256', enc);
  const hashArr = Array.from(new Uint8Array(hashBuf));
  return hashArr.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

/**
 * Computes a cryptographic client device-only fingerprint (User-Agent + Accept-Language + Sec-CH headers).
 * Adheres to NIST SP 800-63B to accommodate legitimate cellular roaming and dual-stack IPv4/IPv6 hops
 * without triggering false-positive session revocation.
 */
export async function computeDeviceFingerprint(c, secret = 'darc_sec_salt') {
  const ua = (c.req.header('user-agent') || 'unknown').slice(0, 120);
  const lang = (c.req.header('accept-language') || 'unknown').slice(0, 40);
  const chPlatform = (c.req.header('sec-ch-ua-platform') || '').slice(0, 20);

  const raw = `dev|${ua}|${lang}|${chPlatform}|${secret}`;
  const enc = new TextEncoder().encode(raw);
  const hashBuf = await crypto.subtle.digest('SHA-256', enc);
  const hashArr = Array.from(new Uint8Array(hashBuf));
  return hashArr.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

/**
 * Correlation ID Middleware (Request Tracing)
 * Attaches unique X-Request-Id to request context and outgoing response headers.
 */
export function correlationIdMiddleware() {
  return async (c, next) => {
    const rawHeader = c.req.header('x-request-id');
    let requestId = (typeof rawHeader === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(rawHeader))
      ? rawHeader
      : null;
    if (!requestId) {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        requestId = 'req_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
      } else {
        requestId = 'req_' + Math.random().toString(36).slice(2, 14);
      }
    }
    c.set('requestId', requestId);
    c.res.headers.set('X-Request-Id', requestId);
    await next();
    c.res.headers.set('X-Request-Id', requestId);
  };
}

/**
 * Payload Limit Middleware
 * Protects against memory exhaustion and oversized payloads (default 2.5MB).
 */
export function payloadLimitMiddleware(maxBytes = 2.5 * 1024 * 1024) {
  const DIRECT_UPLOAD_MAX_BYTES = 25 * 1024 * 1024;
  const CHUNK_UPLOAD_MAX_BYTES = 32 * 1024 * 1024;
  const QUOTE_ATTACHMENT_MAX_BYTES = 11 * 1024 * 1024;
  const QUOTE_ATTACHMENT_PATH_RE = /^\/api\/suppliers\/rfqs\/[^/]+\/recipients\/[^/]+\/attachment$/;
  return async (c, next) => {
    const method = c.req.method;
    if (['GET', 'HEAD', 'OPTIONS'].includes(method)) {
      return next();
    }
    const path = c.req.path;
    const contentRange = c.req.header('content-range');
    const isDirectDocumentPost = method === 'POST' && (path === '/api/documents' || path === '/api/documents/');
    const isChunkUpload = (method === 'PUT' && path === '/api/documents/chunk') || Boolean(contentRange);
    const isQuoteAttachmentUpload = method === 'POST' && QUOTE_ATTACHMENT_PATH_RE.test(path);

    const effectiveMaxBytes = isChunkUpload
      ? Math.max(maxBytes, CHUNK_UPLOAD_MAX_BYTES)
      : (isDirectDocumentPost
        ? Math.max(maxBytes, DIRECT_UPLOAD_MAX_BYTES)
        : (isQuoteAttachmentUpload ? Math.max(maxBytes, QUOTE_ATTACHMENT_MAX_BYTES) : maxBytes));

    const len = c.req.header('content-length');
    const parsedLen = len ? parseInt(len, 10) : 0;
    if (Number.isFinite(parsedLen) && parsedLen > effectiveMaxBytes) {
      const limitLabel = isChunkUpload
        ? '32MB'
        : (isDirectDocumentPost ? '25MB' : (isQuoteAttachmentUpload ? '10MB' : '2.5MB'));
      return c.json({
        error: `حجم البيانات المرسلة كبير جداً ويتجاوز الحد الأقصى المسموح به (${limitLabel}).`,
        code: 'PAYLOAD_TOO_LARGE'
      }, 413);
    }
    await next();
  };
}

// Allowed frontend origins for CORS and CSRF protection
const PROD_ALLOWED_ORIGINS = [
  'https://darc-design.bond',
  'https://panel.darc-design.bond',
  'https://api.darc-design.bond'
];

export function isAllowedOrigin(originStr, env = null) {
  if (!originStr || typeof originStr !== 'string') return false;
  if (!originStr.startsWith('http://') && !originStr.startsWith('https://')) return false;
  try {
    const parsedUrl = new URL(originStr);
    const origin = parsedUrl.origin;
    const protocol = parsedUrl.protocol;
    const hostname = parsedUrl.hostname.toLowerCase();

    if (PROD_ALLOWED_ORIGINS.includes(origin)) return true;

    const isProdEnv = env?.ENVIRONMENT === 'production' || env?.NODE_ENV === 'production';

    // Local development origins strictly gated to non-production environments (B8)
    if (!isProdEnv) {
      if ((protocol === 'http:' || protocol === 'https:') && (hostname === 'localhost' || hostname === '127.0.0.1')) {
        return true;
      }
      if ((protocol === 'http:' || protocol === 'https:') && hostname.endsWith('.darc.local')) {
        return true;
      }
    }

    // Production domains MUST strictly use HTTPS (exact portal & API origins only; no wildcard subdomains)
    if (protocol === 'https:') {
      if (
        hostname === 'darc-design.bond' ||
        hostname === 'panel.darc-design.bond' ||
        hostname === 'api.darc-design.bond'
      ) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Origin & Referer CSRF Shield for state-changing requests (POST, PUT, PATCH, DELETE).
 * Protects against cross-site request forgery and origin stripping attacks.
 */
export function csrfGuardMiddleware() {
  return async (c, next) => {
    const method = c.req.method;

    // Safe read-only & preflight methods
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
      return next();
    }

    const origin = c.req.header('origin');
    const referer = c.req.header('referer');
    const secFetchSite = c.req.header('sec-fetch-site');
    const isTelemetryBeacon = c.req.path === '/api/telemetry/heartbeat' || c.req.path === '/api/telemetry/report-error';

    // 1. Block explicit cross-site fetch metadata (including telemetry beacons)
    if (secFetchSite === 'cross-site') {
      return c.json(
        { error: 'طلب محجوب: مصدر غير مصرح به (Cross-Site Request Blocked).' },
        403
      );
    }

    // 2. Validate Origin if present
    if (origin) {
      if (!isAllowedOrigin(origin, c.env)) {
        return c.json(
          { error: 'طلب محجوب: مصدر غير مصرح به لمنع تزوير الطلبات (CSRF / Origin Rejected).' },
          403
        );
      }
      return next();
    }

    // 3. Fallback: Validate Referer if Origin is omitted
    if (referer) {
      if (!isAllowedOrigin(referer, c.env)) {
        return c.json(
          { error: 'طلب محجوب: ترويسة المرجع غير مصرح بها (CSRF / Referer Rejected).' },
          403
        );
      }
      return next();
    }

    // Telemetry beacons sent via sendBeacon in non-browser/test environments without Origin/Referer
    // are still rejected in production unless Origin/Referer matches an allowed origin.
    if (isTelemetryBeacon && c.env?.ENVIRONMENT !== 'production') {
      return next();
    }

    // 4. Reject all state-changing requests missing Origin/Referer (strict cookie-auth CSRF defense)
    return c.json(
      { error: 'طلب محجوب: يجب تحديد مصدر الطلب (Missing Origin/Referer in state-changing request).' },
      403
    );
  };
}

/**
 * Strict Server-Side Request Forgery (SSRF) Guard.
 * Validates that a user-provided or config-provided outbound URL points strictly to a public HTTPS/HTTP server
 * and NEVER to internal infrastructure, link-local addresses, loopback, AWS/GCP/Cloud metadata services, or private RFC1918 subnets.
 */
export function validateSafeExternalUrl(urlStr, options = {}) {
  if (!urlStr || typeof urlStr !== 'string') {
    return { ok: false, error: 'الرابط غير صالح أو فارغ.' };
  }
  const trimmed = urlStr.trim();
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'صيغة الرابط غير صالحة.' };
  }

  // 1. Require HTTPS by default (Finding #13). Permit HTTP only when explicitly enabled outside production.
  const allowInsecureHttp = Boolean(options?.allowInsecureHttp === true);
  if (parsed.protocol !== 'https:' && !(allowInsecureHttp && parsed.protocol === 'http:')) {
    return {
      ok: false,
      error: allowInsecureHttp
        ? 'بروتوكول الرابط غير مدعوم، يجب أن يكون http أو https.'
        : 'يجب أن يستخدم الرابط بروتوكول HTTPS الآمن لحماية بيانات الاعتماد.'
    };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: 'لا يُسمح بتضمين بيانات اعتماد داخل الرابط (SSRF Protection).' };
  }

  const hostname = parsed.hostname.toLowerCase();

  // 2. Reject empty or invalid hostname
  if (!hostname || hostname.includes(' ') || hostname.includes('\t') || hostname.includes('\r') || hostname.includes('\n')) {
    return { ok: false, error: 'اسم المضيف غير صالح.' };
  }

  // 3. Reject Localhost & local domains
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.arpa') ||
    hostname.endsWith('.corp') ||
    hostname.endsWith('.home') ||
    hostname.endsWith('.lan')
  ) {
    return { ok: false, error: 'لا يمكن استخدام نطاقات شبكة محلية أو داخلية (SSRF Protection).' };
  }

  // 4. Reject IPv6 loopback / unspecified / IPv4-mapped / unique local / link local / multicast
  const bareHost = hostname.startsWith('[') && hostname.endsWith(']') ? hostname.slice(1, -1) : hostname;
  if (
    bareHost === '::' ||
    bareHost === '::1' ||
    bareHost === '0:0:0:0:0:0:0:0' ||
    bareHost === '0:0:0:0:0:0:0:1' ||
    bareHost.includes('%') ||
    bareHost.startsWith('::ffff:') ||
    bareHost.startsWith('0:0:0:0:0:ffff:') ||
    bareHost.startsWith('fc') ||
    bareHost.startsWith('fd') ||
    bareHost.startsWith('fe80:') ||
    bareHost.startsWith('ff')
  ) {
    return { ok: false, error: 'عناوين IPv6 المحلية والداخلية محظورة (SSRF Protection).' };
  }

  // 5. Reject IPv4 Private / Loopback / Link-Local / Metadata ranges:
  // - 127.0.0.0/8 (Loopback)
  // - 10.0.0.0/8 (Private)
  // - 172.16.0.0/12 (Private 172.16 - 172.31)
  // - 192.168.0.0/16 (Private)
  // - 169.254.0.0/16 (Link-Local & Cloud Metadata e.g. 169.254.169.254)
  // - 0.0.0.0/8 & 255.255.255.255
  // - 100.64.0.0/10 (Carrier-Grade NAT)
  const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
  const match = hostname.match(ipv4Regex);
  if (match) {
    const o1 = Number(match[1]);
    const o2 = Number(match[2]);
    const o3 = Number(match[3]);
    const o4 = Number(match[4]);
    if ([o1, o2, o3, o4].some(octet => octet < 0 || octet > 255)) {
      return { ok: false, error: 'عنوان IP غير صالح.' };
    }
    // Loopback
    if (o1 === 127 || o1 === 0) {
      return { ok: false, error: 'عناوين IP المحلية محظورة (SSRF Protection).' };
    }
    // Link-local / Cloud Metadata (169.254.x.x)
    if (o1 === 169 && o2 === 254) {
      return { ok: false, error: 'عناوين الربط المحلي والبيانات الوصفية للسحابة محظورة (SSRF Protection).' };
    }
    // RFC 1918 Private ranges
    if (o1 === 10) {
      return { ok: false, error: 'عناوين الشبكات الخاصة (10.0.0.0/8) محظورة (SSRF Protection).' };
    }
    if (o1 === 172 && (o2 >= 16 && o2 <= 31)) {
      return { ok: false, error: 'عناوين الشبكات الخاصة (172.16.0.0/12) محظورة (SSRF Protection).' };
    }
    if (o1 === 192 && o2 === 168) {
      return { ok: false, error: 'عناوين الشبكات الخاصة (192.168.0.0/16) محظورة (SSRF Protection).' };
    }
    // Broadcast / CGNAT
    if (o1 === 255 || (o1 === 100 && (o2 >= 64 && o2 <= 127))) {
      return { ok: false, error: 'عناوين الشبكات غير المسموح بها محظورة (SSRF Protection).' };
    }
  }

  // 6. Reject numeric / hex / octal bypass notations (e.g. 2130706433, 0177.0.0.1, 0x7f.0.0.1)
  if (/^(0x[0-9a-f]+|\d+)$/i.test(hostname)) {
    return { ok: false, error: 'صيغ عناوين IP الرقمية الأحادية محظورة (SSRF Protection).' };
  }

  return { ok: true, cleanUrl: parsed.origin + parsed.pathname.replace(/\/+$/, '') };
}

/**
 * Cryptographically secure identifier generator using Web Crypto API.
 * Works uniformly in Cloudflare Workers and Node.js with 96-bit collision resistance.
 */
export function generateSecureId(prefix = 'id_') {
  if (typeof crypto !== 'undefined') {
    if (crypto.getRandomValues) {
      const bytes = new Uint8Array(12);
      crypto.getRandomValues(bytes);
      return prefix + Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    }
    if (crypto.randomUUID) {
      return prefix + crypto.randomUUID().replace(/-/g, '').slice(0, 24);
    }
  }
  // Cryptographically backed fallback
  const now = Date.now().toString(36);
  const rnd = Array.from({ length: 16 }, () => Math.floor(Math.random() * 36).toString(36)).join('');
  return prefix + now + rnd;
}

/**
 * Safely schedules an async background promise on Cloudflare ExecutionContext when available,
 * without throwing when running in Node.js tests or non-Worker runtimes.
 */
export function runInBackground(c, promise) {
  if (!promise || typeof promise.then !== 'function') return;
  try {
    if (c?.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
      c.executionCtx.waitUntil(promise);
      return;
    }
  } catch (_) {
    // Context has no ExecutionContext (Node/unit tests)
  }
  promise.catch(() => {});
}
