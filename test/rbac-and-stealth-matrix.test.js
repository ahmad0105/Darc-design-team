import test from 'node:test';
import assert from 'node:assert/strict';
import { sign } from 'hono/jwt';
import worker from '../darc-cloud-backend/src/index.js';
import { HOST_SESSION_COOKIE_NAME } from '../darc-cloud-backend/src/core/cookie.js';
import { invalidateUsersCache, invalidateRolesCache, invalidateBootstrapCache } from '../darc-cloud-backend/src/core/cache.js';

const JWT_SECRET = 'matrix-test-secret-0123456789abcdef-strong';
const ORIGIN = 'https://panel.darc-design.bond';
const BASE_URL = 'https://api.darc-design.bond';
const NOW_ISO = new Date().toISOString();
const OLD_ISO = new Date(Date.now() - 10_000).toISOString();

const STEALTH_MARKERS = [
  'usr_ahmad',
  'ahmad.dev@darc-design.bond',
  'SECRET_AHMAD_COMMENT',
  'SECRET_AHMAD_AUDIT',
  'SECRET_AHMAD_NOTIF'
];

function createMatrixSupabase(initial = {}) {
  const tables = {};
  for (const [k, v] of Object.entries(initial)) {
    tables[k] = v.map(r => ({ ...r }));
  }
  const ensureTable = (name) => {
    if (!tables[name]) tables[name] = [];
    return tables[name];
  };

  const applyFilter = (rows, op, col, val) => {
    if (op === 'eq') return rows.filter(r => r[col] === val);
    if (op === 'neq') return rows.filter(r => r[col] !== val);
    if (op === 'in') return rows.filter(r => Array.isArray(val) && val.includes(r[col]));
    if (op === 'is') {
      if (val === null) return rows.filter(r => r[col] === null || r[col] === undefined);
      return rows.filter(r => r[col] === val);
    }
    if (op === 'not') {
      const [subOp, subVal] = val;
      if (subOp === 'is' && subVal === null) return rows.filter(r => r[col] !== null && r[col] !== undefined);
      if (subOp === 'eq') return rows.filter(r => r[col] !== subVal);
      if (subOp === 'in') {
        const list = String(subVal).replace(/[()"]/g, '').split(',').map(s => s.trim());
        return rows.filter(r => !list.includes(String(r[col])));
      }
      return rows;
    }
    if (op === 'gt') return rows.filter(r => r[col] > val);
    if (op === 'gte') return rows.filter(r => r[col] >= val);
    if (op === 'lt') return rows.filter(r => r[col] < val);
    if (op === 'lte') return rows.filter(r => r[col] <= val);
    if (op === 'ilike') {
      const needle = String(val).replace(/%/g, '').toLowerCase();
      return rows.filter(r => String(r[col] || '').toLowerCase().includes(needle));
    }
    if (op === 'or') {
      const parts = String(val).split(',');
      return rows.filter(r => parts.some(part => {
        const m = part.trim().match(/^([a-zA-Z0-9_]+)\.(eq|is|neq|ilike|gt|gte|lt|lte)\.(.+)$/);
        if (!m) return false;
        const [, c, o, rawV] = m;
        const parsed = rawV === 'null' ? null : rawV === 'true' ? true : rawV === 'false' ? false : rawV;
        return applyFilter([r], o, c, parsed).length > 0;
      }));
    }
    return rows;
  };

  const from = (table) => {
    const state = {
      mode: 'select',
      payload: null,
      filters: [],
      orderBy: null,
      limitCount: null,
      rangeBounds: null,
      singleMode: null,
      wantCount: false
    };

    const run = async () => {
      const rows = ensureTable(table);
      let filtered = [...rows];
      for (const f of state.filters) {
        filtered = applyFilter(filtered, f.op, f.col, f.val);
      }

      if (state.orderBy) {
        const { col, ascending } = state.orderBy;
        filtered.sort((a, b) => {
          const av = a[col] ?? '';
          const bv = b[col] ?? '';
          if (av < bv) return ascending ? -1 : 1;
          if (av > bv) return ascending ? 1 : -1;
          return 0;
        });
      }

      const totalCount = filtered.length;
      if (state.rangeBounds) {
        filtered = filtered.slice(state.rangeBounds[0], state.rangeBounds[1] + 1);
      } else if (state.limitCount !== null) {
        filtered = filtered.slice(0, state.limitCount);
      }

      if (state.mode === 'select') {
        const cloned = filtered.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle') return { data: cloned[0] || null, error: null, count: totalCount };
        if (state.singleMode === 'single') {
          if (!cloned[0]) return { data: null, error: { code: 'PGRST116', message: 'Not found' }, count: 0 };
          return { data: cloned[0], error: null, count: totalCount };
        }
        return { data: cloned, error: null, count: totalCount };
      }

      if (state.mode === 'insert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const inserted = list.map((item, idx) => {
          const rec = { id: item.id || `${table}_${rows.length + idx + 1}`, created_at: item.created_at || NOW_ISO, updated_at: item.updated_at || NOW_ISO, ...item };
          rows.push(rec);
          return { ...rec };
        });
        if (state.singleMode === 'single' || state.singleMode === 'maybeSingle') {
          return { data: inserted[0] || null, error: null };
        }
        return { data: inserted, error: null };
      }

      if (state.mode === 'upsert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = list.map((item) => {
          const idx = rows.findIndex(r => r.id && r.id === item.id);
          if (idx >= 0) {
            rows[idx] = { ...rows[idx], ...item };
            return { ...rows[idx] };
          }
          const rec = { created_at: NOW_ISO, updated_at: NOW_ISO, ...item };
          rows.push(rec);
          return { ...rec };
        });
        if (state.singleMode) return { data: out[0] || null, error: null };
        return { data: out, error: null };
      }

      if (state.mode === 'update') {
        filtered.forEach(r => Object.assign(r, state.payload));
        const cloned = filtered.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle') return { data: cloned[0] || null, error: null };
        if (state.singleMode === 'single') {
          if (!cloned[0]) return { data: null, error: { code: 'PGRST116', message: 'Not found' } };
          return { data: cloned[0], error: null };
        }
        return { data: cloned, error: null };
      }

      if (state.mode === 'delete') {
        const idSet = new Set(filtered);
        tables[table] = rows.filter(r => !idSet.has(r));
        return { data: filtered.map(r => ({ ...r })), error: null };
      }

      return { data: [], error: null };
    };

    const builder = {
      select(_cols, opts) {
        if (opts && opts.count) state.wantCount = true;
        return builder;
      },
      insert(payload) { state.mode = 'insert'; state.payload = payload; return builder; },
      upsert(payload) { state.mode = 'upsert'; state.payload = payload; return builder; },
      update(payload) { state.mode = 'update'; state.payload = payload; return builder; },
      delete() { state.mode = 'delete'; return builder; },
      eq(col, val) { state.filters.push({ op: 'eq', col, val }); return builder; },
      neq(col, val) { state.filters.push({ op: 'neq', col, val }); return builder; },
      in(col, val) { state.filters.push({ op: 'in', col, val }); return builder; },
      is(col, val) { state.filters.push({ op: 'is', col, val }); return builder; },
      not(col, op, val) { state.filters.push({ op: 'not', col, val: [op, val] }); return builder; },
      gt(col, val) { state.filters.push({ op: 'gt', col, val }); return builder; },
      gte(col, val) { state.filters.push({ op: 'gte', col, val }); return builder; },
      lt(col, val) { state.filters.push({ op: 'lt', col, val }); return builder; },
      lte(col, val) { state.filters.push({ op: 'lte', col, val }); return builder; },
      ilike(col, val) { state.filters.push({ op: 'ilike', col, val }); return builder; },
      or(expr) { state.filters.push({ op: 'or', col: '', val: expr }); return builder; },
      order(col, opts) { state.orderBy = { col, ascending: opts?.ascending !== false }; return builder; },
      limit(n) { state.limitCount = n; return builder; },
      range(fromIdx, toIdx) { state.rangeBounds = [fromIdx, toIdx]; return builder; },
      single() { state.singleMode = 'single'; return run(); },
      maybeSingle() { state.singleMode = 'maybeSingle'; return run(); },
      then(resolve, reject) { return run().then(resolve, reject); },
      catch(reject) { return run().catch(reject); }
    };
    return builder;
  };

  return { tables, from };
}

