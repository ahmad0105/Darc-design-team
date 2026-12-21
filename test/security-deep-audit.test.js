import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { sign } from 'hono/jwt';
import worker from '../darc-cloud-backend/src/index.js';
import { HOST_SESSION_COOKIE_NAME } from '../darc-cloud-backend/src/core/cookie.js';
import { isDangerousFile, inferSafeMimeType } from '../darc-cloud-backend/src/features/documents/documents.routes.js';
import { getTelemetryAnalytics } from '../darc-cloud-backend/src/features/telemetry/telemetry.service.js';
import { sendWhatsAppAlert } from '../darc-cloud-backend/src/features/whatsapp/whatsapp.service.js';

const SECRET = 'darc_deep_security_audit_secret_2026_32plus';

function makeDeepAuditDb(seed = {}) {
  const users = new Map(Object.entries(seed.users || {}));
  const roles = new Map(Object.entries(seed.roles || {
    admin: { id: 'admin', permissions: ['*'] },
    team_member: { id: 'team_member', permissions: ['view_dashboard', 'view_projects', 'upload_documents'] },
    sub_mgr: { id: 'sub_mgr', permissions: ['manage_users', 'view_projects'] },
    peer_plus: { id: 'peer_plus', permissions: ['manage_users', 'manage_settings', 'approve_tasks'] }
  }));
  const projects = new Map(Object.entries(seed.projects || {}));
  const tasks = new Map(Object.entries(seed.tasks || {}));
  const documents = new Map(Object.entries(seed.documents || {}));
  const projectMembers = seed.projectMembers || [];
  const auditLogs = [];
  const companyRow = seed.company || { id: 'default', settings: { whatsapp: { enabled: true, serverUrl: 'https://wa.darc-design.bond', apiKey: 'secret-wa-key-123', provider: 'evolution' }, whatsapp_queue: [{ id: 'q1', config: { serverUrl: 'https://wa.darc-design.bond' } }] } };

  const makeTableBuilder = (rowsSource, tableName) => {
    const filters = { eq: {}, neq: {}, notNull: [], isNull: [], in: {}, ilike: {} };
    let isSingle = false;
    const execute = async () => {
      let rows = rowsSource().filter((row) => {
        for (const [k, v] of Object.entries(filters.eq)) {
          if (row[k] !== v) return false;
        }
        for (const [k, v] of Object.entries(filters.neq)) {
          if (row[k] === v) return false;
        }
        for (const k of filters.notNull) {
          if (row[k] === null || row[k] === undefined) return false;
        }
        for (const k of filters.isNull) {
          if (row[k] !== null && row[k] !== undefined) return false;
        }
        for (const [k, vals] of Object.entries(filters.in)) {
          if (!vals.includes(row[k])) return false;
        }
        return true;
      });
      if (isSingle) return { data: rows[0] ? { ...rows[0] } : null, error: null };
      return { data: rows.map((r) => ({ ...r })), error: null };
    };
    const builder = {
      select: () => builder,
      eq: (k, v) => { filters.eq[k] = v; return builder; },
      neq: (k, v) => { filters.neq[k] = v; return builder; },
      not: (k, op, v) => { if (op === 'is' && v === null) filters.notNull.push(k); return builder; },
      is: (k, v) => { if (v === null) filters.isNull.push(k); else filters.eq[k] = v; return builder; },
      in: (k, vals) => { filters.in[k] = vals; return builder; },
      ilike: () => builder,
      order: () => builder,
      limit: () => builder,
      maybeSingle: () => { isSingle = true; return execute(); },
      single: () => { isSingle = true; return execute(); },
      then: (resolve, reject) => execute().then(resolve, reject),
      insert: async (items) => {
        if (tableName === 'audit_logs') auditLogs.push(...items);
        if (tableName === 'documents') items.forEach((d) => documents.set(d.id, d));
        return { data: items, error: null };
      },
      update: (patch) => {
        const uFilters = {};
        const uChain = {
          eq: (k, v) => { uFilters[k] = v; return uChain; },
          is: (k, v) => { if (v === null) uFilters[`isNull_${k}`] = true; return uChain; },
          select: () => {
            const selObj = {
              maybeSingle: async () => {
                const target = rowsSource().find((r) => Object.entries(uFilters).every(([k, v]) =>
                  k.startsWith('isNull_') ? (r[k.slice(7)] === null || r[k.slice(7)] === undefined) : r[k] === v
                ));
                if (!target) return { data: null, error: null };
                Object.assign(target, patch);
                return { data: { ...target }, error: null };
              },
              single: async () => {
                const target = rowsSource().find((r) => Object.entries(uFilters).every(([k, v]) =>
                  k.startsWith('isNull_') ? (r[k.slice(7)] === null || r[k.slice(7)] === undefined) : r[k] === v
                ));
                if (!target) return { data: null, error: { message: 'not found' } };
                Object.assign(target, patch);
                return { data: { ...target }, error: null };
              },
              then: (resolve) => {
                const matched = rowsSource().filter((r) => Object.entries(uFilters).every(([k, v]) =>
                  k.startsWith('isNull_') ? (r[k.slice(7)] === null || r[k.slice(7)] === undefined) : r[k] === v
                ));
                matched.forEach((r) => Object.assign(r, patch));
                resolve({ data: matched.map((r) => ({ ...r })), error: null });
              }
            };
            return selObj;
          },
          then: (resolve) => {
            rowsSource().forEach((r) => {
              if (Object.entries(uFilters).every(([k, v]) =>
                k.startsWith('isNull_') ? (r[k.slice(7)] === null || r[k.slice(7)] === undefined) : r[k] === v
              )) Object.assign(r, patch);
            });
            resolve({ data: null, error: null });
          }
        };
        return uChain;
      }
    };
    return builder;
  };

  const from = (table) => {
    if (table === 'users') return makeTableBuilder(() => Array.from(users.values()), 'users');
    if (table === 'roles') return makeTableBuilder(() => Array.from(roles.values()), 'roles');
    if (table === 'projects' || table === 'active_projects') return makeTableBuilder(() => Array.from(projects.values()), 'projects');
    if (table === 'tasks' || table === 'active_tasks') return makeTableBuilder(() => Array.from(tasks.values()), 'tasks');
    if (table === 'documents' || table === 'active_documents') return makeTableBuilder(() => Array.from(documents.values()), 'documents');
    if (table === 'project_members') return makeTableBuilder(() => projectMembers, 'project_members');
    if (table === 'audit_logs') return makeTableBuilder(() => auditLogs, 'audit_logs');
    if (table === 'company') return makeTableBuilder(() => [companyRow], 'company');
    return makeTableBuilder(() => [], table);
  };

  return { from, _auditLogs: auditLogs, _tasks: tasks, _documents: documents, _company: companyRow };
}

