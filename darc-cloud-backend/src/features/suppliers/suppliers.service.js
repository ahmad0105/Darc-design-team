/**
 * Suppliers Core Service — CRUD for suppliers, catalog items, price history,
 * RFQ listings/details, and task-supplier links.
 * All single-row queries use `.maybeSingle()` and all DB responses pass through `toCamelCase()`.
 */

import { toCamelCase } from '../../utils/transformers.js';
import { sanitizeString, isValidEmail } from '../../core/validator.js';
import {
  normalizeArabicSearch,
  classifySaudiPhone,
  computeVatPrices,
  computeLandedCost,
  validateExternalUrl,
  waUrl
} from './suppliers.utils.js';

const VALID_ROLE_TYPES = ['manufacturer', 'distributor', 'wholesaler', 'retail', 'supply_install'];
const VALID_PAYMENT_TERMS = ['cod', 'transfer', 'net_30', 'net_60', 'cheque'];
const VALID_APPROVAL_STATUSES = ['preferred', 'approved', 'probation', 'blacklisted'];
const VALID_DELIVERY_SCOPES = ['ex_works', 'delivered_site', 'delivered_offloaded'];
const VALID_AVAILABILITY = ['in_stock', 'made_to_order', 'import', 'out_of_stock'];
const VALID_TASK_SUPPLIER_STATUSES = ['shortlisted', 'rfq_sent', 'quoted', 'awarded', 'delivered'];

function sanitizeStringArray(arr, maxItems = 40, maxLen = 80) {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(
    arr
      .filter((v) => typeof v === 'string' && v.trim())
      .map((v) => sanitizeString(v).slice(0, maxLen))
  )).slice(0, maxItems);
}

function sanitizeContacts(contacts) {
  if (!Array.isArray(contacts)) return [];
  return contacts
    .filter((c) => c && typeof c === 'object')
    .slice(0, 15)
    .map((c) => {
      const phoneInfo = classifySaudiPhone(c.phone || '');
      const waInfo = classifySaudiPhone(c.whatsapp || c.phone || '');
      return {
        role: sanitizeString(String(c.role || '')).slice(0, 80),
        name: sanitizeString(String(c.name || '')).slice(0, 120),
        phone: phoneInfo.display || sanitizeString(String(c.phone || '')).slice(0, 40),
        whatsapp: waInfo.normalized || '',
        email: c.email && isValidEmail(c.email) ? String(c.email).trim().toLowerCase() : ''
      };
    })
    .filter((c) => c.name || c.phone || c.email);
}

