/**
 * RFQ Direct Dispatch Queue & Quote Attachment Drive Service (Suppliers Hub Milestone 2).
 * - Enforces strict anti-ban pacing: 5/hr, 15/day, Saudi working hours (08:00-20:00 AST / UTC+3),
 *   and 3-5 minute randomized spacing between scheduled dispatches.
 * - Completely isolated from `company.settings.whatsapp_queue` (direct Evolution API / Webhook fetch only).
 * - Supports safe Cloudflare Worker Cron execution via `processScheduledRfqQueue`.
 * - Uploads supplier quote attachments (PDF/JPEG/PNG/WebP, max 10MB) to Google Drive.
 */

import { toCamelCase } from '../../utils/transformers.js';
import { sanitizeString } from '../../core/validator.js';
import { validateSafeExternalUrl } from '../../core/security.js';
import { inspectFileBuffer } from '../../core/antivirus.js';
import { uploadToGoogleDrive, getOrCreateFolder } from '../../core/gdrive.js';
import { getWhatsAppConfig } from '../whatsapp/whatsapp.service.js';
import { sendEmail, isEmailGatewayConfigured } from '../email/email.service.js';
import { isDangerousFile } from '../documents/documents.routes.js';
import { classifySaudiPhone, validateExternalUrl } from './suppliers.utils.js';
import { buildRfqMessage } from './rfq.service.js';

export const RFQ_HOURLY_CAP = 5;
export const RFQ_DAILY_CAP = 15;
export const SAUDI_WORK_START_HOUR = 8;
export const SAUDI_WORK_END_HOUR = 20;
export const MIN_SPACING_MIN = 3;
export const MAX_SPACING_MIN = 5;

const AST_OFFSET_MS = 3 * 60 * 60 * 1000;
const MAX_QUOTE_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const ALLOWED_QUOTE_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp'
]);
const ALLOWED_QUOTE_EXTENSIONS = new Set(['pdf', 'jpg', 'jpeg', 'png', 'webp']);

/**
 * Creates a structured Error with an HTTP status code.
 * @param {number} status
 * @param {string} message
 * @returns {Error & { status: number }}
 */
function createHttpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

/**
 * Escapes HTML special characters for email body rendering.
 * @param {unknown} val
 * @returns {string}
 */
