import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveAuthHashRoute } from '../public/src/core/utils.js';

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
  const mainCssMatch = distIndex.match(/href="\/assets\/main-[^"]+\.css"/);
  assert.ok(
    coreBootCssMatch && mainCssMatch && coreBootCssMatch.index < mainCssMatch.index,
    'dist/index.html must load core-boot CSS before main overrides CSS'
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
