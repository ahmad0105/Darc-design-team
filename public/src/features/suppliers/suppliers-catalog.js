import { state } from '../../core/state.js';
import { can, choose, esc, icon, isAdmin, normalizeArabic } from '../../core/utils.js';
import { modalShell } from '../../shared/ui.js';

export const SUPPLIER_ROLES = [
  { value: 'manufacturer', ar: 'مصنع', en: 'Manufacturer' },
  { value: 'distributor', ar: 'موزع معتمد', en: 'Distributor' },
  { value: 'wholesaler', ar: 'تاجر جملة', en: 'Wholesaler' },
  { value: 'retail', ar: 'تجزئة / معرض', en: 'Retail / Showroom' },
  { value: 'supply_install', ar: 'توريد وتركيب', en: 'Supply & Install' }
];

export const APPROVAL_STATUSES = [
  { value: 'preferred', ar: 'مفضّل', en: 'Preferred', badge: 'badge-teal' },
  { value: 'approved', ar: 'معتمد', en: 'Approved', badge: 'badge-blue' },
  { value: 'probation', ar: 'تحت التجربة', en: 'Probation', badge: 'badge-amber' },
  { value: 'blacklisted', ar: 'محظور', en: 'Blacklisted', badge: 'badge-red' }
];

export const PAYMENT_TERMS = [
  { value: 'cod', ar: 'عند التسليم (COD)', en: 'Cash on Delivery' },
  { value: 'transfer', ar: 'تحويل بنكي', en: 'Bank Transfer' },
  { value: 'net_30', ar: 'آجل 30 يوم', en: 'Net 30 Days' },
  { value: 'net_60', ar: 'آجل 60 يوم', en: 'Net 60 Days' },
  { value: 'cheque', ar: 'شيك', en: 'Cheque' }
];

export const CSI_DIVISIONS = [
  { value: '03', ar: '03 — خرسانة جاهزة ومسبقة الصب', en: '03 — Concrete' },
  { value: '04', ar: '04 — بلوك ومباني', en: '04 — Masonry & Blocks' },
  { value: '05', ar: '05 — حديد تسليح ومعادن', en: '05 — Metals & Rebar' },
  { value: '07', ar: '07 — عزل مائي وحراري', en: '07 — Thermal & Moisture Protection' },
  { value: '08', ar: '08 — ألمنيوم وزجاج وأبواب', en: '08 — Openings, Aluminum & Glass' },
  { value: '09', ar: '09 — تشطيبات ورخام وبورسلان', en: '09 — Finishes, Marble & Tiles' },
  { value: '21', ar: '21 — أنظمة مكافحة الحريق', en: '21 — Fire Suppression' },
  { value: '22', ar: '22 — سباكة ومواسير وصحيات', en: '22 — Plumbing & Sanitary' },
  { value: '23', ar: '23 — تكييف وتبريد (HVAC)', en: '23 — HVAC' },
  { value: '26', ar: '26 — كهرباء وإنارة وكابلات', en: '26 — Electrical & Lighting' },
  { value: '31', ar: '31 — أعمال ترابية ودفان وبحص', en: '31 — Earthwork & Aggregates' },
  { value: '32', ar: '32 — زراعة ومشاتل ولاندسكيب', en: '32 — Exterior & Landscaping' }
];

export const SAUDI_UNITS = [
  'حبة',
  'م²',
  'م³',
  'طن',
  'ردّ سقس',
  'ردّ تريلا',
  'ردّ دينا',
  'طبلية',
  'ربطة',
  'لفة',
  'م.ط',
  'شوال',
  'كرتونة'
];

export const DELIVERY_SCOPES = [
  { value: 'ex_works', ar: 'استلام من المستودع', en: 'Ex-Works (Pickup)' },
  { value: 'delivered_site', ar: 'واصل للموقع', en: 'Delivered to Site' },
  { value: 'delivered_offloaded', ar: 'واصل مع التنزيل', en: 'Delivered & Offloaded' }
];

export const AVAILABILITY_OPTIONS = [
  { value: 'in_stock', ar: 'متوفر', en: 'In Stock', badge: 'badge-teal' },
  { value: 'made_to_order', ar: 'حسب الطلب', en: 'Made to Order', badge: 'badge-blue' },
  { value: 'import', ar: 'استيراد', en: 'Import', badge: 'badge-amber' },
  { value: 'out_of_stock', ar: 'غير متوفر', en: 'Out of Stock', badge: 'badge-red' }
];

export const SAUDI_CITIES = [
  'الرياض',
  'جدة',
  'الدمام',
  'الخبر',
  'مكة المكرمة',
  'المدينة المنورة',
  'القصيم',
  'أبها',
  'خميس مشيط',
  'الأحساء',
  'الجبيل',
  'ينبع',
  'الطائف',
  'تبوك',
  'حائل'
];

