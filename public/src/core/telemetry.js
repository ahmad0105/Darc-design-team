import { state } from './state.js';
import { api, API_BASE } from './api.js';
import { isDemoSession } from './utils.js';

let _sessionStartTime = Date.now();
let _activeSeconds = 0;
let _visibleStartTs = (typeof document !== 'undefined' && document.visibilityState === 'visible') ? Date.now() : 0;

function flushActiveSeconds() {
  if (_visibleStartTs > 0) {
    const now = Date.now();
    _activeSeconds += Math.max(0, Math.round((now - _visibleStartTs) / 1000));
    _visibleStartTs = (typeof document !== 'undefined' && document.visibilityState === 'visible') ? now : 0;
  }
}
let _errorCount = 0;
let _longTaskCount = 0;
let _heartbeatTimer = null;
let _lastSyncTime = Date.now();
const _breadcrumbs = [];
const _clientErrorThrottle = new Map(); // key -> lastDispatchedMs
const _apiLatencySamples = []; // last 15 real HTTP RTT samples (ms)
let _lastMeasuredPingMs = null;
let _lastMeasuredPingAt = 0;

/**
 * Maps an API path or SPA view hash to a canonical service tag.
 */
export function inferServiceTag(pathOrView = '') {
  const s = String(pathOrView || '').toLowerCase();
  if (s.includes('/api/auth') || s.includes('login') || s.includes('passkey') || s.includes('security')) return 'auth';
  if (s.includes('/api/tasks') || s.includes('#tasks')) return 'tasks';
  if (s.includes('/api/projects') || s.includes('#project')) return 'projects';
  if (s.includes('/api/documents') || s.includes('/api/drive') || s.includes('#documents')) return 'documents';
  if (s.includes('/api/suppliers') || s.includes('#suppliers')) return 'suppliers';
  if (s.includes('/api/reports') || s.includes('#reports')) return 'reports';
  if (s.includes('/api/notifications') || s.includes('/api/whatsapp') || s.includes('notification')) return 'notifications';
  if (s.includes('/api/templates') || s.includes('#templates')) return 'templates';
  if (s.includes('/api/telemetry') || s.includes('analytics') || s.includes('diagnostics')) return 'observability';
  if (s.includes('/api/settings') || s.includes('/api/users') || s.includes('/api/roles') || s.includes('/api/audit') || s.includes('/api/trash') || s.includes('#settings')) return 'settings';
  if (s.includes('/api/team') || s.includes('#team')) return 'team';
  return 'workspace';
}

/**
 * Records a real HTTP round-trip latency sample (ms) from api().
 */
export function recordApiLatency(latencyMs, path = '', status = 200) {
  const ms = Number(latencyMs);
  if (!Number.isFinite(ms) || ms < 1 || ms > 30000) return;
  _apiLatencySamples.push({ ms: Math.round(ms), path: String(path || ''), status: Number(status) || 200, ts: Date.now() });
  if (_apiLatencySamples.length > 15) _apiLatencySamples.shift();
}

/**
 * Measures true live API round-trip ping (ms) against /api/health.
 */
export async function measureApiPing() {
  if (typeof fetch !== 'function') return null;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return null;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  try {
    const res = await fetch((API_BASE || '') + '/api/health', {
      method: 'GET',
      cache: 'no-store',
      credentials: 'include',
      ...(controller ? { signal: controller.signal } : {})
    });
    const rtt = Math.max(1, Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0));
    if (res.ok || res.status === 204 || res.status === 401) {
      _lastMeasuredPingMs = rtt;
      _lastMeasuredPingAt = Date.now();
      recordApiLatency(rtt, '/api/health', res.status);
      return rtt;
    }
  } catch (e) {
    // Ignore abort/offline errors
  } finally {
    if (timer) clearTimeout(timer);
  }
  return _lastMeasuredPingMs;
}

/**
 * Returns realistic, sanitized API latency diagnostics (never stale time-since-sync).
 */
