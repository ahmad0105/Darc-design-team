// DARC Design Team — Enterprise Offline-First & Sync Engine (v3.0)
// Dual-layer storage (IndexedDB + LocalStorage fallback) + Optimistic Local Simulation + Deduplicated Outbox Replay

import { state } from './state.js';
import { reportClientError, recordBreadcrumb } from './telemetry.js';

const DB_NAME = 'darc_offline_db';
const DB_VERSION = 1;
const STORE_NAME = 'cache_store';
const STORAGE_BOOTSTRAP_KEY = 'darc_offline_bootstrap';
const STORAGE_QUEUE_KEY = 'darc_offline_mutations_queue';
const STORAGE_DEAD_LETTER_KEY = 'darc_offline_dead_letter_queue';

let _isSyncing = false;
let _idbPromise = null;
let _offlineEpoch = 0;
let _pendingPersistHandle = null;
let _pendingPersistIsIdle = false;
let _queueCache = null;
let _queueCacheRaw = null;

function writeQueue(queue) {
  _queueCache = Array.isArray(queue) ? queue : [];
  if (typeof localStorage !== 'undefined') {
    _queueCacheRaw = JSON.stringify(_queueCache);
    localStorage.setItem(STORAGE_QUEUE_KEY, _queueCacheRaw);
  }
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (event) => {
    if (!event || event.key === STORAGE_QUEUE_KEY || event.key === null) {
      _queueCache = null;
      _queueCacheRaw = null;
    }
  });
}

/**
 * Initializes IndexedDB for large, non-blocking offline storage (bypasses 5MB localStorage limit).
 */
function getIDB() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!_idbPromise) {
    _idbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  }
  return _idbPromise;
}

async function idbGet(key) {
  const db = await getIDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

async function idbSet(key, val) {
  const db = await getIDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

async function idbDelete(key) {
  const db = await getIDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch (e) {
      resolve(false);
    }
  });
}

/**
 * Checks whether the browser has active network connectivity.
 */
export function isOnline() {
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
}

/**
 * Persists bootstrap payload into IndexedDB (primary) and localStorage (fast synchronous fallback).
 */
export function saveOfflineBootstrap(data) {
  if (!data || !data.user) return;
  if (data.isDemo || data.user.id === 'usr_demo') return;
  const epoch = _offlineEpoch;
  const record = {
    timestamp: Date.now(),
    data
  };

  // 1. Asynchronously persist to IndexedDB (handles hundreds of MBs smoothly without blocking UI)
  idbSet(STORAGE_BOOTSTRAP_KEY, record).catch(() => {});

  // 2. Persist to localStorage in background idle time so main-thread UI clicks are never blocked
  if (typeof localStorage !== 'undefined') {
    if (_pendingPersistHandle !== null) {
      if (_pendingPersistIsIdle && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(_pendingPersistHandle);
      } else {
        clearTimeout(_pendingPersistHandle);
      }
      _pendingPersistHandle = null;
    }
    const persistLocalStorage = () => {
      _pendingPersistHandle = null;
      if (epoch !== _offlineEpoch) return;
      try {
        // Strip static/verbose catalogs from localStorage mirror (full payload remains in IndexedDB)
        const lsData = record.data && typeof record.data === 'object'
          ? { ...record.data, permissionsCatalog: undefined, auditLogs: undefined }
          : record.data;
        const str = JSON.stringify({ ...record, data: lsData });
        // Quota guard: lower cap to 1MB to avoid blocking main-thread stringify on mobile Safari
        if (str.length > 1024 * 1024) {
          console.warn('[Offline] Payload exceeds 1MB, bypassing localStorage and relying exclusively on IndexedDB');
          return;
        }
        localStorage.setItem(STORAGE_BOOTSTRAP_KEY, str);
      } catch (err) {
        console.warn('[Offline] localStorage quota exceeded, relying on IndexedDB:', err.message);
      }
    };
    if (typeof requestIdleCallback === 'function') {
      _pendingPersistIsIdle = true;
      _pendingPersistHandle = requestIdleCallback(persistLocalStorage, { timeout: 2000 });
    } else {
      _pendingPersistIsIdle = false;
      _pendingPersistHandle = setTimeout(persistLocalStorage, 50);
    }
  }
}

