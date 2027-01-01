/**
 * Suppliers Utilities — Arabic normalization, Saudi phone classification,
 * VAT/landed cost calculations, URL/SSRF validation, and construction synonyms.
 */

const ARABIC_INDIC_MAP = {
  '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4',
  '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9',
  '\u06F0': '0', '\u06F1': '1', '\u06F2': '2', '\u06F3': '3', '\u06F4': '4',
  '\u06F5': '5', '\u06F6': '6', '\u06F7': '7', '\u06F8': '8', '\u06F9': '9'
};

/**
 * Converts Arabic-Indic and Eastern Arabic-Indic digits to ASCII digits.
 * @param {string} str
 * @returns {string}
 */
function toAsciiDigits(str) {
  return String(str || '').replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (ch) => ARABIC_INDIC_MAP[ch] || ch);
}

/**
 * Normalizes Arabic and Latin text for tolerant search and deduplication.
 * Unifies alef variants, teh marbuta, alef maksura, strips diacritics/tatweel,
 * and converts Arabic-Indic digits to ASCII.
 * @param {string} str
 * @returns {string}
 */
export function normalizeArabicSearch(str) {
  if (!str || typeof str !== 'string') return '';
  return toAsciiDigits(str)
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Classifies and normalizes Saudi phone numbers (mobile 05x, landline 011-017,
 * unified 9200, toll-free 800, Arabic-Indic digits) into international `966...` form.
 * Marks `waEligible: true` for ALL valid types (Saudi businesses commonly register
 * landlines and 9200 numbers on WhatsApp Business).
 * @param {string} raw
 * @returns {{ raw: string, normalized: string | null, display: string, type: 'mobile' | 'landline' | 'unified' | null, waEligible: boolean }}
 */
export function classifySaudiPhone(raw) {
  const input = String(raw || '').trim();
  if (!input) {
    return { raw: '', normalized: null, display: '', type: null, waEligible: false };
  }

  const ascii = toAsciiDigits(input);
  let digits = ascii.replace(/\D/g, '');
  if (!digits || digits.length < 7) {
    return { raw: input, normalized: null, display: input, type: null, waEligible: false };
  }

  // Strip international prefix 00
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }

  // Normalize Saudi numbers
  let normalized = null;
  let type = null;

  // Case 1: Already starts with 966
  if (digits.startsWith('966')) {
    let rest = digits.slice(3);
    if (rest.startsWith('0') && (rest.length === 10 || rest.length === 11)) {
      rest = rest.slice(1);
    }
    if (/^5\d{8}$/.test(rest)) {
      normalized = '966' + rest;
      type = 'mobile';
    } else if (/^1[1-7]\d{7}$/.test(rest)) {
      normalized = '966' + rest;
      type = 'landline';
    } else if (/^9200\d{5}$/.test(rest)) {
      normalized = '966' + rest;
      type = 'unified';
    } else if (/^800\d{7}$/.test(rest)) {
      normalized = '966' + rest;
      type = 'unified';
    } else if (rest.length >= 7 && rest.length <= 10) {
      normalized = '966' + rest;
      type = rest.startsWith('5') ? 'mobile' : (rest.startsWith('9200') || rest.startsWith('800') ? 'unified' : 'landline');
    }
  } else if (/^05\d{8}$/.test(digits)) {
    normalized = '966' + digits.slice(1);
    type = 'mobile';
  } else if (/^5\d{8}$/.test(digits)) {
    normalized = '966' + digits;
    type = 'mobile';
  } else if (/^01[1-7]\d{7}$/.test(digits)) {
    normalized = '966' + digits.slice(1);
    type = 'landline';
  } else if (/^1[1-7]\d{7}$/.test(digits)) {
    normalized = '966' + digits;
    type = 'landline';
  } else if (/^9200\d{5}$/.test(digits)) {
    normalized = '966' + digits;
    type = 'unified';
  } else if (/^800\d{7}$/.test(digits)) {
    normalized = '966' + digits;
    type = 'unified';
  } else if (digits.length >= 8 && digits.length <= 15) {
    // Non-Saudi international fallback
    normalized = digits;
    type = 'mobile';
  }

  if (!normalized) {
    return { raw: input, normalized: null, display: input, type: null, waEligible: false };
  }

  const display = normalized.startsWith('966') ? `+${normalized}` : `+${normalized}`;
  return {
    raw: input,
    normalized,
    display,
    type,
    waEligible: true
  };
}

/**
 * Builds a WhatsApp click-to-chat URL (`https://wa.me/...`).
 * @param {string} phone
 * @param {string} [text]
 * @returns {string | null}
 */
