import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { setSessionCookie, clearSessionCookie, getSessionToken } from './core/cookie.js';
import { sign, verify } from 'hono/jwt';
import crypto from 'node:crypto';

// Feature imports
import projectsApp      from './features/projects/projects.routes.js';
import tasksApp         from './features/tasks/tasks.routes.js';
import authApp          from './features/auth/auth.routes.js';
import { passkeyManageApp, passkeyLoginApp, setPasskey2faPreauthCookie } from './features/auth/passkeys.routes.js';
import usersApp         from './features/users/users.routes.js';
import rolesApp         from './features/roles/roles.routes.js';
import companyApp       from './features/company/company.routes.js';
import notificationsApp from './features/notifications/notifications.routes.js';
import documentsApp, { syncDocumentsWithDrive } from './features/documents/documents.routes.js';
import remindersApp     from './features/reminders/reminders.routes.js';
import restoreApp       from './features/trash/restore.routes.js';
import templatesApp     from './features/templates/templates.routes.js';
import trashApp, { purgeExpiredTrash } from './features/trash/trash.routes.js';
import bootstrapApp, { generateBootstrapPayloadForUser } from './features/bootstrap/bootstrap.route.js';
import auditApp         from './features/audit/audit.routes.js';
import telemetryApp     from './features/telemetry/telemetry.routes.js';
import whatsappApp      from './features/whatsapp/whatsapp.routes.js';
import vaultApp         from './features/vault/vault.routes.js';
import syncApp          from './features/sync/sync.routes.js';
import suppliersApp     from './features/suppliers/suppliers.routes.js';
import { processScheduledRfqQueue } from './features/suppliers/rfq-dispatch.service.js';
import { processWhatsAppQueue } from './features/whatsapp/whatsapp.service.js';
import { processDueReminders } from './features/reminders/reminders.service.js';
import { recordLoginDevice, updateDeviceSessionOnRefresh, maskClientIp } from './features/auth/devices.service.js';
import { recordRequestLatency, recordErrorIncident } from './features/telemetry/telemetry.service.js';
import { inferServiceFromPath } from './core/errors.js';
import { logAudit } from './core/audit.js';
import { verifyPassword, hashPassword, needsPasswordRehash, persistSessionRevocation, MAX_PASSWORD_LENGTH } from './features/auth/password.utils.js';

// Core Security, Error Resilience & Performance
import { createErrorHandler } from './core/errors.js';
import { securityHeadersMiddleware, csrfGuardMiddleware, correlationIdMiddleware, payloadLimitMiddleware, edgeSentryMiddleware, computeClientFingerprint, computeDeviceFingerprint, isAllowedOrigin, runInBackground } from './core/security.js';
import { authRateLimiter, forgotPasswordRateLimiter, passkeyOptionsRateLimiter, recordAuthFailure, clearAuthFailure, getClientIp, mutationRateLimiter, recordAccountAuthFailure, clearAccountAuthFailure, recordIpFallbackFailure, clearIpFallbackFailure } from './core/rate-limit.js';
import { getDB } from './core/db.js';
import { getUserTokenRecord, invalidateBootstrapCache, getBootstrapCache } from './core/cache.js';
import { 
  getDemoPayload, 
  resetDemoPayload,
  getDemoTrash,
  createDemoProject,
  updateDemoProject,
  deleteDemoProject,
  deleteDemoTask,
  deleteDemoDocument,
  updateDemoDocument,
  restoreDemoItem,
  purgeDemoTrashItem,
  emptyDemoTrash,
  updateDemoCompany,
  updateDemoSelfProfile,
  createDemoUser,
  updateDemoUser,
  createDemoTemplate,
  updateDemoTemplate,
  deleteDemoTemplate,
  createDemoRole,
  updateDemoRole,
  markDemoNotificationAsRead,
  markAllDemoNotificationsAsRead,
  clearReadDemoNotifications,
  deleteDemoNotification
} from './features/demo/demo.service.js';
import { toCamelCase, sanitizeUserCustomFields } from './utils/transformers.js';
export { toCamelCase };

const app = new Hono();
const _lastActiveThrottles = new Map();

// 1. Correlation ID Tracing (Assigned to all requests & responses)
app.use('*', correlationIdMiddleware());

// 1b. Real Edge Latency & Automatic 5xx Server Error Capture across all backend services
app.use('/api/*', async (c, next) => {
  const startMs = Date.now();
  await next();
  const durationMs = Date.now() - startMs;
  if (!c.get('isDemo')) {
    recordRequestLatency(durationMs);
  }
  const status = c.res?.status || 200;
  if (status >= 500 && !c.get('incidentCaptured') && c.env) {
    const pathname = c.req.path;
    const method = c.req.method;
    const service = inferServiceFromPath(pathname);
    const requestId = c.get('requestId') || c.req.header('x-request-id') || null;
    const userId = c.get('userId') || 'system_backend';
    const isDemo = Boolean(c.get('isDemo') || (userId && String(userId).startsWith('usr_demo')));
    const ip = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for')?.split(',')[0]?.trim() || '';
    const country = c.req.header('cf-ipcountry') || c.req.raw?.cf?.country || null;
    const city = c.req.header('cf-ipcity') || c.req.raw?.cf?.city || null;
    runInBackground(c, recordErrorIncident(c.env, {
      userId,
      isDemo,
      origin: 'backend_worker',
      service,
      route: pathname,
      method,
      httpStatus: status,
      endpoint: `${method} ${pathname}`,
      requestId,
      country,
      city,
      ip,
      severity: status >= 503 ? 'critical' : 'high',
      errorType: `Http${status}ServerError`,
      errorMessage: `[Server ${status}] ${method} ${pathname} failed in ${durationMs}ms`,
      currentView: pathname,
      titleAr: `خطأ خادم (${status}) في خدمة ${service}`,
      titleEn: `Server ${status} in ${service} (${method} ${pathname})`,
      breadcrumbs: [
        { time: new Date().toTimeString().split(' ')[0], category: 'http.request', message: `${method} ${pathname} -> HTTP ${status} (${durationMs}ms)` }
      ]
    }).catch(() => {}));
  }
});

// 2. Edge Intrusion Detection System (IDS) & Auto-Jail (Blocks scanners, probes & SQLi)
app.use('*', edgeSentryMiddleware());

// 3. Security Headers & Strict CSP (nosniff, DENY, HSTS, CSP)
app.use('*', securityHeadersMiddleware());

