import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, statusDot, isSafeMediaUrl } from '../../core/utils.js';
import { showToast } from '../../shared/ui.js';
import { getNetworkLatencyDiagnostics, measureApiPing } from '../../core/telemetry.js';
import { isDemoSession, getRealtimeDiagnostics } from '../../core/realtime.js';
import { getPendingMutations } from '../../core/offline.js';

const DIAG_CACHE_KEY = 'darc_diagnostics_cache_v2';
const STALE_TTL_MS = 25000;

let _cachedDiagnostics = null;
let _lastFetchedAt = 0;
let _inFlightPromise = null;
let _selectedUserId = 'all';
let _selectedSeverity = 'all';
let _selectedStatus = 'all';
let _selectedService = 'all';
let _targetIncidentId = null;

if (typeof window !== 'undefined') {
  window.addEventListener('darc:session-cleared', () => {
    _cachedDiagnostics = null;
    _lastFetchedAt = 0;
    _inFlightPromise = null;
    _selectedUserId = 'all';
    _selectedSeverity = 'all';
    _selectedStatus = 'all';
    _selectedService = 'all';
    _targetIncidentId = null;
  });
}

try {
  if (typeof sessionStorage !== 'undefined') {
    const saved = sessionStorage.getItem(DIAG_CACHE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.data && typeof parsed.data === 'object') {
        _cachedDiagnostics = parsed.data;
        _lastFetchedAt = Number(parsed.ts) || 0;
      }
    }
  }
} catch (e) {}

