import {
  invalidateBootstrapCache,
  invalidateRolesCache,
  invalidateTemplatesCache,
  invalidateUsersCache
} from './cache.js';
import { sanitizeString } from './validator.js';

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;
const ALLOWED_TRANSLATE_TABLES = new Set(['tasks', 'projects', 'templates', 'roles', 'users', 'reminders']);
const SOFT_DELETE_TABLES = new Set(['tasks', 'projects', 'templates']);

// Bounded Value-Only LRU Cache (never stores cross-request Promises — Cloudflare Isolate safe)
const MAX_TRANSLATION_CACHE_ENTRIES = 400;
const TRANSLATION_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const _translationValueCache = new Map();

// Sliding-Window Rate Limiter & Quota Circuit Breaker (bounded timestamp leases)
const RATE_WINDOW_MS = 60 * 1000;
const MAX_CALLS_PER_USER_PER_MIN = 20;
const MAX_CALLS_GLOBAL_PER_MIN = 60;
const MAX_RATE_BUCKET_KEYS = 200;
const QUOTA_COOLDOWN_MS = 10 * 60 * 1000;
const _rateBuckets = new Map();
let _aiQuotaCooldownUntil = 0;

const PRIMARY_TRANSLATE_MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
const SECONDARY_TRANSLATE_MODEL = '@cf/meta/llama-3.1-8b-instruct';

const AEC_GLOSSARY_HINT = [
  'Domain glossary (use consistently):',
  '- فيلا / فلل -> Villa / Villas',
  '- قصر / قصور -> Palace / Palaces',
  '- برج / أبراج -> Tower / Towers',
  '- عمارة / مبنى -> Building',
  '- مجمع -> Complex / Compound',
  '- شقة / شقق -> Apartment / Apartments',
  '- استراحة -> Chalet / Rest House',
  '- فندق / منتجع -> Hotel / Resort',
  '- مكتب / مكاتب -> Office / Offices',
  '- مسجد -> Mosque',
  '- مشروع -> Project',
  '- مخطط / مخططات -> Plan / Plans',
  '- مسقط أفقي -> Floor Plan',
  '- واجهة / واجهات -> Elevation / Facade',
  '- قطاع / مقاطع -> Section / Sections',
  '- منظور / مناظير -> 3D Perspective / Perspectives',
  '- تعديل / تعديلات -> Revision / Revisions',
  '- اعتماد -> Approval',
  '- مقايسة / كميات -> BOQ',
  '- تشطيب / تشطيبات -> Finishing',
  '- معماري -> Architectural',
  '- إنشائي -> Structural',
  '- كهرباء / إنارة -> Electrical / Lighting',
  '- تكييف -> HVAC',
  '- صحي / سباكة -> Plumbing',
  '- تصميم داخلي -> Interior Design',
  '- تنسيق مواقع / لاندسكيب -> Landscape Design',
  '- مراجعة / تدقيق -> Review / Audit',
  '- تسليم / تقديم -> Submittal / Delivery',
  '- إشراف -> Supervision',
  '- رخصة بناء -> Building Permit',
  'Reference examples:',
  '- "فلل عبدالله" -> "Abdullah Villas"',
  '- "مخططات الإنارة الكهربائية" -> "Electrical Lighting Plans"',
  '- "تعديل واجهات المجمع التجاري" -> "Commercial Complex Facade Revisions"',
  '- "اعتماد عينات التشطيبات" -> "Finishing Samples Approval"'
].join('\n');

export function isDemoTranslationContext(options = {}, id = '') {
  if (options?.isDemo === true) return true;
  const uid = String(options?.userId || '').trim();
  if (uid === 'usr_demo' || uid.startsWith('demo_') || uid.includes('_demo_')) return true;
  const eid = String(id || '').trim();
  if (eid === 'usr_demo' || eid.startsWith('demo_') || eid.includes('_demo_') || eid.endsWith('_demo')) return true;
  return false;
}

function isQuotaOrRateLimitError(err) {
  const msg = String(err?.message || err?.status || err || '');
  return /\b429\b|quota|neuron|rate[\s_-]*limit|daily[\s_-]*limit|too many requests|capacity|exhausted/i.test(msg);
}

