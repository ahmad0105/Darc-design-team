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

/**
 * Translate Arabic engineering/architectural text to English using Cloudflare Workers AI.
 * Returns null if AI binding is unavailable, text has no Arabic characters, or translation fails.
 */
export async function translateArToEn(env, text) {
  const source = String(text || '').trim();
  if (!source || !ARABIC_CHAR_REGEX.test(source)) return null;
  if (!env?.AI || typeof env.AI.run !== 'function') return null;

  try {
    const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        {
          role: 'system',
          content: 'You are a professional architectural and engineering translator. Translate the given Arabic text into concise, natural English. Return ONLY the translated text with no quotes, no explanations, and no extra commentary.'
        },
        {
          role: 'user',
          content: source.slice(0, 2000)
        }
      ],
      max_tokens: 512,
      temperature: 0.1
    });

    const rawTranslated = String(result?.response || result?.result?.response || '').trim();
    const cleaned = sanitizeString(rawTranslated.replace(/^["']|["']$/g, '').trim());
    if (cleaned && !ARABIC_CHAR_REGEX.test(cleaned)) {
      return cleaned;
    }
  } catch (err) {
    console.warn('[Translate] Primary Workers AI model failed, trying fallback:', err?.message || err);
  }

  try {
    const fallback = await env.AI.run('@cf/meta/m2m100-1.2b', {
      text: source.slice(0, 1500),
      source_lang: 'ar',
      target_lang: 'en'
    });
    const rawFallback = String(fallback?.translated_text || fallback?.result?.translated_text || '').trim();
    const cleanedFallback = sanitizeString(rawFallback);
    if (cleanedFallback) return cleanedFallback;
  } catch (err) {
    console.warn('[Translate] Fallback Workers AI model failed:', err?.message || err);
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
export async function autoTranslateEntity(env, supabase, { table, id, pairs = [] } = {}) {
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
  });

  if (!jobs.some((j) => j.shouldRun)) return;

  const translatedResults = await Promise.all(
    jobs.map((j) => (j.shouldRun ? translateArToEn(env, j.src) : Promise.resolve(null)))
  );

  const patch = {};
  jobs.forEach((job, idx) => {
    const val = translatedResults[idx];
    if (val) {
      const maxLen = Number(job.maxLen) > 0 ? Number(job.maxLen) : 200;
      patch[job.targetColumn] = val.slice(0, maxLen);
    }
  });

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
