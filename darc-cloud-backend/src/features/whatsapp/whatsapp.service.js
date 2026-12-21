// DARC Design Team — Low-Risk WhatsApp Notification Gateway Service
// Built on Evolution API / Baileys Multi-Device Protocol with Anti-Ban Hygiene
import { validateSafeExternalUrl } from '../../core/security.js';

export async function getWhatsAppConfig(supabase) {
  try {
    let comp = null;
    const query = supabase?.from?.('company');
    if (typeof query?.select === 'function') {
      const { data } = await query.select('*').eq('id', 'default').maybeSingle();
      comp = data;
      if (!comp && typeof supabase?.from === 'function') {
        const compQ = supabase.from('companies');
        if (typeof compQ?.select === 'function') {
          const res = await compQ.select('*').limit(1).maybeSingle();
          comp = res?.data;
        }
      }
    }
    const cf = comp?.settings?.whatsapp || comp?.custom_fields?.whatsapp || {};
    return {
      enabled: Boolean(cf.enabled),
      serverUrl: cf.serverUrl || '',
      apiKey: cf.apiKey || '',
      instanceName: cf.instanceName || 'darc-workspace',
      recipient: cf.recipient || '', // Team group or fallback recipient
      notifyOnBlocked: cf.notifyOnBlocked !== false,
      notifyOnApproval: cf.notifyOnApproval !== false,
      notifyOnDrawing: cf.notifyOnDrawing !== false,
      notifyOnCollectiveMention: cf.notifyOnCollectiveMention !== false,
      sendGroupBroadcast: Boolean(cf.sendGroupBroadcast),
      provider: cf.provider || 'evolution'
    };
  } catch (err) {
    console.warn('[WhatsApp] getWhatsAppConfig error:', err.message);
    return { enabled: false };
  }
}

export function normalizeWhatsAppNumber(raw) {
  if (!raw) return '';
  let str = String(raw).trim();
  // Reject invite links which are not direct recipient phone numbers or group IDs
  if (str.toLowerCase().includes('chat.whatsapp.com')) return '';

  // Normalize Eastern Arabic / Persian numerals (٠-٩) to standard (0-9)
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  arabicNumerals.forEach((char, idx) => {
    str = str.replaceAll(char, String(idx));
  });

  str = str.replace(/[\s\-\(\)]/g, '');
  if (str.includes('@g.us')) {
    return /^[0-9\-]+@g\.us$/.test(str) ? str : '';
  }
  if (str.startsWith('+')) str = str.slice(1);
  if (str.startsWith('00')) str = str.slice(2);
  if (/^05[0-9]{8}$/.test(str)) {
    str = '966' + str.slice(1);
  }
  const digitsOnly = str.replace(/[^0-9]/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 16) return '';
  return digitsOnly;
}

