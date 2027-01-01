/**
 * Suppliers Hub REST API Routes (`/api/suppliers`).
 * - Fail-Closed Demo Guard at top: full interactive in-memory store via `getDemoSuppliersStore()` with ZERO Supabase/external calls.
 * - Strict Tiered RBAC (`view_suppliers`, `send_rfq`, `manage_suppliers`) + `isProjectVisible()` + `viewer` block.
 * - Static routes registered strictly BEFORE `/:id`.
 * - Audit logs via `runInBackground(c, logAudit(supabase, { userId, action, entityType, entityId, payload }))`.
 */

import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { hasPermission, isProjectVisible, isGlobalAdmin } from '../../utils/permissions.js';
import { sanitizeString, isValidId } from '../../core/validator.js';
import { runInBackground, generateSecureId } from '../../core/security.js';
import { logAudit } from '../../core/audit.js';
import { getDemoSuppliersStore } from '../demo/demo.service.js';
import {
  normalizeArabicSearch,
  classifySaudiPhone,
  computeVatPrices,
  computeLandedCost,
  expandNeedKeywords,
  waUrl
} from './suppliers.utils.js';
import {
  SAUDI_CITY_HUBS,
  TRADE_PRESETS,
  SAUDI_OFFICIAL_DIRECTORIES,
  searchPlaces,
  fetchPlaceEnterpriseDetails,
  enrichSupplierFromWebsite
} from './places.service.js';
import {
  matchSuppliersForNeed,
  buildRfqMessage,
  createRfq,
  updateRecipientAndAward
} from './rfq.service.js';
import {
  parseQuoteText,
  parseSuppliersCsv,
  bulkImportSuppliers
} from './quote-parser.service.js';
import {
  scheduleDirectRfqDispatch,
  pauseOrCancelRfqQueue,
  uploadQuoteAttachmentToDrive,
  isSaudiWorkingHours,
  RFQ_HOURLY_CAP,
  RFQ_DAILY_CAP
} from './rfq-dispatch.service.js';
import {
  listSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  softDeleteSupplier,
  rateSupplier,
  listItems,
  createSupplierItem,
  updateSupplierItem,
  softDeleteSupplierItem,
  listRfqs,
  getRfqById,
  resolveTaskProjectId,
  listTaskSuppliers,
  linkTaskSupplier,
  updateTaskSupplier,
  unlinkTaskSupplier
} from './suppliers.service.js';

const app = new Hono();

app.use('*', async (c, next) => {
  if (!c.get('isDemo')) {
    c.set('supabase', getDB(c.env));
  }
  await next();
});

// ---------------------------------------------------------------------------
// RBAC Helpers
// ---------------------------------------------------------------------------

async function requireViewSuppliers(c) {
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const allowed = await hasPermission(supabase, userId, roleId, 'view_suppliers');
  if (!allowed) return c.json({ error: 'لا تملك صلاحية عرض الموردين' }, 403);
  return null;
}

async function requireManageSuppliers(c, projectId = null) {
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (roleId === 'viewer') {
    return c.json({ error: 'غير مصرح لدور المشاهد بتنفيذ هذه العملية' }, 403);
  }
  if (projectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, projectId);
    if (!visible) return c.json({ error: 'لا تملك صلاحية الوصول إلى هذا المشروع' }, 403);
    const allowed = await hasPermission(supabase, userId, roleId, 'manage_suppliers', projectId);
    if (!allowed) return c.json({ error: 'تتطلب هذه العملية صلاحية إدارة الموردين في هذا المشروع (manage_suppliers)' }, 403);
    return null;
  }
  const allowed = await hasPermission(supabase, userId, roleId, 'manage_suppliers');
  if (!allowed) return c.json({ error: 'تتطلب هذه العملية صلاحية إدارة الموردين (manage_suppliers)' }, 403);
  return null;
}

async function requireSendRfq(c, projectId = null) {
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (roleId === 'viewer') {
    return c.json({ error: 'غير مصرح لدور المشاهد بإرسال طلبات التسعير أو تعديلها' }, 403);
  }
  if (projectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, projectId);
    if (!visible) return c.json({ error: 'لا تملك صلاحية الوصول إلى هذا المشروع' }, 403);
    const allowed = await hasPermission(supabase, userId, roleId, 'send_rfq', projectId);
    if (!allowed) return c.json({ error: 'لا تملك صلاحية إرسال طلبات التسعير في هذا المشروع' }, 403);
    return null;
  }
  const allowed = await hasPermission(supabase, userId, roleId, 'send_rfq');
  if (!allowed) return c.json({ error: 'تتطلب هذه العملية صلاحية إرسال طلبات التسعير (send_rfq)' }, 403);
  return null;
}

// ---------------------------------------------------------------------------
// Fail-Closed Demo Mode Helpers (ZERO Supabase / ZERO External API calls)
// ---------------------------------------------------------------------------

function demoEnrichItems(store, filters = {}) {
  const today = new Date().toISOString().split('T')[0];
  const supMap = new Map((store.suppliers || []).filter((s) => !s.deletedAt).map((s) => [s.id, s]));
  const normSearch = filters.search ? normalizeArabicSearch(String(filters.search)) : '';

  return (store.items || [])
    .filter((it) => !it.deletedAt && supMap.has(it.supplierId))
    .filter((it) => !filters.supplierId || it.supplierId === filters.supplierId)
    .filter((it) => !filters.csiDivision || it.csiDivision === filters.csiDivision)
    .filter((it) => {
      if (!normSearch) return true;
      const sup = supMap.get(it.supplierId);
      const hay = normalizeArabicSearch([it.nameAr, it.nameEn, it.sku, it.brand, sup?.nameAr, sup?.city].filter(Boolean).join(' '));
      return hay.includes(normSearch);
    })
    .map((it) => {
      const sup = supMap.get(it.supplierId);
      const vat = computeVatPrices(it.unitPrice, it.vatIncluded, it.vatRate);
      const landed = computeLandedCost({
        unitPrice: it.unitPrice,
        vatIncluded: it.vatIncluded,
        vatRate: it.vatRate,
        deliveryFee: it.deliveryFee
      });
      return {
        ...it,
        supplierNameAr: sup.nameAr,
        supplierNameEn: sup.nameEn,
        supplierCity: sup.city,
        supplierApprovalStatus: sup.approvalStatus,
        netPriceExclVat: vat.netPriceExclVat,
        grossPriceInclVat: vat.grossPriceInclVat,
        landedCost: landed,
        isExpired: Boolean(it.validUntil && String(it.validUntil) < today)
      };
    });
}

function demoEnrichRfq(store, rfq) {
  const supMap = new Map((store.suppliers || []).map((s) => [s.id, s]));
  const recs = (store.rfqRecipients || [])
    .filter((r) => r.rfqId === rfq.id)
    .map((rec) => {
      const sup = supMap.get(rec.supplierId);
      const phoneTarget = sup?.whatsapp || sup?.phoneNormalized || sup?.phone || '';
      const landed = rec.repliedPrice != null
        ? computeLandedCost({
            unitPrice: Number(rec.repliedPrice),
            vatIncluded: Boolean(rec.repliedVatIncluded),
            deliveryFee: Number(rec.deliveryFee || 0)
          })
        : null;
      return {
        ...rec,
        supplierNameAr: sup?.nameAr || 'مورد محذوف',
        supplierNameEn: sup?.nameEn || 'Deleted Supplier',
        supplierCity: sup?.city || '',
        supplierPhone: sup?.phone || null,
        supplierEmail: sup?.email || null,
        supplierDeleted: Boolean(!sup || sup.deletedAt),
        waLink: waUrl(phoneTarget, rfq.messageBody),
        mailtoLink: sup?.email ? `mailto:${encodeURIComponent(sup.email)}?subject=${encodeURIComponent(rfq.title)}&body=${encodeURIComponent(rfq.messageBody)}` : null,
        ...(landed ? { landedCost: landed } : {})
      };
    });

  return {
    ...rfq,
    recipients: recs,
    recipientCount: recs.length,
    repliedCount: recs.filter((x) => x.status === 'replied' || x.status === 'awarded').length
  };
}

// ===========================================================================
// 1. SUPPLIERS COLLECTION (GET /, POST /)
// ===========================================================================

