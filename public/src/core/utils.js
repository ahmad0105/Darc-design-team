import { state } from './state.js';
export { showToast } from '../shared/ui.js';

export const I18N = {
  ar: {
    dashboard: 'الرئيسية', projects: 'المشاريع', myTasks: 'مهامي', suppliers: 'الموردين', templates: 'قاعدة المخططات', team: 'فريق العمل', reports: 'التقارير', settings: 'الإعدادات', workspace: 'مساحة العمل', overview: 'نظرة عامة', welcome: 'صباح الخير', welcomeText: 'تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.', portfolioHealth: 'صحة المحفظة', activeProjects: 'مشاريع نشطة', openTasks: 'مهام مفتوحة', overdue: 'مهام متأخرة', dueThisWeek: 'تستحق هذا الأسبوع', projectProgress: 'تقدم المشاريع', projectProgressSub: 'نظرة سريعة على المشاريع التي تحتاج انتباهك.', seeAll: 'عرض الكل', attention: 'يحتاج انتباهك', attentionSub: 'أولويات اليوم والمواعيد القريبة.', teamProgress: 'إنجاز الفريق', teamProgressSub: 'الإنجاز حسب المهام المسندة.', recentPulse: 'نبض التنفيذ', recentPulseSub: 'حركة المهام خلال الأسابيع الأخيرة.', noProjects: 'لا توجد مشاريع حتى الآن', noTasks: 'لا توجد مهام في هذا العرض', noAttention: 'لا يوجد ما يحتاج انتباهًا الآن.', addProject: 'مشروع جديد', addTask: 'مهمة جديدة', addMember: 'إضافة عضو', addRole: 'دور جديد', search: 'بحث...', filter: 'تصفية', all: 'الكل', active: 'نشط', planning: 'تخطيط', atRisk: 'يحتاج انتباه', onTrack: 'على المسار', offTrack: 'متأخر', onHold: 'متوقف', completed: 'مكتمل', archived: 'مؤرشف', tasks: 'المهام', timeline: 'الجدول الزمني', drawings: 'المخططات', documents: 'المستندات', activity: 'النشاط', status: 'الحالة', owner: 'المسؤول', deadline: 'موعد التسليم', progress: 'الإنجاز', completedTasks: 'المهام المكتملة', weightedProgress: 'الإنجاز الموزون', simpleProgress: 'الإنجاز بالعدد', dueDate: 'تاريخ التسليم', startDate: 'تاريخ البداية', client: 'العميل', manager: 'مدير المشروع', health: 'صحة المشروع', create: 'إنشاء', save: 'حفظ التغييرات', cancel: 'إلغاء', edit: 'تعديل', delete: 'حذف', invite: 'إرسال دعوة', deactivate: 'تعطيل', close: 'إغلاق', nameAr: 'الاسم بالعربية', nameEn: 'الاسم بالإنجليزية', description: 'الوصف', role: 'الدور', email: 'البريد الإلكتروني', jobTitle: 'المسمى الوظيفي', accountStatus: 'حالة الحساب', activeAccount: 'مفعّل', pendingAccount: 'بانتظار الدعوة', inactiveAccount: 'معطّل', company: 'الشركة', roles: 'الأدوار والصلاحيات', accounts: 'حسابات الفريق', audit: 'سجل العمليات', permissions: 'الصلاحيات', roleDescription: 'وصف الدور', custom: 'مخصص', builtIn: 'أساسي', noEmail: 'لم يحدد البريد بعد', emailNotConfigured: 'مزود البريد غير مكوّن', emailConfigured: 'البريد مكوّن', notification: 'تنبيه', notifications: 'التنبيهات', unread: 'غير مقروء', markRead: 'تحديد كمقروء', signOut: 'تسجيل الخروج', login: 'تسجيل الدخول', emailAddress: 'البريد الإلكتروني', password: 'كلمة المرور', loginIntro: 'أدخل بياناتك للوصول إلى مساحة عمل DARC.', demoHint: 'استخدم زر العرض التجريبي للدخول السريع', standardLibrary: 'مكتبة المخرجات القياسية', standardLibrarySub: '33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.', useTemplate: 'استخدام القالب', templatesCount: 'قالب', weight: 'الوزن', taskTitle: 'اسم المهمة', taskType: 'نوع المخرج', assignee: 'المسند إليه', priority: 'الأولوية', low: 'منخفضة', medium: 'متوسطة', high: 'عالية', urgent: 'عاجلة', notStarted: 'غير مبدوءة', inProgress: 'قيد التنفيذ', review: 'للمراجعة', approval: 'بانتظار الاعتماد', done: 'مكتملة', blocked: 'متوقفة', canceled: 'ملغاة', reminder: 'تذكير', reminderDate: 'تاريخ التذكير', reminderNote: 'ملاحظة التذكير', saveReminder: 'حفظ التذكير', addFromLibrary: 'إضافة من المكتبة', projectCode: 'رمز المشروع', lifecycle: 'دورة المشروع', adminOnly: 'هذه المنطقة متاحة لمدير النظام فقط.', emailStatus: 'حالة البريد', emailInfo: 'عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.', weightedExplanation: 'الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.', sampleData: 'بيانات تجريبية', projectOverview: 'ملخص المشروع', teamMembers: 'أعضاء المشروع', projectTasks: 'مهام المشروع', noMembers: 'لم تتم إضافة أعضاء بعد', permissionCount: 'صلاحيات', manageOnlyAdmin: 'إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.', confirmDeactivate: 'هل تريد تعطيل هذا الحساب؟', confirmDeleteRole: 'هل تريد حذف هذا الدور المخصص؟', accountReady: 'جاهز للدخول', noAccountAccess: 'بانتظار تفعيل الحساب', today: 'اليوم', days: 'يوم', ago: 'منذ', more: 'المزيد', viewDetails: 'التفاصيل', quickActions: 'إجراءات سريعة', total: 'الإجمالي', reviewed: 'تمت المراجعة', teamLoad: 'عبء الفريق', riskReason: 'سبب التنبيه', currentRevision: 'الإصدار الحالي', approved: 'معتمد', superseded: 'مستبدل', draft: 'مسودة', addReminder: 'إضافة تذكير', noReminder: 'لا يوجد تذكير'
  },
  en: {
    dashboard: 'Home', projects: 'Projects', myTasks: 'My tasks', suppliers: 'Suppliers', templates: 'Drawing library', team: 'Team', reports: 'Reports', settings: 'Settings', workspace: 'Workspace', overview: 'Overview', welcome: 'Good morning', welcomeText: 'Stay close to the most important moves across DARC projects and make the next decision with confidence.', portfolioHealth: 'Portfolio health', activeProjects: 'Active projects', openTasks: 'Open tasks', overdue: 'Overdue tasks', dueThisWeek: 'Due this week', projectProgress: 'Project progress', projectProgressSub: 'A quick view of the projects that need your attention.', seeAll: 'View all', attention: 'Needs your attention', attentionSub: 'Today’s priorities and near-term deadlines.', teamProgress: 'Team progress', teamProgressSub: 'Progress by assigned work.', recentPulse: 'Execution pulse', recentPulseSub: 'Task movement over recent weeks.', noProjects: 'No projects yet', noTasks: 'No tasks in this view', noAttention: 'Nothing needs attention right now.', addProject: 'New project', addTask: 'New task', addMember: 'Add member', addRole: 'New role', search: 'Search...', filter: 'Filter', all: 'All', active: 'Active', planning: 'Planning', atRisk: 'Needs attention', onTrack: 'On track', offTrack: 'Off track', onHold: 'On hold', completed: 'Completed', archived: 'Archived', tasks: 'Tasks', timeline: 'Timeline', drawings: 'Drawings', documents: 'Documents', activity: 'Activity', status: 'Status', owner: 'Owner', deadline: 'Deadline', progress: 'Progress', completedTasks: 'Completed tasks', weightedProgress: 'Weighted progress', simpleProgress: 'Count progress', dueDate: 'Due date', startDate: 'Start date', client: 'Client', manager: 'Project manager', health: 'Project health', create: 'Create', save: 'Save changes', cancel: 'Cancel', edit: 'Edit', delete: 'Delete', invite: 'Send invite', deactivate: 'Deactivate', close: 'Close', nameAr: 'Arabic name', nameEn: 'English name', description: 'Description', role: 'Role', email: 'Email', jobTitle: 'Job title', accountStatus: 'Account status', activeAccount: 'Active', pendingAccount: 'Invite pending', inactiveAccount: 'Inactive', company: 'Company', roles: 'Roles & permissions', accounts: 'Team accounts', audit: 'Audit log', permissions: 'Permissions', roleDescription: 'Role description', custom: 'Custom', builtIn: 'Built-in', noEmail: 'Email not set', emailNotConfigured: 'Email provider not configured', emailConfigured: 'Email configured', notification: 'Notification', notifications: 'Notifications', unread: 'Unread', markRead: 'Mark as read', signOut: 'Sign out', login: 'Sign in', emailAddress: 'Email address', password: 'Password', loginIntro: 'Enter your details to access the DARC workspace.', demoHint: 'Use the Demo Showcase button to explore instantly.', standardLibrary: 'Standard deliverable library', standardLibrarySub: '33 ready-to-use templates so every project starts at the same level.', useTemplate: 'Use template', templatesCount: 'templates', weight: 'Weight', taskTitle: 'Task name', taskType: 'Deliverable type', assignee: 'Assignee', priority: 'Priority', low: 'Low', medium: 'Medium', high: 'High', urgent: 'Urgent', notStarted: 'Not started', inProgress: 'In progress', review: 'In review', approval: 'Awaiting approval', done: 'Complete', blocked: 'Blocked', canceled: 'Canceled', reminder: 'Reminder', reminderDate: 'Reminder date', reminderNote: 'Reminder note', saveReminder: 'Save reminder', addFromLibrary: 'Add from library', projectCode: 'Project code', lifecycle: 'Project lifecycle', adminOnly: 'This area is available to the system administrator only.', emailStatus: 'Email status', emailInfo: 'Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.', weightedExplanation: 'Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.', sampleData: 'Demo data', projectOverview: 'Project overview', teamMembers: 'Project members', projectTasks: 'Project tasks', noMembers: 'No members have been added yet', permissionCount: 'permissions', manageOnlyAdmin: 'Adding, editing, and deleting roles and permissions is available to the system administrator only.', confirmDeactivate: 'Deactivate this account?', confirmDeleteRole: 'Delete this custom role?', accountReady: 'Ready to sign in', noAccountAccess: 'Account activation pending', today: 'Today', days: 'days', ago: 'ago', more: 'More', viewDetails: 'Details', quickActions: 'Quick actions', total: 'Total', reviewed: 'Reviewed', teamLoad: 'Team load', riskReason: 'Attention reason', currentRevision: 'Current revision', approved: 'Approved', superseded: 'Superseded', draft: 'Draft', addReminder: 'Add reminder', noReminder: 'No reminder'
  }
};

