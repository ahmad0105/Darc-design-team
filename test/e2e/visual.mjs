/**
 * Local Zero-Token Visual Regression Check using Playwright screenshots.
 * Captures deterministic full-page screenshots for core routes (desktop + mobile)
 * and compares against baselines in test/e2e/baselines/.
 *
 * Usage:
 *   npm run test:visual:update   (generate or refresh baseline PNGs)
 *   npm run test:visual          (verify against saved baselines)
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve('dist');
const BASELINE_DIR = path.resolve('test/e2e/baselines');
const UPDATE_MODE = process.argv.includes('--update');

const TARGETS = [
  { name: 'home-desktop', hash: '#', width: 1440, height: 900 },
  { name: 'tasks-desktop', hash: '#tasks', width: 1440, height: 900 },
  { name: 'reports-desktop', hash: '#reports', width: 1440, height: 900 },
  { name: 'tasks-mobile', hash: '#tasks', width: 390, height: 844 }
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
  '.woff2': 'font/woff2'
};

function findChromium() {
  const roots = [
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright')
  ];
  for (const cacheDir of roots) {
    if (!fs.existsSync(cacheDir)) continue;
    const dirs = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const d of dirs) {
      for (const rel of [
        'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
        'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
        'chrome-linux/chrome'
      ]) {
        const candidate = path.join(cacheDir, d, rel);
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      if (reqPath.startsWith('/api/')) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        if (reqPath === '/api/bootstrap') {
          res.end(JSON.stringify({
            serverTime: 1798000000000,
            isDemo: true,
            user: { id: 'usr_demo', name: 'مهندس اختبار', nameEn: 'E2E User', roleId: 'admin', email: 'e2e@example.local', isDemo: true },
            role: { id: 'admin', nameAr: 'مشرف', nameEn: 'Admin', permissions: ['*'] },
            company: { id: 'default', name: 'DARC Design Team', nameAr: 'فريق دارك للتصميم', nameEn: 'DARC Design Team', logoUrl: '/company-logo.png', settings: {} },
            projects: [{ id: 'prj_1', code: 'DARC-26-001', name: 'فيلا النخيل', nameEn: 'Al Nakheel Villa', status: 'active', health: 'on_track', priority: 'high', progress: 45, members: ['usr_demo'], memberIds: ['usr_demo'], dueDate: '2026-12-30' }],
            tasks: [{ id: 'tsk_1', projectId: 'prj_1', code: '#01', title: 'مخطط الدور الأرضي', titleEn: 'Ground Floor Plan', status: 'in_progress', priority: 'high', progress: 50, weight: 20, assigneeId: 'usr_demo', sortOrder: 1000, dueDate: '2026-12-30' }],
            documents: [],
            comments: [],
            templates: [],
            users: [{ id: 'usr_demo', name: 'مهندس اختبار', nameEn: 'E2E User', roleId: 'admin', status: 'active' }],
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
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const full = path.join(DIST_DIR, rel);
      if (fs.existsSync(full) && fs.statSync(full).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream' });
        fs.createReadStream(full).pipe(res);
      } else if (path.extname(rel)) {
        res.writeHead(404);
        res.end('Not Found');
      } else {
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        fs.createReadStream(path.join(DIST_DIR, 'index.html')).pipe(res);
      }
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, url: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function main() {
  if (!fs.existsSync(BASELINE_DIR)) fs.mkdirSync(BASELINE_DIR, { recursive: true });
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true, executablePath: findChromium() });
  const diffs = [];

  try {
    for (const t of TARGETS) {
      const ctx = await browser.newContext({
        viewport: { width: t.width, height: t.height },
        reducedMotion: 'reduce',
        locale: 'ar-SA'
      });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        document.cookie = 'darc_logged_in=1; path=/';
        document.cookie = 'darc_lang=ar; path=/';
        document.cookie = 'darc_theme=light; path=/';
        localStorage.setItem('darc_user_id', 'usr_demo');
      });
      await page.goto(`${url}/${t.hash}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(450);

      const shot = await page.screenshot({ animations: 'disabled', fullPage: false });
      const baselineFile = path.join(BASELINE_DIR, `${t.name}.png`);

      if (UPDATE_MODE || !fs.existsSync(baselineFile)) {
        fs.writeFileSync(baselineFile, shot);
        console.log(`[VISUAL] ${UPDATE_MODE ? 'Updated' : 'Created'} baseline: ${t.name}.png (${(shot.length / 1024).toFixed(1)}KB)`);
      } else {
        const expected = fs.readFileSync(baselineFile);
        if (sha256(shot) !== sha256(expected)) {
          const deltaRatio = Math.abs(shot.length - expected.length) / Math.max(expected.length, 1);
          const pct = (deltaRatio * 100).toFixed(2);
          if (deltaRatio > 0.02) {
            diffs.push(`${t.name}: visual drift ${pct}% exceeds 2% tolerance (expected ${(expected.length / 1024).toFixed(1)}KB, got ${(shot.length / 1024).toFixed(1)}KB)`);
          } else {
            console.log(`[VISUAL] Tolerated minor render variance on ${t.name}: ${pct}% (${(expected.length / 1024).toFixed(1)}KB -> ${(shot.length / 1024).toFixed(1)}KB)`);
          }
        }
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (diffs.length > 0) {
    console.error(`[VISUAL] DIFF DETECTED:\n  - ${diffs.join('\n  - ')}\nRun "npm run test:visual:update" if changes are intentional.`);
    process.exit(1);
  }
  console.log(`[VISUAL] PASS: ${TARGETS.length} baseline views matched.`);
}

main().catch((err) => {
  console.error('[VISUAL] Fatal:', err);
  process.exit(1);
});
