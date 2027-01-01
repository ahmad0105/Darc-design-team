import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { hasPermission, isProjectVisible, isGlobalAdmin } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { createNotification, createBatchNotifications } from '../notifications/notifications.service.js';
import { invalidateBootstrapCache, getCachedRoles } from '../../core/cache.js';
import { sanitizeString } from '../../core/validator.js';
import { isStealthUser, maskStealthTask } from '../../utils/stealth.js';
import { runInBackground } from '../../core/security.js';
import { logAudit } from '../../core/audit.js';
import { autoTranslateTaskFields } from '../../core/translate.service.js';
import { trashGoogleDriveFile, extractDriveFileId } from '../../core/gdrive.js';
import {
  applyDemoTasksReorder,
  createDemoTaskStrict,
  updateDemoTaskStrict,
  deleteDemoTask,
  getDemoPayload,
  addDemoComment,
  updateDemoComment,
  deleteDemoComment
} from '../demo/demo.service.js';

const VALID_TASK_STATUSES = ['not_started', 'in_progress', 'review', 'approval', 'done', 'blocked', 'canceled'];
const VALID_TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'];

function parseStrictNumber(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : null;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function extractSortOrder(task) {
  if (!task || typeof task !== 'object') return 0;
  const candidates = [
    task.sort_order,
    task.sortOrder,
    task.custom_fields?.sortOrder,
    task.custom_fields?.sort_order,
    task.customFields?.sortOrder,
    task.customFields?.sort_order
  ];
  for (const c of candidates) {
    const parsed = parseStrictNumber(c);
    if (parsed !== null) return parsed;
  }
  return 0;
}

function formatTaskForResponse(row) {
  const camel = toCamelCase(row);
  if (!camel || typeof camel !== 'object') return camel;
  const sortOrder = extractSortOrder(row);
  const completedAt = row.completed_at ?? camel.completedAt ?? row.custom_fields?.completedAt ?? camel.customFields?.completedAt ?? null;
  return {
    ...camel,
    sortOrder,
    ...(completedAt !== undefined ? { completedAt } : {})
  };
}

// Helper: Validate entity ID format
const isValidEntityId = (id) => typeof id === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(id);

async function validateActiveUsers(supabase, userIds = [], projectId = null) {
  const uniqueIds = Array.from(new Set(userIds.filter(Boolean)));
  if (uniqueIds.length === 0) return null;
  for (const id of uniqueIds) {
    if (!isValidEntityId(id) || String(id).startsWith('usr_demo')) {
      return 'معرف المستخدم المحدد غير صالح';
    }
  }
  const { data: users, error } = await supabase
    .from('users')
    .select('id, role_id, status, deleted_at')
    .in('id', uniqueIds);
  if (error) throw error;
  const userMap = new Map((users || []).map(u => [u.id, u]));
  for (const id of uniqueIds) {
    const u = userMap.get(id);
    if (!u || u.deleted_at || u.status !== 'active') {
      return 'المستخدم المحدد غير موجود أو غير نشط';
    }
  }

  // Finding #12: Ensure assigned/reviewer/approver users belong to the target project (or are project manager / global admin)
  if (projectId) {
    const [{ data: proj }, { data: members }] = await Promise.all([
      supabase.from('projects').select('manager_id').eq('id', projectId).maybeSingle(),
      supabase.from('project_members').select('user_id').eq('project_id', projectId).in('user_id', uniqueIds)
    ]);
    const memberSet = new Set((members || []).map(m => m.user_id));
    if (proj?.manager_id) memberSet.add(proj.manager_id);
    for (const id of uniqueIds) {
      const u = userMap.get(id);
      const isGlobalAdmin = u && (['admin', 'owner', 'superadmin'].includes(u.role_id) || u.id === 'usr_ahmad');
      if (!isGlobalAdmin && !memberSet.has(id)) {
        return 'لا يمكن تعيين مستخدم غير عضو في هذا المشروع';
      }
    }
  }
  return null;
}

async function canApproveTaskCompletion(supabase, userId, roleId, projectId, taskApproverId = null) {
  if (isGlobalAdmin(userId, roleId)) return true;
  const visible = await isProjectVisible(supabase, userId, roleId, projectId);
  if (!visible) return false;
  if (taskApproverId && taskApproverId === userId) return true;
  return await hasPermission(supabase, userId, roleId, 'approve_tasks', projectId);
}

async function dispatchTaskStatusNotifications(supabase, actorId, entries = []) {
  for (const entry of entries) {
    try {
      const { task, oldStatus, newStatus, oldAssigneeId, newAssigneeId } = entry;
      if (!task) continue;
      const taskId = task.id;
      const projectId = task.project_id || task.projectId;
      const effectiveTitle = task.title_ar || task.titleAr || 'مهمة';

      if (newAssigneeId && newAssigneeId !== oldAssigneeId && newAssigneeId !== actorId) {
        await createNotification(supabase, {
          userId: newAssigneeId,
          type: 'assignment',
          params: { taskTitle: effectiveTitle },
          taskId,
          projectId
        });
      }

      if (newStatus && newStatus !== oldStatus) {
        if (newStatus === 'blocked') {
          const effAssignee = newAssigneeId || task.assignee_id || task.assigneeId;
          if (effAssignee && effAssignee !== actorId) {
            await createNotification(supabase, {
              userId: effAssignee,
              type: 'task_blocked',
              params: { taskTitle: effectiveTitle },
              taskId,
              projectId
            });
          }
        } else if (newStatus === 'review' || newStatus === 'approval') {
          const effApprover = task.approver_id || task.approverId;
          const effReviewer = task.reviewer_id || task.reviewerId;
          const target = newStatus === 'approval' ? (effApprover || effReviewer) : (effReviewer || effApprover);
          if (target && target !== actorId) {
            await createNotification(supabase, {
              userId: target,
              type: newStatus === 'approval' ? 'task_approval' : 'task_review',
              params: { taskTitle: effectiveTitle },
              taskId,
              projectId
            });
          }
        }
      }
    } catch (err) {
      console.warn('[Tasks Notification Error]', err.message);
    }
  }
}

async function cleanupPendingRemindersForTasks(supabase, taskIds = []) {
  const uniqueIds = Array.from(new Set(taskIds.filter(Boolean)));
  if (uniqueIds.length === 0) return;
  try {
    await supabase
      .from('reminders')
      .delete()
      .in('task_id', uniqueIds)
      .eq('is_sent', false);
  } catch (err) {
    console.warn('[Reminders Cleanup Note]', err.message);
  }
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

  const callerIsGlobalAdmin = isGlobalAdmin(userId, roleId);
  let canViewAll = callerIsGlobalAdmin;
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

  const isAhmad = isStealthUser(userId);
  const safeTasks = (data || [])
    .filter(t => !String(t.id || '').startsWith('tsk_demo_') && !String(t.project_id || '').startsWith('prj_demo_'))
    .map(t => formatTaskForResponse(maskStealthTask(t, isAhmad)))
    .sort((a, b) => {
      const diff = (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
      if (diff !== 0) return diff;
      const createdCmp = String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
      if (createdCmp !== 0) return createdCmp;
      return String(a.id || '').localeCompare(String(b.id || ''));
    });

  return c.json({ tasks: safeTasks });
});

// POST /api/tasks
app.post('/', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const res = createDemoTaskStrict(body);
    if (res.error) return c.json({ error: res.error }, res.status || 400);
    return c.json({ task: res.task }, 201);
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
  if (rawTemplateId && !templateId) {
    return c.json({ error: 'معرف القالب غير صالح' }, 400);
  }
  if (templateId) {
    const { data: template } = await supabase.from('templates').select('*').eq('id', templateId).is('deleted_at', null).maybeSingle();
    if (!template) {
      return c.json({ error: 'القالب المحدد غير موجود' }, 404);
    }
    if (!titleAr) titleAr = template.name_ar;
    if (!titleEn) titleEn = template.name_en;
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
      return c.json({ task: formatTaskForResponse(existing), idempotent: true }, 200);
    }
  }

  const parsedStart = parseDateInput(body.startDate !== undefined ? body.startDate : body.start_date);
  if (parsedStart.error) return c.json({ error: parsedStart.error }, 400);
  const parsedDue = parseDateInput(body.dueDate !== undefined ? body.dueDate : body.due_date);
  if (parsedDue.error) return c.json({ error: parsedDue.error }, 400);
  if (parsedStart.value && parsedDue.value && parsedDue.value < parsedStart.value) {
    return c.json({ error: 'تاريخ الانتهاء يجب أن يكون مساوياً أو لاحقاً لتاريخ البدء' }, 400);
  }

  if (body.status !== undefined && body.status !== null && !VALID_TASK_STATUSES.includes(body.status)) {
    return c.json({ error: 'حالة المهمة غير صالحة' }, 400);
  }
  const status = VALID_TASK_STATUSES.includes(body.status) ? body.status : 'not_started';
  if (status === 'done') {
    const canApprove = await canApproveTaskCompletion(supabase, userId, roleId, projectId);
    if (!canApprove) {
      return c.json({ error: 'لا تملك صلاحية اعتماد المهمة وإنهائها مباشرة (approve_tasks)' }, 403);
    }
  }

  if (body.priority !== undefined && body.priority !== null && !VALID_TASK_PRIORITIES.includes(body.priority)) {
    return c.json({ error: 'أولوية المهمة غير صالحة' }, 400);
  }
  const priority = VALID_TASK_PRIORITIES.includes(body.priority) ? body.priority : 'medium';

  // Reversible auto-progress mapping (strict finite validation; null/"" delegates to auto-progress)
  let progress;
  if (body.progress === undefined || body.progress === null || body.progress === '') {
    const autoP = calculateAutoProgress(status);
    progress = autoP !== null ? autoP : 0;
  } else {
    const parsedProg = parseStrictNumber(body.progress);
    if (parsedProg === null) {
      return c.json({ error: 'قيمة نسبة الإنجاز غير صالحة' }, 400);
    }
    progress = Math.max(0, Math.min(100, Math.round(parsedProg)));
  }

  let weight = 1;
  if (body.weight !== undefined && body.weight !== null && body.weight !== '') {
    const parsedWeight = parseStrictNumber(body.weight);
    if (parsedWeight === null) {
      return c.json({ error: 'قيمة وزن المهمة غير صالحة' }, 400);
    }
    weight = Math.max(1, Math.min(100, Math.round(parsedWeight)));
  }

  const assigneeId = cleanFk(body.assigneeId || body.assignee_id);
  const reviewerId = cleanFk(body.reviewerId || body.reviewer_id);
  let approverId = cleanFk(body.approverId || body.approver_id);
  const parentTaskId = cleanFk(body.parentTaskId || body.parent_task_id);

  // Guard: non-managers/non-approvers cannot self-assign approver_id or inject collaborators/dependencies on creation
  const callerIsGlobalAdmin = isGlobalAdmin(userId, roleId);
  const [hasAssignPerm, hasProjectEditPerm, hasMemberManagePerm, hasApprovePerm] = callerIsGlobalAdmin
    ? [true, true, true, true]
    : await Promise.all([
        hasPermission(supabase, userId, roleId, 'assign_tasks', projectId),
        hasPermission(supabase, userId, roleId, 'edit_projects', projectId),
        hasPermission(supabase, userId, roleId, 'manage_project_members', projectId),
        hasPermission(supabase, userId, roleId, 'approve_tasks', projectId)
      ]);
  const hasManagerEdit = callerIsGlobalAdmin || hasAssignPerm || hasProjectEditPerm || hasMemberManagePerm;
  const canAssignApprover = callerIsGlobalAdmin || hasApprovePerm || hasProjectEditPerm || hasMemberManagePerm;
  if (!canAssignApprover && approverId) {
    approverId = null;
  }

  const userFkErr = await validateActiveUsers(supabase, [assigneeId, reviewerId, approverId].filter(Boolean), projectId);
  if (userFkErr) return c.json({ error: userFkErr }, 400);

  if (parentTaskId) {
    if (!isValidEntityId(parentTaskId) || (providedId && parentTaskId === providedId)) {
      return c.json({ error: 'معرف المهمة الرئيسية غير صالح' }, 400);
    }
    const { data: parentTask } = await supabase
      .from('tasks')
      .select('id, project_id')
      .eq('id', parentTaskId)
      .is('deleted_at', null)
      .maybeSingle();
    if (!parentTask || parentTask.project_id !== projectId) {
      return c.json({ error: 'المهمة الرئيسية غير موجودة أو لا تنتمي لنفس المشروع' }, 400);
    }
  }

  const rawCFInput = (body.customFields && typeof body.customFields === 'object' && !Array.isArray(body.customFields))
    ? body.customFields
    : ((body.custom_fields && typeof body.custom_fields === 'object' && !Array.isArray(body.custom_fields)) ? body.custom_fields : {});
  const rawCF = { ...rawCFInput };
  if (!hasManagerEdit) {
    delete rawCF.additional_assignees;
    delete rawCF.additionalAssignees;
    delete rawCF.external_assignees;
    delete rawCF.externalAssignees;
    delete rawCF.dependencies;
  }

  const incomingSort = body.sortOrder !== undefined ? body.sortOrder : (body.sort_order !== undefined ? body.sort_order : (rawCF.sortOrder !== undefined ? rawCF.sortOrder : rawCF.sort_order));
  let sortOrder = parseStrictNumber(incomingSort);
  if (sortOrder === null) {
    const { data: projectTasks } = await supabase
      .from('tasks')
      .select('sort_order, custom_fields')
      .eq('project_id', projectId)
      .is('deleted_at', null);
    sortOrder = (projectTasks && projectTasks.length > 0)
      ? Math.max(...projectTasks.map(extractSortOrder)) + 65536
      : 65536;
  }

  const now = new Date().toISOString();
  const customFields = sanitizeCustomFields({
    ...rawCF,
    ...(hasManagerEdit && Array.isArray(body.dependencies) ? { dependencies: body.dependencies } : {}),
    sortOrder,
    sort_order: sortOrder,
    ...(status === 'done' ? { completedAt: now } : {})
  });

  if (status === 'done' && Array.isArray(customFields.dependencies) && customFields.dependencies.length > 0) {
    const { data: depTasks } = await supabase
      .from('tasks')
      .select('id, status')
      .in('id', customFields.dependencies)
      .is('deleted_at', null);
    const hasIncomplete = (depTasks || []).some(d => d.status !== 'done' && d.status !== 'completed');
    if (hasIncomplete) {
      return c.json({ error: 'لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها', code: 'INCOMPLETE_DEPENDENCIES' }, 400);
    }
  }

  const taskData = {
    ...(providedId ? { id: providedId } : {}),
    project_id: projectId,
    title_ar: titleAr,
    title_en: titleEn,
    description_ar: sanitizeString(String(body.descriptionAr || body.description_ar || '')).slice(0, 4000),
    description_en: sanitizeString(String(body.descriptionEn || body.description_en || body.descriptionAr || body.description_ar || '')).slice(0, 4000),
    status,
    priority,
    assignee_id: assigneeId,
    reviewer_id: reviewerId,
    approver_id: approverId,
    parent_task_id: parentTaskId,
    start_date: parsedStart.value,
    due_date: parsedDue.value,
    weight,
    progress,
    sort_order: sortOrder,
    custom_fields: customFields,
    template_id: templateId || null,
    type_ar: body.typeAr || body.type_ar ? sanitizeString(String(body.typeAr || body.type_ar)).slice(0, 50) : null,
    type_en: body.typeEn || body.type_en ? sanitizeString(String(body.typeEn || body.type_en)).slice(0, 50) : null
  };

  const { data: task, error } = await supabase.from('tasks').insert([taskData]).select().single();
  if (error) throw error;

  invalidateBootstrapCache();

  runInBackground(c, autoTranslateTaskFields(c.env, supabase, task.id, {
    titleAr: task.title_ar,
    titleEn: task.title_en,
    descriptionAr: task.description_ar,
    descriptionEn: task.description_en,
    isDemo: Boolean(c.get('isDemo')),
    userId
  }));

  // Notify assignee on task creation if assigned to a team member
  if (task.assignee_id && task.assignee_id !== userId) {
    runInBackground(c, createNotification(supabase, {
      userId: task.assignee_id,
      type: 'assignment',
      params: { taskTitle: task.title_ar },
      taskId: task.id,
      projectId: task.project_id
    }));
  }

  runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
    user_id: userId,
    action: 'create',
    entity_type: 'task',
    entity_id: task.id,
    details: { title: task.title_ar }
  }])));

  const formattedTask = formatTaskForResponse(task);
  c.set('mutationDelta', {
    table: 'tasks',
    action: 'INSERT',
    record: formattedTask
  });

  return c.json({ task: formattedTask }, 201);
});