export function waUrl(phone, text = '') {
  const classified = classifySaudiPhone(phone);
  if (!classified.normalized) return null;
  const base = `https://wa.me/${classified.normalized}`;
  if (text && typeof text === 'string' && text.trim()) {
    return `${base}?text=${encodeURIComponent(text.trim())}`;
  }
  return base;
}

/**
 * Rounds a numeric amount to 2 decimal places safely.
 * @param {number} n
 * @returns {number}
 */
function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/**
 * Computes net (excl. VAT) and gross (incl. VAT) prices rounded to 2 decimals.
 * @param {number} unitPrice
 * @param {boolean} [vatIncluded=false]
 * @param {number} [vatRate=15]
 * @returns {{ netPriceExclVat: number, grossPriceInclVat: number, vatAmount: number, vatRate: number }}
 */
export function computeVatPrices(unitPrice, vatIncluded = false, vatRate = 15) {
  const price = Number(unitPrice);
  const safePrice = Number.isFinite(price) && price >= 0 ? price : 0;
  const rate = Number.isFinite(Number(vatRate)) && Number(vatRate) >= 0 ? Number(vatRate) : 15;
  const multiplier = 1 + rate / 100;

  if (vatIncluded) {
    const grossPriceInclVat = round2(safePrice);
    const netPriceExclVat = round2(safePrice / multiplier);
    const vatAmount = round2(grossPriceInclVat - netPriceExclVat);
    return { netPriceExclVat, grossPriceInclVat, vatAmount, vatRate: rate };
  }

  const netPriceExclVat = round2(safePrice);
  const grossPriceInclVat = round2(safePrice * multiplier);
  const vatAmount = round2(grossPriceInclVat - netPriceExclVat);
  return { netPriceExclVat, grossPriceInclVat, vatAmount, vatRate: rate };
}

/**
 * Computes total landed cost including VAT and delivery fee.
 * @param {{ unitPrice: number, vatIncluded?: boolean, vatRate?: number, deliveryFee?: number, qty?: number }} params
 * @returns {{ unitNet: number, unitGross: number, subtotalNet: number, subtotalGross: number, deliveryFee: number, totalExclVat: number, totalInclVat: number, vatRate: number }}
 */
export function computeLandedCost({ unitPrice, vatIncluded = false, vatRate = 15, deliveryFee = 0, qty = 1 } = {}) {
  const safeQty = Number.isFinite(Number(qty)) && Number(qty) > 0 ? Number(qty) : 1;
  const safeDelivery = Number.isFinite(Number(deliveryFee)) && Number(deliveryFee) >= 0 ? Number(deliveryFee) : 0;
  const { netPriceExclVat, grossPriceInclVat, vatRate: rate } = computeVatPrices(unitPrice, vatIncluded, vatRate);
  const subtotalNet = round2(netPriceExclVat * safeQty);
  const subtotalGross = round2(grossPriceInclVat * safeQty);
  const deliveryVat = computeVatPrices(safeDelivery, vatIncluded, rate);

  return {
    unitNet: netPriceExclVat,
    unitGross: grossPriceInclVat,
    subtotalNet,
    subtotalGross,
    deliveryFee: round2(safeDelivery),
    totalExclVat: round2(subtotalNet + deliveryVat.netPriceExclVat),
    totalInclVat: round2(subtotalGross + deliveryVat.grossPriceInclVat),
    vatRate: rate
  };
}

/**
 * Validates that a user-provided external URL uses http:// or https:// without embedded credentials.
 * @param {string} url
 * @returns {{ ok: boolean, cleanUrl?: string, error?: string }}
 */
export function validateExternalUrl(url) {
  if (!url || typeof url !== 'string') {
    return { ok: false, error: 'الرابط غير صالح أو فارغ' };
  }
  const trimmed = url.trim();
  if (trimmed.length > 2048) {
    return { ok: false, error: 'الرابط طويل جداً' };
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'صيغة الرابط غير صالحة' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, error: 'يُسمح فقط بروابط http و https' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: 'لا يُسمح بتضمين بيانات اعتماد داخل الرابط' };
  }
  return { ok: true, cleanUrl: parsed.href };
}

/**
 * Strict SSRF guard for server-side outbound fetches (website enrichment).
 * Blocks non-http/https schemes, embedded credentials, localhost, internal TLDs,
 * IPv4 private/loopback/link-local/metadata/CGNAT/broadcast ranges, IPv6 private/loopback/mapped ranges,
 * and obfuscated numeric/hex/octal IP representations.
 * @param {string} url
 * @returns {{ ok: boolean, cleanUrl?: string, error?: string }}
 */