app.get('/', async (c) => {
  const placesConfigured = Boolean(c.env?.GOOGLE_PLACES_API_KEY);
  const filters = {
    search: c.req.query('search') || '',
    city: c.req.query('city') || '',
    roleType: c.req.query('roleType') || '',
    approvalStatus: c.req.query('approvalStatus') || '',
    csiDivision: c.req.query('csiDivision') || '',
    includeBlacklisted: c.req.query('includeBlacklisted') === 'true'
  };

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const normSearch = filters.search ? normalizeArabicSearch(filters.search) : '';
    const suppliers = (store.suppliers || [])
      .filter((s) => !s.deletedAt)
      .filter((s) => !filters.city || s.city === filters.city)
      .filter((s) => !filters.roleType || s.roleType === filters.roleType)
      .filter((s) => filters.approvalStatus ? s.approvalStatus === filters.approvalStatus : (filters.includeBlacklisted || s.approvalStatus !== 'blacklisted'))
      .filter((s) => !filters.csiDivision || (Array.isArray(s.csiDivisions) && s.csiDivisions.includes(filters.csiDivision)))
      .filter((s) => {
        if (!normSearch) return true;
        const hay = normalizeArabicSearch([s.nameAr, s.nameEn, s.city, s.district, s.phone, ...(s.tags || [])].filter(Boolean).join(' '));
        return hay.includes(normSearch);
      });
    return c.json({ suppliers, placesConfigured: false, isDemo: true });
  }

  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const suppliers = await listSuppliers(c.get('supabase'), filters);
  return c.json({ suppliers, placesConfigured });
});

app.post('/', async (c) => {
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const nameAr = sanitizeString(String(body.nameAr || body.name_ar || '')).slice(0, 200);
    if (!nameAr) return c.json({ error: 'اسم المورد بالعربية مطلوب' }, 400);
    const phoneInfo = classifySaudiPhone(body.phone || '');
    const now = new Date().toISOString();
    const created = {
      id: generateSecureId('sup_demo_'),
      nameAr,
      nameEn: sanitizeString(String(body.nameEn || body.name_en || '')).slice(0, 200) || null,
      roleType: body.roleType || 'wholesaler',
      csiDivisions: Array.isArray(body.csiDivisions) ? body.csiDivisions : [],
      tags: Array.isArray(body.tags) ? body.tags : [],
      city: sanitizeString(String(body.city || 'الرياض')).slice(0, 80),
      district: body.district ? sanitizeString(String(body.district)).slice(0, 120) : null,
      coverageCities: Array.isArray(body.coverageCities) ? body.coverageCities : [],
      address: body.address ? sanitizeString(String(body.address)).slice(0, 400) : null,
      lat: body.lat ?? null,
      lng: body.lng ?? null,
      mapsUrl: body.mapsUrl || null,
      website: body.website || null,
      phone: phoneInfo.display || body.phone || null,
      phoneNormalized: phoneInfo.normalized,
      phoneType: phoneInfo.type,
      whatsapp: body.whatsapp || phoneInfo.normalized || null,
      email: body.email || null,
      contacts: Array.isArray(body.contacts) ? body.contacts : [],
      paymentTermType: body.paymentTermType || 'transfer',
      zatcaCompliant: Boolean(body.zatcaCompliant),
      vatNumber: body.vatNumber || null,
      crNumber: body.crNumber || null,
      iban: body.iban || null,
      bankName: body.bankName || null,
      approvalStatus: body.approvalStatus || 'approved',
      internalRating: 0,
      ratingCount: 0,
      googlePlaceId: null,
      googleRating: null,
      googleReviewCount: 0,
      businessStatus: 'OPERATIONAL',
      openingHours: null,
      notes: body.notes ? sanitizeString(String(body.notes)).slice(0, 2000) : null,
      customFields: {},
      createdBy: 'usr_demo',
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    store.suppliers.unshift(created);
    return c.json({ supplier: created }, 201);
  }

  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await createSupplier(supabase, userId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: result.supplier.id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'create',
    entityType: 'supplier',
    entityId: result.supplier.id,
    payload: { nameAr: result.supplier.nameAr, city: result.supplier.city }
  }));

  return c.json({ supplier: result.supplier }, 201);
});

// ===========================================================================
// 2. CATALOG ITEMS (GET /items, PATCH /items/:itemId, DELETE /items/:itemId)
// ===========================================================================

app.get('/items', async (c) => {
  const filters = {
    search: c.req.query('search') || '',
    supplierId: c.req.query('supplierId') || '',
    csiDivision: c.req.query('csiDivision') || ''
  };

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    return c.json({ items: demoEnrichItems(store, filters) });
  }

  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const items = await listItems(c.get('supabase'), filters);
  return c.json({ items });
});

app.patch('/items/:itemId', async (c) => {
  const itemId = c.req.param('itemId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const item = (store.items || []).find((it) => it.id === itemId && !it.deletedAt);
    if (!item) return c.json({ error: 'الصنف غير موجود' }, 404);
    const now = new Date().toISOString();
    const prevPrice = Number(item.unitPrice);
    if (body.nameAr !== undefined) item.nameAr = sanitizeString(String(body.nameAr)).slice(0, 200);
    if (body.nameEn !== undefined) item.nameEn = sanitizeString(String(body.nameEn || '')).slice(0, 200) || null;
    if (body.unit !== undefined) item.unit = sanitizeString(String(body.unit)).slice(0, 50);
    if (body.unitPrice !== undefined) item.unitPrice = Number(body.unitPrice);
    if (body.vatIncluded !== undefined) item.vatIncluded = Boolean(body.vatIncluded);
    if (body.deliveryFee !== undefined) item.deliveryFee = Number(body.deliveryFee) || 0;
    if (body.deliveryScope !== undefined) item.deliveryScope = body.deliveryScope;
    if (body.availability !== undefined) item.availability = body.availability;
    if (body.leadTimeDays !== undefined) item.leadTimeDays = body.leadTimeDays === '' ? null : Number(body.leadTimeDays);
    if (body.validUntil !== undefined) item.validUntil = body.validUntil || null;
    item.updatedAt = now;
    if (body.unitPrice !== undefined && Number(body.unitPrice) !== prevPrice) {
      item.priceUpdatedAt = now;
      store.priceHistory.unshift({
        id: generateSecureId('sph_demo_'),
        itemId: item.id,
        supplierId: item.supplierId,
        unitPrice: Number(item.unitPrice),
        currency: item.currency || 'SAR',
        vatIncluded: Boolean(item.vatIncluded),
        vatRate: item.vatRate || 15,
        sourceRfqId: null,
        recordedBy: 'usr_demo',
        recordedAt: now,
        note: 'تحديث سعر تجريبي'
      });
    }
    const vat = computeVatPrices(item.unitPrice, item.vatIncluded, item.vatRate);
    return c.json({ item: { ...item, netPriceExclVat: vat.netPriceExclVat, grossPriceInclVat: vat.grossPriceInclVat } });
  }

  if (!isValidId(itemId)) return c.json({ error: 'معرف الصنف غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await updateSupplierItem(supabase, itemId, userId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'supplier_items', projectId: null, entityId: itemId });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'update',
    entityType: 'supplier_item',
    entityId: itemId,
    payload: { nameAr: result.item.nameAr, unitPrice: result.item.unitPrice }
  }));

  return c.json({ item: result.item });
});

app.delete('/items/:itemId', async (c) => {
  const itemId = c.req.param('itemId');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const item = (store.items || []).find((it) => it.id === itemId && !it.deletedAt);
    if (!item) return c.json({ error: 'الصنف غير موجود' }, 404);
    item.deletedAt = new Date().toISOString();
    return c.json({ deleted: true, id: itemId });
  }

  if (!isValidId(itemId)) return c.json({ error: 'معرف الصنف غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await softDeleteSupplierItem(supabase, itemId);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'supplier_items', projectId: null, entityId: itemId });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'delete',
    entityType: 'supplier_item',
    entityId: itemId,
    payload: { nameAr: result.item.nameAr }
  }));

  return c.json({ deleted: true, id: itemId });
});

// ===========================================================================
// 3. DISCOVERY (GET /discover/config, GET /discover/places, POST /discover/import)
// ===========================================================================

