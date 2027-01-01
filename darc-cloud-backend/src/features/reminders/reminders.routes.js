import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { isProjectVisible, hasPermission } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { generateSecureId, runInBackground } from '../../core/security.js';
import { autoTranslateEntity } from '../../core/translate.service.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { sanitizeString } from '../../core/validator.js';
import { createDemoReminder, listDemoReminders, deleteDemoReminder } from '../demo/demo.service.js';

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

// POST /api/reminders — Create a reminder
app.post('/', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isDemo = c.get('isDemo') || userId === 'usr_demo';

  if (isDemo) {
    const res = createDemoReminder({
      taskId: body.taskId,
      remindAt: body.remindAt,
      noteAr: body.noteAr,
      noteEn: body.noteEn,
      userId,
      createdBy: userId
    });
    if (res.error) {
      return c.json({ error: res.error }, res.status || 400);
    }
    return c.json({ ok: true, isDemo: true, reminder: res.reminder }, 201);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  let remindAt = null;
  if (body.remindAt) {
    const parsed = new Date(body.remindAt);
    if (!isNaN(parsed.getTime())) {
      if (parsed.getTime() <= Date.now()) {
        return c.json({ error: 'موعد التذكير يجب أن يكون في المستقبل' }, 400);
      }
      remindAt = parsed.toISOString();
    }
  }
  if (!remindAt) {
    return c.json({ error: 'موعد التذكير (remindAt) مطلوب ويجب أن يكون تاريخاً صالحاً' }, 400);
  }

  let task = null;
  let targetUserId = userId;
  const isAdminUser = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';

  if (body.taskId) {
    if (!/^[a-zA-Z0-9_-]{3,64}$/.test(body.taskId)) {
      return c.json({ error: 'معرف المهمة غير صالح' }, 400);
    }
    const { data, error: taskFetchErr } = await supabase
      .from('tasks')
      .select('id, project_id, assignee_id, status, title_ar, title_en, custom_fields')
      .eq('id', body.taskId)
      .is('deleted_at', null)
      .maybeSingle();

    if (taskFetchErr) throw taskFetchErr;
    if (!data) {
      return c.json({ error: 'المهمة المحددة غير موجودة' }, 404);
    }

    task = data;
    if (task.status === 'done' || task.status === 'canceled') {
      return c.json({ error: 'لا يمكن إضافة تذكير لمهمة مكتملة أو ملغاة' }, 400);
    }

    if (!(await isProjectVisible(supabase, userId, roleId, task.project_id)) ||
        !(await hasPermission(supabase, userId, roleId, 'manage_reminders', task.project_id))) {
      return c.json({ error: 'غير مصرح لك بإدارة التذكيرات في هذا المشروع' }, 403);
    }

    if (task.assignee_id && task.assignee_id !== userId && !String(task.assignee_id).startsWith('usr_demo')) {
      const canTargetAssignee = isAdminUser || (await hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id));
      if (canTargetAssignee) {
        const { data: targetUser } = await supabase
          .from('users')
          .select('id, status, deleted_at')
          .eq('id', task.assignee_id)
          .maybeSingle();
        if (targetUser && !targetUser.deleted_at && targetUser.status === 'active') {
          targetUserId = task.assignee_id;
        }
      }
    }
  } else {
    if (!(await hasPermission(supabase, userId, roleId, 'manage_reminders', null))) {
      return c.json({ error: 'غير مصرح لك بإدارة التذكيرات' }, 403);
    }
  }

  const id = generateSecureId('rem_');
  const noteAr = sanitizeString(String(body.noteAr || (task ? `تذكير بمهمة: ${task.title_ar}` : 'تذكير'))).slice(0, 500);
  const noteEn = sanitizeString(String(body.noteEn || (task ? `Task reminder: ${task.title_en || task.title_ar}` : 'Reminder'))).slice(0, 500);

  const { data, error } = await supabase.from('reminders').insert([{
    id,
    user_id: targetUserId,
    task_id: body.taskId || null,
    title_ar: noteAr,
    title_en: noteEn,
    note_ar: noteAr,
    note_en: noteEn,
    remind_at: remindAt,
    created_by: userId,
    is_sent: false,
    sent_at: null
  }]).select().single();

  if (error) throw error;

  // Sync with task custom_fields.reminders only after DB insert succeeds
  if (task && body.taskId && remindAt) {
    try {
      const canEditTask = isAdminUser ||
        (task.assignee_id === userId) ||
        (await hasPermission(supabase, userId, roleId, 'edit_tasks', task.project_id));

      if (canEditTask) {
        const existingReminders = Array.isArray(task.custom_fields?.reminders) ? task.custom_fields.reminders : [];
        const newEntry = { id, remindAt, noteAr, createdBy: userId, createdAt: new Date().toISOString() };
        const updatedList = [...existingReminders.filter(r => r.id !== id), newEntry];
        const fields = { ...(task.custom_fields || {}), reminders: updatedList };
        const { error: cfErr } = await supabase.from('tasks').update({ custom_fields: fields }).eq('id', body.taskId).is('deleted_at', null);
        if (!cfErr) {
          invalidateBootstrapCache();
        }
      }
    } catch (e) {
      console.warn('[Reminders] Custom fields sync note:', e.message);
    }
  }

  if (!body.noteEn) {
    runInBackground(c, autoTranslateEntity(c.env, supabase, {
      table: 'reminders',
      id: data.id,
      isDemo: Boolean(c.get('isDemo')),
      userId,
      pairs: [
        { sourceText: data.note_ar, targetValue: data.note_en, targetColumn: 'note_en', maxLen: 500, force: true },
        { sourceText: data.title_ar, targetValue: data.title_en, targetColumn: 'title_en', maxLen: 500, force: true }
      ]
    }));
  }

  return c.json({ ok: true, reminder: toCamelCase(data) }, 201);
});