export function validateSafeFetchUrl(url) {
  const basic = validateExternalUrl(url);
  if (!basic.ok) return basic;

  let parsed;
  try {
    parsed = new URL(basic.cleanUrl);
  } catch {
    return { ok: false, error: 'صيغة الرابط غير صالحة' };
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, '');
  if (!hostname || /[\s\r\n\t]/.test(hostname)) {
    return { ok: false, error: 'اسم المضيف غير صالح' };
  }

  // Block localhost and internal suffixes
  if (
    hostname === 'localhost' ||
    hostname === 'metadata.google.internal' ||
    hostname === 'metadata' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.arpa') ||
    hostname.endsWith('.corp') ||
    hostname.endsWith('.home') ||
    hostname.endsWith('.lan')
  ) {
    return { ok: false, error: 'النطاقات المحلية والداخلية محظورة' };
  }

  // Block IPv6 literals that are loopback, unspecified, link-local, unique-local, multicast,
  // IPv4-mapped, NAT64 (64:ff9b::/96), or 6to4 (2002::/16)
  const bareHost = hostname.startsWith('[') && hostname.endsWith(']')
    ? hostname.slice(1, -1)
    : hostname;

  if (bareHost.includes(':')) {
    if (
      bareHost === '::' ||
      bareHost === '::1' ||
      bareHost === '0:0:0:0:0:0:0:0' ||
      bareHost === '0:0:0:0:0:0:0:1' ||
      bareHost.includes('%') ||
      bareHost.startsWith('::ffff:') ||
      bareHost.startsWith('0:0:0:0:0:ffff:') ||
      bareHost.startsWith('64:ff9b:') ||
      bareHost.startsWith('2002:') ||
      /^f[cd][0-9a-f]{2}:/i.test(bareHost) ||
      /^fe[89ab][0-9a-f]:/i.test(bareHost) ||
      /^ff[0-9a-f]{2}:/i.test(bareHost)
    ) {
      return { ok: false, error: 'عناوين IPv6 المحلية والداخلية محظورة' };
    }
  }

  // Block numeric / hex / octal single-token IP bypasses
  if (/^(0x[0-9a-f]+|0[0-7]+|\d+)$/i.test(bareHost)) {
    return { ok: false, error: 'صيغ عناوين IP الرقمية محظورة' };
  }

  // Block dotted IPv4 with hex/octal octets or private/reserved ranges
  const parts = bareHost.split('.');
  if (parts.length === 4 && parts.every((p) => /^(0x[0-9a-f]+|\d+)$/i.test(p))) {
    const octets = parts.map((p) => {
      if (/^0x/i.test(p)) return parseInt(p, 16);
      if (p.length > 1 && p.startsWith('0')) return parseInt(p, 8);
      return Number(p);
    });
    if (octets.some((o) => !Number.isFinite(o) || o < 0 || o > 255)) {
      return { ok: false, error: 'عنوان IP غير صالح' };
    }
    const [o1, o2] = octets;
    if (
      o1 === 0 ||
      o1 === 127 ||
      o1 === 10 ||
      (o1 === 172 && o2 >= 16 && o2 <= 31) ||
      (o1 === 192 && o2 === 168) ||
      (o1 === 169 && o2 === 254) ||
      (o1 === 100 && o2 >= 64 && o2 <= 127) ||
      o1 >= 224
    ) {
      return { ok: false, error: 'عناوين الشبكات الخاصة والمحلية محظورة' };
    }
  }

  return { ok: true, cleanUrl: parsed.href };
}

/**
 * Saudi construction & procurement synonym groups for instant need-to-supplier matching.
 * Each group contains equivalent Arabic/English Saudi market terms.
 */
