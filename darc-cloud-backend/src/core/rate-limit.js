// Smart In-Memory Rate Limiter for Cloudflare Workers & Edge isolates
// Zero external dependencies, sub-millisecond execution, automatic memory cleanup.

const AUTH_MAX_ATTEMPTS = 5;
const AUTH_WINDOW_MS = 60 * 1000; // 1 minute

const MUTATION_MAX_REQUESTS = 120;
const CHUNK_MUTATION_MAX_REQUESTS = 600;
const MUTATION_WINDOW_MS = 60 * 1000; // 1 minute

export const UPLOAD_MAX_SESSIONS = 100; // Allow large CAD/PDF batch uploads for authenticated users
export const UPLOAD_ANON_MAX_SESSIONS = 5; // Strict cap for unauthenticated requests
export const UPLOAD_WINDOW_MS = 60 * 1000;

const FORGOT_PW_MAX = 4; // Max 4 password reset requests per 10 minutes per IP
const FORGOT_PW_WINDOW_MS = 10 * 60 * 1000;
const PASSKEY_OPTS_MAX = 20;
const PASSKEY_OPTS_WINDOW_MS = 60 * 1000;

// ip -> { count: number, resetAt: number }
const _authFailures = new Map();

// ip -> { count: number, resetAt: number }
const _passkeyOptsTracker = new Map();

// key -> { count: number, resetAt: number }
const _mutationTracker = new Map();

// key -> { count: number, resetAt: number }
const _chunkTracker = new Map();

// key -> { count: number, resetAt: number }
const _uploadTracker = new Map();

// ip -> { count: number, resetAt: number }
const _forgotPwTracker = new Map();
// email -> { count: number, resetAt: number }
const _forgotPwEmailTracker = new Map();
const FORGOT_PW_EMAIL_MAX = 4;
const FORGOT_PW_EMAIL_WINDOW_MS = 15 * 60 * 1000;

// email / ip -> { count: number, resetAt: number } (Adaptive Risk-Based Turnstile Escalation)
export const ACCOUNT_FALLBACK_MAX = 3;
export const IP_FALLBACK_MAX = 3;
export const ACCOUNT_FALLBACK_WINDOW_MS = 15 * 60 * 1000;
export const ACCOUNT_FALLBACK_BACKOFF_LADDER_MS = [
  30 * 1000,        // 30 seconds (نصف دقيقة)
  60 * 1000,        // 1 minute (دقيقة واحدة)
  2 * 60 * 1000,    // 2 minutes (دقيقتان)
  5 * 60 * 1000,    // 5 minutes (5 دقائق)
  15 * 60 * 1000    // 15 minutes max (الحد الأقصى 15 دقيقة)
];
const _accountFallbackFailures = new Map();
const _ipFallbackFailures = new Map();

const MAX_MAP_SIZE = 5000;

function safeSetMap(map, key, val) {
  if (map.size >= MAX_MAP_SIZE && !map.has(key)) {
    // Evict oldest 500 entries to prevent memory exhaustion (Pillar 2: Zero-Trust Resiliency)
    let evicted = 0;
    for (const k of map.keys()) {
      map.delete(k);
      evicted++;
      if (evicted >= 500) break;
    }
  }
  map.set(key, val);
}

// Periodic cleanup to avoid memory leaks in long-lived isolates
let _lastCleanup = Date.now();
function maybeCleanup() {
  const now = Date.now();
  if (now - _lastCleanup < 60000) return;
  _lastCleanup = now;

  for (const [ip, item] of _authFailures.entries()) {
    if (now > item.resetAt) _authFailures.delete(ip);
  }
  for (const [ip, item] of _passkeyOptsTracker.entries()) {
    if (now > item.resetAt) _passkeyOptsTracker.delete(ip);
  }
  for (const [key, item] of _mutationTracker.entries()) {
    if (now > item.resetAt) _mutationTracker.delete(key);
  }
  for (const [key, item] of _chunkTracker.entries()) {
    if (now > item.resetAt) _chunkTracker.delete(key);
  }
  for (const [key, item] of _uploadTracker.entries()) {
    if (now > item.resetAt) _uploadTracker.delete(key);
  }
  for (const [key, item] of _forgotPwTracker.entries()) {
    if (now > item.resetAt) _forgotPwTracker.delete(key);
  }
  for (const [key, item] of _forgotPwEmailTracker.entries()) {
    if (now > item.resetAt) _forgotPwEmailTracker.delete(key);
  }
  const maxLadderMs = ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[ACCOUNT_FALLBACK_BACKOFF_LADDER_MS.length - 1];
  for (const [email, item] of _accountFallbackFailures.entries()) {
    if (now > item.resetAt + maxLadderMs) _accountFallbackFailures.delete(email);
  }
  for (const [ip, item] of _ipFallbackFailures.entries()) {
    if (now > item.resetAt + maxLadderMs) _ipFallbackFailures.delete(ip);
  }
}

