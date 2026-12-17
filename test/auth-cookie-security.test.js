import test from 'node:test';
import assert from 'node:assert';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';
import { sign } from 'hono/jwt';
import {
  SESSION_COOKIE_NAME,
  HOST_SESSION_COOKIE_NAME,
  CLIENT_INDICATOR_COOKIE,
  WEBAUTHN_CHALLENGE_COOKIE_NAME,
  HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME,
  WEBAUTHN_MFA_COOKIE_NAME,
  HOST_WEBAUTHN_MFA_COOKIE_NAME,
  isSecureRequest,
  setSessionCookie,
  clearSessionCookie,
  getSessionToken
} from '../darc-cloud-backend/src/core/cookie.js';
import { csrfGuardMiddleware, computeClientFingerprint } from '../darc-cloud-backend/src/core/security.js';
import {
  signChallengeCookieValue,
  verifyChallengeCookieValue,
  PURPOSE_WEBAUTHN_CHALLENGE,
  PURPOSE_MFA_PREAUTH
} from '../darc-cloud-backend/src/features/auth/passkeys.routes.js';
import worker from '../darc-cloud-backend/src/index.js';

function getSetCookies(headers) {
  if (typeof headers.getSetCookie === 'function') {
    return headers.getSetCookie();
  }
  const single = headers.get('set-cookie');
  return single ? [single] : [];
}

