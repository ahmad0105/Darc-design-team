import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from '../darc-cloud-backend/node_modules/hono/dist/index.js';
import syncApp from '../darc-cloud-backend/src/features/sync/sync.routes.js';
import authApp from '../darc-cloud-backend/src/features/auth/auth.routes.js';
import { generateBootstrapPayloadForUser } from '../darc-cloud-backend/src/features/bootstrap/bootstrap.route.js';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function mountSyncApp({ userId = null, roleId = null, isDemo = false } = {}) {
  const app = new Hono();
  app.use('*', async (c, next) => {
    if (userId) c.set('userId', userId);
    if (roleId) c.set('roleId', roleId);
    if (isDemo) c.set('isDemo', true);
    await next();
  });
  app.route('/api/sync', syncApp);
  return app;
}

test('Sync v3: GET /api/sync/delta rejects unauthenticated (401) and Demo (403) callers', async () => {
  const unauthApp = mountSyncApp();
  const r1 = await unauthApp.request('http://localhost/api/sync/delta?since=' + Date.now());
  assert.equal(r1.status, 401);
  assert.equal(r1.headers.get('cache-control'), 'no-store');

  const demoApp = mountSyncApp({ userId: 'usr_demo', roleId: 'admin', isDemo: true });
  const r2 = await demoApp.request('http://localhost/api/sync/delta?since=' + Date.now());
  assert.equal(r2.status, 403);
});

test('Sync v3: notifications delta queries strictly created_at/read_at and stale cursors fall back to fullSyncRequired (runtime)', async () => {
  const orFilters = [];
  const gteCalls = [];
  const nowIso = new Date().toISOString();
  const mockDb = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        in() { return q; },
        is() { return q; },
        gte(col, val) { gteCalls.push({ table, col, val }); return q; },
        or(expr) { orFilters.push({ table, expr }); return q; },
        limit() { return q; },
        then(resolve) {
          if (table === 'projects') return resolve({ data: [{ id: 'prj_1', updated_at: nowIso }], error: null });
          return resolve({ data: [], error: null });
        }
      };
      return q;
    }
  };

  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', 'usr_ahmad');
    c.set('roleId', 'admin');
    c.env = { ...(c.env || {}), _db: mockDb };
    await next();
  });
  app.route('/api/sync', syncApp);

  // 1. Recent cursor executes delta query with created_at/read_at (never updated_at) on notifications
  const res = await app.request(`http://localhost/api/sync/delta?since=${Date.now() - 10_000}`);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.fullSyncRequired, false);
  const notifOr = orFilters.find(f => f.table === 'notifications');
  assert.ok(notifOr, 'Expected notifications .or() filter');
  assert.match(notifOr.expr, /created_at\.gte\./);
  assert.match(notifOr.expr, /read_at\.gte\./);
  assert.doesNotMatch(notifOr.expr, /updated_at/);
  assert.ok(!gteCalls.some(g => g.table === 'notifications' && g.col === 'updated_at'));

  // 2. Stale cursor (> 5 min) falls back to fullSyncRequired: true
  const staleRes = await app.request(`http://localhost/api/sync/delta?since=${Date.now() - 6 * 60 * 1000}`);
  assert.equal(staleRes.status, 200);
  const staleJson = await staleRes.json();
  assert.equal(staleJson.fullSyncRequired, true);
  assert.ok(typeof staleJson.serverTime === 'number');

  // 3. Overflow (>= 100 rows) falls back to fullSyncRequired: true
  const overflowDb = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        in() { return q; },
        is() { return q; },
        gte() { return q; },
        or() { return q; },
        limit() { return q; },
        then(resolve) {
          if (table === 'projects') return resolve({ data: [{ id: 'prj_1', updated_at: nowIso }], error: null });
          if (table === 'tasks') return resolve({ data: Array.from({ length: 100 }, (_, i) => ({ id: `t_${i}`, project_id: 'prj_1' })), error: null });
          return resolve({ data: [], error: null });
        }
      };
      return q;
    }
  };
  const overflowApp = new Hono();
  overflowApp.use('*', async (c, next) => {
    c.set('userId', 'usr_ahmad');
    c.set('roleId', 'admin');
    c.env = { ...(c.env || {}), _db: overflowDb };
    await next();
  });
  overflowApp.route('/api/sync', syncApp);
  const overflowRes = await overflowApp.request(`http://localhost/api/sync/delta?since=${Date.now() - 10_000}`);
  assert.equal(overflowRes.status, 200);
  assert.equal((await overflowRes.json()).fullSyncRequired, true);
});

