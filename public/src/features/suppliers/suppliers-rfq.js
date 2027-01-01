import { state } from '../../core/state.js';
import { can, choose, esc, icon, isAdmin, sanitizeForSpreadsheet } from '../../core/utils.js';
import { modalShell } from '../../shared/ui.js';
import {
  DELIVERY_SCOPES,
  SAUDI_CITIES,
  SAUDI_UNITS,
  buildWaHref,
  computeDisplayPrice,
  formatMoney,
  labelFor,
  ltrNum,
  safeExternalHref
} from './suppliers-catalog.js';

const RFQ_STATUS_META = [
  { value: 'open', ar: 'مفتوح', en: 'Open', badge: 'badge-blue' },
  { value: 'awarded', ar: 'تمت الترسية', en: 'Awarded', badge: 'badge-teal' },
  { value: 'closed', ar: 'مغلق', en: 'Closed', badge: 'badge-neutral' },
  { value: 'cancelled', ar: 'ملغي', en: 'Cancelled', badge: 'badge-red' }
];

const RECIPIENT_STATUS_META = [
  { value: 'pending', ar: 'بانتظار الإرسال', en: 'Pending', badge: 'badge-neutral' },
  { value: 'queued', ar: 'في الطابور', en: 'Queued', badge: 'badge-neutral' },
  { value: 'sent', ar: 'تم الإرسال', en: 'Sent', badge: 'badge-blue' },
  { value: 'replied', ar: 'تم الرد', en: 'Replied', badge: 'badge-amber' },
  { value: 'awarded', ar: 'مُرسى عليه', en: 'Awarded', badge: 'badge-teal' },
  { value: 'not_awarded', ar: 'لم يُرسَ عليه', en: 'Not Awarded', badge: 'badge-neutral' },
  { value: 'skipped', ar: 'تم التخطي', en: 'Skipped', badge: 'badge-neutral' },
  { value: 'failed', ar: 'فشل', en: 'Failed', badge: 'badge-red' }
];

function metaLabel(list, value) {
  const found = list.find((m) => m.value === value);
  return found ? choose(found.ar, found.en) : (value || '—');
}

function metaBadge(list, value) {
  const found = list.find((m) => m.value === value);
  return found?.badge || 'badge-neutral';
}

function formatScheduledTime(iso) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return String(iso);
  try {
    return new Date(ts).toLocaleString('en-GB', {
      timeZone: 'Asia/Riyadh',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }) + ' AST';
  } catch (_) {
    return String(iso).slice(0, 16).replace('T', ' ');
  }
}

function computeRecipientLanded(rec) {
  const price = Number(rec?.repliedPrice);
  if (!Number.isFinite(price) || price <= 0) return null;
  const net = computeDisplayPrice(price, Boolean(rec.repliedVatIncluded), 15, false);
  const gross = computeDisplayPrice(price, Boolean(rec.repliedVatIncluded), 15, true);
  const deliveryFee = Number(rec.deliveryFee || 0);
  const landed = Math.round((gross + (Number.isFinite(deliveryFee) ? deliveryFee : 0)) * 100) / 100;
  return { net, gross, deliveryFee, landed };
}

function projectLabel(projectId) {
  if (!projectId) return '';
  const proj = (state.data?.projects || []).find((p) => p.id === projectId);
  if (!proj) return `${choose('مشروع', 'Project')} (${choose('في سلة المحذوفات', 'In Trash')})`;
  const name = choose(proj.nameAr || proj.name, proj.nameEn || proj.name);
  if (proj.deletedAt || proj.deleted_at) return `${name} (${choose('في سلة المحذوفات', 'In Trash')})`;
  return name;
}

function taskLabel(taskId) {
  if (!taskId) return '';
  const task = (state.data?.tasks || []).find((t) => t.id === taskId);
  if (!task) return `${choose('مهمة', 'Task')} (${choose('في سلة المحذوفات', 'In Trash')})`;
  const title = choose(task.titleAr || task.title, task.titleEn || task.title);
  if (task.deletedAt || task.deleted_at) return `${title} (${choose('في سلة المحذوفات', 'In Trash')})`;
  return title;
}