// 3. CORS Guard: Strictly allow only authorized domains (reuses env-aware isAllowedOrigin from security.js)
app.use('*', cors({
  origin: (origin, c) => {
    if (!origin) return 'https://panel.darc-design.bond';
    return isAllowedOrigin(origin, c?.env) ? origin : null;
  },
  credentials: true,
  allowMethods: ['GET', 'HEAD', 'PUT', 'POST', 'DELETE', 'PATCH', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Cache-Control', 'Pragma', 'If-None-Match', 'X-Silent', 'x-session-url', 'x-upload-token', 'content-range', 'x-doc-meta', 'X-File-Name', 'X-Request-Id', 'X-Offline-Replay', 'X-Offline-Id', 'X-Idempotency-Key', 'X-Mutation-ID', 'x-mutation-id', 'Range', 'x-darc-trace-id', 'X-Darc-Trace-Id'],
  exposeHeaders: ['ETag', 'X-Request-Id', 'Range', 'Content-Range', 'Accept-Ranges', 'Content-Length', 'Content-Disposition', 'Content-Type', 'x-darc-trace-id', 'X-Darc-Trace-Id'],
  maxAge: 86400
}));

// 4. Payload size limit guard (protects against memory exhaustion)
app.use('/api/*', payloadLimitMiddleware());

// 5. CSRF & Origin Guard for state-changing mutations
app.use('/api/*', csrfGuardMiddleware());

// Centralized Operational Error Handler (OWASP Error Shield)
app.onError(createErrorHandler());

function toSafeUser(row) {
  const { password_hash, invite_token, ...safe } = row;
  if (safe.custom_fields) {
    safe.custom_fields = sanitizeUserCustomFields(safe.custom_fields);
  }
  return toCamelCase(safe);
}

const MAX_ABSOLUTE_SESSION_SECONDS = 30 * 24 * 60 * 60; // 30-day absolute session cap
const ROLLING_SESSION_SECONDS = 7 * 24 * 60 * 60;       // 7-day rolling cookie TTL
const DUMMY_SCRYPT_HASH = '00112233445566778899aabbccddeeff:' + 'a'.repeat(128);

// Public routes
app.get('/', (c) => c.json({ status: 'success', message: 'DARC Edge API v2' }));

// Protect sensitive public auth routes against brute-force and credential stuffing
app.use('/api/auth/login', authRateLimiter());
app.use('/api/auth/passkey/login/options', passkeyOptionsRateLimiter());
app.use('/api/auth/passkey/*', authRateLimiter());
app.use('/api/auth/forgot-password', forgotPasswordRateLimiter());
app.use('/api/auth/reset-password', forgotPasswordRateLimiter());
app.use('/api/auth/activate', authRateLimiter());
app.use('/api/auth/change-password', authRateLimiter());

app.post('/api/auth/login', async (c) => {
  const ip = getClientIp(c);
  const body = await c.req.json().catch(() => ({}));
  const { email, password, turnstileToken, theme: preferredTheme, lang: preferredLang } = body;
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const cleanPassword = typeof password === 'string' ? password : '';

  // 0. Fail-closed JWT_SECRET guard (B16) & fast O(1) DoS password length bound
  if (!c.env?.JWT_SECRET || typeof c.env.JWT_SECRET !== 'string' || c.env.JWT_SECRET.length < 32) {
    return c.json({ error: 'إعدادات المصادقة غير مكتملة.' }, 500);
  }
  if (cleanPassword.length > 256) {
    return c.json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, 401);
  }

  // 1. Cloudflare Turnstile Anti-Bot Security Verification (Fail-Closed in Production - B5)
  const turnstileSecret = c.env?.TURNSTILE_SECRET_KEY;
  const isProd = c.env?.ENVIRONMENT === 'production' || c.env?.NODE_ENV === 'production';
  const isDemoUser = (cleanEmail === 'demo@darc-design.bond' || cleanEmail === 'demo@darc.local');
  const hasGenuineTurnstile = Boolean(
    typeof turnstileToken === 'string' &&
    turnstileToken.trim().length > 0 &&
    turnstileToken !== 'bypass_dev' &&
    turnstileToken !== 'fallback_client'
  );
  const isFallback = !hasGenuineTurnstile;

  if (!turnstileSecret && isProd && !isDemoUser) {
    console.error('[Security] TURNSTILE_SECRET_KEY is missing in production — failing closed.');
    return c.json({
      error: 'خدمة التحقق الأمني غير مهيأة حالياً. يرجى المحاولة لاحقاً.',
      code: 'TURNSTILE_MISCONFIGURED'
    }, 503);
  }

  if (turnstileSecret && isProd && !isDemoUser) {
    if (!hasGenuineTurnstile) {
      if (cleanEmail) recordAccountAuthFailure(cleanEmail, true);
      recordIpFallbackFailure(ip, true);
      return c.json({
        error: 'يلزم إتمام التحقق الأمني (Cloudflare Turnstile) للمتابعة.',
        code: 'TURNSTILE_CHALLENGE_REQUIRED'
      }, 403);
    }

    try {
      const verifyFormData = new FormData();
      verifyFormData.append('secret', turnstileSecret);
      verifyFormData.append('response', turnstileToken);
      if (ip && ip !== 'unknown') verifyFormData.append('remoteip', ip);

      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: verifyFormData,
        signal: AbortSignal.timeout(3500)
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        console.warn('[Turnstile] Token verification rejected:', verifyData['error-codes']);
        recordAuthFailure(ip);
        return c.json({ error: 'رمز التحقق الأمني منتهي أو غير صالح. يرجى إعادة المحاولة.' }, 403);
      }
      const allowedTurnstileHosts = new Set(['darc-design.bond', 'panel.darc-design.bond']);
      if (!verifyData.hostname || !allowedTurnstileHosts.has(String(verifyData.hostname).toLowerCase())) {
        console.warn('[Turnstile] Hostname missing or mismatch:', verifyData.hostname);
        recordAuthFailure(ip);
        return c.json({ error: 'مصدر رمز التحقق الأمني غير صالح.' }, 403);
      }
      if (verifyData.action && String(verifyData.action) !== 'login') {
        console.warn('[Turnstile] Action mismatch:', verifyData.action);
        recordAuthFailure(ip);
        return c.json({ error: 'إجراء رمز التحقق الأمني غير صالح.' }, 403);
      }
    } catch (err) {
      console.warn('[Turnstile] Verification failed (fail-closed):', err.message);
      recordAuthFailure(ip);
      return c.json({ error: 'تعذر التحقق من رمز الأمان حالياً، يرجى المحاولة مجدداً.', code: 'TURNSTILE_UNAVAILABLE' }, 503);
    }
  }

  // 2. Dedicated Isolated Demo Sandbox Login (100% Shielded from Production DB)
  if (cleanEmail === 'demo@darc-design.bond' || cleanEmail === 'demo@darc.local') {
    c.set('isDemo', true);
    if (cleanPassword === 'demo123456') {
      // D2: Never call clearAuthFailure(ip) on Demo login so Demo cannot reset shared-IP brute-force lockouts
      const demoData = getDemoPayload();
      const payload = {
        userId: 'usr_demo',
        roleId: 'admin',
        isDemo: true,
        v: 1,
        exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60
      };
      const token = await sign(payload, c.env.JWT_SECRET, 'HS256');
      setSessionCookie(c, token, 604800);
      return c.json({ ok: true, user: demoData.user, bootstrap: demoData });
    } else {
      recordAuthFailure(ip);
      return c.json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, 401);
    }
  }

  if (!cleanEmail || !cleanPassword || cleanPassword.length > MAX_PASSWORD_LENGTH) {
    recordAuthFailure(ip);
    if (cleanEmail) recordAccountAuthFailure(cleanEmail, isFallback);
    recordIpFallbackFailure(ip, isFallback);
    return c.json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, 401);
  }

  const supabase = getDB(c.env);
  if (!supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }
  const { data: users, error } = await supabase
    .from('users')
    .select('id, name, name_en, email, password_hash, status, role_id, avatar_color, token_version, custom_fields')
    .eq('email', cleanEmail)
    .limit(1);
  if (error || !users || users.length === 0) {
    // Timing oracle shield: execute full scrypt work factor even when account does not exist
    await verifyPassword(cleanPassword, DUMMY_SCRYPT_HASH);
    recordAuthFailure(ip);
    recordAccountAuthFailure(cleanEmail, isFallback);
    recordIpFallbackFailure(ip, isFallback);
    return c.json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, 401);
  }
  const user = users[0];
  // Verify password BEFORE checking status so suspended/pending status is never disclosed on wrong passwords
  const isValid = await verifyPassword(cleanPassword, user.password_hash);
  if (!isValid) {
    recordAuthFailure(ip);
    recordAccountAuthFailure(cleanEmail, isFallback);
    recordIpFallbackFailure(ip, isFallback);
    runInBackground(c, logAudit(supabase, {
      userId: user.id,
      action: 'login_failed',
      entityType: 'user',
      entityId: user.id,
      details: { maskedIp: maskClientIp(ip), ua: (c.req.header('user-agent') || '').slice(0, 120) }
    }).catch(() => {}));
    return c.json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, 401);
  }
  if (user.status !== 'active') {
    recordAuthFailure(ip);
    recordAccountAuthFailure(cleanEmail, isFallback);
    recordIpFallbackFailure(ip, isFallback);
    return c.json({ error: 'حسابك غير مفعل أو موقوف' }, 401);
  }

  // Clear failed attempts counters on successful login
  clearAuthFailure(ip);
  clearAccountAuthFailure(cleanEmail);
  clearIpFallbackFailure(ip);

  const nowIso = new Date().toISOString();
  const tokenVer = Math.max(Number(user.token_version || 1), Number(user.custom_fields?.tokenVersion || 1));
  const updatedCustomFields = {
    ...(user.custom_fields || {}),
    tokenVersion: tokenVer,
    lastLoginAt: nowIso,
    lastActiveAt: nowIso
  };
  if (preferredTheme && (preferredTheme === 'dark' || preferredTheme === 'light')) {
    updatedCustomFields.theme = preferredTheme;
  }
  if (preferredLang && (preferredLang === 'ar' || preferredLang === 'en')) {
    updatedCustomFields.lang = preferredLang;
  }

  // Enforce Passkey 2FA when enabled on admin account: issue short-lived signed preauth cookie
  if (user.custom_fields?.requirePasskey2fa === true && Array.isArray(user.custom_fields?.passkeys) && user.custom_fields.passkeys.length > 0) {
    const preauthSet = await setPasskey2faPreauthCookie(c, user.id);
    if (!preauthSet) {
      return c.json({ error: 'تعذر تهيئة جلسة التحقق الثنائي.' }, 500);
    }
    return c.json({
      ok: false,
      requiresPasskey2fa: true,
      email: user.email
    });
  }

  const clientFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
  const clientDeviceFpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
  const nowSec = Math.floor(Date.now() / 1000);
  const sid = crypto.randomUUID();
  const payload = {
    userId: user.id,
    roleId: user.role_id,
    v: tokenVer,
    jti: crypto.randomUUID(),
    sid,
    iat: nowSec,
    authTime: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    exp: nowSec + ROLLING_SESSION_SECONDS,
    absExp: nowSec + MAX_ABSOLUTE_SESSION_SECONDS
  };
  const token = await sign(payload, c.env.JWT_SECRET, 'HS256');
  setSessionCookie(c, token, ROLLING_SESSION_SECONDS);

  // Run non-critical background writes (last_login_at, audit_log, transparent scrypt N=32768 upgrade) via waitUntil
  const shouldUpgradeHash = needsPasswordRehash(user.password_hash);
  const bgTasks = async () => {
    try {
      const userUpdates = { updated_at: nowIso, custom_fields: updatedCustomFields };
      if (shouldUpgradeHash) {
        userUpdates.password_hash = await hashPassword(cleanPassword);
      }
      const upRes = await supabase.from('users').update({ ...userUpdates, last_login_at: nowIso, last_active_at: nowIso }).eq('id', user.id);
      if (upRes.error) {
        await supabase.from('users').update(userUpdates).eq('id', user.id);
      }
      await logAudit(supabase, {
        userId: user.id,
        action: 'login',
        entityType: 'user',
        entityId: user.id,
        details: { maskedIp: maskClientIp(ip), ua: (c.req.header('user-agent') || '').slice(0, 120) }
      });
      await recordLoginDevice(c, supabase, user, {
        jti: payload.jti,
        sid,
        authMethod: 'password',
        nowIso
      });
    } catch (e) {
      /* non-blocking background error */
    }
  };

  runInBackground(c, bgTasks());

  // Ultra-fast login path: serve cached bootstrap if warm (<1ms),
  // otherwise build inline with a 2.5s timeout fallback to null (eliminates extra RTT & duplicate DB storm)
  let bootstrapData = null;
  const cacheKey = `${user.id}:${user.role_id}`;
  const warmCache = getBootstrapCache(cacheKey);
  if (warmCache && warmCache.payload) {
    bootstrapData = warmCache.payload;
  } else {
    let timerId = null;
    try {
      const fresh = await Promise.race([
        generateBootstrapPayloadForUser(c.env, user.id, user.role_id),
        new Promise((_, reject) => {
          timerId = setTimeout(() => reject(new Error('login_bootstrap_timeout')), 2500);
        })
      ]);
      if (fresh?.responsePayload) {
        bootstrapData = fresh.responsePayload;
      }
    } catch (_) {
      bootstrapData = null;
    } finally {
      if (timerId !== null) clearTimeout(timerId);
    }
  }

  const safeUser = toSafeUser({ ...user, custom_fields: updatedCustomFields, last_login_at: nowIso, last_active_at: nowIso });
  if (bootstrapData && bootstrapData.user) {
    bootstrapData = { ...bootstrapData, user: { ...bootstrapData.user, ...safeUser } };
  }

  return c.json({
    ok: true,
    user: safeUser,
    bootstrap: bootstrapData
  });
});