function buildSupplierWritePayload(body = {}, isCreate = false) {
  const row = {};

  const rawNameAr = body.nameAr !== undefined ? body.nameAr : body.name_ar;
  if (rawNameAr !== undefined) {
    const clean = sanitizeString(String(rawNameAr || '')).slice(0, 200);
    if (!clean) return { error: 'اسم المورد بالعربية مطلوب' };
    row.name_ar = clean;
  } else if (isCreate) {
    return { error: 'اسم المورد بالعربية مطلوب' };
  }

  const rawNameEn = body.nameEn !== undefined ? body.nameEn : body.name_en;
  if (rawNameEn !== undefined) {
    row.name_en = rawNameEn ? sanitizeString(String(rawNameEn)).slice(0, 200) : null;
  }

  const roleType = body.roleType !== undefined ? body.roleType : body.role_type;
  if (roleType !== undefined) {
    row.role_type = VALID_ROLE_TYPES.includes(roleType) ? roleType : 'wholesaler';
  } else if (isCreate) {
    row.role_type = 'wholesaler';
  }

  const csiDivisions = body.csiDivisions !== undefined ? body.csiDivisions : body.csi_divisions;
  if (csiDivisions !== undefined) {
    row.csi_divisions = sanitizeStringArray(csiDivisions, 30, 20);
  }

  if (body.tags !== undefined) {
    row.tags = sanitizeStringArray(body.tags, 40, 60);
  }

  if (body.city !== undefined) {
    row.city = sanitizeString(String(body.city || 'الرياض')).slice(0, 80) || 'الرياض';
  } else if (isCreate) {
    row.city = 'الرياض';
  }

  if (body.district !== undefined) {
    row.district = body.district ? sanitizeString(String(body.district)).slice(0, 120) : null;
  }

  const coverageCities = body.coverageCities !== undefined ? body.coverageCities : body.coverage_cities;
  if (coverageCities !== undefined) {
    row.coverage_cities = sanitizeStringArray(coverageCities, 30, 80);
  }

  if (body.address !== undefined) {
    row.address = body.address ? sanitizeString(String(body.address)).slice(0, 400) : null;
  }

  if (body.lat !== undefined) {
    const n = Number(body.lat);
    row.lat = Number.isFinite(n) && n >= -90 && n <= 90 ? n : null;
  }
  if (body.lng !== undefined) {
    const n = Number(body.lng);
    row.lng = Number.isFinite(n) && n >= -180 && n <= 180 ? n : null;
  }

  const mapsUrl = body.mapsUrl !== undefined ? body.mapsUrl : body.maps_url;
  if (mapsUrl !== undefined) {
    if (!mapsUrl) {
      row.maps_url = null;
    } else {
      const check = validateExternalUrl(mapsUrl);
      if (!check.ok) return { error: `رابط الخريطة غير صالح: ${check.error}` };
      row.maps_url = check.cleanUrl;
    }
  }

  if (body.website !== undefined) {
    if (!body.website) {
      row.website = null;
    } else {
      const check = validateExternalUrl(body.website);
      if (!check.ok) return { error: `رابط الموقع غير صالح: ${check.error}` };
      row.website = check.cleanUrl;
    }
  }

  if (body.phone !== undefined) {
    const rawPhone = String(body.phone || '').trim();
    if (!rawPhone) {
      row.phone = null;
      row.phone_normalized = null;
      row.phone_type = null;
    } else {
      const info = classifySaudiPhone(rawPhone);
      row.phone = info.display || sanitizeString(rawPhone).slice(0, 40);
      row.phone_normalized = info.normalized;
      row.phone_type = info.type;
    }
  }

  if (body.whatsapp !== undefined) {
    const rawWa = String(body.whatsapp || '').trim();
    if (!rawWa) {
      row.whatsapp = null;
    } else {
      const info = classifySaudiPhone(rawWa);
      row.whatsapp = info.normalized || sanitizeString(rawWa).slice(0, 40);
    }
  } else if (isCreate && row.phone_normalized) {
    row.whatsapp = row.phone_normalized;
  }

  if (body.email !== undefined) {
    const rawEmail = String(body.email || '').trim().toLowerCase();
    if (!rawEmail) {
      row.email = null;
    } else if (!isValidEmail(rawEmail)) {
      return { error: 'البريد الإلكتروني غير صالح' };
    } else {
      row.email = rawEmail;
    }
  }

  if (body.contacts !== undefined) {
    row.contacts = sanitizeContacts(body.contacts);
  }

  const paymentTerm = body.paymentTermType !== undefined ? body.paymentTermType : body.payment_term_type;
  if (paymentTerm !== undefined) {
    row.payment_term_type = VALID_PAYMENT_TERMS.includes(paymentTerm) ? paymentTerm : 'transfer';
  }

  const zatca = body.zatcaCompliant !== undefined ? body.zatcaCompliant : body.zatca_compliant;
  if (zatca !== undefined) {
    row.zatca_compliant = Boolean(zatca);
  }

  const vatNum = body.vatNumber !== undefined ? body.vatNumber : body.vat_number;
  if (vatNum !== undefined) {
    row.vat_number = vatNum ? sanitizeString(String(vatNum)).replace(/\s+/g, '').slice(0, 30) : null;
  }

  const crNum = body.crNumber !== undefined ? body.crNumber : body.cr_number;
  if (crNum !== undefined) {
    row.cr_number = crNum ? sanitizeString(String(crNum)).replace(/\s+/g, '').slice(0, 30) : null;
  }

  if (body.iban !== undefined) {
    row.iban = body.iban ? sanitizeString(String(body.iban)).replace(/\s+/g, '').toUpperCase().slice(0, 40) : null;
  }

  const bankName = body.bankName !== undefined ? body.bankName : body.bank_name;
  if (bankName !== undefined) {
    row.bank_name = bankName ? sanitizeString(String(bankName)).slice(0, 120) : null;
  }

  const approval = body.approvalStatus !== undefined ? body.approvalStatus : body.approval_status;
  if (approval !== undefined) {
    row.approval_status = VALID_APPROVAL_STATUSES.includes(approval) ? approval : 'approved';
  }

  const googlePlaceId = body.googlePlaceId !== undefined ? body.googlePlaceId : body.google_place_id;
  if (googlePlaceId !== undefined) {
    row.google_place_id = googlePlaceId ? sanitizeString(String(googlePlaceId)).slice(0, 200) : null;
  }

  const googleRating = body.googleRating !== undefined ? body.googleRating : body.google_rating;
  if (googleRating !== undefined) {
    const n = Number(googleRating);
    row.google_rating = Number.isFinite(n) && n >= 0 && n <= 5 ? n : null;
  }

  const googleReviewCount = body.googleReviewCount !== undefined ? body.googleReviewCount : body.google_review_count;
  if (googleReviewCount !== undefined) {
    const n = parseInt(String(googleReviewCount), 10);
    row.google_review_count = Number.isFinite(n) && n >= 0 ? n : 0;
  }

  const businessStatus = body.businessStatus !== undefined ? body.businessStatus : body.business_status;
  if (businessStatus !== undefined) {
    row.business_status = sanitizeString(String(businessStatus || 'OPERATIONAL')).slice(0, 40);
  }

  const openingHours = body.openingHours !== undefined ? body.openingHours : body.opening_hours;
  if (openingHours !== undefined) {
    row.opening_hours = Array.isArray(openingHours) ? openingHours.slice(0, 14) : null;
  }

  if (body.notes !== undefined) {
    row.notes = body.notes ? sanitizeString(String(body.notes)).slice(0, 3000) : null;
  }

  return { row };
}

/**
 * Lists active suppliers with optional Arabic-normalized search and filters.
 * @param {object} supabase
 * @param {object} filters
 * @returns {Promise<Array<object>>}
 */
export async function listSuppliers(supabase, filters = {}) {
  let query = supabase
    .from('suppliers')
    .select('*')
    .is('deleted_at', null)
    .order('updated_at', { ascending: false });

  if (filters.city) {
    query = query.eq('city', sanitizeString(String(filters.city)));
  }
  if (filters.roleType && VALID_ROLE_TYPES.includes(filters.roleType)) {
    query = query.eq('role_type', filters.roleType);
  }
  if (filters.approvalStatus && VALID_APPROVAL_STATUSES.includes(filters.approvalStatus)) {
    query = query.eq('approval_status', filters.approvalStatus);
  } else if (!filters.includeBlacklisted) {
    query = query.neq('approval_status', 'blacklisted');
  }

  const { data, error } = await query;
  if (error) throw error;

  let rows = data || [];

  if (filters.csiDivision) {
    const div = sanitizeString(String(filters.csiDivision));
    rows = rows.filter((r) => Array.isArray(r.csi_divisions) && r.csi_divisions.includes(div));
  }

  if (filters.search) {
    const normSearch = normalizeArabicSearch(String(filters.search));
    if (normSearch) {
      rows = rows.filter((r) => {
        const hay = normalizeArabicSearch([
          r.name_ar,
          r.name_en,
          r.city,
          r.district,
          r.phone,
          r.email,
          r.notes,
          ...(Array.isArray(r.tags) ? r.tags : []),
          ...(Array.isArray(r.csi_divisions) ? r.csi_divisions : [])
        ].filter(Boolean).join(' '));
        return hay.includes(normSearch);
      });
    }
  }

  return toCamelCase(rows);
}