function escapeHtml(val) {
  return String(val ?? '').replace(/[&<>'"]/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[ch]));
}

/**
 * Checks whether a given date falls within Saudi working hours (08:00-20:00 AST / UTC+3).
 * Uses pure UTC+3 arithmetic without locale dependence.
 * @param {Date | string | number} [date=new Date()]
 * @returns {boolean}
 */
export function isSaudiWorkingHours(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return false;
  const astDate = new Date(d.getTime() + AST_OFFSET_MS);
  const hour = astDate.getUTCHours();
  return hour >= SAUDI_WORK_START_HOUR && hour < SAUDI_WORK_END_HOUR;
}

/**
 * Returns the given timestamp if inside Saudi working hours (08:00-20:00 AST),
 * otherwise returns the next 08:00 AST timestamp as a Date object.
 * @param {Date | string | number} [date=new Date()]
 * @returns {Date}
 */
export function nextSaudiWorkingWindowStart(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const base = Number.isNaN(d.getTime()) ? new Date() : d;
  const astDate = new Date(base.getTime() + AST_OFFSET_MS);
  const hour = astDate.getUTCHours();

  if (hour >= SAUDI_WORK_START_HOUR && hour < SAUDI_WORK_END_HOUR) {
    return new Date(base.getTime());
  }

  const year = astDate.getUTCFullYear();
  const month = astDate.getUTCMonth();
  const day = astDate.getUTCDate() + (hour >= SAUDI_WORK_END_HOUR ? 1 : 0);
  const nextStartUtcMs = Date.UTC(year, month, day, SAUDI_WORK_START_HOUR, 0, 0, 0) - AST_OFFSET_MS;
  return new Date(nextStartUtcMs);
}

/**
 * Computes the UTC Date representing 00:00:00.000 AST for the AST calendar day of `date`.
 * @param {Date} date
 * @returns {Date}
 */
function getAstCalendarDayStartUtc(date) {
  const astDate = new Date(date.getTime() + AST_OFFSET_MS);
  const dayStartUtcMs = Date.UTC(
    astDate.getUTCFullYear(),
    astDate.getUTCMonth(),
    astDate.getUTCDate(),
    0,
    0,
    0,
    0
  ) - AST_OFFSET_MS;
  return new Date(dayStartUtcMs);
}

/**
 * Generates a random spacing duration in milliseconds between MIN_SPACING_MIN and MAX_SPACING_MIN.
 * @returns {number}
 */
function randomSpacingMs() {
  const minSec = MIN_SPACING_MIN * 60;
  const maxSec = MAX_SPACING_MIN * 60;
  const sec = Math.floor(Math.random() * (maxSec - minSec + 1)) + minSec;
  return sec * 1000;
}

/**
 * Schedules direct RFQ dispatch for pending (or explicitly specified) recipients
 * with 3-5 minute randomized spacing starting at the next Saudi working window.
 * @param {object} supabase
 * @param {string} rfqId
 * @param {string[]} [recipientIds=[]]
 * @param {{ channel?: 'whatsapp' | 'email' | 'both', now?: Date | string | number }} [options={}]
 * @returns {Promise<{ queuedCount: number, nextSendAt: string | null, limits: { hourlyCap: number, dailyCap: number, workingHoursAst: string } }>}
 */
export async function scheduleDirectRfqDispatch(supabase, rfqId, recipientIds = [], options = {}) {
  if (!supabase) {
    throw createHttpError(503, 'قاعدة البيانات غير متاحة');
  }
  if (!rfqId || typeof rfqId !== 'string') {
    throw createHttpError(400, 'معرف طلب التسعير غير صالح');
  }

  const { data: rfq, error: rfqErr } = await supabase
    .from('supplier_rfqs')
    .select('*')
    .eq('id', rfqId)
    .maybeSingle();

  if (rfqErr) throw rfqErr;
  if (!rfq) {
    throw createHttpError(404, 'طلب التسعير غير موجود');
  }
  if (rfq.status !== 'open') {
    throw createHttpError(400, 'لا يمكن جدولة الإرسال إلا لطلب تسعير في حالة مفتوح');
  }

  const validChannels = ['whatsapp', 'email', 'both'];
  const requestedChannel = validChannels.includes(options.channel) ? options.channel : null;
  const effectiveChannel = requestedChannel || (validChannels.includes(rfq.channel) ? rfq.channel : 'whatsapp');
  const now = options.now ? new Date(options.now) : new Date();
  const safeNow = Number.isNaN(now.getTime()) ? new Date() : now;

  const rfqPatch = {
    dispatch_mode: 'direct_scheduled',
    updated_at: safeNow.toISOString()
  };
  if (requestedChannel) {
    rfqPatch.channel = requestedChannel;
  }

  const { error: rfqUpdateErr } = await supabase
    .from('supplier_rfqs')
    .update(rfqPatch)
    .eq('id', rfqId);

  if (rfqUpdateErr) throw rfqUpdateErr;

  const cleanIds = Array.isArray(recipientIds)
    ? Array.from(new Set(recipientIds.filter((id) => typeof id === 'string' && id.trim()).map((id) => id.trim())))
    : [];

  let recQuery = supabase
    .from('supplier_rfq_recipients')
    .select('id, status')
    .eq('rfq_id', rfqId);

  if (cleanIds.length > 0) {
    recQuery = recQuery.in('id', cleanIds).in('status', ['pending', 'skipped', 'failed']);
  } else {
    recQuery = recQuery.eq('status', 'pending');
  }

  const { data: targets, error: recErr } = await recQuery;
  if (recErr) throw recErr;

  const list = Array.isArray(targets) ? targets : [];
  const deliveryMethod = `direct_${effectiveChannel}`;
  let cursor = nextSaudiWorkingWindowStart(safeNow);
  let firstSendAt = null;
  let queuedCount = 0;

  for (let i = 0; i < list.length; i += 1) {
    const rec = list[i];
    if (i === 0) {
      cursor = nextSaudiWorkingWindowStart(cursor);
    } else {
      cursor = nextSaudiWorkingWindowStart(new Date(cursor.getTime() + randomSpacingMs()));
    }
    const scheduledIso = cursor.toISOString();

    const { error: updErr } = await supabase
      .from('supplier_rfq_recipients')
      .update({
        status: 'queued',
        delivery_method: deliveryMethod,
        scheduled_send_at: scheduledIso,
        error_reason: null
      })
      .eq('id', rec.id)
      .eq('rfq_id', rfqId);

    if (updErr) throw updErr;

    if (!firstSendAt) {
      firstSendAt = scheduledIso;
    }
    queuedCount += 1;
  }

  return {
    queuedCount,
    nextSendAt: firstSendAt,
    limits: {
      hourlyCap: RFQ_HOURLY_CAP,
      dailyCap: RFQ_DAILY_CAP,
      workingHoursAst: `${String(SAUDI_WORK_START_HOUR).padStart(2, '0')}:00-${String(SAUDI_WORK_END_HOUR).padStart(2, '0')}:00`
    }
  };
}

/**
 * Sends a single RFQ text message directly via Evolution API (or configured Webhook).
 * Completely isolated from `company.settings.whatsapp_queue` and internal alert caches.
 * @param {object} waConfig
 * @param {string} rawPhone
 * @param {string} messageText
 * @param {{ rfqId?: string, recipientId?: string }} [meta={}]
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
async function sendDirectWhatsAppRfq(waConfig, rawPhone, messageText, meta = {}) {
  if (!waConfig || !waConfig.enabled || !waConfig.serverUrl) {
    return { ok: false, error: 'whatsapp_not_configured' };
  }

  const urlCheck = validateSafeExternalUrl(waConfig.serverUrl);
  if (!urlCheck.ok) {
    return { ok: false, error: urlCheck.error || 'invalid_whatsapp_gateway_url' };
  }

  const classified = classifySaudiPhone(rawPhone);
  if (!classified.normalized || !classified.waEligible) {
    return { ok: false, error: 'invalid_supplier_phone' };
  }

  const cleanServerUrl = (urlCheck.cleanUrl || waConfig.serverUrl).replace(/\/+$/, '');
  const instance = waConfig.instanceName || 'darc-workspace';

  let targetEndpoint = `${cleanServerUrl}/message/sendText/${encodeURIComponent(instance)}`;
  let requestBody = {
    number: classified.normalized,
    text: messageText,
    options: {
      delay: 1200,
      presence: 'composing',
      linkPreview: false
    }
  };

  if (waConfig.provider === 'webhook') {
    targetEndpoint = cleanServerUrl;
    requestBody = {
      recipient: classified.normalized,
      message: messageText,
      type: 'supplier_rfq',
      payload: meta,
      timestamp: new Date().toISOString()
    };
  }

  const headers = {
    'Content-Type': 'application/json'
  };
  if (waConfig.apiKey) {
    const cleanKey = String(waConfig.apiKey).trim();
    headers.apikey = cleanKey;
    headers.Authorization = `Bearer ${cleanKey}`;
  }

  try {
    const res = await fetch(targetEndpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(requestBody),
      redirect: 'error',
      signal: AbortSignal.timeout(12000)
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      let reason = `http_${res.status}`;
      try {
        const parsed = JSON.parse(errText);
        const msg = parsed?.response?.message || parsed?.message || parsed?.error;
        if (Array.isArray(msg) && msg.length > 0) {
          reason = msg.join(', ');
        } else if (typeof msg === 'string' && msg.trim()) {
          reason = msg.trim();
        }
      } catch {
        if (errText.trim()) reason = errText.trim();
      }
      return { ok: false, error: String(reason).slice(0, 400) };
    }

    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err?.message || 'whatsapp_network_error').slice(0, 400) };
  }
}

/**
 * Builds a clean, zero-emoji RTL HTML email for a supplier RFQ.
 * @param {string} title
 * @param {string} supplierName
 * @param {string} messageText
 * @returns {string}
 */
function buildRfqEmailHtml(title, supplierName, messageText) {
  const safeBody = escapeHtml(messageText).replace(/\n/g, '<br>');
  return [
    '<!DOCTYPE html>',
    '<html dir="rtl" lang="ar">',
    '<head><meta charset="utf-8"><title>' + escapeHtml(title) + '</title></head>',
    '<body style="margin:0;padding:24px;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0f172a;direction:rtl;text-align:right;">',
    '<div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">',
    '<div style="background:#0f172a;padding:20px 24px;color:#ffffff;">',
    '<div style="font-size:11px;letter-spacing:1px;color:#94a3b8;text-transform:uppercase;">DARC DESIGN TEAM - RFQ</div>',
    '<h1 style="margin:6px 0 0;font-size:18px;font-weight:700;">' + escapeHtml(title) + '</h1>',
    '</div>',
    '<div style="padding:24px;font-size:14px;line-height:1.8;color:#1e293b;">',
    supplierName ? '<p style="margin:0 0 12px;font-weight:600;">السادة / ' + escapeHtml(supplierName) + '</p>' : '',
    '<div>' + safeBody + '</div>',
    '</div>',
    '<div style="background:#f1f5f9;padding:14px 24px;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;">',
    'طلب تسعير صادر عبر منصة DARC Design Team',
    '</div>',
    '</div>',
    '</body>',
    '</html>'
  ].join('');
}

/**
 * Sends an RFQ email to a supplier via the configured Resend gateway.
 * @param {object} env
 * @param {string} toEmail
 * @param {string} title
 * @param {string} supplierName
 * @param {string} messageText
 * @returns {Promise<{ ok: boolean, error?: string }>}
 */
async function sendDirectEmailRfq(env, toEmail, title, supplierName, messageText) {
  const email = String(toEmail || '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'invalid_supplier_email' };
  }
  if (!isEmailGatewayConfigured(env)) {
    return { ok: false, error: 'email_gateway_not_configured' };
  }

  const subject = `طلب تسعير: ${sanitizeString(String(title || 'طلب عرض سعر')).slice(0, 180)}`;
  const html = buildRfqEmailHtml(title || 'طلب تسعير', supplierName, messageText);
  const res = await sendEmail(env, {
    to: email,
    subject,
    html,
    text: messageText
  });

  if (!res?.success || res?.simulated) {
    return { ok: false, error: String(res?.error || 'email_send_failed').slice(0, 400) };
  }
  return { ok: true };
}

/**
 * Extracts a row count from a Supabase count query response (supports both count and array mocks).
 * @param {{ count?: number | null, data?: unknown[] | null }} res
 * @returns {number}
 */
function extractRowCount(res) {
  if (typeof res?.count === 'number' && Number.isFinite(res.count)) {
    return res.count;
  }
  if (Array.isArray(res?.data)) {
    return res.data.length;
  }
  return 0;
}

/**
 * Processes due scheduled RFQ dispatches safely inside Cloudflare Worker Cron `scheduled()`.
 * Enforces Saudi working hours (08:00-20:00 AST), hourly cap (5), and daily cap (15).
 * Never throws unhandled exceptions.
 * @param {object} supabase
 * @param {object} env
 * @param {{ now?: Date | string | number }} [options={}]
 * @returns {Promise<{ processed?: number, sent: number, failed?: number, remainingHourly?: number, remainingDaily?: number, skipped?: string }>}
 */
export async function processScheduledRfqQueue(supabase, env, options = {}) {
  const now = options.now ? new Date(options.now) : new Date();
  const safeNow = Number.isNaN(now.getTime()) ? new Date() : now;

  if (!isSaudiWorkingHours(safeNow)) {
    return { skipped: 'outside_working_hours', sent: 0 };
  }

  if (!supabase) {
    return {
      processed: 0,
      sent: 0,
      failed: 0,
      remainingHourly: RFQ_HOURLY_CAP,
      remainingDaily: RFQ_DAILY_CAP,
      skipped: 'no_database'
    };
  }

  try {
    const nowIso = safeNow.toISOString();
    const oneHourAgoIso = new Date(safeNow.getTime() - 60 * 60 * 1000).toISOString();
    const astDayStartIso = getAstCalendarDayStartUtc(safeNow).toISOString();

    const [hourlyRes, dailyRes] = await Promise.all([
      supabase
        .from('supplier_rfq_recipients')
        .select('id', { count: 'exact', head: true })
        .like('delivery_method', 'direct_%')
        .not('sent_at', 'is', null)
        .gte('sent_at', oneHourAgoIso),
      supabase
        .from('supplier_rfq_recipients')
        .select('id', { count: 'exact', head: true })
        .like('delivery_method', 'direct_%')
        .not('sent_at', 'is', null)
        .gte('sent_at', astDayStartIso)
    ]);

    const sentLastHour = extractRowCount(hourlyRes);
    const sentToday = extractRowCount(dailyRes);

    let remainingHourly = Math.max(0, RFQ_HOURLY_CAP - sentLastHour);
    let remainingDaily = Math.max(0, RFQ_DAILY_CAP - sentToday);
    const batchLimit = Math.min(remainingHourly, remainingDaily, RFQ_HOURLY_CAP);

    if (batchLimit <= 0) {
      return {
        processed: 0,
        sent: 0,
        failed: 0,
        remainingHourly,
        remainingDaily
      };
    }

    const { data: dueRecipients, error: dueErr } = await supabase
      .from('supplier_rfq_recipients')
      .select('*')
      .eq('status', 'queued')
      .like('delivery_method', 'direct_%')
      .lte('scheduled_send_at', nowIso)
      .order('scheduled_send_at', { ascending: true })
      .limit(batchLimit);

    if (dueErr || !Array.isArray(dueRecipients) || dueRecipients.length === 0) {
      return {
        processed: 0,
        sent: 0,
        failed: 0,
        remainingHourly,
        remainingDaily
      };
    }

    const rfqIds = Array.from(new Set(dueRecipients.map((r) => r.rfq_id).filter(Boolean)));
    const supplierIds = Array.from(new Set(dueRecipients.map((r) => r.supplier_id).filter(Boolean)));
    const needsWhatsApp = dueRecipients.some(
      (r) => r.delivery_method === 'direct_whatsapp' || r.delivery_method === 'direct_both'
    );

    const [rfqsRes, suppliersRes, waConfig] = await Promise.all([
      rfqIds.length > 0
        ? supabase.from('supplier_rfqs').select('*').in('id', rfqIds)
        : Promise.resolve({ data: [] }),
      supplierIds.length > 0
        ? supabase
            .from('suppliers')
            .select('id, name_ar, name_en, phone, phone_normalized, whatsapp, email')
            .in('id', supplierIds)
        : Promise.resolve({ data: [] }),
      needsWhatsApp ? getWhatsAppConfig(supabase) : Promise.resolve(null)
    ]);

    const rfqMap = new Map((rfqsRes?.data || []).map((r) => [r.id, r]));
    const supMap = new Map((suppliersRes?.data || []).map((s) => [s.id, s]));

    let processed = 0;
    let sent = 0;
    let failed = 0;

    for (const rec of dueRecipients) {
      processed += 1;
      try {
        const rfq = rfqMap.get(rec.rfq_id);
        const sup = supMap.get(rec.supplier_id);

        if (!rfq || rfq.status !== 'open') {
          await supabase
            .from('supplier_rfq_recipients')
            .update({
              status: 'failed',
              error_reason: rfq ? 'rfq_not_open' : 'rfq_not_found'
            })
            .eq('id', rec.id);
          failed += 1;
          continue;
        }

        if (!sup) {
          await supabase
            .from('supplier_rfq_recipients')
            .update({
              status: 'failed',
              error_reason: 'supplier_not_found'
            })
            .eq('id', rec.id);
          failed += 1;
          continue;
        }

        const supplierName = sup.name_ar || sup.name_en || '';
        const messageText = rfq.message_body && String(rfq.message_body).trim()
          ? String(rfq.message_body).trim()
          : buildRfqMessage({
              supplierName,
              title: rfq.title,
              query: rfq.search_query,
              items: Array.isArray(rfq.requested_items) ? rfq.requested_items : [],
              deliveryCity: rfq.delivery_city,
              deliveryScope: rfq.delivery_scope,
              siteLocationUrl: rfq.site_location_url,
              requiredBy: rfq.required_by
            });

        const method = String(rec.delivery_method || 'direct_whatsapp');
        const errors = [];
        let delivered = false;

        if (method === 'direct_whatsapp' || method === 'direct_both') {
          const phoneTarget = sup.whatsapp || sup.phone_normalized || sup.phone || '';
          const waRes = await sendDirectWhatsAppRfq(waConfig, phoneTarget, messageText, {
            rfqId: rfq.id,
            recipientId: rec.id
          });
          if (waRes.ok) {
            delivered = true;
          } else {
            errors.push(`whatsapp:${waRes.error || 'failed'}`);
          }
        }

        if (method === 'direct_email' || method === 'direct_both') {
          const emailRes = await sendDirectEmailRfq(env, sup.email, rfq.title, supplierName, messageText);
          if (emailRes.ok) {
            delivered = true;
          } else {
            errors.push(`email:${emailRes.error || 'failed'}`);
          }
        }

        if (delivered) {
          await supabase
            .from('supplier_rfq_recipients')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString(),
              error_reason: null
            })
            .eq('id', rec.id);
          sent += 1;
          remainingHourly = Math.max(0, remainingHourly - 1);
          remainingDaily = Math.max(0, remainingDaily - 1);
        } else {
          const reason = sanitizeString(errors.join('; ') || 'dispatch_failed').slice(0, 500);
          await supabase
            .from('supplier_rfq_recipients')
            .update({
              status: 'failed',
              error_reason: reason
            })
            .eq('id', rec.id);
          failed += 1;
        }
      } catch (itemErr) {
        const reason = sanitizeString(String(itemErr?.message || 'unexpected_dispatch_error')).slice(0, 500);
        try {
          await supabase
            .from('supplier_rfq_recipients')
            .update({
              status: 'failed',
              error_reason: reason
            })
            .eq('id', rec.id);
        } catch {
          // Swallow DB update error inside cron loop to guarantee no unhandled throws
        }
        failed += 1;
      }
    }

    return {
      processed,
      sent,
      failed,
      remainingHourly,
      remainingDaily
    };
  } catch (err) {
    console.warn('[RfqDispatch] processScheduledRfqQueue error:', err?.message || err);
    return {
      processed: 0,
      sent: 0,
      failed: 0,
      remainingHourly: 0,
      remainingDaily: 0
    };
  }
}