// PATCH /api/tasks/reorder - Batch update task sort orders & statuses (Anti-N+1 Optimized)
app.patch('/reorder', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length > 250) {
    return c.json({ error: 'تم تجاوز الحد الأقصى لحجم الدفعة (250 مهمة كحد أقصى)' }, 400);
  }

  if (c.get('isDemo')) {
    const res = applyDemoTasksReorder(items);
    if (!res.ok) {
      return c.json({ error: res.error, ...(res.code ? { code: res.code } : {}) }, res.status || 400);
    }
    c.set('mutationDelta', {
      table: 'tasks',
      action: 'BATCH_REORDER',
      record: { items: res.items }
    });
    return c.json({ ok: true, items: res.items });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!items.length) return c.json({ ok: true, items: [] });

  // Validate input items before hitting the DB
  for (const item of items) {
    if (!item || typeof item !== 'object' || !item.id) continue;
    if (item.status !== undefined && item.status !== null && !VALID_TASK_STATUSES.includes(item.status)) {
      return c.json({ error: 'حالة المهمة غير صالحة' }, 400);
    }
    if (item.sortOrder !== undefined || item.sort_order !== undefined) {
      const rawSort = item.sortOrder !== undefined ? item.sortOrder : item.sort_order;
      if (parseStrictNumber(rawSort) === null) {
        return c.json({ error: 'قيمة الترتيب (sortOrder) غير صالحة' }, 400);
      }
    }
  }

  const now = new Date().toISOString();
  const taskIds = Array.from(new Set(items.map(i => i?.id).filter(Boolean)));
  if (!taskIds.length) return c.json({ ok: true, items: [] });

  // 1. Anti-N+1: Batch fetch all relevant active tasks in a single query
  const { data: existingTasks, error: fetchErr } = await supabase
    .from('tasks')
    .select('id, project_id, assignee_id, reviewer_id, approver_id, title_ar, progress, sort_order, custom_fields, status')
    .in('id', taskIds)
    .is('deleted_at', null);

  if (fetchErr) throw fetchErr;
  if (!existingTasks || !existingTasks.length) {
    return c.json({ error: 'المهام المحددة غير موجودة' }, 404);
  }

  const projectIds = Array.from(new Set(existingTasks.map(t => t.project_id).filter(Boolean)));

  // Verify parent projects are active (not soft-deleted)
  const { data: activeProjects, error: projErr } = projectIds.length > 0
    ? await supabase.from('projects').select('id, manager_id').in('id', projectIds).is('deleted_at', null)
    : { data: [], error: null };
  if (projErr) throw projErr;

  const activeProjectMap = new Map((activeProjects || []).map(p => [p.id, p]));
  const activeTasks = existingTasks.filter(t => !t.project_id || activeProjectMap.has(t.project_id));
  if (!activeTasks.length) {
    return c.json({ error: 'المشاريع المرتبطة بهذه المهام غير موجودة أو محذوفة' }, 404);
  }

  const taskMap = new Map(activeTasks.map(t => [t.id, t]));
  const activeProjectIds = Array.from(activeProjectMap.keys());

  // 2. Anti-N+1: Batch check project visibility AND editing permissions
  const projectEditAllowed = new Map();
  const projectVisibleAllowed = new Map();
  const callerIsGlobalAdmin = isGlobalAdmin(userId, roleId);

  if (callerIsGlobalAdmin) {
    for (const pid of activeProjectIds) {
      projectEditAllowed.set(pid, true);
      projectVisibleAllowed.set(pid, true);
    }
  } else {
    const roles = await getCachedRoles(supabase);
    const roleMap = new Map((roles || []).map(r => [r.id, r]));
    const baseRole = roleMap.get(roleId);
    const hasGlobalManage = roleId === 'portfolio_manager' ||
      Boolean(baseRole?.permissions?.includes('*') || baseRole?.permissions?.includes('manage_projects'));
    const hasGlobalViewAll = hasGlobalManage || roleId === 'account_permissions_manager' ||
      Boolean(baseRole?.permissions?.includes('view_all_projects'));

    if (hasGlobalManage) {
      for (const pid of activeProjectIds) {
        projectEditAllowed.set(pid, true);
        projectVisibleAllowed.set(pid, true);
      }
    } else {
      const { data: memberships } = activeProjectIds.length > 0
        ? await supabase
          .from('project_members')
          .select('project_id, role_id')
          .eq('user_id', userId)
          .in('project_id', activeProjectIds)
        : { data: [] };

      const memberRoleMap = new Map((memberships || []).map(m => [m.project_id, m.role_id]));

      for (const pid of activeProjectIds) {
        const isMgr = activeProjectMap.get(pid)?.manager_id === userId;
        const memberRoleId = memberRoleMap.get(pid);
        const isVis = hasGlobalViewAll || isMgr || Boolean(memberRoleId);
        projectVisibleAllowed.set(pid, isVis);
        if (isMgr) {
          projectEditAllowed.set(pid, true);
        } else if (memberRoleId) {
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

  // Enforce visibility + permission check across all requested active tasks before mutating
  const unauthorizedIds = [];
  const plannedStatusMap = new Map();
  const depCheckIds = new Set();

  for (const item of items) {
    if (!item?.id) continue;
    const existing = taskMap.get(item.id);
    if (!existing) continue;

    const existingCF = (existing.custom_fields && typeof existing.custom_fields === 'object') ? existing.custom_fields : {};
    const additional = existingCF.additional_assignees || existingCF.additionalAssignees || [];
    const isAdditional = Array.isArray(additional) && additional.includes(userId);
    const isVisible = projectVisibleAllowed.get(existing.project_id) || false;
    const canEditProject = projectEditAllowed.get(existing.project_id) || false;
    const canEdit = isVisible && (canEditProject || existing.assignee_id === userId || isAdditional);
    if (!canEdit) {
      unauthorizedIds.push(item.id);
      continue;
    }

    const effectiveStatus = item.status || existing.status;
    if (effectiveStatus === 'done' && existing.status !== 'done') {
      const canApprove = await canApproveTaskCompletion(supabase, userId, roleId, existing.project_id, existing.approver_id);
      if (!canApprove) {
        unauthorizedIds.push(item.id);
        continue;
      }
    }
    plannedStatusMap.set(item.id, effectiveStatus);
    if (effectiveStatus === 'done' && existing.status !== 'done' && Array.isArray(existingCF.dependencies)) {
      for (const depId of existingCF.dependencies) {
        if (typeof depId === 'string' && depId.trim()) depCheckIds.add(depId.trim());
      }
    }
  }

  if (unauthorizedIds.length > 0) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لتحريك هذه المهام', rejectedIds: unauthorizedIds }, 403);
  }

  // Batch check dependencies for tasks moving into 'done'
  if (depCheckIds.size > 0) {
    const { data: depRows, error: depErr } = await supabase
      .from('tasks')
      .select('id, status')
      .in('id', Array.from(depCheckIds))
      .is('deleted_at', null);
    if (depErr) throw depErr;
    const depStatusMap = new Map((depRows || []).map(d => [d.id, d.status]));

    for (const item of items) {
      if (!item?.id) continue;
      const existing = taskMap.get(item.id);
      if (!existing) continue;
      const effectiveStatus = item.status || existing.status;
      if (effectiveStatus === 'done' && existing.status !== 'done') {
        const deps = existing.custom_fields?.dependencies;
        if (Array.isArray(deps) && deps.length > 0) {
          const hasIncomplete = deps.some(depId => {
            const st = plannedStatusMap.get(depId) || depStatusMap.get(depId);
            return st && st !== 'done' && st !== 'completed';
          });
          if (hasIncomplete) {
            return c.json({
              error: 'لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها',
              code: 'INCOMPLETE_DEPENDENCIES'
            }, 400);
          }
        }
      }
    }
  }

  // 3. Process updates and aggregate status-change audit logs + notifications
  const auditLogsToInsert = [];
  const taskUpdatePromises = [];
  const appliedItems = [];
  const notificationEntries = [];
  const terminalTaskIds = [];

  for (const item of items) {
    if (!item?.id) continue;
    const existing = taskMap.get(item.id);
    if (!existing) continue;

    const existingCF = (existing.custom_fields && typeof existing.custom_fields === 'object') ? existing.custom_fields : {};
    const existingSortOrder = extractSortOrder(existing);
    const hasIncomingSort = item.sortOrder !== undefined || item.sort_order !== undefined;
    const sortOrderVal = hasIncomingSort
      ? parseStrictNumber(item.sortOrder !== undefined ? item.sortOrder : item.sort_order)
      : existingSortOrder;

    const effectiveStatus = item.status || existing.status;
    const isStatusChanging = effectiveStatus !== existing.status;
    const isSortOrderChanging =
      sortOrderVal !== existingSortOrder ||
      (hasIncomingSort && (existing.sort_order === null || existing.sort_order === undefined));

    // High-Throughput Delta Filtering: Only update records that truly changed status or position
    if (!isStatusChanging && !isSortOrderChanging) {
      continue;
    }

    const nextCF = {
      ...existingCF,
      sortOrder: sortOrderVal,
      sort_order: sortOrderVal
    };
    if (effectiveStatus === 'done' && existing.status !== 'done') {
      nextCF.completedAt = now;
    } else if (effectiveStatus !== 'done' && existing.status === 'done') {
      nextCF.completedAt = null;
    }

    const updates = {
      sort_order: sortOrderVal,
      custom_fields: sanitizeCustomFields(nextCF),
      updated_at: now
    };

    if (isStatusChanging) {
      auditLogsToInsert.push({
        user_id: userId,
        action: 'status_change',
        entity_type: 'task',
        entity_id: item.id,
        details: { oldStatus: existing.status, newStatus: effectiveStatus }
      });
      updates.status = effectiveStatus;
      if (effectiveStatus === 'blocked' && (existing.status === 'done' || existing.progress >= 100)) {
        updates.progress = 80;
      } else {
        const autoP = calculateAutoProgress(effectiveStatus);
        if (autoP !== null) {
          updates.progress = autoP;
        }
      }
      if (effectiveStatus === 'blocked' || effectiveStatus === 'review' || effectiveStatus === 'approval') {
        notificationEntries.push({
          task: existing,
          oldStatus: existing.status,
          newStatus: effectiveStatus
        });
      }
      if (effectiveStatus === 'done' || effectiveStatus === 'canceled') {
        terminalTaskIds.push(item.id);
      }
    }

    const nextProgress = updates.progress !== undefined ? updates.progress : existing.progress;
    const nextCompletedAt = nextCF.completedAt !== undefined ? nextCF.completedAt : (existingCF.completedAt ?? null);

    appliedItems.push({
      id: item.id,
      projectId: existing.project_id,
      project_id: existing.project_id,
      status: effectiveStatus,
      sortOrder: sortOrderVal,
      progress: nextProgress,
      updatedAt: now,
      updated_at: now,
      ...(nextCompletedAt !== undefined ? { completedAt: nextCompletedAt } : {})
    });
    taskUpdatePromises.push(supabase.from('tasks').update(updates).eq('id', item.id).is('deleted_at', null));
  }

  // 4. Execute updates and check every Supabase response for errors
  if (taskUpdatePromises.length > 0) {
    const updateResults = await Promise.all(taskUpdatePromises);
    const failedUpdate = updateResults.find(r => r?.error);
    if (failedUpdate) {
      console.error('[Tasks Reorder Error]', failedUpdate.error);
      return c.json({ error: 'فشل تحديث ترتيب أو حالة المهام في قاعدة البيانات' }, 500);
    }
  }

  if (auditLogsToInsert.length > 0) {
    const auditRes = await supabase.from('audit_logs').insert(auditLogsToInsert);
    if (auditRes?.error) {
      console.error('[Tasks Reorder Audit Error]', auditRes.error);
      return c.json({ error: 'فشل تسجيل سجل تغييرات المهام' }, 500);
    }
  }

  if (notificationEntries.length > 0) {
    runInBackground(c, dispatchTaskStatusNotifications(supabase, userId, notificationEntries));
  }
  if (terminalTaskIds.length > 0) {
    runInBackground(c, cleanupPendingRemindersForTasks(supabase, terminalTaskIds));
  }

  if (appliedItems.length === 0) {
    return c.json({ ok: true, items: [] });
  }

  invalidateBootstrapCache();

  const affectedProjectIds = Array.from(new Set(appliedItems.map(i => i.projectId).filter(Boolean)));
  c.set('mutationDelta', {
    table: 'tasks',
    action: 'BATCH_REORDER',
    projectIds: affectedProjectIds,
    record: { items: appliedItems, ...(affectedProjectIds.length === 1 ? { projectId: affectedProjectIds[0] } : {}) }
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
    const res = updateDemoTaskStrict(taskId, body);
    if (res.error) {
      return c.json({
        error: res.error,
        ...(res.code ? { code: res.code } : {}),
        ...(res.latestTask ? { latestTask: res.latestTask } : {})
      }, res.status || 400);
    }
    return c.json({ task: formatTaskForResponse(res.task) });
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
  const callerIsGlobalAdmin = isGlobalAdmin(userId, roleId);
  const [hasTaskEdit, hasAssignPerm, hasProjectEditPerm, hasMemberManagePerm, hasApprovePerm] = callerIsGlobalAdmin
    ? [true, true, true, true, true]
    : await Promise.all([
        hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id),
        hasPermission(supabase, userId, roleId, 'assign_tasks', task.project_id),
        hasPermission(supabase, userId, roleId, 'edit_projects', task.project_id),
        hasPermission(supabase, userId, roleId, 'manage_project_members', task.project_id),
        hasPermission(supabase, userId, roleId, 'approve_tasks', task.project_id)
      ]);
  // Management/assignment guard: plain `edit_tasks` (held by team_member) must NEVER unlock
  // reassignment, self-approver assignment, weights, templates, parent links, or dependencies.
  const hasManagerEdit = callerIsGlobalAdmin || hasAssignPerm || hasProjectEditPerm || hasMemberManagePerm;
  const canAssignApprover = callerIsGlobalAdmin || hasApprovePerm || hasProjectEditPerm || hasMemberManagePerm;
  const canEdit = isVisible && (hasTaskEdit || hasManagerEdit || task.assignee_id === userId || isAdditional);

  if (!canEdit) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  // Optimistic Locking: Prevent silent concurrent overwrites between team members
  if (body.expectedUpdatedAt && !body.forceOverwrite && task.updated_at) {
    const serverUpdatedMs = new Date(task.updated_at).getTime();
    const clientExpectedMs = new Date(body.expectedUpdatedAt).getTime();
    if (Number.isFinite(serverUpdatedMs) && Number.isFinite(clientExpectedMs) && serverUpdatedMs - clientExpectedMs > 2000) {
      return c.json({
        error: 'تعارض في التعديل: قام عضو آخر في الفريق بتحديث هذه المهمة أثناء قيامك بالعمل عليها. تم منع الكتابة فوق التعديل الأحدث للحفاظ على سلامة البيانات.',
        code: 'CONCURRENT_MODIFICATION_CONFLICT',
        latestTask: maskStealthTask(formatTaskForResponse(task), isStealthUser(userId))
      }, 409);
    }
  }

  const updates = {};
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
      // Protected fields: require management/assignment permission (never plain edit_tasks)
      if (!hasManagerEdit && ['assignee_id', 'reviewer_id', 'approver_id', 'weight', 'parent_task_id', 'template_id'].includes(snake)) {
        continue;
      }
      if (snake === 'approver_id' && !canAssignApprover) {
        continue;
      }
      if (['start_date', 'due_date'].includes(snake)) {
        const parsed = parseDateInput(val);
        if (parsed.error) return c.json({ error: parsed.error }, 400);
        val = parsed.value;
      } else if (['assignee_id', 'reviewer_id', 'approver_id', 'parent_task_id', 'template_id'].includes(snake)) {
        val = (typeof val === 'string' && val.trim()) ? val.trim() : null;
      } else if (snake === 'weight') {
        const num = parseStrictNumber(val);
        if (num === null) return c.json({ error: 'قيمة وزن المهمة غير صالحة' }, 400);
        val = Math.max(1, Math.min(100, Math.round(num)));
      } else if (snake === 'progress') {
        if (val === null || val === '') {
          // Null/empty delegates to calculateAutoProgress when status changes
          continue;
        }
        const num = parseStrictNumber(val);
        if (num === null) return c.json({ error: 'قيمة نسبة الإنجاز غير صالحة' }, 400);
        val = Math.max(0, Math.min(100, Math.round(num)));
      } else if (snake === 'status') {
        if (!val || !VALID_TASK_STATUSES.includes(val)) {
          return c.json({ error: 'حالة المهمة غير صالحة' }, 400);
        }
      } else if (snake === 'priority') {
        if (!val || !VALID_TASK_PRIORITIES.includes(val)) {
          return c.json({ error: 'أولوية المهمة غير صالحة' }, 400);
        }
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

  // Validate effective start_date <= due_date when dates are modified
  if (updates.start_date !== undefined || updates.due_date !== undefined) {
    const effStart = updates.start_date !== undefined ? updates.start_date : task.start_date;
    const effDue = updates.due_date !== undefined ? updates.due_date : task.due_date;
    if (effStart && effDue && String(effDue).slice(0, 10) < String(effStart).slice(0, 10)) {
      return c.json({ error: 'تاريخ الانتهاء يجب أن يكون مساوياً أو لاحقاً لتاريخ البدء' }, 400);
    }
  }

  if (updates.status === 'done' && task.status !== 'done') {
    const canApprove = await canApproveTaskCompletion(supabase, userId, roleId, task.project_id, task.approver_id);
    if (!canApprove) {
      return c.json({ error: 'لا تملك صلاحية اعتماد المهمة ونقلها إلى مكتملة (approve_tasks)' }, 403);
    }
  }

  // Validate modified active user FKs, parent_task_id, and template_id
  const changedUserFks = [];
  if (updates.assignee_id && updates.assignee_id !== task.assignee_id) changedUserFks.push(updates.assignee_id);
  if (updates.reviewer_id && updates.reviewer_id !== task.reviewer_id) changedUserFks.push(updates.reviewer_id);
  if (updates.approver_id && updates.approver_id !== task.approver_id) changedUserFks.push(updates.approver_id);
  if (changedUserFks.length > 0) {
    const userFkErr = await validateActiveUsers(supabase, changedUserFks, task.project_id);
    if (userFkErr) return c.json({ error: userFkErr }, 400);
  }

  if (updates.parent_task_id && updates.parent_task_id !== task.parent_task_id) {
    if (!isValidEntityId(updates.parent_task_id) || updates.parent_task_id === taskId) {
      return c.json({ error: 'معرف المهمة الرئيسية غير صالح' }, 400);
    }
    const { data: parentTask } = await supabase
      .from('tasks')
      .select('id, project_id')
      .eq('id', updates.parent_task_id)
      .is('deleted_at', null)
      .maybeSingle();
    if (!parentTask || parentTask.project_id !== task.project_id) {
      return c.json({ error: 'المهمة الرئيسية غير موجودة أو لا تنتمي لنفس المشروع' }, 400);
    }
  }

  if (updates.template_id && updates.template_id !== task.template_id) {
    if (!/^[a-zA-Z0-9_-]{3,64}$/.test(updates.template_id)) {
      return c.json({ error: 'معرف القالب غير صالح' }, 400);
    }
    const { data: tpl } = await supabase
      .from('templates')
      .select('id')
      .eq('id', updates.template_id)
      .is('deleted_at', null)
      .maybeSingle();
    if (!tpl) return c.json({ error: 'القالب المحدد غير موجود' }, 404);
  }

  const now = new Date().toISOString();

  // Handle custom_fields and dependencies update (plus optional top-level sortOrder)
  const hasIncomingSort = body.sortOrder !== undefined || body.sort_order !== undefined;
  let explicitSortUpdate = {};
  if (hasIncomingSort) {
    const parsedSort = parseStrictNumber(body.sortOrder !== undefined ? body.sortOrder : body.sort_order);
    if (parsedSort === null) return c.json({ error: 'قيمة الترتيب (sortOrder) غير صالحة' }, 400);
    explicitSortUpdate = { sortOrder: parsedSort, sort_order: parsedSort };
    updates.sort_order = parsedSort;
  }

  let completedAtPatch = {};
  if (updates.status === 'done' && task.status !== 'done') {
    completedAtPatch = { completedAt: now };
  } else if (updates.status !== undefined && updates.status !== 'done' && task.status === 'done') {
    completedAtPatch = { completedAt: null };
  }

  if (body.customFields !== undefined || body.custom_fields !== undefined || (hasManagerEdit && body.dependencies !== undefined) || hasIncomingSort || Object.keys(completedAtPatch).length > 0) {
    const rawIncomingCF = body.customFields !== undefined ? body.customFields : (body.custom_fields || {});
    const incomingCF = (rawIncomingCF && typeof rawIncomingCF === 'object' && !Array.isArray(rawIncomingCF)) ? { ...rawIncomingCF } : {};
    if (!hasManagerEdit) {
      delete incomingCF.additional_assignees;
      delete incomingCF.additionalAssignees;
      delete incomingCF.external_assignees;
      delete incomingCF.externalAssignees;
      delete incomingCF.dependencies;
    }
    const depUpdate = (hasManagerEdit && Array.isArray(body.dependencies)) ? { dependencies: body.dependencies } : {};
    updates.custom_fields = sanitizeCustomFields({
      ...existingCF,
      ...incomingCF,
      ...depUpdate,
      ...explicitSortUpdate,
      ...completedAtPatch
    });
  }

  // Validate dependencies when transitioning to 'done'
  if (updates.status === 'done' && task.status !== 'done') {
    const deps = (updates.custom_fields || existingCF)?.dependencies;
    if (Array.isArray(deps) && deps.length > 0) {
      const { data: depTasks, error: depErr } = await supabase
        .from('tasks')
        .select('id, status')
        .in('id', deps)
        .is('deleted_at', null);
      if (depErr) throw depErr;
      const hasIncomplete = (depTasks || []).some(d => d.status !== 'done' && d.status !== 'completed');
      if (hasIncomplete) {
        return c.json({
          error: 'لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها',
          code: 'INCOMPLETE_DEPENDENCIES'
        }, 400);
      }
    }
  }

  // Reversible auto-progress on status change (unless caller explicitly supplied a numeric progress)
  const hasExplicitProgress = body.progress !== undefined && body.progress !== null && body.progress !== '';
  if (updates.status !== undefined && !hasExplicitProgress) {
    if (updates.status === 'blocked' && (task.status === 'done' || task.progress >= 100)) {
      updates.progress = 80;
    } else {
      const autoP = calculateAutoProgress(updates.status);
      if (autoP !== null) {
        updates.progress = autoP;
      }
    }
  }

  updates.updated_at = now;

  const { data: updatedTask, error } = await supabase.from('tasks').update(updates).eq('id', taskId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!updatedTask) return c.json({ error: 'المهمة غير موجودة' }, 404);

  invalidateBootstrapCache();

  if (updates.status === 'done' || updates.status === 'canceled') {
    runInBackground(c, cleanupPendingRemindersForTasks(supabase, [taskId]));
  }

  // Async smart notifications dispatch via shared helper
  runInBackground(c, dispatchTaskStatusNotifications(supabase, userId, [{
    task: updatedTask,
    oldStatus: task.status,
    newStatus: updates.status,
    oldAssigneeId: task.assignee_id,
    newAssigneeId: updates.assignee_id
  }]));

  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'update',
    entityType: 'task',
    entityId: taskId,
    payload: body
  }));

  const titleChanged = updates.title_ar !== undefined && updates.title_ar !== task.title_ar;
  const titleEnExplicitlyChanged = updates.title_en !== undefined && updates.title_en !== task.title_en;
  const descChanged = updates.description_ar !== undefined && updates.description_ar !== task.description_ar;
  const descEnExplicitlyChanged = updates.description_en !== undefined && updates.description_en !== task.description_en;

  if ((titleChanged && !titleEnExplicitlyChanged) || (descChanged && !descEnExplicitlyChanged)) {
    runInBackground(c, autoTranslateTaskFields(c.env, supabase, taskId, {
      titleAr: titleChanged ? updatedTask.title_ar : '',
      titleEn: updatedTask.title_en,
      descriptionAr: descChanged ? updatedTask.description_ar : '',
      descriptionEn: updatedTask.description_en,
      forceTitle: titleChanged && !titleEnExplicitlyChanged,
      forceDescription: descChanged && !descEnExplicitlyChanged,
      isDemo: Boolean(c.get('isDemo')),
      userId
    }));
  }

  const formattedUpdated = formatTaskForResponse(updatedTask);
  c.set('mutationDelta', {
    table: 'tasks',
    action: 'UPDATE',
    record: formattedUpdated,
    oldRecord: formatTaskForResponse(task)
  });

  return c.json({ task: maskStealthTask(formattedUpdated, isStealthUser(userId)) });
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
  const canDelete = isGlobalAdmin(userId, roleId) ||
    (isVisible && (await hasPermission(supabase, userId, roleId, 'delete_tasks', task.project_id)));

  if (!canDelete) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لهذه العملية' }, 403);
  }

  const now = new Date().toISOString();
  const nextCF = {
    ...(task.custom_fields && typeof task.custom_fields === 'object' ? task.custom_fields : {}),
    preDeleteState: {
      status: task.status,
      progress: task.progress,
      completedAt: task.custom_fields?.completedAt ?? null
    }
  };
  const [delRes, docDelRes] = await Promise.all([
    supabase.from('tasks').update({ status: 'canceled', custom_fields: nextCF, updated_at: now, deleted_at: now }).eq('id', taskId).is('deleted_at', null),
    supabase.from('documents').update({ deleted_at: now, updated_at: now }).eq('task_id', taskId).is('deleted_at', null).select('id, drive_file_id, disk_filename'),
    supabase.from('reminders').delete().eq('task_id', taskId).eq('is_sent', false),
    supabase.from('audit_logs').insert([{ user_id: userId, action: 'delete', entity_type: 'task', entity_id: taskId }])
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

  const safeTask = maskStealthTask(task, isStealthUser(userId));
  return c.json(formatTaskForResponse(safeTask));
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
  if (roleId === 'viewer') {
    return c.json({ error: 'حساب المشاهد (Viewer) للقراءة فقط ولا يمكنه إضافة تعليقات.' }, 403);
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
      const targetUsersMap = new Map();
      let isCollectiveMention = false;

      const mentionsMatch = content.match(/@([\p{L}\p{N}_.\-]+)/gu);
      if (mentionsMatch) {
        const usernames = Array.from(new Set(mentionsMatch.map(m => m.slice(1).toLowerCase())));
        if (usernames.length > 0) {
          const COLLECTIVE_KEYWORDS = new Set(['all', 'الكل', 'everyone', 'team', 'الجميع', 'فريق', 'here', 'channel']);
          isCollectiveMention = usernames.some(u => COLLECTIVE_KEYWORDS.has(u));

          // 1. Fetch project members
          const { data: projectMembers } = await supabase
            .from('project_members')
            .select('user_id, users(id, name, name_en, email, role_id, status, phone, custom_fields)')
            .eq('project_id', task.project_id);

          // 2. Fetch all active admins/managers
          const { data: adminUsers } = await supabase
            .from('users')
            .select('id, name, name_en, email, role_id, status, phone, custom_fields')
            .eq('role_id', 'admin')
            .eq('status', 'active');

          if (isCollectiveMention) {
            (projectMembers || []).forEach(pm => {
              if (pm.user_id && pm.user_id !== userId && pm.user_id !== 'usr_ahmad' && (!pm.users || pm.users.status === 'active')) {
                targetUsersMap.set(pm.user_id, pm.users || { id: pm.user_id });
              }
            });
            (adminUsers || []).forEach(adm => {
              if (adm.id && adm.id !== userId && adm.id !== 'usr_ahmad') {
                targetUsersMap.set(adm.id, adm);
              }
            });
          } else {
            const allCandidates = [
              ...(projectMembers || []).map(pm => pm.users).filter(u => u && u.status === 'active'),
              ...(adminUsers || [])
            ];
            for (const username of usernames) {
              const matches = allCandidates.filter(u =>
                u.id !== userId &&
                (u.id !== 'usr_ahmad' || userId === 'usr_ahmad') &&
                ((u.name_en && u.name_en.toLowerCase().replace(/\s+/g, '') === username) ||
                 (u.name && u.name.toLowerCase().replace(/\s+/g, '') === username) ||
                 (u.email && u.email.split('@')[0].toLowerCase() === username))
              );
              for (const found of matches) {
                targetUsersMap.set(found.id, found);
              }
            }
          }

          if (targetUsersMap.size > 0) {
            const { data: author } = await supabase.from('users').select('name, name_en').eq('id', userId).maybeSingle();
            const senderName = author?.name || author?.name_en || comment?.user?.name || 'أحد أعضاء الفريق';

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

      // Notify task assignee ONLY if they were not already notified via @mention
      if (task.assignee_id && task.assignee_id !== userId && !targetUsersMap.has(task.assignee_id)) {
        const senderName = comment?.user?.name || comment?.user?.name_en || comment?.user?.email || 'عضو بالفريق';
        await createNotification(supabase, {
          userId: task.assignee_id,
          type: 'comment',
          params: { taskTitle: task.title_ar || 'مهمة', senderName },
          taskId,
          projectId: task.project_id
        });
      }
    } catch (notifErr) {
      console.warn('[Notifications] Async dispatch error:', notifErr.message);
    }
  })();

  runInBackground(c, bgTask);

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'INSERT',
    record: { ...toCamelCase(comment), projectId: task.project_id }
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
    const res = updateDemoComment(commentId, content, { taskId, userId, roleId, detailed: true });
    if (res.error) return c.json({ error: res.error }, res.status || 404);
    return c.json({ ok: true, comment: res.comment });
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

  if (comment.user_id !== userId && !isGlobalAdmin(userId, roleId)) {
    return c.json({ error: 'غير مصرح لك بتعديل هذا التعليق' }, 403);
  }

  const content = sanitizeString(String(body.content || '')).slice(0, 5000);
  if (!content) return c.json({ error: 'محتوى التعليق لا يمكن أن يكون فارغاً' }, 400);

  const { data: updatedComment, error: updateErr } = await supabase
    .from('comments')
    .update({ content, updated_at: new Date().toISOString() })
    .eq('id', commentId)
    .eq('task_id', taskId)
    .is('deleted_at', null)
    .select(`*, user:user_id(id, name, name_en, email, avatar_color)`)
    .maybeSingle();

  if (updateErr) throw updateErr;
  if (!updatedComment) return c.json({ error: 'التعليق غير موجود' }, 404);

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'UPDATE',
    record: { ...toCamelCase(updatedComment), projectId: task.project_id }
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
    const res = deleteDemoComment(commentId, { taskId, userId, roleId, detailed: true });
    if (!res.ok) return c.json({ error: res.error }, res.status || 404);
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

  if (comment.user_id !== userId && !isGlobalAdmin(userId, roleId)) {
    return c.json({ error: 'غير مصرح لك بحذف هذا التعليق' }, 403);
  }

  const now = new Date().toISOString();
  const { error: delErr } = await supabase
    .from('comments')
    .update({ deleted_at: now, updated_at: now })
    .eq('id', commentId)
    .eq('task_id', taskId)
    .is('deleted_at', null);

  if (delErr) throw delErr;

  invalidateBootstrapCache();

  c.set('mutationDelta', {
    table: 'comments',
    action: 'DELETE',
    record: { id: commentId, taskId, projectId: task.project_id }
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
    const demoTask = (demoData.tasks || []).find(t => t.id === taskId);
    if (!demoTask) {
      return c.json({ error: 'المهمة غير موجودة' }, 404);
    }
    const taskComments = (demoData.comments || [])
      .filter(cm => cm.taskId === taskId && !cm.deletedAt && !cm.deleted_at)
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
  if (!task) {
    return c.json({ error: 'المهمة غير موجودة' }, 404);
  }
  if (!(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
    return c.json({ error: 'غير مصرح' }, 403);
  }

  const { data: comments, error } = await supabase
    .from('comments')
    .select('id, task_id, user_id, content, created_at, updated_at, deleted_at, user:user_id(id, name, name_en, email, avatar_color)')
    .eq('task_id', taskId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true });

  if (error) throw error;
  const visibleComments = userId === 'usr_ahmad'
    ? (comments || [])
    : (comments || []).filter((cm) => cm.user_id !== 'usr_ahmad');
  return c.json({ comments: toCamelCase(visibleComments) });
});

export default app;
