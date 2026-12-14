import test from 'node:test';
import assert from 'node:assert/strict';
import {
  translateArToEn,
  autoTranslateTaskFields,
  autoTranslateEntity,
  resetTranslationGuardsForTest
} from '../darc-cloud-backend/src/core/translate.service.js';
import {
  translateDemoArToEn,
  createDemoTaskStrict,
  createDemoProject
} from '../darc-cloud-backend/src/features/demo/demo.service.js';

test('translateArToEn returns null without AI binding, empty text, or non-Arabic text', async () => {
  resetTranslationGuardsForTest();
  assert.equal(await translateArToEn(null, 'مخطط إنارة'), null);
  assert.equal(await translateArToEn({ AI: { run: async () => ({ response: 'Lighting Plan' }) } }, ''), null);
  assert.equal(await translateArToEn({ AI: { run: async () => ({ response: 'Lighting Plan' }) } }, 'Electrical Lighting Plans'), null);
});

test('translateArToEn uses primary Llama model and strips quotes/HTML tags', async () => {
  resetTranslationGuardsForTest();
  const env = {
    AI: {
      run: async (model) => {
        assert.equal(model, '@cf/meta/llama-3.3-70b-instruct-fp8-fast');
        return { response: '"<script>alert(1)</script>Electrical Lighting Plans"' };
      }
    }
  };
  const translated = await translateArToEn(env, 'مخططات الإنارة الكهربائية');
  assert.equal(translated, 'Electrical Lighting Plans');
});

test('translateArToEn falls back to m2m100 on non-quota transient error', async () => {
  resetTranslationGuardsForTest();
  let calls = 0;
  const env = {
    AI: {
      run: async (model) => {
        calls += 1;
        if (calls <= 2) throw new Error('Llama model unavailable');
        assert.equal(model, '@cf/meta/m2m100-1.2b');
        return { translated_text: 'Wall Finishing Plans' };
      }
    }
  };
  const translated = await translateArToEn(env, 'مخططات تشطيب الجدران');
  assert.equal(translated, 'Wall Finishing Plans');
});

test('autoTranslateTaskFields batches multiple fields into a single Workers AI call to save Neurons', async () => {
  resetTranslationGuardsForTest();
  const patches = [];
  let aiCallCount = 0;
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
      run: async (model, payload) => {
        aiCallCount += 1;
        assert.equal(model, '@cf/meta/llama-3.3-70b-instruct-fp8-fast');
        const parsedInput = JSON.parse(payload.messages[1].content);
        assert.equal(parsedInput.title_en, 'مخطط معماري محدث');
        assert.equal(parsedInput.description_en, 'وصف محدث للمهمة');
        return {
          response: JSON.stringify({
            title_en: 'Updated Architectural Plan',
            description_en: 'Updated scope description'
          })
        };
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

  assert.equal(aiCallCount, 1, 'Multi-field entity translation must batch into 1 AI call');
  assert.equal(patches.length, 1);
  assert.deepEqual(patches[0], {
    title_en: 'Updated Architectural Plan',
    description_en: 'Updated scope description'
  });
});

test('autoTranslateEntity handles non-soft-delete tables and serves repeated phrases from LRU cache (0 extra Neurons)', async () => {
  resetTranslationGuardsForTest();
  const updates = [];
  let aiCalls = 0;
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
      run: async () => {
        aiCalls += 1;
        return { response: 'Senior Architect' };
      }
    }
  };

  await autoTranslateEntity(env, supabase, {
    table: 'users',
    id: 'usr_1',
    pairs: [
      { sourceText: 'مهندس معماري أول', targetValue: '', targetColumn: 'job_title_en', maxLen: 100 }
    ]
  });
  await autoTranslateEntity(env, supabase, {
    table: 'users',
    id: 'usr_2',
    pairs: [
      { sourceText: 'مهندس معماري أول', targetValue: '', targetColumn: 'job_title_en', maxLen: 100 }
    ]
  });

  assert.equal(aiCalls, 1, 'Second identical job title must hit LRU value cache with 0 AI calls');
  assert.equal(updates.length, 2);
  assert.deepEqual(updates[0], {
    table: 'users',
    col: 'id',
    id: 'usr_1',
    patch: { job_title_en: 'Senior Architect' }
  });
});

