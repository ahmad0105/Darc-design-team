import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { invalidateTemplatesCache, invalidateBootstrapCache } from '../../core/cache.js';
import { toCamelCase } from '../../utils/transformers.js';
import { hasPermission } from '../../utils/permissions.js';
import { generateSecureId, runInBackground } from '../../core/security.js';
import { autoTranslateEntity } from '../../core/translate.service.js';
import { sanitizeString } from '../../core/validator.js';
import { getDemoPayload, createDemoTemplate, updateDemoTemplate, deleteDemoTemplate } from '../demo/demo.service.js';

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

export function isTemplateCodeReserved(existingTemplates = [], codeToTest = '', excludeId = null) {
  if (!codeToTest || typeof codeToTest !== 'string') return false;
  const cleanLower = codeToTest.trim().toLowerCase();
  if (!cleanLower) return false;
  const cleanNum = /^\d+$/.test(codeToTest.trim()) ? parseInt(codeToTest.trim(), 10) : null;

  return existingTemplates.some(t => {
    if (!t || !t.code) return false;
    if (excludeId && t.id === excludeId) return false;
    const ex = String(t.code).trim().toLowerCase();
    if (ex === cleanLower) return true;
    if (cleanNum !== null && /^\d+$/.test(ex)) {
      if (parseInt(ex, 10) === cleanNum) return true;
    }
    return false;
  });
}

export function getLowestAvailableTemplateCode(existingTemplates = []) {
  const usedNums = new Set();
  for (const t of existingTemplates) {
    if (t?.code && /^\d+$/.test(String(t.code).trim())) {
      const n = parseInt(String(t.code).trim(), 10);
      if (n > 0) usedNums.add(n);
    }
  }
  let candidate = 1;
  while (usedNums.has(candidate)) {
    candidate++;
  }
  return candidate < 10 ? `0${candidate}` : `${candidate}`;
}

app.get('/', async (c) => {
  if (c.get('isDemo')) {
    const demoData = getDemoPayload();
    return c.json({ templates: demoData.templates || [] });
  }
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const { data, error } = await supabase.from('templates').select('*').is('deleted_at', null).order('id', { ascending: true });
  if (error) {
    return c.json({ templates: [] });
  }
  return c.json({ templates: toCamelCase(data || []) });
});

