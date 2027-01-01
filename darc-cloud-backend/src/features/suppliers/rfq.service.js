/**
 * RFQ & Supplier Matching Service.
 * - Matches suppliers by Saudi construction synonyms + Arabic normalization + optional Workers AI (8s timeout).
 * - Excludes blacklisted & CLOSED_PERMANENTLY suppliers by default; returns zeroMatchFallback when < 3 matches.
 * - Builds professional AR/EN RFQ messages with siteLocationUrl & items (zero emojis).
 * - Executes atomic RFQ award updating recipients, RFQ status, supplier_items, price history, and task_suppliers.
 */

import { toCamelCase } from '../../utils/transformers.js';
import { sanitizeString } from '../../core/validator.js';
import {
  normalizeArabicSearch,
  expandNeedKeywords,
  waUrl,
  computeLandedCost
} from './suppliers.utils.js';
import { SAUDI_OFFICIAL_DIRECTORIES } from './places.service.js';

const DELIVERY_SCOPE_LABELS = {
  ar: {
    ex_works: 'تسليم أرض المصنع / المستودع',
    delivered_site: 'توريد إلى موقع المشروع',
    delivered_offloaded: 'توريد وتنزيل في موقع المشروع'
  },
  en: {
    ex_works: 'Ex-Works (Factory / Warehouse Pickup)',
    delivered_site: 'Delivered to Project Site',
    delivered_offloaded: 'Delivered & Offloaded at Project Site'
  }
};

/**
 * Optionally expands query keywords using Cloudflare Workers AI with an 8-second timeout.
 * Fails silently and returns [] if AI binding is absent or times out.
 * @param {object} env
 * @param {string} query
 * @returns {Promise<string[]>}
 */
async function expandKeywordsWithAi(env, query) {
  if (!env?.AI || typeof env.AI.run !== 'function' || !query) return [];
  const safeQuery = sanitizeString(String(query)).slice(0, 160);
  if (!safeQuery) return [];

  let timer;
  try {
    const aiPromise = env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        {
          role: 'system',
          content: 'You are a Saudi construction procurement assistant. Return ONLY a comma-separated list of up to 8 short Arabic or English construction material/trade keywords related to the user request. No sentences.'
        },
        { role: 'user', content: safeQuery }
      ],
      max_tokens: 60
    });

    const timeoutPromise = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('AI_TIMEOUT')), 8000);
    });

    const result = await Promise.race([aiPromise, timeoutPromise]);
    const rawText = String(result?.response || '').slice(0, 300);
    return rawText
      .split(/[,،\n]+/)
      .map((s) => normalizeArabicSearch(sanitizeString(s)))
      .filter((s) => s.length >= 2 && s.length <= 40)
      .slice(0, 8);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Matches active suppliers for a procurement need using Saudi synonyms, Arabic normalization,
 * and optional Workers AI expansion. Excludes blacklisted and CLOSED_PERMANENTLY by default.
 * @param {object} supabase
 * @param {object} env
 * @param {{ query?: string, city?: string, csiDivision?: string, includeExcluded?: boolean }} params
 * @returns {Promise<object>}
 */