/**
 * Retrieves the cached bootstrap payload when offline.
 */
export function getOfflineBootstrap() {
  // Synchronous check from localStorage for instant 0ms app boot
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(STORAGE_BOOTSTRAP_KEY);
      if (raw) {
        const record = JSON.parse(raw);
        if (record?.data && record.data.user) return record.data;
      }
    } catch (e) {}
  }
  return null;
}

/**
 * Asynchronously retrieves full offline cache from IndexedDB.
 */
export async function getOfflineBootstrapAsync() {
  const idbRecord = await idbGet(STORAGE_BOOTSTRAP_KEY);
  if (idbRecord?.data && idbRecord.data.user) return idbRecord.data;
  return getOfflineBootstrap();
}

/**
 * Completely purges offline cached bootstrap and queued mutations from localStorage and IndexedDB.
 * Essential on logout and session expiration to prevent cross-account data leakage.
 */
export async function clearOfflineBootstrap() {
  _offlineEpoch++;
  _queueCache = null;
  _queueCacheRaw = null;
  if (_pendingPersistHandle !== null) {
    if (_pendingPersistIsIdle && typeof cancelIdleCallback === 'function') {
      cancelIdleCallback(_pendingPersistHandle);
    } else {
      clearTimeout(_pendingPersistHandle);
    }
    _pendingPersistHandle = null;
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_BOOTSTRAP_KEY);
      localStorage.removeItem(STORAGE_QUEUE_KEY);
      localStorage.removeItem(STORAGE_DEAD_LETTER_KEY);
    } catch (e) {}
  }
  await Promise.all([
    idbDelete(STORAGE_BOOTSTRAP_KEY),
    idbDelete(STORAGE_QUEUE_KEY)
  ]);
  emitQueueChange();
}

/**
 * Emits queue change event to reactively update UI topbar counters.
 */
function emitQueueChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('darc:queue-change', { detail: { count: getPendingMutations().length } }));
  }
}

/**
 * Deterministically generates prefixed IDs matching Supabase DB generator convention.
 */
export function generatePrefixedId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return prefix + '_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
  }
  return prefix + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-8);
}

/**
 * Queues a mutation (POST, PATCH, PUT, DELETE) to be replayed upon reconnection.
 */