export function exportBidTabulationCsv(rfq, suppliersById) {
  if (!rfq) return;
  const recipients = Array.isArray(rfq.recipients) ? rfq.recipients : [];
  const headers = [
    choose('المورد', 'Supplier'),
    choose('الحالة', 'Status'),
    choose('السعر المقتبس (SAR)', 'Quoted Price (SAR)'),
    choose('شامل الضريبة؟', 'VAT Included'),
    choose('الصافي قبل الضريبة', 'Net Excl. VAT'),
    choose('الإجمالي مع الضريبة 15%', 'Gross Incl. 15% VAT'),
    choose('رسوم التوصيل', 'Delivery Fee'),
    choose('التكلفة الواصلة الإجمالية', 'Total Landed Cost'),
    choose('مدة التوريد (أيام)', 'Lead Time (Days)'),
    choose('صلاحية العرض', 'Valid Until'),
    choose('ملاحظات', 'Notes')
  ];

  const csvCell = (val) => {
    const safe = sanitizeForSpreadsheet(val === null || val === undefined ? '' : String(val));
    return `"${safe.replace(/"/g, '""')}"`;
  };

  const rows = recipients.map((rec) => {
    const sup = suppliersById.get(rec.supplierId) || rec.supplier;
    const fallbackAr = rec.supplierNameAr || choose('مورد محذوف', 'Deleted Supplier');
    const fallbackEn = rec.supplierNameEn || fallbackAr;
    const supName = sup ? choose(sup.nameAr, sup.nameEn || sup.nameAr) : choose(fallbackAr, fallbackEn);
    const calc = computeRecipientLanded(rec);
    return [
      supName,
      metaLabel(RECIPIENT_STATUS_META, rec.status),
      rec.repliedPrice ?? '',
      rec.repliedVatIncluded ? choose('نعم', 'Yes') : choose('لا', 'No'),
      calc ? calc.net.toFixed(2) : '',
      calc ? calc.gross.toFixed(2) : '',
      rec.deliveryFee ?? 0,
      calc ? calc.landed.toFixed(2) : '',
      rec.leadTimeDays ?? '',
      rec.validUntil ? String(rec.validUntil).slice(0, 10) : '',
      rec.notes || ''
    ].map(csvCell).join(',');
  });

  const csv = `\uFEFF${headers.map(csvCell).join(',')}\n${rows.join('\n')}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bid-tabulation-${rfq.id || 'rfq'}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderGuidedQueue(rfq, recipients, suppliersById, uiState) {
  const pending = recipients.filter((r) => r.status === 'pending' || r.status === 'queued');
  if (!pending.length) {
    return `
      <div class="sup-queue-card sup-no-print">
        <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--green);">
          ${icon('check', 16)}
          <span>${choose('تم استكمال طابور الإرسال لجميع الموردين في هذا الطلب.', 'All suppliers in this RFQ dispatch queue have been processed.')}</span>
        </div>
      </div>
    `;
  }

  const idx = Math.min(uiState.rfqQueueIndex || 0, pending.length - 1);
  const current = pending[idx];
  const sup = suppliersById.get(current.supplierId) || current.supplier || {};
  const supNameAr = sup.nameAr || current.supplierNameAr || sup.nameEn || current.supplierNameEn || choose('مورد', 'Supplier');
  const supNameEn = sup.nameEn || current.supplierNameEn || supNameAr;
  const supPhone = sup.whatsapp || sup.phone || current.supplierPhone || '';
  const supEmail = sup.email || current.supplierEmail || '';
  const msgText = current.personalizedMessage || rfq.messageBody || '';
  const waHref = safeExternalHref(current.waLink || current.waUrl) || buildWaHref(supPhone, msgText);
  const mailHref = (typeof current.mailtoLink === 'string' && current.mailtoLink.startsWith('mailto:'))
    ? current.mailtoLink
    : (supEmail ? `mailto:${encodeURIComponent(supEmail)}?subject=${encodeURIComponent(rfq.title || 'RFQ')}&body=${encodeURIComponent(msgText)}` : '');
  const canSend = can('send_rfq');

  return `
    <div class="sup-queue-card sup-no-print">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--teal);">
            ${choose('طابور الإرسال المتتابع', 'Guided Dispatch Queue')} (${ltrNum(`${idx + 1} / ${pending.length}`)})
          </div>
          <div style="font-size:14px;font-weight:800;color:var(--ink);margin-top:2px;">
            ${esc(choose(supNameAr, supNameEn))}
            ${supPhone ? ` — ${ltrNum(supPhone)}` : ''}
          </div>
        </div>
        ${pending.length > 1 ? `
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-queue-next">
            <span>${choose('المورد التالي', 'Next Supplier')}</span> ${icon('arrow', 13)}
          </button>
        ` : ''}
      </div>

      <div class="sup-rfq-message-box">${esc(msgText)}</div>

      <div class="sup-queue-actions">
        ${waHref ? `
          <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">
            ${icon('message', 13)} <span>${choose('فتح واتساب', 'Open WhatsApp')}</span>
          </a>
        ` : ''}
        ${mailHref ? `
          <a href="${esc(mailHref)}" class="btn btn-soft btn-xs">
            ${icon('mail', 13)} <span>${choose('فتح البريد', 'Open Email')}</span>
          </a>
        ` : ''}
        <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-copy-msg" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(current.id)}">
          ${icon('copy', 13)} <span>${choose('نسخ الرسالة', 'Copy Message')}</span>
        </button>
        ${canSend ? `
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-mark-sent" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(current.id)}">
            ${icon('check', 13)} <span>${choose('تأكيد الإرسال', 'Mark Sent')}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-skip" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(current.id)}">
            <span>${choose('تخطي', 'Skip')}</span>
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

function renderRfqDetail(rfq, suppliersById, uiState) {
  if (!rfq) {
    return `
      <div class="sup-empty">
        ${icon('fileText', 28)}
        <h3>${choose('اختر طلب تسعير لعرض التفاصيل', 'Select an RFQ to view details')}</h3>
        <p>${choose('يمكنك متابعة طابور الإرسال ومقارنة عروض الأسعار وترسية الطلب على المورد الأنسب.', 'Track the dispatch queue, compare quotes side-by-side, and award the winning vendor.')}</p>
      </div>
    `;
  }

  const recipients = Array.isArray(rfq.recipients) ? rfq.recipients : [];
  const items = Array.isArray(rfq.requestedItems) ? rfq.requestedItems : [];
  const canSend = can('send_rfq') || isAdmin();
  const canManage = can('manage_suppliers') || isAdmin();
  const companyName = choose(state.data?.company?.nameAr || 'DARC Design Team', state.data?.company?.nameEn || 'DARC Design Team');
  const queuedRecipients = recipients.filter((r) => r.status === 'queued');
  const pendingRecipients = recipients.filter((r) => r.status === 'pending');
  const nextScheduledAt = queuedRecipients
    .map((r) => r.scheduledSendAt || r.nextSendAt || r.sendAt || '')
    .filter(Boolean)
    .sort()[0] || '';

  let lowestLanded = Infinity;
  for (const rec of recipients) {
    const calc = computeRecipientLanded(rec);
    if (calc && calc.landed < lowestLanded) {
      lowestLanded = calc.landed;
    }
  }

  return `
    <div class="sup-rfq-detail">
      <div class="sup-print-header">
        <div>
          <strong style="font-size:16px;">${esc(companyName)}</strong>
          <div style="font-size:12px;color:#475e62;">${choose('جدول تفريغ ومقارنة عروض الأسعار (Bid Tabulation)', 'Bid Tabulation & Price Comparison')}</div>
        </div>
        <div style="text-align:end;font-size:11px;">
          <div>${esc(rfq.title || '')}</div>
          <div>${ltrNum(new Date().toISOString().slice(0, 10))}</div>
        </div>
      </div>

      <div class="sup-header">
        <div class="sup-header-copy">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h3 class="panel-title">${esc(rfq.title || '')}</h3>
            <span class="badge ${esc(metaBadge(RFQ_STATUS_META, rfq.status))}">${esc(metaLabel(RFQ_STATUS_META, rfq.status))}</span>
          </div>
          <div class="sup-card-sub">
            ${rfq.deliveryCity ? `<span>${esc(rfq.deliveryCity)}</span>` : ''}
            ${rfq.deliveryScope ? `<span>• ${esc(labelFor(DELIVERY_SCOPES, rfq.deliveryScope))}</span>` : ''}
            ${rfq.requiredBy ? `<span>• ${choose('مطلوب بحلول:', 'Required by:')} ${ltrNum(String(rfq.requiredBy).slice(0, 10))}</span>` : ''}
          </div>
          ${(rfq.projectId || rfq.taskId) ? `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              ${rfq.projectId ? `<span class="badge badge-neutral">${icon('building', 11)} ${esc(projectLabel(rfq.projectId))}</span>` : ''}
              ${rfq.taskId ? `<span class="badge badge-neutral">${icon('checklist', 11)} ${esc(taskLabel(rfq.taskId))}</span>` : ''}
            </div>
          ` : ''}
        </div>

        <div class="sup-header-actions sup-no-print">
          ${rfq.status === 'open' && canSend ? `
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-dispatch-direct" data-rfq-id="${esc(rfq.id)}" data-channel="${esc(rfq.channel || 'whatsapp')}" ${pendingRecipients.length === 0 ? 'disabled' : ''}>
              ${icon('clock', 13)} <span>${choose('جدولة إرسال مباشر (Cron)', 'Scheduled Direct Dispatch')}</span>
            </button>
          ` : ''}
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-print">
            ${icon('printer', 13)} <span>${choose('طباعة التفريغ', 'Print')}</span>
          </button>
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-csv" data-rfq-id="${esc(rfq.id)}">
            ${icon('download', 13)} <span>${choose('تصدير CSV', 'Export CSV')}</span>
          </button>
        </div>
      </div>

      ${rfq.status === 'open' && canSend ? `
        <div class="sup-cron-dispatch-bar sup-no-print">
          <div class="sup-cron-dispatch-info">
            <div class="sup-helper-note">
              ${icon('clock', 13)}
              <span>${choose('الإرسال المباشر المجدول: تباعد 3–5 دقائق بين الرسائل، بحد أقصى 5 رسائل/ساعة و 15 رسالة/يوم خلال ساعات العمل السعودية (8 ص – 8 م AST).', 'Scheduled Direct Dispatch: 3–5 min spacing, max 5/hr & 15/day during Saudi working hours (8am–8pm AST).')}</span>
            </div>
            ${queuedRecipients.length ? `
              <div class="sup-queued-summary">
                <span class="badge badge-blue">
                  ${icon('clock', 12)}
                  <span>${choose('في طابور الإرسال المجدول:', 'Queued for dispatch:')} ${ltrNum(queuedRecipients.length)}</span>
                </span>
                ${nextScheduledAt ? `
                  <span class="sup-queued-time">
                    ${choose('الإرسال القادم:', 'Next send:')} <span dir="ltr" class="sup-ltr-num">${esc(formatScheduledTime(nextScheduledAt))}</span>
                  </span>
                ` : ''}
              </div>
            ` : ''}
          </div>
          ${queuedRecipients.length ? `
            <button type="button" class="btn btn-danger btn-xs" data-action="sup-pause-rfq-queue" data-rfq-id="${esc(rfq.id)}">
              ${icon('alert', 13)} <span>${choose('إيقاف الإرسال المتبقي', 'Pause Remaining Queue')}</span>
            </button>
          ` : ''}
        </div>
      ` : ''}

      ${items.length ? `
        <div class="sup-drawer-section">
          <h4 class="sup-drawer-section-title"><span>${choose('البنود المطلوبة', 'Requested Items')} (${ltrNum(items.length)})</span></h4>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${items.map((it, i) => `
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;">
                <span><strong>${ltrNum(i + 1)}.</strong> ${esc(it.name || '')}${it.notes ? ` — <span style="color:var(--muted);">${esc(it.notes)}</span>` : ''}</span>
                <span class="sup-tag">${ltrNum(it.qty || 1)} ${esc(it.unit || 'حبة')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${rfq.status === 'open' ? renderGuidedQueue(rfq, recipients, suppliersById, uiState) : ''}

      <div>
        <h4 class="panel-title" style="font-size:14px;margin-bottom:10px;">${choose('جدول تفريغ ومقارنة الأسعار (Bid Tabulation)', 'Bid Tabulation')}</h4>
        <div class="sup-table-wrap">
          <table class="sup-table">
            <thead>
              <tr>
                <th>${choose('المورد', 'Supplier')}</th>
                <th>${choose('الحالة', 'Status')}</th>
                <th>${choose('الصافي (قبل الضريبة)', 'Net (Excl. VAT)')}</th>
                <th>${choose('مع الضريبة 15%', 'Incl. 15% VAT')}</th>
                <th>${choose('التوصيل', 'Delivery')}</th>
                <th>${choose('التكلفة الواصلة', 'Total Landed')}</th>
                <th>${choose('مدة التوريد', 'Lead Time')}</th>
                <th class="sup-no-print">${choose('إجراءات', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${recipients.map((rec) => {
                const sup = suppliersById.get(rec.supplierId) || rec.supplier;
                const fallbackAr = rec.supplierNameAr || choose('مورد محذوف', 'Deleted Supplier');
                const fallbackEn = rec.supplierNameEn || fallbackAr;
                const supName = sup ? choose(sup.nameAr, sup.nameEn || sup.nameAr) : choose(fallbackAr, fallbackEn);
                const calc = computeRecipientLanded(rec);
                const isLowest = Boolean(calc && calc.landed === lowestLanded && Number.isFinite(lowestLanded));
                const attHref = safeExternalHref(rec.quoteAttachmentUrl || rec.attachmentUrl);
                const schedAt = rec.scheduledSendAt || rec.nextSendAt || rec.sendAt || '';
                return `
                  <tr class="${isLowest ? 'sup-bid-lowest' : ''}">
                    <td>
                      <div style="font-weight:700;color:var(--ink);">${esc(supName)}</div>
                      ${rec.notes ? `<div style="font-size:11px;color:var(--muted);">${esc(rec.notes)}</div>` : ''}
                      ${attHref ? `
                        <div style="margin-top:4px;">
                          <a href="${esc(attHref)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
                            ${icon('external', 11)} <span>${choose('عرض المرفق', 'View Attachment')}</span>
                          </a>
                        </div>
                      ` : ''}
                    </td>
                    <td>
                      <span class="badge ${esc(metaBadge(RECIPIENT_STATUS_META, rec.status))}">${esc(metaLabel(RECIPIENT_STATUS_META, rec.status))}</span>
                      ${rec.status === 'queued' && schedAt ? `
                        <div class="sup-queued-time" style="margin-top:3px;">
                          <span dir="ltr" class="sup-ltr-num">${esc(formatScheduledTime(schedAt))}</span>
                        </div>
                      ` : ''}
                    </td>
                    <td>${calc ? formatMoney(calc.net) : '—'}</td>
                    <td>${calc ? formatMoney(calc.gross) : '—'}</td>
                    <td>${calc && calc.deliveryFee > 0 ? formatMoney(calc.deliveryFee) : '—'}</td>
                    <td>
                      ${calc ? `<strong>${formatMoney(calc.landed)}</strong>` : '—'}
                      ${isLowest ? ` <span class="badge badge-teal" style="font-size:10px;">${choose('الأقل', 'Lowest')}</span>` : ''}
                    </td>
                    <td>${rec.leadTimeDays ? `${ltrNum(rec.leadTimeDays)} ${choose('يوم', 'd')}` : '—'}</td>
                    <td class="sup-no-print" style="white-space:nowrap;">
                      ${canSend && rfq.status === 'open' ? `
                        <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-reply-modal" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(rec.id)}">
                          ${choose('تسجيل رد', 'Record Reply')}
                        </button>
                        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-upload-quote-attachment" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(rec.id)}" data-source="table" aria-label="${choose('رفع مرفق عرض السعر', 'Upload Quote Attachment')}">
                          ${icon('upload', 12)} <span>${choose('مرفق', 'Attach')}</span>
                        </button>
                      ` : ''}
                      ${canManage && rfq.status === 'open' && (rec.status === 'replied' || rec.repliedPrice) ? `
                        <button type="button" class="btn btn-primary btn-xs" data-action="sup-rfq-award" data-rfq-id="${esc(rfq.id)}" data-recipient-id="${esc(rec.id)}">
                          ${icon('award', 12)} <span>${choose('ترسية', 'Award')}</span>
                        </button>
                      ` : ''}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        <input type="file" id="sup-rfq-attachment-input" accept=".pdf,image/jpeg,image/png,image/webp" data-sup-filter="quoteAttachment" style="display:none;" />
      </div>
    </div>
  `;
}

export function renderRfqsTab(cache, uiState) {
  const rfqs = Array.isArray(cache?.rfqs) ? cache.rfqs : [];
  const suppliers = Array.isArray(cache?.suppliers) ? cache.suppliers : [];
  const suppliersById = new Map(suppliers.map((s) => [s.id, s]));
  const canSend = can('send_rfq');
  const statusFilter = uiState.rfqStatus || 'all';

  const filtered = rfqs.filter((r) => statusFilter === 'all' || r.status === statusFilter);
  const selectedRfq = filtered.find((r) => r.id === uiState.selectedRfqId) || filtered[0] || null;

  return `
    <div class="sup-toolbar sup-no-print">
      <div class="sup-toolbar-filters">
        <select class="filter-select" data-sup-filter="rfqStatus" aria-label="${choose('حالة طلب التسعير', 'RFQ status')}">
          <option value="all">${choose('كل طلبات التسعير', 'All RFQs')}</option>
          ${RFQ_STATUS_META.map((m) => `<option value="${esc(m.value)}" ${statusFilter === m.value ? 'selected' : ''}>${esc(choose(m.ar, m.en))}</option>`).join('')}
        </select>
      </div>
      ${canSend ? `
        <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-rfq-modal">
          ${icon('plus', 14)} <span>${choose('إنشاء طلب تسعير (RFQ)', 'Create RFQ')}</span>
        </button>
      ` : ''}
    </div>

    ${filtered.length ? `
      <div class="sup-rfq-layout">
        <div class="sup-rfq-list sup-no-print">
          ${filtered.map((r) => {
            const recs = Array.isArray(r.recipients) ? r.recipients : [];
            const repliedCount = recs.filter((rec) => rec.status === 'replied' || rec.status === 'awarded').length;
            const isSel = selectedRfq && selectedRfq.id === r.id;
            return `
              <div class="sup-rfq-item ${isSel ? 'is-selected' : ''}" data-action="sup-select-rfq" data-id="${esc(r.id)}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <strong style="font-size:13px;color:var(--ink);">${esc(r.title || '')}</strong>
                  <span class="badge ${esc(metaBadge(RFQ_STATUS_META, r.status))}">${esc(metaLabel(RFQ_STATUS_META, r.status))}</span>
                </div>
                <div style="font-size:11px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;">
                  <span>${choose('الردود:', 'Replies:')} ${ltrNum(`${repliedCount} / ${recs.length}`)}</span>
                  ${r.deliveryCity ? `<span>• ${esc(r.deliveryCity)}</span>` : ''}
                  ${r.requiredBy ? `<span>• ${ltrNum(String(r.requiredBy).slice(0, 10))}</span>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        ${renderRfqDetail(selectedRfq, suppliersById, uiState)}
      </div>
    ` : `
      <div class="sup-empty">
        ${icon('send', 28)}
        <h3>${choose('لا توجد طلبات تسعير بعد', 'No RFQs yet')}</h3>
        <p>${choose('أنشئ طلب تسعير متعدد البنود، أرسله للموردين عبر طابور الواتساب/البريد، ثم قارن العروض ورسّ الطلب بضغطة واحدة.', 'Create a multi-item RFQ, dispatch via WhatsApp or Email queue, compare bids, and award in one click.')}</p>
        ${canSend ? `
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-rfq-modal">
            ${icon('plus', 14)} <span>${choose('إنشاء أول طلب تسعير', 'Create First RFQ')}</span>
          </button>
        ` : ''}
      </div>
    `}
  `;
}

export function openRfqBuilderModal(options = {}, suppliers = []) {
  const activeSuppliers = suppliers.filter((s) => s.approvalStatus !== 'blacklisted');
  const projects = (state.data?.projects || []).filter((p) => !p.deletedAt && !p.deleted_at);
  const tasks = (state.data?.tasks || []).filter((t) => !t.deletedAt && !t.deleted_at);
  const preselectedIds = new Set(Array.isArray(options.supplierIds) ? options.supplierIds : []);
  const preProjectId = options.projectId || '';
  const preTaskId = options.taskId || '';
  const preTitle = options.title || '';

  const body = `
    <form data-form="sup-create-rfq">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${choose('عنوان طلب التسعير *', 'RFQ Title *')}</label>
          <input type="text" name="title" required value="${esc(preTitle)}" placeholder="${choose('مثال: توريد بلوك معزول وحصى لفيلا النرجس', 'e.g. Insulated blocks & aggregates for Narjis Villa')}" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('وصف الاحتياج لترشيح الموردين المطابقين', 'Need Description for Supplier Matching')}</label>
          <div style="display:flex;gap:8px;">
            <input type="text" name="searchQuery" id="sup-rfq-match-query" value="${esc(preTitle)}" placeholder="${choose('مثال: حصى للزرع، حديد تسليح، رخام إيطالي...', 'e.g. landscape gravel, rebar, marble...')}" style="flex:1;" />
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-rfq-match">
              ${icon('search', 14)} <span>${choose('ترشيح الموردين المطابقين', 'Match Suppliers')}</span>
            </button>
          </div>
          <div id="sup-rfq-match-status" style="font-size:11px;color:var(--muted);margin-top:4px;"></div>
        </div>
        <div class="sup-field">
          <label>${choose('المشروع المرتبط', 'Linked Project')}</label>
          <select name="projectId">
            <option value="">${choose('— عام (بدون مشروع) —', '— General —')}</option>
            ${projects.map((p) => `<option value="${esc(p.id)}" ${preProjectId === p.id ? 'selected' : ''}>${esc(choose(p.nameAr || p.name, p.nameEn || p.name))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('المهمة المرتبطة', 'Linked Task')}</label>
          <select name="taskId">
            <option value="">${choose('— بدون مهمة —', '— None —')}</option>
            ${tasks.map((t) => `<option value="${esc(t.id)}" ${preTaskId === t.id ? 'selected' : ''}>${esc(choose(t.titleAr || t.title, t.titleEn || t.title))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('مدينة التسليم', 'Delivery City')}</label>
          <select name="deliveryCity">
            ${SAUDI_CITIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('نطاق التسليم', 'Delivery Scope')}</label>
          <select name="deliveryScope">
            ${DELIVERY_SCOPES.map((s) => `<option value="${esc(s.value)}" ${s.value === 'delivered_site' ? 'selected' : ''}>${esc(choose(s.ar, s.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('رابط موقع المشروع (اللوكيشن)', 'Site Location URL (Maps)')}</label>
          <input type="url" name="siteLocationUrl" dir="ltr" placeholder="https://maps.google.com/..." />
        </div>
        <div class="sup-field">
          <label>${choose('تاريخ التوريد المطلوب', 'Required By Date')}</label>
          <input type="date" name="requiredBy" dir="ltr" />
        </div>
        <div class="sup-field">
          <label>${choose('قناة الإرسال', 'Dispatch Channel')}</label>
          <select name="channel">
            <option value="whatsapp">${choose('واتساب (WhatsApp)', 'WhatsApp')}</option>
            <option value="email">${choose('بريد إلكتروني (Email)', 'Email')}</option>
            <option value="both">${choose('واتساب + بريد', 'WhatsApp & Email')}</option>
          </select>
        </div>

        <div class="sup-field sup-form-full">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label>${choose('البنود المطلوبة للتسعير', 'Requested Line Items')}</label>
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-add-row">
              ${icon('plus', 12)} <span>${choose('إضافة بند', 'Add Row')}</span>
            </button>
          </div>
          <div id="sup-rfq-items-list" class="sup-rfq-items-builder">
            <div class="sup-rfq-item-row" data-rfq-item-row="true">
              <input type="text" name="itemName" placeholder="${choose('اسم المادة / البند', 'Material / Item')}" />
              <input type="number" name="itemQty" dir="ltr" min="1" step="any" value="1" placeholder="${choose('الكمية', 'Qty')}" />
              <select name="itemUnit">
                ${SAUDI_UNITS.map((u) => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}
              </select>
              <input type="text" name="itemNotes" placeholder="${choose('مواصفات / ملاحظة', 'Specs / Note')}" />
              <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-remove-row" aria-label="${choose('حذف البند', 'Remove row')}">${icon('close', 13)}</button>
            </div>
          </div>
        </div>

        <div class="sup-field sup-form-full">
          <label>${choose('اختر الموردين المستلمين *', 'Select Recipient Suppliers *')}</label>
          <div id="sup-rfq-suppliers-checklist" class="sup-check-grid" style="max-height:180px;overflow-y:auto;padding:4px 0;">
            ${activeSuppliers.map((s) => `
              <label class="sup-check-chip" data-sup-option="${esc(s.id)}">
                <input type="checkbox" name="supplierIds" value="${esc(s.id)}" ${preselectedIds.has(s.id) ? 'checked' : ''} />
                <span>${esc(choose(s.nameAr, s.nameEn || s.nameAr))}${s.city ? ` (${esc(s.city)})` : ''}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="sup-field sup-form-full">
          <label>${choose('ملاحظات إضافية في رسالة التسعير', 'Additional Notes for RFQ Message')}</label>
          <textarea name="notes" rows="2" placeholder="${choose('يرجى توضيح شمولية ضريبة القيمة المضافة ومدة التوريد...', 'Please specify VAT inclusion and delivery lead time...')}"></textarea>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${icon('send', 14)} <span>${choose('إنشاء وتجهيز طابور الإرسال', 'Create & Open Dispatch Queue')}</span></button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('إنشاء طلب تسعير جديد (RFQ)', 'Create New Request for Quotation'),
      choose('اختر البنود والموردين ليقوم النظام بتجهيز رسائل الواتساب والبريد وجدول المقارنة تلقائياً.', 'Select items and vendors to generate dispatch messages and bid comparison automatically.'),
      body,
      'sup-rfq-modal',
      'modal-lg'
    );
  }
}

export function openRecordReplyModal(rfqId, recipient, supplierName = '') {
  const canParseQuote = can('send_rfq') || can('manage_suppliers') || isAdmin();
  const canUpload = can('send_rfq') || isAdmin();
  const attHref = safeExternalHref(recipient?.quoteAttachmentUrl || recipient?.attachmentUrl);

  const body = `
    <form data-form="sup-record-reply" data-rfq-id="${esc(rfqId)}" data-recipient-id="${esc(recipient?.id || '')}">
      ${canParseQuote ? `
        <div class="sup-reply-tools-bar">
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-quote-parser" data-mode="rfq" data-rfq-id="${esc(rfqId)}" data-recipient-id="${esc(recipient?.id || '')}" data-supplier-name="${esc(supplierName || '')}">
            ${icon('fileText', 13)}
            <span>${choose('استيراد من نص عرض السعر', 'Parse Quote Text')}</span>
          </button>
        </div>
      ` : ''}
      <div class="sup-form-grid">
        <div class="sup-field">
          <label>${choose('السعر المقتبس (SAR) *', 'Quoted Price (SAR) *')}</label>
          <input type="number" name="repliedPrice" dir="ltr" step="0.01" min="0.01" required value="${esc(recipient?.repliedPrice ?? '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('رسوم التوصيل (SAR)', 'Delivery Fee (SAR)')}</label>
          <input type="number" name="deliveryFee" dir="ltr" step="0.01" min="0" value="${esc(recipient?.deliveryFee ?? 0)}" />
        </div>
        <div class="sup-field">
          <label>${choose('نطاق التسليم', 'Delivery Scope')}</label>
          <select name="deliveryScope">
            ${DELIVERY_SCOPES.map((s) => `<option value="${esc(s.value)}" ${(recipient?.deliveryScope || 'delivered_site') === s.value ? 'selected' : ''}>${esc(choose(s.ar, s.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('مدة التوريد (أيام)', 'Lead Time (days)')}</label>
          <input type="number" name="leadTimeDays" dir="ltr" min="0" value="${esc(recipient?.leadTimeDays ?? '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('صلاحية العرض حتى', 'Quote Valid Until')}</label>
          <input type="date" name="validUntil" dir="ltr" value="${esc(recipient?.validUntil ? String(recipient.validUntil).slice(0, 10) : '')}" />
        </div>
        <div class="sup-field" style="justify-content:flex-end;">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="repliedVatIncluded" value="1" ${recipient?.repliedVatIncluded ? 'checked' : ''} />
            <span>${choose('السعر شامل ضريبة 15%', 'Price includes 15% VAT')}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('مرفق عرض السعر (PDF / صورة)', 'Quote Attachment (PDF / Image)')}</label>
          <div class="sup-attachment-row">
            ${canUpload ? `
              <input type="file" id="sup-modal-attachment-input" accept=".pdf,image/jpeg,image/png,image/webp" data-sup-filter="quoteAttachment" style="display:none;" />
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-upload-quote-attachment" data-rfq-id="${esc(rfqId)}" data-recipient-id="${esc(recipient?.id || '')}" data-source="modal">
                ${icon('upload', 13)} <span>${choose('رفع مرفق عرض السعر', 'Upload Quote Attachment')}</span>
              </button>
            ` : ''}
            <span id="sup-modal-attachment-status">
              ${attHref ? `
                <a href="${esc(attHref)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
                  ${icon('external', 12)} <span>${choose('عرض المرفق', 'View Attachment')}</span>
                </a>
              ` : `<span style="font-size:11px;color:var(--muted);">${choose('لا يوجد مرفق مرفوع بعد', 'No attachment uploaded yet')}</span>`}
            </span>
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('ملاحظات العرض', 'Quote Notes')}</label>
          <textarea name="notes" rows="3">${esc(recipient?.notes || '')}</textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${choose('حفظ عرض السعر', 'Save Quote Reply')}</button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('تسجيل رد وعرض سعر المورد', 'Record Supplier Quote Reply'),
      supplierName || '',
      body,
      'sup-reply-modal'
    );
  }
}
