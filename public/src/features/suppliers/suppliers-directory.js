import { state } from '../../core/state.js';
import { can, choose, esc, icon, isAdmin, normalizeArabic, sanitizeForSpreadsheet } from '../../core/utils.js';
import { modalShell } from '../../shared/ui.js';
import {
  APPROVAL_STATUSES,
  CSI_DIVISIONS,
  PAYMENT_TERMS,
  SAUDI_CITIES,
  SUPPLIER_ROLES,
  badgeClassFor,
  buildWaHref,
  computeDisplayPrice,
  formatMoney,
  labelFor,
  ltrNum,
  safeExternalHref
} from './suppliers-catalog.js';

const DEFAULT_OFFICIAL_DIRECTORIES = [
  {
    nameAr: 'منصة مقاول (الهيئة السعودية للمقاولين)',
    nameEn: 'Muqawil (Saudi Contractors Authority)',
    url: 'https://muqawil.org/ar/contractors'
  },
  {
    nameAr: 'مدن — المصانع السعودية',
    nameEn: 'MODON Industrial Directory',
    url: 'https://modon.gov.sa/ar/Pages/default.aspx'
  },
  {
    nameAr: 'الدليل الصناعي السعودي',
    nameEn: 'Saudi Industrial Directory',
    url: 'https://industry.com.sa'
  },
  {
    nameAr: 'الصفحات الزرقاء السعودية',
    nameEn: 'Blue Pages Saudi Arabia',
    url: 'https://www.bluepages.com.sa'
  }
];

export function buildSupplierCardText(supplier) {
  if (!supplier) return '';
  const lines = [
    `${choose('المورد', 'Supplier')}: ${supplier.nameAr || supplier.nameEn || ''}`,
    supplier.phone ? `${choose('الهاتف', 'Phone')}: ${supplier.phone}` : '',
    supplier.whatsapp && supplier.whatsapp !== supplier.phone ? `${choose('واتساب', 'WhatsApp')}: ${supplier.whatsapp}` : '',
    (supplier.city || supplier.district || supplier.address)
      ? `${choose('الموقع', 'Location')}: ${[supplier.city, supplier.district, supplier.address].filter(Boolean).join(' - ')}`
      : '',
    supplier.mapsUrl ? `${choose('رابط الخريطة', 'Maps')}: ${supplier.mapsUrl}` : '',
    supplier.vatNumber ? `${choose('الرقم الضريبي (VAT)', 'VAT')}: ${supplier.vatNumber}` : '',
    supplier.iban ? `${choose('الآيبان (IBAN)', 'IBAN')}: ${supplier.iban}${supplier.bankName ? ` (${supplier.bankName})` : ''}` : ''
  ].filter(Boolean);
  return lines.join('\n');
}

