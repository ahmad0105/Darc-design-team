import { Hono } from 'hono';
import { sign } from 'hono/jwt';
import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse
} from '@simplewebauthn/server';
import { getDB } from '../../core/db.js';
import { getBootstrapCache } from '../../core/cache.js';
import {
  setSessionCookie,
  isSecureRequest,
  WEBAUTHN_CHALLENGE_COOKIE_NAME,
  HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME,
  WEBAUTHN_MFA_COOKIE_NAME,
  HOST_WEBAUTHN_MFA_COOKIE_NAME,
  getActiveWebAuthnChallengeCookieName,
  getActiveWebAuthnMfaCookieName
} from '../../core/cookie.js';
import { computeClientFingerprint, computeDeviceFingerprint, isAllowedOrigin, runInBackground } from '../../core/security.js';
import { recordAuthFailure, clearAuthFailure, getClientIp } from '../../core/rate-limit.js';
import { toCamelCase, sanitizeUserCustomFields } from '../../utils/transformers.js';
import { recordLoginDevice } from './devices.service.js';
import { logAudit } from '../../core/audit.js';

const _usedChallengeCids = new Map();
const STEP_UP_MAX_AGE_SECONDS = 15 * 60;

async function consumeSingleUseChallenge(supabase, cid, expMs) {
  if (!cid || typeof cid !== 'string') return false;
  const now = Date.now();
  if (_usedChallengeCids.size > 500) {
    for (const [k, v] of _usedChallengeCids.entries()) {
      if (now > v) _usedChallengeCids.delete(k);
    }
  }
  if (_usedChallengeCids.has(cid)) return false;

  const expiresAtIso = new Date(Math.max(now + 60000, Number(expMs) || (now + 10 * 60 * 1000))).toISOString();
  if (supabase) {
    try {
      const table = supabase.from?.('webauthn_used_challenges');
      if (table && typeof table.insert === 'function') {
        const { error } = await table.insert([{ cid, expires_at: expiresAtIso }]);
        if (error) {
          if (error.code === '23505' || String(error.message || '').toLowerCase().includes('duplicate')) {
            _usedChallengeCids.set(cid, Number(expMs) || (now + 10 * 60 * 1000));
            return false;
          }
        }
      }
    } catch (_) {}
  }

  _usedChallengeCids.set(cid, Number(expMs) || (now + 10 * 60 * 1000));
  return true;
}

function readWebAuthnChallengeCookie(c) {
  return getCookie(c, HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME) || getCookie(c, WEBAUTHN_CHALLENGE_COOKIE_NAME) || null;
}

function readWebAuthnMfaCookie(c) {
  return getCookie(c, HOST_WEBAUTHN_MFA_COOKIE_NAME) || getCookie(c, WEBAUTHN_MFA_COOKIE_NAME) || null;
}

function clearWebAuthnChallengeCookies(c) {
  const secure = isSecureRequest(c);
  if (secure) {
    deleteCookie(c, HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME, { path: '/', httpOnly: true, secure: true, sameSite: 'Strict' });
  }
  deleteCookie(c, WEBAUTHN_CHALLENGE_COOKIE_NAME, { path: '/', httpOnly: true, secure, sameSite: 'Strict' });
}

function isStepUpFresh(c) {
  const authTime = Number(c.get('authTime') || 0);
  if (!authTime) return false;
  const ageSec = Math.floor(Date.now() / 1000) - authTime;
  return ageSec <= STEP_UP_MAX_AGE_SECONDS;
}

const CHALLENGE_TTL_MS = 5 * 60 * 1000;
const MAX_PASSKEYS_PER_ADMIN = 10;
export const PURPOSE_WEBAUTHN_CHALLENGE = 'darc:webauthn:challenge:v1';
export const PURPOSE_MFA_PREAUTH = 'darc:webauthn:mfa-preauth:v1';

function isAdminUserRecord(user) {
  if (!user) return false;
  const roleId = user.role_id || user.roleId;
  return roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || user.id === 'usr_ahmad';
}

