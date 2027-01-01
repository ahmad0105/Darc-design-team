import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { hasPermission, isProjectVisible, isGlobalAdmin } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { sanitizeString } from '../../core/validator.js';
import { runInBackground } from '../../core/security.js';
import { logAudit } from '../../core/audit.js';
import { isStealthUser, maskStealthProject } from '../../utils/stealth.js';
import { autoTranslateEntity } from '../../core/translate.service.js';
import { trashGoogleDriveFile, extractDriveFileId } from '../../core/gdrive.js';
import { getDemoPayload, createDemoProject, updateDemoProject, deleteDemoProject } from '../demo/demo.service.js';

function escapeLikePattern(val) {
  return String(val || '').replace(/[%_\\]/g, '\\$&');
}

function parseDateInput(val) {
  if (val === undefined) return { provided: false, value: null };
  if (val === null || val === '') return { provided: true, value: null };
  if (typeof val !== 'string') return { provided: true, error: 'صيغة التاريخ غير صالحة' };
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const d = new Date(`${trimmed}T00:00:00Z`);
    if (isNaN(d.getTime())) return { provided: true, error: 'التاريخ غير صالح' };
    return { provided: true, value: trimmed };
  }
  const d = new Date(trimmed);
  if (isNaN(d.getTime())) return { provided: true, error: 'التاريخ غير صالح' };
  return { provided: true, value: d.toISOString().split('T')[0] };
}

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

// Helper to generate next project code safely & efficiently across all projects (active & 30-day trash)
// Enforces Annual Engineering ISO Standard: DARC-YY-### (e.g. DARC-26-001, DARC-26-002)
export async function getNextProjectCode(supabase, targetYear = null) {
  // ReDoS & Injection Protection (CWE-1333): Enforce strictly 2 digits for year
  const rawYear = targetYear ? String(targetYear).replace(/\D/g, '') : '';
  const year = rawYear.length >= 2 ? rawYear.slice(-2) : String(new Date().getFullYear()).slice(-2);
  const { data: allProjects } = await supabase.from('projects').select('code');
  let maxNum = 0;
  let maxDigits = 3;
  if (allProjects && allProjects.length > 0) {
    for (const p of allProjects) {
      if (!p.code) continue;
      const match = String(p.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);
      if (match && match[1] === year) {
        const numStr = match[2];
        if (numStr.length > maxDigits) maxDigits = numStr.length;
        const lastNum = parseInt(numStr, 10);
        if (!isNaN(lastNum) && lastNum > maxNum) maxNum = lastNum;
      }
    }
  }
  return `DARC-${year}-${String(maxNum + 1).padStart(maxDigits, '0')}`;
}

