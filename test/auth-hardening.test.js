import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { sign } from 'hono/jwt';
import worker from '../darc-cloud-backend/src/index.js';
import {
  HOST_SESSION_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  getSessionToken
} from '../darc-cloud-backend/src/core/cookie.js';
import { isAllowedOrigin } from '../darc-cloud-backend/src/core/security.js';
import { expandIpv6, getIpRateLimitKey, getClientIp, isForgotPasswordEmailRateLimited } from '../darc-cloud-backend/src/core/rate-limit.js';
import {
  hashPassword,
  verifyPassword,
  needsPasswordRehash,
  validatePasswordStrength,
  HASH_PREFIX_V2
} from '../darc-cloud-backend/src/features/auth/password.utils.js';
import { updateDeviceSessionOnRefresh, recordLoginDevice, revokeUserDevice } from '../darc-cloud-backend/src/features/auth/devices.service.js';

const SECRET = 'darc_auth_hardening_test_secret_2026_32plus';

function makeHardeningDb(seedUsers = {}) {
  const users = new Map(Object.entries(seedUsers));
  const revokedSessions = [];
  const usedChallenges = new Set();
  const loginDevices = [];
  const auditLogs = [];

  const from = (table) => {
    if (table === 'users') {
      const makeBuilder = (filters = {}) => ({
        select: () => makeBuilder(filters),
        eq: (c, v) => makeBuilder({ ...filters, [c]: v }),
        in: (c, vals) => makeBuilder({ ...filters, [`in_${c}`]: vals }),
        or: () => makeBuilder(filters),
        limit: () => makeBuilder(filters),
        maybeSingle: async () => {
          for (const u of users.values()) {
            const match = Object.entries(filters).every(([k, v]) =>
              k.startsWith('in_') ? v.includes(u[k.slice(3)]) : u[k] === v
            );
            if (match) return { data: { ...u }, error: null };
          }
          return { data: null, error: null };
        },
        update: (patch) => {
          const updFilters = {};
          const updChain = {
            eq: (c, v) => {
              updFilters[c] = v;
              return updChain;
            },
            select: () => ({
              maybeSingle: async () => {
                for (const [id, u] of users.entries()) {
                  const ok = Object.entries(updFilters).every(([k, v]) => u[k] === v);
                  if (ok) {
                    const updated = { ...u, ...patch };
                    users.set(id, updated);
                    return { data: { ...updated }, error: null };
                  }
                }
                return { data: null, error: null };
              }
            }),
            then: (resolve) => {
              for (const [id, u] of users.entries()) {
                const ok = Object.entries(updFilters).every(([k, v]) => u[k] === v);
                if (ok) users.set(id, { ...u, ...patch });
              }
              resolve({ data: null, error: null });
            }
          };
          return updChain;
        }
      });
      return makeBuilder();
    }

    if (table === 'revoked_sessions') {
      return {
        select: () => ({
          eq: async (col, val) => ({ data: revokedSessions.filter((r) => r[col] === val), error: null })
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

    if (table === 'webauthn_used_challenges') {
      return {
        insert: async (rows) => {
          for (const r of rows) {
            if (usedChallenges.has(r.cid)) {
              return { data: null, error: { code: '23505', message: 'duplicate key value' } };
            }
            usedChallenges.add(r.cid);
          }
          return { data: null, error: null };
        }
      };
    }

    if (table === 'user_login_devices') {
      return {
        upsert: async (rows) => {
          for (const r of rows) {
            const idx = loginDevices.findIndex((d) => d.user_id === r.user_id && d.device_key === r.device_key);
            if (idx >= 0) loginDevices[idx] = { ...loginDevices[idx], ...r };
            else loginDevices.push({ ...r });
          }
          return { data: null, error: null };
        },
        select: () => ({
          eq: (c1, v1) => ({
            eq: (c2, v2) => ({
              is: () => ({
                maybeSingle: async () => {
                  const found = loginDevices.find((d) => d[c1] === v1 && d[c2] === v2 && !d.revoked_at);
                  return { data: found ? { ...found } : null, error: null };
                }
              })
            })
          })
        }),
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
      };
    }

    if (table === 'audit_logs') {
      return {
        insert: async (rows) => {
          auditLogs.push(...rows);
          return { data: null, error: null };
        }
      };
    }

    if (table === 'roles') {
      const rolesMap = new Map([
        ['admin', { id: 'admin', permissions: ['*'] }],
        ['team_member', { id: 'team_member', permissions: ['view_dashboard', 'view_projects', 'edit_tasks'] }]
      ]);
      return {
        select: () => ({
          eq: (_c, v) => ({
            is: () => ({ maybeSingle: async () => ({ data: rolesMap.get(v) || null, error: null }) }),
            maybeSingle: async () => ({ data: rolesMap.get(v) || null, error: null })
          })
        })
      };
    }

    return {
      select: () => ({ maybeSingle: async () => ({ data: null, error: null }), limit: async () => ({ data: [], error: null }) }),
      insert: async () => ({ data: null, error: null })
    };
  };

  return { from, _users: users, _revokedSessions: revokedSessions, _usedChallenges: usedChallenges, _loginDevices: loginDevices, _auditLogs: auditLogs };
}

test('--- Backend Auth, Cookies & Session Hardening Suite (B1-B16) ---', async (t) => {

  await t.test('B2: Impersonated sessions are strictly blocked (403) on impersonate, passkeys, change-password, and logout-all', async () => {
    const db = makeHardeningDb({
      usr_target: { id: 'usr_target', name: 'Target', email: 't@darc-design.bond', role_id: 'admin', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } }
    });
    const nowSec = Math.floor(Date.now() / 1000);
    const impJwt = await sign({
      userId: 'usr_target',
      roleId: 'admin',
      v: 1,
      jti: 'jti-imp-guard-1',
      impBy: 'usr_admin',
      isImpersonated: true,
      noExtend: true,
      exp: nowSec + 3600,
      absExp: nowSec + 3600
    }, SECRET, 'HS256');

    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };
    const headers = {
      Cookie: `${HOST_SESSION_COOKIE_NAME}=${impJwt}`,
      Origin: 'https://panel.darc-design.bond',
      'Content-Type': 'application/json'
    };

    const r1 = await worker.fetch(new Request('https://api.darc-design.bond/api/users/usr_other/impersonate', { method: 'POST', headers }), env);
    assert.strictEqual(r1.status, 403, 'Chained impersonation must return 403');

    const r2 = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/passkeys', { method: 'GET', headers }), env);
    assert.strictEqual(r2.status, 403, 'Impersonated session must not access passkey management');

    const r3 = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/change-password', {
      method: 'POST', headers, body: JSON.stringify({ oldPassword: 'OldPassword123!', newPassword: 'NewPassword123!' })
    }), env);
    assert.strictEqual(r3.status, 403, 'Impersonated session must not change password');

    const r4 = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/logout-all', { method: 'POST', headers }), env);
    assert.strictEqual(r4.status, 403, 'Impersonated session must not invoke logout-all');
  });

  await t.test('B3 & B6: Sliding refresh preserves concurrent oldJti requests while device revoke blocks both oldJti and newJti via sid', async () => {
    const db = makeHardeningDb({
      usr_sid: { id: 'usr_sid', name: 'SID User', email: 'sid@darc-design.bond', role_id: 'team_member', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } }
    });
    const mockCtx = {
      req: { path: '/api/auth/login', header: (n) => ({ 'user-agent': 'Chrome/131 Mac OS X', 'cf-connecting-ip': '185.191.10.20' }[n.toLowerCase()] || '') },
      get: () => undefined
    };

    const sid = 'sid_family_001';
    const rec = await recordLoginDevice(mockCtx, db, { id: 'usr_sid' }, { jti: 'jti_old_1', sid, authMethod: 'password' });
    assert.strictEqual(rec.ok, true);
    assert.strictEqual(rec.sid, sid);

    // Sliding refresh updates device jti to jti_new_2 WITHOUT revoking jti_old_1 immediately
    await updateDeviceSessionOnRefresh(db, 'usr_sid', { sid, oldJti: 'jti_old_1', newJti: 'jti_new_2' });
    assert.strictEqual(db._loginDevices[0].jti, 'jti_new_2', 'Device jti must update on sliding refresh');
    assert.strictEqual(db._revokedSessions.some((r) => r.jti === 'jti_old_1'), false, 'oldJti must NOT be revoked immediately on sliding refresh (prevents concurrent in-flight 401 logout)');

    // Concurrent in-flight request with oldJti succeeds
    const nowSec = Math.floor(Date.now() / 1000);
    const oldJwt = await sign({ userId: 'usr_sid', roleId: 'team_member', v: 1, jti: 'jti_old_1', sid, exp: nowSec + 3600 }, SECRET, 'HS256');
    const newJwt = await sign({ userId: 'usr_sid', roleId: 'team_member', v: 1, jti: 'jti_new_2', sid, exp: nowSec + 5 * 24 * 3600 }, SECRET, 'HS256');
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    const inflightRes = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/devices', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${oldJwt}` }
    }), env);
    assert.strictEqual(inflightRes.status, 200, 'Concurrent in-flight request carrying oldJti must succeed during sliding refresh');

    // Explicit device revoke invalidates the entire sid family -> BOTH oldJti and newJti are rejected with 401
    const revRes = await revokeUserDevice(db, 'usr_sid', rec.deviceId);
    assert.strictEqual(revRes.ok, true);
    assert.ok(db._revokedSessions.some((r) => r.sid === sid), 'Revoking device must persist sid revocation');

    const afterRevokeOld = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/devices', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${oldJwt}` }
    }), env);
    assert.strictEqual(afterRevokeOld.status, 401, 'oldJti must be rejected after sid device revoke');

    const afterRevokeNew = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/devices', {
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${newJwt}` }
    }), env);
    assert.strictEqual(afterRevokeNew.status, 401, 'newJti must be rejected after sid device revoke');
  });

  await t.test('B7: Concurrent /reset-password TOCTOU request with 0 rows updated returns 400', async () => {
    const cryptoMod = await import('node:crypto');
    const rawToken = 'abcdef0123456789abcdef0123456789';
    const tokenHash = cryptoMod.createHash('sha256').update(rawToken).digest('hex');
    const raceDb = {
      from: (table) => {
        if (table === 'users') {
          return {
            select: () => ({
              or: () => ({
                maybeSingle: async () => ({
                  data: {
                    id: 'usr_race_1',
                    email: 'race@darc-design.bond',
                    role_id: 'team_member',
                    status: 'active',
                    custom_fields: {
                      tokenVersion: 1,
                      resetTokenHash: tokenHash,
                      resetExpiresAt: new Date(Date.now() + 600000).toISOString()
                    }
                  },
                  error: null
                })
              })
            }),
            update: () => {
              const chain = {
                eq: () => chain,
                select: () => ({
                  maybeSingle: async () => ({ data: null, error: null }) // Simulates 0 rows matched (already consumed by concurrent request)
                })
              };
              return chain;
            }
          };
        }
        return { insert: async () => ({ data: null, error: null }) };
      }
    };

    const res = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/reset-password', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.44' },
      body: JSON.stringify({ token: rawToken, newPassword: 'StrongPassword#2026' })
    }), { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: raceDb });

    assert.strictEqual(res.status, 400, 'Concurrent second reset-password with 0 updated rows must return 400');
  });

  await t.test('DR Backup Workflow: enforces PG17 client, pipefail, non-empty SQL dump validation, and min size check', () => {
    const yml = fs.readFileSync('.github/workflows/database-backup.yml', 'utf8');
    assert.ok(yml.includes('set -euo pipefail'), 'Backup workflow must enforce set -euo pipefail');
    assert.ok(yml.includes('postgresql-client-17'), 'Backup workflow must install postgresql-client-17 to match Supabase PG 17');
    assert.ok(!yml.includes('pg_dump --clean --if-exists --no-owner --no-privileges -d "$SUPABASE_DB_URL" | gzip'), 'Backup workflow must not pipe pg_dump directly to gzip without validation');
    assert.ok(yml.includes('-lt 1024'), 'Backup workflow must reject raw SQL dumps smaller than 1024 bytes');
    assert.ok(yml.includes('-lt 256'), 'Backup workflow must reject compressed/encrypted backups smaller than 256 bytes');
  });

  await t.test('B4: Invite & Activate strictly require user.status === pending', async () => {
    const db = makeHardeningDb({
      usr_admin: { id: 'usr_admin', name: 'Admin', email: 'a@darc-design.bond', role_id: 'admin', status: 'active', token_version: 1, custom_fields: { tokenVersion: 1 } },
      usr_active: { id: 'usr_active', name: 'Active', email: 'act@darc-design.bond', role_id: 'team_member', status: 'active', invite_token: 'abc1234567890123456789012345', token_version: 1, custom_fields: { tokenVersion: 1 } }
    });
    const nowSec = Math.floor(Date.now() / 1000);
    const adminJwt = await sign({ userId: 'usr_admin', roleId: 'admin', v: 1, jti: 'jti-adm-inv', exp: nowSec + 5 * 24 * 3600 }, SECRET, 'HS256');
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', _db: db };

    const invRes = await worker.fetch(new Request('https://api.darc-design.bond/api/users/usr_active/invite', {
      method: 'POST',
      headers: { Cookie: `${HOST_SESSION_COOKIE_NAME}=${adminJwt}`, Origin: 'https://panel.darc-design.bond' }
    }), env);
    assert.strictEqual(invRes.status, 400, 'Invite must reject already-active users');

    const actRes = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/activate', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: 'abc1234567890123456789012345', password: 'StrongPassword#2026' })
    }), env);
    assert.strictEqual(actRes.status, 400, 'Activate must reject already-active users');
  });

  await t.test('B5: Production Turnstile is fail-closed when TURNSTILE_SECRET_KEY is configured, while Demo remains accessible', async () => {
    const db = makeHardeningDb({});
    const env = { JWT_SECRET: SECRET, ENVIRONMENT: 'production', TURNSTILE_SECRET_KEY: 'ts_live_secret_key', _db: db };

    // Missing/fallback token in production -> 403 fail-closed immediately
    const res = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.10' },
      body: JSON.stringify({ email: 'user@darc-design.bond', password: 'StrongPassword#2026', turnstileToken: 'fallback_client' })
    }), env);
    assert.strictEqual(res.status, 403, 'Production login without genuine Turnstile token must fail-closed');
    const body = await res.json();
    assert.strictEqual(body.code, 'TURNSTILE_CHALLENGE_REQUIRED');

    // Demo login still succeeds cleanly in production
    const demoRes = await worker.fetch(new Request('https://api.darc-design.bond/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://panel.darc-design.bond', 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.11' },
      body: JSON.stringify({ email: 'demo@darc-design.bond', password: 'demo123456' })
    }), env);
    assert.strictEqual(demoRes.status, 200, 'Demo login must remain accessible in production');

    // wrangler.toml enforces ENVIRONMENT = "production" and workers_dev = false
    const wranglerToml = fs.readFileSync('darc-cloud-backend/wrangler.toml', 'utf8');
    assert.ok(wranglerToml.includes('workers_dev = false'), 'wrangler.toml must disable workers_dev');
    assert.ok(wranglerToml.includes('ENVIRONMENT = "production"'), 'wrangler.toml must set ENVIRONMENT = "production"');
  });

  await t.test('B8 & B9: Localhost origins blocked in production, IPv6 :: expansion, XFF untrusted in prod, per-email forgot limit', () => {
    assert.strictEqual(isAllowedOrigin('http://localhost:4318', { ENVIRONMENT: 'development' }), true);
    assert.strictEqual(isAllowedOrigin('http://localhost:4318', { ENVIRONMENT: 'production' }), false);
    assert.strictEqual(isAllowedOrigin('http://app.darc.local', { ENVIRONMENT: 'production' }), false);
    assert.strictEqual(isAllowedOrigin('https://panel.darc-design.bond', { ENVIRONMENT: 'production' }), true);

    assert.strictEqual(expandIpv6('2001:db8::1'), '2001:0db8:0000:0000:0000:0000:0000:0001');
    assert.strictEqual(getIpRateLimitKey('2001:db8::1'), '2001:0db8:0000:0000::/64');
    assert.strictEqual(getIpRateLimitKey('2001:db8::abcd'), '2001:0db8:0000:0000::/64');

    const spoofedCtx = {
      env: { ENVIRONMENT: 'production' },
      req: { header: (n) => (n.toLowerCase() === 'x-forwarded-for' ? '127.0.0.1' : undefined) }
    };
    assert.strictEqual(getClientIp(spoofedCtx), 'unknown', 'Production must never trust raw X-Forwarded-For without cf-connecting-ip');

    const targetEmail = `ratelimit_${Date.now()}@darc-design.bond`;
    for (let i = 0; i < 4; i++) {
      assert.strictEqual(isForgotPasswordEmailRateLimited(targetEmail), false);
    }
    assert.strictEqual(isForgotPasswordEmailRateLimited(targetEmail), true, '5th forgot-password for same email must be rate-limited');
  });

  await t.test('B10, B13 & B16: __Host- dual-read cookie, scrypt N=32768 + password policy, X-Request-Id sanitization & no-store/CORP', async () => {
    // Scrypt N=32768 v2 hash & verification
    const hash = await hashPassword('EnterprisePass#2026');
    assert.ok(hash.startsWith(`${HASH_PREFIX_V2}:`), 'New hashes must use s32k (N=32768) prefix');
    assert.strictEqual(needsPasswordRehash(hash), false);
    assert.strictEqual(await verifyPassword('EnterprisePass#2026', hash), true);
    assert.strictEqual(await verifyPassword('WrongPass#2026', hash), false);

    // Password policy rejects whitespace-only & email-matching passwords
    assert.strictEqual(validatePasswordStrength('          ').ok, false, 'Whitespace-only password must be rejected');
    assert.strictEqual(validatePasswordStrength('user@darc.bond', 'user@darc.bond').ok, false, 'Password equal to email must be rejected');

    // Cookie dual-read prefers __Host-darc_session
    const mockRaw = new Request('https://api.darc-design.bond/api/health', {
      headers: { Cookie: `${SESSION_COOKIE_NAME}=legacy_tok; ${HOST_SESSION_COOKIE_NAME}=host_tok` }
    });
    const mockReqHost = { req: { raw: mockRaw, header: (n) => mockRaw.headers.get(n) } };
    assert.strictEqual(getSessionToken(mockReqHost), 'host_tok');

    // Security headers on /api/health: no-store, CORP: same-site, sanitized X-Request-Id
    const res = await worker.fetch(new Request('https://api.darc-design.bond/api/health', {
      headers: { 'X-Request-Id': 'bad header <script>!!' }
    }), { ENVIRONMENT: 'production', JWT_SECRET: SECRET });
    assert.strictEqual(res.status, 200);
    assert.ok((res.headers.get('cache-control') || '').includes('no-store'), 'API JSON must set Cache-Control: no-store');
    assert.strictEqual(res.headers.get('cross-origin-resource-policy'), 'same-site', 'API JSON must set CORP: same-site');
    assert.ok(/^req_[a-f0-9]+$/.test(res.headers.get('x-request-id') || ''), 'Invalid X-Request-Id must be replaced with sanitized server ID');
  });
});
