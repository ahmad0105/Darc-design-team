import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { can, choose, esc, icon, isAdmin } from '../../core/utils.js';
import { closeModal, showToast } from '../../shared/ui.js';
import {
  SAUDI_UNITS,
  TASK_SUPPLIER_STATUSES,
  badgeClassFor,
  buildWaHref,
  formatMoney,
  labelFor,
  openCatalogItemModal,
  openLinkTaskSupplierModal,
  openQuickRateModal,
  openQuoteParserModal,
  openSupplierFormModal,
  renderCatalogTab,
  renderParsedQuotePreview,
  renderParsedQuoteRow,
  safeExternalHref
} from './suppliers-catalog.js';
import {
  buildSupplierCardText,
  downloadSuppliersCsvTemplate,
  openCsvImportModal,
  renderDirectoryTab,
  renderSupplierDrawer
} from './suppliers-directory.js';
import {
  exportBidTabulationCsv,
  openRecordReplyModal,
  openRfqBuilderModal,
  renderRfqsTab
} from './suppliers-rfq.js';

const uiState = {
  dirSearch: '',
  dirCity: 'all',
  dirCsi: 'all',
  dirStatus: 'all',
  dirRole: 'all',
  catalogSearch: '',
  catalogSupplier: 'all',
  catalogCsi: 'all',
  catalogAvailability: 'all',
  rfqStatus: 'all',
  selectedRfqId: null,
  rfqQueueIndex: 0,
  drawerSupplierId: null,
  discoveryOpen: false,
  discoverMode: 'hub',
  discoverCity: 'الرياض',
  discoverHub: '',
  discoverProjectId: '',
  discoverRadiusKm: '15',
  discoverQuery: '',
  discoverResults: [],
  discoverNextPageToken: null,
  discoverQuadIndex: 0,
  discoverHasMore: false,
  discoverLoading: false,
  discoverImporting: false,
  selectedPlaceIds: new Set(),
  enrichingId: null,
  quoteParserContext: null,
  pendingAttachment: null
};

let _loadingPromise = null;

function hasAnySupplierAccess() {
  return can('view_suppliers') || can('send_rfq') || can('manage_suppliers') || isAdmin();
}

function getCache() {
  if (!state.suppliersCache) return null;
  return state.suppliersCache;
}

function rerenderSuppliersView() {
  if (typeof document === 'undefined' || state.view !== 'suppliers') return;
  const host = document.querySelector('[data-sup-root="true"]');
  if (!host) return;

  const activeEl = document.activeElement;
  const activeSearchKey = activeEl?.dataset?.supSearch || null;
  const selectionStart = activeSearchKey && typeof activeEl.selectionStart === 'number' ? activeEl.selectionStart : null;

  host.outerHTML = renderSuppliers();

  if (activeSearchKey) {
    const nextInput = document.querySelector(`[data-sup-search="${activeSearchKey}"]`);
    if (nextInput) {
      nextInput.focus();
      if (selectionStart !== null && typeof nextInput.setSelectionRange === 'function') {
        try { nextInput.setSelectionRange(selectionStart, selectionStart); } catch (_) {}
      }
    }
  }
}

export async function loadSuppliersData(force = false) {
  if (!hasAnySupplierAccess()) return null;
  if (!force && state.suppliersCache && !state.suppliersCache.stale) {
    return state.suppliersCache;
  }
  if (_loadingPromise && !force) return _loadingPromise;

  _loadingPromise = (async () => {
    try {
      const [supRes, itemsRes, rfqsRes] = await Promise.all([
        api('/api/suppliers', { silent: true }),
        api('/api/suppliers/items', { silent: true }),
        api('/api/suppliers/rfqs', { silent: true })
      ]);

      const suppliers = Array.isArray(supRes?.suppliers)
        ? supRes.suppliers
        : (Array.isArray(supRes?.data) ? supRes.data : (Array.isArray(supRes) ? supRes : []));
      const items = Array.isArray(itemsRes?.items)
        ? itemsRes.items
        : (Array.isArray(itemsRes?.data) ? itemsRes.data : (Array.isArray(itemsRes) ? itemsRes : []));
      const rfqs = Array.isArray(rfqsRes?.rfqs)
        ? rfqsRes.rfqs
        : (Array.isArray(rfqsRes?.data) ? rfqsRes.data : (Array.isArray(rfqsRes) ? rfqsRes : []));

      const placesConfigured = Boolean(supRes?.placesConfigured);
      const prevConfig = state.suppliersCache?.discoverConfig || null;

      state.suppliersCache = {
        suppliers,
        items,
        rfqs,
        placesConfigured,
        discoverConfig: prevConfig,
        loadedAt: Date.now(),
        stale: false
      };

      rerenderSuppliersView();
      return state.suppliersCache;
    } catch (err) {
      showToast(err?.message || choose('تعذر تحميل بيانات الموردين.', 'Failed to load suppliers data.'), 'error');
      return state.suppliersCache;
    } finally {
      _loadingPromise = null;
    }
  })();

  return _loadingPromise;
}

export function invalidateSuppliersCache() {
  if (state.suppliersCache) {
    state.suppliersCache.stale = true;
  }
  if (state.view === 'suppliers') {
    loadSuppliersData(true);
  }
}

export function renderSuppliers() {
  if (!hasAnySupplierAccess()) {
    return `
      <div class="sup-hub" data-sup-root="true">
        <div class="sup-empty">
          ${icon('lock', 28)}
          <h3>${choose('صلاحية الوصول مقيدة', 'Access Restricted')}</h3>
          <p>${choose('ليس لديك صلاحية لعرض قسم الموردين والمشتريات.', 'You do not have permission to view the Suppliers Hub.')}</p>
        </div>
      </div>
    `;
  }

  const cache = getCache();
  if (!cache) {
    loadSuppliersData(false);
    return `
      <div class="sup-hub" data-sup-root="true">
        <div class="sup-empty">
          ${icon('store', 28)}
          <h3>${choose('جاري تحميل بيانات الموردين والمشتريات...', 'Loading Suppliers & Procurement Hub...')}</h3>
          <p>${choose('يتم تحميل الدليل، طلبات التسعير، وكتالوج الأسعار عند الطلب.', 'Directory, RFQs, and price catalog load on demand.')}</p>
        </div>
      </div>
    `;
  }

  const activeTab = state.suppliersTab || 'directory';
  const canManage = can('manage_suppliers');
  const canRfq = can('send_rfq');
  const suppliers = Array.isArray(cache.suppliers) ? cache.suppliers : [];
  const items = Array.isArray(cache.items) ? cache.items : [];
  const rfqs = Array.isArray(cache.rfqs) ? cache.rfqs : [];
  const drawerSupplier = uiState.drawerSupplierId
    ? suppliers.find((s) => s.id === uiState.drawerSupplierId) || null
    : null;

  let tabContent = '';
  if (activeTab === 'rfqs') {
    tabContent = renderRfqsTab(cache, uiState);
  } else if (activeTab === 'catalog') {
    tabContent = renderCatalogTab(cache, uiState);
  } else {
    tabContent = renderDirectoryTab(cache, uiState);
  }

  return `
    <div class="sup-hub" data-sup-root="true">
      <div class="sup-header sup-no-print">
        <div class="sup-header-copy">
          <h1 class="sup-header-title">${icon('store', 20)} <span>${choose('الموردون والمشتريات', 'Suppliers & Procurement')}</span></h1>
          <p class="sup-header-sub">${choose('دليل الموردين المعتمدين، طلبات التسعير (RFQ)، ومقارنة أسعار السوق السعودي.', 'Approved vendor directory, multi-item RFQs, and Saudi market price catalog.')}</p>
        </div>
        <div class="sup-header-actions">
          ${canRfq ? `
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-rfq-modal">
              ${icon('send', 14)} <span>${choose('طلب تسعير جديد', 'New RFQ')}</span>
            </button>
          ` : ''}
          ${canManage ? `
            <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-supplier-modal">
              ${icon('plus', 14)} <span>${choose('إضافة مورد', 'Add Supplier')}</span>
            </button>
          ` : ''}
        </div>
      </div>

      <div class="sup-tabs-bar sup-no-print">
        <div class="sup-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${activeTab === 'directory'}" class="sup-tab-btn ${activeTab === 'directory' ? 'is-active' : ''}" data-action="sup-tab" data-tab="directory">
            ${icon('building', 15)}
            <span>${choose('دليل الموردين', 'Directory')}</span>
            <span class="sup-tab-count">${suppliers.length}</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'rfqs'}" class="sup-tab-btn ${activeTab === 'rfqs' ? 'is-active' : ''}" data-action="sup-tab" data-tab="rfqs">
            ${icon('send', 15)}
            <span>${choose('طلبات التسعير (RFQ)', 'RFQs')}</span>
            <span class="sup-tab-count">${rfqs.length}</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'catalog'}" class="sup-tab-btn ${activeTab === 'catalog' ? 'is-active' : ''}" data-action="sup-tab" data-tab="catalog">
            ${icon('package', 15)}
            <span>${choose('كتالوج الأسعار', 'Price Catalog')}</span>
            <span class="sup-tab-count">${items.length}</span>
          </button>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-refresh" aria-label="${choose('تحديث البيانات', 'Refresh data')}">
          ${icon('refresh', 14)} <span>${choose('تحديث', 'Refresh')}</span>
        </button>
      </div>

      ${tabContent}
      ${drawerSupplier ? renderSupplierDrawer(drawerSupplier, items, uiState) : ''}
    </div>
  `;
}