export function t(key) { return I18N[state.lang][key] || I18N.ar[key] || key; }
export function choose(ar, en) { return state.lang === 'ar' ? ar : en; }

export function getCookieVal(key) {
  if (typeof document === 'undefined' || !key) return null;
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const c of cookies) {
    const idx = c.indexOf('=');
    if (idx !== -1) {
      const k = c.slice(0, idx).trim();
      if (k === key) {
        return decodeURIComponent(c.slice(idx + 1));
      }
    }
  }
  return null;
}

export function hasSessionIndicator() {
  if (typeof document === 'undefined') return false;
  return getCookieVal('darc_logged_in') === '1';
}

export function isDemoSession() {
  if (typeof window === 'undefined') return false;
  return Boolean(
    state.data?.isDemo ||
    state.currentUser?.isDemo ||
    (state.data?.user && (state.data.user.id === 'usr_demo' || state.data.user.isDemo)) ||
    (state.currentUser && (state.currentUser.id === 'usr_demo' || state.currentUser.isDemo)) ||
    (typeof localStorage !== 'undefined' && localStorage.getItem('darc_user_id') === 'usr_demo')
  );
}

export function resolveAuthHashRoute(rawHash = '', rawSearch = '') {
  const cleanHash = String(rawHash || '').replace(/^#/, '');
  const cleanSearch = String(rawSearch || '').replace(/^\?/, '');

  if (cleanHash) {
    const [viewPart, queryPart] = cleanHash.split('?');
    const params = new URLSearchParams(queryPart || (cleanHash.includes('=') ? cleanHash : ''));
    if (viewPart === 'activate' || viewPart.startsWith('activate=') || params.has('activate')) {
      return { mode: 'activate', token: params.get('token') || params.get('activate') || '' };
    }
    if (viewPart === 'reset-password' || viewPart === 'reset' || viewPart.startsWith('reset=') || params.has('reset')) {
      return { mode: 'reset', token: params.get('token') || params.get('reset') || '' };
    }
    if (viewPart === 'forgot') return { mode: 'forgot', token: '' };
    if (viewPart === 'login') return { mode: 'login', token: '' };
  }

  if (cleanSearch) {
    const searchParams = new URLSearchParams(cleanSearch);
    if (searchParams.has('activate')) {
      return { mode: 'activate', token: searchParams.get('activate') || searchParams.get('token') || '' };
    }
    if (searchParams.has('reset')) {
      return { mode: 'reset', token: searchParams.get('reset') || searchParams.get('token') || '' };
    }
  }
  return null;
}

export function setSessionIndicator(active = true) {
  if (typeof document === 'undefined') return;
  const secure = (typeof window !== 'undefined' && window.location.protocol === 'https:') ? '; Secure' : '';
  let domainPart = '';
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'darc-design.bond' || host.endsWith('.darc-design.bond')) {
      domainPart = '; Domain=.darc-design.bond';
    }
  }

  if (active) {
    document.cookie = `darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${secure}${domainPart}`;
  } else {
    document.cookie = `darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${secure}`;
    if (domainPart) {
      document.cookie = `darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${secure}${domainPart}`;
    }
  }
}

export function savePreferencesCookies({ theme, lang } = {}) {
  if (typeof document === 'undefined') return;
  const maxAge = 31536000; // 1 year
  const secure = (typeof window !== 'undefined' && window.location.protocol === 'https:') ? '; Secure' : '';

  let domainPart = '';
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'darc-design.bond' || host.endsWith('.darc-design.bond')) {
      domainPart = '; Domain=.darc-design.bond';
    }
  }

  // Strict whitelist sanitization against injection or malformed values
  const safeTheme = (theme === 'dark' || theme === 'light') ? theme : null;
  const safeLang = (lang === 'ar' || lang === 'en') ? lang : null;

  if (safeTheme) {
    document.cookie = `darc_theme=${encodeURIComponent(safeTheme)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}${domainPart}`;
    try { window.localStorage.setItem('darc-theme', safeTheme); } catch (e) {}
  }
  if (safeLang) {
    document.cookie = `darc_lang=${encodeURIComponent(safeLang)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}${domainPart}`;
    try { window.localStorage.setItem('darc-locale', safeLang); } catch (e) {}
  }

  const currentTheme = safeTheme || (state && state.theme === 'dark' ? 'dark' : 'light') || 'light';
  const currentLang = safeLang || (state && state.lang === 'en' ? 'en' : 'ar') || 'ar';
  const prefsJson = JSON.stringify({ theme: currentTheme, lang: currentLang });
  document.cookie = `darc_prefs=${encodeURIComponent(prefsJson)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}${domainPart}`;
}