export function getClientIp(c) {
  const cfIp = c.req.header('cf-connecting-ip');
  if (cfIp) {
    return cfIp.trim();
  }
  // In production behind Cloudflare, never trust spoofable X-Forwarded-For / X-Real-IP headers (B9)
  if (c.env?.ENVIRONMENT === 'production' || c.env?.NODE_ENV === 'production') {
    return 'unknown';
  }
  const xff = c.req.header('x-forwarded-for');
  if (xff) {
    return xff.split(',')[0].trim();
  }
  return c.req.header('x-real-ip') || '127.0.0.1';
}

/**
 * Expands compressed IPv6 addresses (handling :: shorthand) into 8 canonical 4-hex-digit hextets.
 */
export function expandIpv6(ip) {
  if (!ip || typeof ip !== 'string' || !ip.includes(':')) return ip || '';
  const clean = ip.trim().toLowerCase().split('%')[0];
  const halves = clean.split('::');
  if (halves.length > 2) return clean;
  const left = halves[0] ? halves[0].split(':').filter(Boolean) : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':').filter(Boolean) : [];
  const missing = 8 - (left.length + right.length);
  if (missing < 0) return clean;
  const full = halves.length === 2
    ? [...left, ...Array(missing).fill('0'), ...right]
    : left;
  if (full.length !== 8) return clean;
  return full.map((h) => h.padStart(4, '0')).join(':');
}

/**
 * Normalizes IP addresses for rate limiting:
 * Expands compressed IPv6 and groups into exact /64 subnets to prevent rotating interface ID attacks.
 */
export function getIpRateLimitKey(ip) {
  if (!ip) return '127.0.0.1';
  if (ip.includes(':')) {
    const expanded = expandIpv6(ip);
    const parts = expanded.split(':');
    if (parts.length === 8) {
      return parts.slice(0, 4).join(':') + '::/64';
    }
    return parts.slice(0, 4).join(':') + '::/64';
  }
  return ip;
}

/**
 * Per-email rate limit guard for /forgot-password (prevents distributed IP email bombing).
 */
export function isForgotPasswordEmailRateLimited(email) {
  const clean = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!clean) return false;
  maybeCleanup();
  const now = Date.now();
  const entry = _forgotPwEmailTracker.get(clean);
  if (entry && now < entry.resetAt && entry.count >= FORGOT_PW_EMAIL_MAX) {
    return true;
  }
  if (!entry || now >= entry.resetAt) {
    safeSetMap(_forgotPwEmailTracker, clean, { count: 1, resetAt: now + FORGOT_PW_EMAIL_WINDOW_MS });
  } else {
    entry.count += 1;
  }
  return false;
}

/**
 * Multi-Isolate Cloudflare Edge Cache Helpers
 * Enables fast cross-isolate rate limiting across edge workers in the same datacenter.
 */
async function isEdgeCacheBlocked(key) {
  try {
    const edgeCaches = typeof globalThis !== 'undefined' ? globalThis.caches : (typeof caches !== 'undefined' ? caches : null);
    if (edgeCaches && edgeCaches.default) {
      const match = await edgeCaches.default.match(`https://rate-limit.internal/${encodeURIComponent(key)}`);
      return !!match;
    }
  } catch {}
  return false;
}

async function writeEdgeCacheBlock(key, ttlSeconds = 60) {
  try {
    const edgeCaches = typeof globalThis !== 'undefined' ? globalThis.caches : (typeof caches !== 'undefined' ? caches : null);
    if (edgeCaches && edgeCaches.default) {
      const resp = new Response('blocked', {
        headers: { 'Cache-Control': `public, max-age=${ttlSeconds}` }
      });
      await edgeCaches.default.put(`https://rate-limit.internal/${encodeURIComponent(key)}`, resp);
    }
  } catch {}
}

/**
 * Checks if the IP has exceeded allowed failed login attempts.
 */