test('--- HttpOnly, Secure, SameSite=Strict Cookie Authentication Suite ---', async (t) => {
  await t.test('1. setSessionCookie issues HttpOnly, Secure, SameSite=Strict cookie on HTTPS production', async () => {
    const app = new Hono();
    app.post('/login', (c) => {
      setSessionCookie(c, 'jwt.header.payload', 604800);
      return c.json({ ok: true });
    });

    const res = await app.fetch(
      new Request('https://api.darc-design.bond/login', { method: 'POST' }),
      { ENVIRONMENT: 'production' }
    );

    const setCookies = getSetCookies(res.headers);
    const sessionCookie = setCookies.find((c) => c.startsWith(`${HOST_SESSION_COOKIE_NAME}=jwt.header.payload`));
    const legacyPurgeCookie = setCookies.find((c) => c.startsWith(`${SESSION_COOKIE_NAME}=;`) && c.includes('Domain=.darc-design.bond'));
    const indicatorCookie = setCookies.find((c) => c.startsWith(`${CLIENT_INDICATOR_COOKIE}=1`));

    assert.ok(legacyPurgeCookie, 'Legacy domain-scoped darc_session must be purged on login/refresh');
    assert.ok(sessionCookie, 'Primary __Host-darc_session Set-Cookie header must be present');
    assert.ok(sessionCookie.includes('__Host-darc_session=jwt.header.payload'), 'Session cookie must contain the JWT');
    assert.ok(sessionCookie.includes('HttpOnly'), 'Session cookie must have HttpOnly flag');
    assert.ok(sessionCookie.includes('Secure'), 'Session cookie must have Secure flag');
    assert.ok(sessionCookie.includes('SameSite=Strict'), 'Session cookie must enforce SameSite=Strict');
    assert.ok(sessionCookie.includes('Path=/'), 'Session cookie must scope to Path=/');
    assert.ok(!sessionCookie.includes('Domain='), 'Session cookie must be Host-Only (no Domain attribute)');
    assert.ok(sessionCookie.includes('Max-Age=604800'), 'Session cookie must set Max-Age');

    assert.ok(indicatorCookie, 'Client presence indicator cookie must be present');
    assert.ok(indicatorCookie.includes('darc_logged_in=1'), 'Indicator cookie must only contain presence flag');
    assert.ok(!indicatorCookie.includes('HttpOnly'), 'Indicator cookie must be readable by frontend session checks');
    assert.ok(indicatorCookie.includes('Secure'), 'Indicator cookie must have Secure flag');
    assert.ok(indicatorCookie.includes('SameSite=Strict'), 'Indicator cookie must enforce SameSite=Strict');
    assert.ok(indicatorCookie.includes('Domain=.darc-design.bond'), 'Indicator cookie must bind to .darc-design.bond for panel access');
  });

  await t.test('2. isSecureRequest is fail-secure (Secure=true everywhere except plain HTTP localhost dev)', () => {
    const mockCtx = (url, headers = {}, env = {}) => ({
      req: {
        url,
        header: (name) => headers[name.toLowerCase()] || undefined
      },
      env
    });

    assert.strictEqual(isSecureRequest(mockCtx('https://api.darc-design.bond/api/auth/login')), true);
    assert.strictEqual(isSecureRequest(mockCtx('http://internal.worker/api/auth/login', { 'x-forwarded-proto': 'https' })), true);
    assert.strictEqual(isSecureRequest(mockCtx('http://localhost:8787/api/auth/login', {}, { ENVIRONMENT: 'production' })), true);
    assert.strictEqual(isSecureRequest(mockCtx('http://staging.darc-design.bond/api/auth/login')), true);
    assert.strictEqual(isSecureRequest(mockCtx('http://localhost:8787/api/auth/login')), false);
    assert.strictEqual(isSecureRequest(mockCtx('http://127.0.0.1:8787/api/auth/login')), false);
  });

  await t.test('3. getSessionToken reads strictly from HttpOnly cookie and rejects Authorization Bearer', async () => {
    const app = new Hono();
    app.get('/whoami', (c) => c.json({ token: getSessionToken(c) }));

    // Valid HttpOnly cookie
    const resCookie = await app.fetch(
      new Request('https://api.darc-design.bond/whoami', {
        headers: { Cookie: `${SESSION_COOKIE_NAME}=valid_cookie_jwt` }
      })
    );
    const dataCookie = await resCookie.json();
    assert.strictEqual(dataCookie.token, 'valid_cookie_jwt', 'Must read JWT from darc_session cookie');

    // Authorization Bearer ONLY (no cookie) -> MUST BE REJECTED
    const resBearer = await app.fetch(
      new Request('https://api.darc-design.bond/whoami', {
        headers: { Authorization: 'Bearer leaked_localstorage_jwt' }
      })
    );
    const dataBearer = await resBearer.json();
    assert.strictEqual(dataBearer.token, null, 'Must reject Authorization Bearer header without HttpOnly cookie');

    // Browser preference cookies + Authorization Bearer -> MUST BE REJECTED
    const resMixed = await app.fetch(
      new Request('https://api.darc-design.bond/whoami', {
        headers: {
          Cookie: 'darc_theme=dark; darc_lang=ar',
          Authorization: 'Bearer ghost_session_jwt'
        }
      })
    );
    const dataMixed = await resMixed.json();
    assert.strictEqual(dataMixed.token, null, 'Must never resurrect deleted cookie session via Bearer header');
  });

  await t.test('4. clearSessionCookie expires cookies with matching HttpOnly, Secure, SameSite=Strict attributes', async () => {
    const app = new Hono();
    app.post('/logout', (c) => {
      clearSessionCookie(c);
      return c.json({ ok: true });
    });

    const res = await app.fetch(
      new Request('https://api.darc-design.bond/logout', { method: 'POST' }),
      { ENVIRONMENT: 'production' }
    );

    const setCookies = getSetCookies(res.headers);
    const clearedSession = setCookies.filter((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`));
    assert.ok(clearedSession.length >= 2, 'Must clear both domain-scoped and host-only session cookies');
    for (const cookieStr of clearedSession) {
      assert.ok(cookieStr.includes('HttpOnly'), 'Cleared session cookie must preserve HttpOnly');
      assert.ok(cookieStr.includes('Secure'), 'Cleared session cookie must preserve Secure');
      assert.ok(cookieStr.includes('SameSite=Strict'), 'Cleared session cookie must preserve SameSite=Strict');
      assert.ok(cookieStr.includes('Max-Age=0') || cookieStr.includes('Expires=Thu, 01 Jan 1970'), 'Cleared cookie must expire immediately');
    }
    assert.ok(
      !setCookies.some((c) => c.startsWith(`${WEBAUTHN_CHALLENGE_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_MFA_COOKIE_NAME}=`)),
      'clearSessionCookie must NOT emit redundant deletion headers for absent WebAuthn/MFA cookies'
    );

    const resWithMfa = await app.fetch(
      new Request('https://api.darc-design.bond/logout', {
        method: 'POST',
        headers: { Cookie: `${WEBAUTHN_MFA_COOKIE_NAME}=pending_val` }
      }),
      { ENVIRONMENT: 'production' }
    );
    const mfaCookies = getSetCookies(resWithMfa.headers);
    const clearedMfa = mfaCookies.find((c) => c.startsWith(`${WEBAUTHN_MFA_COOKIE_NAME}=`));
    assert.ok(
      clearedMfa && clearedMfa.includes('HttpOnly') && clearedMfa.includes('Secure') && clearedMfa.includes('SameSite=Strict'),
      'clearSessionCookie must conditionally delete WebAuthn MFA cookie when present'
    );
  });

  await t.test('5. End-to-End Worker Login, Protected Route, and Logout enforce HttpOnly cookie auth (zero JWT in JSON)', async () => {
    const testEnv = {
      ENVIRONMENT: 'production',
      JWT_SECRET: 'test_super_secret_key_for_cookie_auth_suite_2026'
    };

    // A. Login via real worker endpoint (demo sandbox avoids external DB)
    const loginRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Origin': 'https://panel.darc-design.bond'
        },
        body: JSON.stringify({
          email: 'demo@darc-design.bond',
          password: 'demo123456',
          turnstileToken: 'bypass_dev'
        })
      }),
      testEnv
    );

    assert.strictEqual(loginRes.status, 200, 'Login must succeed with 200 OK');
    const loginJson = await loginRes.json();
    assert.strictEqual(loginJson.token, undefined, 'Login JSON response MUST NOT expose JWT token to frontend JS');
    assert.strictEqual(loginJson.ok, true, 'Login JSON response must confirm ok: true');
    assert.ok(loginJson.user, 'Login JSON response must include safe user profile');

    const setCookies = getSetCookies(loginRes.headers);
    const sessionHeader = setCookies.find((c) => c.startsWith(`${HOST_SESSION_COOKIE_NAME}=`) && !c.startsWith(`${HOST_SESSION_COOKIE_NAME}=;`));
    assert.ok(sessionHeader, 'Login must emit __Host-darc_session Set-Cookie');
    assert.ok(sessionHeader.includes('HttpOnly'), 'Login __Host-darc_session must be HttpOnly');
    assert.ok(sessionHeader.includes('Secure'), 'Login __Host-darc_session must be Secure');
    assert.ok(sessionHeader.includes('SameSite=Strict'), 'Login __Host-darc_session must be SameSite=Strict');

    const jwtValue = sessionHeader.split(';')[0].split('=')[1];
    assert.ok(jwtValue && jwtValue.split('.').length === 3, '__Host-darc_session cookie must contain a valid 3-part JWT');

    // B. Protected route with HttpOnly Cookie succeeds
    const bootstrapCookieRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/bootstrap', {
        method: 'GET',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Cookie': `${HOST_SESSION_COOKIE_NAME}=${jwtValue}`
        }
      }),
      testEnv
    );
    assert.strictEqual(bootstrapCookieRes.status, 200, 'Protected route must succeed when valid HttpOnly cookie is sent');

    // C. Protected route with Authorization Bearer ONLY (without cookie) is rejected with 401
    const bootstrapBearerRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/bootstrap', {
        method: 'GET',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Authorization': `Bearer ${jwtValue}`
        }
      }),
      testEnv
    );
    assert.strictEqual(bootstrapBearerRes.status, 401, 'Protected route must reject Authorization Bearer without HttpOnly cookie');

    // D. Logout clears the HttpOnly cookie
    const logoutRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/logout', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Cookie': `${SESSION_COOKIE_NAME}=${jwtValue}`
        }
      }),
      testEnv
    );
    assert.strictEqual(logoutRes.status, 200, 'Logout must succeed');
    const logoutCookies = getSetCookies(logoutRes.headers);
    const cleared = logoutCookies.find((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`));
    assert.ok(cleared && cleared.includes('SameSite=Strict') && cleared.includes('HttpOnly'), 'Logout must clear HttpOnly SameSite=Strict cookie');
  });

  await t.test('6. CSRF Guard blocks cookie-authenticated state-changing requests without valid Origin/Referer', async () => {
    const app = new Hono();
    app.use('/api/*', csrfGuardMiddleware());
    app.post('/api/test-mutation', (c) => c.json({ ok: true }));

    // Cookie present + missing Origin/Referer (even if Authorization header is spoofed) -> 403
    const missingOriginRes = await app.fetch(
      new Request('https://api.darc-design.bond/api/test-mutation', {
        method: 'POST',
        headers: {
          'Cookie': `${SESSION_COOKIE_NAME}=jwt.val.sig`,
          'Authorization': 'Bearer dummy'
        }
      })
    );
    assert.strictEqual(missingOriginRes.status, 403, 'Cookie-authenticated mutation without Origin/Referer must be blocked');

    // Cross-site Origin -> 403
    const evilOriginRes = await app.fetch(
      new Request('https://api.darc-design.bond/api/test-mutation', {
        method: 'POST',
        headers: {
          'Cookie': `${SESSION_COOKIE_NAME}=jwt.val.sig`,
          'Origin': 'https://evil-attacker.example'
        }
      })
    );
    assert.strictEqual(evilOriginRes.status, 403, 'Cross-site Origin must be rejected');

    // Allowed same-site Origin -> 200
    const allowedOriginRes = await app.fetch(
      new Request('https://api.darc-design.bond/api/test-mutation', {
        method: 'POST',
        headers: {
          'Cookie': `${SESSION_COOKIE_NAME}=jwt.val.sig`,
          'Origin': 'https://panel.darc-design.bond'
        }
      })
    );
    assert.strictEqual(allowedOriginRes.status, 200, 'Allowed Origin must pass CSRF guard');
  });

  await t.test('7. Static Audit: Frontend never stores/reads/sends JWT in localStorage or Authorization header', () => {
    const frontendFiles = [
      'public/src/core/api.js',
      'public/src/core/events.js',
      'public/src/core/realtime.js',
      'public/src/core/router.js',
      'public/src/core/utils.js',
      'public/src/features/auth/auth.js'
    ];

    for (const relPath of frontendFiles) {
      const code = fs.readFileSync(path.resolve(relPath), 'utf8');
      assert.ok(!code.includes('darc_token'), `${relPath} must not reference localStorage darc_token`);
      assert.ok(!code.includes('Bearer ${'), `${relPath} must not construct Authorization Bearer headers`);
    }

    const apiCode = fs.readFileSync(path.resolve('public/src/core/api.js'), 'utf8');
    assert.ok(apiCode.includes("credentials: 'include'"), 'api.js must send credentials: include for HttpOnly cookies');

    const eventsCode = fs.readFileSync(path.resolve('public/src/core/events.js'), 'utf8');
    assert.ok(eventsCode.includes('xhr.withCredentials = true'), 'events.js XHR uploads must use xhr.withCredentials = true');

    const indexHtml = fs.readFileSync(path.resolve('public/index.html'), 'utf8');
    const prebootPath = fs.existsSync(path.resolve('static/preboot.js')) ? path.resolve('static/preboot.js') : path.resolve('public/preboot.js');
    const prebootJs = fs.existsSync(prebootPath) ? fs.readFileSync(prebootPath, 'utf8') : '';
    assert.ok(
      indexHtml.includes("localStorage.removeItem('darc_token')") || prebootJs.includes("localStorage.removeItem('darc_token')"),
      'index.html or preboot.js pre-flight must purge legacy localStorage darc_token'
    );

    const utilsCode = fs.readFileSync(path.resolve('public/src/core/utils.js'), 'utf8');
    assert.ok(utilsCode.includes('SameSite=Strict'), 'utils.js session indicator cookie must align with SameSite=Strict');
  });

  await t.test('8. Static Audit: Backend auth endpoints never leak JWT in JSON responses', () => {
    const authRoutes = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/auth/auth.routes.js'), 'utf8');
    assert.ok(!authRoutes.includes('token: sessionToken'), 'auth.routes.js must never return sessionToken in JSON');

    const usersRoutes = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/users/users.routes.js'), 'utf8');
    assert.ok(!usersRoutes.includes('{ ok: true, token,'), 'users.routes.js impersonate must never return JWT in JSON');

    const indexCode = fs.readFileSync(path.resolve('darc-cloud-backend/src/index.js'), 'utf8');
    assert.ok(!indexCode.includes('return c.json({ token,'), 'index.js demo login must never return JWT in JSON');
    assert.ok(!indexCode.includes('return c.json({\n    token,'), 'index.js login must never return JWT in JSON');
  });

  await t.test('9. Hardening Audit: CORS removes legacy auth headers and offline logout replay is wired', () => {
    const indexCode = fs.readFileSync(path.resolve('darc-cloud-backend/src/index.js'), 'utf8');
    const corsMatch = indexCode.match(/app\.use\('\*',\s*cors\(\{[\s\S]*?\}\)\);/);
    assert.ok(corsMatch, 'CORS middleware block must exist in index.js');
    assert.ok(!corsMatch[0].includes("'Authorization'"), 'CORS allowHeaders must not advertise Authorization');
    assert.ok(!corsMatch[0].includes("'Cookie'"), 'CORS allowHeaders must not advertise Cookie');
    assert.ok(!corsMatch[0].includes("'Set-Cookie'"), 'CORS exposeHeaders must not advertise Set-Cookie');

    const apiCode = fs.readFileSync(path.resolve('public/src/core/api.js'), 'utf8');
    const eventsCode = fs.readFileSync(path.resolve('public/src/core/events.js'), 'utf8');
    const realtimeCode = fs.readFileSync(path.resolve('public/src/core/realtime.js'), 'utf8');
    assert.ok(apiCode.includes('flushPendingLogout'), 'api.js must export and run flushPendingLogout');
    assert.ok(eventsCode.includes('markPendingLogout'), 'events.js must record pending logout when offline');
    assert.ok(realtimeCode.includes('flushPendingLogout'), 'realtime.js online handler must flush pending logout before syncing');
  });

  await t.test('10. Frontend CSP, JTI Revocation, and Admin Passkey Security Guards', async () => {
    const staticHeaders = fs.readFileSync(path.resolve('static/_headers'), 'utf8');
    const netlifyToml = fs.readFileSync(path.resolve('netlify.toml'), 'utf8');
    assert.ok(staticHeaders.includes('Content-Security-Policy:'), 'static/_headers must enforce production Content-Security-Policy on Cloudflare');
    assert.ok(staticHeaders.includes("frame-ancestors 'none'"), 'Production CSP must forbid framing');
    assert.ok(netlifyToml.includes('Content-Security-Policy ='), 'netlify.toml must enforce aligned Content-Security-Policy');
    assert.ok(netlifyToml.includes("object-src 'none'"), 'CSP must enforce object-src none');
    assert.ok(netlifyToml.includes("frame-ancestors 'none'"), 'CSP must forbid frame-ancestors');

    const passkeysCode = fs.readFileSync(path.resolve('darc-cloud-backend/src/features/auth/passkeys.routes.js'), 'utf8');
    assert.ok(!passkeysCode.includes('darc-webauthn-fallback'), 'Passkey challenge HMAC must be fail-closed with zero hardcoded fallback secret');
    assert.ok(!/\.insert\(\[[\s\S]*?\]\)\.catch\(/.test(passkeysCode), 'Supabase Postgrest builders must be wrapped in Promise.resolve before .catch()');
    const ggConfig = fs.readFileSync(path.resolve('.gitguardian.yaml'), 'utf8');
    assert.ok(ggConfig.includes('version: 2'), 'Enterprise GitGuardian v2 config must exist at repository root');
    assert.ok(!ggConfig.includes('paths-ignore:'), 'GitGuardian v2 must not use deprecated v1 paths-ignore key');
    assert.ok(/\nsecret:\n\s+ignored_paths:/.test(ggConfig), 'GitGuardian v2 must nest ignored_paths inside secret block');
    assert.ok(!ggConfig.includes('darc_2fa_preauth'), 'GitGuardian ignored_matches should use SHA-256 digest instead of plaintext literal');
    assert.ok(/match:\s*"[0-9a-f]{64}"/.test(ggConfig), 'GitGuardian ignored_matches must specify 64-hex SHA-256 digest');

    // Cryptographic Domain Separation behavioral verification
    const secretKey = 'test-jwt-secret-must-be-32-chars-minimum';
    const crossPurposeToken = await signChallengeCookieValue(
      { userId: 'usr_admin', challenge: 'ch_123', exp: Date.now() + 60000 },
      secretKey,
      PURPOSE_WEBAUTHN_CHALLENGE
    );
    assert.ok(crossPurposeToken, 'signChallengeCookieValue must sign valid challenge token');
    assert.strictEqual(
      await verifyChallengeCookieValue(crossPurposeToken, secretKey, PURPOSE_MFA_PREAUTH, 'userId'),
      null,
      'Challenge token signed for PURPOSE_WEBAUTHN_CHALLENGE must be rejected when verified as PURPOSE_MFA_PREAUTH'
    );
    const validMfaToken = await signChallengeCookieValue(
      { userId: 'usr_admin', exp: Date.now() + 60000 },
      secretKey,
      PURPOSE_MFA_PREAUTH
    );
    assert.strictEqual(
      await verifyChallengeCookieValue(validMfaToken, secretKey, PURPOSE_WEBAUTHN_CHALLENGE, 'userId'),
      null,
      'Token signed for PURPOSE_MFA_PREAUTH must be rejected under PURPOSE_WEBAUTHN_CHALLENGE'
    );
    const verifiedMfa = await verifyChallengeCookieValue(validMfaToken, secretKey, PURPOSE_MFA_PREAUTH, 'userId');
    assert.strictEqual(verifiedMfa?.userId, 'usr_admin', 'Valid MFA token must verify under matching purpose');

    // End-to-End Behavioral Passkey 2FA & Zero-Enumeration Enforcement via injected _db
    const mockAdmin = {
      id: 'usr_admin_mfa',
      email: 'admin@darc.test',
      role_id: 'admin',
      status: 'active',
      custom_fields: {
        requirePasskey2fa: true,
        passkeys: [{ id: 'cred_mfa_1', publicKey: 'AQIDBA', counter: 0 }]
      }
    };
    const mockDb = {
      from: (table) => {
        assert.strictEqual(table, 'users');
        return {
          select: () => ({
            or: async () => ({ data: [mockAdmin], error: null }),
            eq: () => ({ maybeSingle: async () => ({ data: mockAdmin, error: null }) })
          })
        };
      }
    };
    const passkeyTestEnv = {
      ENVIRONMENT: 'production',
      JWT_SECRET: secretKey,
      _db: mockDb
    };

    // 1) Unauthenticated /login/options succeeds with generic discoverable options & sets challenge cookie
    const optsRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/options', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.10'
        },
        body: JSON.stringify({ email: 'nonexistent@darc.test' })
      }),
      passkeyTestEnv
    );
    assert.strictEqual(optsRes.status, 200, 'Zero-enumeration /login/options must return 200 without leaking account status');
    const optsJson = await optsRes.json();
    assert.strictEqual(optsJson.allowCredentials, undefined, 'Unauthenticated /login/options must not leak allowCredentials');
    const challengeSetCookie = getSetCookies(optsRes.headers).find((c) => c.startsWith(`${HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_CHALLENGE_COOKIE_NAME}=`));
    assert.ok(challengeSetCookie, 'Options endpoint must emit __Host-darc_webauthn_ch cookie');
    const challengeCookiePair = challengeSetCookie.split(';')[0];

    // 2) Attempting Passkey 2FA step (mode: '2fa') WITHOUT darc_mfa_ch must be rejected (401)
    const missing2faCookieRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.11',
          'Cookie': challengeCookiePair
        },
        body: JSON.stringify({ mode: '2fa', credential: { id: 'cred_mfa_1', response: {} } })
      }),
      passkeyTestEnv
    );
    assert.strictEqual(missing2faCookieRes.status, 401, 'Passkey 2FA step without darc_mfa_ch cookie must be rejected');
    const missing2faJson = await missing2faCookieRes.json();
    assert.ok(missing2faJson.error.includes('كلمة المرور'), 'Rejection must explain expired password 2FA prerequisite');

    // 2b) Attempting Passkey 2FA step (mode: '2fa') with darc_mfa_ch for a DIFFERENT user must be rejected (401) & consume cookie
    const optsResMismatch = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/options', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.14'
        },
        body: JSON.stringify({ mode: '2fa' })
      }),
      passkeyTestEnv
    );
    const challengeCookiePairMismatch = getSetCookies(optsResMismatch.headers).find((c) => c.startsWith(`${HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_CHALLENGE_COOKIE_NAME}=`)).split(';')[0];
    const reqForFptMismatch = new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
      headers: { 'User-Agent': 'DARC-Test-Agent/1.0', 'CF-Connecting-IP': '203.0.113.15' }
    });
    const fptMismatch = await computeClientFingerprint({ req: { header: (n) => reqForFptMismatch.headers.get(n) } }, secretKey);
    const wrongUserPreauthVal = await signChallengeCookieValue(
      { cid: 'cid_mismatch_1', userId: 'usr_other_admin', fpt: fptMismatch, exp: Date.now() + 60000 },
      secretKey,
      PURPOSE_MFA_PREAUTH
    );
    const mismatchRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.15',
          'Cookie': `${challengeCookiePairMismatch}; ${WEBAUTHN_MFA_COOKIE_NAME}=${wrongUserPreauthVal}`
        },
        body: JSON.stringify({ mode: '2fa', credential: { id: 'cred_mfa_1', response: {} } })
      }),
      passkeyTestEnv
    );
    assert.strictEqual(mismatchRes.status, 401, 'Passkey 2FA step with mismatched userId cookie must be rejected');
    assert.ok(
      getSetCookies(mismatchRes.headers).some((c) => c.startsWith(`${WEBAUTHN_MFA_COOKIE_NAME}=`)),
      'Mismatched userId preauth cookie must be consumed immediately'
    );

    // 2c) Direct Passkey sign-in (mode: 'direct') on requirePasskey2fa=true account must NOT be blocked by password preauth check;
    // it proceeds directly to WebAuthn biometric cryptographic verification (UV=1).
    const optsResDirect = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/options', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.16'
        },
        body: JSON.stringify({ mode: 'direct' })
      }),
      passkeyTestEnv
    );
    const challengeCookiePairDirect = getSetCookies(optsResDirect.headers).find((c) => c.startsWith(`${HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_CHALLENGE_COOKIE_NAME}=`)).split(';')[0];
    const directAttemptRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.17',
          'Cookie': challengeCookiePairDirect
        },
        body: JSON.stringify({ mode: 'direct', credential: { id: 'cred_mfa_1', response: { clientDataJSON: 'invalid' } } })
      }),
      passkeyTestEnv
    );
    assert.strictEqual(directAttemptRes.status, 401);
    const directJson = await directAttemptRes.json();
    assert.strictEqual(
      directJson.error,
      'فشل التحقق البيومتري من Apple Passkey.',
      'Direct Passkey flow must reach verifyAuthenticationResponse rather than demanding password preauth'
    );

    // 3) Obtain fresh challenge + valid darc_mfa_ch, fail biometric check in 2FA mode, verify darc_mfa_ch is NOT deleted before success
    const optsRes2 = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/options', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.12'
        },
        body: JSON.stringify({ mode: '2fa' })
      }),
      passkeyTestEnv
    );
    const challengeCookiePair2 = getSetCookies(optsRes2.headers).find((c) => c.startsWith(`${HOST_WEBAUTHN_CHALLENGE_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_CHALLENGE_COOKIE_NAME}=`)).split(';')[0];
    const reqForFpt = new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
      headers: { 'User-Agent': 'DARC-Test-Agent/1.0', 'CF-Connecting-IP': '203.0.113.13' }
    });
    const fpt = await computeClientFingerprint({ req: { header: (n) => reqForFpt.headers.get(n) } }, secretKey);
    const preauthCookieVal = await signChallengeCookieValue(
      { userId: 'usr_admin_mfa', fpt, exp: Date.now() + 60000 },
      secretKey,
      PURPOSE_MFA_PREAUTH
    );
    const failedBiometricRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/verify', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.13',
          'Cookie': `${challengeCookiePair2}; ${WEBAUTHN_MFA_COOKIE_NAME}=${preauthCookieVal}`
        },
        body: JSON.stringify({ mode: '2fa', credential: { id: 'cred_mfa_1', response: { clientDataJSON: 'invalid' } } })
      }),
      passkeyTestEnv
    );
    assert.strictEqual(failedBiometricRes.status, 401, 'Invalid biometric signature must return 401');
    const failedSetCookies = getSetCookies(failedBiometricRes.headers);
    assert.ok(
      !failedSetCookies.some((c) => c.startsWith(`${WEBAUTHN_MFA_COOKIE_NAME}=`)),
      'Failed biometric retry must NOT delete darc_mfa_ch preauth cookie prematurely'
    );

    const apiCode = fs.readFileSync(path.resolve('public/src/core/api.js'), 'utf8');
    assert.ok(apiCode.includes("path === '/api/auth/passkey/login/verify'"), 'api.js must clear pending offline logout after Passkey login');
    assert.ok(apiCode.includes('!result?.requiresPasskey2fa'), 'api.js must not clear pending logout before 2FA step completes');

    // Deep Auth Audit Behavioral Guards:
    // A) Password reset on requirePasskey2fa=true admin must NOT auto-issue darc_session; must issue darc_mfa_ch & store hashed resetTokenHash
    const rawResetToken = 'abcdef0123456789abcdef0123456789abcdef01';
    const resetTokenHash = crypto.createHash('sha256').update(rawResetToken).digest('hex');
    let savedResetFields = null;
    const resetMockAdmin = {
      id: 'usr_reset_2fa',
      email: 'reset2fa@darc.test',
      role_id: 'admin',
      status: 'active',
      custom_fields: {
        tokenVersion: 2,
        requirePasskey2fa: true,
        passkeys: [{ id: 'cred_r1', publicKey: 'AQIDBA', counter: 0 }],
        resetTokenHash,
        resetExpiresAt: new Date(Date.now() + 600000).toISOString()
      }
    };
    const resetMockDb = {
      from: (table) => {
        assert.strictEqual(table, 'users');
        return {
          select: () => ({
            or: () => ({ maybeSingle: async () => ({ data: resetMockAdmin, error: null }) }),
            eq: () => ({ maybeSingle: async () => ({ data: resetMockAdmin, error: null }) })
          }),
          update: (patch) => {
            savedResetFields = patch.custom_fields;
            return { eq: async () => ({ error: null }) };
          }
        };
      }
    };
    const resetRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.50'
        },
        body: JSON.stringify({ token: rawResetToken, newPassword: 'StrongPassword#2026' })
      }),
      { ENVIRONMENT: 'production', JWT_SECRET: secretKey, _db: resetMockDb }
    );
    assert.strictEqual(resetRes.status, 200);
    const resetJson = await resetRes.json();
    assert.strictEqual(resetJson.requiresPasskey2fa, true, 'Password reset must enforce Passkey 2FA when enabled');
    const resetCookies = getSetCookies(resetRes.headers);
    assert.ok(!resetCookies.some((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`) || c.startsWith(`${HOST_SESSION_COOKIE_NAME}=`)), 'Reset password for 2FA admin must NOT issue session cookie');
    assert.ok(resetCookies.some((c) => c.startsWith(`${HOST_WEBAUTHN_MFA_COOKIE_NAME}=`) || c.startsWith(`${WEBAUTHN_MFA_COOKIE_NAME}=`)), 'Reset password for 2FA admin must issue MFA preauth cookie');
    assert.strictEqual(savedResetFields.resetTokenHash, undefined, 'resetTokenHash must be wiped after use');
    assert.strictEqual(savedResetFields.tokenVersion, 3, 'Password reset must increment tokenVersion');

    // B) Impersonation token (noExtend: true, impBy) must NOT be extended to 7 days by sliding refresh,
    // and expired absExp sessions must be rejected with 401.
    const nowSec = Math.floor(Date.now() / 1000);
    const impReq = new Request('https://api.darc-design.bond/api/auth/passkeys', {
      method: 'GET',
      headers: {
        'Origin': 'https://panel.darc-design.bond',
        'User-Agent': 'DARC-Test-Agent/1.0',
        'CF-Connecting-IP': '203.0.113.51'
      }
    });
    const impFpt = await computeClientFingerprint({ req: { header: (n) => impReq.headers.get(n) } }, secretKey);
    const impJwt = await sign({
      userId: 'usr_imp_target',
      roleId: 'team_member',
      v: 1,
      jti: 'jti_imp_1',
      fpt: impFpt,
      impBy: 'usr_ahmad',
      noExtend: true,
      exp: nowSec + 3600,
      absExp: nowSec + 3600
    }, secretKey);
    const impDb = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: { status: 'active', role_id: 'team_member', custom_fields: { tokenVersion: 1 } }, error: null })
          })
        })
      })
    };
    const impRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkeys', {
        method: 'GET',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.51',
          'Cookie': `${SESSION_COOKIE_NAME}=${impJwt}`
        }
      }),
      { ENVIRONMENT: 'production', JWT_SECRET: secretKey, _db: impDb }
    );
    assert.strictEqual(impRes.status, 403);
    assert.ok(
      !getSetCookies(impRes.headers).some((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`) && !c.startsWith(`${SESSION_COOKIE_NAME}=;`)),
      'Impersonation session with noExtend=true must NEVER be auto-extended'
    );

    const expiredAbsJwt = await sign({
      userId: 'usr_imp_target',
      roleId: 'team_member',
      v: 1,
      jti: 'jti_abs_expired',
      fpt: impFpt,
      exp: nowSec + 3600,
      absExp: nowSec - 10
    }, secretKey);
    const expiredAbsRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkeys', {
        method: 'GET',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'User-Agent': 'DARC-Test-Agent/1.0',
          'CF-Connecting-IP': '203.0.113.51',
          'Cookie': `${SESSION_COOKIE_NAME}=${expiredAbsJwt}`
        }
      }),
      { ENVIRONMENT: 'production', JWT_SECRET: secretKey, _db: impDb }
    );
    assert.strictEqual(expiredAbsRes.status, 401, 'Session past 30-day absExp must be rejected even if exp is in future');

    // C) Overlong password (>256 chars) must be rejected immediately without hanging scrypt
    const longPwRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/login', {
        method: 'POST',
        headers: {
          'Origin': 'https://panel.darc-design.bond',
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '203.0.113.52'
        },
        body: JSON.stringify({ email: 'user@darc.test', password: 'A'.repeat(400), turnstileToken: 'bypass_dev' })
      }),
      { ENVIRONMENT: 'production', JWT_SECRET: secretKey }
    );
    assert.strictEqual(longPwRes.status, 401, 'Overlong passwords >256 chars must be rejected immediately');

    const { sanitizeUserCustomFields } = await import('../darc-cloud-backend/src/utils/transformers.js');
    const sanitized = sanitizeUserCustomFields({
      lang: 'ar',
      revokedJtis: [{ jti: 'secret-jti', exp: 9999999999 }],
      passkeys: [{ id: 'cred1', publicKey: 'secret-pk' }],
      webauthnChallenge: { challenge: 'secret-ch' }
    });
    assert.strictEqual(sanitized.revokedJtis, undefined, 'revokedJtis must never leak via sanitizeUserCustomFields');
    assert.strictEqual(sanitized.passkeys, undefined, 'passkeys public keys must never leak via sanitizeUserCustomFields');
    assert.strictEqual(sanitized.webauthnChallenge, undefined, 'webauthnChallenge must never leak via sanitizeUserCustomFields');
    assert.strictEqual(sanitized.lang, 'ar', 'safe preferences must be preserved');

    const passkeysUnauthRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkeys', {
        method: 'GET',
        headers: { 'Origin': 'https://panel.darc-design.bond' }
      }),
      { JWT_SECRET: 'test-jwt-secret-must-be-32-chars-minimum' }
    );
    assert.strictEqual(passkeysUnauthRes.status, 401, 'Unauthenticated /api/auth/passkeys must be rejected with 401');

    // Fail-closed guard: missing JWT_SECRET on /api/auth/passkey/login/options must not sign with fallback
    const passkeyNoSecretRes = await worker.fetch(
      new Request('https://api.darc-design.bond/api/auth/passkey/login/options', {
        method: 'POST',
        headers: { 'Origin': 'https://panel.darc-design.bond', 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'unknown@example.com' })
      }),
      { SUPABASE_URL: 'https://example.supabase.co', SUPABASE_SERVICE_ROLE_KEY: 'dummy-key' }
    );
    assert.strictEqual(passkeyNoSecretRes.status, 500, 'Passkey options without JWT_SECRET must fail-closed (500)');

    // Bundle split guard: built main-*.js must not statically import dragdrop chunk
    const distAssetsDir = path.resolve('dist/assets');
    if (fs.existsSync(distAssetsDir)) {
      const files = fs.readdirSync(distAssetsDir);
      const mainFile = files.find((f) => /^main-.*\.js$/.test(f));
      const dragdropFile = files.find((f) => /^dragdrop-.*\.js$/.test(f));
      assert.ok(mainFile, 'Built main JS bundle must exist');
      assert.ok(dragdropFile, 'Isolated lazy dragdrop JS chunk must exist');
      const mainSrc = fs.readFileSync(path.join(distAssetsDir, mainFile), 'utf8');
      assert.ok(!mainSrc.includes(dragdropFile), 'main entry bundle must not statically import lazy dragdrop chunk');
    }
  });
});
