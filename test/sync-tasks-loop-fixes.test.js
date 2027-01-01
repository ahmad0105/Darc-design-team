import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from '../darc-cloud-backend/node_modules/hono/dist/index.js';
import tasksApp from '../darc-cloud-backend/src/features/tasks/tasks.routes.js';
import restoreApp from '../darc-cloud-backend/src/features/trash/restore.routes.js';
import {
  applyGranularDelta,
  getColumnKeyForStatus
} from '../public/src/core/realtime.js';
import { state } from '../public/src/core/state.js';
import { renderTaskAssignees } from '../public/src/features/tasks/tasks.js';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Sync & Tasks Loop Fixes: getColumnKeyForStatus maps canceled cleanly', () => {
  assert.equal(getColumnKeyForStatus('not_started'), 'not_started');
  assert.equal(getColumnKeyForStatus('in_progress'), 'in_progress');
  assert.equal(getColumnKeyForStatus('review'), 'review');
  assert.equal(getColumnKeyForStatus('approval'), 'review');
  assert.equal(getColumnKeyForStatus('blocked'), 'review');
  assert.equal(getColumnKeyForStatus('done'), 'done');
  assert.equal(getColumnKeyForStatus('completed'), 'done');
  assert.equal(getColumnKeyForStatus('canceled'), 'canceled');
  assert.equal(getColumnKeyForStatus('cancelled'), 'canceled');
});

test('Sync & Tasks Loop Fixes: BATCH_REORDER auto-computes progress and rejects stale items via OCC', () => {
  state.data = {
    user: { id: 'usr_admin_1', roleId: 'admin' },
    projects: [{ id: 'prj_1', progress: 0, totalWeight: 2, lifecycle: 'active' }],
    tasks: [
      { id: 'tsk_a', projectId: 'prj_1', status: 'not_started', progress: 0, weight: 1, sortOrder: 65536, updatedAt: '2027-01-01T10:00:00Z' },
      { id: 'tsk_b', projectId: 'prj_1', status: 'in_progress', progress: 50, weight: 1, sortOrder: 131072, updatedAt: '2027-01-01T12:00:00Z' }
    ],
    comments: [],
    documents: [],
    notifications: []
  };

  // tsk_a has no explicit progress in delta -> auto-calculated to 100
  // tsk_b has an OLDER timestamp -> must NOT revert back to not_started
  applyGranularDelta('tasks', 'BATCH_REORDER', {
    items: [
      { id: 'tsk_a', projectId: 'prj_1', status: 'done', sortOrder: 65536, updatedAt: '2027-01-01T11:00:00Z' },
      { id: 'tsk_b', projectId: 'prj_1', status: 'not_started', progress: 0, sortOrder: 999, updatedAt: '2027-01-01T11:00:00Z' }
    ]
  });

  const tA = state.data.tasks.find(t => t.id === 'tsk_a');
  const tB = state.data.tasks.find(t => t.id === 'tsk_b');
  assert.equal(tA.status, 'done');
  assert.equal(tA.progress, 100);
  assert.equal(tB.status, 'in_progress', 'Stale BATCH_REORDER item must not overwrite newer task status');
  assert.equal(tB.sortOrder, 131072, 'Stale BATCH_REORDER item must not overwrite newer sortOrder');
  assert.equal(state.data.projects[0].progress, 75);
});

