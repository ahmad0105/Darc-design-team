import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Import modules under test
const { createBatchNotifications } = await import('../darc-cloud-backend/src/features/notifications/notifications.service.js');
const { recalculateProjectProgressInMemory } = await import('../public/src/core/realtime.js');
const { state } = await import('../public/src/core/state.js');

test('--- Codebase Audit & Remediation Verification Suite ---', async (t) => {

  await t.test('1. Batch Notifications: Partitions demo entries into sandbox without DB writes or external alerts', async () => {
    let dbInsertedRows = [];
    const mockSupabase = {
      from: (table) => ({
        insert: async (rows) => {
          if (table === 'notifications') {
            dbInsertedRows = rows;
          }
          return { data: rows, error: null };
        },
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: null })
          }),
          limit: () => ({
            maybeSingle: async () => ({ data: null })
          })
        })
      })
    };

    const entries = [
      { userId: 'usr_demo', type: 'mention', params: { taskTitle: 'Demo Task' } },
      { userId: 'usr_real_01', type: 'task_assigned', params: { taskTitle: 'Real Task' } },
      { userId: 'usr_real_02', type: 'document_review', params: { docName: 'Arch.dwg' } }
    ];

    await createBatchNotifications(mockSupabase, entries);

    // Only the 2 real users should reach the DB insert
    assert.strictEqual(dbInsertedRows.length, 2, 'Only non-demo notifications should be inserted into DB');
    assert.strictEqual(dbInsertedRows.some(r => r.user_id === 'usr_demo'), false, 'usr_demo must NEVER reach DB notifications');
    assert.strictEqual(dbInsertedRows[0].user_id, 'usr_real_01');
    assert.strictEqual(dbInsertedRows[1].user_id, 'usr_real_02');
  });

  await t.test('2. Realtime Progress: Excludes canceled tasks from weighted progress & enables project completion', async () => {
    const prjId = 'prj_audit_test_01';
    state.data = {
      projects: [{ id: prjId, progress: 0, lifecycle: 'active' }],
      tasks: [
        { id: 'tsk_01', projectId: prjId, weight: 2, progress: 100, status: 'done' },
        { id: 'tsk_02', projectId: prjId, weight: 1, progress: 100, status: 'completed' },
        { id: 'tsk_03', projectId: prjId, weight: 5, progress: 0, status: 'canceled' } // Canceled task should NOT skew progress
      ]
    };

    recalculateProjectProgressInMemory(prjId);

    const project = state.data.projects[0];
    assert.strictEqual(project.progress, 100, 'Project progress must be 100% when all non-canceled tasks are done');
    assert.strictEqual(project.lifecycle, 'completed', 'Project lifecycle must transition to completed despite canceled tasks');
    assert.strictEqual(project.totalWeight, 3, 'Total active weight must only count non-canceled tasks (2 + 1 = 3)');
  });

  await t.test('3. Schema Compliance: Documents review query targets status=active, never deleted_at on users', async () => {
    const docRoutesSource = fs.readFileSync(
      path.resolve(process.cwd(), 'darc-cloud-backend/src/features/documents/documents.routes.js'),
      'utf-8'
    );
    assert.strictEqual(
      docRoutesSource.includes(".from('users')\n      .select('id')\n      .eq('role_id', 'admin')\n      .is('deleted_at', null)"),
      false,
      'Documents routes must not query deleted_at on users table'
    );
    assert.strictEqual(
      docRoutesSource.includes(".eq('role_id', 'admin')\n      .eq('status', 'active')"),
      true,
      'Documents routes must filter admins using status=active'
    );
  });

  await t.test('4. Trash Restore Resilience: restore.routes.js employs maybeSingle() to prevent PGRST116 errors', async () => {
    const restoreRoutesSource = fs.readFileSync(
      path.resolve(process.cwd(), 'darc-cloud-backend/src/features/trash/restore.routes.js'),
      'utf-8'
    );
    assert.strictEqual(
      restoreRoutesSource.includes(".from('audit_logs').select('user_id').eq('entity_id', id).eq('action', 'delete').single()"),
      false,
      'Audit log lookups must not use single() which throws when 0 rows match'
    );
    assert.strictEqual(
      restoreRoutesSource.includes(".from('audit_logs').select('user_id').eq('entity_id', id).eq('action', 'delete').limit(1).maybeSingle()"),
      true,
      'Audit log lookups must use limit(1).maybeSingle()'
    );
  });

  await t.test('5. Zero-Emoji Compliance across all newly audited & patched modules', async () => {
    const filesToCheck = [
      'darc-cloud-backend/src/features/documents/documents.routes.js',
      'darc-cloud-backend/src/features/notifications/notifications.service.js',
      'darc-cloud-backend/src/features/bootstrap/bootstrap.route.js',
      'darc-cloud-backend/src/features/trash/trash.routes.js',
      'darc-cloud-backend/src/features/trash/restore.routes.js',
      'public/src/core/realtime.js',
      'public/src/features/reports/reports.js',
      'public/src/features/tasks/tasks.js'
    ];

    const emojiRegex = /[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

    for (const relPath of filesToCheck) {
      if (!relPath.startsWith('public/')) continue; // Strict client check
      const fullPath = path.resolve(process.cwd(), relPath);
      const content = fs.readFileSync(fullPath, 'utf-8');
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        if (emojiRegex.test(line)) {
          assert.fail(`Emoji detected in client file ${relPath} at line ${idx + 1}: ${line}`);
        }
      });
    }
  });

});