function checkAndRecordTranslationBudget(userId = '') {
  const now = Date.now();
  if (_aiQuotaCooldownUntil > now) return false;

  const cutoff = now - RATE_WINDOW_MS;
  const globalHits = (_rateBuckets.get('__global__') || []).filter((ts) => ts > cutoff);
  if (globalHits.length >= MAX_CALLS_GLOBAL_PER_MIN) {
    _rateBuckets.set('__global__', globalHits);
    return false;
  }

  let userKey = '';
  let userHits = null;
  if (userId && typeof userId === 'string') {
    userKey = `u:${userId.slice(0, 64)}`;
    userHits = (_rateBuckets.get(userKey) || []).filter((ts) => ts > cutoff);
    if (userHits.length >= MAX_CALLS_PER_USER_PER_MIN) {
      _rateBuckets.set(userKey, userHits);
      return false;
    }
  }

  if (_rateBuckets.size >= MAX_RATE_BUCKET_KEYS && userKey && !_rateBuckets.has(userKey)) {
    const oldestKey = _rateBuckets.keys().next().value;
    if (oldestKey && oldestKey !== '__global__') _rateBuckets.delete(oldestKey);
  }

  globalHits.push(now);
  _rateBuckets.set('__global__', globalHits);
  if (userKey && userHits) {
    userHits.push(now);
    _rateBuckets.set(userKey, userHits);
  }
  return true;
}

function getCachedTranslation(cacheKey) {
  const entry = _translationValueCache.get(cacheKey);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    _translationValueCache.delete(cacheKey);
    return null;
  }
  // Refresh LRU recency
  _translationValueCache.delete(cacheKey);
  _translationValueCache.set(cacheKey, entry);
  return entry.value;
}

function setCachedTranslation(cacheKey, value) {
  if (!cacheKey || !value) return;
  if (_translationValueCache.has(cacheKey)) {
    _translationValueCache.delete(cacheKey);
  } else if (_translationValueCache.size >= MAX_TRANSLATION_CACHE_ENTRIES) {
    const oldestKey = _translationValueCache.keys().next().value;
    if (oldestKey !== undefined) _translationValueCache.delete(oldestKey);
  }
  _translationValueCache.set(cacheKey, {
    value,
    expiresAt: Date.now() + TRANSLATION_CACHE_TTL_MS
  });
}

export function resetTranslationGuardsForTest() {
  _translationValueCache.clear();
  _rateBuckets.clear();
  _aiQuotaCooldownUntil = 0;
}

function buildContextInstruction(targetColumn = '', table = '') {
  if (targetColumn === 'job_title_en') {
    return 'Field type: Job Title. Output a concise, standard English professional title (e.g., "Senior Architect", "MEP Engineer", "3D Visualizer").';
  }
  if (targetColumn === 'type_en' || targetColumn === 'category_en') {
    return 'Field type: Short Category/Type Label. Output 1-3 words in Title Case (e.g., "Drawing", "Architectural", "3D Render").';
  }
  if (targetColumn === 'title_en' || (table === 'roles' && targetColumn === 'name_en') || (table === 'projects' && targetColumn === 'name_en') || (table === 'templates' && targetColumn === 'name_en')) {
    return 'Field type: Short Title/Name. Output a crisp, concise Title Case heading.';
  }
  if (targetColumn === 'note_en') {
    return 'Field type: Reminder Note. Output a clear, actionable English sentence.';
  }
  return 'Field type: Description. Output clear, concise, professional English prose.';
}

