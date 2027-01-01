/**
 * Full WCAG 2.1 AA + Color Contrast Accessibility Audit powered by @axe-core/playwright.
 * Zero AI tokens — runs locally against built ./dist.
 *
 * Usage:
 *   npm run test:a11y
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve('dist');
const ROUTES = [
  { hash: '#login', auth: false },
  { hash: '#', auth: true },
  { hash: '#tasks', auth: true },
  { hash: '#projects', auth: true },
  { hash: '#documents', auth: true },
  { hash: '#suppliers', auth: true },
  { hash: '#reports', auth: true },
  { hash: '#settings?section=company', auth: true }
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
            serverTime: Date.now(),
            isDemo: true,
            user: { id: 'usr_demo', name: 'مهندس اختبار', nameEn: 'E2E User', roleId: 'admin', email: 'e2e@example.local', isDemo: true },
            role: { id: 'admin', nameAr: 'مشرف', nameEn: 'Admin', permissions: ['*'] },
            company: { id: 'default', name: 'DARC Design Team', nameAr: 'فريق دارك للتصميم', nameEn: 'DARC Design Team', logoUrl: '/company-logo.png', settings: {} },
            projects: [{ id: 'prj_1', code: 'DARC-26-001', name: 'فيلا النخيل', nameEn: 'Al Nakheel Villa', status: 'active', health: 'on_track', priority: 'high', progress: 45, members: ['usr_demo'], memberIds: ['usr_demo'] }],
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
        if (reqPath === '/api/suppliers/items') {
          res.end(JSON.stringify({ items: [{ id: 'sit_a11y_1', supplierId: 'sup_a11y_1', nameAr: 'حديد 16مم', unit: 'طن', unitPrice: 2800, vatIncluded: false, vatRate: 15, availability: 'in_stock' }] }));
          return;
        }
        if (reqPath === '/api/suppliers/rfqs') {
          res.end(JSON.stringify({ rfqs: [{ id: 'rfq_a11y_1', title: 'تسعير حديد', status: 'open', deliveryCity: 'الرياض', deliveryScope: 'delivered_site', recipients: [] }] }));
          return;
        }
        if (reqPath === '/api/suppliers') {
          res.end(JSON.stringify({
            placesConfigured: false,
            suppliers: [{ id: 'sup_a11y_1', nameAr: 'شركة النخبة لمواد البناء', nameEn: 'Al Nokhba', roleType: 'wholesaler', city: 'الرياض', phone: '+966551234567', approvalStatus: 'preferred', internalRating: 4.8, csiDivisions: ['03'], tags: ['حديد'] }]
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

async function main() {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true, executablePath: findChromium() });
  const summary = [];
  let criticalCount = 0;

  try {
    for (const r of ROUTES) {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      if (r.auth) {
        await page.addInitScript(() => {
          document.cookie = 'darc_logged_in=1; path=/';
          localStorage.setItem('darc_user_id', 'usr_demo');
        });
      }
      await page.goto(`${url}/${r.hash}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(350);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();

      for (const v of results.violations) {
        if (v.impact === 'critical' || v.impact === 'serious') criticalCount += v.nodes.length;
        summary.push(`[${v.impact}] ${r.hash} — ${v.id}: ${v.help} (${v.nodes.length} node(s))`);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (summary.length === 0) {
    console.log(`[AXE] PASS: ${ROUTES.length} routes audited — 0 WCAG 2.1 AA violations.`);
  } else {
    console.log(`[AXE] Report (${summary.length} rule-route findings, ${criticalCount} critical/serious nodes):\n  - ${summary.join('\n  - ')}`);
    if (process.argv.includes('--strict') && criticalCount > 0) {
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error('[AXE] Fatal:', err);
  process.exit(1);
});