export function enqueueOfflineMutation({ path, method = 'POST', body = null, description = '' }) {
  if (typeof localStorage === 'undefined') return null;
  const activeUserId = state.data?.user?.id || null;
  const isDemo = Boolean(state.data?.isDemo || activeUserId === 'usr_demo');
  // Demo sandbox sessions NEVER persist mutations into the offline replay queue
  if (isDemo) return null;
  try {
    const raw = localStorage.getItem(STORAGE_QUEUE_KEY);
    const queue = raw ? JSON.parse(raw) : [];

    // Outbox Compaction: Clean up obsolete/deleted task or project mutations safely
    if (method === 'DELETE') {
      if (path.startsWith('/api/tasks/') && !path.includes('/comments/')) {
        const taskId = path.split('/')[3];
        const createdLocally = queue.some(m => m.method === 'POST' && m.path === '/api/tasks' && m.body?.id === taskId);
        // Scrub deleted taskId out of any pending batch reorder items
        const scrubbedQueue = [];
        for (const m of queue) {
          if (m.method === 'PATCH' && m.path === '/api/tasks/reorder' && Array.isArray(m.body?.items)) {
            const remainingItems = m.body.items.filter(it => it?.id !== taskId);
            if (remainingItems.length > 0) {
              scrubbedQueue.push({ ...m, body: { ...m.body, items: remainingItems } });
            }
            continue;
          }
          if (
            (m.path === '/api/tasks' && m.body?.id === taskId) ||
            m.path === `/api/tasks/${taskId}` ||
            m.path.startsWith(`/api/tasks/${taskId}/`)
          ) {
            if (createdLocally || m.method !== 'DELETE') {
              continue; // Drop prior creates/patches for this deleted task
            }
          }
          scrubbedQueue.push(m);
        }
        if (createdLocally) {
          const serializedScrubbed = JSON.stringify(scrubbedQueue);
          localStorage.setItem(STORAGE_QUEUE_KEY, serializedScrubbed);
          _queueCache = scrubbedQueue;
          _queueCacheRaw = serializedScrubbed;
          emitQueueChange();
          return { id: 'compacted', compacted: true };
        }
        queue.length = 0;
        queue.push(...scrubbedQueue);
      } else if (path.startsWith('/api/projects/')) {
        const projId = path.split('/')[3];
        const createdLocally = queue.some(m => m.method === 'POST' && m.path === '/api/projects' && m.body?.id === projId);
        if (createdLocally) {
          const orphanTaskIds = new Set(
            queue.filter(m => m.method === 'POST' && m.path === '/api/tasks' && m.body?.projectId === projId && m.body?.id).map(m => m.body.id)
          );
          const compacted = [];
          for (const m of queue) {
            if (m.method === 'PATCH' && m.path === '/api/tasks/reorder' && Array.isArray(m.body?.items)) {
              const remainingItems = m.body.items.filter(it => !orphanTaskIds.has(it?.id));
              if (remainingItems.length > 0) {
                compacted.push({ ...m, body: { ...m.body, items: remainingItems } });
              }
              continue;
            }
            if (
              (m.path === '/api/projects' && m.body?.id === projId) ||
              m.path === `/api/projects/${projId}` ||
              (m.method === 'POST' && m.path === '/api/tasks' && m.body?.projectId === projId) ||
              [...orphanTaskIds].some(tid => m.path === `/api/tasks/${tid}` || m.path.startsWith(`/api/tasks/${tid}/`))
            ) {
              continue;
            }
            compacted.push(m);
          }
          const serializedCompacted = JSON.stringify(compacted);
          localStorage.setItem(STORAGE_QUEUE_KEY, serializedCompacted);
          _queueCache = compacted;
          _queueCacheRaw = serializedCompacted;
          emitQueueChange();
          return { id: 'compacted', compacted: true };
        }
      } else if (path.startsWith('/api/documents/')) {
        const docId = decodeURIComponent(path.split('/')[3] || '');
        if (docId) {
          const scrubbed = queue.filter(m => !(
            m.method === 'PATCH' &&
            (m.path === `/api/documents/${docId}` || m.path === `/api/documents/${encodeURIComponent(docId)}`)
          ));
          queue.length = 0;
          queue.push(...scrubbed);
        }
      }
    }

    // Outbox Compaction for Task Reorder: coalesce only with trailing reorder when causal order is intact
    if (method === 'PATCH' && path === '/api/tasks/reorder' && body?.items && Array.isArray(body.items)) {
      let existingReorderIdx = -1;
      for (let idx = queue.length - 1; idx >= 0; idx--) {
        const qItem = queue[idx];
        if (qItem.method === 'PATCH' && qItem.path === '/api/tasks/reorder') {
          existingReorderIdx = idx;
          break;
        }
        // Stop searching across causal barriers (create/delete/task patch after reorder)
        if (qItem.path?.startsWith('/api/tasks')) {
          break;
        }
      }
      if (existingReorderIdx !== -1) {
        const existing = queue[existingReorderIdx];
        const itemMap = new Map((existing.body?.items || []).map(i => [i.id, i]));
        body.items.forEach(i => itemMap.set(i.id, i));
        existing.body = { items: Array.from(itemMap.values()) };
        existing.createdAt = new Date().toISOString();
        writeQueue(queue);
        emitQueueChange();
        return existing;
      }
    }

    // Outbox Compaction for Entity Updates (PATCH): coalesce successive edits only when causal order is intact
    if (method === 'PATCH' && path !== '/api/tasks/reorder' && body && typeof body === 'object') {
      let existingPatchIdx = -1;
      const isTaskEntityPatch = path.startsWith('/api/tasks/');
      for (let idx = queue.length - 1; idx >= 0; idx--) {
        const qItem = queue[idx];
        if (qItem.method === 'PATCH' && qItem.path === path) {
          existingPatchIdx = idx;
          break;
        }
        // Stop searching across causal reorder barriers for task updates
        if (isTaskEntityPatch && qItem.method === 'PATCH' && qItem.path === '/api/tasks/reorder') {
          break;
        }
      }
      if (existingPatchIdx !== -1) {
        const existing = queue[existingPatchIdx];
        const mergedCf = (existing.body?.customFields || body.customFields)
          ? { ...(existing.body?.customFields || {}), ...(body.customFields || {}) }
          : undefined;
        existing.body = { ...(existing.body || {}), ...body, ...(mergedCf ? { customFields: mergedCf } : {}) };
        existing.createdAt = new Date().toISOString();
        writeQueue(queue);
        emitQueueChange();
        return existing;
      }
    }

    const item = {
      id: 'mut_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8),
      path,
      method,
      body,
      description,
      userId: activeUserId,
      isDemo: false,
      createdAt: new Date().toISOString()
    };
    queue.push(item);
    writeQueue(queue);
    emitQueueChange();
    return item;
  } catch (err) {
    console.warn('[Offline Outbox] Failed to enqueue mutation:', err.message);
    return null;
  }
}

