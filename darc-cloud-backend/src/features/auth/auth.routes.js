import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { setSessionCookie, clearSessionCookie } from '../../core/cookie.js';
import { sign } from 'hono/jwt';
import crypto from 'node:crypto';
import { toCamelCase } from '../../utils/transformers.js';
import { setUserStatus, invalidateUsersCache, getCachedRoles } from '../../core/cache.js';
import { isGlobalAdmin } from '../../utils/permissions.js';
import { computeClientFingerprint, computeDeviceFingerprint, runInBackground } from '../../core/security.js';
import { recordAuthFailure, clearAuthFailure, getClientIp, isForgotPasswordEmailRateLimited } from '../../core/rate-limit.js';
import { setPasskey2faPreauthCookie } from './passkeys.routes.js';
import { sendEmail } from '../email/email.service.js';
import { recordLoginDevice, listUserDevices, revokeUserDevice, getDemoDevices } from './devices.service.js';
import { logAudit } from '../../core/audit.js';
import {
  verifyPassword,
  hashPassword,
  validatePasswordStrength,
  incrementUserTokenVersion,
  MAX_PASSWORD_LENGTH
} from './password.utils.js';

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

const MAX_ABSOLUTE_SESSION_SECONDS = 30 * 24 * 60 * 60;

function sha256Hex(val) {
  return crypto.createHash('sha256').update(String(val || '')).digest('hex');
}

function escapeHtml(val) {
  return String(val ?? '').replace(/[&<>'"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
}

app.post('/forgot-password', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email) return c.json({ error: 'البريد الإلكتروني مطلوب' }, 400);
  const uniformResponse = { ok: true, message: 'إذا كان البريد مسجلاً لدينا، ستصلك رسالة قريباً.' };
  if (email === 'demo@darc-design.bond' || email === 'demo@darc.local') {
    return c.json(uniformResponse);
  }
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  // B9: Per-email rate limit (silent uniform response to prevent account enumeration)
  if (isForgotPasswordEmailRateLimited(email)) {
    return c.json(uniformResponse);
  }

  // B11: Uniform timing via runInBackground so response time never reveals account existence
  const bgForgot = async () => {
    try {
      const { data: user } = await supabase
        .from('users')
        .select('id, name, name_en, email, custom_fields')
        .eq('email', email)
        .eq('status', 'active')
        .maybeSingle();

      if (!user) return;

      const resetToken = crypto.randomBytes(24).toString('hex');
      const resetTokenHash = sha256Hex(resetToken);
      const resetExpiresAt = new Date(Date.now() + 3600000).toISOString();
      const newFields = { ...(user.custom_fields || {}), resetTokenHash, resetExpiresAt };
      delete newFields.resetToken;
      const { error: updateErr } = await supabase.from('users').update({ custom_fields: newFields }).eq('id', user.id);
      if (updateErr) return;

      await logAudit(supabase, {
        userId: user.id,
        action: 'forgot_password_requested',
        entityType: 'user',
        entityId: user.id
      }).catch(() => {});

      const userName = user.name || user.name_en || 'عضو فريق دارك';
      const safeUserName = escapeHtml(userName);
      const resetUrl = `https://panel.darc-design.bond/#reset-password?token=${resetToken}`;
      const subject = 'إعادة تعيين كلمة المرور — DARC Design Team';
      const html = `
        <div style="font-family:sans-serif;direction:rtl;text-align:right;padding:24px;background:#0f172a;color:#f8fafc;border-radius:12px;max-width:560px;margin:auto;">
          <h2 style="color:#38bdf8;margin:0 0 14px;">طلب إعادة تعيين كلمة المرور</h2>
          <p style="color:#cbd5e1;font-size:14px;line-height:1.7;">مرحباً ${safeUserName}،<br>تلقينا طلباً لإعادة تعيين كلمة المرور الخاصة بحسابك في منصة DARC Design Team. اضغط على الزر أدناه لاختيار كلمة مرور جديدة:</p>
          <div style="text-align:center;margin:28px 0;">
            <a href="${resetUrl}" style="background:#0284c7;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:8px;font-size:14px;font-weight:700;display:inline-block;box-shadow:0 4px 6px -1px rgba(0,0,0,0.3);">إعادة تعيين كلمة المرور</a>
          </div>
          <p style="color:#94a3b8;font-size:12px;line-height:1.6;border-top:1px solid #1e293b;padding-top:14px;margin-top:20px;">
            هذا الرابط صالح لمدة ساعة واحدة فقط.<br>
            إذا لم تكن أنت من طلب إعادة التعيين، يمكنك تجاهل هذا البريد بأمان.
          </p>
        </div>
      `;

      await sendEmail(c.env, {
        to: user.email,
        subject,
        html,
        text: `مرحباً ${userName}،\n\nلإعادة تعيين كلمة المرور الخاصة بحسابك، يرجى فتح الرابط التالي:\n${resetUrl}\n\nهذا الرابط صالح لمدة ساعة واحدة.`
      }).catch((err) => console.warn('[ForgotPassword Email Error]', err.message));
    } catch (_) {}
  };

  runInBackground(c, bgForgot());
  return c.json(uniformResponse);
});

