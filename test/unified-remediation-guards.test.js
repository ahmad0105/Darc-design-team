import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';
import { resolveAuthHashRoute } from '../public/src/core/utils.js';
import telemetryApp from '../darc-cloud-backend/src/features/telemetry/telemetry.routes.js';
import { recordErrorIncident, getIncidentsPerUser } from '../darc-cloud-backend/src/features/telemetry/telemetry.service.js';
import { createBatchNotifications } from '../darc-cloud-backend/src/features/notifications/notifications.service.js';
import { sendIncidentAlertEmail } from '../darc-cloud-backend/src/features/email/email.service.js';

test('Stage 1 Guard: CI/CD workflows enforce least-privilege permissions, encrypted pre-restore snapshot, and boolean inputs.dry_run', () => {
  const wfDir = path.resolve('.github/workflows');
  for (const file of fs.readdirSync(wfDir).filter((f) => f.endsWith('.yml'))) {
    const src = fs.readFileSync(path.join(wfDir, file), 'utf8');
    assert.match(src, /^permissions:\s*\n\s+contents:\s*read/m, `${file} must declare permissions: contents: read`);
  }

  const restoreYml = fs.readFileSync(path.join(wfDir, 'database-restore.yml'), 'utf8');
  assert.doesNotMatch(restoreYml, /!github\.event\.inputs\.dry_run/, 'database-restore.yml must use !inputs.dry_run (boolean)');
  assert.match(restoreYml, /DARCGCM1/, 'database-restore.yml must encrypt pre-restore safety snapshot with DARCGCM1');
  assert.doesNotMatch(restoreYml, /path:\s*pre_restore_safety_snapshot_\*\.sql\.gz\s*$/m, 'Pre-restore artifact must never upload plaintext .sql.gz');

  const restoreSh = fs.readFileSync(path.resolve('.github/scripts/restore-backup.sh'), 'utf8');
  assert.match(restoreSh, /if \[ ! -f "\$CHECKSUM_FILE" \]/, 'restore-backup.sh must fail closed when .sha256 is missing');
  assert.match(restoreSh, /DARCGCM1/, 'restore-backup.sh must decrypt DARCGCM1 AES-256-GCM backups');
});

test('Stage 2 Guard: Backend fail-closed step-up, chunk upload token, production Turnstile, Vault impersonation block & hardened IP', () => {
  const passkeysSrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/auth/passkeys.routes.js'), 'utf8');
  assert.match(passkeysSrc, /if \(!authTime\) return false;/, 'isStepUpFresh must fail closed when authTime is missing');

  const vaultSrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/vault/vault.routes.js'), 'utf8');
  assert.match(vaultSrc, /VAULT_E02_IMPERSONATION_BLOCKED/, 'Vault routes must block impersonated sessions');

  const docsSrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/documents/documents.routes.js'), 'utf8');
  assert.match(docsSrc, /if \(c\.env\?\.JWT_SECRET && !uploadTokenHeader\)/, 'PUT /api/documents/chunk must require x-upload-token when JWT_SECRET is set');

  const indexSrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/index.js'), 'utf8');
  assert.match(indexSrc, /TURNSTILE_MISCONFIGURED/, 'Production login must fail closed (503) if TURNSTILE_SECRET_KEY is missing');

  const telemetrySrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/telemetry/telemetry.routes.js'), 'utf8');
  assert.match(telemetrySrc, /import \{ getClientIp \} from '\.\.\/\.\.\/core\/rate-limit\.js';/, 'telemetry.routes.js must reuse hardened getClientIp');
});