app.get('/discover/config', async (c) => {
  if (c.get('isDemo')) {
    return c.json({
      placesConfigured: false,
      isDemo: true,
      cities: SAUDI_CITY_HUBS,
      trades: TRADE_PRESETS,
      officialDirectories: SAUDI_OFFICIAL_DIRECTORIES
    });
  }

  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  return c.json({
    placesConfigured: Boolean(c.env?.GOOGLE_PLACES_API_KEY),
    cities: SAUDI_CITY_HUBS,
    trades: TRADE_PRESETS,
    officialDirectories: SAUDI_OFFICIAL_DIRECTORIES
  });
});

app.get('/discover/places', async (c) => {
  if (c.get('isDemo')) {
    return c.json({
      placesConfigured: false,
      isDemo: true,
      results: [
        {
          googlePlaceId: 'demo_place_01',
          nameAr: 'مستودع القمة لمواد البناء - السلي (عرض تجريبي)',
          address: 'حي السلي، طريق هارون الرشيد، الرياض',
          city: 'الرياض',
          lat: 24.646,
          lng: 46.835,
          businessStatus: 'OPERATIONAL',
          b2bScore: 88,
          isDuplicate: false,
          duplicateOfId: null
        }
      ],
      mode: c.req.query('mode') || 'hub',
      step: 0,
      nextStep: null,
      hasMore: false
    });
  }

  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const params = {
    mode: c.req.query('mode') || 'hub',
    cityId: c.req.query('cityId') || 'riyadh',
    city: c.req.query('city') || '',
    hubId: c.req.query('hubId') || '',
    district: c.req.query('district') || '',
    tradeId: c.req.query('tradeId') || '',
    query: c.req.query('query') || '',
    queryAr: c.req.query('queryAr') || '',
    queryEn: c.req.query('queryEn') || '',
    lat: c.req.query('lat'),
    lng: c.req.query('lng'),
    radiusKm: c.req.query('radiusKm'),
    step: c.req.query('step'),
    pageToken: c.req.query('pageToken') || ''
  };

  const result = await searchPlaces(c.env, supabase, userId, params);
  if (result.rateLimited) {
    return c.json(result, 429);
  }

  if (result.placesConfigured) {
    runInBackground(c, logAudit(supabase, {
      userId,
      action: 'places_search',
      entityType: 'supplier',
      entityId: params.cityId || 'riyadh',
      payload: { mode: result.mode, query: params.query || params.tradeId, count: result.results.length }
    }));
  }

  return c.json(result);
});

app.post('/discover/import', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const candidates = Array.isArray(body.places) ? body.places.slice(0, 20) : [];
  if (candidates.length === 0) {
    return c.json({ error: 'يجب تحديد مورد واحد على الأقل للاستيراد' }, 400);
  }

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const now = new Date().toISOString();
    const imported = [];
    for (const cand of candidates) {
      const nameAr = sanitizeString(String(cand.nameAr || cand.name || '')).slice(0, 200);
      if (!nameAr) continue;
      const created = {
        id: generateSecureId('sup_demo_'),
        nameAr,
        nameEn: null,
        roleType: 'wholesaler',
        csiDivisions: cand.csiDivision ? [cand.csiDivision] : [],
        tags: Array.isArray(cand.tags) ? cand.tags : [],
        city: cand.city || 'الرياض',
        district: null,
        coverageCities: [],
        address: cand.address || null,
        lat: cand.lat ?? null,
        lng: cand.lng ?? null,
        mapsUrl: cand.mapsUrl || null,
        website: cand.website || null,
        phone: cand.phone || null,
        phoneNormalized: cand.phone ? classifySaudiPhone(cand.phone).normalized : null,
        phoneType: cand.phone ? classifySaudiPhone(cand.phone).type : null,
        whatsapp: null,
        email: null,
        contacts: [],
        paymentTermType: 'transfer',
        zatcaCompliant: false,
        vatNumber: null,
        crNumber: null,
        iban: null,
        bankName: null,
        approvalStatus: 'approved',
        internalRating: 0,
        ratingCount: 0,
        googlePlaceId: cand.googlePlaceId || null,
        googleRating: cand.googleRating ?? null,
        googleReviewCount: cand.googleReviewCount || 0,
        businessStatus: cand.businessStatus || 'OPERATIONAL',
        openingHours: null,
        notes: null,
        customFields: {},
        createdBy: 'usr_demo',
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      store.suppliers.unshift(created);
      imported.push(created);
    }
    return c.json({ imported, skipped: [] }, 201);
  }

  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const imported = [];
  const skipped = [];

  for (const cand of candidates) {
    const placeId = cand.googlePlaceId || cand.placeId || null;
    let details = null;
    if (placeId && c.env?.GOOGLE_PLACES_API_KEY) {
      details = await fetchPlaceEnterpriseDetails(c.env, placeId).catch(() => null);
    }

    const createPayload = {
      nameAr: details?.nameAr || cand.nameAr || cand.name || '',
      city: cand.city || 'الرياض',
      address: details?.address || cand.address || null,
      lat: details?.lat ?? cand.lat ?? null,
      lng: details?.lng ?? cand.lng ?? null,
      mapsUrl: details?.mapsUrl || cand.mapsUrl || null,
      website: details?.website || cand.website || null,
      phone: details?.phone || cand.phone || null,
      whatsapp: details?.whatsapp || null,
      googlePlaceId: placeId,
      googleRating: details?.googleRating ?? null,
      googleReviewCount: details?.googleReviewCount ?? 0,
      businessStatus: details?.businessStatus || cand.businessStatus || 'OPERATIONAL',
      openingHours: details?.openingHours || null,
      csiDivisions: cand.csiDivision ? [cand.csiDivision] : (Array.isArray(cand.csiDivisions) ? cand.csiDivisions : []),
      tags: Array.isArray(cand.tags) ? cand.tags : []
    };

    const res = await createSupplier(supabase, userId, createPayload);
    if (res.supplier) {
      imported.push(res.supplier);
    } else {
      skipped.push({ googlePlaceId: placeId, nameAr: createPayload.nameAr, reason: res.error });
    }
  }

  if (imported.length > 0) {
    c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: imported[0].id });
    runInBackground(c, logAudit(supabase, {
      userId,
      action: 'import_places',
      entityType: 'supplier',
      entityId: imported[0].id,
      payload: { importedCount: imported.length, skippedCount: skipped.length }
    }));
  }

  return c.json({ imported, skipped }, 201);
});

const ALLOWED_QUOTE_ATTACHMENT_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp'
]);
const ALLOWED_QUOTE_ATTACHMENT_EXT_RE = /\.(pdf|jpe?g|png|webp)$/i;
const MIME_TO_DEFAULT_EXT = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};
const MAX_QUOTE_ATTACHMENT_BYTES = 10 * 1024 * 1024;

function validateQuoteAttachmentFile(file) {
  if (!file || typeof file !== 'object' || typeof file.arrayBuffer !== 'function') {
    return { error: 'ملف المرفق مطلوب' };
  }
  const mimeType = String(file.type || '').split(';')[0].trim().toLowerCase();
  const rawName = typeof file.name === 'string' && file.name.trim() ? file.name.trim() : '';
  const defaultExt = MIME_TO_DEFAULT_EXT[mimeType] || '';
  const filename = sanitizeString(rawName || `quote-attachment${defaultExt}`).slice(0, 200);
  if (!ALLOWED_QUOTE_ATTACHMENT_MIMES.has(mimeType) || !ALLOWED_QUOTE_ATTACHMENT_EXT_RE.test(filename)) {
    return { error: 'نوع الملف غير مدعوم. الأنواع المسموحة: PDF, JPEG, PNG, WEBP' };
  }
  if (file.size <= 0 || file.size > MAX_QUOTE_ATTACHMENT_BYTES) {
    return { error: 'حجم الملف غير صالح أو يتجاوز الحد الأقصى المسموح (10 ميجابايت)' };
  }
  return { mimeType, filename };
}

// ===========================================================================
// 3b. QUOTE PARSER & BULK CSV IMPORT (POST /parse-quote, POST /import-csv)
// ===========================================================================