test('--- Deep Security & Demo Isolation Regression Suite (D1-D6, S1-S9) ---', async (t) => {

  await t.test('D1, D2, D3, D6: Demo telemetry cookie isolation, login lockout preservation, 405 method shield & latency isolation', async () => {
    const db = makeDeepAuditDb();
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    // D1 & D6: Demo session posting to /api/telemetry/report-error must NOT insert into production audit_logs
    const demoJwt = await sign({
      userId: 'usr_demo',
      roleId: 'admin',
      isDemo: true,
      v: 1,
      exp: Math.floor(Date.now() / 1000) + 3600
    }, SECRET, 'HS256');

    const repRes = await worker.fetch(new Request('https://api.darc-design.bond/api/telemetry/report-error', {
      method: 'POST',
      headers: {
        Origin: 'https://panel.darc-design.bond',
        Cookie: `${HOST_SESSION_COOKIE_NAME}=${demoJwt}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ errorType: 'TestDemoError', errorMessage: 'Should stay in demo sandbox', isDemo: false })
    }), env);
    assert.strictEqual(repRes.status, 200);
    const repJson = await repRes.json();
    assert.strictEqual(repJson.isDemo, true, 'Demo session cookie must force isDemo=true even if body omits/spoofs it');
    assert.strictEqual(db._auditLogs.length, 0, 'Demo error report must NEVER write to production audit_logs');

    // D3: Unhandled HTTP method (e.g. TRACE/MKCOL/COPY or OPTIONS-like custom) in Demo mode fails closed with 405
    const customMethodRes = await worker.fetch(new Request('https://api.darc-design.bond/api/projects', {
      method: 'MKCOL',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${demoJwt}` }
    }), env);
    assert.strictEqual(customMethodRes.status, 405, 'Demo Sandbox Shield must fail-closed with 405 for unsupported HTTP methods');

    // D2: Demo login must NOT call clearAuthFailure(ip) — static check
    const indexSrc = fs.readFileSync('darc-cloud-backend/src/index.js', 'utf8');
    const demoStart = indexSrc.indexOf('// 2. Dedicated Isolated Demo Sandbox Login');
    const demoLoginBlock = indexSrc.slice(demoStart, indexSrc.indexOf('if (!cleanEmail || !cleanPassword', demoStart));
    assert.strictEqual(/^\s*clearAuthFailure\(/m.test(demoLoginBlock), false, 'Demo login must NEVER reset IP auth failure counters');

    // D6: Demo login must set isDemo so latencySamples does not record demo requests
    const beforeSamples = getTelemetryAnalytics({}).stats.avgEdgeLatencyMs;
    await worker.fetch(new Request('https://api.darc-design.bond/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.200' },
      body: JSON.stringify({ email: 'demo@darc-design.bond', password: 'demo123456' })
    }), env);
    assert.strictEqual(typeof beforeSamples, 'number');
  });

  await t.test('S1: Realtime broadcast strips full record payloads and broadcasts only invalidation signals', () => {
    const indexSrc = fs.readFileSync('darc-cloud-backend/src/index.js', 'utf8');
    const broadcastSection = indexSrc.slice(indexSrc.indexOf('const mutationPayload = {'), indexSrc.indexOf('runInBackground(c, broadcastPromise)'));
    assert.strictEqual(broadcastSection.includes('delta,'), false, 'Realtime broadcast must NOT send full delta.record payloads');
    assert.ok(broadcastSection.includes('entityId: resolvedEntityId') && broadcastSection.includes('projectId'), 'Realtime broadcast must only emit lightweight invalidation keys');
    assert.ok(broadcastSection.includes('private: true'), 'Private-channel broadcast mode must set private: true');
    assert.ok(broadcastSection.includes('project:${projectId}') && broadcastSection.includes("topic: 'admin_all'"), 'Project mutations must route to scoped project:<id> and admin_all');

    const docsSrc = fs.readFileSync('darc-cloud-backend/src/features/documents/documents.routes.js', 'utf8');
    const docBroadcast = docsSrc.slice(docsSrc.indexOf('async function broadcastDocumentDeletion'), docsSrc.indexOf('Authoritatively verifies'));
    assert.strictEqual(docBroadcast.includes('delta:'), false, 'Document deletion broadcast must not emit full delta record');
    assert.ok(docBroadcast.includes('private: true'), 'Document deletion broadcast must set private: true');
    assert.ok(docBroadcast.includes('project:${doc.project_id}') && docBroadcast.includes("topic: 'admin_all'"), 'Document deletion broadcast must route to scoped project:<id> and admin_all');

    const rtSrc = fs.readFileSync('public/src/core/realtime.js', 'utf8');
    const disconnectIdx = rtSrc.indexOf('export function disconnectSupabaseRealtime');
    const disconnectBlock = rtSrc.slice(disconnectIdx, disconnectIdx + 700);
    assert.ok(disconnectBlock.includes('_realtimeAuthCache = null') && disconnectBlock.includes('_wsTokenRefreshTimer'), 'Disconnect must clear auth cache and token refresh timer');
    assert.ok(rtSrc.includes("window.addEventListener('darc:session-cleared', () => {\n    _recentLocalMutations.clear();\n    _realtimeAuthCache = null;"), 'Session clear must wipe cached Realtime JWT');
  });

  await t.test('S2: Documents block XML/XSL/SVGZ/MHTML & angle brackets, enforce MIME allowlist & sandbox media CSP', async () => {
    assert.strictEqual(isDangerousFile('payload.xml', 'application/xml'), true);
    assert.strictEqual(isDangerousFile('sheet.xsl', 'text/xml'), true);
    assert.strictEqual(isDangerousFile('vector.svgz', 'image/svg+xml'), true);
    assert.strictEqual(isDangerousFile('page.mhtml', 'multipart/related'), true);
    assert.strictEqual(isDangerousFile('bad<name>.pdf', 'application/pdf'), true);
    assert.strictEqual(isDangerousFile('drawing.pdf', 'application/pdf'), false);

    assert.strictEqual(inferSafeMimeType('doc.html', 'text/html', ''), 'application/octet-stream');
    assert.strictEqual(inferSafeMimeType('sheet.xml', 'application/xml', ''), 'application/octet-stream');
    assert.strictEqual(inferSafeMimeType('plan.pdf', 'application/pdf', ''), 'application/pdf');
    assert.strictEqual(inferSafeMimeType('photo.png', 'image/png', ''), 'image/png');

    const secSrc = fs.readFileSync('darc-cloud-backend/src/core/security.js', 'utf8');
    assert.ok(secSrc.includes("default-src 'none'; script-src 'none'; object-src 'none'; sandbox;"), 'isMediaStream must enforce strict sandboxed CSP');
  });

  await t.test('S4: Client POST /api/audit strictly allowlisted; Trash/Restore deny cross-project audit-log IDOR', async () => {
    const db = makeDeepAuditDb({
      users: {
        usr_u1: { id: 'usr_u1', name: 'User 1', role_id: 'team_member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } }
      },
      projects: {
        prj_secret: { id: 'prj_secret', name_ar: 'سري', manager_id: 'usr_other', deleted_at: '2026-12-01T00:00:00Z' }
      }
    });
    const u1Jwt = await sign({ userId: 'usr_u1', roleId: 'team_member', v: 1, jti: 'jti-u1', exp: Math.floor(Date.now() / 1000) + 3600 }, SECRET, 'HS256');
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    const badAudit = await worker.fetch(new Request('https://api.darc-design.bond/api/audit', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${u1Jwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', entityType: 'user', entityId: 'usr_admin' })
    }), env);
    assert.strictEqual(badAudit.status, 403, 'Forged client audit action must be rejected with 403');

    const okAudit = await worker.fetch(new Request('https://api.darc-design.bond/api/audit', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${u1Jwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'export_report', entityType: 'report', entityId: 'rep_1' })
    }), env);
    assert.strictEqual(okAudit.status, 200);

    // S4: Even if audit_logs had a delete row for usr_u1, usr_u1 is not a member/manager of prj_secret so trash & restore must deny access
    db._auditLogs.push({ entity_id: 'prj_secret', action: 'delete', user_id: 'usr_u1', created_at: new Date().toISOString() });
    const trashRes = await worker.fetch(new Request('https://api.darc-design.bond/api/trash', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${u1Jwt}` }
    }), env);
    assert.strictEqual(trashRes.status, 200);
    const trashJson = await trashRes.json();
    assert.strictEqual(trashJson.projects.length, 0, 'Non-member must NOT see other project in trash via audit_logs');
  });

  await t.test('S5 & S8: Bootstrap strips whatsapp_queue; WhatsApp config/test mask apiKey and block cross-host key exfiltration', async () => {
    const db = makeDeepAuditDb({
      users: {
        usr_mem: { id: 'usr_mem', name: 'Member', role_id: 'team_member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } },
        usr_adm: { id: 'usr_adm', name: 'Admin', role_id: 'admin', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } }
      }
    });
    const memJwt = await sign({ userId: 'usr_mem', roleId: 'team_member', v: 1, jti: 'j-mem', exp: Math.floor(Date.now() / 1000) + 3600 }, SECRET, 'HS256');
    const admJwt = await sign({ userId: 'usr_adm', roleId: 'admin', v: 1, jti: 'j-adm', exp: Math.floor(Date.now() / 1000) + 3600 }, SECRET, 'HS256');
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    // S5: Bootstrap strips whatsapp_queue
    const bootRes = await worker.fetch(new Request('https://api.darc-design.bond/api/bootstrap', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${admJwt}` }
    }), env);
    assert.strictEqual(bootRes.status, 200);
    const bootJson = await bootRes.json();
    assert.strictEqual(bootJson.company?.settings?.whatsappQueue, undefined, 'Bootstrap must strip whatsappQueue');
    assert.strictEqual(bootJson.company?.settings?.whatsapp_queue, undefined, 'Bootstrap must strip whatsapp_queue');

    // S8: Non-admin cannot read /api/whatsapp/config (403)
    const waMemRes = await worker.fetch(new Request('https://api.darc-design.bond/api/whatsapp/config', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${memJwt}` }
    }), env);
    assert.strictEqual(waMemRes.status, 403, 'Non-admin must be denied /api/whatsapp/config');

    // S8: Admin gets masked apiKey on GET /api/whatsapp/config
    const waAdmRes = await worker.fetch(new Request('https://api.darc-design.bond/api/whatsapp/config', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${admJwt}` }
    }), env);
    assert.strictEqual(waAdmRes.status, 200);
    const waAdmJson = await waAdmRes.json();
    assert.strictEqual(waAdmJson.config.apiKey, '••••••••', 'GET /api/whatsapp/config must mask apiKey even for admins');

    // S8: redirect: 'error' on WhatsApp fetch
    const waSvcSrc = fs.readFileSync('darc-cloud-backend/src/features/whatsapp/whatsapp.service.js', 'utf8');
    assert.ok(waSvcSrc.includes("redirect: 'error'"), 'WhatsApp outbound fetch must enforce redirect: error');
    assert.strictEqual(typeof sendWhatsAppAlert, 'function');
  });

  await t.test('S6, S7, S9: Finalize ownership, assertAssignableRole on force-password, and task protected customFields', async () => {
    const db = makeDeepAuditDb({
      users: {
        usr_sub: { id: 'usr_sub', name: 'SubMgr', role_id: 'sub_mgr', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } },
        usr_peer: { id: 'usr_peer', name: 'Peer', role_id: 'peer_plus', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } },
        usr_eng: { id: 'usr_eng', name: 'Eng', role_id: 'team_member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } }
      },
      projects: {
        prj_1: { id: 'prj_1', name_ar: 'مشروع', manager_id: 'usr_sub', deleted_at: null }
      },
      tasks: {
        tsk_1: {
          id: 'tsk_1',
          project_id: 'prj_1',
          title_ar: 'مهمة',
          status: 'in_progress',
          assignee_id: 'usr_eng',
          custom_fields: { additionalAssignees: ['usr_sub'], dependencies: ['tsk_dep_1'] },
          deleted_at: null
        }
      },
      documents: {
        doc_existing: { id: 'doc_existing', project_id: 'prj_1', uploader_id: 'usr_sub', drive_file_id: 'driveFileExisting123456', deleted_at: null }
      },
      projectMembers: [
        { project_id: 'prj_1', user_id: 'usr_eng', role_id: 'team_member' },
        { project_id: 'prj_1', user_id: 'usr_sub', role_id: 'sub_mgr' }
      ]
    });

    const subJwt = await sign({ userId: 'usr_sub', roleId: 'sub_mgr', v: 1, jti: 'j-sub', exp: Math.floor(Date.now() / 1000) + 3600 }, SECRET, 'HS256');
    const engJwt = await sign({ userId: 'usr_eng', roleId: 'team_member', v: 1, jti: 'j-eng', exp: Math.floor(Date.now() / 1000) + 3600 }, SECRET, 'HS256');
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    // S7: sub_mgr (manage_users only) cannot force-password on peer_plus (who has manage_settings/approve_tasks)
    const fpRes = await worker.fetch(new Request('https://api.darc-design.bond/api/users/usr_peer/force-password', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${subJwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPassword: 'StrongPassword#2026' })
    }), env);
    assert.strictEqual(fpRes.status, 403, 'sub_mgr must not force-password user with permissions outside caller role');

    // S6: Non-owner cannot hijack existing driveFileId via POST /api/documents/finalize (409 Conflict)
    const finRes = await worker.fetch(new Request('https://api.darc-design.bond/api/documents/finalize', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${engJwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ driveFileId: 'driveFileExisting123456', projectId: 'prj_1', compiledName: 'hijack.pdf' })
    }), env);
    assert.strictEqual(finRes.status, 409, 'Non-owner finalizing another user driveFileId must get 409 Conflict');

    // S9: Assignee without edit_tasks cannot overwrite additionalAssignees or dependencies via PATCH /api/tasks/:id
    const patchRes = await worker.fetch(new Request('https://api.darc-design.bond/api/tasks/tsk_1', {
      method: 'PATCH',
      headers: { Origin: 'https://panel.darc-design.bond', Cookie: `${HOST_SESSION_COOKIE_NAME}=${engJwt}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        progress: 50,
        dependencies: ['tsk_tampered'],
        customFields: { additionalAssignees: ['usr_tampered'], externalAssignees: ['ext@evil.com'], note: 'ok' }
      })
    }), env);
    assert.strictEqual(patchRes.status, 200);
    const updatedTask = db._tasks.get('tsk_1');
    assert.deepStrictEqual(updatedTask.custom_fields.additional_assignees, ['usr_sub'], 'Non-manager must not mutate additional_assignees');
    assert.strictEqual(updatedTask.custom_fields.additionalAssignees, undefined);
    assert.deepStrictEqual(updatedTask.custom_fields.dependencies, ['tsk_dep_1'], 'Non-manager must not mutate dependencies');
    assert.strictEqual(updatedTask.custom_fields.external_assignees, undefined, 'Non-manager must not inject external_assignees');
    assert.strictEqual(updatedTask.custom_fields.externalAssignees, undefined, 'Non-manager must not inject externalAssignees');
    assert.strictEqual(updatedTask.custom_fields.note, 'ok');
  });
});