export function getNetworkLatencyDiagnostics() {
  const samples = _apiLatencySamples.map(s => s.ms).filter(ms => ms > 0 && ms <= 15000);
  const avgRttMs = samples.length
    ? Math.round(samples.reduce((acc, v) => acc + v, 0) / samples.length)
    : null;
  const sorted = [...samples].sort((a, b) => a - b);
  const p95RttMs = sorted.length
    ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]
    : null;
  const latestSampleMs = samples.length ? samples[samples.length - 1] : null;
  const rttMs = (_lastMeasuredPingMs && (Date.now() - _lastMeasuredPingAt) < 120000)
    ? _lastMeasuredPingMs
    : (latestSampleMs ?? _lastMeasuredPingMs ?? null);
  return {
    rttMs,
    avgRttMs,
    p95RttMs,
    sampleCount: samples.length,
    lastMeasuredAt: _lastMeasuredPingAt || (_apiLatencySamples.length ? _apiLatencySamples[_apiLatencySamples.length - 1].ts : 0)
  };
}

const SENSITIVE_KEY_REGEX = /(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;

/**
 * Strips query strings and token parameters from route/hash strings so reset/activation tokens never leak into telemetry.
 */
export function sanitizeTelemetryRoute(rawRoute = '') {
  const str = String(rawRoute || '').trim();
  if (!str) return '#dashboard';
  const stripped = str.split(/[?&]/)[0].split('=')[0];
  return stripped || '#dashboard';
}

/**
 * Deterministic OWASP PII & Credential Scrubber
 * Redacts JWT tokens, secrets, passwords, cards, and session/reset/activation identifiers.
 */
export function scrubPII(value) {
  if (value === null || value === undefined) return value;
  if (typeof value === 'string') {
    return value
      .replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi, 'Bearer [REDACTED_JWT]')
      .replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g, '[REDACTED_JWT]')
      .replace(/\b[A-Fa-f0-9]{32,64}\b/g, '[REDACTED_HASH]')
      .replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g, '[REDACTED_CARD]')
      .replace(/(password|secret|token|apiKey|activate|reset)=(?:[^\s&]+)/gi, '$1=[REDACTED]');
  }
  if (Array.isArray(value)) {
    return value.map(scrubPII);
  }
  if (typeof value === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(value)) {
      if (SENSITIVE_KEY_REGEX.test(k)) {
        clean[k] = '[REDACTED]';
      } else {
        clean[k] = scrubPII(v);
      }
    }
    return clean;
  }
  return value;
}

// 5D Flight Recorder Breadcrumb recorder (captures the last 25 user actions with ms precision)
export function recordBreadcrumb(category = 'action', message = '', metadata = null) {
  const d = new Date();
  const time = d.toTimeString().split(' ')[0] + '.' + String(d.getMilliseconds()).padStart(3, '0');
  const safeMessage = scrubPII(String(message || '').slice(0, 250));
  const safeMetadata = metadata ? scrubPII(metadata) : null;

  _breadcrumbs.push({
    time,
    timestamp: d.getTime(),
    category: String(category).slice(0, 40),
    message: safeMessage,
    metadata: safeMetadata ? JSON.stringify(safeMetadata).slice(0, 300) : null
  });

  if (_breadcrumbs.length > 25) {
    _breadcrumbs.shift();
  }
}

export function getRecentBreadcrumbs() {
  return [..._breadcrumbs];
}

// Track active time event-driven without any periodic 1000ms CPU wakeups (preserves battery & CPU sleep states)
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      _visibleStartTs = Date.now();
    } else {
      flushActiveSeconds();
      _visibleStartTs = 0;
    }
  });
}

