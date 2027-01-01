import test from 'node:test';
import assert from 'node:assert/strict';
import { Hono } from '../darc-cloud-backend/node_modules/hono/dist/index.js';
import trashApp, { purgeExpiredTrash } from '../darc-cloud-backend/src/features/trash/trash.routes.js';
import restoreApp from '../darc-cloud-backend/src/features/trash/restore.routes.js';
import companyApp from '../darc-cloud-backend/src/features/company/company.routes.js';
import tasksApp from '../darc-cloud-backend/src/features/tasks/tasks.routes.js';
import remindersApp from '../darc-cloud-backend/src/features/reminders/reminders.routes.js';
import { getIncidentsPerUser, resolveIncident } from '../darc-cloud-backend/src/features/telemetry/telemetry.service.js';

function createInMemorySupabase(initial = {}) {
  const tables = {
    projects: (initial.projects || []).map(r => ({ ...r })),
    tasks: (initial.tasks || []).map(r => ({ ...r })),
    documents: (initial.documents || []).map(r => ({ ...r })),
    comments: (initial.comments || []).map(r => ({ ...r })),
    reminders: (initial.reminders || []).map(r => ({ ...r })),
    notifications: (initial.notifications || []).map(r => ({ ...r })),
    task_history: (initial.task_history || []).map(r => ({ ...r })),
    audit_logs: (initial.audit_logs || []).map(r => ({ ...r })),
    roles: (initial.roles || []).map(r => ({ ...r })),
    users: (initial.users || []).map(r => ({ ...r })),
    project_members: (initial.project_members || []).map(r => ({ ...r })),
    company: (initial.company || []).map(r => ({ ...r }))
  };
  const ops = [];
  const failTables = new Set(initial.failTables || []);

  const from = (table) => {
    const state = {
      mode: 'select',
      payload: null,
      filters: [],
      singleMode: null
    };

    const matches = (row) => state.filters.every((fn) => fn(row));

    const execute = async () => {
      if (failTables.has(table) && (state.mode === 'upsert' || state.mode === 'update' || state.mode === 'delete')) {
        return { data: null, error: { message: `Forced ${table} failure` } };
      }
      const rows = tables[table] || [];
      if (state.mode === 'select') {
        const res = rows.filter(matches).map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle' || state.singleMode === 'single') {
          return { data: res[0] || null, error: null };
        }
        return { data: res, error: null };
      }
      if (state.mode === 'insert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const inserted = list.map((item, i) => {
          const rec = { id: item.id || `${table}_${rows.length + i + 1}`, ...item };
          rows.push(rec);
          return { ...rec };
        });
        ops.push({ table, mode: 'insert', count: inserted.length });
        if (state.singleMode === 'single' || state.singleMode === 'maybeSingle') {
          return { data: inserted[0] || null, error: null };
        }
        return { data: inserted, error: null };
      }
      if (state.mode === 'upsert') {
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = list.map(item => {
          const idx = rows.findIndex(r => r.id === item.id);
          if (idx >= 0) {
            rows[idx] = { ...rows[idx], ...item };
            return { ...rows[idx] };
          }
          rows.push({ ...item });
          return { ...item };
        });
        ops.push({ table, mode: 'upsert', count: out.length });
        return { data: state.singleMode ? out[0] : out, error: null };
      }
      if (state.mode === 'update') {
        const matched = rows.filter(matches);
        matched.forEach(r => Object.assign(r, state.payload));
        ops.push({ table, mode: 'update', payload: state.payload, count: matched.length, filterCount: state.filters.length });
        const cloned = matched.map(r => ({ ...r }));
        if (state.singleMode === 'maybeSingle' || state.singleMode === 'single') {
          return { data: cloned[0] || null, error: null };
        }
        return { data: cloned, error: null };
      }
      if (state.mode === 'delete') {
        const kept = [];
        const removed = [];
        for (const r of rows) {
          if (matches(r)) removed.push(r);
          else kept.push(r);
        }
        tables[table] = kept;
        ops.push({ table, mode: 'delete', count: removed.length });
        return { data: removed, error: null };
      }
      return { data: [], error: null };
    };

    const builder = {
      select() { return builder; },
      insert(p) { state.mode = 'insert'; state.payload = p; return builder; },
      upsert(p) { state.mode = 'upsert'; state.payload = p; return builder; },
      update(p) { state.mode = 'update'; state.payload = p; return builder; },
      delete() { state.mode = 'delete'; return builder; },
      eq(col, val) { state.filters.push(r => r[col] === val); return builder; },
      neq(col, val) { state.filters.push(r => r[col] !== val); return builder; },
      in(col, vals) { state.filters.push(r => Array.isArray(vals) && vals.includes(r[col])); return builder; },
      is(col, val) { state.filters.push(r => val === null ? (r[col] === null || r[col] === undefined) : r[col] === val); return builder; },
      not(col, op, val) {
        if (op === 'is' && val === null) state.filters.push(r => r[col] !== null && r[col] !== undefined);
        return builder;
      },
      gte(col, val) { state.filters.push(r => r[col] != null && String(r[col]) >= String(val)); return builder; },
      lt(col, val) { state.filters.push(r => r[col] != null && String(r[col]) < String(val)); return builder; },
      order() { return builder; },
      limit() { return builder; },
      maybeSingle() { state.singleMode = 'maybeSingle'; return execute(); },
      single() { state.singleMode = 'single'; return execute(); },
      then(resolve, reject) { return execute().then(resolve, reject); }
    };
    return builder;
  };

  return {
    from,
    rpc: async () => ({ data: null, error: { message: 'rpc unavailable' } }),
    _tables: tables,
    _ops: ops
  };
}