export function formatWhatsAppMessage(type, data) {
  const portalUrl = 'https://panel.darc-design.bond';
  switch (type) {
    case 'task_status': {
      const { taskTitle, projectName, statusAr, updatedBy } = data;
      return (
        `🏗️ *تنبيه من DARC Design Team*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `📋 *المهمة:* ${taskTitle || 'مهمة هندسية'}\n` +
        `🏢 *المشروع:* ${projectName || 'مشروع هندسي'}\n` +
        `⚡ *الحالة الجديدة:* ${statusAr || 'قيد المتابعة'}\n` +
        `👤 *بواسطة:* ${updatedBy || 'فريق العمل'}\n` +
        `🔗 *المعاينة:* ${portalUrl}/#tasks\n` +
        `━━━━━━━━━━━━━━━━━━━━`
      );
    }
    case 'document_approved': {
      const { docName, projectName, version, approvedBy } = data;
      return (
        `📐 *اعتماد مخطط هندسي جديد ✅*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `📁 *المخطط:* ${docName || 'مخطط معماري'}\n` +
        `🏢 *المشروع:* ${projectName || 'مشروع'}\n` +
        `🏷️ *الإصدار:* ${version || 'V1'}\n` +
        `✅ *معتمد من:* ${approvedBy || 'المشرف الهندسي'}\n` +
        `🔗 *مركز المخططات:* ${portalUrl}/#documents\n` +
        `━━━━━━━━━━━━━━━━━━━━`
      );
    }
    case 'task_blocked': {
      const { taskTitle, projectName, reason, blockedBy } = data;
      return (
        `⚠️ *تنبيه عاجل: مهمة هندسية معلقة (Blocked)*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `📋 *المهمة:* ${taskTitle || 'مهمة'}\n` +
        `🏢 *المشروع:* ${projectName || 'مشروع'}\n` +
        `🛑 *ملاحظة:* ${reason || 'بحاجة لتدخل وتوضيح هندسي'}\n` +
        `👤 *المبلغ:* ${blockedBy || 'مهندس الموقع'}\n` +
        `🔗 *فتح المهمة:* ${portalUrl}/#tasks\n` +
        `━━━━━━━━━━━━━━━━━━━━`
      );
    }
    case 'collective_mention': {
      const { taskTitle, projectName, senderName, content } = data;
      return (
        `📢 *إشارة جماعية لفريق العمل والإدارة 👥*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        (projectName ? `🏢 *المشروع:* ${projectName}\n` : '') +
        (taskTitle ? `📋 *المهمة:* ${taskTitle}\n` : '') +
        (senderName ? `👤 *المرسل:* ${senderName}\n` : '') +
        `💬 *الرسالة:*\n${content || ''}\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `🔗 *فتح المهمة:* ${portalUrl}/#tasks`
      );
    }
    case 'mention': {
      const { taskTitle, projectName, senderName, content } = data;
      return (
        `📌 *إشارة جديدة لك في مساحة العمل*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        (projectName ? `🏢 *المشروع:* ${projectName}\n` : '') +
        (taskTitle ? `📋 *المهمة:* ${taskTitle}\n` : '') +
        (senderName ? `👤 *المرسل:* ${senderName}\n` : '') +
        `💬 *الرسالة:*\n${content || ''}\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `🔗 *المعاينة:* ${portalUrl}/#tasks`
      );
    }
    case 'direct_notification': {
      const { title, content } = data;
      return (
        `🔔 *تنبيه شخصي — DARC Design Team*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `📌 *${title || 'إشعار جديد'}*\n` +
        `${content || ''}\n` +
        `🔗 ${portalUrl}\n` +
        `━━━━━━━━━━━━━━━━━━━━`
      );
    }
    default: {
      return (
        `🔔 *تنبيه من DARC Design Team*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `${data.text || data.content || 'تحديث جديد في مساحة العمل.'}\n` +
        `🔗 ${portalUrl}\n` +
        `━━━━━━━━━━━━━━━━━━━━`
      );
    }
  }
}

const _recentWhatsAppAlerts = new Map(); // hash -> timestamp
let _drainingQueueUntil = 0; // Bounded 60s lease (prevents isolate deadlock if request is cancelled)

// Anti-Ban: Daily message counter (resets at midnight AST)
const _dailySendLog = new Map(); // 'YYYY-MM-DD' -> count
const DAILY_SEND_LIMIT = 50; // Max messages per calendar day (AST)

// Anti-Ban: Safe sending hours (Saudi Arabia AST = UTC+3)
const SAFE_HOUR_START = 7;  // 7:00 AM
const SAFE_HOUR_END   = 23; // 11:00 PM

export function isSafeHour() {
  const nowAst = new Date(Date.now() + 3 * 60 * 60 * 1000); // UTC → AST
  const hour = nowAst.getUTCHours();
  return hour >= SAFE_HOUR_START && hour < SAFE_HOUR_END;
}

function isDailyLimitReached() {
  const nowAst = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const today = nowAst.toISOString().slice(0, 10); // 'YYYY-MM-DD'
  const count = _dailySendLog.get(today) || 0;
  if (count >= DAILY_SEND_LIMIT) return true;
  _dailySendLog.set(today, count + 1);
  // Prune old days (keep only last 2 days)
  for (const key of _dailySendLog.keys()) {
    if (key < today) _dailySendLog.delete(key);
  }
  return false;
}

