/**
 * Suppliers Quote Parser & Bulk CSV Importer Service (Milestone 2).
 * - Deterministic Arabic/English quote parser for WhatsApp, email, table, and CSV quotes
 *   with optional 8-second Workers AI fallback when heuristics find 0 items.
 * - RFC 4180 UTF-8 CSV parser with bilingual headers, formula-injection neutralization,
 *   Saudi phone classification, 2-digit CSI validation, and role_type validation.
 * - Triple-deduplicated bulk supplier importer against active `public.suppliers`.
 */

import { toCamelCase } from '../../utils/transformers.js';
import { sanitizeString, isValidEmail } from '../../core/validator.js';
import {
  normalizeArabicSearch,
  classifySaudiPhone,
  computeVatPrices,
  validateExternalUrl
} from './suppliers.utils.js';

const MAX_QUOTE_TEXT_LENGTH = 50000;
const MAX_AI_INPUT_LENGTH = 4000;
const MAX_PARSED_ITEMS = 50;
const MAX_CSV_ROWS = 200;
const AI_TIMEOUT_MS = 8000;

const VALID_ROLE_TYPES = ['manufacturer', 'distributor', 'wholesaler', 'retail', 'supply_install'];

const ROLE_TYPE_ALIASES = {
  manufacturer: 'manufacturer',
  factory: 'manufacturer',
  'مصنع': 'manufacturer',
  'شركه مصنعه': 'manufacturer',
  distributor: 'distributor',
  agent: 'distributor',
  'موزع': 'distributor',
  'وكيل': 'distributor',
  wholesaler: 'wholesaler',
  wholesale: 'wholesaler',
  'جمله': 'wholesaler',
  'تاجر جمله': 'wholesaler',
  'مورد': 'wholesaler',
  retail: 'retail',
  showroom: 'retail',
  'تجزئه': 'retail',
  'معرض': 'retail',
  'محل': 'retail',
  supply_install: 'supply_install',
  'supply and install': 'supply_install',
  'supply & install': 'supply_install',
  'توريد وتركيب': 'supply_install',
  'توريد و تركيب': 'supply_install'
};

const ARABIC_DIGIT_MAP = {
  '\u0660': '0', '\u0661': '1', '\u0662': '2', '\u0663': '3', '\u0664': '4',
  '\u0665': '5', '\u0666': '6', '\u0667': '7', '\u0668': '8', '\u0669': '9',
  '\u06F0': '0', '\u06F1': '1', '\u06F2': '2', '\u06F3': '3', '\u06F4': '4',
  '\u06F5': '5', '\u06F6': '6', '\u06F7': '7', '\u06F8': '8', '\u06F9': '9',
  '\u066B': '.', '\u066C': ','
};

/**
 * Saudi construction unit patterns ordered longest-first to avoid partial matches.
 * Each entry maps regex pattern text to a canonical unit label.
 */
const UNIT_PATTERNS = [
  { pattern: 'ردّ\\s*سقس|رد\\s*سقس|سقس', canonical: 'ردّ سقس' },
  { pattern: 'ردّ\\s*تريلا|رد\\s*تريلا|تريلا', canonical: 'ردّ تريلا' },
  { pattern: 'ردّ\\s*دينا|رد\\s*دينا|دينا', canonical: 'ردّ دينا' },
  { pattern: 'متر\\s*مكعب|م³|م3|m³|m3|cbm', canonical: 'م³' },
  { pattern: 'متر\\s*مربع|م²|م2|m²|m2|sqm', canonical: 'م²' },
  { pattern: 'متر\\s*طولي|م\\.ط|م\\s*ط|m\\.l|lm|rm', canonical: 'م.ط' },
  { pattern: 'طن|tonnes?|tons?|mt', canonical: 'طن' },
  { pattern: 'طبلية|طبليه|طبليات|pallets?', canonical: 'طبلية' },
  { pattern: 'ربطة|ربطه|ربطات|bundles?', canonical: 'ربطة' },
  { pattern: 'لفة|لفه|لفات|رول|rolls?', canonical: 'لفة' },
  { pattern: 'شوال|شوالات|كيس|أكياس|اكياس|bags?|sacks?', canonical: 'شوال' },
  { pattern: 'كرتونة|كرتونه|كرتون|كراتين|cartons?|box(?:es)?|ctn', canonical: 'كرتونة' },
  { pattern: 'حبة|حبه|حبات|قطعة|قطعه|قطع|pcs|pc|pieces?|units?|ea', canonical: 'حبة' },
  { pattern: 'ردّ|رد|قلاب|trips?|loads?', canonical: 'ردّ' },
  { pattern: 'جالون|جالونات|gallons?|gal', canonical: 'جالون' },
  { pattern: 'برميل|براميل|درام|drums?|pails?|buckets?', canonical: 'برميل' },
  { pattern: 'لوح|ألواح|الواح|sheets?|panels?', canonical: 'لوح' },
  { pattern: 'لتر|لترات|liters?|litres?|ltr', canonical: 'لتر' },
  { pattern: 'كجم|كيلو|kg', canonical: 'كجم' },
  { pattern: 'متر|meters?', canonical: 'م.ط' }
];

const UNIT_REGEX = new RegExp(
  `(?<![\\p{L}\\d])(${UNIT_PATTERNS.map((u) => u.pattern).join('|')})(?![\\p{L}\\d])`,
  'iu'
);

const CSV_HEADER_MAP = {
  'الاسم': 'name_ar',
  'اسم المورد': 'name_ar',
  'الاسم بالعربي': 'name_ar',
  'الاسم بالعربيه': 'name_ar',
  'المورد': 'name_ar',
  name_ar: 'name_ar',
  namear: 'name_ar',
  name: 'name_ar',
  supplier: 'name_ar',
  supplier_name: 'name_ar',
  'الاسم بالانجليزي': 'name_en',
  'الاسم بالانجليزيه': 'name_en',
  name_en: 'name_en',
  nameen: 'name_en',
  english_name: 'name_en',
  'المدينه': 'city',
  city: 'city',
  'الحي': 'district',
  'المنطقه': 'district',
  district: 'district',
  neighborhood: 'district',
  'الجوال': 'phone',
  'الهاتف': 'phone',
  'رقم الجوال': 'phone',
  'رقم الهاتف': 'phone',
  'التلفون': 'phone',
  phone: 'phone',
  mobile: 'phone',
  tel: 'phone',
  telephone: 'phone',
  'واتساب': 'whatsapp',
  'واتس اب': 'whatsapp',
  'الواتساب': 'whatsapp',
  whatsapp: 'whatsapp',
  wa: 'whatsapp',
  'البريد': 'email',
  'البريد الالكتروني': 'email',
  'الايميل': 'email',
  email: 'email',
  'e mail': 'email',
  'التصنيف': 'csi_divisions',
  'التصنيفات': 'csi_divisions',
  csi: 'csi_divisions',
  csi_divisions: 'csi_divisions',
  csidivisions: 'csi_divisions',
  divisions: 'csi_divisions',
  category: 'csi_divisions',
  'الدور': 'role_type',
  'النوع': 'role_type',
  'نوع المورد': 'role_type',
  role_type: 'role_type',
  roletype: 'role_type',
  role: 'role_type',
  type: 'role_type',
  'الرقم الضريبي': 'vat_number',
  'الضريبي': 'vat_number',
  vat_number: 'vat_number',
  vatnumber: 'vat_number',
  vat: 'vat_number',
  tax_number: 'vat_number',
  'السجل التجاري': 'cr_number',
  'السجل': 'cr_number',
  cr_number: 'cr_number',
  crnumber: 'cr_number',
  cr: 'cr_number',
  'الموقع': 'website',
  'الموقع الالكتروني': 'website',
  'الرابط': 'website',
  website: 'website',
  url: 'website',
  web: 'website',
  'ملاحظات': 'notes',
  'الملاحظات': 'notes',
  notes: 'notes',
  note: 'notes',
  comments: 'notes'
};

