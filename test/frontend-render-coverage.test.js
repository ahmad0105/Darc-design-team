import test from 'node:test';
import assert from 'node:assert/strict';
import { state } from '../public/src/core/state.js';
import { renderTemplates, getNextAvailableTemplateCode, isTemplateCodeReserved } from '../public/src/features/templates/templates.js';
import { navItem, renderSidebar, renderSidebarBackdrop } from '../public/src/shared/sidebar.js';
import { renderSyncIndicator, renderNavbar } from '../public/src/shared/navbar.js';
import { metricCard, projectProgress, projectRow, attentionItem, teamRow, pulseChart, renderDashboard } from '../public/src/features/dashboard/dashboard.js';
import { showNotifications } from '../public/src/features/notifications/notifications.js';

function withState(data, fn) {
  const prevData = state.data;
  const prevLang = state.lang;
  const prevView = state.view;
  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  const prevLocal = globalThis.localStorage;
  const modalRoot = { innerHTML: '', querySelector: () => null, hasChildNodes: () => false };
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };
  globalThis.document = {
    getElementById: (id) => (id === 'modal-root' ? modalRoot : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {},
    documentElement: { lang: 'ar', dir: 'rtl', dataset: { theme: 'light' } },
    body: { style: {}, classList: { add: () => {}, remove: () => {}, toggle: () => {} } }
  };
  globalThis.window = {
    location: { hostname: 'localhost', protocol: 'http:', hash: '#dashboard', pathname: '/' },
    history: { pushState: () => {}, replaceState: () => {} },
    addEventListener: () => {},
    matchMedia: () => ({ matches: false })
  };
  state.data = data;
  state.lang = 'ar';
  state.view = 'dashboard';
  try {
    return fn({ modalRoot });
  } finally {
    state.data = prevData;
    state.lang = prevLang;
    state.view = prevView;
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
    globalThis.localStorage = prevLocal;
  }
}