function mount(routePath, subApp, { userId = 'usr_admin', roleId = 'admin', db }) {
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', userId);
    c.set('roleId', roleId);
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db, GDRIVE_CLIENT_ID: 'cid', GDRIVE_CLIENT_SECRET: 'csec', GDRIVE_REFRESH_TOKEN: 'rtok' };
    await next();
  });
  app.route(routePath, subApp);
  return app;
}

test('Runtime #1 & #2 & #8: trash.routes.js returns 502 with actual counts when Drive purge fails, aborts expired DB purge, and checks manage_trash on /cleanup', async () => {
  const oldIso = new Date(Date.now() - 40 * 86400 * 1000).toISOString();
  const db = createInMemorySupabase({
    tasks: [{ id: 'tsk_del_1', project_id: 'prj_1', deleted_at: oldIso }],
    documents: [{ id: 'doc_fail_1', task_id: 'tsk_del_1', project_id: 'prj_1', drive_file_id: 'drv_fail_123456', disk_filename: 'https://drive.google.com/file/d/drv_fail_123456/view', deleted_at: oldIso }],
    roles: [{ id: 'trash_mgr', permissions: ['manage_trash'] }, { id: 'viewer', permissions: ['view_projects'] }]
  });

  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes('oauth2.googleapis.com/token')) {
      return new Response(JSON.stringify({ access_token: 'mock_tok', expires_in: 3600 }), { status: 200 });
    }
    if (String(url).includes('googleapis.com/drive/v3/files/drv_fail_123456')) {
      return new Response(JSON.stringify({ error: { message: 'Drive quota exceeded' } }), { status: 500 });
    }
    return origFetch(url);
  };

  try {
    // 1. Empty trash must return 502 with deletedTasksCount: 0 (not fake 200!)
    const app = mount('/api/trash', trashApp, { db });
    const emptyRes = await app.request('http://localhost/api/trash/empty', { method: 'DELETE' });
    assert.equal(emptyRes.status, 502);
    const emptyJson = await emptyRes.json();
    assert.equal(emptyJson.deletedTasksCount, 0);
    assert.equal(emptyJson.deletedProjectsCount, 0);
    assert.ok(emptyJson.failedDriveCount >= 1);
    assert.equal(db._tables.tasks.length, 1, 'Task must remain in DB when its Drive file fails to delete');

    // 2. purgeExpiredTrash must abort DB task/project purge when Drive delete fails
    const purgeRes = await purgeExpiredTrash(db, { GDRIVE_CLIENT_ID: 'cid', GDRIVE_CLIENT_SECRET: 'csec', GDRIVE_REFRESH_TOKEN: 'rtok' }, 30);
    assert.equal(purgeRes.ok, false);
    assert.equal(purgeRes.deletedTasksCount, 0);
    assert.equal(db._tables.tasks.length, 1);

    // 3. POST /api/trash/cleanup denies viewer (403) and non-admin manage_trash (403); only global admin reaches purgeExpiredTrash
    const viewerApp = mount('/api/trash', trashApp, { userId: 'usr_v', roleId: 'viewer', db });
    const denied = await viewerApp.request('http://localhost/api/trash/cleanup', { method: 'POST', body: JSON.stringify({ days: 30 }) });
    assert.equal(denied.status, 403);

    const mgrApp = mount('/api/trash', trashApp, { userId: 'usr_tm', roleId: 'trash_mgr', db });
    const mgrDenied = await mgrApp.request('http://localhost/api/trash/cleanup', { method: 'POST', body: JSON.stringify({ days: 30 }) });
    assert.equal(mgrDenied.status, 403, 'Non-admin manage_trash must be denied /cleanup (global admin only)');

    const adminApp = mount('/api/trash', trashApp, { userId: 'usr_admin_test', roleId: 'admin', db });
    const allowedAttempt = await adminApp.request('http://localhost/api/trash/cleanup', { method: 'POST', body: JSON.stringify({ days: 30 }) });
    assert.equal(allowedAttempt.status, 500, 'Global admin passes RBAC and reaches purgeExpiredTrash failure');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Runtime #3: offline.js stops PATCH /api/tasks/:id compaction at PATCH /api/tasks/reorder barrier', async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear()
  };
  const { state } = await import('../public/src/core/state.js');
  state.data = { user: { id: 'usr_test_1', roleId: 'admin' }, isDemo: false, tasks: [] };
  const { enqueueOfflineMutation, getPendingMutations, clearPendingMutations } = await import('../public/src/core/offline.js');

  await clearPendingMutations();
  enqueueOfflineMutation({ path: '/api/tasks/tsk_1', method: 'PATCH', body: { titleAr: 'عنوان 1' } });
  enqueueOfflineMutation({ path: '/api/tasks/reorder', method: 'PATCH', body: { items: [{ id: 'tsk_1', status: 'done', sortOrder: 65536 }] } });
  enqueueOfflineMutation({ path: '/api/tasks/tsk_1', method: 'PATCH', body: { status: 'in_progress' } });

  const q = getPendingMutations();
  assert.equal(q.length, 3);
  assert.equal(q[0].body.titleAr, 'عنوان 1');
  assert.equal(q[0].body.status, undefined);
  assert.equal(q[1].path, '/api/tasks/reorder');
  assert.equal(q[2].body.status, 'in_progress');
});

