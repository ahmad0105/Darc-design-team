import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { toCamelCase } from '../../utils/transformers.js';
import { sanitizeString } from '../../core/validator.js';
import { createNotification, NOTIFICATION_CATALOG, resolveDeveloperAccountId } from './notifications.service.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { checkWhatsAppHealth } from '../whatsapp/whatsapp.service.js';
import { isEmailGatewayConfigured } from '../email/email.service.js';

const app = new Hono();

app.use('*', async (c, next) => {
  if ((c.env?.SUPABASE_URL || c.env?._db) && !c.get('isDemo')) {
    try {
      c.set('supabase', getDB(c.env));
    } catch (e) {
      // safe fallback
    }
  }
  await next();
});

app.get('/channels-status', async (c) => {
  const checkedAt = new Date().toISOString();
  const isDemo = Boolean(c.get('isDemo') || c.get('userId') === 'usr_demo');

  if (isDemo) {
    return c.json({
      ok: true,
      isDemo: true,
      checkedAt,
      channels: {
        inApp: {
          id: 'inApp',
          active: true,
          connected: true,
          status: 'connected',
          provider: 'demo_sandbox',
          reasonAr: 'متصل ونشط في بيئة العرض التجريبية',
          reasonEn: 'Connected and active in Demo sandbox'
        },
        whatsapp: {
          id: 'whatsapp',
          active: false,
          connected: false,
          status: 'disabled',
          provider: 'evolution',
          enabled: false,
          configured: false,
          reasonAr: 'معطل في بيئة العرض التجريبية',
          reasonEn: 'Disabled in Demo sandbox'
        },
        email: {
          id: 'email',
          active: false,
          connected: false,
          status: 'unconfigured',
          provider: 'resend',
          configured: false,
          reasonAr: 'معزول في بيئة العرض التجريبية',
          reasonEn: 'Isolated in Demo sandbox'
        }
      }
    });
  }

  const supabase = c.get('supabase');
  let inAppConnected = Boolean(supabase);
  if (supabase && typeof supabase.from === 'function') {
    try {
      const ping = await supabase.from('company').select('id').limit(1);
      if (ping?.error) inAppConnected = false;
    } catch (_) {
      inAppConnected = false;
    }
  }

  const inApp = inAppConnected
    ? {
        id: 'inApp',
        active: true,
        connected: true,
        status: 'connected',
        provider: 'supabase_realtime',
        reasonAr: 'متصل ونشط عبر المزامنة اللحظية',
        reasonEn: 'Connected and active via Realtime'
      }
    : {
        id: 'inApp',
        active: false,
        connected: false,
        status: 'disconnected',
        provider: 'supabase_realtime',
        reasonAr: 'تعذر الاتصال بقاعدة البيانات',
        reasonEn: 'Database connection unavailable'
      };

  const forceRefresh = c.req.query('refresh') === '1';
  const whatsapp = await checkWhatsAppHealth(supabase, { force: forceRefresh });

  const hasResendKey = isEmailGatewayConfigured(c.env);
  const email = hasResendKey
    ? {
        id: 'email',
        active: true,
        connected: true,
        status: 'connected',
        provider: 'resend',
        configured: true,
        reasonAr: 'متصل ونشط عبر Resend',
        reasonEn: 'Connected and active via Resend'
      }
    : {
        id: 'email',
        active: false,
        connected: false,
        status: 'unconfigured',
        provider: 'resend',
        configured: false,
        reasonAr: 'بوابة البريد الإلكتروني غير مهيأة (RESEND_API_KEY)',
        reasonEn: 'Email gateway is not configured (RESEND_API_KEY)'
      };

  return c.json({
    ok: true,
    isDemo: false,
    checkedAt,
    channels: { inApp, whatsapp, email }
  });
});

app.get('/', async (c) => {
  if (c.get('isDemo')) {
    const { getDemoPayload } = await import('../demo/demo.service.js');
    const demo = getDemoPayload();
    return c.json({ notifications: toCamelCase(demo.notifications || []) });
  }
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const { data, error } = await supabase.from('notifications').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(30);
  if (error) return c.json({ notifications: [] });
  const devId = resolveDeveloperAccountId(c.env);
  const filtered = (data || []).filter((n) => n.type !== 'developer_tech_alert' || userId === devId);
  return c.json({ notifications: toCamelCase(filtered) });
});