export async function matchSuppliersForNeed(supabase, env, params = {}) {
  const query = sanitizeString(String(params.query || '')).trim();
  const city = sanitizeString(String(params.city || '')).trim();
  const csiDivision = sanitizeString(String(params.csiDivision || '')).trim();
  const includeExcluded = Boolean(params.includeExcluded);

  const localKeywords = expandNeedKeywords(query);
  const aiKeywords = query ? await expandKeywordsWithAi(env, query) : [];
  const keywords = Array.from(new Set([...localKeywords, ...aiKeywords])).slice(0, 36);

  let supQuery = supabase
    .from('suppliers')
    .select('*')
    .is('deleted_at', null);

  if (!includeExcluded) {
    supQuery = supQuery
      .neq('approval_status', 'blacklisted')
      .neq('business_status', 'CLOSED_PERMANENTLY');
  }

  const [{ data: suppliers, error: supErr }, { data: items }] = await Promise.all([
    supQuery,
    supabase.from('supplier_items').select('*').is('deleted_at', null)
  ]);

  if (supErr) throw supErr;

  const itemsBySupplier = new Map();
  for (const item of items || []) {
    if (!itemsBySupplier.has(item.supplier_id)) {
      itemsBySupplier.set(item.supplier_id, []);
    }
    itemsBySupplier.get(item.supplier_id).push(item);
  }

  const normCity = normalizeArabicSearch(city);
  const scored = [];

  for (const sup of suppliers || []) {
    if (!includeExcluded && (sup.approval_status === 'blacklisted' || sup.business_status === 'CLOSED_PERMANENTLY')) {
      continue;
    }

    const supItems = itemsBySupplier.get(sup.id) || [];
    const supCsi = Array.isArray(sup.csi_divisions) ? sup.csi_divisions : [];
    const supTags = Array.isArray(sup.tags) ? sup.tags : [];
    const supCoverage = Array.isArray(sup.coverage_cities) ? sup.coverage_cities : [];

    if (csiDivision && !supCsi.includes(csiDivision) && !supItems.some((it) => it.csi_division === csiDivision)) {
      continue;
    }

    let score = 0;
    const matchedReasons = [];

    // City match / boost
    if (normCity) {
      const supCityNorm = normalizeArabicSearch(sup.city || '');
      const coversCity = supCoverage.some((c) => normalizeArabicSearch(c) === normCity);
      if (supCityNorm === normCity) {
        score += 20;
        matchedReasons.push('city_match');
      } else if (coversCity) {
        score += 12;
        matchedReasons.push('coverage_match');
      }
    }

    // Keyword matching against supplier profile + catalog items
    const searchableProfile = normalizeArabicSearch([
      sup.name_ar,
      sup.name_en,
      sup.notes,
      ...supTags,
      ...supCsi
    ].filter(Boolean).join(' '));

    const matchedItems = [];
    let keywordHits = 0;

    if (keywords.length > 0) {
      for (const kw of keywords) {
        if (searchableProfile.includes(kw)) {
          keywordHits += 1;
        }
      }

      for (const item of supItems) {
        const itemText = normalizeArabicSearch([item.name_ar, item.name_en, item.brand, item.sku].filter(Boolean).join(' '));
        if (keywords.some((kw) => itemText.includes(kw))) {
          matchedItems.push(toCamelCase(item));
          keywordHits += 2;
        }
      }

      if (keywordHits === 0) {
        continue;
      }
      score += Math.min(55, keywordHits * 10);
      if (matchedItems.length > 0) matchedReasons.push('catalog_item_match');
    } else {
      score += 20;
    }

    // Preference & rating bonuses
    if (sup.approval_status === 'preferred') {
      score += 15;
      matchedReasons.push('preferred_supplier');
    } else if (sup.approval_status === 'approved') {
      score += 8;
    } else if (sup.approval_status === 'probation') {
      score -= 5;
    }

    const internalRating = Number(sup.internal_rating) || 0;
    const googleRating = Number(sup.google_rating) || 0;
    score += Math.round(internalRating * 2 + googleRating);

    scored.push({
      ...toCamelCase(sup),
      matchScore: Math.max(0, Math.min(100, score)),
      matchedReasons,
      matchedItems: matchedItems.slice(0, 5)
    });
  }

  scored.sort((a, b) => b.matchScore - a.matchScore);

  const zeroMatchFallback = scored.length < 3
    ? {
        messageAr: 'النتائج أقل من 3 موردين — يمكنك البحث في خرائط Google Places أو الأدلة السعودية الرسمية.',
        messageEn: 'Fewer than 3 matching suppliers — try Google Places Discovery or Saudi official directories.',
        suggestedQuery: query || csiDivision || '',
        suggestedCity: city || 'الرياض',
        officialDirectories: SAUDI_OFFICIAL_DIRECTORIES
      }
    : null;

  return {
    matches: scored,
    keywords,
    totalEvaluated: (suppliers || []).length,
    zeroMatchFallback
  };
}