test('Sync v3: bootstrap exposes serverTime and realtime-token scales admins via single admin_all channel (runtime + SQL)', async () => {
  // Runtime: production bootstrap payload returns numeric serverTime
  const nowIso = new Date().toISOString();
  const bootDb = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        in() { return q; },
        is() { return q; },
        order() { return q; },
        limit() { return q; },
        maybeSingle() {
          if (table === 'company') return Promise.resolve({ data: { id: 'default', name_ar: 'DARC', name_en: 'DARC' }, error: null });
          return Promise.resolve({ data: null, error: null });
        },
        then(resolve) {
          if (table === 'roles') return resolve({ data: [{ id: 'admin', permissions: ['*'] }], error: null });
          if (table === 'users') return resolve({ data: [{ id: 'usr_ahmad', role_id: 'admin', status: 'active', email: 'a@darc-design.bond', custom_fields: {} }], error: null });
          if (table === 'active_projects') return resolve({ data: [{ id: 'prj_b1', updated_at: nowIso }], error: null });
          return resolve({ data: [], error: null });
        }
      };
      return q;
    }
  };
  const prodBoot = await generateBootstrapPayloadForUser({ _db: bootDb }, 'usr_ahmad', 'admin');
  assert.ok(typeof prodBoot.responsePayload.serverTime === 'number' && prodBoot.responsePayload.serverTime > 0);

  // Runtime: GET /api/auth/realtime-token returns single admin_all channel for global admin even with 120 projects
  const manyProjects = Array.from({ length: 120 }, (_, i) => ({ id: `prj_${i}`, deleted_at: null }));
  const rtDb = {
    from() {
      const q = {
        select() { return q; },
        is() { return q; },
        then(resolve) { return resolve({ data: manyProjects, error: null }); }
      };
      return q;
    }
  };
  const rtApp = new Hono();
  rtApp.use('*', async (c, next) => {
    c.set('userId', 'usr_ahmad');
    c.set('roleId', 'admin');
    c.set('supabase', rtDb);
    c.env = { ...(c.env || {}), _db: rtDb, SUPABASE_JWT_SECRET: 'test_realtime_secret_1234567890' };
    await next();
  });
  rtApp.route('/api/auth', authApp);
  const rtRes = await rtApp.request('http://localhost/api/auth/realtime-token');
  assert.equal(rtRes.status, 200);
  const rtJson = await rtRes.json();
  assert.equal(rtJson.configured, true);
  assert.deepEqual(rtJson.channels, ['org_global', 'user:usr_ahmad', 'admin_all']);

  // Static SQL checks (cannot be executed in Node)
  const rtSql = read('darc-cloud-backend/supabase_realtime_private_channels.sql');
  assert.match(rtSql, /realtime\.topic\(\)\s*=\s*'admin_all'\s*AND\s*auth_helpers\.is_admin\(\)/);

  const idxSql = read('darc-cloud-backend/supabase_sync_delta_indexes.sql');
  assert.match(idxSql, /idx_tasks_project_updated/);
  assert.match(idxSql, /idx_notifications_user_read/);
});