async function ensureDiscoverConfigLoaded() {
  if (!state.suppliersCache) await loadSuppliersData(false);
  if (state.suppliersCache?.discoverConfig) return state.suppliersCache.discoverConfig;
  try {
    const cfg = await api('/api/suppliers/discover/config', { silent: true });
    if (state.suppliersCache) {
      state.suppliersCache.discoverConfig = cfg;
      if (typeof cfg?.placesConfigured === 'boolean') {
        state.suppliersCache.placesConfigured = cfg.placesConfigured;
      }
    }
    return cfg;
  } catch (_) {
    return null;
  }
}

async function runPlacesSearch({ loadMore = false } = {}) {
  if (!uiState.discoverQuery.trim()) {
    showToast(choose('يرجى إدخال نشاط أو مادة البحث أولاً.', 'Please enter a trade or material keyword first.'), 'warning');
    return;
  }
  uiState.discoverLoading = true;
  rerenderSuppliersView();

  try {
    const params = new URLSearchParams();
    params.set('query', uiState.discoverQuery.trim());
    params.set('mode', uiState.discoverMode || 'hub');
    if (uiState.discoverMode === 'project_radius') {
      if (uiState.discoverProjectId) {
        params.set('projectId', uiState.discoverProjectId);
        const proj = (state.data?.projects || []).find((p) => p.id === uiState.discoverProjectId);
        const lat = proj?.lat ?? proj?.locationLat ?? proj?.customFields?.lat;
        const lng = proj?.lng ?? proj?.locationLng ?? proj?.customFields?.lng;
        if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
          params.set('lat', String(lat));
          params.set('lng', String(lng));
        }
      }
      params.set('radiusKm', String(uiState.discoverRadiusKm || '15'));
    } else {
      params.set('city', uiState.discoverCity || 'الرياض');
      if (uiState.discoverMode === 'hub' && uiState.discoverHub) {
        params.set('hubId', uiState.discoverHub);
      }
    }
    if (loadMore) {
      if (uiState.discoverNextPageToken) params.set('pageToken', uiState.discoverNextPageToken);
      if (uiState.discoverMode === 'city_quadtree') {
        params.set('step', String((uiState.discoverQuadIndex || 0) + 1));
      }
    } else {
      uiState.discoverQuadIndex = 0;
      uiState.discoverResults = [];
      uiState.selectedPlaceIds = new Set();
    }

    const res = await api(`/api/suppliers/discover/places?${params.toString()}`);
    if (state.suppliersCache && typeof res?.placesConfigured === 'boolean') {
      state.suppliersCache.placesConfigured = res.placesConfigured;
    }

    const incoming = Array.isArray(res?.places)
      ? res.places
      : (Array.isArray(res?.candidates) ? res.candidates : (Array.isArray(res?.results) ? res.results : []));

    if (loadMore) {
      const existingIds = new Set(uiState.discoverResults.map((p) => p.googlePlaceId || p.placeId || p.id));
      for (const item of incoming) {
        const pid = item.googlePlaceId || item.placeId || item.id;
        if (!existingIds.has(pid)) {
          uiState.discoverResults.push(item);
          existingIds.add(pid);
        }
      }
      if (uiState.discoverMode === 'city_quadtree') {
        uiState.discoverQuadIndex = (uiState.discoverQuadIndex || 0) + 1;
      }
    } else {
      uiState.discoverResults = incoming;
    }

    uiState.discoverNextPageToken = res?.nextPageToken || null;
    uiState.discoverHasMore = Boolean(res?.hasMore || res?.nextPageToken);

    if (res?.error) {
      showToast(res.error, 'error');
    } else if (!incoming.length) {
      showToast(choose('لم يتم العثور على نتائج جديدة لهذا البحث.', 'No new places found for this query.'), 'info');
    }
  } catch (err) {
    showToast(err?.message || choose('تعذر تنفيذ بحث خرائط قوقل.', 'Google Places search failed.'), 'error');
  } finally {
    uiState.discoverLoading = false;
    rerenderSuppliersView();
  }
}

async function copyTextToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(successMsg, 'success');
  } catch (_) {
    showToast(choose('تعذر النسخ إلى الحافظة.', 'Failed to copy to clipboard.'), 'error');
  }
}

