import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { invalidateRolesCache, hasPermission, isGlobalAdmin } from '../../utils/permissions.js';
import { invalidateRolesCache as invalidateCoreRolesCache, invalidateBootstrapCache } from '../../core/cache.js';
import { toCamelCase } from '../../utils/transformers.js';
import { generateSecureId, runInBackground } from '../../core/security.js';
import { autoTranslateEntity } from '../../core/translate.service.js';

const app = new Hono();

app.use('*', async (c, next) => {
  if (c.get('isDemo')) {
    return c.json({ error: 'غير متاح في بيئة العرض التجريبية.' }, 403);
  }
  const supabase = getDB(c.env);
  if (!supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }
  c.set('supabase', supabase);
  await next();
});

const requireManageRoles = async (c, next) => {
  const roleId = c.get('roleId');
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (isGlobalAdmin(userId, roleId) || (await hasPermission(supabase, userId, roleId, 'manage_roles'))) {
    return await next();
  }
  return c.json({ error: 'غير مصرح لك بتنفيذ هذه العملية، هذه الصلاحية لمدراء الأدوار فقط' }, 403);
};

app.post('/', requireManageRoles, async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');
  const currentRoleId = c.get('roleId');
  const isSuperAdmin = isGlobalAdmin(c.get('userId'), currentRoleId);

  if (!isSuperAdmin && body.permissions && body.permissions.includes('*')) {
    return c.json({ error: 'لا يمكن منح الصلاحية الكاملة (*) إلا من قِبل مدير النظام.' }, 403);
  }

  // Privilege Escalation Prevention (CWE-269):
  // Non-admins cannot grant permissions that they themselves do not possess
  if (!isSuperAdmin && Array.isArray(body.permissions)) {
    const { data: callerRole } = await supabase.from('roles').select('permissions').eq('id', currentRoleId).is('deleted_at', null).maybeSingle();
    const callerPerms = new Set(callerRole?.permissions || []);
    if (!callerPerms.has('*')) {
      for (const perm of body.permissions) {
        if (!callerPerms.has(perm)) {
          return c.json({ error: `لا يمكنك منح صلاحية (${perm}) لا تمتلكها في رتبتك الحالية.` }, 403);
        }
      }
    }
  }

  const nameAr = typeof body.nameAr === 'string' ? body.nameAr.trim().slice(0, 100) : '';
  if (!nameAr) {
    return c.json({ error: 'اسم الدور بالعربية مطلوب.' }, 400);
  }

  const id = generateSecureId('rol_');
  const safePerms = Array.isArray(body.permissions) ? body.permissions.filter(p => typeof p === 'string') : [];
  
  const roleData = {
    id,
    name_ar: nameAr,
    name_en: (typeof body.nameEn === 'string' && body.nameEn.trim()) ? body.nameEn.trim().slice(0, 100) : nameAr,
    description_ar: typeof body.descriptionAr === 'string' ? body.descriptionAr.trim().slice(0, 500) : '',
    description_en: (typeof body.descriptionEn === 'string' && body.descriptionEn.trim()) ? body.descriptionEn.trim().slice(0, 500) : (typeof body.descriptionAr === 'string' ? body.descriptionAr.trim().slice(0, 500) : ''),
    permissions: safePerms,
    built_in: false
  };
  
  const { data, error } = await supabase.from('roles').insert([roleData]).select().single();
  if (error) throw error;
  
  invalidateRolesCache();
  invalidateCoreRolesCache();
  invalidateBootstrapCache();

  runInBackground(c, autoTranslateEntity(c.env, supabase, {
    table: 'roles',
    id: data.id,
    isDemo: Boolean(c.get('isDemo')),
    userId: c.get('userId'),
    pairs: [
      { sourceText: data.name_ar, targetValue: data.name_en, targetColumn: 'name_en', maxLen: 100 },
      { sourceText: data.description_ar, targetValue: data.description_en, targetColumn: 'description_en', maxLen: 500 }
    ]
  }));

  return c.json({ ok: true, role: toCamelCase(data) });
});

const PROTECTED_SUPER_ROLES = new Set(['admin', 'owner', 'superadmin']);