function isDuplicateAlert(recipient, type, text) {
  const hash = `${recipient}:${type}:${String(text).slice(0, 50)}`;
  const now = Date.now();
  const lastTime = _recentWhatsAppAlerts.get(hash);
  if (lastTime && now - lastTime < 30000) {
    return true; // Duplicate alert within 30 seconds
  }
  _recentWhatsAppAlerts.set(hash, now);
  // Auto-prune old entries & cap map size to prevent unbounded memory growth
  if (_recentWhatsAppAlerts.size > 200) {
    for (const [k, v] of _recentWhatsAppAlerts.entries()) {
      if (now - v > 60000) _recentWhatsAppAlerts.delete(k);
    }
    while (_recentWhatsAppAlerts.size > 500) {
      const oldestKey = _recentWhatsAppAlerts.keys().next().value;
      if (!oldestKey) break;
      _recentWhatsAppAlerts.delete(oldestKey);
    }
  }
  return false;
}

/**
 * Enqueue an alert to be sent during morning safe hours (Zero DB Migration)
 */
export async function enqueueWhatsAppAlert(supabase, item) {
  if (!supabase) return false;
  try {
    let tableName = 'company';
    let comp = null;
    const { data } = await supabase.from('company').select('*').eq('id', 'default').maybeSingle();
    comp = data;
    if (!comp) {
      const fallback = await supabase.from('companies').select('*').limit(1).maybeSingle();
      if (fallback?.data) {
        comp = fallback.data;
        tableName = 'companies';
      }
    }
    if (!comp) return false;

    const existingSettings = comp.settings || comp.custom_fields || {};
    const existingQueue = Array.isArray(existingSettings.whatsapp_queue) ? existingSettings.whatsapp_queue : [];

    // S5: Never persist apiKey inside whatsapp_queue items; live config is resolved on drain
    const safeConfig = item?.config ? {
      serverUrl: item.config.serverUrl || '',
      instanceName: item.config.instanceName || 'darc-workspace',
      provider: item.config.provider || 'evolution',
      enabled: Boolean(item.config.enabled)
    } : undefined;
    const { apiKey: _droppedKey, ...restConfig } = item?.config || {};
    const sanitizedItem = {
      ...item,
      ...(safeConfig ? { config: { ...restConfig, ...safeConfig } } : {})
    };
    if (sanitizedItem.config) delete sanitizedItem.config.apiKey;

    // Keep queue bounded to max 30 alerts (FIFO)
    const newQueue = [
      ...existingQueue.slice(-29),
      {
        id: 'waq_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        ...sanitizedItem,
        queuedAt: new Date().toISOString()
      }
    ];

    const updatedSettings = { ...existingSettings, whatsapp_queue: newQueue };
    const targetCol = comp.settings !== undefined ? 'settings' : 'custom_fields';

    await supabase.from(tableName).update({
      [targetCol]: updatedSettings,
      updated_at: new Date().toISOString()
    }).eq('id', comp.id);

    return true;
  } catch (err) {
    console.warn('[WhatsApp Queue] enqueue error:', err.message);
    return false;
  }
}

/**
 * Drain and dispatch queued messages gently during safe hours (7 AM - 11 PM AST)
 */
