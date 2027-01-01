/**
 * Hybrid Google Places Discovery & Website Enrichment Service for Saudi Construction Suppliers.
 * - Cost-optimized: Pro FieldMask for search, Enterprise FieldMask only on selected imports.
 * - Stateless-safe distributed rate limiting via `audit_logs` (`action = 'places_search'`).
 * - Dual-pass AR+EN (max 2 requests per click) across hub / project_radius / step-based city_quadtree.
 * - Strict SSRF-protected website enrichment (5s timeout, 1MB cap).
 */

import {
  normalizeArabicSearch,
  classifySaudiPhone,
  validateSafeFetchUrl
} from './suppliers.utils.js';

const PLACES_TEXT_SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';
const PLACES_DETAILS_BASE_URL = 'https://places.googleapis.com/v1/places/';

const PRO_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.location',
  'places.businessStatus',
  'places.types',
  'places.primaryType',
  'places.googleMapsUri',
  'nextPageToken'
].join(',');

const ENTERPRISE_FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'location',
  'businessStatus',
  'googleMapsUri',
  'nationalPhoneNumber',
  'internationalPhoneNumber',
  'websiteUri',
  'rating',
  'userRatingCount',
  'regularOpeningHours.weekdayDescriptions'
].join(',');

export const SAUDI_CITY_HUBS = [
  {
    id: 'riyadh',
    nameAr: 'الرياض',
    nameEn: 'Riyadh',
    lat: 24.7136,
    lng: 46.6753,
    hubs: [
      { id: 'riyadh_sulay', nameAr: 'السلي (المستودعات ومواد البناء)', nameEn: 'Al Sulay Warehouses', lat: 24.6462, lng: 46.8351, radius: 6000 },
      { id: 'riyadh_old_ind', nameAr: 'الصناعية القديمة', nameEn: 'Old Industrial City', lat: 24.6430, lng: 46.7436, radius: 4000 },
      { id: 'riyadh_2nd_ind', nameAr: 'الصناعية الثانية', nameEn: '2nd Industrial City', lat: 24.5378, lng: 46.9041, radius: 7000 },
      { id: 'riyadh_exit15_18', nameAr: 'مخرج 15 - 18 (طريق الخرج)', nameEn: 'Exit 15-18 Al Kharj Rd', lat: 24.6330, lng: 46.7920, radius: 5000 },
      { id: 'riyadh_shifa', nameAr: 'الشفا / طريق ديراب', nameEn: 'Al Shifa / Dirab Rd', lat: 24.5605, lng: 46.7160, radius: 5000 },
      { id: 'riyadh_takhassusi', nameAr: 'التخصصي / المغرزات (معارض التشطيب)', nameEn: 'Takhassusi Showrooms', lat: 24.7365, lng: 46.6620, radius: 5000 },
      { id: 'riyadh_thumamah', nameAr: 'الثمامة / الشمال (مشاتل ولاندسكيب)', nameEn: 'North Riyadh / Nurseries', lat: 24.8320, lng: 46.7320, radius: 7000 }
    ]
  },
  {
    id: 'jeddah',
    nameAr: 'جدة',
    nameEn: 'Jeddah',
    lat: 21.4858,
    lng: 39.1925,
    hubs: [
      { id: 'jeddah_khumrah', nameAr: 'الخمرة / كيلو 14', nameEn: 'Al Khumrah / Kilo 14', lat: 21.3510, lng: 39.2540, radius: 7000 },
      { id: 'jeddah_ind', nameAr: 'المدينة الصناعية بجدة', nameEn: 'Jeddah Industrial City', lat: 21.4180, lng: 39.2340, radius: 5000 },
      { id: 'jeddah_harazat', nameAr: 'الحرازات / الأجواد', nameEn: 'Al Harazat / Al Ajwad', lat: 21.4950, lng: 39.2980, radius: 6000 },
      { id: 'jeddah_makarona', nameAr: 'طريق المكرونة / الستين', nameEn: 'Makarona / Sitteen St', lat: 21.5550, lng: 39.1980, radius: 5000 }
    ]
  },
  {
    id: 'dammam',
    nameAr: 'الدمام',
    nameEn: 'Dammam',
    lat: 26.4207,
    lng: 50.0888,
    hubs: [
      { id: 'dammam_khudariyah', nameAr: 'الخضرية', nameEn: 'Al Khudariyah', lat: 26.4460, lng: 50.0560, radius: 5000 },
      { id: 'dammam_ind1', nameAr: 'الصناعية الأولى بالدمام', nameEn: 'Dammam 1st Industrial', lat: 26.3940, lng: 50.1460, radius: 5000 },
      { id: 'dammam_ind2', nameAr: 'الصناعية الثانية بالدمام', nameEn: 'Dammam 2nd Industrial', lat: 26.2560, lng: 49.9920, radius: 7000 }
    ]
  },
  {
    id: 'khobar',
    nameAr: 'الخبر',
    nameEn: 'Al Khobar',
    lat: 26.2172,
    lng: 50.1971,
    hubs: [
      { id: 'khobar_thuqb', nameAr: 'الثقبة / طريق الملك فهد', nameEn: 'Al Thuqbah / King Fahd Rd', lat: 26.2760, lng: 50.1890, radius: 5000 }
    ]
  },
  {
    id: 'makkah',
    nameAr: 'مكة المكرمة',
    nameEn: 'Makkah',
    lat: 21.3891,
    lng: 39.8579,
    hubs: [
      { id: 'makkah_kakiya', nameAr: 'الكعكية / الصناعية', nameEn: 'Al Kakiyyah Industrial', lat: 21.3680, lng: 39.8110, radius: 5000 }
    ]
  },
  {
    id: 'madinah',
    nameAr: 'المدينة المنورة',
    nameEn: 'Madinah',
    lat: 24.5247,
    lng: 39.5692,
    hubs: [
      { id: 'madinah_ind', nameAr: 'المنطقة الصناعية بالمدينة', nameEn: 'Madinah Industrial Area', lat: 24.4100, lng: 39.5650, radius: 6000 }
    ]
  },
  {
    id: 'qassim',
    nameAr: 'القصيم',
    nameEn: 'Al Qassim',
    lat: 26.3260,
    lng: 43.9750,
    hubs: [
      { id: 'qassim_buraidah_ind', nameAr: 'صناعية بريدة', nameEn: 'Buraidah Industrial', lat: 26.3020, lng: 44.0110, radius: 6000 }
    ]
  },
  {
    id: 'abha',
    nameAr: 'أبها / خميس مشيط',
    nameEn: 'Abha / Khamis Mushait',
    lat: 18.2164,
    lng: 42.5053,
    hubs: [
      { id: 'khamis_ind', nameAr: 'صناعية خميس مشيط', nameEn: 'Khamis Mushait Industrial', lat: 18.3090, lng: 42.7320, radius: 6000 }
    ]
  },
  {
    id: 'ahsa',
    nameAr: 'الأحساء',
    nameEn: 'Al Ahsa',
    lat: 25.3800,
    lng: 49.5888,
    hubs: [
      { id: 'ahsa_ind', nameAr: 'صناعية الأحساء', nameEn: 'Al Ahsa Industrial', lat: 25.4320, lng: 49.5550, radius: 6000 }
    ]
  },
  {
    id: 'jubail',
    nameAr: 'الجبيل',
    nameEn: 'Jubail',
    lat: 27.0112,
    lng: 49.6583,
    hubs: [
      { id: 'jubail_ind', nameAr: 'الجبيل الصناعية (مساندة)', nameEn: 'Jubail Support Industrial', lat: 27.0240, lng: 49.5420, radius: 6000 }
    ]
  },
  {
    id: 'yanbu',
    nameAr: 'ينبع',
    nameEn: 'Yanbu',
    lat: 24.0232,
    lng: 38.1900,
    hubs: [
      { id: 'yanbu_ind', nameAr: 'ينبع الصناعية', nameEn: 'Yanbu Industrial', lat: 23.9920, lng: 38.2250, radius: 6000 }
    ]
  },
  {
    id: 'taif',
    nameAr: 'الطائف',
    nameEn: 'Taif',
    lat: 21.2703,
    lng: 40.4158,
    hubs: [
      { id: 'taif_ind', nameAr: 'صناعية الطائف', nameEn: 'Taif Industrial', lat: 21.2990, lng: 40.4610, radius: 5000 }
    ]
  },
  {
    id: 'tabuk',
    nameAr: 'تبوك',
    nameEn: 'Tabuk',
    lat: 28.3838,
    lng: 36.5550,
    hubs: [
      { id: 'tabuk_ind', nameAr: 'صناعية تبوك', nameEn: 'Tabuk Industrial', lat: 28.4040, lng: 36.5910, radius: 5000 }
    ]
  },
  {
    id: 'hail',
    nameAr: 'حائل',
    nameEn: 'Hail',
    lat: 27.5114,
    lng: 41.7208,
    hubs: [
      { id: 'hail_ind', nameAr: 'صناعية حائل', nameEn: 'Hail Industrial', lat: 27.4950, lng: 41.7510, radius: 5000 }
    ]
  }
];