app.post('/parse-quote', async (c) => {
  const isDemo = Boolean(c.get('isDemo'));
  if (!isDemo) {
    const denied = await requireSendRfq(c);
    if (denied) return denied;
  }

  const body = await c.req.json().catch(() => ({}));
  const text = typeof body.text === 'string' ? body.text : '';
  if (!text.trim()) {
    return c.json({ error: 'نص عرض السعر مطلوب للتحليل' }, 400);
  }
  if (text.length > 100000) {
    return c.json({ error: 'نص عرض السعر طويل جداً (الحد الأقصى 100,000 حرف)' }, 400);
  }

  const defaultVatIncluded = Boolean(body.defaultVatIncluded);
  const parsedVatRate = Number(body.defaultVatRate);
  const defaultVatRate = Number.isFinite(parsedVatRate) && parsedVatRate >= 0 && parsedVatRate <= 100 ? parsedVatRate : 15;

  const result = await parseQuoteText(text, {
    defaultVatIncluded,
    defaultVatRate,
    env: isDemo ? null : c.env
  });

  return c.json({
    items: Array.isArray(result?.items) ? result.items : [],
    summary: result?.summary || {
      itemCount: 0,
      vatIncluded: defaultVatIncluded,
      deliveryFee: 0,
      leadTimeDays: null,
      validUntil: null,
      currency: 'SAR'
    },
    source: result?.source || 'heuristic'
  });
});

app.post('/import-csv', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const csvText = typeof body.csvText === 'string' ? body.csvText : '';

  if (c.get('isDemo')) {
    if (!csvText.trim()) {
      return c.json({ error: 'محتوى ملف CSV مطلوب للاستيراد' }, 400);
    }
    const parsed = parseSuppliersCsv(csvText);
    const store = getDemoSuppliersStore();
    const existingActive = (store.suppliers || []).filter((s) => !s.deletedAt);
    const seenPhones = new Set(existingActive.map((s) => s.phoneNormalized).filter(Boolean));
    const seenNameCity = new Set(
      existingActive.map((s) => `${normalizeArabicSearch(s.nameAr || '')}|${normalizeArabicSearch(s.city || '')}`)
    );

    const now = new Date().toISOString();
    const imported = [];
    const skippedDuplicates = [];

    for (const row of parsed.rows || []) {
      const nameAr = sanitizeString(String(row.nameAr || row.name_ar || '')).slice(0, 200);
      const city = sanitizeString(String(row.city || 'الرياض')).slice(0, 80);
      const rawPhone = row.phone || '';
      const phoneInfo = rawPhone ? classifySaudiPhone(rawPhone) : { display: null, normalized: null, type: null };
      const phoneNormalized = row.phoneNormalized || row.phone_normalized || phoneInfo.normalized || null;
      const nameCityKey = `${normalizeArabicSearch(nameAr)}|${normalizeArabicSearch(city)}`;

      if ((phoneNormalized && seenPhones.has(phoneNormalized)) || seenNameCity.has(nameCityKey)) {
        skippedDuplicates.push({
          nameAr,
          city,
          phone: rawPhone || null,
          reason: 'duplicate'
        });
        continue;
      }

      if (phoneNormalized) seenPhones.add(phoneNormalized);
      seenNameCity.add(nameCityKey);

      const created = {
        id: generateSecureId('sup_demo_'),
        nameAr,
        nameEn: row.nameEn || row.name_en || null,
        roleType: row.roleType || row.role_type || 'wholesaler',
        csiDivisions: Array.isArray(row.csiDivisions || row.csi_divisions) ? (row.csiDivisions || row.csi_divisions) : [],
        tags: Array.isArray(row.tags) ? row.tags : [],
        city,
        district: row.district || null,
        coverageCities: Array.isArray(row.coverageCities || row.coverage_cities) ? (row.coverageCities || row.coverage_cities) : [],
        address: row.address || null,
        lat: null,
        lng: null,
        mapsUrl: null,
        website: row.website || null,
        phone: phoneInfo.display || rawPhone || null,
        phoneNormalized,
        phoneType: row.phoneType || row.phone_type || phoneInfo.type || null,
        whatsapp: row.whatsapp || phoneNormalized || null,
        email: row.email || null,
        contacts: [],
        paymentTermType: 'transfer',
        zatcaCompliant: Boolean(row.vatNumber || row.vat_number),
        vatNumber: row.vatNumber || row.vat_number || null,
        crNumber: row.crNumber || row.cr_number || null,
        iban: null,
        bankName: null,
        approvalStatus: 'approved',
        internalRating: 0,
        ratingCount: 0,
        googlePlaceId: null,
        googleRating: null,
        googleReviewCount: 0,
        businessStatus: 'OPERATIONAL',
        openingHours: null,
        notes: row.notes || null,
        customFields: {},
        createdBy: 'usr_demo',
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      store.suppliers.unshift(created);
      imported.push(created);
    }

    return c.json({
      imported,
      skippedDuplicates,
      invalidRows: parsed.invalidRows || []
    }, 201);
  }

  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  if (!csvText.trim()) {
    return c.json({ error: 'محتوى ملف CSV مطلوب للاستيراد' }, 400);
  }

  const parsed = parseSuppliersCsv(csvText);
  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await bulkImportSuppliers(supabase, userId, parsed.rows || []);
  const imported = Array.isArray(result?.imported) ? result.imported : [];
  const skippedDuplicates = Array.isArray(result?.skippedDuplicates) ? result.skippedDuplicates : [];
  const invalidRows = [
    ...(Array.isArray(parsed.invalidRows) ? parsed.invalidRows : []),
    ...(Array.isArray(result?.invalidRows) ? result.invalidRows : [])
  ];

  if (imported.length > 0) {
    c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: imported[0].id });
  }
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'suppliers_bulk_imported',
    entityType: 'supplier',
    entityId: imported[0]?.id || 'bulk_csv',
    payload: {
      importedCount: imported.length,
      skippedDuplicatesCount: skippedDuplicates.length,
      invalidRowsCount: invalidRows.length
    }
  }));

  return c.json({ imported, skippedDuplicates, invalidRows }, 201);
});

// ===========================================================================
// 4. RFQs (GET /rfqs/match, GET /rfqs, GET /rfqs/:id, POST /rfqs, PATCH /rfqs/:rfqId/recipients/:recipientId)
// ===========================================================================

app.get('/rfqs/match', async (c) => {
  const query = c.req.query('query') || '';
  const city = c.req.query('city') || '';
  const csiDivision = c.req.query('csiDivision') || '';
  const includeExcluded = c.req.query('includeExcluded') === 'true';

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const keywords = expandNeedKeywords(query);
    const active = (store.suppliers || []).filter((s) => !s.deletedAt && (includeExcluded || (s.approvalStatus !== 'blacklisted' && s.businessStatus !== 'CLOSED_PERMANENTLY')));
    const matches = active
      .filter((s) => !csiDivision || (s.csiDivisions || []).includes(csiDivision))
      .map((s) => {
        const hay = normalizeArabicSearch([s.nameAr, s.nameEn, s.notes, ...(s.tags || [])].filter(Boolean).join(' '));
        const hits = keywords.length > 0 ? keywords.filter((kw) => hay.includes(kw)).length : 1;
        return { ...s, matchScore: hits > 0 ? Math.min(100, 40 + hits * 15) : 0, matchedItems: [] };
      })
      .filter((s) => s.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    return c.json({
      matches,
      keywords,
      totalEvaluated: active.length,
      zeroMatchFallback: matches.length < 3 ? {
        messageAr: 'النتائج أقل من 3 موردين — يمكنك البحث في الأدلة السعودية الرسمية.',
        suggestedQuery: query,
        suggestedCity: city || 'الرياض',
        officialDirectories: SAUDI_OFFICIAL_DIRECTORIES
      } : null
    });
  }

  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const result = await matchSuppliersForNeed(c.get('supabase'), c.env, {
    query,
    city,
    csiDivision,
    includeExcluded
  });
  return c.json(result);
});

