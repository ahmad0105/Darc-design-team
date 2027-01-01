import test from 'node:test';
import assert from 'node:assert/strict';
import { state } from '../public/src/core/state.js';
import { can, isAdmin } from '../public/src/core/utils.js';
import { canAccessView } from '../public/src/core/router.js';

test('--- Permission-Gated Prefetching & Dynamic Role Modification Suite ---', async (t) => {

  await t.test('1. Unauthenticated state strictly blocks view access evaluation', () => {
    state.data = null;
    assert.strictEqual(isAdmin(), false, 'Anonymous user must not be admin');
    assert.strictEqual(can('view_reports'), false, 'Anonymous user must not have view_reports');
  });

  await t.test('2. Dynamic Role Permissions: Same role title with modified permissions array is evaluated dynamically', () => {
    // Scenario: User has custom role 'architect_level_1'
    state.data = {
      user: { id: 'usr_sarah', name: 'سارة المهندس', roleId: 'custom_arch_1' },
      role: {
        id: 'custom_arch_1',
        nameAr: 'مهندس معماري أول',
        nameEn: 'Senior Architect',
        // Admin initially did NOT grant reports, projects, or document management
        permissions: ['view_dashboard', 'create_tasks']
      }
    };

    assert.strictEqual(isAdmin(), false, 'Custom role is not admin');
    assert.strictEqual(can('view_dashboard'), true, 'Should have view_dashboard permission');
    assert.strictEqual(can('view_reports'), false, 'Should NOT have view_reports permission');
    assert.strictEqual(can('upload_documents'), false, 'Should NOT have upload_documents permission');

    // Verification: canAccessView evaluates dynamic array
    assert.strictEqual(canAccessView('dashboard'), true);
    assert.strictEqual(canAccessView('projects'), false, 'Projects view must be DENIED without view_projects');
    assert.strictEqual(canAccessView('reports'), false, 'Reports view must be DENIED');
    assert.strictEqual(canAccessView('documents'), false, 'Documents view must be DENIED without view_projects/task/doc permissions');

    // Admin now modifies permissions for the SAME role title (e.g. grants 'view_reports')
    state.data.role.permissions.push('view_reports');

    assert.strictEqual(can('view_reports'), true, 'Dynamically added permission must be immediately active');
    assert.strictEqual(canAccessView('reports'), true, 'canAccessView must immediately reflect modified permissions without page reload');

    // Admin now grants 'view_projects' (which grants both projects and documents views in parity with GET /api/documents)
    state.data.role.permissions.push('view_projects');
    assert.strictEqual(can('view_projects'), true);
    assert.strictEqual(canAccessView('projects'), true, 'canAccessView projects must now be ALLOWED');
    assert.strictEqual(canAccessView('documents'), true, 'canAccessView documents must now be ALLOWED via view_projects');

    // Admin now grants 'upload_documents' explicitly
    state.data.role.permissions.push('upload_documents');
    assert.strictEqual(can('upload_documents'), true);
    assert.strictEqual(canAccessView('documents'), true, 'canAccessView documents must remain ALLOWED');
  });

  await t.test('3. Admin role automatically bypasses and grants access to all views', () => {
    state.data = {
      user: { id: 'usr_ahmad', name: 'أحمد الهاشمي', roleId: 'admin' },
      role: {
        id: 'admin',
        nameAr: 'مدير النظام',
        nameEn: 'System Administrator',
        permissions: ['*']
      }
    };

    assert.strictEqual(isAdmin(), true, 'Must be identified as admin');
    assert.strictEqual(canAccessView('dashboard'), true);
    assert.strictEqual(canAccessView('projects'), true);
    assert.strictEqual(canAccessView('tasks'), true);
    assert.strictEqual(canAccessView('reports'), true);
    assert.strictEqual(canAccessView('documents'), true);
    assert.strictEqual(canAccessView('settings'), true);
    assert.strictEqual(canAccessView('templates'), true);
    assert.strictEqual(canAccessView('team'), true);
  });

  await t.test('4. Permission aliases are strictly respected (create_task <-> create_tasks, etc.)', () => {
    state.data = {
      user: { id: 'usr_test', roleId: 'custom_pm' },
      role: {
        id: 'custom_pm',
        permissions: ['create_task', 'manage_company']
      }
    };

    // Alias verification
    assert.strictEqual(can('create_tasks'), true, 'Singular/plural alias must match');
    assert.strictEqual(can('manage_settings'), true, 'manage_company -> manage_settings alias must match');
  });

});