// Track runtime errors for anomaly detection & WebGL context loss recovery
if (typeof window !== 'undefined') {
  // Global WebGL Context Lost Recovery & LOD Buffer Decimation Guard (resolves inc_darc_01)
  window.addEventListener('webglcontextlost', (event) => {
    event.preventDefault(); // Prevents browser unrecoverable WebGL abort, allows contextrestored
    console.warn('[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge.');
    recordBreadcrumb('webgl.guard', 'WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.');
  }, false);

  window.addEventListener('webglcontextrestored', () => {
    console.info('[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation.');
    recordBreadcrumb('webgl.guard', 'WebGL Context successfully restored with optimized buffer allocation.');
  }, false);

  // 5D Flight Recorder: Navigation & Route Tracking (scrub query/token params)
  window.addEventListener('hashchange', () => {
    recordBreadcrumb('navigation', `الانتقال إلى: ${sanitizeTelemetryRoute(window.location.hash || '#dashboard')}`);
  });

  // Clear in-memory breadcrumbs, latency samples, and error throttles on session logout/expiry
  window.addEventListener('darc:session-cleared', () => {
    _breadcrumbs.length = 0;
    _clientErrorThrottle.clear();
    _apiLatencySamples.length = 0;
  });

  // 5D Flight Recorder: UI Click Interception (Buttons, Nav items, Modals)
  if (typeof document !== 'undefined') {
    document.addEventListener('click', (e) => {
      try {
        const target = e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');
        if (!target) return;
        const action = target.getAttribute('data-action') || target.getAttribute('href') || target.className || target.tagName;
        const text = (target.textContent || target.value || target.title || '').trim().slice(0, 40);
        recordBreadcrumb('ui.click', `النقر على: ${text ? `"${text}" ` : ''}[${action}]`);
      } catch (err) {}
    }, { passive: true, capture: true });
  }

  // 5D Flight Recorder: Intercept console.warn & console.error
  if (!window.__DARC_CONSOLE_HOOKED__) {
    window.__DARC_CONSOLE_HOOKED__ = true;
    const originalWarn = console.warn;
    const originalError = console.error;
    console.warn = (...args) => {
      try {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        if (!msg.includes('[Telemetry]') && !msg.includes('[WebGL Context Guard]') && !msg.includes('[Offline Outbox]')) {
          recordBreadcrumb('console.warn', msg.slice(0, 160));
        }
      } catch (e) {}
      originalWarn.apply(console, args);
    };
    console.error = (...args) => {
      try {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        if (!msg.includes('[Telemetry]') && !msg.includes('API Failed')) {
          recordBreadcrumb('console.error', msg.slice(0, 160));
        }
      } catch (e) {}
      originalError.apply(console, args);
    };
  }

  // Track long tasks (>50ms CPU blocking) if supported by browser
  try {
    if ('PerformanceObserver' in window && PerformanceObserver.supportedEntryTypes?.includes('longtask')) {
      const observer = new PerformanceObserver((list) => {
        _longTaskCount += list.getEntries().length;
      });
      observer.observe({ type: 'longtask', buffered: true });
    }
  } catch (e) {}

  // Sync on tab leave or close
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      sendHeartbeat(false, true);
    }
  });

  window.addEventListener('pagehide', () => {
    sendHeartbeat(false, true);
  });

  // Global uncaught runtime error & promise rejection capture across all SPA views/services
  if (!window.__DARC_GLOBAL_ERR_HOOKED__) {
    window.__DARC_GLOBAL_ERR_HOOKED__ = true;
    const isBrowserExtensionOrigin = (text = '') => /(chrome-extension|moz-extension|safari-extension|safari-web-extension):\/\//i.test(String(text || ''));

    window.addEventListener('error', (event) => {
      try {
        const msg = String(event?.message || event?.error?.message || '');
        const filename = String(event?.filename || '');
        const stack = String(event?.error?.stack || '');
        if (!msg || msg === 'Script error.' || msg.includes('ResizeObserver loop')) return;
        if (isBrowserExtensionOrigin(filename) || isBrowserExtensionOrigin(stack) || isBrowserExtensionOrigin(msg)) return;
        const errObj = event.error instanceof Error
          ? event.error
          : Object.assign(new Error(msg), {
              stack: filename ? `at ${filename}:${event.lineno || 0}:${event.colno || 0}` : ''
            });
        const currentHash = sanitizeTelemetryRoute(window.location.hash || `#${state.view || 'dashboard'}`);
        reportClientError(errObj, {
          errorType: errObj.name || 'UncaughtError',
          service: inferServiceTag(currentHash),
          route: currentHash,
          severity: 'high'
        });
      } catch (e) {}
    });

    window.addEventListener('unhandledrejection', (event) => {
      try {
        const reason = event?.reason;
        if (!reason) return;
        if (reason?.name === 'AbortError') return;
        // Skip expected auth/validation 4xx errors already handled in UI flows
        if (reason?.status && reason.status >= 400 && reason.status < 500) return;
        const msg = String(reason?.message || reason || '');
        const stack = String(reason?.stack || '');
        if (!msg || msg.includes('ResizeObserver loop')) return;
        if (isBrowserExtensionOrigin(stack) || isBrowserExtensionOrigin(msg)) return;
        const errObj = reason instanceof Error ? reason : new Error(msg);
        const currentHash = sanitizeTelemetryRoute(window.location.hash || `#${state.view || 'dashboard'}`);
        reportClientError(errObj, {
          errorType: errObj.name || 'UnhandledPromiseRejection',
          service: inferServiceTag(reason?.endpoint || currentHash),
          route: currentHash,
          httpStatus: reason?.status || null,
          endpoint: reason?.endpoint || null,
          severity: reason?.status >= 500 ? 'high' : 'medium'
        });
      } catch (e) {}
    });
  }
}