export const TRADE_PRESETS = [
  { id: 'building_materials', labelAr: 'مواد بناء عامة', labelEn: 'General Building Materials', queryAr: 'مواد بناء جملة مستودع', queryEn: 'building materials wholesale supplier', csiDivision: '03' },
  { id: 'aggregates_sand', labelAr: 'بحص وبطحاء ودفان', labelEn: 'Aggregates & Sand', queryAr: 'توريد بحص بطحاء رمل صلبوخ', queryEn: 'aggregates sand gravel construction supply', csiDivision: '31' },
  { id: 'steel', labelAr: 'حديد تسليح ومعادن', labelEn: 'Steel & Rebar', queryAr: 'حديد تسليح سابك مستودع حديد', queryEn: 'steel rebar metal supplier warehouse', csiDivision: '05' },
  { id: 'concrete_blocks', labelAr: 'خرسانة وبلوك وإسمنت', labelEn: 'Concrete & Blocks', queryAr: 'مصنع بلوك خرسانة جاهزة اسمنت', queryEn: 'ready mix concrete block factory', csiDivision: '04' },
  { id: 'stone_tiles', labelAr: 'رخام وبورسلان وحجر', labelEn: 'Marble, Porcelain & Stone', queryAr: 'رخام بورسلان جرانيت حجر طبيعي', queryEn: 'marble porcelain granite stone supplier', csiDivision: '09' },
  { id: 'plumbing', labelAr: 'سباكة ومواسير وصحيات', labelEn: 'Plumbing & Sanitary', queryAr: 'مواسير سباكة صحيات جملة', queryEn: 'plumbing pipes sanitary ware wholesale', csiDivision: '22' },
  { id: 'electrical', labelAr: 'كهرباء وكابلات وإنارة', labelEn: 'Electrical & Lighting', queryAr: 'كابلات كهرباء انارة جملة', queryEn: 'electrical cables lighting wholesale', csiDivision: '26' },
  { id: 'hvac', labelAr: 'تكييف ودكت HVAC', labelEn: 'HVAC & Ducting', queryAr: 'تكييف مركزي دكت HVAC موردين', queryEn: 'hvac air conditioning ducting supplier', csiDivision: '23' },
  { id: 'aluminum_glass', labelAr: 'ألمنيوم وزجاج وواجهات', labelEn: 'Aluminum & Glass', queryAr: 'مصنع المنيوم زجاج واجهات', queryEn: 'aluminum glass facade factory', csiDivision: '08' },
  { id: 'insulation_paint', labelAr: 'عزل مائي وحراري ودهانات', labelEn: 'Insulation & Paints', queryAr: 'مواد عزل مائي حراري دهانات', queryEn: 'waterproofing thermal insulation paint supplier', csiDivision: '07' },
  { id: 'landscape', labelAr: 'مشاتل ولاندسكيب وري', labelEn: 'Landscape & Nurseries', queryAr: 'مشتل زراعي تنسيق حدائق شبكات ري', queryEn: 'landscape nursery irrigation supply', csiDivision: '32' },
  { id: 'fire_safety', labelAr: 'أنظمة إطفاء وسلامة', labelEn: 'Fire & Safety', queryAr: 'انظمة اطفاء حريق معدات سلامة', queryEn: 'firefighting safety equipment supplier', csiDivision: '21' }
];

