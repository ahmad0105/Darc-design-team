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
const LONG_PROSE_THRESHOLD_CHARS = 140;

const LOCAL_AEC_EXACT_GLOSSARY = new Map([
  // Building typologies
  ['فيلا', 'Villa'],
  ['فلل', 'Villas'],
  ['قصر', 'Palace'],
  ['قصور', 'Palaces'],
  ['برج', 'Tower'],
  ['ابراج', 'Towers'],
  ['عمارة', 'Building'],
  ['مبني', 'Building'],
  ['مجمع', 'Complex'],
  ['مجمع سكني', 'Residential Complex'],
  ['مجمع تجاري', 'Commercial Complex'],
  ['شقة', 'Apartment'],
  ['شقق', 'Apartments'],
  ['استراحة', 'Chalet'],
  ['فندق', 'Hotel'],
  ['منتجع', 'Resort'],
  ['مكتب', 'Office'],
  ['مكاتب', 'Offices'],
  ['مسجد', 'Mosque'],
  // Deliverables & Disciplines
  ['معماري', 'Architectural'],
  ['انشائي', 'Structural'],
  ['كهربائي', 'Electrical'],
  ['كهرباء', 'Electrical'],
  ['ميكانيكي', 'Mechanical'],
  ['تكييف', 'HVAC'],
  ['صحي', 'Plumbing'],
  ['سباكة', 'Plumbing'],
  ['تصميم داخلي', 'Interior Design'],
  ['تنسيق مواقع', 'Landscape Design'],
  ['لاندسكيب', 'Landscape Design'],
  ['مخطط', 'Plan'],
  ['مخططات', 'Plans'],
  ['رسم', 'Drawing'],
  ['رسومات', 'Drawings'],
  ['مسقط افقي', 'Floor Plan'],
  ['واجهة', 'Elevation'],
  ['واجهات', 'Elevations'],
  ['قطاع', 'Section'],
  ['مقاطع', 'Sections'],
  ['منظور', '3D Perspective'],
  ['مناظير', '3D Perspectives'],
  ['مقايسة', 'BOQ'],
  ['كميات', 'BOQ'],
  ['تشطيب', 'Finishing'],
  ['تشطيبات', 'Finishing'],
  ['تعديل', 'Revision'],
  ['تعديلات', 'Revisions'],
  ['اعتماد', 'Approval'],
  ['مراجعة', 'Review'],
  ['تدقيق', 'Audit'],
  ['تسليم', 'Submittal'],
  ['اشراف', 'Supervision'],
  ['رخصة بناء', 'Building Permit'],
  ['تقرير', 'Report'],
  // Common Roles
  ['مدير مشروع', 'Project Manager'],
  ['مهندس معماري', 'Architect'],
  ['مهندس انشائي', 'Structural Engineer'],
  ['مهندس كهرباء', 'Electrical Engineer'],
  ['مهندس ميكانيك', 'Mechanical Engineer'],
  ['مصمم داخلي', 'Interior Designer'],
  ['رسام معماري', 'Architectural Draftsman'],
  ['مراقب جودة', 'QA/QC Engineer'],
  ['مشرف موقع', 'Site Supervisor']
]);

const AEC_GLOSSARY_HINT = [
  'AEC Glossary: فيلا/فلل=Villa/Villas, قصر=Palace, برج=Tower, مجمع=Complex, استراحة=Chalet, مخطط/مخططات=Plan/Plans, مسقط أفقي=Floor Plan, واجهة=Elevation/Facade, قطاع=Section, منظور=3D Perspective, تعديل=Revision, اعتماد=Approval, مقايسة/كميات=BOQ, تشطيب=Finishing, معماري=Architectural, إنشائي=Structural, كهرباء/إنارة=Electrical/Lighting, تكييف=HVAC, صحي/سباكة=Plumbing, تصميم داخلي=Interior Design, تنسيق مواقع=Landscape Design, رخصة بناء=Building Permit.',
  'Examples: "فلل عبدالله"->"Abdullah Villas"; "مخططات الإنارة الكهربائية"->"Electrical Lighting Plans"; "تعديل واجهات المجمع التجاري"->"Commercial Complex Facade Revisions".'
].join('\n');

