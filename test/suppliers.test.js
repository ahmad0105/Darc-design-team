import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { sign } from 'hono/jwt';

import worker from '../darc-cloud-backend/src/index.js';
import { HOST_SESSION_COOKIE_NAME } from '../darc-cloud-backend/src/core/cookie.js';
import { invalidateUsersCache, invalidateRolesCache, invalidateBootstrapCache } from '../darc-cloud-backend/src/core/cache.js';
import { invalidateAccessToken } from '../darc-cloud-backend/src/core/gdrive.js';

import {
  parseQuoteText,
  parseSuppliersCsv,
  bulkImportSuppliers
} from '../darc-cloud-backend/src/features/suppliers/quote-parser.service.js';

import {
  RFQ_HOURLY_CAP,
  RFQ_DAILY_CAP,
  SAUDI_WORK_START_HOUR,
  SAUDI_WORK_END_HOUR,
  MIN_SPACING_MIN,
  MAX_SPACING_MIN,
  isSaudiWorkingHours,
  nextSaudiWorkingWindowStart,
  scheduleDirectRfqDispatch,
  processScheduledRfqQueue,
  pauseOrCancelRfqQueue,
  uploadQuoteAttachmentToDrive
} from '../darc-cloud-backend/src/features/suppliers/rfq-dispatch.service.js';

import {
  normalizeArabicSearch,
  classifySaudiPhone,
  waUrl,
  computeVatPrices,
  computeLandedCost,
  validateExternalUrl,
  validateSafeFetchUrl,
  SAUDI_CONSTRUCTION_SYNONYMS,
  expandNeedKeywords
} from '../darc-cloud-backend/src/features/suppliers/suppliers.utils.js';

import {
  SAUDI_CITY_HUBS,
  TRADE_PRESETS,
  SAUDI_OFFICIAL_DIRECTORIES,
  scoreB2BResult,
  filterNoisePlaces,
  checkPlacesRateLimit,
  deduplicateCandidates,
  searchPlaces,
  fetchPlaceEnterpriseDetails,
  enrichSupplierFromWebsite
} from '../darc-cloud-backend/src/features/suppliers/places.service.js';

import {
  matchSuppliersForNeed,
  buildRfqMessage,
  createRfq,
  updateRecipientAndAward
} from '../darc-cloud-backend/src/features/suppliers/rfq.service.js';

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
  listTaskSuppliers,
  linkTaskSupplier,
  updateTaskSupplier,
  unlinkTaskSupplier
} from '../darc-cloud-backend/src/features/suppliers/suppliers.service.js';

import { state } from '../public/src/core/state.js';
import { api } from '../public/src/core/api.js';
import {
  renderSuppliers,
  renderTaskSuppliersCard,
  loadSuppliersData,
  loadTaskSuppliers,
  invalidateSuppliersCache,
  handleSuppliersAction,
  handleSuppliersSubmit,
  handleSuppliersInput,
  openRfqModalForTask
} from '../public/src/features/suppliers/suppliers.js';
import {
  buildSupplierCardText,
  downloadSuppliersCsvTemplate,
  openCsvImportModal,
  renderDirectoryTab,
  renderSupplierDrawer
} from '../public/src/features/suppliers/suppliers-directory.js';
import {
  exportBidTabulationCsv,
  openRecordReplyModal,
  openRfqBuilderModal,
  renderRfqsTab
} from '../public/src/features/suppliers/suppliers-rfq.js';
import {
  normalizeSaudiDigits,
  buildWaHref,
  computeDisplayPrice,
  formatMoney,
  safeExternalHref,
  ltrNum,
  openSupplierFormModal,
  openCatalogItemModal,
  openQuickRateModal,
  openLinkTaskSupplierModal,
  openQuoteParserModal,
  renderParsedQuotePreview,
  renderParsedQuoteRow,
  renderCatalogTab
} from '../public/src/features/suppliers/suppliers-catalog.js';

const JWT_SECRET = 'suppliers-test-secret-0123456789abcdef-strong';
const ORIGIN = 'https://panel.darc-design.bond';
const BASE_URL = 'https://api.darc-design.bond';
const NOW_ISO = new Date().toISOString();

// =============================================================================
// In-Memory Mock Supabase Builder (supports eq/neq/in/is/gte/order/limit/maybeSingle/23505)
// =============================================================================
function createMockSupabase(initial = {}, opts = {}) {
  const tables = {};
  for (const [k, v] of Object.entries(initial)) {
    tables[k] = v.map((r) => ({ ...r }));
  }
  const ensureTable = (name) => {
    if (!tables[name]) tables[name] = [];
    return tables[name];
  };
  let seq = 1;

  const applyFilter = (rows, op, col, val) => {
    if (op === 'eq') return rows.filter((r) => r[col] === val);
    if (op === 'neq') return rows.filter((r) => r[col] !== val);
    if (op === 'in') return rows.filter((r) => Array.isArray(val) && val.includes(r[col]));
    if (op === 'is') {
      if (val === null) return rows.filter((r) => r[col] === null || r[col] === undefined);
      return rows.filter((r) => r[col] === val);
    }
    if (op === 'not') {
      const [subOp, subVal] = val;
      if (subOp === 'is' && subVal === null) return rows.filter((r) => r[col] !== null && r[col] !== undefined);
      if (subOp === 'eq') return rows.filter((r) => r[col] !== subVal);
      return rows;
    }
    if (op === 'gte') return rows.filter((r) => r[col] >= val);
    if (op === 'gt') return rows.filter((r) => r[col] > val);
    if (op === 'lte') return rows.filter((r) => r[col] <= val);
    if (op === 'lt') return rows.filter((r) => r[col] < val);
    if (op === 'like') {
      const escaped = String(val).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.');
      const rx = new RegExp(`^${escaped}$`);
      return rows.filter((r) => typeof r[col] === 'string' && rx.test(r[col]));
    }
    return rows;
  };

  const from = (table) => {
    const q = {
      mode: 'select',
      payload: null,
      filters: [],
      orderBy: null,
      limitCount: null,
      singleMode: null,
      headOnly: false
    };

    const run = async () => {
      const rows = ensureTable(table);
      let filtered = [...rows];
      for (const f of q.filters) {
        filtered = applyFilter(filtered, f.op, f.col, f.val);
      }

      if (q.orderBy) {
        const { col, ascending } = q.orderBy;
        filtered.sort((a, b) => {
          const av = a[col] ?? '';
          const bv = b[col] ?? '';
          if (av < bv) return ascending ? -1 : 1;
          if (av > bv) return ascending ? 1 : -1;
          return 0;
        });
      }

      const totalCount = filtered.length;
      if (q.limitCount !== null) filtered = filtered.slice(0, q.limitCount);

      if (q.mode === 'select') {
        if (q.headOnly) return { data: null, error: null, count: totalCount };
        const cloned = filtered.map((r) => ({ ...r }));
        if (q.singleMode === 'maybeSingle') return { data: cloned[0] || null, error: null, count: totalCount };
        if (q.singleMode === 'single') {
          return cloned[0]
            ? { data: cloned[0], error: null, count: totalCount }
            : { data: null, error: { code: 'PGRST116', message: 'Not found' }, count: 0 };
        }
        return { data: cloned, error: null, count: totalCount };
      }

      if (q.mode === 'insert') {
        const list = Array.isArray(q.payload) ? q.payload : [q.payload];
        const inserted = [];
        for (const item of list) {
          if (table === 'suppliers' && item.google_place_id) {
            const dup = rows.find((r) => !r.deleted_at && r.google_place_id === item.google_place_id);
            if (dup) {
              return { data: null, error: { code: '23505', message: 'duplicate key value violates unique constraint idx_suppliers_google_place_id_active' } };
            }
          }
          const rec = {
            id: item.id || `${table.slice(0, 3)}_${seq++}`,
            created_at: NOW_ISO,
            updated_at: NOW_ISO,
            deleted_at: null,
            ...item
          };
          rows.push(rec);
          inserted.push({ ...rec });
        }
        if (q.singleMode === 'maybeSingle' || q.singleMode === 'single') {
          return { data: inserted[0] || null, error: null };
        }
        return { data: inserted, error: null };
      }

      if (q.mode === 'update') {
        if (opts.forceConflictOnRestore && table === 'suppliers' && q.payload?.deleted_at === null) {
          return { data: null, error: { code: '23505', message: 'idx_suppliers_google_place_id_active' } };
        }
        const updated = [];
        for (const r of rows) {
          if (filtered.includes(r)) {
            if (table === 'suppliers' && q.payload?.deleted_at === null && r.google_place_id) {
              const dup = rows.find((o) => o.id !== r.id && !o.deleted_at && o.google_place_id === r.google_place_id);
              if (dup) {
                return { data: null, error: { code: '23505', message: 'idx_suppliers_google_place_id_active' } };
              }
            }
            Object.assign(r, q.payload);
            updated.push({ ...r });
          }
        }
        if (q.singleMode === 'maybeSingle' || q.singleMode === 'single') {
          return { data: updated[0] || null, error: null };
        }
        return { data: updated, error: null };
      }

      if (q.mode === 'delete') {
        const toDelete = new Set(filtered);
        const deleted = filtered.map((r) => ({ ...r }));
        tables[table] = rows.filter((r) => !toDelete.has(r));
        if (q.singleMode === 'maybeSingle' || q.singleMode === 'single') {
          return { data: deleted[0] || null, error: null };
        }
        return { data: deleted, error: null };
      }

      return { data: [], error: null };
    };

    const builder = {
      select(_cols, selectOpts) {
        if (selectOpts?.head) q.headOnly = true;
        return builder;
      },
      insert(payload) {
        q.mode = 'insert';
        q.payload = payload;
        return builder;
      },
      update(payload) {
        q.mode = 'update';
        q.payload = payload;
        return builder;
      },
      delete() {
        q.mode = 'delete';
        return builder;
      },
      eq(col, val) { q.filters.push({ op: 'eq', col, val }); return builder; },
      neq(col, val) { q.filters.push({ op: 'neq', col, val }); return builder; },
      in(col, val) { q.filters.push({ op: 'in', col, val }); return builder; },
      is(col, val) { q.filters.push({ op: 'is', col, val }); return builder; },
      not(col, subOp, subVal) { q.filters.push({ op: 'not', col, val: [subOp, subVal] }); return builder; },
      gte(col, val) { q.filters.push({ op: 'gte', col, val }); return builder; },
      gt(col, val) { q.filters.push({ op: 'gt', col, val }); return builder; },
      lte(col, val) { q.filters.push({ op: 'lte', col, val }); return builder; },
      lt(col, val) { q.filters.push({ op: 'lt', col, val }); return builder; },
      like(col, val) { q.filters.push({ op: 'like', col, val }); return builder; },
      order(col, { ascending = true } = {}) { q.orderBy = { col, ascending }; return builder; },
      limit(n) { q.limitCount = n; return builder; },
      maybeSingle() { q.singleMode = 'maybeSingle'; return run(); },
      single() { q.singleMode = 'single'; return run(); },
      then(resolve, reject) { return run().then(resolve, reject); }
    };
    return builder;
  };

  return { from, tables };
}

async function makeSessionCookie(payload) {
  const token = await sign(
    {
      v: 1,
      jti: `jti_${payload.userId}_${Math.random().toString(36).slice(2, 8)}`,
      sid: `sid_${payload.userId}`,
      exp: Math.floor(Date.now() / 1000) + 3600,
      iat: Math.floor(Date.now() / 1000),
      ...payload
    },
    JWT_SECRET,
    'HS256'
  );
  return `${HOST_SESSION_COOKIE_NAME}=${token}`;
}

async function callWorker(db, pathStr, { method = 'GET', cookie = '', body = undefined, formData = undefined, extraEnv = {} } = {}) {
  const headers = new Headers({ Origin: ORIGIN });
  if (cookie) headers.set('Cookie', cookie);
  if (body !== undefined && !formData) headers.set('Content-Type', 'application/json');
  const req = new Request(`${BASE_URL}${pathStr}`, {
    method,
    headers,
    body: formData ? formData : (body !== undefined ? JSON.stringify(body) : undefined)
  });
  const env = {
    JWT_SECRET,
    NODE_ENV: 'production',
    ENVIRONMENT: 'production',
    ...(db ? { _db: db } : {}),
    ...extraEnv
  };
  const res = await worker.fetch(req, env, {
    waitUntil: (p) => Promise.resolve(p).catch(() => {})
  });
  const json = await res.json().catch(() => null);
  return { status: res.status, json, res };
}