function renderDiscoveryPanel(cache, uiState) {
  const placesConfigured = Boolean(cache?.placesConfigured);
  const config = cache?.discoverConfig || {};
  const citiesArr = Array.isArray(config.cities) ? config.cities : [];
  const hubsMap = config.cityHubs || {};
  const directories = Array.isArray(config.officialDirectories) && config.officialDirectories.length
    ? config.officialDirectories
    : DEFAULT_OFFICIAL_DIRECTORIES;

  const mode = uiState.discoverMode || 'hub';
  const selectedCity = uiState.discoverCity || 'الرياض';
  const matchedCity = citiesArr.find((c) => c.nameAr === selectedCity || c.nameEn === selectedCity || c.id === selectedCity);
  const cityHubs = Array.isArray(matchedCity?.hubs)
    ? matchedCity.hubs
    : (Array.isArray(hubsMap[selectedCity]?.hubs) ? hubsMap[selectedCity].hubs : []);
  const projects = (state.data?.projects || []).filter((p) => !p.deletedAt && !p.deleted_at);
  const results = Array.isArray(uiState.discoverResults) ? uiState.discoverResults : [];
  const selectedPlaceIds = uiState.selectedPlaceIds || new Set();

  return `
    <section class="sup-discovery-panel" aria-label="${choose('اكتشاف الموردين', 'Supplier Discovery')}">
      <div class="sup-header">
        <div class="sup-header-copy">
          <h3 class="panel-title">${choose('اكتشاف واستيراد الموردين', 'Discover & Import Suppliers')}</h3>
          <p class="panel-subtitle">${choose('ابحث في أسواق ومناطق المملكة الصناعية أو حول مواقع المشاريع واستورد الموردين بدون تكرار.', 'Search Saudi industrial hubs or around project sites and import deduplicated suppliers.')}</p>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-toggle-discovery" aria-label="${choose('إغلاق اللوحة', 'Close panel')}">
          ${icon('close', 14)}
        </button>
      </div>

      ${!placesConfigured ? `
        <div class="sup-notice-banner" role="status">
          ${icon('info', 18)}
          <div>
            <div style="font-weight:700;margin-bottom:4px;">${choose('البحث عبر خرائط قوقل (Google Places) غير مفعّل حالياً', 'Google Places Discovery is not configured yet')}</div>
            <div>${choose('يمكنك الاستمرار في إضافة الموردين يدوياً، واستخدام أداة إثراء بيانات التواصل من المواقع الإلكترونية، أو البحث عبر الأدلة السعودية الرسمية أدناه.', 'You can continue adding suppliers manually, enriching contacts from supplier websites, or browsing the official Saudi directories below.')}</div>
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-xs" data-action="sup-open-supplier-modal">
                ${icon('plus', 13)} <span>${choose('إضافة مورد يدوياً', 'Add Supplier Manually')}</span>
              </button>
            </div>
          </div>
        </div>
      ` : `
        <div class="sup-discovery-modes">
          <button type="button" class="btn btn-xs ${mode === 'hub' ? 'btn-primary' : 'btn-soft'}" data-action="sup-discover-mode" data-mode="hub">
            ${icon('pin', 13)} <span>${choose('حسب السوق / المنطقة الصناعية', 'By Industrial Hub')}</span>
          </button>
          <button type="button" class="btn btn-xs ${mode === 'project_radius' ? 'btn-primary' : 'btn-soft'}" data-action="sup-discover-mode" data-mode="project_radius">
            ${icon('compass', 13)} <span>${choose('حول موقع مشروع', 'Around Project Site')}</span>
          </button>
          <button type="button" class="btn btn-xs ${mode === 'city_quadtree' ? 'btn-primary' : 'btn-soft'}" data-action="sup-discover-mode" data-mode="city_quadtree">
            ${icon('globe', 13)} <span>${choose('مسح شامل للمدينة (تدريجي)', 'City Grid Scan (Step-by-Step)')}</span>
          </button>
        </div>

        <form data-form="sup-places-search" class="sup-discovery-form-grid">
          <div class="sup-field">
            <label>${choose('نشاط / مادة البحث *', 'Trade / Material Keyword *')}</label>
            <input type="text" name="query" required value="${esc(uiState.discoverQuery || '')}" placeholder="${choose('مثال: مصنع بلوك، رخام، مستلزمات كهرباء، مشاتل...', 'e.g. block factory, marble, electrical, nursery...')}" />
          </div>
          ${mode !== 'project_radius' ? `
            <div class="sup-field">
              <label>${choose('المدينة', 'City')}</label>
              <select name="city" data-sup-filter="discoverCity">
                ${SAUDI_CITIES.map((c) => `<option value="${esc(c)}" ${selectedCity === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
          ` : `
            <div class="sup-field">
              <label>${choose('المشروع', 'Project')}</label>
              <select name="projectId">
                <option value="">${choose('— اختر مشروعاً —', '— Select Project —')}</option>
                ${projects.map((p) => `<option value="${esc(p.id)}" ${uiState.discoverProjectId === p.id ? 'selected' : ''}>${esc(choose(p.nameAr || p.name, p.nameEn || p.name))}</option>`).join('')}
              </select>
            </div>
            <div class="sup-field">
              <label>${choose('نطاق البحث (كم)', 'Radius (km)')}</label>
              <select name="radiusKm">
                <option value="5" ${String(uiState.discoverRadiusKm || '15') === '5' ? 'selected' : ''}>5 km</option>
                <option value="15" ${String(uiState.discoverRadiusKm || '15') === '15' ? 'selected' : ''}>15 km</option>
                <option value="30" ${String(uiState.discoverRadiusKm || '15') === '30' ? 'selected' : ''}>30 km</option>
              </select>
            </div>
          `}
          ${mode === 'hub' ? `
            <div class="sup-field">
              <label>${choose('السوق / الحي الصناعي', 'Industrial Hub / District')}</label>
              ${cityHubs.length ? `
                <select name="hub">
                  <option value="">${choose('كل أسواق المدينة', 'All City Hubs')}</option>
                  ${cityHubs.map((h) => `<option value="${esc(h.id || h.nameAr || h.name)}">${esc(choose(h.nameAr || h.name, h.nameEn || h.name))}</option>`).join('')}
                </select>
              ` : `
                <input type="text" name="hub" value="${esc(uiState.discoverHub || '')}" placeholder="${choose('السلي، الصناعية الثانية، الخمرة...', 'Industrial area or district...')}" />
              `}
            </div>
          ` : ''}
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="submit" class="btn btn-primary btn-sm" ${uiState.discoverLoading ? 'disabled' : ''}>
              ${icon('search', 14)}
              <span>${uiState.discoverLoading ? choose('جاري البحث...', 'Searching...') : choose('بحث عن موردين', 'Search Places')}</span>
            </button>
          </div>
        </form>

        ${results.length ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;color:var(--muted);">
              ${choose('النتائج المرشحة:', 'Candidate Results:')} ${ltrNum(results.length)}
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${uiState.discoverHasMore ? `
                <button type="button" class="btn btn-soft btn-xs" data-action="sup-places-next" ${uiState.discoverLoading ? 'disabled' : ''}>
                  ${icon('refresh', 13)} <span>${choose('مسح المنطقة التالية / عرض المزيد', 'Scan Next Area / Load More')}</span>
                </button>
              ` : ''}
              <button type="button" class="btn btn-primary btn-xs" data-action="sup-places-import" ${selectedPlaceIds.size === 0 || uiState.discoverImporting ? 'disabled' : ''}>
                ${icon('download', 13)}
                <span>${uiState.discoverImporting ? choose('جاري الاستيراد...', 'Importing...') : `${choose('استيراد المحدد', 'Import Selected')} (${selectedPlaceIds.size})`}</span>
              </button>
            </div>
          </div>
          <div class="sup-places-results">
            ${results.map((place) => {
              const pid = place.googlePlaceId || place.placeId || place.id;
              const isDup = Boolean(place.isDuplicate || place.existingSupplierId);
              const checked = !isDup && selectedPlaceIds.has(pid);
              const mapsHref = safeExternalHref(place.mapsUrl || place.googleMapsUri);
              return `
                <div class="sup-place-row ${isDup ? 'is-duplicate' : ''}">
                  <label style="display:flex;align-items:flex-start;gap:10px;cursor:${isDup ? 'default' : 'pointer'};flex:1;min-width:0;">
                    <input type="checkbox" data-action="sup-place-toggle" data-place-id="${esc(pid)}" ${checked ? 'checked' : ''} ${isDup ? 'disabled' : ''} style="margin-top:3px;" />
                    <div style="min-width:0;">
                      <div style="font-weight:700;color:var(--ink);font-size:13px;">${esc(place.nameAr || place.displayName || place.name || '')}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">${esc(place.address || place.formattedAddress || '')}</div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                        ${typeof place.b2bScore === 'number' ? `<span class="badge ${place.b2bScore >= 60 ? 'badge-teal' : 'badge-neutral'}">B2B ${ltrNum(place.b2bScore)}</span>` : ''}
                        ${isDup ? `<span class="badge badge-amber">${choose('موجود مسبقاً في الدليل', 'Already in Directory')}</span>` : ''}
                        ${place.businessStatus && place.businessStatus !== 'OPERATIONAL' ? `<span class="badge badge-red">${esc(place.businessStatus)}</span>` : ''}
                      </div>
                    </div>
                  </label>
                  ${mapsHref ? `
                    <a href="${esc(mapsHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs" aria-label="${choose('عرض على الخريطة', 'View on Maps')}">
                      ${icon('external', 13)}
                    </a>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:end;">Powered by Google</div>
        ` : ''}
      `}

      <div class="sup-official-dirs">
        <span class="sup-official-dirs-label">${choose('الأدلة السعودية الرسمية:', 'Official Saudi Directories:')}</span>
        ${directories.map((dir) => {
          const href = safeExternalHref(dir.url);
          if (!href) return '';
          return `
            <a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs">
              ${icon('external', 12)}
              <span>${esc(choose(dir.nameAr || dir.name, dir.nameEn || dir.name))}</span>
            </a>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

export function renderDirectoryTab(cache, uiState) {
  const suppliers = Array.isArray(cache?.suppliers) ? cache.suppliers : [];
  const items = Array.isArray(cache?.items) ? cache.items : [];
  const rfqs = Array.isArray(cache?.rfqs) ? cache.rfqs : [];
  const canManage = can('manage_suppliers') || isAdmin();
  const canRfq = can('send_rfq') || isAdmin();

  const query = normalizeArabic(uiState.dirSearch || '');
  const cityFilter = uiState.dirCity || 'all';
  const csiFilter = uiState.dirCsi || 'all';
  const statusFilter = uiState.dirStatus || 'all';
  const roleFilter = uiState.dirRole || 'all';

  const cities = Array.from(new Set(suppliers.map((s) => s.city).filter(Boolean)));

  const filtered = suppliers.filter((s) => {
    if (cityFilter !== 'all' && s.city !== cityFilter) return false;
    if (statusFilter !== 'all' && s.approvalStatus !== statusFilter) return false;
    if (roleFilter !== 'all' && s.roleType !== roleFilter) return false;
    if (csiFilter !== 'all') {
      const divs = Array.isArray(s.csiDivisions) ? s.csiDivisions : [];
      if (!divs.includes(csiFilter)) return false;
    }
    if (query) {
      const hay = normalizeArabic([
        s.nameAr,
        s.nameEn,
        s.city,
        s.district,
        s.phone,
        s.email,
        s.vatNumber,
        ...(Array.isArray(s.tags) ? s.tags : []),
        ...(Array.isArray(s.csiDivisions) ? s.csiDivisions : [])
      ].filter(Boolean).join(' '));
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const preferredCount = suppliers.filter((s) => s.approvalStatus === 'preferred').length;
  const openRfqsCount = rfqs.filter((r) => r.status === 'open').length;

  const cardsHtml = filtered.map((s) => {
    const waHref = buildWaHref(s.whatsapp || s.phone);
    const telHref = s.phone ? `tel:${String(s.phone).replace(/[^\d+]/g, '')}` : '';
    const mapsHref = safeExternalHref(s.mapsUrl);
    const statusBadge = badgeClassFor(APPROVAL_STATUSES, s.approvalStatus || 'approved');
    const divs = Array.isArray(s.csiDivisions) ? s.csiDivisions : [];
    const tags = Array.isArray(s.tags) ? s.tags : [];
    const ratingVal = Number(s.internalRating || 0);

    return `
      <article class="sup-card ${s.approvalStatus === 'blacklisted' ? 'is-blacklisted' : ''}">
        <div class="sup-card-head">
          <div class="sup-card-title-wrap">
            <button type="button" class="sup-card-title" data-action="sup-open-drawer" data-id="${esc(s.id)}">
              ${esc(choose(s.nameAr, s.nameEn || s.nameAr))}
            </button>
            <div class="sup-card-sub">
              <span>${esc(labelFor(SUPPLIER_ROLES, s.roleType || 'wholesaler'))}</span>
              ${s.city ? `<span>• ${esc(s.city)}${s.district ? ` — ${esc(s.district)}` : ''}</span>` : ''}
            </div>
          </div>
          <div class="sup-card-badges">
            <span class="badge ${esc(statusBadge)}">${esc(labelFor(APPROVAL_STATUSES, s.approvalStatus || 'approved'))}</span>
            ${ratingVal > 0 ? `<span class="sup-rating-chip">${icon('award', 12)} ${ltrNum(ratingVal.toFixed(1))}</span>` : ''}
          </div>
        </div>

        <div class="sup-card-meta">
          ${s.phone ? `<div class="sup-meta-row">${icon('phone', 13)} ${ltrNum(s.phone)}</div>` : ''}
          ${s.email ? `<div class="sup-meta-row">${icon('mail', 13)} <span dir="ltr" class="sup-ltr-num">${esc(s.email)}</span></div>` : ''}
          <div class="sup-meta-row">
            ${icon('shield', 13)}
            <span>${esc(labelFor(PAYMENT_TERMS, s.paymentTermType || 'transfer'))}</span>
            ${s.zatcaCompliant ? `<span class="badge badge-teal" style="font-size:10px;">ZATCA</span>` : ''}
          </div>
        </div>

        ${(divs.length || tags.length) ? `
          <div class="sup-tags-row">
            ${divs.slice(0, 2).map((d) => `<span class="sup-tag">${esc(labelFor(CSI_DIVISIONS, d))}</span>`).join('')}
            ${tags.slice(0, 3).map((tag) => `<span class="sup-tag">${esc(tag)}</span>`).join('')}
          </div>
        ` : ''}

        <div class="sup-card-actions">
          ${telHref ? `
            <a href="${esc(telHref)}" class="btn btn-soft btn-xs">
              ${icon('phone', 13)} <span>${choose('اتصال', 'Call')}</span>
            </a>
          ` : ''}
          ${waHref ? `
            <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs">
              ${icon('message', 13)} <span>${choose('واتساب', 'WhatsApp')}</span>
            </a>
          ` : ''}
          ${mapsHref ? `
            <a href="${esc(mapsHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs" aria-label="${choose('الموقع على الخريطة', 'Map')}">
              ${icon('pin', 13)} <span>${choose('خريطة', 'Map')}</span>
            </a>
          ` : ''}
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-drawer" data-id="${esc(s.id)}">
            ${icon('eye', 13)} <span>${choose('الملف', 'Profile')}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  return `
    <div class="sup-kpi-grid">
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${choose('إجمالي الموردين', 'Total Suppliers')}</div>
          <div class="sup-kpi-value">${ltrNum(suppliers.length)}</div>
        </div>
        <span class="sup-kpi-icon">${icon('building', 18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${choose('الموردون المفضّلون', 'Preferred Vendors')}</div>
          <div class="sup-kpi-value">${ltrNum(preferredCount)}</div>
        </div>
        <span class="sup-kpi-icon">${icon('award', 18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${choose('طلبات تسعير مفتوحة', 'Open RFQs')}</div>
          <div class="sup-kpi-value">${ltrNum(openRfqsCount)}</div>
        </div>
        <span class="sup-kpi-icon">${icon('send', 18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${choose('أصناف الكتالوج', 'Catalog Items')}</div>
          <div class="sup-kpi-value">${ltrNum(items.length)}</div>
        </div>
        <span class="sup-kpi-icon">${icon('package', 18)}</span>
      </div>
    </div>

    ${uiState.discoveryOpen ? renderDiscoveryPanel(cache, uiState) : ''}

    <div class="sup-toolbar">
      <div class="sup-toolbar-filters">
        <div class="search-box">
          ${icon('search', 15)}
          <input type="search" data-sup-search="directory" value="${esc(uiState.dirSearch || '')}" placeholder="${choose('ابحث باسم المورد، المدينة، الجوال، الوسوم...', 'Search supplier, city, phone, tags...')}" />
        </div>
        <select class="filter-select" data-sup-filter="dirCity" aria-label="${choose('تصفية بالمدينة', 'Filter by city')}">
          <option value="all">${choose('كل المدن', 'All Cities')}</option>
          ${cities.map((c) => `<option value="${esc(c)}" ${cityFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
        <select class="filter-select" data-sup-filter="dirCsi" aria-label="${choose('تصفية بالتخصص', 'Filter by division')}">
          <option value="all">${choose('كل التخصصات', 'All Divisions')}</option>
          ${CSI_DIVISIONS.map((d) => `<option value="${esc(d.value)}" ${csiFilter === d.value ? 'selected' : ''}>${esc(choose(d.ar, d.en))}</option>`).join('')}
        </select>
        <select class="filter-select" data-sup-filter="dirStatus" aria-label="${choose('تصفية بالاعتماد', 'Filter by status')}">
          <option value="all">${choose('كل حالات الاعتماد', 'All Statuses')}</option>
          ${APPROVAL_STATUSES.map((st) => `<option value="${esc(st.value)}" ${statusFilter === st.value ? 'selected' : ''}>${esc(choose(st.ar, st.en))}</option>`).join('')}
        </select>
        <select class="filter-select" data-sup-filter="dirRole" aria-label="${choose('تصفية بالتصنيف', 'Filter by role')}">
          <option value="all">${choose('كل التصنيفات', 'All Roles')}</option>
          ${SUPPLIER_ROLES.map((r) => `<option value="${esc(r.value)}" ${roleFilter === r.value ? 'selected' : ''}>${esc(choose(r.ar, r.en))}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${canManage ? `
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-csv-import">
            ${icon('upload', 14)}
            <span>${choose('استيراد CSV', 'Import CSV')}</span>
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-toggle-discovery">
            ${icon('compass', 14)}
            <span>${choose('اكتشاف موردين', 'Discover Suppliers')}</span>
          </button>
        ` : ''}
        ${canRfq ? `
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-rfq-modal">
            ${icon('send', 14)}
            <span>${choose('طلب تسعير جديد', 'New RFQ')}</span>
          </button>
        ` : ''}
      </div>
    </div>

    ${filtered.length ? `
      <div class="sup-cards-grid">${cardsHtml}</div>
    ` : `
      <div class="sup-empty">
        ${icon('building', 28)}
        <h3>${choose('لا يوجد موردون مطابقون للبحث', 'No matching suppliers found')}</h3>
        <p>${choose('أضف مورديك المعتمدين أو استخدم لوحة الاكتشاف لبناء قاعدة بيانات الموردين.', 'Add your approved vendors or open the Discovery panel to build your supplier directory.')}</p>
        ${canManage ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-supplier-modal">
              ${icon('plus', 14)} <span>${choose('إضافة مورد جديد', 'Add Supplier')}</span>
            </button>
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-toggle-discovery">
              ${icon('compass', 14)} <span>${choose('فتح لوحة الاكتشاف', 'Open Discovery')}</span>
            </button>
          </div>
        ` : ''}
      </div>
    `}
  `;
}

export function renderSupplierDrawer(supplier, allItems = [], uiState = {}) {
  if (!supplier) return '';
  const canManage = can('manage_suppliers') || isAdmin();
  const canRfq = can('send_rfq') || isAdmin();
  const showVatIncl = state.suppliersVatIncl !== false;
  const supItems = allItems.filter((it) => it.supplierId === supplier.id);
  const waHref = buildWaHref(supplier.whatsapp || supplier.phone);
  const telHref = supplier.phone ? `tel:${String(supplier.phone).replace(/[^\d+]/g, '')}` : '';
  const mailHref = supplier.email ? `mailto:${encodeURIComponent(supplier.email)}` : '';
  const mapsHref = safeExternalHref(supplier.mapsUrl);
  const webHref = safeExternalHref(supplier.website);
  const statusBadge = badgeClassFor(APPROVAL_STATUSES, supplier.approvalStatus || 'approved');
  const contacts = Array.isArray(supplier.contacts) ? supplier.contacts : [];
  const ratingVal = Number(supplier.internalRating || 0);

  return `
    <div class="sup-drawer-backdrop" data-action="sup-close-drawer">
      <aside class="sup-drawer" role="dialog" aria-modal="true" aria-label="${esc(choose(supplier.nameAr, supplier.nameEn || supplier.nameAr))}" data-sup-drawer-panel="true">
        <div class="sup-drawer-head">
          <div style="min-width:0;">
            <h2 style="margin:0;font-size:17px;font-weight:800;color:var(--ink);">
              ${esc(choose(supplier.nameAr, supplier.nameEn || supplier.nameAr))}
            </h2>
            ${supplier.nameEn && state.lang === 'ar' ? `<div style="font-size:12px;color:var(--muted);margin-top:2px;">${esc(supplier.nameEn)}</div>` : ''}
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <span class="badge ${esc(statusBadge)}">${esc(labelFor(APPROVAL_STATUSES, supplier.approvalStatus || 'approved'))}</span>
              <span class="badge badge-neutral">${esc(labelFor(SUPPLIER_ROLES, supplier.roleType || 'wholesaler'))}</span>
              ${ratingVal > 0 ? `<span class="sup-rating-chip">${icon('award', 12)} ${ltrNum(ratingVal.toFixed(1))} (${ltrNum(supplier.ratingCount || 1)})</span>` : ''}
            </div>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-close-drawer" aria-label="${choose('إغلاق', 'Close')}">
            ${icon('close', 16)}
          </button>
        </div>

        <div class="sup-drawer-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-xs" data-action="sup-copy-card" data-id="${esc(supplier.id)}">
              ${icon('copy', 13)} <span>${choose('نسخ بطاقة المورد', 'Copy Supplier Card')}</span>
            </button>
            ${canRfq ? `
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rfq-modal" data-supplier-id="${esc(supplier.id)}">
                ${icon('send', 13)} <span>${choose('طلب تسعير', 'Send RFQ')}</span>
              </button>
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rate-modal" data-id="${esc(supplier.id)}">
                ${icon('award', 13)} <span>${choose('تقييم', 'Rate')}</span>
              </button>
            ` : ''}
            ${canManage && webHref ? `
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-enrich-website" data-id="${esc(supplier.id)}" ${uiState.enrichingId === supplier.id ? 'disabled' : ''}>
                ${icon('globe', 13)} <span>${uiState.enrichingId === supplier.id ? choose('جاري الفحص...', 'Enriching...') : choose('إثراء بيانات التواصل من الموقع', 'Enrich from Website')}</span>
              </button>
            ` : ''}
            ${canManage ? `
              <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-supplier-modal" data-id="${esc(supplier.id)}">
                ${icon('edit', 13)} <span>${choose('تعديل', 'Edit')}</span>
              </button>
              <button type="button" class="btn btn-danger btn-xs" data-action="sup-delete-supplier" data-id="${esc(supplier.id)}">
                ${icon('trash', 13)} <span>${choose('حذف', 'Delete')}</span>
              </button>
            ` : ''}
          </div>

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">${choose('بيانات التواصل والموقع', 'Contact & Location')}</h3>
            <div class="sup-kv-grid">
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('الهاتف / الجوال', 'Phone')}</span>
                <span class="sup-kv-val">${telHref ? `<a href="${esc(telHref)}">${ltrNum(supplier.phone)}</a>` : '—'}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('واتساب', 'WhatsApp')}</span>
                <span class="sup-kv-val">${waHref ? `<a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer">${ltrNum(supplier.whatsapp || supplier.phone)}</a>` : '—'}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('البريد الإلكتروني', 'Email')}</span>
                <span class="sup-kv-val">${mailHref ? `<a href="${esc(mailHref)}">${ltrNum(supplier.email)}</a>` : '—'}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('الموقع الإلكتروني', 'Website')}</span>
                <span class="sup-kv-val">${webHref ? `<a href="${esc(webHref)}" target="_blank" rel="noopener noreferrer">${esc(supplier.website)}</a>` : '—'}</span>
              </div>
              <div class="sup-kv-item" style="grid-column:1 / -1;">
                <span class="sup-kv-label">${choose('العنوان والمدينة', 'City & Address')}</span>
                <span class="sup-kv-val">
                  ${esc([supplier.city, supplier.district, supplier.address].filter(Boolean).join(' — ') || '—')}
                  ${mapsHref ? ` <a href="${esc(mapsHref)}" target="_blank" rel="noopener noreferrer" style="margin-inline-start:6px;color:var(--teal);">${choose('فتح الخريطة', 'Open Maps')}</a>` : ''}
                </span>
              </div>
            </div>
          </div>

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">${choose('البيانات المالية والضريبية', 'Financial & Compliance')}</h3>
            <div class="sup-kv-grid">
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('شروط الدفع', 'Payment Terms')}</span>
                <span class="sup-kv-val">${esc(labelFor(PAYMENT_TERMS, supplier.paymentTermType || 'transfer'))}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('الفوترة الإلكترونية', 'ZATCA')}</span>
                <span class="sup-kv-val">${supplier.zatcaCompliant ? choose('ملتزم (ZATCA)', 'Compliant') : choose('غير محدد', 'Not Specified')}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('الرقم الضريبي (VAT)', 'VAT Number')}</span>
                <span class="sup-kv-val">${ltrNum(supplier.vatNumber)}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${choose('السجل التجاري (CR)', 'CR Number')}</span>
                <span class="sup-kv-val">${ltrNum(supplier.crNumber)}</span>
              </div>
              <div class="sup-kv-item" style="grid-column:1 / -1;">
                <span class="sup-kv-label">${choose('الآيبان (IBAN) والبنك', 'IBAN & Bank')}</span>
                <span class="sup-kv-val">${supplier.iban ? `${ltrNum(supplier.iban)}${supplier.bankName ? ` — ${esc(supplier.bankName)}` : ''}` : '—'}</span>
              </div>
            </div>
          </div>

          ${contacts.length ? `
            <div class="sup-drawer-section">
              <h3 class="sup-drawer-section-title">${choose('جهات الاتصال المباشرة', 'Direct Contacts')}</h3>
              ${contacts.map((ct) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;padding:6px 0;border-bottom:1px solid var(--border-subtle);">
                  <div>
                    <strong>${esc(ct.name || '—')}</strong>
                    ${ct.role ? `<span style="color:var(--muted);margin-inline-start:6px;">(${esc(ct.role)})</span>` : ''}
                  </div>
                  <div>${ct.phone ? ltrNum(ct.phone) : ''}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">
              <span>${choose('أصناف المورد في الكتالوج', 'Supplier Catalog Items')} (${ltrNum(supItems.length)})</span>
              ${canManage ? `
                <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-item-modal" data-supplier-id="${esc(supplier.id)}">
                  ${icon('plus', 12)} <span>${choose('إضافة صنف', 'Add Item')}</span>
                </button>
              ` : ''}
            </h3>
            ${supItems.length ? supItems.map((it) => {
              const p = computeDisplayPrice(it.unitPrice, Boolean(it.vatIncluded), it.vatRate ?? 15, showVatIncl);
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;padding:7px 0;border-bottom:1px solid var(--border-subtle);">
                  <div>
                    <div style="font-weight:700;color:var(--ink);">${esc(choose(it.nameAr, it.nameEn || it.nameAr))}</div>
                    <div style="font-size:11px;color:var(--muted);">${esc(it.unit || 'حبة')}${it.sku ? ` • ${ltrNum(it.sku)}` : ''}</div>
                  </div>
                  <div style="font-weight:800;">${formatMoney(p, it.currency || 'SAR')}</div>
                </div>
              `;
            }).join('') : `<div style="font-size:12px;color:var(--muted);">${choose('لا توجد أصناف مسجلة لهذا المورد بعد.', 'No catalog items recorded for this supplier yet.')}</div>`}
          </div>

          ${supplier.notes ? `
            <div class="sup-drawer-section">
              <h3 class="sup-drawer-section-title">${choose('ملاحظات داخلية', 'Internal Notes')}</h3>
              <div style="font-size:12px;color:var(--ink-soft);white-space:pre-wrap;line-height:1.6;">${esc(supplier.notes)}</div>
            </div>
          ` : ''}
        </div>
      </aside>
    </div>
  `;
}

export function downloadSuppliersCsvTemplate() {
  const headers = [
    'nameAr',
    'nameEn',
    'city',
    'district',
    'phone',
    'whatsapp',
    'email',
    'roleType',
    'vatNumber',
    'crNumber',
    'website',
    'csiDivisions',
    'notes'
  ];
  const sampleRow = [
    'شركة الرياض لمواد البناء',
    'Riyadh Building Materials',
    'الرياض',
    'السلي',
    '+966500000001',
    '+966500000001',
    'sales@example.sa',
    'wholesaler',
    '300000000000003',
    '1010123456',
    'https://example.sa',
    '04;09',
    'مورد معتمد'
  ];
  const csvCell = (val) => {
    const safe = sanitizeForSpreadsheet(val === null || val === undefined ? '' : String(val));
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const csv = `\uFEFF${headers.map(csvCell).join(',')}\n${sampleRow.map(csvCell).join(',')}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'suppliers-import-template.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function openCsvImportModal() {
  const body = `
    <form data-form="sup-import-csv" id="sup-csv-import-form">
      <div class="sup-csv-toolbar">
        <div class="sup-csv-file-picker">
          <input type="file" id="sup-csv-file-input" accept=".csv,text/csv" data-sup-filter="csvFile" style="display:none;" />
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-pick-csv-file">
            ${icon('upload', 14)}
            <span>${choose('اختيار ملف CSV', 'Choose .csv File')}</span>
          </button>
          <span id="sup-csv-file-name" class="sup-csv-file-name">${choose('لم يتم اختيار ملف بعد', 'No file selected yet')}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-download-csv-template">
          ${icon('download', 13)}
          <span>${choose('تحميل نموذج CSV', 'Download Sample Template')}</span>
        </button>
      </div>

      <div class="sup-field" style="margin-top:12px;">
        <label for="sup-csv-textarea">${choose('محتوى CSV (الصق البيانات أو اختر ملفاً) *', 'CSV Content (paste text or pick a file) *')}</label>
        <textarea id="sup-csv-textarea" name="csvText" rows="8" dir="auto" required placeholder="nameAr,nameEn,city,district,phone,whatsapp,email,roleType,vatNumber,crNumber,website,csiDivisions,notes"></textarea>
        <div class="sup-helper-note">
          ${choose('الأعمدة المدعومة: nameAr, nameEn, city, district, phone, whatsapp, email, roleType, vatNumber, crNumber, website, csiDivisions, notes', 'Supported columns: nameAr, nameEn, city, district, phone, whatsapp, email, roleType, vatNumber, crNumber, website, csiDivisions, notes')}
        </div>
      </div>

      <div id="sup-csv-import-result" class="sup-import-result" hidden></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${choose('إغلاق', 'Close')}</button>
        <button type="submit" class="btn btn-primary" id="sup-csv-submit-btn">
          ${icon('upload', 14)}
          <span>${choose('بدء الاستيراد', 'Import Suppliers')}</span>
        </button>
      </div>
    </form>
  `;

  const root = document.getElementById('modal-root');
  if (root) {
    root.innerHTML = modalShell(
      choose('استيراد موردين CSV', 'Import Suppliers CSV'),
      choose('استورد قائمة الموردين دفعة واحدة مع كشف تلقائي للتكرار والتحقق من الصفوف.', 'Bulk import suppliers from CSV with automatic duplicate detection and row validation.'),
      body,
      'sup-csv-import-modal',
      'modal-lg'
    );
  }
}