// GET /api/reminders — Get pending reminders (supports ?taskId=...)
app.get('/', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isDemo = c.get('isDemo') || userId === 'usr_demo';
  const taskId = c.req.query('taskId');

  if (isDemo) {
    return c.json({ reminders: listDemoReminders(taskId || null, userId) });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  let query = supabase.from('reminders').select('*').eq('is_sent', false);
  if (taskId) {
    if (!/^[a-zA-Z0-9_-]{3,64}$/.test(taskId)) {
      return c.json({ error: 'معرف المهمة غير صالح' }, 400);
    }
    const { data: task, error: taskErr } = await supabase
      .from('tasks')
      .select('id, project_id, status')
      .eq('id', taskId)
      .is('deleted_at', null)
      .maybeSingle();
    if (taskErr) throw taskErr;
    if (!task) return c.json({ reminders: [] });
    if (!(await isProjectVisible(supabase, userId, roleId, task.project_id))) {
      return c.json({ error: 'غير مصرح لك بعرض تذكيرات هذه المهمة.' }, 403);
    }
    if (task.status === 'done' || task.status === 'canceled') {
      return c.json({ reminders: [] });
    }
    query = query.eq('task_id', taskId);
    const isGlobalOrPm = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad' || roleId === 'portfolio_manager';
    if (!isGlobalOrPm) {
      query = query.or(`user_id.eq.${userId},created_by.eq.${userId}`);
    }
  } else {
    query = query.eq('user_id', userId).is('sent_at', null);
  }

  const { data, error } = await query.order('remind_at', { ascending: true });
  if (error) throw error;

  let rows = (userId === 'usr_ahmad')
    ? (data || [])
    : (data || []).filter(r => r.user_id !== 'usr_ahmad' && r.created_by !== 'usr_ahmad');
  if (!taskId && rows.length > 0) {
    const linkedTaskIds = Array.from(new Set(rows.map(r => r.task_id).filter(Boolean)));
    if (linkedTaskIds.length > 0) {
      const { data: linkedTasks } = await supabase
        .from('tasks')
        .select('id, status, deleted_at')
        .in('id', linkedTaskIds);
      const validTaskIds = new Set(
        (linkedTasks || [])
          .filter(t => !t.deleted_at && t.status !== 'done' && t.status !== 'canceled')
          .map(t => t.id)
      );
      rows = rows.filter(r => !r.task_id || validTaskIds.has(r.task_id));
    }
  }

  return c.json({ reminders: toCamelCase(rows) });
});

// DELETE /api/reminders/:id — Delete a reminder
app.delete('/:id', async (c) => {
  const id = c.req.param('id');
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isDemo = c.get('isDemo') || userId === 'usr_demo';

  if (isDemo) {
    const res = deleteDemoReminder(id, { userId, roleId });
    if (!res.ok) return c.json({ error: res.error }, res.status || 404);
    return c.json({ ok: true, isDemo: true });
  }

  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(id)) {
    return c.json({ error: 'معرف التذكير غير صالح' }, 400);
  }
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: reminder, error: fetchErr } = await supabase.from('reminders').select('*').eq('id', id).maybeSingle();
  if (fetchErr) throw fetchErr;
  if (!reminder) {
    return c.json({ error: 'التذكير غير موجود' }, 404);
  }
  if (reminder.user_id !== userId && reminder.created_by !== userId && roleId !== 'admin' && userId !== 'usr_ahmad') {
    return c.json({ error: 'غير مصرح بحذف هذا التذكير' }, 403);
  }

  const { error: delErr } = await supabase.from('reminders').delete().eq('id', id);
  if (delErr) throw delErr;

  // Also remove from task custom_fields if applicable
  if (reminder.task_id) {
    const { data: task } = await supabase.from('tasks').select('custom_fields').eq('id', reminder.task_id).is('deleted_at', null).maybeSingle();
    if (task && Array.isArray(task.custom_fields?.reminders)) {
      const filtered = task.custom_fields.reminders.filter(r => r.id !== id);
      const { error: cfErr } = await supabase.from('tasks').update({ custom_fields: { ...task.custom_fields, reminders: filtered } }).eq('id', reminder.task_id).is('deleted_at', null);
      if (!cfErr) invalidateBootstrapCache();
    }
  }

  return c.json({ ok: true });
});

export default app;