function scrollToTargetIncidentIfPresent({ notifyMissing = false } = {}) {
  const activeTarget = _targetIncidentId || state._targetDiagnosticIncidentId || null;
  if (typeof document === 'undefined' || !activeTarget) return;
  const targetCard = Array.from(document.querySelectorAll('.diag-incident-card[data-incident-id]')).find((card) => {
    if (card.dataset.incidentId === activeTarget) return true;
    const rel = String(card.dataset.relatedIds || '').split(/\s+/).filter(Boolean);
    return rel.includes(activeTarget);
  });
  if (targetCard && typeof targetCard.scrollIntoView === 'function') {
    requestAnimationFrame(() => {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    state._targetDiagnosticIncidentId = null;
  } else if (notifyMissing && _cachedDiagnostics) {
    showToast(
      choose(
        `البلاغ (${activeTarget}) لم يعد ضمن آخر 100 سجل — تم عرض أحدث السجلات المتاحة.`,
        `Incident (${activeTarget}) is no longer in the latest 100 logs — showing recent incidents.`
      ),
      false
    );
    _targetIncidentId = null;
    state._targetDiagnosticIncidentId = null;
  }
}

function patchDiagnosticsDomInPlace({ notifyMissing = false } = {}) {
  if (typeof document === 'undefined') return;
  if (state.view !== 'settings' || state.settingsSection !== 'diagnostics') return;
  const root = document.getElementById('diagnostics-dashboard');
  if (!root) return;
  root.innerHTML = renderDiagnosticsInnerHtml();
  scrollToTargetIncidentIfPresent({ notifyMissing });
}

export function focusDiagnosticIncident(incidentId = null) {
  _targetIncidentId = incidentId || null;
  state._targetDiagnosticIncidentId = incidentId || null;
  _selectedUserId = 'all';
  _selectedSeverity = 'all';
  _selectedStatus = 'all';
  _selectedService = 'all';
  const task = _inFlightPromise || fetchDiagnosticsData(true);
  task.then(() => {
    patchDiagnosticsDomInPlace({ notifyMissing: true });
  });
}

export async function fetchDiagnosticsData(force = false) {
  const isDemo = isDemoSession();
  const now = Date.now();
  const cacheMatchesMode = _cachedDiagnostics && Boolean(_cachedDiagnostics.isDemo) === isDemo;

  // Always refresh live API ping RTT in background when diagnostics is opened or refreshed
  measureApiPing().then((rtt) => {
    if (rtt && typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'diagnostics') {
      const rttEl = document.getElementById('diag-rtt-badge');
      if (rttEl) rttEl.textContent = `(${rtt}ms RTT)`;
    }
  }).catch(() => {});

  if (!force && cacheMatchesMode && (now - _lastFetchedAt) < STALE_TTL_MS) {
    return _cachedDiagnostics;
  }
  if (_inFlightPromise && !force) {
    return _inFlightPromise;
  }

  _inFlightPromise = api('/api/telemetry/incidents', { silent: true })
    .then((res) => {
      if (res && (Array.isArray(res.users) || Array.isArray(res.incidents))) {
        _cachedDiagnostics = { ...res, isDemo: Boolean(res.isDemo ?? isDemo) };
        _lastFetchedAt = Date.now();
        if (!isDemo && !res.isDemo) {
          try {
            if (typeof sessionStorage !== 'undefined') {
              sessionStorage.setItem(DIAG_CACHE_KEY, JSON.stringify({ ts: _lastFetchedAt, data: _cachedDiagnostics }));
            }
          } catch (e) {}
        }
        patchDiagnosticsDomInPlace();
      }
      return _cachedDiagnostics;
    })
    .catch((err) => {
      console.warn('[Diagnostics] Failed to fetch incidents:', err);
      return _cachedDiagnostics;
    })
    .finally(() => {
      _inFlightPromise = null;
    });

  return _inFlightPromise;
}

export function setDiagnosticsUserFilter(userId) {
  _targetIncidentId = null;
  state._targetDiagnosticIncidentId = null;
  _selectedUserId = userId || 'all';
}

export function setDiagnosticsSeverityFilter(sev) {
  _targetIncidentId = null;
  state._targetDiagnosticIncidentId = null;
  _selectedSeverity = sev || 'all';
}

export function setDiagnosticsStatusFilter(status) {
  _targetIncidentId = null;
  state._targetDiagnosticIncidentId = null;
  _selectedStatus = status || 'all';
}

export function setDiagnosticsServiceFilter(service) {
  _targetIncidentId = null;
  state._targetDiagnosticIncidentId = null;
  _selectedService = service || 'all';
}

function getBreadcrumbCategoryClass(cat = '') {
  const c = String(cat).toLowerCase();
  if (c.includes('http') || c.includes('api')) return 'cat-http';
  if (c.includes('nav')) return 'cat-nav';
  if (c.includes('ui') || c.includes('click') || c.includes('drop')) return 'cat-ui';
  if (c.includes('ws') || c.includes('socket') || c.includes('realtime')) return 'cat-ws';
  if (c.includes('err')) return 'cat-err';
  if (c.includes('warn')) return 'cat-warn';
  return 'cat-ui';
}

function getAccurateLatencyMs(realtimeDiag) {
  const wsMs = Number(realtimeDiag?.latencyMs);
  // Guard against stale/bogus WS pong deltas (e.g. 33673ms time-since-sync)
  if (Number.isFinite(wsMs) && wsMs > 0 && wsMs < 3000) {
    return Math.round(wsMs);
  }
  const netDiag = getNetworkLatencyDiagnostics();
  if (netDiag?.rttMs && netDiag.rttMs > 0 && netDiag.rttMs < 10000) {
    return Math.round(netDiag.rttMs);
  }
  return null;
}

function isDemoFixtureIncident(inc) {
  if (!inc) return false;
  if (inc.isDemo === true) return true;
  if (String(inc.id || '').startsWith('inc_darc_')) return true;
  if (String(inc.userId || '').startsWith('usr_demo')) return true;
  if (String(inc.userEmail || '').endsWith('@darc.demo')) return true;
  return false;
}

function formatCountLabel(n, forms) {
  const count = Math.max(0, Number(n) || 0);
  if (state.lang === 'en') {
    return `${count} ${count === 1 ? forms.enOne : forms.enMany}`;
  }
  if (count === 0) return `0 ${forms.arPlural}`;
  if (count === 1) return forms.arOne;
  if (count === 2) return forms.arTwo;
  if (count <= 10) return `${count} ${forms.arPlural}`;
  return `${count} ${forms.arAccusative}`;
}

function formatSeverityPill(severity) {
  const s = String(severity || 'high').toLowerCase();
  if (s === 'critical') return { cls: 'sev-critical', label: choose('حرجة', 'CRITICAL') };
  if (s === 'high') return { cls: 'sev-high', label: choose('مرتفعة', 'HIGH') };
  if (s === 'medium') return { cls: 'sev-medium', label: choose('متوسطة', 'MEDIUM') };
  return { cls: 'sev-low', label: choose('منخفضة', 'LOW') };
}

function computeDisplayInitials(name = '') {
  const cleaned = String(name || '').trim();
  if (!cleaned) return 'US';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

function resolveUserDisplay(userId, fallbackName, fallbackNameEn, fallbackEmail, fallbackColor, fallbackAvatarUrl) {
  const isAnon = !userId || userId === 'anonymous' || userId === 'guest';
  const matched = (!isAnon && Array.isArray(state.data?.users))
    ? state.data.users.find(u => u.id === userId || (fallbackEmail && u.email && u.email.toLowerCase() === String(fallbackEmail).toLowerCase()))
    : null;

  let displayName;
  if (matched) {
    displayName = choose(matched.name || fallbackName || '', matched.nameEn || fallbackNameEn || matched.name || fallbackName || '');
  } else if (isAnon) {
    displayName = choose('زائر غير مسجل', 'Guest Visitor');
  } else {
    displayName = choose(fallbackName || '', fallbackNameEn || fallbackName || '');
  }

  const avatarColor = /^#[0-9a-f]{3,8}$/i.test(fallbackColor || matched?.avatarColor || '')
    ? (fallbackColor || matched?.avatarColor)
    : '#0d6269';
  const rawAvatar = fallbackAvatarUrl || matched?.avatarUrl || '';
  const safeAvatarUrl = (rawAvatar && isSafeMediaUrl(rawAvatar)) ? rawAvatar : '';
  const initials = computeDisplayInitials(displayName);
  return { displayName: displayName || choose('النظام', 'System'), avatarColor, safeAvatarUrl, initials };
}

function renderDiagnosticsInnerHtml() {
  const isDemo = isDemoSession();
  const data = (_cachedDiagnostics && Boolean(_cachedDiagnostics.isDemo) === isDemo) ? _cachedDiagnostics : null;

  // Merge active users: strictly isolate demo vs production accounts
  let users = Array.isArray(data?.users) ? [...data.users] : [];
  if (isDemo) {
    users = users.filter(u => u.userId && String(u.userId).startsWith('usr_demo'));
    if (!users.length && state.data?.users) {
      users = state.data.users.filter(u => u.id && String(u.id).startsWith('usr_demo')).map(u => ({
        userId: u.id,
        name: u.name,
        nameEn: u.nameEn || u.name,
        email: u.email,
        role: u.jobTitleAr || (u.roleId === 'admin' ? 'مدير النظام (عرض تجريبي)' : (u.roleId || 'عضو فريق')),
        avatarColor: u.avatarColor || '#0d6269',
        avatarUrl: u.avatarUrl || '',
        isRealAccount: false,
        status: u.status || 'active',
        totalIncidents: 0,
        activeIncidents: 0,
        resolvedIncidents: 0,
        incidents: []
      }));
    }
  } else {
    users = users.filter(u => !String(u.userId || '').startsWith('usr_demo') && !String(u.email || '').endsWith('@darc.demo'));
    if (!users.length && state.data?.users && state.data.users.length) {
      users = state.data.users.map(u => ({
        userId: u.id,
        name: u.name,
        nameEn: u.nameEn || u.name,
        email: u.email,
        role: u.jobTitleAr || (u.roleId === 'admin' ? 'مدير النظام' : (u.roleId || 'عضو فريق')),
        avatarColor: u.avatarColor || '#0d6269',
        avatarUrl: u.avatarUrl || '',
        isRealAccount: true,
        status: u.status || 'active',
        totalIncidents: 0,
        activeIncidents: 0,
        resolvedIncidents: 0,
        incidents: []
      }));
    }
  }

  let allIncidents = Array.isArray(data?.incidents) ? [...data.incidents] : [];
  if (isDemo) {
    allIncidents = allIncidents.filter(i => i.userId && String(i.userId).startsWith('usr_demo'));
  } else {
    // Production mode NEVER renders demo fixtures
    allIncidents = allIncidents.filter(i => !isDemoFixtureIncident(i));
  }

  // Compute KPI counts directly from filtered allIncidents for strict accuracy
  const activeIncidentsCount = allIncidents.filter(i => i.status !== 'resolved').length;
  const resolvedIncidentsCount = allIncidents.filter(i => i.status === 'resolved').length;
  const totalIncidentsCount = allIncidents.length;

  // Exclude anonymous/system_backend from Monitored Users KPI count
  const realUsersCount = typeof data?.stats?.realUsersMonitored === 'number'
    ? data.stats.realUsersMonitored
    : users.filter(u => u.userId && u.userId !== 'anonymous' && u.userId !== 'system_backend' && u.userId !== 'guest').length;

  // Never default emailConfigured to true before backend confirms
  const emailConfigured = isDemo ? true : Boolean(data?.stats?.emailAlertsConfigured);
  const hasLoadedStats = Boolean(data?.stats);

  const stats = {
    totalIncidents: totalIncidentsCount,
    activeIncidents: activeIncidentsCount,
    resolvedIncidents: resolvedIncidentsCount,
    totalUsersMonitored: realUsersCount,
    alertEmailRecipient: data?.stats?.alertEmailRecipient || (isDemo ? 'demo-alerts@darc.demo' : 'admin@darc-design.bond')
  };

  // Collect distinct services for the service filter
  const availableServices = Array.from(new Set(
    allIncidents.map(i => String(i.service || (i.origin === 'backend_worker' ? 'backend' : 'frontend')).toLowerCase()).filter(Boolean)
  )).sort();

  // Apply active filters
  let incidents = allIncidents;
  if (_selectedUserId !== 'all') {
    incidents = incidents.filter(i => i.userId === _selectedUserId || i.affectedUsers?.includes(_selectedUserId));
  }
  if (_selectedSeverity !== 'all') {
    incidents = incidents.filter(i => String(i.severity || 'high').toLowerCase() === _selectedSeverity);
  }
  if (_selectedStatus !== 'all') {
    incidents = incidents.filter(i => i.status === _selectedStatus);
  }
  if (_selectedService !== 'all') {
    incidents = incidents.filter(i => String(i.service || (i.origin === 'backend_worker' ? 'backend' : 'frontend')).toLowerCase() === _selectedService);
  }

  const selectedUserObj = users.find(u => u.userId === _selectedUserId);
  const selectedUserDisplay = selectedUserObj
    ? resolveUserDisplay(selectedUserObj.userId, selectedUserObj.name, selectedUserObj.nameEn, selectedUserObj.email, selectedUserObj.avatarColor, selectedUserObj.avatarUrl).displayName
    : '';
  const realtimeDiag = typeof getRealtimeDiagnostics === 'function' ? getRealtimeDiagnostics() : { connected: false };
  const accurateLatencyMs = getAccurateLatencyMs(realtimeDiag);
  const pendingMutationsCount = typeof getPendingMutations === 'function' ? getPendingMutations().length : 0;
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  const realtimeStatusLabel = !isOnline
    ? choose('أوفلاين', 'Offline')
    : realtimeDiag.connected
      ? choose('متصل', 'Connected')
      : realtimeDiag.hibernating
        ? choose('خامل', 'Hibernating')
        : choose('متصل (HTTP)', 'API Ready');
  const realtimeStatusColor = !isOnline
    ? 'var(--amber)'
    : realtimeDiag.connected
      ? 'var(--mint-strong)'
      : 'var(--teal)';

  const monitoredUsersSuffix = state.lang === 'en'
    ? (stats.totalUsersMonitored === 1 ? 'User' : 'Users')
    : (stats.totalUsersMonitored === 1 ? 'مستخدم' : (stats.totalUsersMonitored === 2 ? 'مستخدمان' : (stats.totalUsersMonitored <= 10 ? 'مستخدمين' : 'مستخدماً')));

  return `
      ${isDemo ? `
        <div class="diag-banner">
          <span style="color:var(--teal);display:flex;align-items:center;">${icon('settings', 22)}</span>
          <div style="flex:1;">
            <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
              ${choose('بيئة العرض التجريبية — مركز تشخيص محاكاة (Showcase Diagnostics)', 'Demo Showcase Sandbox — Simulated Diagnostics & Logs')}
            </div>
            <div style="color:var(--muted);font-size:11px;line-height:1.4;">
              ${choose('سجلات الأعطال وفحوصات الذاكرة وتقارير التتبع هنا معزولة تماماً لأغراض الاستعراض ولن تسرب أخطاء الإنتاج الحقيقية.', 'These incident logs, memory traces, and breadcrumbs are isolated showcase simulations that never expose real production errors or real accounts.')}
            </div>
          </div>
          <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;">
            ${choose('بيانات محاكاة 100%', '100% Mock Data')}
          </span>
        </div>
      ` : ''}

      <!-- 1. Header & Actions Bar -->
      <div class="panel-head diag-header">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h2 style="margin:0;font-size:18px;font-weight:700;">
              ${choose('مركز تشخيص الأعطال وحوادث المستخدمين', 'Error Diagnostics & User Incident Center')}
            </h2>
            <span class="obs-live-pill">
              ${statusDot('active')} ${choose('تغطية شاملة لكافة الخدمات', 'Full-Site Capture Active')}
            </span>
          </div>
          <p style="margin:6px 0 0;font-size:13px;color:var(--muted);max-width:760px;line-height:1.5;">
            ${choose('نظام مراقبة أداء وتتبع أخطاء متقدم يجمع بين تقارير تتبع الكود (Stack Traces)، بصمة الخطأ، خطوات المستخدم (5D Flight Recorder)، وحالة الشبكة الحقيقية.', 'Enterprise incident intelligence with normalized error fingerprinting, automated runbook diagnoses, 5D flight recorder breadcrumbs, and real-time RTT telemetry.')}
          </p>
        </div>

        <div class="diag-header-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-diagnostic-email" style="color:var(--teal);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${choose('اختبار وصول رسائل التنبيه إلى بريد الإدارة', 'Send test alert email to admin recipient')}">
            ${icon('mail', 13)} ${choose('اختبار بريد التنبيه', 'Test Email Alert')}
          </button>
          ${isDemo ? `
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${choose('محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري', 'Simulate complete runtime error with breadcrumbs and trigger admin email alert')}">
            ${icon('alert', 13)} ${choose('محاكاة حادث', 'Simulate Error')}
          </button>
          ` : ''}
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-diagnostics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${icon('refresh', 13)} ${choose('تحديث السجل', 'Refresh')}
          </button>
        </div>
      </div>

      <!-- 2. Status & Metric Summary Badges -->
      <div class="diag-metrics-grid">
        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('إجمالي الحوادث المسجلة', 'Total Incidents')}</div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);margin:4px 0;font-variant-numeric:tabular-nums;">${stats.totalIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${choose('مجمّعة حسب بصمة الخطأ', 'Fingerprint grouped with stack traces')}</div>
        </div>

        <div class="diag-metric-card ${stats.activeIncidents > 0 ? 'is-active-warning' : ''}">
          <div style="font-size:11px;color:${stats.activeIncidents > 0 ? 'var(--red)' : 'var(--muted)'};font-weight:600;">${choose('حوادث نشطة بحاجة لمتابعة', 'Active / Unresolved')}</div>
          <div style="font-size:22px;font-weight:800;color:${stats.activeIncidents > 0 ? 'var(--red)' : 'var(--teal)'};margin:4px 0;font-variant-numeric:tabular-nums;">${stats.activeIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${stats.activeIncidents > 0 ? `${statusDot('warning')} ${choose('تستدعي تدخل هندسي', 'Requires engineering fix')}` : `${statusDot('healthy')} ${choose('لا توجد حوادث نشطة', 'Zero active incidents')}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('حسابات الفريق المراقبة', 'Monitored Users')}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;font-variant-numeric:tabular-nums;">${stats.totalUsersMonitored} <span style="font-size:13px;font-weight:600;">${monitoredUsersSuffix}</span></div>
          <div style="font-size:11px;color:var(--ink-soft);">${choose('تغطية شاملة لكل جلسة ومصادقة', 'Continuous per-session telemetry')}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('نظام التنبيهات البريدية', 'Email Alert System')}</div>
          <div style="font-size:13px;font-weight:700;color:${!hasLoadedStats && !isDemo ? 'var(--muted)' : (emailConfigured ? 'var(--mint-strong)' : 'var(--red)')};margin:6px 0;display:flex;align-items:center;gap:6px;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;">${isDemo ? icon('flask', 14) : (!hasLoadedStats ? icon('clock', 14) : (emailConfigured ? icon('check', 14) : icon('close', 14)))}</span>
            <span>${isDemo
              ? choose('محاكاة الساندبوكس', 'Sandbox Simulation')
              : (!hasLoadedStats
                ? choose('جاري الفحص...', 'Checking...')
                : (emailConfigured ? choose('مفعّل وتلقائي', 'Active & Auto') : choose('غير مهيّأ على الخادم', 'Not Configured')))}</span>
          </div>
          <div class="diag-metric-email" dir="ltr" title="${esc(stats.alertEmailRecipient)}">${esc(stats.alertEmailRecipient)}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('المزامنة الفورية وزمن الاستجابة', 'Live Sync & API RTT')}</div>
          <div class="diag-sync-row" style="color:${realtimeStatusColor};">
            <span class="column-dot ${isOnline ? 'green' : 'amber'}" style="flex-shrink:0;"></span>
            <span>${realtimeStatusLabel}</span>
            <span id="diag-rtt-badge" style="font-size:11px;color:var(--muted);font-weight:600;font-family:var(--font-mono);" dir="ltr">
              ${accurateLatencyMs ? `(${accurateLatencyMs}ms RTT)` : ''}
            </span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${pendingMutationsCount > 0 ? `<span style="color:var(--amber);font-weight:600;">${pendingMutationsCount} ${choose('معلقة بالإرسال', 'outbox pending')}</span>` : `${statusDot('healthy')} ${choose('قائمة الإرسال خالية ومحدثة', 'Outbox empty & synced')}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${icon('users', 14)}</span> ${choose('حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):', 'User Health & Incidents (Click to Filter):')}
          </h3>
          ${_selectedUserId !== 'all' ? `
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${choose('إلغاء الفلترة وعرض الجميع', 'Clear Filter & Show All')}
            </button>
          ` : ''}
        </div>

        <div class="diag-users-grid">
          <div
            class="diag-user-card user-diag-card ${(_selectedUserId === 'all') ? 'is-active' : ''}"
            data-action="filter-diagnostics-user"
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('globe', 18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${choose('جميع المستخدمين', 'All Users')}</div>
                <div style="font-size:11px;color:var(--muted);">${formatCountLabel(allIncidents.length, { enOne: 'record', enMany: 'records', arOne: 'سجل واحد', arTwo: 'سجلان', arPlural: 'سجلات', arAccusative: 'سجلاً' })}</div>
              </div>
            </div>
          </div>

          ${users.map(u => {
            const isSelected = _selectedUserId === u.userId;
            const hasActive = (u.activeIncidents || 0) > 0;
            const resolved = resolveUserDisplay(u.userId, u.name, u.nameEn, u.email, u.avatarColor, u.avatarUrl);
            return `
              <div
                class="diag-user-card user-diag-card ${isSelected ? 'is-active' : ''}"
                data-action="filter-diagnostics-user"
                data-user-id="${esc(u.userId)}"
                title="${choose('انقر لعرض الحوادث الخاصة بهذا المستخدم فقط', 'Click to view only incidents for this user')}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${resolved.safeAvatarUrl ? 'transparent' : resolved.avatarColor};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;overflow:hidden;border:1px solid rgba(13,98,105,0.18);">
                    ${resolved.safeAvatarUrl
                      ? `<img src="${esc(resolved.safeAvatarUrl)}" alt="${esc(resolved.displayName)}" loading="lazy" decoding="async" data-bg="${esc(resolved.avatarColor)}" data-initials="${esc(resolved.initials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                      : esc(resolved.initials)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${esc(resolved.displayName)}
                      </div>
                      ${u.isRealAccount ? `
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${statusDot('active')} ${choose('مفعل', 'Active')}
                        </span>
                      ` : ''}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(u.email || '')}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${hasActive ? 'urgent' : 'done'}" style="font-size:9px;padding:1px 6px;">
                        ${hasActive ? formatCountLabel(u.activeIncidents, { enOne: 'Active', enMany: 'Active', arOne: 'حادث نشط', arTwo: 'حادثان نشطان', arPlural: 'حوادث نشطة', arAccusative: 'حادثاً نشطاً' }) : choose('مستقر (0 أعطال)', 'Healthy (0 errors)')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 4. Filter Toolbar -->
      <div class="diag-filter-bar">
        <div class="diag-filter-controls">
          <div style="font-size:12px;font-weight:600;color:var(--muted);white-space:nowrap;">${choose('تصفية حسب:', 'Filter by:')}</div>

          <select id="diag-severity-filter" data-action="filter-diagnostics-severity" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${_selectedSeverity === 'all' ? 'selected' : ''}>${choose('جميع مستويات الخطورة', 'All Severities')}</option>
            <option value="critical" ${_selectedSeverity === 'critical' ? 'selected' : ''}>${choose('حرجة (Critical)', 'Critical')}</option>
            <option value="high" ${_selectedSeverity === 'high' ? 'selected' : ''}>${choose('مرتفعة (High)', 'High')}</option>
            <option value="medium" ${_selectedSeverity === 'medium' ? 'selected' : ''}>${choose('متوسطة (Medium)', 'Medium')}</option>
            <option value="low" ${_selectedSeverity === 'low' ? 'selected' : ''}>${choose('منخفضة (Low)', 'Low')}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${_selectedStatus === 'all' ? 'selected' : ''}>${choose('جميع الحالات', 'All Statuses')}</option>
            <option value="active" ${_selectedStatus === 'active' ? 'selected' : ''}>${choose('نشطة قيد المعالجة', 'Active')}</option>
            <option value="resolved" ${_selectedStatus === 'resolved' ? 'selected' : ''}>${choose('تم حلها بنجاح', 'Resolved')}</option>
          </select>

          <select id="diag-service-filter" data-action="filter-diagnostics-service" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${_selectedService === 'all' ? 'selected' : ''}>${choose('جميع الخدمات', 'All Services')}</option>
            ${availableServices.map(svc => `<option value="${esc(svc)}" ${_selectedService === svc ? 'selected' : ''}>${esc(svc)}</option>`).join('')}
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${choose('عرض', 'Showing')} ${formatCountLabel(incidents.length, { enOne: 'incident', enMany: 'incidents', arOne: 'حادث واحد', arTwo: 'حادثان', arPlural: 'حوادث', arAccusative: 'حادثاً' })}
          ${selectedUserDisplay ? ` (${choose('للمستخدم:', 'for user:')} <strong>${esc(selectedUserDisplay)}</strong>)` : ''}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${incidents.length ? incidents.map(inc => {
          const sevNorm = String(inc.severity || 'high').toLowerCase();
          const isCritical = sevNorm === 'critical';
          const isResolved = inc.status === 'resolved';
          const sevPill = formatSeverityPill(sevNorm);
          const occurrencesCount = inc.occurrences || 1;
          const affectedUsersCount = (inc.affectedUsers && inc.affectedUsers.length) || 1;
          const originLabel = inc.origin === 'backend_worker'
            ? choose('الخادم السحابي (Backend)', 'Backend Server')
            : choose('واجهة العميل (Frontend)', 'Frontend Client');
          const serviceTag = inc.service || (inc.origin === 'backend_worker' ? 'backend' : 'frontend');
          const endpointLabel = inc.endpoint || (inc.method && inc.route ? `${inc.method} ${inc.route}` : inc.route || '');
          const incUser = resolveUserDisplay(inc.userId, inc.userName, inc.userNameEn, inc.userEmail, inc.avatarColor, inc.avatarUrl);
          const localizedErrMsg = choose(inc.errorMessage || '', inc.errorMessageEn || inc.errorMessage || '');
          const localizedSolution = choose(
            inc.suggestedSolution || 'تحقق من صحة الكود ومسارات المعالجة.',
            inc.suggestedSolutionEn || inc.suggestedSolution || 'Review code handling and request payload.'
          );
          const stackText = inc.stackTrace && inc.stackTrace !== 'No stack trace provided.'
            ? inc.stackTrace
            : choose('لا يتوفر مسار تتبع (Stack Trace) لهذا الحادث.', 'No stack trace provided.');

          const debugBundleJson = JSON.stringify({
            incidentId: inc.id,
            fingerprint: inc.fingerprint || null,
            service: serviceTag,
            origin: inc.origin || 'frontend_client',
            endpoint: endpointLabel || null,
            httpStatus: inc.httpStatus || null,
            requestId: inc.requestId || null,
            occurrences: occurrencesCount,
            affectedUsersCount,
            timestamp: inc.timestamp,
            user: { id: inc.userId, name: incUser.displayName, email: inc.userEmail, role: inc.userRole },
            client: { device: inc.deviceType, browser: inc.browser, os: inc.os, resolution: inc.screenResolution, viewport: inc.viewport || null, memoryMb: inc.memoryMb, ip: inc.ip, location: `${inc.city || ''}, ${inc.country || ''}` },
            error: { type: inc.errorType, message: localizedErrMsg, stack: inc.stackTrace },
            breadcrumbs: inc.breadcrumbs,
            suggestedFix: localizedSolution
          }, null, 2);

          const activeTargetId = _targetIncidentId || state._targetDiagnosticIncidentId || null;
          const isTargetMatch = Boolean(
            activeTargetId &&
            (inc.id === activeTargetId || (Array.isArray(inc.relatedIds) && inc.relatedIds.includes(activeTargetId)))
          );
          const relatedAttr = Array.isArray(inc.relatedIds) && inc.relatedIds.length ? inc.relatedIds.map(id => esc(id)).join(' ') : esc(inc.id || '');

          return `
            <article id="diag-inc-${esc(inc.id || '')}" data-incident-id="${esc(inc.id || '')}" data-related-ids="${relatedAttr}" class="diag-incident-card ${isCritical ? 'is-critical' : (sevNorm === 'high' ? 'is-warning' : '')}${isTargetMatch ? ' is-target-incident' : ''}"${isTargetMatch ? ' style="box-shadow:0 0 0 2px var(--teal, #0d6269);"' : ''}>
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;flex-shrink:0;color:${isResolved ? '#10b981' : (isCritical ? '#ef4444' : '#f59e0b')};">${isResolved ? icon('success', 22) : (isCritical ? icon('alert', 22) : icon('warning', 22))}</span>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${isResolved ? 'var(--ink)' : (isCritical ? 'var(--red)' : 'var(--amber-strong)')};">
                        ${esc(choose(inc.titleAr || inc.errorType || '', inc.titleEn || inc.errorType || ''))}
                      </h4>
                      <span class="diag-sev-badge ${sevPill.cls}">
                        ${esc(sevPill.label)}
                      </span>
                      <span class="diag-tag-service">${esc(serviceTag)}</span>
                      <span class="diag-tag-origin">${esc(originLabel)}</span>
                      ${inc.httpStatus ? `<span class="diag-tag-http">HTTP ${esc(String(inc.httpStatus))}</span>` : ''}
                      <span class="diag-tag-id">${esc(inc.id || '')}</span>
                      ${occurrencesCount > 1 ? `
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${icon('alert', 11)} ${choose(`تكرر ${occurrencesCount} مرات`, `${occurrencesCount} occurrences`)}
                        </span>
                      ` : ''}
                      ${affectedUsersCount > 1 ? `
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${icon('users', 11)} ${choose(`${affectedUsersCount} مستخدمين`, `${affectedUsersCount} users`)}
                        </span>
                      ` : ''}
                    </div>

                    <!-- User and Geo summary (clean flex gaps, zero dangling dots) -->
                    <div class="diag-meta-list">
                      <span class="diag-meta-item">
                        <span style="width:20px;height:20px;border-radius:50%;background:${incUser.safeAvatarUrl ? 'transparent' : incUser.avatarColor};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;overflow:hidden;flex-shrink:0;">
                          ${incUser.safeAvatarUrl
                            ? `<img src="${esc(incUser.safeAvatarUrl)}" alt="${esc(incUser.displayName)}" loading="lazy" decoding="async" data-bg="${esc(incUser.avatarColor)}" data-initials="${esc(incUser.initials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                            : esc(incUser.initials)}
                        </span>
                        <strong style="color:var(--ink);">${esc(incUser.displayName)}</strong>
                        ${inc.userEmail ? `<span dir="ltr">(${esc(inc.userEmail)})</span>` : ''}
                      </span>
                      ${(inc.city || inc.country || inc.ip) ? `
                        <span class="diag-meta-item">${icon('pin', 12)} <span>${esc([inc.city, inc.country].filter(Boolean).join(', '))}${inc.ip ? ` (${esc(inc.ip)})` : ''}</span></span>
                      ` : ''}
                      <span class="diag-meta-item">${icon('clock', 12)} <span>${inc.timestamp && !isNaN(new Date(inc.timestamp).getTime()) ? new Date(inc.timestamp).toLocaleString(state.lang === 'ar' ? 'ar-AE' : 'en-US') : '—'}</span></span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${!isResolved ? `
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${esc(inc.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${icon('check', 13)} ${choose('تحديد كمعالج', 'Mark Resolved')}
                    </button>
                  ` : `
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${icon('check', 12)} ${choose('تمت المعالجة', 'Resolved')}
                    </span>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${esc(debugBundleJson)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${choose('نسخ كامل التقرير الفني لحل المشكلة فوراً', 'Copy complete technical debug bundle to clipboard')}">
                    ${icon('copy', 13)} ${choose('نسخ التقرير', 'Copy Debug')}
                  </button>
                </div>
              </div>

              <!-- Technical Environment Specs Matrix -->
              <div class="diag-specs-grid" dir="ltr" style="text-align:left;">
                <div><span style="color:var(--muted);">${choose('نظام التشغيل:', 'OS:')}</span> <strong>${esc(inc.os || 'Unknown')}</strong></div>
                <div><span style="color:var(--muted);">${choose('المتصفح:', 'Browser:')}</span> <strong>${esc(inc.browser || 'Unknown')}</strong></div>
                <div><span style="color:var(--muted);">${choose('الجهاز / الشاشة:', 'Device / Viewport:')}</span> <strong>${esc(inc.deviceType || 'Desktop')}${inc.viewport ? ` · ${esc(inc.viewport)}` : (inc.screenResolution ? ` · ${esc(inc.screenResolution)}` : '')}</strong></div>
                <div><span style="color:var(--muted);">${choose('ذاكرة الـ Heap:', 'Memory:')}</span> <strong style="color:${(inc.memoryMb || 0) > 220 ? 'var(--red)' : 'var(--teal)'};">${esc(String(inc.memoryMb ?? 0))} MB</strong></div>
                <div><span style="color:var(--muted);">${choose('المسار / نقطة النهاية:', 'Route / Endpoint:')}</span> <strong style="color:var(--teal);font-family:var(--font-mono);">${esc(endpointLabel || inc.currentView || '#dashboard')}</strong></div>
                ${inc.requestId ? `<div><span style="color:var(--muted);">Request ID:</span> <strong style="font-family:var(--font-mono);">${esc(inc.requestId)}</strong></div>` : ''}
              </div>

              <!-- Error Message & Stack Trace -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('search', 14)}</span> ${choose('الخطأ وموقع الاستثناء البرمجي (Stack Trace):', 'Error Message & Call Stack:')}
                </div>
                <div class="diag-code-box">
                  <div dir="auto" style="color:#ef4444;font-weight:700;margin-bottom:8px;">${esc(localizedErrMsg)}</div>
                  <pre class="diag-stack-pre" dir="ltr">${esc(stackText)}</pre>
                </div>
              </div>

              <!-- User 5D Flight Recorder Timeline -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('footprint', 14)}</span> ${choose('تسلسل خطوات المستخدم قبل الخطأ (5D Flight Recorder):', 'Step-by-Step Flight Recorder Timeline:')}
                </div>
                <div class="diag-timeline">
                  ${(inc.breadcrumbs || []).length ? inc.breadcrumbs.map(b => {
                    const catClass = getBreadcrumbCategoryClass(b.category);
                    return `
                      <div class="diag-timeline-item ${catClass}">
                        <span class="diag-badge-category ${catClass}">[${esc(b.category || 'action')}]</span>
                        <span style="font-family:var(--font-mono);color:var(--muted);font-size:11px;" dir="ltr">[${esc(b.time || '')}]</span>
                        <span dir="auto" style="flex:1;">${esc(b.message || '')}</span>
                      </div>
                    `;
                  }).join('') : `
                    <div style="font-size:12px;color:var(--muted);">${choose('لا توجد خطوات سابقة مسجلة.', 'No prior breadcrumbs recorded.')}</div>
                  `}
                </div>
              </div>

              <!-- Suggested Automated Resolution (Runbook Engine) -->
              <div class="diag-solution-box">
                <div style="font-size:12px;font-weight:700;color:var(--mint-strong);margin-bottom:4px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('bulb', 14)}</span> ${choose('التشخيص التلقائي والحل الهندسي المقترح (Runbook Engine):', 'Automated Diagnosis & Runbook Recommendation:')}
                </div>
                <div dir="auto" style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${esc(localizedSolution)}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${icon('mail', 13)}</span>
                  <span>${choose('حالة بريد التنبيه للإدارة:', 'Admin Alert Email:')}</span>
                  ${isDemo
                    ? `<strong style="color:var(--teal);">${choose('محاكاة الساندبوكس', 'Simulated Sandbox')}</strong>`
                    : (inc.emailAlert?.status === 'delivered'
                        ? `<strong style="color:var(--teal);">${choose('تم التسليم للبريد بنجاح', 'Delivered')}</strong>`
                        : (inc.emailAlert?.status === 'failed'
                            ? `<strong style="color:#dc2626;">${choose('فشل التسليم للبريد', 'Delivery Failed')}${inc.emailAlert?.error ? `: ${esc(inc.emailAlert.error)}` : ''}</strong>`
                            : `<strong style="color:var(--muted);">${choose('مسجل على الخادم (بدون إرسال بريدي)', 'Logged on Server (No Email)')}</strong>`))}
                  <span style="font-family:var(--font-mono);" dir="ltr">(${esc(isDemo ? 'demo-alerts@darc.demo' : (inc.emailAlert?.deliveredTo || stats.alertEmailRecipient))})</span>
                </div>
                <div>
                  ${isResolved ? choose(`معالج بواسطة: ${esc(inc.resolvedBy || 'Admin')}`, `Resolved by: ${esc(inc.resolvedBy || 'Admin')}`) : choose('قيد المتابعة الهندسية', 'Awaiting resolution')}
                </div>
              </div>
            </article>
          `;
        }).join('') : `
          <div style="text-align:center;padding:40px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:12px;">
            <div style="color:var(--teal);margin-bottom:8px;display:flex;justify-content:center;">${icon('celebrate', 36)}</div>
            <h4 style="margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--ink);">${choose('لا توجد أي حوادث مسجلة تطابق التصفية الحالية', 'No Incidents Recorded')}</h4>
            <p style="margin:0;font-size:12px;color:var(--muted);">${choose('جميع خدمات المنصة وأجهزة المستخدمين تعمل باستقرار تام بدون أخطاء.', 'All workspace services and user sessions are operating cleanly with zero errors.')}</p>
          </div>
        `}
      </div>
  `;
}

export function renderDiagnosticsSection() {
  const shouldForce = Boolean(state._forceDiagnosticsRefresh);
  state._forceDiagnosticsRefresh = false;
  if (state._targetDiagnosticIncidentId) {
    _targetIncidentId = state._targetDiagnosticIncidentId;
    _selectedUserId = 'all';
    _selectedSeverity = 'all';
    _selectedStatus = 'all';
    _selectedService = 'all';
  }
  fetchDiagnosticsData(shouldForce).then(() => {
    if (_targetIncidentId) scrollToTargetIncidentIfPresent({ notifyMissing: shouldForce });
  });
  return `
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${renderDiagnosticsInnerHtml()}
    </section>
  `;
}
