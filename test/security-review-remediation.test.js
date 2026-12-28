import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from '../darc-cloud-backend/node_modules/hono/dist/index.js';
import { validateSafeExternalUrl } from '../darc-cloud-backend/src/core/security.js';
import telemetryApp from '../darc-cloud-backend/src/features/telemetry/telemetry.routes.js';
import documentsApp from '../darc-cloud-backend/src/features/documents/documents.routes.js';
import projectsApp from '../darc-cloud-backend/src/features/projects/projects.routes.js';
import tasksApp from '../darc-cloud-backend/src/features/tasks/tasks.routes.js';

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Finding #1: database-restore.yml passes workflow inputs via env instead of direct shell interpolation', () => {
  const yml = read('.github/workflows/database-restore.yml');
  assert.match(yml, /DRY_RUN:\s*\$\{\{\s*github\.event\.inputs\.dry_run\s*\}\}/);
  assert.match(yml, /CONFIRMATION:\s*\$\{\{\s*github\.event\.inputs\.confirmation_phrase\s*\}\}/);
  assert.doesNotMatch(yml, /DRY_RUN="\$\{\{\s*github\.event\.inputs\.dry_run\s*\}\}"/);
  assert.doesNotMatch(yml, /CONFIRMATION="\$\{\{\s*github\.event\.inputs\.confirmation_phrase\s*\}\}"/);
  assert.match(yml, /Invalid dry_run input value/);
});

test('Finding #3: telemetry report-error ignores client fingerprint/solution and returns minimal ack (runtime)', async () => {
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.env = { ...(c.env || {}) };
    await next();
  });
  app.route('/api/telemetry', telemetryApp);

  const res = await app.request('http://localhost/api/telemetry/report-error', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fingerprint: 'attacker_probe_fp',
      suggestedSolution: 'injected phishing fix',
      errorType: 'TestRuntimeError',
      errorMessage: 'Runtime minimal ack verification'
    })
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(typeof body.message, 'string');
  assert.equal(body.fingerprint, undefined, 'Must not echo fingerprint');
  assert.equal(body.incident, undefined, 'Must not leak incident object');
  assert.equal(body.suggestedSolution, undefined, 'Must not leak suggestedSolution');

  const service = read('darc-cloud-backend/src/features/telemetry/telemetry.service.js');
  assert.doesNotMatch(service, /const fingerprint = report\.fingerprint \|\|/);
});

test('Finding #5: chunk upload re-verifies authorizeAndVerifyUploadTarget even with valid x-upload-token', () => {
  const docs = read('darc-cloud-backend/src/features/documents/documents.routes.js');
  const idx = docs.indexOf("const uploadTokenHeader = c.req.header('x-upload-token');");
  assert.ok(idx !== -1, 'Expected chunk upload x-upload-token block');
  const slice = docs.slice(idx, idx + 700);
  assert.match(slice, /authorizeAndVerifyUploadTarget\(supabase,\s*userId,\s*roleId,\s*tokenCheck\.projectId,\s*taskId\)/);
});

test('Finding #7: project update enforces manage_project_members and validates active members BEFORE mutating project row (runtime)', async () => {
  let projectRowUpdated = false;
  const db = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        in() { return q; },
        is() { return q; },
        neq() { return q; },
        limit() { return q; },
        update() { if (table === 'projects') projectRowUpdated = true; return q; },
        upsert() { return Promise.resolve({ data: [], error: null }); },
        delete() { return q; },
        maybeSingle() {
          if (table === 'projects') return Promise.resolve({ data: { id: 'prj_7', manager_id: 'usr_pm', name_ar: 'مشروع 7' }, error: null });
          if (table === 'project_members') return Promise.resolve({ data: { project_id: 'prj_7', role_id: 'editor' }, error: null });
          if (table === 'roles') return Promise.resolve({ data: { id: 'editor', permissions: ['edit_projects'] }, error: null });
          return Promise.resolve({ data: null, error: null });
        },
        then(resolve) {
          if (table === 'roles') return resolve({ data: [{ id: 'editor', permissions: ['edit_projects'] }], error: null });
          if (table === 'users') return resolve({ data: [{ id: 'usr_inactive', status: 'inactive', deleted_at: null }], error: null });
          return resolve({ data: [], error: null });
        }
      };
      return q;
    }
  };

  // 1. User with edit_projects but WITHOUT manage_project_members is rejected with 403
  const nonMgrApp = new Hono();
  nonMgrApp.use('*', async (c, next) => {
    c.set('userId', 'usr_ed');
    c.set('roleId', 'editor');
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db };
    await next();
  });
  nonMgrApp.route('/api/projects', projectsApp);
  const res403 = await nonMgrApp.request('http://localhost/api/projects/prj_7', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ memberIds: ['usr_ed', 'usr_other'] })
  });
  assert.equal(res403.status, 403);
  assert.equal(projectRowUpdated, false);

  // 2. Admin passing an inactive user fails with 400 BEFORE updating projects row
  const adminApp = new Hono();
  adminApp.use('*', async (c, next) => {
    c.set('userId', 'usr_admin');
    c.set('roleId', 'admin');
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db };
    await next();
  });
  adminApp.route('/api/projects', projectsApp);
  const res400 = await adminApp.request('http://localhost/api/projects/prj_7', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nameAr: 'اسم جديد', memberIds: ['usr_inactive'] })
  });
  assert.equal(res400.status, 400);
  assert.equal(projectRowUpdated, false, 'projects row must not be mutated when memberIds validation fails');
});