function normalizeArabicForCache(text) {
  return String(text || '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // strip diacritics & tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildTranslationCacheKey(table = 'any', targetColumn = 'any', source = '') {
  return `${table}:${targetColumn}:${normalizeArabicForCache(source).slice(0, 2000)}`;
}

function lookupLocalGlossary(source) {
  const normalized = normalizeArabicForCache(source);
  if (!normalized || normalized.length > 60) return null;
  return LOCAL_AEC_EXACT_GLOSSARY.get(normalized) || null;
}

function selectModelsForField(targetColumn = '', sourceLength = 0) {
  const isLongProse = (targetColumn === 'description_en' || targetColumn === 'note_en') && sourceLength > LONG_PROSE_THRESHOLD_CHARS;
  return isLongProse
    ? [SECONDARY_TRANSLATE_MODEL, PRIMARY_TRANSLATE_MODEL]
    : [PRIMARY_TRANSLATE_MODEL, SECONDARY_TRANSLATE_MODEL];
}

function computeMaxTokens(sourceLength, isBatch = false) {
  if (isBatch) {
    return Math.min(1536, Math.max(96, Math.ceil(sourceLength * 1.6) + 64));
  }
  return Math.min(1024, Math.max(48, Math.ceil(sourceLength * 1.6) + 24));
}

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
  const exactMatch = lookupLocalGlossary(source);
  if (exactMatch) return exactMatch;

  if (!env?.AI || typeof env.AI.run !== 'function') return null;

  const cacheKey = buildTranslationCacheKey(options.table || 'any', options.targetColumn || 'any', source);
  const cached = getCachedTranslation(cacheKey);
  if (cached) return cached;

  if (!checkAndRecordTranslationBudget(options.userId)) return null;

  const contextInstruction = buildContextInstruction(options.targetColumn, options.table);

  const systemPrompt = [
    'Senior AEC translator (Arabic->English).',
    contextInstruction,
    AEC_GLOSSARY_HINT,
    'Rules: Translate ONLY Arabic into natural AEC English. Keep existing English/codes/numbers verbatim. Transliterate personal/family/place names accurately (never translate literally). If no Arabic, return unchanged. Output ONLY the final string.'
  ].join('\n');

  const trimmedSource = source.slice(0, 2000);
  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: trimmedSource }
  ];

  const models = selectModelsForField(options.targetColumn, trimmedSource.length);
  const maxTokens = computeMaxTokens(trimmedSource.length, false);

  for (const model of models) {
    if (_aiQuotaCooldownUntil > Date.now()) return null;
    try {
      const result = await env.AI.run(model, {
        messages,
        max_tokens: maxTokens,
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
  let totalSourceLen = 0;
  let allLongProse = true;
  for (const job of uncachedJobs) {
    const slice = job.src.slice(0, 1500);
    inputPayload[job.targetColumn] = slice;
    totalSourceLen += slice.length;
    if (!(job.targetColumn === 'description_en' || job.targetColumn === 'note_en') || slice.length <= LONG_PROSE_THRESHOLD_CHARS) {
      allLongProse = false;
    }
    fieldHints.push(`- "${job.targetColumn}": ${buildContextInstruction(job.targetColumn, table)}`);
  }

  const batchModels = allLongProse
    ? [SECONDARY_TRANSLATE_MODEL, PRIMARY_TRANSLATE_MODEL]
    : [PRIMARY_TRANSLATE_MODEL, SECONDARY_TRANSLATE_MODEL];
  const batchMaxTokens = computeMaxTokens(totalSourceLen, true);

  for (const model of batchModels) {
    if (_aiQuotaCooldownUntil > Date.now()) return {};
    try {
      const result = await env.AI.run(model, {
        messages: [
          {
            role: 'system',
            content: [
              'Senior AEC translator (Arabic->English).',
              AEC_GLOSSARY_HINT,
              'Fields:',
              ...fieldHints,
              'Rules: Translate ONLY Arabic values into natural AEC English. Keep existing English/codes/numbers verbatim. Transliterate personal/family/place names accurately. Return ONLY valid JSON with identical keys.'
            ].join('\n')
          },
          {
            role: 'user',
            content: JSON.stringify(inputPayload)
          }
        ],
        max_tokens: batchMaxTokens,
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
          const cacheKey = buildTranslationCacheKey(table, job.targetColumn, job.src);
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
 * @param {any} env
 * @param {any} supabase
 * @param {{ table?: string, id?: string, pairs?: Array<any>, isDemo?: boolean, userId?: string }} [options]
 */
export async function autoTranslateEntity(env, supabase, { table, id, pairs = [], isDemo = false, userId = '' } = {}) {
  if (isDemoTranslationContext({ isDemo, userId }, id)) return;
  if (!table || !ALLOWED_TRANSLATE_TABLES.has(table) || !id || !supabase) return;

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
    const exactMatch = lookupLocalGlossary(job.src);
    if (exactMatch) {
      resolvedByColumn[job.targetColumn] = exactMatch;
      continue;
    }
    const cacheKey = buildTranslationCacheKey(table, job.targetColumn, job.src);
    const cached = getCachedTranslation(cacheKey);
    if (cached) {
      resolvedByColumn[job.targetColumn] = cached;
    } else if (env?.AI && typeof env.AI.run === 'function') {
      uncachedJobs.push(job);
    }
  }

  if (uncachedJobs.length >= 2) {
    const batched = await translateBatchFields(env, table, uncachedJobs, { isDemo, userId, entityId: id });
    if (batched !== null) {
      Object.assign(resolvedByColumn, batched);
    }
    const remainingJobs = uncachedJobs.filter((j) => !resolvedByColumn[j.targetColumn]);
    if (remainingJobs.length > 0 && _aiQuotaCooldownUntil <= Date.now()) {
      // Fallback to individual translation for any field missing or invalid in batch JSON
      const individual = await Promise.all(
        remainingJobs.map((j) => translateArToEn(env, j.src, { targetColumn: j.targetColumn, table, isDemo, userId, entityId: id }))
      );
      remainingJobs.forEach((j, idx) => {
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
