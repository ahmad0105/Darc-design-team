import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, statusDot, isSafeMediaUrl } from '../../core/utils.js';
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

if (typeof window !== 'undefined') {
  window.addEventListener('darc:session-cleared', () => {
    _cachedDiagnostics = null;
    _lastFetchedAt = 0;
    _inFlightPromise = null;
    _selectedUserId = 'all';
    _selectedSeverity = 'all';
    _selectedStatus = 'all';
    _selectedService = 'all';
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

function patchDiagnosticsDomInPlace() {
  if (typeof document === 'undefined') return;
  if (state.view !== 'settings' || state.settingsSection !== 'diagnostics') return;
  const root = document.getElementById('diagnostics-dashboard');
  if (!root) return;
  root.innerHTML = renderDiagnosticsInnerHtml();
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
  _selectedUserId = userId || 'all';
}

export function setDiagnosticsSeverityFilter(sev) {
  _selectedSeverity = sev || 'all';
}

export function setDiagnosticsStatusFilter(status) {
  _selectedStatus = status || 'all';
}

export function setDiagnosticsServiceFilter(service) {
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

  const computedActive = allIncidents.filter(i => i.status !== 'resolved').length;
  const computedResolved = allIncidents.filter(i => i.status === 'resolved').length;
  const emailConfigured = isDemo ? true : Boolean(data?.stats?.emailAlertsConfigured ?? true);

  const stats = {
    totalIncidents: data?.stats ? Math.max(0, Number(data.stats.totalIncidents ?? allIncidents.length)) : allIncidents.length,
    activeIncidents: data?.stats ? Math.max(0, Number(data.stats.activeIncidents ?? computedActive)) : computedActive,
    resolvedIncidents: data?.stats ? Math.max(0, Number(data.stats.resolvedIncidents ?? computedResolved)) : computedResolved,
    totalUsersMonitored: users.length || (data?.stats?.totalUsersMonitored ?? 0),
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
    incidents = incidents.filter(i => i.severity === _selectedSeverity);
  }
  if (_selectedStatus !== 'all') {
    incidents = incidents.filter(i => i.status === _selectedStatus);
  }
  if (_selectedService !== 'all') {
    incidents = incidents.filter(i => String(i.service || (i.origin === 'backend_worker' ? 'backend' : 'frontend')).toLowerCase() === _selectedService);
  }

  const selectedUserObj = users.find(u => u.userId === _selectedUserId);
  const realtimeDiag = typeof getRealtimeDiagnostics === 'function' ? getRealtimeDiagnostics() : { connected: false };
  const accurateLatencyMs = getAccurateLatencyMs(realtimeDiag);
  const pendingMutationsCount = typeof getPendingMutations === 'function' ? getPendingMutations().length : 0;
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
  const realtimeStatusLabel = !isOnline
    ? choose('غير متصل (أوفلاين)', 'Offline')
    : realtimeDiag.connected
      ? choose('متصل ومستقر', 'Connected')
      : realtimeDiag.hibernating
        ? choose('في وضع التوفير (خامل)', 'Hibernating')
        : choose('متصل عبر HTTP', 'API Ready');
  const realtimeStatusColor = !isOnline
    ? 'var(--amber)'
    : realtimeDiag.connected
      ? 'var(--mint-strong)'
      : 'var(--teal)';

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
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${choose('محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري', 'Simulate complete runtime error with breadcrumbs and trigger admin email alert')}">
            ${icon('alert', 13)} ${choose('محاكاة حادث', 'Simulate Error')}
          </button>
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
          <div style="font-size:11px;color:var(--ink-soft);">${choose('موثقة بالكامل ببصمات فريدة', 'Fingerprint grouped with stack traces')}</div>
        </div>

        <div class="diag-metric-card ${stats.activeIncidents > 0 ? 'is-active-warning' : ''}">
          <div style="font-size:11px;color:${stats.activeIncidents > 0 ? 'var(--red)' : 'var(--muted)'};font-weight:600;">${choose('حوادث نشطة بحاجة لمتابعة', 'Active / Unresolved')}</div>
          <div style="font-size:22px;font-weight:800;color:${stats.activeIncidents > 0 ? 'var(--red)' : 'var(--teal)'};margin:4px 0;font-variant-numeric:tabular-nums;">${stats.activeIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${stats.activeIncidents > 0 ? `${statusDot('warning')} ${choose('تستدعي تدخل هندسي', 'Requires engineering fix')}` : `${statusDot('healthy')} ${choose('لا توجد حوادث نشطة', 'Zero active incidents')}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('حسابات الفريق المراقبة', 'Monitored Users')}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;font-variant-numeric:tabular-nums;">${stats.totalUsersMonitored} <span style="font-size:13px;font-weight:600;">${choose('مستخدمين', 'Users')}</span></div>
          <div style="font-size:11px;color:var(--ink-soft);">${choose('تغطية شاملة لكل جلسة ومصادقة', 'Continuous per-session telemetry')}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('نظام التنبيهات البريدية', 'Email Alert System')}</div>
          <div style="font-size:13px;font-weight:700;color:${emailConfigured ? 'var(--mint-strong)' : 'var(--red)'};margin:6px 0;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${isDemo ? icon('flask', 14) : (emailConfigured ? icon('check', 14) : icon('close', 14))}</span>
            ${isDemo
              ? choose('محاكاة الساندبوكس', 'Sandbox Simulation')
              : (emailConfigured ? choose('مفعّل ويرسل تلقائياً', 'Active & Auto-Dispatched') : choose('غير مهيّأ على الخادم', 'Not Configured'))}
          </div>
          <div style="font-size:11px;color:var(--muted);font-family:var(--font-mono);overflow:hidden;text-overflow:ellipsis;" dir="ltr">${esc(stats.alertEmailRecipient)}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${choose('المزامنة الفورية وزمن الاستجابة', 'Live Sync & API RTT')}</div>
          <div style="font-size:13px;font-weight:700;color:${realtimeStatusColor};margin:6px 0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="column-dot ${isOnline ? 'green' : 'amber'}"></span>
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
                <div style="font-size:11px;color:var(--muted);">${allIncidents.length} ${choose('حوادث', 'records')}</div>
              </div>
            </div>
          </div>

          ${users.map(u => {
            const isSelected = _selectedUserId === u.userId;
            const hasActive = (u.activeIncidents || 0) > 0;
            const matchedStateUser = (state.data?.users || []).find(su => su.id === u.userId);
            const displayName = choose(u.name || matchedStateUser?.name || '', u.nameEn || matchedStateUser?.nameEn || u.name || '');
            const displayInitials = (displayName || 'US').trim().split(/\s+/).slice(0, 2).map(p => p[0] || '').join('').toUpperCase() || displayName.slice(0, 2).toUpperCase();
            const avatarColor = /^#[0-9a-f]{3,8}$/i.test(u.avatarColor || matchedStateUser?.avatarColor || '') ? (u.avatarColor || matchedStateUser?.avatarColor) : '#0d6269';
            const avatarUrl = u.avatarUrl || matchedStateUser?.avatarUrl || '';
            const safeAvatarUrl = (avatarUrl && isSafeMediaUrl(avatarUrl)) ? avatarUrl : '';
            return `
              <div
                class="diag-user-card user-diag-card ${isSelected ? 'is-active' : ''}"
                data-action="filter-diagnostics-user"
                data-user-id="${esc(u.userId)}"
                title="${choose('انقر لعرض الحوادث الخاصة بهذا المستخدم فقط', 'Click to view only incidents for this user')}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${safeAvatarUrl ? 'transparent' : avatarColor};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;overflow:hidden;border:1px solid rgba(13,98,105,0.18);">
                    ${safeAvatarUrl
                      ? `<img src="${esc(safeAvatarUrl)}" alt="${esc(displayName)}" loading="lazy" decoding="async" data-bg="${esc(avatarColor)}" data-initials="${esc(displayInitials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                      : esc(displayInitials)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${esc(displayName)}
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
                        ${hasActive ? choose(`${u.activeIncidents} حادث نشط`, `${u.activeIncidents} Active`) : choose('مستقر (0 أعطال)', 'Healthy (0 errors)')}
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
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="font-size:12px;font-weight:600;color:var(--muted);">${choose('تصفية حسب:', 'Filter by:')}</div>

          <select id="diag-severity-filter" data-action="filter-diagnostics-severity" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${_selectedSeverity === 'all' ? 'selected' : ''}>${choose('جميع مستويات الخطورة', 'All Severities')}</option>
            <option value="critical" ${_selectedSeverity === 'critical' ? 'selected' : ''}>${choose('حرجة (Critical)', 'Critical')}</option>
            <option value="high" ${_selectedSeverity === 'high' ? 'selected' : ''}>${choose('مرتفعة (High)', 'High')}</option>
            <option value="medium" ${_selectedSeverity === 'medium' ? 'selected' : ''}>${choose('متوسطة (Medium)', 'Medium')}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${_selectedStatus === 'all' ? 'selected' : ''}>${choose('جميع الحالات', 'All Statuses')}</option>
            <option value="active" ${_selectedStatus === 'active' ? 'selected' : ''}>${choose('نشطة قيد المعالجة', 'Active')}</option>
            <option value="resolved" ${_selectedStatus === 'resolved' ? 'selected' : ''}>${choose('تم حلها بنجاح', 'Resolved')}</option>
          </select>

          <select id="diag-service-filter" data-action="filter-diagnostics-service" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${_selectedService === 'all' ? 'selected' : ''}>${choose('جميع الخدمات', 'All Services')}</option>
            ${availableServices.map(svc => `<option value="${esc(svc)}" ${_selectedService === svc ? 'selected' : ''}>${esc(svc)}</option>`).join('')}
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${choose(`عرض ${incidents.length} حادث مسجل`, `Showing ${incidents.length} incidents`)}
          ${selectedUserObj ? ` (${choose('للمستخدم:', 'for user:')} <strong>${esc(selectedUserObj.name)}</strong>)` : ''}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${incidents.length ? incidents.map(inc => {
          const isCritical = inc.severity === 'critical';
          const isResolved = inc.status === 'resolved';
          const occurrencesCount = inc.occurrences || 1;
          const affectedUsersCount = (inc.affectedUsers && inc.affectedUsers.length) || 1;
          const originLabel = inc.origin === 'backend_worker' ? 'Backend Server' : 'Frontend Client';
          const serviceTag = inc.service || (inc.origin === 'backend_worker' ? 'backend' : 'frontend');
          const endpointLabel = inc.endpoint || (inc.method && inc.route ? `${inc.method} ${inc.route}` : inc.route || '');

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
            user: { id: inc.userId, name: inc.userName, email: inc.userEmail, role: inc.userRole },
            client: { device: inc.deviceType, browser: inc.browser, os: inc.os, resolution: inc.screenResolution, viewport: inc.viewport || null, memoryMb: inc.memoryMb, ip: inc.ip, location: `${inc.city || ''}, ${inc.country || ''}` },
            error: { type: inc.errorType, message: inc.errorMessage, stack: inc.stackTrace },
            breadcrumbs: inc.breadcrumbs,
            suggestedFix: inc.suggestedSolution
          }, null, 2);

          return `
            <article class="diag-incident-card ${isCritical ? 'is-critical' : (inc.severity === 'high' ? 'is-warning' : '')}">
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;color:${isResolved ? '#10b981' : (isCritical ? '#ef4444' : '#f59e0b')};">${isResolved ? icon('success', 22) : (isCritical ? icon('alert', 22) : icon('warning', 22))}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${isResolved ? 'var(--ink)' : (isCritical ? 'var(--red)' : 'var(--amber-strong)')};">
                        ${esc(choose(inc.titleAr || inc.errorType || '', inc.titleEn || inc.errorType || ''))}
                      </h4>
                      <span class="status-badge ${isCritical ? 'urgent' : (inc.severity === 'high' ? 'in-review' : 'done')}" style="font-size:10px;">
                        ${esc(String(inc.severity || 'high').toUpperCase())}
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

                    <!-- User and Geo summary -->
                    <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:12px;color:var(--muted);flex-wrap:wrap;">
                      <span style="display:flex;align-items:center;gap:5px;">
                        <span style="width:18px;height:18px;border-radius:50%;background:${/^#[0-9a-f]{3,8}$/i.test(inc.avatarColor || '') ? inc.avatarColor : '#0d6269'};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">
                          ${esc(inc.userName?.slice(0, 2) || 'US')}
                        </span>
                        <strong style="color:var(--ink);">${esc(inc.userName || 'System')}</strong>
                        ${inc.userEmail ? `(${esc(inc.userEmail)})` : ''}
                      </span>
                      ${(inc.city || inc.country || inc.ip) ? `
                        <span>·</span>
                        <span style="display:inline-flex;align-items:center;gap:4px;">${icon('pin', 12)} ${esc([inc.city, inc.country].filter(Boolean).join(', '))}${inc.ip ? ` (${esc(inc.ip)})` : ''}</span>
                      ` : ''}
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${icon('clock', 12)} ${inc.timestamp && !isNaN(new Date(inc.timestamp).getTime()) ? new Date(inc.timestamp).toLocaleString(state.lang === 'ar' ? 'ar-AE' : 'en-US') : '—'}</span>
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
                <div><span style="color:var(--muted);">${choose('ذاكرة الـ Heap:', 'Memory:')}</span> <strong style="color:${(inc.memoryMb || 0) > 130 ? 'var(--red)' : 'var(--teal)'};">${esc(String(inc.memoryMb ?? 0))} MB</strong></div>
                <div><span style="color:var(--muted);">${choose('المسار / نقطة النهاية:', 'Route / Endpoint:')}</span> <strong style="color:var(--teal);font-family:var(--font-mono);">${esc(endpointLabel || inc.currentView || '#dashboard')}</strong></div>
                ${inc.requestId ? `<div><span style="color:var(--muted);">Request ID:</span> <strong style="font-family:var(--font-mono);">${esc(inc.requestId)}</strong></div>` : ''}
              </div>

              <!-- Error Message & Stack Trace -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('search', 14)}</span> ${choose('الخطأ وموقع الاستثناء البرمجي (Stack Trace):', 'Error Message & Call Stack:')}
                </div>
                <div class="diag-code-box">
                  <div style="color:#ef4444;font-weight:700;margin-bottom:8px;">${esc(inc.errorMessage || '')}</div>
                  <pre style="margin:0;color:#94a3b8;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-all;">${esc(inc.stackTrace || '')}</pre>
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
                        <span style="font-family:var(--font-mono);color:var(--muted);font-size:11px;">[${esc(b.time || '')}]</span>
                        <span style="flex:1;">${esc(b.message || '')}</span>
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
                <div style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${esc(inc.suggestedSolution || choose('تحقق من صحة الكود ومسارات المعالجة.', 'Review code handling and request payload.'))}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${icon('mail', 13)}</span>
                  <span>${choose('حالة بريد التنبيه للإدارة:', 'Admin Alert Email:')}</span>
                  <strong style="color:var(--teal);">${isDemo ? choose('محاكاة الساندبوكس', 'Simulated Sandbox') : (inc.emailAlert?.status === 'delivered' ? choose('تم التسليم للبريد بنجاح', 'Delivered') : choose('مسجل على الخادم', 'Logged on Server'))}</strong>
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
  fetchDiagnosticsData(false);
  return `
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${renderDiagnosticsInnerHtml()}
    </section>
  `;
}