function resolveWebAuthnContext(c) {
  const rawOrigin = c.req.header('origin');
  let origin = 'https://panel.darc-design.bond';
  if (rawOrigin && isAllowedOrigin(rawOrigin)) {
    try {
      origin = new URL(rawOrigin).origin;
    } catch (_) {}
  }
  let hostname = 'panel.darc-design.bond';
  try {
    hostname = new URL(origin).hostname.toLowerCase();
  } catch (_) {}

  const rpID = (hostname === 'darc-design.bond' || hostname.endsWith('.darc-design.bond'))
    ? 'darc-design.bond'
    : hostname;

  return { origin, rpID, rpName: 'DARC Design Team' };
}

function bufferToBase64Url(buf) {
  return Buffer.from(buf).toString('base64url');
}

function base64UrlToUint8Array(str) {
  return new Uint8Array(Buffer.from(str, 'base64url'));
}

export async function signChallengeCookieValue(payloadObj, secret, purpose = PURPOSE_WEBAUTHN_CHALLENGE) {
  if (!secret || typeof secret !== 'string' || !purpose || typeof purpose !== 'string') return null;
  const fullPayload = { ...payloadObj, purpose };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${purpose}.${encoded}`));
  const sig = Buffer.from(sigBuf).toString('base64url');
  return `${encoded}.${sig}`;
}

export async function verifyChallengeCookieValue(
  cookieVal,
  secret,
  expectedPurpose = PURPOSE_WEBAUTHN_CHALLENGE,
  requiredField = 'challenge'
) {
  if (!secret || typeof secret !== 'string' || !expectedPurpose || typeof expectedPurpose !== 'string') return null;
  if (!cookieVal || typeof cookieVal !== 'string' || !cookieVal.includes('.')) return null;
  const [encoded, sig] = cookieVal.split('.');
  if (!encoded || !sig) return null;
  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const sigBytes = base64UrlToUint8Array(sig);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      new TextEncoder().encode(`${expectedPurpose}.${encoded}`)
    );
    if (!valid) return null;
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (
      !parsed ||
      parsed.purpose !== expectedPurpose ||
      !parsed[requiredField] ||
      !parsed.exp ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

export async function setPasskey2faPreauthCookie(c, userId) {
  const secret = c.env?.JWT_SECRET;
  if (!secret || !userId) return false;
  const fpt = await computeClientFingerprint(c, secret);
  const cid = crypto.randomUUID();
  const signed = await signChallengeCookieValue(
    { cid, userId, fpt, exp: Date.now() + CHALLENGE_TTL_MS },
    secret,
    PURPOSE_MFA_PREAUTH
  );
  if (!signed) return false;
  const secure = isSecureRequest(c);
  const cookieName = getActiveWebAuthnMfaCookieName(c);
  setCookie(c, cookieName, signed, {
    path: '/',
    httpOnly: true,
    secure,
    sameSite: 'Strict',
    maxAge: 300
  });
  return true;
}

function consumePasskey2faPreauthCookie(c) {
  const secure = isSecureRequest(c);
  if (secure) {
    deleteCookie(c, HOST_WEBAUTHN_MFA_COOKIE_NAME, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'Strict'
    });
  }
  deleteCookie(c, WEBAUTHN_MFA_COOKIE_NAME, {
    path: '/',
    httpOnly: true,
    secure,
    sameSite: 'Strict'
  });
}

async function verifyPasskey2faPreauthCookie(c) {
  const raw = readWebAuthnMfaCookie(c);
  if (!raw) return null;
  const parsed = await verifyChallengeCookieValue(raw, c.env?.JWT_SECRET, PURPOSE_MFA_PREAUTH, 'userId');
  if (!parsed) return null;
  const currentFpt = await computeClientFingerprint(c, c.env?.JWT_SECRET);
  if (parsed.fpt && parsed.fpt !== currentFpt) return null;
  return parsed;
}

function toSafeUserProfile(row) {
  const { password_hash, invite_token, ...safe } = row;
  if (safe.custom_fields) {
    safe.custom_fields = sanitizeUserCustomFields(safe.custom_fields);
  }
  return toCamelCase(safe);
}

// 1. Authenticated Admin Passkey Management Routes (/api/auth/passkeys/*)
export const passkeyManageApp = new Hono();

// B2: Strictly block impersonated sessions from viewing or modifying Passkeys / 2FA settings
passkeyManageApp.use('*', async (c, next) => {
  if (c.get('isImpersonated') || c.get('impersonatedBy')) {
    return c.json({ error: 'لا يمكن إدارة مفاتيح المرور (Passkeys) أو التحقق الثنائي أثناء وضع المعاينة الإدارية.' }, 403);
  }
  await next();
});

passkeyManageApp.get('/', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ passkeys: [], requirePasskey2fa: false, isDemo: true });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (!isAdminUserRecord({ id: userId, roleId })) {
    return c.json({ error: 'مفاتيح المرور (Passkeys) متاحة لحساب مدير النظام فقط.' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const { data: user, error } = await supabase
    .from('users')
    .select('id, custom_fields')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user) {
    return c.json({ error: 'المستخدم غير موجود' }, 404);
  }

  const rawPasskeys = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
  const safePasskeys = rawPasskeys.map((pk) => ({
    id: pk.id,
    name: pk.name || 'Apple Passkey',
    deviceType: pk.deviceType || 'multiDevice',
    backedUp: Boolean(pk.backedUp),
    createdAt: pk.createdAt || null,
    lastUsedAt: pk.lastUsedAt || null
  }));

  return c.json({
    passkeys: safePasskeys,
    requirePasskey2fa: Boolean(user.custom_fields?.requirePasskey2fa && safePasskeys.length > 0)
  });
});

passkeyManageApp.post('/register/options', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في الوضع التجريبي' }, 403);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (!isAdminUserRecord({ id: userId, roleId })) {
    return c.json({ error: 'تسجيل Passkey متاح لحساب مدير النظام فقط.' }, 403);
  }
  if (!isStepUpFresh(c)) {
    return c.json({ error: 'يرجى إعادة تسجيل الدخول مؤخراً قبل تسجيل مفتاح مرور جديد.', code: 'STEP_UP_REQUIRED' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const { data: user, error } = await supabase
    .from('users')
    .select('id, email, name, role_id, status, custom_fields')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user || user.status !== 'active') {
    return c.json({ error: 'الحساب غير متاح' }, 404);
  }

  const existingPasskeys = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
  if (existingPasskeys.length >= MAX_PASSKEYS_PER_ADMIN) {
    return c.json({ error: 'تم الوصول إلى الحد الأقصى لمفاتيح المرور المسجلة (10).' }, 400);
  }

  const { origin, rpID, rpName } = resolveWebAuthnContext(c);
  const options = await generateRegistrationOptions({
    rpName,
    rpID,
    userName: user.email || user.id,
    userDisplayName: user.name || user.email || 'Admin',
    attestationType: 'none',
    authenticatorSelection: {
      residentKey: 'required',
      requireResidentKey: true,
      userVerification: 'required'
    },
    excludeCredentials: existingPasskeys.map((pk) => ({
      id: pk.id,
      transports: Array.isArray(pk.transports) ? pk.transports : undefined
    }))
  });

  const nextCustomFields = {
    ...(user.custom_fields || {}),
    webauthnChallenge: {
      challenge: options.challenge,
      rpID,
      origin,
      exp: Date.now() + CHALLENGE_TTL_MS
    }
  };

  const { error: upErr } = await supabase
    .from('users')
    .update({ custom_fields: nextCustomFields, updated_at: new Date().toISOString() })
    .eq('id', user.id);

  if (upErr) {
    return c.json({ error: 'تعذر حفظ تحدي التحقق' }, 500);
  }

  return c.json(options);
});

passkeyManageApp.post('/register/verify', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في الوضع التجريبي' }, 403);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (!isAdminUserRecord({ id: userId, roleId })) {
    return c.json({ error: 'تسجيل Passkey متاح لحساب مدير النظام فقط.' }, 403);
  }
  if (!isStepUpFresh(c)) {
    return c.json({ error: 'يرجى إعادة تسجيل الدخول مؤخراً قبل تسجيل مفتاح مرور جديد.', code: 'STEP_UP_REQUIRED' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const body = await c.req.json().catch(() => ({}));
  const credential = body.credential;
  const label = typeof body.name === 'string' && body.name.trim()
    ? body.name.trim().slice(0, 60)
    : 'Apple Passkey';

  if (!credential || !credential.id || !credential.response) {
    return c.json({ error: 'بيانات مفتاح المرور غير مكتملة.' }, 400);
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('id, custom_fields')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user) {
    return c.json({ error: 'المستخدم غير موجود' }, 404);
  }

  const pending = user.custom_fields?.webauthnChallenge;
  if (!pending || !pending.challenge || !pending.exp || Date.now() > pending.exp) {
    return c.json({ error: 'انتهت صلاحية جلسة تسجيل Passkey، يرجى المحاولة مجدداً.' }, 400);
  }

  let verification;
  try {
    verification = await verifyRegistrationResponse({
      response: credential,
      expectedChallenge: pending.challenge,
      expectedOrigin: pending.origin,
      expectedRPID: pending.rpID,
      requireUserVerification: true
    });
  } catch (err) {
    const clearedFields = { ...(user.custom_fields || {}) };
    delete clearedFields.webauthnChallenge;
    await supabase.from('users').update({ custom_fields: clearedFields, updated_at: new Date().toISOString() }).eq('id', user.id).catch(() => {});
    return c.json({ error: 'فشل التحقق من التوقيع الرقمي لـ Passkey.' }, 400);
  }

  if (!verification.verified || !verification.registrationInfo) {
    const clearedFields = { ...(user.custom_fields || {}) };
    delete clearedFields.webauthnChallenge;
    await supabase.from('users').update({ custom_fields: clearedFields, updated_at: new Date().toISOString() }).eq('id', user.id).catch(() => {});
    return c.json({ error: 'لم يتم اعتماد مفتاح المرور.' }, 400);
  }

  const { credential: regCred, credentialDeviceType, credentialBackedUp } = verification.registrationInfo;
  const existingPasskeys = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
  const filtered = existingPasskeys.filter((pk) => pk.id !== regCred.id);
  const nowIso = new Date().toISOString();

  const newEntry = {
    id: regCred.id,
    publicKey: bufferToBase64Url(regCred.publicKey),
    counter: regCred.counter || 0,
    transports: Array.isArray(credential.response?.transports) ? credential.response.transports : ['internal'],
    deviceType: credentialDeviceType || 'multiDevice',
    backedUp: Boolean(credentialBackedUp),
    name: label,
    createdAt: nowIso,
    lastUsedAt: null
  };

  const nextCustomFields = {
    ...(user.custom_fields || {}),
    passkeys: [...filtered, newEntry].slice(-MAX_PASSKEYS_PER_ADMIN)
  };
  delete nextCustomFields.webauthnChallenge;

  const { error: saveErr } = await supabase
    .from('users')
    .update({ custom_fields: nextCustomFields, updated_at: nowIso })
    .eq('id', user.id);

  if (saveErr) {
    return c.json({ error: 'تعذر حفظ مفتاح المرور.' }, 500);
  }

  runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
    user_id: user.id,
    action: 'register_passkey',
    entity_type: 'user',
    entity_id: user.id,
    details: { name: label, deviceType: newEntry.deviceType, backedUp: newEntry.backedUp }
  }])).catch(() => {}));

  return c.json({
    ok: true,
    passkey: {
      id: newEntry.id,
      name: newEntry.name,
      deviceType: newEntry.deviceType,
      backedUp: newEntry.backedUp,
      createdAt: newEntry.createdAt,
      lastUsedAt: null
    }
  });
});

passkeyManageApp.patch('/settings', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في الوضع التجريبي' }, 403);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (!isAdminUserRecord({ id: userId, roleId })) {
    return c.json({ error: 'غير مصرح.' }, 403);
  }
  if (!isStepUpFresh(c)) {
    return c.json({ error: 'يرجى إعادة تسجيل الدخول مؤخراً قبل تعديل إعدادات التحقق الثنائي.', code: 'STEP_UP_REQUIRED' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const body = await c.req.json().catch(() => ({}));
  const requirePasskey2fa = Boolean(body.requirePasskey2fa);

  const { data: user, error } = await supabase
    .from('users')
    .select('id, custom_fields')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user) {
    return c.json({ error: 'المستخدم غير موجود' }, 404);
  }

  const existingPasskeys = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
  if (requirePasskey2fa && existingPasskeys.length === 0) {
    return c.json({ error: 'يجب تسجيل Apple Passkey واحد على الأقل قبل تفعيل التحقق الثنائي الإلزامي.' }, 400);
  }

  const nextCustomFields = {
    ...(user.custom_fields || {}),
    requirePasskey2fa
  };

  const { error: upErr } = await supabase
    .from('users')
    .update({ custom_fields: nextCustomFields, updated_at: new Date().toISOString() })
    .eq('id', user.id);

  if (upErr) return c.json({ error: 'فشل تحديث الإعداد.' }, 500);

  runInBackground(c, logAudit(supabase, {
    userId: user.id,
    action: 'update_passkey_2fa',
    entityType: 'user',
    entityId: user.id,
    details: { requirePasskey2fa }
  }).catch(() => {}));

  return c.json({ ok: true, requirePasskey2fa });
});

passkeyManageApp.delete('/:credId', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في الوضع التجريبي' }, 403);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (!isAdminUserRecord({ id: userId, roleId })) {
    return c.json({ error: 'غير مصرح.' }, 403);
  }
  if (!isStepUpFresh(c)) {
    return c.json({ error: 'يرجى إعادة تسجيل الدخول مؤخراً قبل حذف مفتاح المرور.', code: 'STEP_UP_REQUIRED' }, 403);
  }
  const credId = decodeURIComponent(c.req.param('credId') || '');
  if (!credId) return c.json({ error: 'معرف المفتاح مطلوب.' }, 400);

  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const { data: user, error } = await supabase
    .from('users')
    .select('id, custom_fields')
    .eq('id', userId)
    .maybeSingle();

  if (error || !user) return c.json({ error: 'المستخدم غير موجود' }, 404);

  const existingPasskeys = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
  const remaining = existingPasskeys.filter((pk) => pk.id !== credId);
  const nextCustomFields = {
    ...(user.custom_fields || {}),
    passkeys: remaining,
    requirePasskey2fa: remaining.length > 0 ? Boolean(user.custom_fields?.requirePasskey2fa) : false
  };

  const { error: upErr } = await supabase
    .from('users')
    .update({ custom_fields: nextCustomFields, updated_at: new Date().toISOString() })
    .eq('id', user.id);

  if (upErr) return c.json({ error: 'تعذر حذف المفتاح.' }, 500);

  runInBackground(c, logAudit(supabase, {
    userId: user.id,
    action: 'delete_passkey',
    entityType: 'user',
    entityId: user.id,
    details: { remainingCount: remaining.length, requirePasskey2fa: nextCustomFields.requirePasskey2fa }
  }).catch(() => {}));

  return c.json({ ok: true, requirePasskey2fa: nextCustomFields.requirePasskey2fa });
});

// 2. Public Passkey Login Routes (/api/auth/passkey/*)
export const passkeyLoginApp = new Hono();

passkeyLoginApp.post('/login/options', async (c) => {
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  if (!c.env?.JWT_SECRET) return c.json({ error: 'إعدادات المصادقة غير مكتملة' }, 500);

  const reqBody = await c.req.json().catch(() => ({}));

  let allowCredentials = [];
  const rawPreauth = reqBody.mode === '2fa' ? readWebAuthnMfaCookie(c) : null;
  if (rawPreauth) {
    const preauth = await verifyChallengeCookieValue(rawPreauth, c.env.JWT_SECRET, PURPOSE_MFA_PREAUTH, 'userId');
    if (preauth?.userId) {
      const { data: user } = await supabase
        .from('users')
        .select('id, role_id, status, custom_fields')
        .eq('id', preauth.userId)
        .maybeSingle();

      if (user && user.status === 'active' && isAdminUserRecord(user)) {
        const pks = Array.isArray(user.custom_fields?.passkeys) ? user.custom_fields.passkeys : [];
        allowCredentials = pks.map((pk) => ({
          id: pk.id,
          transports: Array.isArray(pk.transports) ? pk.transports : undefined
        }));
      }
    }
  }

  const { origin, rpID } = resolveWebAuthnContext(c);
  const options = await generateAuthenticationOptions({
    rpID,
    userVerification: 'required',
    allowCredentials: allowCredentials.length > 0 ? allowCredentials : undefined
  });

  const cid = crypto.randomUUID();
  const signedChallenge = await signChallengeCookieValue(
    { cid, challenge: options.challenge, rpID, origin, exp: Date.now() + CHALLENGE_TTL_MS },
    c.env.JWT_SECRET,
    PURPOSE_WEBAUTHN_CHALLENGE
  );
  if (!signedChallenge) {
    return c.json({ error: 'تعذر تهيئة تحدي التحقق' }, 500);
  }

  const secure = isSecureRequest(c);
  const cookieName = getActiveWebAuthnChallengeCookieName(c);
  setCookie(c, cookieName, signedChallenge, {
    path: '/',
    httpOnly: true,
    secure,
    sameSite: 'Strict',
    maxAge: 300
  });

  return c.json(options);
});

passkeyLoginApp.post('/login/verify', async (c) => {
  const ip = getClientIp(c);
  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  if (!c.env?.JWT_SECRET) return c.json({ error: 'إعدادات المصادقة غير مكتملة' }, 500);

  const rawChallengeCookie = readWebAuthnChallengeCookie(c);
  clearWebAuthnChallengeCookies(c);

  const challengeData = await verifyChallengeCookieValue(
    rawChallengeCookie,
    c.env.JWT_SECRET,
    PURPOSE_WEBAUTHN_CHALLENGE,
    'challenge'
  );
  if (!challengeData || !challengeData.cid) {
    recordAuthFailure(ip);
    return c.json({ error: 'انتهت صلاحية جلسة التحقق بـ Passkey، يرجى المحاولة مجدداً.' }, 400);
  }

  const challengeFresh = await consumeSingleUseChallenge(supabase, challengeData.cid, challengeData.exp);
  if (!challengeFresh) {
    recordAuthFailure(ip);
    return c.json({ error: 'تم استخدام رمز التحقق مسبقاً أو انتهت صلاحيته، يرجى إعادة المحاولة.' }, 401);
  }

  const body = await c.req.json().catch(() => ({}));
  const credential = body.credential;
  if (!credential || !credential.id || !credential.response) {
    return c.json({ error: 'بيانات التحقق غير صالحة.' }, 400);
  }

  const { data: admins, error: queryErr } = await supabase
    .from('users')
    .select('*')
    .or('role_id.in.(admin,owner,superadmin),id.eq.usr_ahmad');

  if (queryErr || !Array.isArray(admins)) {
    return c.json({ error: 'تعذر التحقق من بيانات الحساب.' }, 500);
  }

  let matchedUser = null;
  let matchedPasskey = null;
  for (const candidate of admins) {
    if (!candidate || candidate.status !== 'active' || !isAdminUserRecord(candidate)) continue;
    const pks = Array.isArray(candidate.custom_fields?.passkeys) ? candidate.custom_fields.passkeys : [];
    const found = pks.find((pk) => pk && pk.id === credential.id);
    if (found) {
      matchedUser = candidate;
      matchedPasskey = found;
      break;
    }
  }

  if (!matchedUser || !matchedPasskey) {
    recordAuthFailure(ip);
    return c.json({ error: 'مفتاح المرور غير مسجل أو الحساب غير نشط.' }, 401);
  }

  // FIDO2/WebAuthn MFA Separation:
  // - mode === '2fa' (password -> Passkey second step): requires a valid password-preauth cookie matching matchedUser.id.
  // - mode === 'direct' ("Sign in with Apple Passkey"): proceeds directly to verifyAuthenticationResponse({ requireUserVerification: true }),
  //   which cryptographically proves both Keychain private key possession AND biometric user verification (UV=1).
  const is2faStep = body.mode === '2fa';
  const preauth = await verifyPasskey2faPreauthCookie(c);
  if (is2faStep) {
    if (!preauth || !preauth.cid) {
      recordAuthFailure(ip);
      return c.json({
        error: 'انتهت صلاحية خطوة كلمة المرور، يرجى إعادة إدخال كلمة المرور والمحاولة مجدداً.'
      }, 401);
    }
    if (preauth.userId !== matchedUser.id) {
      recordAuthFailure(ip);
      consumePasskey2faPreauthCookie(c);
      return c.json({
        error: 'مفتاح المرور المختار لا يطابق الحساب الذي تم إدخال كلمة مروره.'
      }, 401);
    }
    const preauthFresh = await consumeSingleUseChallenge(supabase, preauth.cid, preauth.exp);
    if (!preauthFresh) {
      recordAuthFailure(ip);
      consumePasskey2faPreauthCookie(c);
      return c.json({
        error: 'تم استخدام جلسة التحقق الثنائي مسبقاً، يرجى إعادة إدخال كلمة المرور.'
      }, 401);
    }
  }

  let verification;
  try {
    verification = await verifyAuthenticationResponse({
      response: credential,
      expectedChallenge: challengeData.challenge,
      expectedOrigin: challengeData.origin,
      expectedRPID: challengeData.rpID,
      credential: {
        id: matchedPasskey.id,
        publicKey: base64UrlToUint8Array(matchedPasskey.publicKey),
        counter: Number(matchedPasskey.counter || 0),
        transports: Array.isArray(matchedPasskey.transports) ? matchedPasskey.transports : undefined
      },
      requireUserVerification: true
    });
  } catch (err) {
    recordAuthFailure(ip);
    const errMsg = String(err?.message || '');
    if (/counter/i.test(errMsg)) {
      runInBackground(c, logAudit(supabase, {
        userId: matchedUser.id,
        action: 'passkey_clone_suspected',
        entityType: 'user',
        entityId: matchedUser.id,
        details: { credentialId: matchedPasskey.id, error: errMsg.slice(0, 200) }
      }).catch(() => {}));
    }
    return c.json({ error: 'فشل التحقق البيومتري من Apple Passkey.' }, 401);
  }

  if (!verification.verified) {
    recordAuthFailure(ip);
    return c.json({ error: 'لم يتم تأكيد الهوية عبر Passkey.' }, 401);
  }

  clearAuthFailure(ip);

  if (preauth || readWebAuthnMfaCookie(c)) {
    consumePasskey2faPreauthCookie(c);
  }

  const nowIso = new Date().toISOString();
  const updatedPasskeys = (matchedUser.custom_fields?.passkeys || []).map((pk) => (
    pk.id === matchedPasskey.id
      ? { ...pk, counter: verification.authenticationInfo.newCounter, lastUsedAt: nowIso }
      : pk
  ));
  const updatedCustomFields = {
    ...(matchedUser.custom_fields || {}),
    passkeys: updatedPasskeys,
    lastLoginAt: nowIso,
    lastActiveAt: nowIso
  };
  if (body.theme === 'dark' || body.theme === 'light') updatedCustomFields.theme = body.theme;
  if (body.lang === 'ar' || body.lang === 'en') updatedCustomFields.lang = body.lang;

  // B12: Synchronously persist updated signCount BEFORE issuing session cookie
  try {
    await supabase.from('users').update({
      custom_fields: updatedCustomFields,
      last_login_at: nowIso,
      last_active_at: nowIso,
      updated_at: nowIso
    }).eq('id', matchedUser.id);
  } catch (_) {}

  const tokenVer = Math.max(Number(matchedUser.token_version || 1), Number(matchedUser.custom_fields?.tokenVersion || 1));
  const clientFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
  const clientDeviceFpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
  const nowSec = Math.floor(Date.now() / 1000);
  const sid = crypto.randomUUID();
  const jwtPayload = {
    userId: matchedUser.id,
    roleId: matchedUser.role_id,
    v: tokenVer,
    jti: crypto.randomUUID(),
    sid,
    iat: nowSec,
    authTime: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    exp: nowSec + 7 * 24 * 60 * 60,
    absExp: nowSec + 30 * 24 * 60 * 60
  };
  const sessionToken = await sign(jwtPayload, c.env.JWT_SECRET, 'HS256');
  setSessionCookie(c, sessionToken, 604800);

  runInBackground(c, (async () => {
    try {
      await logAudit(supabase, {
        userId: matchedUser.id,
        action: is2faStep ? 'login_password_passkey_2fa' : 'login_passkey',
        entityType: 'user',
        entityId: matchedUser.id
      });
      await recordLoginDevice(c, supabase, matchedUser, {
        jti: jwtPayload.jti,
        sid,
        authMethod: is2faStep ? 'passkey_2fa' : 'passkey',
        nowIso
      });
    } catch (_) {}
  })());

  const warmCache = getBootstrapCache(`${matchedUser.id}:${matchedUser.role_id}`);
  return c.json({
    ok: true,
    user: toSafeUserProfile({ ...matchedUser, custom_fields: updatedCustomFields, last_login_at: nowIso, last_active_at: nowIso }),
    bootstrap: warmCache?.payload || null
  });
});