export const SAUDI_OFFICIAL_DIRECTORIES = [
  {
    id: 'muqawil',
    nameAr: 'منصة مقاول (الهيئة السعودية للمقاولين)',
    nameEn: 'Muqawil (Saudi Contractors Authority)',
    url: 'https://muqawil.org/ar/contractors',
    descriptionAr: 'دليل المقاولين والموردين المعتمدين في المملكة'
  },
  {
    id: 'mim',
    nameAr: 'وزارة الصناعة والثروة المعدنية (دليل المصانع)',
    nameEn: 'Ministry of Industry (Saudi Factories)',
    url: 'https://mim.gov.sa',
    descriptionAr: 'بيانات المصانع الوطنية المرخصة في السعودية'
  },
  {
    id: 'modon',
    nameAr: 'مدن (الهيئة السعودية للمدن الصناعية)',
    nameEn: 'MODON Industrial Cities',
    url: 'https://modon.gov.sa',
    descriptionAr: 'مصانع ومستودعات المدن الصناعية'
  },
  {
    id: 'industry_sa',
    nameAr: 'دليل الصناعة السعودي',
    nameEn: 'Saudi Industry Directory',
    url: 'https://www.industry.com.sa',
    descriptionAr: 'مصانع وموردو مواد البناء والصناعات الإنشائية'
  },
  {
    id: 'bluepages',
    nameAr: 'الصفحات الزرقاء السعودية',
    nameEn: 'Saudi Blue Pages',
    url: 'https://www.bluepages.com.sa',
    descriptionAr: 'دليل الشركات والمؤسسات التجارية في السعودية'
  }
];

const NOISE_TYPES = new Set([
  'florist', 'gift_shop', 'supermarket', 'grocery_store', 'convenience_store',
  'restaurant', 'cafe', 'coffee_shop', 'bakery', 'fast_food_restaurant',
  'pharmacy', 'drugstore', 'beauty_salon', 'barber_shop', 'hair_care',
  'clothing_store', 'shoe_store', 'jewelry_store', 'hotel', 'lodging',
  'mosque', 'place_of_worship', 'school', 'university', 'hospital', 'doctor',
  'dentist', 'bank', 'atm', 'gas_station', 'parking', 'gym', 'fitness_center',
  'movie_theater', 'amusement_park', 'night_club', 'spa', 'laundry', 'car_wash'
]);

const NOISE_NAME_PATTERNS = [
  'مطعم', 'بوفيه', 'كافيه', 'مقهى', 'مقهي', 'بقاله', 'تموينات', 'سوبرماركت',
  'صيدليه', 'حلاق', 'صالون', 'مخبز', 'حلويات', 'محل ورد', 'زهور وهدايا',
  'مغسله ملابس', 'فندق', 'شقق مفروشه', 'مسجد', 'مدرسه', 'مستشفى', 'مستشفي',
  'restaurant', 'cafe', 'coffee', 'supermarket', 'pharmacy', 'barber', 'salon', 'bakery', 'florist', 'gift shop', 'hotel'
];