app.post('/api/auth/logout', async (c) => {
  const token = getSessionToken(c);
  if (token && c.env?.JWT_SECRET) {
    try {
      const payload = await verify(token, c.env.JWT_SECRET, 'HS256');
      if (payload?.isDemo || payload?.userId === 'usr_demo') {
        c.set('isDemo', true);
      } else if (payload?.userId && (payload?.jti || payload?.sid)) {
        const supabase = getDB(c.env);
        // B6: Await durable revocation BEFORE responding so logout is immediately effective across isolates
        await persistSessionRevocation(supabase, {
          userId: payload.userId,
          jti: payload.jti || null,
          sid: payload.sid || null,
          exp: payload.exp
        }).catch(() => {});
        if (supabase) {
          runInBackground(c, logAudit(supabase, {
            userId: payload.userId,
            action: 'logout',
            entityType: 'user',
            entityId: payload.userId
          }).catch(() => {}));
        }
      }
    } catch (e) { /* invalid/expired token on logout */ }
  }
  clearSessionCookie(c);
  return c.json({ success: true });
});

app.get('/api/health', (c) => c.json({ ok: true, status: 'healthy', env: 'production' }));

// JWT Guard with Token Revocation Protection
app.use('/api/*', async (c, next) => {
  const publicApiPaths = [
    '/api/auth/login',
    '/api/auth/logout',
    '/api/auth/passkey/login/options',
    '/api/auth/passkey/login/verify',
    '/api/auth/forgot-password',
    '/api/auth/reset-password',
    '/api/auth/activate',
    '/api/health',
    '/api/telemetry/heartbeat',
    '/api/telemetry/report-error'
  ];
  if (publicApiPaths.includes(c.req.path)) {
    // D1 & D6: On public telemetry endpoints, verify session cookie if present so Demo sessions
    // are strictly tagged isDemo=true BEFORE the handler runs (never polluting production telemetry/audit_logs)
    if (c.req.path === '/api/telemetry/heartbeat' || c.req.path === '/api/telemetry/report-error') {
      const tok = getSessionToken(c);
      if (tok && c.env?.JWT_SECRET) {
        try {
          const p = await verify(tok, c.env.JWT_SECRET, 'HS256');
          const nowSec = Math.floor(Date.now() / 1000);
          if (p?.absExp && nowSec >= Number(p.absExp)) {
            throw new Error('absExp expired');
          }
          if (p?.isDemo || p?.userId === 'usr_demo') {
            c.set('isDemo', true);
            c.set('userId', 'usr_demo');
            c.set('roleId', 'admin');
          } else if (p?.userId) {
            c.set('userId', p.userId);
            c.set('roleId', p.roleId || 'team_member');
          }
        } catch (_) {}
      }
    }
    return next();
  }
  const token = getSessionToken(c);
  if (!token) {
    clearSessionCookie(c);
    return c.json({ error: 'غير مصرح لك بالدخول' }, 401);
  }
  let payload;
  try {
    payload = await verify(token, c.env.JWT_SECRET, 'HS256');
    if (payload.userId === 'usr_demo' || payload.isDemo) {
      c.set('userId', 'usr_demo');
      c.set('roleId', 'admin');
      c.set('isDemo', true);
      return next();
    }
    if (!payload || !payload.userId) {
      clearSessionCookie(c);
      return c.json({ error: 'الجلسة غير صالحة' }, 401);
    }
    if ((payload.iss && payload.iss !== 'darc-api') || (payload.aud && payload.aud !== 'darc-panel')) {
      clearSessionCookie(c);
      return c.json({ error: 'الجلسة غير صالحة' }, 401);
    }
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.absExp && nowSec >= Number(payload.absExp)) {
      clearSessionCookie(c);
      return c.json({ error: 'انتهت المدة القصوى للجلسة، يرجى إعادة تسجيل الدخول.' }, 401);
    }
    const supabase = getDB(c.env);
    if (!supabase) {
      return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
    }
    const userRec = await getUserTokenRecord(supabase, payload.userId);
    if (userRec.status && userRec.status !== 'active') {
      clearSessionCookie(c);
      return c.json({ error: 'تم تعطيل أو تعليق هذا الحساب، يرجى مراجعة إدارة النظام.' }, 401);
    }
    if (Number(payload.v || 0) < userRec.ver) {
      clearSessionCookie(c);
      return c.json({ error: 'تم تسجيل الخروج من هذه الجلسة، يرجى تسجيل الدخول مجدداً' }, 401);
    }
    if (payload.jti && Array.isArray(userRec.revokedJtis) && userRec.revokedJtis.some((r) => r && r.jti === payload.jti)) {
      clearSessionCookie(c);
      return c.json({ error: 'تم تسجيل الخروج من هذه الجلسة، يرجى تسجيل الدخول مجدداً' }, 401);
    }
    if (payload.sid && Array.isArray(userRec.revokedSids) && userRec.revokedSids.includes(payload.sid)) {
      clearSessionCookie(c);
      return c.json({ error: 'تم إنهاء جلسة هذا الجهاز، يرجى تسجيل الدخول مجدداً' }, 401);
    }
    // Anti-Session Hijacking: Verify cryptographic client fingerprint if bound to token
    if (payload.fpt && payload.userId !== 'usr_demo') {
      const currentFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
      if (payload.fpt !== currentFpt) {
        // Tolerant network roaming check (NIST SP 800-63B):
        // If device matches (same browser/OS/client headers), allow legitimate network hops (e.g. Wi-Fi <-> 5G / IPv4 <-> IPv6)
        let isDeviceMatch = false;
        if (payload.dfpt) {
          const currentDfpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
          isDeviceMatch = (payload.dfpt === currentDfpt);
        }
        if (!isDeviceMatch) {
          clearSessionCookie(c);
          return c.json({
            error: 'تم رصد استخدام رمز الجلسة من جهاز أو شبكة غير مصرح بها (Session Hijack Prevention). يرجى تسجيل الدخول مجدداً.',
            code: 'SESSION_FINGERPRINT_MISMATCH'
          }, 401);
        }
      }
    }
    c.set('userId', payload.userId);
    // Enforce authoritative database role (prevents stale admin token retention after demotion - CWE-270)
    c.set('roleId', userRec.roleId || payload.roleId);
    c.set('sessionJti', payload.jti || null);
    c.set('sessionSid', payload.sid || null);
    c.set('authTime', payload.authTime || payload.iat || 0);
    const isImpersonatedSession = Boolean(payload.isImpersonated || payload.impBy);
    c.set('isImpersonated', isImpersonatedSession);
    if (payload.impBy) {
      c.set('impersonatedBy', payload.impBy);
    }

    // Sliding Session Window: Extend up to 7 days inside a strict 30-day absolute cap.
    // Never auto-extend temporary impersonation (noExtend / impBy / isImpersonated) or demo sessions.
    const remainingSeconds = (payload.exp || 0) - nowSec;
    const isExtendable = !payload.noExtend && !isImpersonatedSession && payload.userId !== 'usr_demo' && !c.req.path.includes('/impersonate');
    if (isExtendable && remainingSeconds > 0 && remainingSeconds < 2 * 24 * 3600) {
      try {
        const absExp = Number(payload.absExp) || (nowSec + MAX_ABSOLUTE_SESSION_SECONDS);
        const nextExp = Math.min(nowSec + ROLLING_SESSION_SECONDS, absExp);
        const nextTtl = nextExp - nowSec;
        if (nextTtl > remainingSeconds + 3600) {
          const newJti = crypto.randomUUID();
          const refreshedPayload = {
            userId: payload.userId,
            roleId: userRec.roleId || payload.roleId,
            v: userRec.ver || payload.v || 1,
            jti: newJti,
            sid: payload.sid || crypto.randomUUID(),
            iat: nowSec,
            authTime: payload.authTime || payload.iat || nowSec,
            iss: 'darc-api',
            aud: 'darc-panel',
            fpt: payload.fpt,
            dfpt: payload.dfpt,
            exp: nextExp,
            absExp
          };
          const newToken = await sign(refreshedPayload, c.env.JWT_SECRET, 'HS256');
          setSessionCookie(c, newToken, nextTtl);
          // B3: Keep user_login_devices.jti in sync under the same sid without revoking oldJti immediately
          // (so concurrent in-flight browser requests on Day 5 never get 401; logout/revoke invalidates the entire sid)
          runInBackground(c, updateDeviceSessionOnRefresh(supabase, payload.userId, {
            sid: refreshedPayload.sid,
            oldJti: payload.jti || null,
            newJti
          }).catch(() => {}));
        }
      } catch (refreshErr) {
        /* non-blocking refresh error */
      }
    }
  } catch (err) {
    clearSessionCookie(c);
    return c.json({ error: 'الجلسة منتهية أو غير صالحة' }, 401);
  }

  // Track active timestamp (throttled to once every 3 minutes per user; skip admin impersonation sessions)
  if (!payload.isImpersonated && !payload.impBy) {
    try {
      const now = Date.now();
      const lastRecorded = _lastActiveThrottles.get(payload.userId) || 0;
      if (now - lastRecorded > 3 * 60 * 1000) {
        if (_lastActiveThrottles.size > 2000) _lastActiveThrottles.clear();
        _lastActiveThrottles.set(payload.userId, now);
        const updateActiveTask = async () => {
          try {
            const supabase = getDB(c.env);
            if (!supabase) return;
            // Update ONLY dedicated last_active_at column to prevent JSONB custom_fields lost-update races on tokenVersion/passkeys
            await supabase.from('users').update({ last_active_at: new Date().toISOString() }).eq('id', payload.userId);
          } catch (err) { /* silent */ }
        };
        runInBackground(c, updateActiveTask());
      }
    } catch (e) { /* non-blocking */ }
  }

  await next();
});

