import test from 'node:test';
import assert from 'node:assert/strict';
import {
  translateArToEn,
  autoTranslateTaskFields,
  autoTranslateEntity
} from '../darc-cloud-backend/src/core/translate.service.js';

test('translateArToEn returns null without AI binding, empty text, or non-Arabic text', async () => {
  assert.equal(await translateArToEn(null, 'مخطط إنارة'), null);
  assert.equal(await translateArToEn({ AI: { run: async () => ({ response: 'Lighting Plan' }) } }, ''), null);
  assert.equal(await translateArToEn({ AI: { run: async () => ({ response: 'Lighting Plan' }) } }, 'Electrical Lighting Plans'), null);
});

test('translateArToEn uses primary Llama model and strips quotes/HTML tags', async () => {
  const env = {
    AI: {
      run: async (model) => {
        assert.equal(model, '@cf/meta/llama-3.1-8b-instruct');
        return { response: '"<script>alert(1)</script>Electrical Lighting Plans"' };
      }
    }
  };
  const translated = await translateArToEn(env, 'مخططات الإنارة الكهربائية');
  assert.equal(translated, 'Electrical Lighting Plans');
});

test('translateArToEn falls back to m2m100 when primary model fails', async () => {
  let calls = 0;
  const env = {
    AI: {
      run: async (model) => {
        calls += 1;
        if (calls === 1) throw new Error('Primary unavailable');
        assert.equal(model, '@cf/meta/m2m100-1.2b');
        return { translated_text: 'Wall Finishing Plans' };
      }
    }
  };
  const translated = await translateArToEn(env, 'مخططات تشطيب الجدران');
  assert.equal(translated, 'Wall Finishing Plans');
});

test('autoTranslateTaskFields translates missing/forced fields and patches Supabase', async () => {
  const patches = [];
  const supabase = {
    from: (table) => {
      assert.equal(table, 'tasks');
      return {
        update: (patch) => {
          patches.push(patch);
          return {
            eq: () => ({
              is: async () => ({ error: null })
            })
          };
        }
      };
    }
  };
  const env = {
    AI: {
      run: async (_model, payload) => {
        const text = payload.messages[1].content;
        if (text.includes('مخطط')) return { response: 'Updated Architectural Plan' };
        return { response: 'Updated scope description' };
      }
    }
  };

  await autoTranslateTaskFields(env, supabase, 'tsk_123', {
    titleAr: 'مخطط معماري محدث',
    titleEn: 'Old English Title',
    descriptionAr: 'وصف محدث للمهمة',
    descriptionEn: 'Old description',
    forceTitle: true,
    forceDescription: true
  });

  assert.equal(patches.length, 1);
  assert.deepEqual(patches[0], {
    title_en: 'Updated Architectural Plan',
    description_en: 'Updated scope description'
  });
});

test('autoTranslateEntity preserves existing English template fields unless forced and handles non-soft-delete tables', async () => {
  const updates = [];
  const supabase = {
    from: (table) => ({
      update: (patch) => ({
        eq: async (col, id) => {
          updates.push({ table, col, id, patch });
          return { error: null };
        }
      })
    })
  };
  const env = {
    AI: {
      run: async () => ({ response: 'Senior Architect' })
    }
  };

  await autoTranslateEntity(env, supabase, {
    table: 'users',
    id: 'usr_1',
    pairs: [
      { sourceText: 'مهندس معماري أول', targetValue: '', targetColumn: 'job_title_en', maxLen: 100 }
    ]
  });

  assert.equal(updates.length, 1);
  assert.deepEqual(updates[0], {
    table: 'users',
    col: 'id',
    id: 'usr_1',
    patch: { job_title_en: 'Senior Architect' }
  });
});
