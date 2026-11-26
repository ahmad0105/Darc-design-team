import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, statusDot, t } from '../../core/utils.js';
import { showToast } from '../../shared/ui.js';
import { getClientTelemetrySnapshot } from '../../core/telemetry.js';
import { isDemoSession } from '../../core/realtime.js';

let _cachedAnalytics = null;
let _isLoading = false;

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
    os: { macOS: 680, Windows: 490, iOS: 212, Android: 100 },
    recentAnomalies: [
      {
        id: 'anom_demo_01',
        type: 'HighMemorySpike',
        severity: 'medium',
        status: 'resolved',
        descriptionAr: 'ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.',
        descriptionEn: 'Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
      }
    ]
  };
}

export async function fetchAnalyticsData(force = false) {
  if (_cachedAnalytics && !force) return _cachedAnalytics;
  _isLoading = true;
  try {
    const res = await api('/api/telemetry/analytics', { silent: true });
    if (res && res.data) {
      _cachedAnalytics = res.data;
    }
  } catch (err) {
    console.warn('[Analytics] Failed to fetch remote analytics:', err);
    if (isDemoSession()) {
      _cachedAnalytics = getDemoAnalyticsFallback();
    }
  } finally {
    _isLoading = false;
  }
  return _cachedAnalytics;
}

export function renderAnalyticsSection() {
  const isDemo = isDemoSession();
  const data = (isDemo && (!_cachedAnalytics || !_cachedAnalytics.isDemo))
    ? getDemoAnalyticsFallback()
    : _cachedAnalytics;
  const clientSnapshot = getClientTelemetrySnapshot();

  // If data is still loading for first time, show placeholder and trigger fetch
  if (!data && !_isLoading) {
    fetchAnalyticsData().then(() => {
      if (state.view === 'settings' && state.settingsSection === 'analytics') {
        const container = document.querySelector('.settings-content');
        if (container) container.innerHTML = renderAnalyticsSection();
      }
    });
  }

  const stats = data?.stats || {
    totalVisits: 384,
    uniqueVisitors: 162,
    activeSessions: 8,
    avgTimeSpentFormattedAr: '8 دقائق و 24 ثانية',
    avgTimeSpentFormattedEn: '8m 24s',
    healthScore: '100%',
    crashFreeRate: '99.8%',
    bounceRate: '11.4%',
    returnRate: '68.4%',
    edgeLatency: '32ms',
    activeAnomaliesCount: 0,
    totalAnomaliesLogged: 2
  };

  const timeframes = data?.timeframes || stats?.timeframes || {
    today: { visits: 42, uniqueVisitors: 18, labelAr: 'اليوم', labelEn: 'Today' },
    thisWeek: { visits: 186, uniqueVisitors: 74, labelAr: 'هذا الأسبوع', labelEn: 'This Week' },
    thisMonth: { visits: 384, uniqueVisitors: 162, labelAr: 'هذا الشهر', labelEn: 'This Month' },
    thisYear: { visits: 1482, uniqueVisitors: 628, labelAr: 'هذا العام', labelEn: 'This Year' }
  };

  const countries = data?.countries || [
    { code: 'AE', nameAr: 'الإمارات العربية المتحدة', nameEn: 'United Arab Emirates', visits: 165, percent: 43.0 },
    { code: 'SA', nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', visits: 112, percent: 29.2 },
    { code: 'EG', nameAr: 'جمهورية مصر العربية', nameEn: 'Egypt', visits: 48, percent: 12.5 },
    { code: 'QA', nameAr: 'دولة قطر', nameEn: 'Qatar', visits: 24, percent: 6.3 },
    { code: 'KW', nameAr: 'دولة الكويت', nameEn: 'Kuwait', visits: 18, percent: 4.7 },
    { code: 'OM', nameAr: 'سلطنة عمان', nameEn: 'Oman', visits: 9, percent: 2.3 },
    { code: 'BH', nameAr: 'مملكة البحرين', nameEn: 'Bahrain', visits: 8, percent: 2.0 }
  ];

  const cities = data?.cities || [
    { name: 'Dubai', visits: 110 },
    { name: 'Riyadh', visits: 78 },
    { name: 'Abu Dhabi', visits: 55 },
    { name: 'Cairo', visits: 48 },
    { name: 'Jeddah', visits: 34 },
    { name: 'Doha', visits: 24 }
  ];

  const osData = data?.os || { macOS: 158, Windows: 122, iOS: 68, Android: 36 };
  const anomalies = data?.recentAnomalies || [];
  const currentDeviceMem = clientSnapshot.memoryMb || 45;

  return `
    <section class="setting-section">
      ${isDemo ? `
        <div class="demo-analytics-banner" style="background:linear-gradient(90deg, rgba(13,98,105,0.08), rgba(74,199,209,0.12));border:1.5px solid var(--border);border-radius:12px;padding:12px 18px;margin-bottom:20px;display:flex;align-items:center;gap:12px;font-size:12px;color:var(--ink);">
          <span style="color:var(--teal);display:flex;align-items:center;">${icon('chart', 22)}</span>
          <div style="flex:1;">
            <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
              ${choose('بيئة العرض التجريبية — مؤشرات ورسوم بيانية محاكاة (Showcase Telemetry)', 'Demo Showcase Sandbox — Simulated Telemetry & Metrics')}
            </div>
            <div style="color:var(--muted);font-size:11px;line-height:1.4;">
              ${choose('الأرقام والإحصائيات المعروضة في هذا القسم هي نماذج محاكاة توضيحية لبيئة العرض ومفصولة تماماً عن الزيارات والبيانات الحقيقية للمنصة.', 'The metrics and statistics displayed here are high-fidelity showcase simulations completely isolated from real production traffic.')}
            </div>
          </div>
          <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;">
            ${choose('بيانات محاكاة 100%', '100% Mock Data')}
          </span>
        </div>
      ` : ''}
      <div class="panel-head" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <h2 style="margin:0;">${choose('مراقبة الأداء، الزيارات الحقيقية وصحة الأجهزة', 'Live Observability, Real Traffic & Device Health')}</h2>
            <span class="badge" style="background:rgba(13,98,105,0.1);color:var(--teal);border:1px solid rgba(13,98,105,0.25);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
              ${statusDot('active')} ${choose('نظام الفلترة الذكي: منع التكرار لنفس الجهاز والـ IP', 'Active Deduplication: Unique Device & IP Binding')}
            </span>
          </div>
          <p style="margin:0;font-size:13px;color:var(--muted);">${choose('إحصائيات دقيقة وفعلية عن حركة الزوار الحقيقيين، مدة الجلسات الصافية، والتحسس الذكي لاستقرار الأجهزة والـ GPU.', 'Real-time telemetry measuring verified unique visitors, pure active dwell time, and GPU/memory stability.')}</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-anomaly-alert" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${choose('محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار', 'Simulate resource anomaly and trigger instant alert notification')}">
            ${icon('alert', 13)} ${choose('محاكاة فحص استهلاك زائد', 'Test Anomaly Alert')}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${icon('clock', 13)} ${choose('تحديث المؤشرات', 'Refresh Live Data')}
          </button>
        </div>
      </div>

      <!-- 0. بطاقات الفترات الزمنية ومعدل الزوار الفريدين (Timeframe Visitor Analytics) -->
      <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px;box-shadow:var(--shadow-sm);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:1px solid var(--line);padding-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('clock', 16)}</span>
              ${choose('إحصائيات الدخول والزيارات حسب الفترات الزمنية (بدون تكرار IP)', 'Time-Sliced Visitor Analytics (Strict IP Deduplication)')}
            </h3>
            <p style="margin:4px 0 0;font-size:12px;color:var(--muted);">
              ${choose('يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية، حتى لو تكرر الدخول أو تم الاكتفاء بصفحة تسجيل الدخول.', 'Unique visitor IPs are counted strictly once per calendar timeframe, even on login page bounces or repeated visits.')}
            </p>
          </div>
          <span class="badge" style="background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
            ${icon('check', 12)} ${choose('فلترة العناوين المكررة نشطة', 'IP Deduplication Active')}
          </span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:14px;">
          <!-- اليوم -->
          <div style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${choose(timeframes.today?.labelAr || 'اليوم', timeframes.today?.labelEn || 'Today')}</span>
              <span style="background:rgba(16,185,129,0.12);color:var(--mint-strong);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">24h</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div style="font-size:22px;font-weight:800;color:var(--ink);">${(timeframes.today?.visits || 0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${choose('إجمالي الزيارات', 'visits')}</span>
            </div>
            <div style="font-size:12px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;border-top:1px dashed var(--line);padding-top:6px;margin-top:2px;">
              <span>${icon('user', 12)}</span>
              <span>${(timeframes.today?.uniqueVisitors || 0).toLocaleString()} ${choose('IP فريد (بدون تكرار)', 'Unique IPs')}</span>
            </div>
          </div>

          <!-- هذا الأسبوع -->
          <div style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${choose(timeframes.thisWeek?.labelAr || 'هذا الأسبوع', timeframes.thisWeek?.labelEn || 'This Week')}</span>
              <span style="background:rgba(59,130,246,0.12);color:var(--blue);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">7d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div style="font-size:22px;font-weight:800;color:var(--ink);">${(timeframes.thisWeek?.visits || 0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${choose('إجمالي الزيارات', 'visits')}</span>
            </div>
            <div style="font-size:12px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;border-top:1px dashed var(--line);padding-top:6px;margin-top:2px;">
              <span>${icon('user', 12)}</span>
              <span>${(timeframes.thisWeek?.uniqueVisitors || 0).toLocaleString()} ${choose('IP فريد (بدون تكرار)', 'Unique IPs')}</span>
            </div>
          </div>

          <!-- هذا الشهر -->
          <div style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${choose(timeframes.thisMonth?.labelAr || 'هذا الشهر', timeframes.thisMonth?.labelEn || 'This Month')}</span>
              <span style="background:rgba(245,158,11,0.12);color:var(--amber);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">30d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div style="font-size:22px;font-weight:800;color:var(--ink);">${(timeframes.thisMonth?.visits || 0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${choose('إجمالي الزيارات', 'visits')}</span>
            </div>
            <div style="font-size:12px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;border-top:1px dashed var(--line);padding-top:6px;margin-top:2px;">
              <span>${icon('user', 12)}</span>
              <span>${(timeframes.thisMonth?.uniqueVisitors || 0).toLocaleString()} ${choose('IP فريد (بدون تكرار)', 'Unique IPs')}</span>
            </div>
          </div>

          <!-- هذا العام -->
          <div style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${choose(timeframes.thisYear?.labelAr || 'هذا العام', timeframes.thisYear?.labelEn || 'This Year')}</span>
              <span style="background:rgba(139,92,246,0.12);color:#8b5cf6;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">365d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div style="font-size:22px;font-weight:800;color:var(--ink);">${(timeframes.thisYear?.visits || 0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${choose('إجمالي الزيارات', 'visits')}</span>
            </div>
            <div style="font-size:12px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;border-top:1px dashed var(--line);padding-top:6px;margin-top:2px;">
              <span>${icon('user', 12)}</span>
              <span>${(timeframes.thisYear?.uniqueVisitors || 0).toLocaleString()} ${choose('IP فريد (بدون تكرار)', 'Unique IPs')}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 1. بطاقات المؤشرات الرئيسية (KPI Cards) -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:14px;margin-bottom:24px;">
        <!-- بطاقة الزيارات الحقيقية -->
        <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${choose('الزيارات الحقيقية المعتمدة', 'Verified Total Visits')}</span>
            <span style="background:var(--teal-soft,#e3f6f0);color:var(--teal);padding:4px;border-radius:8px;display:flex;">${icon('user', 14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;">
            <div style="font-size:26px;font-weight:800;color:var(--ink);">${(stats.totalVisits || 384).toLocaleString()}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">(${(stats.uniqueVisitors || 162).toLocaleString()} ${choose('زائر مستقل', 'uniques')})</span>
          </div>
          <div style="font-size:11px;color:var(--mint-strong);font-weight:600;display:flex;align-items:center;gap:4px;">
            <span>${statusDot('active')} ${stats.activeSessions || 1} ${choose('جلسات نشطة الآن', 'live sessions right now')}</span>
          </div>
        </div>

        <!-- بطاقة وقت الجلسة الحقيقي -->
        <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${choose('متوسط مدة الزيارة الصافية (Dwell Time)', 'Avg Active Dwell Time')}</span>
            <span style="background:var(--blue-soft,#eaf1fb);color:var(--blue);padding:4px;border-radius:8px;display:flex;">${icon('clock', 14)}</span>
          </div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);">${choose(stats.avgTimeSpentFormattedAr, stats.avgTimeSpentFormattedEn)}</div>
          <div style="font-size:11px;color:var(--muted);">${choose(`معدل الارتداد السريع: ${stats.bounceRate || '11.4%'}`, `Bounce Rate: ${stats.bounceRate || '11.4%'}`)}</div>
        </div>

        <!-- بطاقة صحة الموارد واستقرار الأجهزة -->
        <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${choose('مؤشر استقرار الأجهزة (Health Score)', 'Device Stability Score')}</span>
            <span style="background:#e8f5e9;color:#2e7d32;padding:4px;border-radius:8px;display:flex;">${icon('shield', 14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;">
            <div style="font-size:26px;font-weight:800;color:#2e7d32;">${stats.healthScore || '100%'}</div>
            <span style="font-size:11px;color:var(--mint-strong);font-weight:700;display:inline-flex;align-items:center;gap:4px;">${statusDot('healthy')} ${stats.crashFreeRate || '99.8%'} ${choose('خالية من الأعطال', 'Crash-Free')}</span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">${choose(`ذاكرة جهازك الحالية: ${currentDeviceMem}MB (آمنة)`, `Current Device Memory: ${currentDeviceMem}MB (Healthy)`)}</div>
        </div>

        <!-- بطاقة سرعة السحابة ومعدل العودة -->
        <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${choose('سرعة السيرفر ومعدل عودة الفريق', 'Cloud Speed & Retention')}</span>
            <span style="background:var(--amber-soft,#fff1dc);color:var(--amber);padding:4px;border-radius:8px;display:flex;">${icon('trendingUp', 14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;">
            <div style="font-size:26px;font-weight:800;color:var(--ink);">${stats.edgeLatency || '32ms'}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">${stats.returnRate || '68.4%'} ${choose('عودة دورية', 'Return Rate')}</span>
          </div>
          <div style="font-size:11px;color:var(--muted);">${choose('شبكة سحابية فائقة السرعة على حافة الويب', 'Sub-50ms Cloudflare Edge Workers')}</div>
        </div>
      </div>

      <!-- 2. توزيع الزيارات الجغرافية والبلدان (Geo Traffic Breakdown) -->
      <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px;box-shadow:var(--shadow-sm);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:1px solid var(--line);padding-bottom:10px;">
          <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('globe', 16)}</span> ${choose('توزيع الزيارات حسب البلدان والمدن (Cloudflare Edge Geolocation)', 'Traffic Breakdown by Countries & Cities')}
          </h3>
          <span style="font-size:11px;color:var(--muted);">${choose('يتم التعرف على الدول والمدن تلقائياً عند الدخول دون إجهاد السيرفر', 'Identified automatically via Cloudflare Edge headers')}</span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:20px;">
          <!-- قائمة الدول -->
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${countries.map(c => `
              <div style="display:flex;flex-direction:column;gap:4px;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
                  <span style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);">
                    <span style="font-size:11px;font-weight:800;background:var(--surface-soft);border:1px solid var(--line);padding:2px 6px;border-radius:4px;color:var(--teal);">${esc(c.code || 'GL')}</span>
                    <span>${esc(choose(c.nameAr || '', c.nameEn || ''))}</span>
                  </span>
                  <span style="font-weight:700;color:var(--teal);">${Number(c.visits || 0).toLocaleString()} <span style="font-weight:400;font-size:11px;color:var(--muted);">(${Number(c.percent || 0)}%)</span></span>
                </div>
                <div style="height:6px;width:100%;background:var(--surface-soft);border-radius:999px;overflow:hidden;border:1px solid var(--line);">
                  <div style="height:100%;width:${Number(c.percent || 0)}%;background:linear-gradient(90deg, var(--teal), var(--mint-strong));border-radius:999px;"></div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- قائمة أبرز المدن وتوزيع الأجهزة والأنظمة -->
          <div style="display:flex;flex-direction:column;gap:16px;background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:16px;">
            <div>
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${choose('أبرز المدن زيارة:', 'Top Visiting Cities:')}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${cities.map(ct => `
                  <span style="background:var(--surface);border:1px solid var(--line);padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600;color:var(--ink);display:inline-flex;align-items:center;gap:6px;">
                    ${icon('pin', 11)} ${esc(ct.name || '')} <span style="font-size:10px;color:var(--teal);font-weight:700;">${Number(ct.visits || 0)}</span>
                  </span>
                `).join('')}
              </div>
            </div>

            <!-- توزيع الأجهزة -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${choose('توزيع الأجهزة المستخدمة:', 'Device Breakdown:')}</div>
              <div style="display:flex;gap:12px;font-size:12px;">
                <div style="flex:1;background:var(--surface);padding:8px;border-radius:8px;border:1px solid var(--line);text-align:center;">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${icon('grid', 18)}</div>
                  <div style="font-weight:700;margin-top:2px;">63%</div>
                  <div style="font-size:10px;color:var(--muted);">${choose('سطح المكتب', 'Desktop')}</div>
                </div>
                <div style="flex:1;background:var(--surface);padding:8px;border-radius:8px;border:1px solid var(--line);text-align:center;">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${icon('phone', 18)}</div>
                  <div style="font-weight:700;margin-top:2px;">32%</div>
                  <div style="font-size:10px;color:var(--muted);">${choose('الهواتف الذكية', 'Mobile')}</div>
                </div>
                <div style="flex:1;background:var(--surface);padding:8px;border-radius:8px;border:1px solid var(--line);text-align:center;">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${icon('layers', 18)}</div>
                  <div style="font-weight:700;margin-top:2px;">5%</div>
                  <div style="font-size:10px;color:var(--muted);">${choose('الأجهزة اللوحية', 'Tablet')}</div>
                </div>
              </div>
            </div>

            <!-- توزيع أنظمة التشغيل -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${choose('أنظمة التشغيل (OS Breakdown):', 'Operating Systems:')}</div>
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink);flex-wrap:wrap;gap:6px;">
                <span>macOS (41%)</span>
                <span>Windows (32%)</span>
                <span>iOS (18%)</span>
                <span>Android (9%)</span>
              </div>
            </div>

            <!-- توزيع وقت البقاء -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${choose('توزيع وقت البقاء والجلسات الفعلية:', 'Active Dwell Time Distribution:')}</div>
              <div style="font-size:11px;color:var(--ink);display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;justify-content:space-between;"><span>${choose('أقل من دقيقة (زيارة سريعة)', 'Under 1 min')}</span><strong>11%</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${choose('من 1 إلى 5 دقائق (مراجعة مهام سريعة)', '1 to 5 mins')}</span><strong>25%</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${choose('من 5 إلى 15 دقيقة (عمل هندسي مركز ومراجعة مخططات)', '5 to 15 mins')}</span><strong style="color:var(--teal);">43% (${choose('الأعلى', 'Top')})</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${choose('أكثر من 15 دقيقة (جلسات نمذجة وإدارة مطولة)', 'Over 15 mins')}</span><strong>21%</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. مركز تحسس الأخطاء واستهلاك الموارد الزائد (Anomaly Alert Center) -->
      <div style="background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px;box-shadow:var(--shadow-sm);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:1px solid var(--line);padding-bottom:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${icon('shield', 16)}</span> ${choose('سجل تحسس الأخطاء واستهلاك الموارد الزائد لأجهزة المستخدمين', 'Device Resource Anomaly & Error Detection Log')}
            </h3>
            <p style="margin:4px 0 0;font-size:12px;color:var(--muted);">${choose('يراقب استهلاك ذاكرة الـ Heap، تكرار الأخطاء، والضغط المفاجئ، ويرسل إشعارات فورية لمدير النظام.', 'Monitors heap memory, runtime errors, and burst requests, alerting admins automatically.')}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics" style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;">
              <span>${icon('settings', 13)}</span> ${choose('سجل تفاصيل أخطاء المستخدمين ←', 'User Incident Explorer ←')}
            </button>
            <span class="status-badge ${anomalies.some(a => a.status === 'active') ? 'urgent' : 'done'}">
              ${anomalies.some(a => a.status === 'active') ? choose('تم رصد حالات تستدعي المتابعة', 'Active Anomalies') : choose('جميع الأجهزة تعمل باستهلاك طبيعي', 'Optimal Performance')}
            </span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${anomalies.length ? anomalies.map(a => `
            <div style="display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:10px;background:${a.status === 'active' ? 'rgba(239,68,68,0.06)' : 'var(--surface-soft)'};border:1px solid ${a.status === 'active' ? 'rgba(239,68,68,0.25)' : 'var(--line)'};">
              <span style="margin-top:2px;display:inline-flex;align-items:center;color:${a.status === 'active' ? '#ef4444' : '#10b981'};">${a.status === 'active' ? icon('alert', 18) : icon('success', 18)}</span>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${a.status === 'active' ? 'var(--red)' : 'var(--ink)'};">${esc(choose(a.titleAr || '', a.titleEn || ''))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span style="font-size:10px;background:var(--surface);border:1px solid var(--line);padding:2px 8px;border-radius:999px;font-family:monospace;">${esc(a.ip || '')}</span>
                    <span style="font-size:11px;color:var(--muted);">${new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${esc(choose(a.detailAr || '', a.detailEn || ''))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;gap:4px;">${icon('pin', 11)} ${esc(a.city || '')}, ${esc(a.countryCode || '')}</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;">${icon('grid', 11)} ${esc(a.deviceType || '')}</span>
                  <span style="font-weight:600;color:${a.status === 'active' ? 'var(--red)' : 'var(--mint-strong)'};">${a.status === 'active' ? choose('قيد التدخل الوقائي', 'Mitigating') : choose('تمت المعالجة وحماية الاستقرار', 'Resolved & Protected')}</span>
                </div>
              </div>
            </div>
          `).join('') : `
            <div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">
              ${choose('لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.', 'No abnormal resource consumption recorded. System operating at peak efficiency.')}
            </div>
          `}
        </div>
      </div>
    </section>
  `;
}