const B2B_POSITIVE_TERMS = [
  'مصنع', 'مستودع', 'مستودعات', 'جمله', 'توريد', 'توريدات', 'مؤسسه', 'شركه',
  'مقاولات', 'صناعيه', 'مواد بناء', 'تجاره', 'تجاري', 'الوطنيه', 'للتجاره',
  'الحديد', 'الخرسانه', 'الرخام', 'الالمنيوم', 'السباكه', 'الكهرباء', 'التكييف', 'العزل',
  'factory', 'wholesale', 'warehouse', 'supply', 'supplies', 'supplier', 'trading',
  'industrial', 'contracting', 'building materials', 'construction', 'steel', 'concrete',
  'marble', 'plumbing', 'electrical', 'hvac', 'aluminum', 'insulation', 'hardware'
];

const B2B_POSITIVE_TYPES = new Set([
  'hardware_store', 'wholesaler', 'general_contractor', 'home_improvement_store',
  'storage', 'roofing_contractor', 'electrician', 'plumber', 'warehouse_store'
]);

/**
 * Scores a Google Places result for B2B Saudi construction supplier relevance (0-100).
 * @param {object} place
 * @returns {number}
 */
export function scoreB2BResult(place) {
  if (!place || typeof place !== 'object') return 0;
  let score = 40;

  const rawName = place.displayName?.text || place.name || '';
  const rawAddr = place.formattedAddress || place.address || '';
  const normName = normalizeArabicSearch(rawName);
  const normAddr = normalizeArabicSearch(rawAddr);
  const types = Array.isArray(place.types) ? place.types : [];
  const primaryType = place.primaryType || '';

  let termHits = 0;
  for (const term of B2B_POSITIVE_TERMS) {
    const normTerm = normalizeArabicSearch(term);
    if (normTerm && normName.includes(normTerm)) {
      termHits += 1;
    }
  }
  score += Math.min(35, termHits * 12);

  if (normAddr.includes('صناعيه') || normAddr.includes('السلي') || normAddr.includes('الخمره') || normAddr.includes('الخضريه') || normAddr.includes('industrial')) {
    score += 12;
  }

  if (B2B_POSITIVE_TYPES.has(primaryType) || types.some((t) => B2B_POSITIVE_TYPES.has(t))) {
    score += 10;
  }

  if (place.businessStatus === 'OPERATIONAL') {
    score += 5;
  } else if (place.businessStatus === 'CLOSED_TEMPORARILY') {
    score -= 20;
  } else if (place.businessStatus === 'CLOSED_PERMANENTLY') {
    score -= 40;
  }

  if (types.some((t) => NOISE_TYPES.has(t))) {
    score -= 30;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Filters out non-B2B consumer noise places (restaurants, florists, supermarkets, etc.).
 * @param {Array<object>} places
 * @returns {Array<object>}
 */
export function filterNoisePlaces(places) {
  if (!Array.isArray(places)) return [];
  return places.filter((place) => {
    if (!place || typeof place !== 'object') return false;
    const primaryType = String(place.primaryType || '').toLowerCase();
    const types = Array.isArray(place.types) ? place.types.map((t) => String(t).toLowerCase()) : [];

    if (NOISE_TYPES.has(primaryType)) return false;
    // Reject if any noise type is present and no positive B2B type is present
    const hasB2BType = B2B_POSITIVE_TYPES.has(primaryType) || types.some((t) => B2B_POSITIVE_TYPES.has(t));
    if (!hasB2BType && types.some((t) => NOISE_TYPES.has(t))) return false;

    const normName = normalizeArabicSearch(place.displayName?.text || place.name || '');
    if (!normName) return false;
    for (const pattern of NOISE_NAME_PATTERNS) {
      if (normName.includes(normalizeArabicSearch(pattern))) {
        return false;
      }
    }
    return true;
  });
}

/**
 * Stateless-safe distributed rate limit check via `audit_logs` (`action = 'places_search'`).
 * Enforces 10 searches/user/hour and 50 searches/org/day.
 * @param {object} supabase
 * @param {string} userId
 * @returns {Promise<{ allowed: boolean, userCount: number, userLimit: number, orgCount: number, orgLimit: number, reason?: string }>}
 */
export async function checkPlacesRateLimit(supabase, userId) {
  const userLimit = 10;
  const orgLimit = 50;
  if (!supabase) {
    return { allowed: true, userCount: 0, userLimit, orgCount: 0, orgLimit };
  }

  const now = Date.now();
  const oneHourAgo = new Date(now - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000).toISOString();

  const [userRes, orgRes] = await Promise.all([
    supabase
      .from('audit_logs')
      .select('id', { count: 'exact', head: true })
      .eq('action', 'places_search')
      .eq('user_id', userId)
      .gte('created_at', oneHourAgo),
    supabase
      .from('audit_logs')
      .select('id', { count: 'exact', head: true })
      .eq('action', 'places_search')
      .gte('created_at', oneDayAgo)
  ]);

  const userCount = Number(userRes?.count || 0);
  const orgCount = Number(orgRes?.count || 0);

  if (userCount >= userLimit) {
    return {
      allowed: false,
      userCount,
      userLimit,
      orgCount,
      orgLimit,
      reason: 'تم بلوغ الحد الأقصى لعمليات البحث لهذا المستخدم (10 عمليات في الساعة).'
    };
  }
  if (orgCount >= orgLimit) {
    return {
      allowed: false,
      userCount,
      userLimit,
      orgCount,
      orgLimit,
      reason: 'تم بلوغ الحد اليومي لعمليات البحث للمؤسسة (50 عملية في اليوم).'
    };
  }

  return { allowed: true, userCount, userLimit, orgCount, orgLimit };
}

/**
 * Deduplicates candidate places against existing active suppliers in Supabase.
 * Precedence: google_place_id -> phone_normalized -> normalizeArabicSearch(name) + city.
 * @param {object} supabase
 * @param {Array<object>} candidates
 * @returns {Promise<Array<object>>}
 */
export async function deduplicateCandidates(supabase, candidates) {
  if (!Array.isArray(candidates) || candidates.length === 0) return [];
  if (!supabase) {
    return candidates.map((c) => ({ ...c, isDuplicate: false, duplicateOfId: null, duplicateReason: null }));
  }

  const { data: existingRows } = await supabase
    .from('suppliers')
    .select('id, name_ar, name_en, city, phone_normalized, google_place_id')
    .is('deleted_at', null);

  const byPlaceId = new Map();
  const byPhone = new Map();
  const byNameCity = new Map();

  for (const row of existingRows || []) {
    if (row.google_place_id) byPlaceId.set(row.google_place_id, row.id);
    if (row.phone_normalized) byPhone.set(row.phone_normalized, row.id);
    const cityNorm = normalizeArabicSearch(row.city || '');
    if (row.name_ar) {
      byNameCity.set(`${normalizeArabicSearch(row.name_ar)}|${cityNorm}`, row.id);
    }
    if (row.name_en) {
      byNameCity.set(`${normalizeArabicSearch(row.name_en)}|${cityNorm}`, row.id);
    }
  }

  return candidates.map((cand) => {
    const placeId = cand.googlePlaceId || cand.placeId || cand.id || null;
    if (placeId && byPlaceId.has(placeId)) {
      return { ...cand, isDuplicate: true, duplicateOfId: byPlaceId.get(placeId), duplicateReason: 'google_place_id' };
    }

    const phoneNorm = cand.phoneNormalized || (cand.phone ? classifySaudiPhone(cand.phone).normalized : null);
    if (phoneNorm && byPhone.has(phoneNorm)) {
      return { ...cand, isDuplicate: true, duplicateOfId: byPhone.get(phoneNorm), duplicateReason: 'phone' };
    }

    const nameNorm = normalizeArabicSearch(cand.nameAr || cand.name || cand.displayName?.text || '');
    const cityNorm = normalizeArabicSearch(cand.city || '');
    if (nameNorm && byNameCity.has(`${nameNorm}|${cityNorm}`)) {
      return { ...cand, isDuplicate: true, duplicateOfId: byNameCity.get(`${nameNorm}|${cityNorm}`), duplicateReason: 'name_city' };
    }

    return { ...cand, isDuplicate: false, duplicateOfId: null, duplicateReason: null };
  });
}

/**
 * Executes a single Google Places Text Search request with Pro FieldMask.
 * @param {string} apiKey
 * @param {object} requestBody
 * @returns {Promise<{ places: Array<object>, nextPageToken: string | null }>}
 */
async function callPlacesTextSearch(apiKey, requestBody) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(PLACES_TEXT_SEARCH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': PRO_FIELD_MASK
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Google Places search failed (${res.status}): ${errText.slice(0, 200)}`);
    }
    const json = await res.json();
    return {
      places: Array.isArray(json.places) ? json.places : [],
      nextPageToken: json.nextPageToken || null
    };
  } finally {
    clearTimeout(timer);
  }
}

const QUADTREE_OFFSETS = [
  { dLat: 0.06, dLng: 0.06, labelAr: 'الشمال الشرقي', labelEn: 'North-East' },
  { dLat: 0.06, dLng: -0.06, labelAr: 'الشمال الغربي', labelEn: 'North-West' },
  { dLat: -0.06, dLng: 0.06, labelAr: 'الجنوب الشرقي', labelEn: 'South-East' },
  { dLat: -0.06, dLng: -0.06, labelAr: 'الجنوب الغربي', labelEn: 'South-West' }
];

/**
 * Searches Google Places with Pro FieldMask, supporting 3 modes (`hub`, `project_radius`, `city_quadtree`)
 * and AR+EN dual-pass (max 2 requests per click).
 * @param {object} env
 * @param {object} supabase
 * @param {string} userId
 * @param {object} params
 * @returns {Promise<object>}
 */
export async function searchPlaces(env, supabase, userId, params = {}) {
  const apiKey = env?.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return {
      placesConfigured: false,
      results: [],
      mode: params.mode || 'hub',
      step: 0,
      nextStep: null,
      hasMore: false
    };
  }

  const rateLimit = await checkPlacesRateLimit(supabase, userId);
  if (!rateLimit.allowed) {
    return {
      placesConfigured: true,
      rateLimited: true,
      error: rateLimit.reason,
      rateLimit,
      results: [],
      hasMore: false
    };
  }

  const mode = ['hub', 'project_radius', 'city_quadtree'].includes(params.mode) ? params.mode : 'hub';
  const rawCityId = String(params.cityId || '').trim().toLowerCase();
  const rawCityName = String(params.city || '').trim();
  const normCityName = rawCityName ? normalizeArabicSearch(rawCityName) : '';
  const cityObj =
    (rawCityId && SAUDI_CITY_HUBS.find((c) => c.id === rawCityId)) ||
    (rawCityName && SAUDI_CITY_HUBS.find((c) =>
      c.nameAr === rawCityName ||
      normalizeArabicSearch(c.nameAr) === normCityName ||
      c.nameEn.toLowerCase() === rawCityName.toLowerCase() ||
      c.id === rawCityName.toLowerCase()
    )) ||
    SAUDI_CITY_HUBS[0];
  const tradePreset = TRADE_PRESETS.find((t) => t.id === params.tradeId) || null;

  const queryArBase = String(params.queryAr || params.query || tradePreset?.queryAr || 'مواد بناء جملة').trim();
  const queryEnBase = String(params.queryEn || tradePreset?.queryEn || '').trim();
  const districtText = String(params.district || '').trim();

  let centerLat = cityObj.lat;
  let centerLng = cityObj.lng;
  let radiusMeters = 8000;
  const step = Math.max(0, Math.min(3, Number(params.step) || 0));
  let nextStep = null;
  let quadrantLabel = null;

  if (mode === 'hub') {
    const hub = cityObj.hubs.find((h) => h.id === params.hubId) || cityObj.hubs[0];
    if (hub) {
      centerLat = hub.lat;
      centerLng = hub.lng;
      radiusMeters = hub.radius || 6000;
    }
  } else if (mode === 'project_radius') {
    const latNum = Number(params.lat);
    const lngNum = Number(params.lng);
    if (Number.isFinite(latNum) && Number.isFinite(lngNum)) {
      centerLat = latNum;
      centerLng = lngNum;
    }
    const km = Number(params.radiusKm) || 15;
    radiusMeters = Math.max(5000, Math.min(30000, km * 1000));
  } else if (mode === 'city_quadtree') {
    const quad = QUADTREE_OFFSETS[step] || QUADTREE_OFFSETS[0];
    centerLat = cityObj.lat + quad.dLat;
    centerLng = cityObj.lng + quad.dLng;
    radiusMeters = 10000;
    quadrantLabel = quad.labelAr;
    nextStep = step < QUADTREE_OFFSETS.length - 1 ? step + 1 : null;
  }

  const locationBias = {
    circle: {
      center: { latitude: centerLat, longitude: centerLng },
      radius: radiusMeters
    }
  };

  const arQuery = [queryArBase, districtText, cityObj.nameAr].filter(Boolean).join(' ');
  const enQuery = queryEnBase ? [queryEnBase, districtText, cityObj.nameEn].filter(Boolean).join(' ') : '';

  const requests = [
    callPlacesTextSearch(apiKey, {
      textQuery: arQuery,
      languageCode: 'ar',
      regionCode: 'SA',
      pageSize: 15,
      locationBias,
      ...(params.pageToken ? { pageToken: String(params.pageToken) } : {})
    })
  ];

  // Dual-pass AR + EN (max 2 requests per click; skip EN pass when paginating with pageToken)
  if (enQuery && !params.pageToken) {
    requests.push(
      callPlacesTextSearch(apiKey, {
        textQuery: enQuery,
        languageCode: 'en',
        regionCode: 'SA',
        pageSize: 10,
        locationBias
      })
    );
  }

  const settled = await Promise.allSettled(requests);
  const rawMerged = [];
  const errors = [];
  let nextPageToken = null;

  for (let i = 0; i < settled.length; i++) {
    const outcome = settled[i];
    if (outcome.status === 'fulfilled' && outcome.value) {
      rawMerged.push(...outcome.value.places);
      if (i === 0 && outcome.value.nextPageToken) {
        nextPageToken = outcome.value.nextPageToken;
      }
    } else if (outcome.status === 'rejected') {
      errors.push(String(outcome.reason?.message || outcome.reason || 'Unknown Places API error'));
    }
  }

  if (errors.length === settled.length && rawMerged.length === 0) {
    const rawErr = errors[0] || '';
    let friendlyError = `تعذر الاتصال بـ Google Places API: ${rawErr.slice(0, 160)}`;
    if (/BILLING_DISABLED|billing/i.test(rawErr)) {
      friendlyError = 'يرجى تفعيل حساب الفوترة (Billing) في Google Cloud لمشروع مفتاح Places API (الحصة المجانية الشهرية تتطلب ربط الفوترة).';
    } else if (/API_KEY_SERVICE_BLOCKED|has not been used|not enabled|SERVICE_DISABLED/i.test(rawErr)) {
      friendlyError = 'مفتاح Google لا يملك صلاحية Places API (New). يرجى تفعيل "Places API (New)" والسماح به في قيود المفتاح.';
    } else if (/API_KEY_HTTP_REFERRER_BLOCKED|referer/i.test(rawErr)) {
      friendlyError = 'مفتاح Google مقيّد بنطاق متصفح (HTTP Referrer). يجب إزالة قيد المتصفح لأن الطلب يُرسل من خادم Cloudflare.';
    } else if (/API_KEY_INVALID/i.test(rawErr)) {
      friendlyError = 'مفتاح GOOGLE_PLACES_API_KEY غير صالح. يرجى التأكد من نسخه بالكامل بدون مسافات.';
    }
    return {
      placesConfigured: true,
      results: [],
      mode,
      city: cityObj.nameAr,
      step,
      nextStep: null,
      quadrantLabel,
      nextPageToken: null,
      hasMore: false,
      error: friendlyError,
      upstreamError: rawErr.slice(0, 240)
    };
  }

  // Deduplicate merged AR+EN results by place id
  const uniqueById = new Map();
  for (const p of rawMerged) {
    if (p?.id && !uniqueById.has(p.id)) {
      uniqueById.set(p.id, p);
    }
  }

  const filtered = filterNoisePlaces(Array.from(uniqueById.values()));
  const mapped = filtered.map((p) => ({
    googlePlaceId: p.id,
    nameAr: p.displayName?.text || '',
    address: p.formattedAddress || '',
    city: cityObj.nameAr,
    lat: p.location?.latitude ?? null,
    lng: p.location?.longitude ?? null,
    businessStatus: p.businessStatus || 'OPERATIONAL',
    types: Array.isArray(p.types) ? p.types : [],
    primaryType: p.primaryType || null,
    mapsUrl: p.googleMapsUri || null,
    b2bScore: scoreB2BResult(p)
  }));

  const deduped = await deduplicateCandidates(supabase, mapped);
  deduped.sort((a, b) => b.b2bScore - a.b2bScore);

  return {
    placesConfigured: true,
    results: deduped,
    mode,
    city: cityObj.nameAr,
    step,
    nextStep,
    quadrantLabel,
    nextPageToken,
    hasMore: Boolean(nextStep !== null || nextPageToken),
    rateLimit: {
      ...rateLimit,
      userCount: rateLimit.userCount + 1,
      orgCount: rateLimit.orgCount + 1
    }
  };
}

/**
 * Fetches Enterprise-tier place details (phone, website, rating, hours) only for selected imports.
 * @param {object} env
 * @param {string} placeId
 * @returns {Promise<object | null>}
 */
export async function fetchPlaceEnterpriseDetails(env, placeId) {
  const apiKey = env?.GOOGLE_PLACES_API_KEY;
  if (!apiKey || !placeId || typeof placeId !== 'string') return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${PLACES_DETAILS_BASE_URL}${encodeURIComponent(placeId)}`, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': ENTERPRISE_FIELD_MASK
      },
      signal: controller.signal
    });
    if (!res.ok) return null;
    const d = await res.json();
    const rawPhone = d.internationalPhoneNumber || d.nationalPhoneNumber || '';
    const phoneInfo = classifySaudiPhone(rawPhone);
    return {
      googlePlaceId: d.id || placeId,
      nameAr: d.displayName?.text || '',
      address: d.formattedAddress || '',
      lat: d.location?.latitude ?? null,
      lng: d.location?.longitude ?? null,
      businessStatus: d.businessStatus || 'OPERATIONAL',
      mapsUrl: d.googleMapsUri || null,
      phone: phoneInfo.display || rawPhone || null,
      phoneNormalized: phoneInfo.normalized,
      phoneType: phoneInfo.type,
      whatsapp: phoneInfo.normalized ? `+${phoneInfo.normalized}` : null,
      website: d.websiteUri || null,
      googleRating: typeof d.rating === 'number' ? d.rating : null,
      googleReviewCount: typeof d.userRatingCount === 'number' ? d.userRatingCount : 0,
      openingHours: Array.isArray(d.regularOpeningHours?.weekdayDescriptions)
        ? d.regularOpeningHours.weekdayDescriptions
        : null
    };
  } finally {
    clearTimeout(timer);
  }
}

