import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { hasPermission, isProjectVisible } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { createNotification, createBatchNotifications } from '../notifications/notifications.service.js';
import { invalidateBootstrapCache, getCachedRoles } from '../../core/cache.js';
import { sanitizeString } from '../../core/validator.js';
import { applyDemoTaskUpdate, createDemoTask, deleteDemoTask, getDemoPayload, addDemoComment, updateDemoComment, deleteDemoComment } from '../demo/demo.service.js';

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

// Helper: Validate entity ID format
const isValidEntityId = (id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(id);

// Helper: Calculate progress automatically based on task status
function calculateAutoProgress(status) {
  switch (status) {
    case 'not_started': return 0;
    case 'in_progress': return 50;
    case 'review':
    case 'approval': return 80;
    case 'done': return 100;
    default: return null;
  }
}

// Helper: Sanitize custom_fields (prevent XSS in external assignees, constrain array lengths, prototype pollution guard)
function sanitizeCustomFields(cf) {
  if (!cf || typeof cf !== 'object' || Array.isArray(cf)) return {};
  const clean = { ...cf };
  delete clean.__proto__;
  delete clean.constructor;
  delete clean.prototype;
  delete clean.tokenVersion;
  delete clean.resetToken;
  delete clean.resetExpiresAt;
  if (Array.isArray(clean.additional_assignees)) {
    clean.additional_assignees = clean.additional_assignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().slice(0, 50));
  } else if (Array.isArray(clean.additionalAssignees)) {
    clean.additional_assignees = clean.additionalAssignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().slice(0, 50));
    delete clean.additionalAssignees;
  }
  if (Array.isArray(clean.external_assignees)) {
    clean.external_assignees = clean.external_assignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().replace(/<[^>]*>/g, '').replace(/[<>]/g, '').slice(0, 100));
  } else if (Array.isArray(clean.externalAssignees)) {
    clean.external_assignees = clean.externalAssignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().replace(/<[^>]*>/g, '').replace(/[<>]/g, '').slice(0, 100));
    delete clean.externalAssignees;
  }
  if (Array.isArray(clean.dependencies)) {
    clean.dependencies = clean.dependencies
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().slice(0, 50));
  }
  return clean;
}