/**
 * Fetches a single supplier with active catalog items, recent price history, and recent RFQs.
 * @param {object} supabase
 * @param {string} id
 * @returns {Promise<object | null>}
 */
export async function getSupplierById(supabase, id) {
  const { data: sup, error } = await supabase
    .from('suppliers')
    .select('*')
    .eq('id', id)
    .is('deleted_at', null)
    .maybeSingle();

  if (error) throw error;
  if (!sup) return null;

  const [{ data: items }, { data: history }, { data: rfqRecs }] = await Promise.all([
    supabase.from('supplier_items').select('*').eq('supplier_id', id).is('deleted_at', null).order('updated_at', { ascending: false }),
    supabase.from('supplier_price_history').select('*').eq('supplier_id', id).order('recorded_at', { ascending: false }).limit(25),
    supabase.from('supplier_rfq_recipients').select('*').eq('supplier_id', id).order('sent_at', { ascending: false }).limit(20)
  ]);

  const enrichedItems = (items || []).map((it) => {
    const vat = computeVatPrices(it.unit_price, it.vat_included, it.vat_rate);
    return {
      ...toCamelCase(it),
      netPriceExclVat: vat.netPriceExclVat,
      grossPriceInclVat: vat.grossPriceInclVat
    };
  });

  return {
    ...toCamelCase(sup),
    items: enrichedItems,
    priceHistory: toCamelCase(history || []),
    rfqHistory: toCamelCase(rfqRecs || [])
  };
}

/**
 * Creates a new supplier.
 * @param {object} supabase
 * @param {string} userId
 * @param {object} body
 * @returns {Promise<{ supplier?: object, error?: string, status?: number }>}
 */
export async function createSupplier(supabase, userId, body = {}) {
  const { row, error: valErr } = buildSupplierWritePayload(body, true);
  if (valErr) return { error: valErr, status: 400 };

  row.created_by = userId;
  const { data, error } = await supabase
    .from('suppliers')
    .insert([row])
    .select('*')
    .maybeSingle();

  if (error) {
    if (error.code === '23505') {
      return { error: 'هذا المورد مسجل مسبقاً في الدليل (تعارض معرف Google Place).', status: 409 };
    }
    throw error;
  }

  return { supplier: toCamelCase(data), status: 201 };
}

/**
 * Updates an existing active supplier.
 * @param {object} supabase
 * @param {string} id
 * @param {object} body
 * @returns {Promise<{ supplier?: object, error?: string, status?: number }>}
 */
export async function updateSupplier(supabase, id, body = {}) {
  const { row, error: valErr } = buildSupplierWritePayload(body, false);
  if (valErr) return { error: valErr, status: 400 };

  row.updated_at = new Date().toISOString();
  const { data, error } = await supabase
    .from('suppliers')
    .update(row)
    .eq('id', id)
    .is('deleted_at', null)
    .select('*')
    .maybeSingle();

  if (error) {
    if (error.code === '23505') {
      return { error: 'تعارض في البيانات: معرف Google Place مستخدم لمورد آخر.', status: 409 };
    }
    throw error;
  }
  if (!data) return { error: 'المورد غير موجود', status: 404 };
  return { supplier: toCamelCase(data), status: 200 };
}

/**
 * Soft-deletes a supplier and cascades soft-delete to its active `supplier_items`.
 * Keeps `supplier_rfq_recipients` and `supplier_price_history` intact for financial audit.
 * @param {object} supabase
 * @param {string} id
 * @returns {Promise<{ supplier?: object, error?: string, status?: number }>}
 */
export async function softDeleteSupplier(supabase, id) {
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('suppliers')
    .update({ deleted_at: now, updated_at: now })
    .eq('id', id)
    .is('deleted_at', null)
    .select('*')
    .maybeSingle();

  if (error) throw error;
  if (!data) return { error: 'المورد غير موجود', status: 404 };

  await supabase
    .from('supplier_items')
    .update({ deleted_at: now, updated_at: now })
    .eq('supplier_id', id)
    .is('deleted_at', null);

  return { supplier: toCamelCase(data), status: 200 };
}

/**
 * Records a quick rating (1..5) and updates the supplier's running internal average.
 * @param {object} supabase
 * @param {string} id
 * @param {number} rating
 * @returns {Promise<{ supplier?: object, error?: string, status?: number }>}
 */
