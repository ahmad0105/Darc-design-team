import test from 'node:test';
import assert from 'node:assert/strict';
import { Hono } from 'hono';
import projectsApp, { getNextProjectCode } from '../darc-cloud-backend/src/features/projects/projects.routes.js';
import usersApp from '../darc-cloud-backend/src/features/users/users.routes.js';
import {
  normalizeWhatsAppNumber,
  formatWhatsAppMessage,
  sendWhatsAppAlert,
  processWhatsAppQueue,
  checkWhatsAppHealth,
  resetWhatsAppHealthCache
} from '../darc-cloud-backend/src/features/whatsapp/whatsapp.service.js';
import { invalidateRolesCache as invalidatePermRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';
import { invalidateUsersCache, invalidateBootstrapCache } from '../darc-cloud-backend/src/core/cache.js';

function createDb(initial = {}) {
  const tables = {};
  for (const [k, v] of Object.entries(initial)) {
    tables[k] = v.map(r => ({ ...r }));
  }
  const from = (table) => {
    const state = { mode: 'select', payload: null, filters: [], singleMode: null };
    const match = (r) => state.filters.every(fn => fn(r));
    const run = async () => {
      if (!tables[table]) tables[table] = [];
      const rows = tables[table];
      const matched = rows.filter(match);
      if (state.mode === 'select') {
        const cloned = matched.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle') return { data: cloned[0] || null, error: null };
        if (state.singleMode === 'single') return cloned[0] ? { data: cloned[0], error: null } : { data: null, error: { code: 'PGRST116' } };
        return { data: cloned, error: null };
      }
      if (state.mode === 'insert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = list.map((item, idx) => {
          const rec = { id: item.id || `${table}_${rows.length + idx + 1}`, ...item };
          rows.push(rec);
          return { ...rec };
        });
        return state.singleMode ? { data: out[0] || null, error: null } : { data: out, error: null };
      }
      if (state.mode === 'upsert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = list.map(item => {
          const i = rows.findIndex(r => r.id && r.id === item.id);
          if (i >= 0) { rows[i] = { ...rows[i], ...item }; return { ...rows[i] }; }
          const rec = { ...item };
          rows.push(rec);
          return { ...rec };
        });
        return state.singleMode ? { data: out[0] || null, error: null } : { data: out, error: null };
      }
      if (state.mode === 'update') {
        matched.forEach(r => Object.assign(r, state.payload));
        const cloned = matched.map(r => ({ ...r }));
        return state.singleMode ? { data: cloned[0] || null, error: null } : { data: cloned, error: null };
      }
      if (state.mode === 'delete') {
        const s = new Set(matched);
        tables[table] = rows.filter(r => !s.has(r));
        return { data: matched, error: null };
      }
      return { data: [], error: null };
    };
    const b = {
      select() { return b; },
      insert(p) { state.mode = 'insert'; state.payload = p; return b; },
      upsert(p) { state.mode = 'upsert'; state.payload = p; return b; },
      update(p) { state.mode = 'update'; state.payload = p; return b; },
      delete() { state.mode = 'delete'; return b; },
      eq(c, v) { state.filters.push(r => r[c] === v); return b; },
      neq(c, v) { state.filters.push(r => r[c] !== v); return b; },
      in(c, vals) { state.filters.push(r => vals.includes(r[c])); return b; },
      is(c, v) { state.filters.push(r => (v === null ? (r[c] === null || r[c] === undefined) : r[c] === v)); return b; },
      order() { return b; },
      limit() { return b; },
      maybeSingle() { state.singleMode = 'maybeSingle'; return run(); },
      single() { state.singleMode = 'single'; return run(); },
      then(res, rej) { return run().then(res, rej); },
      catch(rej) { return run().catch(rej); }
    };
    return b;
  };
  return { tables, from };
}

function mount(subApp, prefix, ctx) {
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', ctx.userId || 'usr_admin');
    c.set('roleId', ctx.roleId || 'admin');
    c.set('isDemo', Boolean(ctx.isDemo));
    c.env = { ...(c.env || {}), _db: ctx.db || null };
    await next();
  });
  app.route(prefix, subApp);
  return app;
}

