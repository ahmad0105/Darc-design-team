// Telemetry, Visitor Geolocation, Error Diagnostics & Automated Incident Alerting Service
import crypto from 'node:crypto';
import { createNotification, resolveDeveloperAccountId } from '../notifications/notifications.service.js';
import { sendIncidentAlertEmail, isEmailGatewayConfigured, getAlertRecipientEmail } from '../email/email.service.js';
import { getDB } from '../../core/db.js';
import { invalidateBootstrapCache } from '../../core/cache.js';
import { STEALTH_USER_ID } from '../../utils/stealth.js';
import { isGlobalAdmin } from '../../utils/permissions.js';

function scrubTelemetrySecrets(text = '') {
  return String(text || '')
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [REDACTED]')
    .replace(/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{6,}\b/g, '[REDACTED_JWT]')
    .replace(/([?&](?:token|reset|activate|code|key|secret|password|apikey)=)[^&\s"'<>]+/gi, '$1[REDACTED]')
    .replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, 'postgres://[REDACTED]')
    .replace(/\b(password|passwd|secret|api_?key|jwt_secret|resend_api_key)\b\s*[:=]\s*["']?[^\s"',;}]{4,}/gi, '$1=[REDACTED]');
}

const DEV_TECH_NOTIF_COOLDOWN_MS = 10 * 60 * 1000;
const _devTechNotifCooldown = new Map();

export async function notifyDeveloperOfTechnicalError(env, incident) {
  if (!env || !incident || incident.isDemo) return { sent: false, reason: 'demo_or_no_env' };
  const developerUserId = resolveDeveloperAccountId(env);
  if (!developerUserId) return { sent: false, reason: 'no_developer_id' };

  const fpKey = String(incident.fingerprint || incident.id || 'unknown');
  const now = Date.now();
  const lastSent = _devTechNotifCooldown.get(fpKey) || 0;
  if (now - lastSent < DEV_TECH_NOTIF_COOLDOWN_MS) {
    return { sent: false, reason: 'cooldown', developerUserId };
  }
  _devTechNotifCooldown.set(fpKey, now);
  if (_devTechNotifCooldown.size > 150) {
    const oldestKey = _devTechNotifCooldown.keys().next().value;
    if (oldestKey) _devTechNotifCooldown.delete(oldestKey);
  }

  try {
    const supabase = getDB(env);
    if (!supabase) return { sent: false, reason: 'no_db' };

    const sevLabelAr = incident.severity === 'critical' ? 'حرج' : (incident.severity === 'high' ? 'مرتفع' : 'متوسط');
    const sevLabelEn = String(incident.severity || 'high').toUpperCase();
    const serviceLabel = incident.service || 'system';
    const endpointSnippet = incident.endpoint || incident.route || incident.currentView || '';

    const titleAr = `تنبيه تقني (${sevLabelAr}): ${scrubTelemetrySecrets(String(incident.titleAr || incident.errorType || 'خطأ برمجي')).slice(0, 120)}`;
    const titleEn = `Tech Alert (${sevLabelEn}): ${scrubTelemetrySecrets(String(incident.titleEn || incident.errorType || 'Technical Error')).slice(0, 120)}`;
    const messageAr = `[${serviceLabel}]${endpointSnippet ? ` (${endpointSnippet})` : ''} — ${scrubTelemetrySecrets(String(incident.errorMessage || '')).slice(0, 220)} | المعرف: ${incident.id}`;
    const messageEn = `[${serviceLabel}]${endpointSnippet ? ` (${endpointSnippet})` : ''} — ${scrubTelemetrySecrets(String(incident.errorMessageEn || incident.errorMessage || '')).slice(0, 220)} | ID: ${incident.id}`;

    await createNotification(supabase, {
      userId: developerUserId,
      env,
      type: 'developer_tech_alert',
      titleAr,
      titleEn,
      messageAr,
      messageEn
    });
    invalidateBootstrapCache();
    return { sent: true, developerUserId };
  } catch (err) {
    console.warn('[Telemetry] Developer technical notification failed:', err?.message || err);
    return { sent: false, reason: 'error' };
  }
}

const COUNTRY_NAMES = {
  AE: { nameAr: 'الإمارات العربية المتحدة', nameEn: 'United Arab Emirates', flag: '🇦🇪' },
  SA: { nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', flag: '🇸🇦' },
  EG: { nameAr: 'جمهورية مصر العربية', nameEn: 'Egypt', flag: '🇪🇬' },
  QA: { nameAr: 'دولة قطر', nameEn: 'Qatar', flag: '🇶🇦' },
  KW: { nameAr: 'دولة الكويت', nameEn: 'Kuwait', flag: '🇰🇼' },
  OM: { nameAr: 'سلطنة عمان', nameEn: 'Oman', flag: '🇴🇲' },
  BH: { nameAr: 'مملكة البحرين', nameEn: 'Bahrain', flag: '🇧🇭' },
  JO: { nameAr: 'المملكة الأردنية الهاشمية', nameEn: 'Jordan', flag: '🇯🇴' },
  US: { nameAr: 'الولايات المتحدة', nameEn: 'United States', flag: '🇺🇸' },
  GB: { nameAr: 'المملكة المتحدة', nameEn: 'United Kingdom', flag: '🇬🇧' },
  DE: { nameAr: 'ألمانيا', nameEn: 'Germany', flag: '🇩🇪' },
  TR: { nameAr: 'تركيا', nameEn: 'Turkey', flag: '🇹🇷' }
};

// Known user registry for enriching incidents
const USER_PROFILES = {
  usr_demo: {
    name: 'Demo',
    nameEn: 'Demo',
    email: 'demo@darc-design.bond',
    role: 'مدير النظام (كامل الصلاحيات)',
    avatarColor: '#0d6269'
  },
  usr_demo_arch: {
    name: 'م. فهد القحطاني',
    nameEn: 'Eng. Fahad Al-Qahtani',
    email: 'fahad.q@darc.demo',
    role: 'رئيس قسم التصميم المعماري',
    avatarColor: '#2563eb'
  },
  usr_demo_int: {
    name: 'نورة المنصور',
    nameEn: 'Noura Al-Mansoor',
    email: 'noura.m@darc.demo',
    role: 'كبيرة مهندسي الديكور والتأثيث',
    avatarColor: '#d97706'
  },
  usr_demo_struct: {
    name: 'م. طارق العلي',
    nameEn: 'Eng. Tariq Al-Ali',
    email: 'tariq.a@darc.demo',
    role: 'مهندس إنشائي معتمد',
    avatarColor: '#7c3aed'
  },
  usr_demo_mep: {
    name: 'م. حسام الدين',
    nameEn: 'Eng. Hossam El-Din',
    email: 'hossam.e@darc.demo',
    role: 'مهندس كهروميكانيك (MEP Lead)',
    avatarColor: '#059669'
  },
  usr_demo_3d: {
    name: 'كريم البغدادي',
    nameEn: 'Kareem Al-Baghdadi',
    email: 'kareem.b@darc.demo',
    role: 'فنان إظهار معماري ثلاثي الأبعاد (CGI/VR)',
    avatarColor: '#db2777'
  }
};

// Demo-only fixture incidents (STRICTLY isolated to isDemo === true sessions)
const DEMO_SEED_INCIDENTS = [
  {
    id: 'inc_darc_01',
    isDemo: true,
    service: 'documents',
    route: '#documents',
    method: 'GET',
    httpStatus: 200,
    endpoint: 'GET /api/documents/doc_01',
    origin: 'frontend_client',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    userId: 'usr_demo_arch',
    userName: 'م. فهد القحطاني',
    userEmail: 'fahad.q@darc.demo',
    userRole: 'رئيس قسم التصميم المعماري',
    avatarColor: '#2563eb',
    titleAr: 'فقدان سياق العرض الرسومي (WebGL Context Lost) أثناء استعراض مخطط DWG ثلاثي الأبعاد',
    titleEn: 'WebGL Context Lost Rendering 3D DWG Section',
    severity: 'high',
    status: 'resolved',
    resolvedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    resolvedBy: 'LOD Mesh Decimator & WebGL Guard',
    errorType: 'WebGLContextLostError',
    errorMessage: 'THREE.WebGLRenderer: Context Lost while drawing 140,000 vertices in Palm Signature Villa section A-A.',
    stackTrace: `Error: WebGL context lost
    at WebGLViewer.renderMesh (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/cad-viewer.js:412:19)
    at parseDxfEntities (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/dxf-parser.js:184:11)
    at HTMLCanvasElement.<anonymous> (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/main.js:1042:15)`,
    deviceType: 'desktop',
    browser: 'Chrome 129.0',
    os: 'macOS Sonoma (14.6)',
    screenResolution: '2560 x 1440',
    memoryMb: 148.6,
    ip: '94.200.***.***',
    country: 'SA',
    city: 'Riyadh',
    currentView: '#documents',
    breadcrumbs: [
      { time: '14:22:15', category: 'navigation', message: 'الانتقال إلى تبويب المستندات (#documents)' },
      { time: '14:22:20', category: 'ui.click', message: 'النقر على ملف "مخطط_الواجهات_التنفيذية_V3.dwg"' },
      { time: '14:22:21', category: 'api.call', message: 'GET /api/documents/doc_01 (200 OK - 8.4MB)' },
      { time: '14:22:23', category: 'canvas.zoom', message: 'تكبير وتدوير المجسم ثلاثي الأبعاد (OrbitControls)' },
      { time: '14:22:24', category: 'error', message: 'انقطاع الذاكرة الرسومية وحدوث WebGL Context Lost' }
    ],
    suggestedSolution: 'تم حل المشكلة وتفعيل نظام التحسين التلقائي (Mesh Level-of-Detail / LOD) لملفات DWG و 3D مع معالج الاستعادة التلقائي لسياق WebGL وتقليص حجم الـ Buffer بنسبة 60% لمنع تجاوز ذاكرة الـ GPU.',
    emailAlert: {
      sent: false,
      deliveredTo: 'demo-alerts@darc.demo',
      provider: 'sandbox',
      status: 'simulated_sandbox',
      deliveredAt: new Date(Date.now() - 25 * 60 * 1000).toISOString()
    }
  },
  {
    id: 'inc_darc_02',
    isDemo: true,
    service: 'reports',
    route: '#reports',
    method: 'POST',
    httpStatus: null,
    endpoint: 'CLIENT exportProjectPDF',
    origin: 'frontend_client',
    timestamp: new Date(Date.now() - 75 * 60 * 1000).toISOString(),
    userId: 'usr_demo_int',
    userName: 'نورة المنصور',
    userEmail: 'noura.m@darc.demo',
    userRole: 'كبيرة مهندسي الديكور والتأثيث',
    avatarColor: '#d97706',
    titleAr: 'خطأ معالجة وتصدير تقرير المحفظة بصيغة PDF (Memory Limit Exceeded)',
    titleEn: 'PDF Export Out of Memory on High-Resolution Swatches',
    severity: 'medium',
    status: 'resolved',
    resolvedAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    resolvedBy: 'System Auto-Recovery',
    errorType: 'RangeError',
    errorMessage: 'RangeError: Array buffer allocation failed during jspdf image rasterization',
    stackTrace: `RangeError: Array buffer allocation failed
    at new ArrayBuffer (<anonymous>)
    at encodePNG (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/pdf-export.js:84:18)
    at exportProjectPDF (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/projects.js:312:9)`,
    deviceType: 'tablet',
    browser: 'Safari 18.0 (iPadOS)',
    os: 'iPadOS 18.0',
    screenResolution: '2048 x 1536',
    memoryMb: 112.4,
    ip: '185.191.***.***',
    country: 'AE',
    city: 'Dubai',
    currentView: '#reports',
    breadcrumbs: [
      { time: '13:30:02', category: 'navigation', message: 'الانتقال إلى صفحة التقارير (#reports)' },
      { time: '13:30:14', category: 'ui.click', message: 'النقر على زر "تصدير التقرير الهندسي الشامل PDF"' },
      { time: '13:30:18', category: 'image.load', message: 'تضمين 24 عينة خامات وتشطيبات بدقة 4K' },
      { time: '13:30:20', category: 'error', message: 'فشل تخصيص الذاكرة لمكتبة jsPDF في المتصفح' }
    ],
    suggestedSolution: 'تم ضغط الصور تلقائياً (Auto Downscale to 1080p) قبل تضمينها داخل مستند الـ PDF لحماية أجهزة الآيباد من نفاد الذاكرة.',
    emailAlert: {
      sent: false,
      deliveredTo: 'demo-alerts@darc.demo',
      provider: 'sandbox',
      status: 'simulated_sandbox',
      deliveredAt: new Date(Date.now() - 75 * 60 * 1000).toISOString()
    }
  },
  {
    id: 'inc_darc_03',
    isDemo: true,
    service: 'tasks',
    route: '#tasks',
    method: 'POST',
    httpStatus: 413,
    endpoint: 'POST /api/documents/upload',
    origin: 'frontend_client',
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    userId: 'usr_demo_3d',
    userName: 'كريم البغدادي',
    userEmail: 'kareem.b@darc.demo',
    userRole: 'فنان إظهار معماري ثلاثي الأبعاد (CGI/VR)',
    avatarColor: '#db2777',
    titleAr: 'انقطاع استجابة السيرفر أثناء رفع نموذج ثلاثي الأبعاد 3DS Max كبير الحجم (Payload Too Large)',
    titleEn: 'File Upload HTTP 413 Payload Exceeded on 3DS Max Model',
    severity: 'low',
    status: 'resolved',
    resolvedAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    resolvedBy: 'usr_demo',
    errorType: 'HttpUploadError',
    errorMessage: 'Failed to upload "Villa_Landscape_CGI_v2.max" (Size: 184MB). Server returned HTTP 413 Request Entity Too Large.',
    stackTrace: `HttpUploadError: 413 Payload Too Large
    at uploadTaskAttachment (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/tasks.js:521:13)
    at XMLHttpRequest.xhr.onerror (https://darc-design-team.ahmad-hashmi-c.workers.dev/assets/uploader.js:89:12)`,
    deviceType: 'desktop',
    browser: 'Chrome 129.0',
    os: 'Windows 11 Pro',
    screenResolution: '3840 x 2160',
    memoryMb: 88.0,
    ip: '212.100.***.***',
    country: 'EG',
    city: 'Cairo',
    currentView: '#tasks',
    breadcrumbs: [
      { time: '10:15:30', category: 'navigation', message: 'فتح نافذة تفاصيل المهمة tsk_01' },
      { time: '10:15:42', category: 'ui.drop', message: 'إفلات ملف Villa_Landscape_CGI_v2.max (184MB)' },
      { time: '10:15:45', category: 'upload.start', message: 'بدء نقل الملف عبر multipart/form-data' },
      { time: '10:15:48', category: 'error', message: 'تجاوز حد الرفع المباشر (100MB) ورفض الطلب بـ 413' }
    ],
    suggestedSolution: 'تم تفعيل الرفع التجزئي السحابي (Cloudflare R2 Chunked Multipart) للملفات التي تتجاوز 100MB مع استئناف التحميل التلقائي.',
    emailAlert: {
      sent: false,
      deliveredTo: 'demo-alerts@darc.demo',
      provider: 'sandbox',
      status: 'simulated_sandbox',
      deliveredAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
    }
  }
];

const DEMO_SEED_IDS = new Set(DEMO_SEED_INCIDENTS.map(i => i.id));

// Rolling In-Memory Production Telemetry & Real Incident Aggregator (Zero fake baselines)
const _telemetryStore = {
  initializedAt: Date.now(),
  baseVisits: 0,
  baseUniqueVisitors: 0,
  baseDurationMinutes: 0,
  liveVisits: 0,
  liveDurationSeconds: 0,
  countriesMap: new Map(),
  citiesMap: new Map(),
  devicesMap: { desktop: 0, mobile: 0, tablet: 0 },
  browsersMap: {},
  osMap: {},
  durationsMap: { under1m: 0, from1to5m: 0, from5to15m: 0, over15m: 0 },
  recentSessions: [],
  recentAnomalies: [],
  recentIncidents: [],
  demoIncidents: [],
  latencySamples: []
};

export function recordRequestLatency(durationMs) {
  const val = Number(durationMs);
  if (!Number.isFinite(val) || val < 0 || val > 60000) return;
  _telemetryStore.latencySamples.push(Math.round(val));
  if (_telemetryStore.latencySamples.length > 100) {
    _telemetryStore.latencySamples.shift();
  }
}

/**
 * Cryptographic Normalized Fingerprint Engine
 * Hashes error type, normalized message (stripped of variable IDs/numbers/addresses),
 * and top stack frames to group identical issues across all users.
 */
export function generateErrorFingerprint(errorType = '', message = '', stack = '') {
  const normType = String(errorType || 'UnknownError').trim();
  const normMessage = String(message || '')
    .replace(/0x[a-fA-F0-9]+/g, '0xADDR')
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, 'UUID')
    .replace(/\b(req_|usr_|tsk_|prj_|doc_|inc_|mut_|aud_)[a-zA-Z0-9_-]+\b/g, '$1ID')
    .replace(/\d+/g, 'NUM')
    .slice(0, 300)
    .trim();
  const stackLines = String(stack || '')
    .split('\n')
    .slice(0, 3)
    .map(l => l.replace(/:\d+:\d+/g, '').trim())
    .join('|');
  const rawKey = `${normType}::${normMessage}::${stackLines}`;
  try {
    return crypto.createHash('sha256').update(rawKey).digest('hex').slice(0, 16);
  } catch (e) {
    let hash = 0;
    for (let i = 0; i < rawKey.length; i++) {
      hash = ((hash << 5) - hash) + rawKey.charCodeAt(i);
      hash |= 0;
    }
    return 'fp_' + Math.abs(hash).toString(16);
  }
}

/**
 * Enterprise 20+ Domain Runbook Engine
 * Synthesizes deep automated diagnosis and actionable recommendations
 * for CAD/WebGL, Concurrency, PWA, Storage, Auth, Network, and DB errors.
 */
export function diagnoseAutomatedSolution(report = {}) {
  const text = `${report.errorType || ''} ${report.errorName || ''} ${report.errorMessage || ''} ${report.message || ''} ${report.stackTrace || ''}`.toLowerCase();
  
  if (text.includes('webgl') || text.includes('context lost') || text.includes('three.') || text.includes('canvas')) {
    return 'فقدان سياق WebGL الرسومي بسبب ضغط المجسمات ثلاثية الأبعاد. الحل: تقليص دقة الـ Mesh (LOD Decimation)، تفريغ ذاكرة الـ Buffer غير المعروضة، وتفعيل استعادة السياق التلقائية.';
  }
  if (text.includes('occ') || text.includes('optimistic') || text.includes('conflict') || text.includes('409') || text.includes('version mismatch')) {
    return 'تعارض تعديل متزامن (Optimistic Concurrency Control 409). الحل: إعادة جلب أحدث نسخة من الكائن ودمج التغييرات تلقائياً دون إتلاف بيانات الزملاء.';
  }
  if (text.includes('413') || text.includes('payload too large') || text.includes('entity too large') || text.includes('oversized')) {
    return 'تجاوز حد الرفع المباشر للملف (HTTP 413). الحل: تفعيل الرفع التجزئي السحابي (Cloudflare R2 Multipart Chunked Upload) للملفات الهندسية الكبيرة مع استئناف التحميل عند الانقطاع.';
  }
  if (text.includes('quota') || text.includes('localstorage') || text.includes('indexeddb') || text.includes('storage full')) {
    return 'امتلاء مساحة التخزين المؤقت المحلي للمتصفح. الحل: تفعيل التطهير التلقائي للبيانات القديمة وتوجيه كاش المستندات والمخططات الثقيلة إلى IndexedDB مع حد أقصى للحفظ.';
  }
  if (text.includes('chunkloaderror') || text.includes('loading chunk failed') || text.includes('failed to fetch dynamically imported module')) {
    return 'عدم تطابق في إصدار حزم الـ PWA بعد نشر تحديث جديد. الحل: تحديث Service Worker وإعادة تحميل التطبيق تلقائياً (Cache Invalidation & Reload).';
  }
  if (text.includes('cors') || text.includes('failed to fetch') || text.includes('networkerror') || text.includes('err_connection')) {
    return 'فشل اتصال شبكي سحابي أو مشكلة في أذونات CORS. الحل: التحقق من استقرار الإنترنت، اعتماد نمط الـ Offline Outbox لحفظ التعديلات محلياً، والتأكد من إعدادات Allow-Origin.';
  }
  if (text.includes('token expired') || text.includes('jwt') || text.includes('401') || text.includes('unauthorized')) {
    return 'انتهاء صلاحية جلسة المصادقة الأمنية (JWT 401). الحل: تجديد رمز الجلسة تلقائياً عبر Refresh Token Cookie بدون مقاطعة عمل المستخدم، أو إعادة التوجيه لصفحة الدخول.';
  }
  if (text.includes('429') || text.includes('rate limit') || text.includes('too many requests')) {
    return 'تم تجاوز معدل الطلبات المسموح به (Rate Limit 429). الحل: تفعيل آلية التراجع الأسي (Exponential Backoff) وتجميع طلبات التعديل (Batching) لتفادي حظر الـ IP.';
  }
  if (text.includes('postgres') || text.includes('supabase') || text.includes('503') || text.includes('service unavailable')) {
    return 'انقطاع مؤقت في الاتصال بقاعدة بيانات Supabase. الحل: تفعيل إعادة المحاولة التلقائية (Circuit Breaker with Retry) وقراءة البيانات من الكاش المحلي المؤقت.';
  }
  if (text.includes('null') || text.includes('undefined') || text.includes('reading \'') || text.includes('typeerror')) {
    return 'محاولة قراءة خاصية من كائن غير معرّف (Null Reference). الحل: التحقق من شجرة بيانات الحالة (State Tree) وتطبيق الـ Optional Chaining (?.).';
  }
  if (text.includes('syntaxerror') || text.includes('invalid json') || text.includes('unexpected token')) {
    return 'تنسيق غير صالح لبيانات الطلب (SyntaxError / Invalid JSON). الحل: التحقق من صيغة JSON في الـ Body واستخدام معالج آمن للتحليل.';
  }
  if (text.includes('memory') || text.includes('heap') || text.includes('out of memory')) {
    return 'استهلاك مرتفع لذاكرة المتصفح (>140MB). الحل: تفريغ مراجع النوافذ المنبثقة، إيقاف مراقبة الأحداث غير النشطة، وإعادة تعيين مصفوفات المخططات.';
  }
  if (text.includes('serviceworker') || text.includes('sw registration')) {
    return 'تعذر تسجيل مشغل الخدمة (Service Worker). الحل: التحقق من نطاق عمل الـ Scope وصلاحيات مسار /sw.js وشهادة SSL.';
  }
  if (text.includes('403') || text.includes('forbidden') || text.includes('permission denied')) {
    return 'محاولة وصول غير مصرح بها لصلاحيات الدور (RBAC 403 Forbidden). الحل: فحص صلاحيات المستخدم في جدول roles وتحديث تصاريح الوصول المناسبة.';
  }
  if (text.includes('websocket') || text.includes('realtime') || text.includes('socket hung up')) {
    return 'انقطاع قناة المزامنة الفورية (Realtime WebSocket Disconnected). الحل: تشغيل مؤقت إعادة الاتصال الذكي (Watchdog Timer) مع استئناف الاستماع للقنوات.';
  }
  if (text.includes('dxf') || text.includes('dwg') || text.includes('ifc') || text.includes('cad')) {
    return 'فشل تحليل ملف الرسم الهندسي (CAD/DWG Parse Error). الحل: استخدام محول التنسيقات الآمن مع معالجة النسخ غير القياسية وتقديم تقرير مفصل بالأشكال الهندسية المعطوبة.';
  }
  if (text.includes('reorder') || text.includes('kanban') || text.includes('sortorder')) {
    return 'خطأ في مزامنة ترتيب بطاقات المهام بالكانبان. الحل: دمج التعديلات المتتالية في Outbox Batch موحد وإعادة فرز القائمة حسب الفهرس التنازلي.';
  }
  if (text.includes('whatsapp') || text.includes('push') || text.includes('notification')) {
    return 'تعذر تسليم الإشعار الفوري أو رسالة الواتساب. الحل: فحص صحة بيانات الاعتماد ورموز المشتركين وإعادة جدولة الإرسال في طابور المهام المؤجلة.';
  }
  if (text.includes('traversal') || text.includes('ssrf') || text.includes('unauthorized url')) {
    return 'تم اعتراض محاولة وصول غير آمن للمسارات (Security Violation Intercepted). الحل: حظر الطلب فوراً وتوثيق البلاغ في سجل الرقابة الأمنية.';
  }
  
  return 'خطأ برمجي غير متوقع. يرجى استخدام تقرير التتبع المرفق ونسخ حزمة الخطأ الفنية لفحص الكود ومسارات المعالجة وتصحيحه فوراً.';
}

export function diagnoseAutomatedSolutionEn(report = {}) {
  const text = `${report.errorType || ''} ${report.errorName || ''} ${report.errorMessage || ''} ${report.message || ''} ${report.stackTrace || ''}`.toLowerCase();

  if (text.includes('webgl') || text.includes('context lost') || text.includes('three.') || text.includes('canvas')) {
    return 'WebGL graphics context lost due to high 3D mesh memory pressure. Fix: apply mesh LOD decimation, release offscreen GPU buffers, and enable automatic WebGL context restoration.';
  }
  if (text.includes('occ') || text.includes('optimistic') || text.includes('conflict') || text.includes('409') || text.includes('version mismatch')) {
    return 'Optimistic Concurrency Control conflict (HTTP 409). Fix: refetch the latest entity version and merge changes safely without overwriting concurrent edits.';
  }
  if (text.includes('413') || text.includes('payload too large') || text.includes('entity too large') || text.includes('oversized')) {
    return 'Direct upload payload limit exceeded (HTTP 413). Fix: use chunked resumable upload for large engineering drawings and models.';
  }
  if (text.includes('quota') || text.includes('localstorage') || text.includes('indexeddb') || text.includes('storage full')) {
    return 'Browser local storage quota exceeded. Fix: prune stale cache entries automatically and route heavy document previews to LRU disk cache.';
  }
  if (text.includes('chunkloaderror') || text.includes('loading chunk failed') || text.includes('failed to fetch dynamically imported module')) {
    return 'Stale PWA bundle mismatch after a new deployment. Fix: refresh the Service Worker and reload the latest assets.';
  }
  if (text.includes('cors') || text.includes('failed to fetch') || text.includes('networkerror') || text.includes('err_connection')) {
    return 'Network or CORS request failure. Fix: verify connectivity, queue mutations in the Offline Outbox, and confirm allowed origin headers.';
  }
  if (text.includes('token expired') || text.includes('jwt') || text.includes('401') || text.includes('unauthorized')) {
    return 'Authentication session expired (HTTP 401). Fix: re-authenticate via HttpOnly session cookie or redirect cleanly to the login screen.';
  }
  if (text.includes('429') || text.includes('rate limit') || text.includes('too many requests')) {
    return 'Rate limit exceeded (HTTP 429). Fix: apply exponential backoff and batch rapid state updates.';
  }
  if (text.includes('postgres') || text.includes('supabase') || text.includes('503') || text.includes('service unavailable')) {
    return 'Transient Supabase database connectivity issue. Fix: retry with circuit-breaker backoff and serve read-only cached workspace state.';
  }
  if (text.includes('null') || text.includes('undefined') || text.includes("reading '") || text.includes('typeerror')) {
    return 'Null/undefined property access (TypeError). Fix: validate state shape before dereferencing and guard with optional chaining (?.).';
  }
  if (text.includes('syntaxerror') || text.includes('invalid json') || text.includes('unexpected token')) {
    return 'Invalid JSON payload (SyntaxError). Fix: validate request/response content-type and guard JSON parsing.';
  }
  if (text.includes('memory') || text.includes('heap') || text.includes('out of memory') || text.includes('resourceanomaly')) {
    return 'Elevated browser memory usage detected. Fix: release closed preview blobs/canvases, prune LRU caches, and close inactive heavy viewers.';
  }
  if (text.includes('403') || text.includes('forbidden') || text.includes('permission denied')) {
    return 'RBAC authorization denied (HTTP 403). Fix: verify role permissions in the roles table and ensure the action matches the user scope.';
  }
  if (text.includes('websocket') || text.includes('realtime') || text.includes('socket hung up')) {
    return 'Realtime WebSocket channel disconnected. Fix: allow the automatic reconnect watchdog to re-subscribe once online.';
  }
  if (text.includes('whatsapp') || text.includes('push') || text.includes('notification')) {
    return 'Notification or WhatsApp delivery failed. Fix: verify gateway credentials/status in Settings > Notifications and retry.';
  }

  return 'Unexpected runtime exception. Inspect the attached stack trace, endpoint metadata, and breadcrumbs to reproduce and patch the root cause.';
}

/**
 * Records an error incident with deep debugging details, stores it with
 * cryptographic normalized fingerprint grouping, persists to Supabase audit_logs
 * for durable cross-worker retention, creates in-app escalation notifications,
 * and dispatches alert emails to the admin.
 */
export async function recordErrorIncident(env, report = {}) {
  const userId = report.userId || 'anonymous';
  const isDemoUser = Boolean(
    userId === 'usr_demo' ||
    (userId && String(userId).startsWith('usr_demo')) ||
    report.isDemo
  );

  let profile = (isDemoUser && USER_PROFILES[userId]) ? USER_PROFILES[userId] : {
    name: report.userName || (userId === 'system_backend' ? 'النظام الخلفي (Backend)' : (userId === 'anonymous' ? 'زائر غير مسجل' : 'مستخدم مسجل')),
    nameEn: report.userNameEn || (userId === 'system_backend' ? 'Backend Worker' : (userId === 'anonymous' ? 'Guest Visitor' : 'Registered User')),
    email: report.userEmail || (userId === 'system_backend' ? 'system@darc-design.bond' : ''),
    role: report.userRole || (userId === 'system_backend' ? 'Edge Worker' : (userId === 'anonymous' ? 'زائر (صفحة الدخول)' : 'مهندس مساحة العمل')),
    roleEn: report.userRoleEn || (userId === 'system_backend' ? 'Edge Worker' : (userId === 'anonymous' ? 'Visitor (Login)' : 'Workspace Member')),
    avatarColor: report.avatarColor || '#0d6269'
  };

  // Enrich real user identity from Supabase when not supplied in the report
  if (!isDemoUser && env && !report.userName && typeof userId === 'string' && userId.startsWith('usr_')) {
    try {
      const supabase = getDB(env);
      if (supabase) {
        const { data: uRow } = await supabase
          .from('users')
          .select('name, name_en, email, role_id, job_title_ar, avatar_color')
          .eq('id', userId)
          .maybeSingle();
        if (uRow) {
          profile = {
            name: uRow.name || profile.name,
            nameEn: uRow.name_en || uRow.name || profile.nameEn,
            email: uRow.email || profile.email,
            role: uRow.job_title_ar || uRow.role_id || profile.role,
            avatarColor: uRow.avatar_color || profile.avatarColor
          };
        }
      }
    } catch (_) {}
  }

  const normCountry = (report.country && String(report.country).trim().toUpperCase()) || null;
  const normCity = (report.city && String(report.city).trim()) || null;
  const safeIp = report.ip ? maskIp(report.ip) : '***';

  const cleanErrorType = String(report.errorType || report.errorName || 'ClientRuntimeError').replace(/[^\w.-]/g, '').slice(0, 80) || 'ClientRuntimeError';
  const cleanErrorMessage = scrubTelemetrySecrets(String(report.errorMessage || report.message || 'Unknown runtime error occurred in user session.')).slice(0, 1000);
  const cleanStackTrace = scrubTelemetrySecrets(String(report.stackTrace || 'No stack trace provided.')).slice(0, 4000);

  const cleanService = String(report.service || (report.origin === 'backend_worker' ? 'api' : 'frontend')).replace(/[^\w.-]/g, '').slice(0, 40) || 'api';
  const cleanRoute = report.route ? scrubTelemetrySecrets(String(report.route)).slice(0, 160) : (report.currentView ? scrubTelemetrySecrets(String(report.currentView)).slice(0, 80) : null);
  const cleanMethod = report.method ? String(report.method).toUpperCase().slice(0, 12) : null;
  const cleanHttpStatus = Number.isFinite(Number(report.httpStatus)) ? Number(report.httpStatus) : null;
  const cleanEndpoint = report.endpoint ? scrubTelemetrySecrets(String(report.endpoint)).slice(0, 180) : (cleanMethod && cleanRoute ? `${cleanMethod} ${cleanRoute}` : null);
  const cleanRequestId = report.requestId ? String(report.requestId).slice(0, 80) : null;

  // Always compute fingerprint server-side so callers cannot probe or hijack existing incidents
  const fingerprint = generateErrorFingerprint(cleanErrorType, cleanErrorMessage, cleanStackTrace);
  const suggestedSolution = report.suggestedSolution || diagnoseAutomatedSolution({
    errorType: cleanErrorType,
    errorMessage: cleanErrorMessage,
    stackTrace: cleanStackTrace
  });
  const suggestedSolutionEn = report.suggestedSolutionEn || diagnoseAutomatedSolutionEn({
    errorType: cleanErrorType,
    errorMessage: scrubTelemetrySecrets(report.errorMessageEn || cleanErrorMessage),
    stackTrace: cleanStackTrace
  });
  const cleanErrorMessageEn = scrubTelemetrySecrets(String(report.errorMessageEn || cleanErrorMessage)).slice(0, 1000);

  const cleanTitleAr = scrubTelemetrySecrets(String(report.titleAr || `خطأ تشغيلي لدى المستخدم: ${profile.name}`)).slice(0, 200);
  const cleanTitleEn = scrubTelemetrySecrets(String(report.titleEn || `Runtime Incident for: ${profile.nameEn || profile.name}`)).slice(0, 200);
  const cleanSeverity = ['critical', 'high', 'medium', 'low'].includes(String(report.severity).toLowerCase())
    ? String(report.severity).toLowerCase()
    : 'high';
  const cleanDeviceType = String(report.deviceType || 'desktop').slice(0, 30);
  const cleanBrowser = String(report.browser || 'Unknown').slice(0, 50);
  const cleanOs = String(report.os || 'Unknown').slice(0, 50);
  const cleanScreenResolution = String(report.screenResolution || '').slice(0, 40);
  const cleanCurrentView = scrubTelemetrySecrets(String(report.currentView || cleanRoute || '#dashboard')).slice(0, 80);
  const cleanBreadcrumbs = Array.isArray(report.breadcrumbs)
    ? report.breadcrumbs.slice(-25).map(b => ({
        time: String(b?.time || '').slice(0, 30),
        category: String(b?.category || 'action').replace(/[^\w.-]/g, '').slice(0, 40),
        message: scrubTelemetrySecrets(String(b?.message || '')).slice(0, 200)
      }))
    : [];

  const nowIso = new Date().toISOString();
  const targetStore = isDemoUser ? _telemetryStore.demoIncidents : _telemetryStore.recentIncidents;

  // Deduplication & Aggregation within the matching bucket (demo vs real)
  const existing = targetStore.find(i =>
    i.fingerprint === fingerprint &&
    i.status === 'active'
  );
  if (existing) {
    existing.occurrences = (existing.occurrences || 1) + 1;
    existing.lastSeenAt = nowIso;
    existing.timestamp = nowIso;
    if (!existing.affectedUsers) existing.affectedUsers = [existing.userId];
    if (userId && !existing.affectedUsers.includes(userId)) {
      existing.affectedUsers.push(userId);
    }
    if (cleanBreadcrumbs.length) {
      existing.breadcrumbs = cleanBreadcrumbs;
    }

    // Persist updated occurrences to Supabase audit_logs for real production accounts
    if (!isDemoUser && env) {
      try {
        const supabase = getDB(env);
        if (supabase) {
          await supabase.from('audit_logs')
            .update({ details: existing })
            .eq('entity_type', 'incident')
            .eq('entity_id', existing.id);
        }
      } catch (e) {}
    }

    return {
      ok: true,
      deduplicated: true,
      incidentId: existing.id,
      fingerprint: existing.fingerprint,
      occurrences: existing.occurrences,
      incident: existing,
      emailAlert: existing.emailAlert
    };
  }

  // Create new Incident record
  const incident = {
    id: 'inc_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 6),
    isDemo: isDemoUser,
    fingerprint,
    occurrences: 1,
    firstSeenAt: nowIso,
    lastSeenAt: nowIso,
    affectedUsers: [userId],
    timestamp: nowIso,
    userId,
    userName: profile.name,
    userNameEn: profile.nameEn || profile.name,
    userEmail: profile.email,
    userRole: profile.role,
    userRoleEn: profile.roleEn || profile.role,
    avatarColor: profile.avatarColor,
    service: cleanService,
    route: cleanRoute,
    method: cleanMethod,
    httpStatus: cleanHttpStatus,
    endpoint: cleanEndpoint,
    requestId: cleanRequestId,
    titleAr: cleanTitleAr,
    titleEn: cleanTitleEn,
    severity: cleanSeverity,
    status: 'active',
    errorType: cleanErrorType,
    errorMessage: cleanErrorMessage,
    errorMessageEn: cleanErrorMessageEn,
    stackTrace: cleanStackTrace,
    deviceType: cleanDeviceType,
    browser: cleanBrowser,
    os: cleanOs,
    screenResolution: cleanScreenResolution,
    memoryMb: Math.round(Math.min(Math.max(Number(report.memoryMb) || 0, 0), 4096)),
    ip: safeIp,
    country: normCountry,
    city: normCity,
    currentView: cleanCurrentView,
    breadcrumbs: cleanBreadcrumbs,
    suggestedSolution: String(suggestedSolution).slice(0, 1000),
    suggestedSolutionEn: String(suggestedSolutionEn).slice(0, 1000),
    origin: report.origin || 'frontend_client',
    emailAlert: {
      sent: false,
      deliveredTo: isDemoUser ? 'demo-alerts@darc.demo' : getAlertRecipientEmail(env),
      status: isDemoUser ? 'simulated_sandbox' : 'pending'
    }
  };

  // Dispatch Email Alert (Sandbox containment for demo sessions)
  if (isDemoUser) {
    incident.emailAlert = {
      sent: false,
      deliveredTo: 'demo-alerts@darc.demo',
      provider: 'sandbox',
      status: 'simulated_sandbox',
      deliveredAt: nowIso
    };
  } else {
    try {
      const emailRes = await sendIncidentAlertEmail(env, incident);
      const deliveredReal = Boolean(emailRes.success && !emailRes.simulated);
      incident.emailAlert = {
        sent: deliveredReal,
        deliveredTo: emailRes.recipient,
        provider: emailRes.provider,
        status: emailRes.simulated ? 'simulated_sandbox' : (deliveredReal ? 'delivered' : 'failed'),
        deliveredAt: emailRes.deliveredAt,
        error: emailRes.error
      };
    } catch (err) {
      console.warn('[Telemetry] Error sending incident alert email:', err);
      incident.emailAlert = {
        sent: false,
        status: 'failed',
        error: err.message
      };
    }

    // Dispatch Developer-ONLY in-app technical alert (strictly restricted to usr_ahmad)
    await notifyDeveloperOfTechnicalError(env, incident).catch(() => {});
  }

  // Add to rolling incidents memory (capped at 50)
  targetStore.unshift(incident);
  if (targetStore.length > 50) {
    targetStore.pop();
  }

  // Persist into Supabase audit_logs for durable multi-worker retention (real production accounts only)
  if (!isDemoUser && env) {
    try {
      const supabase = getDB(env);
      if (supabase) {
        const isValidRealUserId = typeof userId === 'string' && userId.startsWith('usr_') && !userId.startsWith('usr_demo');
        const { error: audErr } = await supabase.from('audit_logs').insert([{
          id: 'aud_' + incident.id,
          user_id: isValidRealUserId ? userId : null,
          action: 'error_incident',
          entity_type: 'incident',
          entity_id: incident.id,
          details: incident
        }]);
        if (audErr) console.warn('[Telemetry] Supabase audit log insert error:', audErr.message);
        // Technical error notifications are strictly dispatched via notifyDeveloperOfTechnicalError() to the Developer account ONLY.
      }
    } catch (err) {
      console.warn('[Telemetry] Error persisting incident to Supabase:', err);
    }
  }

  return {
    ok: true,
    incidentId: incident.id,
    fingerprint: incident.fingerprint,
    occurrences: incident.occurrences,
    incident,
    emailAlert: incident.emailAlert
  };
}

/**
 * Returns incidents grouped per user and system-wide incident statistics,
 * integrating real active accounts from the database alongside active incidents.
 */
export async function getIncidentsPerUser(supabase = null, filterUserId = null, isDemo = false, env = null, viewerUserId = null) {
  const isStealthViewer = viewerUserId === STEALTH_USER_ID;
  const now = Date.now();
  let incidents = [];

  if (isDemo) {
    // Demo sandbox shield: strictly isolate demo incidents only and sanitize alert emails
    const seedClone = DEMO_SEED_INCIDENTS.map((inc) => {
      const copy = { ...inc };
      if (!copy.timestamp || new Date(copy.timestamp).getFullYear() < 2025) {
        if (copy.id === 'inc_darc_01') {
          copy.timestamp = new Date(now - 25 * 60 * 1000).toISOString();
          copy.resolvedAt = new Date(now - 10 * 60 * 1000).toISOString();
        } else if (copy.id === 'inc_darc_02') {
          copy.timestamp = new Date(now - 75 * 60 * 1000).toISOString();
          copy.resolvedAt = new Date(now - 40 * 60 * 1000).toISOString();
        } else if (copy.id === 'inc_darc_03') {
          copy.timestamp = new Date(now - 4 * 3600 * 1000).toISOString();
          copy.resolvedAt = new Date(now - 3.5 * 3600 * 1000).toISOString();
        }
      }
      if (!copy.occurrences) copy.occurrences = 1;
      if (!copy.firstSeenAt) copy.firstSeenAt = copy.timestamp;
      if (!copy.lastSeenAt) copy.lastSeenAt = copy.timestamp;
      if (!copy.affectedUsers) copy.affectedUsers = copy.userId ? [copy.userId] : ['usr_demo'];
      copy.emailAlert = {
        sent: false,
        deliveredTo: 'demo-alerts@darc.demo',
        provider: 'sandbox',
        status: 'simulated_sandbox',
        deliveredAt: copy.emailAlert?.deliveredAt || copy.timestamp
      };
      return copy;
    });

    const combinedDemo = [..._telemetryStore.demoIncidents, ...seedClone];
    const seenDemoIds = new Set();
    incidents = combinedDemo
      .filter((inc) => {
        if (!inc || !inc.id || seenDemoIds.has(inc.id)) return false;
        seenDemoIds.add(inc.id);
        return Boolean(inc.isDemo || (inc.userId && String(inc.userId).startsWith('usr_demo')));
      })
      .map((inc) => ({
        ...inc,
        emailAlert: {
          sent: false,
          deliveredTo: 'demo-alerts@darc.demo',
          provider: 'sandbox',
          status: 'simulated_sandbox',
          deliveredAt: inc.emailAlert?.deliveredAt || inc.timestamp
        }
      }));
  } else {
    // Real production admin view: strictly ONLY real production incidents (ZERO demo fixtures)
    const isRealIncident = (inc) => {
      if (!inc || !inc.id) return false;
      if (inc.isDemo === true) return false;
      if (DEMO_SEED_IDS.has(inc.id)) return false;
      if (inc.userId && String(inc.userId).startsWith('usr_demo')) return false;
      if (inc.userEmail && String(inc.userEmail).toLowerCase().endsWith('.demo')) return false;
      return true;
    };

    const incidentMap = new Map();
    for (const inc of _telemetryStore.recentIncidents) {
      if (isRealIncident(inc)) {
        incidentMap.set(inc.id, inc);
      }
    }

    // 2. Query Supabase audit_logs for durable production incidents
    if (supabase) {
      try {
        const { data: dbLogs, error } = await supabase
          .from('audit_logs')
          .select('id, user_id, action, entity_type, entity_id, details, created_at')
          .eq('entity_type', 'incident')
          .eq('action', 'error_incident')
          .order('created_at', { ascending: false })
          .limit(100);

        if (!error && dbLogs && dbLogs.length) {
          for (const log of dbLogs) {
            if (log.details && log.entity_id) {
              let incObj = null;
              try {
                incObj = typeof log.details === 'string' ? JSON.parse(log.details) : log.details;
              } catch (_) {
                continue;
              }
              if (!incObj || typeof incObj !== 'object') continue;
              const candidate = { ...incObj, id: log.entity_id, timestamp: incObj.timestamp || log.created_at };
              if (!isRealIncident(candidate)) continue;
              const existing = incidentMap.get(log.entity_id);
              if (existing) {
                if ((candidate.occurrences || 1) > (existing.occurrences || 1)) {
                  existing.occurrences = candidate.occurrences;
                }
                if (candidate.status === 'resolved' && existing.status !== 'resolved') {
                  existing.status = 'resolved';
                  existing.resolvedAt = candidate.resolvedAt;
                  existing.resolvedBy = candidate.resolvedBy;
                }
              } else {
                incidentMap.set(log.entity_id, candidate);
              }
            }
          }
        }
      } catch (err) {
        // Silently catch if audit_logs table isn't present in mock test DB
      }
    }

    incidents = Array.from(incidentMap.values());
  }

  // 1. Build user directory first so incidents can be attributed accurately by email
  const userMap = new Map();
  const emailToUserId = new Map();

  if (isDemo) {
    // Demo mode: ONLY demo profiles
    for (const [id, profile] of Object.entries(USER_PROFILES)) {
      if (!id.startsWith('usr_demo')) continue;
      userMap.set(id, {
        userId: id,
        name: profile.name,
        nameEn: profile.nameEn,
        email: profile.email,
        role: profile.role,
        roleEn: profile.role,
        avatarColor: profile.avatarColor,
        isRealAccount: false,
        status: 'active',
        totalIncidents: 0,
        activeIncidents: 0,
        resolvedIncidents: 0,
        lastIncidentAt: null,
        incidents: []
      });
    }
  } else if (supabase) {
    // Production mode: ONLY real active database accounts (NEVER inject USER_PROFILES demo fixtures)
    try {
      const { data: dbUsers, error } = await supabase
        .from('users')
        .select('id, name, name_en, email, role_id, status, avatar_color, avatar_url, job_title_ar, job_title_en, custom_fields')
        .eq('status', 'active');

      if (!error && dbUsers && dbUsers.length > 0) {
        for (const u of dbUsers) {
          if (!u?.id || String(u.id).startsWith('usr_demo')) continue;
          if (!isStealthViewer && u.id === STEALTH_USER_ID) continue;
          const roleLabel = u.job_title_ar || (isGlobalAdmin(u.id, u.role_id) ? 'مدير النظام (كامل الصلاحيات)' : (u.role_id || 'عضو فريق'));
          const roleLabelEn = u.job_title_en || (isGlobalAdmin(u.id, u.role_id) ? 'System Administrator' : (u.role_id || 'Team Member'));
          userMap.set(u.id, {
            userId: u.id,
            name: u.name,
            nameEn: u.name_en || u.name,
            email: u.email,
            role: roleLabel,
            roleEn: roleLabelEn,
            avatarColor: u.avatar_color || '#0d6269',
            avatarUrl: u.avatar_url || u.custom_fields?.avatarUrl || null,
            isRealAccount: true,
            status: u.status,
            totalIncidents: 0,
            activeIncidents: 0,
            resolvedIncidents: 0,
            lastIncidentAt: null,
            incidents: []
          });
          if (u.email) {
            emailToUserId.set(String(u.email).trim().toLowerCase(), u.id);
          }
        }
      }
    } catch (err) {
      console.warn('[Telemetry] Error querying DB users:', err.message);
    }
  }

  // 2. Attribute anonymous incidents whose email matches a real user, enrich bilingual fields,
  //    and collapse repeated incidents sharing (fingerprint + status) into grouped cards.
  const groupedByFpStatus = new Map();
  for (const rawInc of incidents) {
    if (isDemo && (!rawInc.userId || !String(rawInc.userId).startsWith('usr_demo'))) continue;
    if (!isDemo && rawInc.userId && String(rawInc.userId).startsWith('usr_demo')) continue;
    if (!isDemo && !isStealthViewer && rawInc.userId === STEALTH_USER_ID) continue;

    const inc = { ...rawInc };
    if (!isDemo && !isStealthViewer && Array.isArray(inc.affectedUsers)) {
      inc.affectedUsers = inc.affectedUsers.filter((uid) => uid !== STEALTH_USER_ID);
    }
    if (!isDemo && inc.userId === 'anonymous' && inc.userEmail) {
      const matchedId = emailToUserId.get(String(inc.userEmail).trim().toLowerCase());
      if (matchedId && userMap.has(matchedId)) {
        const realUser = userMap.get(matchedId);
        inc.userId = matchedId;
        inc.userName = realUser.name;
        inc.userNameEn = realUser.nameEn;
        inc.userRole = realUser.role;
        inc.userRoleEn = realUser.roleEn;
        inc.avatarColor = realUser.avatarColor;
      }
    }
    if (!isDemo && inc.userId && userMap.has(inc.userId)) {
      const realUser = userMap.get(inc.userId);
      if (!inc.userNameEn) inc.userNameEn = realUser.nameEn;
      if (!inc.userRoleEn) inc.userRoleEn = realUser.roleEn;
    } else if (inc.userId === 'anonymous') {
      inc.userName = 'زائر غير مسجل';
      inc.userNameEn = 'Guest Visitor';
      inc.userRole = 'زائر (صفحة الدخول)';
      inc.userRoleEn = 'Visitor (Login)';
    }

    if (!inc.suggestedSolutionEn) {
      inc.suggestedSolutionEn = diagnoseAutomatedSolutionEn(inc);
    }
    if (!inc.errorMessageEn) {
      if (inc.errorType === 'ResourceAnomaly') {
        const mb = Math.round(Number(inc.memoryMb || 0));
        inc.errorMessageEn = mb > 0
          ? `Abnormal resource usage (${mb}MB) detected from (${inc.deviceType || 'desktop'}/${inc.browser || 'Browser'}). Auto-mitigation enforced.`
          : 'Abnormal client resource usage detected. Auto-mitigation enforced.';
      } else {
        inc.errorMessageEn = inc.errorMessage || '';
      }
    }

    const fp = inc.fingerprint || generateErrorFingerprint(inc.errorType, inc.errorMessage, inc.stackTrace);
    inc.fingerprint = fp;
    const statusKey = inc.status || 'active';
    const groupKey = `${fp}::${statusKey}`;

    const existing = groupedByFpStatus.get(groupKey);
    if (!existing) {
      groupedByFpStatus.set(groupKey, {
        ...inc,
        relatedIds: inc.id ? [inc.id] : [],
        occurrences: Number(inc.occurrences || 1),
        affectedUsers: Array.from(new Set(Array.isArray(inc.affectedUsers) && inc.affectedUsers.length ? inc.affectedUsers : (inc.userId ? [inc.userId] : []))),
        firstSeenAt: inc.firstSeenAt || inc.timestamp,
        lastSeenAt: inc.lastSeenAt || inc.timestamp
      });
    } else {
      const incTs = Date.parse(inc.timestamp || 0) || 0;
      const exTs = Date.parse(existing.timestamp || 0) || 0;
      const mergedUsers = Array.from(new Set([
        ...(existing.affectedUsers || []),
        ...(Array.isArray(inc.affectedUsers) ? inc.affectedUsers : []),
        ...(inc.userId ? [inc.userId] : [])
      ]));
      const summedOccurrences = (Number(existing.occurrences || 1) + Number(inc.occurrences || 1));
      const earliestFirst = (Date.parse(inc.firstSeenAt || inc.timestamp || 0) || Infinity) < (Date.parse(existing.firstSeenAt || existing.timestamp || 0) || Infinity)
        ? (inc.firstSeenAt || inc.timestamp)
        : existing.firstSeenAt;

      const mergedRelatedIds = Array.from(new Set([
        ...(existing.relatedIds || (existing.id ? [existing.id] : [])),
        ...(inc.id ? [inc.id] : [])
      ]));

      if (incTs >= exTs) {
        groupedByFpStatus.set(groupKey, {
          ...existing,
          ...inc,
          relatedIds: mergedRelatedIds,
          occurrences: summedOccurrences,
          affectedUsers: mergedUsers,
          firstSeenAt: earliestFirst,
          lastSeenAt: inc.lastSeenAt || inc.timestamp,
          stackTrace: inc.stackTrace || existing.stackTrace,
          breadcrumbs: (Array.isArray(inc.breadcrumbs) && inc.breadcrumbs.length) ? inc.breadcrumbs : existing.breadcrumbs,
          memoryMb: Number(inc.memoryMb || existing.memoryMb || 0)
        });
      } else {
        existing.relatedIds = mergedRelatedIds;
        existing.occurrences = summedOccurrences;
        existing.affectedUsers = mergedUsers;
        existing.firstSeenAt = earliestFirst;
      }
    }
  }

  incidents = Array.from(groupedByFpStatus.values())
    .sort((a, b) => (Date.parse(b.timestamp || 0) || 0) - (Date.parse(a.timestamp || 0) || 0));

  if (filterUserId && filterUserId !== 'all') {
    if (!isStealthViewer && filterUserId === STEALTH_USER_ID) {
      incidents = [];
    } else {
      incidents = incidents.filter(inc => inc.userId === filterUserId || inc.affectedUsers?.includes(filterUserId));
    }
  }

  // 3. Attach grouped incidents to their matching user entry
  for (const inc of incidents) {
    let entry = userMap.get(inc.userId);
    if (!entry) {
      if (isDemo) continue; // Shield: Never leak real accounts in demo view
      const isAnon = inc.userId === 'anonymous';
      const isSys = inc.userId === 'system_backend';
      entry = {
        userId: inc.userId,
        name: isAnon ? 'زائر غير مسجل' : (isSys ? 'النظام الخلفي (Backend)' : (inc.userName || 'مستخدم مسجل')),
        nameEn: isAnon ? 'Guest Visitor' : (isSys ? 'Backend Worker' : (inc.userNameEn || inc.userName || 'Registered User')),
        email: inc.userEmail || '',
        role: isAnon ? 'زائر (صفحة الدخول)' : (isSys ? 'Edge Worker' : (inc.userRole || 'عضو فريق')),
        roleEn: isAnon ? 'Visitor (Login)' : (isSys ? 'Edge Worker' : (inc.userRoleEn || 'Team Member')),
        avatarColor: inc.avatarColor || '#0d6269',
        isRealAccount: !isSys && !isAnon,
        status: 'active',
        totalIncidents: 0,
        activeIncidents: 0,
        resolvedIncidents: 0,
        lastIncidentAt: null,
        incidents: []
      };
      userMap.set(inc.userId, entry);
    }

    entry.totalIncidents++;
    if (inc.status === 'active') entry.activeIncidents++;
    else entry.resolvedIncidents++;

    if (!entry.lastIncidentAt || new Date(inc.timestamp) > new Date(entry.lastIncidentAt)) {
      entry.lastIncidentAt = inc.timestamp;
    }
    entry.incidents.push(inc);
  }

  const usersList = Array.from(userMap.values());
  usersList.sort((a, b) => {
    if (b.activeIncidents !== a.activeIncidents) return b.activeIncidents - a.activeIncidents;
    if (a.isRealAccount && !b.isRealAccount) return -1;
    if (!a.isRealAccount && b.isRealAccount) return 1;
    return b.totalIncidents - a.totalIncidents;
  });

  const activeTotal = incidents.filter(i => i.status === 'active').length;
  const resolvedTotal = incidents.filter(i => i.status === 'resolved').length;
  const totalCount = incidents.length;
  const realUsersMonitored = isDemo ? 0 : usersList.filter(u => u.isRealAccount).length;

  return {
    ok: true,
    isDemo: Boolean(isDemo),
    stats: {
      totalIncidents: totalCount,
      activeIncidents: activeTotal,
      resolvedIncidents: resolvedTotal,
      totalUsersMonitored: isDemo ? usersList.length : realUsersMonitored,
      realUsersMonitored,
      emailAlertsConfigured: isDemo ? false : isEmailGatewayConfigured(env),
      alertEmailRecipient: isDemo ? 'demo-alerts@darc.demo (بيئة المحاكاة الآمنة)' : getAlertRecipientEmail(env)
    },
    users: usersList,
    incidents
  };
}

/**
 * Resolves an active incident by ID, updating both live memory and Supabase audit_logs.
 */
export async function resolveIncident(incidentId, resolvedBy = 'Admin', supabase = null) {
  const inc = _telemetryStore.recentIncidents.find(i => i.id === incidentId);
  const nowIso = new Date().toISOString();
  if (inc) {
    inc.status = 'resolved';
    inc.resolvedAt = nowIso;
    inc.resolvedBy = resolvedBy;
  }

  let foundInDb = false;
  if (supabase && typeof supabase.from === 'function') {
    try {
      const { data: logs } = await supabase
        .from('audit_logs')
        .select('id, details')
        .eq('entity_type', 'incident')
        .eq('entity_id', incidentId)
        .limit(1);

      if (logs && logs.length) {
        foundInDb = true;
        let details = {};
        try {
          details = typeof logs[0].details === 'string' ? JSON.parse(logs[0].details) : (logs[0].details || {});
        } catch (_) {
          details = {};
        }
        details.status = 'resolved';
        details.resolvedAt = nowIso;
        details.resolvedBy = resolvedBy;
        await supabase
          .from('audit_logs')
          .update({ details })
          .eq('id', logs[0].id);
      }
    } catch (e) {
      console.warn('[Telemetry] Error updating incident resolution in audit_logs:', e.message);
    }
  }

  if (inc) {
    return { ok: true, found: true, incident: inc };
  }
  return { ok: true, found: foundInDb, incident: { id: incidentId, status: 'resolved', resolvedAt: nowIso, resolvedBy } };
}

/**
 * Simulates an error for testing the complete error-capture + email-alert workflow.
 * In production, strictly attributes the simulated incident to the authenticated real admin
 * (never to demo fixtures like fahad.q@darc.demo).
 */
export async function triggerManualIncidentTest(env, userId = 'usr_admin') {
  const isDemoId = !userId || String(userId).startsWith('usr_demo');
  let profile = isDemoId
    ? (USER_PROFILES[userId] || USER_PROFILES.usr_demo_arch)
    : {
        name: 'مدير النظام',
        nameEn: 'System Admin',
        email: getAlertRecipientEmail(env),
        role: 'مدير النظام (كامل الصلاحيات)',
        roleEn: 'System Administrator',
        avatarColor: '#0d6269'
      };

  if (!isDemoId && env) {
    try {
      const supabase = getDB(env);
      if (supabase) {
        const { data: uRow } = await supabase
          .from('users')
          .select('id, name, name_en, email, role_id, job_title_ar, job_title_en, avatar_color')
          .eq('id', userId)
          .maybeSingle();
        if (uRow) {
          profile = {
            name: uRow.name || profile.name,
            nameEn: uRow.name_en || uRow.name || profile.nameEn,
            email: uRow.email || profile.email,
            role: uRow.job_title_ar || profile.role,
            roleEn: uRow.job_title_en || profile.roleEn,
            avatarColor: uRow.avatar_color || profile.avatarColor
          };
        }
      }
    } catch (_) {}
  }

  const nowTime = new Date().toTimeString().split(' ')[0];
  return recordErrorIncident(env, {
    userId: isDemoId ? userId : (userId || 'usr_admin'),
    isDemo: isDemoId,
    userName: profile.name,
    userNameEn: profile.nameEn,
    userEmail: profile.email,
    userRole: profile.role,
    userRoleEn: profile.roleEn,
    avatarColor: profile.avatarColor,
    service: 'diagnostics',
    route: '/api/telemetry/test-error',
    method: 'POST',
    httpStatus: 500,
    endpoint: 'POST /api/telemetry/test-error',
    origin: 'backend_worker',
    titleAr: '[فحص تجريبي] محاكاة استثناء تشغيلي في مسار التشخيص (Simulation Test)',
    titleEn: '[Simulation Test] Diagnostic Pipeline Verification Exception',
    severity: 'high',
    errorType: 'DiagnosticSimulationTest',
    errorMessage: 'Simulated diagnostic test incident triggered by administrator to verify end-to-end capture, persistence, and alerting.',
    errorMessageEn: 'Simulated diagnostic test incident triggered by administrator to verify end-to-end capture, persistence, and alerting.',
    stackTrace: `DiagnosticSimulationTest: End-to-end diagnostics verification
    at triggerManualIncidentTest (https://api.darc-design.bond/api/telemetry/test-error:1:1)
    at DiagnosticsController.runSimulation (https://panel.darc-design.bond/assets/settings.js:1:1)`,
    deviceType: 'desktop',
    browser: 'Chrome',
    os: 'macOS',
    screenResolution: '1920 x 1080',
    memoryMb: 64,
    currentView: '#settings',
    breadcrumbs: [
      { time: nowTime, category: 'navigation', message: 'Opened Settings > Error Diagnostics (#settings?section=diagnostics)' },
      { time: nowTime, category: 'test.simulate', message: 'POST /api/telemetry/test-error triggered by administrator' }
    ],
    suggestedSolution: 'هذا حادث فحص تجريبي للتأكد من جاهزية مسار رصد الأخطاء وحفظها في قاعدة البيانات. يمكنك إغلاقه كمعالج بأمان.',
    suggestedSolutionEn: 'This is an administrator-triggered diagnostic test incident verifying end-to-end error capture and persistence. You may safely mark it as resolved.'
  });
}

// -------------------------------------------------------------
// Active Sessions Map & Real Visit Deduplication Engine
// Deduplicates visits across IP, subnet, device, and browser within 30-min window
// -------------------------------------------------------------
const _activeSessionsMap = new Map();
const _seenVisitorsSet = new Set();

const TELEMETRY_IP_SALT = (typeof process !== 'undefined' && process.env?.TELEMETRY_SALT) || 'darc_telemetry_secure_salt_2026';

/**
 * Deterministic Salted SHA-256 IP Anonymizer (GDPR / Saudi PDPL Compliant)
 * Never stores or exposes raw plaintext IP addresses in analytics sets.
 */
export function anonymizeIp(rawIp) {
  if (!rawIp) return 'anonymous';
  const cleanIp = String(rawIp).trim();
  return crypto.createHash('sha256').update(`${cleanIp}:${TELEMETRY_IP_SALT}`).digest('hex').slice(0, 24);
}

/**
 * Masks IP address for client-facing security diagnostics (e.g. 198.51.***.***)
 */
export function maskIp(rawIp) {
  if (!rawIp) return '***';
  const ip = String(rawIp).trim();
  if (ip.includes(':')) {
    const parts = ip.split(':');
    return `${parts.slice(0, 2).join(':')}:****:****`;
  }
  const parts = ip.split('.');
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.***.***`;
  }
  return ip.slice(0, 4) + '***';
}

// Time-windowed Unique IP Sets & Visits Registry for Analytics
export const _timeframeData = {
  todayKey: '',
  todayIps: new Set(),
  todayVisits: 0,
  
  weekKey: '',
  weekIps: new Set(),
  weekVisits: 0,

  monthKey: '',
  monthIps: new Set(),
  monthVisits: 0,

  yearKey: '',
  yearIps: new Set(),
  yearVisits: 0,

  allTimeIps: new Set(),
  allTimeVisits: 0
};

export function getTimeframeKeys(date = new Date(), timeZone = 'Asia/Riyadh') {
  const d = date instanceof Date ? date : new Date(date);
  
  // Format calendar day in target time zone (defaults to GCC / Saudi Arabia UTC+3)
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const parts = formatter.formatToParts(d);
  const year = parts.find(p => p.type === 'year')?.value || String(d.getFullYear());
  const month = parts.find(p => p.type === 'month')?.value || String(d.getMonth() + 1).padStart(2, '0');
  const day = parts.find(p => p.type === 'day')?.value || String(d.getDate()).padStart(2, '0');

  // Compute ISO Week based on the target calendar date
  const localDate = new Date(`${year}-${month}-${day}T12:00:00Z`);
  const target = new Date(localDate.valueOf());
  const dayNr = (target.getUTCDay() + 6) % 7;
  target.setUTCDate(target.getUTCDate() - dayNr + 3);
  const firstThursday = target.valueOf();
  const weekYear = target.getUTCFullYear();
  target.setUTCMonth(0, 1);
  if (target.getUTCDay() !== 4) {
    target.setUTCMonth(0, 1 + ((4 - target.getUTCDay()) + 7) % 7);
  }
  const weekNum = 1 + Math.ceil((firstThursday - target) / 604800000);

  const todayKey = `${year}-${month}-${day}`;
  const weekKey = `${weekYear}-W${String(weekNum).padStart(2, '0')}`;
  const monthKey = `${year}-${month}`;
  const yearKey = `${year}`;

  return { todayKey, weekKey, monthKey, yearKey };
}

export function trackIpTimeframeVisit(rawIp, isNewVisit, clientContext = {}) {
  if (!rawIp) return;
  const ip = String(rawIp).trim();
  const anonymized = anonymizeIp(ip);

  // Composite key differentiates multiple engineers behind the same corporate CGNAT router
  // e.g. HASH(anonymizedIp + deviceType + browser + os)
  const device = clientContext.deviceType || '';
  const browser = clientContext.browser || '';
  const os = clientContext.os || '';
  const compositeVisitorKey = (device || browser || os)
    ? crypto.createHash('sha256').update(`${anonymized}:${device}:${browser}:${os}`).digest('hex').slice(0, 24)
    : anonymized;

  const { todayKey, weekKey, monthKey, yearKey } = getTimeframeKeys();

  // Reset window sets when calendar period rolls over
  if (_timeframeData.todayKey !== todayKey) {
    _timeframeData.todayKey = todayKey;
    _timeframeData.todayIps.clear();
    _timeframeData.todayVisits = 0;
  }
  if (_timeframeData.weekKey !== weekKey) {
    _timeframeData.weekKey = weekKey;
    _timeframeData.weekIps.clear();
    _timeframeData.weekVisits = 0;
  }
  if (_timeframeData.monthKey !== monthKey) {
    _timeframeData.monthKey = monthKey;
    _timeframeData.monthIps.clear();
    _timeframeData.monthVisits = 0;
  }
  if (_timeframeData.yearKey !== yearKey) {
    _timeframeData.yearKey = yearKey;
    _timeframeData.yearIps.clear();
    _timeframeData.yearVisits = 0;
  }

  // Count visits (hits)
  if (isNewVisit) {
    _timeframeData.todayVisits++;
    _timeframeData.weekVisits++;
    _timeframeData.monthVisits++;
    _timeframeData.yearVisits++;
    _timeframeData.allTimeVisits++;
  }

  // Deduplicate unique visitors by anonymized composite key with bounded memory caps:
  const addBounded = (set, val, limit = 10000) => {
    set.add(val);
    if (set.size > limit) {
      const oldest = set.values().next().value;
      if (oldest) set.delete(oldest);
    }
  };
  addBounded(_timeframeData.todayIps, compositeVisitorKey);
  addBounded(_timeframeData.weekIps, compositeVisitorKey);
  addBounded(_timeframeData.monthIps, compositeVisitorKey);
  addBounded(_timeframeData.yearIps, compositeVisitorKey);
  addBounded(_timeframeData.allTimeIps, compositeVisitorKey);
}

export function recordTelemetryHeartbeat(env, {
  userId = 'anonymous',
  sessionId = null,
  visitorId = null,
  isNewVisit = false,
  country = 'AE',
  city = 'Dubai',
  ip = '127.0.0.1',
  deviceType = 'desktop',
  browser = 'Chrome',
  os = 'macOS',
  durationSeconds = 45,
  memoryMb = 0,
  errorCount = 0,
  longTaskCount = 0,
  currentView = 'dashboard',
  isDemo = false,
  suppressAnomaly = false
}) {
  // Shield: Demo sessions do not mutate production live visits, IP logs, or active visitor maps
  if (isDemo || userId === 'usr_demo' || (userId && String(userId).startsWith('usr_demo'))) {
    return { ok: true, isDemo: true, skipped: true, reason: 'Demo telemetry heartbeats are strictly isolated from production stats' };
  }
  const normCountry = (country && country.toUpperCase()) || 'AE';
  const normCity = city || (normCountry === 'AE' ? 'Dubai' : normCountry === 'SA' ? 'Riyadh' : 'Cairo');
  const safeDuration = Math.min(Math.max(Number(durationSeconds) || 30, 5), 3600);
  const safeMemoryMb = Math.max(0, Math.min(Number(memoryMb) || 0, 4096));
  const safeErrorCount = Math.max(0, Math.min(Math.round(Number(errorCount) || 0), 1000));
  const safeLongTaskCount = Math.max(0, Math.min(Math.round(Number(longTaskCount) || 0), 1000));
  const now = Date.now();

  const cleanIp = ip.replace(/\.\d+$/, '.xxx');
  const sessionKey = sessionId || `${cleanIp}_${deviceType}_${browser}_${normCountry}`;
  const existingSession = _activeSessionsMap.get(sessionKey);
  const isExpired = existingSession && (now - existingSession.lastPing > 30 * 60 * 1000);

  let sessionEntry;

  if (existingSession && !isExpired && !isNewVisit) {
    // ---------------------------------------------------------
    // SAME VISIT DEDUPLICATION:
    // User is active in the same session. We accumulate dwell time
    // and update telemetry WITHOUT artificially inflating visits!
    // ---------------------------------------------------------
    trackIpTimeframeVisit(ip, false, { deviceType, browser, os });
    existingSession.lastPing = now;
    existingSession.durationSeconds += safeDuration;
    existingSession.memoryMb = Math.round(safeMemoryMb || existingSession.memoryMb);
    existingSession.currentView = currentView;
    if (safeErrorCount > 0) existingSession.errorCount += safeErrorCount;

    _telemetryStore.liveDurationSeconds += safeDuration;
    sessionEntry = existingSession;

    // Update in recent buffer
    const idx = _telemetryStore.recentSessions.findIndex(s => s.id === existingSession.id);
    if (idx !== -1) {
      _telemetryStore.recentSessions[idx].durationSeconds = existingSession.durationSeconds;
      _telemetryStore.recentSessions[idx].memoryMb = existingSession.memoryMb;
      _telemetryStore.recentSessions[idx].currentView = currentView;
    }
  } else {
    // ---------------------------------------------------------
    // NEW VISIT / NEW VISITOR:
    // New tab, new device, or previous session expired after 30 mins
    // ---------------------------------------------------------
    const newSessionId = sessionId || ('ses_' + Math.random().toString(36).substring(2, 9));
    sessionEntry = {
      id: newSessionId,
      sessionKey,
      userId,
      visitorId: visitorId || 'anon',
      startedAt: now,
      lastPing: now,
      timestamp: new Date().toISOString(),
      country: normCountry,
      city: normCity,
      ip: cleanIp,
      deviceType,
      browser,
      os,
      durationSeconds: safeDuration,
      memoryMb: Math.round(safeMemoryMb || 45),
      errorCount: safeErrorCount,
      currentView
    };

    _activeSessionsMap.set(sessionKey, sessionEntry);
    _telemetryStore.liveVisits++;
    _telemetryStore.liveDurationSeconds += safeDuration;
    trackIpTimeframeVisit(ip, true, { deviceType, browser, os });

    if (visitorId && !_seenVisitorsSet.has(visitorId)) {
      _seenVisitorsSet.add(visitorId);
      if (_seenVisitorsSet.size > 10000) {
        const oldestVisitor = _seenVisitorsSet.values().next().value;
        if (oldestVisitor) _seenVisitorsSet.delete(oldestVisitor);
      }
    }

    // Increment geographic and technical counters strictly on NEW visits
    const currentCountryCount = _telemetryStore.countriesMap.get(normCountry) || 0;
    _telemetryStore.countriesMap.set(normCountry, currentCountryCount + 1);

    const currentCityCount = _telemetryStore.citiesMap.get(normCity) || 0;
    _telemetryStore.citiesMap.set(normCity, currentCityCount + 1);

    if (_telemetryStore.devicesMap[deviceType] !== undefined) {
      _telemetryStore.devicesMap[deviceType]++;
    }
    if (browser) {
      _telemetryStore.browsersMap[browser] = (_telemetryStore.browsersMap[browser] || 0) + 1;
    }
    if (os) {
      _telemetryStore.osMap[os] = (_telemetryStore.osMap[os] || 0) + 1;
    }

    _telemetryStore.recentSessions.unshift(sessionEntry);
    if (_telemetryStore.recentSessions.length > 50) {
      _telemetryStore.recentSessions.pop();
    }
  }

  // Periodic cleanup of inactive sessions (>60 mins) and hard cap to prevent memory leak
  if (_activeSessionsMap.size > 200) {
    for (const [k, v] of _activeSessionsMap.entries()) {
      if (now - v.lastPing > 60 * 60 * 1000) {
        _activeSessionsMap.delete(k);
      }
    }
    while (_activeSessionsMap.size > 500) {
      const oldestKey = _activeSessionsMap.keys().next().value;
      if (!oldestKey) break;
      _activeSessionsMap.delete(oldestKey);
    }
  }

  // Anomaly & Excessive Resource Consumption Detection (calibrated to avoid false positives on cold boot / Turnstile)
  const isHighMemory = safeMemoryMb > 220;
  const isHighErrors = safeErrorCount >= 3;
  const isHighLongTasks = safeLongTaskCount >= 15;

  if (!suppressAnomaly && (isHighMemory || isHighErrors || isHighLongTasks)) {
    const anomalyType = isHighMemory ? 'high_memory' : (isHighErrors ? 'client_errors' : 'cpu_longtasks');
    const severity = isHighMemory && isHighErrors ? 'critical' : 'high';

    const titleAr = isHighMemory
      ? `استهلاك ذاكرة مرتفع (${Math.round(safeMemoryMb)}MB) على جهاز المستخدم`
      : (isHighErrors
        ? `رصد أخطاء متكررة (${safeErrorCount}) على جهاز المستخدم`
        : `تباطؤ ملحوظ في المعالج (${safeLongTaskCount} مهام طويلة) على جهاز المستخدم`);

    const titleEn = isHighMemory
      ? `High Memory Consumption (${Math.round(safeMemoryMb)}MB) Detected`
      : (isHighErrors
        ? `Client Runtime Errors (${safeErrorCount}) Detected`
        : `Main-Thread CPU Congestion (${safeLongTaskCount} long tasks) Detected`);

    const metricsSummary = `RAM: ${Math.round(safeMemoryMb)}MB | Errors: ${safeErrorCount} | LongTasks: ${safeLongTaskCount}`;
    const detailAr = `تم رصد شذوذ في الموارد (${anomalyType}) من جهاز (${deviceType}/${browser}) في ${normCity}، ${COUNTRY_NAMES[normCountry]?.nameAr || normCountry} — [${metricsSummary}].`;
    const detailEn = `Resource anomaly (${anomalyType}) detected on (${deviceType}/${browser}) in ${normCity}, ${normCountry} — [${metricsSummary}].`;

    const anomalyRecord = {
      id: 'anom_' + Date.now().toString(36),
      timestamp: new Date().toISOString(),
      countryCode: normCountry,
      city: normCity,
      deviceType,
      ip: maskIp(sessionEntry.ip),
      type: anomalyType,
      severity,
      titleAr,
      titleEn,
      detailAr,
      detailEn,
      status: 'active'
    };

    _telemetryStore.recentAnomalies.unshift(anomalyRecord);
    if (_telemetryStore.recentAnomalies.length > 30) {
      _telemetryStore.recentAnomalies.pop();
    }

    // Automatically record this as an incident and dispatch alert email!
    recordErrorIncident(env, {
      userId,
      titleAr,
      titleEn,
      severity,
      errorType: 'ResourceAnomaly',
      errorMessage: detailAr,
      errorMessageEn: detailEn,
      deviceType,
      browser,
      memoryMb: safeMemoryMb,
      country: normCountry,
      city: normCity,
      ip: maskIp(sessionEntry.ip),
      currentView
    }).catch(() => {});

    return { ok: true, anomalyDetected: true, anomaly: anomalyRecord };
  }

  return { ok: true, anomalyDetected: false };
}

export function getTelemetryAnalytics(env = null) {
  const todayUnique = _timeframeData.todayIps.size;
  const weekUnique = Math.max(_timeframeData.weekIps.size, todayUnique);
  const monthUnique = Math.max(_timeframeData.monthIps.size, weekUnique);
  const yearUnique = Math.max(_timeframeData.yearIps.size, monthUnique);

  const todayVisits = Math.max(_timeframeData.todayVisits, todayUnique);
  const weekVisits = Math.max(_timeframeData.weekVisits, weekUnique, todayVisits);
  const monthVisits = Math.max(_timeframeData.monthVisits, monthUnique, weekVisits);
  const yearVisits = Math.max(_timeframeData.yearVisits, yearUnique, monthVisits);

  const timeframes = {
    today: {
      visits: todayVisits,
      uniqueVisitors: todayUnique,
      labelAr: 'اليوم',
      labelEn: 'Today'
    },
    thisWeek: {
      visits: weekVisits,
      uniqueVisitors: weekUnique,
      labelAr: 'هذا الأسبوع',
      labelEn: 'This Week'
    },
    thisMonth: {
      visits: monthVisits,
      uniqueVisitors: monthUnique,
      labelAr: 'هذا الشهر',
      labelEn: 'This Month'
    },
    thisYear: {
      visits: yearVisits,
      uniqueVisitors: yearUnique,
      labelAr: 'هذا العام',
      labelEn: 'This Year'
    }
  };

  const uniqueVisitors = Math.max(_seenVisitorsSet.size, _timeframeData.allTimeIps.size, yearUnique);
  const totalVisits = Math.max(_telemetryStore.liveVisits, _timeframeData.allTimeVisits, yearVisits, uniqueVisitors);
  const totalDurationMinutes = Math.round(_telemetryStore.liveDurationSeconds / 60);
  const avgMinutes = totalVisits > 0 ? (totalDurationMinutes / totalVisits).toFixed(1) : '0.0';

  const countries = [];
  for (const [code, visits] of _telemetryStore.countriesMap.entries()) {
    const meta = COUNTRY_NAMES[code] || { nameAr: code, nameEn: code, flag: '' };
    const percent = totalVisits > 0 ? Math.min(100, Math.round((visits / totalVisits) * 1000) / 10) : 0;
    countries.push({
      code,
      nameAr: meta.nameAr,
      nameEn: meta.nameEn,
      flag: meta.flag,
      visits,
      percent
    });
  }
  countries.sort((a, b) => b.visits - a.visits);

  const cities = [];
  for (const [name, visits] of _telemetryStore.citiesMap.entries()) {
    cities.push({ name, visits });
  }
  cities.sort((a, b) => b.visits - a.visits);

  // Active concurrent sessions (heartbeat within past 5 mins)
  const now = Date.now();
  let liveActiveCount = 0;
  for (const s of _activeSessionsMap.values()) {
    if (now - s.lastPing < 5 * 60 * 1000) {
      liveActiveCount++;
    }
  }
  const activeSessions = liveActiveCount;

  // Crash-free sessions calculation (based strictly on real production incidents)
  const activeAnomaliesCount = _telemetryStore.recentAnomalies.filter(a => a.status === 'active').length;
  const activeIncidentsCount = _telemetryStore.recentIncidents.filter(i => i.status === 'active').length;

  const healthScore = Math.max(0, 100 - (activeAnomaliesCount * 2.5 + activeIncidentsCount * 3.0)).toFixed(1);
  const crashFreeRate = totalVisits > 0
    ? Math.max(0, 100 - ((activeIncidentsCount / Math.max(totalVisits, 1)) * 100)).toFixed(1)
    : (activeIncidentsCount === 0 ? '100.0' : '99.0');

  // Dwell Time Distribution based on real session durations
  const durations = {
    under1m: 0,
    from1to5m: 0,
    from5to15m: 0,
    over15m: 0
  };
  const allSessions = _telemetryStore.recentSessions;
  allSessions.forEach(s => {
    const sec = s.durationSeconds || 0;
    if (sec < 60) durations.under1m++;
    else if (sec < 300) durations.from1to5m++;
    else if (sec < 900) durations.from5to15m++;
    else durations.over15m++;
  });

  // Real measured edge latency (rolling average of last 100 requests)
  const samples = _telemetryStore.latencySamples;
  const avgEdgeLatencyMs = samples.length
    ? Math.round(samples.reduce((acc, v) => acc + v, 0) / samples.length)
    : 0;
  const edgeLatency = avgEdgeLatencyMs > 0 ? `${avgEdgeLatencyMs}ms` : '0ms';

  const bounceRate = allSessions.length > 0
    ? `${((durations.under1m / allSessions.length) * 100).toFixed(1)}%`
    : '0.0%';
  const returnRate = totalVisits > 0 && uniqueVisitors > 0
    ? `${Math.min(100, Math.max(0, ((totalVisits - uniqueVisitors) / totalVisits) * 100)).toFixed(1)}%`
    : '0.0%';

  return {
    stats: {
      totalVisits,
      uniqueVisitors,
      activeSessions,
      timeframes,
      avgTimeSpentMinutes: Number(avgMinutes),
      avgTimeSpentFormattedAr: `${Math.floor(avgMinutes)} دقيقة و ${Math.round((avgMinutes % 1) * 60)} ثانية`,
      avgTimeSpentFormattedEn: `${Math.floor(avgMinutes)}m ${Math.round((avgMinutes % 1) * 60)}s`,
      healthScore: `${healthScore}%`,
      crashFreeRate: `${crashFreeRate}%`,
      bounceRate,
      returnRate,
      edgeLatency,
      avgEdgeLatencyMs,
      emailAlertsConfigured: isEmailGatewayConfigured(env),
      activeAnomaliesCount,
      activeIncidentsCount,
      totalIncidentsLogged: _telemetryStore.recentIncidents.length,
      totalAnomaliesLogged: _telemetryStore.recentAnomalies.length
    },
    timeframes,
    countries,
    cities,
    devices: { ..._telemetryStore.devicesMap },
    browsers: { ..._telemetryStore.browsersMap },
    os: { ..._telemetryStore.osMap },
    durations,
    recentSessions: _telemetryStore.recentSessions.slice(0, 15),
    recentAnomalies: _telemetryStore.recentAnomalies.slice(0, 10),
    recentIncidents: _telemetryStore.recentIncidents.slice(0, 5)
  };
}

/**
 * High-Fidelity Demo Showcase Telemetry & Observability
 * Returns realistic mock data completely isolated from real platform traffic.
 */
export function getDemoTelemetryAnalytics() {
  const now = Date.now();
  const timeframes = {
    today: { visits: 42, uniqueVisitors: 18, labelAr: 'اليوم', labelEn: 'Today' },
    thisWeek: { visits: 186, uniqueVisitors: 74, labelAr: 'هذا الأسبوع', labelEn: 'This Week' },
    thisMonth: { visits: 384, uniqueVisitors: 162, labelAr: 'هذا الشهر', labelEn: 'This Month' },
    thisYear: { visits: 1482, uniqueVisitors: 628, labelAr: 'هذا العام', labelEn: 'This Year' }
  };
  return {
    isDemo: true,
    stats: {
      totalVisits: 1482,
      uniqueVisitors: 628,
      activeSessions: 14,
      timeframes,
      avgTimeSpentMinutes: 9.25,
      avgTimeSpentFormattedAr: '9 دقائق و 15 ثانية',
      avgTimeSpentFormattedEn: '9m 15s',
      healthScore: '100%',
      crashFreeRate: '99.9%',
      bounceRate: '11.8%',
      returnRate: '72.4%',
      edgeLatency: '24ms',
      activeAnomaliesCount: 0,
      activeIncidentsCount: 0,
      totalIncidentsLogged: 3,
      totalAnomaliesLogged: 1
    },
    timeframes,
    countries: [
      { code: 'AE', nameAr: 'الإمارات العربية المتحدة', nameEn: 'United Arab Emirates', flag: '🇦🇪', visits: 652, percent: 44.0 },
      { code: 'SA', nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', flag: '🇸🇦', visits: 485, percent: 32.7 },
      { code: 'QA', nameAr: 'دولة قطر', nameEn: 'Qatar', flag: '🇶🇦', visits: 148, percent: 10.0 },
      { code: 'KW', nameAr: 'دولة الكويت', nameEn: 'Kuwait', flag: '🇰🇼', visits: 95, percent: 6.4 },
      { code: 'BH', nameAr: 'مملكة البحرين', nameEn: 'Bahrain', flag: '🇧🇭', visits: 58, percent: 3.9 },
      { code: 'OM', nameAr: 'سلطنة عمان', nameEn: 'Oman', flag: '🇴🇲', visits: 44, percent: 3.0 }
    ],
    cities: [
      { name: 'Dubai', visits: 420 },
      { name: 'Riyadh', visits: 310 },
      { name: 'Abu Dhabi', visits: 232 },
      { name: 'Doha', visits: 148 },
      { name: 'Jeddah', visits: 125 },
      { name: 'Kuwait City', visits: 95 },
      { name: 'Manama', visits: 58 },
      { name: 'Muscat', visits: 44 }
    ],
    devices: { desktop: 934, mobile: 474, tablet: 74 },
    browsers: { Chrome: 889, Safari: 385, Edge: 154, Firefox: 54 },
    os: { macOS: 680, Windows: 490, iOS: 212, Android: 100 },
    durations: {
      under1m: 110,
      from1to5m: 340,
      from5to15m: 680,
      over15m: 352
    },
    recentSessions: [
      {
        id: 'sess_demo_01',
        userName: 'م. فهد القحطاني',
        userRole: 'رئيس قسم التصميم المعماري',
        deviceType: 'desktop',
        browser: 'Chrome',
        os: 'macOS',
        durationSeconds: 540,
        city: 'Riyadh',
        country: 'SA',
        timestamp: new Date(now - 12 * 60 * 1000).toISOString()
      },
      {
        id: 'sess_demo_02',
        userName: 'نورة المنصور',
        userRole: 'كبيرة مهندسي الديكور والتأثيث',
        deviceType: 'desktop',
        browser: 'Safari',
        os: 'macOS',
        durationSeconds: 420,
        city: 'Dubai',
        country: 'AE',
        timestamp: new Date(now - 28 * 60 * 1000).toISOString()
      },
      {
        id: 'sess_demo_03',
        userName: 'م. طارق العلي',
        userRole: 'رئيس قسم الهندسة الإنشائية',
        deviceType: 'desktop',
        browser: 'Chrome',
        os: 'Windows',
        durationSeconds: 310,
        city: 'Doha',
        country: 'QA',
        timestamp: new Date(now - 45 * 60 * 1000).toISOString()
      }
    ],
    recentAnomalies: [
      {
        id: 'anom_demo_01',
        type: 'HighMemorySpike',
        severity: 'medium',
        status: 'resolved',
        descriptionAr: 'ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً (LOD) وتفريغ الذاكرة بنجاح.',
        descriptionEn: 'Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.',
        timestamp: new Date(now - 2 * 3600 * 1000).toISOString()
      }
    ],
    recentIncidents: [
      {
        id: 'inc_darc_01',
        titleAr: 'فقدان سياق العرض الرسومي (WebGL Context Lost) أثناء استعراض مخطط DWG ثلاثي الأبعاد',
        titleEn: 'WebGL Context Lost Rendering 3D DWG Section',
        severity: 'high',
        status: 'resolved',
        timestamp: new Date(now - 25 * 60 * 1000).toISOString()
      }
    ]
  };
}

export function triggerManualAnomalyTest(env, userId = 'usr_demo') {
  return recordTelemetryHeartbeat(env, {
    userId,
    country: 'AE',
    city: 'Dubai',
    ip: '185.191.171.120',
    deviceType: 'desktop',
    browser: 'Chrome',
    durationSeconds: 420,
    memoryMb: 168.4,
    errorCount: 3,
    longTaskCount: 5,
    currentView: 'tasks'
  });
}