const MAX_ENRICH_BYTES = 1024 * 1024; // 1MB cap
const ENRICH_TIMEOUT_MS = 5000; // 5s timeout

/**
 * Fetches a single URL safely with SSRF guard, redirect validation, 5s timeout, and 1MB cap.
 * @param {string} targetUrl
 * @returns {Promise<{ ok: boolean, html?: string, finalUrl?: string, error?: string }>}
 */
async function safeFetchHtml(targetUrl) {
  let currentUrl = targetUrl;

  for (let hop = 0; hop <= 3; hop++) {
    const check = validateSafeFetchUrl(currentUrl);
    if (!check.ok) {
      return { ok: false, error: check.error };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ENRICH_TIMEOUT_MS);
    try {
      const res = await fetch(check.cleanUrl, {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'DARC-SupplierEnricher/1.0 (+https://darc-design.bond)',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1'
        },
        signal: controller.signal
      });

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get('location');
        if (!loc) return { ok: false, error: 'إعادة توجيه غير صالحة' };
        currentUrl = new URL(loc, check.cleanUrl).href;
        continue;
      }

      if (!res.ok) {
        return { ok: false, error: `تعذر الوصول للموقع (HTTP ${res.status})` };
      }

      const contentLength = Number(res.headers.get('content-length') || 0);
      if (contentLength > MAX_ENRICH_BYTES) {
        return { ok: false, error: 'حجم الصفحة يتجاوز الحد المسموح (1MB)' };
      }

      if (res.body && typeof res.body.getReader === 'function') {
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        let doneReading = false;
        while (!doneReading) {
          const { done, value } = await reader.read();
          if (done) {
            doneReading = true;
            break;
          }
          if (value) {
            received += value.byteLength;
            if (received > MAX_ENRICH_BYTES) {
              reader.cancel().catch(() => {});
              break;
            }
            chunks.push(value);
          }
        }
        const merged = new Uint8Array(Math.min(received, MAX_ENRICH_BYTES));
        let offset = 0;
        for (const chunk of chunks) {
          const sliceLen = Math.min(chunk.byteLength, merged.byteLength - offset);
          if (sliceLen <= 0) break;
          merged.set(chunk.subarray(0, sliceLen), offset);
          offset += sliceLen;
        }
        const html = new TextDecoder('utf-8', { fatal: false }).decode(merged);
        return { ok: true, html, finalUrl: check.cleanUrl };
      }

      const text = (await res.text()).slice(0, MAX_ENRICH_BYTES);
      return { ok: true, html: text, finalUrl: check.cleanUrl };
    } catch (err) {
      return { ok: false, error: err?.name === 'AbortError' ? 'انتهت مهلة الاتصال بالموقع (5 ثوانٍ)' : 'تعذر الاتصال بالموقع' };
    } finally {
      clearTimeout(timer);
    }
  }

  return { ok: false, error: 'عدد إعادات التوجيه يتجاوز الحد المسموح' };
}

