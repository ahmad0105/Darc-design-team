import { createDemoDataset, createInitialDemoSuppliersStore } from './demo.data.js';
import { sanitizeString } from '../../core/validator.js';
import { generateSecureId } from '../../core/security.js';

const VALID_DEMO_TASK_STATUSES = ['not_started', 'in_progress', 'review', 'approval', 'done', 'blocked', 'canceled'];
const VALID_DEMO_TASK_PRIORITIES = ['low', 'medium', 'high', 'urgent'];
const DEMO_ARABIC_REGEX = /[\u0600-\u06FF]/;

const DEMO_AEC_PHRASES = [
  [/مسقط\s+أفقي|مساقط\s+أفقية/g, 'Floor Plan'],
  [/تصميم\s+داخلي/g, 'Interior Design'],
  [/تنسيق\s+مواقع|لاندسكيب/g, 'Landscape Design'],
  [/مدير\s+مشروع|مدير\s+المشروع/g, 'Project Manager'],
  [/مهندس\s+معماري\s+أول/g, 'Senior Architect'],
  [/مهندس\s+معماري/g, 'Architectural Engineer'],
  [/مهندس\s+إنشائي/g, 'Structural Engineer'],
  [/مهندس\s+كهرباء/g, 'Electrical Engineer'],
  [/مهندس\s+ميكانيك/g, 'Mechanical Engineer'],
  [/جدول\s+كميات|مقايسة/g, 'BOQ'],
  [/مخططات/g, 'Plans'],
  [/مخطط/g, 'Plan'],
  [/واجهات/g, 'Elevations'],
  [/واجهة/g, 'Elevation'],
  [/مقاطع|قطاعات/g, 'Sections'],
  [/مقطع|قطاع/g, 'Section'],
  [/مناظير/g, '3D Perspectives'],
  [/منظور/g, '3D Perspective'],
  [/تعديلات/g, 'Revisions'],
  [/تعديل/g, 'Revision'],
  [/تشطيبات|تشطيب/g, 'Finishing'],
  [/اعتماد/g, 'Approval'],
  [/مراجعة/g, 'Review'],
  [/معمارية|معماري/g, 'Architectural'],
  [/إنشائية|إنشائي/g, 'Structural'],
  [/كهربائية|كهرباء/g, 'Electrical'],
  [/إنارة|إضاءة/g, 'Lighting'],
  [/تكييف/g, 'HVAC'],
  [/سباكة|صحي/g, 'Plumbing'],
  [/تفاصيل|تفصيلة/g, 'Details'],
  [/جدران|حوائط/g, 'Walls'],
  [/أسقف|سقف/g, 'Ceiling'],
  [/أرضيات/g, 'Flooring'],
  [/فيلا/g, 'Villa'],
  [/برج/g, 'Tower'],
  [/منتجع/g, 'Resort'],
  [/مبنى/g, 'Building'],
  [/مشروع/g, 'Project'],
  [/مهمة/g, 'Task'],
  [/قالب/g, 'Template'],
  [/دور/g, 'Role'],
  [/مهندس/g, 'Engineer'],
  [/مصمم/g, 'Designer'],
  [/مراجع/g, 'Reviewer'],
  [/تذكير/g, 'Reminder'],
  [/نسخة/g, 'Copy'],
  [/تجريبية|تجريبي/g, 'Demo'],
  [/هندسية|هندسي/g, 'Engineering'],
  [/جديدة|جديد/g, 'New']
];

/**
 * Zero-Neuron deterministic local AEC glossary translator strictly for public Demo Mode.
 * Never calls Cloudflare Workers AI so anonymous demo sessions consume 0 Neurons.
 */
export function translateDemoArToEn(text, fallbackEn = '') {
  const raw = sanitizeString(String(text || '')).trim();
  if (!raw) return fallbackEn;
  if (!DEMO_ARABIC_REGEX.test(raw)) return raw;

  let out = raw.replace(/\bال(?=[\u0600-\u06FF]{2,})/g, '');
  for (const [pattern, en] of DEMO_AEC_PHRASES) {
    out = out.replace(pattern, ` ${en} `);
  }
  // Remove remaining Arabic characters/particles while preserving English words, numbers, and punctuation
  const stripped = out
    .replace(/[\u0600-\u06FF\u064B-\u065F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\(\s*\)/g, '')
    .trim();

  if (stripped && /[A-Za-z]/.test(stripped)) {
    return sanitizeString(stripped);
  }
  return fallbackEn || raw;
}

function parseDemoStrictNumber(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : null;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    return Number.isFinite(num) ? num : null;
  }
  return null;
}

function parseDemoDateInput(val) {
  if (val === undefined) return { provided: false, value: null };
  if (val === null || val === '') return { provided: true, value: null };
  if (typeof val !== 'string') return { provided: true, error: 'صيغة التاريخ غير صالحة' };
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const d = new Date(`${trimmed}T00:00:00Z`);
    if (isNaN(d.getTime())) return { provided: true, error: 'التاريخ غير صالح' };
    return { provided: true, value: trimmed };
  }
  const d = new Date(trimmed);
  if (isNaN(d.getTime())) return { provided: true, error: 'التاريخ غير صالح' };
  return { provided: true, value: d.toISOString().split('T')[0] };
}

function extractDemoSortOrder(task) {
  if (!task || typeof task !== 'object') return 0;
  const candidates = [
    task.sortOrder,
    task.sort_order,
    task.customFields?.sortOrder,
    task.customFields?.sort_order,
    task.custom_fields?.sortOrder,
    task.custom_fields?.sort_order
  ];
  for (const c of candidates) {
    if (typeof c === 'number' && Number.isFinite(c)) return c;
  }
  return 0;
}

function sanitizeDemoCustomFields(cf) {
  if (!cf || typeof cf !== 'object' || Array.isArray(cf)) return {};
  const clean = { ...cf };
  delete clean.__proto__;
  delete clean.constructor;
  delete clean.prototype;
  delete clean.tokenVersion;
  delete clean.resetToken;
  delete clean.resetExpiresAt;
  if (Array.isArray(clean.dependencies)) {
    clean.dependencies = clean.dependencies
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().slice(0, 50));
  }
  if (Array.isArray(clean.additionalAssignees)) {
    clean.additionalAssignees = clean.additionalAssignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().slice(0, 50));
  }
  if (Array.isArray(clean.externalAssignees)) {
    clean.externalAssignees = clean.externalAssignees
      .filter(x => typeof x === 'string' && x.trim().length > 0)
      .map(x => x.trim().replace(/<[^>]*>/g, '').replace(/[<>]/g, '').slice(0, 100));
  }
  return clean;
}

let _demoStore = createDemoDataset();
let _demoSuppliersStore = createInitialDemoSuppliersStore();

function getNextDemoProjectSortOrder(projectId) {
  const sameProjectTasks = (_demoStore.tasks || []).filter(t => t.projectId === projectId);
  if (sameProjectTasks.length === 0) return 0;
  return Math.max(...sameProjectTasks.map(extractDemoSortOrder)) + 65536;
}

function cleanupPendingDemoRemindersForTask(taskId) {
  if (!Array.isArray(_demoStore.reminders) || !taskId) return;
  _demoStore.reminders = _demoStore.reminders.filter(r => r.taskId !== taskId || r.isSent);
}

// Auto-cleanup interval: Exactly 15 minutes (900,000 ms)
// Automatically purges all demo mutations and restores pristine showcase state
export const DEMO_RESET_INTERVAL_MS = 15 * 60 * 1000;
let _lastResetTime = Date.now();
let _demoVersion = 1;

export function bumpDemoVersion() {
  _demoVersion++;
  return _demoVersion;
}

export function getDemoVersion() {
  return _demoVersion;
}

export function checkAndAutoReset() {
  const now = Date.now();
  if (now - _lastResetTime >= DEMO_RESET_INTERVAL_MS) {
    _demoStore = createDemoDataset();
    _demoSuppliersStore = createInitialDemoSuppliersStore();
    _lastResetTime = now;
    _demoVersion = 1;
    return true;
  }
  return false;
}

export function getDemoSuppliersStore() {
  checkAndAutoReset();
  return _demoSuppliersStore;
}

export function getDemoPayload() {
  checkAndAutoReset();
  const payload = JSON.parse(JSON.stringify(_demoStore));
  payload.isDemo = true;
  payload.demoExpiresIn = Math.max(0, Math.floor((_lastResetTime + DEMO_RESET_INTERVAL_MS - Date.now()) / 1000));
  return payload;
}

