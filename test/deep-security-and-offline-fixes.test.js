import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { logAudit } from '../darc-cloud-backend/src/core/audit.js';
import { hasPermission, isProjectVisible, invalidateRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';
import { simulateOfflineMutation, saveOfflineBootstrap } from '../public/src/core/offline.js';

test('Deep Security & Runtime Bug Remediation Guards (v6.9.9)', async (t) => {
  await t.test('1. logAudit persists both payload and details fields (never silently drops details)', async () => {
    const inserted = [];
    const mockDb = {
      from: (table) => ({
        insert: async (rows) => {
          inserted.push({ table, rows });
          return { data: null, error: null };
        }
      })
    };
    await logAudit(mockDb, {
      userId: 'usr_admin',
      action: 'login_failed',
      entityType: 'auth',
      entityId: 'usr_admin',
      details: { maskedIp: '198.51.*.*', ua: 'Safari', password: 'secret-value-placeholder' }
    });
    assert.strictEqual(inserted.length, 1);
    assert.strictEqual(inserted[0].rows[0].details.maskedIp, '198.51.*.*');
    assert.strictEqual(inserted[0].rows[0].details.password, '[REDACTED]');
  });

  await t.test('2. hasPermission & isProjectVisible fail closed when project is soft-deleted', async () => {
    invalidateRolesCache();
    const makeDeletedProjDb = () => ({
      from: (table) => {
        if (table === 'roles') {
          return {
            select: () => ({
              is: async () => ({ data: [{ id: 'team_member', permissions: ['view_projects', 'edit_tasks'] }], error: null })
            })
          };
        }
        if (table === 'projects') {
          return {
            select: () => ({
              eq: () => ({
                maybeSingle: async () => ({ data: { manager_id: 'usr_mgr', deleted_at: '2026-12-01T00:00:00Z' }, error: null })
              })
            })
          };
        }
        if (table === 'project_members') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  maybeSingle: async () => ({ data: { role_id: 'project_manager' }, error: null })
                })
              })
            })
          };
        }
        return { select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) };
      }
    });

    const db = makeDeletedProjDb();
    assert.strictEqual(await hasPermission(db, 'usr_mgr', 'team_member', 'edit_tasks', 'prj_deleted'), false);
    assert.strictEqual(await isProjectVisible(db, 'usr_mgr', 'team_member', 'prj_deleted'), false);
  });

  await t.test('3. simulateOfflineMutation DELETE comment removes only comment, never parent task', () => {
    const mockState = {
      data: {
        user: { id: 'usr_real', roleId: 'team_member' },
        tasks: [{ id: 'tsk_100', titleAr: 'مهمة' }],
        comments: [{ id: 'cmt_200', taskId: 'tsk_100', content: 'تعليق' }, { id: 'cmt_201', taskId: 'tsk_100', content: 'باقي' }]
      }
    };
    simulateOfflineMutation('/api/tasks/tsk_100/comments/cmt_200', 'DELETE', null, mockState);
    assert.strictEqual(mockState.data.tasks.length, 1, 'Parent task must NOT be deleted when deleting a comment offline');
    assert.strictEqual(mockState.data.comments.length, 1, 'Target comment must be removed');
    assert.strictEqual(mockState.data.comments[0].id, 'cmt_201');
  });

  await t.test('4. saveOfflineBootstrap ignores Demo sessions so demo data never leaks into production cache', () => {
    let wroteKey = null;
    const prevLS = globalThis.localStorage;
    globalThis.localStorage = {
      setItem: (k) => { wroteKey = k; },
      getItem: () => null,
      removeItem: () => {}
    };
    try {
      saveOfflineBootstrap({ isDemo: true, user: { id: 'usr_demo' }, projects: [] });
      assert.strictEqual(wroteKey, null, 'Demo bootstrap must never be persisted to offline localStorage');
    } finally {
      if (prevLS === undefined) delete globalThis.localStorage;
      else globalThis.localStorage = prevLS;
    }
  });

  await t.test('5. Backend & Frontend static security guards (BOLA, impersonation, SW, offline, preview modal)', () => {
    const tasksSrc = fs.readFileSync('darc-cloud-backend/src/features/tasks/tasks.routes.js', 'utf8');
    const reorderBlock = tasksSrc.match(/const isGlobalAdmin = [^\n]+/);
    assert.ok(reorderBlock && !reorderBlock[0].includes('account_permissions_manager'), 'tasks/reorder must not grant account_permissions_manager global admin bypass');

    const vaultSrc = fs.readFileSync('darc-cloud-backend/src/features/vault/vault.routes.js', 'utf8');
    assert.ok(!vaultSrc.includes("c.get('isImpersonating')"), 'vault.routes.js must check isImpersonated, not isImpersonating');
    assert.ok(vaultSrc.includes("c.get('isImpersonated')"));

    const telemetrySrc = fs.readFileSync('darc-cloud-backend/src/features/telemetry/telemetry.routes.js', 'utf8');
    assert.ok(!telemetrySrc.includes("c.get('isImpersonating')"), 'telemetry.routes.js must check isImpersonated, not isImpersonating');

    const usersSrc = fs.readFileSync('darc-cloud-backend/src/features/users/users.routes.js', 'utf8');
    assert.ok(usersSrc.includes("c.get('isImpersonated') || c.get('impersonatedBy')"), 'users.routes.js must block mutations during impersonation');

    const swSrc = fs.readFileSync('static/sw.js', 'utf8');
    assert.ok(swSrc.includes("const cacheKey = isRootAppShell ? '/index.html' : url.pathname;"), 'sw.js must not overwrite /index.html with /privacy/ responses');

    const realtimeSrc = fs.readFileSync('public/src/core/realtime.js', 'utf8');
    const offlineHandler = realtimeSrc.match(/window\.addEventListener\('offline',[\s\S]*?\}\);/);
    assert.ok(offlineHandler && !offlineHandler[0].includes('renderApp()'), 'offline event must not call renderApp() and clobber #login or open modals');

    const uiSrc = fs.readFileSync('public/src/shared/ui.js', 'utf8');
    assert.ok(uiSrc.includes('window.closeDocumentPreviewModal(true)'), 'closeModal must delegate preview cleanup to closeDocumentPreviewModal');
  });
});