// POST /api/projects
app.post('/', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const created = createDemoProject(body);
    return c.json({ project: created }, 201);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  
  if (!(await hasPermission(supabase, userId, roleId, 'create_projects'))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  const cleanFk = (val) => (val && typeof val === 'string' && val.trim().length > 0) ? val.trim() : null;
  const rawManagerId = cleanFk(body.managerId || body.manager_id);
  const managerId = rawManagerId || userId;

  // Support idempotent offline sync with pre-assigned project ID
  const providedId = (body.id && typeof body.id === 'string' && /^prj_[a-zA-Z0-9_-]{6,36}$/.test(body.id)) ? body.id : null;
  if (providedId) {
    const { data: existing } = await supabase.from('projects').select('*').eq('id', providedId).maybeSingle();
    if (existing) {
      if (existing.deleted_at || !(await isProjectVisible(supabase, userId, roleId, existing.id))) {
        return c.json({ error: 'معرف المشروع مستخدم بالفعل أو غير متاح' }, 409);
      }
      return c.json({ project: toCamelCase(existing), idempotent: true }, 200);
    }
  }
  
  let code = body.code ? sanitizeString(String(body.code)).trim().toUpperCase() : null;
  if (code && /[%_\\<>]/.test(code)) {
    return c.json({ error: 'كود المشروع يحتوي على أحرف غير مسموح بها' }, 400);
  }
  if (!code) {
    code = await getNextProjectCode(supabase);
  } else {
    // Check if code is already used in active OR trashed projects (30-day retention lock)
    const { data: existingCode } = await supabase
      .from('projects')
      .select('id, code, name_ar, deleted_at')
      .ilike('code', escapeLikePattern(code))
      .limit(1)
      .maybeSingle();

    if (existingCode) {
      if (body.autoCode !== false) {
        code = await getNextProjectCode(supabase);
      } else if (existingCode.deleted_at) {
        return c.json({
          error: `كود المشروع "${code}" محجوز لمشروع سابق في سلة المحذوفات (${existingCode.name_ar}). تظل الأكواد محجوزة طيلة فترة الـ 30 يوماً لتمكين الاستعادة دون تضارب.`
        }, 400);
      } else {
        return c.json({
          error: `كود المشروع "${code}" مستخدم بالفعل لمشروع آخر (${existingCode.name_ar}). يرجى استخدام كود مميز.`
        }, 400);
      }
    }
  }

  const parsedStart = parseDateInput(body.startDate !== undefined ? body.startDate : body.start_date);
  if (parsedStart.error) return c.json({ error: parsedStart.error }, 400);
  const parsedDue = parseDateInput(body.dueDate !== undefined ? body.dueDate : body.due_date);
  if (parsedDue.error) return c.json({ error: parsedDue.error }, 400);

  const nameAr = sanitizeString(String(body.nameAr || body.name_ar || body.name || '')).slice(0, 200);
  const nameEn = sanitizeString(String(body.nameEn || body.name_en || nameAr)).slice(0, 200);
  const clientAr = sanitizeString(String(body.clientAr || body.client_ar || '')).slice(0, 200);
  const clientEn = sanitizeString(String(body.clientEn || body.client_en || clientAr)).slice(0, 200);
  const descriptionAr = sanitizeString(String(body.descriptionAr || body.description_ar || '')).slice(0, 4000);
  const descriptionEn = sanitizeString(String(body.descriptionEn || body.description_en || descriptionAr)).slice(0, 4000);

  // Validate managerId and memberIds against active users BEFORE inserting the project row
  const incomingMemberIds = Array.isArray(body.memberIds) ? body.memberIds : (Array.isArray(body.members) ? body.members : []);
  const cleanMemberIds = incomingMemberIds
    .map(raw => (typeof raw === 'string' ? raw.trim() : ''))
    .filter(mid => mid && (/^[a-zA-Z0-9_-]{3,64}$/.test(mid) || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(mid)));
  const idsToValidate = Array.from(new Set([managerId, ...cleanMemberIds].filter(Boolean)));
  let activeUserSet = new Set([userId]);
  if (idsToValidate.length > 0) {
    const { data: validUsers } = await supabase
      .from('users')
      .select('id, status')
      .in('id', idsToValidate)
      .eq('status', 'active');
    if (Array.isArray(validUsers)) {
      activeUserSet = new Set([userId, ...validUsers.map(u => u.id)]);
    }
  }
  const effectiveManagerId = activeUserSet.has(managerId) ? managerId : userId;

  const projectData = {
    ...(providedId ? { id: providedId } : {}),
    code: code.slice(0, 50),
    name_ar: nameAr,
    name_en: nameEn,
    client_ar: clientAr,
    client_en: clientEn,
    description_ar: descriptionAr,
    description_en: descriptionEn,
    lifecycle: ['planning', 'active', 'on_hold', 'completed', 'archived', 'cancelled'].includes(body.lifecycle) ? body.lifecycle : 'planning',
    health: ['on_track', 'at_risk', 'off_track', 'delayed'].includes(body.health) ? body.health : 'on_track',
    start_date: parsedStart.value,
    due_date: parsedDue.value,
    manager_id: effectiveManagerId,
    progress_mode: 'weighted',
    demo: false
  };

  if (!projectData.name_ar) return c.json({ error: 'اسم المشروع مطلوب' }, 400);

  const { data: project, error: pErr } = await supabase.from('projects').insert([projectData]).select().single();
  if (pErr) throw pErr;

  // Add creator, validated manager, and any active selected team members in parallel with audit log
  const members = [{ project_id: project.id, user_id: userId, role_id: 'project_manager' }];
  if (effectiveManagerId !== userId) {
    members.push({ project_id: project.id, user_id: effectiveManagerId, role_id: 'project_manager' });
  }
  for (const mid of cleanMemberIds) {
    if (activeUserSet.has(mid) && !members.some(m => m.user_id === mid)) {
      members.push({ project_id: project.id, user_id: mid, role_id: 'team_member' });
    }
  }
  
  await Promise.all([
    supabase.from('project_members').upsert(members, { onConflict: 'project_id,user_id' }),
    supabase.from('audit_logs').insert([{ user_id: userId, action: 'create', entity_type: 'project', entity_id: project.id, details: { name: project.name_ar, membersCount: members.length } }])
  ]);

  invalidateBootstrapCache();

  runInBackground(c, autoTranslateEntity(c.env, supabase, {
    table: 'projects',
    id: project.id,
    isDemo: Boolean(c.get('isDemo')),
    userId,
    pairs: [
      { sourceText: project.name_ar, targetValue: project.name_en, targetColumn: 'name_en', maxLen: 200 },
      { sourceText: project.description_ar, targetValue: project.description_en, targetColumn: 'description_en', maxLen: 4000 }
    ]
  }));

  c.set('mutationDelta', {
    table: 'projects',
    action: 'INSERT',
    record: { ...toCamelCase(project), projectId: project.id },
    affectedUserIds: members.map(m => m.user_id)
  });

  const maskedCreated = maskStealthProject({
    ...toCamelCase(project),
    memberIds: incomingMemberIds.length ? incomingMemberIds : members.map(m => m.user_id)
  }, isStealthUser(userId));
  return c.json({ project: maskedCreated }, 201);
});