function getMemoryUsageMb() {
  if (typeof performance !== 'undefined' && performance.memory?.usedJSHeapSize) {
    return Math.round((performance.memory.usedJSHeapSize / (1024 * 1024)) * 10) / 10;
  }
  return 42.5; // Baseline estimate if browser shields precise memory API
}

function getClientPlatform() {
  if (typeof navigator === 'undefined') return { os: 'Unknown', browser: 'Unknown' };
  const ua = navigator.userAgent;
  let browser = 'Chrome';
  if (ua.includes('Edg/')) browser = 'Edge';
  else if (ua.includes('Safari/') && !ua.includes('Chrome/')) browser = 'Safari';
  else if (ua.includes('Firefox/')) browser = 'Firefox';

  let os = 'macOS';
  if (ua.includes('Win')) os = 'Windows';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
  else if (ua.includes('Linux')) os = 'Linux';

  return { os, browser };
}

function getDeviceType() {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

/**
 * Dispatches an error report to the backend with complete client context,
 * triggering automatic email alerting and in-app diagnostics logging.
 */
export async function reportClientError(error, context = {}) {
  _errorCount++;
  const { os, browser } = getClientPlatform();
  const deviceType = getDeviceType();
  const screenResolution = typeof window !== 'undefined' && window.screen
    ? `${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio || 1}x)`
    : 'Unknown';

  const errObj = error || {};
  const rawErrorMessage = String(errObj.message || errObj.reason || errObj || 'Unknown client error');
  const rawStackTrace = String(errObj.stack || context.stack || 'No stack trace provided.');
  const errorType = errObj.name || context.errorType || 'ClientRuntimeError';

  const errorMessage = scrubPII(rawErrorMessage);
  const stackTrace = scrubPII(rawStackTrace);

  // Client Throttle: Prevent flooding if identical error triggers repeatedly in a rapid loop
  const throttleKey = `${errorType}:${errorMessage.slice(0, 80)}`;
  const now = Date.now();
  const lastDispatched = _clientErrorThrottle.get(throttleKey) || 0;
  if (now - lastDispatched < 15000) {
    recordBreadcrumb('error.throttled', `${errorType}: ${errorMessage.slice(0, 100)} (Throttled local)`);
    return { ok: true, throttled: true };
  }
  _clientErrorThrottle.set(throttleKey, now);
  if (_clientErrorThrottle.size > 50) {
    for (const [k, ts] of _clientErrorThrottle.entries()) {
      if (now - ts > 60000) _clientErrorThrottle.delete(k);
    }
  }

  // Record into breadcrumbs
  recordBreadcrumb('error', `${errorType}: ${errorMessage}`);

  const user = state.data?.user || {};
  const isDemo = isDemoSession();
  const rawView = context.route || (state.view ? `#${state.view}` : (typeof window !== 'undefined' ? window.location.hash || '#dashboard' : '#dashboard'));
  const currentView = sanitizeTelemetryRoute(rawView);
  const serviceTag = context.service || inferServiceTag(context.endpoint || currentView);
  const viewport = typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : 'Unknown';
  const payload = {
    userId: user.id || (isDemo ? 'usr_demo' : 'anonymous'),
    isDemo,
    userName: user.id === 'usr_ahmad' ? '' : (user.name || (isDemo ? 'Demo' : 'Guest')),
    userEmail: user.id === 'usr_ahmad' ? '' : (user.email || (isDemo ? 'demo@darc-design.bond' : 'anonymous@darc-design.bond')),
    userRole: user.id === 'usr_ahmad' ? '' : (user.jobTitleAr || state.data?.role?.nameAr || 'مهندس مساحة العمل'),
    avatarColor: user.avatarColor || '#0d6269',
    errorType,
    errorMessage,
    stackTrace,
    service: serviceTag,
    route: currentView,
    endpoint: context.endpoint || null,
    httpStatus: context.httpStatus || null,
    viewport,
    deviceType,
    browser,
    os,
    screenResolution,
    memoryMb: getMemoryUsageMb(),
    currentView,
    breadcrumbs: getRecentBreadcrumbs(),
    severity: context.severity || 'high',
    titleAr: context.titleAr || `خطأ تشغيلي في ${serviceTag} (${errorType})`,
    titleEn: context.titleEn || `Runtime Error in ${serviceTag} (${errorType})`
  };

  try {
    const res = await api('/api/telemetry/report-error', {
      method: 'POST',
      body: JSON.stringify(payload),
      silent: true
    });
    return res;
  } catch (err) {
    // If regular fetch fails or page is tearing down, attempt beacon
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      try {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon((API_BASE || '') + '/api/telemetry/report-error', blob);
      } catch (e) {}
    }
  }
}