/**
 * Builds a professional Arabic or English RFQ message (zero emojis) with items and site location URL.
 * @param {object} opts
 * @returns {string}
 */
export function buildRfqMessage(opts = {}) {
  const lang = opts.lang === 'en' ? 'en' : 'ar';
  const supplierName = sanitizeString(String(opts.supplierName || '')).trim();
  const companyName = sanitizeString(String(opts.companyName || 'DARC Design Team')).trim();
  const query = sanitizeString(String(opts.query || opts.title || '')).trim();
  const deliveryCity = sanitizeString(String(opts.deliveryCity || '')).trim();
  const deliveryScope = DELIVERY_SCOPE_LABELS[lang][opts.deliveryScope] || DELIVERY_SCOPE_LABELS[lang].delivered_site;
  const siteLocationUrl = sanitizeString(String(opts.siteLocationUrl || '')).trim();
  const requiredBy = sanitizeString(String(opts.requiredBy || '')).trim();
  const notes = sanitizeString(String(opts.notes || '')).trim();
  const items = Array.isArray(opts.items) ? opts.items : [];

  const lines = [];

  if (lang === 'en') {
    lines.push(supplierName ? `Dear ${supplierName},` : 'Dear Supplier,');
    lines.push(`We (${companyName}) kindly request a quotation for the following requirement:`);
    if (query) lines.push(`Subject: ${query}`);
    if (items.length > 0) {
      lines.push('');
      lines.push('Requested Items:');
      items.forEach((it, idx) => {
        const name = sanitizeString(String(it.name || it.nameAr || '')).trim();
        const qty = it.qty !== undefined && it.qty !== null && it.qty !== '' ? ` | Qty: ${it.qty}` : '';
        const unit = it.unit ? ` ${sanitizeString(String(it.unit))}` : '';
        const itNote = it.notes ? ` (${sanitizeString(String(it.notes))})` : '';
        lines.push(`${idx + 1}. ${name}${qty}${unit}${itNote}`);
      });
    }
    lines.push('');
    if (deliveryCity) lines.push(`Delivery City: ${deliveryCity}`);
    lines.push(`Delivery Scope: ${deliveryScope}`);
    if (siteLocationUrl) lines.push(`Project Site Location: ${siteLocationUrl}`);
    if (requiredBy) lines.push(`Required By: ${requiredBy}`);
    if (notes) lines.push(`Notes: ${notes}`);
    lines.push('');
    lines.push('Please include unit price, VAT (15%) status, delivery fee, lead time, and quote validity.');
    lines.push(`Regards, ${companyName}`);
    return lines.join('\n');
  }

  lines.push(supplierName ? `السلام عليكم ورحمة الله وبركاته، السادة / ${supplierName}` : 'السلام عليكم ورحمة الله وبركاته،');
  lines.push(`نرجو منكم في (${companyName}) تزويدنا بعرض سعر للبنود التالية:`);
  if (query) lines.push(`الموضوع: ${query}`);
  if (items.length > 0) {
    lines.push('');
    lines.push('البنود المطلوبة:');
    items.forEach((it, idx) => {
      const name = sanitizeString(String(it.name || it.nameAr || '')).trim();
      const qty = it.qty !== undefined && it.qty !== null && it.qty !== '' ? ` - الكمية: ${it.qty}` : '';
      const unit = it.unit ? ` ${sanitizeString(String(it.unit))}` : '';
      const itNote = it.notes ? ` (${sanitizeString(String(it.notes))})` : '';
      lines.push(`${idx + 1}. ${name}${qty}${unit}${itNote}`);
    });
  }
  lines.push('');
  if (deliveryCity) lines.push(`مدينة التسليم: ${deliveryCity}`);
  lines.push(`نطاق التسليم: ${deliveryScope}`);
  if (siteLocationUrl) lines.push(`رابط موقع المشروع: ${siteLocationUrl}`);
  if (requiredBy) lines.push(`تاريخ التوريد المطلوب: ${requiredBy}`);
  if (notes) lines.push(`ملاحظات: ${notes}`);
  lines.push('');
  lines.push('نأمل توضيح: سعر الوحدة، شمول ضريبة القيمة المضافة (15%)، تكلفة التوصيل، مدة التوريد، وصلاحية العرض.');
  lines.push(`مع التحية، ${companyName}`);
  return lines.join('\n');
}