export async function processWhatsAppQueue(supabase) {
  if (!supabase) return { processed: 0 };
  if (!isSafeHour()) return { processed: 0, reason: 'Outside safe hours' };
  if (Date.now() < _drainingQueueUntil) return { processed: 0, reason: 'Already draining' };

  _drainingQueueUntil = Date.now() + 60000;
  try {
    let tableName = 'company';
    let comp = null;
    const { data } = await supabase.from('company').select('*').eq('id', 'default').maybeSingle();
    comp = data;
    if (!comp) {
      const fallback = await supabase.from('companies').select('*').limit(1).maybeSingle();
      if (fallback?.data) {
        comp = fallback.data;
        tableName = 'companies';
      }
    }
    if (!comp) return { processed: 0 };

    const settings = comp.settings || comp.custom_fields || {};
    const queue = Array.isArray(settings.whatsapp_queue) ? [...settings.whatsapp_queue] : [];
    if (queue.length === 0) return { processed: 0 };

    const liveConfig = await getWhatsAppConfig(supabase);

    // Anti-burst: process at most 3 messages per tick to prevent sudden activity spike
    const batchSize = Math.min(queue.length, 3);
    const toProcess = queue.slice(0, batchSize);
    const remaining = queue.slice(batchSize);

    let processedCount = 0;
    const failedToKeep = [];

    for (const item of toProcess) {
      if (item.config && item.recipient && item.type) {
        const mergedConfig = {
          ...item.config,
          apiKey: liveConfig?.apiKey || item.config.apiKey || '',
          serverUrl: liveConfig?.serverUrl || item.config.serverUrl || '',
          enabled: liveConfig?.enabled ?? item.config.enabled,
          recipient: item.recipient
        };
        const sendRes = await sendWhatsAppAlert(
          mergedConfig,
          item.type,
          item.payload,
          supabase,
          { isQueueDrain: true }
        );
        if (sendRes.ok && sendRes.sent) {
          processedCount++;
        } else if (sendRes.reason === 'Daily send limit reached') {
          failedToKeep.push(item);
        } else if (!sendRes.skipped && (item.retries || 0) < 3) {
          failedToKeep.push({ ...item, retries: (item.retries || 0) + 1 });
        }
        // Polite delay between queued dispatches
        await new Promise(r => setTimeout(r, 2500));
      }
    }

    // Update remaining queue in DB
    const finalQueue = [...failedToKeep, ...remaining];
    const updatedSettings = { ...settings, whatsapp_queue: finalQueue };
    const targetCol = comp.settings !== undefined ? 'settings' : 'custom_fields';
    await supabase.from(tableName).update({
      [targetCol]: updatedSettings,
      updated_at: new Date().toISOString()
    }).eq('id', comp.id);

    return { processed: processedCount, remaining: finalQueue.length };
  } catch (err) {
    console.warn('[WhatsApp Queue] process error:', err.message);
    return { processed: 0, error: err.message };
  } finally {
    _drainingQueueUntil = 0;
  }
}