// PATCH /api/projects/:id
app.patch('/:id', async (c) => {
  const projectId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const updated = updateDemoProject(projectId, body);
    if (!updated) return c.json({ error: 'المشروع غير موجود' }, 404);
    return c.json({ project: updated });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: existingProj } = await supabase
    .from('projects')
    .select('id, manager_id, name_ar, name_en, description_ar, description_en')
    .eq('id', projectId)
    .is('deleted_at', null)
    .maybeSingle();
  if (!existingProj) return c.json({ error: 'المشروع غير موجود' }, 404);

  const isVisible = await isProjectVisible(supabase, userId, roleId, projectId);
  if (!isVisible || !(await hasPermission(supabase, userId, roleId, 'edit_projects', projectId))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  const incomingMemberIds = Array.isArray(body.memberIds) ? body.memberIds : null;
  const incomingManagerIdRaw = body.managerId !== undefined ? body.managerId : body.manager_id;
  const hasManagerChange = incomingManagerIdRaw !== undefined && ((typeof incomingManagerIdRaw === 'string' && incomingManagerIdRaw.trim() ? incomingManagerIdRaw.trim() : null) !== (existingProj.manager_id || null));
  const isMembershipChange = incomingMemberIds !== null || hasManagerChange;

  if (isMembershipChange) {
    const canManageMembers = isGlobalAdmin(userId, roleId) ||
      (await hasPermission(supabase, userId, roleId, 'manage_project_members', projectId));
    if (!canManageMembers) {
      return c.json({ error: 'لا تملك صلاحية إدارة أعضاء أو مدير المشروع (manage_project_members)' }, 403);
    }
  }

  const updates = {};
  
  const fieldMap = { code: 'code', nameAr: 'name_ar', nameEn: 'name_en', clientAr: 'client_ar', clientEn: 'client_en', descriptionAr: 'description_ar', descriptionEn: 'description_en', startDate: 'start_date', dueDate: 'due_date', managerId: 'manager_id', lifecycle: 'lifecycle', health: 'health' };
  
  for (const [camel, snake] of Object.entries(fieldMap)) {
    const valInBody = body[camel] !== undefined ? body[camel] : body[snake];
    if (valInBody !== undefined) {
      let val = valInBody;
      if (['start_date', 'due_date'].includes(snake)) {
        const parsed = parseDateInput(val);
        if (parsed.error) return c.json({ error: parsed.error }, 400);
        val = parsed.value;
      } else if (snake === 'manager_id') {
        val = (typeof val === 'string' && val.trim()) ? val.trim() : null;
      } else if (snake === 'lifecycle') {
        if (!val || !['planning', 'active', 'on_hold', 'completed', 'archived', 'cancelled'].includes(val)) continue;
      } else if (snake === 'health') {
        if (!val || !['on_track', 'at_risk', 'off_track', 'delayed'].includes(val)) continue;
      } else if (typeof val === 'string') {
        const maxLen = snake.startsWith('description') ? 4000 : (snake === 'code' ? 50 : 200);
        val = sanitizeString(val).slice(0, maxLen);
      }
      if (snake === 'name_ar' && !val) {
        return c.json({ error: 'اسم المشروع بالعربية لا يمكن أن يكون فارغاً' }, 400);
      }
      updates[snake] = val;
    }
  }

  updates.updated_at = new Date().toISOString();

  if (updates.code !== undefined) {
    updates.code = String(updates.code || '').trim().toUpperCase();
    if (!updates.code || /[%_\\<>]/.test(updates.code)) {
      return c.json({ error: 'كود المشروع غير صالح' }, 400);
    }
    const { data: conflict } = await supabase
      .from('projects')
      .select('id, code, name_ar, deleted_at')
      .ilike('code', escapeLikePattern(updates.code))
      .neq('id', projectId)
      .limit(1)
      .maybeSingle();

    if (conflict) {
      if (conflict.deleted_at) {
        return c.json({
          error: `كود المشروع "${updates.code}" محجوز لمشروع سابق في سلة المحذوفات (${conflict.name_ar}). تظل الأكواد محجوزة طيلة فترة الـ 30 يوماً لتمكين الاستعادة دون تضارب.`
        }, 400);
      } else {
        return c.json({
          error: `كود المشروع "${updates.code}" مستخدم بالفعل لمشروع آخر (${conflict.name_ar}). يرجى استخدام كود مميز.`
        }, 400);
      }
    }
  }

  // Validate memberIds and manager_id BEFORE mutating the projects row (no partial writes on 400)
  let validatedNewMemberIds = null;
  if (incomingMemberIds !== null) {
    const candidateIds = Array.from(new Set(
      incomingMemberIds
        .map(mid => typeof mid === 'string' ? mid.trim() : '')
        .filter(mid =>
          /^usr_[a-zA-Z0-9_-]{3,64}$/.test(mid) ||
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(mid) ||
          /^[a-zA-Z0-9_-]{3,64}$/.test(mid)
        )
    ));
    let newMemberIds = [];
    if (candidateIds.length > 0) {
      const { data: validUsers, error: validErr } = await supabase
        .from('users')
        .select('id, status, deleted_at')
        .in('id', candidateIds);
      if (validErr) throw validErr;
      const activeSet = new Set(
        (validUsers || [])
          .filter(u => !u.deleted_at && u.status === 'active')
          .map(u => u.id)
      );
      const invalidIds = candidateIds.filter(id => !activeSet.has(id));
      if (invalidIds.length > 0) {
        return c.json({ error: 'بعض الأعضاء المحددين غير موجودين أو غير نشطين' }, 400);
      }
      newMemberIds = candidateIds;
    }
    validatedNewMemberIds = newMemberIds;
  }

  if (updates.manager_id) {
    const { data: mgrUser, error: mgrErr } = await supabase
      .from('users')
      .select('id, status, deleted_at')
      .eq('id', updates.manager_id)
      .maybeSingle();
    if (mgrErr) throw mgrErr;
    if (!mgrUser || mgrUser.deleted_at || mgrUser.status !== 'active') {
      return c.json({ error: 'مدير المشروع المحدد غير موجود أو غير نشط' }, 400);
    }
  }

  const { data: project, error } = await supabase.from('projects').update(updates).eq('id', projectId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!project) return c.json({ error: 'المشروع غير موجود' }, 404);

  let effectiveMemberIds = [];
  const affectedUserIdsSet = new Set();
  if (hasManagerChange) {
    if (existingProj.manager_id) affectedUserIdsSet.add(existingProj.manager_id);
    if (updates.manager_id) affectedUserIdsSet.add(updates.manager_id);
  }
  if (validatedNewMemberIds !== null) {
    effectiveMemberIds = validatedNewMemberIds;
    const effectiveMgr = updates.manager_id || project.manager_id;
    const memberRows = [];
    if (effectiveMgr) {
      memberRows.push({ project_id: projectId, user_id: effectiveMgr, role_id: 'project_manager' });
    }
    for (const mid of validatedNewMemberIds) {
      if (!memberRows.some(m => m.user_id === mid)) {
        memberRows.push({ project_id: projectId, user_id: mid, role_id: 'team_member' });
      }
    }
    const { data: currentMembers } = await supabase
      .from('project_members')
      .select('user_id')
      .eq('project_id', projectId);
    const previousIds = new Set((currentMembers || []).map(m => m.user_id));
    // Safe non-destructive sync: upsert desired rows FIRST, then delete only removed users
    if (memberRows.length > 0) {
      const { error: upsertErr } = await supabase
        .from('project_members')
        .upsert(memberRows, { onConflict: 'project_id,user_id' });
      if (upsertErr) throw upsertErr;
    }
    const desiredIds = new Set(memberRows.map(m => m.user_id));
    for (const uid of desiredIds) {
      if (!previousIds.has(uid)) affectedUserIdsSet.add(uid);
    }
    const toRemove = (currentMembers || [])
      .map(m => m.user_id)
      .filter(uid => !desiredIds.has(uid));
    for (const uid of toRemove) affectedUserIdsSet.add(uid);
    if (toRemove.length > 0) {
      const { error: delErr } = await supabase
        .from('project_members')
        .delete()
        .eq('project_id', projectId)
        .in('user_id', toRemove);
      if (delErr) throw delErr;
    }
  } else if (updates.manager_id) {
    const { error: upsertMgrErr } = await supabase
      .from('project_members')
      .upsert([{ project_id: projectId, user_id: updates.manager_id, role_id: 'project_manager' }], { onConflict: 'project_id,user_id' });
    if (upsertMgrErr) throw upsertMgrErr;
  }

  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'update',
    entityType: 'project',
    entityId: projectId,
    payload: body
  }));

  invalidateBootstrapCache();

  const nameChanged = updates.name_ar !== undefined && updates.name_ar !== existingProj.name_ar;
  const nameEnExplicit = updates.name_en !== undefined && updates.name_en !== existingProj.name_en;
  const descChanged = updates.description_ar !== undefined && updates.description_ar !== existingProj.description_ar;
  const descEnExplicit = updates.description_en !== undefined && updates.description_en !== existingProj.description_en;

  if ((nameChanged && !nameEnExplicit) || (descChanged && !descEnExplicit)) {
    runInBackground(c, autoTranslateEntity(c.env, supabase, {
      table: 'projects',
      id: projectId,
      isDemo: Boolean(c.get('isDemo')),
      userId,
      pairs: [
        ...(nameChanged && !nameEnExplicit ? [{ sourceText: project.name_ar, targetValue: project.name_en, targetColumn: 'name_en', maxLen: 200, force: true }] : []),
        ...(descChanged && !descEnExplicit ? [{ sourceText: project.description_ar, targetValue: project.description_en, targetColumn: 'description_en', maxLen: 4000, force: true }] : [])
      ]
    }));
  }

  c.set('mutationDelta', {
    table: 'projects',
    action: 'UPDATE',
    record: toCamelCase(project),
    affectedUserIds: Array.from(affectedUserIdsSet)
  });

  const maskedUpdated = maskStealthProject({
    ...toCamelCase(project),
    memberIds: effectiveMemberIds.length ? effectiveMemberIds : undefined
  }, isStealthUser(userId));
  return c.json({ project: maskedUpdated });
});