/**
 * Pauses or cancels all queued recipients for an RFQ by marking them `skipped`.
 * @param {object} supabase
 * @param {string} rfqId
 * @returns {Promise<{ pausedCount: number }>}
 */
export async function pauseOrCancelRfqQueue(supabase, rfqId) {
  if (!supabase) {
    throw createHttpError(503, 'قاعدة البيانات غير متاحة');
  }
  if (!rfqId || typeof rfqId !== 'string') {
    throw createHttpError(400, 'معرف طلب التسعير غير صالح');
  }

  const { data, error } = await supabase
    .from('supplier_rfq_recipients')
    .update({
      status: 'skipped',
      scheduled_send_at: null,
      error_reason: 'paused_by_user'
    })
    .eq('rfq_id', rfqId)
    .eq('status', 'queued')
    .select('id');

  if (error) throw error;

  return {
    pausedCount: Array.isArray(data) ? data.length : 0
  };
}

/**
 * Checks whether Google Drive credentials (OAuth2 Refresh Token or Service Account) exist in `env`.
 * @param {object} env
 * @returns {boolean}
 */
function isGoogleDriveConfigured(env) {
  if (!env || typeof env !== 'object') return false;
  const hasOAuth = Boolean(env.GDRIVE_REFRESH_TOKEN && env.GDRIVE_CLIENT_ID && env.GDRIVE_CLIENT_SECRET);
  const hasServiceAccount = Boolean(env.GDRIVE_CLIENT_EMAIL && env.GDRIVE_PRIVATE_KEY);
  return hasOAuth || hasServiceAccount;
}

