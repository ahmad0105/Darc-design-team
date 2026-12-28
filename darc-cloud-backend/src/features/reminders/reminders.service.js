import { createNotification } from '../notifications/notifications.service.js';

export async function processDueReminders(supabase) {
  if (!supabase) return { processed: 0 };
  try {
    const nowIso = new Date().toISOString();
    const { data: dueReminders, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('is_sent', false)
      .not('remind_at', 'is', null)
      .lte('remind_at', nowIso)
      .limit(20);

    if (error || !Array.isArray(dueReminders) || dueReminders.length === 0) {
      return { processed: 0 };
    }

    const taskIds = Array.from(new Set(dueReminders.map(r => r.task_id).filter(Boolean)));
    const userIds = Array.from(new Set(dueReminders.map(r => r.user_id).filter(Boolean)));

    const [tasksRes, usersRes] = await Promise.all([
      taskIds.length > 0
        ? supabase.from('tasks').select('id, status, deleted_at, project_id').in('id', taskIds)
        : Promise.resolve({ data: [] }),
      userIds.length > 0
        ? supabase.from('users').select('id, status, deleted_at').in('id', userIds)
        : Promise.resolve({ data: [] })
    ]);

    const taskMap = new Map((tasksRes.data || []).map(t => [t.id, t]));
    const userMap = new Map((usersRes.data || []).map(u => [u.id, u]));

    let count = 0;
    for (const rem of dueReminders) {
      let claimedId = null;
      try {
        if (!rem.user_id || rem.user_id === 'usr_demo' || String(rem.user_id).startsWith('usr_demo')) {
          continue;
        }

        const targetUser = userMap.get(rem.user_id);
        if (!usersRes.error && Array.isArray(usersRes.data) && (!targetUser || targetUser.deleted_at || targetUser.status !== 'active')) {
          try { await supabase.from('reminders').delete().eq('id', rem.id).eq('is_sent', false); } catch {}
          continue;
        }

        if (rem.task_id) {
          // Never delete reminders if the tasks lookup failed transiently
          if (tasksRes.error || !Array.isArray(tasksRes.data)) {
            continue;
          }
          const linkedTask = taskMap.get(rem.task_id);
          if (!linkedTask || linkedTask.deleted_at || linkedTask.status === 'done' || linkedTask.status === 'canceled') {
            try { await supabase.from('reminders').delete().eq('id', rem.id).eq('is_sent', false); } catch {}
            continue;
          }
        }

        // Atomically claim the reminder so concurrent workers/crons cannot dispatch duplicate alerts
        const { data: claimed, error: claimErr } = await supabase
          .from('reminders')
          .update({ is_sent: true, sent_at: new Date().toISOString() })
          .eq('id', rem.id)
          .eq('is_sent', false)
          .select('id')
          .maybeSingle();

        if (claimErr || !claimed) continue;
        claimedId = claimed.id;

        const linkedProjectId = rem.task_id ? (taskMap.get(rem.task_id)?.project_id || null) : null;
        const notifRes = await createNotification(supabase, {
          userId: rem.user_id,
          type: 'reminder',
          titleAr: 'تذكير بموعد',
          titleEn: 'Due Reminder',
          messageAr: rem.note_ar || rem.title_ar || 'لديك تذكير مجدول حان وقته',
          messageEn: rem.note_en || rem.title_en || 'You have a scheduled reminder due now',
          taskId: rem.task_id || null,
          projectId: linkedProjectId
        });

        if (notifRes === null) {
          throw new Error('Notification creation returned null');
        }

        count++;
      } catch (err) {
        console.warn('[Reminders] Failed processing reminder:', rem.id, err.message);
        if (claimedId) {
          try {
            await supabase
              .from('reminders')
              .update({ is_sent: false, sent_at: null })
              .eq('id', claimedId);
          } catch {}
        }
      }
    }
    return { processed: count };
  } catch (err) {
    console.warn('[Reminders] processDueReminders error:', err.message);
    return { processed: 0, error: err.message };
  }
}