app.post('/', async (c) => {
  const body = await c.req.json().catch(() => ({}));
  if (c.get('isDemo')) {
    const rawNameAr = typeof body.nameAr === 'string' ? sanitizeString(body.nameAr.replace(/<[^>]*>/g, '')).trim() : '';
    if (!rawNameAr) return c.json({ error: 'اسم القالب بالعربية مطلوب' }, 400);
    const created = createDemoTemplate(body);
    return c.json({ ok: true, isDemo: true, template: created }, 201);
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!(await hasPermission(supabase, userId, roleId, 'manage_templates'))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لإدارة القوالب' }, 403);
  }

  const rawNameAr = typeof body.nameAr === 'string' ? sanitizeString(body.nameAr.replace(/<[^>]*>/g, '')).trim() : '';
  if (!rawNameAr) {
    return c.json({ error: 'اسم القالب بالعربية مطلوب' }, 400);
  }
  const rawNameEn = typeof body.nameEn === 'string' ? sanitizeString(body.nameEn.replace(/<[^>]*>/g, '')).trim() : rawNameAr;

  const rawWeight = Number(body.defaultWeight);
  const defaultWeight = (!isNaN(rawWeight) && rawWeight >= 1) ? Math.min(100, Math.round(rawWeight)) : 1;

  const rawDuration = Number(body.defaultDuration);
  const defaultDuration = (!isNaN(rawDuration) && rawDuration >= 1) ? Math.min(365, Math.round(rawDuration)) : 5;

  // Retrieve ALL templates (including soft-deleted) since templates.code has a DB UNIQUE constraint
  const { data: existingTemplates } = await supabase
    .from('templates')
    .select('id, code');

  let finalCode = '';
  const providedCode = (typeof body.code === 'string') ? sanitizeString(body.code).trim().slice(0, 50) : '';

  if (!providedCode) {
    finalCode = getLowestAvailableTemplateCode(existingTemplates || []);
  } else {
    if (isTemplateCodeReserved(existingTemplates || [], providedCode)) {
      return c.json({ error: 'الرمز / الكود محجوز من قبل' }, 400);
    }
    finalCode = providedCode;
  }

  const id = generateSecureId('tpl_');
  const { data, error } = await supabase.from('templates').insert([{
    id,
    name_ar: rawNameAr.slice(0, 100),
    name_en: rawNameEn.slice(0, 100),
    code: finalCode,
    type_ar: (typeof body.typeAr === 'string' && body.typeAr.trim()) ? sanitizeString(body.typeAr).slice(0, 50) : 'مخطط',
    type_en: (typeof body.typeEn === 'string' && body.typeEn.trim()) ? sanitizeString(body.typeEn).slice(0, 50) : 'Drawing',
    category_id: (typeof body.categoryId === 'string' && body.categoryId.trim()) ? sanitizeString(body.categoryId).slice(0, 50) : 'architectural',
    category_ar: (typeof body.categoryAr === 'string' && body.categoryAr.trim()) ? sanitizeString(body.categoryAr).slice(0, 50) : 'معماري',
    category_en: (typeof body.categoryEn === 'string' && body.categoryEn.trim()) ? sanitizeString(body.categoryEn).slice(0, 50) : 'Architectural',
    category_icon: (typeof body.categoryIcon === 'string' && body.categoryIcon.trim()) ? sanitizeString(body.categoryIcon).slice(0, 10) : '◌',
    default_weight: defaultWeight,
    default_duration: defaultDuration
  }]).select().single();
  if (error) throw error;
  invalidateTemplatesCache();
  invalidateBootstrapCache();

  runInBackground(c, autoTranslateEntity(c.env, supabase, {
    table: 'templates',
    id: data.id,
    isDemo: Boolean(c.get('isDemo')),
    userId,
    pairs: [
      { sourceText: data.name_ar, targetValue: data.name_en, targetColumn: 'name_en', maxLen: 100, force: !body.nameEn },
      { sourceText: data.type_ar, targetValue: data.type_en, targetColumn: 'type_en', maxLen: 50, force: !body.typeEn },
      { sourceText: data.category_ar, targetValue: data.category_en, targetColumn: 'category_en', maxLen: 50, force: !body.categoryEn }
    ]
  }));

  return c.json({ ok: true, template: toCamelCase(data) }, 201);
});