// GET /api/tasks — List all active tasks visible to the authenticated user
app.get('/', async (c) => {
  const isDemo = c.get('isDemo');
  if (isDemo) {
    const demoData = getDemoPayload();
    return c.json({ tasks: demoData.tasks || [] });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const isGlobalAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
  let canViewAll = isGlobalAdmin;
  if (!canViewAll && roleId) {
    const roles = await getCachedRoles(supabase);
    const userRole = (roles || []).find(r => r.id === roleId);
    canViewAll = Boolean(userRole?.id === 'portfolio_manager' || userRole?.permissions?.includes('*') || userRole?.permissions?.includes('view_all_projects'));
  }

  let query = supabase
    .from('tasks')
    .select('*')
    .is('deleted_at', null)
    .order('created_at', { ascending: true });

  if (!canViewAll) {
    const [memberRes, managedRes] = await Promise.all([
      supabase.from('project_members').select('project_id').eq('user_id', userId),
      supabase.from('projects').select('id').eq('manager_id', userId).is('deleted_at', null)
    ]);
    const visibleIds = Array.from(new Set([
      ...(memberRes.data || []).map(m => m.project_id),
      ...(managedRes.data || []).map(p => p.id)
    ].filter(Boolean)));
    if (visibleIds.length === 0) {
      return c.json({ tasks: [] });
    }
    query = query.in('project_id', visibleIds);
  }

  const { data, error } = await query;
  if (error) throw error;

  const isAhmad = userId === 'usr_ahmad';
  const safeTasks = (data || [])
    .filter(t => !String(t.id || '').startsWith('tsk_demo_') && !String(t.project_id || '').startsWith('prj_demo_'))
    .map(t => {
      const sanitized = (!isAhmad && t.assignee_id === 'usr_ahmad') ? { ...t, assignee_id: null } : t;
      const sortOrder = typeof sanitized.sort_order === 'number'
        ? sanitized.sort_order
        : (sanitized.custom_fields?.sortOrder ?? sanitized.custom_fields?.sort_order ?? 0);
      return { ...toCamelCase(sanitized), sortOrder };
    })
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  return c.json({ tasks: safeTasks });
});

// POST /api/tasks
app.post('/', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const created = createDemoTask(body);
    return c.json({ task: created }, 201);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const projectId = body.projectId || body.project_id;
  if (!isValidEntityId(projectId)) {
    return c.json({ error: 'معرف المشروع مطلوب أو غير صالح' }, 400);
  }

  const { data: project } = await supabase
    .from('projects')
    .select('id')
    .eq('id', projectId)
    .is('deleted_at', null)
    .maybeSingle();
  if (!project) {
    return c.json({ error: 'المشروع غير موجود' }, 404);
  }

  const isVisible = await isProjectVisible(supabase, userId, roleId, projectId);
  if (!isVisible || !(await hasPermission(supabase, userId, roleId, 'create_tasks', projectId))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  let titleAr = body.titleAr || body.title_ar || body.title;
  let titleEn = body.titleEn || body.title_en;

  const cleanFk = (val) => (val && typeof val === 'string' && val.trim().length > 0) ? val.trim() : null;

  // Handle template cloning if templateId provided
  const rawTemplateId = cleanFk(body.templateId || body.template_id);
  const templateId = (rawTemplateId && /^[a-zA-Z0-9_-]{3,64}$/.test(rawTemplateId)) ? rawTemplateId : null;
  if (templateId) {
    const { data: template } = await supabase.from('templates').select('*').eq('id', templateId).is('deleted_at', null).maybeSingle();
    if (template) {
      if (!titleAr) titleAr = template.name_ar;
      if (!titleEn) titleEn = template.name_en;
    }
  }

  titleAr = sanitizeString(String(titleAr || '')).slice(0, 255);
  titleEn = sanitizeString(String(titleEn || titleAr)).slice(0, 255);
  
  if (!titleAr) return c.json({ error: 'اسم المهمة مطلوب' }, 400);

  // Support idempotent offline sync with pre-assigned ID
  const providedId = (body.id && typeof body.id === 'string' && /^tsk_[a-zA-Z0-9_-]{6,36}$/.test(body.id)) ? body.id : null;
  if (providedId) {
    const { data: existing } = await supabase.from('tasks').select('*').eq('id', providedId).maybeSingle();
    if (existing) {
      if (existing.deleted_at || !(await isProjectVisible(supabase, userId, roleId, existing.project_id))) {
        return c.json({ error: 'معرف المهمة مستخدم بالفعل أو غير متاح' }, 409);
      }
      return c.json({ task: toCamelCase(existing), idempotent: true }, 200);
    }
  }

  const parsedStart = parseDateInput(body.startDate !== undefined ? body.startDate : body.start_date);
  if (parsedStart.error) return c.json({ error: parsedStart.error }, 400);
  const parsedDue = parseDateInput(body.dueDate !== undefined ? body.dueDate : body.due_date);
  if (parsedDue.error) return c.json({ error: parsedDue.error }, 400);

  const status = ['not_started', 'in_progress', 'review', 'approval', 'done', 'blocked', 'canceled'].includes(body.status) ? body.status : 'not_started';
  
  // Reversible auto-progress mapping (unless caller explicitly supplied a numeric progress)
  let progress;
  if (body.progress !== undefined && body.progress !== null && !isNaN(Number(body.progress))) {
    progress = Math.max(0, Math.min(100, Math.round(Number(body.progress))));
  } else {
    const autoP = calculateAutoProgress(status);
    progress = autoP !== null ? autoP : 0;
  }

  const rawWeight = typeof body.weight === 'number' ? body.weight : (Number(body.weight) || 1);
  const weight = Math.max(1, Math.min(100, Math.round(rawWeight)));

  const customFields = sanitizeCustomFields({
    ...(body.customFields || body.custom_fields || {}),
    ...(Array.isArray(body.dependencies) ? { dependencies: body.dependencies } : {})
  });

  const taskData = {
    ...(providedId ? { id: providedId } : {}),
    project_id: projectId,
    title_ar: titleAr,
    title_en: titleEn,
    description_ar: sanitizeString(String(body.descriptionAr || body.description_ar || '')).slice(0, 4000),
    description_en: sanitizeString(String(body.descriptionEn || body.description_en || body.descriptionAr || body.description_ar || '')).slice(0, 4000),
    status,
    priority: ['low', 'medium', 'high', 'urgent'].includes(body.priority) ? body.priority : 'medium',
    assignee_id: cleanFk(body.assigneeId || body.assignee_id),
    reviewer_id: cleanFk(body.reviewerId || body.reviewer_id),
    approver_id: cleanFk(body.approverId || body.approver_id),
    parent_task_id: cleanFk(body.parentTaskId || body.parent_task_id),
    start_date: parsedStart.value,
    due_date: parsedDue.value,
    weight,
    progress,
    custom_fields: customFields,
    template_id: templateId || null,
    type_ar: body.typeAr || body.type_ar ? sanitizeString(String(body.typeAr || body.type_ar)).slice(0, 50) : null,
    type_en: body.typeEn || body.type_en ? sanitizeString(String(body.typeEn || body.type_en)).slice(0, 50) : null
  };

  const { data: task, error } = await supabase.from('tasks').insert([taskData]).select().single();
  if (error) throw error;

  invalidateBootstrapCache();

  // Notify assignee on task creation if assigned to a team member
  if (task.assignee_id && task.assignee_id !== userId) {
    const notifTask = createNotification(supabase, {
      userId: task.assignee_id,
      type: 'assignment',
      params: { taskTitle: task.title_ar },
      taskId: task.id,
      projectId: task.project_id
    }).catch(() => {});
    if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
      c.executionCtx.waitUntil(notifTask);
    }
  }

  supabase.from('audit_logs').insert([{ user_id: userId, action: 'create', entity_type: 'task', entity_id: task.id, details: { title: task.title_ar } }]).then().catch(() => {});

  c.set('mutationDelta', {
    table: 'tasks',
    action: 'INSERT',
    record: toCamelCase(task)
  });

  return c.json({ task: toCamelCase(task) }, 201);
});

