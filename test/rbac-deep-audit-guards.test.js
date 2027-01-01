import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { hasPermission, isGlobalAdmin, invalidateRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';
import { can, isAdmin, canUserMoveTask, canRenameDocument, canDeleteDocument, PERMISSION_ALIASES } from '../public/src/core/utils.js';
import { state } from '../public/src/core/state.js';
import { FULL_PERMISSIONS_CATALOG } from '../public/src/features/settings/settings.js';

test('Deep RBAC, Privilege Escalation & Frontend Parity Guards (v6.10.0)', async (t) => {
  await t.test('1. edit_projects does NOT grant cross-project access to non-member projects in hasPermission()', async () => {
    invalidateRolesCache();
    const mockDb = {
      from: (table) => {
        if (table === 'roles') {
          return {
            select: () => ({
              is: async () => ({
                data: [
                  { id: 'project_manager', permissions: ['view_projects', 'edit_projects', 'edit_tasks', 'approve_tasks'] },
                  { id: 'portfolio_manager', permissions: ['view_projects', 'manage_projects', 'edit_tasks'] }
                ],
                error: null
              })
            })
          };
        }
        if (table === 'projects') {
          return {
            select: () => ({
              eq: () => ({
                maybeSingle: async () => ({ data: { manager_id: 'usr_other_mgr', deleted_at: null }, error: null })
              })
            })
          };
        }
        if (table === 'project_members') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  maybeSingle: async () => ({ data: null, error: null })
                })
              })
            })
          };
        }
        return { select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }) };
      }
    };

    assert.strictEqual(await hasPermission(mockDb, 'usr_pm_a', 'project_manager', 'edit_tasks', 'prj_b'), false, 'project_manager with edit_projects must NOT mutate non-member project');
    assert.strictEqual(await hasPermission(mockDb, 'usr_pm_a', 'project_manager', 'approve_tasks', 'prj_b'), false, 'project_manager must NOT approve tasks in non-member project');
    assert.strictEqual(await hasPermission(mockDb, 'usr_port', 'portfolio_manager', 'edit_tasks', 'prj_b'), true, 'portfolio_manager with manage_projects keeps org-wide access');
    assert.strictEqual(isGlobalAdmin('usr_ahmad', 'member'), true);
    assert.strictEqual(isGlobalAdmin('usr_1', 'superadmin'), true);
    assert.strictEqual(isGlobalAdmin('usr_1', 'account_permissions_manager'), false);
  });

  await t.test('2. Frontend can(perm, projectId), isAdmin(), PERMISSION_ALIASES, and document locks match backend', () => {
    const prevData = state.data;
    try {
      state.data = {
        user: { id: 'usr_emp', roleId: 'team_member' },
        role: { id: 'team_member', permissions: ['view_projects', 'edit_tasks', 'upload_documents'] },
        roles: [
          { id: 'team_member', permissions: ['view_projects', 'edit_tasks', 'upload_documents'] },
          { id: 'project_manager', permissions: ['view_projects', 'edit_projects', 'edit_tasks', 'approve_tasks', 'delete_documents'] },
          { id: 'viewer', permissions: ['view_projects'] }
        ],
        projects: [
          { id: 'prj_owned', managerId: 'usr_emp', members: [{ userId: 'usr_emp', roleId: 'project_manager' }] },
          { id: 'prj_viewer', managerId: 'usr_other', members: [{ userId: 'usr_emp', roleId: 'viewer' }] },
          { id: 'prj_foreign', managerId: 'usr_other', members: [{ userId: 'usr_other', roleId: 'project_manager' }] }
        ]
      };

      assert.strictEqual(isAdmin(), false);
      assert.ok(Array.isArray(PERMISSION_ALIASES.create_tasks) && PERMISSION_ALIASES.create_tasks.includes('manage_tasks'));
      assert.ok(Array.isArray(PERMISSION_ALIASES.view_user_activity) && PERMISSION_ALIASES.view_user_activity.includes('manage_users'));

      // Project-scoped can()
      assert.strictEqual(can('approve_tasks', 'prj_owned'), true, 'Manager of prj_owned gets project_manager approve_tasks');
      assert.strictEqual(can('edit_tasks', 'prj_viewer'), false, 'viewer membership on prj_viewer overrides base edit_tasks');
      assert.strictEqual(can('edit_tasks', 'prj_foreign'), false, 'Non-member denied on prj_foreign');

      // canUserMoveTask() respects project membership & blocks non-member tasks
      assert.strictEqual(canUserMoveTask({ id: 't1', projectId: 'prj_foreign', assigneeId: 'usr_emp' }), false, 'Removed assignee on non-member project cannot move task');
      assert.strictEqual(canUserMoveTask({ id: 't2', projectId: 'prj_owned', assigneeId: 'usr_other' }), true, 'Project manager can move tasks in owned project');

      // Approved document lock
      assert.strictEqual(canRenameDocument({ id: 'd1', projectId: 'prj_viewer', status: 'approved', uploaderId: 'usr_emp' }), false);
      assert.strictEqual(canDeleteDocument({ id: 'd1', projectId: 'prj_viewer', status: 'approved', uploaderId: 'usr_emp' }), false);
      assert.strictEqual(canRenameDocument({ id: 'd2', projectId: 'prj_owned', status: 'approved', uploaderId: 'usr_other' }), true);
      assert.strictEqual(canDeleteDocument({ id: 'd3', projectId: 'prj_viewer', status: 'draft', uploaderId: 'usr_emp' }), true);

      // Owner role recognized by isAdmin()
      state.data.user.roleId = 'owner';
      assert.strictEqual(isAdmin(), true);
    } finally {
      state.data = prevData;
    }
  });

  await t.test('3. Roles catalog & backend static RBAC guards remain intact', () => {
    const catalogIds = new Set(FULL_PERMISSIONS_CATALOG.map(p => p.id));
    assert.ok(catalogIds.has('view_all_projects'), 'FULL_PERMISSIONS_CATALOG must include view_all_projects');
    assert.ok(catalogIds.has('manage_projects'), 'FULL_PERMISSIONS_CATALOG must include manage_projects');

    const bootstrapSrc = fs.readFileSync('darc-cloud-backend/src/features/bootstrap/bootstrap.route.js', 'utf8');
    assert.ok(bootstrapSrc.includes("'view_all_projects'") && bootstrapSrc.includes("'manage_projects'"));

    const tasksSrc = fs.readFileSync('darc-cloud-backend/src/features/tasks/tasks.routes.js', 'utf8');
    assert.ok(tasksSrc.includes('const canAssignApprover ='), 'tasks.routes.js must guard approver_id assignment');
    assert.ok(tasksSrc.includes("if (roleId === 'viewer')"), 'viewer must be blocked from posting task comments');
    assert.ok(tasksSrc.includes('const isVisible = projectVisibleAllowed.get(existing.project_id)'), 'tasks/reorder must check projectVisibleAllowed');

    const usersSrc = fs.readFileSync('darc-cloud-backend/src/features/users/users.routes.js', 'utf8');
    assert.ok(usersSrc.includes('assertAssignableRole(supabase, currentRoleId, targetUser.role_id)'), 'PATCH /api/users/:id must prevent modifying higher-privileged custom roles');

    const trashSrc = fs.readFileSync('darc-cloud-backend/src/features/trash/trash.routes.js', 'utf8');
    const emptyBlock = trashSrc.match(/app\.delete\('\/empty'[\s\S]*?\n\}\);/);
    const cleanupBlock = trashSrc.match(/app\.post\('\/cleanup'[\s\S]*?\n\}\);/);
    assert.ok(emptyBlock && !emptyBlock[0].includes('hasManageTrash'), 'trash /empty must be restricted to global admins');
    assert.ok(cleanupBlock && !cleanupBlock[0].includes('hasManageTrash'), 'trash /cleanup must be restricted to global admins');

    const docSrc = fs.readFileSync('darc-cloud-backend/src/features/documents/documents.routes.js', 'utf8');
    const delBlock = docSrc.match(/app\.delete\('\/:id'[\s\S]*?canDelete = doc\.uploader_id/);
    assert.ok(delBlock && !delBlock[0].includes("'edit_tasks'"), 'DELETE /api/documents/:id must not allow edit_tasks to delete others files');

    const indexSrc = fs.readFileSync('darc-cloud-backend/src/index.js', 'utf8');
    assert.ok(!indexSrc.includes("app.use('/api/templates/*'"), 'index.js must not override dynamic template RBAC with hardcoded admin check');
  });
});