app.post('/reset-password', async (c) => {
  const ip = getClientIp(c);
  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  const token = typeof body.token === 'string' ? body.token.trim() : '';
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
  if (!/^[a-f0-9]{24,128}$/i.test(token)) {
    recordAuthFailure(ip);
    return c.json({ error: 'الرابط غير صالح أو منتهي الصلاحية.' }, 400);
  }
  const pwCheck = validatePasswordStrength(newPassword);
  if (!pwCheck.ok) return c.json({ error: pwCheck.error }, 400);

  const tokenHash = sha256Hex(token);
  const { data: user } = await supabase
    .from('users')
    .select('id, email, role_id, status, custom_fields')
    .or(`custom_fields->>resetTokenHash.eq.${tokenHash},custom_fields->>resetToken.eq.${token}`)
    .maybeSingle();
  const expiresMs = Date.parse(user?.custom_fields?.resetExpiresAt);
  if (!user || user.status !== 'active' || !Number.isFinite(expiresMs) || expiresMs < Date.now()) {
    recordAuthFailure(ip);
    return c.json({ error: 'الرابط منتهي الصلاحية أو غير صحيح.' }, 400);
  }

  const emailCheck = validatePasswordStrength(newPassword, user.email);
  if (!emailCheck.ok) return c.json({ error: emailCheck.error }, 400);

  const currentVer = Math.max(Number(user.token_version || 1), Number(user.custom_fields?.tokenVersion || 1));
  const nextVer = currentVer + 1;
  const newFields = { ...user.custom_fields, tokenVersion: nextVer };
  delete newFields.resetToken;
  delete newFields.resetTokenHash;
  delete newFields.resetExpiresAt;

  const hashedNew = await hashPassword(newPassword);
  const nowIso = new Date().toISOString();

  // B7: Atomic conditional update prevents TOCTOU double-use of the same reset token.
  // Never drop the token-match predicate on fallback retry, and require an updated row via .select('id').maybeSingle().
  const updatePayload = {
    password_hash: hashedNew,
    token_version: nextVer,
    custom_fields: newFields,
    updated_at: nowIso
  };
  const runConditionalResetUpdate = async (payloadObj) => {
    let q = supabase.from('users').update(payloadObj).eq('id', user.id);
    if (typeof q.eq === 'function') {
      if (user.custom_fields?.resetTokenHash) {
        q = q.eq('custom_fields->>resetTokenHash', tokenHash);
      } else if (user.custom_fields?.resetToken) {
        q = q.eq('custom_fields->>resetToken', token);
      }
    }
    if (typeof q.select === 'function') {
      const sel = q.select('id');
      if (typeof sel.maybeSingle === 'function') {
        return await sel.maybeSingle();
      }
      return await sel;
    }
    return await q;
  };

  let updateRes = await runConditionalResetUpdate(updatePayload);
  if (updateRes?.error && (updateRes.error.code === '42703' || updateRes.error.code === 'PGRST204' || String(updateRes.error.message || '').includes('token_version'))) {
    delete updatePayload.token_version;
    updateRes = await runConditionalResetUpdate(updatePayload);
  }
  if (updateRes?.error) {
    return c.json({ error: 'فشل تحديث كلمة المرور، يرجى المحاولة لاحقاً.' }, 500);
  }
  const updatedRow = Array.isArray(updateRes?.data) ? updateRes.data[0] : updateRes?.data;
  if (updateRes && Object.prototype.hasOwnProperty.call(updateRes, 'data') && updatedRow === null) {
    recordAuthFailure(ip);
    return c.json({ error: 'الرابط منتهي الصلاحية أو تم استخدامه مسبقاً.' }, 400);
  }

  clearAuthFailure(ip);
  await incrementUserTokenVersion(null, user.id, newFields, currentVer);
  invalidateUsersCache();

  runInBackground(c, logAudit(supabase, {
    userId: user.id,
    action: 'reset_password_completed',
    entityType: 'user',
    entityId: user.id
  }).catch(() => {}));

  // Enforce mandatory Apple Passkey 2FA even after password reset so compromised email never bypasses MFA
  if (user.custom_fields?.requirePasskey2fa === true && Array.isArray(user.custom_fields?.passkeys) && user.custom_fields.passkeys.length > 0) {
    const preauthSet = await setPasskey2faPreauthCookie(c, user.id);
    return c.json({
      ok: true,
      requiresPasskey2fa: true,
      email: user.email,
      preauthReady: Boolean(preauthSet)
    });
  }

  const clientFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
  const clientDeviceFpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
  const nowSec = Math.floor(Date.now() / 1000);
  const sid = crypto.randomUUID();
  const payload = {
    userId: user.id,
    roleId: user.role_id,
    v: nextVer,
    jti: crypto.randomUUID(),
    sid,
    iat: nowSec,
    authTime: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    exp: nowSec + 7 * 24 * 60 * 60,
    absExp: nowSec + MAX_ABSOLUTE_SESSION_SECONDS
  };
  const sessionToken = await sign(payload, c.env.JWT_SECRET, 'HS256');
  setSessionCookie(c, sessionToken, 604800);

  runInBackground(c, recordLoginDevice(c, supabase, user, {
    jti: payload.jti,
    sid,
    authMethod: 'password_reset'
  }).catch(() => {}));

  return c.json({ ok: true });
});