/**
 * Creates an RFQ and its pending recipients for the Guided Dispatch Queue,
 * returning ready-to-use `wa.me` and `mailto:` links for each supplier.
 * @param {object} supabase
 * @param {string} userId
 * @param {object} payload
 * @returns {Promise<{ rfq: object, recipients: Array<object> }>}
 */
export async function createRfq(supabase, userId, payload = {}) {
  const title = sanitizeString(String(payload.title || payload.query || 'طلب تسعير')).slice(0, 255);
  const searchQuery = sanitizeString(String(payload.searchQuery || payload.query || '')).slice(0, 255);
  const requestedItems = Array.isArray(payload.requestedItems || payload.items)
    ? (payload.requestedItems || payload.items).slice(0, 50).map((it) => ({
        name: sanitizeString(String(it?.name || it?.nameAr || '')).slice(0, 200),
        qty: it?.qty !== undefined && it?.qty !== null && it?.qty !== '' ? Number(it.qty) || 1 : 1,
        unit: sanitizeString(String(it?.unit || 'حبة')).slice(0, 50),
        notes: sanitizeString(String(it?.notes || '')).slice(0, 300)
      })).filter((it) => it.name)
    : [];

  const deliveryCity = sanitizeString(String(payload.deliveryCity || '')).slice(0, 100) || null;
  const deliveryScope = ['ex_works', 'delivered_site', 'delivered_offloaded'].includes(payload.deliveryScope)
    ? payload.deliveryScope
    : 'delivered_site';
  const siteLocationUrl = sanitizeString(String(payload.siteLocationUrl || '')).slice(0, 1000) || null;
  const requiredBy = payload.requiredBy && /^\d{4}-\d{2}-\d{2}$/.test(String(payload.requiredBy))
    ? String(payload.requiredBy)
    : null;
  const channel = ['whatsapp', 'email', 'both'].includes(payload.channel) ? payload.channel : 'whatsapp';
  const dispatchMode = payload.dispatchMode === 'direct_scheduled' ? 'direct_scheduled' : 'guided';
  const projectId = payload.projectId || payload.project_id || null;
  const taskId = payload.taskId || payload.task_id || null;
  const lang = payload.lang === 'en' ? 'en' : 'ar';

  const messageBody = payload.messageBody && String(payload.messageBody).trim()
    ? sanitizeString(String(payload.messageBody)).slice(0, 4000)
    : buildRfqMessage({
        title,
        query: searchQuery,
        items: requestedItems,
        deliveryCity,
        deliveryScope,
        siteLocationUrl,
        requiredBy,
        notes: payload.notes,
        companyName: payload.companyName,
        lang
      });

  const supplierIds = Array.from(new Set(
    (Array.isArray(payload.supplierIds) ? payload.supplierIds : []).filter((id) => typeof id === 'string' && id.trim())
  ));

  const { data: rfqRow, error: rfqErr } = await supabase
    .from('supplier_rfqs')
    .insert([{
      title,
      search_query: searchQuery || null,
      requested_items: requestedItems,
      message_body: messageBody,
      delivery_city: deliveryCity,
      delivery_scope: deliveryScope,
      site_location_url: siteLocationUrl,
      required_by: requiredBy,
      channel,
      dispatch_mode: dispatchMode,
      project_id: projectId,
      task_id: taskId,
      status: 'open',
      created_by: userId
    }])
    .select('*')
    .maybeSingle();

  if (rfqErr) throw rfqErr;

  let recipientsOut = [];
  if (supplierIds.length > 0) {
    const { data: supRows } = await supabase
      .from('suppliers')
      .select('id, name_ar, name_en, phone, phone_normalized, whatsapp, email, city')
      .in('id', supplierIds)
      .is('deleted_at', null);

    const supMap = new Map((supRows || []).map((s) => [s.id, s]));
    const recipientInserts = supplierIds
      .filter((sid) => supMap.has(sid))
      .map((sid) => ({
        rfq_id: rfqRow.id,
        supplier_id: sid,
        delivery_method: channel === 'email' ? 'email' : 'wa_link',
        status: 'pending'
      }));

    if (recipientInserts.length > 0) {
      const { data: insertedRecs, error: recErr } = await supabase
        .from('supplier_rfq_recipients')
        .insert(recipientInserts)
        .select('*');

      if (recErr) throw recErr;

      recipientsOut = (insertedRecs || []).map((rec) => {
        const sup = supMap.get(rec.supplier_id);
        const personalizedMsg = buildRfqMessage({
          supplierName: lang === 'en' ? (sup?.name_en || sup?.name_ar) : sup?.name_ar,
          title,
          query: searchQuery,
          items: requestedItems,
          deliveryCity,
          deliveryScope,
          siteLocationUrl,
          requiredBy,
          notes: payload.notes,
          companyName: payload.companyName,
          lang
        });
        const phoneTarget = sup?.whatsapp || sup?.phone_normalized || sup?.phone || '';
        const waLink = waUrl(phoneTarget, personalizedMsg);
        const mailtoLink = sup?.email
          ? `mailto:${encodeURIComponent(sup.email)}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(personalizedMsg)}`
          : null;

        return {
          ...toCamelCase(rec),
          supplierNameAr: sup?.name_ar || '',
          supplierNameEn: sup?.name_en || '',
          supplierCity: sup?.city || '',
          supplierPhone: sup?.phone || null,
          supplierEmail: sup?.email || null,
          waLink,
          mailtoLink,
          personalizedMessage: personalizedMsg
        };
      });
    }
  }

  return {
    rfq: toCamelCase(rfqRow),
    recipients: recipientsOut
  };
}

