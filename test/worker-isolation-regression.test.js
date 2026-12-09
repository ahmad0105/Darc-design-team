import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  singleFlight,
  fetchBootstrapWithCoalescing,
  getBootstrapCache,
  setBootstrapCache,
  invalidateBootstrapCache
} from '../darc-cloud-backend/src/core/cache.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_SRC = path.resolve(__dirname, '../darc-cloud-backend/src');

test('Cloudflare Workers Isolation: singleFlight must NEVER poison subsequent requests when a prior request hangs/aborts', async () => {
  // Simulate Request A hanging forever (aborted Cloudflare Worker request whose `finally` never runs)
  const neverSettlingPromise = singleFlight('bootstrap:usr_test:admin', () => new Promise(() => {}));
  void neverSettlingPromise;

  // Request B for the exact same key must execute independently and resolve immediately
  const result = await fetchBootstrapWithCoalescing('usr_test:admin', async () => ({
    ok: true,
    requestId: 'req-B'
  }));

  assert.deepEqual(result, { ok: true, requestId: 'req-B' });
});

test('Cloudflare Workers Isolation: bootstrap value TTL cache still works without cross-request promise sharing', () => {
  invalidateBootstrapCache();
  const key = 'usr_cache_test:admin';
  assert.equal(getBootstrapCache(key), null);

  setBootstrapCache(key, { projects: [{ id: 'p1' }] }, 'W/"v1"');
  const hit = getBootstrapCache(key);
  assert.ok(hit);
  assert.equal(hit.etag, 'W/"v1"');
  assert.equal(hit.payload.projects[0].id, 'p1');

  invalidateBootstrapCache(key);
  assert.equal(getBootstrapCache(key), null);
});

test('Cloudflare Workers Isolation: static guard against cross-request promise maps and permanent boolean locks', () => {
  const cacheSrc = fs.readFileSync(path.join(BACKEND_SRC, 'core/cache.js'), 'utf8');
  assert.equal(cacheSrc.includes('_inFlightPromises'), false, 'cache.js must not store in-flight promises across requests');

  const waSrc = fs.readFileSync(path.join(BACKEND_SRC, 'features/whatsapp/whatsapp.service.js'), 'utf8');
  assert.equal(waSrc.includes('_whatsappQueuePromise'), false, 'whatsapp.service.js must not chain promises across requests');
  assert.equal(waSrc.includes('_isDrainingQueue'), false, 'whatsapp.service.js must use a bounded TTL lease instead of a permanent boolean lock');
  assert.ok(waSrc.includes('_drainingQueueUntil'), 'whatsapp.service.js should guard queue drain with a bounded timestamp lease');
});