app.post('/logout-all', async (c) => {
  if (c.get('isDemo')) {
    clearSessionCookie(c);
    return c.json({ ok: true, isDemo: true });
  }
  // B2: Block impersonated sessions from revoking the target user's sessions
  if (c.get('isImpersonated') || c.get('impersonatedBy')) {
    return c.json({ error: 'لا يمكن تسجيل الخروج من جميع الأجهزة أثناء وضع المعاينة الإدارية.' }, 403);
  }
  const userId = c.get('userId');
  if (!userId) return c.json({ error: 'غير مصرح.' }, 401);

  const supabase = c.get('supabase');
  if (supabase) {
    const { data: user } = await supabase.from('users').select('custom_fields').eq('id', userId).maybeSingle();
    if (user) {
      await incrementUserTokenVersion(supabase, userId, user.custom_fields || {}, 1);
      await logAudit(supabase, {
        userId,
        action: 'logout_all_sessions',
        entityType: 'user',
        entityId: userId
      }).catch(() => {});
    }
  }
  clearSessionCookie(c);
  return c.json({ ok: true });
});

app.post('/change-password', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ ok: true, isDemo: true });
  }
  // B2: Block impersonated sessions from changing target user's password
  if (c.get('isImpersonated') || c.get('impersonatedBy')) {
    return c.json({ error: 'لا يمكن تغيير كلمة المرور أثناء وضع المعاينة الإدارية.' }, 403);
  }
  const userId = c.get('userId');
  if (!userId) return c.json({ error: 'غير مصرح.' }, 401);

  const ip = getClientIp(c);
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  const body = await c.req.json().catch(() => ({}));
  const oldPassword = typeof body.oldPassword === 'string' ? body.oldPassword : '';
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
  if (oldPassword.length > MAX_PASSWORD_LENGTH) {
    return c.json({ error: 'كلمة المرور تتجاوز الحد الأقصى المسموح به (256 حرفاً).' }, 400);
  }
  const pwCheck = validatePasswordStrength(newPassword);
  if (!pwCheck.ok) return c.json({ error: pwCheck.error }, 400);
  if (newPassword === oldPassword) return c.json({ error: 'كلمة المرور الجديدة يجب أن تكون مختلفة عن كلمة المرور الحالية.' }, 400);

  const { data: user } = await supabase.from('users').select('id, email, role_id, status, password_hash, custom_fields').eq('id', userId).maybeSingle();
  if (!user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (user.status !== 'active') return c.json({ error: 'الحساب غير مفعل.' }, 403);

  const emailCheck = validatePasswordStrength(newPassword, user.email);
  if (!emailCheck.ok) return c.json({ error: emailCheck.error }, 400);

  const isValid = await verifyPassword(oldPassword, user.password_hash);
  if (!isValid) {
    recordAuthFailure(ip);
    return c.json({ error: 'كلمة المرور الحالية غير صحيحة.' }, 400);
  }

  clearAuthFailure(ip);
  const incRes = await incrementUserTokenVersion(supabase, userId, user.custom_fields || {}, 1);
  const nextVer = incRes.nextVer;
  const newFields = { ...(incRes.nextFields || user.custom_fields || {}), tokenVersion: nextVer };
  delete newFields.resetToken;
  delete newFields.resetTokenHash;
  delete newFields.resetExpiresAt;

  const hashedNew = await hashPassword(newPassword);
  const { error } = await supabase.from('users').update({
    password_hash: hashedNew,
    custom_fields: newFields,
    updated_at: new Date().toISOString()
  }).eq('id', userId);
  if (error) throw error;

  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'change_password',
    entityType: 'user',
    entityId: userId
  }).catch(() => {}));

  const clientFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
  const clientDeviceFpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
  const nowSec = Math.floor(Date.now() / 1000);
  const sid = crypto.randomUUID();
  const payload = {
    userId: user.id,
    roleId: user.role_id,
    v: nextVer,
    jti: crypto.randomUUID(),
    sid,
    iat: nowSec,
    authTime: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    exp: nowSec + 7 * 24 * 60 * 60,
    absExp: nowSec + MAX_ABSOLUTE_SESSION_SECONDS
  };
  const sessionToken = await sign(payload, c.env.JWT_SECRET, 'HS256');
  setSessionCookie(c, sessionToken, 604800);

  runInBackground(c, recordLoginDevice(c, supabase, user, {
    jti: payload.jti,
    sid,
    authMethod: 'password_change'
  }).catch(() => {}));

  return c.json({ ok: true });
});

