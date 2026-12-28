import test from 'node:test';
import assert from 'node:assert/strict';
import { Hono } from 'hono';
import { inspectFileBuffer } from '../darc-cloud-backend/src/core/antivirus.js';
import { processDueReminders } from '../darc-cloud-backend/src/features/reminders/reminders.service.js';
import rolesApp from '../darc-cloud-backend/src/features/roles/roles.routes.js';
import templatesApp, {
  isTemplateCodeReserved,
  getLowestAvailableTemplateCode
} from '../darc-cloud-backend/src/features/templates/templates.routes.js';
import {
  fetchVaultBackups,
  triggerDisasterBackup,
  triggerDisasterRecovery,
  getVaultWorkflowRuns
} from '../darc-cloud-backend/src/features/vault/vault.service.js';
import {
  sanitizeString,
  sanitizeObject,
  isValidId,
  validateLength,
  validateEnum,
  isValidEmail
} from '../darc-cloud-backend/src/core/validator.js';
import { invalidateRolesCache as invalidatePermRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';
import { invalidateRolesCache as invalidateCoreRolesCache, invalidateTemplatesCache } from '../darc-cloud-backend/src/core/cache.js';

function createDbMock(initial = {}, opts = {}) {
  const tables = {};
  for (const [k, v] of Object.entries(initial)) {
    tables[k] = v.map(r => ({ ...r }));
  }
  const failSelectTables = new Set(opts.failSelectTables || []);
  const deleted = [];
  const updated = [];
  const inserted = [];

  const from = (table) => {
    const state = {
      mode: 'select',
      payload: null,
      filters: [],
      singleMode: null,
      wantCount: false,
      head: false
    };
    const match = (row) => state.filters.every(fn => fn(row));
    const run = async () => {
      if (state.mode === 'select' && failSelectTables.has(table)) {
        return { data: null, error: { message: `Forced ${table} read failure` }, count: null };
      }
      if (!tables[table]) tables[table] = [];
      const rows = tables[table];
      const matched = rows.filter(match);
      if (state.mode === 'select') {
        if (state.head) return { data: null, error: null, count: matched.length };
        const cloned = matched.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle') return { data: cloned[0] || null, error: null, count: matched.length };
        if (state.singleMode === 'single') {
          return cloned[0] ? { data: cloned[0], error: null } : { data: null, error: { code: 'PGRST116' } };
        }
        return { data: cloned, error: null, count: matched.length };
      }
      if (state.mode === 'insert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = list.map((item, i) => {
          const rec = { id: item.id || `${table}_${rows.length + i + 1}`, ...item };
          rows.push(rec);
          return { ...rec };
        });
        inserted.push({ table, rows: out });
        if (state.singleMode === 'single' || state.singleMode === 'maybeSingle') {
          return { data: out[0] || null, error: null };
        }
        return { data: out, error: null };
      }
      if (state.mode === 'update') {
        matched.forEach(r => Object.assign(r, state.payload));
        updated.push({ table, payload: state.payload, count: matched.length });
        const cloned = matched.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle' || state.singleMode === 'single') {
          return { data: cloned[0] || null, error: null };
        }
        return { data: cloned, error: null };
      }
      if (state.mode === 'delete') {
        const toDel = new Set(matched);
        tables[table] = rows.filter(r => !toDel.has(r));
        deleted.push({ table, rows: matched.map(r => ({ ...r })) });
        return { data: matched, error: null };
      }
      return { data: [], error: null };
    };
    const b = {
      select(_c, o) { if (o?.count) state.wantCount = true; if (o?.head) state.head = true; return b; },
      insert(p) { state.mode = 'insert'; state.payload = p; return b; },
      update(p) { state.mode = 'update'; state.payload = p; return b; },
      delete() { state.mode = 'delete'; return b; },
      eq(col, val) { state.filters.push(r => r[col] === val); return b; },
      neq(col, val) { state.filters.push(r => r[col] !== val); return b; },
      in(col, vals) { state.filters.push(r => vals.includes(r[col])); return b; },
      is(col, val) { state.filters.push(r => (val === null ? (r[col] === null || r[col] === undefined) : r[col] === val)); return b; },
      not(col, op, val) { if (op === 'is' && val === null) state.filters.push(r => r[col] !== null && r[col] !== undefined); return b; },
      lte(col, val) { state.filters.push(r => r[col] <= val); return b; },
      order() { return b; },
      limit() { return b; },
      maybeSingle() { state.singleMode = 'maybeSingle'; return run(); },
      single() { state.singleMode = 'single'; return run(); },
      then(res, rej) { return run().then(res, rej); },
      catch(rej) { return run().catch(rej); }
    };
    return b;
  };
  return { tables, deleted, updated, inserted, from };
}

