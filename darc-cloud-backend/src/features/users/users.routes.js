import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { invalidateUsersCache, invalidateBootstrapCache, setUserTokenVersion, setUserStatus, setUserRole } from '../../core/cache.js';
import { logAudit } from '../../core/audit.js';
import { toCamelCase, sanitizeUserCustomFields } from '../../utils/transformers.js';
import { hasPermission, isGlobalAdmin } from '../../utils/permissions.js';
import { computeClientFingerprint, computeDeviceFingerprint, runInBackground } from '../../core/security.js';
import { autoTranslateEntity } from '../../core/translate.service.js';
import { sendEmail, isEmailGatewayConfigured } from '../email/email.service.js';
import { hashPassword as hashPasswordV2, validatePasswordStrength, incrementUserTokenVersion } from '../auth/password.utils.js';

const isValidEntityId = (id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{3,64}$/.test(id);
const PRIVILEGED_ROLES = new Set(['admin', 'owner', 'superadmin']);
const VALID_USER_STATUSES = new Set(['active', 'inactive', 'pending']);

function escapeHtml(val) {
  return String(val ?? '').replace(/[&<>'"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
}

async function assertAssignableRole(supabase, currentRoleId, targetRoleId, currentUserId = null) {
  if (!isGlobalAdmin(currentUserId, currentRoleId) && PRIVILEGED_ROLES.has(targetRoleId)) {
    return { ok: false, status: 403, error: 'لا يمكن لغير مدير النظام تعيين رتبة مدير النظام.' };
  }
  const { data: targetRole } = await supabase.from('roles').select('id, permissions').eq('id', targetRoleId).is('deleted_at', null).maybeSingle();
  if (!targetRole) {
    return { ok: false, status: 400, error: 'الدور الوظيفي المحدد غير موجود.' };
  }
  if (!isGlobalAdmin(currentUserId, currentRoleId)) {
    const targetPerms = Array.isArray(targetRole.permissions) ? targetRole.permissions : [];
    if (targetPerms.includes('*')) {
      return { ok: false, status: 403, error: 'لا يمكن منح رتبة ذات صلاحية كاملة (*) إلا من قِبل مدير النظام.' };
    }
    const { data: callerRole } = await supabase.from('roles').select('permissions').eq('id', currentRoleId).is('deleted_at', null).maybeSingle();
    const callerPerms = new Set(callerRole?.permissions || []);
    if (!callerPerms.has('*')) {
      for (const perm of targetPerms) {
        if (!callerPerms.has(perm)) {
          return { ok: false, status: 403, error: `لا يمكنك تعيين رتبة تحتوي على صلاحية (${perm}) لا تمتلكها.` };
        }
      }
    }
  }
  return { ok: true };
}

const app = new Hono();

const requireAdmin = async (c, next) => {
  if (!isGlobalAdmin(c.get('userId'), c.get('roleId'))) {
    return c.json({ error: 'غير مصرح لك بتنفيذ هذه العملية، هذه الصلاحية للمشرف فقط' }, 403);
  }
  await next();
};

const requireManageUsers = async (c, next) => {
  const currentRoleId = c.get('roleId');
  const currentUserId = c.get('userId');
  const supabase = c.get('supabase');
  if (isGlobalAdmin(currentUserId, currentRoleId) || (await hasPermission(supabase, currentUserId, currentRoleId, 'manage_users'))) {
    return await next();
  }
  return c.json({ error: 'غير مصرح لك بتنفيذ هذه العملية، هذه الصلاحية لمدراء المستخدمين فقط' }, 403);
};


app.use('*', async (c, next) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في بيئة العرض التجريبية.' }, 403);
  }
  if (c.req.method !== 'GET' && c.req.method !== 'HEAD' && (c.get('isImpersonated') || c.get('impersonatedBy'))) {
    return c.json({ error: 'لا يمكن تنفيذ هذه العملية أثناء وضع المعاينة الإدارية.' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }
  c.set('supabase', supabase);
  await next();
});

app.get('/', async (c) => {
  const currentUserId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  const callerIsAdmin = isGlobalAdmin(currentUserId, roleId);
  const [canViewActivity, canManageUsers, canManageExisting] = callerIsAdmin
    ? [true, true, true]
    : await Promise.all([
        hasPermission(supabase, currentUserId, roleId, 'view_user_activity'),
        hasPermission(supabase, currentUserId, roleId, 'manage_users'),
        hasPermission(supabase, currentUserId, roleId, 'manage_existing_account_permissions')
      ]);
  const canSeeFullDirectory = canManageUsers || canManageExisting;
  const { data, error } = await supabase.from('users').select('*');
  if (error) throw error;
  let rows = data || [];
  if (!canSeeFullDirectory) {
    rows = rows.filter(u => u.status === 'active');
  }
  let list = rows.map(u => ({
    id: u.id,
    name: u.name,
    name_en: u.name_en,
    email: u.email,
    job_title_ar: u.job_title_ar || '',
    job_title_en: u.job_title_en || '',
    role_id: u.role_id,
    status: u.status,
    avatar_color: u.avatar_color,
    avatar_url: u.avatar_url || u.custom_fields?.avatarUrl || null,
    specialty: u.specialty || u.custom_fields?.specialty || '',
    ...(canSeeFullDirectory || u.id === currentUserId ? {
      phone: u.phone || u.custom_fields?.phone || null
    } : {}),
    custom_fields: sanitizeUserCustomFields(u.custom_fields),
    ...(canViewActivity ? {
      last_login_at: u.last_login_at || u.custom_fields?.lastLoginAt || null,
      last_active_at: u.last_active_at || u.custom_fields?.lastActiveAt || null
    } : {})
  }));
  
  // Stealth Super Admin & Developer: Ahmad is completely invisible to ANY other user
  if (currentUserId !== 'usr_ahmad') {
    list = list.filter(u => u.id !== 'usr_ahmad');
  }
  return c.json({ users: toCamelCase(list) });
});

// PATCH /api/users/me — Self profile update for any authenticated user
app.patch('/me', async (c) => {
  const currentUserId = c.get('userId');
  if (!currentUserId) return c.json({ error: 'غير مصرح.' }, 401);
  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');

  const { data: userRec } = await supabase.from('users').select('custom_fields, job_title_ar, job_title_en').eq('id', currentUserId).maybeSingle();
  // Preserve internal auth fields (tokenVersion, etc.) in DB so profile edits never resurrect revoked JWTs
  const customFields = { ...(userRec?.custom_fields || {}) };
  delete customFields.__proto__;
  delete customFields.constructor;
  delete customFields.prototype;

  const updates = {
    updated_at: new Date().toISOString()
  };
  if (body.nameAr !== undefined || body.name !== undefined) {
    const raw = String(body.nameAr || body.name || '').trim();
    if (raw) updates.name = raw.slice(0, 100);
  }
  if (body.nameEn !== undefined) {
    updates.name_en = String(body.nameEn || '').trim().slice(0, 100);
  }
  if (body.jobTitleAr !== undefined) {
    updates.job_title_ar = String(body.jobTitleAr || '').trim().slice(0, 100);
  }
  if (body.jobTitleEn !== undefined) {
    updates.job_title_en = String(body.jobTitleEn || '').trim().slice(0, 100);
  }
  if (body.avatarColor !== undefined && /^#[0-9a-f]{6}$/i.test(body.avatarColor)) {
    updates.avatar_color = body.avatarColor;
  }

  if (body.specialty !== undefined) {
    const validSpecs = ['architecture', 'structure', 'mep', 'interior', 'landscape', 'civil', 'project_management', 'general'];
    if (body.specialty === null || body.specialty === '') {
      updates.specialty = null;
      customFields.specialty = null;
    } else if (validSpecs.includes(body.specialty)) {
      updates.specialty = body.specialty;
      customFields.specialty = body.specialty;
    }
  }

  if (body.avatarUrl !== undefined) {
    if (body.avatarUrl === null || body.avatarUrl === '') {
      customFields.avatarUrl = null;
      updates.avatar_url = null;
    } else {
      if (typeof body.avatarUrl !== 'string') {
        return c.json({ error: 'صيغة رابط الصورة الشخصية غير صالحة' }, 400);
      }
      if (body.avatarUrl.length > 250 * 1024) {
        return c.json({ error: 'حجم بيانات الصورة كبير جداً ويتجاوز الحد الأقصى المسموح به (250KB). يرجى ضغط الصورة.' }, 400);
      }
      const isSafeRaster = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(body.avatarUrl);
      const isHttpsOrRelative = body.avatarUrl.startsWith('https://') || (body.avatarUrl.startsWith('/') && !body.avatarUrl.startsWith('//'));
      const isDangerousSvgOrScript = /\.svg($|\?)|<|>|["'\s]|javascript:/i.test(body.avatarUrl);
      if ((!isSafeRaster && !isHttpsOrRelative) || isDangerousSvgOrScript) {
        return c.json({ error: 'نوع ملف الصورة غير مدعوم أو غير آمن. يرجى استخدام صورة نقطية آمنة (PNG, JPEG, WebP).' }, 400);
      }
      customFields.avatarUrl = body.avatarUrl;
      updates.avatar_url = body.avatarUrl;
    }
  }

  if (body.calendarSystem !== undefined) {
    if (['gregorian', 'hijri'].includes(body.calendarSystem)) {
      customFields.calendarSystem = body.calendarSystem;
    }
  }

  if (body.phone !== undefined) {
    if (body.phone === null || body.phone === '') {
      customFields.phone = null;
    } else {
      const cleanPhone = String(body.phone).trim().replace(/[\s\-\(\)]/g, '');
      if (!/^\+?[0-9]{7,16}$/.test(cleanPhone)) {
        return c.json({ error: 'صيغة رقم الواتساب غير صالحة. يرجى إدخال رقم هاتف صحيح مع مفتاح الدولة (مثال: +966501234567).' }, 400);
      }
      customFields.phone = cleanPhone;
    }
  }

  updates.custom_fields = customFields;

  let { data, error } = await supabase.from('users').update(updates).eq('id', currentUserId).select().single();
  // If column does not exist in DB yet (e.g., avatar_url before schema migration)
  if (error && (error.code === '42703' || error.code === 'PGRST204' || (error.message && error.message.includes('column')))) {
    delete updates.avatar_url;
    const retry = await supabase.from('users').update(updates).eq('id', currentUserId).select().single();
    data = retry.data;
    error = retry.error;
  }
  if (error) {
    console.error('[Update Profile Error]', error.message);
    return c.json({ error: 'فشل تحديث البيانات الشخصية، يرجى المحاولة لاحقاً.' }, 500);
  }

  invalidateUsersCache();
  invalidateBootstrapCache();
  if (data) {
    const jtChanged = updates.job_title_ar !== undefined && updates.job_title_ar !== userRec?.job_title_ar;
    const jtEnExplicit = updates.job_title_en !== undefined && updates.job_title_en !== userRec?.job_title_en;
    if (jtChanged && !jtEnExplicit) {
      runInBackground(c, autoTranslateEntity(c.env, supabase, {
        table: 'users',
        id: currentUserId,
        isDemo: Boolean(c.get('isDemo')),
        userId: currentUserId,
        pairs: [
          { sourceText: data.job_title_ar, targetValue: data.job_title_en, targetColumn: 'job_title_en', maxLen: 100, force: true }
        ]
      }));
    }
    delete data.password_hash;
    delete data.invite_token;
    data.avatar_url = data.avatar_url || data.custom_fields?.avatarUrl || null;
    data.phone = data.phone || data.custom_fields?.phone || null;
    data.custom_fields = sanitizeUserCustomFields(data.custom_fields);
  }
  return c.json({ ok: true, user: toCamelCase(data) });
});

app.post('/', requireManageUsers, async (c) => {
  // Creating a new user
  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');
  const currentRoleId = c.get('roleId');
  const targetRoleId = typeof body.roleId === 'string' && body.roleId.trim() ? body.roleId.trim() : 'team_member';

  const roleCheck = await assertAssignableRole(supabase, currentRoleId, targetRoleId, c.get('userId'));
  if (!roleCheck.ok) {
    return c.json({ error: roleCheck.error }, roleCheck.status);
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ error: 'صيغة البريد الإلكتروني غير صالحة.' }, 400);
  }
  const name = typeof (body.nameAr ?? body.name) === 'string' ? String(body.nameAr ?? body.name).trim().slice(0, 100) : '';
  if (!name) {
    return c.json({ error: 'اسم العضو مطلوب.' }, 400);
  }

  const { data: existingUser } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
  if (existingUser) {
    return c.json({ error: 'هذا البريد الإلكتروني مسجل مسبقاً لمستخدم آخر.' }, 400);
  }

  const { default: cryptoMod } = await import('node:crypto');
  const id = 'usr_' + cryptoMod.randomBytes(6).toString('hex');
  
  let cleanPhone = null;
  if (body.phone !== undefined && body.phone !== null && String(body.phone).trim()) {
    cleanPhone = String(body.phone).trim().replace(/[\s\-\(\)]/g, '');
    if (!/^\+?[0-9]{7,16}$/.test(cleanPhone)) {
      return c.json({ error: 'صيغة رقم الواتساب غير صالحة. يرجى إدخال رقم صحيح مع مفتاح الدولة.' }, 400);
    }
  }

  const customFields = cleanPhone ? { phone: cleanPhone } : {};

  const userData = {
    id,
    name,
    name_en: typeof body.nameEn === 'string' ? body.nameEn.trim().slice(0, 100) || name : name,
    email,
    job_title_ar: typeof body.jobTitleAr === 'string' ? body.jobTitleAr.trim().slice(0, 100) : '',
    job_title_en: typeof body.jobTitleEn === 'string' ? body.jobTitleEn.trim().slice(0, 100) : '',
    role_id: targetRoleId,
    status: 'pending',
    avatar_color: (typeof body.avatarColor === 'string' && /^#[0-9a-f]{6}$/i.test(body.avatarColor)) ? body.avatarColor : '#0d6269',
    custom_fields: customFields
  };
  
  const { data, error } = await supabase.from('users').insert([userData]).select().single();
  if (error) throw error;
  
  invalidateUsersCache();
  invalidateBootstrapCache();

  if (data) {
    runInBackground(c, autoTranslateEntity(c.env, supabase, {
      table: 'users',
      id: data.id,
      isDemo: Boolean(c.get('isDemo')),
      userId: c.get('userId'),
      pairs: [
        { sourceText: data.job_title_ar, targetValue: data.job_title_en, targetColumn: 'job_title_en', maxLen: 100 }
      ]
    }));
    delete data.password_hash;
    delete data.invite_token;
    data.phone = data.phone || data.custom_fields?.phone || null;
    data.custom_fields = sanitizeUserCustomFields(data.custom_fields);
  }

  return c.json({ ok: true, user: toCamelCase(data) });
});

app.patch('/:id', async (c) => {
  const userId = c.req.param('id');
  if (!isValidEntityId(userId)) {
    return c.json({ error: 'معرف المستخدم غير صالح' }, 400);
  }
  const currentUserId = c.get('userId');
  const currentRoleId = c.get('roleId');
  const supabase = c.get('supabase');

  if ((userId === 'usr_ahmad' || userId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن تعديل أو تعطيل حساب مدير ومطور النظام.' }, 403);
  }

  const hasManageUsers = isGlobalAdmin(currentUserId, currentRoleId) ||
    (await hasPermission(supabase, currentUserId, currentRoleId, 'manage_users'));
  const hasPermOnly = !hasManageUsers &&
    (await hasPermission(supabase, currentUserId, currentRoleId, 'manage_existing_account_permissions'));

  if (!hasManageUsers && !hasPermOnly) {
    return c.json({ error: 'غير مصرح لك بتنفيذ هذه العملية، هذه الصلاحية للمشرف فقط' }, 403);
  }

  const { data: targetUser } = await supabase.from('users').select('id, email, role_id, status, custom_fields, job_title_ar, job_title_en').eq('id', userId).maybeSingle();
  if (!targetUser) {
    return c.json({ error: 'المستخدم غير موجود' }, 404);
  }

  const body = await c.req.json().catch(() => ({}));

  // If not global admin, enforce strict privilege escalation & account hijacking guards
  if (!isGlobalAdmin(currentUserId, currentRoleId)) {
    if (PRIVILEGED_ROLES.has(targetUser.role_id)) {
      return c.json({ error: 'لا يمكن لغير مدير النظام تعديل حسابات مدراء النظام.' }, 403);
    }
    const targetRoleCheck = await assertAssignableRole(supabase, currentRoleId, targetUser.role_id, currentUserId);
    if (!targetRoleCheck.ok) {
      return c.json({ error: 'لا يمكنك تعديل حساب يمتلك صلاحيات أعلى من صلاحياتك.' }, 403);
    }
    if (userId === currentUserId) {
      if (body.roleId !== undefined && body.roleId !== targetUser.role_id) {
        return c.json({ error: 'لا يمكنك تعديل رتبة حسابك الخاص.' }, 403);
      }
      if (body.status !== undefined && body.status !== targetUser.status) {
        return c.json({ error: 'لا يمكنك تعديل حالة حسابك الخاص.' }, 403);
      }
    }
    if (hasPermOnly) {
      // manage_existing_account_permissions only permits changing roleId on existing non-privileged accounts
      const forbiddenFields = ['name', 'nameAr', 'nameEn', 'email', 'jobTitleAr', 'jobTitleEn', 'status', 'specialty', 'phone'];
      for (const f of forbiddenFields) {
        if (body[f] !== undefined) {
          return c.json({ error: 'صلاحيتك تقتصر على تعديل أدوار الحسابات الموجودة فقط.' }, 403);
        }
      }
    }
    if (body.email !== undefined) {
      const incomingEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (incomingEmail !== String(targetUser.email || '').toLowerCase()) {
        return c.json({ error: 'لا يمكن تعديل البريد الإلكتروني للحسابات إلا من قِبل مدير النظام.' }, 403);
      }
    }
  }
  
  const updates = {};
  if (body.nameAr !== undefined || body.name !== undefined) {
    const rawName = body.nameAr !== undefined ? body.nameAr : body.name;
    const trimmedName = typeof rawName === 'string' ? rawName.trim().slice(0, 100) : '';
    if (!trimmedName) return c.json({ error: 'اسم العضو مطلوب.' }, 400);
    updates.name = trimmedName;
  }
  if (body.nameEn !== undefined) {
    updates.name_en = typeof body.nameEn === 'string' ? body.nameEn.trim().slice(0, 100) : '';
  }
  if (body.email !== undefined) {
    const newEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      return c.json({ error: 'صيغة البريد الإلكتروني غير صالحة.' }, 400);
    }
    if (newEmail !== String(targetUser.email || '').toLowerCase()) {
      const { data: duplicate } = await supabase.from('users').select('id').eq('email', newEmail).neq('id', userId).maybeSingle();
      if (duplicate) {
        return c.json({ error: 'هذا البريد الإلكتروني مسجل مسبقاً لمستخدم آخر.' }, 400);
      }
      updates.email = newEmail;
    }
  }
  if (body.jobTitleAr !== undefined) updates.job_title_ar = typeof body.jobTitleAr === 'string' ? body.jobTitleAr.trim().slice(0, 100) : '';
  if (body.jobTitleEn !== undefined) updates.job_title_en = typeof body.jobTitleEn === 'string' ? body.jobTitleEn.trim().slice(0, 100) : '';
  if (body.roleId !== undefined) {
    if (typeof body.roleId !== 'string' || !body.roleId.trim()) {
      return c.json({ error: 'معرف الدور غير صالح.' }, 400);
    }
    const nextRoleId = body.roleId.trim();
    if (nextRoleId !== targetUser.role_id) {
      const roleCheck = await assertAssignableRole(supabase, currentRoleId, nextRoleId, currentUserId);
      if (!roleCheck.ok) {
        return c.json({ error: roleCheck.error }, roleCheck.status);
      }
    }
    updates.role_id = nextRoleId;
  }
  if (body.status !== undefined) {
    if (!VALID_USER_STATUSES.has(body.status)) {
      return c.json({ error: 'حالة المستخدم غير صالحة.' }, 400);
    }
    updates.status = body.status;
  }

  if (body.specialty !== undefined) {
    const validSpecs = ['architecture', 'structure', 'mep', 'interior', 'landscape', 'civil', 'project_management', 'general'];
    if (body.specialty === null || body.specialty === '') {
      updates.specialty = null;
    } else if (validSpecs.includes(body.specialty)) {
      updates.specialty = body.specialty;
    }
  }

  if (body.phone !== undefined) {
    const customFields = { ...(targetUser.custom_fields || {}) };
    if (body.phone === null || body.phone === '') {
      customFields.phone = null;
    } else {
      const cleanPhone = String(body.phone).trim().replace(/[\s\-\(\)]/g, '');
      if (!/^\+?[0-9]{7,16}$/.test(cleanPhone)) {
        return c.json({ error: 'صيغة رقم الواتساب غير صالحة. يرجى إدخال رقم صحيح مع مفتاح الدولة.' }, 400);
      }
      customFields.phone = cleanPhone;
    }
    updates.custom_fields = customFields;
  }

  // Privilege Revocation Shield (CWE-270): Revoke existing sessions only if role, email, or inactive status actually changed
  const roleChanged = updates.role_id !== undefined && updates.role_id !== targetUser.role_id;
  const emailChanged = updates.email !== undefined && updates.email !== String(targetUser.email || '').toLowerCase();
  const deactivated = updates.status === 'inactive';
  if (roleChanged || emailChanged || deactivated) {
    const baseCF = updates.custom_fields || targetUser.custom_fields || {};
    const incRes = await incrementUserTokenVersion(supabase, userId, baseCF, 1);
    updates.custom_fields = incRes.nextFields || { ...baseCF, tokenVersion: incRes.nextVer };
    setUserTokenVersion(userId, incRes.nextVer);
    if (roleChanged) setUserRole(userId, updates.role_id);
  }

  updates.updated_at = new Date().toISOString();
  
  const { data, error } = await supabase.from('users').update(updates).eq('id', userId).select().single();
  if (error) throw error;

  if (updates.status) setUserStatus(userId, updates.status);
  invalidateUsersCache();
  invalidateBootstrapCache();

  if (data) {
    const jtChanged = updates.job_title_ar !== undefined && updates.job_title_ar !== targetUser?.job_title_ar;
    const jtEnExplicit = updates.job_title_en !== undefined && updates.job_title_en !== targetUser?.job_title_en;
    if (jtChanged && !jtEnExplicit) {
      runInBackground(c, autoTranslateEntity(c.env, supabase, {
        table: 'users',
        id: userId,
        isDemo: Boolean(c.get('isDemo')),
        userId: currentUserId,
        pairs: [
          { sourceText: data.job_title_ar, targetValue: data.job_title_en, targetColumn: 'job_title_en', maxLen: 100, force: true }
        ]
      }));
    }
    delete data.password_hash;
    delete data.invite_token;
    data.phone = data.phone || data.custom_fields?.phone || null;
    data.custom_fields = sanitizeUserCustomFields(data.custom_fields);
  }
  
  return c.json({ ok: true, user: toCamelCase(data) });
});

app.post('/:id/deactivate', requireManageUsers, async (c) => {
  const targetId = c.req.param('id');
  if (!isValidEntityId(targetId)) return c.json({ error: 'معرف غير صالح' }, 400);
  const currentUserId = c.get('userId');
  const currentRoleId = c.get('roleId');
  if (targetId === currentUserId) return c.json({ error: 'لا يمكنك تعطيل حسابك الخاص.' }, 400);
  if ((targetId === 'usr_ahmad' || targetId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن تعديل أو تعطيل حساب مدير ومطور النظام.' }, 403);
  }
  const supabase = c.get('supabase');
  const { data: user } = await supabase.from('users').select('role_id, custom_fields').eq('id', targetId).maybeSingle();
  if (!user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (PRIVILEGED_ROLES.has(user.role_id) && !isGlobalAdmin(currentUserId, currentRoleId)) {
    return c.json({ error: 'لا يمكن لغير مدير النظام تعطيل حسابات مدراء النظام.' }, 403);
  }
  const roleScopeErr = await assertAssignableRole(supabase, currentRoleId, user.role_id, currentUserId);
  if (!roleScopeErr.ok) return c.json({ error: roleScopeErr.error }, roleScopeErr.status);
  const incRes = await incrementUserTokenVersion(supabase, targetId, user.custom_fields || {}, 1);
  const newFields = incRes.nextFields || { ...(user.custom_fields || {}), tokenVersion: incRes.nextVer };
  const { error } = await supabase.from('users').update({ status: 'inactive', custom_fields: newFields, updated_at: new Date().toISOString() }).eq('id', targetId);
  if (error) throw error;
  setUserTokenVersion(targetId, incRes.nextVer);
  setUserStatus(targetId, 'inactive');
  invalidateUsersCache();
  invalidateBootstrapCache();
  return c.json({ ok: true });
});

app.delete('/:id', requireManageUsers, async (c) => {
  const targetId = c.req.param('id');
  if (!isValidEntityId(targetId)) return c.json({ error: 'معرف غير صالح' }, 400);
  const currentUserId = c.get('userId');
  const currentRoleId = c.get('roleId');
  if (targetId === currentUserId) return c.json({ error: 'لا يمكنك تعطيل حسابك الخاص.' }, 400);
  if ((targetId === 'usr_ahmad' || targetId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن تعديل أو تعطيل حساب مدير ومطور النظام.' }, 403);
  }
  const supabase = c.get('supabase');
  const { data: user } = await supabase.from('users').select('role_id, custom_fields').eq('id', targetId).maybeSingle();
  if (!user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (PRIVILEGED_ROLES.has(user.role_id) && !isGlobalAdmin(currentUserId, currentRoleId)) {
    return c.json({ error: 'لا يمكن لغير مدير النظام تعطيل أو حذف حسابات مدراء النظام.' }, 403);
  }
  const roleScopeErr = await assertAssignableRole(supabase, currentRoleId, user.role_id, currentUserId);
  if (!roleScopeErr.ok) return c.json({ error: roleScopeErr.error }, roleScopeErr.status);
  const incRes = await incrementUserTokenVersion(supabase, targetId, user.custom_fields || {}, 1);
  const newFields = incRes.nextFields || { ...(user.custom_fields || {}), tokenVersion: incRes.nextVer };
  const { error } = await supabase.from('users').update({ status: 'inactive', custom_fields: newFields, updated_at: new Date().toISOString() }).eq('id', targetId);
  if (error) throw error;
  setUserStatus(targetId, 'inactive');
  invalidateUsersCache();
  invalidateBootstrapCache();
  runInBackground(c, logAudit(supabase, { userId: currentUserId, action: 'deactivate_user', entityType: 'user', entityId: targetId }).catch(() => {}));
  return c.json({ ok: true });
});

app.post('/:id/force-password', requireManageUsers, async (c) => {
  const targetId = c.req.param('id');
  if (!isValidEntityId(targetId)) return c.json({ error: 'معرف غير صالح' }, 400);
  const currentUserId = c.get('userId');
  const currentRoleId = c.get('roleId');
  if ((targetId === 'usr_ahmad' || targetId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن تعديل كلمة مرور حساب مدير ومطور النظام.' }, 403);
  }
  const supabase = c.get('supabase');
  const body = await c.req.json().catch(() => ({}));
  const rawPassword = body.newPassword !== undefined ? body.newPassword : body.password;
  const newPassword = typeof rawPassword === 'string' ? rawPassword : '';
  const pwCheck = validatePasswordStrength(newPassword);
  if (!pwCheck.ok) return c.json({ error: pwCheck.error }, 400);

  const { data: user } = await supabase.from('users').select('role_id, email, custom_fields').eq('id', targetId).maybeSingle();
  if (!user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (PRIVILEGED_ROLES.has(user.role_id) && !isGlobalAdmin(currentUserId, currentRoleId)) {
    return c.json({ error: 'لا يمكن لغير مدير النظام تغيير كلمة مرور حسابات مدراء النظام.' }, 403);
  }
  const roleScopeErr = await assertAssignableRole(supabase, currentRoleId, user.role_id, currentUserId);
  if (!roleScopeErr.ok) return c.json({ error: roleScopeErr.error }, roleScopeErr.status);
  const incRes = await incrementUserTokenVersion(supabase, targetId, user.custom_fields || {}, 1);
  const newFields = { ...(incRes.nextFields || user.custom_fields || {}), tokenVersion: incRes.nextVer };
  delete newFields.resetToken;
  delete newFields.resetTokenHash;
  delete newFields.resetExpiresAt;

  const hashedNew = await hashPasswordV2(newPassword);
  const updates = { password_hash: hashedNew, status: 'active', custom_fields: newFields, updated_at: new Date().toISOString() };
  const { error } = await supabase.from('users').update(updates).eq('id', targetId);
  if (error) throw error;
  setUserStatus(targetId, 'active');
  invalidateUsersCache();
  invalidateBootstrapCache();
  runInBackground(c, logAudit(supabase, { userId: currentUserId, action: 'force_password_reset', entityType: 'user', entityId: targetId }).catch(() => {}));
  return c.json({ ok: true });
});

app.post('/:id/invite', requireManageUsers, async (c) => {
  const targetId = c.req.param('id');
  if (!isValidEntityId(targetId)) return c.json({ error: 'معرف غير صالح' }, 400);
  const currentUserId = c.get('userId');
  const currentRoleId = c.get('roleId');
  if ((targetId === 'usr_ahmad' || targetId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن دعوة حساب مدير ومطور النظام.' }, 403);
  }
  const supabase = c.get('supabase');
  const { data: user, error } = await supabase.from('users').select('id, role_id, status, email, name, name_en').eq('id', targetId).maybeSingle();
  if (error || !user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (PRIVILEGED_ROLES.has(user.role_id) && !isGlobalAdmin(currentUserId, currentRoleId)) {
    return c.json({ error: 'لا يمكن لغير مدير النظام دعوة حسابات برتبة مدير النظام.' }, 403);
  }
  const roleScopeErr = await assertAssignableRole(supabase, currentRoleId, user.role_id, currentUserId);
  if (!roleScopeErr.ok) return c.json({ error: roleScopeErr.error }, roleScopeErr.status);
  // B4: Invites are strictly restricted to pending (unactivated) accounts to prevent overwriting active accounts or bypassing 2FA
  if (user.status !== 'pending') {
    return c.json({ error: 'لا يمكن إرسال رابط تفعيل لحساب مفعل بالفعل. استخدم إعادة تعيين كلمة المرور بدلاً من ذلك.' }, 400);
  }
  if (!user.email) return c.json({ error: 'لا يوجد بريد إلكتروني لهذا المستخدم.' }, 400);

  // Generate invite token and store SHA-256 hash at rest (never store raw secret in DB)
  const { default: cryptoMod } = await import('node:crypto');
  const token = cryptoMod.randomBytes(24).toString('hex');
  const hashedInviteToken = `sha256:${cryptoMod.createHash('sha256').update(token).digest('hex')}`;
  const expires = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString();
  const { error: inviteErr } = await supabase.from('users').update({ invite_token: hashedInviteToken, invite_expires_at: expires }).eq('id', targetId);
  if (inviteErr) throw inviteErr;

  const activateUrl = `https://panel.darc-design.bond/#activate?token=${token}`;
  const userName = user.name || user.name_en || 'المهندس الكريم';
  const safeUserName = escapeHtml(userName);
  const subject = 'دعوة للانضمام إلى منصة DARC Design Team';
  const html = `
    <div style="font-family:sans-serif;direction:rtl;text-align:right;padding:24px;background:#0f172a;color:#f8fafc;border-radius:12px;max-width:560px;margin:auto;">
      <h2 style="color:#38bdf8;margin:0 0 14px;">دعوة للانضمام إلى فريق DARC</h2>
      <p style="color:#cbd5e1;font-size:14px;line-height:1.7;">مرحباً ${safeUserName}،<br>تمت دعوتك للانضمام إلى مساحة العمل الهندسية في منصة DARC Design Team. اضغط على الزر أدناه لتفعيل حسابك وتعيين كلمة المرور:</p>
      <div style="text-align:center;margin:28px 0;">
        <a href="${activateUrl}" style="background:#0284c7;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:8px;font-size:14px;font-weight:700;display:inline-block;box-shadow:0 4px 6px -1px rgba(0,0,0,0.3);">تفعيل الحساب الآن</a>
      </div>
      <p style="color:#94a3b8;font-size:12px;line-height:1.6;border-top:1px solid #1e293b;padding-top:14px;margin-top:20px;">
        هذا الرابط صالح لمدة 7 أيام.<br>
        رابط التفعيل المباشر: <span style="font-family:monospace;color:#38bdf8;">${activateUrl}</span>
      </p>
    </div>
  `;

  let emailSent = false;
  let emailError = null;
  try {
    const emailRes = await sendEmail(c.env, {
      to: user.email,
      subject,
      html,
      text: `مرحباً ${userName}،\n\nتمت دعوتك للانضمام إلى منصة DARC Design Team. يرجى تفعيل حسابك من خلال الرابط التالي:\n${activateUrl}`
    });
    emailSent = Boolean(emailRes.success && !emailRes.simulated);
    if (!emailRes.success) {
      emailError = emailRes.error || 'تعذر إرسال البريد عبر مزود الخدمة.';
    }
  } catch (err) {
    emailError = err.message;
    console.warn('[Invite Email Error]', err.message);
  }

  runInBackground(c, logAudit(supabase, { userId: currentUserId, action: 'invite_user', entityType: 'user', entityId: targetId }).catch(() => {}));

  const emailConfigured = isEmailGatewayConfigured(c.env);
  return c.json({
    ok: true,
    emailSent,
    emailConfigured,
    ...(emailError ? { emailError } : {}),
    ...(emailSent ? {} : { inviteUrl: activateUrl }),
    message: emailSent
      ? 'تم إرسال رابط التفعيل إلى بريد المستخدم بنجاح.'
      : (emailConfigured
          ? 'تم إنشاء رابط الدعوة، لكن تعذر إرسال البريد عبر مزود الخدمة.'
          : 'تم إنشاء رابط الدعوة والتفعيل بنجاح.')
  });
});

app.post('/:id/impersonate', requireAdmin, async (c) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'محظور: خاصية تقمص الحسابات معطلة تماماً في بيئة العرض التجريبية.' }, 403);
  }
  // B2: Strictly block chained impersonation (impersonated sessions cannot impersonate another user)
  if (c.get('isImpersonated') || c.get('impersonatedBy')) {
    return c.json({ error: 'محظور: لا يمكن بدء جلسة معاينة جديدة من داخل جلسة معاينة حالية.' }, 403);
  }
  const targetId = c.req.param('id');
  if (!isValidEntityId(targetId)) return c.json({ error: 'معرف غير صالح' }, 400);
  const currentUserId = c.get('userId');
  if ((targetId === 'usr_ahmad' || targetId === 'usr_ahmed') && currentUserId !== 'usr_ahmad') {
    return c.json({ error: 'محظور: لا يمكن الدخول كـ حساب مدير ومطور النظام.' }, 403);
  }
  const supabase = c.get('supabase');
  const { data: user, error } = await supabase.from('users').select('id, role_id, status, token_version, custom_fields').eq('id', targetId).maybeSingle();
  if (error || !user) return c.json({ error: 'المستخدم غير موجود.' }, 404);
  if (user.status !== 'active') {
    return c.json({ error: 'لا يمكن تقمص حساب غير مفعل أو موقوف.' }, 400);
  }
  const { sign } = await import('hono/jwt');
  const { setSessionCookie } = await import('../../core/cookie.js');
  const secret = c.env.JWT_SECRET;
  const tokenVer = Math.max(Number(user.token_version || 1), Number(user.custom_fields?.tokenVersion || 1));
  const nowSec = Math.floor(Date.now() / 1000);
  const exp = nowSec + 60 * 60 * 4; // Strict 4-hour fixed cap
  const clientFpt = await computeClientFingerprint(c, secret);
  const clientDeviceFpt = await computeDeviceFingerprint(c, secret);
  const token = await sign({
    userId: user.id,
    roleId: user.role_id,
    v: tokenVer,
    jti: crypto.randomUUID(),
    iat: nowSec,
    iss: 'darc-api',
    aud: 'darc-panel',
    fpt: clientFpt,
    dfpt: clientDeviceFpt,
    impBy: currentUserId,
    isImpersonated: true,
    noExtend: true,
    exp,
    absExp: exp
  }, secret, 'HS256');
  setSessionCookie(c, token, 60 * 60 * 4);
  await logAudit(supabase, { userId: currentUserId, action: 'impersonate', entityType: 'user', entityId: targetId });
  return c.json({ ok: true, user: { id: user.id, roleId: user.role_id } });
});

export default app;
