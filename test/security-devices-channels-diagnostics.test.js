import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { sign } from 'hono/jwt';
import worker from '../darc-cloud-backend/src/index.js';
import {
  recordLoginDevice,
  listUserDevices,
  revokeUserDevice,
  parseDeviceInfo,
  hashSessionJti
} from '../darc-cloud-backend/src/features/auth/devices.service.js';
import {
  checkWhatsAppHealth,
  resetWhatsAppHealthCache
} from '../darc-cloud-backend/src/features/whatsapp/whatsapp.service.js';
import {
  getIncidentsPerUser,
  getTelemetryAnalytics,
  recordErrorIncident,
  recordRequestLatency,
  triggerManualIncidentTest
} from '../darc-cloud-backend/src/features/telemetry/telemetry.service.js';
import { inferServiceFromPath } from '../darc-cloud-backend/src/core/errors.js';
import { sanitizeUserCustomFields } from '../darc-cloud-backend/src/utils/transformers.js';
import {
  getResendApiKey,
  isEmailGatewayConfigured,
  getAlertRecipientEmail
} from '../darc-cloud-backend/src/features/email/email.service.js';

const TEST_JWT_SECRET = 'test_darc_security_secret_2026_very_long_key';

function createMockSupabase(initialUsers = {}, companySettings = {}) {
  const users = new Map(Object.entries(initialUsers));
  const loginDevices = [];
  const auditLogs = [];
  const revokedSessions = [];

  const from = (table) => {
    if (table === 'users') {
      const makeBuilder = (filters = {}) => ({
        select: () => makeBuilder(filters),
        eq: (col, val) => makeBuilder({ ...filters, [col]: val }),
        limit: () => makeBuilder(filters),
        maybeSingle: async () => {
          let match = null;
          for (const u of users.values()) {
            const ok = Object.entries(filters).every(([k, v]) => u[k] === v);
            if (ok) { match = { ...u }; break; }
          }
          return { data: match, error: null };
        },
        then: (resolve) => {
          const list = [];
          for (const u of users.values()) {
            const ok = Object.entries(filters).every(([k, v]) => u[k] === v);
            if (ok) list.push({ ...u });
          }
          resolve({ data: list, error: null });
        },
        update: (patch) => ({
          eq: async (col, val) => {
            for (const [id, u] of users.entries()) {
              if (u[col] === val) {
                users.set(id, { ...u, ...patch });
              }
            }
            return { data: null, error: null };
          }
        })
      });
      return makeBuilder();
    }

    if (table === 'user_login_devices') {
      const makeBuilder = (filters = {}) => ({
        select: () => makeBuilder(filters),
        eq: (col, val) => makeBuilder({ ...filters, [col]: val }),
        is: (col, val) => makeBuilder({ ...filters, [`is_${col}`]: val }),
        order: () => makeBuilder(filters),
        limit: () => makeBuilder(filters),
        maybeSingle: async () => {
          const found = loginDevices.find((d) =>
            Object.entries(filters).every(([k, v]) =>
              k.startsWith('is_') ? d[k.slice(3)] === v : d[k] === v
            )
          );
          return { data: found ? { ...found } : null, error: null };
        },
        then: (resolve) => {
          const rows = loginDevices
            .filter((d) =>
              Object.entries(filters).every(([k, v]) =>
                k.startsWith('is_') ? d[k.slice(3)] === v : d[k] === v
              )
            )
            .sort((a, b) => Date.parse(b.last_seen_at || 0) - Date.parse(a.last_seen_at || 0));
          resolve({ data: rows.map((r) => ({ ...r })), error: null });
        },
        upsert: async (rows) => {
          for (const r of rows) {
            const idx = loginDevices.findIndex((d) => d.user_id === r.user_id && d.device_key === r.device_key);
            if (idx >= 0) {
              loginDevices[idx] = { ...loginDevices[idx], ...r };
            } else {
              loginDevices.push({ first_seen_at: r.last_seen_at, ...r });
            }
          }
          return { data: null, error: null };
        },
        update: (patch) => ({
          eq: (c1, v1) => ({
            eq: async (c2, v2) => {
              for (let i = 0; i < loginDevices.length; i++) {
                if (loginDevices[i][c1] === v1 && loginDevices[i][c2] === v2) {
                  loginDevices[i] = { ...loginDevices[i], ...patch };
                }
              }
              return { data: null, error: null };
            }
          })
        })
      });
      return makeBuilder();
    }

    if (table === 'company') {
      return {
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: { id: 'default', settings: companySettings }, error: null })
          }),
          limit: async () => ({ data: [{ id: 'default' }], error: null })
        })
      };
    }

    if (table === 'audit_logs') {
      return {
        insert: async (rows) => {
          auditLogs.push(...rows);
          return { data: null, error: null };
        },
        select: () => ({
          eq: () => ({
            eq: () => ({
              order: () => ({
                limit: async () => ({ data: auditLogs.filter((l) => l.entity_type === 'incident'), error: null })
              })
            })
          })
        })
      };
    }

    if (table === 'revoked_sessions') {
      return {
        select: () => ({
          eq: async (col, val) => ({
            data: revokedSessions.filter((r) => r[col] === val),
            error: null
          })
        }),
        upsert: async (rows) => {
          for (const r of rows) {
            const idx = revokedSessions.findIndex((x) => x.jti === r.jti);
            if (idx >= 0) revokedSessions[idx] = r;
            else revokedSessions.push(r);
          }
          return { data: null, error: null };
        },
        insert: async (rows) => {
          revokedSessions.push(...rows);
          return { data: null, error: null };
        }
      };
    }

    if (table === 'roles') {
      const rolesMap = new Map([
        ['admin', { id: 'admin', permissions: ['*'] }],
        ['architect', { id: 'architect', permissions: ['view_projects', 'edit_tasks'] }],
        ['team_member', { id: 'team_member', permissions: ['view_projects'] }]
      ]);
      const makeRoleBuilder = (filters = {}) => ({
        select: () => makeRoleBuilder(filters),
        eq: (col, val) => makeRoleBuilder({ ...filters, [col]: val }),
        is: () => makeRoleBuilder(filters),
        maybeSingle: async () => {
          const match = filters.id ? (rolesMap.get(filters.id) || null) : null;
          return { data: match, error: null };
        },
        then: (resolve) => resolve({ data: Array.from(rolesMap.values()), error: null })
      });
      return makeRoleBuilder();
    }

    return {
      select: () => ({ limit: async () => ({ data: [], error: null }), maybeSingle: async () => ({ data: null, error: null }) }),
      insert: async () => ({ data: null, error: null })
    };
  };

  return { from, _users: users, _loginDevices: loginDevices, _auditLogs: auditLogs, _revokedSessions: revokedSessions };
}

