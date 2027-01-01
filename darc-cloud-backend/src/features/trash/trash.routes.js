import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { toCamelCase } from '../../utils/transformers.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { deleteFromGoogleDrive } from '../../core/gdrive.js';
import { getDemoTrash, emptyDemoTrash, purgeDemoTrashItem } from '../demo/demo.service.js';
import { isGlobalAdmin } from '../../utils/permissions.js';

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

// Helper: Extract Google Drive file ID from a document row or Google URL
function extractDriveFileId(docOrUrl) {
  const directId = docOrUrl && typeof docOrUrl === 'object' ? (docOrUrl.drive_file_id || docOrUrl.driveFileId) : null;
  if (typeof directId === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(directId.trim())) {
    return directId.trim();
  }
  const rawUrl = typeof docOrUrl === 'string' ? docOrUrl : docOrUrl?.disk_filename;
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    const isGoogleHost = host === 'drive.google.com' ||
      host === 'docs.google.com' ||
      host === 'drive.usercontent.google.com' ||
      host === 'googleusercontent.com' ||
      host.endsWith('.googleusercontent.com');
    if (!isGoogleHost) return null;

    const pathMatch = u.pathname.match(/\/(?:file\/d|document\/d|spreadsheets\/d|presentation\/d|d)\/([a-zA-Z0-9_-]{10,128})/);
    if (pathMatch && pathMatch[1]) return pathMatch[1];

    const queryId = u.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]{10,128}$/.test(queryId)) return queryId;
  } catch (_) {}
  return null;
}

async function fetchDocsWithDriveMeta(supabase, buildFilter) {
  const res = await buildFilter(supabase.from('documents').select('id, disk_filename, drive_file_id'));
  if (!res.error) return res.data || [];
  const fallback = await buildFilter(supabase.from('documents').select('id, disk_filename'));
  if (fallback.error) throw fallback.error;
  return fallback.data || [];
}

async function deleteDriveFilesSafely(supabase, env, docs = []) {
  if (!Array.isArray(docs) || docs.length === 0) {
    return { deletedCount: 0, failedCount: 0, errors: [] };
  }
  const deletableDocIds = [];
  const errors = [];
  const CONCURRENCY = 5;

  for (let i = 0; i < docs.length; i += CONCURRENCY) {
    const batch = docs.slice(i, i + CONCURRENCY);
    const settled = await Promise.allSettled(batch.map(async (d) => {
      const fileId = extractDriveFileId(d);
      if (!fileId || !env) return d.id;
      const result = await deleteFromGoogleDrive(env, fileId);
      if (result && result.ok === false) {
        throw new Error(result.error || `Failed deleting Drive file ${fileId}`);
      }
      return d.id;
    }));
    for (const item of settled) {
      if (item.status === 'fulfilled') {
        deletableDocIds.push(item.value);
      } else {
        const msg = item.reason?.message || 'Google Drive delete failed';
        console.warn('[Drive Delete Error]', msg);
        errors.push(msg);
      }
    }
  }

  if (deletableDocIds.length > 0) {
    // Clear superseded_by FK references before deleting documents so self-referencing FK never blocks purge
    await supabase.from('documents').update({ superseded_by: null }).in('superseded_by', deletableDocIds);
    const { error: delErr } = await supabase.from('documents').delete().in('id', deletableDocIds);
    if (delErr) throw delErr;
  }

  return { deletedCount: deletableDocIds.length, failedCount: errors.length, errors };
}