test('translateArToEn injects field-specific context and strips LLM preamble prefixes', async () => {
  resetTranslationGuardsForTest();
  let capturedSystemPrompt = '';
  const env = {
    AI: {
      run: async (_model, payload) => {
        capturedSystemPrompt = payload.messages[0].content;
        return { response: 'Here is the translation: "HVAC Floor Plan"' };
      }
    }
  };

  const translated = await translateArToEn(env, 'مسقط أفقي HVAC', { targetColumn: 'title_en', table: 'tasks' });
  assert.equal(translated, 'HVAC Floor Plan');
  assert.ok(capturedSystemPrompt.includes('Field type: Short Title/Name'));
  assert.ok(capturedSystemPrompt.includes('مسقط أفقي=Floor Plan'));
  assert.ok(capturedSystemPrompt.includes('فيلا/فلل=Villa/Villas'));
  assert.ok(capturedSystemPrompt.includes('Abdullah Villas'));
});

test('Quota Circuit Breaker & Per-User Rate Limit protect daily Workers AI Neurons', async () => {
  resetTranslationGuardsForTest();
  let quotaCalls = 0;
  const quotaEnv = {
    AI: {
      run: async () => {
        quotaCalls += 1;
        throw new Error('429 Daily neuron quota exceeded');
      }
    }
  };

  // First call hits 429 quota error -> must NOT call fallback m2m100 and must trip cooldown for subsequent calls
  const res1 = await translateArToEn(quotaEnv, 'مخطط واجهة أمامية');
  const res2 = await translateArToEn(quotaEnv, 'مخطط قطاع رأسي');
  assert.equal(res1, null);
  assert.equal(res2, null);
  assert.equal(quotaCalls, 1, 'Quota error must trip circuit breaker without calling fallback or subsequent models');

  // Verify per-user sliding window cap (20 calls/min)
  resetTranslationGuardsForTest();
  let userCalls = 0;
  const okEnv = {
    AI: {
      run: async () => {
        userCalls += 1;
        return { response: `Plan ${userCalls}` };
      }
    }
  };
  for (let i = 0; i < 25; i++) {
    await translateArToEn(okEnv, `مخطط تفصيلي رقم ${i}`, { userId: 'usr_spam_test' });
  }
  assert.equal(userCalls, 20, 'Per-user translation rate limiter must cap calls at 20 per minute');
});

test('Demo Mode strictly consumes 0 Workers AI Neurons and uses local AEC glossary fallback', async () => {
  resetTranslationGuardsForTest();
  let aiCalled = false;
  const env = {
    AI: {
      run: async () => {
        aiCalled = true;
        return { response: 'Should Never Run' };
      }
    }
  };

  assert.equal(await translateArToEn(env, 'مخططات كهرباء', { isDemo: true }), null);
  assert.equal(await translateArToEn(env, 'مخططات كهرباء', { userId: 'usr_demo' }), null);
  await autoTranslateEntity(env, {}, {
    table: 'tasks',
    id: 'tsk_demo_999',
    pairs: [{ sourceText: 'مخططات كهرباء', targetValue: '', targetColumn: 'title_en' }]
  });
  assert.equal(aiCalled, false, 'Workers AI must never be invoked in Demo Mode');

  // Local zero-Neuron Demo glossary translates common AEC terms cleanly
  assert.equal(translateDemoArToEn('مخططات إنارة HVAC'), 'Plans Lighting HVAC');
  const demoTaskRes = createDemoTaskStrict({ titleAr: 'مسقط أفقي معماري', descriptionAr: 'مراجعة تشطيبات فيلا' });
  assert.ok(demoTaskRes.task.titleEn.includes('Floor Plan'), 'Demo task titleEn should be locally translated');
  assert.ok(!/[\u0600-\u06FF]/.test(demoTaskRes.task.titleEn), 'Demo task titleEn should not remain Arabic');

  const demoProj = createDemoProject({ nameAr: 'فيلا تصميم داخلي', clientAr: 'شركة النخبة' });
  assert.ok(demoProj.nameEn.includes('Interior Design'), 'Demo project nameEn should be locally translated');
  assert.equal(demoProj.clientAr, 'شركة النخبة', 'Client name remains untouched');
});