test('Stage 3 Guard: resolveAuthHashRoute, unauth logout flush, no top-level events hashchange, activation POST, and SW anti-poisoning', () => {
  assert.deepEqual(resolveAuthHashRoute('#activate?token=abc123'), { mode: 'activate', token: 'abc123' });
  assert.deepEqual(resolveAuthHashRoute('#activate=tok_eq_1'), { mode: 'activate', token: 'tok_eq_1' });
  assert.deepEqual(resolveAuthHashRoute('#reset=tok_rst_2'), { mode: 'reset', token: 'tok_rst_2' });
  assert.deepEqual(resolveAuthHashRoute('', '?activate=qs_tok_3'), { mode: 'activate', token: 'qs_tok_3' });
  assert.deepEqual(resolveAuthHashRoute('', '?reset=qs_rst_4'), { mode: 'reset', token: 'qs_rst_4' });
  assert.deepEqual(resolveAuthHashRoute('#forgot'), { mode: 'forgot', token: '' });

  const appSrc = fs.readFileSync(path.resolve('public/app.js'), 'utf8');
  assert.match(appSrc, /flushPendingLogout/, 'app.js must flush pending offline logout on unauth boot');
  assert.match(appSrc, /window\.renderLogin = renderLogin/, 'app.js must expose window.renderLogin early');

  const eventsSrc = fs.readFileSync(path.resolve('public/src/core/events.js'), 'utf8');
  assert.match(eventsSrc, /export function bindWorkspaceDomListeners\(\)/, 'events.js must wrap DOM/window listeners inside bindWorkspaceDomListeners()');

  const authSrc = fs.readFileSync(path.resolve('public/src/features/auth/auth.js'), 'utf8');
  assert.match(authSrc, /<form id="activation-form" method="post">/, '#activation-form must declare method="post"');

  const apiSrc = fs.readFileSync(path.resolve('public/src/core/api.js'), 'utf8');
  assert.match(apiSrc, /\/api\/auth\/passkey\/login\//, 'api.js must exempt public auth endpoints from cross-tab logout broadcast on 401');

  const swSrc = fs.readFileSync(path.resolve('static/sw.js'), 'utf8');
  assert.match(swSrc, /const isHtmlFallback = ct\.includes\('text\/html'\)/, 'sw.js must refuse to cache text/html SPA fallback under /assets/');
  assert.match(swSrc, /!cc\.includes\('no-store'\)/, 'sw.js must respect Cache-Control: no-store');
});

test('Stage 4 & 5 Guard: CSS cascade DOM order, print media guard, clone-form safety, shortcut auth guard, and export hardening', () => {
  const distIndex = fs.readFileSync(path.resolve('dist/index.html'), 'utf8');
  const coreBootCssMatch = distIndex.match(/href="\/assets\/core-boot-[^"]+\.css"/);
  const wsBundleSrc = fs.readFileSync(path.resolve('public/src/styles/workspace-bundle.css'), 'utf8');
  assert.ok(coreBootCssMatch, 'dist/index.html must load core-boot CSS in <head>');
  assert.ok(
    !distIndex.match(/href="\/assets\/main-[^"]+\.css"/),
    'dist/index.html must NOT render-block login with deferred workspace main CSS'
  );
  assert.ok(
    wsBundleSrc.indexOf('settings.css') < wsBundleSrc.indexOf('dark.css') &&
    wsBundleSrc.indexOf('dark.css') < wsBundleSrc.indexOf('responsive.css'),
    'workspace-bundle.css must preserve settings -> dark -> responsive cascade order'
  );

  const wsCss = fs.readFileSync(path.resolve('public/src/styles/workspace.css'), 'utf8');
  assert.match(wsCss, /@media screen and \(max-width: 880px\)/, 'workspace.css mobile board rule must be scoped to screen so @media print is preserved');

  const modalsSrc = fs.readFileSync(path.resolve('public/src/features/projects/project-modals.js'), 'utf8');
  assert.doesNotMatch(modalsSrc, /nameEn:\s*form\.nameEn\.value/, 'clone-form must safely optional-chain form.nameEn');
  assert.doesNotMatch(modalsSrc, /setTimeout\(/, 'openProjectModal must wire listeners synchronously without setTimeout race');

  const omniSrc = fs.readFileSync(path.resolve('public/src/features/dashboard/omnisearch.js'), 'utf8');
  assert.match(omniSrc, /if \(!state\.data\?\.user \|\| state\.view === 'login'\) return;/, 'setupGlobalShortcuts must exit when logged out');

  const exportsSrc = fs.readFileSync(path.resolve('public/src/features/projects/project-exports.js'), 'utf8');
  assert.match(exportsSrc, /esc\(sanitizeForSpreadsheet\(company\.displayName\)\)/, 'XLS exports must sanitize company.displayName against formula injection');
  assert.match(exportsSrc, /id="print-preview-iframe" sandbox="allow-same-origin allow-modals"/, 'Print preview iframe must include sandbox attribute');
});

test('Stage 6 Guard: Technical reports stealth usr_ahmad isolation, anti-spoofing, secret scrubbing, and alert channel safety', async () => {
  const insertedAudits = [];
  const insertedNotifs = [];
  const db = {
    from(table) {
      return {
        select() { return this; },
        eq() { return this; },
        order() { return this; },
        limit() {
          if (table === 'audit_logs') {
            return Promise.resolve({
              data: [
                {
                  id: 'aud_ahmad_inc',
                  user_id: 'usr_ahmad',
                  action: 'error_incident',
                  entity_type: 'incident',
                  entity_id: 'inc_ahmad_secret_1',
                  created_at: new Date().toISOString(),
                  details: {
                    id: 'inc_ahmad_secret_1',
                    userId: 'usr_ahmad',
                    userName: 'Ahmad',
                    userEmail: 'ahmad@darc-design.bond',
                    errorType: 'TestStealthErr',
                    errorMessage: 'Internal stealth check',
                    status: 'active',
                    timestamp: new Date().toISOString()
                  }
                }
              ],
              error: null
            });
          }
          return Promise.resolve({ data: [], error: null });
        },
        then(resolve) {
          if (table === 'users') {
            return resolve({
              data: [
                { id: 'usr_ahmad', name: 'Ahmad', email: 'ahmad@darc-design.bond', role_id: 'admin', status: 'active' },
                { id: 'usr_mgr', name: 'Manager', email: 'mgr@darc-design.bond', role_id: 'admin', status: 'active' }
              ],
              error: null
            });
          }
          return resolve({ data: [], error: null });
        },
        insert(rows) {
          if (table === 'audit_logs') insertedAudits.push(...rows);
          if (table === 'notifications') insertedNotifs.push(...rows);
          return Promise.resolve({ data: rows, error: null });
        }
      };
    }
  };

  // 1. Stealth usr_ahmad must NEVER appear in getIncidentsPerUser for non-Ahmad viewer
  const mgrView = await getIncidentsPerUser(db, null, false, {}, 'usr_mgr');
  assert.ok(!mgrView.users.some((u) => u.userId === 'usr_ahmad'), 'Non-Ahmad admin must not see usr_ahmad in diagnostics users');
  assert.ok(!mgrView.incidents.some((i) => i.userId === 'usr_ahmad' || i.id === 'inc_ahmad_secret_1'), 'Non-Ahmad admin must not see usr_ahmad incidents');
  const filteredMgrView = await getIncidentsPerUser(db, 'usr_ahmad', false, {}, 'usr_mgr');
  assert.equal(filteredMgrView.incidents.length, 0, 'Filtering userId=usr_ahmad by another user must return 0 incidents');

  // Ahmad himself sees his own incidents
  const ahmadView = await getIncidentsPerUser(db, null, false, {}, 'usr_ahmad');
  assert.ok(ahmadView.incidents.some((i) => i.id === 'inc_ahmad_secret_1'), 'usr_ahmad must still see his own diagnostics incidents');

  // 2. Server-side scrubbing removes Bearer tokens, DB URIs & reset tokens before persistence
  const scrubbedRec = await recordErrorIncident({ _db: db }, {
    userId: 'usr_mgr',
    errorType: 'LeakTestError',
    errorMessage: 'Auth failed Bearer dummy-bearer-placeholder at postgres://user:pass@db.example.com/app?token=dummy_tok_123'
  });
  assert.ok(!scrubbedRec.incident.errorMessage.includes('dummy-bearer-placeholder'), 'Bearer token must be scrubbed on server');
  assert.ok(!scrubbedRec.incident.errorMessage.includes('db.example.com'), 'Postgres URI must be scrubbed on server');
  assert.ok(!scrubbedRec.incident.errorMessage.includes('dummy_tok_123'), 'Query token must be scrubbed on server');

  // 3. Unauthenticated POST /report-error cannot spoof backend_worker, critical severity, or userEmail victim attribution
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.env = { _db: db };
    await next();
  });
  app.route('/api/telemetry', telemetryApp);
  const res = await app.request('http://localhost/api/telemetry/report-error', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'curl/8.5.0' },
    body: JSON.stringify({
      origin: 'backend_worker',
      severity: 'critical',
      userEmail: 'mgr@darc-design.bond',
      userName: 'Spoofed Manager',
      titleAr: 'Fake Critical Server Breach',
      errorType: 'SpoofProbeError',
      errorMessage: 'Unauthenticated spoof probe'
    })
  });
  assert.equal(res.status, 200);
  const persistedSpoof = insertedAudits.find((a) => a.details?.errorType === 'SpoofProbeError')?.details;
  assert.ok(persistedSpoof, 'Report must be recorded');
  assert.equal(persistedSpoof.origin, 'frontend_client', 'Unauthenticated report-error must lock origin to frontend_client');
  assert.notEqual(persistedSpoof.severity, 'critical', 'Unauthenticated report-error cannot escalate severity to critical');
  assert.equal(persistedSpoof.userEmail, '', 'Unauthenticated report-error must not retain arbitrary victim userEmail');
  assert.equal(persistedSpoof.browser, 'Unknown', 'Unknown User-Agent must be recorded as Unknown instead of Chrome');

  // 4. createBatchNotifications strictly blocks developer_tech_alert for non-developer users
  insertedNotifs.length = 0;
  await createBatchNotifications(db, [
    { userId: 'usr_mgr', type: 'developer_tech_alert', titleAr: 'Leak', titleEn: 'Leak', messageAr: 'x', messageEn: 'x' },
    { userId: 'usr_ahmad', type: 'developer_tech_alert', titleAr: 'Dev', titleEn: 'Dev', messageAr: 'x', messageEn: 'x' }
  ]);
  assert.equal(insertedNotifs.length, 1);
  assert.equal(insertedNotifs[0].user_id, 'usr_ahmad');

  // 5. Email incident subject strips CRLF characters and notifications click uses switchView('settings')
  const emailSim = await sendIncidentAlertEmail({}, { titleAr: 'Line1\r\nBcc: evil@example.com', userName: 'User\nTwo' });
  assert.equal(emailSim.simulated, true);
  assert.doesNotMatch(emailSim.subject, /[\r\n]/, 'Incident email subject must strip CRLF sequences');

  const eventsSrc = fs.readFileSync(path.resolve('public/src/core/events.js'), 'utf8');
  assert.match(eventsSrc, /if \(notifType === 'developer_tech_alert'\)[\s\S]*state\.settingsSection = 'diagnostics';\s*switchView\('settings'\);[\s\S]*focusDiagnosticIncident/, 'developer_tech_alert click must call switchView(settings) and focusDiagnosticIncident');

  const diagSrc = fs.readFileSync(path.resolve('public/src/features/settings/diagnostics.js'), 'utf8');
  assert.match(diagSrc, /export function focusDiagnosticIncident/, 'diagnostics.js must export focusDiagnosticIncident');
  assert.match(diagSrc, /data-related-ids="/, 'diagnostics cards must bind relatedIds for deep-linked alerts');

  const bootstrapSrc = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/bootstrap/bootstrap.route.js'), 'utf8');
  assert.match(bootstrapSrc, /n\.type !== 'developer_tech_alert' \|\| userId === 'usr_ahmad'/, 'bootstrap must apply developer_tech_alert boundary');
});