test('Finding #9: restore-from-gdrive.mjs fails closed when .sha256 integrity file is missing or malformed', () => {
  const restore = read('.github/scripts/restore-from-gdrive.mjs');
  assert.match(restore, /Missing required \.sha256 integrity file/);
  assert.match(restore, /Invalid \.sha256 checksum format/);
  assert.doesNotMatch(restore, /Proceeding with caution/);
});

test('Finding #10 & #12: tasks.routes.js rejects unauthorized done approval (403) and non-member assignment (400) at runtime', async () => {
  const db = {
    from(table) {
      const filters = [];
      const q = {
        select() { return q; },
        eq(c, v) { filters.push(r => r[c] === v); return q; },
        in(c, vs) { filters.push(r => Array.isArray(vs) && vs.includes(r[c])); return q; },
        is(c, v) { filters.push(r => v === null ? (r[c] == null) : r[c] === v); return q; },
        maybeSingle() {
          if (table === 'projects') return Promise.resolve({ data: { id: 'prj_10', manager_id: 'usr_pm', deleted_at: null }, error: null });
          if (table === 'project_members') return Promise.resolve({ data: { project_id: 'prj_10', role_id: 'member' }, error: null });
          if (table === 'roles') return Promise.resolve({ data: { id: 'member', permissions: ['create_tasks', 'edit_tasks'] }, error: null });
          return Promise.resolve({ data: null, error: null });
        },
        then(resolve) {
          if (table === 'roles') return resolve({ data: [{ id: 'member', permissions: ['create_tasks', 'edit_tasks'] }], error: null });
          if (table === 'users') {
            const rows = [{ id: 'usr_outsider', role_id: 'member', status: 'active', deleted_at: null }];
            return resolve({ data: rows.filter(r => filters.every(f => f(r))), error: null });
          }
          if (table === 'project_members') return resolve({ data: [], error: null });
          return resolve({ data: [], error: null });
        }
      };
      return q;
    }
  };

  const memberApp = new Hono();
  memberApp.use('*', async (c, next) => {
    c.set('userId', 'usr_mem');
    c.set('roleId', 'member');
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db };
    await next();
  });
  memberApp.route('/api/tasks', tasksApp);

  // Finding #10: member without approve_tasks cannot create a task with status='done'
  const resDone = await memberApp.request('http://localhost/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId: 'prj_10', titleAr: 'مهمة منجزة', status: 'done' })
  });
  assert.equal(resDone.status, 403);

  // Finding #12: non-member cannot be assigned to a project task
  const adminApp = new Hono();
  adminApp.use('*', async (c, next) => {
    c.set('userId', 'usr_admin');
    c.set('roleId', 'admin');
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db };
    await next();
  });
  adminApp.route('/api/tasks', tasksApp);
  const resAssign = await adminApp.request('http://localhost/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId: 'prj_10', titleAr: 'مهمة خارجية', assigneeId: 'usr_outsider' })
  });
  assert.equal(resAssign.status, 400);
});

test('Finding #13: validateSafeExternalUrl rejects HTTP by default and accepts HTTPS', () => {
  const httpRes = validateSafeExternalUrl('http://example.com/webhook');
  assert.equal(httpRes.ok, false);
  const httpsRes = validateSafeExternalUrl('https://example.com/webhook');
  assert.equal(httpsRes.ok, true);
  const devHttpRes = validateSafeExternalUrl('http://example.com/webhook', { allowInsecureHttp: true });
  assert.equal(devHttpRes.ok, true);
});

test('Bonus #14: upload-to-gdrive.mjs retention purge restricts deletions strictly to darc_backup_* artifacts', () => {
  const upload = read('.github/scripts/upload-to-gdrive.mjs');
  assert.match(upload, /const BACKUP_FILE_RE = \/\^darc_backup_\.\*\\\.sql\\\.gz\\\.enc\(\\\.sha256\)\?\$\/;/);
  assert.match(upload, /if \(!file\.name \|\| !BACKUP_FILE_RE\.test\(file\.name\)\)/);
});

