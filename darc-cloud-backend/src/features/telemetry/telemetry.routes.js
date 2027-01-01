import { Hono } from 'hono';
import {
  recordTelemetryHeartbeat,
  getTelemetryAnalytics,
  getDemoTelemetryAnalytics,
  triggerManualAnomalyTest,
  recordErrorIncident,
  getIncidentsPerUser,
  resolveIncident,
  triggerManualIncidentTest
} from './telemetry.service.js';
import { sendEmail, getAlertRecipientEmail } from '../email/email.service.js';
import { getDB } from '../../core/db.js';
import { hasPermission, isGlobalAdmin } from '../../utils/permissions.js';
import { sanitizeString } from '../../core/validator.js';
import { getClientIp } from '../../core/rate-limit.js';

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

const canViewAnalytics = async (c) => {
  const roleId = c.get('roleId');
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (isGlobalAdmin(userId, roleId)) return true;
  return (await hasPermission(supabase, userId, roleId, 'manage_settings')) ||
         (await hasPermission(supabase, userId, roleId, 'view_audit_logs'));
};

const canManageDiagnostics = async (c) => {
  const roleId = c.get('roleId');
  const userId = c.get('userId');
  const supabase = c.get('supabase');
  if (isGlobalAdmin(userId, roleId)) return true;
  return await hasPermission(supabase, userId, roleId, 'manage_settings');
};

// Helper to extract device and browser from User-Agent
function parseClientInfo(userAgent = '') {
  const ua = userAgent.toLowerCase();
  let deviceType = 'desktop';
  if (/mobile|android|iphone|ipod/i.test(ua)) deviceType = 'mobile';
  else if (/tablet|ipad/i.test(ua)) deviceType = 'tablet';

  let browser = 'Unknown';
  if (ua.includes('edg/')) browser = 'Edge';
  else if (ua.includes('safari') && !ua.includes('chrome')) browser = 'Safari';
  else if (ua.includes('firefox')) browser = 'Firefox';
  else if (ua.includes('chrome') || ua.includes('chromium')) browser = 'Chrome';

  let os = 'Unknown';
  if (ua.includes('win')) os = 'Windows';
  else if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) os = 'iOS';
  else if (ua.includes('android')) os = 'Android';
  else if (ua.includes('mac os x') || ua.includes('macintosh')) os = 'macOS';
  else if (ua.includes('linux')) os = 'Linux';

  return { deviceType, browser, os };
}