// PATCH /api/tasks/reorder - Batch update task sort orders & statuses (Anti-N+1 Optimized)
app.patch('/reorder', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length > 250) {
    return c.json({ error: 'Batch size limit exceeded (maximum 250 items)' }, 400);
  }

  if (c.get('isDemo')) {
    items.forEach(item => applyDemoTaskUpdate(item.id, item));
    c.set('mutationDelta', {
      table: 'tasks',
      action: 'BATCH_REORDER',
      record: { items }
    });
    return c.json({ ok: true, items });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!items.length) return c.json({ ok: true });

  const now = new Date().toISOString();
  const taskIds = Array.from(new Set(items.map(i => i.id).filter(Boolean)));
  if (!taskIds.length) return c.json({ ok: true });

  // 1. Anti-N+1: Batch fetch all relevant active tasks in a single query
  const { data: existingTasks, error: fetchErr } = await supabase
    .from('tasks')
    .select('id, project_id, assignee_id, custom_fields, status')
    .in('id', taskIds)
    .is('deleted_at', null);

  if (fetchErr || !existingTasks || !existingTasks.length) {
    return c.json({ ok: true, items: [] });
  }

  const taskMap = new Map(existingTasks.map(t => [t.id, t]));
  const projectIds = Array.from(new Set(existingTasks.map(t => t.project_id).filter(Boolean)));

  // 2. Anti-N+1: Batch check project visibility and editing permissions
  const projectEditAllowed = new Map();
  const isGlobalAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || roleId === 'account_permissions_manager' || userId === 'usr_ahmad';

  if (isGlobalAdmin) {
    for (const pid of projectIds) projectEditAllowed.set(pid, true);
  } else {
    const roles = await getCachedRoles(supabase);
    const roleMap = new Map((roles || []).map(r => [r.id, r]));
    const baseRole = roleMap.get(roleId);
    const hasGlobalManage = roleId === 'portfolio_manager' ||
      Boolean(baseRole?.permissions?.includes('*') || baseRole?.permissions?.includes('manage_projects') || baseRole?.permissions?.includes('edit_projects'));

    if (hasGlobalManage) {
      for (const pid of projectIds) projectEditAllowed.set(pid, true);
    } else {
      // Check if user is project manager directly on these projects
      const { data: projectRows } = await supabase
        .from('projects')
        .select('id, manager_id')
        .in('id', projectIds);
      const pmMap = new Map((projectRows || []).map(p => [p.id, p.manager_id]));

      // Single query to fetch user memberships across all distinct projects in this batch
      const { data: memberships } = await supabase
        .from('project_members')
        .select('project_id, role_id')
        .eq('user_id', userId)
        .in('project_id', projectIds);

      const memberRoleMap = new Map((memberships || []).map(m => [m.project_id, m.role_id]));

      for (const pid of projectIds) {
        if (pmMap.get(pid) === userId) {
          projectEditAllowed.set(pid, true);
        } else {
          const memberRoleId = memberRoleMap.get(pid);
          if (memberRoleId) {
            const mRole = roleMap.get(memberRoleId);
            const perms = mRole?.permissions || [];
            const canEdit = perms.includes('*') || ['manage_tasks', 'edit_tasks', 'edit_task'].some(p => perms.includes(p));
            projectEditAllowed.set(pid, canEdit);
          } else {
            projectEditAllowed.set(pid, false);
          }
        }
      }
    }
  }

  // 3. Process updates and aggregate status-change audit logs
  const auditLogsToInsert = [];
  const updatePromises = [];
  const appliedItems = [];

  for (const item of items) {
    if (!item.id) continue;
    const existing = taskMap.get(item.id);
    if (!existing) continue;

    const existingCF = (existing.custom_fields && typeof existing.custom_fields === 'object') ? existing.custom_fields : {};
    const additional = existingCF.additional_assignees || existingCF.additionalAssignees || [];
    const isAdditional = Array.isArray(additional) && additional.includes(userId);

    // Check project-level permission, assignee, or additionalAssignee update
    const canEditProject = projectEditAllowed.get(existing.project_id) || false;
    const canEdit = canEditProject || existing.assignee_id === userId || isAdditional;
    if (!canEdit) continue;

    const isStatusChanging = item.status && item.status !== existing.status;
    const incomingCF = (item.customFields || item.custom_fields || {});
    const sortOrderVal = typeof item.sortOrder === 'number' ? item.sortOrder : (typeof item.sort_order === 'number' ? item.sort_order : 0);
    const existingSortOrder = typeof existingCF.sortOrder === 'number' ? existingCF.sortOrder : (typeof existingCF.sort_order === 'number' ? existingCF.sort_order : 0);
    const isSortOrderChanging = sortOrderVal !== existingSortOrder;

    // High-Throughput Delta Filtering: Only update records that truly changed status or position
    if (!isStatusChanging && !isSortOrderChanging) {
      continue;
    }

    const mergedCF = {
      ...existingCF,
      ...incomingCF,
      sortOrder: sortOrderVal,
      sort_order: sortOrderVal
    };

    const updates = {
      custom_fields: sanitizeCustomFields(mergedCF),
      updated_at: now
    };

    if (item.status && ['not_started', 'in_progress', 'review', 'approval', 'done', 'blocked', 'canceled'].includes(item.status)) {
      if (existing.status !== item.status) {
        auditLogsToInsert.push({
          user_id: userId,
          action: 'status_change',
          entity_type: 'task',
          entity_id: item.id,
          details: { oldStatus: existing.status, newStatus: item.status }
        });
      }
      updates.status = item.status;
      const autoP = calculateAutoProgress(item.status);
      if (autoP !== null) {
        updates.progress = autoP;
        item.progress = autoP;
      }
      item.updatedAt = now;
      item.updated_at = now;
      if (existing.project_id) {
        item.projectId = existing.project_id;
        item.project_id = existing.project_id;
      }
    }

    appliedItems.push(item);
    updatePromises.push(supabase.from('tasks').update(updates).eq('id', item.id));
  }

  // 4. Execute updates and batch insert audit logs in parallel
  if (auditLogsToInsert.length > 0) {
    updatePromises.push(supabase.from('audit_logs').insert(auditLogsToInsert));
  }

  await Promise.all(updatePromises);
  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'tasks',
    action: 'BATCH_REORDER',
    record: { items: appliedItems }
  });

  return c.json({ ok: true, items: appliedItems });
});