app.post('/activate', async (c) => {
  const ip = getClientIp(c);
  const body = await c.req.json().catch(() => ({}));
  const token = typeof body.token === 'string' ? body.token.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  if (!/^[a-zA-Z0-9_-]{24,128}$/.test(token)) {
    recordAuthFailure(ip);
    return c.json({ error: 'رمز التفعيل غير صالح.' }, 400);
  }
  const pwCheck = validatePasswordStrength(password);
  if (!pwCheck.ok) return c.json({ error: pwCheck.error }, 400);

  const hashedInvite = `sha256:${sha256Hex(token)}`;
  const { data: user, error: findErr } = await supabase
    .from('users')
    .select('id, name, name_en, email, role_id, status, invite_token, invite_expires_at, custom_fields')
    .in('invite_token', [hashedInvite, token])
    .maybeSingle();

  if (findErr || !user) {
    recordAuthFailure(ip);
    return c.json({ error: 'رمز التفعيل غير صالح أو تم استخدامه مسبقاً.' }, 400);
  }

  // B4: Strictly require user.status === 'pending' so active accounts cannot be overwritten via invite links
  if (user.status !== 'pending') {
    recordAuthFailure(ip);
    return c.json({ error: 'هذا الحساب مفعل مسبقاً. يرجى تسجيل الدخول أو استخدام إعادة تعيين كلمة المرور.' }, 400);
  }

  if (user.invite_expires_at) {
    const expMs = Date.parse(user.invite_expires_at);
    if (!Number.isFinite(expMs) || expMs < Date.now()) {
      recordAuthFailure(ip);
      return c.json({ error: 'انتهت صلاحية رابط التفعيل. يرجى طلب دعوة جديدة.' }, 400);
    }
  }

  const emailCheck = validatePasswordStrength(password, user.email);
  if (!emailCheck.ok) return c.json({ error: emailCheck.error }, 400);

  clearAuthFailure(ip);
  const nextVer = Math.max(1, Number(user.custom_fields?.tokenVersion || 0) + 1);
  const hashedNew = await hashPassword(password);
  const userFields = { ...(user.custom_fields || {}), tokenVersion: nextVer };
  delete userFields.resetToken;
  delete userFields.resetTokenHash;
  delete userFields.resetExpiresAt;

  // B7: Atomic conditional update (id + status='pending') prevents TOCTOU double-activation
  const updateData = {
    password_hash: hashedNew,
    status: 'active',
    invite_token: null,
    invite_expires_at: null,
    token_version: nextVer,
    custom_fields: userFields,
    updated_at: new Date().toISOString()
  };

  let actRes = await supabase
    .from('users')
    .update(updateData)
    .eq('id', user.id)
    .eq('status', 'pending')
    .select('id, name, name_en, email, role_id, status, avatar_color')
    .maybeSingle();

  if (actRes?.error && (actRes.error.code === '42703' || actRes.error.code === 'PGRST204' || String(actRes.error.message || '').includes('token_version'))) {
    delete updateData.token_version;
    actRes = await supabase
      .from('users')
      .update(updateData)
      .eq('id', user.id)
      .eq('status', 'pending')
      .select('id, name, name_en, email, role_id, status, avatar_color')
      .maybeSingle();
  }

  if (actRes?.error) {
    console.error('[Activate Error]', actRes.error.message);
    return c.json({ error: 'فشل تفعيل الحساب، يرجى المحاولة لاحقاً.' }, 500);
  }
  const updatedUser = actRes?.data;
  if (!updatedUser) {
    return c.json({ error: 'تم استخدام رابط التفعيل مسبقاً.' }, 400);
  }

  await incrementUserTokenVersion(null, user.id, userFields, nextVer - 1);
  setUserStatus(user.id, 'active');
  invalidateUsersCache();

  runInBackground(c, logAudit(supabase, {
    userId: user.id,
    action: 'activate_account',
    entityType: 'user',
    entityId: user.id
  }).catch(() => {}));

  // B4: Enforce mandatory Passkey 2FA if passkeys already exist on this account
  if (user.custom_fields?.requirePasskey2fa === true && Array.isArray(user.custom_fields?.passkeys) && user.custom_fields.passkeys.length > 0) {
    const preauthSet = await setPasskey2faPreauthCookie(c, user.id);
    return c.json({
      ok: true,
      requiresPasskey2fa: true,
      email: user.email,
      preauthReady: Boolean(preauthSet)
    });
  }

  const clientFpt = await computeClientFingerprint(c, c.env.JWT_SECRET);
  const clientDeviceFpt = await computeDeviceFingerprint(c, c.env.JWT_SECRET);
  const nowSec = Math.floor(Date.now() / 1000);
  const sid = crypto.randomUUID();
  const payload = {
    userId: updatedUser.id,
    roleId: updatedUser.role_id,
    v: nextVer,
    jti: crypto.randomUUID(),
    sid,
    iat: nowSec,
    authTime: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    exp: nowSec + 7 * 24 * 60 * 60,
    absExp: nowSec + MAX_ABSOLUTE_SESSION_SECONDS
  };
  const sessionToken = await sign(payload, c.env.JWT_SECRET, 'HS256');
  setSessionCookie(c, sessionToken, 604800);

  runInBackground(c, recordLoginDevice(c, supabase, updatedUser, {
    jti: payload.jti,
    sid,
    authMethod: 'invite_activate'
  }).catch(() => {}));

  return c.json({ ok: true, user: toCamelCase(updatedUser) });
});