/**
 * Converts Arabic-Indic digits and Arabic decimal/thousands separators to ASCII.
 * @param {string} str
 * @returns {string}
 */
function normalizeDigits(str) {
  return String(str || '').replace(/[\u0660-\u0669\u06F0-\u06F9\u066B\u066C]/g, (ch) => ARABIC_DIGIT_MAP[ch] || ch);
}

/**
 * Rounds a number to 2 decimal places safely.
 * @param {number} n
 * @returns {number}
 */
function round2(n) {
  return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
}

/**
 * Parses a numeric token that may contain thousands commas.
 * @param {string|number} raw
 * @returns {number}
 */
function parseNumericToken(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  const cleaned = normalizeDigits(String(raw || ''))
    .replace(/,/g, '')
    .replace(/\s+/g, '')
    .trim();
  if (!cleaned || !/^-?\d+(?:\.\d+)?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

/**
 * Maps a raw unit token to its canonical Saudi construction unit label.
 * @param {string} rawUnit
 * @returns {string}
 */
function canonicalizeUnit(rawUnit) {
  const text = normalizeDigits(String(rawUnit || '')).trim();
  if (!text) return 'حبة';
  for (const entry of UNIT_PATTERNS) {
    const rx = new RegExp(`^(?:${entry.pattern})$`, 'iu');
    if (rx.test(text)) return entry.canonical;
  }
  const embedded = text.match(UNIT_REGEX);
  if (embedded) {
    for (const entry of UNIT_PATTERNS) {
      const rx = new RegExp(`^(?:${entry.pattern})$`, 'iu');
      if (rx.test(embedded[1])) return entry.canonical;
    }
  }
  return sanitizeString(text).slice(0, 30) || 'حبة';
}

/**
 * Detects VAT inclusion and VAT rate cues in a text snippet.
 * Checks explicit "excluding VAT" cues before "including VAT" to prevent false positives.
 * @param {string} text
 * @returns {{ vatIncluded: boolean | null, vatRate: number | null }}
 */
function detectVatCues(text) {
  const norm = normalizeDigits(String(text || ''));
  let vatIncluded = null;
  let vatRate = null;

  const exclPatterns = [
    /غير\s*شامل(?:\s*الضريبة|\s*للضريبة|\s*ضريبة)?/i,
    /بدون\s*(?:ال)?ضريبة/i,
    /لا\s*يشمل\s*(?:ال)?ضريبة/i,
    /قبل\s*الضريبة/i,
    /excl(?:uding)?\.?\s*(?:of\s*)?vat/i,
    /ex\.?\s*vat/i,
    /without\s*vat/i,
    /\+\s*(?:\d{1,2}\s*%\s*)?vat/i,
    /\+\s*15\s*%/i
  ];

  const inclPatterns = [
    /شامل(?:\s*الضريبة|\s*للضريبة|\s*ضريبة)?/i,
    /مع\s*الضريبة/i,
    /بعد\s*الضريبة/i,
    /incl(?:uding)?\.?\s*vat/i,
    /inc\.?\s*vat/i,
    /vat\s*incl(?:uded)?/i,
    /with\s*vat/i
  ];

  if (exclPatterns.some((rx) => rx.test(norm))) {
    vatIncluded = false;
  } else if (inclPatterns.some((rx) => rx.test(norm))) {
    vatIncluded = true;
  }

  const rateMatch = norm.match(/(?:ضريبة|vat)[^\d\n]{0,16}(\d{1,2}(?:\.\d{1,2})?)\s*%|(\d{1,2}(?:\.\d{1,2})?)\s*%[^\n]{0,16}(?:ضريبة|vat)/i)
    || norm.match(/\b(15|5|0)\s*%/);
  if (rateMatch) {
    const parsedRate = Number(rateMatch[1] || rateMatch[2]);
    if (Number.isFinite(parsedRate) && parsedRate >= 0 && parsedRate <= 100) {
      vatRate = parsedRate;
    }
  }

  return { vatIncluded, vatRate };
}

/**
 * Formats a Date object as YYYY-MM-DD in UTC.
 * @param {Date} date
 * @returns {string}
 */
function formatIsoDate(date) {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Normalizes a date string (YYYY-MM-DD, YYYY/MM/DD, DD/MM/YYYY, DD-MM-YYYY) to YYYY-MM-DD.
 * @param {string} raw
 * @returns {string | null}
 */
function parseDateString(raw) {
  const s = normalizeDigits(String(raw || '')).trim();
  let match = s.match(/\b(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }
  match = s.match(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})\b/);
  if (match) {
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }
  return null;
}

/**
 * Extracts document-level quote metadata (VAT, delivery fee, lead time, validity).
 * @param {string} text
 * @param {boolean} defaultVatIncluded
 * @param {number} defaultVatRate
 * @returns {{ vatIncluded: boolean, vatRate: number, deliveryFee: number, leadTimeDays: number | null, validUntil: string | null }}
 */
function extractDocumentMetadata(text, defaultVatIncluded, defaultVatRate) {
  const norm = normalizeDigits(text);
  const vatCues = detectVatCues(norm);
  const vatIncluded = vatCues.vatIncluded !== null ? vatCues.vatIncluded : Boolean(defaultVatIncluded);
  const vatRate = vatCues.vatRate !== null ? vatCues.vatRate : defaultVatRate;

  // Delivery fee
  let deliveryFee = 0;
  const lines = norm.split(/\r?\n/);
  for (const line of lines) {
    if (/(?:توصيل|نقل|شحن|delivery|transport|shipping|freight)/i.test(line)) {
      if (/(?:مجاني|مجاناً|مجانا|شامل\s*التوصيل|بدون\s*رسوم|free\s*delivery|delivery\s*included)/i.test(line)) {
        deliveryFee = 0;
        continue;
      }
      const feeMatch = line.match(/(?:توصيل|التوصيل|نقل|النقل|شحن|delivery|transport|shipping|freight)[^\d\n]{0,20}(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/i)
        || line.match(/(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s*(?:ريال|ر\.س\.?|رس|sar|sr)/i);
      if (feeMatch) {
        const fee = parseNumericToken(feeMatch[1]);
        if (Number.isFinite(fee) && fee >= 0 && fee <= 1000000) {
          deliveryFee = round2(fee);
          break;
        }
      }
    }
  }

  // Lead time in days
  let leadTimeDays = null;
  const leadDaysMatch = norm.match(/(?:مدة\s*(?:التوريد|التسليم|التنفيذ)|التوريد|التسليم|خلال|lead\s*time|delivery\s*(?:in|time))[^\d\n]{0,20}(?:\d+\s*[-–إلىto]+\s*)?(\d{1,3})\s*(?:أيام|ايام|يوم|working\s*days?|business\s*days?|days?)/i)
    || norm.match(/(?:\d+\s*[-–إلىto]+\s*)?(\d{1,3})\s*(?:أيام\s*عمل|ايام\s*عمل|working\s*days?|business\s*days?)/i);
  if (leadDaysMatch) {
    const days = Number(leadDaysMatch[1]);
    if (Number.isFinite(days) && days >= 0 && days <= 365) {
      leadTimeDays = days;
    }
  } else {
    const leadWeeksMatch = norm.match(/(?:مدة\s*(?:التوريد|التسليم)|التوريد|التسليم|خلال|lead\s*time)[^\d\n]{0,20}(\d{1,2})\s*(?:أسابيع|اسابيع|weeks?)/i);
    if (leadWeeksMatch) {
      const weeks = Number(leadWeeksMatch[1]);
      if (Number.isFinite(weeks) && weeks > 0 && weeks <= 52) {
        leadTimeDays = weeks * 7;
      }
    } else if (/(?:مدة\s*(?:التوريد|التسليم)|التوريد|التسليم|خلال)[^\n]{0,15}أسبوعين|اسبوعين/i.test(norm)) {
      leadTimeDays = 14;
    } else if (/(?:مدة\s*(?:التوريد|التسليم)|التوريد|التسليم|خلال)[^\n]{0,15}(?:أسبوع|اسبوع)/i.test(norm)) {
      leadTimeDays = 7;
    }
  }

  // Validity date
  let validUntil = null;
  const validityClause = norm.match(/(?:صالح\s*حتى|ساري\s*حتى|صلاحية\s*(?:العرض\s*)?(?:حتى)?|valid\s*(?:until|thru|till)|expir(?:es|y))[^\n]{0,40}/i);
  if (validityClause) {
    validUntil = parseDateString(validityClause[0]);
  }
  if (!validUntil) {
    const validForDays = norm.match(/(?:صالح\s*لمدة|صلاحية\s*العرض|ساري\s*لمدة|valid\s*for)[^\d\n]{0,15}(\d{1,3})\s*(?:أيام|ايام|يوم|days?)/i);
    if (validForDays) {
      const days = Number(validForDays[1]);
      if (Number.isFinite(days) && days > 0 && days <= 365) {
        const d = new Date();
        d.setUTCDate(d.getUTCDate() + days);
        validUntil = formatIsoDate(d);
      }
    }
  }

  return { vatIncluded, vatRate, deliveryFee, leadTimeDays, validUntil };
}

/**
 * Checks whether a line is a non-item metadata, total, greeting, or header line.
 * @param {string} line
 * @returns {boolean}
 */
function isMetadataOrTotalLine(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length < 3) return true;
  const skipPatterns = [
    /^(?:السلام\s*عليكم|تحية\s*طيبة|الأخوة|السادة|مرحبا|أهلاً|اهلا|شكراً|شكرا|مع\s*التحية|وتقبلوا|dear|hello|hi|regards|thanks)(?![\p{L}])/iu,
    /^(?:عرض\s*سعر|تسعيرة|quotation|quote|rfq|فاتورة|invoice)(?![\p{L}])/iu,
    /^(?:الإجمالي|الاجمالي|المجموع|صافي\s*القيمة|مجموع|ضريبة\s*القيمة|الضريبة|الخصم|sub\s*-?\s*total|grand\s*total|total|net\s*total|vat\s*amount|tax|discount)(?![\p{L}])/iu,
    /^(?:التوصيل|توصيل|النقل|نقل|الشحن|شحن|أجور\s*النقل|رسوم\s*التوصيل|delivery|transport|shipping|freight)(?![\p{L}])/iu,
    /^(?:صالح\s*(?:حتى|لمدة)|ساري\s*(?:حتى|لمدة)|العرض\s*صالح|هذا\s*العرض\s*صالح|صلاحية|مدة\s*التوريد|مدة\s*التسليم|شروط\s*الدفع|الدفع|valid\s*(?:until|thru|till|for)|validity|expir(?:es|y)|lead\s*time|payment\s*terms)(?![\p{L}])/iu,
    /^(?:الرقم\s*الضريبي|السجل\s*التجاري|الآيبان|الايبان|iban|vat\s*no|cr\s*no|phone|tel|mobile|email|جوال|هاتف|واتساب)(?![\p{L}])/iu,
    /^(?:الأسعار|الاسعار|ملاحظة|ملاحظات|note|notes)\s*[:：-]?\s*(?:شامل|غير\s*شامل|incl|excl)/iu
  ];
  return skipPatterns.some((rx) => rx.test(trimmed));
}

/**
 * Builds a structured quote item with VAT prices and bounded confidence.
 * @param {{ nameAr: string, qty: number, unit: string, unitPrice: number, vatIncluded: boolean, vatRate: number, confidence: number }} raw
 * @returns {{ nameAr: string, qty: number, unit: string, unitPrice: number, vatIncluded: boolean, vatRate: number, netPriceExclVat: number, grossPriceInclVat: number, confidence: number } | null}
 */
function buildQuoteItem(raw) {
  const nameAr = sanitizeString(String(raw.nameAr || ''))
    .replace(/^[\s\-–—•*|:：/\\.,،]+|[\s\-–—•*|:：/\\.,،]+$/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 200);
  const unitPrice = Number(raw.unitPrice);
  const qty = Number(raw.qty);

  if (!nameAr || nameAr.length < 2) return null;
  if (!Number.isFinite(unitPrice) || unitPrice <= 0 || unitPrice > 1e9) return null;

  const safeQty = Number.isFinite(qty) && qty > 0 && qty <= 1e7 ? round2(qty) : 1;
  const safePrice = round2(unitPrice);
  const unit = canonicalizeUnit(raw.unit);
  const vatIncluded = Boolean(raw.vatIncluded);
  const vatRate = Number.isFinite(Number(raw.vatRate)) && Number(raw.vatRate) >= 0 ? Number(raw.vatRate) : 15;
  const vat = computeVatPrices(safePrice, vatIncluded, vatRate);
  const confidence = round2(Math.min(0.98, Math.max(0.3, Number(raw.confidence) || 0.6)));

  return {
    nameAr,
    qty: safeQty,
    unit,
    unitPrice: safePrice,
    vatIncluded,
    vatRate: vat.vatRate,
    netPriceExclVat: vat.netPriceExclVat,
    grossPriceInclVat: vat.grossPriceInclVat,
    confidence
  };
}

/**
 * Splits a tabular quote line by delimiter while ignoring numeric thousands-separator commas
 * (e.g., `2,850` or `120,000`) when delimiter is `,`.
 * @param {string} line
 * @param {string} delim
 * @returns {string[]}
 */
function splitTabularLine(line, delim) {
  if (delim !== ',') {
    return line.split(delim).map((c) => c.trim());
  }
  const cols = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === ',' && !inQuotes) {
      const prevDigit = i > 0 && /\d/.test(line[i - 1]);
      const nextThreeDigits = /^\d{3}(?!\d)/.test(line.slice(i + 1));
      if (prevDigit && nextThreeDigits) {
        current += ch;
        continue;
      }
      cols.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cols.push(current.trim());
  return cols;
}

/**
 * Attempts to parse tabular/delimited quote lines (TSV, pipe-delimited, CSV, semicolon).
 * @param {string[]} lines
 * @param {{ vatIncluded: boolean, vatRate: number }} docMeta
 * @returns {Array<object>}
 */
function parseTabularQuote(lines, docMeta) {
  const delimiters = ['\t', '|', ';', ','];
  let bestDelim = null;
  let bestCount = 0;

  for (const delim of delimiters) {
    const matchingLines = lines.filter((line) => {
      const cols = splitTabularLine(line, delim);
      return cols.length >= 2 && cols.filter((c) => c.trim()).length >= 2;
    });
    if (matchingLines.length >= 2 && matchingLines.length > bestCount) {
      bestCount = matchingLines.length;
      bestDelim = delim;
    }
  }

  if (!bestDelim) return [];

  const rows = lines
    .map((line) => splitTabularLine(line, bestDelim))
    .filter((cols) => cols.length >= 2 && cols.some(Boolean));

  if (rows.length < 2) return [];

  // Detect optional header row
  let colMap = null;
  let startIdx = 0;
  const firstRowNorm = rows[0].map((c) => normalizeArabicSearch(c));
  const looksLikeHeader = firstRowNorm.some((c) =>
    /^(?:الصنف|البند|الماده|الوصف|البيان|item|description|material|product|name)$/.test(c)
  ) && firstRowNorm.some((c) =>
    /^(?:السعر|سعر الوحده|سعر|القيمه|الكميه|الوحده|price|unit price|rate|qty|quantity|unit|total)$/.test(c)
  );

  if (looksLikeHeader) {
    startIdx = 1;
    colMap = { name: -1, qty: -1, unit: -1, price: -1, total: -1 };
    firstRowNorm.forEach((h, idx) => {
      if (colMap.name === -1 && /(?:الصنف|البند|الماده|الوصف|البيان|item|description|material|product|name)/.test(h)) {
        colMap.name = idx;
      } else if (colMap.qty === -1 && /(?:الكميه|العدد|qty|quantity|count)/.test(h)) {
        colMap.qty = idx;
      } else if (colMap.unit === -1 && /(?:الوحده|unit|uom)/.test(h)) {
        colMap.unit = idx;
      } else if (colMap.price === -1 && /(?:سعر الوحده|السعر الإفرادي|السعر|سعر|unit price|rate|price)/.test(h)) {
        colMap.price = idx;
      } else if (colMap.total === -1 && /(?:الاجمالي|المجموع|القيمه|total|amount)/.test(h)) {
        colMap.total = idx;
      }
    });
  }

  const items = [];
  for (let i = startIdx; i < rows.length && items.length < MAX_PARSED_ITEMS; i++) {
    const cols = rows[i];
    const joined = cols.join(' ');
    if (isMetadataOrTotalLine(joined)) continue;

    const lineVat = detectVatCues(joined);
    const vatIncluded = lineVat.vatIncluded !== null ? lineVat.vatIncluded : docMeta.vatIncluded;
    const vatRate = lineVat.vatRate !== null ? lineVat.vatRate : docMeta.vatRate;

    let nameAr = '';
    let qty = 1;
    let unit = 'حبة';
    let unitPrice = NaN;
    let hasUnit = false;
    let hasQty = false;

    if (colMap && colMap.name !== -1) {
      nameAr = cols[colMap.name] || '';
      if (colMap.qty !== -1 && cols[colMap.qty]) {
        const q = parseNumericToken(cols[colMap.qty].replace(/[^\d.,]/g, ''));
        if (Number.isFinite(q) && q > 0) {
          qty = q;
          hasQty = true;
        }
      }
      if (colMap.unit !== -1 && cols[colMap.unit]) {
        unit = canonicalizeUnit(cols[colMap.unit]);
        hasUnit = true;
      }
      if (colMap.price !== -1 && cols[colMap.price]) {
        const p = parseNumericToken(cols[colMap.price].replace(/(?:ريال|ر\.س\.?|رس|sar|sr)/gi, '').replace(/[^\d.,]/g, ''));
        if (Number.isFinite(p) && p > 0) unitPrice = p;
      }
      if (!Number.isFinite(unitPrice) && colMap.total !== -1 && cols[colMap.total]) {
        const t = parseNumericToken(cols[colMap.total].replace(/(?:ريال|ر\.س\.?|رس|sar|sr)/gi, '').replace(/[^\d.,]/g, ''));
        if (Number.isFinite(t) && t > 0) unitPrice = t / qty;
      }
    } else {
      // Heuristic column inference when no header row is present
      const numericCols = [];
      for (let c = 0; c < cols.length; c++) {
        const cell = cols[c];
        if (!cell) continue;
        // Skip pure row index like "1" in column 0
        if (c === 0 && /^\d{1,2}\.?$/.test(cell)) continue;
        const unitOnly = cell.match(UNIT_REGEX);
        if (unitOnly && cell.replace(UNIT_REGEX, '').trim().length <= 2) {
          unit = canonicalizeUnit(unitOnly[1]);
          hasUnit = true;
          continue;
        }
        const strippedPrice = cell.replace(/(?:ريال|ر\.س\.?|رس|sar|sr)/gi, '').trim();
        const num = parseNumericToken(strippedPrice);
        if (Number.isFinite(num) && num > 0) {
          numericCols.push({ idx: c, value: num, hasCurrency: /(?:ريال|ر\.س\.?|رس|sar|sr)/i.test(cell) });
        } else if (!nameAr && cell.length >= 2) {
          nameAr = cell;
        }
      }

      if (numericCols.length === 1) {
        unitPrice = numericCols[0].value;
      } else if (numericCols.length >= 2) {
        const currencyCol = numericCols.find((n) => n.hasCurrency);
        if (currencyCol) {
          unitPrice = currencyCol.value;
          const other = numericCols.find((n) => n !== currencyCol);
          if (other) {
            qty = other.value;
            hasQty = true;
          }
        } else {
          qty = numericCols[0].value;
          hasQty = true;
          unitPrice = numericCols[1].value;
        }
      }
    }

    if (!hasUnit && nameAr) {
      const unitInName = nameAr.match(UNIT_REGEX);
      if (unitInName) {
        unit = canonicalizeUnit(unitInName[1]);
        hasUnit = true;
      }
    }

    const built = buildQuoteItem({
      nameAr,
      qty,
      unit,
      unitPrice,
      vatIncluded,
      vatRate,
      confidence: 0.72 + (hasUnit ? 0.12 : 0) + (hasQty ? 0.08 : 0) + (looksLikeHeader ? 0.06 : 0)
    });
    if (built) items.push(built);
  }

  return items;
}

/**
 * Parses a single freeform Arabic or English quote line into a structured item.
 * Masks dimension/grade tokens (e.g., 60x60, 16mm, 20سم, C35) before number extraction.
 * @param {string} rawLine
 * @param {{ vatIncluded: boolean, vatRate: number }} docMeta
 * @returns {object | null}
 */
function parseFreeformQuoteLine(rawLine, docMeta) {
  let line = normalizeDigits(rawLine)
    .replace(/^\s*(?:\d{1,2}\s*[.)-]|[-–—*\u2022\u25AA\u25BA])\s*/, '')
    .trim();

  if (!line || isMetadataOrTotalLine(line)) return null;

  const lineVat = detectVatCues(line);
  const vatIncluded = lineVat.vatIncluded !== null ? lineVat.vatIncluded : docMeta.vatIncluded;
  const vatRate = lineVat.vatRate !== null ? lineVat.vatRate : docMeta.vatRate;

  // Strip inline VAT phrases so they don't pollute item name or numbers
  const workLine = line
    .replace(/(?:غير\s*)?شامل(?:\s*الضريبة|\s*للضريبة|\s*ضريبة)?/gi, ' ')
    .replace(/(?:excl(?:uding)?|incl(?:uding)?|ex|inc)\.?\s*(?:of\s*)?vat/gi, ' ')
    .replace(/\b\d{1,2}\s*%/g, ' ')
    .trim();

  // Mask dimensions/specs so they aren't confused with qty or unitPrice.
  // Keep spaced "qty x price" (e.g., "100 x 18") unmasked unless followed by a dimension unit.
  const masked = workLine
    .replace(/\b\d+(?:\.\d+)?[xX×*]\d+(?:\.\d+)?(?:[xX×*]\d+(?:\.\d+)?)?(?:\s*(?:سم|مم|ملم|cm|mm|m))?\b/gi, ' __DIM__ ')
    .replace(/\b\d+(?:\.\d+)?\s*[xX×*]\s*\d+(?:\.\d+)?\s*(?:سم|مم|ملم|cm|mm)\b/gi, ' __DIM__ ')
    .replace(/\b\d+(?:\.\d+)?\s*(?:مم|ملم|سم|بوصة|انش|mm|cm|inch|")\b/gi, ' __DIM__ ')
    .replace(/\b[A-Za-z]\d{2,4}\b/g, ' __GRADE__ ');

  let unitPrice = NaN;
  let qty = 1;
  let unit = 'حبة';
  let hasCurrency = false;
  let hasUnit = false;
  let hasQty = false;

  const tokensToRemove = [];

  // 1. Detect explicit unit
  const unitMatch = masked.match(UNIT_REGEX);
  if (unitMatch) {
    unit = canonicalizeUnit(unitMatch[1]);
    hasUnit = true;
  }

  // 2. Detect explicit price with currency or price keyword
  const priceWithCurrency = masked.match(
    /(?:(?:بسعر|السعر|سعر|بـ)\s+|[@×x=:]\s*)?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s*(?:ريال(?:\s*سعودي)?|ر\.س\.?|(?<![\p{L}])رس(?![\p{L}])|(?<![\p{L}])sar(?![\p{L}])|(?<![\p{L}])sr(?![\p{L}]))(?:\s*\/\s*[\p{L}\d.²³]+)?/iu
  );
  if (priceWithCurrency) {
    unitPrice = parseNumericToken(priceWithCurrency[1]);
    hasCurrency = true;
    tokensToRemove.push(priceWithCurrency[0].trim());
  }

  if (!Number.isFinite(unitPrice)) {
    const priceWithCue = masked.match(
      /(?<![\p{L}])(?:بسعر|السعر|سعر|بـ|price|rate|@)\s*[:：-]?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/iu
    );
    if (priceWithCue) {
      unitPrice = parseNumericToken(priceWithCue[1]);
      tokensToRemove.push(priceWithCue[0].trim());
    }
  }

  // 3. Detect quantity + unit pair (e.g., "120 م³", "25 طن", "200 m2")
  const qtyUnitRegex = new RegExp(
    `(?:(?<![\\p{L}])(?:الكمية|كمية|عدد|qty|quantity)\\s*[:：-]?\\s*)?(\\d{1,3}(?:,\\d{3})*(?:\\.\\d{1,2})?|\\d+(?:\\.\\d{1,2})?)\\s*(${UNIT_PATTERNS.map((u) => u.pattern).join('|')})(?![\\p{L}\\d])`,
    'iu'
  );
  const qtyUnitMatch = masked.match(qtyUnitRegex);
  if (qtyUnitMatch) {
    const candidateQty = parseNumericToken(qtyUnitMatch[1]);
    if (Number.isFinite(candidateQty) && candidateQty > 0) {
      // Ensure we didn't re-match the price number itself
      if (!Number.isFinite(unitPrice) || candidateQty !== unitPrice || masked.indexOf(qtyUnitMatch[0]) !== masked.indexOf(tokensToRemove[0] || '\0')) {
        qty = candidateQty;
        unit = canonicalizeUnit(qtyUnitMatch[2]);
        hasQty = true;
        hasUnit = true;
        tokensToRemove.push(qtyUnitMatch[0].trim());
      }
    }
  }

  // 4. Detect explicit "qty x price" pattern (e.g. "100 × 245" or "50 x 185")
  if (!Number.isFinite(unitPrice)) {
    const multMatch = masked.match(/(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s*[×xX*]\s*(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/);
    if (multMatch) {
      const a = parseNumericToken(multMatch[1]);
      const b = parseNumericToken(multMatch[2]);
      if (Number.isFinite(a) && Number.isFinite(b) && a > 0 && b > 0) {
        if (!hasQty) {
          qty = a;
          hasQty = true;
        }
        unitPrice = b;
        tokensToRemove.push(multMatch[0]);
      }
    }
  }

  // 5. Fallback: trailing standalone number as price (e.g., "دهان جوتن 50 جالون 185")
  if (!Number.isFinite(unitPrice)) {
    let remaining = masked;
    for (const tok of tokensToRemove) {
      remaining = remaining.replace(tok, ' ');
    }
    const nums = Array.from(remaining.matchAll(/\b(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\b/g))
      .map((m) => ({ text: m[0], val: parseNumericToken(m[1]) }))
      .filter((n) => Number.isFinite(n.val) && n.val > 0);
    if (nums.length >= 1) {
      const lastNum = nums[nums.length - 1];
      unitPrice = lastNum.val;
      tokensToRemove.push(lastNum.text);
      if (!hasQty && nums.length >= 2) {
        qty = nums[0].val;
        hasQty = true;
        tokensToRemove.push(nums[0].text);
      }
    }
  }

  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return null;

  // 6. Clean item name by removing extracted price/qty/currency/unit phrases from workLine
  let nameCandidate = workLine;
  for (const tok of tokensToRemove) {
    if (tok && tok.trim()) {
      nameCandidate = nameCandidate.replace(tok, ' ');
    }
  }
  nameCandidate = nameCandidate
    .replace(/(?<![\p{L}])(?:الكمية|كمية|السعر|بسعر|سعر|للمتر\s*المربع|للمتر\s*المكعب|للمتر|ريال(?:\s*سعودي)?|ر\.س\.?|رس|sar|sr|qty|quantity|price|rate)(?![\p{L}])/giu, ' ')
    .replace(/[@×|]/g, ' ')
    .replace(/\s*[-–—:/]\s*(?=$|\s*[-–—:/])/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (hasUnit && unitMatch && nameCandidate.length > unitMatch[1].length + 2) {
    nameCandidate = nameCandidate.replace(UNIT_REGEX, ' ').replace(/\s+/g, ' ').trim();
  }

  const confidence = 0.55
    + (hasCurrency ? 0.15 : 0)
    + (hasUnit ? 0.15 : 0)
    + (hasQty ? 0.1 : 0)
    + (nameCandidate.length >= 4 ? 0.03 : 0);

  return buildQuoteItem({
    nameAr: nameCandidate,
    qty,
    unit,
    unitPrice,
    vatIncluded,
    vatRate,
    confidence
  });
}

/**
 * Optional Workers AI fallback extraction when deterministic parsing finds 0 items.
 * Enforces an 8-second timeout, strict JSON sanitization, and 50-item cap.
 * @param {object} env
 * @param {string} rawText
 * @param {{ vatIncluded: boolean, vatRate: number }} docMeta
 * @returns {Promise<Array<object>>}
 */
async function extractQuoteWithAi(env, rawText, docMeta) {
  if (!env?.AI || typeof env.AI.run !== 'function') return [];
  const safeInput = sanitizeString(normalizeDigits(rawText)).slice(0, MAX_AI_INPUT_LENGTH);
  if (!safeInput) return [];

  let timer;
  try {
    const aiPromise = env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        {
          role: 'system',
          content: 'You are a Saudi construction quote parser. Extract line items from the supplier quote text and return ONLY a valid JSON array of objects with keys: nameAr (string), qty (number), unit (string), unitPrice (number), vatIncluded (boolean). No markdown, no explanations, max 50 items.'
        },
        {
          role: 'user',
          content: safeInput
        }
      ],
      max_tokens: 1200
    });

    const timeoutPromise = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('AI_TIMEOUT')), AI_TIMEOUT_MS);
    });

    const result = await Promise.race([aiPromise, timeoutPromise]);
    const responseText = String(result?.response || '').trim();
    if (!responseText) return [];

    // Extract JSON array safely even if wrapped in prose or fences
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];

    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed)) return [];

    const items = [];
    for (const entry of parsed.slice(0, MAX_PARSED_ITEMS)) {
      if (!entry || typeof entry !== 'object') continue;
      const built = buildQuoteItem({
        nameAr: entry.nameAr || entry.name || '',
        qty: entry.qty !== undefined ? entry.qty : 1,
        unit: entry.unit || 'حبة',
        unitPrice: entry.unitPrice !== undefined ? entry.unitPrice : entry.price,
        vatIncluded: typeof entry.vatIncluded === 'boolean' ? entry.vatIncluded : docMeta.vatIncluded,
        vatRate: docMeta.vatRate,
        confidence: 0.7
      });
      if (built) items.push(built);
    }

    return items;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Parses pasted WhatsApp, email, table, or CSV supplier quotes (Arabic & English).
 * Runs deterministic extraction first, with an optional 8-second Workers AI fallback
 * when 0 items are found and `options.env?.AI` is available.
 * @param {string} rawText
 * @param {{ defaultVatIncluded?: boolean, defaultVatRate?: number, env?: object | null }} [options]
 * @returns {Promise<{ items: Array<object>, summary: { itemCount: number, vatIncluded: boolean, deliveryFee: number, leadTimeDays: number | null, validUntil: string | null, currency: string }, source: 'heuristic' | 'ai' }>}
 */