/**
 * Computes byte length for ArrayBuffer, TypedArray, or Buffer.
 * @param {ArrayBuffer | Uint8Array} buf
 * @returns {number}
 */
function getBufferByteLength(buf) {
  if (!buf) return 0;
  if (typeof buf.byteLength === 'number') return buf.byteLength;
  if (typeof buf.length === 'number') return buf.length;
  return 0;
}

/**
 * Uploads a supplier quote attachment (PDF, JPEG, PNG, WebP; max 10MB) to Google Drive
 * and saves the resulting link to `supplier_rfq_recipients.quote_attachment_url`.
 * @param {object} env
 * @param {object} supabase
 * @param {{ rfqId: string, recipientId: string, fileBuffer: ArrayBuffer | Uint8Array, filename: string, mimeType: string }} params
 * @returns {Promise<{ recipient: object, attachmentUrl: string, driveFileId: string }>}
 */
export async function uploadQuoteAttachmentToDrive(
  env,
  supabase,
  { rfqId, recipientId, fileBuffer, filename, mimeType } = {}
) {
  if (!supabase) {
    throw createHttpError(503, 'قاعدة البيانات غير متاحة');
  }
  if (!rfqId || !recipientId) {
    throw createHttpError(400, 'معرف طلب التسعير والمستلم مطلوبان');
  }

  const normalizedMime = String(mimeType || '').split(';')[0].trim().toLowerCase();
  if (!ALLOWED_QUOTE_MIMES.has(normalizedMime)) {
    throw createHttpError(400, 'نوع الملف غير مسموح به. الأنواع المسموحة فقط: PDF, JPEG, PNG, WebP');
  }

  const rawName = String(filename || '').trim();
  if (!rawName || isDangerousFile(rawName, normalizedMime)) {
    throw createHttpError(400, 'اسم الملف غير صالح أو محظور أمنياً');
  }

  const ext = rawName.toLowerCase().split('.').pop();
  if (!ext || !ALLOWED_QUOTE_EXTENSIONS.has(ext)) {
    throw createHttpError(400, 'امتداد الملف غير مسموح به. الامتدادات المسموحة: pdf, jpg, jpeg, png, webp');
  }

  const byteLength = getBufferByteLength(fileBuffer);
  if (byteLength <= 0) {
    throw createHttpError(400, 'الملف المرفق فارغ');
  }
  if (byteLength > MAX_QUOTE_ATTACHMENT_BYTES) {
    throw createHttpError(413, 'حجم الملف يتجاوز الحد الأقصى المسموح به (10 ميجابايت)');
  }

  const malwareCheck = inspectFileBuffer(fileBuffer);
  if (malwareCheck.isMalware) {
    throw createHttpError(400, malwareCheck.reason || 'تم رفض الملف لأسباب أمنية');
  }

  if (!isGoogleDriveConfigured(env)) {
    throw createHttpError(503, 'خدمة Google Drive غير مهيأة حالياً');
  }

  const { data: recipientRow, error: recFetchErr } = await supabase
    .from('supplier_rfq_recipients')
    .select('*')
    .eq('id', recipientId)
    .eq('rfq_id', rfqId)
    .maybeSingle();

  if (recFetchErr) throw recFetchErr;
  if (!recipientRow) {
    throw createHttpError(404, 'المورد المستلم غير موجود ضمن طلب التسعير');
  }

  let targetFolderId = null;
  const rawRootId = String(env.GDRIVE_ROOT_FOLDER_ID || '').split('?')[0].trim();
  if (rawRootId) {
    try {
      targetFolderId = await getOrCreateFolder(env, 'Supplier Quotes', rawRootId);
    } catch {
      targetFolderId = rawRootId;
    }
  }

  const safeFilename = sanitizeString(rawName).slice(0, 180) || `quote_${recipientId}.${ext}`;
  let uploaded;
  try {
    uploaded = await uploadToGoogleDrive(env, fileBuffer, safeFilename, normalizedMime, targetFolderId);
  } catch (err) {
    if (String(err?.message || '').includes('GDRIVE credentials')) {
      throw createHttpError(503, 'خدمة Google Drive غير مهيأة حالياً');
    }
    throw createHttpError(502, `تعذر رفع الملف إلى Google Drive: ${err?.message || 'خطأ غير معروف'}`);
  }

  const driveFileId = uploaded?.id;
  const candidateUrl = uploaded?.webViewLink
    || (driveFileId ? `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/view` : '');

  const urlCheck = validateExternalUrl(candidateUrl);
  if (!urlCheck.ok || !urlCheck.cleanUrl) {
    throw createHttpError(502, 'رابط ملف Google Drive الناتج غير صالح');
  }

  const attachmentUrl = urlCheck.cleanUrl;

  const { data: updatedRecipient, error: updErr } = await supabase
    .from('supplier_rfq_recipients')
    .update({ quote_attachment_url: attachmentUrl })
    .eq('id', recipientId)
    .eq('rfq_id', rfqId)
    .select('*')
    .maybeSingle();

  if (updErr) throw updErr;

  return {
    recipient: toCamelCase(updatedRecipient || { ...recipientRow, quote_attachment_url: attachmentUrl }),
    attachmentUrl,
    driveFileId
  };
}