export async function sendWhatsAppAlert(config, type, payload, supabase = null, options = {}) {
  if (!config || !config.enabled || !config.serverUrl || !config.recipient) {
    return { ok: false, skipped: true, reason: 'WhatsApp alerts not configured or disabled' };
  }

  // Demo Sandbox Shield: Never dispatch real WhatsApp messages from demo session activity
  if (
    config.isDemo ||
    payload?.isDemo ||
    (payload?.userId && String(payload.userId).startsWith('usr_demo')) ||
    (payload?.projectId && String(payload.projectId).startsWith('prj_demo')) ||
    (payload?.taskId && String(payload.taskId).startsWith('tsk_demo'))
  ) {
    return { ok: true, isDemo: true, skipped: true, reason: 'Demo actions do not dispatch real WhatsApp alerts' };
  }

  // SSRF Protection (CWE-918): Strictly ensure outbound serverUrl is public and safe
  const urlCheck = validateSafeExternalUrl(config.serverUrl);
  if (!urlCheck.ok) {
    return { ok: false, error: urlCheck.error, skipped: true };
  }

  const messageText = formatWhatsAppMessage(type, payload);
  const cleanServerUrl = urlCheck.cleanUrl || config.serverUrl.replace(/\/+$/, '');
  const instance = config.instanceName || 'darc-workspace';
  const recipient = normalizeWhatsAppNumber(config.recipient);
  if (!recipient) {
    return { ok: false, skipped: true, reason: 'Invalid recipient phone number format' };
  }

  // Anti-Spam: Suppress duplicate alerts for the same target within 30 seconds
  if (!options.isQueueDrain && isDuplicateAlert(recipient, type, messageText)) {
    return { ok: true, skipped: true, reason: 'Duplicate alert suppressed within 30s' };
  }

  // Anti-Ban: Defer night hours (11 PM – 7 AM AST) to the morning queue
  if (!options.isTest && !options.isQueueDrain && !isSafeHour()) {
    if (supabase) {
      await enqueueWhatsAppAlert(supabase, {
        config: {
          serverUrl: cleanServerUrl,
          instanceName: instance,
          provider: config.provider,
          enabled: true
        },
        recipient,
        type,
        payload
      });
      return { ok: true, queued: true, reason: 'Queued for morning delivery (safe hours start at 7:00 AM AST)' };
    }
    return { ok: true, skipped: true, reason: 'Outside safe sending hours (7AM–11PM AST)' };
  }

  // Anti-Ban: Circuit breaker — max 50 messages per day
  if (!options.isTest && isDailyLimitReached()) {
    console.warn('[WhatsApp] Daily send limit reached (50/day). Message suppressed.');
    return { ok: true, skipped: true, reason: 'Daily send limit reached' };
  }

  // Anti-Ban Serial Queue: Chain onto promise queue to enforce strict serial transmission
  // Per-request execution: chaining onto a promise from another request is forbidden
  // in Workers (handle_cross_request_promise_resolution) and would hang forever.
  const task = Promise.resolve().then(async () => {
    try {
      // Anti-Ban Hygiene: Random Human-like Delay (2000ms - 5000ms) only for normal alerts (bypass for instant manual test)
      if (!options.isTest) {
        const jitterMs = Math.floor(Math.random() * 3000) + 2000;
        await new Promise(r => setTimeout(r, jitterMs));
      }

      // Support both Evolution API standard endpoint and generic webhook
      let targetEndpoint = `${cleanServerUrl}/message/sendText/${encodeURIComponent(instance)}`;
      let requestBody = {
        number: recipient,
        text: messageText,
        options: {
          delay: 1200,
          presence: 'composing',
          linkPreview: false
        }
      };

      if (config.provider === 'webhook') {
        targetEndpoint = cleanServerUrl;
        requestBody = {
          recipient,
          message: messageText,
          type,
          payload,
          timestamp: new Date().toISOString()
        };
      }

      const headers = {
        'Content-Type': 'application/json'
      };
      if (config.apiKey) {
        const cleanApiKey = String(config.apiKey).trim();
        headers['apikey'] = cleanApiKey;
        headers['Authorization'] = `Bearer ${cleanApiKey}`;
      }

      const res = await fetch(targetEndpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(requestBody),
        redirect: 'error',
        signal: AbortSignal.timeout(12000)
      });

      if (!res.ok) {
        const errText = await res.text();
        let humanError = errText;
        try {
          const parsed = JSON.parse(errText);
          humanError = parsed.response?.message || parsed.message || parsed.error || errText;
          if (Array.isArray(humanError)) humanError = humanError.join(', ');
        } catch {}
        return { ok: false, status: res.status, error: humanError };
      }

      return { ok: true, sent: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });

  return task;
}

/**
 * Dispatch alert directly to an individual user's personal WhatsApp phone number
 * (retrieved strictly from user profile custom_fields.phone — NEVER mocked or fabricated).
 */
export async function dispatchDirectNotificationAlert(supabase, userId, notificationData) {
  if (!userId || !supabase || userId === 'usr_demo' || String(userId).startsWith('usr_demo')) {
    return { ok: false, skipped: true, reason: 'Demo accounts are isolated from WhatsApp alerts' };
  }

  try {
    const config = await getWhatsAppConfig(supabase);
    if (!config || !config.enabled || !config.serverUrl) {
      return { ok: false, skipped: true };
    }

    // Strict: fetch user's real phone from database (phone column or custom_fields.phone)
    const { data: userRec } = await supabase.from('users').select('id, name, phone, custom_fields').eq('id', userId).maybeSingle();
    const rawPhone = userRec?.phone || userRec?.custom_fields?.phone;
    if (!rawPhone || typeof rawPhone !== 'string') {
      return { ok: false, skipped: true, reason: 'No phone number configured for this user' };
    }

    const cleanPhone = normalizeWhatsAppNumber(rawPhone);
    if (!cleanPhone || (!cleanPhone.includes('@g.us') && !/^[0-9]{8,16}$/.test(cleanPhone))) {
      return { ok: false, skipped: true, reason: 'Invalid user phone format' };
    }

    const alertType = notificationData.type || 'direct_notification';
    return await sendWhatsAppAlert({ ...config, recipient: cleanPhone }, alertType, notificationData, supabase);
  } catch (err) {
    console.warn('[WhatsApp] dispatchDirectNotificationAlert error:', err.message);
    return { ok: false, error: err.message };
  }
}

let _waHealthCache = { ts: 0, key: '', value: null };
const WA_HEALTH_CACHE_TTL_MS = 30 * 1000;

export function resetWhatsAppHealthCache() {
  _waHealthCache = { ts: 0, key: '', value: null };
}

/**
 * Live health probe for WhatsApp Direct Alerts (Baileys Cloud / Evolution API or Webhook).
 * Uses a 30-second cache to keep Settings page checks fast and polite to the gateway.
 */
export async function checkWhatsAppHealth(supabase, { force = false } = {}) {
  const config = await getWhatsAppConfig(supabase);
  const provider = config?.provider === 'webhook' ? 'webhook' : 'evolution';

  if (!config || !config.serverUrl) {
    return {
      id: 'whatsapp',
      active: false,
      connected: false,
      status: 'unconfigured',
      provider,
      enabled: Boolean(config?.enabled),
      configured: false,
      reasonAr: 'بوابة الواتساب غير مهيأة بعد',
      reasonEn: 'WhatsApp gateway is not configured yet'
    };
  }

  if (!config.enabled) {
    return {
      id: 'whatsapp',
      active: false,
      connected: false,
      status: 'disabled',
      provider,
      enabled: false,
      configured: true,
      reasonAr: 'تنبيهات الواتساب معطلة في الإعدادات',
      reasonEn: 'WhatsApp alerts are disabled in settings'
    };
  }

  const urlCheck = validateSafeExternalUrl(config.serverUrl);
  if (!urlCheck.ok) {
    return {
      id: 'whatsapp',
      active: false,
      connected: false,
      status: 'disconnected',
      provider,
      enabled: true,
      configured: true,
      reasonAr: 'رابط بوابة الواتساب غير صالح',
      reasonEn: 'WhatsApp gateway URL is invalid'
    };
  }

  const cleanUrl = (urlCheck.cleanUrl || config.serverUrl).replace(/\/+$/, '');
  if (provider === 'webhook') {
    return {
      id: 'whatsapp',
      active: true,
      connected: true,
      status: 'connected',
      provider: 'webhook',
      enabled: true,
      configured: true,
      reasonAr: 'متصل ونشط عبر Webhook',
      reasonEn: 'Connected and active via Webhook'
    };
  }

  const instanceName = config.instanceName || 'darc-workspace';
  const cacheKey = `${cleanUrl}::${instanceName}::${Boolean(config.apiKey)}`;
  if (!force && _waHealthCache.value && _waHealthCache.key === cacheKey && (Date.now() - _waHealthCache.ts) < WA_HEALTH_CACHE_TTL_MS) {
    return _waHealthCache.value;
  }

  let result;
  try {
    const probeUrl = `${cleanUrl}/instance/connectionState/${encodeURIComponent(instanceName)}`;
    const headers = { 'Accept': 'application/json' };
    if (config.apiKey) headers['apikey'] = config.apiKey;
    const res = await fetch(probeUrl, {
      method: 'GET',
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(2500)
    });
    if (!res.ok) {
      result = {
        id: 'whatsapp',
        active: false,
        connected: false,
        status: 'disconnected',
        provider: 'evolution',
        enabled: true,
        configured: true,
        httpStatus: res.status,
        reasonAr: `تعذر الاتصال ببوابة الواتساب (HTTP ${res.status})`,
        reasonEn: `WhatsApp gateway unreachable (HTTP ${res.status})`
      };
    } else {
      const data = await res.json().catch(() => ({}));
      const rawState = String(data?.instance?.state || data?.state || data?.status || '').toLowerCase();
      const isOpen = rawState === 'open' || rawState === 'connected' || rawState === 'online';
      result = isOpen
        ? {
            id: 'whatsapp',
            active: true,
            connected: true,
            status: 'connected',
            provider: 'evolution',
            enabled: true,
            configured: true,
            instanceState: rawState,
            reasonAr: 'متصل ونشط عبر Baileys Cloud',
            reasonEn: 'Connected and active via Baileys Cloud'
          }
        : {
            id: 'whatsapp',
            active: false,
            connected: false,
            status: 'disconnected',
            provider: 'evolution',
            enabled: true,
            configured: true,
            instanceState: rawState || 'closed',
            reasonAr: 'جلسة الواتساب غير متصلة حالياً',
            reasonEn: 'WhatsApp session is currently disconnected'
          };
    }
  } catch (err) {
    result = {
      id: 'whatsapp',
      active: false,
      connected: false,
      status: 'disconnected',
      provider: 'evolution',
      enabled: true,
      configured: true,
      reasonAr: 'تعذر الوصول إلى خادم بوابة الواتساب',
      reasonEn: 'Unable to reach WhatsApp gateway server'
    };
  }

  _waHealthCache = { ts: Date.now(), key: cacheKey, value: result };
  return result;
}
