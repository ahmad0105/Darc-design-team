import test from 'node:test';
import assert from 'node:assert';
import {
  recordTelemetryHeartbeat,
  getTelemetryAnalytics,
  getDemoTelemetryAnalytics,
  _timeframeData,
  trackIpTimeframeVisit
} from '../darc-cloud-backend/src/features/telemetry/telemetry.service.js';
import { getDemoAnalyticsFallback } from '../public/src/features/settings/analytics.js';

test('Timeframe Telemetry & IP Deduplication Suite', async (t) => {
  await t.test('trackIpTimeframeVisit deduplicates repeated visits from the same IP', () => {
    const testIp = '203.0.113.42';

    const beforeTodayUniques = _timeframeData.todayIps.size;
    const beforeTodayVisits = _timeframeData.todayVisits;

    // First visit from testIp
    trackIpTimeframeVisit(testIp, true);
    assert.strictEqual(_timeframeData.todayIps.has(testIp), true);
    assert.strictEqual(_timeframeData.todayIps.size, beforeTodayUniques + 1, 'First visit from new IP must increase unique count');
    assert.strictEqual(_timeframeData.todayVisits, beforeTodayVisits + 1, 'First visit must increment visit count');

    // Second visit from SAME IP (new visit flag true)
    trackIpTimeframeVisit(testIp, true);
    assert.strictEqual(_timeframeData.todayIps.size, beforeTodayUniques + 1, 'Repeat visit from same IP must NOT increment unique count');
    assert.strictEqual(_timeframeData.todayVisits, beforeTodayVisits + 2, 'Repeat visit must still increment total visits');

    // Third ping from SAME IP (heartbeat sync, not new visit)
    trackIpTimeframeVisit(testIp, false);
    assert.strictEqual(_timeframeData.todayIps.size, beforeTodayUniques + 1, 'Heartbeat ping must not change unique count');
    assert.strictEqual(_timeframeData.todayVisits, beforeTodayVisits + 2, 'Heartbeat ping without new visit flag must not increment visits');
  });

  await t.test('getTelemetryAnalytics includes complete timeframe metrics', () => {
    const analytics = getTelemetryAnalytics();
    assert.ok(analytics.timeframes, 'Response must include timeframes at top-level');
    assert.ok(analytics.stats.timeframes, 'Response must include timeframes inside stats');

    for (const key of ['today', 'thisWeek', 'thisMonth', 'thisYear']) {
      const tf = analytics.timeframes[key];
      assert.ok(tf, `Timeframe ${key} must exist`);
      assert.strictEqual(typeof tf.visits, 'number', `${key}.visits must be a number`);
      assert.strictEqual(typeof tf.uniqueVisitors, 'number', `${key}.uniqueVisitors must be a number`);
      assert.ok(tf.visits >= tf.uniqueVisitors, `${key}.visits (${tf.visits}) must be >= uniqueVisitors (${tf.uniqueVisitors})`);
      assert.ok(tf.labelAr, `${key}.labelAr must be defined`);
      assert.ok(tf.labelEn, `${key}.labelEn must be defined`);
    }
  });

  await t.test('recordTelemetryHeartbeat captures login screen visits with IP', () => {
    const loginPayload = {
      userId: 'anonymous',
      visitorId: 'vid_test_login_101',
      sessionId: 'sid_test_login_101',
      isNewVisit: true,
      currentView: 'login',
      deviceType: 'desktop',
      browser: 'Chrome',
      os: 'macOS',
      isDemo: false,
      ip: '198.51.100.77',
      country: 'AE',
      city: 'Dubai'
    };

    const beforeUniques = _timeframeData.todayIps.size;
    const res = recordTelemetryHeartbeat({}, loginPayload);
    assert.strictEqual(res.ok, true);
    assert.strictEqual(_timeframeData.todayIps.has('198.51.100.77'), true);
    assert.strictEqual(_timeframeData.todayIps.size, beforeUniques + 1);
  });

  await t.test('Demo showcase telemetry maintains timeframes without altering production state', () => {
    const prodUniquesBefore = _timeframeData.todayIps.size;
    const demoPayload = {
      userId: 'usr_demo',
      visitorId: 'vid_demo_visitor',
      sessionId: 'sid_demo_session',
      isNewVisit: true,
      currentView: 'login',
      isDemo: true,
      ip: '10.0.0.99',
      country: 'US',
      city: 'Mountain View'
    };

    const demoRes = recordTelemetryHeartbeat({}, demoPayload);
    assert.strictEqual(demoRes.ok, true);
    assert.strictEqual(demoRes.isDemo, true);
    assert.strictEqual(_timeframeData.todayIps.size, prodUniquesBefore, 'Demo heartbeat must NEVER contaminate production IP sets');

    const demoAnalytics = getDemoTelemetryAnalytics();
    assert.strictEqual(demoAnalytics.isDemo, true);
    assert.ok(demoAnalytics.timeframes.today.visits > 0);
    assert.ok(demoAnalytics.timeframes.thisWeek.uniqueVisitors > 0);

    const fallback = getDemoAnalyticsFallback();
    assert.ok(fallback.timeframes.today.visits > 0);
    assert.ok(fallback.timeframes.thisYear.uniqueVisitors > 0);
  });
});