app.get('/rfqs', async (c) => {
  const projectId = c.req.query('projectId') || '';
  const taskId = c.req.query('taskId') || '';
  const status = c.req.query('status') || '';

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfqs = (store.rfqs || [])
      .filter((r) => !projectId || r.projectId === projectId)
      .filter((r) => !taskId || r.taskId === taskId)
      .filter((r) => !status || r.status === status)
      .map((r) => demoEnrichRfq(store, r));
    return c.json({ rfqs });
  }

  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  let scopedProjectId = projectId || null;
  if (taskId && !scopedProjectId) {
    const taskMeta = await resolveTaskProjectId(supabase, taskId);
    scopedProjectId = taskMeta?.projectId || null;
  }
  if (scopedProjectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, scopedProjectId);
    if (!visible) return c.json({ error: 'لا تملك صلاحية الوصول إلى طلبات هذا المشروع' }, 403);
  }

  const rfqs = await listRfqs(supabase, { projectId, taskId, status });
  // Filter out project-scoped RFQs belonging to projects invisible to non-global users
  if (!scopedProjectId && !isGlobalAdmin(userId, roleId)) {
    const filtered = [];
    for (const r of rfqs) {
      if (!r.projectId) {
        filtered.push(r);
      } else if (await isProjectVisible(supabase, userId, roleId, r.projectId)) {
        filtered.push(r);
      }
    }
    return c.json({ rfqs: filtered });
  }

  return c.json({ rfqs });
});

app.get('/rfqs/:id', async (c) => {
  const id = c.req.param('id');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfq = (store.rfqs || []).find((r) => r.id === id);
    if (!rfq) return c.json({ error: 'طلب التسعير غير موجود' }, 404);
    return c.json({ rfq: demoEnrichRfq(store, rfq) });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف طلب التسعير غير صالح' }, 400);
  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const rfq = await getRfqById(supabase, id);
  if (!rfq) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

  if (rfq.projectId) {
    const visible = await isProjectVisible(supabase, c.get('userId'), c.get('roleId'), rfq.projectId);
    if (!visible) return c.json({ error: 'لا تملك صلاحية الوصول إلى هذا الطلب' }, 403);
  }

  return c.json({ rfq });
});

app.post('/rfqs', async (c) => {
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const now = new Date().toISOString();
    const title = sanitizeString(String(body.title || body.query || 'طلب تسعير جديد')).slice(0, 255);
    const items = Array.isArray(body.requestedItems || body.items) ? (body.requestedItems || body.items) : [];
    const messageBody = body.messageBody || buildRfqMessage({
      title,
      query: body.searchQuery || body.query,
      items,
      deliveryCity: body.deliveryCity,
      deliveryScope: body.deliveryScope,
      siteLocationUrl: body.siteLocationUrl,
      requiredBy: body.requiredBy,
      notes: body.notes,
      lang: body.lang
    });
    const rfq = {
      id: generateSecureId('rfq_demo_'),
      title,
      searchQuery: body.searchQuery || body.query || null,
      requestedItems: items,
      messageBody,
      deliveryCity: body.deliveryCity || 'الرياض',
      deliveryScope: body.deliveryScope || 'delivered_site',
      siteLocationUrl: body.siteLocationUrl || null,
      requiredBy: body.requiredBy || null,
      channel: body.channel || 'whatsapp',
      dispatchMode: 'guided',
      projectId: body.projectId || null,
      taskId: body.taskId || null,
      status: 'open',
      createdBy: 'usr_demo',
      createdAt: now,
      updatedAt: now
    };
    store.rfqs.unshift(rfq);

    const supplierIds = Array.isArray(body.supplierIds) ? body.supplierIds : [];
    for (const sid of supplierIds) {
      store.rfqRecipients.push({
        id: generateSecureId('rfqr_demo_'),
        rfqId: rfq.id,
        supplierId: sid,
        deliveryMethod: rfq.channel === 'email' ? 'email' : 'wa_link',
        status: 'pending',
        scheduledSendAt: null,
        sentAt: null,
        repliedAt: null,
        repliedPrice: null,
        repliedVatIncluded: false,
        deliveryFee: 0,
        deliveryScope: rfq.deliveryScope,
        leadTimeDays: null,
        validUntil: null,
        quotedItems: [],
        quoteAttachmentUrl: null,
        errorReason: null,
        notes: null
      });
    }

    const enriched = demoEnrichRfq(store, rfq);
    return c.json({ rfq: enriched, recipients: enriched.recipients }, 201);
  }

  const supabase = c.get('supabase');
  let projectId = body.projectId || body.project_id || null;
  const taskId = body.taskId || body.task_id || null;

  if (taskId) {
    const taskMeta = await resolveTaskProjectId(supabase, taskId);
    if (!taskMeta || taskMeta.deletedAt) return c.json({ error: 'المهمة المرتبطة غير موجودة' }, 404);
    if (taskMeta.projectId) projectId = taskMeta.projectId;
  }

  const denied = await requireSendRfq(c, projectId);
  if (denied) return denied;

  const userId = c.get('userId');
  const created = await createRfq(supabase, userId, { ...body, projectId, taskId });

  c.set('mutationDelta', { table: 'supplier_rfqs', projectId, entityId: created.rfq.id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'create_rfq',
    entityType: 'supplier_rfq',
    entityId: created.rfq.id,
    payload: { title: created.rfq.title, recipientCount: created.recipients.length, projectId, taskId }
  }));

  return c.json(created, 201);
});

app.patch('/rfqs/:rfqId/recipients/:recipientId', async (c) => {
  const rfqId = c.req.param('rfqId');
  const recipientId = c.req.param('recipientId');
  const body = await c.req.json().catch(() => ({}));
  const isAward = body.action === 'award' || body.status === 'awarded';

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfq = (store.rfqs || []).find((r) => r.id === rfqId);
    const rec = (store.rfqRecipients || []).find((r) => r.id === recipientId && r.rfqId === rfqId);
    if (!rfq || !rec) return c.json({ error: 'طلب التسعير أو المستلم غير موجود' }, 404);

    const now = new Date().toISOString();
    if (body.repliedPrice !== undefined && body.repliedPrice !== '') {
      rec.repliedPrice = Number(body.repliedPrice);
      rec.repliedAt = now;
    }
    if (body.repliedVatIncluded !== undefined) rec.repliedVatIncluded = Boolean(body.repliedVatIncluded);
    if (body.deliveryFee !== undefined && body.deliveryFee !== '') rec.deliveryFee = Number(body.deliveryFee);
    if (body.deliveryScope) rec.deliveryScope = body.deliveryScope;
    if (body.leadTimeDays !== undefined && body.leadTimeDays !== '') rec.leadTimeDays = Number(body.leadTimeDays);
    if (body.validUntil !== undefined) rec.validUntil = body.validUntil || null;
    if (body.notes !== undefined) rec.notes = sanitizeString(String(body.notes || '')).slice(0, 1000);

    if (isAward) {
      rec.status = 'awarded';
      rfq.status = 'awarded';
      rfq.updatedAt = now;
      for (const other of store.rfqRecipients) {
        if (other.rfqId === rfqId && other.id !== recipientId) other.status = 'not_awarded';
      }
      if (rfq.taskId) {
        const existingLink = store.taskSuppliers.find((l) => l.taskId === rfq.taskId && l.supplierId === rec.supplierId);
        if (existingLink) {
          existingLink.status = 'awarded';
          existingLink.quotedAmount = rec.repliedPrice;
          existingLink.updatedAt = now;
        } else {
          store.taskSuppliers.unshift({
            id: generateSecureId('tsup_demo_'),
            taskId: rfq.taskId,
            supplierId: rec.supplierId,
            status: 'awarded',
            quotedAmount: rec.repliedPrice,
            vatIncluded: Boolean(rec.repliedVatIncluded),
            currency: 'SAR',
            rfqId,
            roleNote: rfq.title,
            linkedBy: 'usr_demo',
            createdAt: now,
            updatedAt: now
          });
        }
      }
    } else if (body.status) {
      rec.status = body.status;
      if (body.status === 'sent' && !rec.sentAt) rec.sentAt = now;
    } else if (body.repliedPrice !== undefined) {
      rec.status = 'replied';
    }

    return c.json({ rfq: demoEnrichRfq(store, rfq), recipient: rec, awarded: isAward });
  }

  if (!isValidId(rfqId) || !isValidId(recipientId)) {
    return c.json({ error: 'معرف الطلب أو المستلم غير صالح' }, 400);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  // Resolve project scope from RFQ
  const { data: rfqMeta } = await supabase
    .from('supplier_rfqs')
    .select('id, project_id, task_id')
    .eq('id', rfqId)
    .maybeSingle();

  if (!rfqMeta) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

  let projectId = rfqMeta.project_id || null;
  if (!projectId && rfqMeta.task_id) {
    const tMeta = await resolveTaskProjectId(supabase, rfqMeta.task_id);
    projectId = tMeta?.projectId || null;
  }

  if (isAward) {
    const denied = await requireManageSuppliers(c, projectId);
    if (denied) return denied;
  } else {
    const denied = await requireSendRfq(c, projectId);
    if (denied) return denied;
  }

  const userId = c.get('userId');
  const result = await updateRecipientAndAward(supabase, userId, rfqId, recipientId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'supplier_rfqs', projectId, entityId: rfqId });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: isAward ? 'award_rfq' : 'update_rfq_recipient',
    entityType: 'supplier_rfq',
    entityId: rfqId,
    payload: { recipientId, status: result.recipient.status, awarded: isAward, projectId }
  }));

  return c.json(result);
});