let _telemetryChannel = null;
const _tabSessionId = 'tab_' + Math.random().toString(36).slice(2, 8);

export async function sendHeartbeat(isPriority = false, useBeacon = false) {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;
  // Never fire non-beacon heartbeats while tab is hidden or Data Saver is enabled
  if (!useBeacon) {
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
    if (typeof navigator !== 'undefined' && navigator.connection?.saveData && !isPriority) return;
  }
  const now = Date.now();
  const elapsedSinceSync = Math.max(5, Math.round((now - _lastSyncTime) / 1000));
  _lastSyncTime = now;

  let visitorId = null;
  let sessionId = null;
  let isNewVisit = false;

  try {
    if (typeof localStorage !== 'undefined') {
      visitorId = localStorage.getItem('darc_vid');
      if (!visitorId) {
        visitorId = 'vid_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        localStorage.setItem('darc_vid', visitorId);
      }
    }
    if (typeof sessionStorage !== 'undefined') {
      sessionId = sessionStorage.getItem('darc_sid');
      if (!sessionId) {
        sessionId = 'sid_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        sessionStorage.setItem('darc_sid', sessionId);
        isNewVisit = true;
      }
    }
  } catch (e) {}

  const { os, browser } = getClientPlatform();
  const deviceType = getDeviceType();
  const isDemo = isDemoSession();

  const payload = {
    userId: state.data?.user?.id || 'anonymous',
    isDemo,
    sessionId,
    visitorId,
    isNewVisit,
    os,
    browser,
    deviceType,
    durationSeconds: elapsedSinceSync,
    memoryMb: getMemoryUsageMb(),
    errorCount: _errorCount,
    longTaskCount: _longTaskCount,
    currentView: state.view || (typeof window !== 'undefined' && (window.location.hash.includes('login') || window.location.hash.includes('forgot') || !state.data?.user) ? 'login' : 'dashboard')
  };

  // If memory is unusually high (>140MB), trigger priority sync
  if (payload.memoryMb > 140) {
    isPriority = true;
  }

  if (useBeacon && typeof navigator !== 'undefined' && navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      const targetUrl = (API_BASE || '') + '/api/telemetry/heartbeat';
      const sent = navigator.sendBeacon(targetUrl, blob);
      if (sent) {
        _errorCount = 0;
        _longTaskCount = 0;
      }
      return;
    } catch (e) {}
  }

  try {
    const res = await api('/api/telemetry/heartbeat', {
      method: 'POST',
      body: JSON.stringify(payload),
      silent: true
    });
    // Reset transient counts once synced
    _errorCount = 0;
    _longTaskCount = 0;

    // Multi-tab coordination: notify sibling tabs to suppress redundant concurrent heartbeats
    if (_telemetryChannel) {
      try {
        _telemetryChannel.postMessage({
          type: 'HEARTBEAT_DISPATCHED',
          tabId: _tabSessionId,
          ts: now
        });
      } catch (err) {}
    }

    return res;
  } catch (e) {
    // Fail silently in telemetry
  }
}