export async function parseQuoteText(rawText, options = {}) {
  const defaultVatIncluded = Boolean(options.defaultVatIncluded);
  const rawRate = Number(options.defaultVatRate);
  const defaultVatRate = Number.isFinite(rawRate) && rawRate >= 0 && rawRate <= 100 ? rawRate : 15;
  const env = options.env || null;

  if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
    return {
      items: [],
      summary: {
        itemCount: 0,
        vatIncluded: defaultVatIncluded,
        deliveryFee: 0,
        leadTimeDays: null,
        validUntil: null,
        currency: 'SAR'
      },
      source: 'heuristic'
    };
  }

  const bounded = rawText.slice(0, MAX_QUOTE_TEXT_LENGTH);
  const docMeta = extractDocumentMetadata(bounded, defaultVatIncluded, defaultVatRate);
  const lines = normalizeDigits(bounded)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  // Stage 1: Deterministic tabular extraction
  let items = parseTabularQuote(lines, docMeta);

  // Stage 2: Deterministic freeform line-by-line extraction
  if (items.length === 0) {
    for (const line of lines) {
      if (items.length >= MAX_PARSED_ITEMS) break;
      const parsed = parseFreeformQuoteLine(line, docMeta);
      if (parsed) items.push(parsed);
    }
  }

  let source = 'heuristic';

  // Stage 3: Optional Workers AI fallback when deterministic extraction yields 0 items
  if (items.length === 0 && env?.AI && typeof env.AI.run === 'function') {
    const aiItems = await extractQuoteWithAi(env, bounded, docMeta);
    if (aiItems.length > 0) {
      items = aiItems.slice(0, MAX_PARSED_ITEMS);
      source = 'ai';
    }
  }

  return {
    items,
    summary: {
      itemCount: items.length,
      vatIncluded: docMeta.vatIncluded,
      deliveryFee: docMeta.deliveryFee,
      leadTimeDays: docMeta.leadTimeDays,
      validUntil: docMeta.validUntil,
      currency: 'SAR'
    },
    source
  };
}