export function authRateLimiter() {
  return async (c, next) => {
    if (c.req.method === 'OPTIONS') return next();
    maybeCleanup();

    const rawIp = getClientIp(c);
    const ip = getIpRateLimitKey(rawIp);
    const now = Date.now();

    // Check Cloudflare Edge Cache block first (multi-isolate sync)
    const edgeBlocked = await isEdgeCacheBlocked(ip);
    const entry = _authFailures.get(ip);

    if (edgeBlocked || (entry && now < entry.resetAt && entry.count >= AUTH_MAX_ATTEMPTS)) {
      const retryAfterSeconds = Math.max(1, entry ? Math.ceil((entry.resetAt - now) / 1000) : 60);
      return c.json(
        {
          error: 'تم تجاوز الحد المسموح من المحاولات الخاطئة. يرجى الانتظار دقيقة قبل المحاولة مجدداً.',
          retryAfter: retryAfterSeconds
        },
        429,
        {
          'Retry-After': String(retryAfterSeconds),
          'X-RateLimit-Limit': String(AUTH_MAX_ATTEMPTS),
          'X-RateLimit-Remaining': '0'
        }
      );
    }

    await next();
  };
}

/**
 * Dedicated Rate Limiter for Password Reset Requests (CWE-770 / Email Flood Shield)
 * Limits password reset requests to at most 4 per 10 minutes per IP.
 */
export function forgotPasswordRateLimiter() {
  return async (c, next) => {
    if (c.req.method === 'OPTIONS') return next();
    maybeCleanup();

    const rawIp = getClientIp(c);
    const ip = getIpRateLimitKey(rawIp);
    const now = Date.now();

    const entry = _forgotPwTracker.get(ip);
    if (entry && now < entry.resetAt && entry.count >= FORGOT_PW_MAX) {
      const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      return c.json(
        {
          error: 'تم تجاوز الحد المسموح لطلبات استعادة كلمة المرور. يرجى الانتظار بضع دقائق قبل المحاولة مجدداً.',
          retryAfter: retryAfterSeconds
        },
        429,
        {
          'Retry-After': String(retryAfterSeconds),
          'X-RateLimit-Limit': String(FORGOT_PW_MAX),
          'X-RateLimit-Remaining': '0'
        }
      );
    }

    if (!entry || now >= entry.resetAt) {
      safeSetMap(_forgotPwTracker, ip, { count: 1, resetAt: now + FORGOT_PW_WINDOW_MS });
    } else {
      entry.count += 1;
    }

    await next();
  };
}

/**
 * Rate Limiter for WebAuthn / Passkey challenge options endpoint (20/min per IP)
 * to prevent challenge generation floods before /verify is even invoked.
 */
export function passkeyOptionsRateLimiter(maxPerMin = PASSKEY_OPTS_MAX) {
  return async (c, next) => {
    if (c.req.method === 'OPTIONS') return next();
    maybeCleanup();

    const ip = getIpRateLimitKey(getClientIp(c));
    const now = Date.now();
    const entry = _passkeyOptsTracker.get(ip);

    if (entry && now < entry.resetAt && entry.count >= maxPerMin) {
      const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      return c.json(
        {
          error: 'تم تجاوز الحد المسموح لطلبات تهيئة Passkey. يرجى الانتظار دقيقة قبل المحاولة مجدداً.',
          retryAfter: retryAfterSeconds
        },
        429,
        {
          'Retry-After': String(retryAfterSeconds),
          'X-RateLimit-Limit': String(maxPerMin),
          'X-RateLimit-Remaining': '0'
        }
      );
    }

    if (!entry || now >= entry.resetAt) {
      safeSetMap(_passkeyOptsTracker, ip, { count: 1, resetAt: now + PASSKEY_OPTS_WINDOW_MS });
    } else {
      entry.count += 1;
    }

    await next();
  };
}

/**
 * Record a failed authentication attempt for this IP.
 */
