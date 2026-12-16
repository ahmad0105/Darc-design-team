import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, statusDot } from '../../core/utils.js';
import { getClientTelemetrySnapshot, getNetworkLatencyDiagnostics } from '../../core/telemetry.js';
import { isDemoSession } from '../../core/realtime.js';

const ANALYTICS_CACHE_KEY = 'darc_analytics_cache_v2';
const STALE_TTL_MS = 30000;

let _cachedAnalytics = null;
let _lastFetchedAt = 0;
let _inFlightPromise = null;
let _lastRenderedSig = '';

if (typeof window !== 'undefined') {
  window.addEventListener('darc:session-cleared', () => {
    _cachedAnalytics = null;
    _lastFetchedAt = 0;
    _inFlightPromise = null;
    _lastRenderedSig = '';
  });
}

try {
  if (typeof sessionStorage !== 'undefined') {
    const saved = sessionStorage.getItem(ANALYTICS_CACHE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.data && typeof parsed.data === 'object') {
        _cachedAnalytics = parsed.data;
        _lastFetchedAt = Number(parsed.ts) || 0;
      }
    }
  }
} catch (e) {}

export function getDemoAnalyticsFallback() {
  const timeframes = {
    today: { visits: 42, uniqueVisitors: 18, labelAr: 'اليوم', labelEn: 'Today' },
    thisWeek: { visits: 186, uniqueVisitors: 74, labelAr: 'هذا الأسبوع', labelEn: 'This Week' },
    thisMonth: { visits: 384, uniqueVisitors: 162, labelAr: 'هذا الشهر', labelEn: 'This Month' },
    thisYear: { visits: 1482, uniqueVisitors: 628, labelAr: 'هذا العام', labelEn: 'This Year' }
  };
  return {
    isDemo: true,
    timeframes,
    stats: {
      totalVisits: 1482,
      uniqueVisitors: 628,
      activeSessions: 14,
      timeframes,
      avgTimeSpentFormattedAr: '9 دقائق و 15 ثانية',
      avgTimeSpentFormattedEn: '9m 15s',
      healthScore: '100%',
      crashFreeRate: '99.9%',
      bounceRate: '11.8%',
      returnRate: '72.4%',
      edgeLatency: '24ms',
      avgEdgeLatencyMs: 24,
      activeAnomaliesCount: 0,
      totalAnomaliesLogged: 1
    },
    countries: [
      { code: 'AE', nameAr: 'الإمارات العربية المتحدة', nameEn: 'United Arab Emirates', visits: 652, percent: 44.0 },
      { code: 'SA', nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', visits: 485, percent: 32.7 },
      { code: 'QA', nameAr: 'دولة قطر', nameEn: 'Qatar', visits: 148, percent: 10.0 },
      { code: 'KW', nameAr: 'دولة الكويت', nameEn: 'Kuwait', visits: 95, percent: 6.4 },
      { code: 'BH', nameAr: 'مملكة البحرين', nameEn: 'Bahrain', visits: 58, percent: 3.9 },
      { code: 'OM', nameAr: 'سلطنة عمان', nameEn: 'Oman', visits: 44, percent: 3.0 }
    ],
    cities: [
      { name: 'Dubai', visits: 420 },
      { name: 'Riyadh', visits: 310 },
      { name: 'Abu Dhabi', visits: 232 },
      { name: 'Doha', visits: 148 },
      { name: 'Jeddah', visits: 125 },
      { name: 'Kuwait City', visits: 95 }
    ],
    devices: { desktop: 934, mobile: 474, tablet: 74 },
    os: { macOS: 680, Windows: 490, iOS: 212, Android: 100 },
    durations: { under1m: 110, from1to5m: 340, from5to15m: 680, over15m: 352 },
    recentAnomalies: [
      {
        id: 'anom_demo_01',
        type: 'HighMemorySpike',
        severity: 'medium',
        status: 'resolved',
        titleAr: 'ارتفاع مؤقت في استهلاك الذاكرة (HighMemorySpike)',
        titleEn: 'Transient Memory Spike (HighMemorySpike)',
        detailAr: 'ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.',
        detailEn: 'Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.',
        city: 'Dubai',
        countryCode: 'AE',
        deviceType: 'Desktop',
        ip: '198.51.100.42',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
      }
    ]
  };
}

function computeDataSignature(data) {
  if (!data) return 'null';
  try {
    return JSON.stringify({
      isDemo: Boolean(data.isDemo),
      stats: data.stats,
      timeframes: data.timeframes,
      countries: data.countries,
      cities: data.cities,
      devices: data.devices,
      os: data.os,
      durations: data.durations,
      anomalies: (data.recentAnomalies || []).map(a => `${a.id}:${a.status}:${a.timestamp}`)
    });
  } catch (e) {
    return String(Date.now());
  }
}

function patchAnalyticsDomInPlace() {
  if (typeof document === 'undefined') return;
  if (state.view !== 'settings' || state.settingsSection !== 'analytics') return;
  const root = document.getElementById('analytics-dashboard-root');
  if (!root) return;
  const isDemo = isDemoSession();
  const data = (isDemo && (!_cachedAnalytics || !_cachedAnalytics.isDemo))
    ? getDemoAnalyticsFallback()
    : (_cachedAnalytics && Boolean(_cachedAnalytics.isDemo) === isDemo ? _cachedAnalytics : null);
  const nextSig = computeDataSignature(data);
  if (nextSig === _lastRenderedSig && root.dataset.loaded === 'true') {
    return; // Zero DOM churn when data is unchanged
  }
  root.innerHTML = renderAnalyticsInnerHtml(data, isDemo, false);
  root.dataset.loaded = data ? 'true' : 'false';
  _lastRenderedSig = nextSig;
}

export async function fetchAnalyticsData(force = false) {
  const isDemo = isDemoSession();
  const now = Date.now();
  const cacheMatchesMode = _cachedAnalytics && Boolean(_cachedAnalytics.isDemo) === isDemo;

  if (!force && cacheMatchesMode && (now - _lastFetchedAt) < STALE_TTL_MS) {
    return _cachedAnalytics;
  }
  if (_inFlightPromise && !force) {
    return _inFlightPromise;
  }

  _inFlightPromise = api('/api/telemetry/analytics', { silent: true })
    .then((res) => {
      if (res && res.data) {
        _cachedAnalytics = res.data;
        _lastFetchedAt = Date.now();
        if (!isDemo && !res.data.isDemo) {
          try {
            if (typeof sessionStorage !== 'undefined') {
              sessionStorage.setItem(ANALYTICS_CACHE_KEY, JSON.stringify({ ts: _lastFetchedAt, data: res.data }));
            }
          } catch (e) {}
        }
        patchAnalyticsDomInPlace();
      }
      return _cachedAnalytics;
    })
    .catch((err) => {
      console.warn('[Analytics] Failed to fetch remote analytics:', err);
      if (isDemo) {
        _cachedAnalytics = getDemoAnalyticsFallback();
        patchAnalyticsDomInPlace();
      }
      return _cachedAnalytics;
    })
    .finally(() => {
      _inFlightPromise = null;
    });

  return _inFlightPromise;
}

function computePercentages(mapObj) {
  const entries = Object.entries(mapObj || {}).map(([k, v]) => [k, Number(v) || 0]);
  const total = entries.reduce((sum, [, v]) => sum + v, 0);
  return {
    total,
    items: entries.map(([key, count]) => ({
      key,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0
    }))
  };
}

function renderAnalyticsInnerHtml(data, isDemo, isColdLoading) {
  const clientSnapshot = getClientTelemetrySnapshot();
  const netDiag = getNetworkLatencyDiagnostics();

  const stats = data?.stats || {
    totalVisits: 0,
    uniqueVisitors: 0,
    activeSessions: 0,
    avgTimeSpentFormattedAr: '0 ثانية',
    avgTimeSpentFormattedEn: '0s',
    healthScore: '100%',
    crashFreeRate: '100%',
    bounceRate: '0%',
    returnRate: '0%',
    edgeLatency: null,
    avgEdgeLatencyMs: 0,
    activeAnomaliesCount: 0,
    totalAnomaliesLogged: 0
  };

  const timeframes = data?.timeframes || stats?.timeframes || {
    today: { visits: 0, uniqueVisitors: 0, labelAr: 'اليوم', labelEn: 'Today' },
    thisWeek: { visits: 0, uniqueVisitors: 0, labelAr: 'هذا الأسبوع', labelEn: 'This Week' },
    thisMonth: { visits: 0, uniqueVisitors: 0, labelAr: 'هذا الشهر', labelEn: 'This Month' },
    thisYear: { visits: 0, uniqueVisitors: 0, labelAr: 'هذا العام', labelEn: 'This Year' }
  };

  const countries = Array.isArray(data?.countries) ? data.countries : [];
  const cities = Array.isArray(data?.cities) ? data.cities : [];
  const anomalies = Array.isArray(data?.recentAnomalies) ? data.recentAnomalies : [];
  const currentDeviceMem = clientSnapshot.memoryMb || 42.5;

  // Dynamic Devices breakdown (no hardcoded 63%/32%/5%!)
  const devMap = data?.devices || { desktop: 0, mobile: 0, tablet: 0 };
  const devTotal = (Number(devMap.desktop) || 0) + (Number(devMap.mobile) || 0) + (Number(devMap.tablet) || 0);
  const desktopPct = devTotal > 0 ? Math.round(((Number(devMap.desktop) || 0) / devTotal) * 100) : 0;
  const mobilePct = devTotal > 0 ? Math.round(((Number(devMap.mobile) || 0) / devTotal) * 100) : 0;
  const tabletPct = devTotal > 0 ? Math.max(0, 100 - desktopPct - mobilePct) : 0;

  // Dynamic OS breakdown
  const osBreakdown = computePercentages(data?.os || {});
  const osSorted = [...osBreakdown.items].sort((a, b) => b.count - a.count);

  // Dynamic Dwell Time breakdown
  const durMap = data?.durations || { under1m: 0, from1to5m: 0, from5to15m: 0, over15m: 0 };
  const durTotal = (Number(durMap.under1m) || 0) + (Number(durMap.from1to5m) || 0) + (Number(durMap.from5to15m) || 0) + (Number(durMap.over15m) || 0);
  const dwellRows = [
    { key: 'under1m', labelAr: 'أقل من دقيقة (زيارة سريعة)', labelEn: 'Under 1 min', count: Number(durMap.under1m) || 0 },
    { key: 'from1to5m', labelAr: 'من 1 إلى 5 دقائق (مراجعة سريعة)', labelEn: '1 to 5 mins', count: Number(durMap.from1to5m) || 0 },
    { key: 'from5to15m', labelAr: 'من 5 إلى 15 دقيقة (عمل هندسي مركز)', labelEn: '5 to 15 mins', count: Number(durMap.from5to15m) || 0 },
    { key: 'over15m', labelAr: 'أكثر من 15 دقيقة (جلسات مطولة)', labelEn: 'Over 15 mins', count: Number(durMap.over15m) || 0 }
  ].map(r => ({ ...r, percent: durTotal > 0 ? Math.round((r.count / durTotal) * 100) : 0 }));
  const maxDwellPct = Math.max(0, ...dwellRows.map(r => r.percent));

  // Real measured latency (prefer real server avgEdgeLatencyMs, fallback to client measured RTT)
  const realLatencyMs = (Number(stats.avgEdgeLatencyMs) > 0 && Number(stats.avgEdgeLatencyMs) < 10000)
    ? Math.round(Number(stats.avgEdgeLatencyMs))
    : (netDiag.rttMs && netDiag.rttMs < 10000 ? netDiag.rttMs : null);
  const latencyDisplay = realLatencyMs ? `${realLatencyMs}ms` : (isDemo ? (stats.edgeLatency || '24ms') : choose('قيد القياس', 'Measuring'));

  const lastSyncLabel = _lastFetchedAt
    ? new Date(_lastFetchedAt).toLocaleTimeString(state.lang === 'ar' ? 'ar-SA' : 'en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : '';

  const tfCards = [
    { key: 'today', badge: '24h', tone: 'mint', data: timeframes.today, fallbackAr: 'اليوم', fallbackEn: 'Today' },
    { key: 'thisWeek', badge: '7d', tone: 'blue', data: timeframes.thisWeek, fallbackAr: 'هذا الأسبوع', fallbackEn: 'This Week' },
    { key: 'thisMonth', badge: '30d', tone: 'amber', data: timeframes.thisMonth, fallbackAr: 'هذا الشهر', fallbackEn: 'This Month' },
    { key: 'thisYear', badge: '365d', tone: 'purple', data: timeframes.thisYear, fallbackAr: 'هذا العام', fallbackEn: 'This Year' }
  ];

  return `
      ${isDemo ? `
        <div class="analytics-banner obs-demo-banner">
          <span class="obs-banner-icon">${icon('chart', 20)}</span>
          <div class="obs-banner-copy">
            <div class="obs-banner-title">
              ${choose('بيئة العرض التجريبية — مؤشرات ورسوم بيانية محاكاة (Showcase Telemetry)', 'Demo Showcase Sandbox — Simulated Telemetry & Metrics')}
            </div>
            <div class="obs-banner-sub">
              ${choose('الأرقام والإحصائيات المعروضة في هذا القسم هي نماذج محاكاة توضيحية لبيئة العرض ومفصولة تماماً عن الزيارات والبيانات الحقيقية للمنصة.', 'The metrics and statistics displayed here are high-fidelity showcase simulations completely isolated from real production traffic.')}
            </div>
          </div>
          <span class="obs-demo-pill">${choose('بيانات محاكاة 100%', '100% Mock Data')}</span>
        </div>
      ` : ''}

      <div class="obs-hero-header">
        <div class="obs-hero-copy">
          <div class="obs-title-row">
            <h2>${choose('مراقبة الأداء، الزيارات الحقيقية وصحة الأجهزة', 'Live Observability, Traffic & Device Health')}</h2>
            <span class="obs-live-pill">
              ${statusDot('active')} ${choose('فلترة تكرار IP نشطة', 'IP Deduplication Active')}
            </span>
            ${lastSyncLabel ? `<span class="obs-sync-ts">${icon('clock', 11)} ${esc(lastSyncLabel)}</span>` : ''}
          </div>
          <p>${choose('لوحة مراقبة مؤسسية تقيس حركة الزوار الفريدين، مدة الجلسات الصافية، سرعة الاستجابة الحقيقية، واستقرار الأجهزة.', 'Enterprise telemetry measuring unique visitors, active dwell time, real edge RTT, and device resource stability.')}</p>
        </div>
        <div class="obs-hero-actions">
          <button type="button" class="btn btn-sm btn-soft obs-action-warn" data-action="test-anomaly-alert" title="${choose('محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار', 'Simulate resource anomaly and trigger instant alert notification')}">
            ${icon('alert', 13)} ${choose('فحص إنذار الموارد', 'Test Anomaly')}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics">
            ${icon('refresh', 13)} ${choose('تحديث المؤشرات', 'Refresh Live')}
          </button>
        </div>
      </div>

      <!-- 0. Time-Sliced Visitor Analytics -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${icon('clock', 16)}</span>
              ${choose('إحصائيات الدخول والزيارات حسب الفترات الزمنية', 'Time-Sliced Visitor Analytics')}
            </h3>
            <p class="obs-panel-sub">
              ${choose('يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية بدون تضخيم.', 'Unique visitor IPs are deduplicated strictly once per calendar window.')}
            </p>
          </div>
          <span class="obs-pill-subtle">
            ${icon('check', 12)} ${choose('بيانات فعلية بدون تكرار', 'Strict Deduplication')}
          </span>
        </div>

        <div class="obs-timeframe-grid ${isColdLoading ? 'is-loading' : ''}">
          ${tfCards.map((tf) => {
            const visits = Number(tf.data?.visits) || 0;
            const uniques = Number(tf.data?.uniqueVisitors) || 0;
            const uniqueRatio = visits > 0 ? Math.min(100, Math.round((uniques / visits) * 100)) : 0;
            return `
              <div class="obs-tf-card tone-${tf.tone}">
                <div class="obs-tf-head">
                  <span class="obs-tf-label">${choose(tf.data?.labelAr || tf.fallbackAr, tf.data?.labelEn || tf.fallbackEn)}</span>
                  <span class="obs-tf-badge tone-${tf.tone}">${tf.badge}</span>
                </div>
                <div class="obs-tf-metric-row">
                  <div class="obs-tf-value">${isColdLoading ? '—' : visits.toLocaleString()}</div>
                  <span class="obs-tf-unit">${choose('زيارة', 'visits')}</span>
                </div>
                <div class="obs-tf-bar-track">
                  <div class="obs-tf-bar-fill tone-${tf.tone}" style="width:${isColdLoading ? 0 : uniqueRatio}%;"></div>
                </div>
                <div class="obs-tf-sub">
                  <span>${icon('user', 12)}</span>
                  <span>${isColdLoading ? '—' : uniques.toLocaleString()} ${choose('IP فريد', 'Unique IPs')}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 1. Primary KPI Bento Grid -->
      <div class="obs-kpi-grid ${isColdLoading ? 'is-loading' : ''}">
        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${choose('إجمالي الزيارات المعتمدة', 'Verified Total Visits')}</span>
            <span class="analytics-kpi-icon teal">${icon('user', 14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value">${isColdLoading ? '—' : Math.max(Number(stats.totalVisits) || 0, Number(stats.uniqueVisitors) || 0, Number(timeframes.today?.visits) || 0).toLocaleString()}</div>
            <span class="obs-kpi-delta teal">${isColdLoading ? '' : `${(Number(stats.uniqueVisitors) || 0).toLocaleString()} ${choose('زائر فريد', 'uniques')}`}</span>
          </div>
          <div class="obs-kpi-foot live">
            ${statusDot('active')} ${isColdLoading ? '—' : (Number(stats.activeSessions) || 0)} ${choose('جلسة نشطة الآن', 'live sessions right now')}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${choose('متوسط مدة الزيارة الصافية', 'Avg Active Dwell Time')}</span>
            <span class="analytics-kpi-icon blue">${icon('clock', 14)}</span>
          </div>
          <div class="obs-kpi-value obs-kpi-value-sm">${isColdLoading ? '—' : esc(choose(stats.avgTimeSpentFormattedAr || '0 ثانية', stats.avgTimeSpentFormattedEn || '0s'))}</div>
          <div class="obs-kpi-foot">
            ${choose(`معدل الارتداد: ${stats.bounceRate || '0%'}`, `Bounce Rate: ${stats.bounceRate || '0%'}`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${choose('مؤشر استقرار الأجهزة', 'Device Stability Score')}</span>
            <span class="analytics-kpi-icon green">${icon('shield', 14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value green">${isColdLoading ? '—' : esc(stats.healthScore || '100%')}</div>
            <span class="obs-kpi-delta green">${statusDot('healthy')} ${esc(stats.crashFreeRate || '100%')} ${choose('بدون أعطال', 'Crash-Free')}</span>
          </div>
          <div class="obs-kpi-foot">
            ${choose(`ذاكرة جهازك: ${currentDeviceMem} MB`, `This Device Heap: ${currentDeviceMem} MB`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${choose('زمن استجابة السحابة والعودة', 'Cloud RTT & Retention')}</span>
            <span class="analytics-kpi-icon amber">${icon('trendingUp', 14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value" dir="ltr">${esc(latencyDisplay)}</div>
            <span class="obs-kpi-delta teal">${esc(stats.returnRate || '0%')} ${choose('معدل العودة', 'Return')}</span>
          </div>
          <div class="obs-kpi-foot">
            ${choose('قياس حي عبر Cloudflare Edge Workers', 'Live Cloudflare Edge RTT telemetry')}
          </div>
        </div>
      </div>

      <!-- 2. Geo Traffic & Platform Breakdown -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${icon('globe', 16)}</span>
              ${choose('التوزيع الجغرافي والمنصات (Cloudflare Edge)', 'Geographic & Platform Breakdown')}
            </h3>
            <p class="obs-panel-sub">
              ${choose('تحديد الدول والمدن والأجهزة وأنظمة التشغيل تلقائياً من ترويسات الحافة السحابية.', 'Automatically attributed from Cloudflare Edge geolocation and session telemetry.')}
            </p>
          </div>
        </div>

        <div class="obs-geo-grid">
          <!-- Countries Column -->
          <div class="obs-countries-col">
            <div class="obs-subhead">${choose('توزيع الزيارات حسب الدولة', 'Traffic by Country')}</div>
            ${countries.length ? `
              <div class="analytics-countries-list">
                ${countries.map(c => {
                  const pct = Math.min(100, Math.max(0, Number(c.percent) || 0));
                  return `
                    <div class="obs-country-row">
                      <div class="obs-country-top">
                        <span class="obs-country-name">
                          <span class="obs-country-code">${esc(c.code || 'GL')}</span>
                          <span>${esc(choose(c.nameAr || c.nameEn || '', c.nameEn || c.nameAr || ''))}</span>
                        </span>
                        <span class="obs-country-val">${Number(c.visits || 0).toLocaleString()} <small>(${pct}%)</small></span>
                      </div>
                      <div class="obs-bar-track">
                        <div class="obs-bar-fill" style="width:${pct}%;"></div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="obs-empty-inline">
                ${icon('globe', 18)}
                <span>${isColdLoading ? choose('جاري تحميل بيانات الدول...', 'Loading geographic traffic...') : choose('لا توجد زيارات جغرافية مسجلة في هذه الفترة بعد.', 'No geographic visits recorded in this window yet.')}</span>
              </div>
            `}
          </div>

          <!-- Cities, Devices, OS & Dwell Column -->
          <div class="obs-meta-box">
            <div class="obs-meta-block">
              <div class="obs-subhead">${choose('أبرز المدن زيارة', 'Top Visiting Cities')}</div>
              ${cities.length ? `
                <div class="obs-city-chips">
                  ${cities.map(ct => `
                    <span class="obs-city-chip">
                      ${icon('pin', 11)}
                      <span>${esc(ct.name || '')}</span>
                      <strong>${Number(ct.visits || 0).toLocaleString()}</strong>
                    </span>
                  `).join('')}
                </div>
              ` : `<div class="obs-empty-muted">${choose('لا توجد مدن مسجلة بعد', 'No city data recorded yet')}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${choose('توزيع الأجهزة المستخدمة', 'Device Breakdown')}</div>
              <div class="obs-devices-grid">
                <div class="obs-device-card">
                  <div class="obs-device-icon">${icon('grid', 16)}</div>
                  <div class="obs-device-pct">${desktopPct}%</div>
                  <div class="obs-device-label">${choose('سطح المكتب', 'Desktop')}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${icon('phone', 16)}</div>
                  <div class="obs-device-pct">${mobilePct}%</div>
                  <div class="obs-device-label">${choose('الهواتف', 'Mobile')}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${icon('layers', 16)}</div>
                  <div class="obs-device-pct">${tabletPct}%</div>
                  <div class="obs-device-label">${choose('الأجهزة اللوحية', 'Tablet')}</div>
                </div>
              </div>
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${choose('أنظمة التشغيل', 'Operating Systems')}</div>
              ${osSorted.length && osBreakdown.total > 0 ? `
                <div class="obs-os-grid">
                  ${osSorted.map(item => `
                    <div class="obs-os-pill">
                      <span class="obs-os-name">${esc(item.key)}</span>
                      <strong class="obs-os-pct">${item.percent}%</strong>
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="obs-empty-muted">${choose('لا توجد بيانات أنظمة تشغيل بعد', 'No OS breakdown recorded yet')}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${choose('توزيع وقت البقاء الفعلي', 'Active Dwell Distribution')}</div>
              <div class="obs-dwell-list">
                ${dwellRows.map(r => `
                  <div class="obs-dwell-row ${r.percent > 0 && r.percent === maxDwellPct ? 'is-top' : ''}">
                    <div class="obs-dwell-top">
                      <span>${choose(r.labelAr, r.labelEn)}</span>
                      <strong>${r.percent}%</strong>
                    </div>
                    <div class="obs-bar-track sm">
                      <div class="obs-bar-fill" style="width:${r.percent}%;"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Resource Anomalies & Incident Bridge -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${icon('shield', 16)}</span>
              ${choose('سجل تحسس الأخطاء واستهلاك الموارد الزائد', 'Resource Anomaly & Stability Log')}
            </h3>
            <p class="obs-panel-sub">
              ${choose('يراقب استهلاك ذاكرة الـ Heap وتكرار الأخطاء والضغط المفاجئ ويرسل تنبيهات فورية للإدارة.', 'Monitors heap memory spikes, error bursts, and CPU long tasks with automated alerting.')}
            </p>
          </div>
          <div class="obs-panel-actions">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics">
              ${icon('bug', 13)} <span>${choose('مستكشف حوادث المستخدمين', 'User Incident Explorer')}</span> ${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrow', 12)}
            </button>
            <span class="status-badge ${anomalies.some(a => a.status === 'active') ? 'urgent' : 'done'}">
              ${anomalies.some(a => a.status === 'active') ? choose('حالات تستدعي المتابعة', 'Active Anomalies') : choose('أداء مثالي ومستقر', 'Optimal Performance')}
            </span>
          </div>
        </div>

        <div class="analytics-anomalies-list">
          ${anomalies.length ? anomalies.map(a => `
            <div class="analytics-anomaly-card ${a.status === 'active' ? 'is-active' : ''}">
              <span class="obs-anom-icon ${a.status === 'active' ? 'is-active' : 'is-resolved'}">
                ${a.status === 'active' ? icon('alert', 18) : icon('success', 18)}
              </span>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${a.status === 'active' ? 'var(--red)' : 'var(--ink)'};">${esc(choose(a.titleAr || a.type || '', a.titleEn || a.type || ''))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    ${a.ip ? `<span class="obs-mono-chip" dir="ltr">${esc(a.ip)}</span>` : ''}
                    <span style="font-size:11px;color:var(--muted);">${a.timestamp && !isNaN(new Date(a.timestamp).getTime()) ? new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${esc(choose(a.detailAr || a.descriptionAr || '', a.detailEn || a.descriptionEn || ''))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  ${(a.city || a.countryCode) ? `<span style="display:inline-flex;align-items:center;gap:4px;">${icon('pin', 11)} ${esc([a.city, a.countryCode].filter(Boolean).join(', '))}</span>` : ''}
                  ${a.deviceType ? `<span style="display:inline-flex;align-items:center;gap:4px;">${icon('grid', 11)} ${esc(a.deviceType)}</span>` : ''}
                  <span style="font-weight:600;color:${a.status === 'active' ? 'var(--red)' : 'var(--mint-strong)'};">${a.status === 'active' ? choose('قيد التدخل الوقائي', 'Mitigating') : choose('تمت المعالجة', 'Resolved')}</span>
                </div>
              </div>
            </div>
          `).join('') : `
            <div class="obs-empty-inline">
              ${icon('success', 18)}
              <span>${choose('لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.', 'No abnormal resource consumption recorded. System operating at peak efficiency.')}</span>
            </div>
          `}
        </div>
      </div>
  `;
}

export function renderAnalyticsSection() {
  const isDemo = isDemoSession();
  const hasMatchingCache = _cachedAnalytics && Boolean(_cachedAnalytics.isDemo) === isDemo;
  const data = isDemo
    ? (hasMatchingCache ? _cachedAnalytics : getDemoAnalyticsFallback())
    : (hasMatchingCache ? _cachedAnalytics : null);

  // Trigger stale-while-revalidate background fetch (deduplicated, patches DOM in-place without full re-render)
  fetchAnalyticsData(false);

  _lastRenderedSig = computeDataSignature(data);

  return `
    <section class="setting-section analytics-section obs-enterprise" id="analytics-dashboard-root" data-loaded="${data ? 'true' : 'false'}">
      ${renderAnalyticsInnerHtml(data, isDemo, !data && !isDemo)}
    </section>
  `;
}