// GET /api/auth/devices — Strictly scoped to the authenticated user (no IDOR).
// Admin impersonation sessions are never logged into the target user's device history.
app.get('/devices', async (c) => {
  if (c.get('isDemo')) {
    return c.json({
      ok: true,
      isDemo: true,
      isImpersonated: false,
      devices: getDemoDevices()
    });
  }
  const userId = c.get('userId');
  if (!userId) return c.json({ error: 'غير مصرح.' }, 401);
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const isImpersonated = Boolean(c.get('isImpersonated') || c.get('impersonatedBy'));
  const currentJti = isImpersonated ? null : (c.get('sessionJti') || null);
  const currentSid = isImpersonated ? null : (c.get('sessionSid') || null);
  const devices = await listUserDevices(supabase, userId, { currentJti, currentSid, isImpersonated });

  return c.json({
    ok: true,
    isDemo: false,
    isImpersonated,
    devices
  });
});

// DELETE /api/auth/devices/:deviceId — Revoke a single recent device session for the authenticated user
app.delete('/devices/:deviceId', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ ok: true, isDemo: true, revoked: true, deviceId: c.req.param('deviceId') });
  }
  const userId = c.get('userId');
  if (!userId) return c.json({ error: 'غير مصرح.' }, 401);
  if (c.get('isImpersonated') || c.get('impersonatedBy')) {
    return c.json({ error: 'لا يمكن إنهاء جلسات أجهزة المستخدم أثناء وضع المعاينة الإدارية.' }, 403);
  }
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const deviceId = c.req.param('deviceId');
  const res = await revokeUserDevice(supabase, userId, deviceId);
  if (!res.ok) {
    return c.json({ error: res.error }, res.status || 400);
  }

  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'revoke_device',
    entityType: 'user',
    entityId: userId,
    details: { deviceId }
  }).catch(() => {}));

  return c.json(res);
});

