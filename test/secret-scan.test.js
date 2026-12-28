import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SCAN_ROOTS = ['public/src', 'darc-cloud-backend/src', 'test', '.github/workflows', 'static'];
const EXTENSIONS = new Set(['.js', '.mjs', '.cjs', '.ts', '.yml', '.yaml', '.json', '.sql', '.toml']);
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'styles-backup-baseline']);

const SECRET_PATTERNS = [
  { name: 'Resend API key', regex: /\bre_[A-Za-z0-9]{20,}\b/ },
  { name: 'AWS Access Key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'GitHub Token', regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b|\bgithub_pat_[A-Za-z0-9_]{30,}\b/ },
  { name: 'Stripe Live Secret Key', regex: /\bsk_live_[A-Za-z0-9]{20,}\b/ },
  { name: 'Slack Token', regex: /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/ },
  { name: 'Google API Key', regex: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'Private Key Block', regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: 'Supabase Legacy Service Role Key', regex: /"role"\s*:\s*"service_role"/ }
];

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else if (EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

test('Secret scanner: zero real API keys, tokens, or private keys committed in source/tests/workflows', () => {
  const files = SCAN_ROOTS.flatMap((r) => walkFiles(path.resolve(r)));
  const findings = [];
  const selfPath = path.resolve('test/secret-scan.test.js');

  for (const file of files) {
    if (file === selfPath) continue;
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.regex.test(line)) {
          findings.push(`${path.relative(process.cwd(), file)}:${i + 1} [${pattern.name}]`);
        }
      }
    }
  }

  assert.deepEqual(findings, [], `Potential leaked secrets detected:\n${findings.join('\n')}`);
});