/**
 * Extracts emails, wa.me links, WhatsApp phones, and 15-digit Saudi VAT numbers from HTML.
 * @param {string} html
 * @param {Set<string>} emails
 * @param {Set<string>} waLinks
 * @param {Set<string>} waPhones
 * @param {Set<string>} vatNumbers
 */
function extractContactsFromHtml(html, emails, waLinks, waPhones, vatNumbers) {
  if (!html || typeof html !== 'string') return;

  // 1. mailto: links
  const mailtoRe = /mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi;
  let m;
  while ((m = mailtoRe.exec(html)) !== null) {
    const email = m[1].toLowerCase().trim();
    if (!/\.(png|jpg|jpeg|svg|webp|gif|css|js)$/i.test(email)) {
      emails.add(email);
    }
  }

  // 2. Plain text email fallback (exclude asset-like strings)
  const plainEmailRe = /\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g;
  while ((m = plainEmailRe.exec(html)) !== null) {
    const email = m[1].toLowerCase().trim();
    if (!/\.(png|jpg|jpeg|svg|webp|gif|css|js|woff|ttf)$/i.test(email) && !email.includes('example.')) {
      emails.add(email);
    }
    if (emails.size >= 10) break;
  }

  // 3. wa.me and api.whatsapp.com links
  const waRe = /https?:\/\/(?:wa\.me\/(\d{8,15})|(?:api\.)?whatsapp\.com\/send\?[^"'<>\s]*phone=(\d{8,15}))/gi;
  while ((m = waRe.exec(html)) !== null) {
    const digits = m[1] || m[2];
    if (digits) {
      const classified = classifySaudiPhone(digits);
      if (classified.normalized) {
        waLinks.add(`https://wa.me/${classified.normalized}`);
        waPhones.add(`+${classified.normalized}`);
      }
    }
  }

  // 4. 15-digit Saudi VAT number (starts and ends with 3)
  const vatRe = /\b(3\d{13}3)\b/g;
  while ((m = vatRe.exec(html)) !== null) {
    vatNumbers.add(m[1]);
    if (vatNumbers.size >= 5) break;
  }
}

/**
 * SSRF-safe website enrichment: fetches homepage (and `/contact` if needed) with 5s timeout and 1MB cap,
 * extracting mailto emails, wa.me links, and 15-digit Saudi VAT numbers (`3\d{13}3`).
 * @param {string} url
 * @returns {Promise<{ ok: boolean, emails?: string[], whatsappLinks?: string[], whatsappPhones?: string[], vatNumbers?: string[], fetchedUrls?: string[], error?: string }>}
 */
export async function enrichSupplierFromWebsite(url) {
  const check = validateSafeFetchUrl(url);
  if (!check.ok) {
    return { ok: false, error: check.error };
  }

  const emails = new Set();
  const waLinks = new Set();
  const waPhones = new Set();
  const vatNumbers = new Set();
  const fetchedUrls = [];

  const homeRes = await safeFetchHtml(check.cleanUrl);
  if (!homeRes.ok) {
    return { ok: false, error: homeRes.error };
  }

  fetchedUrls.push(homeRes.finalUrl || check.cleanUrl);
  extractContactsFromHtml(homeRes.html, emails, waLinks, waPhones, vatNumbers);

  // Try /contact on same origin if any field is still missing
  if (emails.size === 0 || waLinks.size === 0 || vatNumbers.size === 0) {
    try {
      const baseOrigin = new URL(homeRes.finalUrl || check.cleanUrl).origin;
      const contactUrl = `${baseOrigin}/contact`;
      if (contactUrl !== (homeRes.finalUrl || check.cleanUrl)) {
        const contactRes = await safeFetchHtml(contactUrl);
        if (contactRes.ok && contactRes.html) {
          fetchedUrls.push(contactRes.finalUrl || contactUrl);
          extractContactsFromHtml(contactRes.html, emails, waLinks, waPhones, vatNumbers);
        }
      }
    } catch {
      // Ignore secondary /contact fetch errors
    }
  }

  return {
    ok: true,
    emails: Array.from(emails),
    whatsappLinks: Array.from(waLinks),
    whatsappPhones: Array.from(waPhones),
    vatNumbers: Array.from(vatNumbers),
    fetchedUrls
  };
}
