import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { getActiveCalendarSystem, esc, sanitizeForSpreadsheet, choose, icon, statusDot, t, can, isAdmin, avatar, roleName, initials, statusText, formatDateTime, formatReportDate, formatReportTime, getCompanyBranding, exportXLS, PERMISSION_ALIASES, canManageAccountPermissions, dateLabel, canAccessSettingsSection, isSafeMediaUrl } from '../../core/utils.js';
import { showToast, modalShell } from '../../shared/ui.js';
import { isDemoSession } from '../../core/realtime.js';
import { renderAnalyticsSection } from './analytics.js';
import { renderDiagnosticsSection, focusDiagnosticIncident } from './diagnostics.js';
export { focusDiagnosticIncident };
import { renderVaultSection, attachVaultEvents } from './vault.js';
import { teamMetrics } from '../../core/utils.js';
import { getNotificationPermission, isIOSDevice, isStandalonePWA } from '../notifications/notification-manager.js';

const BROWSER_NOTIF_PREF_KEY = 'darc_browser_notifications_enabled';
const CHANNELS_CACHE_KEY = 'darc_notif_channels_cache';

export function isBrowserNotificationsPrefEnabled() {
  try {
    if (typeof localStorage === 'undefined') return true;
    return localStorage.getItem(BROWSER_NOTIF_PREF_KEY) !== 'false';
  } catch (e) {
    return true;
  }
}

export function setBrowserNotificationsPref(enabled) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(BROWSER_NOTIF_PREF_KEY, enabled ? 'true' : 'false');
    }
  } catch (e) {}
}

let _channelsStatusCache = null;
try {
  if (typeof sessionStorage !== 'undefined') {
    const saved = sessionStorage.getItem(CHANNELS_CACHE_KEY);
    if (saved) _channelsStatusCache = JSON.parse(saved);
  }
} catch (e) {}
let _channelsStatusFetchedAt = 0;
let _channelsStatusInFlight = null;

function renderConnectedChannelsMatrixInnerHtml(statusData, isLoading = false) {
  const channels = statusData?.channels || null;
  const defs = [
    {
      key: 'inApp',
      titleAr: 'التنبيهات داخل المنصة',
      titleEn: 'In-App Alerts',
      fallbackConnected: true,
      defaultProviderAr: 'المزامنة اللحظية (Realtime)',
      defaultProviderEn: 'Realtime Engine'
    },
    {
      key: 'whatsapp',
      titleAr: 'تنبيهات واتساب المباشرة',
      titleEn: 'WhatsApp Direct Alerts',
      fallbackConnected: false,
      defaultProviderAr: 'Baileys / Webhook',
      defaultProviderEn: 'Baileys / Webhook'
    },
    {
      key: 'email',
      titleAr: 'بريد الإشعارات السحابي',
      titleEn: 'Email Gateway',
      fallbackConnected: false,
      defaultProviderAr: 'Resend Cloud API',
      defaultProviderEn: 'Resend Cloud API'
    }
  ];

  return defs.map((def) => {
    const ch = channels?.[def.key] || null;
    if (!ch && isLoading) {
      return `
        <div class="channel-status-card is-loading">
          <div class="channel-status-top">
            <span class="channel-status-label">${choose(def.titleAr, def.titleEn)}</span>
            <span class="channel-status-pill is-checking">${choose('جاري الفحص...', 'Checking...')}</span>
          </div>
          <div class="channel-status-reason">${choose(def.defaultProviderAr, def.defaultProviderEn)}</div>
        </div>
      `;
    }
    const isConnected = ch ? Boolean(ch.connected && ch.active) : def.fallbackConnected;
    const statusText = isConnected
      ? choose('متصل ونشط', 'Connected')
      : (ch?.status === 'disabled'
          ? choose('معطّل', 'Disabled')
          : ch?.status === 'unconfigured'
            ? choose('غير مهيّأ', 'Unconfigured')
            : choose('غير متصل', 'Disconnected'));
    const reason = ch
      ? choose(ch.reasonAr || def.defaultProviderAr, ch.reasonEn || def.defaultProviderEn)
      : choose('تعذر التحقق من حالة القناة', 'Unable to verify channel status');

    return `
      <div class="channel-status-card ${isConnected ? 'is-connected' : 'is-disconnected'}">
        <div class="channel-status-top">
          <span class="channel-status-label">${choose(def.titleAr, def.titleEn)}</span>
          <span class="channel-status-pill ${isConnected ? 'is-connected' : 'is-disconnected'}">
            ${isConnected ? icon('check', 12) : icon('close', 12)}
            <span>${esc(statusText)}</span>
          </span>
        </div>
        <div class="channel-status-reason">${esc(reason)}</div>
      </div>
    `;
  }).join('');
}

export async function fetchNotificationChannelsStatus(force = false) {
  const now = Date.now();
  if (!force && _channelsStatusCache && (now - _channelsStatusFetchedAt) < 25000) {
    return _channelsStatusCache;
  }
  if (_channelsStatusInFlight && !force) return _channelsStatusInFlight;
  const channelsEndpoint = force ? '/api/notifications/channels-status?refresh=1' : '/api/notifications/channels-status';
  _channelsStatusInFlight = api(channelsEndpoint, { silent: true })
    .then((res) => {
      if (res && res.channels) {
        const prevSig = _channelsStatusCache ? JSON.stringify(_channelsStatusCache.channels) : '';
        const nextSig = JSON.stringify(res.channels);
        _channelsStatusCache = res;
        _channelsStatusFetchedAt = Date.now();
        try {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(CHANNELS_CACHE_KEY, JSON.stringify(res));
          }
        } catch (e) {}
        if (typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'notifications') {
          const grid = document.getElementById('settings-channels-matrix');
          if (grid && (prevSig !== nextSig || grid.querySelector('.is-checking'))) {
            grid.innerHTML = renderConnectedChannelsMatrixInnerHtml(_channelsStatusCache, false);
          }
        }
      } else if (typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'notifications') {
        const grid = document.getElementById('settings-channels-matrix');
        if (grid && grid.querySelector('.is-checking')) {
          grid.innerHTML = renderConnectedChannelsMatrixInnerHtml(_channelsStatusCache, false);
        }
      }
      return _channelsStatusCache;
    })
    .catch(() => {
      if (typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'notifications') {
        const grid = document.getElementById('settings-channels-matrix');
        if (grid && (!_channelsStatusCache || grid.querySelector('.is-checking'))) {
          grid.innerHTML = renderConnectedChannelsMatrixInnerHtml(_channelsStatusCache, false);
        }
      }
      return _channelsStatusCache;
    })
    .finally(() => {
      _channelsStatusInFlight = null;
    });
  return _channelsStatusInFlight;
}

let _authDevicesCache = null;
let _authDevicesFetchedAt = 0;
let _authDevicesInFlight = null;

if (typeof window !== 'undefined') {
  window.addEventListener('darc:session-cleared', () => {
    _channelsStatusCache = null;
    _channelsStatusFetchedAt = 0;
    _channelsStatusInFlight = null;
    _authDevicesCache = null;
    _authDevicesFetchedAt = 0;
    _authDevicesInFlight = null;
  });
}

function formatAuthMethodLabel(method = '') {
  const m = String(method || '').toLowerCase();
  if (m === 'passkey') return choose('مفتاح مرور (Passkey)', 'Passkey');
  if (m === 'passkey_2fa') return choose('كلمة مرور + Passkey 2FA', 'Password + Passkey 2FA');
  if (m === 'password_reset') return choose('استعادة كلمة المرور', 'Password Reset');
  if (m === 'invite_activate') return choose('تفعيل الدعوة', 'Account Activation');
  return choose('كلمة المرور', 'Password');
}