export function resetDemoPayload() {
  _demoStore = createDemoDataset();
  _demoSuppliersStore = createInitialDemoSuppliersStore();
  _lastResetTime = Date.now();
  _demoVersion = 1;
  const payload = JSON.parse(JSON.stringify(_demoStore));
  payload.isDemo = true;
  payload.demoExpiresIn = Math.floor(DEMO_RESET_INTERVAL_MS / 1000);
  return payload;
}

function calculateDemoAutoProgress(status) {
  switch (status) {
    case 'not_started': return 0;
    case 'in_progress': return 50;
    case 'review':
    case 'approval': return 80;
    case 'done':
    case 'completed': return 100;
    default: return null;
  }
}

function recalculateDemoProjectProgress(projectId) {
  if (!projectId) return;
  const project = (_demoStore.projects || []).find(p => p.id === projectId);
  if (!project) return;
  const pTasks = (_demoStore.tasks || []).filter(t => t.projectId === project.id && t.status !== 'canceled');
  let totalW = 0;
  let weightedProg = 0;
  for (const t of pTasks) {
    const w = Number(t.weight) || 1;
    const prog = Number(t.progress) || (t.status === 'done' || t.status === 'completed' ? 100 : 0);
    totalW += w;
    weightedProg += w * (prog / 100);
  }
  project.progress = totalW > 0 ? Math.round((weightedProg / totalW) * 100) : 0;
  project.totalWeight = totalW;

  const hasTasks = pTasks.length > 0;
  const allDone = hasTasks && pTasks.every(t => t.status === 'done' || t.status === 'completed');
  if (hasTasks && allDone && project.progress === 100) {
    project.lifecycle = 'completed';
  } else if (project.lifecycle === 'completed' && (!allDone || project.progress < 100)) {
    project.lifecycle = 'active';
  }
}

function sanitizeDemoPatch(updates) {
  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) return {};
  const clean = { ...updates };
  delete clean.__proto__;
  delete clean.constructor;
  delete clean.prototype;
  delete clean.id;
  delete clean.projectId;
  delete clean.project_id;
  delete clean.createdAt;
  delete clean.created_at;
  delete clean.type;
  delete clean.expectedUpdatedAt;
  delete clean.forceOverwrite;
  return clean;
}

export function updateDemoTaskStrict(taskId, updates = {}) {
  checkAndAutoReset();
  const task = _demoStore.tasks.find(t => t.id === taskId);
  if (!task) return { task: null, error: 'المهمة غير موجودة', status: 404 };

  if (updates.expectedUpdatedAt && !updates.forceOverwrite && task.updatedAt) {
    const serverMs = new Date(task.updatedAt).getTime();
    const expectedMs = new Date(updates.expectedUpdatedAt).getTime();
    if (Number.isFinite(serverMs) && Number.isFinite(expectedMs) && serverMs - expectedMs > 2000) {
      return {
        task: null,
        error: 'تعارض في التعديل: قام عضو آخر في الفريق بتحديث هذه المهمة أثناء قيامك بالعمل عليها.',
        code: 'CONCURRENT_MODIFICATION_CONFLICT',
        status: 409,
        latestTask: task
      };
    }
  }

  const cleanUpdates = sanitizeDemoPatch(updates);
  const oldStatus = task.status;
  const normalizedUpdates = {};

  const titleArIn = cleanUpdates.titleAr !== undefined ? cleanUpdates.titleAr : cleanUpdates.title_ar;
  if (titleArIn !== undefined) {
    const cleaned = sanitizeString(String(titleArIn || '')).slice(0, 255);
    if (!cleaned) return { task: null, error: 'اسم المهمة بالعربية لا يمكن أن يكون فارغاً', status: 400 };
    normalizedUpdates.titleAr = cleaned;
  }

  const titleEnIn = cleanUpdates.titleEn !== undefined ? cleanUpdates.titleEn : cleanUpdates.title_en;
  if (titleEnIn !== undefined && String(titleEnIn).trim()) {
    normalizedUpdates.titleEn = sanitizeString(String(titleEnIn)).slice(0, 255);
  } else if (normalizedUpdates.titleAr && normalizedUpdates.titleAr !== task.titleAr) {
    normalizedUpdates.titleEn = translateDemoArToEn(normalizedUpdates.titleAr, task.titleEn || 'Demo Task').slice(0, 255);
  }

  const descArIn = cleanUpdates.descriptionAr !== undefined ? cleanUpdates.descriptionAr : cleanUpdates.description_ar;
  if (descArIn !== undefined) {
    normalizedUpdates.descriptionAr = sanitizeString(String(descArIn || '')).slice(0, 4000);
  }

  const descEnIn = cleanUpdates.descriptionEn !== undefined ? cleanUpdates.descriptionEn : cleanUpdates.description_en;
  if (descEnIn !== undefined && String(descEnIn).trim()) {
    normalizedUpdates.descriptionEn = sanitizeString(String(descEnIn)).slice(0, 4000);
  } else if (normalizedUpdates.descriptionAr !== undefined && normalizedUpdates.descriptionAr !== task.descriptionAr) {
    normalizedUpdates.descriptionEn = normalizedUpdates.descriptionAr
      ? translateDemoArToEn(normalizedUpdates.descriptionAr, '').slice(0, 4000)
      : '';
  }

  const typeArIn = cleanUpdates.typeAr !== undefined ? cleanUpdates.typeAr : cleanUpdates.type_ar;
  if (typeArIn !== undefined) {
    normalizedUpdates.typeAr = typeArIn ? sanitizeString(String(typeArIn)).slice(0, 50) : null;
  }

  const typeEnIn = cleanUpdates.typeEn !== undefined ? cleanUpdates.typeEn : cleanUpdates.type_en;
  if (typeEnIn !== undefined) {
    normalizedUpdates.typeEn = typeEnIn ? sanitizeString(String(typeEnIn)).slice(0, 50) : null;
  }

  if (cleanUpdates.status !== undefined) {
    if (!VALID_DEMO_TASK_STATUSES.includes(cleanUpdates.status)) {
      return { task: null, error: 'حالة المهمة غير صالحة', status: 400 };
    }
    normalizedUpdates.status = cleanUpdates.status;
  }

  if (cleanUpdates.priority !== undefined) {
    if (!VALID_DEMO_TASK_PRIORITIES.includes(cleanUpdates.priority)) {
      return { task: null, error: 'أولوية المهمة غير صالحة', status: 400 };
    }
    normalizedUpdates.priority = cleanUpdates.priority;
  }

  if (cleanUpdates.weight !== undefined) {
    const parsedW = parseDemoStrictNumber(cleanUpdates.weight);
    if (parsedW === null) return { task: null, error: 'قيمة وزن المهمة غير صالحة', status: 400 };
    normalizedUpdates.weight = Math.max(1, Math.min(100, Math.round(parsedW)));
  }

  const rawProgress = cleanUpdates.progress;
  const hasExplicitProgress = rawProgress !== undefined && rawProgress !== null && rawProgress !== '';
  if (hasExplicitProgress) {
    const parsedP = parseDemoStrictNumber(rawProgress);
    if (parsedP === null) return { task: null, error: 'قيمة نسبة الإنجاز غير صالحة', status: 400 };
    normalizedUpdates.progress = Math.max(0, Math.min(100, Math.round(parsedP)));
  }

  for (const [camel, snake] of [['assigneeId', 'assignee_id'], ['reviewerId', 'reviewer_id'], ['approverId', 'approver_id'], ['parentTaskId', 'parent_task_id'], ['templateId', 'template_id']]) {
    const fkVal = cleanUpdates[camel] !== undefined ? cleanUpdates[camel] : cleanUpdates[snake];
    if (fkVal !== undefined) {
      normalizedUpdates[camel] = (typeof fkVal === 'string' && fkVal.trim()) ? fkVal.trim() : null;
    }
  }

  const startRaw = cleanUpdates.startDate !== undefined ? cleanUpdates.startDate : cleanUpdates.start_date;
  const dueRaw = cleanUpdates.dueDate !== undefined ? cleanUpdates.dueDate : cleanUpdates.due_date;
  const parsedStart = parseDemoDateInput(startRaw);
  if (parsedStart.error) return { task: null, error: parsedStart.error, status: 400 };
  const parsedDue = parseDemoDateInput(dueRaw);
  if (parsedDue.error) return { task: null, error: parsedDue.error, status: 400 };
  if (parsedStart.provided) normalizedUpdates.startDate = parsedStart.value;
  if (parsedDue.provided) normalizedUpdates.dueDate = parsedDue.value;

  if (parsedStart.provided || parsedDue.provided) {
    const effStart = normalizedUpdates.startDate !== undefined ? normalizedUpdates.startDate : task.startDate;
    const effDue = normalizedUpdates.dueDate !== undefined ? normalizedUpdates.dueDate : task.dueDate;
    if (effStart && effDue && String(effDue).slice(0, 10) < String(effStart).slice(0, 10)) {
      return { task: null, error: 'تاريخ الانتهاء يجب أن يكون مساوياً أو لاحقاً لتاريخ البدء', status: 400 };
    }
  }

  if (cleanUpdates.sortOrder !== undefined || cleanUpdates.sort_order !== undefined) {
    const rawSort = cleanUpdates.sortOrder !== undefined ? cleanUpdates.sortOrder : cleanUpdates.sort_order;
    const parsedSort = parseDemoStrictNumber(rawSort);
    if (parsedSort === null) return { task: null, error: 'قيمة الترتيب (sortOrder) غير صالحة', status: 400 };
    normalizedUpdates.sortOrder = parsedSort;
  }

  const nextCFInput = cleanUpdates.customFields !== undefined ? cleanUpdates.customFields : cleanUpdates.custom_fields;
  if (nextCFInput !== undefined || Array.isArray(cleanUpdates.dependencies) || normalizedUpdates.sortOrder !== undefined) {
    const existingCF = (task.customFields && typeof task.customFields === 'object') ? task.customFields : {};
    const depUpdate = Array.isArray(cleanUpdates.dependencies) ? { dependencies: cleanUpdates.dependencies } : {};
    const sortUpdate = normalizedUpdates.sortOrder !== undefined ? { sortOrder: normalizedUpdates.sortOrder, sort_order: normalizedUpdates.sortOrder } : {};
    normalizedUpdates.customFields = sanitizeDemoCustomFields({
      ...existingCF,
      ...(nextCFInput && typeof nextCFInput === 'object' ? nextCFInput : {}),
      ...depUpdate,
      ...sortUpdate
    });
    if (Array.isArray(normalizedUpdates.customFields.dependencies)) {
      normalizedUpdates.dependencies = normalizedUpdates.customFields.dependencies;
    }
  }

  const nextStatus = normalizedUpdates.status || task.status;
  if (nextStatus === 'done' && oldStatus !== 'done') {
    const deps = normalizedUpdates.customFields?.dependencies || normalizedUpdates.dependencies || task.customFields?.dependencies || task.dependencies || [];
    if (Array.isArray(deps) && deps.length > 0) {
      const hasIncomplete = deps.some(depId => {
        const dep = _demoStore.tasks.find(t => t.id === depId);
        return dep && dep.status !== 'done' && dep.status !== 'completed';
      });
      if (hasIncomplete) {
        return { task: null, error: 'لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها', code: 'INCOMPLETE_DEPENDENCIES', status: 400 };
      }
    }
  }

  const now = new Date().toISOString();
  Object.assign(task, normalizedUpdates, { updatedAt: now });

  if (normalizedUpdates.status && !hasExplicitProgress) {
    if (task.status === 'blocked' && (oldStatus === 'done' || task.progress >= 100)) {
      task.progress = 80;
    } else {
      const autoP = calculateDemoAutoProgress(task.status);
      if (autoP !== null) {
        task.progress = autoP;
      }
    }
  }

  if (task.status === 'done' && oldStatus !== 'done') {
    task.completedAt = now;
  } else if (normalizedUpdates.status && task.status !== 'done' && oldStatus === 'done') {
    task.completedAt = null;
  }

  if (task.status === 'done' || task.status === 'canceled') {
    cleanupPendingDemoRemindersForTask(task.id);
  }

  if (normalizedUpdates.status && oldStatus !== normalizedUpdates.status && Array.isArray(_demoStore.auditLogs)) {
    _demoStore.auditLogs.unshift({
      id: 'aud_demo_' + Math.random().toString(36).substring(2, 8),
      userId: 'usr_demo',
      action: 'status_change',
      entityType: 'task',
      entityId: task.id,
      details: {
        title: task.titleAr || task.titleEn || task.title || 'Demo Task',
        oldStatus,
        newStatus: normalizedUpdates.status
      },
      createdAt: now
    });
  }
  recalculateDemoProjectProgress(task.projectId);
  bumpDemoVersion();
  return { task, status: 200 };
}

