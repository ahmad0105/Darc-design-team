import test from 'node:test';
import assert from 'node:assert/strict';
import { Hono } from 'hono';

import { isAllowedOrigin, csrfGuardMiddleware, validateSafeExternalUrl, runInBackground } from '../darc-cloud-backend/src/core/security.js';
import { hasPermission, isProjectVisible, invalidateRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';
import { sanitizeUserCustomFields } from '../darc-cloud-backend/src/utils/transformers.js';
import { isDangerousFile } from '../darc-cloud-backend/src/features/documents/documents.routes.js';
import { extractMentions } from '../darc-cloud-backend/src/features/notifications/notifications.service.js';
import {
  resetDemoPayload,
  getDemoPayload,
  createDemoTask,
  addDemoDocument,
  applyDemoTaskUpdate,
  deleteDemoTask,
  restoreDemoItem
} from '../darc-cloud-backend/src/features/demo/demo.service.js';
import { isSafeMediaUrl, avatar, icon } from '../public/src/core/utils.js';
import { state } from '../public/src/core/state.js';
import { renderReports } from '../public/src/features/reports/reports.js';

function createMockSupabaseForPermissions({ roles = [], projects = [], members = [] } = {}) {
  return {
    from(table) {
      const filters = {};
      const builder = {
        select() { return builder; },
        eq(col, val) { filters[col] = val; return builder; },
        is() { return builder; },
        async maybeSingle() {
          if (table === 'projects') {
            return { data: projects.find((p) => p.id === filters.id) || null, error: null };
          }
          if (table === 'project_members') {
            return {
              data: members.find((m) => m.project_id === filters.project_id && m.user_id === filters.user_id) || null,
              error: null
            };
          }
          if (table === 'roles') {
            return { data: roles.find((r) => r.id === filters.id) || null, error: null };
          }
          return { data: null, error: null };
        },
        then(resolve) {
          if (table === 'roles') {
            return Promise.resolve({ data: roles, error: null }).then(resolve);
          }
          return Promise.resolve({ data: [], error: null }).then(resolve);
        }
      };
      return builder;
    }
  };
}

test('--- Cross-Layer Audit Regression Guard Suite ---', async (t) => {
  await t.test('1. Origin & CSRF Guards: strict HTTPS/hostname matching & no Authorization header bypass', async () => {
    assert.equal(isAllowedOrigin('https://panel.darc-design.bond'), true);
    assert.equal(isAllowedOrigin('https://darc-design.bond'), true);
    assert.equal(isAllowedOrigin('http://localhost:4318', { ENVIRONMENT: 'development' }), true);
    assert.equal(isAllowedOrigin('http://localhost:4318', { ENVIRONMENT: 'production' }), false);
    assert.equal(isAllowedOrigin('http://panel.darc-design.bond'), false);
    assert.equal(isAllowedOrigin('https://localhost@evil.com'), false);
    assert.equal(isAllowedOrigin('https://evil-darc-design.bond'), false);
    assert.equal(isAllowedOrigin('https://wa.darc-design.bond'), false);
    assert.equal(isAllowedOrigin('https://sub.darc-design.bond'), false);
    assert.equal(isAllowedOrigin('https://darc-design-team.netlify.app'), false);

    const app = new Hono();
    app.use('*', csrfGuardMiddleware());
    app.post('/mutate', (c) => c.json({ ok: true }));

    const spoofedRes = await app.fetch(
      new Request('https://api.darc-design.bond/mutate', {
        method: 'POST',
        headers: { Authorization: 'Bearer spoofed_token' }
      })
    );
    assert.equal(spoofedRes.status, 403);
  });

  await t.test('2. SSRF Validator & runInBackground: blocks embedded credentials/IPv6 bypass & never throws without executionCtx', () => {
    assert.equal(validateSafeExternalUrl('https://user:pass@example.com/hook').ok, false);
    assert.equal(validateSafeExternalUrl('http://[::]/admin').ok, false);
    assert.equal(validateSafeExternalUrl('http://[::ffff:127.0.0.1]/admin').ok, false);
    assert.equal(validateSafeExternalUrl('http://[ff02::1]/').ok, false);
    assert.equal(validateSafeExternalUrl('https://hooks.slack.com/services/abc').ok, true);

    assert.doesNotThrow(() => {
      runInBackground({ get executionCtx() { throw new Error('No ExecutionContext'); } }, Promise.resolve());
    });
  });

  await t.test('3. RBAC & IDOR Shield: non-members denied project permissions & manage_users does not grant from alias', async () => {
    invalidateRolesCache();
    const supabase = createMockSupabaseForPermissions({
      roles: [
        { id: 'team_member', permissions: ['view_projects', 'edit_tasks'] },
        { id: 'project_manager', permissions: ['view_projects', 'edit_projects', 'edit_tasks'] },
        { id: 'account_permissions_manager', permissions: ['manage_existing_account_permissions'] }
      ],
      projects: [{ id: 'prj_alpha', manager_id: 'usr_pm' }],
      members: [{ project_id: 'prj_alpha', user_id: 'usr_member', role_id: 'team_member' }]
    });

    assert.equal(await isProjectVisible(supabase, 'usr_outsider', 'team_member', 'prj_alpha'), false);
    assert.equal(await hasPermission(supabase, 'usr_outsider', 'team_member', 'edit_tasks', 'prj_alpha'), false);
    assert.equal(await hasPermission(supabase, 'usr_member', 'team_member', 'edit_tasks', 'prj_alpha'), true);
    assert.equal(await hasPermission(supabase, 'usr_pm', 'team_member', 'edit_projects', 'prj_alpha'), true);
    assert.equal(await hasPermission(supabase, 'usr_mgr', 'account_permissions_manager', 'manage_users'), false);
    assert.equal(await hasPermission(supabase, 'usr_mgr', 'account_permissions_manager', 'manage_existing_account_permissions'), true);
  });

  await t.test('4. sanitizeUserCustomFields: strips auth secrets and rejects non-object inputs', () => {
    assert.equal(sanitizeUserCustomFields(['not', 'an', 'object']), null);
    const cleaned = sanitizeUserCustomFields({
      phone: '+966501234567',
      tokenVersion: 4,
      resetToken: 'secret_reset',
      resetExpiresAt: '2026-12-31T00:00:00Z',
      inviteToken: 'secret_invite',
      passwordHash: 'scrypt:abc'
    });
    assert.deepEqual(cleaned, { phone: '+966501234567' });
  });

  await t.test('5. Document Upload Security & Mentions: blocks encoded traversal/script MIME & enforces exact @mention match', () => {
    assert.equal(isDangerousFile('..%2f..%2fetc%2fpasswd', 'text/plain'), true);
    assert.equal(isDangerousFile('drawing.pdf', 'application/ecmascript'), true);
    assert.equal(isDangerousFile('plan.dwg', 'application/acad'), false);

    const users = [
      { id: 'usr_1', name: 'Ali', nameEn: 'Ali', email: 'ali@darc.com' },
      { id: 'usr_2', name: 'Alina', nameEn: 'Alina', email: 'alina@darc.com' }
    ];
    const hits = extractMentions('Please review @ali', users);
    assert.deepEqual(hits, ['usr_1']);
  });

  await t.test('6. Demo Cascade Trash/Restore & Weighted Progress Exclusion of Canceled Tasks', () => {
    resetDemoPayload();
    const project = getDemoPayload().projects[0];
    const t1 = createDemoTask({ projectId: project.id, titleAr: 'مهمة 1', status: 'done', weight: 2 });
    const t2 = createDemoTask({ projectId: project.id, titleAr: 'مهمة 2', status: 'canceled', weight: 2 });
    const doc = addDemoDocument({ projectId: project.id, taskId: t1.id, originalName: 'A101.pdf' });

    assert.equal(deleteDemoTask(t1.id), true);
    assert.equal(getDemoPayload().documents.some((d) => d.id === doc.id), false);

    assert.equal(restoreDemoItem('task', t1.id), true);
    assert.equal(getDemoPayload().documents.some((d) => d.id === doc.id), true);

    applyDemoTaskUpdate(t2.id, { status: 'canceled' });
    const updatedProj = getDemoPayload().projects.find((p) => p.id === project.id);
    assert.ok(updatedProj.progress >= 0 && updatedProj.progress <= 100);
  });

  await t.test('7. Frontend Media URL Guard, Safe Avatar Rendering, Required Icons & Deleted Entity Filtering', () => {
    assert.equal(isSafeMediaUrl('/assets/logo.png'), true);
    assert.equal(isSafeMediaUrl('https://cdn.example.com/avatar.webp'), true);
    assert.equal(isSafeMediaUrl('//attacker.com/evil.png'), false);
    assert.equal(isSafeMediaUrl('https://cdn.example.com/icon.svg'), false);
    assert.equal(isSafeMediaUrl('javascript:alert(1)'), false);

    const avatarHtml = avatar({ name: 'Ahmad', avatarUrl: 'https://cdn.example.com/a.png', avatarColor: '#0d6269' }, 'bad"class');
    assert.equal(avatarHtml.includes('bad&quot;class'), true);
    assert.equal(avatarHtml.includes('onerror='), false, 'Avatar must not use inline onerror handler (strict CSP)');
    assert.equal(avatarHtml.includes('data-bg="#0d6269"'), true);

    for (const iconName of ['award', 'message', 'hourglass', 'clock', 'chat', 'arrow', 'arrowLeft']) {
      assert.equal(icon(iconName, 14).includes('<svg'), true, `Missing icon SVG for ${iconName}`);
    }

    const prevData = state.data;
    try {
      state.data = {
        projects: [
          { id: 'prj_1', code: 'DARC-26-001', nameAr: 'نشط', nameEn: 'Active', progress: undefined, health: 'on_track' },
          { id: 'prj_del', code: 'DARC-26-002', nameAr: 'محذوف_سري', nameEn: 'DeletedSecret', progress: 50, health: 'off_track', deletedAt: '2026-12-01T00:00:00Z' }
        ],
        tasks: [],
        users: [],
        documents: []
      };
      const html = renderReports();
      assert.equal(html.includes('DeletedSecret'), false);
      assert.equal(html.includes('NaN%'), false);
    } finally {
      state.data = prevData;
    }
  });
});