export const TASK_SUPPLIER_STATUSES = [
  { value: 'shortlisted', ar: 'مرشح', en: 'Shortlisted', badge: 'badge-neutral' },
  { value: 'rfq_sent', ar: 'أُرسل RFQ', en: 'RFQ Sent', badge: 'badge-blue' },
  { value: 'quoted', ar: 'تم التسعير', en: 'Quoted', badge: 'badge-amber' },
  { value: 'awarded', ar: 'مُرسى عليه', en: 'Awarded', badge: 'badge-teal' },
  { value: 'delivered', ar: 'تم التوريد', en: 'Delivered', badge: 'badge-teal' }
];

export function ltrNum(val) {
  if (val === null || val === undefined || val === '') return '—';
  return `<span dir="ltr" class="sup-ltr-num">${esc(String(val))}</span>`;
}

export function safeExternalHref(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
}

export function normalizeSaudiDigits(raw) {
  if (!raw) return '';
  const digits = String(raw)
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.startsWith('00966')) return digits.slice(2);
  if (digits.startsWith('966')) return digits;
  if (digits.startsWith('05') && digits.length === 10) return `966${digits.slice(1)}`;
  if (/^01[1-7]\d{7}$/.test(digits)) return `966${digits.slice(1)}`;
  if (/^5\d{8}$/.test(digits)) return `966${digits}`;
  return digits;
}