test('Sync & Tasks Loop Fixes: task UPDATE without assignee clears stale cached assignee object & renderTaskAssignees respects assigneeId', () => {
  state.data = {
    user: { id: 'usr_admin_1', roleId: 'admin' },
    users: [
      { id: 'usr_1', name: 'علي', nameEn: 'Ali' },
      { id: 'usr_2', name: 'سارة', nameEn: 'Sara' }
    ],
    projects: [{ id: 'prj_1', progress: 0, lifecycle: 'active' }],
    tasks: [
      {
        id: 'tsk_reassign',
        projectId: 'prj_1',
        status: 'in_progress',
        progress: 50,
        assigneeId: 'usr_1',
        assignee: { id: 'usr_1', name: 'علي', nameEn: 'Ali' },
        updatedAt: '2027-01-01T10:00:00Z'
      }
    ],
    comments: [],
    documents: [],
    notifications: []
  };

  applyGranularDelta('tasks', 'UPDATE', {
    id: 'tsk_reassign',
    projectId: 'prj_1',
    assigneeId: 'usr_2',
    updatedAt: '2027-01-01T10:05:00Z'
  });

  const task = state.data.tasks[0];
  assert.equal(task.assigneeId, 'usr_2');
  assert.equal(task.assignee, undefined, 'Stale embedded assignee must be cleared when assigneeId changes');

  const html = renderTaskAssignees({ assigneeId: 'usr_2', assignee: { id: 'usr_1', name: 'علي', nameEn: 'Ali' } });
  assert.match(html, /سارة|Sara/);
  assert.doesNotMatch(html, /علي|Ali/);

  const unassignedHtml = renderTaskAssignees({ assigneeId: null, assignee: { id: 'usr_1', name: 'علي', nameEn: 'Ali' } });
  assert.doesNotMatch(unassignedHtml, /علي|Ali/);
});

test('Sync & Tasks Loop Fixes: PATCH /api/tasks/reorder skips empty broadcasts and scopes multi-project deltas', async () => {
  let capturedDelta = null;
  const mockDb = {
    from(table) {
      const q = {
        select() { return q; },
        in() { return q; },
        eq() { return q; },
        is() { return q; },
        update() { return q; },
        insert() { return Promise.resolve({ error: null }); },
        then(resolve) {
          if (table === 'tasks') {
            return resolve({
              data: [
                { id: 'tsk_1', project_id: 'prj_1', status: 'not_started', progress: 0, sort_order: 65536, custom_fields: {} },
                { id: 'tsk_2', project_id: 'prj_2', status: 'not_started', progress: 0, sort_order: 65536, custom_fields: {} }
              ],
              error: null
            });
          }
          if (table === 'projects') {
            return resolve({ data: [{ id: 'prj_1', manager_id: 'usr_ahmad' }, { id: 'prj_2', manager_id: 'usr_ahmad' }], error: null });
          }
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
    capturedDelta = c.get('mutationDelta') || null;
  });
  app.route('/api/tasks', tasksApp);

  // 1. No-op reorder must NOT broadcast an empty BATCH_REORDER
  capturedDelta = null;
  const noopRes = await app.request('http://localhost/api/tasks/reorder', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'tsk_1', status: 'not_started', sortOrder: 65536 }] })
  });
  assert.equal(noopRes.status, 200);
  assert.equal(capturedDelta, null, 'No-op reorder should not emit mutationDelta');

  // 2. Cross-project reorder emits scoped projectIds array
  capturedDelta = null;
  const crossRes = await app.request('http://localhost/api/tasks/reorder', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: [
        { id: 'tsk_1', status: 'in_progress', sortOrder: 131072 },
        { id: 'tsk_2', status: 'in_progress', sortOrder: 131072 }
      ]
    })
  });
  assert.equal(crossRes.status, 200);
  assert.ok(capturedDelta, 'Real reorder must emit mutationDelta');
  assert.deepEqual(capturedDelta.projectIds.sort(), ['prj_1', 'prj_2']);
});