test('--- Deep Routes & Cross-Layer Contract Suite ---', async (t) => {
  await t.test('1. projects.routes.js: ISO code sequence, RBAC create/delete, validation & demo isolation', async () => {
    const db = createDb({
      roles: [
        { id: 'admin', permissions: ['*'] },
        { id: 'member', permissions: [] }
      ],
      projects: [
        { id: 'prj_001', code: 'DARC-26-001', name: 'P1', deleted_at: null },
        { id: 'prj_002', code: 'DARC-26-009', name: 'P2', deleted_at: '2026-01-01T00:00:00Z' },
        { id: 'prj_old', code: 'DARC-25-050', name: 'Old Year', deleted_at: null }
      ],
      users: [{ id: 'usr_admin', role_id: 'admin', status: 'active' }]
    });

    assert.equal(await getNextProjectCode(db, 2026), 'DARC-26-010', 'Must count soft-deleted projects in same year');
    assert.equal(await getNextProjectCode(db, 2027), 'DARC-27-001', 'New year must reset sequence to 001');

    invalidatePermRolesCache();
    invalidateBootstrapCache();

    // Member cannot create or delete
    const memberApp = mount(projectsApp, '/api/projects', { userId: 'usr_m', roleId: 'member', db });
    assert.equal((await memberApp.request('http://localhost/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Unauthorized Project' })
    })).status, 403);

    // Demo create stays strictly inside demo sandbox
    const demoApp = mount(projectsApp, '/api/projects', { userId: 'usr_demo', roleId: 'admin', isDemo: true, db });
    const demoRes = await demoApp.request('http://localhost/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Demo Villa' })
    });
    assert.equal(demoRes.status, 201);
    assert.equal(db.tables.projects.length, 3, 'Demo project must never insert into prod DB');

    // Invalid project ID rejected cleanly
    const adminApp = mount(projectsApp, '/api/projects', { userId: 'usr_admin', roleId: 'admin', db });
    assert.equal((await adminApp.request('http://localhost/api/projects/not!valid', { method: 'DELETE' })).status, 400);
  });

  await t.test('2. users.routes.js: PATCH /me blocks privilege escalation & preserves internal tokenVersion, GET hides usr_ahmad', async () => {
    invalidateUsersCache();
    invalidatePermRolesCache();
    const db = createDb({
      roles: [{ id: 'admin', permissions: ['*'] }, { id: 'member', permissions: [] }],
      users: [
        { id: 'usr_admin', name: 'Admin', email: 'admin@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: { tokenVersion: 5 } },
        { id: 'usr_ahmad', name: 'Ahmad Dev', email: 'ahmad.dev@darc-design.bond', role_id: 'superadmin', status: 'active', custom_fields: { tokenVersion: 3 } },
        { id: 'usr_eng', name: 'Engineer', email: 'eng@darc-design.bond', role_id: 'member', status: 'active', custom_fields: { tokenVersion: 7, specialty: 'architecture' } }
      ]
    });

    const memberApp = mount(usersApp, '/api/users', { userId: 'usr_eng', roleId: 'member', db });

    // GET /api/users hides usr_ahmad from everyone else & strips activity timestamps without permission
    const listRes = await memberApp.request('http://localhost/api/users');
    assert.equal(listRes.status, 200);
    const listText = await listRes.text();
    assert.ok(!listText.includes('usr_ahmad'), 'usr_ahmad must never appear in GET /api/users');
    const listJson = JSON.parse(listText);
    assert.equal(listJson.users[0].lastLoginAt, undefined, 'Non-admin without view_user_activity must not see lastLoginAt');

    // PATCH /me rejects dangerous SVG avatarUrl
    const svgRes = await memberApp.request('http://localhost/api/users/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ avatarUrl: 'https://evil.example/avatar.svg' })
    });
    assert.equal(svgRes.status, 400);

    // PATCH /me ignores privileged fields (roleId, status, tokenVersion) and preserves DB tokenVersion=7
    const meRes = await memberApp.request('http://localhost/api/users/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Updated Engineer',
        roleId: 'admin',
        status: 'suspended',
        tokenVersion: 1
      })
    });
    assert.equal(meRes.status, 200);
    const storedEng = db.tables.users.find(u => u.id === 'usr_eng');
    assert.equal(storedEng.name, 'Updated Engineer');
    assert.equal(storedEng.role_id, 'member', 'PATCH /me must NEVER escalate role_id');
    assert.equal(storedEng.status, 'active', 'PATCH /me must NEVER alter status');
    assert.equal(storedEng.custom_fields.tokenVersion, 7, 'PATCH /me must preserve internal tokenVersion');
  });

  await t.test('3. whatsapp.service.js: phone normalization, SSRF guard, formatting, disabled skip & queue resilience', async () => {
    // Normalization including Arabic-Indic digits & KSA local numbers
    assert.equal(normalizeWhatsAppNumber('٠٥٥١٢٣٤٥٦٧'), '966551234567');
    assert.equal(normalizeWhatsAppNumber('+966 50-123-4567'), '966501234567');
    assert.equal(normalizeWhatsAppNumber('https://chat.whatsapp.com/ABC123'), '');
    assert.equal(normalizeWhatsAppNumber('1203630222@g.us'), '1203630222@g.us');
    assert.equal(normalizeWhatsAppNumber('123'), '');

    // Formatting covers key event templates cleanly
    const msg = formatWhatsAppMessage('task_status', { taskTitle: 'Facade Plan', projectName: 'Villa', statusAr: 'مكتمل', updatedBy: 'Ali' });
    assert.ok(msg.includes('Facade Plan') && msg.includes('Villa'));

    // Disabled config skips dispatch cleanly without calling fetch
    const origFetch = globalThis.fetch;
    let fetchCount = 0;
    try {
      globalThis.fetch = async () => { fetchCount++; return new Response('{}', { status: 200 }); };
      const skipped = await sendWhatsAppAlert({ enabled: false }, 'task_status', { taskTitle: 'X' });
      assert.equal(skipped.skipped, true);
      assert.equal(fetchCount, 0);

      // SSRF private IP serverUrl blocked
      const ssrfRes = await sendWhatsAppAlert(
        { enabled: true, serverUrl: 'http://127.0.0.1:8080', apiKey: 'k', recipient: '966501234567' },
        'task_status',
        { taskTitle: 'SSRF Test' },
        null,
        { isTest: true }
      );
      assert.equal(ssrfRes.ok, false);
      assert.equal(fetchCount, 0, 'SSRF URL must be blocked before calling fetch');

      // Empty queue drains safely
      const dbEmpty = createDb({ company: [{ id: 'default', custom_fields: { whatsapp: { enabled: false } } }] });
      await processWhatsAppQueue(dbEmpty);
      assert.equal(fetchCount, 0);

      // Health check reports disabled/unconfigured cleanly without network call
      resetWhatsAppHealthCache();
      const health = await checkWhatsAppHealth(dbEmpty, { force: true });
      assert.equal(health.active, false);
      assert.equal(health.connected, false);
      assert.equal(health.status, 'unconfigured');
      assert.equal(fetchCount, 0);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('4. public/src/core/api.js: credentials:include, non-JSON mutation throws, and session clear purges state', async () => {
    const { api, clearAllClientSessionData } = await import('../public/src/core/api.js');
    const { state } = await import('../public/src/core/state.js');
    const origFetch = globalThis.fetch;
    const origDocument = globalThis.document;
    const origWindow = globalThis.window;
    const origNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
    globalThis.document = {
      cookie: 'darc_logged_in=1',
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ style: {}, setAttribute: () => {}, appendChild: () => {}, remove: () => {}, querySelector: () => null, addEventListener: () => {}, classList: { add: () => {}, remove: () => {} } }),
      body: { appendChild: () => {} }
    };
    globalThis.window = {
      location: { hostname: 'panel.darc-design.bond', protocol: 'https:', port: '', hash: '#tasks' },
      dispatchEvent: () => {},
      addEventListener: () => {}
    };
    let seenInit = null;
    try {
      // Non-JSON non-empty 200 mutation response MUST throw instead of returning fake { ok: true }
      globalThis.fetch = async (_url, init) => {
        seenInit = init;
        return new Response('<html>bad proxy response</html>', {
          status: 200,
          headers: { 'Content-Type': 'text/html' }
        });
      };
      await assert.rejects(
        () => api('/api/tasks/tsk_1', { method: 'PATCH', body: JSON.stringify({ title: 'X' }), silent: true }),
        (err) => err instanceof Error && /استجابة غير صالحة|Invalid server response|JSON/i.test(err.message)
      );
      assert.equal(seenInit.credentials, 'include', 'API client must send HttpOnly cookies with credentials:include');

      // Normal JSON GET succeeds
      globalThis.fetch = async () => new Response(JSON.stringify({ ok: true, count: 42 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
      const out = await api('/api/health', { silent: true });
      assert.equal(out.count, 42);

      // Session clear resets in-memory state cleanly
      state.data = { user: { id: 'usr_1' } };
      state.view = 'tasks';
      state.trash = [{ id: 'tr_1' }];
      state.trashLoaded = true;
      await clearAllClientSessionData({ broadcast: false, reason: 'test' });
      assert.equal(state.data, null);
      assert.equal(state.view, 'login');
      assert.equal(state.trash, null);
      assert.equal(state.trashLoaded, false);
    } finally {
      globalThis.fetch = origFetch;
      if (origDocument === undefined) delete globalThis.document;
      else globalThis.document = origDocument;
      if (origWindow === undefined) delete globalThis.window;
      else globalThis.window = origWindow;
      if (origNavigatorDesc) Object.defineProperty(globalThis, 'navigator', origNavigatorDesc);
      else delete globalThis.navigator;
    }
  });
});
