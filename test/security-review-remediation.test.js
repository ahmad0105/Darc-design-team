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