/**
 * Gets all pending mutations waiting in the outbox.
 */
export function getPendingMutations() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_QUEUE_KEY);
    if (!raw) {
      _queueCache = [];
      _queueCacheRaw = null;
      return _queueCache;
    }
    if (_queueCache !== null && raw === _queueCacheRaw) {
      return _queueCache;
    }
    _queueCache = JSON.parse(raw);
    _queueCacheRaw = raw;
    return _queueCache;
  } catch (e) {
    _queueCache = [];
    _queueCacheRaw = null;
    return [];
  }
}

/**
 * Clears the pending mutations queue.
 */
export function clearPendingMutations() {
  _queueCache = [];
  _queueCacheRaw = null;
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_QUEUE_KEY);
  emitQueueChange();
}

/**
 * Records unprocessable / poison-pill mutations into the Dead-Letter Queue
 */
export function recordDeadLetterMutation(item, reason, status = 400) {
  if (typeof localStorage === 'undefined' || !item) return;
  try {
    const raw = localStorage.getItem(STORAGE_DEAD_LETTER_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({
      id: item.id,
      path: item.path,
      method: item.method,
      description: item.description || '',
      failedAt: new Date().toISOString(),
      reason: String(reason || 'Client rejection'),
      status: Number(status || 400)
    });
    if (list.length > 20) list.length = 20;
    localStorage.setItem(STORAGE_DEAD_LETTER_KEY, JSON.stringify(list));
    recordBreadcrumb('offline.deadletter', `Rejected: ${item.method} ${item.path} (${status})`);
  } catch (e) {
    console.warn('[Offline DeadLetter] Failed to record:', e.message);
  }
}

/**
 * Retrieves all rejected dead-letter mutations
 */
export function getDeadLetterMutations() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_DEAD_LETTER_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Clears the dead-letter mutations archive
 */
export function clearDeadLetterMutations() {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_DEAD_LETTER_KEY);
}

/**
 * Optimistically simulates mutation results in memory so users see their actions immediately.
 */