// 6. Mutation rate limiter (mounted AFTER JWT auth so requests key by u:${userId} instead of shared NAT IP)
app.use('/api/*', mutationRateLimiter());

// Authenticated Demo Sandbox Reset (Rate-limited, Demo/Admin only)
app.post('/api/demo/reset', async (c) => {
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  const roleId = c.get('roleId');
  if (!isDemo && roleId !== 'admin') {
    return c.json({ error: 'إعادة ضبط بيئة العرض متاحة فقط في الوضع التجريبي أو لمدير النظام' }, 403);
  }
  const fresh = resetDemoPayload();
  invalidateBootstrapCache('usr_demo:admin');
  return c.json({ ok: true, data: fresh });
});

// Bulletproof Demo Sandbox Shield Middleware: Intercepts ALL requests for isDemo: true
// Guarantees with mathematical certainty that demo users NEVER touch production Supabase or Google Drive
app.use('/api/*', async (c, next) => {
  if (!c.get('isDemo')) return next();
  
  const path = c.req.path;
  const method = c.req.method;

  // 1. Allow routes specifically wired for demo: /api/bootstrap, /api/demo/reset, /api/tasks, /api/telemetry, /api/audit, /api/notifications, /api/auth/devices, /api/vault, /api/suppliers, and document uploads
  if (path.startsWith('/api/bootstrap') || path.startsWith('/api/demo') || path.startsWith('/api/tasks') || path.startsWith('/api/notifications') || path.startsWith('/api/auth/devices') || (path.startsWith('/api/documents') && method !== 'GET') || path.startsWith('/api/telemetry') || path.startsWith('/api/audit') || path.startsWith('/api/vault') || path.startsWith('/api/suppliers')) {
    return next();
  }

  const demoData = getDemoPayload();

  // 2. Read requests (GET / HEAD) -> return high-fidelity demo showcase slices
  if (method === 'GET' || method === 'HEAD') {
    if (path === '/api/projects' || path === '/api/projects/') return c.json({ projects: demoData.projects });
    if (path.startsWith('/api/projects/')) {
      const id = path.split('/')[3];
      const p = demoData.projects.find(x => x.id === id) || demoData.projects[0];
      if (!p) return c.json({ error: 'المشروع غير موجود' }, 404);
      return c.json({ project: p });
    }
    if (path === '/api/users' || path === '/api/users/') return c.json({ users: demoData.users });
    if (path === '/api/roles' || path === '/api/roles/') return c.json({ roles: demoData.roles });
    if (path === '/api/templates' || path === '/api/templates/') return c.json({ templates: demoData.templates });
    if (path === '/api/company' || path === '/api/company/') return c.json({ company: demoData.company });
    if (path === '/api/notifications' || path === '/api/notifications/') return c.json({ notifications: demoData.notifications });
    if (path === '/api/reminders' || path.startsWith('/api/reminders')) return c.json({ reminders: [] });
    if (path.startsWith('/api/whatsapp')) {
      return c.json({
        ok: true,
        isDemo: true,
        config: {
          enabled: false,
          serverUrl: 'https://whatsapp.demo-gateway.local',
          apiKey: '••••••••',
          instanceName: 'darc-demo-instance',
          recipient: '+971500000000',
          notifyOnBlocked: true,
          notifyOnApproval: true,
          notifyOnDrawing: true,
          notifyOnCollectiveMention: true,
          sendGroupBroadcast: false,
          provider: 'evolution'
        }
      });
    }
    if (path === '/api/documents' || path === '/api/documents/') return c.json({ documents: demoData.documents });
    if (path.startsWith('/api/documents/')) {
      const id = path.split('/')[3];
      const d = demoData.documents.find(x => x.id === id) || demoData.documents.find(x => x.originalName === id);
      if (!d) return c.json({ error: 'المستند غير موجود' }, 404);
      const isDownload = c.req.query('download') === '1' || c.req.query('export') === 'download';
      const isStream = c.req.query('stream') === '1';
      const isThumbnail = c.req.query('thumbnail') === '1';

      if (isThumbnail) {
        const filename = d.originalName || '';
        const isImgAsset = /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(filename) || String(d.mimeType || '').startsWith('image/');
        if (isImgAsset) {
          if (d.diskFilename && d.diskFilename.startsWith('/assets/')) {
            return c.redirect(d.diskFilename, 302);
          }
          return c.redirect(`/assets/${encodeURIComponent(filename)}`, 302);
        }
        return c.json({ error: 'المعاينة المصغرة غير متاحة لهذا المستند' }, 404);
      }

      if (isDownload || isStream) {
        const filename = d.originalName || `document_${id}.pdf`;
        
        // 1. Direct Google Drive file ID redirect if available (NEVER redirect to Google Drive Root Folder or demo ID)
        if (d.driveFileId && !String(d.driveFileId).startsWith('demo_') && String(d.driveFileId).length >= 25 && d.driveFileId !== '1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH') {
          const driveUrl = isDownload 
            ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(d.driveFileId)}`
            : `https://drive.google.com/uc?export=view&id=${encodeURIComponent(d.driveFileId)}`;
          return c.redirect(driveUrl, 302);
        }

        // 2. Direct Cloud / External URL
        if (d.diskFilename && d.diskFilename.startsWith('http') && !d.diskFilename.includes('/drive/folders/')) {
          return c.redirect(d.diskFilename, 302);
        }

        // 3. Static Authentic Project Assets
        return c.redirect(`/assets/${encodeURIComponent(filename)}`, 302);
      }
      return c.json({ ok: true, document: d });
    }
    if (path === '/api/trash' || path === '/api/trash/') return c.json(getDemoTrash());

    // Safety Shield: Any other GET route for demo account returns isolated safe response (Zero DB access)
    return c.json({ ok: true, isDemo: true, data: [] });
  }

  // 3. State-changing requests (POST, PATCH, PUT, DELETE) -> Safe in-memory simulated responses (Zero DB writes)
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(method)) {
    if (path.includes('/impersonate')) {
      return c.json({ error: 'خاصية تقمص الحسابات معطلة في بيئة العرض التجريبية' }, 403);
    }

    // Projects mutations
    if (path === '/api/projects' || path === '/api/projects/') {
      if (method === 'POST') {
        const body = await c.req.json().catch(() => ({}));
        const created = createDemoProject(body);
        return c.json({ project: created }, 201);
      }
    }
    if (path.startsWith('/api/projects/')) {
      const parts = path.split('/');
      const id = parts[3];
      if (method === 'PATCH') {
        const body = await c.req.json().catch(() => ({}));
        const updated = updateDemoProject(id, body);
        return c.json({ project: updated });
      }
      if (method === 'DELETE') {
        deleteDemoProject(id);
        return c.json({ ok: true, isDemo: true, message: 'تم نقل المشروع لسلة المهملات في بيئة العرض' });
      }
    }

    // Tasks deletion
    if (path.startsWith('/api/tasks/') && method === 'DELETE') {
      const id = path.split('/')[3];
      deleteDemoTask(id);
      return c.json({ ok: true, isDemo: true, message: 'تم نقل المهمة لسلة المهملات في بيئة العرض' });
    }

    // Documents status & deletion
    if (path.startsWith('/api/documents/')) {
      const id = path.split('/')[3];
      if (method === 'PATCH') {
        const body = await c.req.json().catch(() => ({}));
        const updated = updateDemoDocument(id, body);
        return c.json({ ok: true, isDemo: true, document: updated });
      }
      if (method === 'DELETE') {
        deleteDemoDocument(id);
        return c.json({ ok: true, isDemo: true, message: 'تم نقل المستند لسلة المهملات في بيئة العرض' });
      }
    }

    // Trash & Restore
    if (path.startsWith('/api/restore/')) {
      const parts = path.split('/');
      const type = parts[3];
      const id = parts[4];
      restoreDemoItem(type, id);
      return c.json({ ok: true, isDemo: true, message: 'تمت الاستعادة بنجاح في بيئة العرض التجريبية' });
    }
    if (path === '/api/trash/empty' && method === 'DELETE') {
      emptyDemoTrash();
      return c.json({ ok: true, isDemo: true });
    }
    if (path.startsWith('/api/trash/') && method === 'DELETE') {
      const parts = path.split('/');
      const type = parts[3];
      const id = parts[4];
      purgeDemoTrashItem(type, id);
      return c.json({ ok: true, isDemo: true });
    }

    // Notifications
    if (path === '/api/notifications/read-all') {
      markAllDemoNotificationsAsRead();
      return c.json({ ok: true, isDemo: true });
    }
    if (path === '/api/notifications/clear-read') {
      clearReadDemoNotifications();
      return c.json({ ok: true, isDemo: true });
    }
    if (path.startsWith('/api/notifications/')) {
      const id = path.split('/')[3];
      if (method === 'PATCH') {
        markDemoNotificationAsRead(id);
        return c.json({ ok: true, isDemo: true });
      }
      if (method === 'DELETE') {
        deleteDemoNotification(id);
        return c.json({ ok: true, isDemo: true });
      }
    }

    // Company & User Profile
    if (path === '/api/company' && method === 'PATCH') {
      const body = await c.req.json().catch(() => ({}));
      const updated = updateDemoCompany(body);
      return c.json({ ok: true, isDemo: true, company: updated });
    }
    if (path === '/api/users/me' && method === 'PATCH') {
      const body = await c.req.json().catch(() => ({}));
      const updated = updateDemoSelfProfile(body);
      return c.json({ ok: true, isDemo: true, user: updated });
    }

    // Templates
    if (path === '/api/templates' && method === 'POST') {
      const body = await c.req.json().catch(() => ({}));
      const created = createDemoTemplate(body);
      return c.json({ ok: true, isDemo: true, template: created }, 201);
    }
    if (path.startsWith('/api/templates/')) {
      const id = path.split('/')[3];
      if (method === 'PATCH') {
        const body = await c.req.json().catch(() => ({}));
        const updated = updateDemoTemplate(id, body);
        return c.json({ ok: true, isDemo: true, template: updated });
      }
      if (method === 'DELETE') {
        deleteDemoTemplate(id);
        return c.json({ ok: true, isDemo: true });
      }
    }

    // Roles
    if (path === '/api/roles' && method === 'POST') {
      const body = await c.req.json().catch(() => ({}));
      const created = createDemoRole(body);
      return c.json({ ok: true, isDemo: true, role: created }, 201);
    }
    if (path.startsWith('/api/roles/')) {
      const id = path.split('/')[3];
      if (method === 'PATCH') {
        const body = await c.req.json().catch(() => ({}));
        const updated = updateDemoRole(id, body);
        return c.json({ ok: true, isDemo: true, role: updated });
      }
    }

    // Users
    if (path === '/api/users' && method === 'POST') {
      const body = await c.req.json().catch(() => ({}));
      const created = createDemoUser(body);
      return c.json({ ok: true, isDemo: true, user: created }, 201);
    }
    if (path.startsWith('/api/users/')) {
      const id = path.split('/')[3];
      if (method === 'PATCH') {
        const body = await c.req.json().catch(() => ({}));
        const updated = updateDemoUser(id, body);
        return c.json({ ok: true, isDemo: true, user: updated });
      }
    }

    if (path.startsWith('/api/reminders')) return c.json({ ok: true, reminder: { id: 'rem_demo_simulated' } });
    if (path.startsWith('/api/whatsapp')) return c.json({ ok: true, isDemo: true, message: 'تمت العملية بنجاح في بيئة العرض التجريبية' });
    
    // Simulate other mutations safely in demo mode
    return c.json({
      ok: true,
      isDemo: true,
      message: 'تمت العملية بنجاح في بيئة العرض التجريبية'
    });
  }

  // D3: Fail-closed for any other HTTP method in Demo mode (never fall through to production DB)
  return c.json({ error: 'Method not allowed in demo mode' }, 405);
});

