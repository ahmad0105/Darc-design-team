function getCookieVal(key) {
  if (typeof document === 'undefined' || !key || !document.cookie) return null;
  const cookies = document.cookie.split('; ');
  const prefix = encodeURIComponent(String(key)) + '=';
  const rawPrefix = String(key) + '=';
  for (let i = 0; i < cookies.length; i++) {
    const c = cookies[i];
    if (c.startsWith(prefix)) {
      const val = c.substring(prefix.length);
      try { return decodeURIComponent(val); } catch (e) { return val; }
    } else if (c.startsWith(rawPrefix)) {
      const val = c.substring(rawPrefix.length);
      try { return decodeURIComponent(val); } catch (e) { return val; }
    }
  }
  return null;
}

function resolveInitialLang() {
  if (typeof window === 'undefined') return 'ar';
  try {
    let saved = getCookieVal('darc_lang') || window.localStorage.getItem('darc-locale');
    if (!saved) {
      const prefs = getCookieVal('darc_prefs');
      if (prefs) {
        try { saved = JSON.parse(prefs).lang; } catch (e) {}
      }
    }
    if (saved === 'ar' || saved === 'en') return saved;
    const navLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return navLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch (e) {
    return 'ar';
  }
}

function resolveInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    let saved = getCookieVal('darc_theme') || window.localStorage.getItem('darc-theme');
    if (!saved) {
      const prefs = getCookieVal('darc_prefs');
      if (prefs) {
        try { saved = JSON.parse(prefs).theme; } catch (e) {}
      }
    }
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch (e) {}
  return 'light';
}

function resolveInitialRoute() {
  const defaultRoute = { view: 'dashboard', activeProjectId: null, projectTab: 'overview', settingsSection: 'profile' };
  if (typeof window === 'undefined') return defaultRoute;
  try {
    const rawHash = window.location.hash.replace(/^#/, '');
    const [viewPart, queryPart] = rawHash.split('?');
    if (rawHash && !['login', 'forgot', 'activate', 'reset', 'reset-password'].includes(viewPart)) {
      const validViews = ['dashboard', 'projects', 'tasks', 'documents', 'suppliers', 'templates', 'team', 'reports', 'settings', 'project-detail'];
      if (validViews.includes(viewPart)) {
        let activeProjectId = null;
        let projectTab = 'overview';
        let settingsSection = 'profile';
        if (queryPart) {
          const q = new URLSearchParams(queryPart);
          const rawId = q.get('id');
          if (rawId && /^[a-zA-Z0-9_-]{3,64}$/.test(rawId)) activeProjectId = rawId;
          const rawTab = q.get('tab');
          if (rawTab && ['overview', 'tasks', 'drawings', 'documents', 'timeline', 'activity'].includes(rawTab)) projectTab = rawTab;
          const rawSection = q.get('section');
          if (rawSection && ['profile', 'company', 'roles', 'accounts', 'whatsapp', 'security', 'notifications', 'audit', 'trash', 'analytics', 'diagnostics', 'vault', 'preferences'].includes(rawSection)) settingsSection = rawSection;
        }
        return { view: viewPart, activeProjectId, projectTab, settingsSection };
      }
    }
    const saved = sessionStorage.getItem('darc_last_route');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.view) {
        return {
          view: parsed.view,
          activeProjectId: parsed.activeProjectId || null,
          projectTab: parsed.projectTab || 'overview',
          settingsSection: parsed.settingsSection || 'profile'
        };
      }
    }
  } catch (e) {}
  return defaultRoute;
}

const initialRoute = resolveInitialRoute();

export const state = {
  lang: resolveInitialLang(),
  theme: resolveInitialTheme(),
  view: initialRoute.view,
  activeProjectId: initialRoute.activeProjectId,
  projectTab: initialRoute.projectTab,
  settingsSection: initialRoute.settingsSection || 'profile',
  templateCategory: 'all',
  searches: { projects: '', tasks: '', templates: '', documents: '', suppliers: '' },
  suppliersTab: 'directory',
  suppliersVatIncl: true,
  suppliersCache: null,
  taskSuppliersCache: {},
  taskFilter: 'all',
  taskProjectFilter: 'all',
  taskPriorityFilter: 'all',
  docTaskFilter: 'all',
  docProjectFilter: 'all',
  docDisciplineFilter: 'all',
  docStatusFilter: 'all',
  docSortOrder: 'newest',
  docViewMode: (typeof localStorage !== 'undefined' ? (localStorage.getItem('darc_doc_view_mode') || 'grid') : 'grid'),
  sidebarOpen: false,
  isOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
  /** @type {any} */
  data: null
};
