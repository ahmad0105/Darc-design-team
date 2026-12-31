import crypto from 'node:crypto';
import { NOTIFICATION_CATALOG, buildStandardNotification } from './notifications.catalog.js';

export { NOTIFICATION_CATALOG, buildStandardNotification };

export const DEVELOPER_ACCOUNT_ID = 'usr_ahmad';

export function resolveDeveloperAccountId(env = null) {
  const configured = env && typeof env.DEVELOPER_USER_ID === 'string' ? env.DEVELOPER_USER_ID.trim() : '';
  return configured || DEVELOPER_ACCOUNT_ID;
}

export async function createNotification(supabase, entry) {
  try {
    const targetUserId = entry.userId || entry.user_id;
    if (targetUserId === 'usr_demo' || (targetUserId && String(targetUserId).startsWith('usr_demo')) || entry.isDemo) {
      const { addDemoNotification } = await import('../demo/demo.service.js');
      return addDemoNotification(entry);
    }
    if (!supabase || !targetUserId) return null;

    // Hard security boundary: developer_tech_alert is strictly restricted to the Developer account ONLY
    if (entry.type === 'developer_tech_alert') {
      const allowedDevId = resolveDeveloperAccountId(entry.env || null);
      if (targetUserId !== allowedDevId) {
        return null;
      }
    }

    const std = buildStandardNotification(entry);
    const id = 'notif_' + (crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString('hex'));

    const { error } = await supabase.from('notifications').insert([{
      id,
      user_id: targetUserId,
      type: std.type,
      title_ar: std.titleAr,
      title_en: std.titleEn,
      message_ar: std.messageAr,
      message_en: std.messageEn,
      body_ar: std.messageAr,
      body_en: std.messageEn,
      content: std.content,
      task_id: entry.taskId || entry.task_id || null,
      project_id: entry.projectId || entry.project_id || null,
      read: false,
      read_at: null,
      created_at: new Date().toISOString()
    }]);
    if (error) {
      console.warn('[Notifications] Insert failed:', error.message);
      return null;
    }

    // Dispatch WhatsApp alert ONLY for business/project alerts — never for developer_tech_alert
    if (std.type !== 'developer_tech_alert') {
      import('../whatsapp/whatsapp.service.js').then(({ dispatchDirectNotificationAlert }) => {
        dispatchDirectNotificationAlert(supabase, targetUserId, {
          title: std.titleAr,
          content: std.messageAr,
          type: std.type,
          taskId: entry.taskId || entry.task_id,
          projectId: entry.projectId || entry.project_id
        }).catch(err => console.warn('[WhatsApp Direct Alert]', err.message));
      }).catch(() => {});
    }
  } catch(e) {
    console.warn('[Notifications] Could not create:', e.message);
  }
}

export async function createBatchNotifications(supabase, entries = []) {
  if (!Array.isArray(entries) || entries.length === 0) return;
  try {
    const demoEntries = [];
    const realEntries = [];

    for (const entry of entries) {
      const targetUserId = entry.userId || entry.user_id;
      if (targetUserId === 'usr_demo' || (targetUserId && String(targetUserId).startsWith('usr_demo')) || entry.isDemo) {
        demoEntries.push(entry);
      } else {
        realEntries.push(entry);
      }
    }

    if (demoEntries.length > 0) {
      const { addDemoNotification } = await import('../demo/demo.service.js');
      for (const entry of demoEntries) {
        addDemoNotification(entry);
      }
    }

    if (realEntries.length === 0 || !supabase) return;

    const rows = realEntries
      .filter(entry => {
        const uid = entry.userId || entry.user_id;
        if (!uid) return false;
        if (entry.type === 'developer_tech_alert' && uid !== resolveDeveloperAccountId(entry.env || null)) {
          return false;
        }
        return true;
      })
      .map(entry => {
        const std = buildStandardNotification(entry);
        const id = 'notif_' + (crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString('hex'));
        return {
          id,
          user_id: entry.userId || entry.user_id,
          type: std.type,
          title_ar: std.titleAr,
          title_en: std.titleEn,
          message_ar: std.messageAr,
          message_en: std.messageEn,
          body_ar: std.messageAr,
          body_en: std.messageEn,
          content: std.content,
          task_id: entry.taskId || entry.task_id || null,
          project_id: entry.projectId || entry.project_id || null,
          read: false,
          read_at: null,
          created_at: new Date().toISOString()
        };
      });

    if (rows.length === 0) return;

    const { error } = await supabase.from('notifications').insert(rows);
    if (error) {
      console.warn('[Notifications] Batch insert failed:', error.message);
      return;
    }

    // Dispatch WhatsApp direct alerts in parallel (never for developer_tech_alert)
    import('../whatsapp/whatsapp.service.js').then(({ dispatchDirectNotificationAlert }) => {
      for (const row of rows) {
        if (row.user_id && row.type !== 'developer_tech_alert') {
          dispatchDirectNotificationAlert(supabase, row.user_id, {
            title: row.title_ar,
            content: row.message_ar,
            type: row.type,
            taskId: row.task_id,
            projectId: row.project_id
          }).catch(err => console.warn('[WhatsApp Direct Alert]', err.message));
        }
      }
    }).catch(() => {});
  } catch (err) {
    console.warn('[Notifications] createBatchNotifications error:', err.message);
  }
}

export function extractMentions(content, users) {
  const mentioned = [];
  if (!content || typeof content !== 'string') return mentioned;
  const regex = /@([\p{L}\p{N}_.\-]+)/gu;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const handle = match[1].toLowerCase();
    const user = (users || []).find(u =>
      (u.name || '').toLowerCase().replace(/\s+/g, '') === handle ||
      (u.nameEn || u.name_en || '').toLowerCase().replace(/\s+/g, '') === handle ||
      (u.email || '').toLowerCase().split('@')[0] === handle ||
      (u.id || '').toLowerCase() === handle
    );
    if (user && !mentioned.includes(user.id)) mentioned.push(user.id);
  }
  return mentioned;
}
