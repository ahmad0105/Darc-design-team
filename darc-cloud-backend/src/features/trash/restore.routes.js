import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { untrashGoogleDriveFile } from '../../core/gdrive.js';
import { runInBackground } from '../../core/security.js';
import { restoreDemoItem } from '../demo/demo.service.js';
import { isGlobalAdmin } from '../../utils/permissions.js';

function extractDriveFileId(doc) {
  const directId = doc?.drive_file_id || doc?.driveFileId;
  if (typeof directId === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(directId.trim())) {
    return directId.trim();
  }
  const rawUrl = doc?.disk_filename;
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    if (
      host !== 'drive.google.com' &&
      host !== 'docs.google.com' &&
      host !== 'drive.usercontent.google.com' &&
      host !== 'googleusercontent.com' &&
      !host.endsWith('.googleusercontent.com')
    ) {
      return null;
    }
    const pathMatch = u.pathname.match(/\/(?:file\/d|document\/d|spreadsheets\/d|presentation\/d|d)\/([a-zA-Z0-9_-]{10,128})/);
    if (pathMatch && pathMatch[1]) return pathMatch[1];
    const queryId = u.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]{10,128}$/.test(queryId)) return queryId;
  } catch (_) {}
  return null;
}

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

function extractCanonicalDrawingStem(filename) {
  const noExt = String(filename || '').trim().replace(/\.[^.]+$/, '');
  return noExt.replace(/(?:[_\-\s]*(?:v|rev|r)\d+)$/i, '').trim();
}

async function resolveRestoredDocStatus(supabase, doc) {
  if (!doc || doc.status !== 'approved' || !doc.project_id) {
    return doc?.status || 'draft';
  }
  const stem = extractCanonicalDrawingStem(doc.original_name).toLowerCase();
  if (stem.length < 3) return doc.status;

  const { data: activeApproved } = await supabase
    .from('documents')
    .select('id, original_name')
    .eq('project_id', doc.project_id)
    .eq('status', 'approved')
    .is('deleted_at', null)
    .neq('id', doc.id);

  const hasExistingApproved = (activeApproved || []).some(
    other => extractCanonicalDrawingStem(other.original_name).toLowerCase() === stem
  );
  return hasExistingApproved ? 'review' : doc.status;
}

function buildRestoredTaskFields(task, now) {
  const rawCF = (task?.custom_fields && typeof task.custom_fields === 'object') ? { ...task.custom_fields } : {};
  const preDelete = (rawCF.preDeleteState && typeof rawCF.preDeleteState === 'object') ? rawCF.preDeleteState : null;
  delete rawCF.preDeleteState;

  let restoredStatus = preDelete?.status || task?.status || 'not_started';
  let restoredProgress = (typeof preDelete?.progress === 'number' && Number.isFinite(preDelete.progress))
    ? preDelete.progress
    : ((typeof task?.progress === 'number' && Number.isFinite(task.progress)) ? task.progress : 0);

  if (!preDelete && restoredStatus === 'canceled') {
    restoredStatus = 'not_started';
    restoredProgress = 0;
  }

  if (preDelete && Object.prototype.hasOwnProperty.call(preDelete, 'completedAt')) {
    rawCF.completedAt = preDelete.completedAt ?? null;
  } else if (restoredStatus !== 'done') {
    rawCF.completedAt = null;
  }

  return {
    deleted_at: null,
    status: restoredStatus,
    progress: restoredProgress,
    custom_fields: rawCF,
    updated_at: now
  };
}