export function renderTaskSuppliersCard(taskId, projectId = '') {
  if (!hasAnySupplierAccess()) return '';
  const canSend = can('send_rfq');
  const links = state.taskSuppliersCache?.[taskId];
  const isLoaded = Array.isArray(links);
  const count = isLoaded ? links.length : 0;

  const header = `
    <div class="task-side-card-head">
      <h3 style="display:inline-flex;align-items:center;gap:6px;">
        ${icon('store', 14)}
        <span>${choose('الموردون', 'Suppliers')}</span>
        <span class="task-side-count">(${count})</span>
      </h3>
      ${canSend ? `
        <div style="display:flex;gap:4px;align-items:center;">
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-link-task-modal" data-task-id="${esc(taskId)}" data-project-id="${esc(projectId)}">
            ${icon('link', 12)} <span>${choose('ربط مورد', 'Link')}</span>
          </button>
          <button type="button" class="btn btn-primary btn-xs" data-action="sup-open-rfq-for-task" data-task-id="${esc(taskId)}" data-project-id="${esc(projectId)}">
            ${icon('send', 12)} <span>${choose('طلب تسعير', 'RFQ')}</span>
          </button>
        </div>
      ` : ''}
    </div>
  `;

  if (!isLoaded) {
    return `${header}<div class="sup-task-card-empty"><span>${choose('جاري تحميل الموردين المرتبطين...', 'Loading linked suppliers...')}</span></div>`;
  }

  if (!links.length) {
    return `
      ${header}
      <div class="sup-task-card-empty">
        <span>${choose('لا يوجد موردون مرتبطون بهذه المهمة بعد.', 'No suppliers linked to this task yet.')}</span>
      </div>
    `;
  }

  const rows = links.map((link) => {
    const sup = link.supplier || {};
    const supName = choose(sup.nameAr || link.supplierNameAr || '—', sup.nameEn || sup.nameAr || link.supplierNameEn || link.supplierNameAr || '—');
    const waHref = safeExternalHref(link.waLink) || buildWaHref(sup.whatsapp || sup.phone || link.supplierPhone);
    const statusBadge = badgeClassFor(TASK_SUPPLIER_STATUSES, link.status || 'shortlisted');
    const quotedVal = Number(link.quotedAmount);

    return `
      <div class="sup-task-row">
        <div class="sup-task-row-info">
          <div class="sup-task-row-name">${esc(supName)}</div>
          <div class="sup-task-row-meta">
            <span class="badge ${esc(statusBadge)}" style="font-size:10px;">${esc(labelFor(TASK_SUPPLIER_STATUSES, link.status || 'shortlisted'))}</span>
            ${Number.isFinite(quotedVal) && quotedVal > 0 ? `<span>${formatMoney(quotedVal, link.currency || 'SAR')}</span>` : ''}
            ${link.roleNote ? `<span>• ${esc(link.roleNote)}</span>` : ''}
          </div>
        </div>
        <div class="sup-task-row-actions">
          ${waHref ? `
            <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs" aria-label="${choose('واتساب', 'WhatsApp')}">
              ${icon('message', 12)}
            </a>
          ` : ''}
          ${canSend && link.status === 'delivered' ? `
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rate-modal" data-id="${esc(link.supplierId)}" data-name="${esc(supName)}" aria-label="${choose('تقييم المورد', 'Rate supplier')}">
              ${icon('award', 12)}
            </button>
          ` : ''}
          ${canSend ? `
            <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-unlink-task" data-task-id="${esc(taskId)}" data-link-id="${esc(link.id)}" aria-label="${choose('إلغاء الربط', 'Unlink')}">
              ${icon('close', 12)}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  return `${header}<div class="sup-task-list">${rows}</div>`;
}

export async function loadTaskSuppliers(taskId) {
  if (!taskId || !hasAnySupplierAccess()) return [];
  try {
    const res = await api(`/api/suppliers/tasks/${encodeURIComponent(taskId)}`, { silent: true });
    const links = Array.isArray(res?.links)
      ? res.links
      : (Array.isArray(res?.suppliers) ? res.suppliers : (Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : [])));

    if (!state.taskSuppliersCache) state.taskSuppliersCache = {};
    state.taskSuppliersCache[taskId] = links;

    const panel = document.querySelector(`[data-task-panel="suppliers"][data-task-id="${taskId}"]`)
      || document.querySelector('[data-task-panel="suppliers"]');
    if (panel) {
      const projectId = panel.dataset.projectId || '';
      panel.innerHTML = renderTaskSuppliersCard(taskId, projectId);
    }
    const tabCountEl = document.getElementById('task-tab-suppliers-count');
    if (tabCountEl) {
      tabCountEl.textContent = `(${links.length})`;
    }
    return links;
  } catch (_) {
    return state.taskSuppliersCache?.[taskId] || [];
  }
}

export async function openRfqModalForTask(taskId, projectId = '') {
  if (!can('send_rfq')) {
    showToast(choose('ليس لديك صلاحية إنشاء طلبات التسعير.', 'You do not have permission to create RFQs.'), 'error');
    return;
  }
  await loadSuppliersData(false);
  const task = (state.data?.tasks || []).find((t) => t.id === taskId);
  const title = task ? choose(task.titleAr || task.title || '', task.titleEn || task.title || '') : '';
  const linked = Array.isArray(state.taskSuppliersCache?.[taskId]) ? state.taskSuppliersCache[taskId] : [];
  const supplierIds = linked.map((l) => l.supplierId).filter(Boolean);
  openRfqBuilderModal(
    {
      taskId,
      projectId: projectId || task?.projectId || '',
      title,
      supplierIds
    },
    state.suppliersCache?.suppliers || []
  );
}

export async function handleSuppliersAction(action, target, e) {
  if (!action || !action.startsWith('sup-')) return;

  const cache = state.suppliersCache;
  const suppliers = cache?.suppliers || [];
  const rfqs = cache?.rfqs || [];

  switch (action) {
    case 'sup-tab': {
      const nextTab = target?.dataset?.tab;
      if (['directory', 'rfqs', 'catalog'].includes(nextTab)) {
        state.suppliersTab = nextTab;
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-refresh': {
      await loadSuppliersData(true);
      showToast(choose('تم تحديث بيانات الموردين.', 'Suppliers data refreshed.'), 'info');
      break;
    }

    case 'sup-toggle-vat': {
      state.suppliersVatIncl = state.suppliersVatIncl === false;
      rerenderSuppliersView();
      break;
    }

    case 'sup-open-drawer': {
      const id = target?.dataset?.id;
      if (id) {
        uiState.drawerSupplierId = id;
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-close-drawer': {
      if (e && target?.classList?.contains('sup-drawer-backdrop') && e.target !== target) return;
      uiState.drawerSupplierId = null;
      rerenderSuppliersView();
      break;
    }

    case 'sup-copy-card': {
      const id = target?.dataset?.id;
      const sup = suppliers.find((s) => s.id === id);
      if (sup) {
        await copyTextToClipboard(
          buildSupplierCardText(sup),
          choose('تم نسخ بطاقة المورد بنجاح.', 'Supplier card copied to clipboard.')
        );
      }
      break;
    }

    case 'sup-open-supplier-modal': {
      if (!can('manage_suppliers')) return;
      const id = target?.dataset?.id || '';
      const existing = id ? suppliers.find((s) => s.id === id) || null : null;
      openSupplierFormModal(existing);
      break;
    }

    case 'sup-delete-supplier': {
      if (!can('manage_suppliers')) return;
      const id = target?.dataset?.id;
      if (!id) return;
      if (typeof window !== 'undefined' && !window.confirm(choose('هل تريد نقل هذا المورد وأصنافه إلى سلة المحذوفات؟', 'Move this supplier and its catalog items to Trash?'))) {
        return;
      }
      try {
        await api(`/api/suppliers/${encodeURIComponent(id)}`, { method: 'DELETE' });
        uiState.drawerSupplierId = null;
        showToast(choose('تم نقل المورد إلى سلة المحذوفات.', 'Supplier moved to Trash.'), 'success');
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حذف المورد.', 'Failed to delete supplier.'), 'error');
      }
      break;
    }

    case 'sup-enrich-website': {
      if (!can('manage_suppliers')) return;
      const id = target?.dataset?.id;
      if (!id) return;
      uiState.enrichingId = id;
      rerenderSuppliersView();
      try {
        const res = await api(`/api/suppliers/${encodeURIComponent(id)}/enrich-website`, {
          method: 'POST',
          body: JSON.stringify({ apply: true })
        });
        const emailsCount = Array.isArray(res?.emails) ? res.emails.length : (res?.extracted?.emails?.length || 0);
        const waCount = Array.isArray(res?.whatsappLinks) ? res.whatsappLinks.length : (res?.extracted?.whatsappLinks?.length || 0);
        const vatCount = Array.isArray(res?.vatNumbers) ? res.vatNumbers.length : (res?.extracted?.vatNumber ? 1 : 0);
        const foundCount = emailsCount + waCount + vatCount;
        showToast(
          foundCount > 0
            ? choose('تم إثراء بيانات التواصل من الموقع بنجاح.', 'Contact details enriched from website.')
            : choose('تم فحص الموقع ولم يتم العثور على بيانات إضافية جديدة.', 'Website scanned; no new contact details found.'),
          foundCount > 0 ? 'success' : 'info'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر إثراء بيانات الموقع.', 'Website enrichment failed.'), 'error');
      } finally {
        uiState.enrichingId = null;
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-toggle-discovery': {
      if (!can('manage_suppliers')) return;
      uiState.discoveryOpen = !uiState.discoveryOpen;
      if (uiState.discoveryOpen) {
        await ensureDiscoverConfigLoaded();
      }
      rerenderSuppliersView();
      break;
    }

    case 'sup-discover-mode': {
      const mode = target?.dataset?.mode;
      if (['hub', 'project_radius', 'city_quadtree'].includes(mode)) {
        uiState.discoverMode = mode;
        uiState.discoverResults = [];
        uiState.discoverNextPageToken = null;
        uiState.discoverHasMore = false;
        uiState.selectedPlaceIds = new Set();
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-places-next': {
      await runPlacesSearch({ loadMore: true });
      break;
    }

    case 'sup-place-toggle': {
      const pid = target?.dataset?.placeId;
      if (!pid) return;
      if (target.checked) uiState.selectedPlaceIds.add(pid);
      else uiState.selectedPlaceIds.delete(pid);
      rerenderSuppliersView();
      break;
    }

    case 'sup-places-import': {
      if (!can('manage_suppliers') || uiState.selectedPlaceIds.size === 0) return;
      uiState.discoverImporting = true;
      rerenderSuppliersView();
      try {
        const selected = uiState.discoverResults.filter((p) => uiState.selectedPlaceIds.has(p.googlePlaceId || p.placeId || p.id));
        const res = await api('/api/suppliers/discover/import', {
          method: 'POST',
          body: JSON.stringify({
            places: selected,
            city: uiState.discoverCity || 'الرياض'
          })
        });
        const importedCount = Array.isArray(res?.imported) ? res.imported.length : (res?.importedCount || selected.length);
        uiState.selectedPlaceIds = new Set();
        showToast(
          choose(`تم استيراد ${importedCount} مورد بنجاح.`, `Imported ${importedCount} suppliers successfully.`),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر استيراد الموردين المحددين.', 'Failed to import selected places.'), 'error');
      } finally {
        uiState.discoverImporting = false;
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-open-item-modal': {
      if (!can('manage_suppliers')) return;
      await loadSuppliersData(false);
      const itemId = target?.dataset?.itemId || '';
      const supplierId = target?.dataset?.supplierId || '';
      const existing = itemId ? (state.suppliersCache?.items || []).find((it) => it.id === itemId) || null : null;
      openCatalogItemModal(existing, state.suppliersCache?.suppliers || [], supplierId);
      break;
    }

    case 'sup-delete-item': {
      if (!can('manage_suppliers')) return;
      const itemId = target?.dataset?.itemId;
      if (!itemId) return;
      if (typeof window !== 'undefined' && !window.confirm(choose('هل تريد حذف هذا الصنف من الكتالوج؟', 'Delete this catalog item?'))) {
        return;
      }
      try {
        await api(`/api/suppliers/items/${encodeURIComponent(itemId)}`, { method: 'DELETE' });
        showToast(choose('تم حذف الصنف من الكتالوج.', 'Catalog item deleted.'), 'success');
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حذف الصنف.', 'Failed to delete item.'), 'error');
      }
      break;
    }

    case 'sup-open-rate-modal': {
      if (!can('send_rfq')) return;
      const id = target?.dataset?.id;
      if (!id) return;
      const sup = suppliers.find((s) => s.id === id);
      const supName = target?.dataset?.name || (sup ? choose(sup.nameAr, sup.nameEn || sup.nameAr) : '');
      openQuickRateModal(id, supName);
      break;
    }

    case 'sup-open-rfq-modal': {
      if (!can('send_rfq')) return;
      await loadSuppliersData(false);
      const supplierId = target?.dataset?.supplierId;
      openRfqBuilderModal(
        { supplierIds: supplierId ? [supplierId] : [] },
        state.suppliersCache?.suppliers || []
      );
      break;
    }

    case 'sup-open-rfq-for-task': {
      const taskId = target?.dataset?.taskId;
      const projectId = target?.dataset?.projectId || '';
      await openRfqModalForTask(taskId, projectId);
      break;
    }

    case 'sup-open-link-task-modal': {
      if (!can('send_rfq')) return;
      const taskId = target?.dataset?.taskId;
      const projectId = target?.dataset?.projectId || '';
      await loadSuppliersData(false);
      openLinkTaskSupplierModal(taskId, projectId, state.suppliersCache?.suppliers || []);
      break;
    }

    case 'sup-unlink-task': {
      if (!can('send_rfq')) return;
      const taskId = target?.dataset?.taskId;
      const linkId = target?.dataset?.linkId;
      if (!taskId || !linkId) return;
      try {
        await api(`/api/suppliers/tasks/${encodeURIComponent(taskId)}/${encodeURIComponent(linkId)}`, { method: 'DELETE' });
        showToast(choose('تم إلغاء ربط المورد بالمهمة.', 'Supplier unlinked from task.'), 'success');
        await loadTaskSuppliers(taskId);
      } catch (err) {
        showToast(err?.message || choose('تعذر إلغاء ربط المورد.', 'Failed to unlink supplier.'), 'error');
      }
      break;
    }

    case 'sup-select-rfq': {
      const rfqId = target?.dataset?.id;
      if (rfqId) {
        uiState.selectedRfqId = rfqId;
        uiState.rfqQueueIndex = 0;
        rerenderSuppliersView();
      }
      break;
    }

    case 'sup-rfq-add-row': {
      const list = document.getElementById('sup-rfq-items-list');
      if (!list) return;
      const row = document.createElement('div');
      row.className = 'sup-rfq-item-row';
      row.setAttribute('data-rfq-item-row', 'true');
      row.innerHTML = `
        <input type="text" name="itemName" placeholder="${choose('اسم المادة / البند', 'Material / Item')}" />
        <input type="number" name="itemQty" dir="ltr" min="1" step="any" value="1" placeholder="${choose('الكمية', 'Qty')}" />
        <select name="itemUnit">
          ${SAUDI_UNITS.map((u) => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}
        </select>
        <input type="text" name="itemNotes" placeholder="${choose('مواصفات / ملاحظة', 'Specs / Note')}" />
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-remove-row" aria-label="${choose('حذف البند', 'Remove row')}">${icon('close', 13)}</button>
      `;
      list.appendChild(row);
      break;
    }

    case 'sup-rfq-remove-row': {
      const row = target?.closest?.('[data-rfq-item-row="true"]');
      const list = document.getElementById('sup-rfq-items-list');
      if (row && list && list.querySelectorAll('[data-rfq-item-row="true"]').length > 1) {
        row.remove();
      }
      break;
    }

    case 'sup-rfq-match': {
      const queryEl = document.getElementById('sup-rfq-match-query');
      const statusEl = document.getElementById('sup-rfq-match-status');
      const query = queryEl?.value?.trim() || '';
      if (!query) {
        showToast(choose('أدخل وصف المادة أو الاحتياج أولاً.', 'Enter a material or need description first.'), 'warning');
        return;
      }
      if (statusEl) statusEl.textContent = choose('جاري ترشيح الموردين المطابقين...', 'Matching relevant suppliers...');
      try {
        const res = await api(`/api/suppliers/rfqs/match?query=${encodeURIComponent(query)}`);
        const matched = Array.isArray(res?.matches) ? res.matches : (Array.isArray(res?.suppliers) ? res.suppliers : []);
        const matchedIds = new Set(matched.map((m) => m.id || m.supplierId));
        const container = document.getElementById('sup-rfq-suppliers-checklist');
        if (container) {
          container.querySelectorAll('input[name="supplierIds"]').forEach((cb) => {
            cb.checked = matchedIds.has(cb.value);
          });
        }
        if (statusEl) {
          statusEl.textContent = matched.length
            ? choose(`تم ترشيح ${matched.length} مورد مطابق وتحديدهم تلقائياً.`, `Matched and selected ${matched.length} relevant suppliers.`)
            : choose('لم يتم العثور على مطابقات مباشرة؛ يمكنك التحديد يدوياً أو استخدام لوحة الاكتشاف.', 'No direct matches found; select manually or use Discovery.');
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = '';
        showToast(err?.message || choose('تعذر ترشيح الموردين.', 'Supplier matching failed.'), 'error');
      }
      break;
    }

    case 'sup-rfq-queue-next': {
      uiState.rfqQueueIndex = (uiState.rfqQueueIndex || 0) + 1;
      rerenderSuppliersView();
      break;
    }

    case 'sup-rfq-copy-msg': {
      const rfqId = target?.dataset?.rfqId;
      const recipientId = target?.dataset?.recipientId;
      const rfq = rfqs.find((r) => r.id === rfqId);
      const rec = rfq?.recipients?.find((rc) => rc.id === recipientId);
      const text = rec?.personalizedMessage || rfq?.messageBody || '';
      if (text) {
        await copyTextToClipboard(text, choose('تم نسخ رسالة طلب التسعير.', 'RFQ message copied.'));
      }
      break;
    }

    case 'sup-rfq-mark-sent':
    case 'sup-rfq-skip': {
      if (!can('send_rfq')) return;
      const rfqId = target?.dataset?.rfqId;
      const recipientId = target?.dataset?.recipientId;
      if (!rfqId || !recipientId) return;
      const nextStatus = action === 'sup-rfq-mark-sent' ? 'sent' : 'skipped';
      try {
        await api(`/api/suppliers/rfqs/${encodeURIComponent(rfqId)}/recipients/${encodeURIComponent(recipientId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus })
        });
        uiState.rfqQueueIndex = 0;
        showToast(
          nextStatus === 'sent'
            ? choose('تم تأكيد إرسال الطلب للمورد.', 'Marked as sent.')
            : choose('تم تخطي المورد في الطابور.', 'Supplier skipped.'),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر تحديث حالة المستلم.', 'Failed to update recipient status.'), 'error');
      }
      break;
    }

    case 'sup-open-reply-modal': {
      if (!can('send_rfq')) return;
      const rfqId = target?.dataset?.rfqId;
      const recipientId = target?.dataset?.recipientId;
      const rfq = rfqs.find((r) => r.id === rfqId);
      const rec = rfq?.recipients?.find((rc) => rc.id === recipientId);
      if (!rfq || !rec) return;
      const sup = suppliers.find((s) => s.id === rec.supplierId) || rec.supplier;
      const supName = sup
        ? choose(sup.nameAr, sup.nameEn || sup.nameAr)
        : choose(rec.supplierNameAr || '', rec.supplierNameEn || rec.supplierNameAr || '');
      openRecordReplyModal(rfqId, rec, supName);
      break;
    }

    case 'sup-rfq-award': {
      if (!can('manage_suppliers')) return;
      const rfqId = target?.dataset?.rfqId;
      const recipientId = target?.dataset?.recipientId;
      if (!rfqId || !recipientId) return;
      if (typeof window !== 'undefined' && !window.confirm(choose('هل تريد ترسية طلب التسعير على هذا المورد وتحديث الكتالوج والمهمة تلقائياً؟', 'Award this RFQ to this supplier and update catalog & task automatically?'))) {
        return;
      }
      try {
        await api(`/api/suppliers/rfqs/${encodeURIComponent(rfqId)}/recipients/${encodeURIComponent(recipientId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ action: 'award' })
        });
        showToast(choose('تمت الترسية وتحديث سجل الأسعار بنجاح.', 'RFQ awarded and price history updated.'), 'success');
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر تنفيذ الترسية.', 'Failed to award RFQ.'), 'error');
      }
      break;
    }

    case 'sup-rfq-print': {
      if (typeof window !== 'undefined' && typeof window.print === 'function') {
        window.print();
      }
      break;
    }

    case 'sup-rfq-csv': {
      const rfqId = target?.dataset?.rfqId;
      const rfq = rfqs.find((r) => r.id === rfqId);
      if (rfq) {
        const map = new Map(suppliers.map((s) => [s.id, s]));
        exportBidTabulationCsv(rfq, map);
        showToast(choose('تم تصدير جدول تفريغ الأسعار بصيغة CSV.', 'Bid Tabulation exported to CSV.'), 'success');
      }
      break;
    }

    case 'sup-open-csv-import': {
      if (!(can('manage_suppliers') || isAdmin())) return;
      openCsvImportModal();
      break;
    }

    case 'sup-pick-csv-file': {
      const input = document.getElementById('sup-csv-file-input');
      if (input) input.click();
      break;
    }

    case 'sup-download-csv-template': {
      downloadSuppliersCsvTemplate();
      showToast(choose('تم تحميل نموذج CSV للموردين.', 'Suppliers CSV template downloaded.'), 'info');
      break;
    }

    case 'sup-open-quote-parser': {
      const mode = target?.dataset?.mode === 'rfq' ? 'rfq' : 'catalog';
      if (mode === 'catalog' && !(can('manage_suppliers') || isAdmin())) return;
      if (mode === 'rfq' && !(can('send_rfq') || can('manage_suppliers') || isAdmin())) return;
      await loadSuppliersData(false);
      const rfqId = target?.dataset?.rfqId || '';
      const recipientId = target?.dataset?.recipientId || '';
      const supplierName = target?.dataset?.supplierName || '';
      let existingReplyValues = null;
      if (mode === 'rfq') {
        const replyForm = document.querySelector('form[data-form="sup-record-reply"]');
        if (replyForm) {
          const rfd = new FormData(replyForm);
          existingReplyValues = {
            deliveryFee: rfd.get('deliveryFee'),
            deliveryScope: rfd.get('deliveryScope'),
            leadTimeDays: rfd.get('leadTimeDays'),
            validUntil: rfd.get('validUntil'),
            notes: rfd.get('notes')
          };
        }
      }
      uiState.quoteParserContext = {
        mode,
        rfqId,
        recipientId,
        supplierName,
        existingReplyValues
      };
      openQuoteParserModal(
        { mode, rfqId, recipientId, supplierName },
        state.suppliersCache?.suppliers || []
      );
      break;
    }

    case 'sup-qp-add-row': {
      const tbody = document.getElementById('sup-qp-tbody');
      if (!tbody) return;
      const defaultVat = Boolean(document.getElementById('sup-qp-vat')?.checked);
      tbody.insertAdjacentHTML('beforeend', renderParsedQuoteRow({ vatIncluded: defaultVat }));
      break;
    }

    case 'sup-qp-remove-row': {
      const row = target?.closest?.('tr[data-qp-row="true"]');
      const tbody = document.getElementById('sup-qp-tbody');
      if (row && tbody && tbody.querySelectorAll('tr[data-qp-row="true"]').length > 1) {
        row.remove();
      }
      break;
    }

    case 'sup-save-parsed-items': {
      if (!(can('send_rfq') || can('manage_suppliers') || isAdmin())) return;
      const tbody = document.getElementById('sup-qp-tbody');
      if (!tbody) return;
      const rows = Array.from(tbody.querySelectorAll('tr[data-qp-row="true"]'));
      const parsedItems = rows.map((tr) => ({
        nameAr: tr.querySelector('[data-qp-field="nameAr"]')?.value?.trim() || '',
        unit: tr.querySelector('[data-qp-field="unit"]')?.value || 'حبة',
        unitPrice: Number(tr.querySelector('[data-qp-field="unitPrice"]')?.value),
        vatIncluded: Boolean(tr.querySelector('[data-qp-field="vatIncluded"]')?.checked)
      })).filter((it) => it.nameAr && Number.isFinite(it.unitPrice) && it.unitPrice >= 0);

      if (!parsedItems.length) {
        showToast(choose('يرجى التحقق من وجود صنف واحد على الأقل باسم وسعر صحيح.', 'Please ensure at least one item has a valid name and price.'), 'warning');
        return;
      }

      const ctx = uiState.quoteParserContext || { mode: 'catalog' };
      if (ctx.mode === 'rfq' && ctx.rfqId && ctx.recipientId) {
        const total = Math.round(parsedItems.reduce((sum, it) => sum + it.unitPrice, 0) * 100) / 100;
        const allVatIncl = parsedItems.every((it) => it.vatIncluded);
        const lines = parsedItems.map((it) => `- ${it.nameAr} (${it.unit}): ${it.unitPrice.toFixed(2)} SAR${it.vatIncluded ? ' [VAT incl.]' : ''}`);
        const prevNotes = String(ctx.existingReplyValues?.notes || '').trim();
        const combinedNotes = [prevNotes, lines.join('\n')].filter(Boolean).join('\n\n');
        const rfq = rfqs.find((r) => r.id === ctx.rfqId);
        const existingRec = rfq?.recipients?.find((rc) => rc.id === ctx.recipientId) || { id: ctx.recipientId };
        const prefilledRec = {
          ...existingRec,
          ...(ctx.existingReplyValues || {}),
          repliedPrice: total > 0 ? total : existingRec.repliedPrice,
          repliedVatIncluded: allVatIncl,
          notes: combinedNotes
        };
        openRecordReplyModal(ctx.rfqId, prefilledRec, ctx.supplierName || '');
        showToast(
          choose(`تم استيراد ${parsedItems.length} صنف وتعبئة نموذج الرد.`, `Imported ${parsedItems.length} items into the reply form.`),
          'success'
        );
        return;
      }

      if (!(can('manage_suppliers') || isAdmin())) return;
      const supplierId = document.getElementById('sup-qp-supplier')?.value || '';
      if (!supplierId) {
        showToast(choose('يرجى اختيار المورد المستهدف أولاً.', 'Please select a target supplier first.'), 'warning');
        return;
      }
      const saveBtn = document.getElementById('sup-qp-save-btn');
      if (saveBtn) saveBtn.disabled = true;
      try {
        let savedCount = 0;
        for (const item of parsedItems) {
          await api(`/api/suppliers/${encodeURIComponent(supplierId)}/items`, {
            method: 'POST',
            body: JSON.stringify(item)
          });
          savedCount += 1;
        }
        closeModal();
        showToast(
          choose(`تم اعتماد وحفظ ${savedCount} صنف في الكتالوج.`, `Approved and saved ${savedCount} catalog items.`),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حفظ الأصناف المستخرجة.', 'Failed to save parsed items.'), 'error');
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
      break;
    }

    case 'sup-dispatch-direct': {
      if (!(can('send_rfq') || isAdmin())) return;
      const rfqId = target?.dataset?.rfqId;
      const channel = target?.dataset?.channel || 'whatsapp';
      if (!rfqId) return;
      if (target) target.disabled = true;
      try {
        const res = await api(`/api/suppliers/rfqs/${encodeURIComponent(rfqId)}/dispatch-direct`, {
          method: 'POST',
          body: JSON.stringify({ channel })
        });
        const queuedCount = Number(res?.queuedCount || 0);
        const workingNote = res?.isWorkingHoursNow === false
          ? choose(' (سيبدأ الإرسال تلقائياً خلال ساعات العمل 8 ص – 8 م AST)', ' (will send during Saudi working hours 8am–8pm AST)')
          : '';
        showToast(
          choose(`تمت جدولة ${queuedCount} رسالة للإرسال المباشر المتباعد.${workingNote}`, `Scheduled ${queuedCount} direct messages.${workingNote}`),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر جدولة الإرسال المباشر.', 'Failed to schedule direct dispatch.'), 'error');
      } finally {
        if (target) target.disabled = false;
      }
      break;
    }

    case 'sup-pause-rfq-queue': {
      if (!(can('send_rfq') || isAdmin())) return;
      const rfqId = target?.dataset?.rfqId;
      if (!rfqId) return;
      if (target) target.disabled = true;
      try {
        const res = await api(`/api/suppliers/rfqs/${encodeURIComponent(rfqId)}/pause-queue`, {
          method: 'POST',
          body: JSON.stringify({})
        });
        const pausedCount = Number(res?.pausedCount || 0);
        showToast(
          choose(`تم إيقاف الإرسال المتبقي (${pausedCount} مستلم).`, `Paused remaining queue (${pausedCount} recipients).`),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر إيقاف طابور الإرسال.', 'Failed to pause dispatch queue.'), 'error');
      } finally {
        if (target) target.disabled = false;
      }
      break;
    }

    case 'sup-upload-quote-attachment': {
      if (!(can('send_rfq') || isAdmin())) return;
      const rfqId = target?.dataset?.rfqId;
      const recipientId = target?.dataset?.recipientId;
      const source = target?.dataset?.source || 'table';
      if (!rfqId || !recipientId) return;
      uiState.pendingAttachment = { rfqId, recipientId, source };
      const inputId = source === 'modal' ? 'sup-modal-attachment-input' : 'sup-rfq-attachment-input';
      const fileInput = document.getElementById(inputId);
      if (fileInput) {
        fileInput.value = '';
        fileInput.click();
      }
      break;
    }

    default:
      break;
  }
}

export async function handleSuppliersSubmit(form, e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  const formType = form?.dataset?.form;
  if (!formType || !formType.startsWith('sup-')) return;

  const fd = new FormData(form);

  switch (formType) {
    case 'sup-save-supplier': {
      const id = form.dataset.id || '';
      const csiDivisions = fd.getAll('csiDivisions').map(String).filter(Boolean);
      const rawTags = String(fd.get('tags') || '');
      const tags = rawTags.split(/[,،]/).map((s) => s.trim()).filter(Boolean);
      const payload = {
        nameAr: String(fd.get('nameAr') || '').trim(),
        nameEn: String(fd.get('nameEn') || '').trim() || undefined,
        roleType: String(fd.get('roleType') || 'wholesaler'),
        approvalStatus: String(fd.get('approvalStatus') || 'approved'),
        city: String(fd.get('city') || '').trim() || 'الرياض',
        district: String(fd.get('district') || '').trim() || undefined,
        phone: String(fd.get('phone') || '').trim() || undefined,
        whatsapp: String(fd.get('whatsapp') || '').trim() || undefined,
        email: String(fd.get('email') || '').trim() || undefined,
        website: String(fd.get('website') || '').trim() || undefined,
        address: String(fd.get('address') || '').trim() || undefined,
        mapsUrl: String(fd.get('mapsUrl') || '').trim() || undefined,
        paymentTermType: String(fd.get('paymentTermType') || 'transfer'),
        vatNumber: String(fd.get('vatNumber') || '').trim() || undefined,
        crNumber: String(fd.get('crNumber') || '').trim() || undefined,
        iban: String(fd.get('iban') || '').trim() || undefined,
        bankName: String(fd.get('bankName') || '').trim() || undefined,
        zatcaCompliant: fd.get('zatcaCompliant') === '1',
        csiDivisions,
        tags,
        notes: String(fd.get('notes') || '').trim() || undefined
      };
      try {
        if (id) {
          await api(`/api/suppliers/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) });
          showToast(choose('تم تحديث بيانات المورد.', 'Supplier updated.'), 'success');
        } else {
          await api('/api/suppliers', { method: 'POST', body: JSON.stringify(payload) });
          showToast(choose('تمت إضافة المورد بنجاح.', 'Supplier added successfully.'), 'success');
        }
        closeModal();
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حفظ بيانات المورد.', 'Failed to save supplier.'), 'error');
      }
      break;
    }

    case 'sup-save-item': {
      const itemId = form.dataset.itemId || '';
      const supplierId = String(fd.get('supplierId') || '');
      const payload = {
        nameAr: String(fd.get('nameAr') || '').trim(),
        nameEn: String(fd.get('nameEn') || '').trim() || undefined,
        sku: String(fd.get('sku') || '').trim() || undefined,
        csiDivision: String(fd.get('csiDivision') || '').trim() || undefined,
        brand: String(fd.get('brand') || '').trim() || undefined,
        originCountry: String(fd.get('originCountry') || '').trim() || undefined,
        unit: String(fd.get('unit') || 'حبة'),
        unitPrice: Number(fd.get('unitPrice')),
        vatIncluded: fd.get('vatIncluded') === '1',
        deliveryScope: String(fd.get('deliveryScope') || 'ex_works'),
        deliveryFee: Number(fd.get('deliveryFee') || 0),
        availability: String(fd.get('availability') || 'in_stock'),
        leadTimeDays: fd.get('leadTimeDays') ? Number(fd.get('leadTimeDays')) : undefined,
        moq: String(fd.get('moq') || '').trim() || undefined,
        validUntil: String(fd.get('validUntil') || '').trim() || undefined
      };
      try {
        if (itemId) {
          await api(`/api/suppliers/items/${encodeURIComponent(itemId)}`, { method: 'PATCH', body: JSON.stringify(payload) });
          showToast(choose('تم تحديث الصنف في الكتالوج.', 'Catalog item updated.'), 'success');
        } else {
          await api(`/api/suppliers/${encodeURIComponent(supplierId)}/items`, { method: 'POST', body: JSON.stringify(payload) });
          showToast(choose('تمت إضافة الصنف للكتالوج.', 'Catalog item added.'), 'success');
        }
        closeModal();
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حفظ الصنف.', 'Failed to save catalog item.'), 'error');
      }
      break;
    }

    case 'sup-rate-supplier': {
      const supplierId = form.dataset.supplierId;
      const rating = Number(fd.get('rating'));
      const note = String(fd.get('note') || '').trim() || undefined;
      try {
        await api(`/api/suppliers/${encodeURIComponent(supplierId)}/rate`, {
          method: 'POST',
          body: JSON.stringify({ rating, note })
        });
        closeModal();
        showToast(choose('تم حفظ تقييم المورد.', 'Supplier rating saved.'), 'success');
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر حفظ التقييم.', 'Failed to save rating.'), 'error');
      }
      break;
    }

    case 'sup-places-search': {
      uiState.discoverQuery = String(fd.get('query') || '').trim();
      if (fd.has('city')) uiState.discoverCity = String(fd.get('city') || 'الرياض');
      if (fd.has('hub')) uiState.discoverHub = String(fd.get('hub') || '');
      if (fd.has('projectId')) uiState.discoverProjectId = String(fd.get('projectId') || '');
      if (fd.has('radiusKm')) uiState.discoverRadiusKm = String(fd.get('radiusKm') || '15');
      await runPlacesSearch({ loadMore: false });
      break;
    }

    case 'sup-create-rfq': {
      const supplierIds = fd.getAll('supplierIds').map(String).filter(Boolean);
      if (!supplierIds.length) {
        showToast(choose('يرجى اختيار مورد واحد على الأقل.', 'Please select at least one supplier.'), 'warning');
        return;
      }
      const itemRows = Array.from(form.querySelectorAll('[data-rfq-item-row="true"]'));
      const requestedItems = itemRows.map((row) => ({
        name: row.querySelector('input[name="itemName"]')?.value?.trim() || '',
        qty: Number(row.querySelector('input[name="itemQty"]')?.value || 1) || 1,
        unit: row.querySelector('select[name="itemUnit"]')?.value || 'حبة',
        notes: row.querySelector('input[name="itemNotes"]')?.value?.trim() || ''
      })).filter((it) => it.name);

      const payload = {
        title: String(fd.get('title') || '').trim(),
        searchQuery: String(fd.get('searchQuery') || '').trim() || undefined,
        projectId: String(fd.get('projectId') || '').trim() || undefined,
        taskId: String(fd.get('taskId') || '').trim() || undefined,
        deliveryCity: String(fd.get('deliveryCity') || 'الرياض'),
        deliveryScope: String(fd.get('deliveryScope') || 'delivered_site'),
        siteLocationUrl: String(fd.get('siteLocationUrl') || '').trim() || undefined,
        requiredBy: String(fd.get('requiredBy') || '').trim() || undefined,
        channel: String(fd.get('channel') || 'whatsapp'),
        notes: String(fd.get('notes') || '').trim() || undefined,
        requestedItems,
        supplierIds
      };

      try {
        const res = await api('/api/suppliers/rfqs', { method: 'POST', body: JSON.stringify(payload) });
        const createdId = res?.rfq?.id || res?.id || null;
        closeModal();
        showToast(choose('تم إنشاء طلب التسعير وتجهيز طابور الإرسال.', 'RFQ created and dispatch queue ready.'), 'success');
        if (payload.taskId) {
          await loadTaskSuppliers(payload.taskId);
        }
        state.suppliersTab = 'rfqs';
        if (createdId) uiState.selectedRfqId = createdId;
        uiState.rfqQueueIndex = 0;
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر إنشاء طلب التسعير.', 'Failed to create RFQ.'), 'error');
      }
      break;
    }

    case 'sup-record-reply': {
      const rfqId = form.dataset.rfqId;
      const recipientId = form.dataset.recipientId;
      const payload = {
        status: 'replied',
        repliedPrice: Number(fd.get('repliedPrice')),
        repliedVatIncluded: fd.get('repliedVatIncluded') === '1',
        deliveryFee: Number(fd.get('deliveryFee') || 0),
        deliveryScope: String(fd.get('deliveryScope') || 'delivered_site'),
        leadTimeDays: fd.get('leadTimeDays') ? Number(fd.get('leadTimeDays')) : undefined,
        validUntil: String(fd.get('validUntil') || '').trim() || undefined,
        notes: String(fd.get('notes') || '').trim() || undefined
      };
      try {
        await api(`/api/suppliers/rfqs/${encodeURIComponent(rfqId)}/recipients/${encodeURIComponent(recipientId)}`, {
          method: 'PATCH',
          body: JSON.stringify(payload)
        });
        closeModal();
        showToast(choose('تم تسجيل عرض السعر في جدول التفريغ.', 'Quote reply recorded in Bid Tabulation.'), 'success');
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر تسجيل عرض السعر.', 'Failed to record quote reply.'), 'error');
      }
      break;
    }

    case 'sup-link-task': {
      const taskId = form.dataset.taskId;
      const payload = {
        supplierId: String(fd.get('supplierId') || ''),
        status: String(fd.get('status') || 'shortlisted'),
        quotedAmount: fd.get('quotedAmount') ? Number(fd.get('quotedAmount')) : undefined,
        vatIncluded: fd.get('vatIncluded') === '1',
        roleNote: String(fd.get('roleNote') || '').trim() || undefined
      };
      try {
        await api(`/api/suppliers/tasks/${encodeURIComponent(taskId)}`, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        closeModal();
        showToast(choose('تم ربط المورد بالمهمة بنجاح.', 'Supplier linked to task.'), 'success');
        await loadTaskSuppliers(taskId);
      } catch (err) {
        showToast(err?.message || choose('تعذر ربط المورد بالمهمة.', 'Failed to link supplier.'), 'error');
      }
      break;
    }

    case 'sup-import-csv': {
      if (!(can('manage_suppliers') || isAdmin())) return;
      const csvText = String(fd.get('csvText') || '').trim();
      if (!csvText) {
        showToast(choose('يرجى لصق محتوى CSV أو اختيار ملف أولاً.', 'Please paste CSV content or choose a file first.'), 'warning');
        return;
      }
      const submitBtn = document.getElementById('sup-csv-submit-btn');
      const resultEl = document.getElementById('sup-csv-import-result');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const res = await api('/api/suppliers/import-csv', {
          method: 'POST',
          body: JSON.stringify({ csvText })
        });
        const importedCount = Array.isArray(res?.imported) ? res.imported.length : Number(res?.imported || 0);
        const skippedCount = Array.isArray(res?.skippedDuplicates) ? res.skippedDuplicates.length : Number(res?.skippedDuplicates || 0);
        const invalidCount = Array.isArray(res?.invalidRows) ? res.invalidRows.length : Number(res?.invalidRows || 0);
        if (resultEl) {
          resultEl.hidden = false;
          resultEl.innerHTML = `
            <div class="sup-import-result-grid">
              <div class="sup-import-stat is-success">
                <span class="sup-import-stat-label">${choose('تم الاستيراد', 'Imported')}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${esc(String(importedCount))}</span></strong>
              </div>
              <div class="sup-import-stat is-warn">
                <span class="sup-import-stat-label">${choose('مكرر (تم التخطي)', 'Skipped Duplicates')}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${esc(String(skippedCount))}</span></strong>
              </div>
              <div class="sup-import-stat is-error">
                <span class="sup-import-stat-label">${choose('صفوف غير صالحة', 'Invalid Rows')}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${esc(String(invalidCount))}</span></strong>
              </div>
            </div>
          `;
        }
        showToast(
          choose(`اكتمل استيراد CSV: ${importedCount} مورد جديد.`, `CSV import complete: ${importedCount} suppliers imported.`),
          'success'
        );
        await loadSuppliersData(true);
      } catch (err) {
        showToast(err?.message || choose('تعذر استيراد ملف CSV.', 'CSV import failed.'), 'error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      break;
    }

    case 'sup-parse-quote': {
      if (!(can('send_rfq') || can('manage_suppliers') || isAdmin())) return;
      const text = String(fd.get('text') || '').trim();
      const defaultVatIncluded = fd.get('defaultVatIncluded') === '1';
      if (!text) {
        showToast(choose('يرجى لصق نص عرض السعر أولاً.', 'Please paste quote text first.'), 'warning');
        return;
      }
      const parseBtn = document.getElementById('sup-qp-parse-btn');
      const previewEl = document.getElementById('sup-qp-preview');
      if (parseBtn) parseBtn.disabled = true;
      try {
        const res = await api('/api/suppliers/parse-quote', {
          method: 'POST',
          body: JSON.stringify({ text, defaultVatIncluded })
        });
        const items = Array.isArray(res?.items) ? res.items : [];
        const mode = uiState.quoteParserContext?.mode || 'catalog';
        if (previewEl) {
          previewEl.hidden = false;
          previewEl.innerHTML = renderParsedQuotePreview(
            items,
            { summary: res?.summary, source: res?.source, defaultVatIncluded },
            mode
          );
        }
        if (!items.length) {
          showToast(choose('لم يتم استخراج أصناف تلقائياً؛ يمكنك إضافتها يدوياً في الجدول أدناه.', 'No items detected automatically; you can enter them in the table below.'), 'info');
        }
      } catch (err) {
        showToast(err?.message || choose('تعذر تحليل نص عرض السعر.', 'Failed to parse quote text.'), 'error');
      } finally {
        if (parseBtn) parseBtn.disabled = false;
      }
      break;
    }

    default:
      break;
  }
}

export function handleSuppliersInput(target, event) {
  if (!target) return;
  const searchKey = target.dataset?.supSearch;
  if (searchKey) {
    if (searchKey === 'directory') {
      uiState.dirSearch = target.value || '';
      if (state.searches) state.searches.suppliers = uiState.dirSearch;
    } else if (searchKey === 'catalog') {
      uiState.catalogSearch = target.value || '';
    }
    rerenderSuppliersView();
    return;
  }

  const filterKey = target.dataset?.supFilter;
  if (filterKey === 'csvFile') {
    if (event?.type === 'input') return;
    const file = target.files?.[0];
    if (!file) return;
    const nameEl = document.getElementById('sup-csv-file-name');
    if (nameEl) nameEl.textContent = file.name;
    file.text()
      .then((content) => {
        const ta = document.getElementById('sup-csv-textarea');
        if (ta) ta.value = content;
      })
      .catch(() => {
        showToast(choose('تعذر قراءة ملف CSV.', 'Failed to read CSV file.'), 'error');
      });
    return;
  }

  if (filterKey === 'quoteAttachment') {
    if (event?.type === 'input') return;
    const file = target.files?.[0];
    const pending = uiState.pendingAttachment;
    if (!file || !pending?.rfqId || !pending?.recipientId) return;
    uiState.pendingAttachment = null;
    const formData = new FormData();
    formData.append('file', file);
    const statusEl = pending.source === 'modal' ? document.getElementById('sup-modal-attachment-status') : null;
    if (statusEl) {
      statusEl.innerHTML = `<span style="font-size:11px;color:var(--muted);">${choose('جاري رفع المرفق...', 'Uploading attachment...')}</span>`;
    }
    api(`/api/suppliers/rfqs/${encodeURIComponent(pending.rfqId)}/recipients/${encodeURIComponent(pending.recipientId)}/attachment`, {
      method: 'POST',
      body: formData
    })
      .then(async (res) => {
        const rawUrl = res?.attachmentUrl || res?.recipient?.quoteAttachmentUrl || '';
        const safeUrl = safeExternalHref(rawUrl);
        if (statusEl && safeUrl) {
          statusEl.innerHTML = `
            <a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
              ${icon('external', 12)} <span>${choose('عرض المرفق', 'View Attachment')}</span>
            </a>
          `;
        }
        showToast(choose('تم رفع مرفق عرض السعر بنجاح.', 'Quote attachment uploaded successfully.'), 'success');
        await loadSuppliersData(true);
      })
      .catch((err) => {
        if (statusEl) {
          statusEl.innerHTML = `<span style="font-size:11px;color:var(--red);">${choose('فشل رفع المرفق', 'Upload failed')}</span>`;
        }
        showToast(err?.message || choose('تعذر رفع مرفق عرض السعر.', 'Failed to upload quote attachment.'), 'error');
      })
      .finally(() => {
        target.value = '';
      });
    return;
  }

  if (filterKey && Object.prototype.hasOwnProperty.call(uiState, filterKey)) {
    uiState[filterKey] = target.value;
    rerenderSuppliersView();
  }
}