// GET /api/trash — returns soft-deleted projects, tasks, and documents filtered by project membership / role
app.get('/', async (c) => {
  if (c.get('isDemo')) {
    return c.json(getDemoTrash());
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const isGlobalAdminUser = isGlobalAdmin(userId, roleId);
  let hasManageTrash = isGlobalAdminUser;
  let hasManageSuppliers = isGlobalAdminUser;
  if (!isGlobalAdminUser && roleId) {
    const { data: userRole } = await supabase.from('roles').select('permissions').eq('id', roleId).is('deleted_at', null).maybeSingle();
    hasManageTrash = Boolean(userRole?.permissions?.includes('manage_trash') || userRole?.permissions?.includes('*'));
    hasManageSuppliers = Boolean(hasManageTrash || userRole?.permissions?.includes('manage_suppliers'));
  }

  // 1. Fetch soft-deleted records in parallel
  const [projRes, taskRes, docRes, supRes] = await Promise.all([
    supabase.from('projects')
      .select('id, name_ar, name_en, code, lifecycle, client_ar, client_en, manager_id, deleted_at, created_at')
      .not('deleted_at', 'is', null)
      .order('deleted_at', { ascending: false }),
    supabase.from('tasks')
      .select('id, title_ar, title_en, project_id, status, priority, assignee_id, deleted_at, created_at')
      .not('deleted_at', 'is', null)
      .order('deleted_at', { ascending: false }),
    supabase.from('documents')
      .select('id, original_name, mime_type, size, project_id, task_id, uploader_id, disk_filename, status, deleted_at, created_at')
      .not('deleted_at', 'is', null)
      .order('deleted_at', { ascending: false }),
    hasManageSuppliers
      ? supabase.from('suppliers')
        .select('id, name_ar, name_en, city, role_type, phone, approval_status, deleted_at, created_at')
        .not('deleted_at', 'is', null)
        .order('deleted_at', { ascending: false })
      : Promise.resolve({ data: [] })
  ]);

  // 2. Fetch project metadata for display
  const allProjectIds = new Set();
  (projRes.data || []).forEach(p => allProjectIds.add(p.id));
  (taskRes.data || []).forEach(t => { if (t.project_id) allProjectIds.add(t.project_id); });
  (docRes.data || []).forEach(d => { if (d.project_id) allProjectIds.add(d.project_id); });

  const projectMap = new Map();
  if (allProjectIds.size > 0) {
    const { data: relatedProjects } = await supabase
      .from('projects')
      .select('id, name_ar, name_en, code, manager_id')
      .in('id', Array.from(allProjectIds));
    (relatedProjects || []).forEach(p => projectMap.set(p.id, p));
  }

  // Also map tasks for documents
  const allTaskIds = new Set((docRes.data || []).map(d => d.task_id).filter(Boolean));
  const taskMap = new Map();
  if (allTaskIds.size > 0) {
    const { data: relatedTasks } = await supabase
      .from('tasks')
      .select('id, title_ar, title_en')
      .in('id', Array.from(allTaskIds));
    (relatedTasks || []).forEach(t => taskMap.set(t.id, t));
  }

  // 3. User Project Membership Resolution (if not admin)
  const userProjectIds = new Set();
  const managedProjectIds = new Set();

  if (!hasManageTrash) {
    const [memberRes, managedRes] = await Promise.all([
      supabase.from('project_members').select('project_id').eq('user_id', userId),
      supabase.from('projects').select('id').eq('manager_id', userId)
    ]);
    (memberRes.data || []).forEach(m => userProjectIds.add(m.project_id));
    (managedRes.data || []).forEach(p => {
      userProjectIds.add(p.id);
      managedProjectIds.add(p.id);
    });
  }

  // 4. Filter Projects in Trash (exclude demo rows)
  let rawProjects = (projRes.data || []).filter(p => !String(p.id || '').startsWith('prj_demo_'));
  if (!hasManageTrash) {
    rawProjects = rawProjects.filter(p => {
      const isMember = userProjectIds.has(p.id);
      const isManager = p.manager_id === userId;
      return isMember || isManager;
    });
  }

  const pList = rawProjects.map(p => ({
    id: p.id,
    name: p.name_ar || p.name_en || p.code || 'مشروع محذوف',
    name_ar: p.name_ar,
    name_en: p.name_en,
    code: p.code,
    lifecycle: p.lifecycle,
    status: p.lifecycle,
    client_ar: p.client_ar,
    client_name: p.client_ar || p.client_en,
    deleted_at: p.deleted_at,
    created_at: p.created_at,
    type: 'project'
  }));

  // 5. Filter Tasks in Trash (exclude demo rows)
  let rawTasks = (taskRes.data || []).filter(t => !String(t.id || '').startsWith('tsk_demo_') && !String(t.project_id || '').startsWith('prj_demo_'));
  if (!hasManageTrash) {
    rawTasks = rawTasks.filter(t => {
      if (!t.project_id || !userProjectIds.has(t.project_id)) return false;
      return true;
    });
  }

  const tList = rawTasks.map(t => {
    const parent = projectMap.get(t.project_id);
    return {
      id: t.id,
      name: t.title_ar || t.title_en || 'مهمة محذوفة',
      title_ar: t.title_ar,
      title_en: t.title_en,
      name_ar: t.title_ar,
      name_en: t.title_en,
      project_id: t.project_id,
      project_name_ar: parent?.name_ar || '',
      project_name_en: parent?.name_en || '',
      project_code: parent?.code || '',
      status: t.status,
      priority: t.priority,
      deleted_at: t.deleted_at,
      created_at: t.created_at,
      type: 'task'
    };
  });

  // 6. Filter Documents in Trash (exclude demo rows)
  let rawDocs = (docRes.data || []).filter(d => !String(d.id || '').startsWith('doc_demo_') && !String(d.project_id || '').startsWith('prj_demo_'));
  if (!hasManageTrash) {
    rawDocs = rawDocs.filter(d => {
      const isUploader = d.uploader_id === userId;
      if (!d.project_id) return isUploader;
      if (!userProjectIds.has(d.project_id)) return false;
      const isManager = managedProjectIds.has(d.project_id);
      return isUploader || isManager;
    });
  }

  const dList = rawDocs.map(d => {
    const parentProj = projectMap.get(d.project_id);
    const parentTask = taskMap.get(d.task_id);
    return {
      id: d.id,
      name: d.original_name || 'مستند محذوف',
      original_name: d.original_name,
      project_id: d.project_id,
      task_id: d.task_id,
      uploader_id: (userId !== 'usr_ahmad' && d.uploader_id === 'usr_ahmad') ? null : d.uploader_id,
      disk_filename: d.disk_filename,
      size: d.size,
      mime_type: d.mime_type,
      status: d.status,
      project_name_ar: parentProj?.name_ar || '',
      project_name_en: parentProj?.name_en || '',
      project_code: parentProj?.code || '',
      task_title_ar: parentTask?.title_ar || '',
      task_title_en: parentTask?.title_en || '',
      deleted_at: d.deleted_at,
      created_at: d.created_at,
      type: 'document'
    };
  });

  // 7. Filter Suppliers in Trash (exclude demo rows)
  const rawSuppliers = hasManageSuppliers
    ? (supRes?.data || []).filter(s => !String(s.id || '').startsWith('sup_demo_'))
    : [];
  const sList = rawSuppliers.map(s => ({
    id: s.id,
    name: s.name_ar || s.name_en || 'مورد محذوف',
    name_ar: s.name_ar,
    name_en: s.name_en,
    city: s.city,
    role_type: s.role_type,
    phone: s.phone,
    approval_status: s.approval_status,
    deleted_at: s.deleted_at,
    created_at: s.created_at,
    type: 'supplier'
  }));

  const combinedTrash = [...pList, ...tList, ...dList, ...sList].sort((a, b) => new Date(b.deleted_at || 0) - new Date(a.deleted_at || 0));

  return c.json({
    trash: toCamelCase(combinedTrash),
    projects: toCamelCase(pList),
    tasks: toCamelCase(tList),
    documents: toCamelCase(dList),
    suppliers: toCamelCase(sList)
  });
});

// DELETE /api/trash/empty — Permanently purges all items currently in the trash bin
app.delete('/empty', async (c) => {
  if (c.get('isDemo')) {
    emptyDemoTrash();
    return c.json({ ok: true, isDemo: true, message: 'تم إفراغ سلة المهملات في بيئة العرض التجريبية.' });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  if (!isGlobalAdmin(userId, roleId)) {
    return c.json({ error: 'غير مصرح لك بإفراغ سلة المهملات بالكامل، الصلاحية لمدير النظام فقط' }, 403);
  }

  try {
    // 1. Purge all soft-deleted documents (and remove from Google Drive)
    const delDocs = await fetchDocsWithDriveMeta(supabase, q => q.not('deleted_at', 'is', null));
    const docPurgeRes = await deleteDriveFilesSafely(supabase, c.env, delDocs);

    // 2. Purge all soft-deleted tasks (only delete tasks whose attached docs cleaned up cleanly)
    const { data: delTasks } = await supabase.from('tasks').select('id').not('deleted_at', 'is', null);
    const taskIds = (delTasks || []).map(t => t.id);
    let actualDeletedTasksCount = 0;
    let taskDocFailedCount = 0;

    if (taskIds.length > 0) {
      const orphanTaskDocs = await fetchDocsWithDriveMeta(supabase, q => q.in('task_id', taskIds));
      const tDocPurge = await deleteDriveFilesSafely(supabase, c.env, orphanTaskDocs);
      taskDocFailedCount = tDocPurge.failedCount;
      if (tDocPurge.failedCount === 0) {
        await Promise.all([
          supabase.from('comments').delete().in('task_id', taskIds),
          supabase.from('task_history').delete().in('task_id', taskIds),
          supabase.from('reminders').delete().in('task_id', taskIds),
          supabase.from('notifications').delete().in('task_id', taskIds)
        ]);
        const { error: tDelErr } = await supabase.from('tasks').delete().in('id', taskIds);
        if (tDelErr) throw tDelErr;
        actualDeletedTasksCount = taskIds.length;
      }
    }

    // 3. Purge all soft-deleted projects
    const { data: delProjects } = await supabase.from('projects').select('id').not('deleted_at', 'is', null);
    const projectIds = (delProjects || []).map(p => p.id);
    let actualDeletedProjectsCount = 0;
    let projDocFailedCount = 0;

    if (projectIds.length > 0) {
      const remainingProjDocs = await fetchDocsWithDriveMeta(supabase, q => q.in('project_id', projectIds));
      const pDocPurge = await deleteDriveFilesSafely(supabase, c.env, remainingProjDocs);
      projDocFailedCount = pDocPurge.failedCount;
      if (pDocPurge.failedCount === 0) {
        const { data: remainingTasks } = await supabase.from('tasks').select('id').in('project_id', projectIds);
        const remainingTaskIds = (remainingTasks || []).map(t => t.id);
        if (remainingTaskIds.length > 0) {
          await Promise.all([
            supabase.from('comments').delete().in('task_id', remainingTaskIds),
            supabase.from('task_history').delete().in('task_id', remainingTaskIds),
            supabase.from('reminders').delete().in('task_id', remainingTaskIds),
            supabase.from('notifications').delete().in('task_id', remainingTaskIds)
          ]);
          const { error: rtDelErr } = await supabase.from('tasks').delete().in('id', remainingTaskIds);
          if (rtDelErr) throw rtDelErr;
        }
        const { error: pDelErr } = await supabase.from('projects').delete().in('id', projectIds);
        if (pDelErr) throw pDelErr;
        actualDeletedProjectsCount = projectIds.length;
      }
    }

    // 4. Purge all soft-deleted suppliers (cascade deletes supplier_items & price_history)
    let actualDeletedSuppliersCount = 0;
    const { data: delSuppliers } = await supabase.from('suppliers').select('id').not('deleted_at', 'is', null);
    const supplierIds = (delSuppliers || []).map(s => s.id);
    if (supplierIds.length > 0) {
      const { error: sDelErr } = await supabase.from('suppliers').delete().in('id', supplierIds);
      if (sDelErr) throw sDelErr;
      actualDeletedSuppliersCount = supplierIds.length;
    }

    invalidateBootstrapCache();

    const totalFailedDriveCount = docPurgeRes.failedCount + taskDocFailedCount + projDocFailedCount;
    if (totalFailedDriveCount > 0) {
      return c.json({
        error: 'فشل حذف بعض الملفات من Google Drive، تم الإبقاء على سجلاتها في سلة المهملات.',
        failedDriveCount: totalFailedDriveCount,
        deletedDocsCount: docPurgeRes.deletedCount,
        deletedTasksCount: actualDeletedTasksCount,
        deletedProjectsCount: actualDeletedProjectsCount,
        deletedSuppliersCount: actualDeletedSuppliersCount
      }, 502);
    }

    return c.json({
      ok: true,
      deletedDocsCount: docPurgeRes.deletedCount,
      deletedTasksCount: actualDeletedTasksCount,
      deletedProjectsCount: actualDeletedProjectsCount,
      deletedSuppliersCount: actualDeletedSuppliersCount,
      message: 'تم إفراغ سلة المهملات بالكامل بنجاح.'
    });
  } catch (err) {
    console.error('[Empty Trash Error]', err.message);
    return c.json({ error: 'فشل إفراغ سلة المهملات، يرجى المحاولة لاحقاً.' }, 500);
  }
});

// DELETE /api/trash/:type/:id — Permanently deletes a single item from trash
app.delete('/:type/:id', async (c) => {
  const type = c.req.param('type');
  const id = c.req.param('id');

  const validTypes = new Set(['project', 'task', 'document', 'supplier']);
  if (!validTypes.has(type)) {
    return c.json({ error: 'نوع غير صالح. يجب أن يكون project أو task أو document أو supplier.' }, 400);
  }
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(id)) {
    return c.json({ error: 'معرف غير صالح' }, 400);
  }

  if (c.get('isDemo')) {
    const purged = purgeDemoTrashItem(type, id);
    if (!purged) return c.json({ error: 'العنصر غير موجود في سلة المحذوفات' }, 404);
    return c.json({ ok: true, isDemo: true, message: 'تم الحذف النهائي بنجاح في بيئة العرض.' });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const isGlobalAdminUser = isGlobalAdmin(userId, roleId);
  let hasManageTrash = isGlobalAdminUser;
  let hasManageSuppliers = isGlobalAdminUser;
  if (!isGlobalAdminUser && roleId) {
    const { data: userRole } = await supabase.from('roles').select('permissions').eq('id', roleId).is('deleted_at', null).maybeSingle();
    hasManageTrash = Boolean(userRole?.permissions?.includes('manage_trash') || userRole?.permissions?.includes('*'));
    hasManageSuppliers = Boolean(hasManageTrash || userRole?.permissions?.includes('manage_suppliers'));
  }

  if (type === 'supplier') {
    if (!hasManageSuppliers) {
      return c.json({ error: 'غير مصرح لك بالحذف النهائي للموردين، تتطلب هذه العملية صلاحية إدارة الموردين أو سلة المهملات' }, 403);
    }
  } else if (!hasManageTrash) {
    return c.json({ error: 'غير مصرح لك بالحذف النهائي، تتطلب هذه العملية صلاحية إدارة سلة المهملات' }, 403);
  }

  try {
    if (type === 'document') {
      const { data: doc } = await supabase.from('documents').select('*').eq('id', id).maybeSingle();
      if (!doc) return c.json({ error: 'المستند غير موجود' }, 404);
      if (!doc.deleted_at) {
        return c.json({ error: 'المستند ليس في سلة المحذوفات' }, 400);
      }

      if (!isGlobalAdminUser && doc.uploader_id !== userId) {
        let proj = null;
        if (doc.project_id) {
          const res = await supabase.from('projects').select('manager_id').eq('id', doc.project_id).maybeSingle();
          proj = res.data;
        }
        if (proj?.manager_id !== userId) {
          return c.json({ error: 'غير مصرح لك بالحذف النهائي لهذا المستند' }, 403);
        }
      }

      // Hard delete from Google Drive + clear superseded_by refs safely
      const docPurgeRes = await deleteDriveFilesSafely(supabase, c.env, [doc]);
      if (docPurgeRes.failedCount > 0) {
        return c.json({ error: 'فشل حذف الملف من Google Drive، لم يتم حذف السجل من سلة المهملات.' }, 502);
      }

    } else if (type === 'task') {
      const { data: task } = await supabase.from('tasks').select('project_id, assignee_id, deleted_at').eq('id', id).maybeSingle();
      if (!task) return c.json({ error: 'المهمة غير موجودة' }, 404);
      if (!task.deleted_at) {
        return c.json({ error: 'المهمة ليست في سلة المحذوفات' }, 400);
      }

      if (!isGlobalAdminUser) {
        let proj = null;
        if (task.project_id) {
          const res = await supabase.from('projects').select('manager_id').eq('id', task.project_id).maybeSingle();
          proj = res.data;
        }
        if (proj?.manager_id !== userId && task.assignee_id !== userId) {
          return c.json({ error: 'غير مصرح لك بالحذف النهائي لهذه المهمة' }, 403);
        }
      }

      // Also clean up any documents linked to this task
      const taskDocs = await fetchDocsWithDriveMeta(supabase, q => q.eq('task_id', id));
      const tDocPurge = await deleteDriveFilesSafely(supabase, c.env, taskDocs);
      if (tDocPurge.failedCount > 0) {
        return c.json({ error: 'فشل حذف مستندات المهمة من Google Drive، تعذر الحذف النهائي.' }, 502);
      }

      await Promise.all([
        supabase.from('comments').delete().eq('task_id', id),
        supabase.from('task_history').delete().eq('task_id', id),
        supabase.from('reminders').delete().eq('task_id', id),
        supabase.from('notifications').delete().eq('task_id', id)
      ]);
      const { error } = await supabase.from('tasks').delete().eq('id', id);
      if (error) throw error;

    } else if (type === 'project') {
      const { data: proj } = await supabase.from('projects').select('manager_id, deleted_at').eq('id', id).maybeSingle();
      if (!proj) return c.json({ error: 'المشروع غير موجود' }, 404);
      if (!proj.deleted_at) {
        return c.json({ error: 'المشروع ليس في سلة المحذوفات' }, 400);
      }

      if (!isGlobalAdminUser) {
        if (proj?.manager_id !== userId) {
          return c.json({ error: 'غير مصرح لك بالحذف النهائي لهذا المشروع' }, 403);
        }
      }

      // Clean up project documents
      const projDocs = await fetchDocsWithDriveMeta(supabase, q => q.eq('project_id', id));
      const pDocPurge = await deleteDriveFilesSafely(supabase, c.env, projDocs);
      if (pDocPurge.failedCount > 0) {
        return c.json({ error: 'فشل حذف مستندات المشروع من Google Drive، تعذر الحذف النهائي.' }, 502);
      }

      const { data: projectTasks } = await supabase.from('tasks').select('id').eq('project_id', id);
      const taskIds = (projectTasks || []).map(t => t.id);
      if (taskIds.length > 0) {
        await Promise.all([
          supabase.from('comments').delete().in('task_id', taskIds),
          supabase.from('task_history').delete().in('task_id', taskIds),
          supabase.from('reminders').delete().in('task_id', taskIds),
          supabase.from('notifications').delete().in('task_id', taskIds)
        ]);
        await supabase.from('tasks').delete().in('id', taskIds);
      }
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;

    } else if (type === 'supplier') {
      const { data: sup } = await supabase.from('suppliers').select('id, deleted_at').eq('id', id).maybeSingle();
      if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
      if (!sup.deleted_at) {
        return c.json({ error: 'المورد ليس في سلة المحذوفات' }, 400);
      }
      const { error } = await supabase.from('suppliers').delete().eq('id', id);
      if (error) throw error;

    } else {
      return c.json({ error: 'نوع غير صالح. يجب أن يكون project أو task أو document أو supplier.' }, 400);
    }

    invalidateBootstrapCache();
    return c.json({ ok: true, message: 'تم الحذف النهائي بنجاح.' });
  } catch (err) {
    console.error('[Trash] Permanent delete error:', err);
    return c.json({ error: 'فشلت عملية الحذف النهائي، يرجى المحاولة لاحقاً.' }, 500);
  }
});

export async function purgeExpiredTrash(supabase, env, daysThreshold = 30) {
  if (!supabase) return { ok: false, error: 'Database not configured' };
  const cutoffDate = new Date(Date.now() - daysThreshold * 24 * 60 * 60 * 1000).toISOString();
  let deletedDocsCount = 0;
  let deletedTasksCount = 0;
  let deletedProjectsCount = 0;
  let deletedSuppliersCount = 0;

  try {
    // 1. Clean up expired documents + any documents attached to expired tasks/projects
    const [expDocs, expTaskIdsRes, expProjIdsRes] = await Promise.all([
      fetchDocsWithDriveMeta(supabase, q => q.not('deleted_at', 'is', null).lt('deleted_at', cutoffDate)),
      supabase.from('tasks').select('id').not('deleted_at', 'is', null).lt('deleted_at', cutoffDate),
      supabase.from('projects').select('id').not('deleted_at', 'is', null).lt('deleted_at', cutoffDate)
    ]);

    const docMap = new Map();
    for (const d of expDocs) docMap.set(d.id, d);

    const expTaskIds = (expTaskIdsRes.data || []).map(t => t.id);
    if (expTaskIds.length > 0) {
      const tDocs = await fetchDocsWithDriveMeta(supabase, q => q.in('task_id', expTaskIds));
      for (const d of tDocs) docMap.set(d.id, d);
    }
    const expProjIds = (expProjIdsRes.data || []).map(p => p.id);
    if (expProjIds.length > 0) {
      const pDocs = await fetchDocsWithDriveMeta(supabase, q => q.in('project_id', expProjIds));
      for (const d of pDocs) docMap.set(d.id, d);
    }

    const expiredDocs = Array.from(docMap.values());
    if (expiredDocs.length > 0) {
      const docPurgeRes = await deleteDriveFilesSafely(supabase, env, expiredDocs);
      deletedDocsCount = docPurgeRes.deletedCount;
      if (docPurgeRes.failedCount > 0) {
        invalidateBootstrapCache();
        return {
          ok: false,
          error: 'Failed to delete one or more Google Drive files; aborted DB task/project purge.',
          failedDriveCount: docPurgeRes.failedCount,
          deletedDocsCount,
          deletedTasksCount: 0,
          deletedProjectsCount: 0
        };
      }
    }

    // 2. Clean up expired tasks & projects
    const { data: rpcRes, error: rpcErr } = await supabase.rpc('cleanup_expired_trash', { days_threshold: daysThreshold });
    if (!rpcErr && rpcRes && rpcRes.length > 0) {
      deletedTasksCount = rpcRes[0].deleted_tasks_count;
      deletedProjectsCount = rpcRes[0].deleted_projects_count;
    } else {
      const [delTasks, delProjects] = await Promise.all([
        supabase.from('tasks').delete().not('deleted_at', 'is', null).lt('deleted_at', cutoffDate).select('id'),
        supabase.from('projects').delete().not('deleted_at', 'is', null).lt('deleted_at', cutoffDate).select('id')
      ]);
      deletedTasksCount = delTasks.data?.length || 0;
      deletedProjectsCount = delProjects.data?.length || 0;
    }

    // 3. Clean up expired soft-deleted suppliers
    const delSuppliersRes = await supabase
      .from('suppliers')
      .delete()
      .not('deleted_at', 'is', null)
      .lt('deleted_at', cutoffDate)
      .select('id');
    deletedSuppliersCount = delSuppliersRes?.data?.length || 0;

    invalidateBootstrapCache();
    return { ok: true, deletedDocsCount, deletedTasksCount, deletedProjectsCount, deletedSuppliersCount };
  } catch (err) {
    console.warn('[Trash Auto-Purge]', err.message);
    return { ok: false, error: err.message };
  }
}

// POST /api/trash/cleanup — Permanently deletes soft-deleted items older than TTL threshold (default 30 days)
app.post('/cleanup', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ ok: true, isDemo: true, deletedDocsCount: 0, deletedTasksCount: 0, deletedProjectsCount: 0, deletedSuppliersCount: 0 });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!isGlobalAdmin(userId, roleId)) {
    return c.json({ error: 'غير مصرح لك بتنفيذ التنظيف الشامل لسلة المهملات، الصلاحية لمدير النظام فقط' }, 403);
  }
  const body = await c.req.json().catch(() => ({}));
  const parsedDays = parseInt(body.days, 10);
  const daysThreshold = (!isNaN(parsedDays) && parsedDays >= 1 && parsedDays <= 365) ? parsedDays : 30;

  const res = await purgeExpiredTrash(supabase, c.env, daysThreshold);
  if (!res.ok) {
    return c.json({ error: 'فشلت عملية تنظيف سلة المهملات، يرجى المحاولة لاحقاً.' }, 500);
  }

  return c.json({
    ok: true,
    daysThreshold,
    deletedDocsCount: res.deletedDocsCount,
    deletedTasksCount: res.deletedTasksCount,
    deletedProjectsCount: res.deletedProjectsCount,
    deletedSuppliersCount: res.deletedSuppliersCount || 0,
    message: `تم تنظيف العناصر المحذوفة منذ أكثر من ${daysThreshold} يوماً بنجاح.`
  });
});

export default app;
