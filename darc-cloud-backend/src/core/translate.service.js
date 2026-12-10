import { invalidateBootstrapCache } from './cache.js';
import { sanitizeString } from './validator.js';

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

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

/**
 * Translate task title/description in the background and patch the task row in Supabase.
 */
export async function autoTranslateTaskFields(env, supabase, taskId, fields = {}) {
  if (!taskId || !env?.AI || !supabase) return;

  const titleAr = String(fields.titleAr || '').trim();
  const titleEn = String(fields.titleEn || '').trim();
  const descAr = String(fields.descriptionAr || '').trim();
  const descEn = String(fields.descriptionEn || '').trim();

  const needsTitle = Boolean(
    titleAr &&
    ARABIC_CHAR_REGEX.test(titleAr) &&
    (fields.forceTitle || !titleEn || titleEn === titleAr || ARABIC_CHAR_REGEX.test(titleEn))
  );
  const needsDesc = Boolean(
    descAr &&
    ARABIC_CHAR_REGEX.test(descAr) &&
    (fields.forceDescription || !descEn || descEn === descAr || ARABIC_CHAR_REGEX.test(descEn))
  );

  if (!needsTitle && !needsDesc) return;

  const [translatedTitle, translatedDesc] = await Promise.all([
    needsTitle ? translateArToEn(env, titleAr) : Promise.resolve(null),
    needsDesc ? translateArToEn(env, descAr) : Promise.resolve(null)
  ]);

  const patch = {};
  if (translatedTitle) patch.title_en = translatedTitle.slice(0, 200);
  if (translatedDesc) patch.description_en = translatedDesc.slice(0, 4000);

  if (Object.keys(patch).length === 0) return;

  const { error } = await supabase
    .from('tasks')
    .update(patch)
    .eq('id', taskId)
    .is('deleted_at', null);

  if (error) {
    console.warn('[Translate] Failed to save translated task fields:', error.message);
    return;
  }

  invalidateBootstrapCache();
}