// PATCH /api/tasks/:id
app.patch('/:id', async (c) => {
  const taskId = c.req.param('id');
  if (!isValidEntityId(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const updated = applyDemoTaskUpdate(taskId, body);
    if (!updated) return c.json({ error: 'المهمة غير موجودة' }, 404);
    return c.json({ task: toCamelCase(updated) });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  // We need to fetch the task first to check permissions (need project_id and assignee_id)
  const { data: task } = await supabase.from('tasks').select('*').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task) return c.json({ error: 'المهمة غير موجودة' }, 404);

  const existingCF = (task.custom_fields && typeof task.custom_fields === 'object') ? task.custom_fields : {};
  const additional = existingCF.additional_assignees || existingCF.additionalAssignees || [];
  const isAdditional = Array.isArray(additional) && additional.includes(userId);

  const isVisible = await isProjectVisible(supabase, userId, roleId, task.project_id);
  const canEdit = isVisible && (
    (await hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id)) || 
    task.assignee_id === userId ||
    isAdditional
  );

  if (!canEdit) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  // Optimistic Locking: Prevent silent concurrent overwrites between team members
  if (body.expectedUpdatedAt && !body.forceOverwrite && task.updated_at) {
    const serverUpdatedMs = new Date(task.updated_at).getTime();
    const clientExpectedMs = new Date(body.expectedUpdatedAt).getTime();
    if (serverUpdatedMs - clientExpectedMs > 2000) {
      return c.json({
        error: 'تعارض في التعديل: قام عضو آخر في الفريق بتحديث هذه المهمة أثناء قيامك بالعمل عليها. تم منع الكتابة فوق التعديل الأحدث للحفاظ على سلامة البيانات.',
        code: 'CONCURRENT_MODIFICATION_CONFLICT',
        latestTask: toCamelCase(task)
      }, 409);
    }
  }

  const updates = {};
  const hasManagerEdit = (roleId === 'admin' || userId === 'usr_ahmad') || (await hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id));
  
  const fieldMap = { 
    titleAr: 'title_ar', titleEn: 'title_en', descriptionAr: 'description_ar', descriptionEn: 'description_en', 
    status: 'status', priority: 'priority', 
    assigneeId: 'assignee_id', reviewerId: 'reviewer_id', approverId: 'approver_id', parentTaskId: 'parent_task_id',
    startDate: 'start_date', dueDate: 'due_date', 
    weight: 'weight', progress: 'progress',
    templateId: 'template_id', typeAr: 'type_ar', typeEn: 'type_en'
  };
  
  for (const [camel, snake] of Object.entries(fieldMap)) {
    const valInBody = body[camel] !== undefined ? body[camel] : body[snake];
    if (valInBody !== undefined) {
      let val = valInBody;
      // Protected fields: only managers with edit_tasks can reassign or adjust weights
      if (!hasManagerEdit && ['assignee_id', 'reviewer_id', 'approver_id', 'weight'].includes(snake)) {
        continue;
      }
      if (['start_date', 'due_date'].includes(snake)) {
        const parsed = parseDateInput(val);
        if (parsed.error) return c.json({ error: parsed.error }, 400);
        val = parsed.value;
      } else if (['assignee_id', 'reviewer_id', 'approver_id', 'parent_task_id', 'template_id'].includes(snake)) {
        val = (typeof val === 'string' && val.trim()) ? val.trim() : null;
      } else if (snake === 'weight') {
        const num = Number(val);
        if (isNaN(num)) continue;
        val = Math.max(1, Math.min(100, Math.round(num)));
      } else if (snake === 'progress') {
        const num = Number(val);
        if (isNaN(num)) continue;
        val = Math.max(0, Math.min(100, Math.round(num)));
      } else if (snake === 'status') {
        if (!val || !['not_started', 'in_progress', 'review', 'approval', 'done', 'blocked', 'canceled'].includes(val)) continue;
      } else if (snake === 'priority') {
        if (!val || !['low', 'medium', 'high', 'urgent'].includes(val)) continue;
      } else if (typeof val === 'string') {
        const maxLen = snake.startsWith('description') ? 4000 : (snake.startsWith('type') ? 50 : 255);
        val = sanitizeString(val).slice(0, maxLen);
      }
      if (snake === 'title_ar' && !val) {
        return c.json({ error: 'اسم المهمة بالعربية لا يمكن أن يكون فارغاً' }, 400);
      }
      updates[snake] = val;
    }
  }

  // Handle custom_fields and dependencies update
  if (body.customFields !== undefined || body.custom_fields !== undefined || body.dependencies !== undefined) {
    const incomingCF = body.customFields !== undefined ? body.customFields : (body.custom_fields || {});
    const depUpdate = Array.isArray(body.dependencies) ? { dependencies: body.dependencies } : {};
    updates.custom_fields = sanitizeCustomFields({ ...existingCF, ...incomingCF, ...depUpdate });
  }

  // Reversible auto-progress on status change (unless caller explicitly provided progress number)
  if (updates.status !== undefined && body.progress === undefined) {
    const autoP = calculateAutoProgress(updates.status);
    if (autoP !== null) {
      updates.progress = autoP;
    }
  }

  updates.updated_at = new Date().toISOString();

  const { data: updatedTask, error } = await supabase.from('tasks').update(updates).eq('id', taskId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!updatedTask) return c.json({ error: 'المهمة غير موجودة' }, 404);

  invalidateBootstrapCache();

  // Async smart notifications dispatch
  const notifBg = (async () => {
    try {
      const effectiveTitle = updatedTask.title_ar || task.title_ar;
      // 1. If assignee changed to someone else, notify the new assignee
      if (updates.assignee_id && updates.assignee_id !== task.assignee_id && updates.assignee_id !== userId) {
        await createNotification(supabase, {
          userId: updates.assignee_id,
          type: 'assignment',
          params: { taskTitle: effectiveTitle },
          taskId,
          projectId: task.project_id
        });
      }

      // 2. If status changed to blocked, notify the assignee
      if (updates.status === 'blocked' && task.status !== 'blocked') {
        const effAssignee = updatedTask.assignee_id || task.assignee_id;
        const notifyTarget = (effAssignee && effAssignee !== userId) ? effAssignee : null;
        if (notifyTarget) {
          await createNotification(supabase, {
            userId: notifyTarget,
            type: 'task_blocked',
            params: { taskTitle: effectiveTitle },
            taskId,
            projectId: task.project_id
          });
        }
      }

      // 3. If status changed to review or approval, notify reviewer/approver
      if ((updates.status === 'review' || updates.status === 'approval') && task.status !== updates.status) {
        const effApprover = updatedTask.approver_id || task.approver_id;
        const effReviewer = updatedTask.reviewer_id || task.reviewer_id;
        const target = updates.status === 'approval' ? (effApprover || effReviewer) : (effReviewer || effApprover);
        if (target && target !== userId) {
          const isApproval = updates.status === 'approval';
          await createNotification(supabase, {
            userId: target,
            type: isApproval ? 'task_approval' : 'task_review',
            params: { taskTitle: effectiveTitle },
            taskId,
            projectId: task.project_id
          });
        }
      }
    } catch (notifErr) {
      console.warn('[Tasks Notification Error]', notifErr.message);
    }
  })().catch(() => {});

  if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
    c.executionCtx.waitUntil(notifBg);
  }

  // Sanitize audit details to prevent any sensitive fields from leaking into logs
  const safeAuditDetails = { ...body };
  delete safeAuditDetails.password;
  delete safeAuditDetails.password_hash;
  delete safeAuditDetails.token;
  delete safeAuditDetails.apiKey;
  supabase.from('audit_logs').insert([{ user_id: userId, action: 'update', entity_type: 'task', entity_id: taskId, details: safeAuditDetails }]).then().catch(() => {});

  c.set('mutationDelta', {
    table: 'tasks',
    action: 'UPDATE',
    record: toCamelCase(updatedTask),
    oldRecord: toCamelCase(task)
  });

  return c.json({ task: toCamelCase(updatedTask) });
});

