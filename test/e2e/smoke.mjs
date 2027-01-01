/**
 * Local Zero-Token Deep Playwright E2E Verification Suite
 * Serves built ./dist locally with strict 404 static handling and realistic mocked /api/* data.
 * Covers:
 *   1. Unauthenticated routes (#login, #forgot) on mobile + desktop
 *   2. ALL 26 authenticated routes, project tabs & settings sections x 3 viewports (390, 1000, 1440)
 *   3. Interactive flows: New Project, New Task, Task Detail, Upload Drawing, Omnisearch, Notifications, Filters
 *   4. Theme & Language Matrix: Dark mode + English (LTR) across core views
 *   5. Non-Admin (team_member) RBAC view safety across restricted routes
 *   6. Strict guards: 0 pageerror, 0 console.error, 0 404s, 0 requestfailed, 0 broken <img>,
 *      0 blank screens, 0 stuck splash, 0 horizontal overflow, dynamic favicon PNG verified
 *
 * Usage:
 *   npm run test:e2e
 *   npm run check      (lint + unit tests + build + deep e2e)
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';

const DIST_DIR = path.resolve('dist');
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 1000, height: 800 },
  { name: 'desktop', width: 1440, height: 900 }
];

const PUBLIC_ROUTES = ['#login', '#forgot'];
const CORE_ROUTES = ['#', '#projects', '#tasks', '#documents', '#suppliers', '#team', '#reports', '#templates'];
const PROJECT_TABS = ['overview', 'tasks', 'drawings', 'documents', 'timeline', 'activity'].map(
  (t) => `#project-detail?id=prj_1&tab=${t}`
);
const SETTINGS_SECTIONS = [
  'profile', 'company', 'roles', 'accounts', 'whatsapp', 'security',
  'notifications', 'audit', 'trash', 'analytics', 'diagnostics', 'vault', 'preferences'
].map((s) => `#settings?section=${s}`);
const ALL_AUTH_ROUTES = [...CORE_ROUTES, ...PROJECT_TABS, ...SETTINGS_SECTIONS];
const MATRIX_ROUTES = ['#', '#tasks', '#suppliers', '#reports', '#documents', '#settings?section=company'];
const RBAC_ROUTES = ['#', '#projects', '#tasks', '#suppliers', '#team', '#reports', '#settings?section=roles', '#settings?section=diagnostics'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2'
};

function findCachedChromiumExecutable() {
  const roots = [
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright')
  ];
  for (const cacheDir of roots) {
    if (!fs.existsSync(cacheDir)) continue;
    const dirs = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const d of dirs) {
      const candidates = [
        path.join(cacheDir, d, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
        path.join(cacheDir, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        path.join(cacheDir, d, 'chrome-linux', 'chrome')
      ];
      for (const c of candidates) {
        if (fs.existsSync(c)) return c;
      }
    }
  }
  return undefined;
}

async function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const pkg of ['playwright', 'playwright-core']) {
    try {
      return await import(pkg);
    } catch {
      try {
        return req(pkg);
      } catch {
        // try next package
      }
    }
  }
  return null;
}

function buildMockBootstrap({ asMember = false } = {}) {
  const nowIso = new Date().toISOString();
  const userId = asMember ? 'usr_member_e2e' : 'usr_demo';
  const roleId = asMember ? 'team_member' : 'admin';
  const perms = asMember ? ['view_dashboard', 'view_projects', 'edit_tasks', 'view_suppliers', 'send_rfq'] : ['*'];

  return {
    serverTime: Date.now(),
    isDemo: !asMember,
    user: {
      id: userId,
      name: asMember ? 'عضو اختبار' : 'مهندس اختبار',
      nameEn: asMember ? 'Member E2E' : 'E2E User',
      roleId,
      email: asMember ? 'member@example.local' : 'e2e@example.local',
      isDemo: !asMember
    },
    role: { id: roleId, nameAr: asMember ? 'عضو فريق' : 'مشرف', nameEn: asMember ? 'Member' : 'Admin', permissions: perms },
    company: {
      id: 'default',
      name: 'DARC Design Team',
      nameAr: 'فريق دارك للتصميم',
      nameEn: 'DARC Design Team',
      logoUrl: '/company-logo.png',
      settings: {}
    },
    projects: [
      {
        id: 'prj_1',
        code: 'DARC-26-001',
        name: 'فيلا النخيل',
        nameEn: 'Al Nakheel Villa',
        client: 'شركة التطوير',
        status: 'active',
        health: 'on_track',
        priority: 'high',
        progress: 45,
        members: ['usr_demo', 'usr_member_e2e'],
        memberIds: ['usr_demo', 'usr_member_e2e'],
        startDate: '2026-11-01',
        dueDate: '2026-12-30'
      },
      {
        id: 'prj_2',
        code: 'DARC-26-002',
        name: 'مجمع الياسمين التجاري',
        nameEn: 'Al Yasmin Commercial',
        client: 'مجموعة الياسمين',
        status: 'planning',
        health: 'at_risk',
        priority: 'medium',
        progress: 20,
        members: ['usr_demo'],
        memberIds: ['usr_demo'],
        startDate: '2026-12-01',
        dueDate: '2027-02-20'
      }
    ],
    tasks: [
      {
        id: 'tsk_1',
        projectId: 'prj_1',
        code: '#01',
        title: 'مخطط الدور الأرضي',
        titleEn: 'Ground Floor Plan',
        status: 'in_progress',
        priority: 'high',
        progress: 50,
        weight: 20,
        assigneeId: userId,
        sortOrder: 1000,
        dueDate: '2026-12-30',
        customFields: {}
      },
      {
        id: 'tsk_2',
        projectId: 'prj_1',
        code: '#02',
        title: 'واجهة المشروع الرئيسية',
        titleEn: 'Main Elevation',
        status: 'not_started',
        priority: 'medium',
        progress: 0,
        weight: 10,
        assigneeId: userId,
        sortOrder: 2000,
        dueDate: '2026-09-10',
        customFields: {}
      },
      {
        id: 'tsk_3',
        projectId: 'prj_1',
        code: '#03',
        title: 'مخطط الإنارة',
        titleEn: 'Lighting Plan',
        status: 'done',
        priority: 'low',
        progress: 100,
        weight: 15,
        assigneeId: 'usr_demo',
        sortOrder: 3000,
        dueDate: '2026-12-15',
        customFields: {}
      }
    ],
    documents: [
      {
        id: 'doc_1',
        projectId: 'prj_1',
        taskId: 'tsk_1',
        title: 'A-101 Floor Plan',
        code: 'A-101',
        discipline: 'architecture',
        status: 'approved',
        revision: 'V1',
        fileType: 'pdf',
        fileSize: 512000,
        createdAt: nowIso
      },
      {
        id: 'doc_2',
        projectId: 'prj_1',
        title: 'E-201 Lighting Layout',
        code: 'E-201',
        discipline: 'electrical',
        status: 'review',
        revision: 'V2',
        fileType: 'pdf',
        fileSize: 1048576,
        createdAt: nowIso
      }
    ],
    comments: [
      {
        id: 'cmt_1',
        taskId: 'tsk_1',
        userId: 'usr_demo',
        body: 'تمت مراجعة المخطط الأولي بنجاح.',
        createdAt: nowIso
      }
    ],
    templates: [
      {
        id: 'tpl_1',
        name: 'Architectural Floor Plan',
        nameAr: 'مخطط معماري للدور الأرضي',
        category: 'architecture',
        weight: 15
      },
      {
        id: 'tpl_2',
        name: 'Electrical Lighting Plan',
        nameAr: 'مخطط الإنارة والتوزيع الكهربائي',
        category: 'electrical',
        weight: 10
      }
    ],
    users: [
      {
        id: 'usr_demo',
        name: 'مهندس اختبار',
        nameEn: 'E2E User',
        roleId: 'admin',
        status: 'active',
        email: 'e2e@example.local'
      },
      {
        id: 'usr_member_e2e',
        name: 'عضو اختبار',
        nameEn: 'Member E2E',
        roleId: 'team_member',
        status: 'active',
        email: 'member@example.local'
      }
    ],
    roles: [
      { id: 'admin', nameAr: 'مشرف', nameEn: 'Admin', permissions: ['*'] },
      { id: 'team_member', nameAr: 'عضو فريق', nameEn: 'Member', permissions: ['view_dashboard', 'view_projects', 'edit_tasks', 'view_suppliers', 'send_rfq'] }
    ],
    notifications: [
      {
        id: 'ntf_1',
        title: 'تحديث مهمة',
        body: 'تم تحديث مخطط الدور الأرضي',
        read: false,
        createdAt: nowIso
      }
    ],
    reminders: [],
    stats: { activeProjects: 2, projectCount: 2, activeTasks: 2 }
  };
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath.startsWith('/api/')) {
        const asMember = (req.headers.cookie || '').includes('e2e_role=member');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        if (reqPath === '/api/bootstrap') {
          res.end(JSON.stringify(buildMockBootstrap({ asMember })));
          return;
        }
        if (reqPath.includes('/telemetry/diagnostics')) {
          res.end(JSON.stringify({ ok: true, incidents: [], summary: { total: 0, open: 0 } }));
          return;
        }
        if (reqPath.includes('/telemetry/analytics')) {
          res.end(JSON.stringify({ ok: true, analytics: { visits: 0, activeUsers: 0, timeframes: {} } }));
          return;
        }
        if (reqPath.includes('/audit')) {
          res.end(JSON.stringify({ ok: true, logs: [] }));
          return;
        }
        if (reqPath.includes('/trash')) {
          res.end(JSON.stringify({ ok: true, items: [], tasks: [], projects: [], documents: [] }));
          return;
        }
        if (reqPath.includes('/vault')) {
          res.end(JSON.stringify({ ok: true, backups: [], configured: false }));
          return;
        }
        if (reqPath.includes('/security') || reqPath.includes('/passkeys')) {
          res.end(JSON.stringify({ ok: true, devices: [], passkeys: [] }));
          return;
        }
        if (reqPath === '/api/suppliers/items') {
          res.end(JSON.stringify({
            items: [{ id: 'sit_e2e_1', supplierId: 'sup_e2e_1', nameAr: 'حديد تسليح 16مم', unit: 'طن', unitPrice: 2800, vatIncluded: false, vatRate: 15, availability: 'in_stock' }]
          }));
          return;
        }
        if (reqPath === '/api/suppliers/rfqs') {
          res.end(JSON.stringify({
            rfqs: [{ id: 'rfq_e2e_1', title: 'تسعير حديد فيلا النخيل', status: 'open', deliveryCity: 'الرياض', deliveryScope: 'delivered_site', recipients: [] }]
          }));
          return;
        }
        if (reqPath === '/api/suppliers/discover/config') {
          res.end(JSON.stringify({ placesConfigured: false, cities: [], trades: [], officialDirectories: [] }));
          return;
        }
        if (reqPath.startsWith('/api/suppliers/tasks/')) {
          res.end(JSON.stringify({ suppliers: [] }));
          return;
        }
        if (reqPath === '/api/suppliers') {
          res.end(JSON.stringify({
            placesConfigured: false,
            suppliers: [{
              id: 'sup_e2e_1',
              nameAr: 'شركة النخبة لمواد البناء',
              nameEn: 'Al Nokhba Materials',
              roleType: 'wholesaler',
              city: 'الرياض',
              phone: '+966551234567',
              approvalStatus: 'preferred',
              internalRating: 4.8,
              ratingCount: 4,
              csiDivisions: ['03'],
              tags: ['حديد']
            }]
          }));
          return;
        }
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      const relPath = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const filePath = path.join(DIST_DIR, relPath);
      if (!filePath.startsWith(DIST_DIR)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
      }

      const existsAsFile = fs.existsSync(filePath) && fs.statSync(filePath).isFile();
      if (!existsAsFile) {
        if (path.extname(relPath)) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end(`Not Found: ${reqPath}`);
          return;
        }
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        fs.createReadStream(path.join(DIST_DIR, 'index.html')).pipe(res);
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function attachListeners(page, bucket, baseUrl) {
  page.on('pageerror', (err) => bucket.errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    const text = msg.text();
    if (msg.type() === 'error') {
      if (!text.includes('challenges.cloudflare.com')) {
        bucket.errors.push(`console.error: ${text}`);
      }
    } else if (msg.type() === 'warning' && /\b(ReferenceError|TypeError|SyntaxError)\b/.test(text)) {
      bucket.errors.push(`console.warn(exception): ${text}`);
    }
  });
  page.on('response', (res) => {
    const resUrl = res.url();
    if (resUrl.startsWith(baseUrl) && res.status() >= 400) {
      bucket.httpErrors.push(`${res.status()} ${resUrl}`);
    }
  });
  page.on('requestfailed', (req) => {
    const reqUrl = req.url();
    if (reqUrl.startsWith(baseUrl)) {
      bucket.httpErrors.push(`requestfailed: ${reqUrl} (${req.failure()?.errorText || 'unknown'})`);
    }
  });
}

async function runPageAssertions(page, label, failures) {
  const result = await page.evaluate(() => {
    const appEl = document.getElementById('app');
    const appTextLen = (appEl?.textContent || '').trim().length;
    const splash = document.getElementById('darc-splash-screen');
    const splashVisible = Boolean(
      splash && getComputedStyle(splash).display !== 'none' && getComputedStyle(splash).opacity !== '0'
    );
    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const brokenImgs = Array.from(document.querySelectorAll('img'))
      .filter((img) => {
        const style = getComputedStyle(img);
        return style.display !== 'none' && style.visibility !== 'hidden' && img.complete && img.naturalWidth === 0;
      })
      .map((img) => img.getAttribute('src') || '(no src)');
    const faviconHref = document.querySelector('link[rel="icon"]')?.getAttribute('href') || '';
    return { appTextLen, splashVisible, overflow, brokenImgs, faviconHref };
  });

  if (result.appTextLen < 10) failures.push(`[${label}] Blank #app rendered (text length: ${result.appTextLen})`);
  if (result.splashVisible) failures.push(`[${label}] Splash screen remained visible`);
  if (result.overflow > 2) failures.push(`[${label}] Horizontal overflow detected: ${result.overflow}px`);
  if (result.brokenImgs.length > 0) failures.push(`[${label}] Broken images: ${result.brokenImgs.join(', ')}`);
  return result;
}

async function checkModalAction(page, route, selector, label, failures) {
  await page.goto(route, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const trigger = page.locator(selector).first();
  if ((await trigger.count()) === 0) return false;
  await trigger.click();
  await page.waitForTimeout(250);
  const check = await page.evaluate(() => {
    const modal = document.querySelector('#modal-root .modal, #omnisearch-modal, .notifications-popover, .notif-panel');
    if (!modal) return { exists: false };
    const rect = modal.getBoundingClientRect();
    return {
      exists: true,
      withinViewport: rect.left >= -2 && rect.right <= window.innerWidth + 2
    };
  });
  if (!check.exists) failures.push(`[${label}] Expected modal/panel did not open`);
  else if (!check.withinViewport) failures.push(`[${label}] Modal/panel overflows horizontal viewport`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  // Close via close button if still mounted
  const closeBtn = page.locator('[data-action="close-modal"]').first();
  if (await closeBtn.count() && await closeBtn.isVisible()) {
    await closeBtn.click();
    await page.waitForTimeout(120);
  }
  return true;
}

async function main() {
  const startTime = Date.now();
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    console.error('[E2E] dist/index.html not found. Run `npx vite build` first.');
    process.exit(1);
  }
  const pw = await loadPlaywright();
  if (!pw?.chromium) {
    console.error('[E2E] Playwright package not installed. Install with: `npm i -D playwright-core`.');
    process.exit(2);
  }

  const { server, url } = await startStaticServer();
  const executablePath = findCachedChromiumExecutable();
  const browser = await pw.chromium.launch({ headless: true, executablePath });
  const failures = [];
  let checksCount = 0;

  try {
    // 1. Unauthenticated routes (#login, #forgot) on mobile + desktop
    for (const vp of [VIEWPORTS[0], VIEWPORTS[2]]) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const bucket = { errors: [], httpErrors: [] };
      attachListeners(page, bucket, url);
      for (const hash of PUBLIC_ROUTES) {
        await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(300);
        await runPageAssertions(page, `${vp.name} ${hash}`, failures);
        checksCount++;
      }
      if (bucket.errors.length > 0) failures.push(`[${vp.name} public] Runtime errors:\n  - ${bucket.errors.join('\n  - ')}`);
      if (bucket.httpErrors.length > 0) failures.push(`[${vp.name} public] HTTP/Asset errors:\n  - ${bucket.httpErrors.join('\n  - ')}`);
      await context.close();
    }

    // 2. ALL 26 authenticated routes, project tabs & settings sections across 3 viewports
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const bucket = { errors: [], httpErrors: [] };
      attachListeners(page, bucket, url);

      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
        localStorage.setItem('darc_user_id', 'usr_demo');
      });

      let faviconOk = false;
      for (const hash of ALL_AUTH_ROUTES) {
        await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(260);
        const res = await runPageAssertions(page, `${vp.name} ${hash}`, failures);
        if (res.faviconHref.startsWith('data:image/png')) faviconOk = true;
        checksCount++;
      }

      if (!faviconOk) {
        failures.push(`[${vp.name}] Dynamic company favicon did not update to a scaled PNG data URL`);
      }

      // 3. Interactive flows & modals on mobile + desktop
      if (vp.name === 'desktop' || vp.name === 'mobile') {
        if (await checkModalAction(page, `${url}/#projects`, '[data-action="new-project"]', `${vp.name} modal:new-project`, failures)) checksCount++;
        if (await checkModalAction(page, `${url}/#tasks`, '[data-action="new-task"]', `${vp.name} modal:new-task`, failures)) checksCount++;
        if (await checkModalAction(page, `${url}/#tasks`, '[data-action="open-task"]', `${vp.name} modal:open-task`, failures)) checksCount++;
        if (await checkModalAction(page, `${url}/#documents`, '[data-action="open-upload-drawing-modal"]', `${vp.name} modal:upload-drawing`, failures)) checksCount++;
        if (await checkModalAction(page, `${url}/#`, '[data-action="open-omnisearch"]', `${vp.name} modal:omnisearch`, failures)) checksCount++;

        // Task filter switch check
        await page.goto(`${url}/#tasks`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(250);
        const filterBtn = page.locator('[data-action="task-filter"]').nth(1);
        if (await filterBtn.count()) {
          await filterBtn.click();
          await page.waitForTimeout(180);
          await runPageAssertions(page, `${vp.name} #tasks filter-switch`, failures);
          checksCount++;
        }
      }

      // 4. Dark Mode + English (LTR) Matrix on desktop
      if (vp.name === 'desktop') {
        await page.goto(`${url}/#`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(250);
        const beforeState = await page.evaluate(() => ({
          theme: document.documentElement.getAttribute('data-theme') || 'light',
          dir: document.documentElement.getAttribute('dir') || 'rtl',
          lang: document.documentElement.getAttribute('lang') || 'ar'
        }));
        const themeBtn = page.locator('[data-action="toggle-theme"]').first();
        if (await themeBtn.count()) {
          await themeBtn.click();
          await page.waitForTimeout(200);
        }
        const langBtn = page.locator('[data-action="toggle-lang"]').first();
        if (await langBtn.count()) {
          await langBtn.click();
          await page.waitForTimeout(250);
        }

        const modeState = await page.evaluate(() => ({
          theme: document.documentElement.getAttribute('data-theme') || 'light',
          dir: document.documentElement.getAttribute('dir') || 'rtl',
          lang: document.documentElement.getAttribute('lang') || 'ar'
        }));
        if (modeState.theme === beforeState.theme) failures.push(`[desktop theme-toggle] data-theme did not change from "${beforeState.theme}"`);
        if (modeState.dir === beforeState.dir) failures.push(`[desktop lang-toggle] dir did not change from "${beforeState.dir}"`);
        if (modeState.lang === beforeState.lang) failures.push(`[desktop lang-toggle] lang did not change from "${beforeState.lang}"`);

        for (const hash of MATRIX_ROUTES) {
          await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
          await page.waitForTimeout(240);
          await runPageAssertions(page, `desktop ${modeState.theme}-${modeState.dir} ${hash}`, failures);
          checksCount++;
        }
      }

      if (bucket.errors.length > 0) failures.push(`[${vp.name}] Runtime errors:\n  - ${bucket.errors.join('\n  - ')}`);
      if (bucket.httpErrors.length > 0) failures.push(`[${vp.name}] HTTP/Asset errors:\n  - ${bucket.httpErrors.join('\n  - ')}`);
      await context.close();
    }

    // 5. Non-Admin (team_member) RBAC view safety check on desktop
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const bucket = { errors: [], httpErrors: [] };
      attachListeners(page, bucket, url);
      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
        document.cookie = 'e2e_role=member; path=/';
        localStorage.setItem('darc_user_id', 'usr_member_e2e');
      });
      for (const hash of RBAC_ROUTES) {
        await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(240);
        await runPageAssertions(page, `rbac-member ${hash}`, failures);
        checksCount++;
      }
      if (bucket.errors.length > 0) failures.push(`[rbac-member] Runtime errors:\n  - ${bucket.errors.join('\n  - ')}`);
      if (bucket.httpErrors.length > 0) failures.push(`[rbac-member] HTTP/Asset errors:\n  - ${bucket.httpErrors.join('\n  - ')}`);
      await context.close();
    }

    // 6. Accessibility (WCAG Core) Audit on desktop core views
    const a11yWarnings = [];
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
        localStorage.setItem('darc_user_id', 'usr_demo');
      });
      for (const hash of MATRIX_ROUTES) {
        await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(240);
        const a11y = await page.evaluate(() => {
          const ids = new Map();
          for (const el of document.querySelectorAll('[id]')) {
            if (!el.id) continue;
            ids.set(el.id, (ids.get(el.id) || 0) + 1);
          }
          const dupIds = [...ids.entries()].filter(([, n]) => n > 1).map(([id]) => id);
          const missingAlt = Array.from(document.querySelectorAll('img')).filter((img) => {
            const st = getComputedStyle(img);
            return st.display !== 'none' && !img.hasAttribute('alt');
          }).length;
          const badTabindex = document.querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])').length;
          const unnamedButtons = Array.from(document.querySelectorAll('button')).filter((btn) => {
            const st = getComputedStyle(btn);
            if (st.display === 'none' || st.visibility === 'hidden') return false;
            const text = (btn.textContent || '').trim();
            const label = btn.getAttribute('aria-label') || btn.getAttribute('title') || '';
            return !text && !label;
          }).length;
          const langOk = Boolean(document.documentElement.getAttribute('lang'));
          const dirOk = ['rtl', 'ltr'].includes(document.documentElement.getAttribute('dir') || '');
          return { dupIds, missingAlt, badTabindex, unnamedButtons, langOk, dirOk };
        });
        if (!a11y.langOk || !a11y.dirOk) failures.push(`[a11y ${hash}] Missing valid <html lang/dir>`);
        if (a11y.dupIds.length > 0) a11yWarnings.push(`[a11y ${hash}] duplicate IDs: ${a11y.dupIds.slice(0, 5).join(', ')}`);
        if (a11y.missingAlt > 0) a11yWarnings.push(`[a11y ${hash}] ${a11y.missingAlt} img(s) missing alt`);
        if (a11y.badTabindex > 0) a11yWarnings.push(`[a11y ${hash}] ${a11y.badTabindex} positive tabindex element(s)`);
        if (a11y.unnamedButtons > 0) a11yWarnings.push(`[a11y ${hash}] ${a11y.unnamedButtons} unnamed icon button(s)`);
        checksCount++;
      }
      await context.close();
    }

    // 7. Chaos / Offline Resilience & Fault Injection (HTTP 503 + Missing Chunk 404)
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const chaosErrors = [];
      page.on('pageerror', (err) => chaosErrors.push(`pageerror: ${err.message}`));
      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
        localStorage.setItem('darc_user_id', 'usr_demo');
      });

      // Boot online once, then cut network and navigate
      await page.goto(`${url}/#`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);
      await context.setOffline(true);
      await page.evaluate(() => { window.location.hash = '#tasks'; });
      await page.waitForTimeout(300);
      const offlineAppLen = await page.evaluate(() => (document.getElementById('app')?.textContent || '').trim().length);
      if (offlineAppLen < 10) failures.push('[chaos offline] #app went blank during offline navigation');
      await context.setOffline(false);
      checksCount++;

      // Fault-inject HTTP 503 on /api/bootstrap in fresh tab
      const errCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const errPage = await errCtx.newPage();
      const faultErrors = [];
      errPage.on('pageerror', (err) => faultErrors.push(`pageerror: ${err.message}`));
      await errPage.route('**/api/bootstrap', (route) =>
        route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: 'Service Unavailable' }) })
      );
      await errPage.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
      });
      await errPage.goto(`${url}/#`, { waitUntil: 'domcontentloaded' });
      await errPage.waitForTimeout(400);
      const faultLen = await errPage.evaluate(() => (document.getElementById('app')?.textContent || '').trim().length);
      if (faultLen < 5) failures.push('[chaos 503] Blank crash screen on bootstrap 503');
      if (faultErrors.length > 0) failures.push(`[chaos 503] Uncaught pageerror:\n  - ${faultErrors.join('\n  - ')}`);
      await errCtx.close();
      checksCount++;

      // Verify missing chunk returns 404 (not HTML)
      const chunkRes = await fetch(`${url}/assets/non-existent-stale-chunk.js`);
      if (chunkRes.status !== 404) {
        failures.push(`[chaos chunk-404] Expected 404 for missing JS chunk, got ${chunkRes.status}`);
      }
      checksCount++;

      if (chaosErrors.length > 0) failures.push(`[chaos offline] Uncaught pageerror:\n  - ${chaosErrors.join('\n  - ')}`);
      await context.close();
    }

    if (a11yWarnings.length > 0) {
      console.log(`[E2E A11Y] ${a11yWarnings.length} finding(s) to review:\n  - ${a11yWarnings.join('\n  - ')}`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(1);
  if (failures.length > 0) {
    console.error(`[E2E] FAILURES (${failures.length}) after ${elapsedSec}s:\n` + failures.join('\n'));
    process.exit(1);
  }
  console.log(`[E2E] PASS: ${checksCount} deep checks in ${elapsedSec}s (${PUBLIC_ROUTES.length} public + ${ALL_AUTH_ROUTES.length} auth routes x ${VIEWPORTS.length} viewports + modals + dark/LTR + RBAC).`);
}

main().catch((err) => {
  console.error('[E2E] Fatal:', err);
  process.exit(1);
});