test('Sync v3: frontend realtime engine enforces serverTime cursor, revocation pruning, phx_leave, offline guard, and 2-min standby', () => {
  const rtSrc = read('public/src/core/realtime.js');
  assert.match(rtSrc, /TAB_HIDDEN_STANDBY_MS\s*=\s*isDataSaver\s*\?\s*30 \* 1000\s*:\s*120 \* 1000/);
  assert.match(rtSrc, /SYNC_DEBOUNCE_MS\s*=\s*isDataSaver\s*\?\s*250\s*:\s*80/);
  assert.match(rtSrc, /function pruneUnauthorizedProjects\(authorizedProjectIds\)/);
  assert.match(rtSrc, /sendWsMessage\(_ws,\s*revTopic,\s*'phx_leave'/);
  assert.match(rtSrc, /getPendingMutations\(\)/);
  assert.match(rtSrc, /\['admin',\s*'owner',\s*'superadmin'\]\.includes\(currentUserRole\)/);
  assert.match(rtSrc, /if \(isPassiveWake && !_hasPendingRemoteChange && \(Date\.now\(\) - _lastRealtimeSyncTs\) < 20000\)/);
  assert.match(rtSrc, /broadcastEventName === 'MEMBERSHIP_CHANGED'/);
});

test('Sync v3: delta sync masks usr_ahmad assignee and normalizes numeric string sortOrder consistently with bootstrap', () => {
  const syncSrc = read('darc-cloud-backend/src/features/sync/sync.routes.js');
  const bootSrc = read('darc-cloud-backend/src/features/bootstrap/bootstrap.route.js');
  assert.match(syncSrc, /!isAhmad && t\?\.assignee_id === 'usr_ahmad'/);
  assert.match(syncSrc, /function parseFiniteSortOrder\(/);
  assert.match(syncSrc, /tasks:\s*toCamelCase\(exposedTasks\)/);
  assert.match(bootSrc, /const parseFiniteSortOrder = \(val\) =>/);
});

test('Sync v3: GET /api/sync/delta executes comment filtering without TDZ ReferenceError and hides usr_ahmad comments from others', async () => {
  const nowIso = new Date().toISOString();
  const mockDb = {
    from(table) {
      const makeQ = () => ({
        select() { return this; },
        eq() { return this; },
        in() { return this; },
        is() { return this; },
        gte() { return this; },
        or() { return this; },
        limit() { return this; },
        then(resolve) {
          if (table === 'projects') return resolve({ data: [{ id: 'prj_1', updated_at: nowIso }], error: null });
          if (table === 'tasks') return resolve({ data: [{ id: 'tsk_1', project_id: 'prj_1', assignee_id: 'usr_ahmad', sort_order: '65536', updated_at: nowIso }], error: null });
          if (table === 'comments') {
            return resolve({
              data: [
                { id: 'cmt_dev', task_id: 'tsk_1', user_id: 'usr_ahmad', content: 'dev note', updated_at: nowIso },
                { id: 'cmt_eng', task_id: 'tsk_1', user_id: 'usr_jihad', content: 'eng note', updated_at: nowIso }
              ],
              error: null
            });
          }
          return resolve({ data: [], error: null });
        }
      });
      return makeQ();
    }
  };

  // Non-ahmad admin must get 200 (no TDZ crash), masked assignee_id, numeric sortOrder, and ONLY usr_jihad comment
  const adminApp = new Hono();
  adminApp.use('*', async (c, next) => {
    c.set('userId', 'usr_jihad');
    c.set('roleId', 'admin');
    c.env = { ...(c.env || {}), _db: mockDb };
    await next();
  });
  adminApp.route('/api/sync', syncApp);
  const resOther = await adminApp.request(`http://localhost/api/sync/delta?since=${Date.now() - 5000}`);
  assert.equal(resOther.status, 200);
  const jsonOther = await resOther.json();
  assert.equal(jsonOther.deltas.tasks[0].assigneeId, null);
  assert.equal(jsonOther.deltas.tasks[0].sortOrder, 65536);
  assert.deepEqual(jsonOther.deltas.comments.map((cm) => cm.id), ['cmt_eng']);

  // usr_ahmad sees both comments and unmasked assigneeId
  const ahmadApp = new Hono();
  ahmadApp.use('*', async (c, next) => {
    c.set('userId', 'usr_ahmad');
    c.set('roleId', 'admin');
    c.env = { ...(c.env || {}), _db: mockDb };
    await next();
  });
  ahmadApp.route('/api/sync', syncApp);
  const resAhmad = await ahmadApp.request(`http://localhost/api/sync/delta?since=${Date.now() - 5000}`);
  assert.equal(resAhmad.status, 200);
  const jsonAhmad = await resAhmad.json();
  assert.equal(jsonAhmad.deltas.tasks[0].assigneeId, 'usr_ahmad');
  assert.deepEqual(jsonAhmad.deltas.comments.map((cm) => cm.id), ['cmt_dev', 'cmt_eng']);
});