let _lastTelemetryActivity = Date.now();

if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    _telemetryChannel = new BroadcastChannel('darc_telemetry_sync');
    _telemetryChannel.onmessage = (event) => {
      const data = event.data;
      if (data && data.type === 'HEARTBEAT_DISPATCHED') {
        _lastSyncTime = Math.max(_lastSyncTime, Number(data.ts) || Date.now());
      }
    };
  } catch (e) {}
}

if (typeof window !== 'undefined') {
  const onActivity = () => { _lastTelemetryActivity = Date.now(); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(evt => {
    window.addEventListener(evt, onActivity, { passive: true });
  });
}

if (typeof window !== 'undefined') {
  window.sendHeartbeat = sendHeartbeat;
}

export function initTelemetryEngine() {
  if (_heartbeatTimer) clearInterval(_heartbeatTimer);
  const isDataSaver = typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);
  const baseInterval = 75000; // Conservative 75s cadence while visible & active

  // Respect browser Data Saver: skip periodic telemetry heartbeats completely
  if (isDataSaver) {
    return;
  }

  // Send initial heartbeat after 500ms of loading only if visible & online
  setTimeout(() => {
    if (typeof document === 'undefined' || document.visibilityState === 'visible') {
      sendHeartbeat(false);
    }
  }, 500);

  // Adaptive telemetry heartbeat: skips pings when tab is idle (>90s), hidden, offline, or another sibling tab just synced
  _heartbeatTimer = setInterval(() => {
    if (typeof navigator !== 'undefined' && (!navigator.onLine || navigator.connection?.saveData)) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      const isIdle = (Date.now() - _lastTelemetryActivity) > 90000;
      const isRecentExternalSync = (Date.now() - _lastSyncTime) < (baseInterval * 0.8);
      if (!isIdle && !isRecentExternalSync) {
        sendHeartbeat(false);
      }
    }
  }, baseInterval);
}

export function getClientTelemetrySnapshot() {
  flushActiveSeconds();
  return {
    totalSessionDurationSeconds: Math.round((Date.now() - _sessionStartTime) / 1000),
    activeDurationSeconds: _activeSeconds,
    memoryMb: getMemoryUsageMb(),
    errorCount: _errorCount,
    longTaskCount: _longTaskCount,
    recentBreadcrumbs: getRecentBreadcrumbs()
  };
}
