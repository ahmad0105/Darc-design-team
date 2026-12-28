import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from '../darc-cloud-backend/node_modules/hono/dist/index.js';
import syncApp from '../darc-cloud-backend/src/features/sync/sync.routes.js';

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

test('Sync v3: notifications delta queries strictly created_at/read_at (never non-existent updated_at)', () => {
  const syncSrc = read('darc-cloud-backend/src/features/sync/sync.routes.js');
  const notifIdx = syncSrc.indexOf("from('notifications')");
  assert.ok(notifIdx !== -1, 'Expected notifications query in sync.routes.js');
  const notifSlice = syncSrc.slice(notifIdx, notifIdx + 240);
  assert.match(notifSlice, /created_at\.gte\./);
  assert.match(notifSlice, /read_at\.gte\./);
  assert.doesNotMatch(notifSlice, /updated_at/);
  assert.match(syncSrc, /MAX_DELTA_WINDOW_MS\s*=\s*5 \* 60 \* 1000/);
  assert.match(syncSrc, /CLOCK_OVERLAP_MS\s*=\s*2000/);
  assert.match(syncSrc, /MAX_ROWS_PER_TABLE\s*=\s*100/);
});

test('Sync v3: bootstrap exposes serverTime and realtime-token scales admins via single admin_all channel', () => {
  const bootSrc = read('darc-cloud-backend/src/features/bootstrap/bootstrap.route.js');
  assert.match(bootSrc, /serverTime:\s*Date\.now\(\)/);

  const authSrc = read('darc-cloud-backend/src/features/auth/auth.routes.js');
  assert.match(authSrc, /\['org_global',\s*`user:\$\{userId\}`,\s*'admin_all'\]/);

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
