import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Security headers: static/_headers enforces hardened CSP, HSTS, framing, and cache rules', () => {
  const headersPath = path.resolve('static/_headers');
  assert.ok(fs.existsSync(headersPath), 'static/_headers must exist');
  const content = fs.readFileSync(headersPath, 'utf8');

  // Required OWASP / Cloudflare security headers
  assert.match(content, /Strict-Transport-Security:\s*max-age=\d{7,};\s*includeSubDomains/i);
  assert.match(content, /X-Content-Type-Options:\s*nosniff/i);
  assert.match(content, /X-Frame-Options:\s*DENY/i);
  assert.match(content, /Referrer-Policy:\s*strict-origin-when-cross-origin/i);
  assert.match(content, /Permissions-Policy:/i);
  assert.match(content, /Cross-Origin-Resource-Policy:\s*same-origin/i);
  assert.match(content, /Content-Security-Policy:/i);

  // Strict CSP invariants
  const cspLine = content.split('\n').find((l) => l.trim().startsWith('Content-Security-Policy:')) || '';
  assert.match(cspLine, /frame-ancestors 'none'/);
  assert.match(cspLine, /object-src 'none'/);
  assert.match(cspLine, /base-uri 'self'/);
  assert.match(cspLine, /form-action 'self'/);
  assert.match(cspLine, /upgrade-insecure-requests/);
  assert.doesNotMatch(cspLine, /script-src[^;]*'unsafe-inline'/, 'script-src must never allow unsafe-inline');
  assert.doesNotMatch(cspLine, /script-src[^;]*'unsafe-eval'/, 'script-src must never allow unsafe-eval');

  // Caching safety: HTML & SW must never be cached immutable
  assert.match(content, /\/sw\.js[\s\S]*?max-age=0,\s*must-revalidate/);
  assert.match(content, /\/index\.html[\s\S]*?max-age=0,\s*must-revalidate/);
  assert.match(content, /\/assets\/\*\.js[\s\S]*?max-age=31536000,\s*immutable/);
});

test('Performance bundle budget: dist/ JS & CSS chunks stay within size limits', () => {
  const assetsDir = path.resolve('dist/assets');
  if (!fs.existsSync(assetsDir)) return;

  const files = fs.readdirSync(assetsDir);
  const budgets = [
    { prefix: 'main-', ext: '.js', maxBytes: 15 * 1024 },
    { prefix: 'core-boot-', ext: '.js', maxBytes: 180 * 1024 },
    { prefix: 'core-events-', ext: '.js', maxBytes: 380 * 1024 },
    { prefix: 'feature-settings-', ext: '.js', maxBytes: 250 * 1024 },
    { prefix: 'feature-doc-viewer-', ext: '.js', maxBytes: 180 * 1024 },
    { prefix: 'feature-reports-', ext: '.js', maxBytes: 90 * 1024 },
    { prefix: 'feature-documents-', ext: '.js', maxBytes: 70 * 1024 },
    { prefix: 'feature-project-exports-', ext: '.js', maxBytes: 60 * 1024 },
    { prefix: 'feature-project-modals-', ext: '.js', maxBytes: 40 * 1024 },
    { prefix: 'feature-task-modal-', ext: '.js', maxBytes: 50 * 1024 },
    { prefix: 'dragdrop-', ext: '.js', maxBytes: 60 * 1024 },
    { prefix: 'main-', ext: '.css', maxBytes: 70 * 1024 },
    { prefix: 'workspace-bundle-', ext: '.css', maxBytes: 125 * 1024 }
  ];

  const violations = [];
  let totalJsBytes = 0;

  for (const file of files) {
    const stat = fs.statSync(path.join(assetsDir, file));
    if (file.endsWith('.js')) totalJsBytes += stat.size;
    for (const rule of budgets) {
      if (file.startsWith(rule.prefix) && file.endsWith(rule.ext) && stat.size > rule.maxBytes) {
        violations.push(`${file} (${(stat.size / 1024).toFixed(1)}KB > ${(rule.maxBytes / 1024).toFixed(0)}KB)`);
      }
    }
  }

  const maxTotalJs = 1350 * 1024;
  if (totalJsBytes > maxTotalJs) {
    violations.push(`Total JS (${(totalJsBytes / 1024).toFixed(1)}KB > ${(maxTotalJs / 1024).toFixed(0)}KB)`);
  }

  assert.deepEqual(violations, [], `Bundle budget exceeded:\n${violations.join('\n')}`);
});

test('Lazy-chunk waterfall guard: main-*.js and core-events-*.js never statically import feature-* chunks', () => {
  const assetsDir = path.resolve('dist/assets');
  if (!fs.existsSync(assetsDir)) return;

  const files = fs.readdirSync(assetsDir);
  const entryChunks = files.filter((f) => (f.startsWith('main-') || f.startsWith('core-events-')) && f.endsWith('.js'));
  const violations = [];

  for (const file of entryChunks) {
    const content = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    // Match static ES imports at top of bundle referencing lazy feature-* or dragdrop-* chunks (and core-events-* from main-*)
    const staticImportRe = file.startsWith('main-')
      ? /\bimport\s*(?:\{[^}]*\}|\*\s*as\s+\w+|\w+)?\s*from\s*["']\.\/((?:core-events-[^"']+|feature-[^"']+|dragdrop-[^"']+)\.js)["']/g
      : /\bimport\s*(?:\{[^}]*\}|\*\s*as\s+\w+|\w+)?\s*from\s*["']\.\/((?:feature-[^"']+|dragdrop-[^"']+)\.js)["']/g;
    let m;
    while ((m = staticImportRe.exec(content)) !== null) {
      violations.push(`${file} statically imports lazy chunk ${m[1]}`);
    }
  }

  assert.deepEqual(violations, [], `Lazy-chunk waterfall regression detected:\n${violations.join('\n')}`);
});