// =============================================================================
// 1. suppliers.utils.js Tests
// =============================================================================
test('1. suppliers.utils.js — Arabic normalization, Saudi phone, VAT/landed cost, URL/SSRF, synonyms', async (t) => {
  await t.test('normalizeArabicSearch normalizes alef/teh/ya/diacritics/tatweel/Arabic-Indic digits', () => {
    assert.equal(normalizeArabicSearch('أَحْمَدُ — إِبْرَاهِيمُ آلة ة ى ٠٥٥١٢٣٤٥٦٧'), 'احمد ابراهيم اله ه ي 0551234567');
    assert.equal(normalizeArabicSearch('مــؤَسَّسَـةُ الصَّلْبُوخِ'), 'موسسه الصلبوخ');
    assert.equal(normalizeArabicSearch(''), '');
    assert.equal(normalizeArabicSearch(null), '');
  });

  await t.test('classifySaudiPhone handles 05x, 011-017, 9200, 800, 00966, Arabic-Indic & all waEligible:true', () => {
    const mobile = classifySaudiPhone('0551234567');
    assert.equal(mobile.normalized, '966551234567');
    assert.equal(mobile.type, 'mobile');
    assert.equal(mobile.waEligible, true);

    const mobileArabic = classifySaudiPhone('٠٥٠٩٨٧٦٥٤٣');
    assert.equal(mobileArabic.normalized, '966509876543');
    assert.equal(mobileArabic.type, 'mobile');
    assert.equal(mobileArabic.waEligible, true);

    const landlineRiyadh = classifySaudiPhone('011-456-7890');
    assert.equal(landlineRiyadh.normalized, '966114567890');
    assert.equal(landlineRiyadh.type, 'landline');
    assert.equal(landlineRiyadh.waEligible, true);

    const landlineJeddah = classifySaudiPhone('00966 012 654 3210');
    assert.equal(landlineJeddah.normalized, '966126543210');
    assert.equal(landlineJeddah.type, 'landline');
    assert.equal(landlineJeddah.waEligible, true);

    const unified9200 = classifySaudiPhone('920012345');
    assert.equal(unified9200.normalized, '966920012345');
    assert.equal(unified9200.type, 'unified');
    assert.equal(unified9200.waEligible, true);

    const tollFree800 = classifySaudiPhone('8001234567');
    assert.equal(tollFree800.normalized, '9668001234567');
    assert.equal(tollFree800.type, 'unified');
    assert.equal(tollFree800.waEligible, true);

    const intl966Unified = classifySaudiPhone('+966920012345');
    assert.equal(intl966Unified.normalized, '966920012345');
    assert.equal(intl966Unified.type, 'unified');
    assert.equal(intl966Unified.waEligible, true);

    const intl966Toll = classifySaudiPhone('+9668001234567');
    assert.equal(intl966Toll.normalized, '9668001234567');
    assert.equal(intl966Toll.type, 'unified');

    const bare5 = classifySaudiPhone('551234567');
    assert.equal(bare5.normalized, '966551234567');

    const bareLandline = classifySaudiPhone('138887766');
    assert.equal(bareLandline.normalized, '966138887766');
    assert.equal(bareLandline.type, 'landline');

    const nonSaudi = classifySaudiPhone('+971501234567');
    assert.equal(nonSaudi.normalized, '971501234567');
    assert.equal(nonSaudi.waEligible, true);

    assert.equal(classifySaudiPhone('').waEligible, false);
    assert.equal(classifySaudiPhone('123').normalized, null);
  });

  await t.test('waUrl generates valid wa.me links with optional encoded text', () => {
    assert.equal(waUrl('0551234567'), 'https://wa.me/966551234567');
    assert.equal(waUrl('920012345', 'مرحبا'), 'https://wa.me/966920012345?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7');
    assert.equal(waUrl('invalid'), null);
  });

  await t.test('computeVatPrices & computeLandedCost compute 15% VAT incl/excl accurately', () => {
    const excl = computeVatPrices(100, false, 15);
    assert.equal(excl.netPriceExclVat, 100);
    assert.equal(excl.grossPriceInclVat, 115);
    assert.equal(excl.vatAmount, 15);

    const incl = computeVatPrices(115, true, 15);
    assert.equal(incl.netPriceExclVat, 100);
    assert.equal(incl.grossPriceInclVat, 115);
    assert.equal(incl.vatAmount, 15);

    const landed = computeLandedCost({ unitPrice: 200, vatIncluded: false, vatRate: 15, deliveryFee: 100, qty: 2 });
    assert.equal(landed.subtotalNet, 400);
    assert.equal(landed.subtotalGross, 460);
    assert.equal(landed.totalExclVat, 500);
    assert.equal(landed.totalInclVat, 575);

    const safeZero = computeVatPrices(-50, false, -1);
    assert.equal(safeZero.netPriceExclVat, 0);
  });

  await t.test('validateExternalUrl & validateSafeFetchUrl enforce strict SSRF protection', () => {
    assert.equal(validateExternalUrl('https://example.com/path').ok, true);
    assert.equal(validateExternalUrl('http://supplier.sa').ok, true);
    assert.equal(validateExternalUrl('javascript:alert(1)').ok, false);
    assert.equal(validateExternalUrl('file:///etc/passwd').ok, false);
    assert.equal(validateExternalUrl('https://user:pass@example.com').ok, false);
    assert.equal(validateExternalUrl('').ok, false);
    assert.equal(validateExternalUrl('https://example.com/' + 'a'.repeat(2100)).ok, false);

    const blockedUrls = [
      'http://127.0.0.1/admin',
      'http://10.0.0.5/internal',
      'http://172.16.0.1/',
      'http://192.168.1.1/',
      'http://169.254.169.254/latest/meta-data/',
      'http://100.64.0.1/',
      'http://0.0.0.0/',
      'http://224.0.0.1/',
      'http://[::1]/',
      'http://[::]/',
      'http://[::ffff:127.0.0.1]/',
      'http://[fc00::1]/',
      'http://[fe80::1]/',
      'http://[ff02::1]/',
      'http://[64:ff9b::127.0.0.1]/',
      'http://[2002:7f00:0001::1]/',
      'file:///etc/passwd',
      'http://localhost:8787/',
      'http://localhost./',
      'http://sub.localhost/',
      'http://sub.localhost./',
      'http://printer.local/',
      'http://metadata.google.internal/',
      'http://metadata.google.internal./',
      'http://2130706433/',
      'http://0x7f000001/'
    ];
    for (const u of blockedUrls) {
      assert.equal(validateSafeFetchUrl(u).ok, false, `Expected SSRF guard to block: ${u}`);
    }
    assert.equal(validateSafeFetchUrl('https://www.alrajhisteel.com.sa').ok, true);
  });

  await t.test('expandNeedKeywords expands Saudi construction terms ("حصى للزرع" -> landscaping/gravel)', () => {
    assert.ok(Object.keys(SAUDI_CONSTRUCTION_SYNONYMS).length >= 10);
    const expanded = expandNeedKeywords('حصى للزرع');
    assert.ok(expanded.includes('حصي') || expanded.includes('gravel') || expanded.includes('لاندسكيب'));
    assert.ok(expanded.includes('مشاتل') || expanded.includes('landscape'));
    assert.deepEqual(expandNeedKeywords(''), []);
  });
});