const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' };
const ESC_TEST = /[&<>'"]/;
const ESC_REGEX = /[&<>'"]/g;

export function esc(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (!ESC_TEST.test(str)) return str;
  return str.replace(ESC_REGEX, (character) => ESC_MAP[character]);
}

/**
 * Universal Arabic & Numeral Normalization Engine
 * Unifies Alef variations (أ, إ, آ -> ا), Yaa/Alef-Maksura (ى -> ي), Taa-Marbuta (ة -> ه),
 * removes Tashkeel diacritics, and normalizes Eastern Arabic / Hindi numerals (٠-٩ -> 0-9).
 */
export function normalizeArabic(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .toLowerCase()
    .trim();
}
/**
 * Neutralize CSV / Spreadsheet Formula Injection (CWE-1236)
 * Prepends a single quote to any value starting with formula trigger chars (=, +, -, @, tab, CR)
 */
export function sanitizeForSpreadsheet(val) {
  if (val === null || val === undefined) return '';
  const str = String(val);
  const trimmedLeading = str.trimStart();
  if (/^[=+@\-]/.test(trimmedLeading) || /^[\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  building: '<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',
  checklist: '<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',
  settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  document: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  briefcase: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  sparkles: '<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  thermometer: '<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',
  armchair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  trendingUp: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  // --- Extended Executive & Modern UI Icons ---
  success: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
  error: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
  warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  signal: '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
  bug: '<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',
  flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  celebrate: '<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  footprint: '<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',
  hourglass: '<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
  thumbUp: '<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',
  package: '<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  construction: '<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  suppliers: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
};

export function icon(name, size = 18, extraClass = '') {
  const clsAttr = extraClass ? ` class="${esc(extraClass)}"` : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${clsAttr}>${ICON_PATHS[name] || ICON_PATHS.info}</svg>`;
}

export function statusDot(status = 'active') {
  return `<span class="status-dot status-dot--${esc(status)}" aria-hidden="true"></span>`;
}

export function initials(user) {
  if (!user || typeof user !== 'object') return 'D';
  const source = (state.lang === 'ar' ? user.name : (user.nameEn || user.name)) || user.email || 'DARC';
  const words = String(source).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i, '').split(/\s+/).filter(Boolean);
  return (words.slice(0, 2).map((word) => word[0]).join('') || String(source).slice(0, 2)).toUpperCase();
}

export function isSafeMediaUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (/\.svg($|\?)|<|>|javascript:/i.test(trimmed)) return false;
  return /^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(trimmed);
}

export function avatar(user, extra = '') {
  const safe = user || { name: 'DARC', avatarColor: '#0d6269' };
  const color = /^#[0-9a-f]{6}$/i.test(safe.avatarColor || '') ? safe.avatarColor : '#0d6269';
  const title = esc(choose(safe.name, safe.nameEn || safe.name));
  const safeExtra = esc(extra);
  const safeInitials = esc(initials(safe));
  if (safe.avatarUrl && isSafeMediaUrl(safe.avatarUrl)) {
    return `<span class="avatar ${safeExtra}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${title}"><img src="${esc(safe.avatarUrl)}" alt="${title}" loading="lazy" decoding="async" data-bg="${color}" data-initials="${safeInitials}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></span>`;
  }
  return `<span class="avatar ${safeExtra}" style="background:${color}" title="${title}">${safeInitials}</span>`;
}

export function getTimeBasedGreeting() {
  const hour = new Date().getHours();
  if (state.lang === 'ar') {
    if (hour >= 5 && hour < 12) return 'صباح الخير';
    if (hour >= 12 && hour < 17) return 'مساء الخير';
    if (hour >= 17 && hour < 22) return 'مساء الخير';
    return 'طابت ليلتك';
  } else {
    if (hour >= 5 && hour < 12) return 'Good morning';
    if (hour >= 12 && hour < 17) return 'Good afternoon';
    if (hour >= 17 && hour < 22) return 'Good evening';
    return 'Good night';
  }
}

export function getTaskStatusStyle(task) {
  const status = task?.status;
  const overdue = isOverdue(task);
  const isDark = state.theme === 'dark' || (typeof document !== 'undefined' && document.documentElement?.dataset?.theme === 'dark');

  if (status === 'done' || status === 'completed') {
    return isDark ? {
      color: '#34d399',
      bgColor: 'rgba(16, 185, 129, 0.16)',
      borderColor: 'rgba(52, 211, 153, 0.45)',
      textColor: '#6ee7b7',
      label: choose('مكتملة', 'Completed')
    } : {
      color: '#10b981',
      bgColor: '#ecfdf5',
      borderColor: '#059669',
      textColor: '#065f46',
      label: choose('مكتملة', 'Completed')
    };
  }
  if (status === 'canceled') {
    return isDark ? {
      color: '#94a3b8',
      bgColor: 'rgba(148, 163, 184, 0.14)',
      borderColor: 'rgba(148, 163, 184, 0.35)',
      textColor: '#cbd5e1',
      label: choose('ملغاة', 'Canceled')
    } : {
      color: '#64748b',
      bgColor: '#f1f5f9',
      borderColor: '#cbd5e1',
      textColor: '#475569',
      label: choose('ملغاة', 'Canceled')
    };
  }
  if (status === 'review' || status === 'approval') {
    return isDark ? {
      color: '#a78bfa',
      bgColor: 'rgba(139, 92, 246, 0.18)',
      borderColor: 'rgba(167, 139, 250, 0.45)',
      textColor: '#ddd6fe',
      label: choose('للمراجعة والاعتماد', 'In Review')
    } : {
      color: '#8b5cf6',
      bgColor: '#f5f3ff',
      borderColor: '#7c3aed',
      textColor: '#5b21b6',
      label: choose('للمراجعة والاعتماد', 'In Review')
    };
  }
  if (status === 'blocked' || overdue) {
    return isDark ? {
      color: '#f87171',
      bgColor: 'rgba(239, 68, 68, 0.18)',
      borderColor: 'rgba(248, 113, 113, 0.45)',
      textColor: '#fecaca',
      label: overdue ? choose('متأخرة', 'Overdue') : choose('متوقفة', 'Blocked')
    } : {
      color: '#ef4444',
      bgColor: '#fef2f2',
      borderColor: '#dc2626',
      textColor: '#991b1b',
      label: overdue ? choose('متأخرة', 'Overdue') : choose('متوقفة', 'Blocked')
    };
  }
  if (status === 'in_progress' || status === 'progress') {
    return isDark ? {
      color: '#60a5fa',
      bgColor: 'rgba(37, 99, 235, 0.18)',
      borderColor: 'rgba(96, 165, 250, 0.45)',
      textColor: '#bfdbfe',
      label: choose('قيد التنفيذ', 'In Progress')
    } : {
      color: '#2563eb',
      bgColor: '#eff6ff',
      borderColor: '#3b82f6',
      textColor: '#1e40af',
      label: choose('قيد التنفيذ', 'In Progress')
    };
  }
  // not_started / draft / default
  return isDark ? {
    color: '#94a3b8',
    bgColor: 'rgba(100, 116, 139, 0.18)',
    borderColor: 'rgba(148, 163, 184, 0.35)',
    textColor: '#e2e8f0',
    label: choose('غير مبدوءة', 'Not Started')
  } : {
    color: '#64748b',
    bgColor: '#f8fafc',
    borderColor: '#94a3b8',
    textColor: '#334155',
    label: choose('غير مبدوءة', 'Not Started')
  };
}

function resolveFileExtension(filename, mimeType = '') {
  const rawName = String(filename || '').trim();
  const lastDot = rawName.lastIndexOf('.');
  const parsedExt = lastDot > 0 && lastDot < rawName.length - 1 ? rawName.slice(lastDot + 1).toLowerCase() : '';
  if (parsedExt) return /^[a-z0-9]{1,12}$/i.test(parsedExt) ? parsedExt : '';
  const mime = String(mimeType || '').toLowerCase();
  if (!mime) return '';
  if (mime.includes('pdf')) return 'pdf';
  if (mime.includes('svg')) return 'svg';
  if (mime.includes('heic')) return 'heic';
  if (mime.includes('heif')) return 'heif';
  if (mime.includes('avif')) return 'avif';
  if (mime.includes('webp')) return 'webp';
  if (mime.includes('png')) return 'png';
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  if (mime.includes('gif')) return 'gif';
  if (mime.includes('tiff')) return 'tiff';
  if (mime.includes('bmp')) return 'bmp';
  if (mime.includes('quicktime')) return 'mov';
  if (mime.includes('webm') && mime.startsWith('video/')) return 'webm';
  if (mime.includes('mp4') || mime.startsWith('video/')) return 'mp4';
  if (mime.includes('mpeg') && mime.startsWith('audio/')) return 'mp3';
  if (mime.includes('wav')) return 'wav';
  if (mime.includes('ogg')) return 'ogg';
  if (mime.includes('aac')) return 'aac';
  if (mime.includes('flac')) return 'flac';
  if (mime.startsWith('audio/')) return 'mp3';
  if (mime.includes('csv')) return 'csv';
  if (mime.includes('spreadsheetml') || mime.includes('ms-excel')) return 'xlsx';
  if (mime.includes('wordprocessingml') || mime.includes('msword')) return 'docx';
  if (mime.includes('presentationml') || mime.includes('ms-powerpoint')) return 'pptx';
  if (mime.includes('json')) return 'json';
  if (mime.includes('calendar')) return 'ics';
  if (mime.startsWith('text/')) return 'txt';
  if (mime.includes('zip')) return 'zip';
  return '';
}

export function getFileFormatInfo(filename, mimeType = '') {
  const ext = resolveFileExtension(filename, mimeType);
  const mime = String(mimeType || '').toLowerCase();
  if (['dwg', 'dxf'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'AutoCAD', color: '#0284c7', bg: 'rgba(2,132,199,0.12)', border: 'rgba(2,132,199,0.3)', isCad: true };
  }
  if (['rvt', 'rfa', 'ifc', 'skp', 'pln', '3ds'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'BIM / 3D', color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', border: 'rgba(124,58,237,0.3)', isBim: true };
  }
  if (ext === 'pdf' || mime === 'application/pdf') {
    return { ext: 'PDF', label: 'PDF Blueprint', color: '#dc2626', bg: 'rgba(220,38,38,0.12)', border: 'rgba(220,38,38,0.3)', isPdf: true };
  }
  if (['xlsx', 'xls', 'csv'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'Excel Sheet', color: '#107c41', bg: 'rgba(16,124,65,0.12)', border: 'rgba(16,124,65,0.3)', isExcel: true };
  }
  if (['docx', 'doc', 'rtf', 'odt'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'Word Document', color: '#2b579a', bg: 'rgba(43,87,154,0.12)', border: 'rgba(43,87,154,0.3)', isWord: true };
  }
  if (['pptx', 'ppt', 'key'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'PowerPoint Deck', color: '#d24726', bg: 'rgba(210,71,38,0.12)', border: 'rgba(210,71,38,0.3)', isPpt: true };
  }
  if (['png', 'jpg', 'jpeg', 'webp', 'heic', 'heif', 'gif', 'svg', 'bmp', 'tif', 'tiff', 'avif', 'ico'].includes(ext) || mime.startsWith('image/')) {
    return { ext: ext ? ext.toUpperCase() : 'IMG', label: 'Image', color: '#059669', bg: 'rgba(5,150,105,0.12)', border: 'rgba(5,150,105,0.3)', isImg: true };
  }
  if (['mp4', 'webm', 'mov', 'm4v', 'ogv'].includes(ext) || mime.startsWith('video/')) {
    return { ext: ext ? ext.toUpperCase() : 'VIDEO', label: 'Video', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)', border: 'rgba(139,92,246,0.3)', isVideo: true };
  }
  if (['mp3', 'wav', 'm4a', 'ogg', 'oga', 'aac', 'flac', 'opus', 'wma'].includes(ext) || mime.startsWith('audio/')) {
    return { ext: ext ? ext.toUpperCase() : 'AUDIO', label: 'Audio', color: '#0d9488', bg: 'rgba(13,148,136,0.12)', border: 'rgba(13,148,136,0.3)', isAudio: true };
  }
  if (['txt', 'json', 'md', 'log', 'xml', 'yaml', 'yml', 'ics', 'ini', 'toml'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'Text / Data', color: '#475569', bg: 'rgba(71,85,105,0.12)', border: 'rgba(71,85,105,0.3)', isText: true };
  }
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
    return { ext: ext.toUpperCase(), label: 'Archive', color: '#d97706', bg: 'rgba(217,119,6,0.12)', border: 'rgba(217,119,6,0.3)', isZip: true };
  }
  return { ext: ext.toUpperCase() || 'DOC', label: 'Document', color: '#0d6269', bg: 'rgba(13,98,105,0.12)', border: 'rgba(13,98,105,0.3)', isDoc: true };
}

const CACHEABLE_PREVIEW_EXTS = new Set([
  'png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'bmp', 'avif',
  'pdf', 'mp4', 'webm', 'm4v',
  'mp3', 'wav', 'm4a', 'ogg', 'oga', 'aac',
  'csv', 'txt', 'json', 'md', 'ics', 'dxf'
]);
const MAX_CACHEABLE_PREVIEW_BYTES = 12 * 1024 * 1024;

export function isCacheablePreviewBlob(filename, mimeType = '', size = 0) {
  const numericSize = Number(size) || 0;
  if (numericSize < 0 || numericSize > MAX_CACHEABLE_PREVIEW_BYTES) return false;
  const ext = resolveFileExtension(filename, mimeType);
  return Boolean(ext && CACHEABLE_PREVIEW_EXTS.has(ext));
}

export function extractDrawingVersion(filename) {
  if (!filename) return null;
  const match = filename.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i) || filename.match(/\b(?:rev|r|v)(\d+)\b/i);
  if (match) {
    return `V${parseInt(match[1], 10)}`;
  }
  return null;
}

/**
 * Categorizes an engineering deliverable into its discipline domain
 */
export function detectDocumentDiscipline(doc) {
  if (!doc) return 'architectural';
  if (doc.discipline && typeof doc.discipline === 'string' && doc.discipline !== 'all') {
    return doc.discipline.toLowerCase();
  }
  if (doc.customFields?.discipline && doc.customFields.discipline !== 'all') {
    return String(doc.customFields.discipline).toLowerCase();
  }

  const name = String(doc.originalName || doc.name || '').toUpperCase();
  const ext = (name.split('.').pop() || '').toLowerCase();

  if (name.includes('STRUCT') || name.includes('-S-') || name.includes('STR-') || name.includes('CONCRETE') || name.includes('STEEL') || name.includes('FOUNDATION') || name.includes('REBAR') || name.includes('BEAM') || name.includes('COLUMN') || name.includes('CALCULATION')) {
    return 'structural';
  }
  if (name.includes('MEP') || name.includes('-M-') || name.includes('-E-') || name.includes('-P-') || name.includes('HVAC') || name.includes('ELECTRICAL') || name.includes('PLUMBING') || name.includes('DRAINAGE') || name.includes('LIGHTING')) {
    return 'mep';
  }
  if (name.includes('BOQ') || name.includes('QUANTIT') || name.includes('BILL') || name.includes('SPEC') || ['xlsx', 'xls', 'csv'].includes(ext)) {
    return 'boq';
  }
  if (name.includes('CONTRACT') || name.includes('PERMIT') || name.includes('LICENSE') || name.includes('AGREEMENT') || name.includes('APPROVAL') || name.includes('TENDER')) {
    return 'contracts';
  }
  return 'architectural';
}

export function getDisciplineInfo(disciplineKey) {
  const map = {
    architectural: {
      key: 'architectural',
      labelAr: 'معماري',
      labelEn: 'Architectural',
      color: '#0d6269',
      bg: 'rgba(13, 98, 105, 0.12)',
      border: 'rgba(13, 98, 105, 0.3)',
      icon: 'building'
    },
    structural: {
      key: 'structural',
      labelAr: 'إنشائي',
      labelEn: 'Structural',
      color: '#2563eb',
      bg: 'rgba(37, 99, 235, 0.12)',
      border: 'rgba(37, 99, 235, 0.3)',
      icon: 'shield'
    },
    mep: {
      key: 'mep',
      labelAr: 'كهروميكانيكي',
      labelEn: 'MEP Systems',
      color: '#d97706',
      bg: 'rgba(217, 119, 6, 0.12)',
      border: 'rgba(217, 119, 6, 0.3)',
      icon: 'zap'
    },
    boq: {
      key: 'boq',
      labelAr: 'كميات ومواصفات',
      labelEn: 'BOQ & Specs',
      color: '#059669',
      bg: 'rgba(5, 150, 105, 0.12)',
      border: 'rgba(5, 150, 105, 0.3)',
      icon: 'document'
    },
    contracts: {
      key: 'contracts',
      labelAr: 'عقود وتراخيص',
      labelEn: 'Contracts & Permits',
      color: '#7c3aed',
      bg: 'rgba(124, 58, 237, 0.12)',
      border: 'rgba(124, 58, 237, 0.3)',
      icon: 'award'
    },
    general: {
      key: 'general',
      labelAr: 'عام / مخرجات',
      labelEn: 'General',
      color: '#475569',
      bg: 'rgba(71, 85, 105, 0.12)',
      border: 'rgba(71, 85, 105, 0.3)',
      icon: 'folder'
    }
  };
  return map[disciplineKey] || map.architectural;
}

export function getActiveCalendarSystem() {
  let stored = null;
  try {
    stored = localStorage.getItem('darc_calendar_system');
  } catch (e) {}
  return state.calendarSystem || state.data?.user?.customFields?.calendarSystem || stored || 'gregorian';
}

// High-Performance Cached DateTimeFormatter pool (Eliminates ICU instantiation overhead)
const _dtFormatterCache = new Map();
function getDTFormatter(locale, options = {}) {
  const key = locale + '|' + JSON.stringify(options);
  let fmt = _dtFormatterCache.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, options);
    _dtFormatterCache.set(key, fmt);
  }
  return fmt;
}