app.post('/rfqs/:rfqId/dispatch-direct', async (c) => {
  const rfqId = c.req.param('rfqId');
  const body = await c.req.json().catch(() => ({}));
  const defaultLimits = {
    hourlyCap: RFQ_HOURLY_CAP,
    dailyCap: RFQ_DAILY_CAP,
    workingHoursAst: '08:00-20:00'
  };

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfq = (store.rfqs || []).find((r) => r.id === rfqId);
    if (!rfq) return c.json({ error: 'طلب التسعير غير موجود' }, 404);
    if (rfq.status !== 'open') {
      return c.json({ error: 'لا يمكن جدولة الإرسال لطلب تسعير مغلق أو مرسى' }, 400);
    }

    const channel = ['whatsapp', 'email', 'both'].includes(body.channel) ? body.channel : (rfq.channel || 'whatsapp');
    const requestedIds = Array.isArray(body.recipientIds) && body.recipientIds.length > 0
      ? new Set(body.recipientIds)
      : null;

    const pendingRecipients = (store.rfqRecipients || []).filter(
      (r) => r.rfqId === rfqId && r.status === 'pending' && (!requestedIds || requestedIds.has(r.id))
    );

    const now = new Date().toISOString();
    let cursorMs = Date.now() + 3 * 60 * 1000;
    for (let i = 0; i < pendingRecipients.length; i++) {
      const rec = pendingRecipients[i];
      if (i > 0) {
        const spacingMin = 3 + Math.floor(Math.random() * 3);
        cursorMs += spacingMin * 60 * 1000;
      }
      rec.status = 'queued';
      rec.deliveryMethod = `direct_${channel}`;
      rec.scheduledSendAt = new Date(cursorMs).toISOString();
      rec.errorReason = null;
    }

    rfq.dispatchMode = 'direct_scheduled';
    rfq.channel = channel;
    rfq.updatedAt = now;

    return c.json({
      queuedCount: pendingRecipients.length,
      nextSendAt: pendingRecipients.length > 0 ? pendingRecipients[0].scheduledSendAt : null,
      limits: defaultLimits,
      isWorkingHoursNow: isSaudiWorkingHours()
    });
  }

  if (!isValidId(rfqId)) {
    return c.json({ error: 'معرف طلب التسعير غير صالح' }, 400);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: rfqMeta } = await supabase
    .from('supplier_rfqs')
    .select('id, project_id, task_id, status')
    .eq('id', rfqId)
    .maybeSingle();

  if (!rfqMeta) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

  let projectId = rfqMeta.project_id || null;
  if (!projectId && rfqMeta.task_id) {
    const tMeta = await resolveTaskProjectId(supabase, rfqMeta.task_id);
    projectId = tMeta?.projectId || null;
  }

  const denied = await requireSendRfq(c, projectId);
  if (denied) return denied;

  const recipientIds = Array.isArray(body.recipientIds) ? body.recipientIds : [];
  let result;
  try {
    result = await scheduleDirectRfqDispatch(supabase, rfqId, recipientIds, {
      channel: body.channel
    });
  } catch (err) {
    return c.json({ error: err?.message || 'تعذر جدولة الإرسال المباشر' }, err?.status || 400);
  }
  if (result?.error) {
    return c.json({ error: result.error }, result.status || 400);
  }

  c.set('mutationDelta', { table: 'supplier_rfqs', projectId, entityId: rfqId });
  runInBackground(c, logAudit(supabase, {
    userId: c.get('userId'),
    action: 'rfq_direct_dispatch_scheduled',
    entityType: 'supplier_rfq',
    entityId: rfqId,
    payload: { queuedCount: result?.queuedCount ?? 0, channel: body.channel || null, projectId }
  }));

  return c.json({
    queuedCount: result?.queuedCount ?? 0,
    nextSendAt: result?.nextSendAt ?? null,
    limits: result?.limits || defaultLimits,
    isWorkingHoursNow: isSaudiWorkingHours()
  });
});

app.post('/rfqs/:rfqId/pause-queue', async (c) => {
  const rfqId = c.req.param('rfqId');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfq = (store.rfqs || []).find((r) => r.id === rfqId);
    if (!rfq) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

    let pausedCount = 0;
    for (const rec of store.rfqRecipients || []) {
      if (rec.rfqId === rfqId && rec.status === 'queued') {
        rec.status = 'skipped';
        rec.scheduledSendAt = null;
        rec.errorReason = 'paused_by_user';
        pausedCount++;
      }
    }
    rfq.updatedAt = new Date().toISOString();
    return c.json({ pausedCount });
  }

  if (!isValidId(rfqId)) {
    return c.json({ error: 'معرف طلب التسعير غير صالح' }, 400);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: rfqMeta } = await supabase
    .from('supplier_rfqs')
    .select('id, project_id, task_id')
    .eq('id', rfqId)
    .maybeSingle();

  if (!rfqMeta) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

  let projectId = rfqMeta.project_id || null;
  if (!projectId && rfqMeta.task_id) {
    const tMeta = await resolveTaskProjectId(supabase, rfqMeta.task_id);
    projectId = tMeta?.projectId || null;
  }

  const denied = await requireSendRfq(c, projectId);
  if (denied) return denied;

  const result = await pauseOrCancelRfqQueue(supabase, rfqId);
  if (result?.error) {
    return c.json({ error: result.error }, result.status || 400);
  }

  const pausedCount = result?.pausedCount ?? 0;
  c.set('mutationDelta', { table: 'supplier_rfqs', projectId, entityId: rfqId });
  runInBackground(c, logAudit(supabase, {
    userId: c.get('userId'),
    action: 'rfq_queue_paused',
    entityType: 'supplier_rfq',
    entityId: rfqId,
    payload: { pausedCount, projectId }
  }));

  return c.json({ pausedCount });
});

app.post('/rfqs/:rfqId/recipients/:recipientId/attachment', async (c) => {
  const rfqId = c.req.param('rfqId');
  const recipientId = c.req.param('recipientId');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const rfq = (store.rfqs || []).find((r) => r.id === rfqId);
    const rec = (store.rfqRecipients || []).find((r) => r.id === recipientId && r.rfqId === rfqId);
    if (!rfq || !rec) return c.json({ error: 'طلب التسعير أو المستلم غير موجود' }, 404);

    const formData = await c.req.formData().catch(() => null);
    const file = formData ? formData.get('file') : null;
    const validated = validateQuoteAttachmentFile(file);
    if (validated.error) {
      return c.json({ error: validated.error }, 400);
    }

    const attachmentUrl = `https://drive.google.com/file/d/demo_quote_${recipientId}/view`;
    rec.quoteAttachmentUrl = attachmentUrl;
    return c.json({ recipient: rec, attachmentUrl });
  }

  if (!isValidId(rfqId) || !isValidId(recipientId)) {
    return c.json({ error: 'معرف الطلب أو المستلم غير صالح' }, 400);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: rfqMeta } = await supabase
    .from('supplier_rfqs')
    .select('id, project_id, task_id')
    .eq('id', rfqId)
    .maybeSingle();

  if (!rfqMeta) return c.json({ error: 'طلب التسعير غير موجود' }, 404);

  let projectId = rfqMeta.project_id || null;
  if (!projectId && rfqMeta.task_id) {
    const tMeta = await resolveTaskProjectId(supabase, rfqMeta.task_id);
    projectId = tMeta?.projectId || null;
  }

  const denied = await requireSendRfq(c, projectId);
  if (denied) return denied;

  const formData = await c.req.formData().catch(() => null);
  const file = formData ? formData.get('file') : null;
  const validated = validateQuoteAttachmentFile(file);
  if (validated.error) {
    return c.json({ error: validated.error }, 400);
  }
  const { mimeType, filename } = validated;

  const fileBuffer = await file.arrayBuffer();
  let uploaded;
  try {
    uploaded = await uploadQuoteAttachmentToDrive(c.env, supabase, {
      rfqId,
      recipientId,
      fileBuffer,
      filename,
      mimeType
    });
  } catch (err) {
    return c.json({ error: err?.message || 'تعذر رفع مرفق عرض السعر' }, err?.status || 500);
  }

  c.set('mutationDelta', { table: 'supplier_rfqs', projectId, entityId: rfqId });
  runInBackground(c, logAudit(supabase, {
    userId: c.get('userId'),
    action: 'rfq_attachment_uploaded',
    entityType: 'supplier_rfq',
    entityId: rfqId,
    payload: { recipientId, filename, mimeType, attachmentUrl: uploaded.attachmentUrl, projectId }
  }));

  return c.json({
    recipient: uploaded.recipient,
    attachmentUrl: uploaded.attachmentUrl
  });
});