function renderRecentDevicesListInnerHtml(devicesData, isLoading = false) {
  if (!devicesData && isLoading) {
    return `
      <div class="security-devices-loading">
        <div class="security-device-skeleton"></div>
        <div class="security-device-skeleton"></div>
      </div>
    `;
  }
  const devices = Array.isArray(devicesData?.devices) ? devicesData.devices : [];
  if (!devices.length) {
    return `
      <div class="security-devices-empty">
        ${icon('shield', 22)}
        <div>
          <strong>${choose('لا توجد جلسات أجهزة مسجلة بعد', 'No Recent Login Devices Recorded')}</strong>
          <p>${choose('ستظهر هنا الأجهزة التي تم تسجيل الدخول منها إلى حسابك فور توثيق الجلسة.', 'Verified devices signed into your account will appear here automatically.')}</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="security-devices-list">
      ${devices.map((d) => {
        const type = String(d.deviceType || 'desktop').toLowerCase();
        const devIcon = type === 'mobile' ? 'phone' : (type === 'tablet' ? 'layers' : 'grid');
        const label = d.deviceLabel || `${d.browser || 'Browser'} on ${d.os || 'OS'}`;
        const locationText = d.location || [d.city, d.country].filter(Boolean).join(', ') || choose('موقع غير محدد', 'Unknown location');
        const formattedLastSeen = d.lastSeenAt ? formatDateTime(d.lastSeenAt) : null;
        const lastSeen = (formattedLastSeen && typeof formattedLastSeen === 'object' ? formattedLastSeen.full : formattedLastSeen) || choose('الآن', 'Just now');
        return `
          <div class="security-device-row ${d.isCurrent ? 'is-current' : ''}">
            <div class="security-device-main">
              <div class="security-device-icon ${d.isCurrent ? 'is-current' : ''}">
                ${icon(devIcon, 18)}
              </div>
              <div class="security-device-info">
                <div class="security-device-title-row">
                  <strong class="security-device-name">${esc(label)}</strong>
                  ${d.isCurrent ? `
                    <span class="security-current-badge">
                      ${icon('check', 11)} ${choose('هذا الجهاز الحالي', 'Current Device')}
                    </span>
                  ` : ''}
                  <span class="security-method-badge">${esc(formatAuthMethodLabel(d.authMethod))}</span>
                </div>
                <div class="security-device-meta">
                  <span class="security-device-ip" dir="ltr">${esc(d.maskedIp || '***.***.***.***')}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-loc">${icon('pin', 11)} ${esc(locationText)}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-time">${icon('clock', 11)} ${choose('آخر نشاط:', 'Last active:')} ${esc(lastSeen)}</span>
                </div>
              </div>
            </div>
            <div class="security-device-actions">
              ${d.isCurrent ? `
                <span class="security-active-dot">${statusDot('active')} ${choose('نشط الآن', 'Active now')}</span>
              ` : `
                <button type="button" class="btn btn-ghost btn-sm security-revoke-btn" data-action="revoke-auth-device" data-device-id="${esc(d.id)}" title="${choose('إنهاء جلسة هذا الجهاز', 'Revoke this device session')}">
                  ${icon('logout', 13)} ${choose('إنهاء الجلسة', 'Revoke')}
                </button>
              `}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export async function fetchAuthDevices(force = false) {
  const now = Date.now();
  if (!force && _authDevicesCache && (now - _authDevicesFetchedAt) < 25000) {
    return _authDevicesCache;
  }
  if (_authDevicesInFlight && !force) return _authDevicesInFlight;
  _authDevicesInFlight = api('/api/auth/devices', { silent: true })
    .then((res) => {
      if (res && Array.isArray(res.devices)) {
        const prevSig = _authDevicesCache ? JSON.stringify(_authDevicesCache.devices) : '';
        const nextSig = JSON.stringify(res.devices);
        _authDevicesCache = res;
        _authDevicesFetchedAt = Date.now();
        if (prevSig !== nextSig && typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'security') {
          const box = document.getElementById('security-recent-devices-container');
          if (box) box.innerHTML = renderRecentDevicesListInnerHtml(_authDevicesCache, false);
          const countEl = document.getElementById('security-devices-count');
          if (countEl) countEl.textContent = String(res.devices.length);
        }
      }
      return _authDevicesCache;
    })
    .catch(() => {
      if (typeof document !== 'undefined' && state.view === 'settings' && state.settingsSection === 'security') {
        const box = document.getElementById('security-recent-devices-container');
        if (box && !_authDevicesCache) box.innerHTML = renderRecentDevicesListInnerHtml({ devices: [] }, false);
      }
      return _authDevicesCache;
    })
    .finally(() => {
      _authDevicesInFlight = null;
    });
  return _authDevicesInFlight;
}

export async function revokeAuthDevice(deviceId) {
  if (!deviceId) return;
  await api(`/api/auth/devices/${encodeURIComponent(deviceId)}`, { method: 'DELETE' });
  if (_authDevicesCache && Array.isArray(_authDevicesCache.devices)) {
    _authDevicesCache = {
      ..._authDevicesCache,
      devices: _authDevicesCache.devices.filter((d) => d.id !== deviceId)
    };
  }
  if (typeof document !== 'undefined') {
    const box = document.getElementById('security-recent-devices-container');
    if (box) box.innerHTML = renderRecentDevicesListInnerHtml(_authDevicesCache, false);
    const countEl = document.getElementById('security-devices-count');
    if (countEl && _authDevicesCache?.devices) countEl.textContent = String(_authDevicesCache.devices.length);
  }
}

export function ensureAdminPasskeysLoaded(force = false) {
  if (!isAdmin() || isDemoSession()) return;
  if (!force && (Array.isArray(state._adminPasskeys) || state._adminPasskeysLoading)) return;
  state._adminPasskeysLoading = true;
  api('/api/auth/passkeys', { silent: true })
    .then((pkRes) => {
      state._adminPasskeys = Array.isArray(pkRes?.passkeys) ? pkRes.passkeys : [];
      state._requirePasskey2fa = Boolean(pkRes?.requirePasskey2fa);
    })
    .catch(() => {
      state._adminPasskeys = [];
    })
    .finally(() => {
      state._adminPasskeysLoading = false;
      if (typeof window !== 'undefined' && typeof window.renderView === 'function' && state.view === 'settings' && state.settingsSection === 'security') {
        window.renderView(true);
      }
    });
}

export function renderTeam() {
  if (!isAdmin() && !can('manage_users')) {
    return `<section class="panel"><div class="empty">${icon('alert', 18)}<span>${choose('غير مصرح لك بعرض هذه الصفحة.', 'You are not authorized to view this page.')}</span></div></section>`;
  }
  const currentUserId = state.data?.user?.id;
  let users = (state.data?.users || []).filter((user) => user.status !== 'inactive');

  // Stealth Super Admin & Developer: Ahmad is completely invisible to any other user
  if (currentUserId !== 'usr_ahmad') {
    users = users.filter(u => u.id !== 'usr_ahmad');
  } else {
    // When logged in as Ahmad: sort Ahmad to the very top
    users = [...users].sort((a, b) => (a.id === 'usr_ahmad' ? -1 : b.id === 'usr_ahmad' ? 1 : 0));
  }

  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">${choose('الأشخاص والمسؤوليات', 'PEOPLE & OWNERSHIP')}</p>
        <h1>${t('team')}</h1>
        <p>${choose('كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.', 'Every member has a clear role, responsibility, and next action.')}</p>
      </div>
      <div class="page-actions">
        ${(isAdmin() || can('manage_users')) ? `<button class="btn btn-primary" data-action="new-user">${icon('plus', 15)} ${t('addMember')}</button>` : ''}
      </div>
    </div>
    <div class="team-grid">
      ${users.map((user) => {
    const metrics = teamMetrics(user.id, state.data?.tasks || []);
    const isAhmadUser = user.id === 'usr_ahmad';
    const isCurrentUser = user.id === currentUserId;
    return `
          <article class="member-card ${isCurrentUser ? 'is-current' : ''} ${isAhmadUser ? 'system-developer-card' : ''}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${avatar(user, 'avatar-lg')}
                <div class="member-card-person-copy">
                  <strong>${esc(choose(user.name, user.nameEn || user.name))}</strong>
                  <span>${esc(choose(user.jobTitleAr || (isAhmadUser ? 'المبرمج / مدير النظام' : ''), user.jobTitleEn || user.jobTitleAr || ''))}</span>
                </div>
              </div>
              ${isAhmadUser
        ? `<span class="stealth-dev-badge">${icon('shield', 12)} ${choose('مدير ومطور النظام', 'Super Admin & Dev')}</span>`
        : (canManageAccountPermissions() && user.id !== state.data?.user?.id ? `<button class="member-menu" data-action="open-user" data-user-id="${esc(user.id)}">${icon('more', 15)}</button>` : '')
      }
            </div>
            <div class="member-card-role">
              <span class="status-badge ${user.status === 'active' ? 'done' : 'not_started'}">${esc(roleName(user))}</span>
            </div>
            <div class="member-card-stats">
              <span>${t('progress')} <strong>${metrics.progress}%</strong></span>
              <span>${metrics.tasks} ${t('tasks')}</span>
            </div>
            <div class="member-email">${user.email ? esc(user.email) : t('noEmail')}</div>
          </article>
        `;
  }).join('')}
    </div>
  `;
}

export function renderUserActivityCell(user) {
  const lastActive = user.lastActiveAt || user.customFields?.lastActiveAt;
  const lastLogin = user.lastLoginAt || user.customFields?.lastLoginAt;

  if (!lastActive && !lastLogin) {
    return `<span class="activity-never">${choose('لم يسجل دخول بعد', 'Never logged in')}</span>`;
  }

  const now = Date.now();
  const activeTime = lastActive ? new Date(lastActive).getTime() : 0;
  const isMe = user.id === state.data?.user?.id;
  const diffMinutes = isMe ? 0 : (activeTime && !isNaN(activeTime) ? Math.floor((now - activeTime) / 60000) : 999999);
  const isOnline = diffMinutes >= 0 && diffMinutes <= 5;

  let activityPill = '';
  if (isOnline) {
    activityPill = `<span class="activity-pill online"><span class="activity-dot online"></span> ${choose('نشط الآن', 'Online')}</span>`;
  } else if (diffMinutes < 60) {
    activityPill = `<span class="activity-pill recent"><span class="activity-dot recent"></span> ${choose(`منذ ${diffMinutes} دقيقة`, `${diffMinutes}m ago`)}</span>`;
  } else if (diffMinutes < 24 * 60) {
    const hours = Math.floor(diffMinutes / 60);
    activityPill = `<span class="activity-pill idle"><span class="activity-dot idle"></span> ${choose(`منذ ${hours} ساعة`, `${hours}h ago`)}</span>`;
  } else if (activeTime > 0) {
    activityPill = `<span class="activity-pill idle"><span class="activity-dot idle"></span> ${dateLabel(lastActive, false)}</span>`;
  }

  const loginText = lastLogin ? `<span class="activity-sub" title="${esc(lastLogin)}">${choose('دخول:', 'Login:')} ${dateLabel(lastLogin, true)}</span>` : '';

  return `<div class="activity-wrapper">${activityPill}${loginText}</div>`;
}

function formatAuditTimestamp(isoStr) {
  return formatDateTime(isoStr, { includeSeconds: true });
}

function renderAuditDetails(log) {
  const action = log.action || '';
  const entityType = log.entityType || log.entity_type || '';
  const details = log.details || {};

  let badgeClass = 'badge-neutral';
  let actionLabel = action;
  let entityLabel = entityType;

  if (action === 'login') {
    badgeClass = 'badge-teal';
    actionLabel = choose('تسجيل دخول', 'Sign In');
    entityLabel = choose('جلسة نظام', 'System Session');
  } else if (action === 'create') {
    badgeClass = 'badge-mint';
    actionLabel = choose('إنشاء جديد', 'Created');
  } else if (action === 'update') {
    badgeClass = 'badge-blue';
    actionLabel = choose('تعديل بيانات', 'Updated');
  } else if (action === 'delete') {
    badgeClass = 'badge-red';
    actionLabel = choose('نقل للمهملات', 'Moved to Trash');
  } else if (action === 'status_change') {
    badgeClass = 'badge-amber';
    actionLabel = choose('تغيير حالة', 'Status Changed');
  } else if (action === 'export_report') {
    badgeClass = 'badge-teal';
    actionLabel = choose('تصدير تقرير', 'Exported Report');
  } else if (action === 'restore') {
    badgeClass = 'badge-mint';
    actionLabel = choose('استعادة', 'Restored');
  } else if (action === 'purge') {
    badgeClass = 'badge-danger';
    actionLabel = choose('حذف نهائي', 'Purged');
  } else if (action === 'invite') {
    badgeClass = 'badge-blue';
    actionLabel = choose('دعوة مستخدم', 'Invite Sent');
  }

  if (entityType === 'task') entityLabel = choose('مهمة', 'Task');
  else if (entityType === 'project') entityLabel = choose('مشروع', 'Project');
  else if (entityType === 'document') entityLabel = choose('مستند', 'Document');
  else if (entityType === 'supplier') entityLabel = choose('مورد', 'Supplier');
  else if (entityType === 'supplier_rfq') entityLabel = choose('طلب تسعير', 'Supplier RFQ');
  else if (entityType === 'user') entityLabel = choose('مستخدم', 'User');
  else if (entityType === 'report') entityLabel = choose('تقرير', 'Report');
  else if (entityType === 'role') entityLabel = choose('دور وصلاحيات', 'Role');

  let detailHtml = '—';
  if (details.title || details.name) {
    detailHtml = `<strong>${esc(details.title || details.name)}</strong>`;
  } else if (action === 'status_change' && (details.oldStatus || details.newStatus)) {
    detailHtml = `<span>${esc(statusText(details.oldStatus))} → <strong>${esc(statusText(details.newStatus))}</strong></span>`;
  } else if (log.entityId) {
    detailHtml = `<code style="font-size:11px;color:var(--muted);">${esc(log.entityId)}</code>`;
  }

  return { badgeClass, actionLabel, entityLabel, detailHtml };
}

export function exportAuditLogsXLS(logs = null) {
  if (!isAdmin() && !(can('view_audit_logs') && can('export_reports'))) {
    showToast(choose('ليس لديك صلاحية لتصدير سجل الرقابة.', 'You do not have permission to export audit logs.'), true);
    return;
  }
  const currentLogs = logs || state._lastFilteredAuditLogs || state.data?.auditLogs || [];
  if (!currentLogs.length) {
    showToast(choose('لا توجد عمليات لتصديرها.', 'No logs to export.'), true);
    return;
  }

  const branding = getCompanyBranding();
  const companyName = branding.displayName;
  const logoUrl = branding.logoUrl;
  const currentUser = state.data?.user || {};
  const exporterName = choose(currentUser.name, currentUser.nameEn || currentUser.name) || 'Admin';
  const reportDate = formatReportDate();
  const reportTime = formatReportTime();

  let tableHtml = `
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${logoUrl ? `<img src="${esc(logoUrl)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />` : ''}
          <span style="vertical-align:middle;">${choose('سجل الرقابة والتدقيق الأمني والعمليات — ' + esc(companyName), 'Audit & Security Trail Report — ' + esc(companyName))}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${choose('المؤسسة:', 'Company:')} ${esc(companyName)} | ${choose('المشرف المستخرج:', 'Exported by:')} ${esc(exporterName)} | ${choose('تاريخ التصدير:', 'Export Date:')} ${esc(reportDate)} ${esc(reportTime)}
        </th>
      </tr>
      <tr>
        <th colspan="7" style="background:#f8fafc;color:#64748b;font-size:11px;text-align:center;padding:6px;">
          ${choose('إجمالي العمليات المضمنة في التقرير:', 'Total Events in Report:')} ${currentLogs.length} ${choose('عملية', 'events')}
        </th>
      </tr>
      <tr style="height:10px;"><td colspan="7" style="border:none;"></td></tr>
      <tr class="header" style="background:#134e4a;color:#ffffff;font-weight:bold;font-size:12px;text-align:center;">
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('المعرف', 'ID')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('التاريخ والوقت', 'Date & Time')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('المنفذ / المستخدم', 'Actor')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('الدور الوظيفي', 'Role')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('نوع النشاط', 'Action')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('نوع العنصر', 'Entity')}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${choose('التفاصيل والتغييرات', 'Details / Context')}</th>
      </tr>
  `;

  currentLogs.forEach((log, index) => {
    const author = log.user || (log.userId ? (state.data?.users || []).find(u => u.id === log.userId) : null);
    const authorName = author ? choose(author.name, author.nameEn || author.name) : choose('النظام', 'System');
    const authorRole = author ? roleName(author) : '—';
    const dt = formatAuditTimestamp(log.createdAt);
    const { actionLabel, entityLabel } = renderAuditDetails(log);

    let detailsStr = '';
    if (log.details?.title || log.details?.name) {
      detailsStr = log.details.title || log.details.name;
    } else if (log.action === 'status_change') {
      detailsStr = `${statusText(log.details?.oldStatus)} → ${statusText(log.details?.newStatus)}`;
    } else if (log.details && typeof log.details === 'object') {
      detailsStr = JSON.stringify(log.details);
    } else {
      detailsStr = String(log.details || log.entityId || '—');
    }

    const rowBg = index % 2 === 0 ? '#ffffff' : '#f8fafc';

    tableHtml += `
      <tr style="background:${rowBg};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${esc(sanitizeForSpreadsheet(log.id || '—'))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${esc(sanitizeForSpreadsheet(`${dt.date} ${dt.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${esc(sanitizeForSpreadsheet(authorName))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${esc(sanitizeForSpreadsheet(authorRole))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${esc(sanitizeForSpreadsheet(actionLabel))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${esc(sanitizeForSpreadsheet(entityLabel))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${esc(sanitizeForSpreadsheet(detailsStr))}</td>
      </tr>
    `;
  });

  tableHtml += '</table>';

  const dateStamp = new Date().toISOString().split('T')[0];
  exportXLS(`DARC_Audit_Trail_${dateStamp}`, tableHtml);
  showToast(choose('تم تصدير ملف سجل التدقيق بنجاح.', 'Audit trail exported successfully.'));

  // Log the export action silently in audit trail
  api('/api/audit', {
    method: 'POST',
    body: JSON.stringify({
      action: 'export_report',
      entityType: 'report',
      entityId: `rep_audit_${dateStamp}`,
      details: { reportType: 'Audit_Logs_Excel', count: currentLogs.length }
    })
  }).catch(() => { });
}

export function printAuditReport(logs = null) {
  const currentLogs = logs || state._lastFilteredAuditLogs || state.data?.auditLogs || [];
  if (!currentLogs.length) {
    showToast(choose('لا توجد عمليات لطباعتها.', 'No logs to print.'), true);
    return;
  }

  const company = state.data?.company || {};
  const companyName = choose(company.nameAr || company.name, company.nameEn || company.name) || 'DARC Design Team';
  let printLogoUrl = company.logoUrl || '';
  if (printLogoUrl.startsWith('/') && typeof window !== 'undefined' && window.location?.origin) {
    printLogoUrl = `${window.location.origin}${printLogoUrl}`;
  }
  const currentUser = state.data?.user || {};
  const exporterName = choose(currentUser.name, currentUser.nameEn || currentUser.name) || 'Admin';
  const reportDate = formatReportDate();
  const reportTime = formatReportTime();

  // Statistical KPIs
  const totalEvents = currentLogs.length;
  const createsCount = currentLogs.filter(l => l.action === 'create').length;
  const updatesCount = currentLogs.filter(l => l.action === 'update' || l.action === 'status_change').length;
  const deletesCount = currentLogs.filter(l => l.action === 'delete' || l.action === 'purge' || l.action === 'trash').length;

  let rowsHtml = '';
  currentLogs.forEach((log, index) => {
    const author = log.user || (log.userId ? (state.data?.users || []).find(u => u.id === log.userId) : null);
    const authorName = author ? choose(author.name, author.nameEn || author.name) : choose('النظام', 'System');
    const authorRole = author ? roleName(author) : '—';
    const dt = formatAuditTimestamp(log.createdAt);
    const { actionLabel, entityLabel } = renderAuditDetails(log);

    let detailsStr = '';
    if (log.details?.title || log.details?.name) {
      detailsStr = log.details.title || log.details.name;
    } else if (log.action === 'status_change') {
      detailsStr = `${statusText(log.details?.oldStatus)} → ${statusText(log.details?.newStatus)}`;
    } else if (log.details && typeof log.details === 'object') {
      detailsStr = JSON.stringify(log.details);
    } else {
      detailsStr = String(log.details || log.entityId || '—');
    }

    rowsHtml += `
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${esc(log.id || String(index + 1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${esc(dt.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${esc(dt.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${esc(authorName)}</div>
          <div style="font-size:10px;color:#64748b;">${esc(authorRole)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${esc(actionLabel)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${esc(entityLabel)}</td>
        <td style="font-size:11px;color:#334155;">${esc(detailsStr)}</td>
      </tr>
    `;
  });


  const printHtml = `
    <!DOCTYPE html>
    <html lang="${state.lang}" dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">
    <head>
      <meta charset="utf-8" />
      <title>DARC Audit & Security Report - ${new Date().toISOString().split('T')[0]}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        * { box-sizing: border-box; }
        body {
          font-family: 'Cairo', system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 24px;
          color: #0f172a;
          background: #ffffff;
          font-size: 11px;
          line-height: 1.4;
        }
        .report-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #0d6269;
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .brand-title {
          font-size: 20px;
          font-weight: 800;
          color: #0d6269;
          margin: 0;
        }
        .report-subtitle {
          font-size: 12px;
          color: #475569;
          margin-top: 4px;
        }
        .report-meta-box {
          text-align: ${state.lang === 'ar' ? 'left' : 'right'};
          font-size: 11px;
          color: #334155;
        }
        .kpi-row {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
        }
        .kpi-card {
          flex: 1;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          border-radius: 8px;
          padding: 8px 12px;
          text-align: center;
        }
        .kpi-val {
          font-size: 18px;
          font-weight: 800;
          color: #0d6269;
        }
        .kpi-label {
          font-size: 10px;
          color: #64748b;
          margin-top: 2px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 24px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 7px 9px;
          text-align: ${state.lang === 'ar' ? 'right' : 'left'};
          vertical-align: middle;
        }
        th {
          background: #0d6269;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          text-align: center;
        }
        tr:nth-child(even) {
          background: #f8fafc;
        }
        .print-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          background: #e2e8f0;
          color: #1e293b;
        }
        .signature-section {
          margin-top: 32px;
          display: flex;
          justify-content: space-between;
          gap: 30px;
          page-break-inside: avoid;
        }
        .signature-box {
          flex: 1;
          border-top: 1px dashed #94a3b8;
          padding-top: 8px;
          text-align: center;
          font-size: 11px;
          color: #475569;
        }
        .no-print-bar {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 16px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .btn-print {
          background: #0d6269;
          color: #ffffff;
          border: none;
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          font-family: inherit;
        }
        @media print {
          .no-print-bar { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <div>
          <strong>${choose('معاينة التقرير الرقابي الرسمي جاهزة للطباعة / التصدير PDF', 'Official Executive Audit Report Ready for Print / Save as PDF')}</strong>
          <span style="display:block;font-size:11px;color:#64748b;">${choose('يمكنك الضغط على زر الطباعة أدناه واختيار "Save as PDF" لتخزين الملف كـ PDF رسمي.', 'Click the button below and choose "Save as PDF" in your browser.')}</span>
        </div>
        <button type="button" class="btn-print" id="audit-iframe-inner-print-btn">${choose('طباعة / حفظ كـ PDF', 'Print / Save as PDF')}</button>
      </div>

      <header class="report-header">
        <div>
          ${printLogoUrl ? `<img src="${esc(printLogoUrl)}" alt="Logo" style="height:44px;object-fit:contain;margin-bottom:6px;display:block;" />` : ''}
          <h1 class="brand-title">${esc(companyName)}</h1>
          <div class="report-subtitle">${choose('تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية', 'Official Security Audit & Governance Operations Trail')}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${choose('المشرف المستخرج:', 'Generated By:')}</strong> ${esc(exporterName)}</div>
          <div><strong>${choose('تاريخ التقرير:', 'Report Date:')}</strong> ${esc(reportDate)} - ${esc(reportTime)}</div>
          <div><strong>${choose('حالة النظام:', 'System Status:')}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${totalEvents}</div>
          <div class="kpi-label">${choose('إجمالي العمليات', 'Total Events')}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#059669;">${createsCount}</div>
          <div class="kpi-label">${choose('عمليات إنشاء', 'Create Operations')}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#2563eb;">${updatesCount}</div>
          <div class="kpi-label">${choose('عمليات تعديل وحالة', 'Updates & State Changes')}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#dc2626;">${deletesCount}</div>
          <div class="kpi-label">${choose('عمليات حذف وحركة سلة', 'Deletions & Trash Moves')}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:50px;">#</th>
            <th style="width:130px;">${choose('التاريخ والوقت', 'Timestamp')}</th>
            <th style="width:160px;">${choose('المستخدم / المنفذ', 'Actor')}</th>
            <th style="width:90px;">${choose('نوع النشاط', 'Action')}</th>
            <th style="width:90px;">${choose('نوع العنصر', 'Entity')}</th>
            <th>${choose('التفاصيل والتغييرات', 'Details & Context')}</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <footer class="signature-section">
        <div class="signature-box">
          <strong>${choose('إعداد وتصدير التقرير', 'Prepared By')}</strong><br /><br />
          <span>${esc(exporterName)}</span>
        </div>
        <div class="signature-box">
          <strong>${choose('مسؤول الجودة والامتثال الأمني', 'Security & Compliance Lead')}</strong><br /><br />
          <span>..............................................</span>
        </div>
        <div class="signature-box">
          <strong>${choose('الاعتماد الإداري العام', 'General Management Approval')}</strong><br /><br />
          <span>..............................................</span>
        </div>
      </footer>
    </body>
    </html>
  `;

  let overlay = document.getElementById('audit-report-preview-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'audit-report-preview-modal';
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0, 0, 0, 0.7)';
    overlay.style.backdropFilter = 'blur(4px)';
    overlay.style.zIndex = '999999';
    overlay.style.display = 'none';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.padding = '15px';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${choose('معاينة التقرير الرقابي الرسمي (Audit Trail PDF Preview)', 'Official Audit Trail Report (PDF Preview)')}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-audit-iframe" style="display:flex;align-items:center;gap:6px;">
            ${icon('printer', 14)} ${choose('طباعة / حفظ كـ PDF', 'Print / Save as PDF')}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-audit-print-modal">${icon('close', 14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="audit-print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${esc(printHtml)}"></iframe>
      </div>
    </div>
  `;
  overlay.style.display = 'flex';

  let handleEsc;
  const closePrintModal = () => {
    overlay.style.display = 'none';
    overlay.innerHTML = '';
    window.removeEventListener('keydown', handleEsc);
  };

  handleEsc = (e) => {
    if (e.key === 'Escape') closePrintModal();
  };

  window.addEventListener('keydown', handleEsc);
  document.getElementById('btn-close-audit-print-modal')?.addEventListener('click', closePrintModal);

  document.getElementById('btn-print-audit-iframe')?.addEventListener('click', () => {
    const iframe = document.getElementById('audit-print-preview-iframe');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }
  });

  const auditIframe = document.getElementById('audit-print-preview-iframe');
  auditIframe?.addEventListener('load', () => {
    try {
      const innerBtn = auditIframe.contentDocument?.getElementById('audit-iframe-inner-print-btn');
      innerBtn?.addEventListener('click', () => {
        auditIframe.contentWindow?.focus();
        auditIframe.contentWindow?.print();
      });
    } catch (_) {}
  });

  // Log report print action in audit trail
  api('/api/audit', {
    method: 'POST',
    body: JSON.stringify({
      action: 'export_report',
      entityType: 'report',
      entityId: `rep_audit_print_${Date.now()}`,
      details: { reportType: 'Audit_Logs_Print_PDF', count: currentLogs.length }
    })
  }).catch(() => { });
}

export async function fetchFullAuditHistory() {
  try {
    showToast(choose('جاري تحميل سجل التدقيق التاريخي الكامل...', 'Loading complete audit history...'));
    const res = await api('/api/audit?limit=1000');
    if (res && res.logs) {
      state.data.auditLogs = res.logs;
      state.auditFullHistoryLoaded = true;
      renderView();
      showToast(choose(`تم جلب ${res.logs.length} عملية بنجاح.`, `Loaded ${res.logs.length} audit logs.`));
    }
  } catch (err) {
    showToast(err.message || choose('فشل جلب السجل التاريخي.', 'Failed to fetch audit history.'), true);
  }
}

export { canAccessSettingsSection };

export function renderSettings() {
  const currentUserId = state.data?.user?.id;
  const userIsAdmin = isAdmin();
  const canAccessCompany = canAccessSettingsSection('company');
  const canAccessWhatsApp = canAccessSettingsSection('whatsapp');
  const canAccessRoles = canAccessSettingsSection('roles');
  const canAccessAccounts = canAccessSettingsSection('accounts');
  const canAccessTrash = canAccessSettingsSection('trash');
  const canAccessAudit = canAccessSettingsSection('audit');
  const canAccessAnalytics = canAccessSettingsSection('analytics');
  const canAccessDiagnostics = canAccessSettingsSection('diagnostics');
  const canAccessVault = canAccessSettingsSection('vault');

  // Granular settings tabs strictly gated by permissions
  const sections = [
    ['profile', choose('الملف الشخصي', 'Profile')],
    ['notifications', choose('الإشعارات والتنبيهات', 'Notifications & Alerts')],
    ...(canAccessCompany ? [['company', t('company')]] : []),
    ...(canAccessWhatsApp ? [['whatsapp', choose('تنبيهات واتساب', 'WhatsApp Alerts')]] : []),
    ...(canAccessRoles ? [['roles', t('roles')]] : []),
    ...(canAccessAccounts ? [['accounts', t('accounts')]] : []),
    ['security', choose('الأمان', 'Security')],
    ...(canAccessTrash ? [['trash', choose('سلة المهملات', 'Trash')]] : []),
    ...(canAccessAudit ? [['audit', t('audit')]] : []),
    ...(canAccessAnalytics ? [['analytics', choose('المراقبة والزيارات والأداء', 'Observability & Analytics')]] : []),
    ...(canAccessDiagnostics ? [['diagnostics', choose('تشخيص الأعطال والمستخدمين', 'Error Logs & User Diagnostics')]] : []),
    ...(canAccessVault ? [['vault', choose('مركز النسخ والتعافي من الكوارث', 'Disaster Recovery & Vault')]] : [])
  ];

  if (!sections.some(([k]) => k === state.settingsSection)) {
    state.settingsSection = sections[0]?.[0] || 'profile';
  }

  const currentUser = state.data?.user || {};
  let content = '';

  // PROFILE SECTION (All users)
  if (state.settingsSection === 'profile') {
    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${choose('الملف الشخصي', 'Profile')}</h2>
            <p>${choose('إدارة صورتك الشخصية وبيانات حسابك في النظام.', 'Manage your profile picture and account information.')}</p>
          </div>
        </div>

        <div class="profile-avatar-card">
          <label for="user-avatar-file-input" class="avatar-upload-trigger" id="profile-avatar-preview" role="button" tabindex="0" title="${choose('انقر لرفع صورة شخصية جديدة', 'Click to upload a new profile picture')}">
            <div class="avatar-upload-circle">
              ${isSafeMediaUrl(currentUser.avatarUrl)
        ? `<img src="${esc(currentUser.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" data-img-fallback="sibling" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test(currentUser.avatarColor || '') ? currentUser.avatarColor : '#0d6269'};">${esc(initials(currentUser))}</div>`
        : `<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test(currentUser.avatarColor || '') ? currentUser.avatarColor : '#0d6269'};">${esc(initials(currentUser))}</div>`
      }
              <div class="avatar-upload-overlay">
                ${icon('upload', 18)}
                <span>${choose('تغيير', 'Change')}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${esc(choose(currentUser.name, currentUser.nameEn || currentUser.name))}</h3>
            <p class="profile-user-role" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;"><span>${esc(choose(currentUser.jobTitleAr || '', currentUser.jobTitleEn || currentUser.jobTitleAr || ''))}</span><span class="status-badge done">${esc(roleName(currentUser))}</span></p>
            <div class="profile-upload-actions">
              <input type="file" id="user-avatar-file-input" accept="image/jpeg,image/png,image/webp" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="user-avatar-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${icon('upload', 14)} ${choose('رفع صورة جديدة', 'Upload new avatar')}
              </label>
              <span class="upload-hint">${choose('يدعم JPG, PNG, WebP (حد أقصى 2MB)', 'Supports JPG, PNG, WebP (Max 2MB)')}</span>
            </div>
          </div>
        </div>

        <form data-action="update-profile">
          <div class="form-grid">
            <div class="field">
              <label>${t('nameAr')}</label>
              <input name="name" value="${esc(currentUser.name || '')}" required />
            </div>
            <div class="field">
              <label>${t('nameEn')}</label>
              <input name="nameEn" value="${esc(currentUser.nameEn || '')}" />
            </div>
            <div class="field full">
              <label>${t('jobTitle')}</label>
              <input name="jobTitleAr" value="${esc(currentUser.jobTitleAr || '')}" />
            </div>
            <div class="field full">
              <label>${t('email')}</label>
              <input value="${esc(currentUser.email || '')}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${choose('رقم الواتساب للتنبيهات الفردية', 'WhatsApp Phone for Alerts')}</label>
              <input type="tel" name="phone" dir="ltr" value="${esc(currentUser.phone || currentUser.customFields?.phone || '')}" placeholder="${choose('مثال: +966501234567', 'e.g. +966501234567')}" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${choose('أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.', 'Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.')}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${choose('نظام التقويم المفضل في المنصة', 'Preferred Calendar System')}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${getActiveCalendarSystem() === 'gregorian' ? 'selected' : ''}>${choose('التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة', 'Gregorian Calendar — Day / Month / Year')}</option>
                <option value="hijri" ${getActiveCalendarSystem() === 'hijri' ? 'selected' : ''}>${choose('التقويم الهجري (أم القرى) — اليوم / الشهر / السنة', 'Hijri Calendar (Umm al-Qura) — Day / Month / Year')}</option>
              </select>
              <small class="field-hint">${choose('يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.', 'Sets the date format across audit logs, tables, and project analytics in your account.')}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${t('save')}</button>
          </div>
        </form>
      </section>
    `;
  }

  // COMPANY SECTION (Admin or manage_settings)
  if (state.settingsSection === 'company' && (userIsAdmin || can('manage_settings'))) {
    const comp = state.data?.company || {};
    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${t('company')}</h2>
            <p>${choose('هوية مساحة العمل وشعار الشركة واللغة الافتراضية.', 'Workspace identity, company logo, and default language.')}</p>
          </div>
        </div>
        
        <div class="company-preview">
          <label for="company-logo-file-input" class="logo-upload-trigger" id="company-logo-preview" role="button" tabindex="0" title="${choose('انقر لرفع وتعديل شعار الشركة', 'Click to upload and change company logo')}">
            <div class="logo-upload-box">
              ${isSafeMediaUrl(comp.logoUrl)
        ? `<img src="${esc(comp.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" data-img-fallback="sibling" /><span class="brand-mark" style="display:none;">${icon('building', 24)}</span>`
        : `<span class="brand-mark">${icon('building', 24)}</span>`
      }
              <div class="logo-upload-overlay">
                ${icon('upload', 16)}
                <span>${choose('تعديل', 'Edit')}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${esc(comp.name || 'DARC Design Team')}</strong>
            <span class="company-sub">${choose('العربية افتراضيًا · دعم الإنجليزية · توقيت الرياض', 'Arabic default · English support · Riyadh timezone')}</span>
            <div class="company-upload-actions">
              <input type="file" id="company-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="company-logo-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${icon('upload', 14)} ${choose('رفع وتعديل الشعار', 'Upload & Change Logo')}
              </label>
              <span class="upload-hint">${choose('يدعم PNG, SVG, JPG (حد أقصى 2MB)', 'Supports PNG, SVG, JPG (Max 2MB)')}</span>
            </div>
          </div>
        </div>

        <form data-action="update-company" class="company-form">
          <div class="form-grid">
            <div class="field">
              <label for="company-name-ar">${t('nameAr')}</label>
              <input id="company-name-ar" name="nameAr" value="${esc(comp.nameAr || '')}" required />
            </div>
            <div class="field">
              <label for="company-name-en">${t('nameEn')}</label>
              <input id="company-name-en" name="nameEn" value="${esc(comp.nameEn || '')}" />
            </div>
            <div class="field full">
              <label for="company-email-status">${t('emailStatus')}</label>
              <input id="company-email-status" value="${esc(state.data?.emailConfigured ? t('emailConfigured') : t('emailNotConfigured'))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${t('save')}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${icon('info', 16)}<span>${t('emailInfo')}</span></div>
      </section>
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${choose('نموذج الإنجاز', 'Progress model')}</h2>
            <p>${t('weightedExplanation')}</p>
          </div>
        </div>
        <div class="report-stat-list">
          <div class="report-stat"><span>${t('weightedProgress')}</span><strong style="color:var(--teal)">100%</strong></div>
          <div class="report-stat"><span>${t('simpleProgress')}</span><strong style="color:var(--ink-soft)">—</strong></div>
        </div>
      </section>
    `;
  }

  // SECURITY SECTION (All users)
  if (state.settingsSection === 'security') {
    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${choose('الأمان', 'Security')}</h2>
            <p>${choose('تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.', 'Change your password or sign out from all devices.')}</p>
          </div>
        </div>
        ${(() => { ensureAdminPasskeysLoaded(); fetchAuthDevices(false); return ''; })()}
        <form data-action="change-password">
          <div class="form-grid" style="margin-top:18px">
            <div class="field"><label>${choose('كلمة المرور الحالية', 'Current password')}</label><input type="password" name="oldPassword" autocomplete="current-password" required /></div>
            <div class="field"><label>${choose('كلمة المرور الجديدة', 'New password')}</label><input type="password" name="newPassword" minlength="10" autocomplete="new-password" required /></div>
          </div>
          <div class="form-actions" style="margin-top:20px"><button type="submit" class="btn btn-primary">${t('save')}</button></div>
        </form>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        <div class="security-devices-panel">
          <div class="security-devices-head">
            <div>
              <h3 class="security-devices-title">
                ${icon('shield', 16)}
                <span>${choose('الأجهزة النشطة وتسجيلات الدخول الأخيرة', 'Recent Devices & Active Sessions')}</span>
                <span class="security-devices-count" id="security-devices-count">${Array.isArray(_authDevicesCache?.devices) ? _authDevicesCache.devices.length : 0}</span>
              </h3>
              <p class="security-devices-sub">
                ${choose('الأجهزة التي سجّلت الدخول فعلياً إلى حسابك، مع المتصفح ونظام التشغيل والموقع التقريبي.', 'Verified devices that signed into your account, with OS, browser, masked IP, and last activity.')}
              </p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="refresh-auth-devices">
              ${icon('refresh', 13)} ${choose('تحديث الأجهزة', 'Refresh')}
            </button>
          </div>
          <div id="security-recent-devices-container">
            ${renderRecentDevicesListInnerHtml(_authDevicesCache, !_authDevicesCache)}
          </div>
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        ${isAdmin() && !isDemoSession() ? `
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:15px;margin:0 0 4px;display:flex;align-items:center;gap:6px;">
                ${icon('lock', 16)}
                <span>${choose('مفاتيح المرور (Apple Passkeys / Touch ID)', 'Apple Passkeys / Biometric Auth')}</span>
              </h3>
              <p style="color:var(--muted);font-size:12px;margin:0;">
                ${choose('تسجيل دخول فوري أو تحقق ثنائي (2FA) لحسابك الإداري عبر Face ID / Touch ID / iCloud Keychain.', 'Passwordless sign-in or 2FA for your admin account via Face ID / Touch ID / iCloud Keychain.')}
              </p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="register-admin-passkey">
              ${icon('plus', 14)} ${choose('إضافة Apple Passkey', 'Add Apple Passkey')}
            </button>
          </div>
          ${Array.isArray(state._adminPasskeys) ? (
            state._adminPasskeys.length > 0 ? `
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${state._adminPasskeys.map((pk) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);">
                    <div>
                      <div style="font-weight:700;font-size:13px;color:var(--ink);">${esc(pk.name || 'Apple Passkey')}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">
                        ${choose('أُضيف:', 'Added:')} ${pk.createdAt ? dateLabel(pk.createdAt) : '-'}
                        ${pk.lastUsedAt ? ` · ${choose('آخر استخدام:', 'Last used:')} ${dateLabel(pk.lastUsedAt)}` : ''}
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red);" data-action="delete-admin-passkey" data-cred-id="${esc(pk.id)}">
                      ${icon('trash', 14)} ${choose('حذف', 'Remove')}
                    </button>
                  </div>
                `).join('')}
              </div>
              <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);cursor:pointer;font-size:12px;">
                <input type="checkbox" data-action="toggle-passkey-2fa" ${state._requirePasskey2fa ? 'checked' : ''} style="accent-color:var(--teal);width:16px;height:16px;" />
                <span><strong>${choose('إلزام التحقق عبر Passkey عند الدخول بكلمة المرور (2FA) — مع بقاء الدخول المباشر بالبصمة متاحاً', 'Require Apple Passkey 2FA on password sign-in (direct Passkey sign-in remains enabled)')}</strong></span>
              </label>
            ` : `<p style="font-size:12px;color:var(--muted);margin:0;">${choose('لا توجد مفاتيح مرور مسجلة بعد. اضغط "إضافة Apple Passkey" لتسجيل جهازك.', 'No passkeys registered yet. Click "Add Apple Passkey" to enroll this device.')}</p>`
          ) : `<p style="font-size:12px;color:var(--muted);margin:0;">${choose('جاري تحميل مفاتيح المرور...', 'Loading passkeys...')}</p>`}
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">` : ''}
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <div>
            <h3 style="font-size:14px;margin:0 0 4px">${choose('تسجيل الخروج من كل الأجهزة', 'Sign out of all devices')}</h3>
            <p style="color:var(--muted);font-size:12px;margin:0;">${choose('إنهاء كافة الجلسات النشطة على كل المتصفحات.', 'End all active sessions on all browsers.')}</p>
          </div>
          <button class="btn btn-danger btn-sm" data-action="logout-all">${choose('تسجيل خروج للكل', 'Sign out all')}</button>
        </div>
      </section>
    `;
  }

  // NOTIFICATIONS SECTION (All users)
  if (state.settingsSection === 'notifications') {
    setTimeout(() => { fetchNotificationChannelsStatus(false); }, 0);
    const perm = getNotificationPermission();
    const isIOSNonPwa = isIOSDevice() && !isStandalonePWA();
    const isGranted = perm === 'granted';
    const isDenied = perm === 'denied';
    const localPrefOn = isBrowserNotificationsPrefEnabled();
    const isToggleChecked = !isIOSNonPwa && isGranted && localPrefOn;

    const browserStatusSubtitle = isIOSNonPwa
      ? choose('مدعومة عبر إضافة التطبيق للشاشة الرئيسية (PWA)', 'Supported via Add to Home Screen (PWA)')
      : isDenied
        ? choose('محظورة من إعدادات المتصفح — اسمح بها من أيقونة القفل بشريط العنوان', 'Blocked in browser settings — allow via the lock icon in your address bar')
        : isToggleChecked
          ? choose('مفعّلة وتستقبل التنبيهات الفورية على هذا المتصفح', 'Active and receiving alerts on this browser')
          : isGranted
            ? choose('متوقفة مؤقتاً على هذا الجهاز — فعّل المفتاح لاستئناف التنبيهات', 'Paused on this device — turn on the switch to resume alerts')
            : choose('متوقفة — فعّل المفتاح لطلب صلاحية إشعارات المتصفح', 'Off — toggle on to enable browser notifications');

    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${choose('الإشعارات والتنبيهات', 'Notifications & Alerts')}</h2>
            <p>${choose('تخصيص قنوات وصول التنبيهات الفورية وإشعارات المتصفح لسطح المكتب والهواتف الذكية.', 'Configure real-time notification channels and alerts for desktop and mobile.')}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="send-test-notification">
            ${icon('bell', 14)} ${choose('إرسال إشعار تجريبي فوري', 'Send Test Notification')}
          </button>
        </div>

        <div class="settings-notif-stack">
          <!-- 1. Browser Web Notifications Card with Interactive Toggle Switch -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon ${isToggleChecked ? 'teal' : isDenied ? 'red' : 'blue'}">
                ${icon('bell', 16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${choose('إشعارات سطح المكتب والمتصفح والجوال (Web Alerts)', 'Desktop & Mobile Web Notifications')}
                </strong>
                <p class="settings-notif-desc">
                  ${choose('تسمح للموقع بإرسال تنبيهات فورية للنظام حتى عندما يكون المتصفح في الخلفية أو شاشة الهاتف مغلقة.', 'Allows the platform to deliver native system notifications even when the browser is in the background or screen locked.')}
                </p>
                <div class="settings-notif-state ${isToggleChecked ? 'is-on' : isDenied ? 'is-blocked' : 'is-off'}">
                  ${isToggleChecked ? icon('check', 12) : isDenied ? icon('close', 12) : icon('info', 12)}
                  <span>${esc(browserStatusSubtitle)}</span>
                </div>
              </div>
            </div>
            <div class="settings-notif-controls">
              ${isToggleChecked ? `
                <button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">
                  ${icon('bell', 13)} ${choose('تجربة', 'Test')}
                </button>
              ` : (isIOSNonPwa ? `
                <button type="button" class="btn btn-soft btn-sm" data-action="show-ios-notification-guide">
                  ${icon('info', 13)} ${choose('دليل iPhone', 'iPhone Guide')}
                </button>
              ` : '')}
              <label class="darc-toggle-switch ${isDenied ? 'is-disabled' : ''}" title="${choose('تفعيل أو إيقاف إشعارات هذا المتصفح', 'Toggle browser notifications on or off')}">
                <input
                  type="checkbox"
                  id="browser-notifications-toggle"
                  data-action="toggle-browser-notifications"
                  ${isToggleChecked ? 'checked' : ''}
                  aria-label="${choose('تفعيل إشعارات المتصفح', 'Enable browser notifications')}"
                />
                <span class="darc-toggle-slider"></span>
              </label>
            </div>
          </div>

          <!-- 2. Audio Chimes Card -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon teal">
                ${icon('volume', 16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${choose('النغمة التنبيهية الفاخرة (Audio Chime)', 'Acoustic Alert Chime')}
                </strong>
                <p class="settings-notif-desc">
                  ${choose('نغمة صوتية هادئة مدمجة باستخدام Web Audio API تعزف فورياً عند وصول أي تنبيه في الوقت الفعلي.', 'Subtle built-in harmonic chime generated via Web Audio API playing whenever a live alert arrives.')}
                </p>
              </div>
            </div>
            <div class="settings-notif-controls">
              <button type="button" class="btn btn-soft btn-sm" data-action="play-test-chime" style="display:inline-flex;align-items:center;gap:6px;">
                ${icon('volume', 14)} ${choose('استمع للنغمة', 'Play Chime')}
              </button>
            </div>
          </div>

          <!-- 3. Real Connected Notification Channels Health Matrix -->
          <div class="settings-channels-panel">
            <div class="settings-channels-head">
              <div>
                <strong class="settings-notif-title">
                  ${choose('جاهزية قنوات الإرسال المربوطة', 'Connected Notification Channels')}
                </strong>
                <p class="settings-notif-desc">
                  ${choose('فحص حي ومباشر لحالة اتصال كل قناة إرسال على الخادم.', 'Live health status verified directly from backend service gateways.')}
                </p>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-action="refresh-notification-channels">
                ${icon('refresh', 13)} ${choose('فحص الاتصال', 'Recheck')}
              </button>
            </div>
            <div class="settings-channels-grid" id="settings-channels-matrix">
              ${renderConnectedChannelsMatrixInnerHtml(_channelsStatusCache, !_channelsStatusCache)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ACCOUNTS SECTION (Admin or users with manage_users / view_user_activity)
  if (state.settingsSection === 'accounts' && canAccessAccounts) {
    const canSeeActivity = isAdmin() || can('view_user_activity');
    const canManageUsers = isAdmin() || can('manage_users');
    const canManageExisting = isAdmin() || can('manage_existing_account_permissions') || can('manage_users');
    const canImpersonate = isAdmin() && !isDemoSession();
    let accountsList = (state.data?.users || []);
    // Stealth Super Admin: Ahmad is completely invisible to any other user
    if (currentUserId !== 'usr_ahmad') {
      accountsList = accountsList.filter(u => u.id !== 'usr_ahmad');
    }

    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${t('accounts')}</h2>
            <p>${choose('الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.', 'Current accounts and each member’s access. Add, edit, or deactivate them here.')}</p>
          </div>
          ${canManageUsers ? `<button class="btn btn-primary btn-sm" data-action="new-user">${icon('plus', 14)} ${t('addMember')}</button>` : ''}
        </div>
        <div class="table-wrap team-accounts-table-wrap">
          <table class="data-table team-accounts-table">
            <thead>
              <tr>
                <th>${t('team')}</th>
                <th>${t('role')}</th>
                <th>${t('email')}</th>
                <th>${choose('رقم الجوال / واتساب', 'Phone / WhatsApp')}</th>
                <th>${t('accountStatus')}</th>
                ${canSeeActivity ? `<th>${choose('آخر ظهور ونشاط', 'Last Seen & Activity')}</th>` : ''}
                ${canManageExisting ? '<th></th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${accountsList.map((user) => {
      const isAhmad = user.id === 'usr_ahmad';
      const userPhone = user.phone || user.customFields?.phone || '';
      return `
                  <tr>
                    <td>
                      <div class="team-member">
                        ${avatar(user)}
                        <div class="team-member-copy">
                          <strong>${esc(choose(user.name, user.nameEn || user.name))}</strong>
                          <span>${esc(choose(user.jobTitleAr || (isAhmad ? 'المبرمج / مدير النظام' : ''), user.jobTitleEn || user.jobTitleAr || ''))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${isAhmad ? `<span class="stealth-dev-badge">${icon('shield', 12)} ${choose('مدير ومطور النظام', 'Super Admin & Dev')}</span>` : esc(roleName(user))}
                    </td>
                    <td class="team-email-cell">
                      ${user.email ? `<span dir="ltr">${esc(user.email)}</span>` : `<span style="color:var(--muted)">${t('noEmail')}</span>`}
                    </td>
                    <td class="team-phone-cell">
                      ${userPhone
                        ? `<span class="team-phone-pill" dir="ltr">${icon('phone', 12)}<span>${esc(userPhone)}</span></span>`
                        : `<span class="team-phone-empty">${choose('غير مسجل', 'Not set')}</span>`}
                    </td>
                    <td>
                      <span class="status-badge ${user.status === 'active' ? 'done' : 'not_started'}">${user.status === 'active' ? t('activeAccount') : t('pendingAccount')}</span>
                    </td>
                    ${canSeeActivity ? `
                      <td>
                        ${renderUserActivityCell(user)}
                      </td>
                    ` : ''}
                    ${canManageExisting ? `
                      <td>
                        <div class="role-actions">
                          ${(() => {
                            const isTargetPrivileged = ['admin', 'owner', 'superadmin'].includes(user.roleId) || isAhmad;
                            const isSelf = user.id === state.data?.user?.id;
                            const canEditRow = isAdmin() || (!isTargetPrivileged && !isSelf);
                            if (isAhmad) {
                              return canEditRow ? `<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${esc(user.id)}">${t('edit')}</button>` : '';
                            }
                            return `
                              ${canEditRow ? `<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${esc(user.id)}">${t('edit')}</button>` : ''}
                              ${canManageUsers && !isSelf && canEditRow ? `
                                <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${esc(user.id)}" title="${user.status === 'pending' ? choose('تفعيل الحساب يدوياً', 'Activate manually') : choose('تغيير كلمة المرور', 'Change password')}">${icon(user.status === 'pending' ? 'check' : 'settings', 13)}</button>
                                ${canImpersonate ? `<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${esc(user.id)}" title="${choose('دخول كـ هذا الحساب', 'Impersonate this account')}">${icon('user', 13)}</button>` : ''}
                                ${user.email ? `<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${esc(user.id)}">${icon('send', 13)}</button>` : ''}
                                <button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${esc(user.id)}">${icon('trash', 13)}</button>
                              ` : ''}
                            `;
                          })()}
                        </div>
                      </td>
                    ` : ''}
                  </tr>
                `;
    }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ROLES SECTION (Admin or manage_roles)
  if (state.settingsSection === 'roles' && (userIsAdmin || can('manage_roles'))) {
    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${t('roles')}</h2>
            <p>${choose('إدارة الأدوار وصلاحيات الوصول للنظام.', 'Manage roles and access permissions across the system.')}</p>
          </div>
          ${(userIsAdmin || can('manage_roles')) ? `<button class="btn btn-primary btn-sm" data-action="new-role">${icon('plus', 14)} ${t('addRole')}</button>` : ''}
        </div>
        <div class="role-list">
          ${(state.data?.roles || []).map((role) => `
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${esc(choose(role.nameAr, role.nameEn))}</strong>
                  ${role.builtIn ? `<span class="role-system-badge">${icon('shield', 11)} ${t('builtIn')}</span>` : ''}
                </div>
                <p class="role-desc">${esc(choose(role.descriptionAr, role.descriptionEn))}</p>
                <div class="role-meta">${(role.permissions || []).includes('*') ? choose('صلاحية كاملة', 'Full access') : `${(role.permissions || []).length} ${t('permissionCount')}`}</div>
              </div>
              <div class="role-actions">
                ${(userIsAdmin || (!['admin', 'owner', 'superadmin'].includes(role.id) && role.id !== state.data?.user?.roleId && !(role.permissions || []).includes('*'))) ? `<button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${esc(role.id)}">${icon('edit', 13)} ${t('edit')}</button>` : ''}
                ${!role.builtIn && (userIsAdmin || (!['admin', 'owner', 'superadmin'].includes(role.id) && role.id !== state.data?.user?.roleId && !(role.permissions || []).includes('*'))) ? `<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${esc(role.id)}">${icon('trash', 13)}</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  // TRASH SECTION (Strictly gated by manage_trash or admin)
  if (state.settingsSection === 'trash' && canAccessTrash) {
    // Restore from session cache immediately to eliminate empty flash on refresh
    if (!state.trash && typeof sessionStorage !== 'undefined') {
      try {
        const cached = sessionStorage.getItem('darc_trash_cache');
        if (cached) {
          state.trash = JSON.parse(cached);
        }
      } catch (e) { }
    }

    if (!state.trashLoaded && !state._trashFetching) {
      state._trashFetching = true;
      api('/api/trash').then(data => {
        state.trash = Array.isArray(data) ? data : (data.trash || [
          ...(data.projects || []).map(p => ({ ...p, type: 'project' })),
          ...(data.tasks || []).map(t => ({ ...t, type: 'task' })),
          ...(data.documents || []).map(d => ({ ...d, type: 'document' })),
          ...(data.suppliers || []).map(s => ({ ...s, type: 'supplier' }))
        ]);
        state.trashLoaded = true;
        state._trashFetching = false;
        try {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem('darc_trash_cache', JSON.stringify(state.trash));
          }
        } catch (e) { }
        if (typeof window.renderView === 'function') window.renderView();
      }).catch(err => {
        state._trashFetching = false;
        console.error('[Trash fetch error]', err);
      });
    }

    const allTrashItems = state.trash || [];
    const currentFilter = state.trashFilter || 'all';
    const searchQuery = (state.trashQuery || '').trim().toLowerCase();

    const filteredItems = allTrashItems.filter(item => {
      if (currentFilter !== 'all' && item.type !== currentFilter) return false;
      if (!searchQuery) return true;
      const name = (choose(item.nameAr || item.titleAr, item.nameEn || item.titleEn) || item.name || item.title || item.originalName || '').toLowerCase();
      const code = (item.code || item.projectCode || '').toLowerCase();
      const parent = (item.projectNameAr || item.projectNameEn || '').toLowerCase();
      return name.includes(searchQuery) || code.includes(searchQuery) || parent.includes(searchQuery);
    });

    const projectCount = allTrashItems.filter(x => x.type === 'project').length;
    const taskCount = allTrashItems.filter(x => x.type === 'task').length;
    const docCount = allTrashItems.filter(x => x.type === 'document').length;
    const supplierCount = allTrashItems.filter(x => x.type === 'supplier').length;

    const listHtml = allTrashItems.length ? `
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${icon('info', 16)}</div>
        <div class="trash-notice-text">
          <strong>${choose('سلة المحذوفات المركزية المحمية', 'Central Protected Trash Bin')}</strong>
          <p>${choose('تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.', 'Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.')}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${currentFilter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-action="filter-trash" data-filter="all">
            ${icon('layers', 14)}
            <span>${choose('الكل', 'All')}</span>
            <span class="badge ${currentFilter === 'all' ? 'badge-on-primary' : 'badge-neutral'}">${allTrashItems.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${currentFilter === 'project' ? 'btn-primary' : 'btn-ghost'}" data-action="filter-trash" data-filter="project">
            ${icon('building', 14)}
            <span>${choose('المشاريع', 'Projects')}</span>
            <span class="badge ${currentFilter === 'project' ? 'badge-on-primary' : 'badge-neutral'}">${projectCount}</span>
          </button>
          <button type="button" class="btn btn-sm ${currentFilter === 'task' ? 'btn-primary' : 'btn-ghost'}" data-action="filter-trash" data-filter="task">
            ${icon('checklist', 14)}
            <span>${choose('المهام', 'Tasks')}</span>
            <span class="badge ${currentFilter === 'task' ? 'badge-on-primary' : 'badge-neutral'}">${taskCount}</span>
          </button>
          <button type="button" class="btn btn-sm ${currentFilter === 'document' ? 'btn-primary' : 'btn-ghost'}" data-action="filter-trash" data-filter="document">
            ${icon('document', 14)}
            <span>${choose('المستندات', 'Documents')}</span>
            <span class="badge ${currentFilter === 'document' ? 'badge-on-primary' : 'badge-neutral'}">${docCount}</span>
          </button>
          <button type="button" class="btn btn-sm ${currentFilter === 'supplier' ? 'btn-primary' : 'btn-ghost'}" data-action="filter-trash" data-filter="supplier">
            ${icon('store', 14)}
            <span>${choose('الموردون', 'Suppliers')}</span>
            <span class="badge ${currentFilter === 'supplier' ? 'badge-on-primary' : 'badge-neutral'}">${supplierCount}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${icon('search', 14)}
          <input type="search" placeholder="${choose('بحث في المحذوفات...', 'Search deleted items...')}" value="${esc(state.trashQuery || '')}" data-action="search-trash-input" />
        </div>
      </div>

      ${filteredItems.length ? `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${choose('الاسم / العنوان', 'Name / Title')}</th>
                <th>${choose('النوع', 'Type')}</th>
                <th>${choose('المشروع التابع له', 'Project')}</th>
                <th>${choose('الحالة السابقة', 'Prior Status')}</th>
                <th>${choose('تاريخ الحذف', 'Deleted At')}</th>
                <th style="text-align:${state.lang === 'ar' ? 'left' : 'right'}">${choose('الإجراءات', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredItems.map((item) => {
      const isProject = item.type === 'project';
      const isTask = item.type === 'task';
      const isDoc = item.type === 'document';
      const isSupplier = item.type === 'supplier';

      const displayName = choose(item.nameAr || item.titleAr, item.nameEn || item.titleEn) || item.name || item.title || item.originalName || item.code || choose('عنصر محذوف', 'Deleted item');
      const parentProject = !isProject && !isSupplier && item.projectId ? (state.data?.projects || []).find(p => p.id === item.projectId) : null;
      const parentDisplayName = item.projectNameAr || item.projectNameEn || (parentProject ? choose(parentProject.nameAr, parentProject.nameEn || parentProject.nameAr) : null);
      const parentCode = item.projectCode || parentProject?.code;

      const sizeFormatted = isDoc && item.size ? (
        item.size > 1024 * 1024
          ? (item.size / (1024 * 1024)).toFixed(1) + ' MB'
          : Math.round(item.size / 1024) + ' KB'
      ) : '';

      const canPurge = userIsAdmin || can('manage_trash') || (isSupplier && can('manage_suppliers')) || item.uploaderId === currentUserId;

      return `
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${isProject ? 'is-project' : (isTask ? 'is-task' : (isSupplier ? 'is-supplier' : 'is-doc'))}">
                          ${icon(isProject ? 'building' : (isTask ? 'checklist' : (isSupplier ? 'store' : 'document')), 14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${esc(displayName)}</strong>
                          ${(item.code || isProject) ? `<span class="trash-item-code">${esc(item.code || item.id)}</span>` : ''}
                          ${isSupplier && item.city ? `<span class="trash-item-code" style="color:var(--muted);">${esc(item.city)}</span>` : ''}
                          ${isDoc && sizeFormatted ? `<span class="trash-item-code" style="color:var(--muted);">${sizeFormatted}</span>` : ''}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${isProject ? 'type-project' : (isTask ? 'type-task' : (isSupplier ? 'type-supplier' : 'type-doc'))}">
                        ${icon(isProject ? 'building' : (isTask ? 'checklist' : (isSupplier ? 'store' : 'document')), 11)}
                        ${isProject ? choose('مشروع', 'Project') : (isTask ? choose('مهمة', 'Task') : (isSupplier ? choose('مورد', 'Supplier') : choose('مستند', 'Document')))}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${isProject
          ? `<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${choose('مشروع رئيسي', 'Primary Project')}</span>`
          : (isSupplier
            ? `<span class="mini-badge" style="background:var(--surface-soft);color:var(--ink-soft);">${esc(item.city || choose('دليل الموردين', 'Suppliers Directory'))}</span>`
            : (parentDisplayName
              ? `${icon('building', 11)} <span>${esc(parentDisplayName)}${parentCode ? ` (${esc(parentCode)})` : ''}</span>${isDoc && (item.taskTitleAr || item.taskTitleEn) ? ` <span style="font-size:11px;color:var(--muted)">· ${esc(choose(item.taskTitleAr, item.taskTitleEn || item.taskTitleAr))}</span>` : ''}`
              : `<span style="color:var(--muted)">—</span>`
            )
          )
        }
                      </span>
                    </td>
                    <td>
                      ${item.status ? `<span class="status-badge ${esc(item.status)}">${esc(statusText(item.status))}</span>` : `<span style="color:var(--muted)">—</span>`}
                    </td>
                    <td>
                      <span class="trash-date" title="${esc(item.deletedAt || '')}">
                        ${dateLabel(item.deletedAt, true)}
                      </span>
                    </td>
                    <td style="text-align:${state.lang === 'ar' ? 'left' : 'right'}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${esc(item.type)}" data-id="${esc(item.id)}" title="${choose('استعادة العنصر وإعادته للعمل', 'Restore item to active')}">
                          ${icon(state.lang === 'ar' ? 'arrow' : 'arrowLeft', 12)} ${choose('استعادة', 'Restore')}
                        </button>
                        ${canPurge ? `
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${esc(item.type)}" data-id="${esc(item.id)}" title="${choose('حذف العنصر نهائياً', 'Permanently delete item')}">
                            ${icon('trash', 12)} ${choose('حذف نهائي', 'Purge')}
                          </button>
                        ` : ''}
                      </div>
                    </td>
                  </tr>
                `;
    }).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <div class="empty">
          ${icon('search', 22)}
          <span>${choose('لا توجد نتائج تطابق بحثك في سلة المهملات.', 'No items match your search in trash.')}</span>
        </div>
      `}
    ` : (!state.trashLoaded && !allTrashItems.length ? `
      <div style="padding:48px 20px;text-align:center;">
        <div style="width:32px;height:32px;margin:0 auto 14px;border:3px solid var(--line);border-top-color:var(--teal);border-radius:50%;animation:spin 0.75s linear infinite;"></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">${choose('جاري فحص واسترجاع عناصر سلة المهملات...', 'Loading recycle bin items...')}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${choose('يتم جلب المشاريع والمهام والمستندات المحذوفة من الخادم...', 'Fetching deleted projects, tasks, and drawings from server...')}</div>
      </div>
    ` : `
      <div class="empty">
        ${icon('trash', 24)}
        <span>${choose('سلة المهملات فارغة، لا توجد عناصر محذوفة حالياً.', 'Trash is empty, no deleted items found.')}</span>
      </div>
    `);

    content = `
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${choose('سلة المهملات', 'Recycle Bin')}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!state.trashLoaded && !allTrashItems.length ? choose('جاري التحميل...', 'Loading...') : `${allTrashItems.length} ${choose('عناصر', 'items')}`}
              </span>
            </div>
            <p>${choose('استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.', 'Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.')}</p>
          </div>
          ${(userIsAdmin || can('manage_trash')) && allTrashItems.length > 0 ? `
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${choose('حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات', 'Permanently erase all deleted items')}">
                ${icon('trash', 13)} ${choose('إفراغ سلة المهملات', 'Empty Trash')}
              </button>
            </div>
          ` : ''}
        </div>
        ${listHtml}
      </section>
    `;
  }

  // AUDIT SECTION (Admin or view_audit_logs)
  if (state.settingsSection === 'audit' && (userIsAdmin || can('view_audit_logs'))) {
    const rawAuditLogs = state.data?.auditLogs || [];
    const sortedLogs = [...rawAuditLogs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const currentAction = state.auditFilterAction || 'all';
    const currentEntity = state.auditFilterEntity || 'all';
    const currentUser = state.auditFilterUser || 'all';
    const searchQuery = (state.auditSearchQuery || '').trim().toLowerCase();

    const filteredLogs = sortedLogs.filter(log => {
      if (currentAction !== 'all' && log.action !== currentAction) return false;
      if (currentEntity !== 'all' && (log.entityType || log.entity_type) !== currentEntity) return false;
      if (currentUser !== 'all') {
        const uid = log.userId || log.user_id || log.user?.id;
        if (uid !== currentUser) return false;
      }
      if (searchQuery) {
        const author = log.user || (log.userId ? (state.data?.users || []).find(u => u.id === log.userId) : null);
        const authorName = (author ? (choose(author.name, author.nameEn || author.name) || '') : '').toLowerCase();
        const { actionLabel, entityLabel } = renderAuditDetails(log);
        const actionStr = (actionLabel || log.action || '').toLowerCase();
        const entityStr = (entityLabel || log.entityType || '').toLowerCase();
        const idStr = (log.id || log.entityId || '').toLowerCase();
        const detailsStr = (log.details && typeof log.details === 'object') ? JSON.stringify(log.details).toLowerCase() : String(log.details || '').toLowerCase();

        const match = authorName.includes(searchQuery) ||
          actionStr.includes(searchQuery) ||
          entityStr.includes(searchQuery) ||
          idStr.includes(searchQuery) ||
          detailsStr.includes(searchQuery);
        if (!match) return false;
      }
      return true;
    });

    state._lastFilteredAuditLogs = filteredLogs;

    const ACTION_FILTERS = [
      ['all', choose('كافة العمليات', 'All Actions')],
      ['create', choose('إنشاء جديد', 'Create')],
      ['update', choose('تعديل بيانات', 'Update')],
      ['status_change', choose('تغيير حالة', 'Status Change')],
      ['delete', choose('نقل للمهملات', 'Delete / Trash')],
      ['restore', choose('استعادة', 'Restore')],
      ['purge', choose('حذف نهائي', 'Purge')],
      ['export_report', choose('تصدير تقرير', 'Export Report')],
      ['login', choose('تسجيل دخول', 'Sign In')],
      ['invite', choose('دعوة مستخدم', 'Invite')]
    ];

    const ENTITY_FILTERS = [
      ['all', choose('كافة العناصر', 'All Entities')],
      ['project', choose('المشاريع', 'Projects')],
      ['task', choose('المهام', 'Tasks')],
      ['document', choose('المستندات', 'Documents')],
      ['supplier', choose('الموردون', 'Suppliers')],
      ['supplier_rfq', choose('طلبات التسعير', 'Supplier RFQs')],
      ['user', choose('المستخدمين', 'Users')],
      ['role', choose('الأدوار والصلاحيات', 'Roles')],
      ['company', choose('إعدادات الشركة', 'Company Settings')],
      ['report', choose('التقارير', 'Reports')]
    ];

    const isFiltered = currentAction !== 'all' || currentEntity !== 'all' || currentUser !== 'all' || !!searchQuery;

    content = `
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${t('audit')}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${filteredLogs.length} ${choose('عملية معروضة', 'events shown')}
              </span>
              ${isFiltered ? `
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${choose('من أصل', 'out of')} ${sortedLogs.length}
                </span>
              ` : ''}
            </div>
            <p>${choose('سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.', 'Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.')}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${!state.auditFullHistoryLoaded ? `
              <button class="btn btn-ghost btn-sm" data-action="load-full-audit" title="${choose('جلب الأرشيف الكامل للسجلات من السيرفر', 'Load complete audit archive')}">
                ${icon('refresh', 13)} ${choose('تحميل الأرشيف الكامل', 'Load All History')}
              </button>
            ` : ''}
            ${(userIsAdmin || (can('view_audit_logs') && can('export_reports'))) ? `
              <button class="btn btn-soft btn-sm" data-action="export-audit-xls" title="${choose('تصدير السجل كملف Excel منسق', 'Export as styled Excel file')}">
                ${icon('download', 13)} ${choose('تصدير Excel', 'Export Excel')}
              </button>
              <button class="btn btn-primary btn-sm" data-action="print-audit-pdf" title="${choose('معاينة وطباعة تقرير رسمي وحفظه كـ PDF', 'Print or save executive PDF report')}">
                ${icon('printer', 13)} ${choose('طباعة تقرير PDF', 'Print / PDF')}
              </button>
            ` : ''}
          </div>
        </div>

        <div class="view-toolbar audit-toolbar" style="gap:10px;margin-bottom:16px;">
          <div class="search-box audit-search-box">
            ${icon('search', 14)}
            <input type="search" placeholder="${choose('بحث فوري بالمنفذ، العملية، أو التفاصيل...', 'Search by actor, action, details...')}" value="${esc(state.auditSearchQuery || '')}" data-action="search-audit-input" />
          </div>
          <div class="audit-toolbar-filters">
            <select class="filter-select select-compact" data-action="filter-audit-action">
              ${ACTION_FILTERS.map(([val, label]) => `<option value="${val}" ${currentAction === val ? 'selected' : ''}>${label}</option>`).join('')}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-entity">
              ${ENTITY_FILTERS.map(([val, label]) => `<option value="${val}" ${currentEntity === val ? 'selected' : ''}>${label}</option>`).join('')}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-user">
              <option value="all">${choose('كافة المستخدمين', 'All Users')}</option>
              ${(state.data?.users || []).map(u => `<option value="${u.id}" ${currentUser === u.id ? 'selected' : ''}>${esc(choose(u.name, u.nameEn || u.name))}</option>`).join('')}
            </select>
            ${isFiltered ? `
              <button class="btn btn-ghost btn-sm audit-clear-btn" data-action="reset-audit-filters" title="${choose('إعادة تعيين الفلاتر', 'Reset filters')}">
                ${choose('إلغاء التصفية', 'Clear')}
              </button>
            ` : ''}
          </div>
        </div>

        ${filteredLogs.length ? `
          <div class="table-wrap" style="border:1px solid var(--line);border-radius:12px;overflow-x:auto;background:var(--surface);">
            <table class="data-table" style="width:100%;border-collapse:collapse;font-size:12px;min-width:650px;">
              <thead>
                <tr style="background:var(--surface-soft);border-bottom:1px solid var(--line);color:var(--ink-soft);font-size:11px;font-weight:700;text-align:inherit;">
                  <th style="padding:12px 14px;">${choose('المستخدم / المنفذ', 'User / Actor')}</th>
                  <th style="padding:12px 14px;">${choose('نوع النشاط والعملية', 'Action & Target')}</th>
                  <th style="padding:12px 14px;">${choose('التفاصيل والتغيير', 'Details / Context')}</th>
                  <th style="padding:12px 14px;text-align:${state.lang === 'ar' ? 'left' : 'right'};">${choose('التاريخ والوقت الدقيق', 'Exact Date & Time')}</th>
                </tr>
              </thead>
              <tbody>
                ${filteredLogs.map((log) => {
      const author = log.user || (log.userId ? (state.data?.users || []).find(u => u.id === log.userId) : null);
      const authorName = author ? choose(author.name, author.nameEn || author.name) : choose('النظام', 'System');
      const authorRole = author ? roleName(author) : choose('تلقائي', 'Automated');

      const dt = formatAuditTimestamp(log.createdAt);
      const { badgeClass, actionLabel, entityLabel, detailHtml } = renderAuditDetails(log);

      return `
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${avatar(author)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${esc(authorName)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${esc(authorRole)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${badgeClass}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${esc(actionLabel)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${esc(entityLabel)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${detailHtml}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${state.lang === 'ar' ? 'left' : 'right'};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${esc(dt.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${icon('clock', 11)}
                          <span>${esc(dt.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `;
    }).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="empty">
            ${icon(isFiltered ? 'search' : 'checklist', 24)}
            <span>${isFiltered ? choose('لا توجد عمليات تطابق معايير التصفية المحددة.', 'No audit logs match the selected filter criteria.') : choose('لا توجد عمليات مسجلة حتى الآن.', 'No audit logs recorded yet.')}</span>
            ${isFiltered ? `
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${choose('إعادة تعيين الفلاتر', 'Reset filters')}
              </button>
            ` : ''}
          </div>
        `}
      </section>
    `;
  }

  // ANALYTICS & OBSERVABILITY SECTION (Gated by manage_settings, view_audit_logs, or admin)
  if (state.settingsSection === 'analytics' && canAccessAnalytics) {
    content = renderAnalyticsSection();
  }

  // USER ERROR DIAGNOSTICS & INCIDENTS SECTION (Strictly gated by manage_settings or admin)
  if (state.settingsSection === 'diagnostics' && canAccessDiagnostics) {
    content = renderDiagnosticsSection();
  }

  // DISASTER RECOVERY & ENTERPRISE VAULT SECTION (Strictly gated by super-admin)
  if (state.settingsSection === 'vault' && canAccessVault) {
    content = renderVaultSection();
    requestAnimationFrame(() => {
      attachVaultEvents();
    });
  }

  // WHATSAPP ALERTS SECTION
  if (state.settingsSection === 'whatsapp' && canAccessWhatsApp) {
    const isDemo = isDemoSession();
    const wa = state.data?.company?.customFields?.whatsapp || state.data?.company?.custom_fields?.whatsapp || {};
    content = `
      <section class="setting-section">
        ${isDemo ? `
          <div class="demo-whatsapp-banner" style="background:rgba(13,98,105,0.08);border:1px solid rgba(13,98,105,0.25);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
            <span style="color:var(--teal);display:flex;align-items:center;">${icon('shield', 22)}</span>
            <div style="flex:1;">
              <strong style="display:block;font-size:13px;color:var(--teal);margin-bottom:2px;">${choose('بيئة العرض التجريبية المعزولة (Demo Sandbox)', 'Isolated Demo Showcase Sandbox')}</strong>
              <span style="font-size:11px;color:var(--muted);line-height:1.4;">${choose('إعدادات بوابات واتساب هنا معزولة تماماً للاستعراض؛ لن يتم استهلاك رصيد أو إرسال رسائل فعلية عبر الشبكة.', 'WhatsApp gateway configuration is an isolated simulation for demonstration only; no live external traffic is dispatched.')}</span>
            </div>
            <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:3px 8px;border-radius:6px;">
              ${choose('محاكاة آمنة', 'Isolated Simulation')}
            </span>
          </div>
        ` : ''}
        <div class="panel-head" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <h2>${choose('تنبيهات واتساب الميدانية للمشاريع', 'Field WhatsApp Alerts')}</h2>
            <p>${choose('ربط آمن عبر بروتوكول Multi-Device المباشر مع خوارزميات محاكاة السلوك البشري لحماية الأرقام من الحظر.', 'Secure connection via Multi-Device protocol with anti-ban human behavior simulation.')}</p>
          </div>
          <span class="status-badge ${wa.enabled ? 'done' : 'neutral'}">
            ${wa.enabled ? choose('مفعل نشط', 'Active') : choose('معطل', 'Disabled')}
          </span>
        </div>

        <form data-action="update-whatsapp" class="settings-form" style="max-width:740px;display:grid;gap:18px;">
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
            <div>
              <strong style="display:block;font-size:14px;color:var(--ink);margin-bottom:4px;">${choose('تفعيل إرسال التنبيهات عبر واتساب', 'Enable WhatsApp Notifications')}</strong>
              <span style="font-size:12px;color:var(--muted);">${choose('إرسال إشعارات فورية لمهندسي الموقع والإدارة عند حدوث تغييرات حرجة.', 'Send instant alerts to field engineers & management upon critical updates.')}</span>
            </div>
            <label class="switch">
              <input type="checkbox" name="enabled" ${wa.enabled ? 'checked' : ''} id="wa-toggle-enabled" />
              <span class="slider round"></span>
            </label>
          </div>

          <div class="form-grid">
            <div class="field">
              <label>${choose('نوع مزود البوابة (Provider)', 'Gateway Provider')}</label>
              <select name="provider" class="select-compact" style="width:100%;height:42px;">
                <option value="evolution" ${wa.provider !== 'webhook' ? 'selected' : ''}>Evolution API / Baileys</option>
                <option value="webhook" ${wa.provider === 'webhook' ? 'selected' : ''}>Webhook (Custom Webhook URL)</option>
              </select>
            </div>

            <div class="field">
              <label>${choose('اسم جلسة الربط (Instance Name)', 'Instance Name')}</label>
              <input type="text" name="instanceName" value="${esc(wa.instanceName || 'darc-workspace')}" placeholder="darc-workspace" required />
            </div>
          </div>

          <div class="field">
            <label>${choose('رابط خادم البوابة (Server Gateway URL) *', 'Server Gateway URL *')}</label>
            <input type="url" name="serverUrl" value="${esc(wa.serverUrl || '')}" placeholder="https://evolution-api.example.com" />
            <small style="font-size:11px;color:var(--muted);margin-top:4px;display:block;">${choose('رابط خادم Evolution API الخاص بمكتبكم (أو رابط الـ Webhook المستلم).', 'Your office Evolution API instance URL or receiving Webhook.')}</small>
          </div>

          <div class="field">
            <label>${choose('مفتاح الأمان (API Key / Token)', 'API Key / Token')}</label>
            <input type="password" name="apiKey" value="${esc(wa.apiKey || '')}" placeholder="••••••••••••••••" />
          </div>

          <div class="field">
            <label>${choose('المستلم الافتراضي / قروب الواتساب (اختياري)', 'Default Recipient / WhatsApp Group (Optional)')}</label>
            <input type="text" name="recipient" value="${esc(wa.recipient || '')}" placeholder="${choose('كود قروب واتساب المهندسين (1203630...@g.us) أو رقم جوال الإدارة', 'WhatsApp Group JID (1203630...@g.us) or Management Phone')}" />
            <small style="font-size:11px;color:var(--teal);margin-top:4px;display:block;">${choose('ملاحظة: هذا الحقل اختياري. في حال عدم وجود قروب حالياً، يمكنك تركه فارغاً وسيتكفل النظام بإرسال كافة التنبيهات والمنشن كرسائل فردية مباشرة إلى هواتف المهندسين والمدير المسجلة في حساباتهم.', 'Note: This field is optional. If you do not have a group yet, leave it blank and the system will automatically send alerts & mentions directly to engineers & manager personal phones.')}</small>
          </div>

          <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:16px;">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:10px;">${choose('أحداث التنبيه الفوري التلقائية:', 'Automated Trigger Events:')}</strong>
            <div style="display:grid;gap:8px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnCollectiveMention" ${wa.notifyOnCollectiveMention !== false ? 'checked' : ''} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${icon('megaphone', 13)} ${choose('عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير', 'When collective mention (@all / @everyone): send direct alert to all project members and managers')}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${wa.sendGroupBroadcast ? 'checked' : ''} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${icon('users', 13)} ${choose('إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)', 'Send a copy to the WhatsApp Group (if Group JID is set above)')}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${wa.notifyOnBlocked !== false ? 'checked' : ''} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${icon('warning', 13)} ${choose('عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً', 'When a task is blocked to alert field engineers instantly')}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${wa.notifyOnApproval !== false ? 'checked' : ''} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${icon('search', 13)} ${choose('عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)', 'When a deliverable is submitted for review & approval')}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${wa.notifyOnDrawing !== false ? 'checked' : ''} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${icon('compass', 13)} ${choose('عند اعتماد أو رفع مخطط معماري أو إنشائي جديد (New Drawing)', 'When an architectural or structural drawing is approved/uploaded')}</span>
              </label>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
            <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:7px;">
              ${icon('check', 14)} <span>${choose('حفظ إعدادات واتساب', 'Save WhatsApp Settings')}</span>
            </button>
            <button type="button" class="btn btn-soft" data-action="test-whatsapp" style="display:inline-flex;align-items:center;gap:7px;">
              <span>${icon('phone', 13)}</span> <span>${choose('إرسال تنبيه تجريبي للواتساب', 'Send Test WhatsApp Alert')}</span>
            </button>
          </div>
        </form>
      </section>
    `;
  }

  const hasAdminRights = userIsAdmin || can('manage_settings') || can('manage_roles') || can('manage_users') || can('manage_trash') || can('view_audit_logs');

  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">${hasAdminRights ? choose('تحكم مركزي', 'CENTRAL CONTROL') : choose('الملف الشخصي', 'USER PROFILE')}</p>
        <h1>${hasAdminRights ? t('settings') : choose('الملف الشخصي والأمان', 'Profile & Security')}</h1>
        <p>${hasAdminRights ? choose('إدارة إعدادات الشركة والحسابات والأدوار والنظام.', 'Manage workspace, accounts, roles, and settings.') : choose('إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.', 'Manage your account info, password, and personal avatar.')}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${icon(userIsAdmin ? 'shield' : 'user', 13)} ${esc(roleName(currentUser))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${sections.map(([key, label]) => `<button class="${state.settingsSection === key ? 'active' : ''}" data-action="settings-section" data-section="${key}">${label}</button>`).join('')}
      </aside>
      <div class="settings-content">${content}</div>
    </div>
  `;
}

export const FULL_PERMISSIONS_CATALOG = [
  // المشاريع والفرق (Projects & Teams)
  { id: 'view_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'عرض المشاريع', nameEn: 'View Projects' },
  { id: 'view_all_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'عرض كافة مشاريع المنظمة', nameEn: 'View All Organization Projects' },
  { id: 'manage_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إدارة كافة مشاريع المنظمة', nameEn: 'Manage All Organization Projects' },
  { id: 'create_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إنشاء مشاريع جديدة', nameEn: 'Create Projects' },
  { id: 'edit_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'تعديل بيانات ومراحل المشاريع', nameEn: 'Edit Projects' },
  { id: 'delete_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'حذف المشاريع', nameEn: 'Delete Projects' },
  { id: 'manage_project_members', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إدارة وتعيين أعضاء المشروع', nameEn: 'Manage Project Members' },

  // المهام والتنفيذ (Tasks & Execution)
  { id: 'create_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إنشاء المهام والمخرجات', nameEn: 'Create Tasks' },
  { id: 'edit_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'تعديل تفاصيل وحالة المهام', nameEn: 'Edit Tasks' },
  { id: 'delete_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'حذف المهام', nameEn: 'Delete Tasks' },
  { id: 'assign_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إسناد وتوزيع المهام للمنفذين', nameEn: 'Assign Tasks' },
  { id: 'review_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'مراجعة المخرجات الهندسية', nameEn: 'Review Deliverables' },
  { id: 'approve_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'اعتماد وتوقيع المخرجات الهندسية', nameEn: 'Approve Deliverables' },
  { id: 'manage_reminders', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إدارة التذكيرات والمتابعات', nameEn: 'Manage Reminders' },

  // المخططات والمكتبة القياسية (Drawings & Deliverables Library)
  { id: 'upload_documents', category: 'documents', categoryAr: 'المخططات والمكتبة القياسية', categoryEn: 'Drawings & Deliverables Library', nameAr: 'رفع وإدارة المخططات والمستندات', nameEn: 'Upload Documents' },
  { id: 'delete_documents', category: 'documents', categoryAr: 'المخططات والمكتبة القياسية', categoryEn: 'Drawings & Deliverables Library', nameAr: 'حذف المخططات والمستندات', nameEn: 'Delete Documents' },
  { id: 'manage_templates', category: 'documents', categoryAr: 'المخططات والمكتبة القياسية', categoryEn: 'Drawings & Deliverables Library', nameAr: 'إدارة مكتبة القوالب والمخرجات القياسية', nameEn: 'Manage Templates Library' },

  // المؤشرات والتقارير (Analytics & Reports)
  { id: 'view_dashboard', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'عرض لوحة التحكم والمؤشرات', nameEn: 'View Dashboard' },
  { id: 'view_reports', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'عرض صفحة التقارير والمؤشرات', nameEn: 'View Reports' },
  { id: 'export_reports', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'تصدير التقارير (Excel)', nameEn: 'Export Reports (Excel)' },

  // الموردون والمشتريات (Suppliers & Procurement)
  { id: 'view_suppliers', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'عرض دليل الموردين وكتالوج الأسعار', nameEn: 'View Suppliers Directory & Catalog' },
  { id: 'send_rfq', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'إنشاء وإرسال طلبات التسعير وربط المهام', nameEn: 'Create & Send RFQs & Link Task Suppliers' },
  { id: 'manage_suppliers', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'إدارة الموردين والكتالوج والترسية', nameEn: 'Manage Suppliers, Catalog & Awards' },

  // النظام والأمان (Administration & Governance)
  { id: 'manage_users', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة ودعوة وتفعيل حسابات المستخدمين', nameEn: 'Manage Users' },
  { id: 'manage_existing_account_permissions', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'تعديل أدوار وصلاحيات الحسابات الموجودة', nameEn: 'Manage Existing Account Permissions' },
  { id: 'view_user_activity', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'متابعة أوقات دخول ونشاط المستخدمين', nameEn: 'View User Logins & Activity Timestamps' },
  { id: 'manage_roles', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إنشاء وتعديل الأدوار والصلاحيات', nameEn: 'Manage Roles & Permissions' },
  { id: 'manage_settings', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة إعدادات النظام والشركة ومساحة العمل', nameEn: 'Manage Company & Settings' },
  { id: 'manage_trash', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة واستعادة سلة المهملات', nameEn: 'Manage Trash' },
  { id: 'view_audit_logs', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'استعراض سجل الرقابة والعمليات الأمنية', nameEn: 'View Audit Logs' }
];

export function openRoleModal(role = null) {
  const catalog = (state.data?.permissionsCatalog && state.data.permissionsCatalog.length >= 10)
    ? state.data.permissionsCatalog
    : FULL_PERMISSIONS_CATALOG;

  // Group by category
  const categoriesMap = new Map();
  catalog.forEach(p => {
    const catKey = p.category || 'general';
    const catName = choose(p.categoryAr || catKey, p.categoryEn || catKey);
    if (!categoriesMap.has(catKey)) {
      categoriesMap.set(catKey, { name: catName, items: [] });
    }
    categoriesMap.get(catKey).items.push(p);
  });

  const isRoleAdmin = role?.id === 'admin' || (role?.permissions && role.permissions.includes('*'));
  const callerIsAdmin = isAdmin();

  const categoriesHtml = Array.from(categoriesMap.entries()).map(([catKey, group]) => {
    const options = group.items.map((permission) => {
      const key = permission.id || permission.key;
      const label = choose(permission.nameAr || permission.ar, permission.nameEn || permission.en || key);
      const aliases = PERMISSION_ALIASES[key];
      const hasAliasInRole = Array.isArray(aliases)
        ? aliases.some(a => role?.permissions?.includes(a))
        : Boolean(aliases && role?.permissions?.includes(aliases));
      const isChecked = isRoleAdmin || Boolean(role?.permissions && (role.permissions.includes(key) || hasAliasInRole));
      const callerHasPerm = callerIsAdmin || can(key);
      const isDisabled = (isRoleAdmin || !callerHasPerm) ? 'disabled' : '';
      return `
        <label class="permission-option" style="cursor:${isDisabled ? 'default' : 'pointer'};${!callerHasPerm && !isRoleAdmin ? 'opacity:0.55;' : ''}">
          <input type="checkbox" name="permissions" value="${esc(key)}" ${isChecked ? 'checked' : ''} ${isDisabled} />
          <span style="font-weight:500;">${esc(label)}</span>
        </label>
      `;
    }).join('');

    return `
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${esc(group.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${group.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${options}
        </div>
      </div>
    `;
  }).join('');

  const selectAllControls = !isRoleAdmin ? `
    <div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0 8px;">
      <p class="field-hint" style="margin:0;font-weight:600;color:var(--ink);">${t('permissions')} <span style="font-weight:normal;color:var(--muted);font-size:11px;">(${catalog.length} ${choose('صلاحية متاحة', 'available permissions')})</span></p>
      <div style="display:inline-flex;gap:6px;">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-select-all" style="font-size:11px;padding:2px 8px;">${choose('تحديد الكل', 'Select All')}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-deselect-all" style="font-size:11px;padding:2px 8px;">${choose('إلغاء التحديد', 'Deselect All')}</button>
      </div>
    </div>
  ` : '';

  const form = `
    <form id="role-form" data-role-id="${esc(role?.id || '')}">
      <div class="form-grid">
        <div class="field full">
          <label>${t('nameAr')} *</label>
          <input name="nameAr" value="${esc(role?.nameAr || '')}" required />
        </div>
        <div class="field full">
          <label>${t('roleDescription')}</label>
          <textarea name="descriptionAr" rows="2">${esc(role?.descriptionAr || '')}</textarea>
        </div>
      </div>
      ${isRoleAdmin ? `
        <div class="role-modal-note" style="margin-top:15px;">
          ${choose('مدير النظام يملك صلاحيات الإدارة الشاملة [*] الكاملة على كافة جوانب النظام والشركة ولا يمكن تقليصها.', 'The system administrator always keeps full root privileges [*] across all aspects of the system.')}
        </div>
      ` : `
        ${selectAllControls}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${categoriesHtml}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${icon('check', 14)} ${role ? t('save') : t('create')}</button>
      </div>
    </form>
  `;

  document.getElementById('modal-root').innerHTML = modalShell(
    role ? choose('تعديل الدور والصلاحيات', 'Edit role & permissions') : t('addRole'),
    choose('تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.', 'Define granular permissions and workspace access levels for this role.'),
    form,
    'role',
    'modal-lg'
  );

  // Wire up Select All / Deselect All
  const modalRoot = document.getElementById('modal-root');
  if (modalRoot) {
    const btnSelectAll = modalRoot.querySelector('#btn-perm-select-all');
    const btnDeselectAll = modalRoot.querySelector('#btn-perm-deselect-all');
    if (btnSelectAll) {
      btnSelectAll.addEventListener('click', () => {
        modalRoot.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(cb => cb.checked = true);
      });
    }
    if (btnDeselectAll) {
      btnDeselectAll.addEventListener('click', () => {
        modalRoot.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(cb => cb.checked = false);
      });
    }
  }
}

export function openUserModal(user = null) {
  if (user?.id === 'usr_ahmad' && state.data?.user?.id !== 'usr_ahmad') {
    return showToast(choose('لا يمكن تعديل حساب مدير ومطور النظام.', 'System Developer account is protected.'), true);
  }
  if (!user && !isAdmin() && !can('manage_users')) return showToast(t('adminOnly'), true);
  const permissionOnly = !isAdmin() && !can('manage_users');
  const locked = permissionOnly ? 'disabled' : '';
  const emailLocked = (permissionOnly || (Boolean(user) && !isAdmin())) ? 'disabled' : '';
  const callerPerms = new Set(state.data?.role?.permissions || []);
  const callerIsAdmin = isAdmin() || callerPerms.has('*');
  const availableRoles = (state.data?.roles || []).filter((role) => {
    if (callerIsAdmin) return true;
    // Always preserve the user's currently assigned role so editing never silently downgrades it in <select>
    if (user && role.id === user.roleId) return true;
    if (['admin', 'owner', 'superadmin'].includes(role.id)) return false;
    const targetPerms = Array.isArray(role.permissions) ? role.permissions : [];
    if (targetPerms.includes('*')) return false;
    return targetPerms.every(p => can(p));
  });
  const form = `<form id="user-form" data-user-id="${esc(user?.id || '')}" data-permission-only="${permissionOnly}"><div class="form-grid"><div class="field full"><label>${t('nameAr')}</label><input name="name" value="${esc(user?.name || '')}" ${locked} required /></div><div class="field"><label>${t('jobTitle')}</label><input name="jobTitleAr" value="${esc(user?.jobTitleAr || '')}" ${locked} /></div><div class="field"><label>${t('email')}</label><input name="email" type="email" value="${esc(user?.email || '')}" placeholder="name@darc.com" ${emailLocked} /></div><div class="field"><label>${choose('رقم الواتساب للتنبيهات', 'WhatsApp Phone')}</label><input name="phone" type="tel" dir="ltr" value="${esc(user?.phone || user?.customFields?.phone || '')}" placeholder="${choose('مثال: +966501234567', 'e.g. +966501234567')}" pattern="^\\+?[0-9]{7,16}$" ${locked} /></div><div class="field"><label>${t('role')}</label><select name="roleId">${availableRoles.map((role) => `<option value="${esc(role.id)}" ${user?.roleId === role.id ? 'selected' : ''}>${esc(choose(role.nameAr, role.nameEn))}</option>`).join('')}</select></div></div><div class="field-hint">${permissionOnly ? choose('يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.', 'Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator.') : choose('إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.', 'If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.')}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button><button type="submit" class="btn btn-primary">${icon('check', 14)} ${user ? (permissionOnly ? choose('حفظ الصلاحية', 'Save permission') : t('save')) : t('create')}</button></div></form>`;
  document.getElementById('modal-root').innerHTML = modalShell(user ? (permissionOnly ? choose('تعديل صلاحية الحساب', 'Change account permission') : choose('تعديل حساب العضو', 'Edit member account')) : t('addMember'), choose('الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.', 'The role defines what this member can see and change across projects.'), form, 'user');
}