app.patch('/:id', requireManageRoles, async (c) => {
  const roleId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(roleId)) {
    return c.json({ error: 'معرف الدور غير صالح' }, 400);
  }
  const currentRoleId = c.get('roleId');
  const isSuperAdmin = currentRoleId === 'admin' || currentRoleId === 'owner' || currentRoleId === 'superadmin' || c.get('userId') === 'usr_ahmad';
  if (PROTECTED_SUPER_ROLES.has(roleId) && !isSuperAdmin) {
    return c.json({ error: 'لا يمكن لغير مدير النظام تعديل دور المشرف العام.' }, 403);
  }

  // Privilege Escalation Prevention (CWE-269):
  // Non-admins cannot modify their own active role to elevate their permissions
  if (!isSuperAdmin && roleId === currentRoleId) {
    return c.json({ error: 'لا يمكنك تعديل صلاحيات رتبتك الحالية بنفسك لمنع تصعيد الصلاحيات (Privilege Escalation).' }, 403);
  }

  const body = await c.req.json().catch(() => ({}));
  const supabase = c.get('supabase');

  // Non-admins cannot grant permissions that they themselves do not possess
  if (!isSuperAdmin && Array.isArray(body.permissions)) {
    const { data: callerRole } = await supabase.from('roles').select('permissions').eq('id', currentRoleId).is('deleted_at', null).maybeSingle();
    const callerPerms = new Set(callerRole?.permissions || []);
    if (!callerPerms.has('*')) {
      for (const perm of body.permissions) {
        if (!callerPerms.has(perm)) {
          return c.json({ error: `لا يمكنك منح صلاحية (${perm}) لا تمتلكها في رتبتك الحالية.` }, 403);
        }
      }
    }
  }
  
  const { data: existingRole } = await supabase.from('roles').select('id, name_ar, name_en, description_ar, description_en').eq('id', roleId).maybeSingle();

  const updates = {};
  if (body.nameAr !== undefined) {
    const trimmed = typeof body.nameAr === 'string' ? body.nameAr.trim().slice(0, 100) : '';
    if (!trimmed) return c.json({ error: 'اسم الدور بالعربية لا يمكن أن يكون فارغاً.' }, 400);
    updates.name_ar = trimmed;
  }
  if (body.nameEn !== undefined) updates.name_en = typeof body.nameEn === 'string' ? body.nameEn.trim().slice(0, 100) : '';
  if (body.descriptionAr !== undefined) updates.description_ar = typeof body.descriptionAr === 'string' ? body.descriptionAr.trim().slice(0, 500) : '';
  if (body.descriptionEn !== undefined) updates.description_en = typeof body.descriptionEn === 'string' ? body.descriptionEn.trim().slice(0, 500) : '';
  if (body.permissions !== undefined) {
    let perms = Array.isArray(body.permissions) ? body.permissions.filter(p => typeof p === 'string') : [];
    if (!isSuperAdmin && perms.includes('*')) {
      return c.json({ error: 'لا يمكن منح الصلاحية الكاملة (*) إلا من قِبل مدير النظام.' }, 403);
    }
    if (PROTECTED_SUPER_ROLES.has(roleId) && !perms.includes('*')) {
      perms.push('*');
    }
    updates.permissions = perms;
  }

  if (Object.keys(updates).length === 0) {
    return c.json({ error: 'لا توجد بيانات لتحديثها.' }, 400);
  }
  
  const { data, error } = await supabase.from('roles').update(updates).eq('id', roleId).select().maybeSingle();
  if (error) throw error;
  if (!data) return c.json({ error: 'الدور غير موجود.' }, 404);
  
  invalidateRolesCache();
  invalidateCoreRolesCache();
  invalidateBootstrapCache();

  const roleNameChanged = updates.name_ar !== undefined && updates.name_ar !== existingRole?.name_ar;
  const roleNameEnExplicit = updates.name_en !== undefined && updates.name_en !== existingRole?.name_en;
  const roleDescChanged = updates.description_ar !== undefined && updates.description_ar !== existingRole?.description_ar;
  const roleDescEnExplicit = updates.description_en !== undefined && updates.description_en !== existingRole?.description_en;

  if ((roleNameChanged && !roleNameEnExplicit) || (roleDescChanged && !roleDescEnExplicit)) {
    runInBackground(c, autoTranslateEntity(c.env, supabase, {
      table: 'roles',
      id: roleId,
      isDemo: Boolean(c.get('isDemo')),
      userId: c.get('userId'),
      pairs: [
        ...(roleNameChanged && !roleNameEnExplicit ? [{ sourceText: data.name_ar, targetValue: data.name_en, targetColumn: 'name_en', maxLen: 100, force: true }] : []),
        ...(roleDescChanged && !roleDescEnExplicit ? [{ sourceText: data.description_ar, targetValue: data.description_en, targetColumn: 'description_en', maxLen: 500, force: true }] : [])
      ]
    }));
  }

  return c.json({ ok: true, role: toCamelCase(data) });
});

app.delete('/:id', requireManageRoles, async (c) => {
  const roleId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(roleId)) {
    return c.json({ error: 'معرف الدور غير صالح' }, 400);
  }
  const supabase = c.get('supabase');
  
  const BUILT_IN_ROLES = [
    'admin',
    'owner',
    'superadmin',
    'account_permissions_manager',
    'portfolio_manager',
    'project_manager',
    'discipline_lead',
    'reviewer',
    'team_member',
    'member',
    'site_supervisor',
    'viewer'
  ];
  if (BUILT_IN_ROLES.includes(roleId)) {
    return c.json({ error: 'لا يمكن حذف الأدوار الأساسية المضمنة في النظام.' }, 400);
  }

  const { data: existingRole } = await supabase.from('roles').select('built_in').eq('id', roleId).maybeSingle();
  if (!existingRole) {
    return c.json({ error: 'الدور غير موجود.' }, 404);
  }
  if (existingRole.built_in) {
    return c.json({ error: 'لا يمكن حذف الأدوار الأساسية المضمنة في النظام.' }, 400);
  }

  // Prevent leaving orphan accounts by verifying no active users are assigned to this role
  const { count } = await supabase.from('users').select('id', { count: 'exact', head: true }).eq('role_id', roleId);
  if (count && count > 0) {
    return c.json({ error: `لا يمكن حذف هذا الدور لوجود ${count} مستخدم(ين) مسندين له حالياً. يرجى نقل المستخدمين إلى دور آخر قبل الحذف.` }, 400);
  }

  const { error } = await supabase.from('roles').delete().eq('id', roleId);
  if (error) throw error;
  
  invalidateRolesCache();
  invalidateCoreRolesCache();
  invalidateBootstrapCache();
  return c.json({ ok: true });
});

export default app;