test('Local exact glossary, normalized cache, and smart model tiering reduce Workers AI Neurons', async () => {
  resetTranslationGuardsForTest();
  const seenCalls = [];
  const env = {
    AI: {
      run: async (model, payload) => {
        seenCalls.push({ model, maxTokens: payload.max_tokens });
        return { response: 'Translated Result' };
      }
    }
  };

  // 1. Exact glossary terms must resolve with 0 AI calls (even with diacritics/alef variants)
  assert.equal(await translateArToEn(env, 'مخططات'), 'Plans');
  assert.equal(await translateArToEn(env, 'مَدِير مَشْرُوع'), 'Project Manager');
  assert.equal(await translateArToEn(env, 'رخصة بناء'), 'Building Permit');
  assert.equal(seenCalls.length, 0, 'Exact glossary matches must consume 0 AI calls');

  // 2. Short title uses 70B with compact dynamic max_tokens, and normalized cache deduplicates spacing/hamza
  const first = await translateArToEn(env, 'تعديل واجهات برج الأعمال', { table: 'tasks', targetColumn: 'title_en' });
  const second = await translateArToEn(env, 'تعديل   واجهات  برج  الاعمال', { table: 'tasks', targetColumn: 'title_en' });
  assert.equal(first, 'Translated Result');
  assert.equal(second, 'Translated Result');
  assert.equal(seenCalls.length, 1, 'Normalized Arabic cache key must prevent duplicate AI call');
  assert.equal(seenCalls[0].model, '@cf/meta/llama-3.3-70b-instruct-fp8-fast');
  assert.ok(seenCalls[0].maxTokens < 150, `Expected compact dynamic max_tokens for short title, got ${seenCalls[0].maxTokens}`);

  // 3. Long prose description (> 140 chars) routes to cheaper 8B model first
  const longDesc = 'مراجعة شاملة لجميع المخططات المعمارية والإنشائية والكهربائية والميكانيكية الخاصة بالمشروع والتأكد من مطابقتها لاشتراطات الكود الهندسي قبل الرفع للاعتماد النهائي من الاستشاري.';
  await translateArToEn(env, longDesc, { table: 'tasks', targetColumn: 'description_en' });
  assert.equal(seenCalls.length, 2);
  assert.equal(seenCalls[1].model, '@cf/meta/llama-3.1-8b-instruct');

  // 4. Partial batch JSON falls back to individual translation only for the missing field
  resetTranslationGuardsForTest();
  let callIndex = 0;
  let patched = null;
  const partialBatchEnv = {
    AI: {
      run: async () => {
        callIndex += 1;
        if (callIndex === 1) {
          return { response: JSON.stringify({ title_en: 'Al Noor Tower' }) };
        }
        return { response: 'Full Structural Audit' };
      }
    }
  };
  const mockSupabase = {
    from: () => ({
      update: (patch) => {
        patched = patch;
        return {
          eq: () => ({
            is: async () => ({ error: null })
          })
        };
      }
    })
  };
  await autoTranslateEntity(partialBatchEnv, mockSupabase, {
    table: 'tasks',
    id: 'tsk_partial_batch',
    pairs: [
      { sourceText: 'برج النور السكني', targetValue: '', targetColumn: 'title_en' },
      { sourceText: 'تدقيق إنشائي كامل للمبنى', targetValue: '', targetColumn: 'description_en' }
    ]
  });
  assert.equal(callIndex, 2, 'Missing field from partial batch JSON must fall back to a single individual call');
  assert.deepEqual(patched, {
    title_en: 'Al Noor Tower',
    description_en: 'Full Structural Audit'
  });
});