function seedData() {
  return {
    roles: [
      { id: 'admin', name: 'Admin', name_en: 'Admin', permissions: ['all'] },
      { id: 'manager', name: 'Manager', name_en: 'Manager', permissions: ['view_reports'] },
      { id: 'member', name: 'Member', name_en: 'Member', permissions: [] }
    ],
    users: [
      { id: 'usr_admin', name: 'Admin User', name_en: 'Admin User', email: 'admin@darc-design.bond', role_id: 'admin', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'usr_ahmad', name: 'Ahmad Dev', name_en: 'Ahmad Dev', email: 'ahmad.dev@darc-design.bond', role_id: 'superadmin', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'usr_mgr', name: 'Manager A', name_en: 'Manager A', email: 'mgr@darc-design.bond', role_id: 'manager', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'usr_member_a', name: 'Member A', name_en: 'Member A', email: 'mema@darc-design.bond', role_id: 'member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'usr_member_b', name: 'Member B', name_en: 'Member B', email: 'memb@darc-design.bond', role_id: 'member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null }
    ],
    projects: [
      { id: 'proj_a', name: 'Project A', name_en: 'Project A', code: 'PRJ-A', status: 'active', manager_id: 'usr_mgr', created_by: 'usr_admin', members: ['usr_mgr', 'usr_member_a'], custom_fields: {}, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'proj_b', name: 'Project B', name_en: 'Project B', code: 'PRJ-B', status: 'active', manager_id: 'usr_member_b', created_by: 'usr_admin', members: ['usr_member_b'], custom_fields: {}, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null }
    ],
    project_members: [
      { id: 'pm_1', project_id: 'proj_a', user_id: 'usr_mgr' },
      { id: 'pm_2', project_id: 'proj_a', user_id: 'usr_member_a' },
      { id: 'pm_3', project_id: 'proj_b', user_id: 'usr_member_b' }
    ],
    tasks: [
      { id: 'task_a1', project_id: 'proj_a', title: 'Task A1', title_en: 'Task A1', status: 'in_progress', priority: 'high', progress: 40, sort_order: 1000, assignee_id: 'usr_ahmad', created_by: 'usr_admin', custom_fields: { sortOrder: 1000, additionalAssignees: ['usr_ahmad'] }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'task_b1', project_id: 'proj_b', title: 'Task B1', title_en: 'Task B1', status: 'not_started', priority: 'medium', progress: 0, sort_order: 1000, assignee_id: 'usr_member_b', created_by: 'usr_admin', custom_fields: { sortOrder: 1000 }, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'task_trash_1', project_id: 'proj_a', title: 'Deleted Task', title_en: 'Deleted Task', status: 'not_started', priority: 'low', progress: 0, sort_order: 2000, assignee_id: 'usr_ahmad', created_by: 'usr_ahmad', custom_fields: {}, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: NOW_ISO }
    ],
    comments: [
      { id: 'cmt_ahmad', task_id: 'task_a1', author_id: 'usr_ahmad', user_id: 'usr_ahmad', content: 'SECRET_AHMAD_COMMENT', created_at: NOW_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'cmt_member_a', task_id: 'task_a1', author_id: 'usr_member_a', user_id: 'usr_member_a', content: 'Public team note', created_at: NOW_ISO, updated_at: NOW_ISO, deleted_at: null }
    ],
    documents: [
      { id: 'doc_a1', project_id: 'proj_a', task_id: 'task_a1', name: 'Blueprint A1', original_name: 'a1.pdf', mime_type: 'application/pdf', size_bytes: 1024, uploaded_by: 'usr_ahmad', drive_file_id: 'drv_a1', status: 'active', custom_fields: {}, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null },
      { id: 'doc_b1', project_id: 'proj_b', task_id: 'task_b1', name: 'Blueprint B1', original_name: 'b1.pdf', mime_type: 'application/pdf', size_bytes: 1024, uploaded_by: 'usr_member_b', drive_file_id: 'drv_b1', status: 'active', custom_fields: {}, created_at: OLD_ISO, updated_at: NOW_ISO, deleted_at: null }
    ],
    audit_logs: [
      { id: 'aud_ahmad', user_id: 'usr_ahmad', action: 'SECRET_AHMAD_AUDIT', entity_type: 'task', entity_id: 'task_a1', details: { note: 'SECRET_AHMAD_AUDIT' }, created_at: NOW_ISO },
      { id: 'aud_member_a', user_id: 'usr_member_a', action: 'task_updated', entity_type: 'task', entity_id: 'task_a1', details: { note: 'normal update' }, created_at: NOW_ISO }
    ],
    notifications: [
      { id: 'ntf_ahmad', user_id: 'usr_ahmad', title: 'SECRET_AHMAD_NOTIF', message: 'SECRET_AHMAD_NOTIF', is_read: false, created_at: NOW_ISO },
      { id: 'ntf_a', user_id: 'usr_member_a', title: 'Normal Notif', message: 'Task assigned', is_read: false, created_at: NOW_ISO }
    ],
    reminders: [
      { id: 'rem_a', task_id: 'task_a1', user_id: 'usr_member_a', remind_at: new Date(Date.now() + 86400_000).toISOString(), is_sent: false, created_at: NOW_ISO },
      { id: 'rem_b', task_id: 'task_b1', user_id: 'usr_member_b', remind_at: new Date(Date.now() + 86400_000).toISOString(), is_sent: false, created_at: NOW_ISO }
    ],
    task_templates: [
      { id: 'tpl_1', name: 'Template 1', name_en: 'Template 1', created_by: 'usr_admin', created_at: OLD_ISO, updated_at: NOW_ISO }
    ],
    company: [
      { id: 'darc_company', name: 'DARC Design Team', name_en: 'DARC Design Team', settings: {} }
    ]
  };
}