export function applyDemoTaskUpdate(taskId, updates) {
  const res = updateDemoTaskStrict(taskId, updates);
  return res.task || null;
}

export function applyDemoTasksReorder(items = []) {
  checkAndAutoReset();
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: true, items: [] };
  }

  const now = new Date().toISOString();
  const plannedStatusMap = new Map();

  for (const item of items) {
    if (!item || !item.id) continue;
    if (item.status !== undefined && item.status !== null && !VALID_DEMO_TASK_STATUSES.includes(item.status)) {
      return { ok: false, status: 400, error: 'حالة المهمة غير صالحة' };
    }
    if (item.sortOrder !== undefined || item.sort_order !== undefined) {
      const rawSort = item.sortOrder !== undefined ? item.sortOrder : item.sort_order;
      if (parseDemoStrictNumber(rawSort) === null) {
        return { ok: false, status: 400, error: 'قيمة الترتيب (sortOrder) غير صالحة' };
      }
    }
    if (item.status) {
      plannedStatusMap.set(item.id, item.status);
    }
  }

  for (const item of items) {
    if (!item || !item.id) continue;
    const task = _demoStore.tasks.find(t => t.id === item.id);
    if (!task) continue;
    const nextStatus = item.status || task.status;
    if (nextStatus === 'done' && task.status !== 'done') {
      const deps = task.customFields?.dependencies || task.dependencies || [];
      if (Array.isArray(deps) && deps.length > 0) {
        const hasIncomplete = deps.some(depId => {
          const batchStatus = plannedStatusMap.get(depId);
          if (batchStatus) return batchStatus !== 'done' && batchStatus !== 'completed';
          const dep = _demoStore.tasks.find(t => t.id === depId);
          return dep && dep.status !== 'done' && dep.status !== 'completed';
        });
        if (hasIncomplete) {
          return {
            ok: false,
            status: 400,
            code: 'INCOMPLETE_DEPENDENCIES',
            error: 'لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها'
          };
        }
      }
    }
  }

  const appliedItems = [];
  const affectedProjects = new Set();

  for (const item of items) {
    if (!item || !item.id) continue;
    const task = _demoStore.tasks.find(t => t.id === item.id);
    if (!task) continue;

    const existingSortOrder = extractDemoSortOrder(task);
    const hasIncomingSort = item.sortOrder !== undefined || item.sort_order !== undefined;
    const sortOrderVal = hasIncomingSort
      ? parseDemoStrictNumber(item.sortOrder !== undefined ? item.sortOrder : item.sort_order)
      : existingSortOrder;
    const effectiveStatus = item.status || task.status;
    const isStatusChanging = effectiveStatus !== task.status;
    const isSortChanging = sortOrderVal !== existingSortOrder;

    if (!isStatusChanging && !isSortChanging) continue;

    const oldStatus = task.status;
    task.status = effectiveStatus;
    task.sortOrder = sortOrderVal;
    const existingCF = (task.customFields && typeof task.customFields === 'object') ? task.customFields : {};
    task.customFields = { ...existingCF, sortOrder: sortOrderVal, sort_order: sortOrderVal };
    task.updatedAt = now;

    if (isStatusChanging) {
      if (effectiveStatus === 'blocked' && (oldStatus === 'done' || task.progress >= 100)) {
        task.progress = 80;
      } else {
        const autoP = calculateDemoAutoProgress(effectiveStatus);
        if (autoP !== null) task.progress = autoP;
      }
      if (effectiveStatus === 'done' && oldStatus !== 'done') {
        task.completedAt = now;
      } else if (effectiveStatus !== 'done' && oldStatus === 'done') {
        task.completedAt = null;
      }
      if (effectiveStatus === 'done' || effectiveStatus === 'canceled') {
        cleanupPendingDemoRemindersForTask(task.id);
      }
      if (Array.isArray(_demoStore.auditLogs)) {
        _demoStore.auditLogs.unshift({
          id: 'aud_demo_' + Math.random().toString(36).substring(2, 8),
          userId: 'usr_demo',
          action: 'status_change',
          entityType: 'task',
          entityId: task.id,
          details: { title: task.titleAr || task.titleEn || 'Demo Task', oldStatus, newStatus: effectiveStatus },
          createdAt: now
        });
      }
    }

    affectedProjects.add(task.projectId);
    appliedItems.push({
      id: task.id,
      projectId: task.projectId,
      project_id: task.projectId,
      status: task.status,
      sortOrder: sortOrderVal,
      progress: task.progress,
      updatedAt: now,
      updated_at: now,
      ...(task.completedAt !== undefined ? { completedAt: task.completedAt } : {})
    });
  }

  for (const pid of affectedProjects) {
    recalculateDemoProjectProgress(pid);
  }
  if (appliedItems.length > 0) bumpDemoVersion();
  return { ok: true, items: appliedItems };
}

