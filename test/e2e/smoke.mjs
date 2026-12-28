/**
 * Local Zero-Token Playwright E2E Smoke Script
 * Serves built ./dist locally with mocked /api/* routes and checks:
 *   - zero uncaught pageerror / console.error
 *   - zero horizontal overflow at 390x844, 1000x800, 1440x900
 *   - main routes render cleanly (#, #tasks, #projects, #documents, #reports, #settings)
 *
 * Usage:
 *   npm run test:e2e
 *   (Requires `playwright` or `playwright-core` installed locally or globally)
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
const ROUTES = ['#', '#tasks', '#projects', '#documents', '#reports', '#settings'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json',
  '.woff2': 'font/woff2'
};

function findCachedChromiumExecutable() {
  const cacheDir = path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright');
  if (!fs.existsSync(cacheDir)) return undefined;
  const dirs = fs.readdirSync(cacheDir).filter(d => d.startsWith('chromium-')).sort().reverse();
  for (const d of dirs) {
    const candidates = [
      path.join(cacheDir, d, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
      path.join(cacheDir, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium')
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }
  }
  return undefined;
}

async function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const pkg of ['playwright', 'playwright-core']) {
    try {
      return await import(pkg);
    } catch (_) {
      try {
        return req(pkg);
      } catch (_) {}
    }
  }
  return null;
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath.startsWith('/api/')) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        if (reqPath === '/api/bootstrap') {
          res.end(JSON.stringify({
            serverTime: Date.now(),
            user: { id: 'usr_demo', name: 'E2E User', nameEn: 'E2E User', roleId: 'admin', email: 'e2e@example.local' },
            role: { id: 'admin', nameAr: 'مشرف', nameEn: 'Admin', permissions: ['*'] },
            company: { id: 'default', name: 'DARC', nameEn: 'DARC', settings: {} },
            projects: [{ id: 'prj_1', code: 'DARC-26-001', name: 'Demo Villa', nameEn: 'Demo Villa', status: 'active', members: ['usr_demo'] }],
            tasks: [{ id: 'tsk_1', projectId: 'prj_1', title: 'Floor Plan', titleEn: 'Floor Plan', status: 'in_progress', priority: 'high', progress: 50, sortOrder: 1000 }],
            documents: [],
            comments: [],
            templates: [],
            users: [{ id: 'usr_demo', name: 'E2E User', nameEn: 'E2E User', roleId: 'admin', status: 'active' }],
            roles: [{ id: 'admin', nameAr: 'مشرف', nameEn: 'Admin', permissions: ['*'] }],
            notifications: [],
            reminders: [],
            stats: { activeProjects: 1, projectCount: 1, activeTasks: 1 }
          }));
          return;
        }
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
      if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html');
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

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    console.error('[E2E] dist/index.html not found. Run `npm run build` first.');
    process.exit(1);
  }
  const pw = await loadPlaywright();
  if (!pw?.chromium) {
    console.error('[E2E] Playwright package not installed. Install with: `npm i -D playwright-core` (cached Chromium is already detected if present).');
    process.exit(2);
  }

  const { server, url } = await startStaticServer();
  const executablePath = findCachedChromiumExecutable();
  const browser = await pw.chromium.launch({ headless: true, executablePath });
  const failures = [];

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') pageErrors.push(`console.error: ${msg.text()}`);
      });

      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
      });

      for (const hash of ROUTES) {
        await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(350);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 2) {
          failures.push(`[${vp.name} ${hash}] Horizontal overflow detected: ${overflow}px`);
        }
      }

      if (pageErrors.length > 0) {
        failures.push(`[${vp.name}] Runtime errors:\n  - ${pageErrors.join('\n  - ')}`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length > 0) {
    console.error('[E2E] FAILURES:\n' + failures.join('\n'));
    process.exit(1);
  }
  console.log(`[E2E] PASS: ${ROUTES.length} routes x ${VIEWPORTS.length} viewports (0 errors, 0 overflow).`);
}

main().catch((err) => {
  console.error('[E2E] Fatal:', err);
  process.exit(1);
});