// Admin-only global protection
// Role, template, company, and WhatsApp routes enforce dynamic RBAC via hasPermission() inside each router.

// Global Cache Invalidator for Mutations
app.use('/api/*', async (c, next) => {
  await next();
  
  // If the request was a successful mutation, invalidate the cache globally
  const method = c.req.method;
  const status = c.res.status;
  
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(method) && status >= 200 && status < 400) {
    // Demo mutations must NEVER invalidate production bootstrap cache or broadcast to production Realtime
    if (!c.get('isDemo') && !c.req.path.startsWith('/api/auth/login') && !c.req.path.startsWith('/api/auth/logout')) {
      // Prevent cache wipe during chunk uploads (308 Resume Incomplete) and non-mutating supplier parser/enrichment POSTs
      const reqPathCheck = c.req.path || '';
      const isNonMutatingSupplierPost = method === 'POST' && (
        reqPathCheck.startsWith('/api/suppliers/parse-quote') ||
        reqPathCheck.endsWith('/enrich-website')
      );
      if (status !== 308 && !isNonMutatingSupplierPost) {
        const reqPath = reqPathCheck;
        const isUserPrivateMutation =
          reqPath.startsWith('/api/notifications') ||
          reqPath.startsWith('/api/reminders') ||
          reqPath === '/api/users/me';
        if (isUserPrivateMutation && c.get('userId') && c.get('roleId')) {
          invalidateBootstrapCache(`${c.get('userId')}:${c.get('roleId')}`);
        } else {
          invalidateBootstrapCache();
        }

        // S1: Broadcast ONLY lightweight invalidation signals to private scoped Supabase Realtime channels
        // (project:<id>, user:<id>, admin_all, org_global). Fails closed when SUPABASE_JWT_SECRET is unset.
        // NEVER include full record payloads, titles, emails, Drive links, or notifications!
        if (c.env.SUPABASE_URL && c.env.SUPABASE_SERVICE_ROLE_KEY) {
          const clientMutationId = c.req.header('x-mutation-id') || null;
          const pathParts = reqPath.split('/').filter(Boolean); // e.g. ['api', 'tasks', 'tsk_01']
          const entityId = (pathParts.length >= 3 && pathParts[2] && !pathParts[2].includes('?') && pathParts[2] !== 'reorder') ? pathParts[2] : null;

          const routeDelta = c.get('mutationDelta') || null;
          let table = routeDelta?.table || null;
          if (!table) {
            if (reqPath.startsWith('/api/projects')) table = 'projects';
            else if (reqPath.includes('/comments')) table = 'comments';
            else if (reqPath.startsWith('/api/tasks')) table = 'tasks';
            else if (reqPath.startsWith('/api/documents')) table = 'documents';
            else if (reqPath.startsWith('/api/users')) table = 'users';
            else if (reqPath.startsWith('/api/roles')) table = 'roles';
            else if (reqPath.startsWith('/api/reminders')) table = 'reminders';
            else if (reqPath.startsWith('/api/templates')) table = 'templates';
            else if (reqPath.startsWith('/api/notifications')) table = 'notifications';
            else if (reqPath.startsWith('/api/company')) table = 'company';
            else if (reqPath.startsWith('/api/restore') || reqPath.startsWith('/api/trash')) table = 'tasks';
            else if (reqPath.startsWith('/api/suppliers')) table = 'suppliers';
          }
          const action = routeDelta?.action || (method === 'POST' ? 'INSERT' : (method === 'DELETE' ? 'DELETE' : 'UPDATE'));
          const projectId = routeDelta?.projectId || routeDelta?.record?.projectId || routeDelta?.record?.project_id || null;
          const projectIds = Array.isArray(routeDelta?.projectIds) && routeDelta.projectIds.length > 0
            ? Array.from(new Set(routeDelta.projectIds.filter(Boolean)))
            : (projectId ? [projectId] : []);
          const resolvedEntityId = routeDelta?.entityId || routeDelta?.record?.id || entityId || null;

          const baseUrl = String(c.env.SUPABASE_URL || '').replace(/\/+$/, '');
          const cleanServiceKey = String(c.env.SUPABASE_SERVICE_ROLE_KEY || '').trim().replace(/^["']|["']$/g, '');
          const usePrivateChannels = Boolean(c.env.SUPABASE_JWT_SECRET && String(c.env.SUPABASE_JWT_SECRET).trim().length >= 16);
          const targetUserId = routeDelta?.record?.user_id || routeDelta?.record?.userId || null;
          const affectedUserIds = Array.isArray(routeDelta?.affectedUserIds) ? routeDelta.affectedUserIds : [];
          const mutationPayload = {
            table,
            action,
            entityId: resolvedEntityId,
            projectId,
            mutationId: clientMutationId,
            timestamp: Date.now()
          };

          const messages = [];
          if (usePrivateChannels) {
            if (projectIds.length === 1 && projectId) {
              messages.push({ topic: `project:${projectId}`, event: 'STATE_MUTATION', private: true, payload: mutationPayload });
              messages.push({ topic: 'admin_all', event: 'STATE_MUTATION', private: true, payload: mutationPayload });
            } else if (projectIds.length > 0) {
              for (const pid of projectIds) {
                messages.push({ topic: `project:${pid}`, event: 'STATE_MUTATION', private: true, payload: { ...mutationPayload, projectId: pid } });
              }
              messages.push({ topic: 'admin_all', event: 'STATE_MUTATION', private: true, payload: mutationPayload });
            } else if (table === 'notifications' && targetUserId) {
              messages.push({ topic: `user:${targetUserId}`, event: 'STATE_MUTATION', private: true, payload: mutationPayload });
            } else {
              messages.push({ topic: 'org_global', event: 'STATE_MUTATION', private: true, payload: mutationPayload });
            }
            for (const uid of affectedUserIds) {
              if (uid) {
                messages.push({
                  topic: `user:${uid}`,
                  event: 'MEMBERSHIP_CHANGED',
                  private: true,
                  payload: { table: 'projects', action: 'MEMBERSHIP_CHANGED', projectId: resolvedEntityId || projectId, timestamp: Date.now() }
                });
              }
            }
          } else {
            console.warn('[Realtime Broadcast Skipped] SUPABASE_JWT_SECRET is unset or too short; refusing public channel fallback (fail-closed).');
          }

          if (messages.length > 0) {
            const broadcastPromise = fetch(`${baseUrl}/realtime/v1/api/broadcast`, {
              method: 'POST',
              headers: {
                'apikey': cleanServiceKey,
                'Authorization': `Bearer ${cleanServiceKey}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({ messages })
            }).then(async (res) => {
              if (!res.ok) {
                console.warn('[Realtime Broadcast Error] Status:', res.status, await res.text().catch(() => ''));
              }
            }).catch((err) => {
              console.warn('[Realtime Broadcast Network Failure]', err?.message);
            });

            runInBackground(c, broadcastPromise);
          }
        }
      }
    }
  }
});

// Opportunistic queue drain during active user usage (throttled to at most once every 5 minutes)
let _lastOpportunisticDrain = 0;
app.use('*', async (c, next) => {
  await next();
  const now = Date.now();
  if (now - _lastOpportunisticDrain > 5 * 60 * 1000) {
    _lastOpportunisticDrain = now;
    try {
      const supabase = getDB(c.env);
      if (supabase && c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
        c.executionCtx.waitUntil(processWhatsAppQueue(supabase));
        c.executionCtx.waitUntil(processDueReminders(supabase));
      }
    } catch (_) {}
  }
});

// Route mounting
app.route('/api/audit',          auditApp);
app.route('/api/projects',      projectsApp);
app.route('/api/tasks',         tasksApp);
app.route('/api/auth/passkeys', passkeyManageApp);
app.route('/api/auth/passkey',  passkeyLoginApp);
app.route('/api/auth',          authApp);
app.route('/api/users',         usersApp);
app.route('/api/roles',         rolesApp);
app.route('/api/company',       companyApp);
app.route('/api/notifications', notificationsApp);
app.route('/api/documents',     documentsApp);
app.route('/api/reminders',     remindersApp);
app.route('/api/restore',       restoreApp);
app.route('/api/templates',     templatesApp);
app.route('/api/trash',         trashApp);
app.route('/api/sync',          syncApp);
app.route('/api/bootstrap',     bootstrapApp);
app.route('/api/telemetry',     telemetryApp);
app.route('/api/whatsapp',      whatsappApp);
app.route('/api/vault',         vaultApp);
app.route('/api/suppliers',     suppliersApp);

export default {
  fetch: app.fetch,
  async scheduled(event, env, ctx) {
    try {
      const supabase = getDB(env);
      if (!supabase) return;
      const tasks = [];

      // 1. Drain queued WhatsApp messages for safe hours
      tasks.push(processWhatsAppQueue(supabase));

      // 2. Dispatch due reminders
      tasks.push(processDueReminders(supabase));

      // 2b. Process scheduled direct RFQ dispatch queue (Saudi working hours + hourly/daily caps)
      tasks.push(processScheduledRfqQueue(supabase, env));

      // 3. Hourly Google Drive <-> Supabase orphan reconciliation (detects external Drive deletions/trashes)
      const nowUtcHours = new Date().getUTCHours();
      const nowUtcMinutes = new Date().getUTCMinutes();
      if (nowUtcMinutes < 16) {
        tasks.push(syncDocumentsWithDrive(supabase, env));
      }

      // 4. Daily automated maintenance: purge soft-deleted trash older than 30 days (runs at 7:00 AM AST / 04:00 UTC)
      if (nowUtcHours === 4 && nowUtcMinutes < 16) {
        tasks.push(purgeExpiredTrash(supabase, env, 30));
      }

      if (ctx && typeof ctx.waitUntil === 'function') {
        tasks.forEach(t => ctx.waitUntil(t));
      } else {
        await Promise.allSettled(tasks);
      }
    } catch (err) {
      console.warn('[Cron] scheduled error:', err.message);
    }
  }
};