// 1. Analytics & Telemetry Overview for Admins & Performance Monitoring
app.get('/analytics', async (c) => {
  if (!(await canViewAnalytics(c))) {
    return c.json({ error: 'غير مصرح لك بعرض لوحة التحليلات والمراقبة' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  if (isDemo) {
    const demoAnalytics = getDemoTelemetryAnalytics();
    return c.json({ ok: true, isDemo: true, data: demoAnalytics });
  }
  const analytics = getTelemetryAnalytics(c.env);
  return c.json({ ok: true, data: analytics });
});

// 2. Client Telemetry Heartbeat (Receives active session ping & resource stats)
app.post('/heartbeat', async (c) => {
  try {
    const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
    let body = {};
    try {
      body = await c.req.json();
    } catch (e) {
      try {
        const raw = await c.req.text();
        body = raw ? JSON.parse(raw) : {};
      } catch (err) {}
    }
    const authenticatedUserId = c.get('userId');
    const userId = authenticatedUserId || (body.userId === 'usr_demo' ? 'usr_demo' : 'anonymous');

    // Shield: Demo heartbeats must never pollute real production visitors or live sessions
    if (isDemo || userId === 'usr_demo' || body.isDemo) {
      c.set('isDemo', true);
      return c.json({ ok: true, isDemo: true, skipped: true, message: 'Demo heartbeat does not mutate production analytics' });
    }
    
    // Cloudflare Edge Geolocation detection
    const country = sanitizeString(String(c.req.header('cf-ipcountry') || c.req.raw?.cf?.country || body.country || 'AE')).slice(0, 10).toUpperCase() || 'AE';
    const city = sanitizeString(String(c.req.header('cf-ipcity') || c.req.raw?.cf?.city || body.city || (country === 'AE' ? 'Dubai' : 'Riyadh'))).slice(0, 80);
    const ip = getClientIp(c);
    const userAgent = c.req.header('user-agent') || '';
    const parsedClient = parseClientInfo(userAgent);
    const deviceType = ['desktop', 'mobile', 'tablet'].includes(body.deviceType) ? body.deviceType : parsedClient.deviceType;
    const browser = sanitizeString(String(body.browser || parsedClient.browser)).slice(0, 40) || parsedClient.browser;
    const os = sanitizeString(String(body.os || parsedClient.os)).slice(0, 40) || parsedClient.os;
    const memoryMb = Math.max(0, Math.min(Number(body.memoryMb) || 0, 4096));
    const errorCount = Math.max(0, Math.min(Math.round(Number(body.errorCount) || 0), 1000));
    const longTaskCount = Math.max(0, Math.min(Math.round(Number(body.longTaskCount) || 0), 1000));
    const suppressAnomaly = !authenticatedUserId && isDuplicateErrorReport(ip, 'hb_anomaly');

    const result = recordTelemetryHeartbeat(c.env, {
      userId,
      sessionId: typeof body.sessionId === 'string' ? sanitizeString(body.sessionId).slice(0, 80) : null,
      visitorId: typeof body.visitorId === 'string' ? sanitizeString(body.visitorId).slice(0, 80) : null,
      isNewVisit: Boolean(body.isNewVisit),
      country,
      city,
      ip,
      deviceType,
      browser,
      os,
      durationSeconds: body.durationSeconds || 45,
      memoryMb,
      errorCount,
      longTaskCount,
      currentView: sanitizeString(String(body.currentView || 'dashboard')).slice(0, 80),
      suppressAnomaly
    });

    return c.json({ ok: true, ...result });
  } catch (err) {
    console.error('[Telemetry] Heartbeat error:', err);
    return c.json({ ok: false, error: 'تعذر تسجيل نبض المراقبة.' }, 500);
  }
});

// Anti-Abuse & Rate Limiting for Public Error Reporting
const _errorReportLimits = new Map(); // ip -> { count: number, resetAt: number }
const _errorDeduplication = new Map(); // hash -> timestamp

function isErrorReportRateLimited(ip, isAuthenticated = false) {
  const now = Date.now();
  if (_errorReportLimits.size > 300) {
    for (const [k, v] of _errorReportLimits.entries()) {
      if (now > v.resetAt) _errorReportLimits.delete(k);
    }
    while (_errorReportLimits.size > 500) {
      const oldest = _errorReportLimits.keys().next().value;
      if (!oldest) break;
      _errorReportLimits.delete(oldest);
    }
  }
  const key = `${isAuthenticated ? 'auth' : 'anon'}:${ip}`;
  let item = _errorReportLimits.get(key);
  if (!item || now > item.resetAt) {
    item = { count: 1, resetAt: now + 10 * 60 * 1000 }; // 10 minutes window
    _errorReportLimits.set(key, item);
    return false;
  }
  item.count += 1;
  return item.count > (isAuthenticated ? 6 : 4);
}

function isDuplicateErrorReport(ip, errorKey) {
  const now = Date.now();
  const hash = `${ip}:${errorKey}`;
  const lastTime = _errorDeduplication.get(hash);
  if (lastTime && now - lastTime < 5 * 60 * 1000) {
    return true; // Duplicate report within 5 minutes
  }
  _errorDeduplication.set(hash, now);
  // Auto-prune old entries and bound size
  if (_errorDeduplication.size > 200) {
    for (const [k, v] of _errorDeduplication.entries()) {
      if (now - v > 10 * 60 * 1000) _errorDeduplication.delete(k);
    }
    while (_errorDeduplication.size > 500) {
      const oldest = _errorDeduplication.keys().next().value;
      if (!oldest) break;
      _errorDeduplication.delete(oldest);
    }
  }
  return false;
}

// 3. Report Client Error / Incident (Captures rich details and triggers email & in-app alerts)
app.post('/report-error', async (c) => {
  try {
    const ip = getClientIp(c);

    // Anti-Abuse Guard: Tighter cap for unauthenticated callers to prevent alert/email/log floods
    if (isErrorReportRateLimited(ip, Boolean(c.get('userId')))) {
      return c.json({ ok: false, error: 'تم إرسال عدد كبير من البلاغات في فترة قصيرة، يرجى الانتظار.' }, 429);
    }

    let body = {};
    try {
      body = await c.req.json();
    } catch (e) {
      try {
        const raw = await c.req.text();
        body = raw ? JSON.parse(raw) : {};
      } catch (err) {}
    }

    // Anti-Spoofing: Authenticated real users NEVER downgrade into demo sandbox; unauthenticated callers cannot spoof real accounts
    const authenticatedUserId = c.get('userId');
    const isAuthenticatedReal = Boolean(authenticatedUserId && authenticatedUserId !== 'usr_demo');
    const isDemoReport = Boolean(
      c.get('isDemo') ||
      authenticatedUserId === 'usr_demo' ||
      (!isAuthenticatedReal && (body.userId === 'usr_demo' || body.isDemo))
    );
    const userId = isAuthenticatedReal
      ? authenticatedUserId
      : (isDemoReport ? 'usr_demo' : 'anonymous');

    const errKey = `${userId}:${String(body.errorType || body.errorName || 'err').slice(0, 40)}:${String(body.errorMessage || body.message || '').slice(0, 80)}`;
    if (isDuplicateErrorReport(ip, errKey)) {
      return c.json({ ok: true, deduplicated: true, skipped: true, message: 'تم تسجيل هذا البلاغ مسبقاً خلال الدقائق الماضية.' });
    }

    // D1 & D6: Short-circuit Demo error reports strictly into sandbox (zero production DB/email/latency pollution)
    if (isDemoReport) {
      c.set('isDemo', true);
      const { fingerprint: _dfp, suggestedSolution: _ds, suggestedSolutionEn: _dse, emailAlert: _dea, ...safeDemoBody } = body || {};
      await recordErrorIncident(null, {
        ...safeDemoBody,
        origin: 'frontend_client',
        severity: safeDemoBody.severity === 'low' ? 'low' : 'medium',
        userId: 'usr_demo',
        userEmail: 'demo@darc-design.bond',
        isDemo: true
      });
      return c.json({ ok: true, isDemo: true, message: 'تم تسجيل تفاصيل المشكلة في بيئة العرض التجريبية.' });
    }

    // Cloudflare Edge Geolocation precedence (never trust client spoofing over CF headers)
    const rawCountry = c.req.header('cf-ipcountry') || c.req.raw?.cf?.country || '';
    const country = sanitizeString(String(rawCountry)).slice(0, 10).toUpperCase() || null;
    const rawCity = c.req.header('cf-ipcity') || c.req.raw?.cf?.city || '';
    const city = sanitizeString(String(rawCity)).slice(0, 80) || null;
    const userAgent = c.req.header('user-agent') || '';
    const { deviceType, browser, os } = parseClientInfo(userAgent);

    const {
      fingerprint: _ignoredFingerprint,
      suggestedSolution: _ignoredSolution,
      suggestedSolutionEn: _ignoredSolutionEn,
      origin: _ignoredOrigin,
      emailAlert: _ignoredEmailAlert,
      userId: _ignoredUserId,
      userName: rawUserName,
      userNameEn: rawUserNameEn,
      userEmail: rawUserEmail,
      userRole: rawUserRole,
      titleAr: rawTitleAr,
      titleEn: rawTitleEn,
      severity: rawSeverity,
      ...safeBody
    } = body || {};

    const safeSeverity = isAuthenticatedReal
      ? rawSeverity
      : (rawSeverity === 'low' ? 'low' : 'medium');

    await recordErrorIncident(c.env, {
      ...safeBody,
      userId,
      ...(isAuthenticatedReal ? {
        userName: rawUserName,
        userNameEn: rawUserNameEn,
        userRole: rawUserRole,
        titleAr: rawTitleAr,
        titleEn: rawTitleEn
      } : {
        userName: 'زائر غير مسجل',
        userNameEn: 'Guest Visitor',
        userEmail: '',
        userRole: 'زائر (صفحة الدخول)'
      }),
      ...(isAuthenticatedReal && rawUserEmail ? { userEmail: rawUserEmail } : {}),
      severity: safeSeverity,
      origin: 'frontend_client',
      isDemo: isDemoReport,
      service: typeof safeBody.service === 'string' ? sanitizeString(safeBody.service).slice(0, 40) : 'frontend',
      route: typeof safeBody.route === 'string' ? sanitizeString(safeBody.route).slice(0, 160) : (typeof safeBody.currentView === 'string' ? sanitizeString(safeBody.currentView).slice(0, 80) : null),
      method: typeof safeBody.method === 'string' ? sanitizeString(safeBody.method).slice(0, 12).toUpperCase() : null,
      httpStatus: Number.isFinite(Number(safeBody.httpStatus)) ? Number(safeBody.httpStatus) : null,
      endpoint: typeof safeBody.endpoint === 'string' ? sanitizeString(safeBody.endpoint).slice(0, 180) : null,
      requestId: typeof safeBody.requestId === 'string' ? sanitizeString(safeBody.requestId).slice(0, 80) : (c.get('requestId') || null),
      country,
      city,
      ip,
      deviceType: userAgent ? deviceType : (safeBody.deviceType || deviceType),
      browser: userAgent ? browser : (safeBody.browser || browser),
      os: userAgent ? os : (safeBody.os || os)
    });

    // Minimal acknowledgment only: never leak prior incident stacks, breadcrumbs, or user data on unauthenticated route
    return c.json({ ok: true, message: 'تم تسجيل تفاصيل المشكلة بنجاح وتحديث السجل الفني.' });
  } catch (err) {
    console.error('[Telemetry] Report error failure:', err);
    return c.json({ ok: false, error: 'تعذر تسجيل البلاغ التقني.' }, 500);
  }
});

// 4. Get User Incidents & Diagnostics Breakdown
app.get('/incidents', async (c) => {
  if (!(await canManageDiagnostics(c))) {
    return c.json({ error: 'غير مصرح لك بعرض تشخيصات وسجلات الأعطال' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  const userIdFilter = c.req.query('userId') || null;
  const supabase = isDemo ? null : c.get('supabase');
  const viewerUserId = c.get('userId') || null;
  const result = await getIncidentsPerUser(supabase, userIdFilter, isDemo, c.env, viewerUserId);
  return c.json(result);
});

// 5. Resolve an Incident
app.patch('/incidents/:id/resolve', async (c) => {
  if (!(await canManageDiagnostics(c))) {
    return c.json({ error: 'غير مصرح لك بمعالجة بلاغات الأعطال' }, 403);
  }
  if (!c.get('isDemo') && (c.get('isImpersonated') || c.get('impersonatedBy'))) {
    return c.json({ error: 'غير مصرح بإجراء هذا التعديل أثناء جلسة انتحال الشخصية' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  const incidentId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{3,64}$/.test(incidentId)) {
    return c.json({ error: 'معرف البلاغ غير صالح' }, 400);
  }
  const userId = c.get('userId') || 'Admin';
  if (isDemo) {
    return c.json({
      ok: true,
      isDemo: true,
      message: 'تم تحديث حالة البلاغ كمعالج في بيئة العرض التجريبية بنجاح.',
      incident: {
        id: incidentId,
        status: 'resolved',
        resolvedAt: new Date().toISOString(),
        resolvedBy: 'Demo Reviewer (Admin)'
      }
    });
  }
  const supabase = c.get('supabase');
  const result = await resolveIncident(incidentId, userId, supabase);
  if (result.found === false) {
    return c.json({ ok: false, error: 'تعذر العثور على البلاغ المحدد' }, 404);
  }
  return c.json(result);
});

// 6. Trigger Test Incident (Simulates a deep error report + email alert)
app.post('/test-error', async (c) => {
  if (!(await canManageDiagnostics(c))) {
    return c.json({ error: 'غير مصرح لك بإجراء محاكاة للأعطال' }, 403);
  }
  if (!c.get('isDemo') && (c.get('isImpersonated') || c.get('impersonatedBy'))) {
    return c.json({ error: 'غير مصرح بإجراء هذا الفحص أثناء جلسة انتحال الشخصية' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  if (isDemo) {
    return c.json({
      ok: true,
      isDemo: true,
      message: 'تم إطلاق فحص تجريبي للأخطاء في بيئة العرض (محاكاة معزولة تماماً عن الإنتاج).',
      incident: {
        id: 'inc_demo_simulated_' + Math.random().toString(36).substring(2, 7),
        userId: 'usr_demo_arch',
        userName: 'م. فهد القحطاني',
        severity: 'high',
        status: 'active'
      }
    });
  }
  const adminUserId = c.get('userId') || 'usr_admin';
  const result = await triggerManualIncidentTest(c.env, adminUserId);
  return c.json({ ok: true, message: 'تم إطلاق فحص تجريبي للأخطاء وتسجيله في سجل التشخيص.', ...result });
});

// 7. Test Alert Email Dispatch directly
app.post('/test-email', async (c) => {
  if (!(await canManageDiagnostics(c))) {
    return c.json({ error: 'غير مصرح لك باختبار التنبيهات البريدية' }, 403);
  }
  if (!c.get('isDemo') && (c.get('isImpersonated') || c.get('impersonatedBy'))) {
    return c.json({ error: 'غير مصرح بإجراء هذا الاختبار أثناء جلسة انتحال الشخصية' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  if (isDemo) {
    return c.json({ ok: true, isDemo: true, message: 'تمت محاكاة إرسال البريد التجريبي بنجاح في بيئة العرض (لن يتم إرسال بريد فعلي).' });
  }
  try {
    const body = await c.req.json().catch(() => ({}));
    let recipient = getAlertRecipientEmail(c.env);
    if (body.to) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const cleanEmail = String(body.to).trim().toLowerCase();
      const configuredAlert = String(c.env?.ALERT_EMAIL || '').trim().toLowerCase();
      const configuredAdmin = String(c.env?.ADMIN_EMAIL || '').trim().toLowerCase();
      const isAllowedDomain =
        cleanEmail.endsWith('@darc-design.bond') ||
        cleanEmail.endsWith('@darc.local') ||
        (configuredAlert && cleanEmail === configuredAlert) ||
        (configuredAdmin && cleanEmail === configuredAdmin);
      if (!emailRegex.test(cleanEmail) || !isAllowedDomain) {
        return c.json({ error: 'عذراً، يُسمح بإرسال رسائل الفحص فقط للنطاق الداخلي المعتمد (@darc-design.bond) أو بريد الإدارة المهيأ.' }, 400);
      }
      recipient = cleanEmail;
    }
    const subject = '[تجربة البريد] اختبار نظام تنبيهات الأخطاء والحماية لمنصة DARC';
    const safeRecipient = recipient.replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
    const html = `
      <div style="font-family:sans-serif;direction:rtl;text-align:right;padding:20px;background:#0f172a;color:#f8fafc;border-radius:10px;">
        <h2 style="color:#38bdf8;margin:0 0 10px;">اختبار وصول التنبيهات البريدية بنجاح</h2>
        <p style="color:#94a3b8;font-size:14px;line-height:1.6;">تم التحقق من جاهزية خادم التنبيهات لإرسال تفاصيل أي أخطاء أو أعطال تواجه المهندسين والمستخدمين في منصة DARC Design Team.</p>
        <div style="background:#1e293b;padding:12px 16px;border-radius:6px;font-size:12px;margin:15px 0;">
          <strong>تاريخ الفحص:</strong> ${new Date().toLocaleString('ar-AE')}<br>
          <strong>المستلم:</strong> ${safeRecipient}
        </div>
      </div>
    `;
    const result = await sendEmail(c.env, { to: recipient, subject, html });
    if (!result.success) {
      return c.json({
        ok: false,
        error: result.error || 'تعذر إرسال رسالة الاختبار عبر مزود البريد (Resend).',
        ...result
      }, 502);
    }
    return c.json({
      ok: true,
      message: result.simulated
        ? 'تمت محاكاة بريد التنبيه في وضع الساندبوكس لأن مفتاح RESEND_API_KEY غير مهيأ.'
        : 'تم إرسال رسالة الاختبار البريدية بنجاح.',
      ...result
    });
  } catch (err) {
    console.error('[Telemetry] Test email error:', err);
    return c.json({ ok: false, error: 'تعذر إرسال رسالة الاختبار البريدية.' }, 500);
  }
});

// 8. Trigger Test Anomaly Alert (For testing anomaly detection)
app.post('/test-anomaly', async (c) => {
  if (!(await canManageDiagnostics(c))) {
    return c.json({ error: 'غير مصرح لك بإجراء محاكاة التنبيهات' }, 403);
  }
  if (!c.get('isDemo') && (c.get('isImpersonated') || c.get('impersonatedBy'))) {
    return c.json({ error: 'غير مصرح بإجراء هذا الفحص أثناء جلسة انتحال الشخصية' }, 403);
  }
  const isDemo = c.get('isDemo') || c.get('userId') === 'usr_demo';
  if (isDemo) {
    return c.json({
      ok: true,
      isDemo: true,
      message: 'تمت محاكاة فحص استهلاك الموارد بنجاح في بيئة العرض التجريبية.'
    });
  }
  const userId = c.get('userId') || 'usr_admin';
  const result = triggerManualAnomalyTest(c.env, userId);
  return c.json({ ok: true, message: 'تم إطلاق فحص استهلاك الموارد بنجاح وإرسال التنبيه للإشعارات والبريد.', ...result });
});

export default app;