test('Sync & Tasks Loop Fixes: comment mutations include projectId and restore emits mutationDelta', async () => {
  let capturedDelta = null;
  const mockDb = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        is() { return q; },
        gte() { return q; },
        update() { return q; },
        maybeSingle() {
          if (table === 'tasks') return Promise.resolve({ data: { id: 'tsk_1', project_id: 'prj_9', assignee_id: 'usr_ahmad', deleted_at: '2027-01-01T00:00:00Z', custom_fields: {} }, error: null });
          if (table === 'projects') return Promise.resolve({ data: { id: 'prj_9', manager_id: 'usr_ahmad', deleted_at: null }, error: null });
          return Promise.resolve({ data: null, error: null });
        },
        then(resolve) {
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
    capturedDelta = c.get('mutationDelta') || null;
  });
  app.route('/api/restore', restoreApp);

  const restoreRes = await app.request('http://localhost/api/restore/task/tsk_1', {
    method: 'POST'
  });
  assert.equal(restoreRes.status, 200);
  assert.deepEqual(capturedDelta, { table: 'tasks', action: 'INSERT', record: { id: 'tsk_1', projectId: 'prj_9' } });

  const tasksSrc = read('darc-cloud-backend/src/features/tasks/tasks.routes.js');
  assert.match(tasksSrc, /record:\s*\{\s*\.\.\.toCamelCase\(comment\),\s*projectId:\s*task\.project_id\s*\}/);
  assert.match(tasksSrc, /record:\s*\{\s*\.\.\.toCamelCase\(updatedComment\),\s*projectId:\s*task\.project_id\s*\}/);
  assert.match(tasksSrc, /record:\s*\{\s*id:\s*commentId,\s*taskId,\s*projectId:\s*task\.project_id\s*\}/);

  const indexSrc = read('darc-cloud-backend/src/index.js');
  assert.match(indexSrc, /const resolvedEntityId = routeDelta\?\.entityId \|\| routeDelta\?\.record\?\.id \|\| entityId \|\| null;/);
  assert.match(indexSrc, /for \(const pid of projectIds\)/);
  assert.match(indexSrc, /reqPath\.startsWith\('\/api\/restore'\)/);
});

test('Sync & Tasks Loop Fixes: static regression guards for dragdrop, router, OCC snapshot, and delta INSERT handling', () => {
  const rtSrc = read('public/src/core/realtime.js');
  assert.match(rtSrc, /function sortColumnCardsInDom\(col\)/);
  assert.match(rtSrc, /if \(currentCol\) sortColumnCardsInDom\(currentCol\)/);
  assert.match(rtSrc, /const actionType = isDeleted \? 'DELETE' : \(isNew \? 'INSERT' : 'UPDATE'\);/);
  assert.match(rtSrc, /let deletedItemTaskId = null;/);
  assert.match(rtSrc, /if \(_offlineSaveTimer\)/);
  assert.match(rtSrc, /openTaskForm\.dataset\.expectedUpdatedAt = latestTask\.updatedAt;/);
  assert.match(rtSrc, /scheduleOfflineBootstrapPersist\(\);/);

  const ddSrc = read('public/src/core/dragdrop.js');
  assert.match(ddSrc, /if \(moved && moved\.timestamp > flushMoveTs\)/);
  assert.match(ddSrc, /window\._recentlyMovedTasks\?\.delete\(snap\.id\);/);
  assert.match(ddSrc, /recalculateProjectProgressInMemory\(task\.projectId\)/);
  assert.match(ddSrc, /record:\s*\{\s*items:\s*rollbackItems\s*\}/);

  const routerSrc = read('public/src/core/router.js');
  assert.doesNotMatch(routerSrc, /now - createdAtTime < 120000/);
  assert.match(routerSrc, /localTask\._isOfflinePending \|\| pendingTaskCreateIds\.has\(localTask\.id\)/);
  assert.match(routerSrc, /serverTs > movedInfo\.timestamp \+ 1500/);
  assert.match(routerSrc, /oc\.content !== nc\.content/);
  assert.match(routerSrc, /state\.data\.reminders\?\.length !== payload\.reminders\?\.length/);

  const eventsSrc = read('public/src/core/events.js');
  assert.match(eventsSrc, /const expectedAt = form\.dataset\.expectedUpdatedAt \|\| existing\?\.updatedAt;/);
  assert.match(eventsSrc, /if \(result\.offline\)/);

  const modalSrc = read('public/src/features/tasks/task-modal.js');
  assert.match(modalSrc, /data-expected-updated-at="/);
  assert.match(modalSrc, /!c\.deletedAt && !c\.deleted_at/);
  assert.match(modalSrc, /tabCountEl\.textContent = `\(\$\{mergedCount\}\)`/);
});