// GET /api/auth/realtime-token — Issue short-lived HS256 JWT for Supabase Realtime private channels
app.get('/realtime-token', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isDemo = Boolean(c.get('isDemo') || userId === 'usr_demo');

  c.header('Cache-Control', 'no-store');
  if (!userId) return c.json({ error: 'غير مصرح' }, 401);
  if (isDemo) return c.json({ error: 'الوضع التجريبي معزول ولا يتصل بالقنوات الحية' }, 403);

  const realtimeSecret = c.env?.SUPABASE_JWT_SECRET;
  if (!realtimeSecret || typeof realtimeSecret !== 'string' || realtimeSecret.trim().length < 16) {
    return c.json({ ok: true, configured: false });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  const isAdmin = isGlobalAdmin(userId, roleId);
  const projectIdSet = new Set();

  if (isAdmin) {
    // Global admins subscribe solely to ['org_global', 'user:<id>', 'admin_all']; skip listing every project ID
  } else {
    let canViewAll = roleId === 'portfolio_manager' || roleId === 'account_permissions_manager';
    if (!canViewAll && roleId) {
      const roles = await getCachedRoles(supabase);
      const roleRow = (roles || []).find(r => r.id === roleId);
      const rPerms = Array.isArray(roleRow?.permissions) ? roleRow.permissions : [];
      canViewAll = rPerms.includes('*') || rPerms.includes('view_all_projects') || rPerms.includes('manage_projects');
    }
    if (canViewAll) {
      const { data: allActive } = await supabase.from('projects').select('id').is('deleted_at', null);
      for (const p of allActive || []) {
        if (p?.id) projectIdSet.add(p.id);
      }
    } else {
      const [{ data: managed }, { data: memberships }] = await Promise.all([
        supabase.from('projects').select('id').eq('manager_id', userId).is('deleted_at', null),
        supabase.from('project_members').select('project_id').eq('user_id', userId)
      ]);
      for (const p of managed || []) {
        if (p?.id) projectIdSet.add(p.id);
      }
      const memberProjectIds = Array.from(new Set((memberships || []).map((m) => m?.project_id).filter(Boolean)));
      if (memberProjectIds.length > 0) {
        const { data: activeProjects } = await supabase
          .from('projects')
          .select('id')
          .in('id', memberProjectIds)
          .is('deleted_at', null);
        for (const p of activeProjects || []) {
          if (p?.id) projectIdSet.add(p.id);
        }
      }
    }
  }

  const expiresIn = 600; // 10 minutes
  const nowSec = Math.floor(Date.now() / 1000);
  const token = await sign(
    {
      sub: userId,
      role: 'authenticated',
      aud: 'authenticated',
      iss: 'darc-worker',
      iat: nowSec,
      exp: nowSec + expiresIn
    },
    realtimeSecret.trim(),
    'HS256'
  );

  const projectIds = Array.from(projectIdSet);
  // Global admins subscribe to a single `admin_all` channel instead of N project channels
  // so Supabase's 100-channel-per-connection cap is never exceeded as projects scale.
  const channels = isAdmin
    ? ['org_global', `user:${userId}`, 'admin_all']
    : ['org_global', `user:${userId}`, ...projectIds.slice(0, 90).map((pid) => `project:${pid}`)];

  return c.json({
    ok: true,
    configured: true,
    token,
    expiresIn,
    userId,
    isAdmin,
    projectIds,
    channels
  });
});

export default app;