// DELETE /api/tasks/:id
app.delete('/:id', async (c) => {
  const taskId = c.req.param('id');
  if (!isValidEntityId(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  if (c.get('isDemo')) {
    const deleted = deleteDemoTask(taskId);
    if (!deleted) return c.json({ error: 'المهمة غير موجودة' }, 404);
    return c.json({ ok: true, isDemo: true, message: 'تم حذف المهمة في بيئة العرض التجريبية' });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task } = await supabase.from('tasks').select('*').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task) return c.json({ error: 'المهمة غير موجودة' }, 404);

  const isVisible = await isProjectVisible(supabase, userId, roleId, task.project_id);
  const canDelete = (roleId === 'admin' || userId === 'usr_ahmad') ||
    (isVisible && (
      (await hasPermission(supabase, userId, roleId, 'delete_tasks', task.project_id)) ||
      (await hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id))
    ));

  if (!canDelete) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  const now = new Date().toISOString();
  const [delRes] = await Promise.all([
    supabase.from('tasks').update({ status: 'canceled', updated_at: now, deleted_at: now }).eq('id', taskId).is('deleted_at', null),
    supabase.from('documents').update({ deleted_at: now, updated_at: now }).eq('task_id', taskId).is('deleted_at', null),
    supabase.from('audit_logs').insert([{ user_id: userId, action: 'delete', entity_type: 'task', entity_id: taskId }])
  ]);

  if (delRes.error) throw delRes.error;

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'tasks',
    action: 'DELETE',
    record: { id: taskId, projectId: task.project_id }
  });

  return c.json({ ok: true });
});