export function dateLabel(value, includeYear = true) {
  if (!value) return '—';
  const date = new Date(String(value).length === 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return '—';

  const calSystem = getActiveCalendarSystem();
  if (calSystem === 'hijri') {
    const locale = state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura';
    return getDTFormatter(locale, {
      day: 'numeric',
      month: 'short',
      ...(includeYear ? { year: 'numeric' } : {})
    }).format(date);
  }

  // Unified Gregorian: Day / Month / Year
  const locale = state.lang === 'ar' ? 'ar-u-ca-gregory' : 'en-GB-u-ca-gregory';
  return getDTFormatter(locale, {
    day: 'numeric',
    month: 'short',
    ...(includeYear ? { year: 'numeric' } : {})
  }).format(date);
}

export function formatUnifiedDateNumeric(value) {
  if (!value) return '—';
  const date = new Date(String(value).length === 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return '—';
  const calSystem = getActiveCalendarSystem();
  if (calSystem === 'hijri') {
    const locale = state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura';
    return getDTFormatter(locale, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  }
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

export function formatDateTime(value, options = {}) {
  if (!value) return { date: '—', time: '—', full: '—' };
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return { date: String(value), time: '—', full: String(value) };

    const calSystem = getActiveCalendarSystem();
    const isAr = state.lang === 'ar';

    const dateLocale = calSystem === 'hijri'
      ? (isAr ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura')
      : (isAr ? 'ar-u-ca-gregory' : 'en-GB-u-ca-gregory');

    const date = getDTFormatter(dateLocale, {
      year: 'numeric',
      month: options.monthStyle || 'short',
      day: 'numeric'
    }).format(d);

    const timeLocale = isAr ? 'ar-SA' : 'en-US';
    const time = getDTFormatter(timeLocale, {
      hour: '2-digit',
      minute: '2-digit',
      ...(options.includeSeconds !== false ? { second: '2-digit' } : {}),
      hour12: true
    }).format(d);

    return { date, time, full: `${date} ${time}` };
  } catch (e) {
    return { date: String(value), time: '—', full: String(value) };
  }
}

export function formatReportDate(value = new Date()) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const calSystem = getActiveCalendarSystem();
  const isAr = state.lang === 'ar';
  const locale = calSystem === 'hijri'
    ? (isAr ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura')
    : (isAr ? 'ar-u-ca-gregory' : 'en-GB-u-ca-gregory');

  return getDTFormatter(locale, {
    dateStyle: 'full'
  }).format(d);
}

export function formatReportTime(value = new Date()) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const isAr = state.lang === 'ar';
  return getDTFormatter(isAr ? 'ar-SA' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(d);
}

export function getHijriDateEquivalent(value) {
  if (!value) return '';
  const date = new Date(String(value).length === 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return '';
  return getDTFormatter('ar-SA-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

export function parseEndOfDay(value) {
  if (!value) return null;
  if (value instanceof Date) {
    if (isNaN(value.getTime())) return null;
    return value;
  }
  if (typeof value === 'number') {
    const d = new Date(value);
    if (isNaN(d.getTime())) return null;
    return d;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    // Strictly date-only format (e.g. YYYY-MM-DD from <input type="date">) -> set to end of working day (23:59:59.999)
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      const [y, m, d] = trimmed.split('-').map(Number);
      return new Date(y, m - 1, d, 23, 59, 59, 999);
    }
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return null;
}

export function dueLabel(value) {
  if (!value) return '—';
  const due = parseEndOfDay(value);
  if (!due || isNaN(due.getTime())) return '—';
  const diff = Math.ceil((due - new Date()) / 86_400_000);
  if (isNaN(diff)) return '—';
  if (diff < 0) return choose(`متأخرة ${Math.abs(diff)} ${t('days')}`, `${Math.abs(diff)} ${t('days')} ${t('ago')}`);
  if (diff === 0) return t('today');
  return choose(`بعد ${diff} ${t('days')}`, `in ${diff} ${t('days')}`);
}

export function isOverdue(task) {
  if (!task?.dueDate || ['done', 'completed', 'canceled'].includes(task.status)) return false;
  const due = parseEndOfDay(task.dueDate);
  return due ? due < new Date() : false;
}

/**
 * Evaluates the 3-Tier SLA deadline urgency of a task:
 * - 'overdue': due date has passed (< 0 hours) -> Red
 * - 'due_24h': 0 to 24 hours remaining -> Critical (Coral Orange #ea580c)
 * - 'due_48h': 24 to 48 hours remaining -> Moderate (Warm Amber #d97706)
 * - 'due_72h': 48 to 72 hours remaining -> Early notice (Sky Blue #0284c7)
 * - null: > 72 hours, completed, or no due date
 */
export function getTaskDueTier(task) {
  if (!task?.dueDate || ['done', 'completed', 'canceled'].includes(task.status)) return null;
  const due = parseEndOfDay(task.dueDate);
  if (!due) return null;
  const now = new Date();
  const diffHours = (due.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (diffHours < 0) return 'overdue';
  if (diffHours <= 24) return 'due_24h';
  if (diffHours <= 48) return 'due_48h';
  if (diffHours <= 72) return 'due_72h';
  return null;
}

export function isDueSoon(task, withinDays = 3) {
  if (!task?.dueDate || ['done', 'completed', 'canceled'].includes(task.status)) return false;
  const due = parseEndOfDay(task.dueDate);
  if (!due) return false;
  const days = Number.isFinite(Number(withinDays)) ? Math.max(0, Number(withinDays)) : 3;
  const diffHours = (due.getTime() - Date.now()) / (1000 * 60 * 60);
  return diffHours >= 0 && diffHours <= days * 24;
}

export function statusText(key) {
  switch (key) {
    case 'not_started': return t('notStarted');
    case 'in_progress': return t('inProgress');
    case 'review': return t('review');
    case 'approval': return t('approval');
    case 'done': return t('done');
    case 'blocked': return t('blocked');
    case 'canceled': return t('canceled');
    case 'planning': return t('planning');
    case 'active': return t('active');
    case 'on_hold': return t('onHold');
    case 'completed': return t('completed');
    case 'archived': return t('archived');
    case 'on_track': return t('onTrack');
    case 'at_risk': return t('atRisk');
    case 'off_track': return t('offTrack');
    default: return key || '';
  }
}

export function statusBadge(status) {
  if (!status) return `<span style="color:var(--muted)">—</span>`;
  return `<span class="status-badge ${esc(status)}">${esc(statusText(status))}</span>`;
}

export function priorityText(key) {
  switch (key) {
    case 'low': return t('low');
    case 'medium': return t('medium');
    case 'high': return t('high');
    case 'urgent': return t('urgent');
    default: return key || '';
  }
}

export function isNotificationRead(n) {
  if (!n) return false;
  if (n.read === true) return true;
  if (n.read === false) return false;
  return Boolean(n.readAt || n.read_at);
}

export function roleFor(userOrId) {
  const user = typeof userOrId === 'string' ? state.data?.users?.find((item) => item.id === userOrId) : userOrId;
  if (!user) return null;
  return state.data?.roles?.find((role) => role.id === user.roleId) || { id: user.roleId, nameAr: user.roleNameAr || '', nameEn: user.roleNameEn || '', permissions: [] };
}

export function roleName(userOrId) {
  const role = roleFor(userOrId);
  return role ? choose(role.nameAr, role.nameEn) : '—';
}

export const PERMISSION_ALIASES = {
  create_projects: ['create_project', 'create_projects'],
  create_project: ['create_project', 'create_projects'],
  edit_projects: ['edit_project', 'edit_projects'],
  edit_project: ['edit_project', 'edit_projects'],
  delete_projects: ['delete_project', 'delete_projects'],
  delete_project: ['delete_project', 'delete_projects'],
  view_projects: ['view_projects', 'view_project'],
  view_project: ['view_projects', 'view_project'],
  create_tasks: ['manage_tasks', 'create_tasks', 'create_task'],
  create_task: ['manage_tasks', 'create_tasks', 'create_task'],
  edit_tasks: ['manage_tasks', 'edit_tasks', 'edit_task'],
  edit_task: ['manage_tasks', 'edit_tasks', 'edit_task'],
  delete_tasks: ['manage_tasks', 'delete_tasks', 'delete_task'],
  delete_task: ['manage_tasks', 'delete_tasks', 'delete_task'],
  manage_tasks: ['manage_tasks', 'create_tasks', 'edit_tasks', 'delete_tasks', 'create_task', 'edit_task'],
  upload_documents: ['upload_documents', 'upload_document'],
  upload_document: ['upload_documents', 'upload_document'],
  delete_documents: ['delete_documents', 'delete_document'],
  delete_document: ['delete_documents', 'delete_document'],
  review_tasks: ['review_tasks', 'review_task'],
  review_task: ['review_tasks', 'review_task'],
  approve_tasks: ['approve_tasks', 'approve_task'],
  approve_task: ['approve_tasks', 'approve_task'],
  manage_templates: ['manage_templates', 'manage_template'],
  manage_template: ['manage_templates', 'manage_template'],
  manage_company: ['manage_company', 'manage_settings'],
  manage_settings: ['manage_settings', 'manage_company'],
  manage_roles: ['manage_roles', 'manage_role'],
  manage_role: ['manage_roles', 'manage_role'],
  manage_users: ['manage_users'],
  manage_existing_account_permissions: ['manage_existing_account_permissions', 'manage_users'],
  manage_trash: ['manage_trash'],
  view_audit_logs: ['view_audit_logs'],
  view_user_activity: ['view_user_activity', 'manage_users'],
  view_suppliers: ['view_suppliers', 'view_supplier'],
  send_rfq: ['send_rfq', 'send_rfqs'],
  manage_suppliers: ['manage_suppliers', 'manage_supplier']
};

const DANGEROUS_CLIENT_EXTS = new Set([
  'exe', 'bat', 'cmd', 'sh', 'bash', 'ps1', 'vbs', 'js', 'mjs', 'cjs',
  'py', 'php', 'phtml', 'php3', 'php4', 'php5', 'phps', 'html', 'htm',
  'xhtml', 'jar', 'msi', 'dll', 'com', 'scr', 'hta', 'svg', 'apk', 'app',
  'deb', 'rpm', 'vbe', 'wsf', 'wsh', 'jsp', 'asp', 'aspx', 'cgi', 'pl',
  'elf', 'bin', 'reg', 'gadget', 'docm', 'xlsm', 'pptm', 'dotm', 'xltm',
  'inf', 'ins', 'sct', 'wsc', 'cpl', 'msc', 'msp', 'mst', 'pif', 'application'
]);

/**
 * Validates file name/extension and MIME type against executable/script uploads (parity with backend isDangerousFile).
 * Accepts either a File object or (filename, mimeType).
 */
export function isDangerousClientFile(fileOrName, mimeType = '') {
  const rawName = typeof fileOrName === 'string' ? fileOrName : fileOrName?.name;
  if (!rawName || typeof rawName !== 'string') return true;
  const trimmed = rawName.trim();
  if (!trimmed) return true;

  if (/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(trimmed)) return true;
  if (trimmed.includes('..') || trimmed.includes('/') || trimmed.includes('\\') || /%2e%2e|%2f|%5c|%00/i.test(trimmed)) return true;
  if (trimmed.startsWith('.')) return true;

  const parts = trimmed.toLowerCase().split('.');
  if (parts.length >= 2) {
    for (const part of parts.slice(1)) {
      if (DANGEROUS_CLIENT_EXTS.has(part.trim())) return true;
    }
  }

  const resolvedMime = (mimeType || (typeof fileOrName === 'object' ? fileOrName?.type : '') || '').toLowerCase();
  if (
    resolvedMime.includes('javascript') ||
    resolvedMime.includes('ecmascript') ||
    resolvedMime.includes('vbscript') ||
    resolvedMime.includes('html') ||
    resolvedMime.includes('svg+xml') ||
    resolvedMime.includes('x-msdownload') ||
    resolvedMime.includes('x-sh') ||
    resolvedMime.includes('x-php') ||
    resolvedMime.includes('x-httpd-php') ||
    resolvedMime.includes('x-executable') ||
    resolvedMime.includes('application/x-bat') ||
    resolvedMime.includes('application/x-msdos-program')
  ) {
    return true;
  }
  return false;
}

function roleArrayGrants(perms, permission) {
  if (!Array.isArray(perms) || !perms.length) return false;
  if (perms.includes('*')) return true;
  const aliases = PERMISSION_ALIASES[permission];
  if (Array.isArray(aliases)) return aliases.some(a => perms.includes(a));
  return perms.includes(permission) || Boolean(aliases && perms.includes(aliases));
}

export function can(permission, projectId = null) {
  if (isAdmin()) return true;
  const userId = state.data?.user?.id;
  const baseRoleId = state.data?.user?.roleId || state.data?.user?.role_id;
  const basePermissions = state.data?.role?.permissions || [];

  if (basePermissions.includes('*')) return true;

  const baseGrants = roleArrayGrants(basePermissions, permission);
  if (baseGrants) {
    if (!projectId) return true;
    // Mirror backend: only genuinely global/portfolio roles bypass per-project membership checks
    if (baseRoleId === 'portfolio_manager' || basePermissions.includes('manage_projects') || basePermissions.includes('view_all_projects')) {
      return true;
    }
  }

  if (projectId) {
    if (!Array.isArray(state.data?.projects)) return false;
    const proj = state.data.projects.find(p => p.id === projectId);
    if (!proj || proj.deletedAt || proj.deleted_at) return false;
    let activeRoleId = null;
    if ((proj.managerId || proj.manager_id) === userId) {
      activeRoleId = 'project_manager';
    } else if (Array.isArray(proj.members)) {
      const entry = proj.members.find(m => (typeof m === 'object' ? (m.userId || m.id || m.user_id) : m) === userId);
      if (entry) {
        activeRoleId = (typeof entry === 'object' && (entry.roleId || entry.role_id)) ? (entry.roleId || entry.role_id) : baseRoleId;
      }
    } else if (Array.isArray(proj.memberIds) && proj.memberIds.includes(userId)) {
      activeRoleId = baseRoleId;
    }
    if (!activeRoleId) return false;
    const roleObj = activeRoleId === baseRoleId
      ? state.data?.role
      : (state.data?.roles || []).find(r => r.id === activeRoleId);
    if (!roleObj) return false;
    return roleArrayGrants(roleObj?.permissions || [], permission);
  }

  return baseGrants;
}

export function canRenameDocument(doc) {
  if (!doc) return false;
  if (isAdmin()) return true;
  const userId = state.data?.user?.id;
  const projectId = doc.projectId || doc.project_id || null;
  const isApprover = can('approve_tasks', projectId);
  if (doc.status === 'approved') return isApprover;
  const uploaderId = doc.uploaderId || doc.uploader_id;
  return isApprover || uploaderId === userId || can('edit_tasks', projectId) || can('review_tasks', projectId);
}

export function canDeleteDocument(doc) {
  if (!doc) return false;
  if (isAdmin()) return true;
  const userId = state.data?.user?.id;
  const projectId = doc.projectId || doc.project_id || null;
  const isApprover = can('approve_tasks', projectId);
  const hasDelPerm = can('delete_documents', projectId);
  if (doc.status === 'approved') return isApprover || hasDelPerm;
  const uploaderId = doc.uploaderId || doc.uploader_id;
  return uploaderId === userId || hasDelPerm || isApprover;
}

export function isAdmin() {
  const userId = state.data?.user?.id;
  const roleId = state.data?.user?.roleId || state.data?.user?.role_id;
  return roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
}

/**
 * Checks if a task is assigned to a specific user (either as primary assignee or additional collaborator)
 */
export function isTaskAssignedToUser(task, userId) {
  if (!task || !userId) return false;
  const primaryId = task.assigneeId || task.assignee_id;
  if (primaryId === userId) return true;
  const additional = task.customFields?.additionalAssignees ||
                     task.customFields?.additional_assignees ||
                     task.custom_fields?.additionalAssignees ||
                     task.custom_fields?.additional_assignees;
  if (Array.isArray(additional) && additional.includes(userId)) return true;
  return false;
}

export function teamMetrics(userId, tasks) {
  const mine = (tasks || []).filter((task) => isTaskAssignedToUser(task, userId));
  const weight = mine.reduce((sum, task) => sum + Number(task.weight || 1), 0);
  const progress = weight ? Math.round(mine.reduce((sum, task) => sum + task.progress * Number(task.weight || 1), 0) / weight) : 0;
  return { tasks: mine.length, progress, overdue: mine.filter(isOverdue).length };
}

export function canManageAccountPermissions() {
  return isAdmin() || state.data?.user?.roleId === 'account_permissions_manager' || state.data?.role?.permissions?.includes('manage_existing_account_permissions');
}

export function canAccessSettingsSection(sectionKey) {
  const userIsAdmin = isAdmin();
  if (sectionKey === 'profile' || sectionKey === 'security' || sectionKey === 'notifications') return true;
  if (sectionKey === 'company') return userIsAdmin || can('manage_settings');
  if (sectionKey === 'whatsapp') return userIsAdmin || can('manage_settings') || state.data?.user?.roleId === 'account_permissions_manager';
  if (sectionKey === 'roles') return userIsAdmin || can('manage_roles');
  if (sectionKey === 'accounts') return userIsAdmin || can('manage_users') || can('manage_existing_account_permissions') || can('view_user_activity');
  if (sectionKey === 'trash') return userIsAdmin || can('manage_trash');
  if (sectionKey === 'audit') return userIsAdmin || can('view_audit_logs');
  if (sectionKey === 'analytics') return userIsAdmin || can('manage_settings') || can('view_audit_logs');
  if (sectionKey === 'diagnostics') return userIsAdmin || can('manage_settings');
  if (sectionKey === 'vault') return userIsAdmin;
  return false;
}

export function currentViewTitle() {
  if (state.view === 'project-detail') return choose('تفاصيل المشروع', 'Project details');
  return ({ dashboard: t('dashboard'), projects: t('projects'), tasks: t('myTasks'), documents: t('documents'), suppliers: t('suppliers'), templates: t('templates'), team: t('team'), reports: t('reports'), settings: t('settings') }[state.view] || t('dashboard'));
}

let _sharedSuccessAudioCtx = null;

/**
 * Plays a soft, luxury 2-tone audio chime via Singleton AudioContext (Zero Memory Leaks)
 * Pure native browser audio, 0 external assets, 0ms latency.
 */
export function playSuccessChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!_sharedSuccessAudioCtx || _sharedSuccessAudioCtx.state === 'closed') {
      _sharedSuccessAudioCtx = new AudioContextClass();
    } else if (_sharedSuccessAudioCtx.state === 'suspended') {
      _sharedSuccessAudioCtx.resume().catch(() => {});
    }
    const ctx = _sharedSuccessAudioCtx;

    const now = ctx.currentTime;
    
    // Tone 1 (D5 ~ 587.33 Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(587.33, now);
    gain1.gain.setValueAtTime(0.08, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    // Tone 2 (A5 ~ 880 Hz - harmonious higher fifth)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(880, now + 0.12);
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.setValueAtTime(0.09, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.12);
    osc2.stop(now + 0.65);
  } catch (e) {
    // Audio autoplay restrictions or unsupported
  }
}

/**
 * Executes a heavy computation off the main UI thread inside an ephemeral Web Worker.
 * Preserves 60 FPS fluidity during large report generation and exports.
 */
export function runInWorker(taskFn, data) {
  if (typeof window === 'undefined' || typeof Worker === 'undefined' || typeof Blob === 'undefined') {
    return Promise.resolve(taskFn(data));
  }
  return new Promise((resolve, reject) => {
    try {
      const workerBlob = new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${taskFn.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `], { type: 'application/javascript' });
      const url = URL.createObjectURL(workerBlob);
      const worker = new Worker(url);
      worker.onmessage = (e) => {
        URL.revokeObjectURL(url);
        worker.terminate();
        if (e.data.ok) resolve(e.data.result);
        else reject(new Error(e.data.error));
      };
      worker.onerror = (err) => {
        URL.revokeObjectURL(url);
        worker.terminate();
        reject(err);
      };
      worker.postMessage(data);
    } catch (e) {
      try {
        resolve(taskFn(data));
      } catch (err) {
        reject(err);
      }
    }
  });
}

export function getDaysOverdue(dueDate) {
  if (!dueDate) return 0;
  const end = parseEndOfDay(dueDate);
  if (!end || isNaN(end.getTime())) return 0;
  const diff = Date.now() - end.getTime();
  return diff > 0 ? Math.ceil(diff / 86400000) : 0;
}

export function getCompanyBranding() {
  const comp = state.data?.company || {};
  const nameAr = comp.nameAr || comp.name || 'فريق دارك للتصميم';
  const nameEn = comp.nameEn || comp.name || 'DARC Design Team';
  const displayName = choose(nameAr, nameEn);

  const rawLogo = comp.logoUrl || '';
  let logoUrl = isSafeMediaUrl(rawLogo) ? rawLogo : '';

  if (logoUrl.startsWith('/') && typeof window !== 'undefined' && window.location?.origin) {
    logoUrl = `${window.location.origin}${logoUrl}`;
  }

  return {
    nameAr,
    nameEn,
    displayName,
    logoUrl,
    emailFrom: comp.emailFrom || '',
    emailTo: comp.emailTo || '',
    phone: comp.phone || '',
    website: comp.website || '',
    address: comp.address || ''
  };
}

const DEFAULT_FAVICON_URL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='25' fill='%230d6269'/%3E%3Ctext x='50%25' y='67%25' font-size='52' font-family='sans-serif' font-weight='bold' fill='%23ffffff' text-anchor='middle'%3ED%3C/text%3E%3C/svg%3E";
const DEFAULT_APPLE_TOUCH_ICON = '/company-logo.png';
let _lastAppliedFaviconSource = null;

function isDemoWorkspace() {
  if (state.data?.isDemo || state.data?.user?.isDemo || state.data?.user?.id === 'usr_demo') {
    return true;
  }
  if (typeof localStorage !== 'undefined') {
    try {
      return localStorage.getItem('darc_user_id') === 'usr_demo';
    } catch {
      return false;
    }
  }
  return false;
}

function isCrossOriginUrl(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  if (typeof window === 'undefined' || !window.location?.origin) return false;
  try {
    return new URL(url, window.location.origin).origin !== window.location.origin;
  } catch {
    return false;
  }
}

function setFaviconLinks(href, type = 'image/png', appleHref = href) {
  if (typeof document === 'undefined' || !document.head) return;
  let iconLink = document.querySelector('link[rel="icon"]');
  if (!iconLink) {
    iconLink = document.createElement('link');
    iconLink.setAttribute('rel', 'icon');
    document.head.appendChild(iconLink);
  }
  iconLink.setAttribute('type', type);
  iconLink.setAttribute('href', href);

  let appleLink = document.querySelector('link[rel="apple-touch-icon"]');
  if (!appleLink) {
    appleLink = document.createElement('link');
    appleLink.setAttribute('rel', 'apple-touch-icon');
    document.head.appendChild(appleLink);
  }
  appleLink.setAttribute('href', href === DEFAULT_FAVICON_URL ? DEFAULT_APPLE_TOUCH_ICON : appleHref);
}

function renderRoundedLogoDataUrl(img, size, paddingRatio = 0) {
  const natW = img.naturalWidth || img.width;
  const natH = img.naturalHeight || img.height;
  if (!natW || !natH) return null;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const radius = Math.round(size * 0.22);
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.clip();

  const aspect = Math.max(natW, natH) / Math.min(natW, natH);
  // Square/near-square logos fill cleanly with no forced white border; wide/tall logos stay centered with breathing room
  const pad = aspect > 1.25 ? Math.round(size * Math.max(paddingRatio, 0.08)) : 0;
  const maxDim = size - pad * 2;
  const scale = aspect > 1.25
    ? Math.min(maxDim / natW, maxDim / natH)
    : Math.max(maxDim / natW, maxDim / natH);
  const drawW = Math.round(natW * scale);
  const drawH = Math.round(natH * scale);
  const drawX = Math.round((size - drawW) / 2);
  const drawY = Math.round((size - drawH) / 2);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, drawW, drawH);

  return canvas.toDataURL('image/png');
}

/**
 * Scales and centers the company logo into crisp 64x64 (tab favicon) and
 * 180x180 (Apple touch icon) rounded tiles without stretching or white-border distortion.
 */
export function applyCompanyFavicon(explicitLogoUrl) {
  if (typeof document === 'undefined') return;

  let rawUrl = explicitLogoUrl;
  if (rawUrl === undefined) {
    rawUrl = state.data?.company?.logoUrl || '';
    if (!rawUrl && typeof localStorage !== 'undefined') {
      try {
        const key = isDemoWorkspace() ? 'darc_demo_company_logo' : 'darc_company_logo';
        rawUrl = localStorage.getItem(key) || '';
      } catch {
        rawUrl = '';
      }
    }
  }

  const safeUrl = isSafeMediaUrl(rawUrl) ? rawUrl : '';
  if (!safeUrl) {
    if (_lastAppliedFaviconSource === DEFAULT_FAVICON_URL) return;
    _lastAppliedFaviconSource = DEFAULT_FAVICON_URL;
    setFaviconLinks(DEFAULT_FAVICON_URL, 'image/svg+xml', DEFAULT_APPLE_TOUCH_ICON);
    return;
  }

  if (safeUrl === _lastAppliedFaviconSource) return;
  _lastAppliedFaviconSource = safeUrl;

  if (typeof Image === 'undefined') {
    setFaviconLinks(safeUrl, 'image/png', safeUrl);
    return;
  }

  const img = new Image();
  const needsCors = isCrossOriginUrl(safeUrl);
  if (needsCors) {
    img.crossOrigin = 'anonymous';
  }

  img.onload = () => {
    if (_lastAppliedFaviconSource !== safeUrl) return;
    try {
      const tabIcon = renderRoundedLogoDataUrl(img, 64, 0.08);
      if (!tabIcon) {
        setFaviconLinks(safeUrl, 'image/png', safeUrl);
        return;
      }
      const touchIcon = renderRoundedLogoDataUrl(img, 180, 0.08) || tabIcon;
      setFaviconLinks(tabIcon, 'image/png', touchIcon);
    } catch {
      // Cross-origin tainted canvas fallback
      setFaviconLinks(safeUrl, 'image/png', safeUrl);
    }
  };

  img.onerror = () => {
    if (_lastAppliedFaviconSource !== safeUrl) return;
    if (needsCors) {
      // External host may lack CORS headers; use the validated URL directly instead of failing back to "D"
      setFaviconLinks(safeUrl, 'image/png', safeUrl);
      return;
    }
    // Keep _lastAppliedFaviconSource = safeUrl so broken URLs do not trigger retry storms on every renderApp()
    setFaviconLinks(DEFAULT_FAVICON_URL, 'image/svg+xml', DEFAULT_APPLE_TOUCH_ICON);
  };

  img.src = safeUrl;
}

export function __resetFaviconStateForTests() {
  _lastAppliedFaviconSource = null;
}

export function exportXLS(filename, htmlTable) {
  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <style>
        table { border-collapse: collapse; font-family: 'Segoe UI', Tahoma, Arial, sans-serif; }
        td, th { border: 1px solid #333; padding: 7px 10px; text-align: right; vertical-align: middle; }
        .title { font-size: 18px; font-weight: bold; background: #0d6269; color: #fff; text-align: center; }
        .subtitle { font-size: 14px; font-weight: bold; background: #eef2f2; text-align: center; }
        .meta { font-size: 12px; text-align: center; background: #f9fafa; color: #475569; }
        .header { font-weight: bold; background: #d4e0e0; text-align: center; }
      </style>
    </head>
    <body dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">
      ${htmlTable}
    </body>
    </html>
  `;
  const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = (filename.endsWith('.xls') ? filename : `${filename}.xls`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getTaskSortOrder(task) {
  if (!task || typeof task !== 'object') return 999999;
  const cf = task.customFields || task.custom_fields || {};
  const candidates = [task.sortOrder, task.sort_order, cf.sortOrder, cf.sort_order];
  for (const val of candidates) {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string' && val.trim() !== '') {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 999999;
}

export function hasFiniteTaskSortOrder(task) {
  if (!task || typeof task !== 'object') return false;
  const cf = task.customFields || task.custom_fields || {};
  return [task.sortOrder, task.sort_order, cf.sortOrder, cf.sort_order].some(
    val => (typeof val === 'number' && Number.isFinite(val)) || (typeof val === 'string' && val.trim() !== '' && Number.isFinite(Number(val)))
  );
}

export function canUserMoveTask(task) {
  if (!task) return false;
  if (isAdmin()) return true;
  if (state.data?.isDemo || state.data?.user?.id === 'usr_demo' || (typeof localStorage !== 'undefined' && localStorage.getItem('darc_user_id') === 'usr_demo')) {
    return true; // Full exploration in showcase sandbox
  }
  const userId = state.data?.user?.id;
  if (!userId) return false;
  const userRole = state.data?.user?.roleId || state.data?.user?.role_id;
  if (isAdmin() || userId === 'usr_ahmad') {
    return true;
  }
  if (userRole === 'portfolio_manager' || can('manage_projects') || can('view_all_projects')) {
    return true;
  }

  const projectId = task.projectId || task.project_id;
  const proj = projectId && Array.isArray(state.data?.projects)
    ? state.data.projects.find(p => p.id === projectId)
    : null;
  if (proj && (proj.deletedAt || proj.deleted_at)) return false;

  // Enforce project visibility/membership just like backend PATCH /api/tasks/reorder & /:id
  const isMgr = proj && ((proj.managerId || proj.manager_id) === userId);
  const memberEntry = proj && Array.isArray(proj.members)
    ? proj.members.find(m => (typeof m === 'object' ? (m.userId || m.id || m.user_id) : m) === userId)
    : null;
  const isMemberId = proj && Array.isArray(proj.memberIds) && proj.memberIds.includes(userId);
  const isVisible = !proj || userRole === 'account_permissions_manager' || isMgr || Boolean(memberEntry) || isMemberId;
  if (!isVisible) return false;

  const assignee = task.assigneeId || task.assignee_id;
  if (assignee === userId) return true;
  const additional = task.customFields?.additionalAssignees || task.customFields?.additional_assignees || task.custom_fields?.additionalAssignees || task.custom_fields?.additional_assignees;
  if (Array.isArray(additional) && additional.includes(userId)) return true;

  if (isMgr) return true;
  if (memberEntry) {
    const memberRoleId = typeof memberEntry === 'object' ? (memberEntry.roleId || memberEntry.role_id) : null;
    if (memberRoleId && Array.isArray(state.data?.roles)) {
      const mRole = state.data.roles.find(r => r.id === memberRoleId);
      if (mRole && Array.isArray(mRole.permissions)) {
        return roleArrayGrants(mRole.permissions, 'edit_tasks');
      }
    }
  }
  return can('edit_tasks', projectId);
}

export function setSavedTaskSort(mode) {
  try {
    localStorage.setItem('darc_task_sort_pref', mode);
  } catch (e) {}
  state.taskSortPref = mode;
  state.projectTaskSort = mode;
  state.myTaskSort = mode;
}

/**
 * Canonical task predicate matching quick-filter tabs, live search, project filter, and priority filter.
 */
export function matchesTaskFilters(task) {
  if (!task || task.deletedAt || task.deleted_at) return false;
  if (state.view === 'project-detail' && state.activeProjectId && task.projectId !== state.activeProjectId) {
    return false;
  }
  const query = normalizeArabic(state.searches?.tasks || '').trim();
  if (query) {
    const users = state.data?.users || [];
    const assignee = task.assignee || users.find(u => u.id === task.assigneeId);
    const haystack = normalizeArabic(
      `${task.titleAr || ''} ${task.titleEn || ''} ${task.categoryAr || ''} ${task.categoryEn || ''} ${task.code || ''} ${assignee?.name || ''} ${assignee?.nameEn || ''}`
    );
    if (!haystack.includes(query)) return false;
  }
  const activeFilter = state.taskFilter || 'all';
  const currentUid = state.data?.user?.id;
  if (activeFilter === 'mine' && !isTaskAssignedToUser(task, currentUid)) return false;
  if (activeFilter === 'due_soon' && !isDueSoon(task)) return false;
  if (activeFilter === 'overdue' && !isOverdue(task)) return false;
  if (activeFilter === 'blocked' && task.status !== 'blocked') return false;
  if (activeFilter === 'canceled' && task.status !== 'canceled') return false;

  if (state.view !== 'project-detail' && state.taskProjectFilter && state.taskProjectFilter !== 'all' && task.projectId !== state.taskProjectFilter) {
    return false;
  }
  if (state.taskPriorityFilter && state.taskPriorityFilter !== 'all' && task.priority !== state.taskPriorityFilter) {
    return false;
  }
  return true;
}

// Enterprise Bounded LRU Document Blob Cache (OWASP Client Memory Exhaustion Guard)
const MAX_BLOB_CACHE_SIZE = 8;
const MAX_BLOB_CACHE_BYTES = 30 * 1024 * 1024; // 30 MB hard cap to keep browser tab memory well below 120 MB
const BLOB_TTL_MS = 5 * 60 * 1000; // 5 minutes sliding TTL

class DocumentBlobManager {
  constructor(maxSize = MAX_BLOB_CACHE_SIZE, maxBytes = MAX_BLOB_CACHE_BYTES) {
    this.maxSize = maxSize;
    this.maxBytes = maxBytes;
    this.cache = new Map();
    this.pinned = new Set();
  }

  _isUrlStillReferenced(url, exceptKey = null) {
    if (!url) return false;
    for (const [k, entry] of this.cache.entries()) {
      if (k !== exceptKey && entry?.url === url) return true;
    }
    return false;
  }

  _safeRevoke(url, exceptKey = null) {
    if (typeof url !== 'string' || !url.startsWith('blob:')) return;
    if (this._isUrlStillReferenced(url, exceptKey)) return;
    try { URL.revokeObjectURL(url); } catch (_) {}
  }

  _totalBytes() {
    let total = 0;
    for (const entry of this.cache.values()) {
      total += Number(entry?.size) || 0;
    }
    return total;
  }

  _findOldestUnpinnedKey() {
    for (const key of this.cache.keys()) {
      if (!this.pinned.has(key)) return key;
    }
    return null;
  }

  pin(key) {
    if (!key || !this.cache.has(key)) return;
    this.pinned.add(key);
    const entry = this.cache.get(key);
    if (entry) {
      entry.timestamp = Date.now();
      this.cache.delete(key);
      this.cache.set(key, entry);
    }
  }

  unpin(key) {
    if (!key) return;
    this.pinned.delete(key);
  }

  set(key, blobUrl, size = 0) {
    if (!key || typeof blobUrl !== 'string' || !blobUrl.startsWith('blob:')) return;
    this.pruneExpired();
    const numericSize = Number(size);
    const safeSize = Number.isFinite(numericSize) && numericSize > 0 ? numericSize : 0;

    if (this.cache.has(key)) {
      const existing = this.cache.get(key);
      if (existing?.url && existing.url !== blobUrl) {
        this._safeRevoke(existing.url, key);
      }
      this.cache.delete(key);
    }

    while (
      this.cache.size >= this.maxSize ||
      (safeSize > 0 && this.cache.size > 0 && this._totalBytes() + safeSize > this.maxBytes)
    ) {
      const oldestKey = this._findOldestUnpinnedKey();
      if (!oldestKey) break;
      const entry = this.cache.get(oldestKey);
      this.cache.delete(oldestKey);
      if (entry?.url && entry.url !== blobUrl) {
        this._safeRevoke(entry.url);
      }
    }

    this.cache.set(key, { url: blobUrl, size: safeSize, timestamp: Date.now() });
  }

  get(key) {
    if (!key || !this.cache.has(key)) return null;
    const entry = this.cache.get(key);
    if (!entry || typeof entry.url !== 'string' || !entry.url.startsWith('blob:')) {
      this.pinned.delete(key);
      this.cache.delete(key);
      return null;
    }
    if (!this.pinned.has(key) && Date.now() - entry.timestamp > BLOB_TTL_MS) {
      this.cache.delete(key);
      this._safeRevoke(entry.url);
      return null;
    }
    entry.timestamp = Date.now();
    this.cache.delete(key);
    this.cache.set(key, entry);
    return entry.url;
  }

  has(key) {
    return Boolean(this.get(key));
  }

  revoke(key) {
    if (!key) return;
    this.pinned.delete(key);
    if (!this.cache.has(key)) return;
    const entry = this.cache.get(key);
    this.cache.delete(key);
    if (entry?.url) {
      this._safeRevoke(entry.url);
    }
  }

  pruneExpired() {
    const now = Date.now();
    for (const [key, entry] of Array.from(this.cache.entries())) {
      if (!this.pinned.has(key) && now - entry.timestamp > BLOB_TTL_MS) {
        this.cache.delete(key);
        if (entry?.url) this._safeRevoke(entry.url);
      }
    }
  }

  clear() {
    const urls = new Set();
    for (const entry of this.cache.values()) {
      if (typeof entry?.url === 'string' && entry.url.startsWith('blob:')) {
        urls.add(entry.url);
      }
    }
    this.pinned.clear();
    this.cache.clear();
    for (const url of urls) {
      try { URL.revokeObjectURL(url); } catch (_) {}
    }
  }
}

export const docBlobManager = new DocumentBlobManager();

// Tier-2 Persistent Disk Cache (Browser Cache API + LRU metadata index)
// Keeps RAM low (<=30 MB) while eliminating re-downloads across sessions & enabling offline previews
const DISK_CACHE_NAME = 'darc-doc-disk-cache-v1';
const DISK_LRU_KEY = 'darc_doc_disk_lru_v1';
const DISK_MAX_BYTES = 150 * 1024 * 1024; // 150 MB total disk budget
const DISK_MAX_FILES = 40;
const DISK_MAX_SINGLE_FILE_BYTES = 50 * 1024 * 1024; // 50 MB max per file
const DISK_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7-day TTL
const DISK_QUOTA_HEADROOM_BYTES = 50 * 1024 * 1024; // 50 MB safety headroom

class DocumentDiskCache {
  isAvailable() {
    return typeof caches !== 'undefined' && typeof caches.open === 'function' && typeof Response !== 'undefined';
  }

  buildKey(doc) {
    if (!doc) return '';
    const id = String(doc.id || doc.originalName || '').trim();
    if (!id) return '';
    const ver = String(doc.version || doc.updatedAt || doc.updated_at || doc.createdAt || 'v1').trim();
    const isDemo = Boolean(state.data?.isDemo || state.data?.user?.id === 'usr_demo');
    const scope = isDemo ? 'demo' : (state.data?.user?.id || 'anon');
    return `https://darc-disk-cache.local/doc/${encodeURIComponent(scope)}/${encodeURIComponent(id)}?v=${encodeURIComponent(ver)}`;
  }

  _readIndex() {
    try {
      if (typeof localStorage === 'undefined') return [];
      const raw = localStorage.getItem(DISK_LRU_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  _writeIndex(entries) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(DISK_LRU_KEY, JSON.stringify(entries));
      }
    } catch (_) {}
  }

  async _pruneExpired(cache, entries) {
    const now = Date.now();
    const kept = [];
    let changed = false;
    for (const item of entries) {
      if (!item || !item.key || (now - (Number(item.createdAt) || 0)) > DISK_TTL_MS) {
        changed = true;
        if (item?.key) {
          try { await cache.delete(item.key); } catch (_) {}
        }
      } else {
        kept.push(item);
      }
    }
    if (changed) this._writeIndex(kept);
    return kept;
  }

  async get(cacheKey) {
    if (!cacheKey || !this.isAvailable()) return null;
    try {
      const cache = await caches.open(DISK_CACHE_NAME);
      const entries = await this._pruneExpired(cache, this._readIndex());
      const idx = entries.findIndex((e) => e.key === cacheKey);
      const match = await cache.match(cacheKey);
      if (!match) {
        if (idx !== -1) {
          entries.splice(idx, 1);
          this._writeIndex(entries);
        }
        return null;
      }
      const blob = await match.blob();
      if (!blob || blob.size === 0) {
        try { await cache.delete(cacheKey); } catch (_) {}
        return null;
      }
      const now = Date.now();
      if (idx !== -1) {
        entries[idx].lastAccessed = now;
        this._writeIndex(entries);
      }
      return {
        blob,
        mimeType: match.headers.get('Content-Type') || blob.type || '',
        size: blob.size
      };
    } catch (_) {
      return null;
    }
  }

  async set(cacheKey, blob, mimeType = '') {
    if (!cacheKey || !blob || !this.isAvailable()) return false;
    const size = Number(blob.size) || 0;
    if (size <= 0 || size > DISK_MAX_SINGLE_FILE_BYTES) return false;

    // Quota safety check: require at least file size + 50 MB headroom
    try {
      if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        if (est && typeof est.quota === 'number' && typeof est.usage === 'number') {
          const available = est.quota - est.usage;
          if (available < size + DISK_QUOTA_HEADROOM_BYTES) {
            return false;
          }
        }
      }
    } catch (_) {}

    try {
      const cache = await caches.open(DISK_CACHE_NAME);
      let entries = await this._pruneExpired(cache, this._readIndex());

      // Remove existing entry for same key before re-adding
      entries = entries.filter((e) => e.key !== cacheKey);

      // Sort by least-recently-used first for eviction
      entries.sort((a, b) => (Number(a.lastAccessed) || 0) - (Number(b.lastAccessed) || 0));
      let totalBytes = entries.reduce((sum, e) => sum + (Number(e.size) || 0), 0);

      while (entries.length >= DISK_MAX_FILES || (entries.length > 0 && totalBytes + size > DISK_MAX_BYTES)) {
        const victim = entries.shift();
        if (!victim) break;
        totalBytes -= Number(victim.size) || 0;
        try { await cache.delete(victim.key); } catch (_) {}
      }

      const contentType = mimeType || blob.type || 'application/octet-stream';
      const resp = new Response(blob, {
        headers: {
          'Content-Type': contentType,
          'X-Darc-Cached-At': String(Date.now())
        }
      });
      await cache.put(cacheKey, resp);

      const now = Date.now();
      entries.push({ key: cacheKey, size, mimeType: contentType, createdAt: now, lastAccessed: now });
      this._writeIndex(entries);
      return true;
    } catch (_) {
      return false;
    }
  }

  async delete(cacheKey) {
    if (!cacheKey || !this.isAvailable()) return;
    try {
      const cache = await caches.open(DISK_CACHE_NAME);
      await cache.delete(cacheKey);
      const entries = this._readIndex().filter((e) => e.key !== cacheKey);
      this._writeIndex(entries);
    } catch (_) {}
  }

  async clear() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(DISK_LRU_KEY);
      }
    } catch (_) {}
    if (!this.isAvailable()) return;
    try {
      await caches.delete(DISK_CACHE_NAME);
    } catch (_) {}
  }
}

export const docDiskCache = new DocumentDiskCache();

if (typeof window !== 'undefined') {
  window.__docBlobCache = docBlobManager;
  window.__docDiskCache = docDiskCache;
  if (typeof document !== 'undefined' && !window.__darcBlobPruneBound) {
    window.__darcBlobPruneBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        docBlobManager.pruneExpired();
      }
    });
  }
}
