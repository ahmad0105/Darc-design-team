import { state } from './state.js';
import { generatePrefixedId, enqueueOfflineMutation, simulateOfflineMutation, clearOfflineBootstrap } from './offline.js';
import { choose, hasSessionIndicator, setSessionIndicator, docBlobManager, docDiskCache } from './utils.js';
import { showToast } from '../shared/ui.js';
import { recordBreadcrumb, recordApiLatency, reportClientError, inferServiceTag } from './telemetry.js';

// Dynamically resolve API base (independent of script execution order)
function resolveApiBase() {
  if (typeof window === 'undefined') return '';
  if (window.__API_BASE__) return window.__API_BASE__;
  const h = window.location.hostname;
  if (h === '127.0.0.1' || h === 'localhost') {
    return window.location.port === '8787' ? `${window.location.protocol}//${h}:8787` : '';
  }
  if (h === 'darc-design.bond' || h.endsWith('.darc-design.bond')) {
    return 'https://api.darc-design.bond';
  }
  if (h.endsWith('.workers.dev') || h.endsWith('.pages.dev')) {
    return 'https://api.darc-design.bond';
  }
  return '';
}

export const API_BASE = resolveApiBase();

let _lastBootstrapEtag = (typeof sessionStorage !== 'undefined') ? sessionStorage.getItem('darc_bootstrap_etag') : null;

export const PENDING_LOGOUT_KEY = 'darc_pending_logout';

export function markPendingLogout(mode = 'logout') {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(PENDING_LOGOUT_KEY, mode === 'logout-all' ? 'logout-all' : 'logout');
    }
  } catch (e) {}
}

export function clearPendingLogout() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(PENDING_LOGOUT_KEY);
    }
  } catch (e) {}
}

export async function flushPendingLogout() {
  if (typeof localStorage === 'undefined') return false;
  let mode = null;
  try {
    mode = localStorage.getItem(PENDING_LOGOUT_KEY);
  } catch (e) {}
  if (!mode) return false;
  const endpoint = mode === 'logout-all' ? '/api/auth/logout-all' : '/api/auth/logout';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(API_BASE + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
      if (res.ok || res.status === 401) {
        clearPendingLogout();
        setSessionIndicator(false);
        return true;
      }
    } catch (e) {}
    if (attempt === 0) {
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  return false;
}

const SESSION_STORAGE_KEYS_TO_PURGE = [
  'darc_diagnostics_cache_v2',
  'darc_analytics_cache_v2',
  'darc_notif_channels_cache',
  'darc_trash_cache',
  'darc_last_route',
  'darc_bootstrap_etag',
  'darc_sid'
];

export async function clearAllClientSessionData({ broadcast = true, reason = 'logout' } = {}) {
  invalidateBootstrapEtag();
  setSessionIndicator(false);
  docBlobManager.clear();
  if (typeof window !== 'undefined' && typeof window.disconnectSupabaseRealtime === 'function') {
    try { window.disconnectSupabaseRealtime(reason); } catch (e) {}
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem('darc_user_id');
      localStorage.removeItem('darc_offline_bootstrap');
      localStorage.removeItem('darc_offline_queue');
      localStorage.removeItem('darc_offline_mutations_queue');
    } catch (e) {}
  }
  if (typeof sessionStorage !== 'undefined') {
    for (const key of SESSION_STORAGE_KEYS_TO_PURGE) {
      try { sessionStorage.removeItem(key); } catch (e) {}
    }
  }
  try {
    await clearOfflineBootstrap();
  } catch (e) {}
  try {
    await docDiskCache.clear();
  } catch (e) {}

  state._adminPasskeys = null;
  state._adminPasskeysLoading = false;
  state._requirePasskey2fa = false;
  state.trash = null;
  state.trashLoaded = false;
  state._trashFetching = false;
  state.suppliersCache = null;
  state.taskSuppliersCache = {};
  state.data = null;
  state.view = 'login';

  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(new CustomEvent('darc:session-cleared', { detail: { reason } }));
    } catch (e) {}

    if (broadcast) {
      const ts = Date.now();
      if (window._darcBroadcastChannel) {
        try {
          window._darcBroadcastChannel.postMessage({ type: 'AUTH_LOGOUT', reason, ts });
        } catch (e) {}
      }
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem('darc_logout_ts', String(ts));
        } catch (e) {}
      }
    }
  }
}