// GET /api/tasks/:id — Get details of a single task
app.get('/:id', async (c) => {
  const taskId = c.req.param('id');
  if (!isValidEntityId(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }
  const isDemo = c.get('isDemo');
  if (isDemo) {
    const demoData = getDemoPayload();
    const task = (demoData.tasks || []).find(t => t.id === taskId);
    if (!task) return c.json({ error: 'المهمة غير موجودة' }, 404);
    return c.json(task);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', taskId)
    .is('deleted_at', null)
    .maybeSingle();

  if (error || !task) {
    return c.json({ error: 'المهمة غير موجودة' }, 404);
  }

  if (task.project_id && !(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const safeTask = (userId !== 'usr_ahmad' && task.assignee_id === 'usr_ahmad') ? { ...task, assignee_id: null } : task;
  return c.json(toCamelCase(safeTask));
});

// POST /api/tasks/:id/comments
app.post('/:id/comments', async (c) => {
  const taskId = c.req.param('id');
  if (!isValidEntityId(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const content = sanitizeString(String(body.content || '')).slice(0, 5000);
    if (!content) return c.json({ error: 'التعليق فارغ' }, 400);
    const demoData = getDemoPayload();
    const demoTask = (demoData.tasks || []).find(t => t.id === taskId);
    if (!demoTask) return c.json({ error: 'المهمة غير موجودة' }, 404);
    const newComment = addDemoComment(taskId, content, userId);
    return c.json({ comment: newComment }, 201);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task } = await supabase.from('tasks').select('project_id, title_ar, assignee_id').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task || !(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const content = sanitizeString(String(body.content || '')).slice(0, 5000);
  if (!content) return c.json({ error: 'التعليق فارغ' }, 400);

  // Support idempotent offline sync with pre-assigned comment ID
  const providedCommentId = (body.id && typeof body.id === 'string' && /^cmt_[a-zA-Z0-9_-]{6,36}$/.test(body.id)) ? body.id : null;
  if (providedCommentId) {
    const { data: existing } = await supabase
      .from('comments')
      .select(`*, user:user_id(id, name, name_en, email, avatar_color)`)
      .eq('id', providedCommentId)
      .eq('task_id', taskId)
      .maybeSingle();
    if (existing) {
      return c.json({ comment: toCamelCase(existing), idempotent: true }, 200);
    }
  }

  const { data: comment, error } = await supabase
    .from('comments')
    .insert([{
      ...(providedCommentId ? { id: providedCommentId } : {}),
      task_id: taskId,
      user_id: userId,
      content
    }])
    .select(`*, user:user_id(id, name, name_en, email, avatar_color)`)
    .single();

  if (error) throw error;

  // Fire notifications asynchronously in the background so user response is instantaneous
  const bgTask = (async () => {
    try {
      if (task.assignee_id && task.assignee_id !== userId) {
        const senderName = comment?.user?.name || comment?.user?.name_en || comment?.user?.email || 'عضو بالفريق';
        await createNotification(supabase, {
          userId: task.assignee_id,
          type: 'comment',
          params: { taskTitle: task.title_ar || 'مهمة', senderName },
          taskId,
          projectId: task.project_id
        });
      }

      const mentionsMatch = content.match(/@([\p{L}\p{N}_.\-]+)/gu);
      if (mentionsMatch) {
        const usernames = Array.from(new Set(mentionsMatch.map(m => m.slice(1).toLowerCase())));
        if (usernames.length > 0) {
          const COLLECTIVE_KEYWORDS = new Set(['all', 'الكل', 'everyone', 'team', 'الجميع', 'فريق', 'here', 'channel']);
          const isCollectiveMention = usernames.some(u => COLLECTIVE_KEYWORDS.has(u));

          // 1. Fetch project members
          const { data: projectMembers } = await supabase
            .from('project_members')
            .select('user_id, users(id, name, name_en, email, role_id, status, phone, custom_fields)')
            .eq('project_id', task.project_id);

          // 2. Fetch all active admins/managers (حتى المدير!)
          const { data: adminUsers } = await supabase
            .from('users')
            .select('id, name, name_en, email, role_id, status, phone, custom_fields')
            .eq('role_id', 'admin')
            .eq('status', 'active');

          const targetUsersMap = new Map();

          if (isCollectiveMention) {
            // Add all active project members
            (projectMembers || []).forEach(pm => {
              if (pm.user_id && pm.user_id !== userId && pm.user_id !== 'usr_ahmad' && (!pm.users || pm.users.status === 'active')) {
                targetUsersMap.set(pm.user_id, pm.users || { id: pm.user_id });
              }
            });
            // Add all active admins / directors
            (adminUsers || []).forEach(adm => {
              if (adm.id && adm.id !== userId && adm.id !== 'usr_ahmad') {
                targetUsersMap.set(adm.id, adm);
              }
            });
          } else {
            // Match individual mentions
            const allCandidates = [
              ...(projectMembers || []).map(pm => pm.users).filter(u => u && u.status === 'active'),
              ...(adminUsers || [])
            ];
            for (const username of usernames) {
              const found = allCandidates.find(u =>
                u.id !== userId &&
                (u.id !== 'usr_ahmad' || userId === 'usr_ahmad') &&
                ((u.name_en && u.name_en.toLowerCase().replace(/\s+/g, '') === username) ||
                 (u.name && u.name.toLowerCase().replace(/\s+/g, '') === username) ||
                 (u.email && u.email.split('@')[0].toLowerCase() === username))
              );
              if (found) {
                targetUsersMap.set(found.id, found);
              }
            }
          }

          if (targetUsersMap.size > 0) {
            const { data: author } = await supabase.from('users').select('name, name_en').eq('id', userId).maybeSingle();
            const senderName = author?.name || author?.name_en || 'أحد أعضاء الفريق';

            const { data: proj } = await supabase.from('projects').select('name_ar, name_en').eq('id', task.project_id).maybeSingle();
            const projectName = proj?.name_ar || proj?.name_en || 'مشروع هندسي';

            const notifEntries = [];
            for (const [targetId] of targetUsersMap.entries()) {
              notifEntries.push({
                userId: targetId,
                type: 'mention',
                params: {
                  taskTitle: task.title_ar,
                  senderName,
                  isCollective: isCollectiveMention
                },
                taskId,
                projectId: task.project_id
              });
            }

            if (notifEntries.length > 0) {
              await createBatchNotifications(supabase, notifEntries);
            }

            // Group Broadcast (Optional): If a group recipient is configured in settings
            if (isCollectiveMention) {
              import('../whatsapp/whatsapp.service.js').then(async ({ getWhatsAppConfig, sendWhatsAppAlert }) => {
                const waConfig = await getWhatsAppConfig(supabase);
                if (waConfig && waConfig.enabled && waConfig.recipient && (waConfig.recipient.includes('@g.us') || waConfig.sendGroupBroadcast)) {
                  await sendWhatsAppAlert(waConfig, 'collective_mention', {
                    title: '📢 منشن جماعي لفريق العمل والإدارة',
                    content: content,
                    taskTitle: task.title_ar,
                    projectName: projectName,
                    senderName: senderName,
                    taskId: taskId,
                    projectId: task.project_id
                  }, supabase).catch(err => console.warn('[WhatsApp Group Mention Broadcast]', err.message));
                }
              }).catch(() => {});
            }
          }
        }
      }
    } catch (notifErr) {
      console.warn('[Notifications] Async dispatch error:', notifErr.message);
    }
  })();

  if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
    c.executionCtx.waitUntil(bgTask);
  }

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'INSERT',
    record: toCamelCase(comment)
  });

  return c.json({ comment: toCamelCase(comment) }, 201);
});

// PATCH /api/tasks/:id/comments/:commentId
app.patch('/:id/comments/:commentId', async (c) => {
  const taskId = c.req.param('id');
  const commentId = c.req.param('commentId');
  if (!isValidEntityId(taskId) || !isValidEntityId(commentId)) {
    return c.json({ error: 'معرف غير صالح' }, 400);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const content = sanitizeString(String(body.content || '')).slice(0, 5000);
    if (!content) return c.json({ error: 'محتوى التعليق لا يمكن أن يكون فارغاً' }, 400);
    const updated = updateDemoComment(commentId, content);
    if (!updated) return c.json({ error: 'التعليق غير موجود' }, 404);
    return c.json({ ok: true, comment: updated });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task } = await supabase.from('tasks').select('project_id').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task || !(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const { data: comment, error: fetchErr } = await supabase
    .from('comments')
    .select('*')
    .eq('id', commentId)
    .eq('task_id', taskId)
    .is('deleted_at', null)
    .maybeSingle();

  if (fetchErr || !comment) {
    return c.json({ error: 'التعليق غير موجود' }, 404);
  }

  if (comment.user_id !== userId && roleId !== 'admin') {
    return c.json({ error: 'غير مصرح لك بتعديل هذا التعليق' }, 403);
  }

  const content = sanitizeString(String(body.content || '')).slice(0, 5000);
  if (!content) return c.json({ error: 'محتوى التعليق لا يمكن أن يكون فارغاً' }, 400);

  const { data: updatedComment, error: updateErr } = await supabase
    .from('comments')
    .update({ content, updated_at: new Date().toISOString() })
    .eq('id', commentId)
    .select(`*, user:user_id(id, name, name_en, email, avatar_color)`)
    .single();

  if (updateErr) throw updateErr;

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'UPDATE',
    record: toCamelCase(updatedComment)
  });

  return c.json({ comment: toCamelCase(updatedComment) });
});

// DELETE /api/tasks/:id/comments/:commentId
app.delete('/:id/comments/:commentId', async (c) => {
  const taskId = c.req.param('id');
  const commentId = c.req.param('commentId');
  if (!isValidEntityId(taskId) || !isValidEntityId(commentId)) {
    return c.json({ error: 'معرف غير صالح' }, 400);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  if (c.get('isDemo')) {
    const deleted = deleteDemoComment(commentId);
    if (!deleted) return c.json({ error: 'التعليق غير موجود' }, 404);
    return c.json({ ok: true });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task } = await supabase.from('tasks').select('project_id').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task || !(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const { data: comment, error: fetchErr } = await supabase
    .from('comments')
    .select('*')
    .eq('id', commentId)
    .eq('task_id', taskId)
    .is('deleted_at', null)
    .maybeSingle();

  if (fetchErr || !comment) {
    return c.json({ error: 'التعليق غير موجود' }, 404);
  }

  if (comment.user_id !== userId && roleId !== 'admin') {
    return c.json({ error: 'غير مصرح لك بحذف هذا التعليق' }, 403);
  }

  const { error: delErr } = await supabase
    .from('comments')
    .delete()
    .eq('id', commentId)
    .eq('task_id', taskId);

  if (delErr) throw delErr;

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'DELETE',
    record: { id: commentId, taskId }
  });

  return c.json({ ok: true });
});

// GET /api/tasks/:id/comments — Lazy load comments for a task (Performance Optimization)
app.get('/:id/comments', async (c) => {
  const taskId = c.req.param('id');
  if (!isValidEntityId(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  const isDemo = c.get('isDemo');
  if (isDemo) {
    const demoData = getDemoPayload();
    const taskComments = (demoData.comments || [])
      .filter(cm => cm.taskId === taskId)
      .map(cm => {
        const u = (demoData.users || []).find(user => user.id === cm.userId) || {
          id: cm.userId,
          name: 'مستخدم تجريبي',
          nameEn: 'Demo User',
          email: 'demo@darc-design.bond',
          avatarColor: '#0d6269'
        };
        return {
          ...cm,
          user: u
        };
      });
    return c.json({ comments: taskComments });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: task } = await supabase.from('tasks').select('project_id').eq('id', taskId).is('deleted_at', null).maybeSingle();
  if (!task || !(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const { data: comments, error } = await supabase
    .from('comments')
    .select('id, task_id, user_id, content, created_at, updated_at, deleted_at, user:user_id(id, name, name_en, email, avatar_color)')
    .eq('task_id', taskId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return c.json({ comments: toCamelCase(comments || []) });
});

export default app;