// ===========================================================================
// 5. TASK-SUPPLIERS LINKS (GET/POST/PATCH/DELETE /tasks/:taskId...)
// ===========================================================================

app.get('/tasks/:taskId', async (c) => {
  const taskId = c.req.param('taskId');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const supMap = new Map((store.suppliers || []).map((s) => [s.id, s]));
    const links = (store.taskSuppliers || [])
      .filter((l) => l.taskId === taskId)
      .map((l) => {
        const sup = supMap.get(l.supplierId);
        return {
          ...l,
          supplierNameAr: sup?.nameAr || 'مورد محذوف',
          supplierNameEn: sup?.nameEn || 'Deleted Supplier',
          supplierCity: sup?.city || '',
          supplierPhone: sup?.phone || null,
          supplierApprovalStatus: sup?.approvalStatus || null,
          supplierInternalRating: sup?.internalRating ?? 0,
          supplierDeleted: Boolean(!sup || sup.deletedAt),
          waLink: waUrl(sup?.whatsapp || sup?.phoneNormalized || sup?.phone || '')
        };
      });
    return c.json({ suppliers: links });
  }

  if (!isValidId(taskId)) return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const taskMeta = await resolveTaskProjectId(supabase, taskId);
  if (!taskMeta) return c.json({ error: 'المهمة غير موجودة' }, 404);
  if (taskMeta.projectId) {
    const visible = await isProjectVisible(supabase, c.get('userId'), c.get('roleId'), taskMeta.projectId);
    if (!visible) return c.json({ error: 'لا تملك صلاحية الوصول إلى هذه المهمة' }, 403);
  }

  const suppliers = await listTaskSuppliers(supabase, taskId);
  return c.json({ suppliers });
});

app.post('/tasks/:taskId', async (c) => {
  const taskId = c.req.param('taskId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const supplierId = body.supplierId || body.supplier_id;
    const sup = (store.suppliers || []).find((s) => s.id === supplierId && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const now = new Date().toISOString();
    const linkMeta = {
      supplierNameAr: sup.nameAr,
      supplierNameEn: sup.nameEn || null,
      supplierCity: sup.city || '',
      supplierPhone: sup.phone || null,
      waLink: waUrl(sup.whatsapp || sup.phoneNormalized || sup.phone || '')
    };
    const existing = store.taskSuppliers.find((l) => l.taskId === taskId && l.supplierId === supplierId);
    if (existing) {
      existing.status = body.status || existing.status;
      existing.quotedAmount = body.quotedAmount !== undefined ? Number(body.quotedAmount) : existing.quotedAmount;
      existing.roleNote = body.roleNote !== undefined ? sanitizeString(String(body.roleNote)).slice(0, 500) : existing.roleNote;
      existing.updatedAt = now;
      return c.json({ link: { ...existing, ...linkMeta } });
    }
    const created = {
      id: generateSecureId('tsup_demo_'),
      taskId,
      supplierId,
      status: body.status || 'shortlisted',
      quotedAmount: body.quotedAmount != null && body.quotedAmount !== '' ? Number(body.quotedAmount) : null,
      vatIncluded: Boolean(body.vatIncluded),
      currency: 'SAR',
      rfqId: body.rfqId || null,
      roleNote: body.roleNote ? sanitizeString(String(body.roleNote)).slice(0, 500) : null,
      linkedBy: 'usr_demo',
      createdAt: now,
      updatedAt: now
    };
    store.taskSuppliers.unshift(created);
    return c.json({ link: { ...created, ...linkMeta } }, 201);
  }

  if (!isValidId(taskId)) return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const taskMeta = await resolveTaskProjectId(supabase, taskId);
  if (!taskMeta || taskMeta.deletedAt) return c.json({ error: 'المهمة غير موجودة' }, 404);

  const denied = await requireSendRfq(c, taskMeta.projectId);
  if (denied) return denied;

  const userId = c.get('userId');
  const result = await linkTaskSupplier(supabase, taskId, userId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'task_suppliers', projectId: taskMeta.projectId, entityId: result.link.id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'link_task_supplier',
    entityType: 'supplier',
    entityId: result.link.supplierId,
    payload: { taskId, projectId: taskMeta.projectId, status: result.link.status }
  }));

  return c.json({ link: result.link }, result.status || 201);
});

app.patch('/tasks/:taskId/:linkId', async (c) => {
  const taskId = c.req.param('taskId');
  const linkId = c.req.param('linkId');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const link = (store.taskSuppliers || []).find((l) => l.id === linkId && l.taskId === taskId);
    if (!link) return c.json({ error: 'رابط المورد غير موجود' }, 404);
    if (body.status) link.status = body.status;
    if (body.quotedAmount !== undefined) link.quotedAmount = body.quotedAmount === '' || body.quotedAmount === null ? null : Number(body.quotedAmount);
    if (body.vatIncluded !== undefined) link.vatIncluded = Boolean(body.vatIncluded);
    if (body.roleNote !== undefined) link.roleNote = sanitizeString(String(body.roleNote || '')).slice(0, 500);
    link.updatedAt = new Date().toISOString();
    return c.json({ link });
  }

  if (!isValidId(taskId) || !isValidId(linkId)) return c.json({ error: 'المعرف غير صالح' }, 400);
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const taskMeta = await resolveTaskProjectId(supabase, taskId);
  if (!taskMeta || taskMeta.deletedAt) return c.json({ error: 'المهمة غير موجودة' }, 404);

  const denied = await requireSendRfq(c, taskMeta.projectId);
  if (denied) return denied;

  const userId = c.get('userId');
  const result = await updateTaskSupplier(supabase, taskId, linkId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'task_suppliers', projectId: taskMeta.projectId, entityId: linkId });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'update_task_supplier',
    entityType: 'supplier',
    entityId: result.link.supplierId,
    payload: { taskId, linkId, status: result.link.status }
  }));

  return c.json({ link: result.link });
});

app.delete('/tasks/:taskId/:linkId', async (c) => {
  const taskId = c.req.param('taskId');
  const linkId = c.req.param('linkId');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const idx = (store.taskSuppliers || []).findIndex((l) => l.id === linkId && l.taskId === taskId);
    if (idx === -1) return c.json({ error: 'رابط المورد غير موجود' }, 404);
    store.taskSuppliers.splice(idx, 1);
    return c.json({ deleted: true, id: linkId });
  }

  if (!isValidId(taskId) || !isValidId(linkId)) return c.json({ error: 'المعرف غير صالح' }, 400);
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const taskMeta = await resolveTaskProjectId(supabase, taskId);
  if (!taskMeta || taskMeta.deletedAt) return c.json({ error: 'المهمة غير موجودة' }, 404);

  const denied = await requireSendRfq(c, taskMeta.projectId);
  if (denied) return denied;

  const userId = c.get('userId');
  const result = await unlinkTaskSupplier(supabase, taskId, linkId);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'task_suppliers', projectId: taskMeta.projectId, entityId: linkId });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'unlink_task_supplier',
    entityType: 'supplier',
    entityId: linkId,
    payload: { taskId, projectId: taskMeta.projectId }
  }));

  return c.json({ deleted: true, id: linkId });
});