app.post('/read-all', async (c) => {
  if (c.get('isDemo')) {
    const { markAllDemoNotificationsAsRead } = await import('../demo/demo.service.js');
    markAllDemoNotificationsAsRead();
    return c.json({ ok: true, isDemo: true });
  }
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const now = new Date().toISOString();
  let updateRes = await supabase
    .from('notifications')
    .update({ read: true, read_at: now })
    .eq('user_id', userId)
    .or('read.eq.false,read.is.null')
    .select('id');
  if (updateRes.error && String(updateRes.error.message || '').includes('read_at')) {
    updateRes = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('user_id', userId)
      .or('read.eq.false,read.is.null')
      .select('id');
  }
  if (updateRes.error) {
    console.error('[Notifications] read-all error:', updateRes.error);
    return c.json({ error: 'فشل تحديث حالة الإشعارات' }, 500);
  }
  const updatedIds = (updateRes.data || []).map((r) => r.id).filter(Boolean);
  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'notifications',
    action: 'READ_ALL',
    record: { id: `read_all_${userId}`, userId, read: true, readAt: now, ids: updatedIds }
  });
  return c.json({ ok: true, readAt: now, updatedIds });
});

app.post('/clear-read', async (c) => {
  if (c.get('isDemo')) {
    const { clearReadDemoNotifications } = await import('../demo/demo.service.js');
    clearReadDemoNotifications();
    return c.json({ ok: true, isDemo: true });
  }
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const { data: deletedRows, error } = await supabase
    .from('notifications')
    .delete()
    .eq('user_id', userId)
    .eq('read', true)
    .select('id');
  if (error) {
    console.error('[Notifications] clear-read error:', error);
    return c.json({ error: 'فشل مسح الإشعارات المقروءة' }, 500);
  }
  const clearedIds = (deletedRows || []).map((r) => r.id).filter(Boolean);
  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'notifications',
    action: 'CLEAR_READ',
    record: { id: `clear_read_${userId}`, userId, ids: clearedIds }
  });
  return c.json({ ok: true, clearedIds });
});

app.patch('/:id', async (c) => {
  const notificationId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(notificationId)) {
    return c.json({ error: 'معرف الإشعار غير صالح' }, 400);
  }
  const body = await c.req.json().catch(() => ({}));
  const isRead = body.read !== undefined ? Boolean(body.read) : true;

  if (c.get('isDemo')) {
    const { setDemoNotificationReadStatus } = await import('../demo/demo.service.js');
    const updated = setDemoNotificationReadStatus(notificationId, isRead);
    if (!updated) return c.json({ error: 'الإشعار غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true, notification: toCamelCase(updated) });
  }

  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const now = new Date().toISOString();
  let patchRes = await supabase
    .from('notifications')
    .update({ read: isRead, read_at: isRead ? now : null })
    .eq('id', notificationId)
    .eq('user_id', userId)
    .select()
    .maybeSingle();
  if (patchRes.error && String(patchRes.error.message || '').includes('read_at')) {
    patchRes = await supabase
      .from('notifications')
      .update({ read: isRead })
      .eq('id', notificationId)
      .eq('user_id', userId)
      .select()
      .maybeSingle();
  }
  if (patchRes.error) {
    console.error('[Notifications] PATCH error:', patchRes.error);
    return c.json({ error: 'فشل تحديث حالة الإشعار' }, 500);
  }
  const updated = patchRes.data;
  if (!updated) return c.json({ error: 'الإشعار غير موجود' }, 404);
  const camelNotif = toCamelCase(updated);
  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'notifications',
    action: 'UPDATE',
    record: camelNotif
  });
  return c.json({ ok: true, notification: camelNotif });
});

