/**
 * Pre-Push Real Full-Stack E2E Verification Suite (Zero Tokens / Zero Production Touch)
 * Serves BOTH:
 *   - Built frontend (./dist) with strict 404 static handling
 *   - REAL backend Cloudflare Worker (darc-cloud-backend/src/index.js worker.fetch)
 *
 * Tests the complete real auth & post-login journey in Chromium BEFORE pushing:
 *   1. Open #login (no pre-seeded cookies)
 *   2. Click Demo quick-login -> REAL POST /api/auth/login -> verify Set-Cookie issued
 *   3. REAL GET /api/bootstrap -> verify dashboard renders real backend Demo data
 *   4. Navigate post-login views (#tasks, #projects, #documents, #reports, #settings)
 *   5. Perform hard browser reload (F5) -> verify session persists (never bounced to #login)
 *   6. Click Logout -> REAL POST /api/auth/logout -> verify cookie cleared & back on #login
 *   7. Verify GET /api/tasks returns HTTP 401 after logout
 *
 * Usage:
 *   npm run test:fullstack
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { chromium } from 'playwright-core';
import worker from '../../darc-cloud-backend/src/index.js';

const DIST_DIR = path.resolve('dist');
const EPHEMERAL_TEST_SECRET = 'dummy-local-fullstack-e2e-jwt-secret-not-for-prod-2026';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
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

function readNodeRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function startFullStackServer() {
  const env = {
    JWT_SECRET: EPHEMERAL_TEST_SECRET,
    NODE_ENV: 'development',
    ENVIRONMENT: 'development'
  };

  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const reqUrl = req.url || '/';
      const reqPath = reqUrl.split('?')[0];

      // Bridge all /api/* requests directly to the REAL backend Worker
      if (reqPath.startsWith('/api/')) {
        try {
          const origin = `http://${req.headers.host}`;
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (v === undefined) continue;
            if (Array.isArray(v)) v.forEach((item) => headers.append(k, item));
            else headers.set(k, v);
          }

          const hasBody = !['GET', 'HEAD'].includes(req.method || 'GET');
          const bodyBuf = hasBody ? await readNodeRequestBody(req) : undefined;
          const workerReq = new Request(`${origin}${reqUrl}`, {
            method: req.method,
            headers,
            body: hasBody && bodyBuf?.length ? bodyBuf : undefined
          });

          const workerRes = await worker.fetch(workerReq, env, {
            waitUntil: (p) => Promise.resolve(p).catch(() => {})
          });

          // Preserve multiple Set-Cookie headers cleanly
          const setCookies = typeof workerRes.headers.getSetCookie === 'function'
            ? workerRes.headers.getSetCookie()
            : [];
          const outHeaders = {};
          workerRes.headers.forEach((val, key) => {
            if (key.toLowerCase() === 'set-cookie') return;
            outHeaders[key] = val;
          });
          if (setCookies.length > 0) {
            outHeaders['set-cookie'] = setCookies;
          }

          res.writeHead(workerRes.status, outHeaders);
          const buf = Buffer.from(await workerRes.arrayBuffer());
          res.end(buf);
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: `Bridge error: ${err.message}` }));
        }
        return;
      }

      // Strict static serving for built ./dist
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const full = path.join(DIST_DIR, rel);
      if (!full.startsWith(DIST_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (fs.existsSync(full) && fs.statSync(full).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream' });
        fs.createReadStream(full).pipe(res);
      } else if (path.extname(rel)) {
        res.writeHead(404);
        res.end(`Not Found: ${reqPath}`);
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
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    console.error('[FULLSTACK] dist/index.html not found. Run `npx vite build` first.');
    process.exit(1);
  }

  const startedAt = Date.now();
  const { server, url } = await startFullStackServer();
  const browser = await chromium.launch({ headless: true, executablePath: findChromium() });
  const failures = [];
  const runtimeErrors = [];
  const apiLog = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    page.on('pageerror', (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('challenges.cloudflare.com') && !text.includes('401 (Unauthorized)')) {
          runtimeErrors.push(`console.error: ${text}`);
        }
      }
    });
    page.on('response', (res) => {
      if (res.url().startsWith(`${url}/api/`)) {
        apiLog.push({ method: res.request().method(), path: new URL(res.url()).pathname, status: res.status() });
      }
    });

    // 1. Open unauthenticated #login
    await page.goto(`${url}/#login`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    const demoBtn = page.locator('[data-action="quick-fill-login"][data-email="demo@darc-design.bond"]').first();
    if ((await demoBtn.count()) === 0) {
      throw new Error('Demo quick-login button not found on #login');
    }

    // 2. Real Login via UI button -> REAL POST /api/auth/login
    const [loginRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes('/api/auth/login') && r.request().method() === 'POST', { timeout: 10000 }),
      demoBtn.click()
    ]);
    if (loginRes.status() !== 200) {
      const body = await loginRes.text();
      throw new Error(`Real POST /api/auth/login failed with ${loginRes.status()}: ${body}`);
    }
    const loginSetCookie = (await loginRes.headerValue('set-cookie')) || '';
    if (!loginSetCookie.includes('darc_session=')) {
      failures.push(`Login response missing HttpOnly session cookie header: ${loginSetCookie}`);
    }

    // 3. Wait for REAL GET /api/bootstrap & authenticated dashboard render
    await page.waitForTimeout(1000);
    const afterLogin = await page.evaluate(() => ({
      hash: window.location.hash,
      appTextLen: (document.getElementById('app')?.textContent || '').trim().length,
      cookies: document.cookie
    }));
    if (afterLogin.hash.includes('login')) failures.push(`Still on #login after real login (hash=${afterLogin.hash})`);
    if (afterLogin.appTextLen < 50) failures.push(`Dashboard rendered too little content (${afterLogin.appTextLen} chars)`);
    if (!afterLogin.cookies.includes('darc_logged_in=1')) failures.push('Client indicator cookie darc_logged_in=1 not set');

    // Verify browser actually received the HttpOnly session cookie
    const browserCookies = await context.cookies();
    const sessionCookie = browserCookies.find((c) => c.name === 'darc_session' || c.name === '__Host-darc_session');
    if (!sessionCookie) failures.push('Browser context did not store session cookie from backend');
    else if (!sessionCookie.httpOnly) failures.push('Session cookie is NOT HttpOnly!');
    else if (sessionCookie.sameSite !== 'Strict') failures.push(`Session cookie SameSite expected Strict, got ${sessionCookie.sameSite}`);

    // 4. Navigate real authenticated routes powered by backend Worker
    for (const hash of ['#tasks', '#projects', '#documents', '#suppliers', '#reports', '#settings?section=company']) {
      await page.goto(`${url}/${hash}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(350);
      const len = await page.evaluate(() => (document.getElementById('app')?.textContent || '').trim().length);
      if (len < 30) failures.push(`Post-login route ${hash} rendered blank/minimal content (${len} chars)`);
    }

    // 5. Hard Reload (F5) -> verify session persists across real cookie + /api/bootstrap
    await page.goto(`${url}/#tasks`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);
    const afterReload = await page.evaluate(() => ({
      hash: window.location.hash,
      appTextLen: (document.getElementById('app')?.textContent || '').trim().length
    }));
    if (afterReload.hash.includes('login')) failures.push('Session LOST after hard reload (F5) — bounced back to #login!');
    if (afterReload.appTextLen < 50) failures.push(`Post-reload #tasks rendered minimal content (${afterReload.appTextLen} chars)`);

    // 6. Real Logout via UI button -> REAL POST /api/auth/logout
    const logoutBtn = page.locator('[data-action="logout"]').first();
    if ((await logoutBtn.count()) === 0) {
      failures.push('Logout button [data-action="logout"] not found');
    } else {
      const [logoutRes] = await Promise.all([
        page.waitForResponse((r) => r.url().includes('/api/auth/logout') && r.request().method() === 'POST', { timeout: 10000 }),
        logoutBtn.click()
      ]);
      if (logoutRes.status() !== 200) failures.push(`Real POST /api/auth/logout returned ${logoutRes.status()}`);
      await page.waitForTimeout(600);
      const postLogoutHash = await page.evaluate(() => window.location.hash);
      if (!postLogoutHash.includes('login')) failures.push(`Expected redirect to #login after logout, got "${postLogoutHash}"`);
    }

    // 7. Verify protected API rejects unauthenticated access after logout (401)
    const tasksAfterLogout = await context.request.get(`${url}/api/tasks`);
    if (tasksAfterLogout.status() !== 401) {
      failures.push(`Expected HTTP 401 on GET /api/tasks after logout, got ${tasksAfterLogout.status()}`);
    }

    const bootstrapHit = apiLog.some((e) => e.path === '/api/bootstrap' && e.status === 200);
    if (!bootstrapHit) failures.push('Expected real GET /api/bootstrap HTTP 200 during login journey');

    if (runtimeErrors.length > 0) failures.push(`Runtime errors:\n  - ${runtimeErrors.join('\n  - ')}`);

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }

  const elapsed = ((Date.now() - startedAt) / 1000).toFixed(1);
  if (failures.length > 0) {
    console.error(`[FULLSTACK] FAILURES (${failures.length}) after ${elapsed}s:\n  - ${failures.join('\n  - ')}`);
    process.exit(1);
  }
  console.log(`[FULLSTACK] PASS in ${elapsed}s: real login -> HttpOnly/Strict cookie -> bootstrap -> 6 routes -> F5 reload -> logout -> 401 verified (${apiLog.length} real API calls).`);
}

main().catch((err) => {
  console.error('[FULLSTACK] Fatal:', err);
  process.exit(1);
});