test('--- Security: Recent Login Devices, Impersonation Exclusion, Channel Health & Production Diagnostics ---', async (t) => {

  await t.test('1. Recent Login Devices records real login metadata & strips raw IP / JTI', async () => {
    const db = createMockSupabase({
      usr_eng_1: { id: 'usr_eng_1', name: 'Eng Sara', email: 'sara@darc-design.bond', role_id: 'team_member', status: 'active', custom_fields: { tokenVersion: 1 } }
    });

    const mockCtx = {
      req: {
        path: '/api/auth/login',
        header: (name) => ({
          'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
          'cf-connecting-ip': '185.191.171.42',
          'cf-ipcountry': 'SA',
          'cf-ipcity': 'Riyadh'
        }[name.toLowerCase()] || '')
      },
      get: () => undefined
    };

    const jti = 'jti-real-user-session-001';
    const recRes = await recordLoginDevice(mockCtx, db, { id: 'usr_eng_1' }, { jti, authMethod: 'password' });
    assert.strictEqual(recRes.ok, true);
    assert.strictEqual(recRes.storage, 'table');
    assert.strictEqual(db._loginDevices.length, 1);

    const devices = await listUserDevices(db, 'usr_eng_1', { currentJti: jti, isImpersonated: false });
    assert.strictEqual(devices.length, 1);
    const dev = devices[0];
    assert.strictEqual(dev.deviceType, 'desktop');
    assert.strictEqual(dev.os, 'macOS');
    assert.strictEqual(dev.browser, 'Chrome');
    assert.strictEqual(dev.maskedIp, '185.191.***.***');
    assert.strictEqual(dev.country, 'SA');
    assert.strictEqual(dev.city, 'Riyadh');
    assert.strictEqual(dev.location, 'Riyadh, SA');
    assert.strictEqual(dev.sessionIdHash, hashSessionJti(jti));
    assert.strictEqual(dev.isCurrent, true);
    assert.strictEqual(dev.jti, undefined, 'Raw JTI must NEVER be exposed in API response');

    // sanitizeUserCustomFields must strip loginDevices
    const safeCf = sanitizeUserCustomFields({ theme: 'dark', loginDevices: [{ id: 'dev_1' }] });
    assert.strictEqual(safeCf.theme, 'dark');
    assert.strictEqual(safeCf.loginDevices, undefined, 'loginDevices must never leak via sanitizeUserCustomFields');
  });

  await t.test('2. CRITICAL SECURITY: Admin Impersonation NEVER logs admin device into target user history', async () => {
    const db = createMockSupabase({
      usr_admin_1: { id: 'usr_admin_1', name: 'Admin', email: 'admin@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: { tokenVersion: 1 } },
      usr_target_1: { id: 'usr_target_1', name: 'Target Engineer', email: 'target@darc-design.bond', role_id: 'team_member', status: 'active', custom_fields: { tokenVersion: 1 } }
    });

    // Direct guard test: isImpersonated: true or impBy or /impersonate path must ALWAYS skip
    const adminCtx = {
      req: {
        path: '/api/users/usr_target_1/impersonate',
        header: (name) => ({
          'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131.0',
          'cf-connecting-ip': '203.0.113.99',
          'cf-ipcountry': 'AE',
          'cf-ipcity': 'Dubai'
        }[name.toLowerCase()] || '')
      },
      get: (k) => (k === 'isImpersonated' ? true : k === 'impersonatedBy' ? 'usr_admin_1' : undefined)
    };

    const res1 = await recordLoginDevice(adminCtx, db, { id: 'usr_target_1' }, { jti: 'jti-imp-1', isImpersonated: true, impBy: 'usr_admin_1' });
    assert.strictEqual(res1.skipped, true);
    assert.strictEqual(res1.reason, 'impersonated_session');
    assert.strictEqual(db._loginDevices.length, 0, 'Impersonated session must NEVER insert into user_login_devices');

    // End-to-end Worker test: Admin calls POST /api/users/usr_target_1/impersonate
    const adminToken = await sign({
      userId: 'usr_admin_1',
      roleId: 'admin',
      v: 1,
      jti: 'jti-admin-origin',
      exp: Math.floor(Date.now() / 1000) + 3600
    }, TEST_JWT_SECRET);

    const impReq = new Request('https://api.darc-design.bond/api/users/usr_target_1/impersonate', {
      method: 'POST',
      headers: {
        'Cookie': `darc_session=${adminToken}`,
        'Origin': 'https://panel.darc-design.bond',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131.0',
        'cf-connecting-ip': '203.0.113.99',
        'cf-ipcountry': 'AE',
        'cf-ipcity': 'Dubai'
      }
    });
    const env = { JWT_SECRET: TEST_JWT_SECRET, _db: db };
    const impRes = await worker.fetch(impReq, env);
    assert.strictEqual(impRes.status, 200);
    assert.strictEqual(db._loginDevices.length, 0, 'Impersonation endpoint MUST NOT record admin device');

    // Extract impersonated cookie (last non-empty darc_session) and call GET /api/auth/devices -> isImpersonated: true, devices: []
    const cookies = impRes.headers.getSetCookie ? impRes.headers.getSetCookie() : [impRes.headers.get('set-cookie') || ''];
    const sessionMatches = cookies
      .map((hdr) => hdr.match(/darc_session=([^;]+)/)?.[1])
      .filter(Boolean);
    const impToken = sessionMatches[sessionMatches.length - 1];
    assert.ok(impToken, 'Impersonation must set session cookie');

    const devReq = new Request('https://api.darc-design.bond/api/auth/devices', {
      method: 'GET',
      headers: {
        'Cookie': `darc_session=${impToken}`,
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131.0',
        'cf-connecting-ip': '203.0.113.99'
      }
    });
    const devRes = await worker.fetch(devReq, env);
    assert.strictEqual(devRes.status, 200);
    const devBody = await devRes.json();
    assert.strictEqual(devBody.isImpersonated, true);
    assert.deepStrictEqual(devBody.devices, [], 'Target user device list must remain untouched by admin impersonation');
  });

  await t.test('3. Single-device revocation marks device revoked and invalidates its JTI', async () => {
    const db = createMockSupabase({
      usr_rev_1: { id: 'usr_rev_1', name: 'Revoke User', email: 'rev@darc-design.bond', role_id: 'team_member', status: 'active', custom_fields: { tokenVersion: 1 } }
    });
    const mockCtx = {
      req: {
        path: '/api/auth/login',
        header: (name) => ({
          'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
          'cf-connecting-ip': '94.200.10.5'
        }[name.toLowerCase()] || '')
      },
      get: () => undefined
    };

    const rec = await recordLoginDevice(mockCtx, db, { id: 'usr_rev_1' }, { jti: 'jti-mobile-revoke-1', authMethod: 'password' });
    assert.strictEqual(rec.ok, true);

    const revRes = await revokeUserDevice(db, 'usr_rev_1', rec.deviceId);
    assert.strictEqual(revRes.ok, true);
    assert.strictEqual(revRes.revoked, true);

    const afterList = await listUserDevices(db, 'usr_rev_1', {});
    assert.strictEqual(afterList.length, 0, 'Revoked device must no longer appear in active devices list');
    assert.ok(
      db._revokedSessions.some((r) => r.jti === 'jti-mobile-revoke-1'),
      'Revoking a device must persist its JTI into revoked_sessions'
    );
  });

  await t.test('4. Real Connected Notification Channels Health reports true live status', async () => {
    resetWhatsAppHealthCache();
    const dbUnconfigured = createMockSupabase({
      usr_ch_1: { id: 'usr_ch_1', name: 'User', email: 'u@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: { tokenVersion: 1 } }
    }, {});

    const token = await sign({
      userId: 'usr_ch_1',
      roleId: 'admin',
      v: 1,
      jti: 'jti-ch-1',
      exp: Math.floor(Date.now() / 1000) + 5 * 24 * 3600
    }, TEST_JWT_SECRET, 'HS256');

    // Without RESEND_API_KEY and without WhatsApp config:
    const res1 = await worker.fetch(new Request('https://api.darc-design.bond/api/notifications/channels-status', {
      headers: { Cookie: `darc_session=${token}` }
    }), { JWT_SECRET: TEST_JWT_SECRET, _db: dbUnconfigured });
    assert.strictEqual(res1.status, 200);
    const body1 = await res1.json();
    assert.strictEqual(body1.ok, true);
    assert.strictEqual(body1.channels.inApp.connected, true);
    assert.strictEqual(body1.channels.whatsapp.connected, false);
    assert.strictEqual(body1.channels.whatsapp.status, 'unconfigured');
    assert.strictEqual(body1.channels.email.connected, false);
    assert.strictEqual(body1.channels.email.status, 'unconfigured');

    // With RESEND_API_KEY and enabled Webhook WhatsApp:
    resetWhatsAppHealthCache();
    const dbConfigured = createMockSupabase({
      usr_ch_1: { id: 'usr_ch_1', name: 'User', email: 'u@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: { tokenVersion: 1 } }
    }, {
      whatsapp: { enabled: true, provider: 'webhook', serverUrl: 'https://hooks.darc-design.bond/wa' }
    });
    const res2 = await worker.fetch(new Request('https://api.darc-design.bond/api/notifications/channels-status?refresh=1', {
      headers: { Cookie: `darc_session=${token}` }
    }), { JWT_SECRET: TEST_JWT_SECRET, RESEND_API_KEY: 'dummy-resend-live-placeholder', _db: dbConfigured });
    assert.strictEqual(res2.status, 200);
    const body2 = await res2.json();
    assert.strictEqual(body2.channels.inApp.connected, true);
    assert.strictEqual(body2.channels.whatsapp.connected, true);
    assert.strictEqual(body2.channels.email.connected, true);

    // Disabled WhatsApp check directly
    const disabledCheck = await checkWhatsAppHealth(createMockSupabase({}, {
      whatsapp: { enabled: false, provider: 'evolution', serverUrl: 'https://wa.darc-design.bond' }
    }), { force: true });
    assert.strictEqual(disabledCheck.connected, false);
    assert.strictEqual(disabledCheck.status, 'disabled');
  });

  await t.test('5. Production Diagnostics & Telemetry strictly exclude demo fixtures and capture real service context', async () => {
    const db = createMockSupabase({
      usr_prod_admin: { id: 'usr_prod_admin', name: 'Production Admin', email: 'admin@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: {} }
    });

    // Record a real server incident with rich service metadata
    const rec = await recordErrorIncident({ _db: db }, {
      userId: 'usr_prod_admin',
      isDemo: false,
      origin: 'backend_worker',
      service: 'tasks',
      route: '/api/tasks',
      method: 'POST',
      httpStatus: 500,
      endpoint: 'POST /api/tasks',
      requestId: 'req_test_500_01',
      errorType: 'DatabaseTimeoutError',
      errorMessage: 'Simulated real production DB timeout on task insert'
    });
    assert.strictEqual(rec.ok, true);
    assert.strictEqual(rec.incident.service, 'tasks');
    assert.strictEqual(rec.incident.httpStatus, 500);
    assert.strictEqual(rec.incident.endpoint, 'POST /api/tasks');

    const prodDiag = await getIncidentsPerUser(db, null, false, {});
    assert.strictEqual(prodDiag.isDemo, false);
    assert.ok(!prodDiag.incidents.some((i) => i.id === 'inc_darc_01' || i.id === 'inc_darc_02' || i.id === 'inc_darc_03'), 'Production MUST NEVER include demo seed incidents');
    assert.ok(!prodDiag.users.some((u) => u.userId.startsWith('usr_demo') || String(u.email).endsWith('.demo')), 'Production MUST NEVER include demo user profiles');
    assert.ok(prodDiag.incidents.some((i) => i.id === rec.incidentId && i.service === 'tasks'), 'Production MUST include real captured incident');
    assert.strictEqual(prodDiag.stats.emailAlertsConfigured, false, 'emailAlertsConfigured must reflect real RESEND_API_KEY presence');

    // Demo mode still gets demo fixtures cleanly isolated
    const demoDiag = await getIncidentsPerUser(db, null, true, {});
    assert.strictEqual(demoDiag.isDemo, true);
    assert.ok(demoDiag.incidents.some((i) => i.id === 'inc_darc_01'), 'Demo mode should still show demo showcase fixtures');
    assert.ok(!demoDiag.incidents.some((i) => i.id === rec.incidentId), 'Demo mode MUST NEVER leak real production incidents');

    // Real latency tracking & inferServiceFromPath
    recordRequestLatency(45);
    recordRequestLatency(55);
    const analytics = getTelemetryAnalytics({});
    assert.ok(analytics.stats.avgEdgeLatencyMs > 0, 'Real measured latency must be recorded');
    assert.strictEqual(inferServiceFromPath('/api/tasks/tsk_1'), 'tasks');
    assert.strictEqual(inferServiceFromPath('/api/documents/upload'), 'documents');
    assert.strictEqual(inferServiceFromPath('/api/auth/devices'), 'auth');
    assert.strictEqual(parseDeviceInfo('Mozilla/5.0 (Windows NT 10.0) Edg/130.0').browser, 'Edge');
  });

  await t.test('6. Zero informal emojis across newly created & modified backend files', () => {
    const emojiRe = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
    const filesToCheck = [
      'darc-cloud-backend/src/features/auth/devices.service.js',
      'darc-cloud-backend/src/features/auth/auth.routes.js',
      'darc-cloud-backend/src/features/users/users.routes.js',
      'darc-cloud-backend/src/features/notifications/notifications.routes.js',
      'darc-cloud-backend/src/features/whatsapp/whatsapp.routes.js',
      'darc-cloud-backend/src/features/email/email.service.js',
      'darc-cloud-backend/src/core/errors.js',
      'darc-cloud-backend/src/index.js'
    ];
    for (const relPath of filesToCheck) {
      const content = fs.readFileSync(relPath, 'utf8');
      assert.strictEqual(emojiRe.test(content), false, `Informal emoji detected in ${relPath}`);
    }
  });

  await t.test('7. Diagnostics: test-error real admin attribution, fingerprint grouping, email attribution & Guest Visitor labels', async () => {
    const db = createMockSupabase({
      usr_real_adm: { id: 'usr_real_adm', name: 'أحمد الهاشمي', name_en: 'Ahmed Alhashmi', email: 'admin@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: {} }
    });

    const sharedFp = 'fp_grouped_test_01';
    db._auditLogs.push(
      {
        id: 'aud_g1',
        entity_type: 'incident',
        action: 'error_incident',
        entity_id: 'inc_grp_1',
        created_at: new Date(Date.now() - 120000).toISOString(),
        details: {
          id: 'inc_grp_1',
          fingerprint: sharedFp,
          status: 'active',
          occurrences: 2,
          affectedUsers: ['usr_real_adm'],
          userId: 'usr_real_adm',
          errorType: 'TypeError',
          errorMessage: 'Cannot read x',
          timestamp: new Date(Date.now() - 120000).toISOString()
        }
      },
      {
        id: 'aud_g2',
        entity_type: 'incident',
        action: 'error_incident',
        entity_id: 'inc_grp_2',
        created_at: new Date(Date.now() - 30000).toISOString(),
        details: {
          id: 'inc_grp_2',
          fingerprint: sharedFp,
          status: 'active',
          occurrences: 3,
          affectedUsers: ['usr_other_eng'],
          userId: 'anonymous',
          userEmail: 'admin@darc-design.bond',
          errorType: 'TypeError',
          errorMessage: 'Cannot read x',
          timestamp: new Date(Date.now() - 30000).toISOString()
        }
      },
      {
        id: 'aud_guest_1',
        entity_type: 'incident',
        action: 'error_incident',
        entity_id: 'inc_guest_only_1',
        created_at: new Date(Date.now() - 10000).toISOString(),
        details: {
          id: 'inc_guest_only_1',
          fingerprint: 'fp_guest_unique_99',
          status: 'active',
          occurrences: 1,
          userId: 'anonymous',
          errorType: 'ResourceAnomaly',
          errorMessage: 'استهلاك ذاكرة مرتفع',
          memoryMb: 210,
          timestamp: new Date(Date.now() - 10000).toISOString()
        }
      }
    );

    const simRes = await triggerManualIncidentTest({ _db: db }, 'usr_real_adm');
    assert.strictEqual(simRes.ok, true);
    assert.strictEqual(simRes.incident.isDemo, false);
    assert.strictEqual(simRes.incident.userId, 'usr_real_adm');
    assert.strictEqual(simRes.incident.userEmail, 'admin@darc-design.bond');
    assert.ok(simRes.incident.errorMessageEn, 'Simulated incident must include errorMessageEn');
    assert.ok(simRes.incident.suggestedSolutionEn, 'Simulated incident must include suggestedSolutionEn');

    const diag = await getIncidentsPerUser(db, null, false, {});
    const groupedMatches = diag.incidents.filter((i) => i.fingerprint === sharedFp && i.status === 'active');
    assert.strictEqual(groupedMatches.length, 1, 'Identical fingerprint + status incidents must collapse into 1 grouped card');
    assert.strictEqual(groupedMatches[0].occurrences, 5, 'Grouped card must sum occurrences (2 + 3 = 5)');
    assert.strictEqual(groupedMatches[0].userId, 'usr_real_adm', 'Anonymous incident with matching real email must be attributed to real user');
    assert.ok(diag.incidents.some((i) => i.id === simRes.incidentId), 'Simulated production incident must immediately appear in GET /incidents');

    const guestEntry = diag.users.find((u) => u.userId === 'anonymous');
    assert.ok(guestEntry, 'Guest entry should exist for pure anonymous incident');
    assert.strictEqual(guestEntry.nameEn, 'Guest Visitor');
    assert.strictEqual(guestEntry.roleEn, 'Visitor (Login)');
    assert.strictEqual(guestEntry.isRealAccount, false);
    assert.strictEqual(diag.stats.totalUsersMonitored, diag.stats.realUsersMonitored, 'totalUsersMonitored must match realUsersMonitored (excluding anonymous/system)');
  });

  await t.test('8. Developer-ONLY Technical Error Notifications strictly target usr_ahmad and block all other users', async () => {
    const { createNotification, DEVELOPER_ACCOUNT_ID } = await import('../darc-cloud-backend/src/features/notifications/notifications.service.js');
    const insertedNotifs = [];
    const mockDb = {
      from(table) {
        return {
          insert(rows) {
            if (table === 'notifications') insertedNotifs.push(...rows);
            return Promise.resolve({ data: rows, error: null });
          },
          select() {
            return {
              eq() { return this; },
              maybeSingle() { return Promise.resolve({ data: null, error: null }); }
            };
          }
        };
      }
    };

    // 1. Direct call targeting another admin/user MUST be strictly blocked
    const blockedRes = await createNotification(mockDb, {
      userId: 'usr_jihad',
      type: 'developer_tech_alert',
      titleAr: 'اختبار',
      titleEn: 'Test',
      messageAr: 'رسالة',
      messageEn: 'Message'
    });
    assert.strictEqual(blockedRes, null);
    assert.strictEqual(insertedNotifs.length, 0, 'Non-developer account must NEVER receive developer_tech_alert');

    // 2. Real production technical error incident sends notification ONLY to usr_ahmad
    const fpUnique = 'fp_dev_only_' + Date.now();
    await recordErrorIncident({ _db: mockDb }, {
      userId: 'usr_jihad',
      isDemo: false,
      fingerprint: fpUnique,
      service: 'documents',
      endpoint: 'POST /api/documents',
      errorType: 'StorageUploadError',
      errorMessage: 'R2 upload failed unexpectedly'
    });
    assert.strictEqual(insertedNotifs.length, 1, 'Production technical error must send 1 in-app notification');
    assert.strictEqual(insertedNotifs[0].user_id, DEVELOPER_ACCOUNT_ID, 'Notification MUST strictly target usr_ahmad');
    assert.strictEqual(insertedNotifs[0].type, 'developer_tech_alert');

    // 3. Repeated identical fingerprint within cooldown sends 0 extra notifications (anti-spam)
    await recordErrorIncident({ _db: mockDb }, {
      userId: 'usr_hanan',
      isDemo: false,
      fingerprint: fpUnique,
      service: 'documents',
      endpoint: 'POST /api/documents',
      errorType: 'StorageUploadError',
      errorMessage: 'R2 upload failed unexpectedly'
    });
    assert.strictEqual(insertedNotifs.length, 1, 'Duplicate fingerprint within cooldown must not spam developer');

    // 4. Demo error incident sends 0 developer notifications
    await recordErrorIncident({ _db: mockDb }, {
      userId: 'usr_demo',
      isDemo: true,
      fingerprint: 'fp_demo_only_' + Date.now(),
      errorType: 'DemoError',
      errorMessage: 'Simulated demo error'
    });
    assert.strictEqual(insertedNotifs.length, 1, 'Demo error must NEVER notify real developer account');
  });

  await t.test('9. Email alerting: honest failure propagation, trimmed RESEND_API_KEY, ADMIN_EMAIL fallback, and inviteUrl when unconfigured', async () => {
    // 1. Key trimming & recipient resolution parity
    assert.strictEqual(getResendApiKey({ RESEND_API_KEY: '  "dummy-resend-trimmed"  ' }), 'dummy-resend-trimmed');
    assert.strictEqual(isEmailGatewayConfigured({ RESEND_API_KEY: '   ' }), false);
    assert.strictEqual(isEmailGatewayConfigured({ RESEND_API_KEY: 'dummy-resend-placeholder' }), true);
    assert.strictEqual(getAlertRecipientEmail({ ADMIN_EMAIL: 'owner@example.com' }), 'owner@example.com');
    assert.strictEqual(getAlertRecipientEmail({ ALERT_EMAIL: 'alerts@example.com', ADMIN_EMAIL: 'owner@example.com' }), 'alerts@example.com');
    assert.strictEqual(getAlertRecipientEmail({}), 'admin@darc-design.bond');

    const db = createMockSupabase({
      usr_ahmad: { id: 'usr_ahmad', name: 'Ahmad', email: 'ahmad@darc-design.bond', role_id: 'admin', status: 'active', custom_fields: { tokenVersion: 1 } },
      usr_pending_inv: { id: 'usr_pending_inv', name: 'New Member', email: 'member@darc-design.bond', role_id: 'architect', status: 'pending', custom_fields: { tokenVersion: 1 } }
    });
    const adminToken = await sign({
      userId: 'usr_ahmad',
      roleId: 'admin',
      v: 1,
      jti: 'jti-email-test-1',
      exp: Math.floor(Date.now() / 1000) + 3600
    }, TEST_JWT_SECRET, 'HS256');

    // 2. Simulated incident email MUST record sent: false (never true in sandbox)
    const simInc = await recordErrorIncident({ _db: db }, {
      userId: 'usr_ahmad',
      isDemo: false,
      errorType: 'SimEmailCheck',
      errorMessage: 'Check simulated emailAlert.sent flag'
    });
    assert.strictEqual(simInc.incident.emailAlert.status, 'simulated_sandbox');
    assert.strictEqual(simInc.incident.emailAlert.sent, false, 'Simulated email must set sent: false');

    // 3. POST /api/users/:id/invite without RESEND_API_KEY returns emailSent: false AND exposes inviteUrl
    const inviteRes = await worker.fetch(new Request('https://api.darc-design.bond/api/users/usr_pending_inv/invite', {
      method: 'POST',
      headers: {
        'Cookie': `__Host-darc_session=${adminToken}`,
        'Origin': 'https://panel.darc-design.bond',
        'Content-Type': 'application/json'
      }
    }), { _db: db, JWT_SECRET: TEST_JWT_SECRET });
    assert.strictEqual(inviteRes.status, 200);
    const inviteJson = await inviteRes.json();
    assert.strictEqual(inviteJson.emailConfigured, false);
    assert.strictEqual(inviteJson.emailSent, false, 'Simulated invite MUST NOT report emailSent: true');
    assert.ok(typeof inviteJson.inviteUrl === 'string' && inviteJson.inviteUrl.includes('activate'), 'inviteUrl must be returned when email is not genuinely sent');

    // 4. POST /api/telemetry/test-email propagates Resend failure as HTTP 502 with ok: false
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opts) => {
      if (String(url).includes('api.resend.com/emails')) {
        assert.strictEqual(opts.headers.Authorization, 'Bearer dummy-resend-header-key', 'RESEND_API_KEY must be trimmed before Bearer header');
        return new Response(JSON.stringify({ message: 'The darc-design.bond domain is not verified.' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return origFetch(url, opts);
    };
    try {
      const testEmailRes = await worker.fetch(new Request('https://api.darc-design.bond/api/telemetry/test-email', {
        method: 'POST',
        headers: {
          'Cookie': `__Host-darc_session=${adminToken}`,
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ to: 'owner@example.com' })
      }), {
        _db: db,
        JWT_SECRET: TEST_JWT_SECRET,
        RESEND_API_KEY: '  dummy-resend-header-key  ',
        ADMIN_EMAIL: 'owner@example.com'
      });
      assert.strictEqual(testEmailRes.status, 502, 'Resend failure must return HTTP 502 instead of false 200');
      const testEmailJson = await testEmailRes.json();
      assert.strictEqual(testEmailJson.ok, false);
      assert.strictEqual(testEmailJson.success, false);
      assert.match(testEmailJson.error, /not verified/i);
    } finally {
      globalThis.fetch = origFetch;
    }

    // 5. Frontend handles emailSent, test-email failure, and failed incident receipt explicitly
    const eventsSrc = fs.readFileSync('public/src/core/events.js', 'utf8');
    const diagSrc = fs.readFileSync('public/src/features/settings/diagnostics.js', 'utf8');
    assert.match(eventsSrc, /if \(result\?\.emailSent\)/);
    assert.match(eventsSrc, /if \(res\?\.ok === false \|\| res\?\.success === false\)/);
    assert.match(diagSrc, /inc\.emailAlert\?\.status === 'failed'/);
  });
});