export function buildWaHref(phone, text = '') {
  const norm = normalizeSaudiDigits(phone);
  if (!norm) return '';
  const base = `https://wa.me/${encodeURIComponent(norm)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function computeDisplayPrice(unitPrice, vatIncluded, vatRate = 15, showVatIncl = true) {
  const price = Number(unitPrice);
  if (!Number.isFinite(price)) return 0;
  const rate = Number.isFinite(Number(vatRate)) ? Number(vatRate) : 15;
  const factor = 1 + rate / 100;
  if (showVatIncl) {
    return vatIncluded ? price : Math.round(price * factor * 100) / 100;
  }
  return vatIncluded ? Math.round((price / factor) * 100) / 100 : price;
}

export function formatMoney(amount, currency = 'SAR') {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '—';
  const formatted = num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `<span dir="ltr" class="sup-ltr-num">${esc(formatted)} ${esc(currency || 'SAR')}</span>`;
}

export function labelFor(list, value) {
  const found = list.find((entry) => entry.value === value);
  if (!found) return value || '—';
  return choose(found.ar, found.en);
}

export function badgeClassFor(list, value) {
  const found = list.find((entry) => entry.value === value);
  return found?.badge || 'badge-neutral';
}

export function isPriceExpired(validUntil) {
  if (!validUntil) return false;
  const ts = Date.parse(validUntil);
  if (Number.isNaN(ts)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return ts < today.getTime();
}

export function renderCatalogTab(cache, uiState) {
  const items = Array.isArray(cache?.items) ? cache.items : [];
  const suppliers = Array.isArray(cache?.suppliers) ? cache.suppliers : [];
  const suppliersById = new Map(suppliers.map((s) => [s.id, s]));
  const showVatIncl = state.suppliersVatIncl !== false;
  const canManage = can('manage_suppliers') || isAdmin();

  const query = normalizeArabic(uiState.catalogSearch || '');
  const supplierFilter = uiState.catalogSupplier || 'all';
  const csiFilter = uiState.catalogCsi || 'all';
  const availFilter = uiState.catalogAvailability || 'all';

  const filtered = items.filter((item) => {
    if (supplierFilter !== 'all' && item.supplierId !== supplierFilter) return false;
    if (csiFilter !== 'all' && item.csiDivision !== csiFilter) return false;
    if (availFilter !== 'all' && item.availability !== availFilter) return false;
    if (query) {
      const sup = suppliersById.get(item.supplierId);
      const hay = normalizeArabic([
        item.nameAr,
        item.nameEn,
        item.sku,
        item.brand,
        item.originCountry,
        item.unit,
        sup?.nameAr,
        sup?.nameEn
      ].filter(Boolean).join(' '));
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const rowsHtml = filtered.map((item) => {
    const sup = suppliersById.get(item.supplierId);
    const supName = sup ? choose(sup.nameAr, sup.nameEn || sup.nameAr) : choose('مورد غير محدد', 'Unknown supplier');
    const displayPrice = computeDisplayPrice(item.unitPrice, Boolean(item.vatIncluded), item.vatRate ?? 15, showVatIncl);
    const expired = isPriceExpired(item.validUntil);
    const availBadge = badgeClassFor(AVAILABILITY_OPTIONS, item.availability);
    const deliveryFeeVal = Number(item.deliveryFee || 0);

    return `
      <tr>
        <td>
          <div style="font-weight:700;color:var(--ink);">${esc(choose(item.nameAr, item.nameEn || item.nameAr))}</div>
          <div style="font-size:11px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
            ${item.sku ? `<span>SKU: ${ltrNum(item.sku)}</span>` : ''}
            ${item.brand ? `<span>${esc(item.brand)}</span>` : ''}
            ${item.originCountry ? `<span>${esc(item.originCountry)}</span>` : ''}
          </div>
        </td>
        <td>
          <button type="button" class="sup-card-title" style="font-size:12px;" data-action="sup-open-drawer" data-id="${esc(item.supplierId)}">
            ${esc(supName)}
          </button>
          ${sup?.city ? `<div style="font-size:11px;color:var(--muted);">${esc(sup.city)}</div>` : ''}
        </td>
        <td><span class="sup-tag">${esc(item.unit || 'حبة')}</span></td>
        <td>
          <div style="font-weight:800;color:var(--ink);">${formatMoney(displayPrice, item.currency || 'SAR')}</div>
          <div style="font-size:10px;color:var(--muted);">
            ${showVatIncl ? choose('شامل ضريبة 15%', 'Incl. 15% VAT') : choose('قبل الضريبة', 'Excl. VAT')}
          </div>
        </td>
        <td>
          <div style="font-size:12px;">${esc(labelFor(DELIVERY_SCOPES, item.deliveryScope || 'ex_works'))}</div>
          ${deliveryFeeVal > 0 ? `<div style="font-size:11px;color:var(--muted);">+ ${formatMoney(deliveryFeeVal, item.currency || 'SAR')}</div>` : ''}
          ${item.moq ? `<div style="font-size:11px;color:var(--muted);">${choose('أقل كمية:', 'MOQ:')} ${esc(item.moq)}</div>` : ''}
        </td>
        <td>
          <span class="badge ${esc(availBadge)}">${esc(labelFor(AVAILABILITY_OPTIONS, item.availability || 'in_stock'))}</span>
          ${item.leadTimeDays ? `<div style="font-size:11px;color:var(--muted);margin-top:3px;">${ltrNum(item.leadTimeDays)} ${choose('يوم', 'days')}</div>` : ''}
          ${item.validUntil ? `
            <div style="margin-top:3px;">
              <span class="badge ${expired ? 'badge-red' : 'badge-neutral'}" style="font-size:10px;">
                ${expired ? choose('منتهي الصلاحية', 'Expired') : choose('صالح حتى', 'Valid')} ${ltrNum(item.validUntil)}
              </span>
            </div>
          ` : ''}
        </td>
        ${canManage ? `
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-item-modal" data-item-id="${esc(item.id)}" aria-label="${choose('تعديل الصنف', 'Edit item')}">
              ${icon('edit', 14)}
            </button>
            <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-delete-item" data-item-id="${esc(item.id)}" aria-label="${choose('حذف الصنف', 'Delete item')}">
              ${icon('trash', 14)}
            </button>
          </td>
        ` : ''}
      </tr>
    `;
  }).join('');

  return `
    <div class="sup-toolbar">
      <div class="sup-toolbar-filters">
        <div class="search-box">
          ${icon('search', 15)}
          <input type="search" data-sup-search="catalog" value="${esc(uiState.catalogSearch || '')}" placeholder="${choose('ابحث بالصنف، الكود SKU، العلامة، المورد...', 'Search item, SKU, brand, supplier...')}" />
        </div>
        <select class="filter-select" data-sup-filter="catalogSupplier" aria-label="${choose('تصفية بالمورد', 'Filter by supplier')}">
          <option value="all">${choose('كل الموردين', 'All Suppliers')}</option>
          ${suppliers.map((s) => `<option value="${esc(s.id)}" ${supplierFilter === s.id ? 'selected' : ''}>${esc(choose(s.nameAr, s.nameEn || s.nameAr))}</option>`).join('')}
        </select>
        <select class="filter-select" data-sup-filter="catalogCsi" aria-label="${choose('تصفية بالتخصص', 'Filter by division')}">
          <option value="all">${choose('كل التخصصات', 'All Divisions')}</option>
          ${CSI_DIVISIONS.map((d) => `<option value="${esc(d.value)}" ${csiFilter === d.value ? 'selected' : ''}>${esc(choose(d.ar, d.en))}</option>`).join('')}
        </select>
        <select class="filter-select" data-sup-filter="catalogAvailability" aria-label="${choose('تصفية بالتوفر', 'Filter by availability')}">
          <option value="all">${choose('كل حالات التوفر', 'All Availability')}</option>
          ${AVAILABILITY_OPTIONS.map((o) => `<option value="${esc(o.value)}" ${availFilter === o.value ? 'selected' : ''}>${esc(choose(o.ar, o.en))}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sup-vat-toggle ${showVatIncl ? 'is-incl' : ''}" data-action="sup-toggle-vat">
          ${icon('check', 14)}
          <span>${showVatIncl ? choose('الأسعار: شامل الضريبة 15%', 'Prices: Incl. 15% VAT') : choose('الأسعار: قبل الضريبة', 'Prices: Excl. VAT')}</span>
        </button>
        ${canManage ? `
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-quote-parser" data-mode="catalog">
            ${icon('fileText', 14)}
            <span>${choose('استيراد من نص عرض السعر', 'Parse Quote Text')}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-item-modal">
            ${icon('plus', 14)}
            <span>${choose('إضافة صنف للكتالوج', 'Add Catalog Item')}</span>
          </button>
        ` : ''}
      </div>
    </div>

    ${filtered.length ? `
      <div class="sup-table-wrap">
        <table class="sup-table">
          <thead>
            <tr>
              <th>${choose('الصنف / المواصفات', 'Item / Specs')}</th>
              <th>${choose('المورد', 'Supplier')}</th>
              <th>${choose('الوحدة', 'Unit')}</th>
              <th>${choose('سعر الوحدة', 'Unit Price')}</th>
              <th>${choose('التسليم والحد الأدنى', 'Delivery & MOQ')}</th>
              <th>${choose('التوفر والصلاحية', 'Availability & Validity')}</th>
              ${canManage ? `<th>${choose('إجراءات', 'Actions')}</th>` : ''}
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    ` : `
      <div class="sup-empty">
        ${icon('package', 28)}
        <h3>${choose('لا توجد أصناف مطابقة في الكتالوج', 'No matching catalog items')}</h3>
        <p>${choose('أضف أصناف وأسعار الموردين بوحدات السوق السعودي لتسهيل المقارنة وإعداد طلبات التسعير.', 'Add supplier items and Saudi market units to compare prices and speed up RFQs.')}</p>
        ${canManage ? `
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-item-modal">
            ${icon('plus', 14)} <span>${choose('إضافة أول صنف', 'Add First Item')}</span>
          </button>
        ` : ''}
      </div>
    `}
  `;
}

export function openSupplierFormModal(supplier = null) {
  const isEdit = Boolean(supplier && supplier.id);
  const csiSelected = new Set(Array.isArray(supplier?.csiDivisions) ? supplier.csiDivisions : []);
  const tagsStr = Array.isArray(supplier?.tags) ? supplier.tags.join(', ') : '';

  const body = `
    <form data-form="sup-save-supplier" data-id="${esc(supplier?.id || '')}">
      <div class="sup-form-grid">
        <div class="sup-field">
          <label>${choose('اسم المورد بالعربية *', 'Supplier Name (Arabic) *')}</label>
          <input type="text" name="nameAr" required value="${esc(supplier?.nameAr || '')}" placeholder="${choose('مثال: شركة الرياض لمواد البناء', 'e.g. Riyadh Building Materials')}" />
        </div>
        <div class="sup-field">
          <label>${choose('الاسم بالإنجليزية', 'Supplier Name (English)')}</label>
          <input type="text" name="nameEn" value="${esc(supplier?.nameEn || '')}" placeholder="Riyadh Building Materials" />
        </div>
        <div class="sup-field">
          <label>${choose('تصنيف المورد', 'Supplier Role')}</label>
          <select name="roleType">
            ${SUPPLIER_ROLES.map((r) => `<option value="${esc(r.value)}" ${(supplier?.roleType || 'wholesaler') === r.value ? 'selected' : ''}>${esc(choose(r.ar, r.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('حالة الاعتماد', 'Approval Status')}</label>
          <select name="approvalStatus">
            ${APPROVAL_STATUSES.map((s) => `<option value="${esc(s.value)}" ${(supplier?.approvalStatus || 'approved') === s.value ? 'selected' : ''}>${esc(choose(s.ar, s.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('المدينة', 'City')}</label>
          <input type="text" name="city" list="sup-saudi-cities-list" value="${esc(supplier?.city || 'الرياض')}" />
          <datalist id="sup-saudi-cities-list">
            ${SAUDI_CITIES.map((c) => `<option value="${esc(c)}"></option>`).join('')}
          </datalist>
        </div>
        <div class="sup-field">
          <label>${choose('الحي / المنطقة الصناعية', 'District / Industrial Area')}</label>
          <input type="text" name="district" value="${esc(supplier?.district || '')}" placeholder="${choose('السلي، الصناعية الثانية...', 'Al-Sulay, 2nd Industrial...')}" />
        </div>
        <div class="sup-field">
          <label>${choose('رقم الهاتف / الجوال', 'Phone / Mobile')}</label>
          <input type="tel" name="phone" dir="ltr" value="${esc(supplier?.phone || '')}" placeholder="+966 5X XXX XXXX" />
        </div>
        <div class="sup-field">
          <label>${choose('رقم الواتساب (إن اختلف)', 'WhatsApp (if different)')}</label>
          <input type="tel" name="whatsapp" dir="ltr" value="${esc(supplier?.whatsapp || '')}" placeholder="+966 5X XXX XXXX" />
        </div>
        <div class="sup-field">
          <label>${choose('البريد الإلكتروني', 'Email')}</label>
          <input type="email" name="email" dir="ltr" value="${esc(supplier?.email || '')}" placeholder="sales@supplier.sa" />
        </div>
        <div class="sup-field">
          <label>${choose('الموقع الإلكتروني', 'Website URL')}</label>
          <input type="url" name="website" dir="ltr" value="${esc(supplier?.website || '')}" placeholder="https://supplier.sa" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('العنوان / رابط خرائط قوقل', 'Address & Google Maps URL')}</label>
          <div class="sup-form-grid">
            <input type="text" name="address" value="${esc(supplier?.address || '')}" placeholder="${choose('العنوان التفصيلي', 'Street / Warehouse address')}" />
            <input type="url" name="mapsUrl" dir="ltr" value="${esc(supplier?.mapsUrl || '')}" placeholder="https://maps.google.com/..." />
          </div>
        </div>
        <div class="sup-field">
          <label>${choose('شروط الدفع', 'Payment Terms')}</label>
          <select name="paymentTermType">
            ${PAYMENT_TERMS.map((p) => `<option value="${esc(p.value)}" ${(supplier?.paymentTermType || 'transfer') === p.value ? 'selected' : ''}>${esc(choose(p.ar, p.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('الرقم الضريبي (VAT 15 خانة)', 'VAT Number (15 digits)')}</label>
          <input type="text" name="vatNumber" dir="ltr" value="${esc(supplier?.vatNumber || '')}" placeholder="300000000000003" />
        </div>
        <div class="sup-field">
          <label>${choose('رقم السجل التجاري (CR)', 'Commercial Reg. (CR)')}</label>
          <input type="text" name="crNumber" dir="ltr" value="${esc(supplier?.crNumber || '')}" placeholder="1010XXXXXX" />
        </div>
        <div class="sup-field">
          <label>${choose('الآيبان (IBAN) واسم البنك', 'IBAN & Bank Name')}</label>
          <div class="sup-form-grid">
            <input type="text" name="iban" dir="ltr" value="${esc(supplier?.iban || '')}" placeholder="SA..." />
            <input type="text" name="bankName" value="${esc(supplier?.bankName || '')}" placeholder="${choose('الراجحي / الأهلي...', 'Al Rajhi / SNB...')}" />
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="zatcaCompliant" value="1" ${supplier?.zatcaCompliant ? 'checked' : ''} />
            <span>${choose('ملتزم بالفوترة الإلكترونية (ZATCA)', 'ZATCA E-Invoicing Compliant')}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('التخصصات (CSI Divisions)', 'Trade Divisions (CSI)')}</label>
          <div class="sup-check-grid">
            ${CSI_DIVISIONS.map((d) => `
              <label class="sup-check-chip">
                <input type="checkbox" name="csiDivisions" value="${esc(d.value)}" ${csiSelected.has(d.value) ? 'checked' : ''} />
                <span>${esc(choose(d.ar, d.en))}</span>
              </label>
            `).join('')}
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('وسوم بحث إضافية (مفصولة بفاصلة)', 'Search Tags (comma-separated)')}</label>
          <input type="text" name="tags" value="${esc(tagsStr)}" placeholder="${choose('حصى، بحص، رمل أحمر، سابك...', 'aggregates, sand, rebar...')}" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('ملاحظات داخلية', 'Internal Notes')}</label>
          <textarea name="notes" rows="3">${esc(supplier?.notes || '')}</textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${isEdit ? choose('حفظ التعديلات', 'Save Changes') : choose('إضافة المورد', 'Add Supplier')}</button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      isEdit ? choose('تعديل بيانات المورد', 'Edit Supplier') : choose('إضافة مورد جديد', 'Add New Supplier'),
      choose('تُحفظ بيانات الموردين في دليل المشتريات الموحد للمشاريع.', 'Supplier profiles are shared across project procurement workflows.'),
      body,
      'sup-supplier-modal',
      'modal-lg'
    );
  }
}

export function openCatalogItemModal(item = null, suppliers = [], preselectedSupplierId = '') {
  const isEdit = Boolean(item && item.id);
  const selectedSupplierId = item?.supplierId || preselectedSupplierId || suppliers[0]?.id || '';

  const body = `
    <form data-form="sup-save-item" data-item-id="${esc(item?.id || '')}">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${choose('المورد *', 'Supplier *')}</label>
          <select name="supplierId" required ${isEdit ? 'disabled' : ''}>
            ${suppliers.map((s) => `<option value="${esc(s.id)}" ${s.id === selectedSupplierId ? 'selected' : ''}>${esc(choose(s.nameAr, s.nameEn || s.nameAr))}${s.city ? ` — ${esc(s.city)}` : ''}</option>`).join('')}
          </select>
          ${isEdit ? `<input type="hidden" name="supplierId" value="${esc(selectedSupplierId)}" />` : ''}
        </div>
        <div class="sup-field">
          <label>${choose('اسم الصنف بالعربية *', 'Item Name (Arabic) *')}</label>
          <input type="text" name="nameAr" required value="${esc(item?.nameAr || '')}" placeholder="${choose('مثال: بلوك بركاني معزول 20 سم', 'e.g. Insulated Block 20cm')}" />
        </div>
        <div class="sup-field">
          <label>${choose('الاسم بالإنجليزية', 'Item Name (English)')}</label>
          <input type="text" name="nameEn" value="${esc(item?.nameEn || '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('رمز الصنف (SKU)', 'SKU')}</label>
          <input type="text" name="sku" dir="ltr" value="${esc(item?.sku || '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('التخصص (CSI)', 'Division')}</label>
          <select name="csiDivision">
            <option value="">${choose('— اختياري —', '— Optional —')}</option>
            ${CSI_DIVISIONS.map((d) => `<option value="${esc(d.value)}" ${item?.csiDivision === d.value ? 'selected' : ''}>${esc(choose(d.ar, d.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('العلامة التجارية', 'Brand')}</label>
          <input type="text" name="brand" value="${esc(item?.brand || '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('بلد المنشأ', 'Origin Country')}</label>
          <input type="text" name="originCountry" value="${esc(item?.originCountry || '')}" placeholder="${choose('السعودية / إيطاليا...', 'Saudi Arabia / Italy...')}" />
        </div>
        <div class="sup-field">
          <label>${choose('وحدة القياس *', 'Unit *')}</label>
          <select name="unit" required>
            ${SAUDI_UNITS.map((u) => `<option value="${esc(u)}" ${(item?.unit || 'حبة') === u ? 'selected' : ''}>${esc(u)}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('سعر الوحدة (SAR) *', 'Unit Price (SAR) *')}</label>
          <input type="number" name="unitPrice" dir="ltr" step="0.01" min="0" required value="${esc(item?.unitPrice ?? '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('نطاق التسليم', 'Delivery Scope')}</label>
          <select name="deliveryScope">
            ${DELIVERY_SCOPES.map((s) => `<option value="${esc(s.value)}" ${(item?.deliveryScope || 'ex_works') === s.value ? 'selected' : ''}>${esc(choose(s.ar, s.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('رسوم التوصيل (SAR)', 'Delivery Fee (SAR)')}</label>
          <input type="number" name="deliveryFee" dir="ltr" step="0.01" min="0" value="${esc(item?.deliveryFee ?? 0)}" />
        </div>
        <div class="sup-field">
          <label>${choose('التوفر', 'Availability')}</label>
          <select name="availability">
            ${AVAILABILITY_OPTIONS.map((a) => `<option value="${esc(a.value)}" ${(item?.availability || 'in_stock') === a.value ? 'selected' : ''}>${esc(choose(a.ar, a.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('مدة التوريد (أيام)', 'Lead Time (days)')}</label>
          <input type="number" name="leadTimeDays" dir="ltr" min="0" value="${esc(item?.leadTimeDays ?? '')}" />
        </div>
        <div class="sup-field">
          <label>${choose('الحد الأدنى للطلب (MOQ)', 'Minimum Order Qty (MOQ)')}</label>
          <input type="text" name="moq" value="${esc(item?.moq || '')}" placeholder="${choose('مثال: 10 طبليات', 'e.g. 10 pallets')}" />
        </div>
        <div class="sup-field">
          <label>${choose('صلاحية السعر حتى', 'Price Valid Until')}</label>
          <input type="date" name="validUntil" dir="ltr" value="${esc(item?.validUntil ? String(item.validUntil).slice(0, 10) : '')}" />
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="vatIncluded" value="1" ${item?.vatIncluded ? 'checked' : ''} />
            <span>${choose('السعر المُدخل شامل ضريبة القيمة المضافة 15%', 'Entered price includes 15% VAT')}</span>
          </label>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${isEdit ? choose('حفظ الصنف', 'Save Item') : choose('إضافة للكتالوج', 'Add to Catalog')}</button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      isEdit ? choose('تعديل صنف الكتالوج', 'Edit Catalog Item') : choose('إضافة صنف جديد', 'Add Catalog Item'),
      choose('يتم حفظ تغييرات الأسعار تلقائياً في سجل تاريخ الأسعار.', 'Price updates are recorded automatically in price history.'),
      body,
      'sup-item-modal'
    );
  }
}

export function openQuickRateModal(supplierId, supplierName = '') {
  const body = `
    <form data-form="sup-rate-supplier" data-supplier-id="${esc(supplierId)}">
      <div class="sup-field" style="margin-bottom:14px;">
        <label>${choose('اختر التقييم من 1 إلى 5', 'Select rating from 1 to 5')}</label>
        <div class="sup-rating-stars">
          ${[1, 2, 3, 4, 5].map((n) => `
            <label class="sup-star-radio">
              <input type="radio" name="rating" value="${n}" ${n === 5 ? 'checked' : ''} />
              <span dir="ltr" class="sup-ltr-num">${n} / 5</span>
            </label>
          `).join('')}
        </div>
      </div>
      <div class="sup-field">
        <label>${choose('ملاحظة التقييم (اختياري)', 'Evaluation Note (optional)')}</label>
        <textarea name="note" rows="3" placeholder="${choose('الالتزام بالمواعيد، جودة التوريد، سرعة التجاوب...', 'On-time delivery, material quality, responsiveness...')}"></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${choose('حفظ التقييم', 'Save Rating')}</button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('تقييم أداء المورد', 'Rate Supplier Performance'),
      supplierName || '',
      body,
      'sup-rate-modal'
    );
  }
}

export function openLinkTaskSupplierModal(taskId, projectId, suppliers = []) {
  const activeSuppliers = suppliers.filter((s) => s.approvalStatus !== 'blacklisted');
  const body = `
    <form data-form="sup-link-task" data-task-id="${esc(taskId)}" data-project-id="${esc(projectId || '')}">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${choose('اختر المورد *', 'Select Supplier *')}</label>
          <select name="supplierId" required>
            <option value="">${choose('— اختر مورداً —', '— Select Supplier —')}</option>
            ${activeSuppliers.map((s) => `<option value="${esc(s.id)}">${esc(choose(s.nameAr, s.nameEn || s.nameAr))}${s.city ? ` — ${esc(s.city)}` : ''}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('الحالة', 'Status')}</label>
          <select name="status">
            ${TASK_SUPPLIER_STATUSES.map((st) => `<option value="${esc(st.value)}">${esc(choose(st.ar, st.en))}</option>`).join('')}
          </select>
        </div>
        <div class="sup-field">
          <label>${choose('المبلغ المقتبس (SAR)', 'Quoted Amount (SAR)')}</label>
          <input type="number" name="quotedAmount" dir="ltr" step="0.01" min="0" placeholder="0.00" />
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="vatIncluded" value="1" />
            <span>${choose('المبلغ شامل ضريبة 15%', 'Amount includes 15% VAT')}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${choose('ملاحظة الدور / التوريد', 'Supply / Role Note')}</label>
          <input type="text" name="roleNote" placeholder="${choose('مثال: توريد البورسلان للدور الأرضي', 'e.g. Ground floor porcelain supply')}" />
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إلغاء', 'Cancel')}</button>
        <button type="submit" class="btn btn-primary">${choose('ربط المورد بالمهمة', 'Link Supplier')}</button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('ربط مورد بالمهمة', 'Link Supplier to Task'),
      choose('اختر مورداً من الدليل لمتابعة التسعير والتوريد ضمن هذه المهمة.', 'Link a directory supplier to track quoting and delivery for this task.'),
      body,
      'sup-link-task-modal'
    );
  }
}

export function renderParsedQuoteRow(item = {}) {
  const unitVal = item.unit || 'حبة';
  const hasCustomUnit = unitVal && !SAUDI_UNITS.includes(unitVal);
  const priceVal = item.unitPrice ?? item.price ?? '';
  const vatChecked = Boolean(item.vatIncluded);
  return `
    <tr data-qp-row="true">
      <td>
        <input type="text" data-qp-field="nameAr" value="${esc(item.nameAr || item.name || '')}" placeholder="${choose('اسم الصنف', 'Item name')}" />
      </td>
      <td>
        <select data-qp-field="unit">
          ${hasCustomUnit ? `<option value="${esc(unitVal)}" selected>${esc(unitVal)}</option>` : ''}
          ${SAUDI_UNITS.map((u) => `<option value="${esc(u)}" ${unitVal === u ? 'selected' : ''}>${esc(u)}</option>`).join('')}
        </select>
      </td>
      <td>
        <input type="number" data-qp-field="unitPrice" dir="ltr" step="0.01" min="0" value="${esc(priceVal)}" placeholder="0.00" />
      </td>
      <td style="text-align:center;">
        <input type="checkbox" data-qp-field="vatIncluded" ${vatChecked ? 'checked' : ''} aria-label="${choose('شامل الضريبة', 'VAT included')}" />
      </td>
      <td style="text-align:center;">
        <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-qp-remove-row" aria-label="${choose('حذف الصف', 'Remove row')}">
          ${icon('close', 13)}
        </button>
      </td>
    </tr>
  `;
}

export function renderParsedQuotePreview(items = [], meta = {}, mode = 'catalog') {
  const rows = Array.isArray(items) && items.length ? items : [{ nameAr: '', unit: 'حبة', unitPrice: '', vatIncluded: Boolean(meta.defaultVatIncluded) }];
  let summaryHtml = '';
  if (typeof meta.summary === 'string' && meta.summary.trim()) {
    summaryHtml = `<div class="sup-helper-note" style="margin-bottom:8px;">${esc(meta.summary.trim())}</div>`;
  } else if (meta.summary && typeof meta.summary === 'object') {
    const s = meta.summary;
    const parts = [];
    if (typeof s.vatIncluded === 'boolean') {
      parts.push(`<span class="sup-tag">${s.vatIncluded ? choose('شامل الضريبة 15%', 'Incl. 15% VAT') : choose('قبل الضريبة', 'Excl. VAT')}</span>`);
    }
    if (Number.isFinite(Number(s.deliveryFee)) && Number(s.deliveryFee) > 0) {
      parts.push(`<span class="sup-tag">${choose('التوصيل:', 'Delivery:')} ${formatMoney(Number(s.deliveryFee), s.currency || 'SAR')}</span>`);
    }
    if (Number.isFinite(Number(s.leadTimeDays)) && Number(s.leadTimeDays) > 0) {
      parts.push(`<span class="sup-tag">${choose('مدة التوريد:', 'Lead time:')} ${ltrNum(s.leadTimeDays)} ${choose('يوم', 'days')}</span>`);
    }
    if (s.validUntil) {
      parts.push(`<span class="sup-tag">${choose('صالح حتى:', 'Valid until:')} ${ltrNum(String(s.validUntil).slice(0, 10))}</span>`);
    }
    if (parts.length) {
      summaryHtml = `<div class="sup-tags-row" style="margin-bottom:8px;">${parts.join('')}</div>`;
    }
  }
  const sourceText = typeof meta.source === 'string' ? meta.source.trim() : '';
  const saveLabel = mode === 'rfq'
    ? choose('اعتماد وحفظ الأصناف في الرد', 'Apply Parsed Items to Reply')
    : choose('اعتماد وحفظ الأصناف', 'Approve & Save Items');

  return `
    <div class="sup-qp-preview-head">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:13px;color:var(--ink);">${choose('معاينة الأصناف المستخرجة (قابلة للتعديل)', 'Extracted Items Preview (Editable)')}</strong>
        <span class="badge badge-teal">${ltrNum(rows.length)}</span>
        ${sourceText ? `<span class="badge badge-neutral">${esc(sourceText)}</span>` : ''}
      </div>
      <button type="button" class="btn btn-soft btn-xs" data-action="sup-qp-add-row">
        ${icon('plus', 12)} <span>${choose('إضافة صف', 'Add Row')}</span>
      </button>
    </div>
    ${summaryHtml}
    <div class="sup-table-wrap">
      <table class="sup-table sup-qp-table">
        <thead>
          <tr>
            <th>${choose('اسم الصنف', 'Item Name')}</th>
            <th>${choose('الوحدة', 'Unit')}</th>
            <th>${choose('سعر الوحدة (SAR)', 'Unit Price (SAR)')}</th>
            <th style="text-align:center;">${choose('شامل الضريبة', 'VAT Incl.')}</th>
            <th style="width:44px;"></th>
          </tr>
        </thead>
        <tbody id="sup-qp-tbody">
          ${rows.map((it) => renderParsedQuoteRow(it)).join('')}
        </tbody>
      </table>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
      <button type="button" class="btn btn-primary" data-action="sup-save-parsed-items" id="sup-qp-save-btn">
        ${icon('check', 14)} <span>${saveLabel}</span>
      </button>
    </div>
  `;
}

export function openQuoteParserModal(options = {}, suppliers = []) {
  const mode = options.mode === 'rfq' ? 'rfq' : 'catalog';
  const activeSuppliers = suppliers.filter((s) => s.approvalStatus !== 'blacklisted');
  const preSupplierId = options.supplierId || activeSuppliers[0]?.id || '';
  const defaultVat = state.suppliersVatIncl !== false;

  const body = `
    <div class="sup-qp-wrap" data-qp-mode="${esc(mode)}">
      <form data-form="sup-parse-quote" id="sup-quote-parser-form">
        <div class="sup-form-grid">
          ${mode === 'catalog' ? `
            <div class="sup-field sup-form-full">
              <label for="sup-qp-supplier">${choose('المورد المستهدف *', 'Target Supplier *')}</label>
              <select id="sup-qp-supplier" name="supplierId" required>
                <option value="">${choose('— اختر مورداً —', '— Select Supplier —')}</option>
                ${activeSuppliers.map((s) => `<option value="${esc(s.id)}" ${s.id === preSupplierId ? 'selected' : ''}>${esc(choose(s.nameAr, s.nameEn || s.nameAr))}${s.city ? ` — ${esc(s.city)}` : ''}</option>`).join('')}
              </select>
            </div>
          ` : `
            <div class="sup-field sup-form-full">
              <div class="sup-helper-note">
                ${choose('سيتم استخراج الأصناف وحساب الإجمالي لتعبئة نموذج رد عرض السعر تلقائياً.', 'Extracted items and total will prefill the RFQ quote reply form automatically.')}
                ${options.supplierName ? ` — <strong>${esc(options.supplierName)}</strong>` : ''}
              </div>
            </div>
          `}
          <div class="sup-field sup-form-full">
            <label for="sup-qp-text">${choose('نص عرض السعر (واتساب / بريد / CSV) *', 'Quote Text (WhatsApp / Email / CSV) *')}</label>
            <textarea id="sup-qp-text" name="text" rows="6" dir="auto" required placeholder="${choose('مثال:\nبلوك بركاني 20 سم - 4.50 ريال للحبة\nاسمنت بورتلاندي - 18 ريال للكيس\nرمل أحمر - 950 ريال للرد سقس', 'Example:\nInsulated Block 20cm - 4.50 SAR/piece\nPortland Cement - 18 SAR/bag\nRed Sand - 950 SAR/truckload')}"></textarea>
          </div>
          <div class="sup-field sup-form-full" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <label class="sup-check-chip" style="width:fit-content;">
              <input type="checkbox" id="sup-qp-vat" name="defaultVatIncluded" value="1" ${defaultVat ? 'checked' : ''} />
              <span>${choose('الأسعار في النص شاملة ضريبة 15% افتراضياً', 'Prices in text include 15% VAT by default')}</span>
            </label>
            <button type="submit" class="btn btn-primary btn-sm" id="sup-qp-parse-btn">
              ${icon('list', 14)}
              <span>${choose('استخراج الأصناف والأسعار', 'Extract Items & Prices')}</span>
            </button>
          </div>
        </div>
      </form>

      <div id="sup-qp-preview" class="sup-qp-preview" hidden></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إغلاق', 'Close')}</button>
      </div>
    </div>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('استيراد من نص عرض السعر', 'Parse Quote Text'),
      choose('الصق نص عرض السعر من واتساب أو البريد الإلكتروني أو CSV لاستخراج الأصناف ومراجعتها قبل الحفظ.', 'Paste supplier quote text from WhatsApp, email, or CSV to extract and review line items before saving.'),
      body,
      'sup-quote-parser-modal',
      'modal-lg'
    );
  }
}