function mountApp(subApp, prefix, ctx) {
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

test('--- Deep Critical Modules Runtime Suite ---', async (t) => {
  await t.test('1. antivirus.js: blocks PE, ELF, Mach-O, shebang, webshells, tail payloads & respects TypedArray byteOffset', () => {
    const enc = (s) => new TextEncoder().encode(s);

    assert.equal(inspectFileBuffer(null).isMalware, false);
    assert.equal(inspectFileBuffer(new Uint8Array([0x25])).isMalware, false);
    assert.equal(inspectFileBuffer(enc('%PDF-1.7 clean architectural drawing')).isMalware, false);

    // Executable magic headers
    assert.equal(inspectFileBuffer(new Uint8Array([0x4D, 0x5A, 0x90, 0x00])).isMalware, true, 'Windows MZ/PE must be blocked');
    assert.equal(inspectFileBuffer(new Uint8Array([0x7F, 0x45, 0x4C, 0x46])).isMalware, true, 'Linux ELF must be blocked');
    assert.equal(inspectFileBuffer(new Uint8Array([0xCF, 0xFA, 0xED, 0xFE])).isMalware, true, 'Mach-O 64-bit LE must be blocked');
    assert.equal(inspectFileBuffer(new Uint8Array([0xCA, 0xFE, 0xBA, 0xBE])).isMalware, true, 'FAT Mach-O / Java class must be blocked');
    assert.equal(inspectFileBuffer(enc('#!/bin/sh\necho pwn')).isMalware, true, 'Shebang script must be blocked');

    // Webshell & polyglot content
    assert.equal(inspectFileBuffer(enc('GIF89a <?php system($_GET["c"]); ?>')).isMalware, true, 'PHP polyglot must be blocked');
    assert.equal(inspectFileBuffer(enc('<svg><script>alert(1)</script></svg>')).isMalware, true, 'SVG script must be blocked');
    assert.equal(inspectFileBuffer(enc('note with powershell -enc AAA')).isMalware, true, 'PowerShell payload must be blocked');

    // Appended tail payload in file > 64KB
    const large = new Uint8Array(80_000);
    large.set(enc('%PDF-1.7'), 0);
    large.set(enc('<script>evil()</script>'), large.length - 100);
    assert.equal(inspectFileBuffer(large).isMalware, true, 'Tail-appended payload must be blocked');

    // Sliced Uint8Array with non-zero byteOffset (must inspect view, NOT parent header!)
    const backing = new Uint8Array(16);
    backing.set([0x4D, 0x5A], 0); // MZ at offset 0
    backing.set(enc('%PDF-1.7'), 4);
    const cleanSlice = backing.subarray(4);
    assert.equal(inspectFileBuffer(cleanSlice).isMalware, false, 'Zero-copy subarray must start at byteOffset');
  });

  await t.test('2. reminders.service.js: handles due alerts, skips demo, cleans dead tasks, and NEVER deletes on transient DB error', async () => {
    const pastIso = new Date(Date.now() - 60_000).toISOString();

    assert.deepEqual(await processDueReminders(null), { processed: 0 });

    // Regression: transient tasks query failure must NEVER wipe out pending reminders
    const dbTasksErr = createDbMock({
      reminders: [{ id: 'rem_1', task_id: 'tsk_1', user_id: 'usr_1', is_sent: false, remind_at: pastIso }],
      users: [{ id: 'usr_1', status: 'active', deleted_at: null }],
      tasks: [{ id: 'tsk_1', status: 'in_progress', deleted_at: null, project_id: 'prj_1' }]
    }, { failSelectTables: ['tasks'] });
    const resTasksErr = await processDueReminders(dbTasksErr);
    assert.equal(resTasksErr.processed, 0);
    assert.equal(dbTasksErr.tables.reminders.length, 1, 'REGRESSION: transient tasks query error deleted live reminder!');

    // Regression: transient users query failure must NEVER wipe out pending reminders
    const dbUsersErr = createDbMock({
      reminders: [{ id: 'rem_2', task_id: 'tsk_1', user_id: 'usr_1', is_sent: false, remind_at: pastIso }],
      users: [{ id: 'usr_1', status: 'active', deleted_at: null }],
      tasks: [{ id: 'tsk_1', status: 'in_progress', deleted_at: null, project_id: 'prj_1' }]
    }, { failSelectTables: ['users'] });
    const resUsersErr = await processDueReminders(dbUsersErr);
    assert.equal(resUsersErr.processed, 1, 'Valid task reminder still processes when users lookup fails transiently');
    assert.equal(dbUsersErr.tables.notifications.length, 1);
    assert.equal(dbUsersErr.tables.reminders[0].is_sent, true);

    // Normal cleanup of done/canceled/deleted tasks + demo skip
    const dbMixed = createDbMock({
      reminders: [
        { id: 'rem_demo', task_id: null, user_id: 'usr_demo', is_sent: false, remind_at: pastIso },
        { id: 'rem_done', task_id: 'tsk_done', user_id: 'usr_1', is_sent: false, remind_at: pastIso },
        { id: 'rem_live', task_id: 'tsk_live', user_id: 'usr_1', is_sent: false, remind_at: pastIso, note_ar: 'تذكير حي' }
      ],
      users: [{ id: 'usr_1', status: 'active', deleted_at: null }],
      tasks: [
        { id: 'tsk_done', status: 'done', deleted_at: null, project_id: 'prj_1' },
        { id: 'tsk_live', status: 'in_progress', deleted_at: null, project_id: 'prj_1' }
      ]
    });
    const resMixed = await processDueReminders(dbMixed);
    assert.equal(resMixed.processed, 1);
    assert.ok(dbMixed.tables.reminders.some(r => r.id === 'rem_demo' && r.is_sent === false), 'Demo reminder untouched');
    assert.ok(!dbMixed.tables.reminders.some(r => r.id === 'rem_done'), 'Completed task reminder cleaned up');
    assert.ok(dbMixed.tables.reminders.some(r => r.id === 'rem_live' && r.is_sent === true), 'Live reminder marked sent');
  });

  await t.test('3. roles.routes.js: blocks CWE-269 escalation on admin/owner/superadmin, protects built-in roles, and supports custom CRUD', async () => {
    const seedRoles = () => ({
      roles: [
        { id: 'admin', name_ar: 'مشرف', permissions: ['*'], built_in: true },
        { id: 'owner', name_ar: 'مالك', permissions: ['*'], built_in: true },
        { id: 'superadmin', name_ar: 'مشرف أعلى', permissions: ['*'], built_in: true },
        { id: 'delegated_mgr', name_ar: 'مدير أدوار', permissions: ['manage_roles', 'view_reports'], built_in: false },
        { id: 'custom_busy', name_ar: 'دور مستخدم', permissions: ['view_reports'], built_in: false }
      ],
      users: [{ id: 'usr_busy', role_id: 'custom_busy', status: 'active' }]
    });

    // Demo rejected
    invalidatePermRolesCache();
    invalidateCoreRolesCache();
    const demoApp = mountApp(rolesApp, '/api/roles', { isDemo: true, db: createDbMock(seedRoles()) });
    assert.equal((await demoApp.request('http://localhost/api/roles', { method: 'POST', body: JSON.stringify({ nameAr: 'X' }) })).status, 403);

    // Non-admin with manage_roles privilege escalation checks
    const db = createDbMock(seedRoles());
    invalidatePermRolesCache();
    invalidateCoreRolesCache();
    const mgrApp = mountApp(rolesApp, '/api/roles', { userId: 'usr_mgr', roleId: 'delegated_mgr', db });

    // Cannot grant wildcard '*'
    assert.equal((await mgrApp.request('http://localhost/api/roles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'Evil', permissions: ['*'] })
    })).status, 403);

    // Cannot grant permission caller lacks
    assert.equal((await mgrApp.request('http://localhost/api/roles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'Sneaky', permissions: ['delete_projects'] })
    })).status, 403);

    // Cannot modify own role
    assert.equal((await mgrApp.request('http://localhost/api/roles/delegated_mgr', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'Self' })
    })).status, 403);

    // REGRESSION: Cannot modify admin, owner, OR superadmin
    for (const protectedId of ['admin', 'owner', 'superadmin']) {
      const r = await mgrApp.request(`http://localhost/api/roles/${protectedId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ permissions: [] })
      });
      assert.equal(r.status, 403, `CWE-269: delegated_mgr modified protected role "${protectedId}"`);
    }

    // Admin lifecycle checks
    const adminApp = mountApp(rolesApp, '/api/roles', { userId: 'usr_admin', roleId: 'admin', db });
    assert.equal((await adminApp.request('http://localhost/api/roles/admin', { method: 'DELETE' })).status, 400);
    assert.equal((await adminApp.request('http://localhost/api/roles/custom_busy', { method: 'DELETE' })).status, 400);

    const createRes = await adminApp.request('http://localhost/api/roles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'مهندس تصميم', permissions: ['view_reports'] })
    });
    assert.equal(createRes.status, 200);
    const createdId = (await createRes.json()).role.id;

    const patchRes = await adminApp.request(`http://localhost/api/roles/${createdId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameEn: 'Design Engineer' })
    });
    assert.equal(patchRes.status, 200);

    const delRes = await adminApp.request(`http://localhost/api/roles/${createdId}`, { method: 'DELETE' });
    assert.equal(delRes.status, 200);
  });

  await t.test('4. templates.routes.js: code reservation, gap-fill, RBAC, clamping, and soft-delete lifecycle', async () => {
    assert.equal(isTemplateCodeReserved([{ id: 't1', code: '01' }], '1'), true);
    assert.equal(isTemplateCodeReserved([{ id: 't1', code: '01' }], '1', 't1'), false);
    assert.equal(getLowestAvailableTemplateCode([{ code: '01' }, { code: '03' }]), '02');

    invalidatePermRolesCache();
    invalidateTemplatesCache();
    const db = createDbMock({
      roles: [{ id: 'member', permissions: [] }, { id: 'admin', permissions: ['*'] }],
      templates: [{ id: 'tpl_old', code: '01', name_ar: 'قديم', deleted_at: '2026-01-01T00:00:00Z' }]
    });

    const memberApp = mountApp(templatesApp, '/api/templates', { userId: 'usr_m', roleId: 'member', db });
    assert.equal((await memberApp.request('http://localhost/api/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'قالب غير مصرح' })
    })).status, 403);

    const adminApp = mountApp(templatesApp, '/api/templates', { userId: 'usr_admin', roleId: 'admin', db });
    // Rejects colliding with soft-deleted template code
    assert.equal((await adminApp.request('http://localhost/api/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'مكرر', code: '1' })
    })).status, 400);

    // Auto-assigns lowest unused code ('02') and clamps weight/duration
    const createRes = await adminApp.request('http://localhost/api/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nameAr: 'مخطط إنشائي', defaultWeight: 999, defaultDuration: 9999 })
    });
    assert.equal(createRes.status, 201);
    const created = (await createRes.json()).template;
    assert.equal(created.code, '02');
    assert.equal(created.defaultWeight, 100);
    assert.equal(created.defaultDuration, 365);

    // Soft-delete then second delete returns 404
    assert.equal((await adminApp.request(`http://localhost/api/templates/${created.id}`, { method: 'DELETE' })).status, 200);
    assert.equal((await adminApp.request(`http://localhost/api/templates/${created.id}`, { method: 'DELETE' })).status, 404);
  });

  await t.test('5. vault.service.js: fail-closed env checks, Drive backup pairing & cache, GitHub dispatch errors', async () => {
    await assert.rejects(() => fetchVaultBackups({}, true), /GDRIVE_ROOT_FOLDER_ID/);
    await assert.rejects(() => triggerDisasterBackup({}), /GITHUB_PERSONAL_ACCESS_TOKEN/);
    await assert.rejects(() => triggerDisasterRecovery({}, {}), /GITHUB_PERSONAL_ACCESS_TOKEN/);
    assert.equal((await getVaultWorkflowRuns({})).ok, false);

    const origFetch = globalThis.fetch;
    let driveCalls = 0;
    try {
      globalThis.fetch = async (url) => {
        const u = String(url);
        if (u.includes('oauth2.googleapis.com/token')) {
          return new Response(JSON.stringify({ access_token: 'tok_mock' }), { status: 200 });
        }
        if (u.includes('googleapis.com/drive/v3/files')) {
          driveCalls++;
          return new Response(JSON.stringify({
            files: [
              { id: 'f1', name: 'b1.sql.gz.enc', size: 2048, createdTime: '2026-12-01T00:00:00Z' },
              { id: 'f1s', name: 'b1.sql.gz.enc.sha256', size: 64, createdTime: '2026-12-01T00:00:00Z' },
              { id: 'f2', name: 'ignore.txt', size: 10, createdTime: '2026-12-01T00:00:00Z' }
            ]
          }), { status: 200 });
        }
        if (u.includes('/dispatches')) {
          return new Response('Forbidden', { status: 403 });
        }
        if (u.includes('/actions/runs')) {
          return new Response(JSON.stringify({ workflow_runs: [{ id: 9, name: 'Backup', status: 'completed', conclusion: 'success' }] }), { status: 200 });
        }
        return new Response('not found', { status: 404 });
      };

      const env = {
        GDRIVE_ROOT_FOLDER_ID: 'folder_123?usp=sharing',
        GDRIVE_CLIENT_ID: 'cid',
        GDRIVE_CLIENT_SECRET: 'csec',
        GDRIVE_REFRESH_TOKEN: 'rtok',
        GITHUB_PERSONAL_ACCESS_TOKEN: 'gh_tok'
      };
      const first = await fetchVaultBackups(env, true);
      assert.equal(first.total, 1);
      assert.equal(first.backups[0].hasSha256Checksum, true);
      assert.equal(first.backups[0].shaFileId, 'f1s');
      assert.equal(first.backups[0].sizeFormatted, '2.00 KB');

      await fetchVaultBackups(env, false);
      assert.equal(driveCalls, 1, 'Cached response must avoid extra Drive API calls');

      await assert.rejects(() => triggerDisasterBackup(env), /HTTP 403/);
      await assert.rejects(() => triggerDisasterRecovery(env, { backupFilename: 'b1.sql.gz.enc' }), /HTTP 403/);

      const runs = await getVaultWorkflowRuns(env);
      assert.equal(runs.ok, true);
      assert.equal(runs.runs[0].conclusion, 'success');
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('6. validator.js: strips nested script & javascript: payloads and blocks prototype pollution', () => {
    assert.equal(sanitizeString('<scr<script></script>ipt>alert(1)</script>ok'), 'ok');
    assert.ok(!sanitizeString('<scr<script>ipt>alert(1)</script>ok').toLowerCase().includes('<script'));
    assert.equal(sanitizeString('javajavascript:script:alert(1)'), 'alert(1)', 'REGRESSION: nested javascript: bypass!');

    const raw = JSON.parse('{"name":"  <b>Hi</b>  ","__proto__":{"polluted":true},"nested":{"constructor":{"x":1},"arr":["javascript:x",{"prototype":"bad","ok":1}]}}');
    const clean = sanitizeObject(raw);
    assert.equal(({}).polluted, undefined);
    assert.equal(Object.prototype.hasOwnProperty.call(clean, '__proto__'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(clean.nested, 'constructor'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(clean.nested.arr[1], 'prototype'), false);
    assert.equal(clean.nested.arr[0], 'x');

    assert.equal(isValidId('tsk_1234', 'tsk_'), true);
    assert.equal(isValidId('../etc', ''), false);
    assert.equal(isValidId('prj_1234', 'tsk_'), false);
    assert.equal(validateLength(' ab ', 2, 4), true);
    assert.equal(validateLength(' a ', 2, 4), false);
    assert.equal(validateEnum('high', ['low', 'high'], 'low'), 'high');
    assert.equal(validateEnum('evil', ['low', 'high'], 'low'), 'low');
    assert.equal(isValidEmail('eng@darc-design.bond'), true);
    assert.equal(isValidEmail('not-an-email'), false);
  });
});