export function createDemoTaskStrict(taskData = {}) {
  checkAndAutoReset();
  const projectId = taskData.projectId || taskData.project_id || 'prj_demo_villa';
  if (taskData.projectId || taskData.project_id) {
    const projectExists = (_demoStore.projects || []).some(p => p.id === projectId);
    if (!projectExists) return { task: null, error: 'المشروع غير موجود', status: 404 };
  }

  const rawTitleAr = taskData.titleAr !== undefined ? taskData.titleAr : (taskData.title_ar !== undefined ? taskData.title_ar : taskData.title);
  const titleAr = sanitizeString(String(rawTitleAr !== undefined ? rawTitleAr : 'مهمة تجريبية جديدة')).slice(0, 255);
  if (!titleAr) {
    return { task: null, error: 'اسم المهمة مطلوب', status: 400 };
  }
  const rawTitleEn = taskData.titleEn !== undefined ? taskData.titleEn : (taskData.title_en !== undefined ? taskData.title_en : '');
  const titleEn = sanitizeString(
    String((rawTitleEn && String(rawTitleEn).trim()) ? rawTitleEn : translateDemoArToEn(titleAr, 'New Demo Task'))
  ).slice(0, 255);

  const status = VALID_DEMO_TASK_STATUSES.includes(taskData.status) ? taskData.status : 'not_started';

  let progress;
  const rawProgress = taskData.progress;
  if (rawProgress === undefined || rawProgress === null || rawProgress === '') {
    const autoP = calculateDemoAutoProgress(status);
    progress = autoP !== null ? autoP : 0;
  } else {
    const parsedProg = parseDemoStrictNumber(rawProgress);
    if (parsedProg === null) return { task: null, error: 'قيمة نسبة الإنجاز غير صالحة', status: 400 };
    progress = Math.max(0, Math.min(100, Math.round(parsedProg)));
  }

  let weight = 1;
  if (taskData.weight !== undefined && taskData.weight !== null && taskData.weight !== '') {
    const parsedWeight = parseDemoStrictNumber(taskData.weight);
    if (parsedWeight === null) return { task: null, error: 'قيمة وزن المهمة غير صالحة', status: 400 };
    weight = Math.max(1, Math.min(100, Math.round(parsedWeight)));
  }

  const parsedStart = parseDemoDateInput(taskData.startDate !== undefined ? taskData.startDate : taskData.start_date);
  if (parsedStart.error) return { task: null, error: parsedStart.error, status: 400 };
  const parsedDue = parseDemoDateInput(taskData.dueDate !== undefined ? taskData.dueDate : taskData.due_date);
  if (parsedDue.error) return { task: null, error: parsedDue.error, status: 400 };

  const startDate = parsedStart.provided ? parsedStart.value : new Date().toISOString().split('T')[0];
  const dueDate = parsedDue.provided ? parsedDue.value : new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
  if (startDate && dueDate && String(dueDate).slice(0, 10) < String(startDate).slice(0, 10)) {
    return { task: null, error: 'تاريخ الانتهاء يجب أن يكون مساوياً أو لاحقاً لتاريخ البدء', status: 400 };
  }

  const incomingSort = taskData.sortOrder !== undefined ? taskData.sortOrder : (taskData.sort_order !== undefined ? taskData.sort_order : taskData.customFields?.sortOrder);
  const parsedSort = parseDemoStrictNumber(incomingSort);
  const sortOrder = parsedSort !== null ? parsedSort : getNextDemoProjectSortOrder(projectId);

  const customFields = sanitizeDemoCustomFields({
    ...(taskData.customFields || taskData.custom_fields || {}),
    ...(Array.isArray(taskData.dependencies) ? { dependencies: taskData.dependencies } : {}),
    sortOrder,
    sort_order: sortOrder
  });

  const cleanFk = (val) => (typeof val === 'string' && val.trim().length > 0) ? val.trim() : null;
  const now = new Date().toISOString();

  const newTask = {
    id: (typeof taskData.id === 'string' && /^tsk_[a-zA-Z0-9_-]{6,36}$/.test(taskData.id))
      ? taskData.id
      : ('tsk_demo_' + Math.random().toString(36).slice(2, 8)),
    projectId,
    titleAr,
    titleEn,
    descriptionAr: sanitizeString(String(taskData.descriptionAr || taskData.description_ar || '')).slice(0, 4000),
    descriptionEn: sanitizeString(
      String(taskData.descriptionEn || taskData.description_en || translateDemoArToEn(taskData.descriptionAr || taskData.description_ar || '', ''))
    ).slice(0, 4000),
    status,
    priority: VALID_DEMO_TASK_PRIORITIES.includes(taskData.priority) ? taskData.priority : 'medium',
    weight,
    progress,
    sortOrder,
    assigneeId: cleanFk(taskData.assigneeId || taskData.assignee_id),
    reviewerId: cleanFk(taskData.reviewerId || taskData.reviewer_id),
    approverId: cleanFk(taskData.approverId || taskData.approver_id),
    parentTaskId: cleanFk(taskData.parentTaskId || taskData.parent_task_id),
    templateId: cleanFk(taskData.templateId || taskData.template_id),
    typeAr: (taskData.typeAr || taskData.type_ar) ? sanitizeString(String(taskData.typeAr || taskData.type_ar)).slice(0, 50) : null,
    typeEn: (taskData.typeEn || taskData.type_en) ? sanitizeString(String(taskData.typeEn || taskData.type_en)).slice(0, 50) : null,
    customFields,
    ...(Array.isArray(customFields.dependencies) ? { dependencies: customFields.dependencies } : {}),
    startDate,
    dueDate,
    completedAt: status === 'done' ? now : null,
    createdAt: now,
    updatedAt: now
  };
  _demoStore.tasks.push(newTask);
  recalculateDemoProjectProgress(newTask.projectId);
  bumpDemoVersion();
  return { task: newTask, status: 201 };
}

export function createDemoTask(taskData = {}) {
  const res = createDemoTaskStrict(taskData);
  return res.task;
}

const VALID_DEMO_DOC_STATUSES = ['draft', 'review', 'approved', 'superseded'];
const DEMO_APPROVER_ROLES = new Set(['admin', 'owner', 'superadmin', 'reviewer', 'project_manager', 'portfolio_manager', 'discipline_lead', 'account_permissions_manager']);

function extractDemoCanonicalDrawingStem(filename) {
  const noExt = String(filename || '').trim().replace(/\.[^.]+$/, '');
  return noExt.replace(/(?:[_\-\s]*(?:v|rev|r)\d+)$/i, '').trim();
}

function canDemoRoleApprove(roleId) {
  if (!roleId) return true;
  if (DEMO_APPROVER_ROLES.has(roleId)) return true;
  const role = (_demoStore.roles || []).find(r => r.id === roleId);
  return Boolean(role?.permissions?.includes('*') || role?.permissions?.includes('approve_tasks'));
}

function applyDemoAutoSupersede(projectId, docId, filename) {
  const stem = extractDemoCanonicalDrawingStem(filename).toLowerCase();
  if (!projectId || stem.length < 3) return [];
  const now = new Date().toISOString();
  const supersededIds = [];
  for (const d of (_demoStore.documents || [])) {
    if (
      d.id !== docId &&
      d.projectId === projectId &&
      d.status === 'approved' &&
      extractDemoCanonicalDrawingStem(d.originalName).toLowerCase() === stem
    ) {
      d.status = 'superseded';
      d.supersededBy = docId;
      d.updatedAt = now;
      supersededIds.push(d.id);
    }
  }
  return supersededIds;
}