function cleanModelTranslation(rawText) {
  let text = String(rawText || '').trim();
  text = text.replace(/^(?:here\s+is\s+(?:the\s+)?translation|translation|english\s+translation)\s*:\s*/i, '');
  text = text.replace(/^["'`]+|["'`]+$/g, '').trim();
  return sanitizeString(text);
}

/**
 * Translate Arabic engineering/architectural text to English using Cloudflare Workers AI.
 * Returns null if AI binding is unavailable, Demo mode is active, quota is cooled down, or text has no Arabic characters.
 */
export async function translateArToEn(env, text, options = {}) {
  if (isDemoTranslationContext(options, options?.entityId)) return null;
  const source = String(text || '').trim();
  if (!source || !ARABIC_CHAR_REGEX.test(source)) return null;
  if (!env?.AI || typeof env.AI.run !== 'function') return null;

  const cacheKey = `${options.table || 'any'}:${options.targetColumn || 'any'}:${source.slice(0, 2000)}`;
  const cached = getCachedTranslation(cacheKey);
  if (cached) return cached;

  if (!checkAndRecordTranslationBudget(options.userId)) return null;

  const contextInstruction = buildContextInstruction(options.targetColumn, options.table);

  const systemPrompt = [
    'You are a senior architectural, engineering, and construction (AEC) translator for an international design consultancy.',
    contextInstruction,
    AEC_GLOSSARY_HINT,
    'Strict Rules:',
    '1. Translate ONLY Arabic text into natural, accurate, industry-standard English.',
    '2. Preserve ALL existing English words, technical abbreviations, brand/software names, codes, and numbers verbatim (e.g., HVAC, MEP, BIM, CAD, AutoCAD, Revit, 3D, PDF, DARC-26-001) — NEVER translate, paraphrase, or alter English segments.',
    '3. Transliterate Arabic personal, family, or place names inside project/building titles accurately (e.g., "فلل عبدالله" -> "Abdullah Villas", "برج الفهد" -> "Al Fahd Tower") — NEVER translate proper names literally or invent honorifics/titles.',
    '4. If the input has no Arabic words to translate, return it unchanged.',
    '5. Output ONLY the final translated string — no quotes, no prefixes, no explanations, no markdown.'
  ].join('\n');

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: source.slice(0, 2000) }
  ];

  for (const model of [PRIMARY_TRANSLATE_MODEL, SECONDARY_TRANSLATE_MODEL]) {
    if (_aiQuotaCooldownUntil > Date.now()) return null;
    try {
      const result = await env.AI.run(model, {
        messages,
        max_tokens: 512,
        temperature: 0.1
      });
      const cleaned = cleanModelTranslation(result?.response || result?.result?.response || '');
      if (cleaned && !ARABIC_CHAR_REGEX.test(cleaned)) {
        setCachedTranslation(cacheKey, cleaned);
        return cleaned;
      }
    } catch (err) {
      if (isQuotaOrRateLimitError(err)) {
        _aiQuotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
        console.warn('[Translate] Workers AI quota/rate limit reached; pausing AI calls for 10m:', err?.message || err);
        return null;
      }
      console.warn(`[Translate] Workers AI model ${model} failed, trying fallback:`, err?.message || err);
    }
  }

  if (_aiQuotaCooldownUntil > Date.now()) return null;

  try {
    const fallback = await env.AI.run('@cf/meta/m2m100-1.2b', {
      text: source.slice(0, 1500),
      source_lang: 'ar',
      target_lang: 'en'
    });
    const cleanedFallback = cleanModelTranslation(fallback?.translated_text || fallback?.result?.translated_text || '');
    if (cleanedFallback && !ARABIC_CHAR_REGEX.test(cleanedFallback)) {
      setCachedTranslation(cacheKey, cleanedFallback);
      return cleanedFallback;
    }
  } catch (err) {
    if (isQuotaOrRateLimitError(err)) {
      _aiQuotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
    }
    console.warn('[Translate] Fallback Workers AI model failed:', err?.message || err);
  }

  return null;
}

/**
 * Single-call multi-field batch translator: translates 2+ fields of one entity in ONE Workers AI call
 * to cut Neuron consumption by 50%-65% without repeating the system prompt per field.
 */
async function translateBatchFields(env, table, uncachedJobs, options = {}) {
  if (!Array.isArray(uncachedJobs) || uncachedJobs.length < 2) return null;
  if (!checkAndRecordTranslationBudget(options.userId)) return {};

  const inputPayload = {};
  const fieldHints = [];
  for (const job of uncachedJobs) {
    inputPayload[job.targetColumn] = job.src.slice(0, 1500);
    fieldHints.push(`- "${job.targetColumn}": ${buildContextInstruction(job.targetColumn, table)}`);
  }

  for (const model of [PRIMARY_TRANSLATE_MODEL, SECONDARY_TRANSLATE_MODEL]) {
    if (_aiQuotaCooldownUntil > Date.now()) return {};
    try {
      const result = await env.AI.run(model, {
        messages: [
          {
            role: 'system',
            content: [
              'You are a senior architectural, engineering, and construction (AEC) translator for an international design consultancy.',
              AEC_GLOSSARY_HINT,
              'Field instructions:',
              ...fieldHints,
              'Strict Rules:',
              '1. Translate ONLY Arabic text in each JSON value into natural, industry-standard English.',
              '2. Preserve ALL existing English words, technical abbreviations, brand/software names, codes, and numbers verbatim.',
              '3. Transliterate Arabic personal, family, or place names inside project/building titles accurately (e.g., "فلل عبدالله" -> "Abdullah Villas", "برج الفهد" -> "Al Fahd Tower") — NEVER translate proper names literally or invent honorifics/titles.',
              '4. Return ONLY a valid JSON object with the exact same keys as the input — no markdown fences, no commentary.'
            ].join('\n')
          },
          {
            role: 'user',
            content: JSON.stringify(inputPayload)
          }
        ],
        max_tokens: 768,
        temperature: 0.1
      });

      let raw = String(result?.response || result?.result?.response || '').trim();
      raw = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) continue;

      const parsed = JSON.parse(jsonMatch[0]);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) continue;

      const out = {};
      for (const job of uncachedJobs) {
        const candidate = cleanModelTranslation(parsed[job.targetColumn] || '');
        if (candidate && !ARABIC_CHAR_REGEX.test(candidate)) {
          const cacheKey = `${table}:${job.targetColumn}:${job.src.slice(0, 2000)}`;
          setCachedTranslation(cacheKey, candidate);
          out[job.targetColumn] = candidate;
        }
      }
      if (Object.keys(out).length > 0) return out;
    } catch (err) {
      if (isQuotaOrRateLimitError(err)) {
        _aiQuotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
        console.warn('[Translate] Workers AI quota/rate limit reached during batch; pausing AI calls for 10m:', err?.message || err);
        return {};
      }
      console.warn(`[Translate] Batch model ${model} failed, trying fallback:`, err?.message || err);
    }
  }
  return null;
}

