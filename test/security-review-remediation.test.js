import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validateSafeExternalUrl } from '../darc-cloud-backend/src/core/security.js';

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

test('Finding #3: telemetry report-error ignores client fingerprint and returns minimal ack', () => {
  const service = read('darc-cloud-backend/src/features/telemetry/telemetry.service.js');
  const routes = read('darc-cloud-backend/src/features/telemetry/telemetry.routes.js');
  assert.doesNotMatch(service, /const fingerprint = report\.fingerprint \|\|/);
  assert.match(service, /const fingerprint = generateErrorFingerprint\(/);
  const start = routes.indexOf("app.post('/report-error'");
  assert.ok(start !== -1, 'Expected /report-error handler');
  const handler = routes.slice(start, start + 3500);
  assert.doesNotMatch(handler, /\.\.\.demoRes/);
  assert.doesNotMatch(handler, /\.\.\.result\s*\}/);
  assert.match(handler, /suggestedSolution:\s*_ignoredSolution/);
});

test('Finding #5: chunk upload re-verifies authorizeAndVerifyUploadTarget even with valid x-upload-token', () => {
  const docs = read('darc-cloud-backend/src/features/documents/documents.routes.js');
  const idx = docs.indexOf("const uploadTokenHeader = c.req.header('x-upload-token');");
  assert.ok(idx !== -1, 'Expected chunk upload x-upload-token block');
  const slice = docs.slice(idx, idx + 700);
  assert.match(slice, /authorizeAndVerifyUploadTarget\(supabase,\s*userId,\s*roleId,\s*tokenCheck\.projectId,\s*taskId\)/);
});

test('Finding #7: project update enforces manage_project_members, active users, and non-destructive upsert-first sync', () => {
  const projects = read('darc-cloud-backend/src/features/projects/projects.routes.js');
  assert.match(projects, /'manage_project_members'/);
  assert.match(projects, /u\.status === 'active'/);
  const validateMembersIdx = projects.indexOf('let validatedNewMemberIds = null;');
  const updateProjIdx = projects.indexOf("await supabase.from('projects').update(updates)");
  assert.ok(validateMembersIdx !== -1 && updateProjIdx !== -1 && validateMembersIdx < updateProjIdx, 'memberIds/manager_id must be validated before updating projects row');
  const upsertIdx = projects.indexOf('.upsert(memberRows');
  const deleteIdx = projects.indexOf(".delete()\n        .eq('project_id', projectId)\n        .in('user_id', toRemove)");
  assert.ok(upsertIdx !== -1 && deleteIdx !== -1 && upsertIdx < deleteIdx, 'upsert must occur before deleting removed members');
});

test('Finding #9: restore-from-gdrive.mjs fails closed when .sha256 integrity file is missing or malformed', () => {
  const restore = read('.github/scripts/restore-from-gdrive.mjs');
  assert.match(restore, /Missing required \.sha256 integrity file/);
  assert.match(restore, /Invalid \.sha256 checksum format/);
  assert.doesNotMatch(restore, /Proceeding with caution/);
});

test('Finding #10: tasks.routes.js enforces canApproveTaskCompletion on create, bulk update, and PATCH', () => {
  const tasks = read('darc-cloud-backend/src/features/tasks/tasks.routes.js');
  const matches = tasks.match(/canApproveTaskCompletion\(/g) || [];
  assert.ok(matches.length >= 4, `Expected definition + 3 call sites (create, bulk, patch), got ${matches.length}`);
});

test('Finding #12: validateActiveUsers checks project membership when projectId is passed', () => {
  const tasks = read('darc-cloud-backend/src/features/tasks/tasks.routes.js');
  assert.match(tasks, /async function validateActiveUsers\(supabase,\s*userIds = \[\],\s*projectId = null\)/);
  assert.match(tasks, /validateActiveUsers\(supabase,\s*\[assigneeId,\s*reviewerId,\s*approverId\]\.filter\(Boolean\),\s*projectId\)/);
  assert.match(tasks, /validateActiveUsers\(supabase,\s*changedUserFks,\s*task\.project_id\)/);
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

test('Alert 6: document finalization enforces Drive parent verification and signed upload session token for all callers', () => {
  const docs = read('darc-cloud-backend/src/features/documents/documents.routes.js');
  const events = read('public/src/core/events.js');
  assert.doesNotMatch(docs, /if \(!hasVerifiedUploadToken && roleId !== 'admin' && userId !== 'usr_ahmad'\)/);
  assert.match(docs, /if \(c\.env\?\.JWT_SECRET && !hasVerifiedUploadToken\)/);
  assert.match(docs, /if \(!fileExists \|\| !parentMatches\)/);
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