export function simulateOfflineMutation(path, method, body, state) {
  if (!state || !state.data) return { ok: true, queued: true, offline: true };

  const now = new Date().toISOString();

  // 1. Task Creation: POST /api/tasks
  if (method === 'POST' && path === '/api/tasks' && body) {
    const tempId = body.id || generatePrefixedId('tsk');
    body.id = tempId;
    const optimisticTask = {
      id: tempId,
      code: 'OFFLINE',
      projectId: body.projectId,
      titleAr: body.titleAr,
      titleEn: body.titleEn || body.titleAr,
      descriptionAr: body.descriptionAr || '',
      descriptionEn: body.descriptionEn || '',
      status: body.status || 'not_started',
      priority: body.priority || 'medium',
      categoryAr: body.categoryAr || 'عام',
      categoryEn: body.categoryEn || 'General',
      weight: Number(body.weight || 1),
      progress: Number(body.progress || 0),
      assigneeId: body.assigneeId || null,
      assignee: state.data.users?.find(u => u.id === body.assigneeId) || null,
      reviewerId: body.reviewerId || null,
      startDate: body.startDate || null,
      dueDate: body.dueDate || null,
      customFields: body.customFields || {},
      createdAt: now,
      updatedAt: now,
      _isOfflinePending: true
    };
    if (!state.data.tasks) state.data.tasks = [];
    const existingIdx = state.data.tasks.findIndex(t => t.id === tempId);
    if (existingIdx !== -1) {
      state.data.tasks[existingIdx] = optimisticTask;
    } else {
      state.data.tasks.unshift(optimisticTask);
    }
    saveOfflineBootstrap(state.data);
    return { ok: true, queued: true, offline: true, task: optimisticTask };
  }

  // 2. Task Update: PATCH /api/tasks/:id
  if (method === 'PATCH' && path.startsWith('/api/tasks/') && path !== '/api/tasks/reorder' && body) {
    const taskId = path.split('/')[3];
    const taskIndex = (state.data.tasks || []).findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      const current = state.data.tasks[taskIndex];
      const mergedCF = (body.customFields || body.custom_fields)
        ? { ...(current.customFields || current.custom_fields || {}), ...(body.customFields || body.custom_fields || {}) }
        : current.customFields;
      const updated = {
        ...current,
        ...body,
        ...(mergedCF !== undefined ? { customFields: mergedCF } : {}),
        updatedAt: now,
        _isOfflinePending: true
      };
      if (body.status !== undefined && body.progress === undefined) {
        const autoProgress = { not_started: 0, in_progress: 50, review: 80, approval: 80, done: 100 }[body.status];
        if (autoProgress !== undefined) updated.progress = autoProgress;
      }
      if (body.assigneeId !== undefined) {
        updated.assignee = state.data.users?.find(u => u.id === body.assigneeId) || null;
      }
      state.data.tasks[taskIndex] = updated;
      saveOfflineBootstrap(state.data);
      return { ok: true, queued: true, offline: true, task: updated };
    }
  }

  // 3a. Comment Deletion: DELETE /api/tasks/:taskId/comments/:commentId (must precede task delete!)
  if (method === 'DELETE' && path.startsWith('/api/tasks/') && path.includes('/comments/')) {
    const commentId = path.split('/')[5];
    if (commentId && Array.isArray(state.data.comments)) {
      state.data.comments = state.data.comments.filter(c => c.id !== commentId);
      saveOfflineBootstrap(state.data);
    }
    return { ok: true, queued: true, offline: true };
  }

  // 3b. Task Deletion: DELETE /api/tasks/:id
  if (method === 'DELETE' && path.startsWith('/api/tasks/') && !path.includes('/comments/')) {
    const taskId = path.split('/')[3];
    if (state.data.tasks) {
      state.data.tasks = state.data.tasks.filter(t => t.id !== taskId);
      saveOfflineBootstrap(state.data);
    }
    return { ok: true, queued: true, offline: true };
  }

  // 4. Project Creation: POST /api/projects
  if (method === 'POST' && path === '/api/projects' && body) {
    const tempId = body.id || generatePrefixedId('prj');
    body.id = tempId;
    const optimisticProject = {
      id: tempId,
      code: body.code || ('DARC-OFF-' + Date.now().toString(36).slice(-4).toUpperCase()),
      nameAr: body.nameAr || body.name || 'مشروع محلي جديد',
      nameEn: body.nameEn || body.name || 'New Offline Project',
      clientAr: body.clientAr || '',
      clientEn: body.clientEn || '',
      descriptionAr: body.descriptionAr || '',
      descriptionEn: body.descriptionEn || '',
      lifecycle: body.lifecycle || 'planning',
      health: body.health || 'on_track',
      progress: 0,
      progressMode: 'weighted',
      managerId: body.managerId || state.data.user?.id,
      memberIds: Array.isArray(body.memberIds) ? body.memberIds : [],
      startDate: body.startDate || null,
      dueDate: body.dueDate || null,
      createdAt: now,
      updatedAt: now,
      _isOfflinePending: true
    };
    if (!state.data.projects) state.data.projects = [];
    const existingIdx = state.data.projects.findIndex(p => p.id === tempId);
    if (existingIdx !== -1) {
      state.data.projects[existingIdx] = optimisticProject;
    } else {
      state.data.projects.unshift(optimisticProject);
    }
    saveOfflineBootstrap(state.data);
    return { ok: true, queued: true, offline: true, project: optimisticProject };
  }

  // 5. Project Update: PATCH /api/projects/:id
  if (method === 'PATCH' && path.startsWith('/api/projects/') && body) {
    const projId = path.split('/')[3];
    const projIndex = (state.data.projects || []).findIndex(p => p.id === projId);
    if (projIndex !== -1) {
      const current = state.data.projects[projIndex];
      const updated = { ...current, ...body, updatedAt: now, _isOfflinePending: true };
      state.data.projects[projIndex] = updated;
      saveOfflineBootstrap(state.data);
      return { ok: true, queued: true, offline: true, project: updated };
    }
  }

  // 6. Project Deletion: DELETE /api/projects/:id
  if (method === 'DELETE' && path.startsWith('/api/projects/')) {
    const projId = path.split('/')[3];
    if (state.data.projects) {
      state.data.projects = state.data.projects.filter(p => p.id !== projId);
      saveOfflineBootstrap(state.data);
    }
    return { ok: true, queued: true, offline: true };
  }

  // 7. Comment Creation: POST /api/tasks/:id/comments
  if (method === 'POST' && path.includes('/comments') && body) {
    const parts = path.split('/');
    const taskId = parts[3];
    const tempComment = {
      id: body.id || generatePrefixedId('cmt'),
      taskId,
      userId: state.data.user?.id,
      content: body.content,
      createdAt: now,
      _isOfflinePending: true
    };
    body.id = tempComment.id;
    if (!state.data.comments) state.data.comments = [];
    if (!state.data.comments.some(c => c.id === tempComment.id)) {
      state.data.comments.push(tempComment);
    }
    saveOfflineBootstrap(state.data);
    return { ok: true, queued: true, offline: true, comment: tempComment };
  }

  // 8. Task Reorder: PATCH /api/tasks/reorder
  if (method === 'PATCH' && path === '/api/tasks/reorder' && body && Array.isArray(body.items)) {
    if (state.data.tasks) {
      body.items.forEach(item => {
        const t = state.data.tasks.find(x => x.id === item.id);
        if (t) {
          if (item.status) {
            t.status = item.status;
            const autoP = { not_started: 0, in_progress: 50, review: 80, approval: 80, done: 100 }[item.status];
            if (autoP !== undefined) t.progress = autoP;
          }
          const sOrder = (typeof item.sortOrder === 'number' && Number.isFinite(item.sortOrder))
            ? item.sortOrder
            : ((typeof item.sort_order === 'number' && Number.isFinite(item.sort_order)) ? item.sort_order : null);
          if (sOrder !== null) {
            t.sortOrder = sOrder;
            t.sort_order = sOrder;
            t.customFields = { ...(t.customFields || {}), sortOrder: sOrder, sort_order: sOrder };
          }
          if (item.customFields) t.customFields = { ...(t.customFields || {}), ...item.customFields };
          t.updatedAt = now;
          t._isOfflinePending = true;
        }
      });
      saveOfflineBootstrap(state.data);
    }
    return { ok: true, queued: true, offline: true };
  }

  // 9. Document Update: PATCH /api/documents/:id
  if (method === 'PATCH' && path.startsWith('/api/documents/') && body) {
    const docId = decodeURIComponent(path.split('/')[3] || '');
    const docIndex = (state.data.documents || []).findIndex(d => d.id === docId);
    if (docIndex !== -1) {
      const current = state.data.documents[docIndex];
      const updated = {
        ...current,
        ...(body.originalName !== undefined ? { originalName: body.originalName } : {}),
        ...(body.status !== undefined ? { status: body.status } : {}),
        updatedAt: now,
        _isOfflinePending: true
      };
      state.data.documents[docIndex] = updated;
      saveOfflineBootstrap(state.data);
      return { ok: true, queued: true, offline: true, document: updated };
    }
  }

  // 10. Document Soft Delete: DELETE /api/documents/:id
  if (method === 'DELETE' && path.startsWith('/api/documents/')) {
    const docId = decodeURIComponent(path.split('/')[3] || '');
    if (state.data.documents) {
      state.data.documents = state.data.documents.filter(d => d.id !== docId);
      saveOfflineBootstrap(state.data);
    }
    return { ok: true, queued: true, offline: true };
  }

  return { ok: true, queued: true, offline: true };
}