function invalidateCacheForTable(table) {
  invalidateBootstrapCache();
  if (table === 'templates') invalidateTemplatesCache();
  if (table === 'roles') invalidateRolesCache();
  if (table === 'users') invalidateUsersCache();
}

/**
 * Translate one or more Arabic->English field pairs for a supported entity in the background
 * and persist the translated values back to Supabase.
 */
export async function autoTranslateEntity(env, supabase, { table, id, pairs = [], isDemo = false, userId = '' } = {}) {
  if (isDemoTranslationContext({ isDemo, userId }, id)) return;
  if (!table || !ALLOWED_TRANSLATE_TABLES.has(table) || !id || !env?.AI || !supabase) return;

  const jobs = (pairs || []).map((pair) => {
    const src = String(pair?.sourceText || '').trim();
    const tgt = String(pair?.targetValue || '').trim();
    const shouldRun = Boolean(
      pair?.targetColumn &&
      src &&
      ARABIC_CHAR_REGEX.test(src) &&
      (pair.force || !tgt || tgt === src || ARABIC_CHAR_REGEX.test(tgt))
    );
    return { ...pair, src, shouldRun };
  }).filter((j) => j.shouldRun);

  if (jobs.length === 0) return;

  const resolvedByColumn = {};
  const uncachedJobs = [];

  for (const job of jobs) {
    const cacheKey = `${table}:${job.targetColumn}:${job.src.slice(0, 2000)}`;
    const cached = getCachedTranslation(cacheKey);
    if (cached) {
      resolvedByColumn[job.targetColumn] = cached;
    } else {
      uncachedJobs.push(job);
    }
  }

  if (uncachedJobs.length >= 2) {
    const batched = await translateBatchFields(env, table, uncachedJobs, { isDemo, userId, entityId: id });
    if (batched !== null) {
      Object.assign(resolvedByColumn, batched);
    } else if (_aiQuotaCooldownUntil <= Date.now()) {
      // Fallback to individual translation if model output was non-JSON
      const individual = await Promise.all(
        uncachedJobs.map((j) => translateArToEn(env, j.src, { targetColumn: j.targetColumn, table, isDemo, userId, entityId: id }))
      );
      uncachedJobs.forEach((j, idx) => {
        if (individual[idx]) resolvedByColumn[j.targetColumn] = individual[idx];
      });
    }
  } else if (uncachedJobs.length === 1) {
    const single = await translateArToEn(env, uncachedJobs[0].src, {
      targetColumn: uncachedJobs[0].targetColumn,
      table,
      isDemo,
      userId,
      entityId: id
    });
    if (single) resolvedByColumn[uncachedJobs[0].targetColumn] = single;
  }

  const patch = {};
  for (const job of jobs) {
    const val = resolvedByColumn[job.targetColumn];
    if (val) {
      const maxLen = Number(job.maxLen) > 0 ? Number(job.maxLen) : 200;
      patch[job.targetColumn] = val.slice(0, maxLen);
    }
  }

  if (Object.keys(patch).length === 0) return;

  let query = supabase.from(table).update(patch).eq('id', id);
  if (SOFT_DELETE_TABLES.has(table)) {
    query = query.is('deleted_at', null);
  }
  const { error } = await query;

  if (error) {
    console.warn(`[Translate] Failed to save translated fields on ${table}:`, error.message);
    return;
  }

  invalidateCacheForTable(table);
}

/**
 * Translate task title/description in the background and patch the task row in Supabase.
 */
export async function autoTranslateTaskFields(env, supabase, taskId, fields = {}) {
  return autoTranslateEntity(env, supabase, {
    table: 'tasks',
    id: taskId,
    isDemo: Boolean(fields.isDemo),
    userId: fields.userId || '',
    pairs: [
      {
        sourceText: fields.titleAr,
        targetValue: fields.titleEn,
        targetColumn: 'title_en',
        maxLen: 200,
        force: Boolean(fields.forceTitle)
      },
      {
        sourceText: fields.descriptionAr,
        targetValue: fields.descriptionEn,
        targetColumn: 'description_en',
        maxLen: 4000,
        force: Boolean(fields.forceDescription)
      }
    ]
  });
}
