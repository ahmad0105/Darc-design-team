import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Deep Audit #1 & #2 & #8: trash.routes.js checks all Drive purge failures, tracks actual deleted counts, and unifies cleanup RBAC', () => {
  const src = read('darc-cloud-backend/src/features/trash/trash.routes.js');
  assert.match(src, /const totalFailedDriveCount = docPurgeRes\.failedCount \+ taskDocFailedCount \+ projDocFailedCount;/);
  assert.match(src, /deletedTasksCount: actualDeletedTasksCount/);
  assert.match(src, /deletedProjectsCount: actualDeletedProjectsCount/);
  assert.match(src, /failedDriveCount: docPurgeRes\.failedCount,\s*deletedDocsCount,\s*deletedTasksCount: 0,\s*deletedProjectsCount: 0/);
  assert.match(src, /const cleanupIdx =|app\.post\('\/cleanup'/);
  const cleanupBlock = src.slice(src.indexOf("app.post('/cleanup'"));
  assert.match(cleanupBlock, /hasManageTrash = roleId === 'admin' \|\| userId === 'usr_ahmad'/);
  assert.match(cleanupBlock, /manage_trash/);
});

test('Deep Audit #3: offline.js stops PATCH task compaction at PATCH /api/tasks/reorder barriers', async () => {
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
  assert.equal(q.length, 3, 'Post-reorder task PATCH must NOT be merged backwards across reorder barrier');
  assert.equal(q[0].body.titleAr, 'عنوان 1');
  assert.equal(q[0].body.status, undefined);
  assert.equal(q[1].path, '/api/tasks/reorder');
  assert.equal(q[2].body.status, 'in_progress');
});

test('Deep Audit #4 & #5: restore.routes.js aborts before DB mutations on Drive untrash failure and preserves task preDeleteState', () => {
  const restoreSrc = read('darc-cloud-backend/src/features/trash/restore.routes.js');
  const tasksSrc = read('darc-cloud-backend/src/features/tasks/tasks.routes.js');

  // preDeleteState captured on soft-delete
  assert.match(tasksSrc, /preDeleteState:\s*\{/);
  // buildRestoredTaskFields restores preDeleteState cleanly
  assert.match(restoreSrc, /function buildRestoredTaskFields\(task, now\)/);
  assert.match(restoreSrc, /delete rawCF\.preDeleteState;/);
  // Drive untrash must return 502 on non-404 failure AND run BEFORE parentTaskToRestore update
  const untrashIdx = restoreSrc.indexOf("code: 'DRIVE_UNTRASH_FAILED'");
  const parentUpdateIdx = restoreSrc.indexOf('if (parentTaskToRestore)');
  assert.ok(untrashIdx !== -1 && parentUpdateIdx !== -1 && untrashIdx < parentUpdateIdx, 'Drive untrash must succeed before restoring parent task in DB');
});

test('Deep Audit #6: usr_ahmad comments are excluded across GET comments, bootstrap, and delta sync', () => {
  const tasksSrc = read('darc-cloud-backend/src/features/tasks/tasks.routes.js');
  const bootSrc = read('darc-cloud-backend/src/features/bootstrap/bootstrap.route.js');
  const syncSrc = read('darc-cloud-backend/src/features/sync/sync.routes.js');

  assert.match(tasksSrc, /comments \|\| \[\]\)\.filter\(\(cm\) => cm\.user_id !== 'usr_ahmad'\)/);
  assert.match(bootSrc, /comments: toCamelCase\(isAhmad \? comments : comments\.filter\(cm => cm\.user_id !== 'usr_ahmad'\)\)/);
  assert.match(syncSrc, /if \(!isAhmad && cm\.user_id === 'usr_ahmad'\) return false;/);
});

test('Deep Audit #7, #9, #10 & #11: company returns 500 on DB error, api.js rejects non-JSON mutation replies, telemetry guards JSON.parse, reminders check deleted_at', () => {
  const companySrc = read('darc-cloud-backend/src/features/company/company.routes.js');
  assert.doesNotMatch(companySrc, /setCompanyCacheDirect/);
  assert.doesNotMatch(companySrc, /fallback:\s*true/);
  assert.match(companySrc, /\}, 500\);/);

  const apiSrc = read('public/src/core/api.js');
  assert.doesNotMatch(apiSrc, /result = \{ ok: true \};\s*\}/);

  const telSrc = read('darc-cloud-backend/src/features/telemetry/telemetry.service.js');
  const unsafeJsonParse = telSrc.match(/const incObj = typeof log\.details === 'string' \? JSON\.parse/g);
  assert.equal(unsafeJsonParse, null, 'telemetry.service.js must wrap JSON.parse(log.details) in try/catch');

  const remSrc = read('darc-cloud-backend/src/features/reminders/reminders.routes.js');
  assert.match(remSrc, /update\(\{ custom_fields: fields \}\)\.eq\('id', body\.taskId\)\.is\('deleted_at', null\)/);
  assert.match(remSrc, /update\(\{ custom_fields: \{ \.\.\.task\.custom_fields, reminders: filtered \} \}\)\.eq\('id', reminder\.task_id\)\.is\('deleted_at', null\)/);
});