app.delete('/:id', async (c) => {
  const notificationId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(notificationId)) {
    return c.json({ error: 'معرف الإشعار غير صالح' }, 400);
  }
  if (c.get('isDemo')) {
    const { deleteDemoNotification } = await import('../demo/demo.service.js');
    const deleted = deleteDemoNotification(notificationId);
    if (!deleted) return c.json({ error: 'الإشعار غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true });
  }

  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const { data: deleted, error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)
    .eq('user_id', userId)
    .select('id')
    .maybeSingle();
  if (error) {
    console.error('[Notifications] DELETE error:', error);
    return c.json({ error: 'فشل حذف الإشعار' }, 500);
  }
  if (!deleted) return c.json({ error: 'الإشعار غير موجود' }, 404);
  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'notifications',
    action: 'DELETE',
    record: { id: notificationId, userId }
  });
  return c.json({ ok: true });
});

app.post('/test', async (c) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  const body = await c.req.json().catch(() => ({}));

  const reqLang = String(body.lang || '').trim().toLowerCase() === 'en' ? 'en' : 'ar';
  const safeType = (typeof body.type === 'string' && NOTIFICATION_CATALOG[body.type]) ? body.type : 'general';

  const DEFAULT_TEST_COPY = {
    ar: {
      title: 'إشعار فحص النظام المباشر',
      message: 'هذا إشعار تجريبي مباشر للتأكد من اتصال السيرفر والربط اللحظي بنجاح!'
    },
    en: {
      title: 'Live System Test Notification',
      message: 'This live test notification verifies backend dispatch and real-time connectivity!'
    }
  };

  const localizedTitleRaw = reqLang === 'en'
    ? (body.titleEn || body.title_en || body.title || DEFAULT_TEST_COPY.en.title)
    : (body.titleAr || body.title_ar || body.title || DEFAULT_TEST_COPY.ar.title);
  const localizedMessageRaw = reqLang === 'en'
    ? (body.messageEn || body.message_en || body.bodyEn || body.body_en || body.message || body.content || DEFAULT_TEST_COPY.en.message)
    : (body.messageAr || body.message_ar || body.bodyAr || body.body_ar || body.message || body.content || DEFAULT_TEST_COPY.ar.message);

  const localizedTitle = sanitizeString(String(localizedTitleRaw)).slice(0, 200) || DEFAULT_TEST_COPY[reqLang].title;
  const localizedMessage = sanitizeString(String(localizedMessageRaw)).slice(0, 1000) || DEFAULT_TEST_COPY[reqLang].message;
  const responseMsg = reqLang === 'en' ? 'Test notification sent successfully' : 'تم إرسال الإشعار التجريبي بنجاح';

  const testEntry = {
    userId,
    type: safeType,
    lang: reqLang,
    titleAr: localizedTitle,
    titleEn: localizedTitle,
    messageAr: localizedMessage,
    messageEn: localizedMessage,
    bodyAr: localizedMessage,
    bodyEn: localizedMessage,
    content: localizedMessage
  };

  if (isDemo) {
    const { addDemoNotification } = await import('../demo/demo.service.js');
    const notif = addDemoNotification(testEntry);
    const localizedDemoNotif = {
      ...toCamelCase(notif),
      titleAr: localizedTitle,
      titleEn: localizedTitle,
      messageAr: localizedMessage,
      messageEn: localizedMessage,
      bodyAr: localizedMessage,
      bodyEn: localizedMessage,
      content: localizedMessage,
      lang: reqLang
    };
    return c.json({ ok: true, isDemo: true, lang: reqLang, notification: localizedDemoNotif, message: responseMsg });
  }

  if (!supabase) {
    return c.json({ error: reqLang === 'en' ? 'Database is unavailable' : 'قاعدة البيانات غير متاحة' }, 503);
  }
  await createNotification(supabase, testEntry);
  const { data: latestNotif } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .eq('type', testEntry.type)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  const camelNotif = latestNotif
    ? { ...toCamelCase(latestNotif), lang: reqLang }
    : null;
  invalidateBootstrapCache();
  if (camelNotif) {
    c.set('mutationDelta', {
      table: 'notifications',
      action: 'INSERT',
      record: camelNotif
    });
  }
  return c.json({
    ok: true,
    lang: reqLang,
    ...(camelNotif ? { notification: camelNotif } : {}),
    message: responseMsg
  });
});

export default app;