app.patch('/:id', async (c) => {
  const templateId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(templateId)) {
    return c.json({ error: 'معرف القالب غير صالح' }, 400);
  }
  const body = await c.req.json().catch(() => ({}));

  if (c.get('isDemo')) {
    const updated = updateDemoTemplate(templateId, body);
    if (!updated) return c.json({ error: 'القالب غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true, template: updated });
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!(await hasPermission(supabase, userId, roleId, 'manage_templates'))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لإدارة القوالب' }, 403);
  }

  const { data: existingTpl } = await supabase
    .from('templates')
    .select('*')
    .eq('id', templateId)
    .is('deleted_at', null)
    .maybeSingle();
  if (!existingTpl) {
    return c.json({ error: 'القالب غير موجود' }, 404);
  }

  const updates = {};
  if (body.nameAr !== undefined) {
    if (typeof body.nameAr !== 'string' || !body.nameAr.trim()) {
      return c.json({ error: 'اسم القالب بالعربية لا يمكن أن يكون فارغاً' }, 400);
    }
    updates.name_ar = sanitizeString(body.nameAr.replace(/<[^>]*>/g, '')).trim().slice(0, 100);
    if (!updates.name_ar) return c.json({ error: 'اسم القالب بالعربية لا يمكن أن يكون فارغاً' }, 400);
  }
  if (body.nameEn !== undefined) {
    updates.name_en = typeof body.nameEn === 'string' ? sanitizeString(body.nameEn.replace(/<[^>]*>/g, '')).trim().slice(0, 100) : '';
  }
  if (body.code !== undefined && typeof body.code === 'string') {
    const cleanCode = sanitizeString(body.code).trim().slice(0, 50);
    if (!cleanCode) {
      return c.json({ error: 'الرمز / الكود لا يمكن أن يكون فارغاً' }, 400);
    }
    const { data: existingTemplates } = await supabase
      .from('templates')
      .select('id, code')
      .neq('id', templateId);

    if (isTemplateCodeReserved(existingTemplates || [], cleanCode)) {
      return c.json({ error: 'الرمز / الكود محجوز من قبل' }, 400);
    }
    updates.code = cleanCode;
  }
  if (body.typeAr !== undefined && typeof body.typeAr === 'string') updates.type_ar = sanitizeString(body.typeAr).slice(0, 50);
  if (body.typeEn !== undefined && typeof body.typeEn === 'string') updates.type_en = sanitizeString(body.typeEn).slice(0, 50);
  if (body.categoryId !== undefined && typeof body.categoryId === 'string') updates.category_id = sanitizeString(body.categoryId).slice(0, 50);
  if (body.categoryAr !== undefined && typeof body.categoryAr === 'string') updates.category_ar = sanitizeString(body.categoryAr).slice(0, 50);
  if (body.categoryEn !== undefined && typeof body.categoryEn === 'string') updates.category_en = sanitizeString(body.categoryEn).slice(0, 50);
  if (body.categoryIcon !== undefined && typeof body.categoryIcon === 'string') updates.category_icon = sanitizeString(body.categoryIcon).slice(0, 10);
  if (body.defaultWeight !== undefined) {
    const w = Number(body.defaultWeight);
    if (!isNaN(w) && w >= 1) updates.default_weight = Math.min(100, Math.round(w));
  }
  if (body.defaultDuration !== undefined) {
    const d = Number(body.defaultDuration);
    if (!isNaN(d) && d >= 1) updates.default_duration = Math.min(365, Math.round(d));
  }

  if (Object.keys(updates).length === 0) {
    return c.json({ ok: true, template: toCamelCase(existingTpl) });
  }
  
  const { data, error } = await supabase.from('templates').update(updates).eq('id', templateId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!data) return c.json({ error: 'القالب غير موجود' }, 404);
  invalidateTemplatesCache();
  invalidateBootstrapCache();

  const tplNameChanged = updates.name_ar !== undefined && updates.name_ar !== existingTpl.name_ar;
  const tplNameEnExplicit = updates.name_en !== undefined && updates.name_en !== existingTpl.name_en;
  const tplTypeChanged = updates.type_ar !== undefined && updates.type_ar !== existingTpl.type_ar;
  const tplTypeEnExplicit = updates.type_en !== undefined && updates.type_en !== existingTpl.type_en;
  const tplCatChanged = updates.category_ar !== undefined && updates.category_ar !== existingTpl.category_ar;
  const tplCatEnExplicit = updates.category_en !== undefined && updates.category_en !== existingTpl.category_en;

  if ((tplNameChanged && !tplNameEnExplicit) || (tplTypeChanged && !tplTypeEnExplicit) || (tplCatChanged && !tplCatEnExplicit)) {
    runInBackground(c, autoTranslateEntity(c.env, supabase, {
      table: 'templates',
      id: templateId,
      isDemo: Boolean(c.get('isDemo')),
      userId,
      pairs: [
        ...(tplNameChanged && !tplNameEnExplicit ? [{ sourceText: data.name_ar, targetValue: data.name_en, targetColumn: 'name_en', maxLen: 100, force: true }] : []),
        ...(tplTypeChanged && !tplTypeEnExplicit ? [{ sourceText: data.type_ar, targetValue: data.type_en, targetColumn: 'type_en', maxLen: 50, force: true }] : []),
        ...(tplCatChanged && !tplCatEnExplicit ? [{ sourceText: data.category_ar, targetValue: data.category_en, targetColumn: 'category_en', maxLen: 50, force: true }] : [])
      ]
    }));
  }

  return c.json({ ok: true, template: toCamelCase(data) });
});

app.delete('/:id', async (c) => {
  const templateId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(templateId)) {
    return c.json({ error: 'معرف القالب غير صالح' }, 400);
  }
  if (c.get('isDemo')) {
    const deleted = deleteDemoTemplate(templateId);
    if (!deleted) return c.json({ error: 'القالب غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!(await hasPermission(supabase, userId, roleId, 'manage_templates'))) {
    return c.json({ error: 'لا تملك الصلاحية المطلوبة لإدارة القوالب' }, 403);
  }

  const { data: deletedRow, error } = await supabase
    .from('templates')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', templateId)
    .is('deleted_at', null)
    .select('id')
    .maybeSingle();
  if (error) throw error;
  if (!deletedRow) return c.json({ error: 'القالب غير موجود' }, 404);
  invalidateTemplatesCache();
  invalidateBootstrapCache();
  return c.json({ ok: true });
});

export default app;