// DELETE /api/projects/:id
app.delete('/:id', async (c) => {
  const projectId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (c.get('isDemo')) {
    const deleted = deleteDemoProject(projectId);
    if (!deleted) return c.json({ error: 'المشروع غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: project } = await supabase.from('projects').select('id, manager_id').eq('id', projectId).is('deleted_at', null).maybeSingle();
  if (!project) return c.json({ error: 'المشروع غير موجود' }, 404);

  const isVisible = await isProjectVisible(supabase, userId, roleId, projectId);
  const canDelete = isGlobalAdmin(userId, roleId) ||
    (isVisible && (
      (await hasPermission(supabase, userId, roleId, 'delete_projects', projectId)) ||
      (await hasPermission(supabase, userId, roleId, 'delete_project', projectId))
    ));

  if (!canDelete) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  const now = new Date().toISOString();
  const [delRes, , docDelRes] = await Promise.all([
    supabase.from('projects').update({ lifecycle: 'cancelled', updated_at: now, deleted_at: now }).eq('id', projectId).is('deleted_at', null),
    supabase.from('tasks').update({ deleted_at: now, updated_at: now }).eq('project_id', projectId).is('deleted_at', null),
    supabase.from('documents').update({ deleted_at: now, updated_at: now }).eq('project_id', projectId).is('deleted_at', null).select('id, drive_file_id, disk_filename'),
    supabase.from('audit_logs').insert([{ user_id: userId, action: 'delete', entity_type: 'project', entity_id: projectId }])
  ]);
  
  if (delRes.error) throw delRes.error;

  const trashedDocs = docDelRes?.data || [];
  if (trashedDocs.length > 0) {
    runInBackground(c, Promise.allSettled(
      trashedDocs.map(d => {
        const fid = extractDriveFileId(d);
        return fid ? trashGoogleDriveFile(c.env, fid) : Promise.resolve();
      })
    ));
  }

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'projects',
    action: 'DELETE',
    record: { id: projectId, projectId }
  });

  return c.json({ ok: true });
});

// POST /api/projects/:id/clone
app.post('/:id/clone', async (c) => {
  const originalProjectId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(originalProjectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const demoData = getDemoPayload();
    const orig = (demoData.projects || []).find(p => p.id === originalProjectId);
    if (!orig) return c.json({ error: 'المشروع غير موجود' }, 404);
    const cloned = createDemoProject({
      ...orig,
      id: undefined,
      code: undefined,
      nameAr: sanitizeString(String(body.newNameAr || body.nameAr || `${orig.nameAr} (نسخة)`)).slice(0, 200),
      nameEn: sanitizeString(String(body.nameEn || `${orig.nameEn || orig.nameAr} (Copy)`)).slice(0, 200),
      dueDate: body.dueDate || orig.dueDate,
      lifecycle: 'planning',
      health: 'on_track'
    });
    return c.json({ project: cloned }, 201);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!(await hasPermission(supabase, userId, roleId, 'create_projects'))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  if (!(await isProjectVisible(supabase, userId, roleId, originalProjectId))) {
    return c.json({ error: 'غير مصرح لك بالوصول إلى هذا المشروع أو نسخه' }, 403);
  }

  // 1. Fetch original project and generate next code
  const [origRes, code] = await Promise.all([
    supabase.from('projects').select('*').eq('id', originalProjectId).is('deleted_at', null).maybeSingle(),
    getNextProjectCode(supabase)
  ]);

  const originalProject = origRes.data;
  if (!originalProject || origRes.error) return c.json({ error: 'المشروع غير موجود' }, 404);

  const parsedDue = body.dueDate !== undefined ? parseDateInput(body.dueDate) : { value: originalProject.due_date };
  if (parsedDue.error) return c.json({ error: parsedDue.error }, 400);

  const cloneNameAr = sanitizeString(String(body.newNameAr || body.nameAr || `${originalProject.name_ar} (نسخة)`)).slice(0, 200);
  const cloneNameEn = sanitizeString(String(body.nameEn || `${originalProject.name_en || originalProject.name_ar} (Copy)`)).slice(0, 200);

  const projectData = {
    ...originalProject,
    id: undefined,
    created_at: undefined,
    updated_at: undefined,
    deleted_at: null,
    fts: undefined,
    code,
    name_ar: cloneNameAr,
    name_en: cloneNameEn,
    due_date: parsedDue.value,
    lifecycle: 'planning',
    health: 'on_track',
    progress: 0,
    demo: false
  };
  
  Object.keys(projectData).forEach(key => projectData[key] === undefined && delete projectData[key]);

  // 2. Insert cloned project
  const { data: clonedProject, error: cErr } = await supabase.from('projects').insert([projectData]).select().single();
  if (cErr) throw cErr;

  const newProjectId = clonedProject.id;

  // 3. Fetch Members & Tasks in PARALLEL
  const [membersRes, tasksRes] = await Promise.all([
    body.cloneMembers ? supabase.from('project_members').select('*').eq('project_id', originalProjectId) : Promise.resolve({ data: [] }),
    body.cloneTasks ? supabase.from('tasks').select('*').eq('project_id', originalProjectId).is('deleted_at', null) : Promise.resolve({ data: [] })
  ]);

  const parallelInserts = [];

  const newMembers = (membersRes.data || []).map(m => ({ project_id: newProjectId, user_id: m.user_id, role_id: m.role_id }));
  if (!newMembers.some(m => m.user_id === userId)) {
    newMembers.push({ project_id: newProjectId, user_id: userId, role_id: 'project_manager' });
  }
  if (clonedProject.manager_id && !newMembers.some(m => m.user_id === clonedProject.manager_id)) {
    newMembers.push({ project_id: newProjectId, user_id: clonedProject.manager_id, role_id: 'project_manager' });
  }
  if (newMembers.length > 0) {
    parallelInserts.push(supabase.from('project_members').upsert(newMembers, { onConflict: 'project_id,user_id' }));
  }

  if (tasksRes.data && tasksRes.data.length > 0) {
    const clonedTasks = tasksRes.data.map(t => {
      const ct = {
        ...t,
        id: undefined,
        fts: undefined,
        project_id: clonedProject.id,
        created_at: undefined,
        updated_at: undefined,
        deleted_at: null,
        status: 'not_started',
        progress: 0,
        assignee_id: body.keepAssignees ? t.assignee_id : null,
        reviewer_id: body.keepAssignees ? t.reviewer_id : null,
        start_date: null,
        due_date: null
      };
      Object.keys(ct).forEach(key => ct[key] === undefined && delete ct[key]);
      return ct;
    });
    parallelInserts.push(supabase.from('tasks').insert(clonedTasks));
  }

  parallelInserts.push(
    supabase.from('audit_logs').insert([{ user_id: userId, action: 'create', entity_type: 'project', entity_id: newProjectId, details: { name: clonedProject.name_ar, clonedFrom: originalProjectId } }])
  );

  await Promise.all(parallelInserts);

  invalidateBootstrapCache();

  runInBackground(c, autoTranslateEntity(c.env, supabase, {
    table: 'projects',
    id: newProjectId,
    isDemo: Boolean(c.get('isDemo')),
    userId,
    pairs: [
      { sourceText: clonedProject.name_ar, targetValue: clonedProject.name_en, targetColumn: 'name_en', maxLen: 200, force: !body.nameEn },
      { sourceText: clonedProject.description_ar, targetValue: clonedProject.description_en, targetColumn: 'description_en', maxLen: 4000 }
    ]
  }));

  c.set('mutationDelta', {
    table: 'projects',
    action: 'INSERT',
    record: { ...toCamelCase(clonedProject), projectId: newProjectId },
    affectedUserIds: newMembers.map(m => m.user_id)
  });

  return c.json({ project: maskStealthProject(toCamelCase(clonedProject), isStealthUser(userId)) }, 201);
});

export default app;