test('Runtime #4 & #5: restore.routes.js aborts BEFORE mutating parent project/task on Drive untrash failure and restores preDeleteState on project & task restore', async () => {
  const deletedAt = new Date().toISOString();
  const db = createInMemorySupabase({
    projects: [{ id: 'prj_r1', manager_id: 'usr_admin', lifecycle: 'cancelled', deleted_at: deletedAt }],
    tasks: [{
      id: 'tsk_r1',
      project_id: 'prj_r1',
      status: 'canceled',
      progress: 0,
      deleted_at: deletedAt,
      custom_fields: { preDeleteState: { status: 'in_progress', progress: 50, completedAt: null } }
    }],
    documents: [{
      id: 'doc_r1',
      project_id: 'prj_r1',
      task_id: 'tsk_r1',
      status: 'review',
      drive_file_id: 'drv_untrash_999',
      disk_filename: 'https://drive.google.com/file/d/drv_untrash_999/view',
      deleted_at: deletedAt
    }]
  });

  const origFetch = globalThis.fetch;
  let untrashStatus = 500;
  globalThis.fetch = async (url) => {
    if (String(url).includes('oauth2.googleapis.com/token')) {
      return new Response(JSON.stringify({ access_token: 'mock_tok', expires_in: 3600 }), { status: 200 });
    }
    if (String(url).includes('googleapis.com/drive/v3/files/drv_untrash_999')) {
      return new Response(JSON.stringify({ id: 'drv_untrash_999', trashed: false }), { status: untrashStatus });
    }
    return origFetch(url);
  };

  try {
    const app = mount('/api/restore', restoreApp, { db });

    // 1. Untrash returns 500 -> restore must return 502 AND leave project, task, and doc untouched in trash
    const failRes = await app.request('http://localhost/api/restore/document/doc_r1', { method: 'POST' });
    assert.equal(failRes.status, 502);
    assert.ok(db._tables.projects[0].deleted_at, 'Parent project MUST stay deleted when Drive untrash fails');
    assert.ok(db._tables.tasks[0].deleted_at, 'Parent task MUST stay deleted when Drive untrash fails');
    assert.ok(db._tables.documents[0].deleted_at, 'Document MUST stay deleted when Drive untrash fails');

    // 2. Restore project directly -> task with preDeleteState MUST restore to in_progress / 50% (not canceled!)
    untrashStatus = 200;
    const projRes = await app.request('http://localhost/api/restore/project/prj_r1', { method: 'POST' });
    assert.equal(projRes.status, 200);
    assert.equal(db._tables.projects[0].deleted_at, null);
    assert.equal(db._tables.tasks[0].deleted_at, null);
    assert.equal(db._tables.tasks[0].status, 'in_progress');
    assert.equal(db._tables.tasks[0].progress, 50);
    assert.equal(db._tables.tasks[0].custom_fields.preDeleteState, undefined);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Runtime #6: GET /api/tasks/:id/comments hides usr_ahmad comments from non-ahmad users', async () => {
  const db = createInMemorySupabase({
    projects: [{ id: 'prj_c1', manager_id: 'usr_jihad', deleted_at: null }],
    tasks: [{ id: 'tsk_c1', project_id: 'prj_c1', deleted_at: null }],
    comments: [
      { id: 'cmt_1', task_id: 'tsk_c1', user_id: 'usr_ahmad', content: 'hidden', deleted_at: null },
      { id: 'cmt_2', task_id: 'tsk_c1', user_id: 'usr_jihad', content: 'visible', deleted_at: null }
    ]
  });

  const otherApp = mount('/api/tasks', tasksApp, { userId: 'usr_jihad', roleId: 'admin', db });
  const r1 = await otherApp.request('http://localhost/api/tasks/tsk_c1/comments');
  assert.equal(r1.status, 200);
  const j1 = await r1.json();
  assert.deepEqual(j1.comments.map(c => c.id), ['cmt_2']);

  const ahmadApp = mount('/api/tasks', tasksApp, { userId: 'usr_ahmad', roleId: 'admin', db });
  const r2 = await ahmadApp.request('http://localhost/api/tasks/tsk_c1/comments');
  assert.equal(r2.status, 200);
  const j2 = await r2.json();
  assert.deepEqual(j2.comments.map(c => c.id), ['cmt_1', 'cmt_2']);
});

test('Runtime #7, #10 & #11: company returns 500 on DB failure, telemetry survives malformed details JSON, and reminders update only non-deleted tasks', async () => {
  // #7 Company PATCH returns 500 on DB error (no fake 200 fallback)
  const failDb = createInMemorySupabase({
    company: [{ id: 'default', name_ar: 'DARC', name_en: 'DARC' }],
    failTables: ['company']
  });
  const compApp = mount('/api/company', companyApp, { db: failDb });
  const compRes = await compApp.request('http://localhost/api/company', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nameAr: 'DARC New' })
  });
  assert.equal(compRes.status, 500);
  const compJson = await compRes.json();
  assert.equal(compJson.ok, false);

  // #10 Telemetry survives corrupt JSON string in audit_logs.details
  const telDb = createInMemorySupabase({
    audit_logs: [
      { id: 'aud_bad', entity_type: 'incident', action: 'error_incident', entity_id: 'inc_bad_json', details: '{corrupt-json', created_at: new Date().toISOString() },
      { id: 'aud_good', entity_type: 'incident', action: 'error_incident', entity_id: 'inc_good_json', details: JSON.stringify({ errorType: 'TestErr', errorMessage: 'Valid', userId: 'usr_jihad', origin: 'backend_worker' }), created_at: new Date().toISOString() }
    ]
  });
  const diag = await getIncidentsPerUser(telDb, null, false, {});
  assert.ok(diag.incidents.some(i => i.id === 'inc_good_json'), 'Corrupt incident row must not abort loading valid incidents');
  const resolved = await resolveIncident(telDb, 'inc_bad_json', 'usr_admin', false);
  assert.equal(resolved.ok, true);

  // #11 Reminders delete ignores soft-deleted parent tasks when syncing custom_fields.reminders
  const remDb = createInMemorySupabase({
    reminders: [{ id: 'rem_1', user_id: 'usr_admin', created_by: 'usr_admin', task_id: 'tsk_deleted_rem', is_sent: false }],
    tasks: [{ id: 'tsk_deleted_rem', project_id: 'prj_1', deleted_at: new Date().toISOString(), custom_fields: { reminders: [{ id: 'rem_1' }] } }]
  });
  const remApp = mount('/api/reminders', remindersApp, { db: remDb });
  const delRes = await remApp.request('http://localhost/api/reminders/rem_1', { method: 'DELETE' });
  assert.equal(delRes.status, 200);
  assert.equal(remDb._tables.tasks[0].custom_fields.reminders.length, 1, 'Soft-deleted task custom_fields must not be mutated');
});
