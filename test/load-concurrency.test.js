import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../darc-cloud-backend/src/index.js';

test('Load & concurrency stability: 40 parallel requests stay isolated with zero 500s', async () => {
  const start = Date.now();
  const requests = [];

  for (let i = 0; i < 40; i++) {
    const req = new Request('https://api.darc-design.bond/api/health', {
      headers: {
        'X-Request-Id': `load_req_${i}`
      }
    });
    requests.push(
      worker.fetch(req, {
        JWT_SECRET: 'dummy-load-test-secret-not-for-prod-123456'
      })
    );
  }

  const responses = await Promise.all(requests);
  const elapsedMs = Date.now() - start;

  for (let i = 0; i < responses.length; i++) {
    const res = responses[i];
    assert.ok(res.status < 500, `Request ${i} returned server error ${res.status}`);
    assert.equal(res.headers.get('X-Content-Type-Options'), 'nosniff');
    const echoedId = res.headers.get('X-Request-Id');
    assert.equal(echoedId, `load_req_${i}`, `Request ID cross-talk detected at index ${i}: got ${echoedId}`);
  }

  assert.ok(elapsedMs < 5000, `40 concurrent health requests took too long: ${elapsedMs}ms`);
});

test('Load & concurrency stability: 25 parallel unauthenticated protected calls all fail closed (401)', async () => {
  const calls = Array.from({ length: 25 }, (_, i) =>
    worker.fetch(new Request(`https://api.darc-design.bond/api/tasks?i=${i}`), {
      JWT_SECRET: 'dummy-load-test-secret-not-for-prod-123456'
    })
  );
  const results = await Promise.all(calls);
  for (const res of results) {
    assert.equal(res.status, 401, `Protected route leaked non-401 status ${res.status} under concurrent load`);
  }
});