export async function rateSupplier(supabase, id, rating) {
  const num = Number(rating);
  if (!Number.isFinite(num) || num < 1 || num > 5) {
    return { error: 'التقييم يجب أن يكون رقماً بين 1 و 5', status: 400 };
  }

  const { data: existing, error: fetchErr } = await supabase
    .from('suppliers')
    .select('id, internal_rating, rating_count')
    .eq('id', id)
    .is('deleted_at', null)
    .maybeSingle();

  if (fetchErr) throw fetchErr;
  if (!existing) return { error: 'المورد غير موجود', status: 404 };

  const prevCount = Number(existing.rating_count) || 0;
  const prevAvg = Number(existing.internal_rating) || 0;
  const newCount = prevCount + 1;
  const newAvg = Math.round(((prevAvg * prevCount + num) / newCount) * 10) / 10;

  const { data: updated, error: updErr } = await supabase
    .from('suppliers')
    .update({
      internal_rating: newAvg,
      rating_count: newCount,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select('*')
    .maybeSingle();

  if (updErr) throw updErr;
  return { supplier: toCamelCase(updated), status: 200 };
}

/**
 * Lists catalog items across active suppliers with computed VAT prices and expiry flags.
 * @param {object} supabase
 * @param {object} filters
 * @returns {Promise<Array<object>>}
 */
export async function listItems(supabase, filters = {}) {
  let itemQuery = supabase
    .from('supplier_items')
    .select('*')
    .is('deleted_at', null)
    .order('price_updated_at', { ascending: false });

  if (filters.supplierId) {
    itemQuery = itemQuery.eq('supplier_id', sanitizeString(String(filters.supplierId)));
  }
  if (filters.csiDivision) {
    itemQuery = itemQuery.eq('csi_division', sanitizeString(String(filters.csiDivision)));
  }

  const [{ data: items, error: itemErr }, { data: suppliers }] = await Promise.all([
    itemQuery,
    supabase.from('suppliers').select('id, name_ar, name_en, city, approval_status').is('deleted_at', null)
  ]);

  if (itemErr) throw itemErr;

  const supMap = new Map((suppliers || []).map((s) => [s.id, s]));
  const today = new Date().toISOString().split('T')[0];
  const normSearch = filters.search ? normalizeArabicSearch(String(filters.search)) : '';

  const out = [];
  for (const it of items || []) {
    const sup = supMap.get(it.supplier_id);
    if (!sup) continue;

    if (normSearch) {
      const hay = normalizeArabicSearch([
        it.name_ar, it.name_en, it.sku, it.brand, it.unit, sup.name_ar, sup.city
      ].filter(Boolean).join(' '));
      if (!hay.includes(normSearch)) continue;
    }

    const vat = computeVatPrices(it.unit_price, it.vat_included, it.vat_rate);
    const landed = computeLandedCost({
      unitPrice: it.unit_price,
      vatIncluded: it.vat_included,
      vatRate: it.vat_rate,
      deliveryFee: it.delivery_fee
    });
    const isExpired = Boolean(it.valid_until && String(it.valid_until) < today);

    out.push({
      ...toCamelCase(it),
      supplierNameAr: sup.name_ar,
      supplierNameEn: sup.name_en,
      supplierCity: sup.city,
      supplierApprovalStatus: sup.approval_status,
      netPriceExclVat: vat.netPriceExclVat,
      grossPriceInclVat: vat.grossPriceInclVat,
      landedCost: landed,
      isExpired
    });
  }

  return out;
}

/**
 * Adds a catalog item to a supplier and records the initial price history entry.
 * @param {object} supabase
 * @param {string} supplierId
 * @param {string} userId
 * @param {object} body
 * @returns {Promise<{ item?: object, error?: string, status?: number }>}
 */
export async function createSupplierItem(supabase, supplierId, userId, body = {}) {
  const { data: sup } = await supabase
    .from('suppliers')
    .select('id')
    .eq('id', supplierId)
    .is('deleted_at', null)
    .maybeSingle();

  if (!sup) return { error: 'المورد غير موجود', status: 404 };

  const nameAr = sanitizeString(String(body.nameAr || body.name_ar || '')).slice(0, 200);
  if (!nameAr) return { error: 'اسم الصنف بالعربية مطلوب', status: 400 };

  const unitPrice = Number(body.unitPrice !== undefined ? body.unitPrice : body.unit_price);
  if (!Number.isFinite(unitPrice) || unitPrice < 0) {
    return { error: 'سعر الوحدة غير صالح', status: 400 };
  }

  const vatRate = Number.isFinite(Number(body.vatRate ?? body.vat_rate)) ? Number(body.vatRate ?? body.vat_rate) : 15;
  const vatIncluded = Boolean(body.vatIncluded ?? body.vat_included);
  const deliveryFee = Number.isFinite(Number(body.deliveryFee ?? body.delivery_fee)) ? Math.max(0, Number(body.deliveryFee ?? body.delivery_fee)) : 0;

  const insertRow = {
    supplier_id: supplierId,
    sku: body.sku ? sanitizeString(String(body.sku)).slice(0, 80) : null,
    name_ar: nameAr,
    name_en: (body.nameEn || body.name_en) ? sanitizeString(String(body.nameEn || body.name_en)).slice(0, 200) : null,
    brand: body.brand ? sanitizeString(String(body.brand)).slice(0, 120) : null,
    origin_country: (body.originCountry || body.origin_country) ? sanitizeString(String(body.originCountry || body.origin_country)).slice(0, 80) : null,
    csi_division: (body.csiDivision || body.csi_division) ? sanitizeString(String(body.csiDivision || body.csi_division)).slice(0, 20) : null,
    unit: sanitizeString(String(body.unit || 'حبة')).slice(0, 50) || 'حبة',
    normalized_unit: (body.normalizedUnit || body.normalized_unit) ? sanitizeString(String(body.normalizedUnit || body.normalized_unit)).slice(0, 40) : null,
    conversion_factor: Number.isFinite(Number(body.conversionFactor ?? body.conversion_factor)) ? Number(body.conversionFactor ?? body.conversion_factor) : 1,
    unit_price: unitPrice,
    currency: sanitizeString(String(body.currency || 'SAR')).slice(0, 10) || 'SAR',
    vat_included: vatIncluded,
    vat_rate: vatRate,
    delivery_scope: VALID_DELIVERY_SCOPES.includes(body.deliveryScope || body.delivery_scope) ? (body.deliveryScope || body.delivery_scope) : 'ex_works',
    delivery_fee: deliveryFee,
    moq: body.moq ? sanitizeString(String(body.moq)).slice(0, 80) : null,
    availability: VALID_AVAILABILITY.includes(body.availability) ? body.availability : 'in_stock',
    lead_time_days: (body.leadTimeDays ?? body.lead_time_days) != null && (body.leadTimeDays ?? body.lead_time_days) !== '' ? parseInt(String(body.leadTimeDays ?? body.lead_time_days), 10) : null,
    valid_until: (body.validUntil || body.valid_until) && /^\d{4}-\d{2}-\d{2}$/.test(String(body.validUntil || body.valid_until)) ? String(body.validUntil || body.valid_until) : null,
    specs: body.specs && typeof body.specs === 'object' && !Array.isArray(body.specs) ? body.specs : {},
    source_type: sanitizeString(String(body.sourceType || body.source_type || 'manual')).slice(0, 40)
  };

  const { data: created, error } = await supabase
    .from('supplier_items')
    .insert([insertRow])
    .select('*')
    .maybeSingle();

  if (error) throw error;

  if (created?.id) {
    await supabase.from('supplier_price_history').insert([{
      item_id: created.id,
      supplier_id: supplierId,
      unit_price: unitPrice,
      currency: insertRow.currency,
      vat_included: vatIncluded,
      vat_rate: vatRate,
      recorded_by: userId,
      note: 'سعر ابتدائي عند إضافة الصنف'
    }]);
  }

  const vat = computeVatPrices(created.unit_price, created.vat_included, created.vat_rate);
  return {
    item: {
      ...toCamelCase(created),
      netPriceExclVat: vat.netPriceExclVat,
      grossPriceInclVat: vat.grossPriceInclVat
    },
    status: 201
  };
}

/**
 * Updates a catalog item and appends a `supplier_price_history` row if the price changed.
 * @param {object} supabase
 * @param {string} itemId
 * @param {string} userId
 * @param {object} body
 * @returns {Promise<{ item?: object, error?: string, status?: number }>}
 */
export async function updateSupplierItem(supabase, itemId, userId, body = {}) {
  const { data: existing, error: fetchErr } = await supabase
    .from('supplier_items')
    .select('*')
    .eq('id', itemId)
    .is('deleted_at', null)
    .maybeSingle();

  if (fetchErr) throw fetchErr;
  if (!existing) return { error: 'الصنف غير موجود', status: 404 };

  const now = new Date().toISOString();
  const patch = { updated_at: now };

  if (body.nameAr !== undefined || body.name_ar !== undefined) {
    const clean = sanitizeString(String(body.nameAr ?? body.name_ar ?? '')).slice(0, 200);
    if (!clean) return { error: 'اسم الصنف بالعربية مطلوب', status: 400 };
    patch.name_ar = clean;
  }
  if (body.nameEn !== undefined || body.name_en !== undefined) {
    patch.name_en = (body.nameEn ?? body.name_en) ? sanitizeString(String(body.nameEn ?? body.name_en)).slice(0, 200) : null;
  }
  if (body.sku !== undefined) patch.sku = body.sku ? sanitizeString(String(body.sku)).slice(0, 80) : null;
  if (body.brand !== undefined) patch.brand = body.brand ? sanitizeString(String(body.brand)).slice(0, 120) : null;
  if (body.originCountry !== undefined || body.origin_country !== undefined) {
    patch.origin_country = (body.originCountry ?? body.origin_country) ? sanitizeString(String(body.originCountry ?? body.origin_country)).slice(0, 80) : null;
  }
  if (body.csiDivision !== undefined || body.csi_division !== undefined) {
    patch.csi_division = (body.csiDivision ?? body.csi_division) ? sanitizeString(String(body.csiDivision ?? body.csi_division)).slice(0, 20) : null;
  }
  if (body.unit !== undefined) patch.unit = sanitizeString(String(body.unit || 'حبة')).slice(0, 50) || 'حبة';
  if (body.moq !== undefined) patch.moq = body.moq ? sanitizeString(String(body.moq)).slice(0, 80) : null;
  if (body.availability !== undefined && VALID_AVAILABILITY.includes(body.availability)) {
    patch.availability = body.availability;
  }
  if (body.deliveryScope !== undefined || body.delivery_scope !== undefined) {
    const ds = body.deliveryScope ?? body.delivery_scope;
    if (VALID_DELIVERY_SCOPES.includes(ds)) patch.delivery_scope = ds;
  }
  if (body.deliveryFee !== undefined || body.delivery_fee !== undefined) {
    const fee = Number(body.deliveryFee ?? body.delivery_fee);
    if (Number.isFinite(fee) && fee >= 0) patch.delivery_fee = fee;
  }
  if (body.leadTimeDays !== undefined || body.lead_time_days !== undefined) {
    const val = body.leadTimeDays ?? body.lead_time_days;
    patch.lead_time_days = val === null || val === '' ? null : parseInt(String(val), 10);
  }
  if (body.validUntil !== undefined || body.valid_until !== undefined) {
    const val = body.validUntil ?? body.valid_until;
    patch.valid_until = val && /^\d{4}-\d{2}-\d{2}$/.test(String(val)) ? String(val) : null;
  }
  if (body.vatIncluded !== undefined || body.vat_included !== undefined) {
    patch.vat_included = Boolean(body.vatIncluded ?? body.vat_included);
  }
  if (body.vatRate !== undefined || body.vat_rate !== undefined) {
    const vr = Number(body.vatRate ?? body.vat_rate);
    if (Number.isFinite(vr) && vr >= 0) patch.vat_rate = vr;
  }

  let priceChanged = false;
  if (body.unitPrice !== undefined || body.unit_price !== undefined) {
    const up = Number(body.unitPrice ?? body.unit_price);
    if (!Number.isFinite(up) || up < 0) return { error: 'سعر الوحدة غير صالح', status: 400 };
    patch.unit_price = up;
    if (up !== Number(existing.unit_price)) {
      priceChanged = true;
      patch.price_updated_at = now;
    }
  }

  const { data: updated, error: updErr } = await supabase
    .from('supplier_items')
    .update(patch)
    .eq('id', itemId)
    .select('*')
    .maybeSingle();

  if (updErr) throw updErr;

  if (priceChanged && updated) {
    await supabase.from('supplier_price_history').insert([{
      item_id: updated.id,
      supplier_id: updated.supplier_id,
      unit_price: Number(updated.unit_price),
      currency: updated.currency || 'SAR',
      vat_included: Boolean(updated.vat_included),
      vat_rate: Number(updated.vat_rate) || 15,
      recorded_by: userId,
      note: sanitizeString(String(body.priceNote || 'تحديث سعر الصنف')).slice(0, 300)
    }]);
  }

  const vat = computeVatPrices(updated.unit_price, updated.vat_included, updated.vat_rate);
  return {
    item: {
      ...toCamelCase(updated),
      netPriceExclVat: vat.netPriceExclVat,
      grossPriceInclVat: vat.grossPriceInclVat
    },
    status: 200
  };
}

/**
 * Soft-deletes a catalog item.
 * @param {object} supabase
 * @param {string} itemId
 * @returns {Promise<{ item?: object, error?: string, status?: number }>}
 */
export async function softDeleteSupplierItem(supabase, itemId) {
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from('supplier_items')
    .update({ deleted_at: now, updated_at: now })
    .eq('id', itemId)
    .is('deleted_at', null)
    .select('*')
    .maybeSingle();

  if (error) throw error;
  if (!data) return { error: 'الصنف غير موجود', status: 404 };
  return { item: toCamelCase(data), status: 200 };
}

/**
 * Lists RFQs with recipient counts and soft-deleted project/task awareness.
 * @param {object} supabase
 * @param {object} filters
 * @returns {Promise<Array<object>>}
 */
export async function listRfqs(supabase, filters = {}) {
  let query = supabase
    .from('supplier_rfqs')
    .select('*')
    .order('created_at', { ascending: false });

  if (filters.projectId) {
    query = query.eq('project_id', sanitizeString(String(filters.projectId)));
  }
  if (filters.taskId) {
    query = query.eq('task_id', sanitizeString(String(filters.taskId)));
  }
  if (filters.status) {
    query = query.eq('status', sanitizeString(String(filters.status)));
  }

  const { data: rfqs, error } = await query;
  if (error) throw error;
  if (!rfqs || rfqs.length === 0) return [];

  const rfqIds = rfqs.map((r) => r.id);
  const projectIds = Array.from(new Set(rfqs.map((r) => r.project_id).filter(Boolean)));
  const taskIds = Array.from(new Set(rfqs.map((r) => r.task_id).filter(Boolean)));

  const [{ data: recs }, { data: projects }, { data: tasks }] = await Promise.all([
    supabase.from('supplier_rfq_recipients').select('*').in('rfq_id', rfqIds),
    projectIds.length > 0 ? supabase.from('projects').select('id, name_ar, name_en, deleted_at').in('id', projectIds) : Promise.resolve({ data: [] }),
    taskIds.length > 0 ? supabase.from('tasks').select('id, title_ar, title_en, deleted_at').in('id', taskIds) : Promise.resolve({ data: [] })
  ]);

  const supplierIds = Array.from(new Set((recs || []).map((r) => r.supplier_id).filter(Boolean)));
  const { data: suppliers } = supplierIds.length > 0
    ? await supabase.from('suppliers').select('id, name_ar, name_en, city, phone, phone_normalized, whatsapp, email, deleted_at').in('id', supplierIds)
    : { data: [] };

  const supMap = new Map((suppliers || []).map((s) => [s.id, s]));
  const projMap = new Map((projects || []).map((p) => [p.id, p]));
  const taskMap = new Map((tasks || []).map((t) => [t.id, t]));
  const rfqMap = new Map(rfqs.map((r) => [r.id, r]));
  const recsByRfq = new Map();

  for (const rec of recs || []) {
    if (!recsByRfq.has(rec.rfq_id)) recsByRfq.set(rec.rfq_id, []);
    const sup = supMap.get(rec.supplier_id);
    const parentRfq = rfqMap.get(rec.rfq_id);
    const phoneTarget = sup?.whatsapp || sup?.phone_normalized || sup?.phone || '';
    const msgBody = parentRfq?.message_body || '';
    const rfqTitle = parentRfq?.title || '';
    const waLink = waUrl(phoneTarget, msgBody);
    const mailtoLink = sup?.email
      ? `mailto:${encodeURIComponent(sup.email)}?subject=${encodeURIComponent(rfqTitle)}&body=${encodeURIComponent(msgBody)}`
      : null;
    const landed = rec.replied_price != null
      ? computeLandedCost({
          unitPrice: Number(rec.replied_price),
          vatIncluded: Boolean(rec.replied_vat_included),
          deliveryFee: Number(rec.delivery_fee || 0)
        })
      : null;

    recsByRfq.get(rec.rfq_id).push({
      ...toCamelCase(rec),
      supplierNameAr: sup?.name_ar || 'مورد محذوف',
      supplierNameEn: sup?.name_en || 'Deleted Supplier',
      supplierCity: sup?.city || '',
      supplierPhone: sup?.phone || null,
      supplierEmail: sup?.email || null,
      supplierDeleted: Boolean(!sup || sup.deleted_at),
      waLink,
      mailtoLink,
      ...(landed ? { landedCost: landed } : {})
    });
  }

  return rfqs.map((r) => {
    const proj = r.project_id ? projMap.get(r.project_id) : null;
    const task = r.task_id ? taskMap.get(r.task_id) : null;
    const rfqRecs = recsByRfq.get(r.id) || [];
    return {
      ...toCamelCase(r),
      projectNameAr: proj?.name_ar || null,
      projectDeleted: Boolean(r.project_id && (!proj || proj.deleted_at)),
      taskTitleAr: task?.title_ar || null,
      taskDeleted: Boolean(r.task_id && (!task || task.deleted_at)),
      recipients: rfqRecs,
      recipientCount: rfqRecs.length,
      repliedCount: rfqRecs.filter((x) => x.status === 'replied' || x.status === 'awarded').length
    };
  });
}

/**
 * Fetches a single RFQ with full recipients, landed costs, and WA/mailto dispatch links.
 * @param {object} supabase
 * @param {string} id
 * @returns {Promise<object | null>}
 */
export async function getRfqById(supabase, id) {
  const { data: rfq, error } = await supabase
    .from('supplier_rfqs')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  if (!rfq) return null;

  const { data: recs } = await supabase
    .from('supplier_rfq_recipients')
    .select('*')
    .eq('rfq_id', id);

  const supplierIds = Array.from(new Set((recs || []).map((r) => r.supplier_id).filter(Boolean)));
  const { data: suppliers } = supplierIds.length > 0
    ? await supabase.from('suppliers').select('id, name_ar, name_en, city, phone, phone_normalized, whatsapp, email, deleted_at').in('id', supplierIds)
    : { data: [] };

  const supMap = new Map((suppliers || []).map((s) => [s.id, s]));

  const recipients = (recs || []).map((rec) => {
    const sup = supMap.get(rec.supplier_id);
    const phoneTarget = sup?.whatsapp || sup?.phone_normalized || sup?.phone || '';
    const waLink = waUrl(phoneTarget, rfq.message_body);
    const mailtoLink = sup?.email
      ? `mailto:${encodeURIComponent(sup.email)}?subject=${encodeURIComponent(rfq.title)}&body=${encodeURIComponent(rfq.message_body)}`
      : null;
    const landed = rec.replied_price != null
      ? computeLandedCost({
          unitPrice: Number(rec.replied_price),
          vatIncluded: Boolean(rec.replied_vat_included),
          deliveryFee: Number(rec.delivery_fee || 0)
        })
      : null;

    return {
      ...toCamelCase(rec),
      supplierNameAr: sup?.name_ar || 'مورد محذوف',
      supplierNameEn: sup?.name_en || 'Deleted Supplier',
      supplierCity: sup?.city || '',
      supplierPhone: sup?.phone || null,
      supplierEmail: sup?.email || null,
      supplierDeleted: Boolean(!sup || sup.deleted_at),
      waLink,
      mailtoLink,
      ...(landed ? { landedCost: landed } : {})
    };
  });

  return {
    ...toCamelCase(rfq),
    recipients
  };
}

/**
 * Resolves `project_id` and `deleted_at` for a task.
 * @param {object} supabase
 * @param {string} taskId
 * @returns {Promise<{ projectId: string | null, deletedAt: string | null } | null>}
 */
export async function resolveTaskProjectId(supabase, taskId) {
  if (!supabase || !taskId) return null;
  const { data } = await supabase
    .from('tasks')
    .select('id, project_id, deleted_at')
    .eq('id', taskId)
    .maybeSingle();
  if (!data) return null;
  return { projectId: data.project_id || null, deletedAt: data.deleted_at || null };
}

/**
 * Lists suppliers linked to a specific task.
 * @param {object} supabase
 * @param {string} taskId
 * @returns {Promise<Array<object>>}
 */
export async function listTaskSuppliers(supabase, taskId) {
  const { data: links, error } = await supabase
    .from('task_suppliers')
    .select('*')
    .eq('task_id', taskId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  if (!links || links.length === 0) return [];

  const supplierIds = Array.from(new Set(links.map((l) => l.supplier_id).filter(Boolean)));
  const { data: suppliers } = supplierIds.length > 0
    ? await supabase.from('suppliers').select('id, name_ar, name_en, city, phone, phone_normalized, whatsapp, email, approval_status, internal_rating, deleted_at').in('id', supplierIds)
    : { data: [] };

  const supMap = new Map((suppliers || []).map((s) => [s.id, s]));

  return links.map((link) => {
    const sup = supMap.get(link.supplier_id);
    const phoneTarget = sup?.whatsapp || sup?.phone_normalized || sup?.phone || '';
    return {
      ...toCamelCase(link),
      supplierNameAr: sup?.name_ar || 'مورد محذوف',
      supplierNameEn: sup?.name_en || 'Deleted Supplier',
      supplierCity: sup?.city || '',
      supplierPhone: sup?.phone || null,
      supplierApprovalStatus: sup?.approval_status || null,
      supplierInternalRating: sup?.internal_rating ?? 0,
      supplierDeleted: Boolean(!sup || sup.deleted_at),
      waLink: waUrl(phoneTarget)
    };
  });
}

/**
 * Links a supplier to a task (upserts on `(task_id, supplier_id)`).
 * @param {object} supabase
 * @param {string} taskId
 * @param {string} userId
 * @param {object} body
 * @returns {Promise<{ link?: object, error?: string, status?: number }>}
 */
export async function linkTaskSupplier(supabase, taskId, userId, body = {}) {
  const supplierId = sanitizeString(String(body.supplierId || body.supplier_id || '')).trim();
  if (!supplierId) return { error: 'معرف المورد مطلوب', status: 400 };

  const { data: sup } = await supabase
    .from('suppliers')
    .select('id, name_ar, name_en, city, phone, phone_normalized, whatsapp')
    .eq('id', supplierId)
    .is('deleted_at', null)
    .maybeSingle();

  if (!sup) return { error: 'المورد غير موجود', status: 404 };

  const status = VALID_TASK_SUPPLIER_STATUSES.includes(body.status) ? body.status : 'shortlisted';
  const quotedAmount = (body.quotedAmount ?? body.quoted_amount) != null && (body.quotedAmount ?? body.quoted_amount) !== ''
    ? Number(body.quotedAmount ?? body.quoted_amount)
    : null;
  if (quotedAmount !== null && (!Number.isFinite(quotedAmount) || quotedAmount < 0)) {
    return { error: 'قيمة عرض السعر غير صالحة', status: 400 };
  }

  const now = new Date().toISOString();
  const { data: existing } = await supabase
    .from('task_suppliers')
    .select('id')
    .eq('task_id', taskId)
    .eq('supplier_id', supplierId)
    .maybeSingle();

  let saved;
  if (existing?.id) {
    const { data, error } = await supabase
      .from('task_suppliers')
      .update({
        status,
        quoted_amount: quotedAmount,
        vat_included: Boolean(body.vatIncluded ?? body.vat_included),
        rfq_id: body.rfqId || body.rfq_id || null,
        role_note: (body.roleNote ?? body.role_note) !== undefined ? sanitizeString(String(body.roleNote ?? body.role_note ?? '')).slice(0, 500) : undefined,
        updated_at: now
      })
      .eq('id', existing.id)
      .select('*')
      .maybeSingle();
    if (error) throw error;
    saved = data;
  } else {
    const { data, error } = await supabase
      .from('task_suppliers')
      .insert([{
        task_id: taskId,
        supplier_id: supplierId,
        status,
        quoted_amount: quotedAmount,
        vat_included: Boolean(body.vatIncluded ?? body.vat_included),
        currency: sanitizeString(String(body.currency || 'SAR')).slice(0, 10) || 'SAR',
        rfq_id: body.rfqId || body.rfq_id || null,
        role_note: (body.roleNote || body.role_note) ? sanitizeString(String(body.roleNote || body.role_note)).slice(0, 500) : null,
        linked_by: userId
      }])
      .select('*')
      .maybeSingle();
    if (error) throw error;
    saved = data;
  }

  return {
    link: {
      ...toCamelCase(saved),
      supplierNameAr: sup.name_ar,
      supplierNameEn: sup.name_en,
      supplierCity: sup.city,
      supplierPhone: sup.phone,
      waLink: waUrl(sup.whatsapp || sup.phone_normalized || sup.phone || '')
    },
    status: existing?.id ? 200 : 201
  };
}

/**
 * Updates a task-supplier link.
 * @param {object} supabase
 * @param {string} taskId
 * @param {string} linkId
 * @param {object} body
 * @returns {Promise<{ link?: object, error?: string, status?: number }>}
 */
export async function updateTaskSupplier(supabase, taskId, linkId, body = {}) {
  const patch = { updated_at: new Date().toISOString() };
  if (body.status !== undefined) {
    if (!VALID_TASK_SUPPLIER_STATUSES.includes(body.status)) {
      return { error: 'حالة ربط المورد غير صالحة', status: 400 };
    }
    patch.status = body.status;
  }
  if (body.quotedAmount !== undefined || body.quoted_amount !== undefined) {
    const val = body.quotedAmount ?? body.quoted_amount;
    if (val === null || val === '') {
      patch.quoted_amount = null;
    } else {
      const n = Number(val);
      if (!Number.isFinite(n) || n < 0) return { error: 'قيمة عرض السعر غير صالحة', status: 400 };
      patch.quoted_amount = n;
    }
  }
  if (body.vatIncluded !== undefined || body.vat_included !== undefined) {
    patch.vat_included = Boolean(body.vatIncluded ?? body.vat_included);
  }
  if (body.roleNote !== undefined || body.role_note !== undefined) {
    patch.role_note = sanitizeString(String(body.roleNote ?? body.role_note ?? '')).slice(0, 500) || null;
  }

  const { data, error } = await supabase
    .from('task_suppliers')
    .update(patch)
    .eq('id', linkId)
    .eq('task_id', taskId)
    .select('*')
    .maybeSingle();

  if (error) throw error;
  if (!data) return { error: 'رابط المورد غير موجود', status: 404 };
  return { link: toCamelCase(data), status: 200 };
}

/**
 * Unlinks a supplier from a task.
 * @param {object} supabase
 * @param {string} taskId
 * @param {string} linkId
 * @returns {Promise<{ deleted?: boolean, error?: string, status?: number }>}
 */
export async function unlinkTaskSupplier(supabase, taskId, linkId) {
  const { data, error } = await supabase
    .from('task_suppliers')
    .delete()
    .eq('id', linkId)
    .eq('task_id', taskId)
    .select('id')
    .maybeSingle();

  if (error) throw error;
  if (!data) return { error: 'رابط المورد غير موجود', status: 404 };
  return { deleted: true, status: 200 };
}
