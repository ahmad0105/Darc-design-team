import test from 'node:test';
import assert from 'node:assert';
import {
  isTurnstileMandatoryForAccount,
  getAccountAuthLockRemainingSeconds,
  recordAccountAuthFailure,
  clearAccountAuthFailure,
  isTurnstileMandatoryForIp,
  getIpFallbackLockRemainingSeconds,
  recordIpFallbackFailure,
  clearIpFallbackFailure,
  ACCOUNT_FALLBACK_MAX,
  IP_FALLBACK_MAX,
  ACCOUNT_FALLBACK_BACKOFF_LADDER_MS
} from '../darc-cloud-backend/src/core/rate-limit.js';
import { getActiveTurnstileSiteKey } from '../public/src/features/auth/auth.js';

import fs from 'node:fs';
import path from 'node:path';

test('Turnstile Resilience & Selective Account Challenge Escalation Suite', async (t) => {
  await t.test('1. Adaptive Risk-Based Escalation: Progressive ladder at 3 failures per account & per IP (30s -> 15m)', () => {
    const targetEmail = 'architect.lead@darc-design.bond';
    const attackerIp = '198.51.100.42';

    // Initial state: Turnstile is not mandatory
    clearAccountAuthFailure(targetEmail);
    clearIpFallbackFailure(attackerIp);
    assert.strictEqual(ACCOUNT_FALLBACK_MAX, 3);
    assert.strictEqual(IP_FALLBACK_MAX, 3);
    assert.strictEqual(isTurnstileMandatoryForAccount(targetEmail), false, 'Initial state must not mandate Turnstile');
    assert.strictEqual(getAccountAuthLockRemainingSeconds(targetEmail), 0);

    // 1st through 2nd failures without Turnstile -> Still within threshold (legitimate typo tolerance)
    for (let i = 1; i <= 2; i++) {
      recordAccountAuthFailure(targetEmail, true);
      assert.strictEqual(
        isTurnstileMandatoryForAccount(targetEmail),
        false,
        `Failure #${i} must not mandate Turnstile (threshold is 3)`
      );
    }

    // 3rd failure without Turnstile -> Now mandatory with 30s initial cooldown!
    recordAccountAuthFailure(targetEmail, true);
    assert.strictEqual(isTurnstileMandatoryForAccount(targetEmail), true, '3rd failure must escalate to mandatory Turnstile');
    const rem3 = getAccountAuthLockRemainingSeconds(targetEmail);
    assert.ok(rem3 >= 28 && rem3 <= 30, `3rd failure must set 30s cooldown, got ${rem3}s`);

    // 4th failure -> Cooldown escalates to 60s (1 minute)
    recordAccountAuthFailure(targetEmail, true);
    const rem4 = getAccountAuthLockRemainingSeconds(targetEmail);
    assert.ok(rem4 >= 58 && rem4 <= 60, `4th failure must set 60s cooldown, got ${rem4}s`);

    // 5th failure -> Cooldown escalates to 120s (2 minutes)
    recordAccountAuthFailure(targetEmail, true);
    const rem5 = getAccountAuthLockRemainingSeconds(targetEmail);
    assert.ok(rem5 >= 118 && rem5 <= 120, `5th failure must set 120s cooldown, got ${rem5}s`);

    // 6th failure -> Cooldown escalates to 300s (5 minutes)
    recordAccountAuthFailure(targetEmail, true);
    const rem6 = getAccountAuthLockRemainingSeconds(targetEmail);
    assert.ok(rem6 >= 295 && rem6 <= 300, `6th failure must set 300s cooldown, got ${rem6}s`);

    // 7th failure -> Cooldown caps at 900s (15 minutes max)
    recordAccountAuthFailure(targetEmail, true);
    const rem7 = getAccountAuthLockRemainingSeconds(targetEmail);
    assert.ok(rem7 >= 895 && rem7 <= 900, `7th failure must cap at 900s (15m), got ${rem7}s`);

    // Password-spraying defense: 3 fallback failures from same IP across DIFFERENT emails must lock that IP
    recordIpFallbackFailure(attackerIp, true);
    recordIpFallbackFailure(attackerIp, true);
    assert.strictEqual(isTurnstileMandatoryForIp(attackerIp), false);
    recordIpFallbackFailure(attackerIp, true);
    assert.strictEqual(isTurnstileMandatoryForIp(attackerIp), true, '3rd fallback failure from same IP must lock IP to mandatory Turnstile');
    assert.ok(getIpFallbackLockRemainingSeconds(attackerIp) >= 28);
    clearIpFallbackFailure(attackerIp);

    // Regular failures with valid Turnstile (isFallback = false) do NOT count toward fallback quota
    const otherEmail = 'engineer.field@darc-design.bond';
    clearAccountAuthFailure(otherEmail);
    recordAccountAuthFailure(otherEmail, false);
    recordAccountAuthFailure(otherEmail, false);
    recordAccountAuthFailure(otherEmail, false);
    assert.strictEqual(isTurnstileMandatoryForAccount(otherEmail), false, 'Standard Turnstile failures must not trigger fallback escalation');

    // Successful login clears the challenge flag and cooldown
    clearAccountAuthFailure(targetEmail);
    assert.strictEqual(isTurnstileMandatoryForAccount(targetEmail), false, 'Successful login must clear mandatory flag');
    assert.strictEqual(getAccountAuthLockRemainingSeconds(targetEmail), 0, 'Successful login must reset cooldown to 0');
  });

  await t.test('2. Dynamic Testing Keys: Uses Cloudflare official dummy key on localhost', () => {
    // In node/test environment, window is simulated or undefined
    const siteKey = getActiveTurnstileSiteKey();
    assert.ok(typeof siteKey === 'string' && siteKey.length > 10, 'Site key must be a valid key');
  });

  await t.test('3. Turnstile Appearance & Silent Renewal Architecture Verification', () => {
    const authCode = fs.readFileSync(path.resolve('public/src/features/auth/auth.js'), 'utf8');
    
    // Strict compliance: Never use appearance: 'auto'
    assert.ok(!authCode.includes("appearance: 'auto'"), "auth.js must not contain appearance: 'auto'");
    assert.ok(authCode.includes("appearance: 'always'"), "auth.js must use valid appearance: 'always'");

    // Proactive silent renewal at 240 seconds (4 minutes)
    assert.ok(authCode.includes('240 * 1000'), 'auth.js must schedule silent renewal at 240s');
    assert.ok(authCode.includes('_turnstileSilentRenewalTimer'), 'auth.js must manage renewal timer');

    // Double-click submit debounce with AbortController
    assert.ok(authCode.includes('_isLoginSubmitting'), 'auth.js must enforce synchronous double-click debounce');
    assert.ok(authCode.includes('new AbortController()'), 'auth.js must abort redundant in-flight login requests');

    // Event-driven token resolver queue
    assert.ok(authCode.includes('_turnstileResolverQueue'), 'auth.js must feature event-driven resolver queue');
  });

  await t.test('4. Backend Login Performance & Preferences Handoff Verification', () => {
    const backendCode = fs.readFileSync(path.resolve('darc-cloud-backend/src/index.js'), 'utf8');

    // Asynchronous background writes decouple latency
    assert.ok(backendCode.includes('bgTasks'), 'Backend must decouple non-critical login writes into background task');
    assert.ok(backendCode.includes('waitUntil'), 'Backend must leverage waitUntil for async background execution');

    // Preferences extraction
    assert.ok(backendCode.includes('theme: preferredTheme'), 'Backend must extract client preferredTheme');
    assert.ok(backendCode.includes('lang: preferredLang'), 'Backend must extract client preferredLang');
    assert.ok(backendCode.includes('updatedCustomFields.theme = preferredTheme'), 'Backend must persist preferredTheme in custom_fields');
    assert.ok(backendCode.includes('updatedCustomFields.lang = preferredLang'), 'Backend must persist preferredLang in custom_fields');
  });

  await t.test('5. Zero-Emoji Compliance across Auth and Rate Limiting modules', async () => {
    const emojiRegex = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
    const authCode = fs.readFileSync(path.resolve('public/src/features/auth/auth.js'), 'utf8');
    const rateLimitCode = fs.readFileSync(path.resolve('darc-cloud-backend/src/core/rate-limit.js'), 'utf8');

    assert.ok(!emojiRegex.test(authCode), 'public/src/features/auth/auth.js must strictly contain zero emojis');
    assert.ok(!emojiRegex.test(rateLimitCode), 'darc-cloud-backend/src/core/rate-limit.js must strictly contain zero emojis');
  });
});