// ===========================================================================
// 6. PARAMETERIZED SUPPLIER ROUTES (/:id, /:id/rate, /:id/enrich-website, /:id/items)
//    Registered strictly AFTER all static routes!
// ===========================================================================

app.get('/:id', async (c) => {
  const id = c.req.param('id');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const items = demoEnrichItems(store, { supplierId: id });
    const priceHistory = (store.priceHistory || []).filter((h) => h.supplierId === id);
    const rfqHistory = (store.rfqRecipients || []).filter((r) => r.supplierId === id);
    return c.json({ supplier: { ...sup, items, priceHistory, rfqHistory } });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireViewSuppliers(c);
  if (denied) return denied;

  const supplier = await getSupplierById(c.get('supabase'), id);
  if (!supplier) return c.json({ error: 'المورد غير موجود' }, 404);
  return c.json({ supplier });
});

app.patch('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const allowedFields = [
      'nameAr', 'nameEn', 'roleType', 'csiDivisions', 'tags', 'city', 'district',
      'coverageCities', 'address', 'lat', 'lng', 'mapsUrl', 'website', 'email',
      'contacts', 'paymentTermType', 'zatcaCompliant', 'vatNumber', 'crNumber',
      'iban', 'bankName', 'approvalStatus', 'notes'
    ];
    for (const f of allowedFields) {
      if (body[f] !== undefined) sup[f] = body[f];
    }
    if (body.phone !== undefined) {
      const info = classifySaudiPhone(body.phone);
      sup.phone = info.display || body.phone || null;
      sup.phoneNormalized = info.normalized;
      sup.phoneType = info.type;
    }
    if (body.whatsapp !== undefined) {
      const info = classifySaudiPhone(body.whatsapp);
      sup.whatsapp = info.normalized || body.whatsapp || null;
    }
    sup.updatedAt = new Date().toISOString();
    return c.json({ supplier: sup });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await updateSupplier(supabase, id, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'update',
    entityType: 'supplier',
    entityId: id,
    payload: { nameAr: result.supplier.nameAr, approvalStatus: result.supplier.approvalStatus }
  }));

  return c.json({ supplier: result.supplier });
});

app.delete('/:id', async (c) => {
  const id = c.req.param('id');

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const now = new Date().toISOString();
    sup.deletedAt = now;
    for (const it of store.items || []) {
      if (it.supplierId === id && !it.deletedAt) it.deletedAt = now;
    }
    return c.json({ deleted: true, id });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await softDeleteSupplier(supabase, id);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'delete',
    entityType: 'supplier',
    entityId: id,
    payload: { nameAr: result.supplier.nameAr }
  }));

  return c.json({ deleted: true, id });
});

app.post('/:id/rate', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const num = Number(body.rating);
    if (!Number.isFinite(num) || num < 1 || num > 5) {
      return c.json({ error: 'التقييم يجب أن يكون رقماً بين 1 و 5' }, 400);
    }
    const prevCount = Number(sup.ratingCount) || 0;
    const prevAvg = Number(sup.internalRating) || 0;
    sup.ratingCount = prevCount + 1;
    sup.internalRating = Math.round(((prevAvg * prevCount + num) / sup.ratingCount) * 10) / 10;
    sup.updatedAt = new Date().toISOString();
    return c.json({ supplier: sup });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireSendRfq(c, null);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await rateSupplier(supabase, id, body.rating);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'suppliers', projectId: null, entityId: id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'rate_supplier',
    entityType: 'supplier',
    entityId: id,
    payload: { rating: Number(body.rating), newAverage: result.supplier.internalRating }
  }));

  return c.json({ supplier: result.supplier });
});

app.post('/:id/enrich-website', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    return c.json({
      ok: true,
      isDemo: true,
      emails: sup.email ? [sup.email] : ['info@supplier.demo'],
      whatsappLinks: sup.whatsapp ? [`https://wa.me/${sup.whatsapp}`] : [],
      whatsappPhones: sup.phone ? [sup.phone] : [],
      vatNumbers: sup.vatNumber ? [sup.vatNumber] : [],
      fetchedUrls: []
    });
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const supplier = await getSupplierById(supabase, id);
  if (!supplier) return c.json({ error: 'المورد غير موجود' }, 404);

  const targetUrl = body.url || supplier.website;
  if (!targetUrl) {
    return c.json({ error: 'لا يوجد موقع إلكتروني مسجل لهذا المورد' }, 400);
  }

  const enriched = await enrichSupplierFromWebsite(targetUrl);
  if (!enriched.ok) {
    return c.json({ error: enriched.error || 'تعذر إثراء البيانات من الموقع' }, 400);
  }

  if (body.apply === true) {
    const patch = {};
    if (!supplier.email && enriched.emails?.length) patch.email = enriched.emails[0];
    if (!supplier.whatsapp && enriched.whatsappPhones?.length) patch.whatsapp = enriched.whatsappPhones[0];
    if (!supplier.vatNumber && enriched.vatNumbers?.length) {
      patch.vatNumber = enriched.vatNumbers[0];
      patch.zatcaCompliant = true;
    }
    if (Object.keys(patch).length > 0) {
      await updateSupplier(supabase, id, patch);
    }
  }

  runInBackground(c, logAudit(supabase, {
    userId: c.get('userId'),
    action: 'enrich_website',
    entityType: 'supplier',
    entityId: id,
    payload: { url: targetUrl, emailsFound: enriched.emails?.length || 0, vatFound: enriched.vatNumbers?.length || 0 }
  }));

  return c.json(enriched);
});

app.post('/:id/items', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const store = getDemoSuppliersStore();
    const sup = (store.suppliers || []).find((s) => s.id === id && !s.deletedAt);
    if (!sup) return c.json({ error: 'المورد غير موجود' }, 404);
    const nameAr = sanitizeString(String(body.nameAr || body.name_ar || '')).slice(0, 200);
    if (!nameAr) return c.json({ error: 'اسم الصنف بالعربية مطلوب' }, 400);
    const unitPrice = Number(body.unitPrice ?? body.unit_price);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) return c.json({ error: 'سعر الوحدة غير صالح' }, 400);
    const now = new Date().toISOString();
    const created = {
      id: generateSecureId('sit_demo_'),
      supplierId: id,
      sku: body.sku || null,
      nameAr,
      nameEn: body.nameEn || null,
      brand: body.brand || null,
      originCountry: body.originCountry || null,
      csiDivision: body.csiDivision || null,
      unit: body.unit || 'حبة',
      normalizedUnit: null,
      conversionFactor: 1,
      unitPrice,
      currency: 'SAR',
      vatIncluded: Boolean(body.vatIncluded),
      vatRate: Number(body.vatRate) || 15,
      deliveryScope: body.deliveryScope || 'ex_works',
      deliveryFee: Number(body.deliveryFee) || 0,
      moq: body.moq || null,
      availability: body.availability || 'in_stock',
      leadTimeDays: body.leadTimeDays != null && body.leadTimeDays !== '' ? Number(body.leadTimeDays) : null,
      validUntil: body.validUntil || null,
      specs: {},
      sourceType: 'manual',
      priceUpdatedAt: now,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    store.items.unshift(created);
    const vat = computeVatPrices(created.unitPrice, created.vatIncluded, created.vatRate);
    return c.json({ item: { ...created, netPriceExclVat: vat.netPriceExclVat, grossPriceInclVat: vat.grossPriceInclVat } }, 201);
  }

  if (!isValidId(id)) return c.json({ error: 'معرف المورد غير صالح' }, 400);
  const denied = await requireManageSuppliers(c);
  if (denied) return denied;

  const supabase = c.get('supabase');
  const userId = c.get('userId');
  const result = await createSupplierItem(supabase, id, userId, body);
  if (result.error) return c.json({ error: result.error }, result.status || 400);

  c.set('mutationDelta', { table: 'supplier_items', projectId: null, entityId: result.item.id });
  runInBackground(c, logAudit(supabase, {
    userId,
    action: 'create',
    entityType: 'supplier_item',
    entityId: result.item.id,
    payload: { supplierId: id, nameAr: result.item.nameAr, unitPrice: result.item.unitPrice }
  }));

  return c.json({ item: result.item }, 201);
});

export default app;