export function recordAuthFailure(rawIp) {
  const ip = getIpRateLimitKey(rawIp);
  const now = Date.now();
  const entry = _authFailures.get(ip);

  if (!entry || now >= entry.resetAt) {
    safeSetMap(_authFailures, ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
  } else {
    entry.count += 1;
    if (entry.count >= AUTH_MAX_ATTEMPTS) {
      writeEdgeCacheBlock(ip, 60).catch(() => {});
    }
  }
}

/**
 * Clear failure counter upon successful login.
 */
export function clearAuthFailure(rawIp) {
  const ip = getIpRateLimitKey(rawIp);
  _authFailures.delete(ip);
  const edgeCaches = typeof globalThis !== 'undefined' ? globalThis.caches : (typeof caches !== 'undefined' ? caches : null);
  if (edgeCaches && edgeCaches.default) {
    edgeCaches.default.delete(`https://rate-limit.internal/${encodeURIComponent(ip)}`).catch(() => {});
  }
}

/**
 * Checks if Turnstile verification is mandatory for this specific account.
 * Escalates to mandatory Turnstile only if account experienced repeated failures without Turnstile.
 * Prevents distributed botnet credential stuffing without locking out the real user!
 */
export function isTurnstileMandatoryForAccount(rawEmail) {
  if (!rawEmail) return false;
  const email = String(rawEmail).trim().toLowerCase();
  const now = Date.now();
  const entry = _accountFallbackFailures.get(email);
  if (entry && entry.count >= ACCOUNT_FALLBACK_MAX && now < entry.resetAt) {
    return true;
  }
  return false;
}

/**
 * Returns remaining seconds of the progressive cooldown for an account.
 */
export function getAccountAuthLockRemainingSeconds(rawEmail) {
  if (!rawEmail) return 0;
  const email = String(rawEmail).trim().toLowerCase();
  const now = Date.now();
  const entry = _accountFallbackFailures.get(email);
  if (entry && entry.count >= ACCOUNT_FALLBACK_MAX && now < entry.resetAt) {
    return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  }
  return 0;
}

/**
 * Record a failed authentication attempt for an account under fallback/no-turnstile mode.
 * Employs progressive ladder: 30s -> 60s -> 120s -> 300s -> 900s (15 min).
 */
export function recordAccountAuthFailure(rawEmail, isFallback = false) {
  if (!rawEmail || !isFallback) return;
  const email = String(rawEmail).trim().toLowerCase();
  const now = Date.now();
  const maxLadderMs = ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[ACCOUNT_FALLBACK_BACKOFF_LADDER_MS.length - 1];
  let entry = _accountFallbackFailures.get(email);

  if (!entry) {
    entry = { count: 1, resetAt: now + ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[0] };
    safeSetMap(_accountFallbackFailures, email, entry);
  } else {
    // If the window has expired beyond cooldown + max cooldown grace period, start over
    if (now > entry.resetAt + maxLadderMs) {
      entry.count = 1;
      entry.resetAt = now + ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[0];
    } else {
      entry.count += 1;
    }

    if (entry.count >= ACCOUNT_FALLBACK_MAX) {
      const ladderIndex = Math.min(
        entry.count - ACCOUNT_FALLBACK_MAX,
        ACCOUNT_FALLBACK_BACKOFF_LADDER_MS.length - 1
      );
      const cooldownMs = ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[ladderIndex];
      entry.resetAt = now + cooldownMs;
    }
  }
}

/**
 * Clears account fallback failure counter upon successful login.
 */
export function clearAccountAuthFailure(rawEmail) {
  if (!rawEmail) return;
  const email = String(rawEmail).trim().toLowerCase();
  _accountFallbackFailures.delete(email);
}

/**
 * IP-scoped adaptive fallback escalation (prevents distributed Password Spraying
 * across multiple employee emails from the same IP/subnet without Turnstile).
 */
export function isTurnstileMandatoryForIp(rawIp) {
  if (!rawIp) return false;
  const ip = getIpRateLimitKey(rawIp);
  const now = Date.now();
  const entry = _ipFallbackFailures.get(ip);
  if (entry && entry.count >= IP_FALLBACK_MAX && now < entry.resetAt) {
    return true;
  }
  return false;
}

export function getIpFallbackLockRemainingSeconds(rawIp) {
  if (!rawIp) return 0;
  const ip = getIpRateLimitKey(rawIp);
  const now = Date.now();
  const entry = _ipFallbackFailures.get(ip);
  if (entry && entry.count >= IP_FALLBACK_MAX && now < entry.resetAt) {
    return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  }
  return 0;
}

export function recordIpFallbackFailure(rawIp, isFallback = false) {
  if (!rawIp || !isFallback) return;
  const ip = getIpRateLimitKey(rawIp);
  const now = Date.now();
  const maxLadderMs = ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[ACCOUNT_FALLBACK_BACKOFF_LADDER_MS.length - 1];
  let entry = _ipFallbackFailures.get(ip);

  if (!entry) {
    entry = { count: 1, resetAt: now + ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[0] };
    safeSetMap(_ipFallbackFailures, ip, entry);
  } else {
    if (now > entry.resetAt + maxLadderMs) {
      entry.count = 1;
      entry.resetAt = now + ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[0];
    } else {
      entry.count += 1;
    }

    if (entry.count >= IP_FALLBACK_MAX) {
      const ladderIndex = Math.min(
        entry.count - IP_FALLBACK_MAX,
        ACCOUNT_FALLBACK_BACKOFF_LADDER_MS.length - 1
      );
      entry.resetAt = now + ACCOUNT_FALLBACK_BACKOFF_LADDER_MS[ladderIndex];
    }
  }
}

export function clearIpFallbackFailure(rawIp) {
  if (!rawIp) return;
  const ip = getIpRateLimitKey(rawIp);
  _ipFallbackFailures.delete(ip);
}

/**
 * Rate limiter for mutations (POST, PATCH, PUT, DELETE) to protect against DoS/spam.
 */
export function mutationRateLimiter() {
  return async (c, next) => {
    if (c.req.method === 'OPTIONS' || c.req.method === 'GET' || c.req.method === 'HEAD') {
      return next();
    }

    maybeCleanup();

    const userId = c.get('userId');
    const rawIp = getClientIp(c);
    const ip = getIpRateLimitKey(rawIp);
    const key = userId ? `u:${userId}` : `ip:${ip}`;
    const now = Date.now();

    const isChunkUpload = c.req.method === 'PUT' && c.req.path === '/api/documents/chunk';
    const tracker = isChunkUpload ? _chunkTracker : _mutationTracker;
    const limit = isChunkUpload ? CHUNK_MUTATION_MAX_REQUESTS : MUTATION_MAX_REQUESTS;

    let entry = tracker.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 1, resetAt: now + MUTATION_WINDOW_MS };
      safeSetMap(tracker, key, entry);
    } else {
      entry.count += 1;
    }

    if (entry.count > limit) {
      const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      return c.json(
        { error: 'تم إرسال عدد كبير من الطلبات في وقت قصير. يرجى الانتظار بضع ثوانٍ.', retryAfter: retryAfterSeconds },
        429,
        {
          'Retry-After': String(retryAfterSeconds),
          'X-RateLimit-Limit': String(limit),
          'X-RateLimit-Remaining': '0'
        }
      );
    }

    await next();
  };
}