test('Alert 6: document finalization rejects admin without valid signed upload session token (runtime)', async () => {
  const db = {
    from(table) {
      const q = {
        select() { return q; },
        eq() { return q; },
        ilike() { return q; },
        is() { return q; },
        maybeSingle() {
          if (table === 'projects') return Promise.resolve({ data: { id: 'prj_doc', manager_id: 'usr_admin', deleted_at: null }, error: null });
          return Promise.resolve({ data: null, error: null });
        },
        then(resolve) { return resolve({ data: [], error: null }); }
      };
      return q;
    }
  };
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', 'usr_admin');
    c.set('roleId', 'admin');
    c.set('supabase', db);
    c.env = { ...(c.env || {}), _db: db, JWT_SECRET: 'test_jwt_secret_1234567890' };
    await next();
  });
  app.route('/api/documents', documentsApp);

  const res = await app.request('http://localhost/api/documents/finalize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      driveFileId: 'drv_valid_id_12345678',
      projectId: 'prj_doc',
      compiledName: 'plan.pdf',
      mimeType: 'application/pdf',
      size: 1024
    })
  });
  assert.equal(res.status, 403, 'Admin without signed uploadToken must be rejected with 403');

  const events = read('public/src/core/events.js');
  const finIdx = events.indexOf("api('/api/documents/finalize', {");
  const finCall = events.slice(events.indexOf("api('/api/documents/finalize', {", finIdx + 1), events.indexOf("api('/api/documents/finalize', {", finIdx + 1) + 500);
  assert.match(finCall, /x-upload-token/);
  assert.match(finCall, /sessionUrl/);
  assert.match(finCall, /uploadToken/);
});

test('Alert 9: database-backup.yml uses AES-256-GCM (DARCGCM1) and restore-from-gdrive.mjs dual-reads legacy CBC', () => {
  const backupYml = read('.github/workflows/database-backup.yml');
  const restore = read('.github/scripts/restore-from-gdrive.mjs');
  assert.match(backupYml, /aes-256-gcm/);
  assert.match(backupYml, /DARCGCM1/);
  assert.match(backupYml, /setAAD/);
  assert.match(restore, /decryptAuthenticatedGCM/);
  assert.match(restore, /setAuthTag/);
  assert.match(restore, /decryptOpenSSLPBKDF2/);
});

test('Alert 4: SQL migration files scope users, comments, and task_history without broad authenticated CRUD grants', () => {
  const master = read('darc-cloud-backend/supabase_master_enterprise_suite.sql');
  const linter = read('darc-cloud-backend/supabase_fix_all_linter_issues.sql');
  const harden = read('darc-cloud-backend/supabase_rls_scope_hardening.sql');
  assert.doesNotMatch(master, /CREATE POLICY users_select_policy ON users FOR SELECT USING \(true\)/);
  assert.doesNotMatch(master, /CREATE POLICY comments_select_policy ON comments FOR SELECT USING \(true\)/);
  assert.doesNotMatch(master, /GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated/);
  assert.doesNotMatch(linter, /CREATE POLICY users_select_policy ON users FOR SELECT USING \(true\)/);
  assert.doesNotMatch(linter, /CREATE POLICY comments_select_policy ON comments FOR SELECT USING \(true\)/);
  assert.match(harden, /DROP POLICY IF EXISTS "users_select_policy" ON public\.users/);
  assert.match(harden, /DROP POLICY IF EXISTS "comments_select_policy" ON public\.comments/);
  assert.match(harden, /DROP POLICY IF EXISTS "task_history_select_policy" ON public\.task_history/);
  assert.doesNotMatch(master, /CREATE POLICY company_select_policy ON company FOR SELECT USING \(true\)/);
  assert.match(harden, /REVOKE SELECT ON TABLE public\.company FROM anon, authenticated/);
  assert.match(harden, /CREATE POLICY "company_select_admin_only"/);
});

test('Alert 2: Realtime fails closed without darc_live or public CDC fallbacks', () => {
  const indexSrc = read('darc-cloud-backend/src/index.js');
  const docsSrc = read('darc-cloud-backend/src/features/documents/documents.routes.js');
  const rtSrc = read('public/src/core/realtime.js');
  assert.doesNotMatch(indexSrc, /topic:\s*'darc_live'/);
  assert.doesNotMatch(docsSrc, /topic:\s*'darc_live'/);
  assert.doesNotMatch(rtSrc, /realtime:darc_live/);
  assert.doesNotMatch(rtSrc, /realtime:public:/);
  const authCheckIdx = rtSrc.indexOf('if (!rtAuth?.configured || !rtAuth.token)');
  const wsInitIdx = rtSrc.indexOf('const ws = new WebSocket(SUPABASE_WS_ENDPOINT)');
  assert.ok(authCheckIdx !== -1 && wsInitIdx !== -1 && authCheckIdx < wsInitIdx, 'Realtime must verify private token before opening WebSocket');
});

test('Alert 9b: restore-from-gdrive.mjs enforces explicit legacy AES-256-CBC transition cutoff', () => {
  const restore = read('.github/scripts/restore-from-gdrive.mjs');
  assert.match(restore, /const LEGACY_CBC_CUTOFF_ISO = '2027-01-20T00:00:00Z';/);
  assert.match(restore, /Legacy AES-256-CBC archives are rejected after transition cutoff/);
});