/**
 * Updates an RFQ recipient status/quote reply, or performs an atomic award:
 * 1. Marks winner `awarded` and other recipients `not_awarded`.
 * 2. Updates `supplier_rfqs.status = 'awarded'`.
 * 3. Upserts `supplier_items` and records `supplier_price_history`.
 * 4. Updates/creates `task_suppliers` if the RFQ is linked to a task.
 * @param {object} supabase
 * @param {string} userId
 * @param {string} rfqId
 * @param {string} recipientId
 * @param {object} body
 * @returns {Promise<{ rfq: object, recipient: object, awarded: boolean, error?: string, status?: number }>}
 */
export async function updateRecipientAndAward(supabase, userId, rfqId, recipientId, body = {}) {
  const [{ data: rfq, error: rfqErr }, { data: recipient, error: recErr }] = await Promise.all([
    supabase.from('supplier_rfqs').select('*').eq('id', rfqId).maybeSingle(),
    supabase.from('supplier_rfq_recipients').select('*').eq('id', recipientId).eq('rfq_id', rfqId).maybeSingle()
  ]);

  if (rfqErr) throw rfqErr;
  if (recErr) throw recErr;
  if (!rfq) return { error: 'طلب التسعير غير موجود', status: 404, awarded: false };
  if (!recipient) return { error: 'المورد المستلم غير موجود ضمن طلب التسعير', status: 404, awarded: false };

  const now = new Date().toISOString();
  const isAward = body.action === 'award' || body.status === 'awarded';
  const patch = {};

  if (body.repliedPrice !== undefined && body.repliedPrice !== null && body.repliedPrice !== '') {
    const num = Number(body.repliedPrice);
    if (!Number.isFinite(num) || num < 0) {
      return { error: 'السعر المُدخل غير صالح', status: 400, awarded: false };
    }
    patch.replied_price = num;
    patch.replied_at = now;
  }
  if (body.repliedVatIncluded !== undefined) {
    patch.replied_vat_included = Boolean(body.repliedVatIncluded);
  }
  if (body.deliveryFee !== undefined && body.deliveryFee !== null && body.deliveryFee !== '') {
    const fee = Number(body.deliveryFee);
    if (!Number.isFinite(fee) || fee < 0) {
      return { error: 'تكلفة التوصيل غير صالحة', status: 400, awarded: false };
    }
    patch.delivery_fee = fee;
  }
  if (body.deliveryScope && ['ex_works', 'delivered_site', 'delivered_offloaded'].includes(body.deliveryScope)) {
    patch.delivery_scope = body.deliveryScope;
  }
  if (body.leadTimeDays !== undefined && body.leadTimeDays !== null && body.leadTimeDays !== '') {
    const days = parseInt(String(body.leadTimeDays), 10);
    if (Number.isFinite(days) && days >= 0) patch.lead_time_days = days;
  }
  if (body.validUntil !== undefined) {
    patch.valid_until = (body.validUntil && /^\d{4}-\d{2}-\d{2}$/.test(String(body.validUntil)))
      ? String(body.validUntil)
      : null;
  }
  if (Array.isArray(body.quotedItems)) {
    patch.quoted_items = body.quotedItems;
  }
  if (body.quoteAttachmentUrl !== undefined) {
    patch.quote_attachment_url = body.quoteAttachmentUrl ? sanitizeString(String(body.quoteAttachmentUrl)).slice(0, 1000) : null;
  }
  if (body.notes !== undefined) {
    patch.notes = sanitizeString(String(body.notes || '')).slice(0, 2000);
  }
  if (body.errorReason !== undefined) {
    patch.error_reason = sanitizeString(String(body.errorReason || '')).slice(0, 500);
  }

  if (isAward) {
    patch.status = 'awarded';
  } else if (body.status && ['pending', 'queued', 'sent', 'replied', 'not_awarded', 'skipped', 'failed'].includes(body.status)) {
    patch.status = body.status;
    if (body.status === 'sent' && !recipient.sent_at) {
      patch.sent_at = now;
    }
    if (body.status === 'replied' && !recipient.replied_at) {
      patch.replied_at = now;
    }
  } else if (patch.replied_price !== undefined && recipient.status !== 'awarded') {
    patch.status = 'replied';
  }

  const { data: updatedRecipient, error: updErr } = await supabase
    .from('supplier_rfq_recipients')
    .update(patch)
    .eq('id', recipientId)
    .eq('rfq_id', rfqId)
    .select('*')
    .maybeSingle();

  if (updErr) throw updErr;

  let updatedRfq = rfq;

  if (isAward) {
    // 1. Mark other recipients not_awarded
    await supabase
      .from('supplier_rfq_recipients')
      .update({ status: 'not_awarded' })
      .eq('rfq_id', rfqId)
      .neq('id', recipientId);

    // 2. Mark RFQ awarded
    const { data: rfqAfter } = await supabase
      .from('supplier_rfqs')
      .update({ status: 'awarded', updated_at: now })
      .eq('id', rfqId)
      .select('*')
      .maybeSingle();
    if (rfqAfter) updatedRfq = rfqAfter;

    // 3. Upsert supplier_items + insert supplier_price_history
    const finalPrice = updatedRecipient?.replied_price ?? recipient.replied_price ?? null;
    if (finalPrice !== null && Number.isFinite(Number(finalPrice))) {
      const reqItems = Array.isArray(rfq.requested_items) ? rfq.requested_items : [];
      const firstItem = reqItems[0] || {};
      const itemNameAr = sanitizeString(String(body.itemNameAr || firstItem.name || rfq.title || 'صنف مورد')).slice(0, 200);
      const itemUnit = sanitizeString(String(body.unit || firstItem.unit || 'حبة')).slice(0, 50);
      const vatIncluded = Boolean(updatedRecipient?.replied_vat_included ?? recipient.replied_vat_included);

      const { data: existingItem } = await supabase
        .from('supplier_items')
        .select('id')
        .eq('supplier_id', recipient.supplier_id)
        .eq('name_ar', itemNameAr)
        .is('deleted_at', null)
        .maybeSingle();

      let savedItemId = existingItem?.id || null;
      if (savedItemId) {
        await supabase
          .from('supplier_items')
          .update({
            unit: itemUnit,
            unit_price: Number(finalPrice),
            vat_included: vatIncluded,
            delivery_fee: Number(updatedRecipient?.delivery_fee || 0),
            delivery_scope: updatedRecipient?.delivery_scope || rfq.delivery_scope || 'delivered_site',
            lead_time_days: updatedRecipient?.lead_time_days ?? null,
            valid_until: updatedRecipient?.valid_until ?? null,
            source_type: 'rfq_award',
            price_updated_at: now,
            updated_at: now
          })
          .eq('id', savedItemId);
      } else {
        const { data: insertedItem } = await supabase
          .from('supplier_items')
          .insert([{
            supplier_id: recipient.supplier_id,
            name_ar: itemNameAr,
            unit: itemUnit,
            unit_price: Number(finalPrice),
            currency: 'SAR',
            vat_included: vatIncluded,
            vat_rate: 15,
            delivery_fee: Number(updatedRecipient?.delivery_fee || 0),
            delivery_scope: updatedRecipient?.delivery_scope || rfq.delivery_scope || 'delivered_site',
            lead_time_days: updatedRecipient?.lead_time_days ?? null,
            valid_until: updatedRecipient?.valid_until ?? null,
            source_type: 'rfq_award',
            price_updated_at: now
          }])
          .select('id')
          .maybeSingle();
        savedItemId = insertedItem?.id || null;
      }

      if (savedItemId) {
        await supabase.from('supplier_price_history').insert([{
          item_id: savedItemId,
          supplier_id: recipient.supplier_id,
          unit_price: Number(finalPrice),
          currency: 'SAR',
          vat_included: vatIncluded,
          vat_rate: 15,
          source_rfq_id: rfqId,
          recorded_by: userId,
          note: `ترسية طلب تسعير: ${rfq.title}`
        }]);
      }
    }

    // 4. Update or insert task_suppliers if linked to a task
    if (rfq.task_id) {
      const { data: existingLink } = await supabase
        .from('task_suppliers')
        .select('id')
        .eq('task_id', rfq.task_id)
        .eq('supplier_id', recipient.supplier_id)
        .maybeSingle();

      const linkPayload = {
        status: 'awarded',
        quoted_amount: finalPrice !== null ? Number(finalPrice) : null,
        vat_included: Boolean(updatedRecipient?.replied_vat_included ?? recipient.replied_vat_included),
        rfq_id: rfqId,
        updated_at: now
      };

      if (existingLink?.id) {
        await supabase.from('task_suppliers').update(linkPayload).eq('id', existingLink.id);
      } else {
        await supabase.from('task_suppliers').insert([{
          task_id: rfq.task_id,
          supplier_id: recipient.supplier_id,
          currency: 'SAR',
          linked_by: userId,
          ...linkPayload
        }]);
      }
    }
  }

  const landed = updatedRecipient?.replied_price != null
    ? computeLandedCost({
        unitPrice: Number(updatedRecipient.replied_price),
        vatIncluded: Boolean(updatedRecipient.replied_vat_included),
        deliveryFee: Number(updatedRecipient.delivery_fee || 0)
      })
    : null;

  return {
    rfq: toCamelCase(updatedRfq),
    recipient: {
      ...toCamelCase(updatedRecipient),
      ...(landed ? { landedCost: landed } : {})
    },
    awarded: isAward
  };
}
