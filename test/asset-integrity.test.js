import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function extractLocalRefs(html) {
  const refs = new Set();
  const attrRegex = /\b(?:href|src)="(\/[^"#?]+)"/g;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const ref = match[1];
    if (ref.startsWith('//') || ref.startsWith('/api/')) continue;
    refs.add(ref);
  }
  return [...refs];
}

test('Static asset integrity: all root-relative assets referenced in public/index.html exist', () => {
  const html = fs.readFileSync(path.resolve('public/index.html'), 'utf8');
  const refs = extractLocalRefs(html);
  assert.ok(refs.length >= 3, 'Expected multiple local asset references in public/index.html');

  const missing = [];
  for (const ref of refs) {
    const rel = ref.replace(/^\/+/, '');
    const inPublic = fs.existsSync(path.resolve('public', rel));
    const inStatic = fs.existsSync(path.resolve('static', rel));
    if (!inPublic && !inStatic) missing.push(ref);
  }

  assert.deepEqual(missing, [], `Missing assets referenced by public/index.html: ${missing.join(', ')}`);
});

test('Static asset integrity: all assets referenced in built dist/index.html exist in dist/', () => {
  const distIndex = path.resolve('dist/index.html');
  if (!fs.existsSync(distIndex)) return;
  const html = fs.readFileSync(distIndex, 'utf8');
  const refs = extractLocalRefs(html);
  const missing = refs.filter((ref) => !fs.existsSync(path.resolve('dist', ref.replace(/^\/+/, ''))));
  assert.deepEqual(missing, [], `Missing assets referenced by dist/index.html: ${missing.join(', ')}`);
});