export const SAUDI_CONSTRUCTION_SYNONYMS = {
  aggregates_landscape: [
    'حصى', 'بحص', 'صلبوخ', 'زيرو', 'كنكري', 'كسارة', 'كسارات', 'مقالع',
    'مشاتل', 'مشتل', 'زراعة', 'زرع', 'لاندسكيب', 'تنسيق حدائق', 'تربة زراعية',
    'بتموس', 'ثيل', 'نجيلة', 'نباتات', 'اشجار', 'شبكات ري', 'ري', 'gravel', 'aggregate', 'landscape', 'nursery'
  ],
  sand_backfill: [
    'بطحاء', 'رمل', 'رمل احمر', 'رمل ابيض', 'دفان', 'صبيز', 'سبيس', 'ردم',
    'تريلا', 'سقس', 'دينا', 'قلاب', 'sand', 'backfill', 'subbase'
  ],
  steel_rebar: [
    'حديد', 'سابك', 'تسليح', 'حديد تسليح', 'شينكو', 'صاج', 'ستيل', 'تيوبات',
    'جسور حديد', 'هناجر', 'شبك', 'مسامير', 'اسلاك ربط', 'steel', 'rebar', 'metal'
  ],
  concrete_blocks: [
    'خرسانة', 'خرسانة جاهزة', 'بلوك', 'بلك', 'طوب', 'سيبوركس', 'بركاني',
    'اسمنت', 'اليمامة', 'صب', 'مضخة خرسانة', 'بلاط ارصفة', 'انترلوك', 'بردورات',
    'concrete', 'ready mix', 'block', 'cement', 'interlock'
  ],
  insulation_paints: [
    'سافيتو', 'عزل', 'عزل مائي', 'عزل حراري', 'فوم', 'بيتومين', 'لفائف',
    'جوتن', 'الجزيرة', 'دهانات', 'بوية', 'معجون', 'ايبوكسي', 'مواد كيميائية',
    'insulation', 'waterproofing', 'paint', 'coating', 'epoxy'
  ],
  stone_tiles: [
    'رخام', 'بورسلان', 'سيراميك', 'جرانيت', 'حجر', 'حجر الرياض', 'حجر طبيعي',
    'بلاط', 'تيرازو', 'موزاييك', 'غراء بلاط', 'ترويبة', 'marble', 'porcelain', 'ceramic', 'granite', 'stone', 'tiles'
  ],
  electrical_lighting: [
    'كهرباء', 'كابلات', 'اسلاك', 'انارة', 'اضاءة', 'كشافات', 'مفاتيح', 'افياش',
    'لوحات توزيع', 'قواطع', 'الفنار', 'الرياض للكابلات', 'ليد', 'electrical', 'cables', 'lighting', 'switchgear'
  ],
  plumbing_sanitary: [
    'سباكة', 'مواسير', 'انابيب', 'صحيات', 'ادوات صحية', 'خزانات', 'مضخات',
    'سخانات', 'حراري', 'نبرو', 'تحويل', 'مغاسل', 'خلاطات', 'plumbing', 'pipes', 'sanitary', 'pvc', 'ppr', 'pumps'
  ],
  hvac_mechanical: [
    'تكييف', 'مكيفات', 'دكت', 'مجاري هواء', 'شيلر', 'مخفي', 'سبليت', 'كاسيت',
    'مراوح شفط', 'تبريد', 'hvac', 'duct', 'chiller', 'ac', 'ventilation'
  ],
  aluminum_glass_wood: [
    'المنيوم', 'الومنيوم', 'زجاج', 'سكريت', 'ابواب', 'شبابيك', 'نوافذ',
    'كلادينج', 'واجهات', 'خشب', 'ابواب خشب', 'wpc', 'باركيه', 'aluminum', 'glass', 'doors', 'windows', 'cladding', 'wood'
  ],
  gypsum_ceiling: [
    'جبس', 'جبسمبورد', 'اسقف', 'اسقف مستعارة', 'ديكور', 'قواطع جبسية', 'gypsum', 'ceiling', 'drywall'
  ],
  fire_safety: [
    'سلامة', 'اطفاء', 'حريق', 'رش الي', 'انذار حريق', 'طفايات', 'مضخات حريق', 'firefighting', 'safety', 'sprinkler'
  ]
};

const NORMALIZED_SYNONYM_GROUPS = Object.values(SAUDI_CONSTRUCTION_SYNONYMS).map((group) =>
  group.map((term) => normalizeArabicSearch(term)).filter(Boolean)
);

/**
 * Expands a user need query into normalized Saudi construction keywords.
 * @param {string} query
 * @returns {string[]}
 */
export function expandNeedKeywords(query) {
  const norm = normalizeArabicSearch(query);
  if (!norm) return [];

  const tokens = norm.split(' ').filter((t) => t.length >= 2);
  const expanded = new Set([norm, ...tokens]);

  for (const group of NORMALIZED_SYNONYM_GROUPS) {
    const matched = group.some((term) => {
      if (norm.includes(term)) return true;
      return tokens.some((tok) => tok === term || (tok.length >= 3 && (term.includes(tok) || tok.includes(term))));
    });
    if (matched) {
      for (const term of group) {
        expanded.add(term);
        if (expanded.size >= 32) break;
      }
    }
    if (expanded.size >= 32) break;
  }

  return Array.from(expanded);
}