/**
 * Dedicated Rate Limiter for Large File Upload Sessions.
 * 35 sessions/min for authenticated users; strictly capped at 5 for unauthenticated.
 */
export function uploadRateLimiter(maxUploads = UPLOAD_MAX_SESSIONS, windowMs = UPLOAD_WINDOW_MS) {
  return async (c, next) => {
    if (c.req.method === 'OPTIONS') return next();
    maybeCleanup();

    const userId = c.get('userId');
    const effectiveLimit = userId ? maxUploads : Math.min(maxUploads, UPLOAD_ANON_MAX_SESSIONS);
    const rawIp = getClientIp(c);
    const key = userId ? `u:${userId}` : `ip:${getIpRateLimitKey(rawIp)}`;
    const now = Date.now();

    // Check Cloudflare Edge Cache block first (multi-isolate sync)
    const edgeKey = `upload:${key}`;
    const edgeBlocked = await isEdgeCacheBlocked(edgeKey);

    let entry = _uploadTracker.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 1, resetAt: now + windowMs };
      safeSetMap(_uploadTracker, key, entry);
    } else {
      entry.count += 1;
    }

    if (edgeBlocked || entry.count > effectiveLimit) {
      const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      if (!edgeBlocked) {
        writeEdgeCacheBlock(edgeKey, retryAfterSeconds).catch(() => {});
      }
      return c.json(
        {
          error: `تم تجاوز الحد المسموح لعمليات الرفع (${effectiveLimit} جلسات في الدقيقة). يرجى الانتظار ${retryAfterSeconds} ثانية.`,
          code: 'UPLOAD_RATE_LIMITED',
          retryAfter: retryAfterSeconds
        },
        429,
        {
          'Retry-After': String(retryAfterSeconds),
          'X-RateLimit-Limit': String(effectiveLimit),
          'X-RateLimit-Remaining': '0'
        }
      );
    }

    await next();
  };
}