/**
 * Replays all pending mutations in the outbox sequentially (FIFO) with idempotency headers.
 * Protected by Web Locks API to prevent multi-tab concurrent replay races.
 */
export async function syncPendingMutations(apiFunction) {
  if (typeof navigator !== 'undefined' && navigator.locks && typeof navigator.locks.request === 'function') {
    return await navigator.locks.request('darc_offline_sync_lock', { ifAvailable: true }, async (lock) => {
      if (!lock) {
        return { total: 0, synced: 0, failed: 0, locked: true };
      }
      return await _internalSyncPendingMutations(apiFunction);
    });
  }
  return await _internalSyncPendingMutations(apiFunction);
}

async function _internalSyncPendingMutations(apiFunction) {
  if (_isSyncing) return { total: 0, synced: 0, failed: 0 };
  const queue = getPendingMutations();
  if (!queue.length) return { total: 0, synced: 0, failed: 0 };

  _isSyncing = true;

  let syncedCount = 0;
  let deadLetteredCount = 0;
  let stoppedDueToNetwork = false;
  let stoppedDueToAuth = false;
  const handledIds = new Set();

  const persistRemainingLiveQueue = () => {
    const liveQueue = getPendingMutations();
    const remaining = liveQueue.filter(m => m && !handledIds.has(m.id));
    if (remaining.length === 0) {
      clearPendingMutations();
    } else if (typeof localStorage !== 'undefined') {
      const serializedRemaining = JSON.stringify(remaining);
      localStorage.setItem(STORAGE_QUEUE_KEY, serializedRemaining);
      _queueCache = remaining;
      _queueCacheRaw = serializedRemaining;
    }
  };

  const ALLOWED_MUTATION_PATHS = /^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/;
  const ALLOWED_METHODS = new Set(['POST', 'PATCH', 'PUT', 'DELETE']);
  const activeUserId = state.data?.user?.id || null;
  const activeIsDemo = Boolean(state.data?.isDemo || activeUserId === 'usr_demo');

  try {
    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      if (!item || !item.path || typeof item.path !== 'string' || !ALLOWED_MUTATION_PATHS.test(item.path) || !ALLOWED_METHODS.has(item.method)) {
        console.warn('[Offline Sync] Dropping unauthorized/malformed queue mutation:', item?.id, item?.path);
        recordDeadLetterMutation(item, 'Unauthorized or malformed path', 400);
        if (item?.id) handledIds.add(item.id);
        deadLetteredCount++;
        continue;
      }
      // Strict cross-account & Demo isolation: drop mutations belonging to another account or demo mode
      if (activeIsDemo || item.isDemo === true || (item.userId && activeUserId && item.userId !== activeUserId)) {
        console.warn('[Offline Sync] Dropping cross-account or demo mutation:', item?.id, item?.userId);
        if (item?.id) handledIds.add(item.id);
        deadLetteredCount++;
        continue;
      }
      try {
        const opts = {
          method: item.method,
          headers: {
            'X-Offline-Replay': 'true',
            'X-Offline-Id': item.id,
            'X-Idempotency-Key': item.id
          }
        };
        if (item.body) {
          opts.body = typeof item.body === 'string' ? item.body : JSON.stringify(item.body);
        }
        const res = await apiFunction(item.path, opts);
        if (res && res.error && !res.ok) {
          // Validation / business error: drop poison pill into dead-letter archive so queue isn't blocked
          console.warn('[Offline Sync] Dropping unprocessable mutation:', item.id, res.error);
          recordDeadLetterMutation(item, res.error, res.status || 422);
          if (item?.id) handledIds.add(item.id);
          deadLetteredCount++;
        } else {
          if (item?.id) handledIds.add(item.id);
          syncedCount++;
          if (item.path === '/api/tasks/reorder' && Array.isArray(item.body?.items)) {
            item.body.items.forEach(it => {
              if (it?.id && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
                window.recordRecentLocalMutation(it.id);
              }
            });
          } else {
            const syncedId = (item.body && typeof item.body === 'object' && item.body.id) || (typeof item.path === 'string' && item.path.split('/')[3]);
            if (syncedId && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
              window.recordRecentLocalMutation(syncedId);
            }
          }
        }
      } catch (err) {
        console.error('[Offline Sync] Failed to replay mutation:', item.id, item.path, err.message);
        const hasHttpStatus = typeof err.status === 'number' && err.status > 0;
        if (hasHttpStatus && err.status === 401) {
          // Session expired: api() already handles clearing session & caches; stop replay without overwriting
          stoppedDueToAuth = true;
          break;
        }
        const isConflict = hasHttpStatus && (err.status === 412 || err.status === 409);
        const isTransientHttp = hasHttpStatus && (err.status >= 500 || err.status === 429 || err.status === 408);
        const isClientReject = hasHttpStatus && err.status >= 400 && err.status < 500 && !isConflict && !isTransientHttp;
        const msgStr = String(err.message || '');
        const isNetError = isTransientHttp || (!isClientReject && !isConflict && (
          (typeof navigator !== 'undefined' && !navigator.onLine) ||
          (!hasHttpStatus && err.name === 'TypeError') ||
          msgStr.includes('تعذر الاتصال') ||
          msgStr.includes('Unable to connect') ||
          msgStr.includes('Failed to fetch') ||
          msgStr.includes('NetworkError')
        ));
        if (isNetError) {
          // Network dropped or transient server/rate-limit failure: preserve unhandled + newly enqueued items in FIFO order
          persistRemainingLiveQueue();
          stoppedDueToNetwork = true;
          break;
        }
        if (isConflict) {
          recordBreadcrumb('offline.conflict', `تعارض في النسخ للمعاملة: ${item.path} (${err.status})`);
          reportClientError(err, { source: 'syncPendingMutations.conflict', mutationId: item.id, path: item.path, severity: 'warning' });
          if (typeof window !== 'undefined') {
            const conflictEvent = new CustomEvent('darc:sync-conflict', {
              detail: { item, error: err.message, status: err.status }
            });
            window.dispatchEvent(conflictEvent);
            if (typeof window.showToast === 'function') {
              window.showToast('تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة', true);
            }
          }
        }
        // If 4xx client validation or server rejection, archive poison pill in dead-letter store and continue
        console.warn('[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):', item.id, item.path, 'HTTP status:', err.status || 'Client Error');
        recordDeadLetterMutation(item, err.message, err.status || 400);
        if (item?.id) handledIds.add(item.id);
        deadLetteredCount++;
      }
    }

    if (!stoppedDueToNetwork && !stoppedDueToAuth) {
      persistRemainingLiveQueue();
      // Clean up in-memory pending flags and DOM badges immediately across all entities
      ['tasks', 'projects', 'comments', 'documents'].forEach(key => {
        if (Array.isArray(state.data?.[key])) {
          state.data[key].forEach(entity => {
            if (entity._isOfflinePending) delete entity._isOfflinePending;
          });
        }
      });
      if (state.data) {
        saveOfflineBootstrap(state.data);
      }
      if (typeof document !== 'undefined') {
        document.querySelectorAll('.badge-offline-pending').forEach(badge => badge.remove());
      }
    }
  } finally {
    _isSyncing = false;
    emitQueueChange();
  }

  return {
    total: queue.length,
    synced: syncedCount,
    deadLettered: deadLetteredCount,
    failed: stoppedDueToNetwork ? (queue.length - syncedCount - deadLetteredCount) : 0
  };
}