test('Frontend Core Renderers: templates, sidebar, navbar, dashboard, and notifications', async (t) => {
  const baseData = {
    user: { id: 'usr_admin_cov', name: 'أحمد <script>', nameEn: 'Ahmad', roleId: 'admin', avatarColor: '#0d6269' },
    role: { id: 'admin', nameAr: 'مدير النظام', nameEn: 'Admin', permissions: ['*'] },
    roles: [{ id: 'admin', nameAr: 'مدير النظام', nameEn: 'Admin', permissions: ['*'] }],
    users: [
      { id: 'usr_admin_cov', name: 'أحمد', nameEn: 'Ahmad', roleId: 'admin', status: 'active', avatarColor: '#0d6269' },
      { id: 'usr_eng_1', name: 'سارة', nameEn: 'Sarah', roleId: 'architect', status: 'active', avatarColor: '#1d9d8f' }
    ],
    projects: [
      {
        id: 'prj_cov_1',
        code: 'DARC-27-01',
        nameAr: 'فيلا <img src=x onerror=alert(1)>',
        nameEn: 'Villa One',
        clientAr: 'عميل 1',
        lifecycle: 'active',
        health: 'on_track',
        progress: 65,
        managerId: 'usr_admin_cov',
        members: [{ userId: 'usr_admin_cov', roleId: 'project_manager' }]
      }
    ],
    tasks: [
      {
        id: 'tsk_cov_1',
        projectId: 'prj_cov_1',
        titleAr: 'مخطط <b>معماري</b>',
        titleEn: 'Arch Plan',
        status: 'in_progress',
        priority: 'high',
        progress: 50,
        weight: 3,
        assigneeId: 'usr_eng_1',
        dueDate: new Date(Date.now() - 86400 * 1000).toISOString().slice(0, 10)
      },
      {
        id: 'tsk_cov_2',
        projectId: 'prj_cov_1',
        titleAr: 'اعتماد نهائي',
        status: 'done',
        priority: 'low',
        progress: 100,
        weight: 2,
        assigneeId: 'usr_admin_cov'
      }
    ],
    templates: [
      { id: 'tpl_1', code: 'TPL-001', category: 'architectural', nameAr: 'قالب معماري', nameEn: 'Arch Template', discipline: 'architectural', descriptionAr: 'وصف' },
      { id: 'tpl_2', code: 'TPL-002', category: 'electrical', nameAr: 'قالب كهرباء', nameEn: 'Elec Template', discipline: 'electrical', descriptionAr: 'وصف' }
    ],
    documents: [],
    notifications: [
      { id: 'n1', type: 'assignment', titleAr: 'تم إسناد مهمة', messageAr: 'مخطط معماري', read: false, createdAt: new Date().toISOString() },
      { id: 'n2', type: 'system', titleAr: 'إشعار مقروء', messageAr: 'تم', read: true, createdAt: new Date().toISOString() }
    ],
    auditLogs: [],
    company: { nameAr: 'DARC Design Team', nameEn: 'DARC Design Team' }
  };

  await t.test('1. Templates code generation, reservation checks, and rendering', () => {
    withState(baseData, () => {
      const nextCode = getNextAvailableTemplateCode(baseData.templates);
      assert.equal(typeof nextCode, 'string');
      assert.ok(nextCode.length >= 2);
      assert.equal(isTemplateCodeReserved('TPL-001', null, baseData.templates), true);
      assert.equal(isTemplateCodeReserved('TPL-001', 'tpl_1', baseData.templates), false);
      assert.equal(isTemplateCodeReserved('TPL-999', null, baseData.templates), false);

      const html = renderTemplates();
      assert.ok(html.includes('قالب معماري'));
      assert.ok(html.includes('قالب كهرباء'));
    });
  });

  await t.test('2. Sidebar & Navbar render with XSS escaping and admin gating', () => {
    withState(baseData, () => {
      const navHtml = navItem('projects', 'المشاريع', 'folder');
      assert.ok(navHtml.includes('data-view="projects"'));
      assert.ok(renderSidebarBackdrop().includes('sidebar-backdrop'));

      const sb = renderSidebar();
      assert.ok(sb.includes('sidebar'));
      assert.ok(!sb.includes('<script>'), 'User name must be escaped in sidebar');

      const syncHtml = renderSyncIndicator();
      assert.equal(typeof syncHtml, 'string');

      const topbar = renderNavbar('عنوان مخصص');
      assert.ok(topbar.includes('عنوان مخصص'));
      assert.ok(!topbar.includes('<script>'), 'User name must be escaped in navbar');
    });

    // Non-admin without admin permissions must not see settings/admin group
    withState({
      ...baseData,
      user: { id: 'usr_v', name: 'Viewer', roleId: 'viewer' },
      role: { id: 'viewer', permissions: ['view_dashboard', 'view_projects'] }
    }, () => {
      const sb = renderSidebar();
      assert.ok(!sb.includes('data-view="templates"'));
    });
  });

  await t.test('3. Dashboard cards, rows, progress, pulse chart, and full view render safely', () => {
    withState(baseData, () => {
      assert.ok(metricCard('المشاريع', 1, 'نشط', 'teal', 'folder').includes('المشاريع'));
      assert.ok(projectProgress(baseData.projects[0]).includes('65%'));
      const pRow = projectRow(baseData.projects[0]);
      assert.ok(!pRow.includes('<img src=x'), 'Project name must be escaped');
      const att = attentionItem(baseData.tasks[0]);
      assert.ok(!att.includes('<b>معماري</b>'), 'Task title must be escaped');
      assert.ok(teamRow(baseData.users[1], baseData.tasks).includes('سارة'));
      assert.ok(pulseChart().includes('svg') || pulseChart().includes('pulse'));
      const fullDash = renderDashboard();
      assert.ok(fullDash.length > 200);
      assert.ok(!fullDash.includes('<img src=x'));
    });
  });

  await t.test('4. Notifications modal renders unread/read states cleanly', () => {
    withState(baseData, ({ modalRoot }) => {
      showNotifications();
      assert.ok(modalRoot.innerHTML.includes('تم إسناد مهمة'));
      assert.ok(modalRoot.innerHTML.includes('إشعار مقروء'));
    });
  });
});