// POST /api/restore/:type/:id
app.post('/:type/:id', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const type = c.req.param('type'); // 'project', 'task', 'document', or 'supplier'
  const id = c.req.param('id');

  const validTypes = new Set(['project', 'task', 'document', 'supplier']);
  if (!validTypes.has(type)) {
    return c.json({ error: 'نوع غير صالح. يجب أن يكون project أو task أو document أو supplier.' }, 400);
  }
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(id)) {
    return c.json({ error: 'معرف غير صالح' }, 400);
  }

  if (c.get('isDemo')) {
    const restored = restoreDemoItem(type, id);
    if (!restored) return c.json({ error: 'العنصر غير موجود في سلة المحذوفات أو يتبع لمشروع محذوف' }, 404);
    return c.json({ ok: true, isDemo: true, message: 'تمت الاستعادة بنجاح في بيئة العرض التجريبية.' });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const now = new Date().toISOString();

  const isGlobalAdminUser = isGlobalAdmin(userId, roleId);
  let hasManageTrash = isGlobalAdminUser;
  let hasManageSuppliers = isGlobalAdminUser;
  if (!isGlobalAdminUser && roleId) {
    const { data: userRole } = await supabase.from('roles').select('permissions').eq('id', roleId).is('deleted_at', null).maybeSingle();
    hasManageTrash = Boolean(userRole?.permissions?.includes('manage_trash') || userRole?.permissions?.includes('*'));
    hasManageSuppliers = Boolean(hasManageTrash || userRole?.permissions?.includes('manage_suppliers'));
  }

  if (type === 'document') {
    const { data: doc } = await supabase.from('documents').select('*').eq('id', id).maybeSingle();
    if (!doc) return c.json({ error: 'المستند غير موجود' }, 404);
    if (!doc.deleted_at) {
      return c.json({ error: 'المستند غير محذوف بالفعل' }, 400);
    }

    let proj = null;
    if (doc.project_id) {
      const { data: pRow } = await supabase.from('projects').select('manager_id, deleted_at').eq('id', doc.project_id).maybeSingle();
      proj = pRow;
    }

    if (!isGlobalAdminUser && !hasManageTrash) {
      let isMember = false;
      if (doc.project_id) {
        const { data: memberData } = await supabase
          .from('project_members')
          .select('project_id')
          .eq('project_id', doc.project_id)
          .eq('user_id', userId)
          .maybeSingle();
        isMember = !!memberData || proj?.manager_id === userId;
      } else {
        isMember = doc.uploader_id === userId;
      }
      const isAuthorized = doc.uploader_id === userId || proj?.manager_id === userId;

      if (!isMember || !isAuthorized) {
        return c.json({ error: 'غير مصرح لك باستعادة هذا المستند' }, 403);
      }
    }

    // Track parent project & task to restore ONLY AFTER Drive untrash succeeds (no partial DB mutations on 410/502)
    let parentProjectToRestore = false;
    if (doc.project_id && proj && proj.deleted_at) {
      if (!isGlobalAdminUser && !hasManageTrash && proj.manager_id !== userId) {
        return c.json({ error: 'المشروع التابع له هذا المستند محذوف حالياً. يجب استعادة المشروع أولاً من قِبل مدير المشروع أو المشرف.' }, 400);
      }
      parentProjectToRestore = true;
    }

    // Check parent task if it was soft-deleted: enforce explicit task-restore RBAC before restoring it
    let parentTaskToRestore = null;
    if (doc.task_id) {
      const { data: task } = await supabase
        .from('tasks')
        .select('id, project_id, assignee_id, status, progress, deleted_at, custom_fields')
        .eq('id', doc.task_id)
        .maybeSingle();
      if (task && task.deleted_at) {
        if (!isGlobalAdminUser && !hasManageTrash) {
          const canRestoreParentTask = task.assignee_id === userId || proj?.manager_id === userId;
          if (!canRestoreParentTask) {
            return c.json({ error: 'المهمة المرتبطة بهذا المستند محذوفة حالياً ولا تملك صلاحية استعادتها.' }, 403);
          }
        }
        parentTaskToRestore = task;
      }
    }

    // Bidirectional sync (Portal -> Drive): untrash backing Drive file BEFORE mutating DB records
    const driveFileId = extractDriveFileId(doc);
    if (driveFileId) {
      const untrashRes = await untrashGoogleDriveFile(c.env, driveFileId).catch(() => ({ ok: false }));
      if (untrashRes && untrashRes.notFound) {
        return c.json({
          error: 'لا يمكن استعادة هذا المستند لأنه محذوف نهائياً من Google Drive.',
          code: 'DRIVE_FILE_MISSING'
        }, 410);
      }
      if (untrashRes && untrashRes.ok === false) {
        return c.json({
          error: 'تعذر استعادة الملف من سلة Google Drive حالياً، لم يتم تعديل سجل المستند. يرجى إعادة المحاولة.',
          code: 'DRIVE_UNTRASH_FAILED'
        }, 502);
      }
    }

    if (parentProjectToRestore) {
      const { error: pRestoreErr } = await supabase.from('projects').update({ lifecycle: 'active', deleted_at: null, updated_at: now }).eq('id', doc.project_id);
      if (pRestoreErr) throw pRestoreErr;
    }

    if (parentTaskToRestore) {
      const { error: tRestoreErr } = await supabase
        .from('tasks')
        .update(buildRestoredTaskFields(parentTaskToRestore, now))
        .eq('id', doc.task_id);
      if (tRestoreErr) throw tRestoreErr;
    }

    const restoredStatus = await resolveRestoredDocStatus(supabase, doc);
    const { error: dErr } = await supabase
      .from('documents')
      .update({ deleted_at: null, status: restoredStatus, updated_at: now })
      .eq('id', id);
    if (dErr) throw dErr;

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'documents',
      action: 'INSERT',
      record: { id, projectId: doc.project_id, taskId: doc.task_id }
    });
    return c.json({
      ok: true,
      demotedFromApproved: doc.status === 'approved' && restoredStatus !== 'approved',
      message: 'تم استعادة المستند بنجاح.'
    });

  } else if (type === 'project') {
    const { data: proj } = await supabase.from('projects').select('manager_id, deleted_at').eq('id', id).maybeSingle();
    if (!proj) return c.json({ error: 'المشروع غير موجود' }, 404);
    if (!proj.deleted_at) {
      return c.json({ error: 'المشروع غير محذوف بالفعل' }, 400);
    }

    if (!isGlobalAdminUser && !hasManageTrash) {
      if (proj?.manager_id !== userId) {
        return c.json({ error: 'غير مصرح لك باستعادة هذا المشروع، الصلاحية لمدير المشروع أو المشرفين فقط' }, 403);
      }
    }

    const { error: pErr } = await supabase.from('projects').update({ lifecycle: 'active', deleted_at: null, updated_at: now }).eq('id', id);
    if (pErr) throw pErr;

    // Only reactivate tasks and documents that were cascade-deleted WITH (or after) this project
    const cascadeCutoff = new Date(new Date(proj.deleted_at).getTime() - 5000).toISOString();
    const [cascadeTasksRes, dRes] = await Promise.all([
      supabase.from('tasks').select('id, status, progress, custom_fields').eq('project_id', id).gte('deleted_at', cascadeCutoff),
      supabase.from('documents').update({ deleted_at: null, updated_at: now }).eq('project_id', id).gte('deleted_at', cascadeCutoff).select('id, drive_file_id, disk_filename')
    ]);
    if (cascadeTasksRes.error) throw cascadeTasksRes.error;
    if (dRes.error) throw dRes.error;

    const cascadeTasks = cascadeTasksRes.data || [];
    const tasksWithPreDelete = cascadeTasks.filter(t => (t.custom_fields && typeof t.custom_fields === 'object' && t.custom_fields.preDeleteState));
    const plainTaskIds = cascadeTasks.filter(t => !tasksWithPreDelete.includes(t)).map(t => t.id);

    const taskRestoreOps = [];
    if (plainTaskIds.length > 0) {
      taskRestoreOps.push(
        supabase.from('tasks').update({ deleted_at: null, updated_at: now }).in('id', plainTaskIds)
      );
    }
    for (const ct of tasksWithPreDelete) {
      taskRestoreOps.push(
        supabase.from('tasks').update(buildRestoredTaskFields(ct, now)).eq('id', ct.id)
      );
    }
    if (taskRestoreOps.length > 0) {
      const taskRestoreResults = await Promise.all(taskRestoreOps);
      const failedTaskRestore = taskRestoreResults.find(r => r?.error);
      if (failedTaskRestore) throw failedTaskRestore.error;
    }

    const restoredProjectDocs = dRes.data || [];
    if (restoredProjectDocs.length > 0) {
      runInBackground(c, Promise.allSettled(
        restoredProjectDocs.map(d => {
          const fid = extractDriveFileId(d);
          return fid ? untrashGoogleDriveFile(c.env, fid) : Promise.resolve();
        })
      ));
    }

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'projects',
      action: 'INSERT',
      record: { id, projectId: id }
    });
    return c.json({ ok: true, message: 'تم استعادة المشروع ومهامه ومستنداته بنجاح.' });

  } else if (type === 'task') {
    const { data: task } = await supabase.from('tasks').select('project_id, assignee_id, status, progress, deleted_at, custom_fields').eq('id', id).maybeSingle();
    if (!task) return c.json({ error: 'المهمة غير موجودة' }, 404);
    if (!task.deleted_at) {
      return c.json({ error: 'المهمة غير محذوفة بالفعل' }, 400);
    }

    if (!isGlobalAdminUser && !hasManageTrash) {
      const { data: member } = await supabase.from('project_members').select('project_id').eq('project_id', task.project_id).eq('user_id', userId).maybeSingle();
      const { data: proj } = await supabase.from('projects').select('manager_id').eq('id', task.project_id).maybeSingle();

      const isMember = !!member || proj?.manager_id === userId;
      const isAuthorized = task.assignee_id === userId || proj?.manager_id === userId;

      if (!isMember || !isAuthorized) {
        return c.json({ error: 'غير مصرح لك باستعادة هذه المهمة' }, 403);
      }
    }

    if (task && task.project_id) {
      // Ensure parent project is active if it was deleted
      const { data: proj } = await supabase.from('projects').select('manager_id, deleted_at').eq('id', task.project_id).maybeSingle();
      if (proj && proj.deleted_at) {
        if (!isGlobalAdminUser && !hasManageTrash && proj.manager_id !== userId) {
          return c.json({ error: 'المشروع التابع له هذه المهمة محذوف حالياً. يجب استعادة المشروع أولاً من قِبل مدير المشروع أو المشرف.' }, 400);
        }
        const { error: pErr } = await supabase.from('projects').update({ lifecycle: 'active', deleted_at: null, updated_at: now }).eq('id', task.project_id);
        if (pErr) throw pErr;
      }
    }

    const { error: tErr } = await supabase
      .from('tasks')
      .update(buildRestoredTaskFields(task, now))
      .eq('id', id);
    if (tErr) throw tErr;

    // Also restore documents cascade-deleted WITH this task, demoting duplicate 'approved' revisions
    const taskCascadeCutoff = new Date(new Date(task.deleted_at).getTime() - 5000).toISOString();
    const { data: cascadeDocs, error: cdFetchErr } = await supabase
      .from('documents')
      .select('id, project_id, original_name, status, drive_file_id, disk_filename')
      .eq('task_id', id)
      .gte('deleted_at', taskCascadeCutoff);
    if (cdFetchErr) throw cdFetchErr;

    for (const cDoc of (cascadeDocs || [])) {
      const nextDocStatus = await resolveRestoredDocStatus(supabase, cDoc);
      const { error: cdErr } = await supabase
        .from('documents')
        .update({ deleted_at: null, status: nextDocStatus, updated_at: now })
        .eq('id', cDoc.id);
      if (cdErr) throw cdErr;
    }

    if ((cascadeDocs || []).length > 0) {
      runInBackground(c, Promise.allSettled(
        cascadeDocs.map(d => {
          const fid = extractDriveFileId(d);
          return fid ? untrashGoogleDriveFile(c.env, fid) : Promise.resolve();
        })
      ));
    }

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'tasks',
      action: 'INSERT',
      record: { id, projectId: task.project_id }
    });
    return c.json({ ok: true, message: 'تم استعادة المهمة ومستنداتها بنجاح.' });

  } else if (type === 'supplier') {
    if (!isGlobalAdminUser && !hasManageTrash && !hasManageSuppliers) {
      return c.json({ error: 'غير مصرح لك باستعادة هذا المورد' }, 403);
    }

    const { data: sup } = await supabase
      .from('suppliers')
      .select('id, google_place_id, deleted_at')
      .eq('id', id)
      .maybeSingle();
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    if (!sup.deleted_at) {
      return c.json({ error: 'المورد غير محذوف بالفعل' }, 400);
    }

    const { error: sErr } = await supabase
      .from('suppliers')
      .update({ deleted_at: null, updated_at: now })
      .eq('id', id);
    if (sErr) {
      const msg = String(sErr.message || '');
      if (sErr.code === '23505' || msg.includes('idx_suppliers_google_place_id_active') || msg.includes('google_place_id')) {
        return c.json({
          error: 'تعذر استعادة المورد لوجود مورد نشط آخر بنفس معرف Google Places. يرجى حذف أو دمج السجل المكرر أولاً.',
          code: 'SUPPLIER_GOOGLE_PLACE_CONFLICT'
        }, 409);
      }
      throw sErr;
    }

    // Restore supplier_items that were soft-deleted with this supplier
    const supCascadeCutoff = new Date(new Date(sup.deleted_at).getTime() - 5000).toISOString();
    const { error: itemsErr } = await supabase
      .from('supplier_items')
      .update({ deleted_at: null, updated_at: now })
      .eq('supplier_id', id)
      .gte('deleted_at', supCascadeCutoff);
    if (itemsErr) throw itemsErr;

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'suppliers',
      action: 'INSERT',
      record: { id }
    });
    return c.json({ ok: true, message: 'تم استعادة المورد وأصنافه بنجاح.' });

  } else {
    return c.json({ error: 'نوع غير صالح. يجب أن يكون project أو task أو document أو supplier.' }, 400);
  }
});

export default app;