// =============================================================================
// 2. places.service.js Tests
// =============================================================================
test('2. places.service.js — noise filter, B2B scoring, rate limit, searchPlaces, details, dedup, website enrich', async (t) => {
  await t.test('SAUDI_CITY_HUBS, TRADE_PRESETS, SAUDI_OFFICIAL_DIRECTORIES populated', () => {
    assert.ok(SAUDI_CITY_HUBS.length >= 14);
    assert.ok(TRADE_PRESETS.length >= 10);
    assert.ok(SAUDI_OFFICIAL_DIRECTORIES.length >= 5);
  });

  await t.test('filterNoisePlaces & scoreB2BResult reject noise and rank B2B suppliers high', () => {
    const places = [
      { id: 'p1', displayName: { text: 'مصنع اليمامة للبلوك ومواد البناء' }, formattedAddress: 'السلي، الرياض', primaryType: 'wholesaler', types: ['wholesaler'], businessStatus: 'OPERATIONAL' },
      { id: 'p2', displayName: { text: 'مطعم البخاري' }, formattedAddress: 'الرياض', primaryType: 'restaurant', types: ['restaurant'], businessStatus: 'OPERATIONAL' },
      { id: 'p3', displayName: { text: 'محل ورد وزهور' }, formattedAddress: 'جدة', primaryType: 'florist', types: ['florist'], businessStatus: 'OPERATIONAL' },
      { id: 'p4', displayName: { text: 'سوبرماركت التموينات' }, formattedAddress: 'الدمام', primaryType: 'store', types: ['store'], businessStatus: 'OPERATIONAL' }
    ];
    const filtered = filterNoisePlaces(places);
    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].id, 'p1');

    const b2bScore = scoreB2BResult(places[0]);
    const closedScore = scoreB2BResult({ displayName: { text: 'ورشة' }, businessStatus: 'CLOSED_PERMANENTLY', types: ['cafe'] });
    assert.ok(b2bScore >= 70, `Expected high B2B score, got ${b2bScore}`);
    assert.ok(closedScore < 30, `Expected low closed/noise score, got ${closedScore}`);
    assert.equal(scoreB2BResult(null), 0);
  });

  await t.test('checkPlacesRateLimit enforces 10/user/hr and 50/org/day', async () => {
    assert.equal((await checkPlacesRateLimit(null, 'u1')).allowed, true);

    const userLogs = Array.from({ length: 10 }, (_, i) => ({
      id: `a${i}`, action: 'places_search', user_id: 'u1', created_at: NOW_ISO
    }));
    const dbUserLimit = createMockSupabase({ audit_logs: userLogs });
    const r1 = await checkPlacesRateLimit(dbUserLimit, 'u1');
    assert.equal(r1.allowed, false);
    assert.equal(r1.userCount, 10);

    const orgLogs = Array.from({ length: 50 }, (_, i) => ({
      id: `o${i}`, action: 'places_search', user_id: `u_${i}`, created_at: NOW_ISO
    }));
    const dbOrgLimit = createMockSupabase({ audit_logs: orgLogs });
    const r2 = await checkPlacesRateLimit(dbOrgLimit, 'u_new');
    assert.equal(r2.allowed, false);
    assert.equal(r2.orgCount, 50);
  });

  await t.test('deduplicateCandidates matches by google_place_id, phone_normalized, and name+city', async () => {
    const db = createMockSupabase({
      suppliers: [
        { id: 's1', name_ar: 'شركة النخبة للحديد', name_en: 'Elite Steel', city: 'الرياض', phone_normalized: '966551112222', google_place_id: 'gp_1', deleted_at: null },
        { id: 's2', name_ar: 'مصنع الرخام الوطني', name_en: 'National Marble', city: 'جدة', phone_normalized: '966126665544', google_place_id: null, deleted_at: null }
      ]
    });
    const out = await deduplicateCandidates(db, [
      { googlePlaceId: 'gp_1', nameAr: 'Other', city: 'الدمام' },
      { googlePlaceId: 'gp_2', nameAr: 'Other', phone: '0551112222', city: 'الدمام' },
      { googlePlaceId: 'gp_3', nameAr: 'مصنع الرخام الوطني', city: 'جدة' },
      { googlePlaceId: 'gp_4', nameAr: 'مورد جديد كلياً', city: 'الخبر' }
    ]);
    assert.equal(out[0].duplicateReason, 'google_place_id');
    assert.equal(out[1].duplicateReason, 'phone');
    assert.equal(out[2].duplicateReason, 'name_city');
    assert.equal(out[3].isDuplicate, false);
  });

  await t.test('searchPlaces supports placesConfigured:false, hub, project_radius, city_quadtree dual-pass & Pro FieldMask', async () => {
    const noKey = await searchPlaces({}, null, 'u1', { mode: 'hub' });
    assert.equal(noKey.placesConfigured, false);
    assert.deepEqual(noKey.results, []);

    const origFetch = globalThis.fetch;
    const capturedCalls = [];
    globalThis.fetch = async (url, init) => {
      capturedCalls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
      return new Response(JSON.stringify({
        places: [
          {
            id: capturedCalls.length % 2 === 1 ? 'gp_ar_1' : 'gp_en_1',
            displayName: { text: capturedCalls.length % 2 === 1 ? 'مستودع مواد بناء السلي' : 'Saudi Building Materials Warehouse' },
            formattedAddress: 'السلي، الرياض',
            location: { latitude: 24.64, longitude: 46.83 },
            businessStatus: 'OPERATIONAL',
            primaryType: 'wholesaler',
            types: ['wholesaler'],
            googleMapsUri: 'https://maps.google.com/?cid=1'
          }
        ],
        nextPageToken: 'tok_next_1'
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };

    try {
      const db = createMockSupabase({ audit_logs: [], suppliers: [] });
      const env = { GOOGLE_PLACES_API_KEY: 'test-places-key' };

      // Dual-pass hub mode
      const hubRes = await searchPlaces(env, db, 'u1', { mode: 'hub', cityId: 'riyadh', hubId: 'riyadh_sulay', tradeId: 'building_materials' });
      assert.equal(hubRes.placesConfigured, true);
      assert.equal(capturedCalls.length, 2, 'Dual-pass AR+EN should fire 2 requests');
      assert.ok(capturedCalls[0].headers['X-Goog-FieldMask'].includes('places.displayName'));
      assert.ok(!capturedCalls[0].headers['X-Goog-FieldMask'].includes('nationalPhoneNumber'), 'Pro FieldMask must exclude Enterprise fields');
      assert.equal(hubRes.results.length, 2);
      assert.equal(hubRes.hasMore, true);

      // project_radius mode
      capturedCalls.length = 0;
      const radRes = await searchPlaces(env, db, 'u1', { mode: 'project_radius', lat: 24.71, lng: 46.67, radiusKm: 12, query: 'حديد' });
      assert.equal(radRes.mode, 'project_radius');
      assert.equal(capturedCalls[0].body.locationBias.circle.radius, 12000);

      // city_quadtree mode
      capturedCalls.length = 0;
      const quadRes = await searchPlaces(env, db, 'u1', { mode: 'city_quadtree', cityId: 'jeddah', step: 0, queryAr: 'رخام', queryEn: 'marble' });
      assert.equal(quadRes.mode, 'city_quadtree');
      assert.equal(quadRes.nextStep, 1);
      assert.equal(quadRes.hasMore, true);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('fetchPlaceEnterpriseDetails extracts Enterprise fields & phone classification', async () => {
    assert.equal(await fetchPlaceEnterpriseDetails({}, 'gp_1'), null);

    const origFetch = globalThis.fetch;
    let capturedMask = '';
    globalThis.fetch = async (_url, init) => {
      capturedMask = init.headers['X-Goog-FieldMask'];
      return new Response(JSON.stringify({
        id: 'gp_ent_1',
        displayName: { text: 'مصنع دارك للرخام' },
        formattedAddress: 'الصناعية الثانية، الرياض',
        location: { latitude: 24.53, longitude: 46.90 },
        businessStatus: 'OPERATIONAL',
        googleMapsUri: 'https://maps.google.com/?cid=99',
        internationalPhoneNumber: '+966 55 123 4567',
        websiteUri: 'https://marble.example.sa',
        rating: 4.7,
        userRatingCount: 42,
        regularOpeningHours: { weekdayDescriptions: ['Sunday: 8:00 AM – 5:00 PM'] }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };

    try {
      const details = await fetchPlaceEnterpriseDetails({ GOOGLE_PLACES_API_KEY: 'key' }, 'gp_ent_1');
      assert.ok(capturedMask.includes('nationalPhoneNumber'));
      assert.equal(details.phoneNormalized, '966551234567');
      assert.equal(details.googleRating, 4.7);
      assert.equal(details.website, 'https://marble.example.sa');
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('enrichSupplierFromWebsite blocks SSRF and extracts mailto, wa.me & 15-digit Saudi VAT', async () => {
    const blocked = await enrichSupplierFromWebsite('http://169.254.169.254/latest/meta-data');
    assert.equal(blocked.ok, false);

    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url) => {
      if (url.endsWith('/contact')) {
        return new Response(
          '<html><body><a href="https://wa.me/966551234567">WhatsApp</a> VAT: 310123456700003</body></html>',
          { status: 200, headers: { 'Content-Type': 'text/html' } }
        );
      }
      return new Response(
        '<html><body><a href="mailto:sales@supplier-sa.com">Email</a></body></html>',
        { status: 200, headers: { 'Content-Type': 'text/html' } }
      );
    };

    try {
      const res = await enrichSupplierFromWebsite('https://supplier-sa.com');
      assert.equal(res.ok, true);
      assert.deepEqual(res.emails, ['sales@supplier-sa.com']);
      assert.deepEqual(res.whatsappLinks, ['https://wa.me/966551234567']);
      assert.deepEqual(res.vatNumbers, ['310123456700003']);
      assert.equal(res.fetchedUrls.length, 2);
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

// =============================================================================
// 3. rfq.service.js Tests
// =============================================================================
test('3. rfq.service.js — matching, message builder, createRfq, and atomic award', async (t) => {
  await t.test('matchSuppliersForNeed excludes blacklisted & CLOSED_PERMANENTLY and provides zeroMatchFallback', async () => {
    const db = createMockSupabase({
      suppliers: [
        { id: 'sup_1', name_ar: 'مشتل الرياض للزراعة واللاندسكيب', city: 'الرياض', approval_status: 'preferred', business_status: 'OPERATIONAL', tags: ['حصى', 'مشاتل'], csi_divisions: ['32'], internal_rating: 4.8, google_rating: 4.6, deleted_at: null },
        { id: 'sup_black', name_ar: 'مورد حصى محظور', city: 'الرياض', approval_status: 'blacklisted', business_status: 'OPERATIONAL', tags: ['حصى'], csi_divisions: ['32'], deleted_at: null },
        { id: 'sup_closed', name_ar: 'مورد حصى مغلق نهائياً', city: 'الرياض', approval_status: 'approved', business_status: 'CLOSED_PERMANENTLY', tags: ['حصى'], csi_divisions: ['32'], deleted_at: null }
      ],
      supplier_items: [
        { id: 'it_1', supplier_id: 'sup_1', name_ar: 'حصى زراعي أبيض', unit: 'م³', unit_price: 120, deleted_at: null }
      ]
    });

    const mockEnv = {
      AI: {
        run: async () => ({ response: 'gravel, nursery, landscaping' })
      }
    };

    const res = await matchSuppliersForNeed(db, mockEnv, { query: 'حصى للزرع', city: 'الرياض' });
    assert.equal(res.matches.length, 1);
    assert.equal(res.matches[0].id, 'sup_1');
    assert.ok(res.zeroMatchFallback !== null, 'Should return zeroMatchFallback when < 3 matches');
    assert.ok(res.zeroMatchFallback.officialDirectories.length >= 5);

    const resIncluded = await matchSuppliersForNeed(db, {}, { query: 'حصى', includeExcluded: true });
    assert.equal(resIncluded.matches.length, 3);
  });

  await t.test('buildRfqMessage renders clean AR & EN messages with siteLocationUrl & zero emojis', () => {
    const arMsg = buildRfqMessage({
      lang: 'ar',
      supplierName: 'شركة اليمامة',
      query: 'توريد بلوك بركاني',
      items: [{ name: 'بلوك بركاني 20سم', qty: 5000, unit: 'حبة', notes: 'معزول' }],
      deliveryCity: 'الرياض',
      deliveryScope: 'delivered_offloaded',
      siteLocationUrl: 'https://maps.google.com/?q=24.7136,46.6753',
      requiredBy: '2027-02-15',
      notes: 'توريد صباحي'
    });
    assert.ok(arMsg.includes('شركة اليمامة'));
    assert.ok(arMsg.includes('https://maps.google.com/?q=24.7136,46.6753'));
    assert.ok(arMsg.includes('بلوك بركاني 20سم'));

    const enMsg = buildRfqMessage({
      lang: 'en',
      supplierName: 'Yamama Co',
      query: 'Volcanic Blocks',
      items: [{ name: 'Block 20cm', qty: 5000, unit: 'pcs' }],
      deliveryCity: 'Riyadh',
      deliveryScope: 'delivered_site',
      siteLocationUrl: 'https://maps.google.com/?q=24.7136,46.6753'
    });
    assert.ok(enMsg.includes('Dear Yamama Co'));
    assert.ok(enMsg.includes('Project Site Location: https://maps.google.com/?q=24.7136,46.6753'));
  });

  await t.test('createRfq & updateRecipientAndAward perform mark_sent, skip, record_reply, and atomic award', async () => {
    const db = createMockSupabase({
      suppliers: [
        { id: 'sup_a', name_ar: 'مورد أ', name_en: 'Supplier A', city: 'الرياض', phone: '+966551111111', phone_normalized: '966551111111', whatsapp: '966551111111', email: 'a@sup.sa', deleted_at: null },
        { id: 'sup_b', name_ar: 'مورد ب', name_en: 'Supplier B', city: 'الرياض', phone: '+966552222222', phone_normalized: '966552222222', whatsapp: '966552222222', email: 'b@sup.sa', deleted_at: null }
      ],
      supplier_rfqs: [],
      supplier_rfq_recipients: [],
      supplier_items: [],
      supplier_price_history: [],
      task_suppliers: []
    });

    const created = await createRfq(db, 'usr_pm', {
      title: 'تسعير حديد تسليح',
      requestedItems: [{ name: 'حديد 16مم سابك', qty: 20, unit: 'طن' }],
      deliveryCity: 'الرياض',
      deliveryScope: 'delivered_site',
      siteLocationUrl: 'https://maps.google.com/?q=24.7,46.6',
      taskId: 'tsk_1',
      projectId: 'prj_1',
      supplierIds: ['sup_a', 'sup_b']
    });
    assert.equal(created.recipients.length, 2);
    assert.ok(created.recipients[0].waLink.startsWith('https://wa.me/966551111111?text='));
    assert.ok(created.recipients[0].mailtoLink.startsWith('mailto:a%40sup.sa'));

    const rfqId = created.rfq.id;
    const recA = created.recipients[0].id;
    const recB = created.recipients[1].id;

    // mark_sent
    const sentRes = await updateRecipientAndAward(db, 'usr_pm', rfqId, recA, { status: 'sent' });
    assert.equal(sentRes.recipient.status, 'sent');
    assert.ok(sentRes.recipient.sentAt);

    // skip
    const skipRes = await updateRecipientAndAward(db, 'usr_pm', rfqId, recB, { status: 'skipped' });
    assert.equal(skipRes.recipient.status, 'skipped');

    // record_reply
    const replyRes = await updateRecipientAndAward(db, 'usr_pm', rfqId, recA, {
      repliedPrice: 2800,
      repliedVatIncluded: false,
      deliveryFee: 300,
      leadTimeDays: 3,
      validUntil: '2027-03-01'
    });
    assert.equal(replyRes.recipient.status, 'replied');
    assert.equal(replyRes.recipient.landedCost.totalInclVat, 3565);

    // atomic award
    const awardRes = await updateRecipientAndAward(db, 'usr_pm', rfqId, recA, { action: 'award' });
    assert.equal(awardRes.awarded, true);
    assert.equal(awardRes.rfq.status, 'awarded');
    assert.equal(awardRes.recipient.status, 'awarded');

    // Verify side effects across all 4 tables
    const otherRec = db.tables.supplier_rfq_recipients.find((r) => r.id === recB);
    assert.equal(otherRec.status, 'not_awarded');
    assert.equal(db.tables.supplier_items.length, 1);
    assert.equal(db.tables.supplier_items[0].source_type, 'rfq_award');
    assert.equal(db.tables.supplier_price_history.length, 1);
    assert.equal(db.tables.task_suppliers.length, 1);
    assert.equal(db.tables.task_suppliers[0].status, 'awarded');
  });
});

// =============================================================================
// 4. suppliers.routes.js & suppliers.service.js — Demo Mode, Tiered RBAC, Soft-Delete & Trash/Restore
// =============================================================================
test('4. suppliers.routes.js — Fail-Closed Demo Mode (zero DB/external calls)', async () => {
  const demoCookie = await makeSessionCookie({ userId: 'usr_demo', roleId: 'admin', isDemo: true });

  // GET /
  const list1 = await callWorker(null, '/api/suppliers', { cookie: demoCookie });
  assert.equal(list1.status, 200);
  assert.equal(list1.json.isDemo, true);
  assert.equal(list1.json.placesConfigured, false);
  assert.ok(Array.isArray(list1.json.suppliers));

  // POST /
  const created = await callWorker(null, '/api/suppliers', {
    method: 'POST',
    cookie: demoCookie,
    body: { nameAr: 'مورد تجريبي للاختبار', city: 'الرياض', phone: '0551234567' }
  });
  assert.equal(created.status, 201);
  const supId = created.json.supplier.id;

  // GET /:id & PATCH /:id
  const got = await callWorker(null, `/api/suppliers/${supId}`, { cookie: demoCookie });
  assert.equal(got.status, 200);
  const patched = await callWorker(null, `/api/suppliers/${supId}`, {
    method: 'PATCH',
    cookie: demoCookie,
    body: { approvalStatus: 'preferred', phone: '920012345' }
  });
  assert.equal(patched.status, 200);
  assert.equal(patched.json.supplier.approvalStatus, 'preferred');

  // POST /:id/rate & POST /:id/enrich-website
  const rated = await callWorker(null, `/api/suppliers/${supId}/rate`, {
    method: 'POST',
    cookie: demoCookie,
    body: { rating: 5 }
  });
  assert.equal(rated.status, 200);
  assert.equal(rated.json.supplier.internalRating, 5);

  const enriched = await callWorker(null, `/api/suppliers/${supId}/enrich-website`, {
    method: 'POST',
    cookie: demoCookie,
    body: {}
  });
  assert.equal(enriched.status, 200);
  assert.equal(enriched.json.isDemo, true);

  // Items CRUD in Demo
  const itemCreate = await callWorker(null, `/api/suppliers/${supId}/items`, {
    method: 'POST',
    cookie: demoCookie,
    body: { nameAr: 'إسمنت بورتلاندي', unit: 'شوال', unitPrice: 18, vatIncluded: false }
  });
  assert.equal(itemCreate.status, 201);
  const itemId = itemCreate.json.item.id;

  const itemList = await callWorker(null, `/api/suppliers/items?supplierId=${supId}`, { cookie: demoCookie });
  assert.equal(itemList.status, 200);
  assert.ok(itemList.json.items.some((i) => i.id === itemId));

  const itemPatch = await callWorker(null, `/api/suppliers/items/${itemId}`, {
    method: 'PATCH',
    cookie: demoCookie,
    body: { unitPrice: 20 }
  });
  assert.equal(itemPatch.status, 200);

  // Discovery endpoints in Demo
  const cfg = await callWorker(null, '/api/suppliers/discover/config', { cookie: demoCookie });
  assert.equal(cfg.status, 200);
  assert.equal(cfg.json.placesConfigured, false);

  const placesRes = await callWorker(null, '/api/suppliers/discover/places?query=بلوك', { cookie: demoCookie });
  assert.equal(placesRes.status, 200);
  assert.equal(placesRes.json.isDemo, true);

  const importRes = await callWorker(null, '/api/suppliers/discover/import', {
    method: 'POST',
    cookie: demoCookie,
    body: { places: [{ nameAr: 'مورد مستورد تجريبي', city: 'جدة' }] }
  });
  assert.equal(importRes.status, 201);

  // RFQ match, create, list, detail, award in Demo
  const matchRes = await callWorker(null, '/api/suppliers/rfqs/match?query=مورد', { cookie: demoCookie });
  assert.equal(matchRes.status, 200);

  const rfqCreate = await callWorker(null, '/api/suppliers/rfqs', {
    method: 'POST',
    cookie: demoCookie,
    body: { title: 'طلب تجريبي', supplierIds: [supId], taskId: 'tsk_demo_1' }
  });
  assert.equal(rfqCreate.status, 201);
  const rfqId = rfqCreate.json.rfq.id;
  const recId = rfqCreate.json.recipients[0].id;

  const rfqDetail = await callWorker(null, `/api/suppliers/rfqs/${rfqId}`, { cookie: demoCookie });
  assert.equal(rfqDetail.status, 200);

  const rfqAward = await callWorker(null, `/api/suppliers/rfqs/${rfqId}/recipients/${recId}`, {
    method: 'PATCH',
    cookie: demoCookie,
    body: { repliedPrice: 500, action: 'award' }
  });
  assert.equal(rfqAward.status, 200);
  assert.equal(rfqAward.json.awarded, true);

  // Task-suppliers link/get/patch/delete in Demo
  const taskLink = await callWorker(null, '/api/suppliers/tasks/tsk_demo_2', {
    method: 'POST',
    cookie: demoCookie,
    body: { supplierId: supId, status: 'shortlisted', quotedAmount: 1200 }
  });
  assert.equal(taskLink.status, 201);
  const linkId = taskLink.json.link.id;

  const taskLinksGet = await callWorker(null, '/api/suppliers/tasks/tsk_demo_2', { cookie: demoCookie });
  assert.equal(taskLinksGet.status, 200);
  assert.ok(taskLinksGet.json.suppliers.some((l) => l.id === linkId));

  const taskLinkPatch = await callWorker(null, `/api/suppliers/tasks/tsk_demo_2/${linkId}`, {
    method: 'PATCH',
    cookie: demoCookie,
    body: { status: 'quoted' }
  });
  assert.equal(taskLinkPatch.status, 200);

  const taskLinkDel = await callWorker(null, `/api/suppliers/tasks/tsk_demo_2/${linkId}`, {
    method: 'DELETE',
    cookie: demoCookie
  });
  assert.equal(taskLinkDel.status, 200);

  // Soft-delete supplier in Demo cascades to items
  const delSup = await callWorker(null, `/api/suppliers/${supId}`, { method: 'DELETE', cookie: demoCookie });
  assert.equal(delSup.status, 200);
  const itemsAfterDel = await callWorker(null, `/api/suppliers/items?supplierId=${supId}`, { cookie: demoCookie });
  assert.equal(itemsAfterDel.json.items.length, 0);
});

test('5. Tiered RBAC Matrix (viewer, team_member + project override/IDOR, project_manager/admin) & Trash/Restore 23505', async (t) => {
  invalidateUsersCache();
  invalidateRolesCache();
  invalidateBootstrapCache();

  const db = createMockSupabase({
    roles: [
      { id: 'admin', name_ar: 'مدير النظام', permissions: ['*'], deleted_at: null },
      { id: 'project_manager', name_ar: 'مدير مشروع', permissions: ['view_suppliers', 'send_rfq', 'manage_suppliers', 'view_projects', 'edit_tasks'], deleted_at: null },
      { id: 'team_member', name_ar: 'عضو فريق', permissions: ['view_suppliers', 'send_rfq', 'view_projects', 'edit_tasks'], deleted_at: null },
      { id: 'viewer', name_ar: 'مشاهد', permissions: ['view_suppliers', 'view_projects'], deleted_at: null }
    ],
    users: [
      { id: 'usr_admin', name: 'Admin', role_id: 'admin', status: 'active', token_version: 1, email: 'admin@darc.sa', deleted_at: null },
      { id: 'usr_pm', name: 'PM', role_id: 'project_manager', status: 'active', token_version: 1, email: 'pm@darc.sa', deleted_at: null },
      { id: 'usr_member', name: 'Member', role_id: 'team_member', status: 'active', token_version: 1, email: 'member@darc.sa', deleted_at: null },
      { id: 'usr_viewer', name: 'Viewer', role_id: 'viewer', status: 'active', token_version: 1, email: 'viewer@darc.sa', deleted_at: null }
    ],
    projects: [
      { id: 'prj_member_ok', name_ar: 'مشروع مسموح', manager_id: 'usr_pm', deleted_at: null },
      { id: 'prj_member_viewer', name_ar: 'مشروع بمشاهدة فقط', manager_id: 'usr_pm', deleted_at: null },
      { id: 'prj_hidden_idor', name_ar: 'مشروع سري', manager_id: 'usr_admin', deleted_at: null }
    ],
    project_members: [
      { project_id: 'prj_member_ok', user_id: 'usr_member', role_id: 'team_member' },
      { project_id: 'prj_member_viewer', user_id: 'usr_member', role_id: 'viewer' },
      { project_id: 'prj_member_ok', user_id: 'usr_viewer', role_id: 'viewer' },
      { project_id: 'prj_member_ok', user_id: 'usr_pm', role_id: 'project_manager' }
    ],
    tasks: [
      { id: 'tsk_ok', project_id: 'prj_member_ok', title_ar: 'مهمة 1', deleted_at: null },
      { id: 'tsk_viewer_proj', project_id: 'prj_member_viewer', title_ar: 'مهمة مشاهدة', deleted_at: null },
      { id: 'tsk_idor', project_id: 'prj_hidden_idor', title_ar: 'مهمة سرية', deleted_at: null }
    ],
    suppliers: [
      { id: 'sup_live_1', name_ar: 'شركة البناء الأولى', city: 'الرياض', approval_status: 'approved', business_status: 'OPERATIONAL', google_place_id: 'gp_live_1', internal_rating: 4, rating_count: 1, deleted_at: null }
    ],
    supplier_items: [
      { id: 'sit_live_1', supplier_id: 'sup_live_1', name_ar: 'بلاط بورسلان', unit: 'م²', unit_price: 85, vat_included: false, vat_rate: 15, deleted_at: null }
    ],
    supplier_price_history: [],
    supplier_rfqs: [],
    supplier_rfq_recipients: [],
    task_suppliers: [],
    audit_logs: []
  });

  const adminCookie = await makeSessionCookie({ userId: 'usr_admin', roleId: 'admin' });
  const pmCookie = await makeSessionCookie({ userId: 'usr_pm', roleId: 'project_manager' });
  const memberCookie = await makeSessionCookie({ userId: 'usr_member', roleId: 'team_member' });
  const viewerCookie = await makeSessionCookie({ userId: 'usr_viewer', roleId: 'viewer' });

  await t.test('viewer allowed on GET, strictly 403 on all mutations', async () => {
    assert.equal((await callWorker(db, '/api/suppliers', { cookie: viewerCookie })).status, 200);
    assert.equal((await callWorker(db, '/api/suppliers/items', { cookie: viewerCookie })).status, 200);
    assert.equal((await callWorker(db, '/api/suppliers/discover/config', { cookie: viewerCookie })).status, 200);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs', { cookie: viewerCookie })).status, 200);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1', { cookie: viewerCookie })).status, 200);
    assert.equal((await callWorker(db, '/api/suppliers/tasks/tsk_ok', { cookie: viewerCookie })).status, 200);

    // Every mutation must be 403
    assert.equal((await callWorker(db, '/api/suppliers', { method: 'POST', cookie: viewerCookie, body: { nameAr: 'X' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1', { method: 'PATCH', cookie: viewerCookie, body: { city: 'جدة' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1', { method: 'DELETE', cookie: viewerCookie })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1/rate', { method: 'POST', cookie: viewerCookie, body: { rating: 5 } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1/items', { method: 'POST', cookie: viewerCookie, body: { nameAr: 'X', unitPrice: 10 } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs', { method: 'POST', cookie: viewerCookie, body: { title: 'X', projectId: 'prj_member_ok' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/tasks/tsk_ok', { method: 'POST', cookie: viewerCookie, body: { supplierId: 'sup_live_1' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/discover/places?query=x', { cookie: viewerCookie })).status, 403);
  });

  await t.test('team_member allowed on send_rfq, 403 on manage_suppliers, 403 on viewer-project & IDOR', async () => {
    // Blocked on manage_suppliers
    assert.equal((await callWorker(db, '/api/suppliers', { method: 'POST', cookie: memberCookie, body: { nameAr: 'New' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1', { method: 'PATCH', cookie: memberCookie, body: { city: 'جدة' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1', { method: 'DELETE', cookie: memberCookie })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/discover/places?query=steel', { cookie: memberCookie })).status, 403);

    // Allowed on send_rfq for prj_member_ok
    const rfqOk = await callWorker(db, '/api/suppliers/rfqs', {
      method: 'POST',
      cookie: memberCookie,
      body: { title: 'RFQ Member OK', projectId: 'prj_member_ok', taskId: 'tsk_ok', supplierIds: ['sup_live_1'] }
    });
    assert.equal(rfqOk.status, 201);
    const rfqId = rfqOk.json.rfq.id;
    const recId = rfqOk.json.recipients[0].id;

    // Member can record reply, CANNOT award (manage_suppliers)
    const replyOk = await callWorker(db, `/api/suppliers/rfqs/${rfqId}/recipients/${recId}`, {
      method: 'PATCH',
      cookie: memberCookie,
      body: { repliedPrice: 90 }
    });
    assert.equal(replyOk.status, 200);

    const awardDenied = await callWorker(db, `/api/suppliers/rfqs/${rfqId}/recipients/${recId}`, {
      method: 'PATCH',
      cookie: memberCookie,
      body: { action: 'award' }
    });
    assert.equal(awardDenied.status, 403);

    // Member is viewer on prj_member_viewer -> 403 on project-scoped RFQ & task link
    assert.equal((await callWorker(db, '/api/suppliers/rfqs', {
      method: 'POST',
      cookie: memberCookie,
      body: { title: 'Blocked', projectId: 'prj_member_viewer', supplierIds: ['sup_live_1'] }
    })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/tasks/tsk_viewer_proj', {
      method: 'POST',
      cookie: memberCookie,
      body: { supplierId: 'sup_live_1' }
    })).status, 403);

    // IDOR guard: prj_hidden_idor is invisible to team_member -> 403 on GET & POST
    assert.equal((await callWorker(db, '/api/suppliers/tasks/tsk_idor', { cookie: memberCookie })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/tasks/tsk_idor', {
      method: 'POST',
      cookie: memberCookie,
      body: { supplierId: 'sup_live_1' }
    })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs?projectId=prj_hidden_idor', { cookie: memberCookie })).status, 403);

    // Member allowed on task link for tsk_ok & rate
    const linkOk = await callWorker(db, '/api/suppliers/tasks/tsk_ok', {
      method: 'POST',
      cookie: memberCookie,
      body: { supplierId: 'sup_live_1', status: 'shortlisted' }
    });
    assert.equal(linkOk.status, 201);
    assert.equal((await callWorker(db, '/api/suppliers/sup_live_1/rate', {
      method: 'POST',
      cookie: memberCookie,
      body: { rating: 5 }
    })).status, 200);
  });

  await t.test('project_manager & admin allowed on all; soft-delete cascades to items; restore & 23505 conflict handled', async () => {
    const createRes = await callWorker(db, '/api/suppliers', {
      method: 'POST',
      cookie: pmCookie,
      body: { nameAr: 'مصنع الصفا للخرسانة', city: 'جدة', phone: '0126543210', googlePlaceId: 'gp_safa_1' }
    });
    assert.equal(createRes.status, 201);
    const safaId = createRes.json.supplier.id;

    const itemRes = await callWorker(db, `/api/suppliers/${safaId}/items`, {
      method: 'POST',
      cookie: pmCookie,
      body: { nameAr: 'خرسانة C35', unit: 'م³', unitPrice: 240 }
    });
    assert.equal(itemRes.status, 201);
    const itemId = itemRes.json.item.id;

    // Update item price -> appends price history
    const updItem = await callWorker(db, `/api/suppliers/items/${itemId}`, {
      method: 'PATCH',
      cookie: pmCookie,
      body: { unitPrice: 255 }
    });
    assert.equal(updItem.status, 200);
    assert.ok(db.tables.supplier_price_history.length >= 2);

    // Soft-delete supplier cascades to supplier_items
    const delRes = await callWorker(db, `/api/suppliers/${safaId}`, { method: 'DELETE', cookie: pmCookie });
    assert.equal(delRes.status, 200);
    const deletedItem = db.tables.supplier_items.find((i) => i.id === itemId);
    assert.ok(deletedItem.deleted_at, 'Cascaded soft-delete must set deleted_at on supplier_items');

    // Restore supplier via /api/restore/supplier/:id
    const restoreRes = await callWorker(db, `/api/restore/supplier/${safaId}`, { method: 'POST', cookie: adminCookie });
    assert.equal(restoreRes.status, 200);
    assert.equal(db.tables.suppliers.find((s) => s.id === safaId).deleted_at, null);
    assert.equal(db.tables.supplier_items.find((i) => i.id === itemId).deleted_at, null);

    // Delete again, insert another active supplier with same google_place_id -> restore returns 409 (23505)
    await callWorker(db, `/api/suppliers/${safaId}`, { method: 'DELETE', cookie: pmCookie });
    await callWorker(db, '/api/suppliers', {
      method: 'POST',
      cookie: pmCookie,
      body: { nameAr: 'مصنع الصفا البديل', city: 'جدة', googlePlaceId: 'gp_safa_1' }
    });
    const conflictRes = await callWorker(db, `/api/restore/supplier/${safaId}`, { method: 'POST', cookie: adminCookie });
    assert.equal(conflictRes.status, 409);
    assert.equal(conflictRes.json.code, 'SUPPLIER_GOOGLE_PLACE_CONFLICT');
  });

  await t.test('suppliers.service.js direct CRUD & error branch coverage', async () => {
    const svcDb = createMockSupabase({
      suppliers: [],
      supplier_items: [],
      supplier_price_history: [],
      supplier_rfqs: [],
      supplier_rfq_recipients: [],
      task_suppliers: [],
      projects: [{ id: 'p1', name_ar: 'مشروع 1', deleted_at: null }],
      tasks: [{ id: 't1', project_id: 'p1', title_ar: 'مهمة 1', deleted_at: null }]
    });

    assert.equal((await createSupplier(svcDb, 'u1', {})).status, 400);
    assert.equal((await createSupplier(svcDb, 'u1', { nameAr: 'X', email: 'bad-email' })).status, 400);
    assert.equal((await createSupplier(svcDb, 'u1', { nameAr: 'X', website: 'javascript:alert(1)' })).status, 400);

    const s1 = await createSupplier(svcDb, 'u1', {
      nameAr: 'مورد مباشر',
      nameEn: 'Direct Sup',
      city: 'الرياض',
      phone: '0559998888',
      email: 'info@direct.sa',
      website: 'https://direct.sa',
      mapsUrl: 'https://maps.google.com/?q=24.7,46.6',
      csiDivisions: ['03'],
      tags: ['خرسانة'],
      contacts: [{ role: 'مبيعات', name: 'خالد', phone: '0559998888', email: 'k@direct.sa' }]
    });
    assert.equal(s1.status, 201);

    const listed = await listSuppliers(svcDb, { search: 'مباشر', city: 'الرياض', csiDivision: '03' });
    assert.equal(listed.length, 1);

    const detail = await getSupplierById(svcDb, s1.supplier.id);
    assert.equal(detail.nameAr, 'مورد مباشر');

    const upd = await updateSupplier(svcDb, s1.supplier.id, { notes: 'ملاحظة' });
    assert.equal(upd.status, 200);

    assert.equal((await rateSupplier(svcDb, s1.supplier.id, 9)).status, 400);
    assert.equal((await rateSupplier(svcDb, s1.supplier.id, 4)).status, 200);

    const item = await createSupplierItem(svcDb, s1.supplier.id, 'u1', { nameAr: 'رمل أبيض', unit: 'ردّ تريلا', unitPrice: 900, validUntil: '2020-01-01' });
    assert.equal(item.status, 201);
    const items = await listItems(svcDb, { search: 'رمل' });
    assert.equal(items.length, 1);
    assert.equal(items[0].isExpired, true);

    assert.equal((await updateSupplierItem(svcDb, item.item.id, 'u1', { unitPrice: 950 })).status, 200);
    assert.equal((await softDeleteSupplierItem(svcDb, item.item.id)).status, 200);

    const link = await linkTaskSupplier(svcDb, 't1', 'u1', { supplierId: s1.supplier.id, status: 'quoted', quotedAmount: 950 });
    assert.equal(link.status, 201);
    assert.equal((await listTaskSuppliers(svcDb, 't1')).length, 1);
    assert.equal((await updateTaskSupplier(svcDb, 't1', link.link.id, { status: 'delivered' })).status, 200);
    assert.equal((await unlinkTaskSupplier(svcDb, 't1', link.link.id)).status, 200);

    const rfq = await createRfq(svcDb, 'u1', { title: 'RFQ 1', projectId: 'p1', taskId: 't1', supplierIds: [s1.supplier.id] });
    assert.equal((await listRfqs(svcDb, { projectId: 'p1' })).length, 1);
    assert.ok((await getRfqById(svcDb, rfq.rfq.id)) !== null);

    assert.equal((await softDeleteSupplier(svcDb, s1.supplier.id)).status, 200);
  });
});

// =============================================================================
// 6. Frontend Suppliers Modules & api.js Offline Exclusion Guard & Zero-Emoji Scan
// =============================================================================
async function withFrontendDom(data, fn) {
  const prevData = state.data;
  const prevLang = state.lang;
  const prevView = state.view;
  const prevCache = state.suppliersCache;
  const prevTab = state.suppliersTab;
  const prevTaskSup = state.taskSuppliersCache;
  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  const prevNav = globalThis.navigator;
  const prevLocal = globalThis.localStorage;

  const modalRoot = { innerHTML: '', querySelector: () => null, hasChildNodes: () => false };
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };
  globalThis.document = {
    cookie: 'darc_logged_in=1',
    getElementById: (id) => (id === 'modal-root' ? modalRoot : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => ({
      style: {},
      className: '',
      innerHTML: '',
      textContent: '',
      classList: { add: () => {}, remove: () => {}, toggle: () => {} },
      querySelector: () => null,
      addEventListener: () => {},
      appendChild: () => {},
      setAttribute: () => {},
      click: () => {},
      remove: () => {},
      select: () => {}
    }),
    execCommand: () => true,
    addEventListener: () => {},
    documentElement: { lang: 'ar', dir: 'rtl', dataset: { theme: 'light' } },
    body: { style: {}, appendChild: () => {}, classList: { add: () => {}, remove: () => {}, toggle: () => {} } }
  };
  globalThis.window = {
    location: { hostname: 'localhost', protocol: 'http:', hash: '#suppliers', pathname: '/' },
    history: { pushState: () => {}, replaceState: () => {} },
    addEventListener: () => {},
    confirm: () => true,
    matchMedia: () => ({ matches: false })
  };
  Object.defineProperty(globalThis, 'navigator', {
    value: { onLine: true, clipboard: { writeText: async () => {} } },
    configurable: true,
    writable: true
  });

  state.data = data;
  state.lang = 'ar';
  state.view = 'suppliers';
  state.suppliersTab = 'directory';

  try {
    return await fn({ modalRoot });
  } finally {
    state.data = prevData;
    state.lang = prevLang;
    state.view = prevView;
    state.suppliersCache = prevCache;
    state.suppliersTab = prevTab;
    state.taskSuppliersCache = prevTaskSup;
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
    Object.defineProperty(globalThis, 'navigator', { value: prevNav, configurable: true, writable: true });
    globalThis.localStorage = prevLocal;
  }
}

test('6. Frontend Suppliers Modules, api.js offline exclusion guard & Zero-Emoji compliance', async (t) => {
  const sampleSupplier = {
    id: 'sup_fe_1',
    nameAr: 'شركة النخيل لمواد البناء <script>',
    nameEn: 'Al Nakheel Materials',
    roleType: 'wholesaler',
    city: 'الرياض',
    district: 'السلي',
    address: 'طريق هارون الرشيد',
    phone: '+966551234567',
    whatsapp: '966551234567',
    email: 'sales@nakheel.sa',
    website: 'https://nakheel.sa',
    mapsUrl: 'https://maps.google.com/?q=24.64,46.83',
    approvalStatus: 'preferred',
    paymentTermType: 'net_30',
    zatcaCompliant: true,
    vatNumber: '310123456700003',
    iban: 'SA0380000000608010167519',
    bankName: 'مصرف الراجحي',
    internalRating: 4.8,
    ratingCount: 5,
    csiDivisions: ['03'],
    tags: ['حديد', 'إسمنت']
  };
  const sampleItem = {
    id: 'sit_fe_1',
    supplierId: 'sup_fe_1',
    nameAr: 'حديد تسليح 16مم',
    unit: 'طن',
    unitPrice: 2800,
    vatIncluded: false,
    vatRate: 15,
    deliveryFee: 200,
    availability: 'in_stock',
    csiDivision: '03',
    validUntil: '2028-01-01'
  };
  const sampleRfq = {
    id: 'rfq_fe_1',
    title: 'تسعير حديد فيلا النخيل',
    status: 'open',
    projectId: 'prj_1',
    taskId: 'tsk_1',
    deliveryCity: 'الرياض',
    deliveryScope: 'delivered_site',
    messageBody: 'طلب تسعير حديد',
    requestedItems: [{ name: 'حديد 16مم', qty: 10, unit: 'طن' }],
    recipients: [
      { id: 'rec_1', supplierId: 'sup_fe_1', status: 'pending' },
      { id: 'rec_2', supplierId: 'sup_fe_1', status: 'replied', repliedPrice: 2800, repliedVatIncluded: false, deliveryFee: 200, leadTimeDays: 2, notes: '=CMD()' }
    ]
  };
  const baseData = {
    user: { id: 'usr_admin', name: 'أحمد', roleId: 'admin' },
    role: { id: 'admin', permissions: ['*'] },
    projects: [{ id: 'prj_1', nameAr: 'فيلا النخيل', nameEn: 'Al Nakheel Villa' }],
    tasks: [{ id: 'tsk_1', projectId: 'prj_1', titleAr: 'توريد الحديد' }]
  };

  await t.test('Catalog helpers: Saudi phone, WA href, VAT price display, safeExternalHref', () => {
    assert.equal(normalizeSaudiDigits('٠٥٥١٢٣٤٥٦٧'), '966551234567');
    assert.equal(normalizeSaudiDigits('0114567890'), '966114567890');
    assert.equal(buildWaHref('0551234567', 'hi'), 'https://wa.me/966551234567?text=hi');
    assert.equal(computeDisplayPrice(100, false, 15, true), 115);
    assert.equal(computeDisplayPrice(115, true, 15, false), 100);
    assert.equal(safeExternalHref('https://ok.sa'), 'https://ok.sa');
    assert.equal(safeExternalHref('javascript:alert(1)'), '');
    assert.ok(formatMoney(1500).includes('1,500.00'));
    assert.ok(ltrNum('310123456700003').includes('dir="ltr"'));
  });

  await t.test('Renderers: Directory, RFQs, Catalog, Drawer, Modals, Task Card & CSV Export', async () => {
    await withFrontendDom(baseData, ({ modalRoot }) => {
      state.suppliersCache = {
        suppliers: [sampleSupplier],
        items: [sampleItem],
        rfqs: [sampleRfq],
        placesConfigured: false,
        discoverConfig: null,
        stale: false
      };
      state.taskSuppliersCache = {
        tsk_1: [{ id: 'ts_1', supplierId: 'sup_fe_1', status: 'delivered', quotedAmount: 2800, supplier: sampleSupplier }]
      };

      // Directory tab + XSS escaping + Milestone 2 CSV import trigger
      const dirHtml = renderSuppliers();
      assert.ok(dirHtml.includes('الموردون والمشتريات'));
      assert.ok(dirHtml.includes('sup-open-csv-import'));
      assert.ok(!dirHtml.includes('<script>'), 'Must escape supplier name');

      // RFQs tab (with queued & pending recipients for Milestone 2 dispatch/pause/attachment triggers)
      state.suppliersCache.rfqs[0].recipients.push({
        id: 'rec_3',
        supplierId: 'sup_fe_1',
        status: 'queued',
        scheduledSendAt: '2027-02-01T07:00:00.000Z',
        quoteAttachmentUrl: 'https://drive.google.com/file/d/demo_1/view'
      });
      state.suppliersTab = 'rfqs';
      const rfqsHtml = renderSuppliers();
      assert.ok(rfqsHtml.includes('تسعير حديد فيلا النخيل'));
      assert.ok(rfqsHtml.includes('sup-dispatch-direct'));
      assert.ok(rfqsHtml.includes('sup-pause-rfq-queue'));
      assert.ok(rfqsHtml.includes('sup-upload-quote-attachment'));

      // Catalog tab + Milestone 2 Quote Parser trigger
      state.suppliersTab = 'catalog';
      const catHtml = renderSuppliers();
      assert.ok(catHtml.includes('حديد تسليح 16مم'));
      assert.ok(catHtml.includes('sup-open-quote-parser'));

      // Drawer & supplier card text
      const drawerHtml = renderSupplierDrawer(sampleSupplier, [sampleItem], {});
      assert.ok(drawerHtml.includes('310123456700003'));
      const cardText = buildSupplierCardText(sampleSupplier);
      assert.ok(cardText.includes('310123456700003'));

      // Discovery panel (unconfigured & configured)
      const discUnconf = renderDirectoryTab(state.suppliersCache, { discoveryOpen: true });
      assert.ok(discUnconf.includes('Google Places'));
      const discConf = renderDirectoryTab({ ...state.suppliersCache, placesConfigured: true }, { discoveryOpen: true, discoverMode: 'project_radius' });
      assert.ok(discConf.includes('sup-places-search'));

      // Modals
      openSupplierFormModal(sampleSupplier);
      assert.ok(modalRoot.innerHTML.includes('sup-save-supplier'));
      openCatalogItemModal(sampleItem, [sampleSupplier]);
      assert.ok(modalRoot.innerHTML.includes('sup-save-item'));
      openQuickRateModal('sup_fe_1', 'شركة النخيل');
      assert.ok(modalRoot.innerHTML.includes('sup-rate-supplier'));
      openLinkTaskSupplierModal('tsk_1', 'prj_1', [sampleSupplier]);
      assert.ok(modalRoot.innerHTML.includes('sup-link-task'));
      openRfqBuilderModal({ taskId: 'tsk_1', projectId: 'prj_1' }, [sampleSupplier]);
      assert.ok(modalRoot.innerHTML.includes('sup-create-rfq'));
      openRecordReplyModal('rfq_fe_1', sampleRfq.recipients[1], 'شركة النخيل');
      assert.ok(modalRoot.innerHTML.includes('sup-record-reply'));
      assert.ok(modalRoot.innerHTML.includes('sup-open-quote-parser'));
      assert.ok(modalRoot.innerHTML.includes('sup-upload-quote-attachment'));

      // Milestone 2 Modals & Preview helpers
      openCsvImportModal();
      assert.ok(modalRoot.innerHTML.includes('sup-import-csv'));
      openQuoteParserModal({ mode: 'catalog' }, [sampleSupplier]);
      assert.ok(modalRoot.innerHTML.includes('sup-parse-quote'));
      openQuoteParserModal({ mode: 'rfq', rfqId: 'rfq_fe_1', recipientId: 'rec_1', supplierName: 'شركة النخيل' }, [sampleSupplier]);
      assert.ok(modalRoot.innerHTML.includes('sup-parse-quote'));
      const previewHtml = renderParsedQuotePreview([{ nameAr: 'خرسانة C35', unit: 'م³', unitPrice: 245, vatIncluded: false }], { summary: 'ملخص', source: 'heuristic' }, 'catalog');
      assert.ok(previewHtml.includes('sup-save-parsed-items'));
      assert.ok(renderParsedQuoteRow({ nameAr: 'رمل', unit: 'ردّ سقس', unitPrice: 950 }).includes('ردّ سقس'));

      // Task Suppliers Card
      const taskCard = renderTaskSuppliersCard('tsk_1', 'prj_1');
      assert.ok(taskCard.includes('شركة النخيل'));

      // CSV Export (verifies no crash and CWE-1236 formula sanitization runs)
      const origCreateObj = URL.createObjectURL;
      const origRevokeObj = URL.revokeObjectURL;
      let capturedCsv = '';
      URL.createObjectURL = (blob) => { capturedCsv = blob.type; return 'blob:test'; };
      URL.revokeObjectURL = () => {};
      try {
        exportBidTabulationCsv(sampleRfq, new Map([['sup_fe_1', sampleSupplier]]));
        assert.ok(capturedCsv.includes('text/csv'));
        capturedCsv = '';
        downloadSuppliersCsvTemplate();
        assert.ok(capturedCsv.includes('text/csv'));
      } finally {
        URL.createObjectURL = origCreateObj;
        URL.revokeObjectURL = origRevokeObj;
      }

      // Catalog & RFQs direct renderers
      assert.ok(renderCatalogTab(state.suppliersCache, { catalogSearch: 'حديد' }).includes('حديد تسليح'));
      assert.ok(renderRfqsTab(state.suppliersCache, { selectedRfqId: 'rfq_fe_1' }).includes('تسعير حديد'));
    });
  });

  await t.test('suppliers.js actions & data loaders work with mocked fetch', async () => {
    const origFetch = globalThis.fetch;
    const jsonRes = (obj) => new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json' } });
    globalThis.fetch = async (url) => {
      if (String(url).includes('/api/suppliers/items')) return jsonRes({ items: [sampleItem] });
      if (String(url).includes('/api/suppliers/rfqs')) return jsonRes({ rfqs: [sampleRfq] });
      if (String(url).includes('/api/suppliers/tasks/')) return jsonRes({ suppliers: [{ id: 'l1', supplierId: 'sup_fe_1', status: 'shortlisted' }] });
      if (String(url).includes('/api/suppliers/discover/config')) return jsonRes({ placesConfigured: false, cities: [] });
      if (String(url).includes('/enrich-website')) return jsonRes({ ok: true, emails: ['info@nakheel.sa'] });
      if (String(url).includes('/discover/places')) return jsonRes({ placesConfigured: true, results: [{ googlePlaceId: 'gp_1', nameAr: 'Place 1' }], hasMore: false });
      if (String(url).includes('/discover/import')) return jsonRes({ imported: [sampleSupplier], skipped: [] });
      if (String(url).includes('/dispatch-direct')) return jsonRes({ queuedCount: 2, nextSendAt: NOW_ISO, isWorkingHoursNow: true });
      if (String(url).includes('/pause-queue')) return jsonRes({ pausedCount: 2 });
      if (String(url).includes('/parse-quote')) return jsonRes({ items: [{ nameAr: 'حديد', unit: 'طن', unitPrice: 2800 }], summary: { itemCount: 1 }, source: 'heuristic' });
      if (String(url).includes('/import-csv')) return jsonRes({ imported: [sampleSupplier], skippedDuplicates: [], invalidRows: [] });
      return jsonRes({ suppliers: [sampleSupplier], placesConfigured: false });
    };

    try {
      await withFrontendDom(baseData, async () => {
        state.suppliersCache = null;
        const loaded = await loadSuppliersData(true);
        assert.equal(loaded.suppliers.length, 1);
        const taskLinks = await loadTaskSuppliers('tsk_1');
        assert.equal(taskLinks.length, 1);

        await handleSuppliersAction('sup-tab', { dataset: { tab: 'catalog' } });
        assert.equal(state.suppliersTab, 'catalog');
        await handleSuppliersAction('sup-refresh', {});
        await handleSuppliersAction('sup-toggle-vat', {});
        await handleSuppliersAction('sup-open-drawer', { dataset: { id: 'sup_fe_1' } });
        await handleSuppliersAction('sup-close-drawer', {});
        await handleSuppliersAction('sup-copy-card', { dataset: { id: 'sup_fe_1' } });
        await handleSuppliersAction('sup-open-supplier-modal', { dataset: { id: 'sup_fe_1' } });
        await handleSuppliersAction('sup-enrich-website', { dataset: { id: 'sup_fe_1' } });
        await handleSuppliersAction('sup-toggle-discovery', {});
        await handleSuppliersAction('sup-discover-mode', { dataset: { mode: 'city_quadtree' } });
        await handleSuppliersAction('sup-place-toggle', { dataset: { placeId: 'gp_1' }, checked: true });
        await handleSuppliersAction('sup-open-item-modal', { dataset: { itemId: 'sit_fe_1' } });
        await handleSuppliersAction('sup-open-rate-modal', { dataset: { id: 'sup_fe_1' } });
        await handleSuppliersAction('sup-open-rfq-modal', { dataset: { supplierId: 'sup_fe_1' } });
        await handleSuppliersAction('sup-open-link-task-modal', { dataset: { taskId: 'tsk_1', projectId: 'prj_1' } });
        await handleSuppliersAction('sup-select-rfq', { dataset: { id: 'rfq_fe_1' } });
        await handleSuppliersAction('sup-open-csv-import', {});
        await handleSuppliersAction('sup-open-quote-parser', { dataset: { mode: 'catalog' } });
        await handleSuppliersAction('sup-dispatch-direct', { dataset: { rfqId: 'rfq_fe_1', channel: 'whatsapp' } });
        await handleSuppliersAction('sup-pause-rfq-queue', { dataset: { rfqId: 'rfq_fe_1' } });
        await handleSuppliersAction('sup-upload-quote-attachment', { dataset: { rfqId: 'rfq_fe_1', recipientId: 'rec_1', source: 'table' } });
        await handleSuppliersInput({ dataset: { supSearch: 'directory' }, value: 'النخيل' });
        await handleSuppliersInput({ dataset: { supFilter: 'rfqStatus' }, value: 'open' });
        assert.equal(typeof handleSuppliersSubmit, 'function');
        await openRfqModalForTask('tsk_1', 'prj_1');
        invalidateSuppliersCache();
        assert.equal(state.suppliersCache.stale, true);
      });
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('api.js offline exclusion guard rejects online-only supplier mutations offline', async () => {
    await withFrontendDom(baseData, async () => {
      Object.defineProperty(globalThis, 'navigator', {
        value: { onLine: false },
        configurable: true,
        writable: true
      });
      const blockedPaths = [
        '/api/suppliers/discover/import',
        '/api/suppliers/rfqs',
        '/api/suppliers/parse-quote',
        '/api/suppliers/import-csv',
        '/api/suppliers/rfqs/rfq_1/dispatch-direct',
        '/api/suppliers/rfqs/rfq_1/pause-queue',
        '/api/suppliers/rfqs/rfq_1/recipients/rec_1/attachment',
        '/api/suppliers/sup_1/enrich-website'
      ];
      for (const p of blockedPaths) {
        await assert.rejects(
          () => api(p, { method: 'POST', body: JSON.stringify({ test: true }) }),
          /اتصال|internet|offline/i,
          `Expected offline guard to reject ${p}`
        );
      }
    });
  });

  await t.test('Zero-Emoji scan across all 12 backend & frontend supplier files', () => {
    const filesToScan = [
      'darc-cloud-backend/src/features/suppliers/suppliers.utils.js',
      'darc-cloud-backend/src/features/suppliers/places.service.js',
      'darc-cloud-backend/src/features/suppliers/rfq.service.js',
      'darc-cloud-backend/src/features/suppliers/suppliers.service.js',
      'darc-cloud-backend/src/features/suppliers/suppliers.routes.js',
      'darc-cloud-backend/src/features/suppliers/quote-parser.service.js',
      'darc-cloud-backend/src/features/suppliers/rfq-dispatch.service.js',
      'public/src/features/suppliers/suppliers.js',
      'public/src/features/suppliers/suppliers-directory.js',
      'public/src/features/suppliers/suppliers-rfq.js',
      'public/src/features/suppliers/suppliers-catalog.js',
      'public/src/styles/suppliers.css'
    ];
    assert.equal(filesToScan.length, 12);
    const emojiRe = /\p{Extended_Pictographic}/u;
    for (const rel of filesToScan) {
      const content = fs.readFileSync(path.resolve(rel), 'utf8');
      assert.equal(emojiRe.test(content), false, `Emoji found in ${rel}`);
    }
  });
});

// =============================================================================
// 7. Milestone 2: quote-parser.service.js Tests (parseQuoteText, parseSuppliersCsv, bulkImportSuppliers)
// =============================================================================
test('7. quote-parser.service.js — Arabic/English quotes, tabular, Arabic-Indic, Saudi units, VAT, AI fallback, CSV & Bulk Import', async (t) => {
  await t.test('parseQuoteText handles empty input cleanly', async () => {
    const empty = await parseQuoteText('   ', { defaultVatIncluded: true });
    assert.deepEqual(empty.items, []);
    assert.equal(empty.summary.itemCount, 0);
    assert.equal(empty.summary.vatIncluded, true);
    assert.equal(empty.source, 'heuristic');
  });

  await t.test('parseQuoteText parses Arabic freeform quote with Arabic-Indic digits, Saudi units, dimensions, VAT excl, delivery, lead time & validity', async () => {
    const raw = [
      'السلام عليكم ورحمة الله',
      'عرض سعر مواد بناء:',
      '١. خرسانة جاهزة C35 — ١٢٠ م³ بسعر ٢٤٥ ريال',
      '٢. حديد تسليح 16مم سابك — ٢٥ طن بسعر ٢٬٨٥٠ ريال',
      '٣. رمل أحمر مغسول — ٣ ردّ سقس بسعر ٩٥٠ ريال',
      '٤. بلوك بركاني 20سم — ١٠ طبلية بسعر ٤٢٠ ريال',
      'التوصيل: ٣٥٠ ريال',
      'الأسعار غير شامل الضريبة ١٥%',
      'مدة التوريد: 3 أيام',
      'صالح حتى 25/04/2027',
      'الإجمالي: 120,000 ريال'
    ].join('\n');

    const res = await parseQuoteText(raw);
    assert.equal(res.source, 'heuristic');
    assert.equal(res.items.length, 4);

    assert.equal(res.items[0].unit, 'م³');
    assert.equal(res.items[0].qty, 120);
    assert.equal(res.items[0].unitPrice, 245);
    assert.equal(res.items[0].vatIncluded, false);
    assert.equal(res.items[0].netPriceExclVat, 245);
    assert.equal(res.items[0].grossPriceInclVat, 281.75);

    assert.equal(res.items[1].unit, 'طن');
    assert.equal(res.items[1].qty, 25);
    assert.equal(res.items[1].unitPrice, 2850);

    assert.equal(res.items[2].unit, 'ردّ سقس');
    assert.equal(res.items[2].qty, 3);
    assert.equal(res.items[2].unitPrice, 950);

    assert.equal(res.items[3].unit, 'طبلية');
    assert.equal(res.items[3].qty, 10);
    assert.equal(res.items[3].unitPrice, 420);

    assert.equal(res.summary.vatIncluded, false);
    assert.equal(res.summary.deliveryFee, 350);
    assert.equal(res.summary.leadTimeDays, 3);
    assert.equal(res.summary.validUntil, '2027-04-25');
  });

  await t.test('parseQuoteText parses English freeform quote with VAT incl, free delivery, weeks lead time & valid for N days', async () => {
    const raw = [
      'Dear Team,',
      'Porcelain Tile 60x60 — 200 m2 @ 115 SAR incl. VAT',
      'Jotun Paint Fenomastic 50 gallons 185',
      'Cement Bags 100 x 18',
      'Free delivery to site',
      'Lead time: 2 weeks',
      'Valid for 14 days'
    ].join('\n');

    const res = await parseQuoteText(raw);
    assert.equal(res.source, 'heuristic');
    assert.equal(res.items.length, 3);
    assert.equal(res.items[0].unit, 'م²');
    assert.equal(res.items[0].unitPrice, 115);
    assert.equal(res.items[0].vatIncluded, true);
    assert.equal(res.items[0].netPriceExclVat, 100);
    assert.equal(res.items[0].grossPriceInclVat, 115);
    assert.equal(res.items[1].unit, 'جالون');
    assert.equal(res.items[1].qty, 50);
    assert.equal(res.items[1].unitPrice, 185);
    assert.equal(res.items[2].qty, 100);
    assert.equal(res.items[2].unitPrice, 18);
    assert.equal(res.summary.deliveryFee, 0);
    assert.equal(res.summary.leadTimeDays, 14);
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(res.summary.validUntil));
  });

  await t.test('parseQuoteText parses tabular TSV & pipe-delimited quotes with and without headers', async () => {
    const tsv = [
      'الصنف\tالكمية\tالوحدة\tالسعر',
      'إسمنت بورتلاندي\t500\tشوال\t18.5',
      'رمل أبيض\t4\tردّ تريلا\t900',
      'الإجمالي\t\t\t12850'
    ].join('\n');
    const r1 = await parseQuoteText(tsv, { defaultVatIncluded: true });
    assert.equal(r1.items.length, 2);
    assert.equal(r1.items[0].unit, 'شوال');
    assert.equal(r1.items[0].qty, 500);
    assert.equal(r1.items[0].unitPrice, 18.5);
    assert.equal(r1.items[1].unit, 'ردّ تريلا');

    const noHeaderPipe = [
      '1 | Wire Mesh 6mm | 30 | roll | 145 SAR',
      '2 | Binding Wire | 20 | kg | 12 SAR'
    ].join('\n');
    const r2 = await parseQuoteText(noHeaderPipe);
    assert.equal(r2.items.length, 2);
    assert.equal(r2.items[0].unit, 'لفة');
    assert.equal(r2.items[0].qty, 30);
    assert.equal(r2.items[0].unitPrice, 145);
    assert.equal(r2.items[1].unit, 'كجم');
  });

  await t.test('parseQuoteText uses mocked env.AI fallback only when deterministic yields 0 items', async () => {
    let aiCalled = 0;
    const mockEnv = {
      AI: {
        run: async () => {
          aiCalled += 1;
          return {
            response: 'Here is the JSON:\n[{"nameAr":"عزل مائي بيتومين","qty":15,"unit":"لفة","unitPrice":160,"vatIncluded":false}]'
          };
        }
      }
    };

    // Unparseable prose with no numbers -> triggers AI fallback
    const aiRes = await parseQuoteText('نؤكد توفر عزل مائي بيتومين بالسعر المتفق عليه شفوياً', { env: mockEnv });
    assert.equal(aiCalled, 1);
    assert.equal(aiRes.source, 'ai');
    assert.equal(aiRes.items.length, 1);
    assert.equal(aiRes.items[0].nameAr, 'عزل مائي بيتومين');
    assert.equal(aiRes.items[0].unit, 'لفة');
    assert.equal(aiRes.items[0].grossPriceInclVat, 184);

    // Deterministic succeeds -> AI must NOT be called
    aiCalled = 0;
    const detRes = await parseQuoteText('عزل مائي بيتومين 15 لفة بسعر 160 ريال', { env: mockEnv });
    assert.equal(aiCalled, 0);
    assert.equal(detRes.source, 'heuristic');

    // AI error -> gracefully returns 0 items
    const badAiRes = await parseQuoteText('نص بدون أرقام نهائياً', {
      env: { AI: { run: async () => { throw new Error('AI down'); } } }
    });
    assert.equal(badAiRes.items.length, 0);
    assert.equal(badAiRes.source, 'heuristic');
  });

  await t.test('parseSuppliersCsv handles UTF-8 BOM, quoted commas, CSV formula neutralization preserving +966, Saudi phones & invalid rows', () => {
    const csv = [
      '\uFEFFالاسم,name_en,المدينة,الجوال,البريد,التصنيف,الدور,الموقع,ملاحظات',
      '"شركة النخبة, للتوريد",Elite Co,الرياض,+966551234567,sales@elite.sa,"03;05",مصنع,elite.sa,"=CMD(\'calc\')"',
      '"@SUM(A1:A2) مؤسسة الأفق",Horizon,جدة,0126543210,info@horizon.sa,09,توريد وتركيب,https://horizon.sa,"-1+1 note"',
      '"مورد هاتف عربي",,الدمام,٠٥٠٩٨٧٦٥٤٣,,31,معرض,,""',
      ',Missing Name,الرياض,123,not-an-email,999,unknown_role,javascript:alert(1),bad row'
    ].join('\r\n');

    const parsed = parseSuppliersCsv(csv);
    assert.equal(parsed.totalRows, 4);
    assert.equal(parsed.rows.length, 3);
    assert.equal(parsed.invalidRows.length, 1);

    // Row 1: quoted comma preserved, +966 preserved, =CMD neutralized, CSI & role mapped
    assert.equal(parsed.rows[0].name_ar, 'شركة النخبة, للتوريد');
    assert.equal(parsed.rows[0].phone_normalized, '966551234567');
    assert.equal(parsed.rows[0].whatsapp, '966551234567');
    assert.deepEqual(parsed.rows[0].csi_divisions, ['03', '05']);
    assert.equal(parsed.rows[0].role_type, 'manufacturer');
    assert.equal(parsed.rows[0].website, 'https://elite.sa/');
    assert.ok(!parsed.rows[0].notes.startsWith('='), 'Formula = prefix must be neutralized');

    // Row 2: @SUM neutralized, landline classified, supply_install alias mapped
    assert.ok(!parsed.rows[1].name_ar.startsWith('@'), 'Formula @ prefix must be neutralized');
    assert.equal(parsed.rows[1].phone_normalized, '966126543210');
    assert.equal(parsed.rows[1].phone_type, 'landline');
    assert.equal(parsed.rows[1].role_type, 'supply_install');
    assert.ok(!parsed.rows[1].notes.startsWith('-'), 'Formula - prefix must be neutralized');

    // Row 3: Arabic-Indic mobile classified
    assert.equal(parsed.rows[2].phone_normalized, '966509876543');
    assert.equal(parsed.rows[2].role_type, 'retail');

    // Invalid row reports all errors
    assert.equal(parsed.invalidRows[0].rowNumber, 5);
    assert.ok(parsed.invalidRows[0].errors.length >= 5);

    // Semicolon CSV & empty CSV
    assert.equal(parseSuppliersCsv('').totalRows, 0);
    const semi = parseSuppliersCsv('name_ar;city;phone\nمورد سيمي;الخبر;920012345');
    assert.equal(semi.rows.length, 1);
    assert.equal(semi.rows[0].phone_type, 'unified');
  });

  await t.test('bulkImportSuppliers enforces intra-batch & DB triple deduplication (phone_normalized, name+city)', async () => {
    const db = createMockSupabase({
      suppliers: [
        { id: 'sup_existing_1', name_ar: 'شركة اليمامة للبلوك', city: 'الرياض', phone_normalized: '966551111111', deleted_at: null },
        { id: 'sup_deleted_1', name_ar: 'مورد محذوف سابقاً', city: 'الرياض', phone_normalized: '966559999999', deleted_at: NOW_ISO }
      ]
    });

    const result = await bulkImportSuppliers(db, 'usr_pm', [
      { nameAr: 'مورد جديد 1', city: 'الرياض', phone: '0552222222' },
      { nameAr: 'مكرر هاتف DB', city: 'جدة', phone: '+966551111111' },
      { nameAr: 'شركة اليمامه للبلوك', city: 'الرياض', phone: '0553333333' },
      { nameAr: 'مكرر داخل الدفعة هاتف', city: 'الدمام', phone: '0552222222' },
      { nameAr: 'مورد جديد 1', city: 'الرياض', phone: '0554444444' },
      { nameAr: 'مورد محذوف سابقاً', city: 'الرياض', phone: '0559999999' },
      { nameAr: '', city: 'الرياض' }
    ]);

    assert.equal(result.imported.length, 2, 'New supplier + previously soft-deleted supplier should be imported');
    assert.equal(result.skippedDuplicates.length, 4);
    assert.equal(result.invalidRows.length, 1);
    assert.equal(result.skippedDuplicates[0].reason, 'duplicate_phone_db');
    assert.equal(result.skippedDuplicates[1].reason, 'duplicate_name_city_db');
    assert.equal(result.skippedDuplicates[2].reason, 'duplicate_in_batch');
    assert.equal(result.skippedDuplicates[3].reason, 'duplicate_in_batch');
    assert.equal(result.imported[0].createdBy, 'usr_pm');
  });
});

// =============================================================================
// 8. Milestone 2: rfq-dispatch.service.js Tests
// =============================================================================
test('8. rfq-dispatch.service.js — Working hours, spacing, caps, direct WA/Email isolation, pause & Drive attachment', async (t) => {
  await t.test('isSaudiWorkingHours & nextSaudiWorkingWindowStart use 08:00-20:00 AST (UTC+3)', () => {
    assert.equal(RFQ_HOURLY_CAP, 5);
    assert.equal(RFQ_DAILY_CAP, 15);
    assert.equal(SAUDI_WORK_START_HOUR, 8);
    assert.equal(SAUDI_WORK_END_HOUR, 20);

    // 08:00 AST = 05:00 UTC (inside)
    assert.equal(isSaudiWorkingHours('2027-01-10T05:00:00.000Z'), true);
    // 19:59 AST = 16:59 UTC (inside)
    assert.equal(isSaudiWorkingHours('2027-01-10T16:59:00.000Z'), true);
    // 07:59 AST = 04:59 UTC (outside)
    assert.equal(isSaudiWorkingHours('2027-01-10T04:59:00.000Z'), false);
    // 20:00 AST = 17:00 UTC (outside)
    assert.equal(isSaudiWorkingHours('2027-01-10T17:00:00.000Z'), false);
    // Invalid date
    assert.equal(isSaudiWorkingHours('not-a-date'), false);

    // Inside window returns same timestamp
    const inside = nextSaudiWorkingWindowStart('2027-01-10T09:30:00.000Z');
    assert.equal(inside.toISOString(), '2027-01-10T09:30:00.000Z');

    // Before 08:00 AST returns same day 08:00 AST (05:00 UTC)
    const before = nextSaudiWorkingWindowStart('2027-01-10T03:15:00.000Z');
    assert.equal(before.toISOString(), '2027-01-10T05:00:00.000Z');

    // At/after 20:00 AST returns next day 08:00 AST (05:00 UTC)
    const after = nextSaudiWorkingWindowStart('2027-01-10T18:00:00.000Z');
    assert.equal(after.toISOString(), '2027-01-11T05:00:00.000Z');
  });

  await t.test('scheduleDirectRfqDispatch enforces 3-5 min spacing and validates RFQ state', async () => {
    await assert.rejects(() => scheduleDirectRfqDispatch(null, 'rfq_1'), (e) => e.status === 503);

    const db = createMockSupabase({
      supplier_rfqs: [
        { id: 'rfq_open', status: 'open', channel: 'whatsapp', dispatch_mode: 'guided' },
        { id: 'rfq_awarded', status: 'awarded', channel: 'whatsapp', dispatch_mode: 'guided' }
      ],
      supplier_rfq_recipients: [
        { id: 'r1', rfq_id: 'rfq_open', supplier_id: 's1', status: 'pending' },
        { id: 'r2', rfq_id: 'rfq_open', supplier_id: 's2', status: 'pending' },
        { id: 'r3', rfq_id: 'rfq_open', supplier_id: 's3', status: 'sent' }
      ]
    });

    await assert.rejects(() => scheduleDirectRfqDispatch(db, 'rfq_missing'), (e) => e.status === 404);
    await assert.rejects(() => scheduleDirectRfqDispatch(db, 'rfq_awarded'), (e) => e.status === 400);

    const startTime = '2027-01-10T06:00:00.000Z'; // 09:00 AST
    const res = await scheduleDirectRfqDispatch(db, 'rfq_open', [], { channel: 'both', now: startTime });
    assert.equal(res.queuedCount, 2);
    assert.equal(res.nextSendAt, startTime);
    assert.equal(res.limits.hourlyCap, 5);
    assert.equal(res.limits.dailyCap, 15);

    const r1 = db.tables.supplier_rfq_recipients.find((r) => r.id === 'r1');
    const r2 = db.tables.supplier_rfq_recipients.find((r) => r.id === 'r2');
    assert.equal(r1.status, 'queued');
    assert.equal(r1.delivery_method, 'direct_both');
    const diffMin = (Date.parse(r2.scheduled_send_at) - Date.parse(r1.scheduled_send_at)) / 60000;
    assert.ok(diffMin >= MIN_SPACING_MIN && diffMin <= MAX_SPACING_MIN, `Expected 3-5 min spacing, got ${diffMin}`);
    assert.equal(db.tables.supplier_rfqs[0].dispatch_mode, 'direct_scheduled');
  });

  await t.test('processScheduledRfqQueue skips outside hours, enforces 5/hr & 15/day caps, dispatches direct WA & Email without touching whatsapp_queue', async () => {
    // 1. Outside Saudi working hours -> skipped
    const outside = await processScheduledRfqQueue(createMockSupabase(), {}, { now: '2027-01-10T18:00:00.000Z' });
    assert.equal(outside.skipped, 'outside_working_hours');
    assert.equal(outside.sent, 0);

    // 2. Missing DB -> skipped
    const noDb = await processScheduledRfqQueue(null, {}, { now: '2027-01-10T07:00:00.000Z' });
    assert.equal(noDb.skipped, 'no_database');

    // 3. Direct WA (Evolution) + Email (Resend) dispatch inside working hours
    const insideNow = '2027-01-10T08:00:00.000Z'; // 11:00 AST
    const db = createMockSupabase({
      company: [
        {
          id: 'default',
          settings: {
            whatsapp: {
              enabled: true,
              provider: 'evolution',
              serverUrl: 'https://wa-gateway.example.sa',
              apiKey: 'wa-secret-key',
              instanceName: 'darc-prod'
            }
          }
        }
      ],
      suppliers: [
        { id: 's1', name_ar: 'مورد واتساب', phone: '0551111111', phone_normalized: '966551111111', whatsapp: '966551111111', email: 's1@sup.sa' },
        { id: 's2', name_ar: 'مورد بريد', phone: '0552222222', phone_normalized: '966552222222', whatsapp: '966552222222', email: 's2@sup.sa' },
        { id: 's3', name_ar: 'مورد بدون بيانات', phone: '', email: 'invalid-email' }
      ],
      supplier_rfqs: [
        { id: 'rfq_1', status: 'open', title: 'تسعير حديد', message_body: 'نرجو تزويدنا بعرض سعر' }
      ],
      supplier_rfq_recipients: [
        { id: 'q1', rfq_id: 'rfq_1', supplier_id: 's1', status: 'queued', delivery_method: 'direct_whatsapp', scheduled_send_at: '2027-01-10T07:55:00.000Z', sent_at: null },
        { id: 'q2', rfq_id: 'rfq_1', supplier_id: 's2', status: 'queued', delivery_method: 'direct_email', scheduled_send_at: '2027-01-10T07:58:00.000Z', sent_at: null },
        { id: 'q3', rfq_id: 'rfq_1', supplier_id: 's3', status: 'queued', delivery_method: 'direct_both', scheduled_send_at: '2027-01-10T07:59:00.000Z', sent_at: null }
      ]
    });

    const origFetch = globalThis.fetch;
    const calledUrls = [];
    globalThis.fetch = async (url) => {
      calledUrls.push(String(url));
      if (String(url).includes('wa-gateway.example.sa')) {
        return new Response(JSON.stringify({ key: { id: 'wa_msg_1' } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (String(url).includes('api.resend.com')) {
        return new Response(JSON.stringify({ id: 'resend_msg_1' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('Not found', { status: 404 });
    };

    try {
      const res = await processScheduledRfqQueue(db, { RESEND_API_KEY: 're_test_key_12345' }, { now: insideNow });
      assert.equal(res.processed, 3);
      assert.equal(res.sent, 2);
      assert.equal(res.failed, 1);
      assert.equal(res.remainingHourly, 3);
      assert.equal(res.remainingDaily, 13);

      assert.ok(calledUrls.some((u) => u.includes('/message/sendText/darc-prod')));
      assert.ok(calledUrls.some((u) => u.includes('api.resend.com/emails')));

      // Verify strict isolation: company.settings.whatsapp_queue is NEVER created/modified
      assert.equal(db.tables.company[0].settings.whatsapp_queue, undefined);

      assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'q1').status, 'sent');
      assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'q2').status, 'sent');
      assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'q3').status, 'failed');
    } finally {
      globalThis.fetch = origFetch;
    }

    // 4. Hourly cap (5/hr) enforced
    const hourlyCapDb = createMockSupabase({
      supplier_rfq_recipients: [
        ...Array.from({ length: 5 }, (_, i) => ({
          id: `sent_h_${i}`, rfq_id: 'rfq_1', supplier_id: 's1', status: 'sent',
          delivery_method: 'direct_whatsapp', sent_at: '2027-01-10T07:30:00.000Z'
        })),
        { id: 'q_blocked_h', rfq_id: 'rfq_1', supplier_id: 's1', status: 'queued', delivery_method: 'direct_whatsapp', scheduled_send_at: '2027-01-10T07:50:00.000Z', sent_at: null }
      ]
    });
    const hCapRes = await processScheduledRfqQueue(hourlyCapDb, {}, { now: insideNow });
    assert.equal(hCapRes.sent, 0);
    assert.equal(hCapRes.remainingHourly, 0);

    // 5. Daily cap (15/day) enforced (even if all 15 were sent > 1 hour ago today AST)
    const dailyCapDb = createMockSupabase({
      supplier_rfq_recipients: [
        ...Array.from({ length: 15 }, (_, i) => ({
          id: `sent_d_${i}`, rfq_id: 'rfq_1', supplier_id: 's1', status: 'sent',
          delivery_method: 'direct_email', sent_at: '2027-01-10T05:30:00.000Z'
        })),
        { id: 'q_blocked_d', rfq_id: 'rfq_1', supplier_id: 's1', status: 'queued', delivery_method: 'direct_email', scheduled_send_at: '2027-01-10T07:50:00.000Z', sent_at: null }
      ]
    });
    const dCapRes = await processScheduledRfqQueue(dailyCapDb, {}, { now: insideNow });
    assert.equal(dCapRes.sent, 0);
    assert.equal(dCapRes.remainingDaily, 0);
  });

  await t.test('pauseOrCancelRfqQueue skips all queued recipients for an RFQ', async () => {
    await assert.rejects(() => pauseOrCancelRfqQueue(null, 'rfq_1'), (e) => e.status === 503);
    const db = createMockSupabase({
      supplier_rfq_recipients: [
        { id: 'p1', rfq_id: 'rfq_pause', status: 'queued', scheduled_send_at: NOW_ISO },
        { id: 'p2', rfq_id: 'rfq_pause', status: 'queued', scheduled_send_at: NOW_ISO },
        { id: 'p3', rfq_id: 'rfq_pause', status: 'sent', scheduled_send_at: NOW_ISO }
      ]
    });
    const res = await pauseOrCancelRfqQueue(db, 'rfq_pause');
    assert.equal(res.pausedCount, 2);
    assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'p1').status, 'skipped');
    assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'p1').error_reason, 'paused_by_user');
    assert.equal(db.tables.supplier_rfq_recipients.find((r) => r.id === 'p3').status, 'sent');
  });

  await t.test('uploadQuoteAttachmentToDrive validates MIME/ext/size/malware, returns 503 when Drive unconfigured, and succeeds with mocked Drive upload', async () => {
    const db = createMockSupabase({
      supplier_rfq_recipients: [
        { id: 'rec_att_1', rfq_id: 'rfq_att_1', supplier_id: 's1', status: 'replied', quote_attachment_url: null }
      ]
    });
    const validPdfBytes = new TextEncoder().encode('%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF');

    // Invalid MIME -> 400
    await assert.rejects(
      () => uploadQuoteAttachmentToDrive({}, db, { rfqId: 'rfq_att_1', recipientId: 'rec_att_1', fileBuffer: validPdfBytes, filename: 'evil.html', mimeType: 'text/html' }),
      (e) => e.status === 400
    );

    // Dangerous extension -> 400
    await assert.rejects(
      () => uploadQuoteAttachmentToDrive({}, db, { rfqId: 'rfq_att_1', recipientId: 'rec_att_1', fileBuffer: validPdfBytes, filename: 'payload.exe', mimeType: 'application/pdf' }),
      (e) => e.status === 400
    );

    // > 10MB -> 413
    const oversized = new Uint8Array(10 * 1024 * 1024 + 16);
    await assert.rejects(
      () => uploadQuoteAttachmentToDrive({}, db, { rfqId: 'rfq_att_1', recipientId: 'rec_att_1', fileBuffer: oversized, filename: 'huge.pdf', mimeType: 'application/pdf' }),
      (e) => e.status === 413
    );

    // Drive unconfigured -> 503
    await assert.rejects(
      () => uploadQuoteAttachmentToDrive({}, db, { rfqId: 'rfq_att_1', recipientId: 'rec_att_1', fileBuffer: validPdfBytes, filename: 'quote.pdf', mimeType: 'application/pdf' }),
      (e) => e.status === 503
    );

    // Mocked Drive OAuth + Folder + Upload -> succeeds
    invalidateAccessToken();
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url) => {
      const u = String(url);
      if (u.includes('oauth2.googleapis.com/token')) {
        return new Response(JSON.stringify({ access_token: 'mock_gdrive_token', expires_in: 3600 }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.includes('googleapis.com/drive/v3/files?')) {
        return new Response(JSON.stringify({ files: [{ id: 'folder_quotes_1' }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.includes('googleapis.com/upload/drive/v3/files')) {
        return new Response(JSON.stringify({ id: 'drv_file_999', webViewLink: 'https://drive.google.com/file/d/drv_file_999/view' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(JSON.stringify({}), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };

    try {
      const env = {
        GDRIVE_REFRESH_TOKEN: 'ref_tok',
        GDRIVE_CLIENT_ID: 'cid',
        GDRIVE_CLIENT_SECRET: 'csec',
        GDRIVE_ROOT_FOLDER_ID: 'root_fld_1'
      };
      const uploaded = await uploadQuoteAttachmentToDrive(env, db, {
        rfqId: 'rfq_att_1',
        recipientId: 'rec_att_1',
        fileBuffer: validPdfBytes,
        filename: 'supplier-quote.pdf',
        mimeType: 'application/pdf'
      });
      assert.equal(uploaded.driveFileId, 'drv_file_999');
      assert.equal(uploaded.attachmentUrl, 'https://drive.google.com/file/d/drv_file_999/view');
      assert.equal(db.tables.supplier_rfq_recipients[0].quote_attachment_url, 'https://drive.google.com/file/d/drv_file_999/view');
    } finally {
      globalThis.fetch = origFetch;
      invalidateAccessToken();
    }
  });
});

// =============================================================================
// 9. Milestone 2 Routes (suppliers.routes.js) — Demo Mode & Tiered RBAC
// =============================================================================
test('9. Milestone 2 Routes — Demo Mode (zero external calls) & Tiered RBAC', async (t) => {
  await t.test('Demo mode supports all 5 Milestone 2 endpoints with zero DB/external calls', async () => {
    const demoCookie = await makeSessionCookie({ userId: 'usr_demo', roleId: 'admin', isDemo: true });

    // 1. POST /parse-quote
    const pqEmpty = await callWorker(null, '/api/suppliers/parse-quote', { method: 'POST', cookie: demoCookie, body: { text: '' } });
    assert.equal(pqEmpty.status, 400);

    const pqOk = await callWorker(null, '/api/suppliers/parse-quote', {
      method: 'POST',
      cookie: demoCookie,
      body: { text: 'خرسانة C35 — 50 م³ بسعر 245 ريال\nالأسعار غير شامل الضريبة 15%' }
    });
    assert.equal(pqOk.status, 200);
    assert.equal(pqOk.json.items.length, 1);
    assert.equal(pqOk.json.source, 'heuristic');

    // 2. POST /import-csv
    const csvOk = await callWorker(null, '/api/suppliers/import-csv', {
      method: 'POST',
      cookie: demoCookie,
      body: { csvText: 'name_ar,city,phone\nمورد ديمو جديد,الرياض,0558887766\nمورد ديمو جديد,الرياض,0558887766\n,الرياض,bad' }
    });
    assert.equal(csvOk.status, 201);
    assert.equal(csvOk.json.imported.length, 1);
    assert.equal(csvOk.json.skippedDuplicates.length, 1);
    assert.equal(csvOk.json.invalidRows.length, 1);

    // Create a Demo RFQ to test dispatch-direct, pause-queue, and attachment
    const supId = csvOk.json.imported[0].id;
    const rfqRes = await callWorker(null, '/api/suppliers/rfqs', {
      method: 'POST',
      cookie: demoCookie,
      body: { title: 'طلب تسعير M2 ديمو', supplierIds: [supId] }
    });
    assert.equal(rfqRes.status, 201);
    const rfqId = rfqRes.json.rfq.id;
    const recId = rfqRes.json.recipients[0].id;

    // 3. POST /rfqs/:rfqId/dispatch-direct
    const disp = await callWorker(null, `/api/suppliers/rfqs/${rfqId}/dispatch-direct`, {
      method: 'POST',
      cookie: demoCookie,
      body: { channel: 'whatsapp' }
    });
    assert.equal(disp.status, 200);
    assert.equal(disp.json.queuedCount, 1);
    assert.ok(disp.json.nextSendAt);
    assert.equal(disp.json.limits.hourlyCap, 5);
    assert.equal(typeof disp.json.isWorkingHoursNow, 'boolean');

    // 4. POST /rfqs/:rfqId/pause-queue
    const paused = await callWorker(null, `/api/suppliers/rfqs/${rfqId}/pause-queue`, {
      method: 'POST',
      cookie: demoCookie,
      body: {}
    });
    assert.equal(paused.status, 200);
    assert.equal(paused.json.pausedCount, 1);

    // 5. POST /rfqs/:rfqId/recipients/:recipientId/attachment
    const goodFd = new FormData();
    goodFd.append('file', new File(['%PDF-1.4\n%%EOF'], 'quote.pdf', { type: 'application/pdf' }));
    const attOk = await callWorker(null, `/api/suppliers/rfqs/${rfqId}/recipients/${recId}/attachment`, {
      method: 'POST',
      cookie: demoCookie,
      formData: goodFd
    });
    assert.equal(attOk.status, 200);
    assert.ok(attOk.json.attachmentUrl.includes('drive.google.com'));

    const badFd = new FormData();
    badFd.append('file', new File(['<script>alert(1)</script>'], 'evil.html', { type: 'text/html' }));
    const attBad = await callWorker(null, `/api/suppliers/rfqs/${rfqId}/recipients/${recId}/attachment`, {
      method: 'POST',
      cookie: demoCookie,
      formData: badFd
    });
    assert.equal(attBad.status, 400);
  });

  await t.test('Live Tiered RBAC on all 5 Milestone 2 routes (viewer 403, team_member scoped, PM allowed)', async () => {
    invalidateUsersCache();
    invalidateRolesCache();
    invalidateBootstrapCache();

    const db = createMockSupabase({
      roles: [
        { id: 'project_manager', name_ar: 'مدير مشروع', permissions: ['view_suppliers', 'send_rfq', 'manage_suppliers', 'view_projects'], deleted_at: null },
        { id: 'team_member', name_ar: 'عضو فريق', permissions: ['view_suppliers', 'send_rfq', 'view_projects'], deleted_at: null },
        { id: 'viewer', name_ar: 'مشاهد', permissions: ['view_suppliers', 'view_projects'], deleted_at: null }
      ],
      users: [
        { id: 'usr_pm2', name: 'PM2', role_id: 'project_manager', status: 'active', token_version: 1, email: 'pm2@darc.sa', deleted_at: null },
        { id: 'usr_mem2', name: 'Mem2', role_id: 'team_member', status: 'active', token_version: 1, email: 'mem2@darc.sa', deleted_at: null },
        { id: 'usr_view2', name: 'View2', role_id: 'viewer', status: 'active', token_version: 1, email: 'view2@darc.sa', deleted_at: null }
      ],
      projects: [
        { id: 'prj_ok2', name_ar: 'مشروع مسموح', manager_id: 'usr_pm2', deleted_at: null },
        { id: 'prj_view_ov', name_ar: 'مشروع مشاهدة', manager_id: 'usr_pm2', deleted_at: null }
      ],
      project_members: [
        { project_id: 'prj_ok2', user_id: 'usr_mem2', role_id: 'team_member' },
        { project_id: 'prj_view_ov', user_id: 'usr_mem2', role_id: 'viewer' },
        { project_id: 'prj_ok2', user_id: 'usr_view2', role_id: 'viewer' },
        { project_id: 'prj_ok2', user_id: 'usr_pm2', role_id: 'project_manager' }
      ],
      suppliers: [
        { id: 'sup_m2_1', name_ar: 'مورد أساسي', city: 'الرياض', phone_normalized: '966550001111', deleted_at: null }
      ],
      supplier_rfqs: [
        { id: 'rfq_ok2', title: 'RFQ OK', project_id: 'prj_ok2', status: 'open', channel: 'whatsapp', dispatch_mode: 'guided' },
        { id: 'rfq_view_ov', title: 'RFQ Viewer Override', project_id: 'prj_view_ov', status: 'open', channel: 'whatsapp', dispatch_mode: 'guided' }
      ],
      supplier_rfq_recipients: [
        { id: 'rec_ok2', rfq_id: 'rfq_ok2', supplier_id: 'sup_m2_1', status: 'pending' },
        { id: 'rec_view_ov', rfq_id: 'rfq_view_ov', supplier_id: 'sup_m2_1', status: 'pending' }
      ],
      audit_logs: []
    });

    const pmCookie = await makeSessionCookie({ userId: 'usr_pm2', roleId: 'project_manager' });
    const memberCookie = await makeSessionCookie({ userId: 'usr_mem2', roleId: 'team_member' });
    const viewerCookie = await makeSessionCookie({ userId: 'usr_view2', roleId: 'viewer' });

    const makePdfFd = () => {
      const fd = new FormData();
      fd.append('file', new File(['%PDF-1.4\n%%EOF'], 'q.pdf', { type: 'application/pdf' }));
      return fd;
    };

    // Viewer: strictly 403 on all 5 M2 routes
    assert.equal((await callWorker(db, '/api/suppliers/parse-quote', { method: 'POST', cookie: viewerCookie, body: { text: 'رمل 100 ريال' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/import-csv', { method: 'POST', cookie: viewerCookie, body: { csvText: 'name_ar\nX' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/dispatch-direct', { method: 'POST', cookie: viewerCookie, body: {} })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/pause-queue', { method: 'POST', cookie: viewerCookie, body: {} })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/recipients/rec_ok2/attachment', { method: 'POST', cookie: viewerCookie, formData: makePdfFd() })).status, 403);

    // team_member: 403 on import-csv (manage_suppliers) and 403 on project-scoped viewer override
    assert.equal((await callWorker(db, '/api/suppliers/import-csv', { method: 'POST', cookie: memberCookie, body: { csvText: 'name_ar\nX' } })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_view_ov/dispatch-direct', { method: 'POST', cookie: memberCookie, body: {} })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_view_ov/pause-queue', { method: 'POST', cookie: memberCookie, body: {} })).status, 403);
    assert.equal((await callWorker(db, '/api/suppliers/rfqs/rfq_view_ov/recipients/rec_view_ov/attachment', { method: 'POST', cookie: memberCookie, formData: makePdfFd() })).status, 403);

    // team_member: allowed on parse-quote and on prj_ok2 dispatch/pause
    assert.equal((await callWorker(db, '/api/suppliers/parse-quote', { method: 'POST', cookie: memberCookie, body: { text: 'رمل 3 ردّ سقس بسعر 950 ريال' } })).status, 200);
    const memDisp = await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/dispatch-direct', { method: 'POST', cookie: memberCookie, body: { channel: 'whatsapp' } });
    assert.equal(memDisp.status, 200);
    assert.equal(memDisp.json.queuedCount, 1);
    const memPause = await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/pause-queue', { method: 'POST', cookie: memberCookie, body: {} });
    assert.equal(memPause.status, 200);
    assert.equal(memPause.json.pausedCount, 1);

    // PM: allowed on import-csv (201) and attachment (503 when Drive unconfigured)
    const pmImport = await callWorker(db, '/api/suppliers/import-csv', {
      method: 'POST',
      cookie: pmCookie,
      body: { csvText: 'name_ar,city,phone\nمورد PM جديد,الرياض,0557778899' }
    });
    assert.equal(pmImport.status, 201);
    assert.equal(pmImport.json.imported.length, 1);

    const pmAtt503 = await callWorker(db, '/api/suppliers/rfqs/rfq_ok2/recipients/rec_ok2/attachment', {
      method: 'POST',
      cookie: pmCookie,
      formData: makePdfFd()
    });
    assert.equal(pmAtt503.status, 503);
  });
});