/**
 * Neutralizes CSV formula-injection prefixes (`=`, `+`, `-`, `@`) while preserving
 * valid `+966` Saudi international phone numbers in phone/whatsapp columns.
 * @param {string} value
 * @param {boolean} [isPhoneField=false]
 * @returns {string}
 */
function neutralizeCsvCell(value, isPhoneField = false) {
  let clean = String(value || '').replace(/^[\t\r]+/, '').trim();
  if (!clean) return '';

  if (isPhoneField && /^\+966[\d\s\-()]+$/.test(normalizeDigits(clean))) {
    return sanitizeString(clean);
  }

  // Strip dangerous leading spreadsheet formula triggers iteratively
  while (/^[=+\-@]/.test(clean)) {
    clean = clean.slice(1).trim();
  }

  return sanitizeString(clean);
}

/**
 * Parses raw RFC 4180 CSV text into a 2D array of string cells.
 * Handles UTF-8 BOM, CRLF/LF, quoted fields, escaped quotes, and embedded commas/newlines.
 * @param {string} csvText
 * @param {string} delimiter
 * @returns {string[][]}
 */
function parseRawCsvRecords(csvText, delimiter = ',') {
  const records = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];

    if (inQuotes) {
      if (ch === '"') {
        if (csvText[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell);
      cell = '';
    } else if (ch === '\r') {
      if (csvText[i + 1] === '\n') i += 1;
      row.push(cell);
      records.push(row);
      row = [];
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      records.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    records.push(row);
  }

  return records.filter((r) => r.some((c) => String(c || '').trim() !== ''));
}

/**
 * Maps a raw CSV header string to a canonical supplier field name.
 * @param {string} header
 * @returns {string | null}
 */
function mapCsvHeader(header) {
  const raw = String(header || '').replace(/^\uFEFF/, '').trim();
  if (!raw) return null;
  const lower = raw.toLowerCase();
  if (CSV_HEADER_MAP[lower]) return CSV_HEADER_MAP[lower];
  const norm = normalizeArabicSearch(raw);
  if (CSV_HEADER_MAP[norm]) return CSV_HEADER_MAP[norm];
  const compact = norm.replace(/\s+/g, '_');
  if (CSV_HEADER_MAP[compact]) return CSV_HEADER_MAP[compact];
  return null;
}

/**
 * Validates and normalizes a single supplier row from CSV or API input.
 * @param {object} input
 * @returns {{ ok: boolean, row?: object, errors: string[] }}
 */
function normalizeSupplierImportRow(input = {}) {
  const errors = [];

  const rawNameAr = input.name_ar !== undefined ? input.name_ar : input.nameAr;
  const nameAr = neutralizeCsvCell(rawNameAr, false).slice(0, 200);
  if (!nameAr) {
    errors.push('اسم المورد بالعربية مطلوب');
  }

  const rawNameEn = input.name_en !== undefined ? input.name_en : input.nameEn;
  const nameEn = rawNameEn ? neutralizeCsvCell(rawNameEn, false).slice(0, 200) : null;

  const rawCity = input.city !== undefined ? neutralizeCsvCell(input.city, false) : '';
  const city = (rawCity || 'الرياض').slice(0, 80);

  const rawDistrict = input.district ? neutralizeCsvCell(input.district, false).slice(0, 120) : null;

  // Phone classification
  let phone = null;
  let phoneNormalized = null;
  let phoneType = null;
  const rawPhone = input.phone !== undefined ? neutralizeCsvCell(input.phone, true) : '';
  if (rawPhone) {
    const info = classifySaudiPhone(rawPhone);
    if (!info.normalized) {
      errors.push('رقم الهاتف غير صالح');
    } else {
      phone = info.display || rawPhone.slice(0, 40);
      phoneNormalized = info.normalized;
      phoneType = info.type;
    }
  }

  // WhatsApp classification (defaults to phone_normalized when omitted)
  let whatsapp = null;
  const rawWa = input.whatsapp !== undefined ? neutralizeCsvCell(input.whatsapp, true) : '';
  if (rawWa) {
    const waInfo = classifySaudiPhone(rawWa);
    if (!waInfo.normalized) {
      errors.push('رقم واتساب غير صالح');
    } else {
      whatsapp = waInfo.normalized;
    }
  } else if (phoneNormalized) {
    whatsapp = phoneNormalized;
  }

  // Email validation
  let email = null;
  const rawEmail = input.email !== undefined ? neutralizeCsvCell(input.email, false) : '';
  if (rawEmail) {
    if (!isValidEmail(rawEmail)) {
      errors.push('البريد الإلكتروني غير صالح');
    } else {
      email = rawEmail.trim().toLowerCase().slice(0, 160);
    }
  }

  // 2-digit CSI divisions validation
  let csiDivisions = [];
  const rawCsi = input.csi_divisions !== undefined ? input.csi_divisions : input.csiDivisions;
  if (Array.isArray(rawCsi)) {
    const cleanedTokens = rawCsi.map((t) => normalizeDigits(neutralizeCsvCell(t, false))).filter(Boolean);
    const invalidTokens = cleanedTokens.filter((t) => !/^\d{2}$/.test(t));
    if (invalidTokens.length > 0) {
      errors.push(`رموز تصنيف CSI غير صالحة (يجب أن تكون من رقمين): ${invalidTokens.join(', ')}`);
    }
    csiDivisions = Array.from(new Set(cleanedTokens.filter((t) => /^\d{2}$/.test(t)))).slice(0, 30);
  } else if (typeof rawCsi === 'string' && rawCsi.trim()) {
    const tokens = normalizeDigits(neutralizeCsvCell(rawCsi, false))
      .split(/[|,،;/\s]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    const invalidTokens = tokens.filter((t) => !/^\d{2}$/.test(t));
    if (invalidTokens.length > 0) {
      errors.push(`رموز تصنيف CSI غير صالحة (يجب أن تكون من رقمين): ${invalidTokens.join(', ')}`);
    }
    csiDivisions = Array.from(new Set(tokens.filter((t) => /^\d{2}$/.test(t)))).slice(0, 30);
  }

  // Role type enum validation
  let roleType = 'wholesaler';
  const rawRole = input.role_type !== undefined ? input.role_type : input.roleType;
  if (rawRole !== undefined && String(rawRole).trim() !== '') {
    const cleanRole = neutralizeCsvCell(rawRole, false);
    const lowerRole = cleanRole.toLowerCase();
    const normRole = normalizeArabicSearch(cleanRole);
    const mapped = ROLE_TYPE_ALIASES[lowerRole] || ROLE_TYPE_ALIASES[normRole] || null;
    if (!mapped || !VALID_ROLE_TYPES.includes(mapped)) {
      errors.push(`نوع المورد غير صالح: ${cleanRole}`);
    } else {
      roleType = mapped;
    }
  }

  // Website validation
  let website = null;
  const rawWebsite = input.website !== undefined ? neutralizeCsvCell(input.website, false) : '';
  if (rawWebsite) {
    const candidate = /^https?:\/\//i.test(rawWebsite) ? rawWebsite : `https://${rawWebsite}`;
    const check = validateExternalUrl(candidate);
    if (!check.ok) {
      errors.push(`رابط الموقع غير صالح: ${check.error}`);
    } else {
      website = check.cleanUrl;
    }
  }

  const rawVat = input.vat_number !== undefined ? input.vat_number : input.vatNumber;
  const vatNumber = rawVat ? normalizeDigits(neutralizeCsvCell(rawVat, false)).slice(0, 30) : null;

  const rawCr = input.cr_number !== undefined ? input.cr_number : input.crNumber;
  const crNumber = rawCr ? normalizeDigits(neutralizeCsvCell(rawCr, false)).slice(0, 30) : null;

  const notes = input.notes ? neutralizeCsvCell(input.notes, false).slice(0, 2000) : null;

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    row: {
      name_ar: nameAr,
      name_en: nameEn,
      role_type: roleType,
      csi_divisions: csiDivisions,
      city,
      district: rawDistrict,
      phone,
      phone_normalized: phoneNormalized,
      phone_type: phoneType,
      whatsapp,
      email,
      vat_number: vatNumber,
      cr_number: crNumber,
      website,
      notes
    }
  };
}

/**
 * Parses a UTF-8 CSV string of suppliers with bilingual header mapping,
 * formula-injection neutralization, Saudi phone classification, 2-digit CSI validation,
 * and role_type enum validation (capped at 200 data rows).
 * @param {string} csvText
 * @returns {{ rows: Array<object>, invalidRows: Array<{ rowNumber: number, raw: object, errors: string[] }>, totalRows: number }}
 */
export function parseSuppliersCsv(csvText) {
  if (!csvText || typeof csvText !== 'string') {
    return { rows: [], invalidRows: [], totalRows: 0 };
  }

  const cleaned = csvText.replace(/^\uFEFF/, '');
  if (!cleaned.trim()) {
    return { rows: [], invalidRows: [], totalRows: 0 };
  }

  // Auto-detect delimiter from header line (support comma or semicolon)
  const firstLineEnd = cleaned.search(/\r?\n/);
  const headerSample = firstLineEnd === -1 ? cleaned : cleaned.slice(0, firstLineEnd);
  const delimiter = !headerSample.includes(',') && headerSample.includes(';') ? ';' : ',';

  const records = parseRawCsvRecords(cleaned, delimiter);
  if (records.length < 2) {
    return { rows: [], invalidRows: [], totalRows: 0 };
  }

  const headerFields = records[0].map((h) => mapCsvHeader(h));
  const dataRecords = records.slice(1, MAX_CSV_ROWS + 1);

  const rows = [];
  const invalidRows = [];

  for (let i = 0; i < dataRecords.length; i++) {
    const record = dataRecords[i];
    const rowNumber = i + 2; // 1-based line number including header
    const rawObj = {};

    for (let colIdx = 0; colIdx < headerFields.length; colIdx++) {
      const field = headerFields[colIdx];
      if (!field) continue;
      const cellVal = record[colIdx] !== undefined ? record[colIdx] : '';
      if (rawObj[field] === undefined || rawObj[field] === '') {
        rawObj[field] = cellVal;
      }
    }

    const validated = normalizeSupplierImportRow(rawObj);
    if (!validated.ok) {
      invalidRows.push({
        rowNumber,
        raw: rawObj,
        errors: validated.errors
      });
    } else {
      rows.push(validated.row);
    }
  }

  return {
    rows,
    invalidRows,
    totalRows: dataRecords.length
  };
}

/**
 * Bulk-imports validated supplier rows into `public.suppliers` with triple deduplication:
 * 1. `phone_normalized` against active DB rows (`deleted_at IS NULL`)
 * 2. `normalizeArabicSearch(name_ar) + '|' + normalizeArabicSearch(city)` against active DB rows
 * 3. Intra-batch deduplication on both keys within the input batch itself
 * @param {object} supabase
 * @param {string | null} userId
 * @param {Array<object>} rows
 * @returns {Promise<{ imported: Array<object>, skippedDuplicates: Array<{ index: number, nameAr: string, city: string, phone: string | null, reason: string }>, invalidRows: Array<{ index: number, raw: object, errors: string[] }> }>}
 */
export async function bulkImportSuppliers(supabase, userId, rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { imported: [], skippedDuplicates: [], invalidRows: [] };
  }

  const boundedRows = rows.slice(0, MAX_CSV_ROWS);
  const validCandidates = [];
  const invalidRows = [];

  for (let i = 0; i < boundedRows.length; i++) {
    const raw = boundedRows[i];
    const validated = normalizeSupplierImportRow(raw && typeof raw === 'object' ? raw : {});
    if (!validated.ok) {
      invalidRows.push({
        index: i,
        raw,
        errors: validated.errors
      });
    } else {
      validCandidates.push({ index: i, row: validated.row });
    }
  }

  if (validCandidates.length === 0) {
    return { imported: [], skippedDuplicates: [], invalidRows };
  }

  // Fetch active suppliers for DB-level deduplication
  const { data: existingSuppliers, error: fetchError } = await supabase
    .from('suppliers')
    .select('id, name_ar, city, phone_normalized')
    .is('deleted_at', null);

  if (fetchError) {
    throw new Error(`فشل التحقق من الموردين الحاليين: ${fetchError.message}`);
  }

  const existingPhones = new Set();
  const existingNameCity = new Set();

  for (const sup of existingSuppliers || []) {
    if (sup.phone_normalized) {
      existingPhones.add(String(sup.phone_normalized).trim());
    }
    const nameKey = normalizeArabicSearch(sup.name_ar || '');
    const cityKey = normalizeArabicSearch(sup.city || '');
    if (nameKey) {
      existingNameCity.add(`${nameKey}|${cityKey}`);
    }
  }

  const batchPhones = new Set();
  const batchNameCity = new Set();
  const toInsert = [];
  const skippedDuplicates = [];

  for (const candidate of validCandidates) {
    const { index, row } = candidate;
    const phoneKey = row.phone_normalized ? String(row.phone_normalized).trim() : '';
    const nameCityKey = `${normalizeArabicSearch(row.name_ar)}|${normalizeArabicSearch(row.city || '')}`;

    let dupReason = null;
    if (phoneKey && existingPhones.has(phoneKey)) {
      dupReason = 'duplicate_phone_db';
    } else if (existingNameCity.has(nameCityKey)) {
      dupReason = 'duplicate_name_city_db';
    } else if ((phoneKey && batchPhones.has(phoneKey)) || batchNameCity.has(nameCityKey)) {
      dupReason = 'duplicate_in_batch';
    }

    if (dupReason) {
      skippedDuplicates.push({
        index,
        nameAr: row.name_ar,
        city: row.city,
        phone: row.phone,
        reason: dupReason
      });
      continue;
    }

    if (phoneKey) batchPhones.add(phoneKey);
    batchNameCity.add(nameCityKey);

    toInsert.push({
      ...row,
      created_by: userId || null
    });
  }

  if (toInsert.length === 0) {
    return { imported: [], skippedDuplicates, invalidRows };
  }

  const { data: insertedRows, error: insertError } = await supabase
    .from('suppliers')
    .insert(toInsert)
    .select('*');

  if (insertError) {
    throw new Error(`فشل استيراد الموردين: ${insertError.message}`);
  }

  return {
    imported: toCamelCase(insertedRows || []),
    skippedDuplicates,
    invalidRows
  };
}