export function addDemoDocument(docData = {}, options = {}) {
  checkAndAutoReset();
  const rawName = docData.originalName || docData.compiledName || docData.name || 'DARC-VILLA-ARCH-A101_Rev03.pdf';
  const originalName = sanitizeString(String(rawName || 'DARC-VILLA-ARCH-A101_Rev03.pdf')).slice(0, 255) || 'document';
  let status = VALID_DEMO_DOC_STATUSES.includes(docData.status) ? docData.status : 'review';
  if (status === 'approved' && options.roleId && !canDemoRoleApprove(options.roleId)) {
    status = 'review';
  }
  if (status === 'superseded' && !docData.supersededBy) {
    status = 'review';
  }
  const driveFileId = (typeof docData.driveFileId === 'string' && docData.driveFileId.trim())
    ? docData.driveFileId.trim()
    : ('demo_file_' + Math.random().toString(36).substring(2, 6));
  const now = new Date().toISOString();
  const projectId = docData.projectId || 'prj_demo_villa';

  const newDoc = {
    id: 'doc_demo_' + Math.random().toString(36).substr(2, 6),
    projectId,
    taskId: docData.taskId || null,
    uploaderId: options.userId || 'usr_demo',
    originalName,
    diskFilename: `/assets/${encodeURIComponent(originalName)}`,
    viewLink: `/assets/${encodeURIComponent(originalName)}`,
    driveFileId,
    mimeType: docData.mimeType || 'application/pdf',
    size: Math.max(0, Number(docData.size) || 1024 * 512),
    status,
    supersededBy: null,
    createdAt: now,
    updatedAt: now
  };
  _demoStore.documents.unshift(newDoc);
  if (status === 'approved' && projectId) {
    applyDemoAutoSupersede(projectId, newDoc.id, originalName);
  }
  bumpDemoVersion();
  return newDoc;
}

export function updateDemoDocumentStrict(docId, updates = {}, options = {}) {
  checkAndAutoReset();
  const doc = (_demoStore.documents || []).find(d => d.id === docId);
  if (!doc) return { document: null, error: 'المستند غير موجود', status: 404 };

  const clean = sanitizeDemoPatch(updates);
  const canApprove = options.roleId ? canDemoRoleApprove(options.roleId) : true;

  if (doc.status === 'approved' && options.roleId && !canApprove) {
    return { document: null, error: 'غير مصرح لك بتعديل مستند معتمد', status: 403 };
  }

  if (clean.status !== undefined) {
    if (!VALID_DEMO_DOC_STATUSES.includes(clean.status)) {
      return { document: null, error: 'حالة المستند غير صالحة', status: 400 };
    }
    if (clean.status === 'approved' && !canApprove) {
      return { document: null, error: 'غير مصرح لك باعتماد هذا المخطط (صلاحية مدير أو قائد مشروع فقط)', status: 403 };
    }
    if (clean.status === 'superseded' && !clean.supersededBy && !doc.supersededBy) {
      return { document: null, error: 'لا يمكن تعيين الحالة إلى مستبدل دون تحديد المستند البديل', status: 400 };
    }
  }

  if (clean.originalName !== undefined) {
    const cleanedName = sanitizeString(String(clean.originalName || '')).slice(0, 255);
    if (!cleanedName) {
      return { document: null, error: 'اسم المستند غير صالح', status: 400 };
    }
    doc.originalName = cleanedName;
    doc.diskFilename = `/assets/${encodeURIComponent(cleanedName)}`;
    doc.viewLink = doc.diskFilename;
  }

  if (clean.status !== undefined) {
    doc.status = clean.status;
  }
  doc.updatedAt = new Date().toISOString();

  let supersededIds = [];
  if (doc.status === 'approved' && doc.projectId) {
    supersededIds = applyDemoAutoSupersede(doc.projectId, doc.id, doc.originalName);
  }
  bumpDemoVersion();
  return { document: doc, supersededIds, status: 200 };
}

export function updateDemoDocument(docId, updates = {}) {
  const res = updateDemoDocumentStrict(docId, updates);
  return res.document || null;
}

export function deleteDemoDocument(docId, options = {}) {
  checkAndAutoReset();
  const idx = _demoStore.documents.findIndex(d => d.id === docId);
  if (idx === -1) {
    return options.detailed ? { ok: false, error: 'المستند غير موجود أو محذوف مسبقاً', status: 404 } : false;
  }
  const doc = _demoStore.documents[idx];
  if (options.roleId && doc.status === 'approved' && !canDemoRoleApprove(options.roleId)) {
    const role = (_demoStore.roles || []).find(r => r.id === options.roleId);
    const hasDeleteDocs = role?.permissions?.includes('*') || role?.permissions?.includes('delete_documents');
    if (!hasDeleteDocs) {
      return options.detailed ? { ok: false, error: 'غير مصرح لك بحذف مستند معتمد', status: 403 } : false;
    }
  }
  _demoStore.documents.splice(idx, 1);
  const trashed = { ...doc, type: 'document', deletedAt: new Date().toISOString() };
  if (!_demoStore.trash) _demoStore.trash = [];
  _demoStore.trash.unshift(trashed);
  bumpDemoVersion();
  return options.detailed ? { ok: true, doc, status: 200 } : true;
}

export function deleteDemoTask(taskId) {
  checkAndAutoReset();
  const idx = _demoStore.tasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    const [task] = _demoStore.tasks.splice(idx, 1);
    const now = new Date().toISOString();
    const trashed = { ...task, status: 'canceled', completedAt: null, type: 'task', deletedAt: now };
    if (!_demoStore.trash) _demoStore.trash = [];
    _demoStore.trash.unshift(trashed);

    cleanupPendingDemoRemindersForTask(taskId);

    const remainingDocs = [];
    for (const d of _demoStore.documents) {
      if (d.taskId === taskId) {
        _demoStore.trash.unshift({ ...d, type: 'document', deletedAt: now });
      } else {
        remainingDocs.push(d);
      }
    }
    _demoStore.documents = remainingDocs;
    recalculateDemoProjectProgress(task.projectId);
    bumpDemoVersion();
    return true;
  }
  return false;
}