export function invalidateBootstrapEtag() {
  _lastBootstrapEtag = null;
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem('darc_bootstrap_etag');
    }
  } catch (e) {}
}


if (typeof document !== 'undefined') {
  document.getElementById('darc-global-progress')?.remove();
}

export async function api(path, options = {}) {
  const isMutation = ['POST', 'PATCH', 'PUT', 'DELETE'].includes(options.method);
  const isAuth = path.startsWith('/api/auth') || path.startsWith('/api/telemetry') || path === '/api/health';
  const isReplay = Boolean(options.headers && (options.headers['X-Offline-Replay'] === 'true' || options.headers['X-Offline-Replay'] === true));

  let parsedBody = null;
  if (isMutation && options.body) {
    try {
      parsedBody = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
    } catch (e) {}
  }

  // Pre-assign deterministic prefixed ID if creating task, project, or comment
  if (options.method === 'POST' && parsedBody && typeof parsedBody === 'object' && !isReplay) {
    if (path === '/api/tasks' && !parsedBody.id) {
      parsedBody.id = generatePrefixedId('tsk');
      options.body = JSON.stringify(parsedBody);
    } else if (path === '/api/projects' && !parsedBody.id) {
      parsedBody.id = generatePrefixedId('prj');
      options.body = JSON.stringify(parsedBody);
    } else if (path.includes('/comments') && !parsedBody.id) {
      parsedBody.id = generatePrefixedId('cmt');
      options.body = JSON.stringify(parsedBody);
    }
  }

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const isDocumentUploadEndpoint = typeof path === 'string' && (
    path === '/api/documents' ||
    path.startsWith('/api/documents/session') ||
    path.startsWith('/api/documents/chunk') ||
    path.startsWith('/api/documents/finalize')
  );
  const isSuppliersOnlineOnlyEndpoint = typeof path === 'string' && (
    path.startsWith('/api/suppliers/discover/') ||
    path.startsWith('/api/suppliers/rfq') ||
    path.startsWith('/api/suppliers/parse-quote') ||
    path.startsWith('/api/suppliers/import-csv') ||
    (path.startsWith('/api/suppliers/') && (
      path.includes('/import-csv') ||
      path.includes('/dispatch-direct') ||
      path.includes('/pause-queue') ||
      path.includes('/attachment') ||
      path.includes('/enrich-website')
    ))
  );

  // Check if browser is actively offline before hitting network for mutations
  if (typeof navigator !== 'undefined' && !navigator.onLine && isMutation && !isAuth) {
    if (isReplay) {
      throw new Error(choose('تعذر الاتصال بالخادم، ما زال النظام دون اتصال.', 'Unable to connect to server. System is still offline.'));
    }
    if (isFormData || isDocumentUploadEndpoint) {
      const uploadError = choose(
        'لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.',
        'File and drawing uploads are not supported offline. Please reconnect to upload.'
      );
      showToast(uploadError, true);
      throw new Error(uploadError);
    }
    if (isSuppliersOnlineOnlyEndpoint) {
      const suppliersOfflineError = choose(
        'هذه العملية تتطلب اتصالاً مباشراً بالإنترنت ولا يمكن جدولتها في وضع عدم الاتصال.',
        'This suppliers operation requires a live internet connection and cannot be queued offline.'
      );
      showToast(suppliersOfflineError, true);
      throw new Error(suppliersOfflineError);
    }
    const item = enqueueOfflineMutation({
      path,
      method: options.method,
      body: parsedBody
    });
    const simResult = simulateOfflineMutation(path, options.method, parsedBody, state);
    showToast(choose('أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال', 'Offline mode: action saved locally and will auto-sync on reconnect'), false);
    return { ok: true, queued: true, offline: true, id: item?.id, ...simResult };
  }

  // If a prior offline logout hasn't been synced to the server yet, flush it before protected requests or new logins
  const shouldFlushLogout = !isAuth || path === '/api/auth/login' || path === '/api/auth/passkey/login/verify';
  if (shouldFlushLogout && typeof localStorage !== 'undefined' && localStorage.getItem(PENDING_LOGOUT_KEY)) {
    await flushPendingLogout();
  }

  const hasSession = hasSessionIndicator();

  // Zero-Trust Session Guard: If cookies were deleted and route is not a public auth route, reject immediately
  if (!isAuth && !hasSession) {
    await clearAllClientSessionData({ broadcast: true, reason: 'cookie_deleted' });
    if (typeof window !== 'undefined' && !window._darcLogoutInProgress) {
      if (window.location.hash !== '#login') {
        if (window.history?.replaceState) window.history.replaceState(null, '', '#login');
        else {
          window._isInternalNav = true;
          window.location.hash = '#login';
        }
      }
      if (typeof window.renderLogin === 'function') {
        window.renderLogin();
      }
    }
    const unauthErr = new Error(choose('تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.', 'Session ended or cookies cleared.'));
    unauthErr.status = 401;
    throw unauthErr;
  }

  const isSilent = Boolean(options.silent || (options.headers && options.headers['X-Silent']));
  const hasOfflineData = (typeof localStorage !== 'undefined') && Boolean(localStorage.getItem('darc_offline_bootstrap'));
  const shouldSendEtag = Boolean(_lastBootstrapEtag) && (isSilent || Boolean(state.data) || hasOfflineData);
  const clientMutationId = isMutation ? (`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`) : null;

  const headers = {
    ...(options.body && !isFormData ? { 'Content-Type': 'application/json' } : {}),
    ...(clientMutationId ? { 'X-Mutation-ID': clientMutationId } : {}),
    ...(path === '/api/bootstrap' && shouldSendEtag ? { 'If-None-Match': _lastBootstrapEtag } : {}),
    ...(path === '/api/bootstrap' && !shouldSendEtag ? { 'Cache-Control': 'no-cache, no-store' } : {}),
    ...(options.headers || {})
  };

  const fetchOptions = { ...options, headers, credentials: 'include' };
  if (path === '/api/bootstrap' && !shouldSendEtag) {
    fetchOptions.cache = 'no-cache';
  }

  const reqStart = typeof performance !== 'undefined' ? performance.now() : Date.now();
  let response;
  try {
    response = await fetch(API_BASE + path, fetchOptions);
    const latency = Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - reqStart);
    if (!path.startsWith('/api/telemetry')) {
      recordApiLatency(latency, path, response.status);
      recordBreadcrumb('http.request', `${options.method || 'GET'} ${path} (${response.status} - ${latency}ms)`);
    }
  } catch (networkError) {
    if (networkError?.name === 'AbortError' || options.signal?.aborted) {
      throw networkError;
    }
    if (isMutation && !isAuth && !isReplay) {
      if (isFormData || isDocumentUploadEndpoint) {
        const uploadError = choose(
          'انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.',
          'Internet disconnected during file upload. Please retry once reconnected.'
        );
        showToast(uploadError, true);
        throw new Error(uploadError);
      }
      if (isSuppliersOnlineOnlyEndpoint) {
        const suppliersNetError = choose(
          'تعذر الاتصال بالخادم لإتمام عملية الموردين. يرجى التحقق من الإنترنت والمحاولة مجدداً.',
          'Unable to reach server for this suppliers operation. Please check your connection and retry.'
        );
        showToast(suppliersNetError, true);
        throw new Error(suppliersNetError);
      }
      const item = enqueueOfflineMutation({
        path,
        method: options.method,
        body: parsedBody
      });
      const simResult = simulateOfflineMutation(path, options.method, parsedBody, state);
      showToast(choose('تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية', 'Connection lost: action saved locally for auto-sync'), false);
      return { ok: true, queued: true, offline: true, id: item?.id, ...simResult };
    }
    throw new Error(choose('تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.', 'Unable to connect to server. Please check your internet connection.'));
  }

  if (response.status === 304) {
    return null; // HTTP 304 Not Modified: Data is identical, 0 bytes transferred
  }

  if (!response.ok) {
    const text = await response.text();
    if (response.status !== 401) {
      console.error('[API Failed]', path, 'Status:', response.status, 'Response:', text);
    }
    let payload = {};
    try { payload = JSON.parse(text); } catch(e) {}
    
    if (response.status === 401) {
      const isPublicAuthPath =
        path === '/api/auth/login' ||
        path.startsWith('/api/auth/passkey/login/') ||
        path === '/api/auth/forgot-password' ||
        path === '/api/auth/reset-password' ||
        path === '/api/auth/activate';
      if (!isPublicAuthPath) {
        await clearAllClientSessionData({ broadcast: true, reason: 'unauthorized_401' });
        if (typeof window !== 'undefined' && !window._darcLogoutInProgress) {
          if (window.location.hash !== '#login') {
            if (window.history?.replaceState) window.history.replaceState(null, '', '#login');
            else {
              window._isInternalNav = true;
              window.location.hash = '#login';
            }
          }
          if (typeof window.renderLogin === 'function') {
            window.renderLogin();
          }
        }
      } else {
        invalidateBootstrapEtag();
      }
    }
    
    recordBreadcrumb('api.error', `${options.method || 'GET'} ${path} (Status ${response.status}: ${payload.error || 'Failed'})`);
    const errorMessage = payload.error || (text && text.length < 200 && !text.includes('<!DOCTYPE') ? text : null) || choose(`فشل الطلب على المسار ${path} (رمز الحالة ${response.status})`, `Request failed for ${path} (Status ${response.status})`);
    const err = new Error(errorMessage);
    err.status = response.status;
    err.endpoint = path;
    err.code = payload.code || `HTTP_${response.status}`;
    err.retryAfter = payload.retryAfter || (response.headers.get('Retry-After') ? parseInt(response.headers.get('Retry-After'), 10) : null);
    err.rawResponse = text;
    if (response.status >= 500 && !path.startsWith('/api/telemetry')) {
      reportClientError(err, {
        errorType: `API_${response.status}`,
        service: inferServiceTag(path),
        endpoint: `${options.method || 'GET'} ${path}`,
        httpStatus: response.status,
        severity: response.status >= 503 ? 'critical' : 'high',
        titleAr: `خطأ خادم (${response.status}) في ${path}`,
        titleEn: `Server Error (${response.status}) on ${path}`
      }).catch(() => {});
    }
    throw err;
  }

  const etag = response.headers.get('ETag');
  if (etag && path === '/api/bootstrap') {
    _lastBootstrapEtag = etag;
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('darc_bootstrap_etag', etag);
      }
    } catch (e) {}
  }
  
  let result;
  const rawText = await response.text();
  try {
    result = rawText ? JSON.parse(rawText) : { ok: true };
  } catch (parseError) {
    console.error('[API] JSON parse failed on path:', path, parseError.message);
    if (path.startsWith('/api/bootstrap') || (!isMutation && !isAuth)) {
      throw new Error(choose('فشل استلام بيانات النظام بشكل صحيح من الخادم.', 'Failed to parse workspace data from server.'));
    }
    throw new Error(choose('استجابة غير صالحة من الخادم. يرجى التحقق والمحاولة مجدداً.', 'Invalid server response. Please verify and try again.'));
  }

  if (
    (path === '/api/auth/login' && !result?.requiresPasskey2fa) ||
    path === '/api/auth/passkey/login/verify' ||
    path === '/api/auth/activate' ||
    (path === '/api/auth/reset-password' && !result?.requiresPasskey2fa)
  ) {
    clearPendingLogout();
  }

  // On successful mutations, invalidate local ETag and broadcast to other open tabs to trigger immediate sync
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(options.method)) {
    if (!options.skipBootstrapInvalidation && !String(path).startsWith('/api/documents/session')) {
      invalidateBootstrapEtag();
    }

    // 1. Identify affected entity ID for echo suppression and cross-tab deduplication
    let mutatedId = parsedBody && typeof parsedBody.id === 'string' ? parsedBody.id : null;
    if (!mutatedId && result && typeof result === 'object') {
      mutatedId = result.id || result.task?.id || result.project?.id || result.comment?.id || result.document?.id || result.data?.id;
    }
    if (!mutatedId && typeof path === 'string') {
      const parts = path.split('/');
      if (parts.length >= 4 && parts[3] && !parts[3].includes('?')) {
        mutatedId = parts[3];
      }
    }

    if (path === '/api/tasks/reorder' && Array.isArray(parsedBody?.items) && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
      parsedBody.items.forEach(it => {
        if (it?.id) window.recordRecentLocalMutation(it.id);
      });
    } else if (mutatedId && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
      window.recordRecentLocalMutation(mutatedId);
    }
    if (clientMutationId && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
      window.recordRecentLocalMutation(clientMutationId);
    }

    // 2. Build lightweight Granular Delta for zero-HTTP cross-tab synchronization
    if (path !== '/api/auth/login' && path !== '/api/auth/logout') {
      let deltaPayload = null;
      if (result) {
        if (result.task) {
          deltaPayload = { table: 'tasks', action: options.method === 'POST' ? 'INSERT' : 'UPDATE', record: result.task };
        } else if (result.project) {
          deltaPayload = { table: 'projects', action: options.method === 'POST' ? 'INSERT' : 'UPDATE', record: result.project };
        } else if (result.comment) {
          deltaPayload = { table: 'comments', action: options.method === 'POST' ? 'INSERT' : 'UPDATE', record: result.comment };
        } else if (result.document) {
          deltaPayload = { table: 'documents', action: options.method === 'POST' ? 'INSERT' : 'UPDATE', record: result.document };
        } else if (path === '/api/tasks/reorder' && !options.skipCrossTabBroadcast) {
          const batchList = Array.isArray(result.appliedItems) ? result.appliedItems : (Array.isArray(result.items) ? result.items : parsedBody?.items);
          if (Array.isArray(batchList)) {
            deltaPayload = { table: 'tasks', action: 'BATCH_REORDER', record: { items: batchList } };
          }
        }
      }
      if (!deltaPayload && options.method === 'DELETE' && mutatedId) {
        const parts = path.split('/');
        if (path.startsWith('/api/tasks/') && parts[4] === 'comments' && parts[5]) {
          deltaPayload = { table: 'comments', action: 'DELETE', record: { id: parts[5], taskId: parts[3] } };
        } else if (path.startsWith('/api/tasks/')) deltaPayload = { table: 'tasks', action: 'DELETE', record: { id: mutatedId } };
        else if (path.startsWith('/api/projects/')) deltaPayload = { table: 'projects', action: 'DELETE', record: { id: mutatedId } };
        else if (path.startsWith('/api/documents/')) deltaPayload = { table: 'documents', action: 'DELETE', record: { id: mutatedId } };
        else if (path.startsWith('/api/comments/')) deltaPayload = { table: 'comments', action: 'DELETE', record: { id: mutatedId } };
      }

      if (typeof window !== 'undefined' && !options.skipCrossTabBroadcast) {
        if (typeof window.notifyStateMutation === 'function') {
          window.notifyStateMutation(deltaPayload);
        } else if (window._darcBroadcastChannel) {
          try {
            window._darcBroadcastChannel.postMessage({
              type: deltaPayload ? 'GRANULAR_DELTA' : 'STATE_MUTATION',
              delta: deltaPayload,
              isDemo: Boolean(state.data?.isDemo || state.data?.user?.id === 'usr_demo'),
              timestamp: Date.now()
            });
          } catch (e) {}
        }
      }
    }
  }

  return result;
}

if (typeof window !== 'undefined') {
  window.api = api;
  window.clearAllClientSessionData = clearAllClientSessionData;
}