async function makeCookie(userId, roleId, extra = {}) {
  const now = Math.floor(Date.now() / 1000);
  const token = await sign({
    userId,
    roleId,
    v: 1,
    jti: `jti_${userId}_${Math.random().toString(36).slice(2, 8)}`,
    sid: `sid_${userId}`,
    iat: now,
    exp: now + 3600,
    ...extra
  }, JWT_SECRET);
  return `${HOST_SESSION_COOKIE_NAME}=${token}`;
}

async function callApi(env, method, path, { cookie = null, body = undefined } = {}) {
  const headers = { Origin: ORIGIN };
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await worker.fetch(
    new Request(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    }),
    env
  );
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch (_) {}
  return { status: res.status, text, json };
}

test('--- RBAC, IDOR, Demo Isolation & Stealth Account Matrix ---', async (t) => {
  invalidateUsersCache();
  invalidateRolesCache();
  invalidateBootstrapCache();
  const db = createMatrixSupabase(seedData());
  const env = {
    ENVIRONMENT: 'production',
    JWT_SECRET,
    SUPABASE_JWT_SECRET: 'supabase-rt-secret-0123456789abcdef-strong',
    SUPABASE_URL: 'https://mock.supabase.local',
    SUPABASE_SERVICE_ROLE_KEY: 'mock-service-key',
    _db: db
  };

  const cookies = {
    admin: await makeCookie('usr_admin', 'admin'),
    ahmad: await makeCookie('usr_ahmad', 'superadmin'),
    mgr: await makeCookie('usr_mgr', 'manager'),
    memberA: await makeCookie('usr_member_a', 'member'),
    memberB: await makeCookie('usr_member_b', 'member'),
    demo: await makeCookie('usr_demo', 'demo', { isDemo: true })
  };

  await t.test('1. Unauthenticated Matrix: protected routes strictly reject with 401', async () => {
    const protectedEndpoints = [
      ['GET', '/api/bootstrap'],
      ['GET', '/api/sync/delta?since=' + (Date.now() - 5000)],
      ['GET', '/api/users'],
      ['GET', '/api/projects'],
      ['POST', '/api/projects', { name: 'X' }],
      ['GET', '/api/tasks'],
      ['GET', '/api/tasks/task_a1'],
      ['GET', '/api/tasks/task_a1/comments'],
      ['POST', '/api/tasks', { projectId: 'proj_a', title: 'X' }],
      ['GET', '/api/documents'],
      ['GET', '/api/documents/doc_a1'],
      ['GET', '/api/audit'],
      ['GET', '/api/notifications'],
      ['GET', '/api/reminders'],
      ['GET', '/api/templates'],
      ['GET', '/api/trash'],
      ['DELETE', '/api/trash/empty'],
      ['POST', '/api/trash/cleanup'],
      ['GET', '/api/vault/backups'],
      ['POST', '/api/vault/backup-now'],
      ['GET', '/api/whatsapp/config'],
      ['GET', '/api/telemetry/analytics'],
      ['GET', '/api/telemetry/incidents'],
      ['PATCH', '/api/company', { name: 'X' }],
      ['POST', '/api/roles', { name: 'X' }],
      ['GET', '/api/auth/devices'],
      ['GET', '/api/auth/realtime-token']
    ];

    for (const [method, path, body] of protectedEndpoints) {
      const r = await callApi(env, method, path, { body });
      assert.equal(r.status, 401, `Expected 401 for unauthenticated ${method} ${path}, got ${r.status}: ${r.text.slice(0, 120)}`);
    }
  });

  await t.test('2. Privilege Escalation Matrix: member cannot invoke admin-only endpoints', async () => {
    const adminOnly = [
      ['GET', '/api/vault/backups'],
      ['POST', '/api/vault/backup-now'],
      ['GET', '/api/whatsapp/config'],
      ['POST', '/api/whatsapp/config', { enabled: true }],
      ['POST', '/api/whatsapp/test', { phone: '+966500000000' }],
      ['GET', '/api/telemetry/analytics'],
      ['GET', '/api/telemetry/incidents'],
      ['POST', '/api/telemetry/test-email', {}],
      ['POST', '/api/telemetry/test-error', {}],
      ['POST', '/api/telemetry/test-anomaly', {}],
      ['POST', '/api/roles', { id: 'evil', name: 'Evil' }],
      ['PATCH', '/api/roles/member', { permissions: { all: true } }],
      ['DELETE', '/api/roles/member'],
      ['PATCH', '/api/company', { name: 'Hacked' }],
      ['POST', '/api/users', { email: 'evil@x.com', name: 'Evil', roleId: 'admin' }],
      ['PATCH', '/api/users/usr_member_b', { roleId: 'admin' }],
      ['POST', '/api/users/usr_member_b/deactivate'],
      ['DELETE', '/api/users/usr_member_b'],
      ['POST', '/api/users/usr_member_b/force-password', { newPassword: 'Password123!' }],
      ['POST', '/api/users/usr_member_b/invite'],
      ['POST', '/api/users/usr_member_b/impersonate'],
      ['DELETE', '/api/trash/empty'],
      ['POST', '/api/trash/cleanup'],
      ['POST', '/api/projects', { name: 'Unauth Proj' }],
      ['DELETE', '/api/projects/proj_a']
    ];

    const failures = [];
    for (const [method, path, body] of adminOnly) {
      const r = await callApi(env, method, path, { cookie: cookies.memberA, body });
      if (r.status !== 403) {
        failures.push(`member ${method} ${path} -> HTTP ${r.status}: ${r.text.slice(0, 120)}`);
      }
    }
    assert.deepEqual(failures, [], `RBAC ESCALATION FAILURES:\n  - ${failures.join('\n  - ')}`);
  });

  await t.test('3. Cross-Project IDOR Matrix: memberB cannot read or modify proj_a resources', async () => {
    const idorChecks = [
      ['GET', '/api/tasks/task_a1'],
      ['GET', '/api/tasks/task_a1/comments'],
      ['PATCH', '/api/tasks/task_a1', { title: 'Hijacked' }],
      ['DELETE', '/api/tasks/task_a1'],
      ['POST', '/api/tasks/task_a1/comments', { content: 'Injected' }],
      ['GET', '/api/documents/doc_a1'],
      ['PATCH', '/api/documents/doc_a1', { name: 'Hijacked' }],
      ['DELETE', '/api/documents/doc_a1']
    ];

    const idorFailures = [];
    for (const [method, path, body] of idorChecks) {
      const r = await callApi(env, method, path, { cookie: cookies.memberB, body });
      if (!(r.status === 403 || r.status === 404)) {
        idorFailures.push(`memberB ${method} ${path} -> HTTP ${r.status}: ${r.text.slice(0, 120)}`);
      }
      if (r.text.includes('Task A1') || r.text.includes('SECRET_AHMAD_COMMENT')) {
        idorFailures.push(`DATA LEAK on memberB ${method} ${path}`);
      }
    }
    assert.deepEqual(idorFailures, [], `IDOR FAILURES:\n  - ${idorFailures.join('\n  - ')}`);

    // List endpoints must scope out proj_a items for memberB
    const tasksList = await callApi(env, 'GET', '/api/tasks', { cookie: cookies.memberB });
    assert.equal(tasksList.status, 200);
    assert.ok(!tasksList.text.includes('task_a1'), 'GET /api/tasks leaked proj_a task to memberB');

    const docsList = await callApi(env, 'GET', '/api/documents', { cookie: cookies.memberB });
    assert.equal(docsList.status, 200);
    assert.ok(!docsList.text.includes('doc_a1'), 'GET /api/documents leaked proj_a doc to memberB');
  });

  await t.test('4. Stealth Account (usr_ahmad) Zero-Leak Matrix across admin & member views', async () => {
    const readEndpoints = [
      '/api/bootstrap',
      '/api/users',
      '/api/tasks',
      '/api/tasks/task_a1',
      '/api/tasks/task_a1/comments',
      '/api/documents',
      '/api/documents/doc_a1',
      '/api/audit',
      '/api/audit?userId=usr_ahmad',
      '/api/sync/delta?since=' + (Date.now() - 5000),
      '/api/trash'
    ];

    const leaks = [];
    for (const roleKey of ['admin', 'memberA']) {
      for (const path of readEndpoints) {
        const r = await callApi(env, 'GET', path, { cookie: cookies[roleKey] });
        assert.ok(r.status >= 200 && r.status < 500, `Unexpected ${r.status} for ${roleKey} GET ${path}: ${r.text.slice(0, 160)}`);
        for (const marker of STEALTH_MARKERS) {
          if (r.text.includes(marker)) {
            leaks.push(`${roleKey} GET ${path} exposed "${marker}" (HTTP ${r.status})`);
          }
        }
      }
    }
    assert.deepEqual(leaks, [], `STEALTH LEAKS FOUND:\n  - ${leaks.join('\n  - ')}`);

    // Positive control: usr_ahmad can see own comment & audit log
    const ahmadComments = await callApi(env, 'GET', '/api/tasks/task_a1/comments', { cookie: cookies.ahmad });
    assert.equal(ahmadComments.status, 200);
    assert.ok(ahmadComments.text.includes('SECRET_AHMAD_COMMENT'), 'usr_ahmad must still see own comment');
  });

  await t.test('5. Demo Isolation Matrix: demo cannot read prod data or hit live sync', async () => {
    const deltaRes = await callApi(env, 'GET', '/api/sync/delta?since=' + (Date.now() - 5000), { cookie: cookies.demo });
    assert.ok(deltaRes.status === 200 || deltaRes.status === 403, `Unexpected demo /api/sync/delta status: ${deltaRes.status}`);
    for (const prodMarker of ['mema@darc-design.bond', 'memb@darc-design.bond', 'Task A1', 'Blueprint A1', 'SECRET_AHMAD_COMMENT', 'SECRET_AHMAD_AUDIT']) {
      assert.ok(!deltaRes.text.includes(prodMarker), `DEMO LEAK on /api/sync/delta: exposed "${prodMarker}"`);
    }

    for (const path of ['/api/bootstrap', '/api/users', '/api/tasks', '/api/documents', '/api/audit']) {
      const r = await callApi(env, 'GET', path, { cookie: cookies.demo });
      assert.equal(r.status, 200, `Demo GET ${path} returned ${r.status}: ${r.text.slice(0, 120)}`);
      for (const prodMarker of ['mema@darc-design.bond', 'memb@darc-design.bond', 'Task A1', 'Blueprint A1', 'SECRET_AHMAD_COMMENT', 'SECRET_AHMAD_AUDIT']) {
        assert.ok(!r.text.includes(prodMarker), `DEMO LEAK! GET ${path} exposed prod marker "${prodMarker}"`);
      }
    }
  });
});