export function createDemoProject(data = {}) {
  checkAndAutoReset();
  const year = String(new Date().getFullYear()).slice(-2);
  const allCodes = [..._demoStore.projects, ...(_demoStore.trash || [])].map(p => p.code).filter(Boolean);
  let maxNum = 0;
  let maxDigits = 3;
  for (const c of allCodes) {
    const match = String(c).trim().match(/^DARC-(\d{2})-(\d+)$/i);
    if (match && match[1] === year) {
      const numStr = match[2];
      if (numStr.length > maxDigits) maxDigits = numStr.length;
      const num = parseInt(numStr, 10);
      if (!isNaN(num) && num > maxNum) maxNum = num;
    }
  }
  const defaultCode = `DARC-${year}-${String(maxNum + 1).padStart(maxDigits, '0')}`;
  const code = (data.code && String(data.code).trim().toUpperCase()) || defaultCode;

  const projNameAr = data.nameAr || data.name_ar || data.name || 'مشروع هندسي تجريبي جديد';
  const projDescAr = data.descriptionAr || data.description_ar || '';
  const newProject = {
    id: data.id || ('prj_demo_' + Math.random().toString(36).substring(2, 8)),
    code,
    nameAr: projNameAr,
    nameEn: data.nameEn || data.name_en || translateDemoArToEn(projNameAr, 'New Demo Engineering Project'),
    clientAr: data.clientAr || data.client_ar || 'مجموعة استثمارية',
    clientEn: data.clientEn || data.client_en || data.clientAr || data.client_ar || 'Investment Group',
    descriptionAr: projDescAr,
    descriptionEn: data.descriptionEn || data.description_en || (projDescAr ? translateDemoArToEn(projDescAr, '') : ''),
    lifecycle: data.lifecycle || 'active',
    health: data.health || 'on_track',
    startDate: data.startDate || data.start_date || new Date().toISOString().split('T')[0],
    dueDate: data.dueDate || data.due_date || new Date(Date.now() + 60 * 86400000).toISOString().split('T')[0],
    managerId: data.managerId || data.manager_id || 'usr_demo',
    progress: 0,
    progressMode: 'weighted',
    demo: true,
    memberCount: (Array.isArray(data.memberIds) ? data.memberIds.length : 1),
    memberIds: Array.isArray(data.memberIds) ? data.memberIds : ['usr_demo'],
    members: Array.isArray(data.memberIds) ? data.memberIds : ['usr_demo'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  _demoStore.projects.unshift(newProject);
  bumpDemoVersion();
  return newProject;
}

export function updateDemoProject(id, updates = {}) {
  checkAndAutoReset();
  const proj = _demoStore.projects.find(p => p.id === id);
  if (proj) {
    const cleanUpdates = sanitizeDemoPatch(updates);
    if (cleanUpdates.nameAr && !cleanUpdates.nameEn && cleanUpdates.nameAr !== proj.nameAr) {
      cleanUpdates.nameEn = translateDemoArToEn(cleanUpdates.nameAr, proj.nameEn || 'Demo Project');
    }
    if (cleanUpdates.descriptionAr !== undefined && !cleanUpdates.descriptionEn && cleanUpdates.descriptionAr !== proj.descriptionAr) {
      cleanUpdates.descriptionEn = cleanUpdates.descriptionAr ? translateDemoArToEn(cleanUpdates.descriptionAr, '') : '';
    }
    Object.assign(proj, cleanUpdates, { updatedAt: new Date().toISOString() });
    bumpDemoVersion();
    return proj;
  }
  return null;
}

export function deleteDemoProject(projectId) {
  checkAndAutoReset();
  const idx = _demoStore.projects.findIndex(p => p.id === projectId);
  if (idx !== -1) {
    const [project] = _demoStore.projects.splice(idx, 1);
    const now = new Date().toISOString();
    const trashed = { ...project, type: 'project', deletedAt: now };
    if (!_demoStore.trash) _demoStore.trash = [];
    _demoStore.trash.unshift(trashed);

    // Also soft-delete associated tasks and documents
    const remainingTasks = [];
    for (const t of _demoStore.tasks) {
      if (t.projectId === projectId) {
        _demoStore.trash.unshift({ ...t, type: 'task', deletedAt: now });
      } else {
        remainingTasks.push(t);
      }
    }
    _demoStore.tasks = remainingTasks;

    const remainingDocs = [];
    for (const d of _demoStore.documents) {
      if (d.projectId === projectId) {
        _demoStore.trash.unshift({ ...d, type: 'document', deletedAt: now });
      } else {
        remainingDocs.push(d);
      }
    }
    _demoStore.documents = remainingDocs;

    bumpDemoVersion();
    return true;
  }
  return false;
}

export function getDemoTrash() {
  checkAndAutoReset();
  if (!_demoStore.trash) _demoStore.trash = [];
  const baseList = _demoStore.trash;
  const seenIds = new Set(baseList.map(x => x.id));
  const trashedSuppliers = (_demoSuppliersStore.suppliers || [])
    .filter(s => Boolean(s.deletedAt) && !seenIds.has(s.id))
    .map(s => ({
      id: s.id,
      name: s.nameAr || s.nameEn || 'مورد محذوف',
      nameAr: s.nameAr,
      nameEn: s.nameEn,
      city: s.city,
      roleType: s.roleType,
      phone: s.phone,
      approvalStatus: s.approvalStatus,
      deletedAt: s.deletedAt,
      createdAt: s.createdAt,
      type: 'supplier'
    }));
  const list = [...baseList, ...trashedSuppliers].sort((a, b) => new Date(b.deletedAt || 0) - new Date(a.deletedAt || 0));
  return {
    trash: list,
    projects: list.filter(x => x.type === 'project'),
    tasks: list.filter(x => x.type === 'task'),
    documents: list.filter(x => x.type === 'document'),
    suppliers: list.filter(x => x.type === 'supplier')
  };
}

export function restoreDemoItem(type, id) {
  checkAndAutoReset();
  if (!_demoStore.trash) _demoStore.trash = [];

  if (type === 'supplier') {
    const sup = (_demoSuppliersStore.suppliers || []).find(s => s.id === id && Boolean(s.deletedAt));
    const trashIdx = _demoStore.trash.findIndex(item => item.id === id && item.type === 'supplier');
    if (!sup && trashIdx === -1) return false;
    const now = new Date().toISOString();
    if (sup) {
      const deletedMs = sup.deletedAt ? new Date(sup.deletedAt).getTime() : 0;
      sup.deletedAt = null;
      sup.updatedAt = now;
      for (const it of (_demoSuppliersStore.items || [])) {
        if (it.supplierId === id && it.deletedAt) {
          const itMs = new Date(it.deletedAt).getTime();
          if (!deletedMs || itMs >= deletedMs - 5000) {
            it.deletedAt = null;
            it.updatedAt = now;
          }
        }
      }
    }
    if (trashIdx !== -1) {
      _demoStore.trash.splice(trashIdx, 1);
    }
    bumpDemoVersion();
    return true;
  }

  const idx = _demoStore.trash.findIndex(item => item.id === id);
  if (idx === -1) return false;

  const targetEntry = _demoStore.trash[idx];
  const resolvedType = type || targetEntry.type;
  if (resolvedType === 'task' && targetEntry.projectId && !(_demoStore.projects || []).some(p => p.id === targetEntry.projectId)) {
    return false;
  }
  if (resolvedType === 'document') {
    if (targetEntry.projectId && !(_demoStore.projects || []).some(p => p.id === targetEntry.projectId)) {
      return false;
    }
    if (targetEntry.taskId && !(_demoStore.tasks || []).some(t => t.id === targetEntry.taskId)) {
      return false;
    }
  }

  const [item] = _demoStore.trash.splice(idx, 1);
  const deletedAtMs = item.deletedAt ? new Date(item.deletedAt).getTime() : 0;
  delete item.deletedAt;

  if (type === 'project' || item.type === 'project') {
    delete item.type;
    item.lifecycle = 'active';
    _demoStore.projects.unshift(item);

    // Cascade-restore tasks and documents deleted with this project
    const remainingTrash = [];
    for (const entry of _demoStore.trash) {
      const entryMs = entry.deletedAt ? new Date(entry.deletedAt).getTime() : 0;
      const isCascade = entry.projectId === item.id && (!deletedAtMs || entryMs >= deletedAtMs - 5000);
      if (isCascade && entry.type === 'task') {
        const restoredTask = { ...entry };
        delete restoredTask.deletedAt;
        delete restoredTask.type;
        if (restoredTask.status === 'canceled') {
          restoredTask.status = 'not_started';
          restoredTask.progress = 0;
          restoredTask.completedAt = null;
        }
        _demoStore.tasks.unshift(restoredTask);
      } else if (isCascade && entry.type === 'document') {
        const restoredDoc = { ...entry };
        delete restoredDoc.deletedAt;
        delete restoredDoc.type;
        _demoStore.documents.unshift(restoredDoc);
      } else {
        remainingTrash.push(entry);
      }
    }
    _demoStore.trash = remainingTrash;
    recalculateDemoProjectProgress(item.id);
  } else if (type === 'task' || item.type === 'task') {
    delete item.type;
    if (item.status === 'canceled') {
      item.status = 'not_started';
      item.progress = 0;
      item.completedAt = null;
    }
    _demoStore.tasks.unshift(item);

    // Cascade-restore documents deleted with this task
    const remainingTrash = [];
    for (const entry of _demoStore.trash) {
      const entryMs = entry.deletedAt ? new Date(entry.deletedAt).getTime() : 0;
      const isCascade = entry.type === 'document' && entry.taskId === item.id && (!deletedAtMs || entryMs >= deletedAtMs - 5000);
      if (isCascade) {
        const restoredDoc = { ...entry };
        delete restoredDoc.deletedAt;
        delete restoredDoc.type;
        _demoStore.documents.unshift(restoredDoc);
      } else {
        remainingTrash.push(entry);
      }
    }
    _demoStore.trash = remainingTrash;
    recalculateDemoProjectProgress(item.projectId);
  } else if (type === 'document' || item.type === 'document') {
    delete item.type;
    if (item.status === 'approved' && item.projectId) {
      const stem = extractDemoCanonicalDrawingStem(item.originalName).toLowerCase();
      const hasNewerApproved = stem.length >= 3 && (_demoStore.documents || []).some(d =>
        d.projectId === item.projectId &&
        d.status === 'approved' &&
        extractDemoCanonicalDrawingStem(d.originalName).toLowerCase() === stem
      );
      if (hasNewerApproved) {
        item.status = 'review';
      }
    }
    _demoStore.documents.unshift(item);
  }
  bumpDemoVersion();
  return true;
}

export function purgeDemoTrashItem(type, id) {
  checkAndAutoReset();
  if (!_demoStore.trash) _demoStore.trash = [];
  let removed = false;
  if (type === 'supplier') {
    const supIdx = (_demoSuppliersStore.suppliers || []).findIndex(s => s.id === id && Boolean(s.deletedAt));
    if (supIdx !== -1) {
      _demoSuppliersStore.suppliers.splice(supIdx, 1);
      _demoSuppliersStore.items = (_demoSuppliersStore.items || []).filter(it => it.supplierId !== id);
      removed = true;
    }
  }
  const idx = _demoStore.trash.findIndex(item => item.id === id);
  if (idx !== -1) {
    _demoStore.trash.splice(idx, 1);
    removed = true;
  }
  if (removed) {
    bumpDemoVersion();
    return true;
  }
  return false;
}

export function emptyDemoTrash() {
  checkAndAutoReset();
  _demoStore.trash = [];
  const purgedIds = new Set(
    (_demoSuppliersStore.suppliers || []).filter(s => Boolean(s.deletedAt)).map(s => s.id)
  );
  if (purgedIds.size > 0) {
    _demoSuppliersStore.suppliers = (_demoSuppliersStore.suppliers || []).filter(s => !purgedIds.has(s.id));
    _demoSuppliersStore.items = (_demoSuppliersStore.items || []).filter(it => !purgedIds.has(it.supplierId));
  }
  bumpDemoVersion();
  return true;
}

export function updateDemoComment(commentId, content, options = {}) {
  checkAndAutoReset();
  if (!_demoStore.comments) return options.detailed ? { comment: null, error: 'التعليق غير موجود', status: 404 } : null;
  const cmt = _demoStore.comments.find(c =>
    c.id === commentId &&
    !c.deletedAt &&
    (!options.taskId || c.taskId === options.taskId)
  );
  if (!cmt) {
    return options.detailed ? { comment: null, error: 'التعليق غير موجود', status: 404 } : null;
  }
  if (options.userId && options.roleId !== 'admin' && cmt.userId !== options.userId) {
    return options.detailed ? { comment: null, error: 'غير مصرح لك بتعديل هذا التعليق', status: 403 } : null;
  }
  cmt.content = sanitizeString(String(content || '')).slice(0, 5000);
  cmt.updatedAt = new Date().toISOString();
  bumpDemoVersion();
  return options.detailed ? { comment: cmt, status: 200 } : cmt;
}

export function deleteDemoComment(commentId, options = {}) {
  checkAndAutoReset();
  if (!_demoStore.comments) return options.detailed ? { ok: false, error: 'التعليق غير موجود', status: 404 } : false;
  const cmt = _demoStore.comments.find(c =>
    c.id === commentId &&
    !c.deletedAt &&
    (!options.taskId || c.taskId === options.taskId)
  );
  if (!cmt) {
    return options.detailed ? { ok: false, error: 'التعليق غير موجود', status: 404 } : false;
  }
  if (options.userId && options.roleId !== 'admin' && cmt.userId !== options.userId) {
    return options.detailed ? { ok: false, error: 'غير مصرح لك بحذف هذا التعليق', status: 403 } : false;
  }
  cmt.deletedAt = new Date().toISOString();
  cmt.updatedAt = cmt.deletedAt;
  bumpDemoVersion();
  return options.detailed ? { ok: true, status: 200 } : true;
}

export function createDemoReminder(data = {}) {
  checkAndAutoReset();
  if (!_demoStore.reminders) _demoStore.reminders = [];
  const parsed = data.remindAt ? new Date(data.remindAt) : null;
  if (!parsed || isNaN(parsed.getTime())) {
    return { reminder: null, error: 'موعد التذكير (remindAt) مطلوب ويجب أن يكون تاريخاً صالحاً', status: 400 };
  }
  if (parsed.getTime() <= Date.now()) {
    return { reminder: null, error: 'موعد التذكير يجب أن يكون في المستقبل', status: 400 };
  }

  let task = null;
  if (data.taskId) {
    task = (_demoStore.tasks || []).find(t => t.id === data.taskId);
    if (!task) return { reminder: null, error: 'المهمة المحددة غير موجودة', status: 404 };
    if (task.status === 'done' || task.status === 'canceled') {
      return { reminder: null, error: 'لا يمكن إضافة تذكير لمهمة مكتملة أو ملغاة', status: 400 };
    }
  }

  const now = new Date().toISOString();
  const id = generateSecureId('rem_demo_');
  const noteAr = sanitizeString(String(data.noteAr || (task ? `تذكير بمهمة: ${task.titleAr}` : 'تذكير'))).slice(0, 500);
  const noteEn = sanitizeString(
    String(data.noteEn || (data.noteAr ? translateDemoArToEn(data.noteAr, 'Task Reminder') : (task ? `Task reminder: ${task.titleEn || task.titleAr}` : 'Reminder')))
  ).slice(0, 500);
  const reminder = {
    id,
    taskId: data.taskId || null,
    userId: data.userId || 'usr_demo',
    titleAr: noteAr,
    titleEn: noteEn,
    noteAr,
    noteEn,
    remindAt: parsed.toISOString(),
    createdBy: data.createdBy || data.userId || 'usr_demo',
    isSent: false,
    sentAt: null,
    createdAt: now
  };
  _demoStore.reminders.push(reminder);
  bumpDemoVersion();
  return { reminder, status: 201 };
}

export function listDemoReminders(taskId = null, userId = 'usr_demo') {
  checkAndAutoReset();
  const activeTaskMap = new Map((_demoStore.tasks || []).map(t => [t.id, t]));
  return (_demoStore.reminders || [])
    .filter(r => {
      if (r.isSent) return false;
      if (r.taskId) {
        const t = activeTaskMap.get(r.taskId);
        if (!t || t.status === 'done' || t.status === 'canceled') return false;
      }
      if (taskId) return r.taskId === taskId;
      return !userId || r.userId === userId;
    })
    .sort((a, b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime());
}

export function deleteDemoReminder(id, options = {}) {
  checkAndAutoReset();
  if (!_demoStore.reminders) return { ok: false, error: 'التذكير غير موجود', status: 404 };
  const idx = _demoStore.reminders.findIndex(r => r.id === id);
  if (idx === -1) return { ok: false, error: 'التذكير غير موجود', status: 404 };
  const rem = _demoStore.reminders[idx];
  if (options.userId && options.roleId !== 'admin' && rem.userId !== options.userId && rem.createdBy !== options.userId) {
    return { ok: false, error: 'غير مصرح بحذف هذا التذكير', status: 403 };
  }
  _demoStore.reminders.splice(idx, 1);
  bumpDemoVersion();
  return { ok: true, status: 200 };
}

export function setDemoNotificationReadStatus(id, isRead = true) {
  checkAndAutoReset();
  if (!_demoStore.notifications) return false;
  const notif = _demoStore.notifications.find(n => n.id === id);
  if (notif) {
    notif.read = Boolean(isRead);
    notif.readAt = isRead ? new Date().toISOString() : null;
    bumpDemoVersion();
    return notif;
  }
  return false;
}

export function markDemoNotificationAsRead(id) {
  return Boolean(setDemoNotificationReadStatus(id, true));
}

export function markAllDemoNotificationsAsRead() {
  checkAndAutoReset();
  if (!_demoStore.notifications) return true;
  const now = new Date().toISOString();
  _demoStore.notifications.forEach(n => {
    n.read = true;
    n.readAt = now;
  });
  bumpDemoVersion();
  return true;
}

export function clearReadDemoNotifications() {
  checkAndAutoReset();
  if (!_demoStore.notifications) return true;
  _demoStore.notifications = _demoStore.notifications.filter(n => !(n.read || n.readAt));
  bumpDemoVersion();
  return true;
}

export function deleteDemoNotification(id) {
  checkAndAutoReset();
  if (!_demoStore.notifications) return false;
  const idx = _demoStore.notifications.findIndex(n => n.id === id);
  if (idx !== -1) {
    _demoStore.notifications.splice(idx, 1);
    bumpDemoVersion();
    return true;
  }
  return false;
}

export function updateDemoCompany(updates = {}) {
  checkAndAutoReset();
  if (!_demoStore.company) _demoStore.company = {};
  if (updates.nameAr) _demoStore.company.nameAr = updates.nameAr;
  if (updates.nameEn) _demoStore.company.nameEn = updates.nameEn;
  if (updates.logoUrl !== undefined) _demoStore.company.logoUrl = updates.logoUrl;
  _demoStore.company.updatedAt = new Date().toISOString();
  bumpDemoVersion();
  return _demoStore.company;
}

export function updateDemoSelfProfile(updates = {}) {
  checkAndAutoReset();
  if (!_demoStore.user) return null;
  if (updates.name) _demoStore.user.name = updates.name;
  if (updates.nameEn !== undefined) _demoStore.user.nameEn = updates.nameEn;
  if (updates.jobTitleAr !== undefined) {
    _demoStore.user.jobTitleAr = updates.jobTitleAr;
    if (updates.jobTitleEn === undefined) {
      _demoStore.user.jobTitleEn = translateDemoArToEn(updates.jobTitleAr, _demoStore.user.jobTitleEn || 'Engineer');
    }
  }
  if (updates.jobTitleEn !== undefined) _demoStore.user.jobTitleEn = updates.jobTitleEn;
  if (updates.phone) _demoStore.user.phone = updates.phone;
  bumpDemoVersion();
  return _demoStore.user;
}

export function createDemoUser(userData = {}) {
  checkAndAutoReset();
  if (!_demoStore.users) _demoStore.users = [];
  const rawName = userData.name || userData.nameAr || 'مهندس تجريبي جديد';
  const rawJobAr = userData.jobTitleAr || 'مهندس معماري';
  const newUser = {
    id: userData.id || ('usr_demo_' + Math.random().toString(36).substring(2, 8)),
    name: rawName,
    nameEn: userData.nameEn || rawName,
    email: userData.email || `engineer_${Math.random().toString(36).substring(2, 6)}@darc.demo`,
    jobTitleAr: rawJobAr,
    jobTitleEn: userData.jobTitleEn || translateDemoArToEn(rawJobAr, 'Architectural Engineer'),
    roleId: userData.roleId || 'team_member',
    status: userData.status || 'active',
    avatarColor: userData.avatarColor || '#0d6269',
    avatarUrl: null
  };
  _demoStore.users.push(newUser);
  return newUser;
}

export function updateDemoUser(userId, updates = {}) {
  checkAndAutoReset();
  if (!_demoStore.users) return null;
  const user = _demoStore.users.find(u => u.id === userId);
  if (user) {
    const clean = sanitizeDemoPatch(updates);
    if (clean.jobTitleAr !== undefined && clean.jobTitleEn === undefined && clean.jobTitleAr !== user.jobTitleAr) {
      clean.jobTitleEn = translateDemoArToEn(clean.jobTitleAr, user.jobTitleEn || 'Engineer');
    }
    Object.assign(user, clean);
    bumpDemoVersion();
    return user;
  }
  return null;
}

export function createDemoTemplate(tplData = {}) {
  checkAndAutoReset();
  if (!_demoStore.templates) _demoStore.templates = [];
  const rawNameAr = tplData.nameAr || 'قالب مخرج هندسي جديد';
  const rawTypeAr = tplData.typeAr || 'مخطط';
  const newTpl = {
    id: tplData.id || ('tpl_demo_' + Math.random().toString(36).substring(2, 8)),
    code: tplData.code || String(_demoStore.templates.length + 1).padStart(2, '0'),
    nameAr: rawNameAr,
    nameEn: tplData.nameEn || translateDemoArToEn(rawNameAr, 'New Engineering Template'),
    typeAr: rawTypeAr,
    typeEn: tplData.typeEn || translateDemoArToEn(rawTypeAr, 'Drawing'),
    defaultWeight: Number(tplData.defaultWeight) || 5,
    categoryId: tplData.categoryId || 'architectural'
  };
  _demoStore.templates.push(newTpl);
  bumpDemoVersion();
  return newTpl;
}

export function updateDemoTemplate(tplId, updates = {}) {
  checkAndAutoReset();
  if (!_demoStore.templates) return null;
  const tpl = _demoStore.templates.find(t => t.id === tplId);
  if (tpl) {
    const clean = sanitizeDemoPatch(updates);
    if (clean.nameAr && !clean.nameEn && clean.nameAr !== tpl.nameAr) {
      clean.nameEn = translateDemoArToEn(clean.nameAr, tpl.nameEn || 'Engineering Template');
    }
    if (clean.typeAr && !clean.typeEn && clean.typeAr !== tpl.typeAr) {
      clean.typeEn = translateDemoArToEn(clean.typeAr, tpl.typeEn || 'Drawing');
    }
    Object.assign(tpl, clean);
    bumpDemoVersion();
    return tpl;
  }
  return null;
}

export function deleteDemoTemplate(tplId) {
  checkAndAutoReset();
  if (!_demoStore.templates) return false;
  const idx = _demoStore.templates.findIndex(t => t.id === tplId);
  if (idx !== -1) {
    _demoStore.templates.splice(idx, 1);
    bumpDemoVersion();
    return true;
  }
  return false;
}

export function createDemoRole(roleData = {}) {
  checkAndAutoReset();
  if (!_demoStore.roles) _demoStore.roles = [];
  const rawNameAr = roleData.nameAr || 'دور وظيفي جديد';
  const rawDescAr = roleData.descriptionAr || '';
  const newRole = {
    id: roleData.id || ('role_demo_' + Math.random().toString(36).substring(2, 8)),
    nameAr: rawNameAr,
    nameEn: roleData.nameEn || translateDemoArToEn(rawNameAr, 'New Role'),
    descriptionAr: rawDescAr,
    descriptionEn: roleData.descriptionEn || (rawDescAr ? translateDemoArToEn(rawDescAr, '') : ''),
    permissions: Array.isArray(roleData.permissions) ? roleData.permissions : ['view_projects'],
    builtIn: false
  };
  _demoStore.roles.push(newRole);
  bumpDemoVersion();
  return newRole;
}

export function updateDemoRole(roleId, updates = {}) {
  checkAndAutoReset();
  if (!_demoStore.roles) return null;
  const role = _demoStore.roles.find(r => r.id === roleId);
  if (role) {
    const clean = sanitizeDemoPatch(updates);
    if (clean.nameAr && !clean.nameEn && clean.nameAr !== role.nameAr) {
      clean.nameEn = translateDemoArToEn(clean.nameAr, role.nameEn || 'Role');
    }
    if (clean.descriptionAr !== undefined && !clean.descriptionEn && clean.descriptionAr !== role.descriptionAr) {
      clean.descriptionEn = clean.descriptionAr ? translateDemoArToEn(clean.descriptionAr, '') : '';
    }
    Object.assign(role, clean);
    bumpDemoVersion();
    return role;
  }
  return null;
}

export function addDemoComment(taskId, content, userId = 'usr_demo') {
  checkAndAutoReset();
  const demoUser = (_demoStore.users || []).find(u => u.id === userId) || {
    id: userId,
    name: 'م. فهد القحطاني',
    nameEn: 'Eng. Fahad Al-Qahtani',
    email: 'fahad.q@darc.demo',
    avatarColor: '#0d6269'
  };
  const newComment = {
    id: 'cmt_demo_' + Math.random().toString(36).substr(2, 6),
    taskId,
    userId,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: demoUser
  };
  if (!_demoStore.comments) _demoStore.comments = [];
  _demoStore.comments.push(newComment);
  bumpDemoVersion();
  return newComment;
}

export function addDemoNotification(entry = {}) {
  checkAndAutoReset();
  if (!_demoStore.notifications) _demoStore.notifications = [];
  const newNotif = {
    id: 'notif_demo_' + Math.random().toString(36).substr(2, 6),
    userId: entry.userId || 'usr_demo',
    type: entry.type || 'general',
    titleAr: entry.titleAr || 'إشعار فحص النظام المباشر 🔔',
    titleEn: entry.titleEn || 'Live System Test Notification 🔔',
    messageAr: entry.messageAr || entry.content || 'هذا إشعار تجريبي مباشر للتأكد من اتصال السيرفر والربط اللحظي بنجاح!',
    messageEn: entry.messageEn || entry.content || 'This live test notification verifies backend dispatch and real-time connectivity!',
    content: entry.messageAr || entry.content || '',
    taskId: entry.taskId || null,
    projectId: entry.projectId || null,
    read: false,
    readAt: null,
    createdAt: new Date().toISOString()
  };
  _demoStore.notifications.unshift(newNotif);
  bumpDemoVersion();
  return newNotif;
}
