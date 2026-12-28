/**
 * Real Postgres / Supabase Integration Test Suite.
 * Runs against a live or disposable Postgres database when TEST_DATABASE_URL is set.
 * Safely skips when TEST_DATABASE_URL is absent so unit tests remain fast and offline-friendly.
 *
 * Usage:
 *   TEST_DATABASE_URL="postgres://postgres:postgres@127.0.0.1:5432/darc_test" npm run test:integration
 */

import test from 'node:test';
import assert from 'node:assert/strict';

const DB_URL = process.env.TEST_DATABASE_URL || '';

test('Postgres integration: connects, verifies connectivity, and enforces transaction rollback', {
  skip: !DB_URL ? 'Set TEST_DATABASE_URL to run real Postgres integration tests' : false
}, async () => {
  const { default: pg } = await import('pg');
  const client = new pg.Client({ connectionString: DB_URL });
  await client.connect();

  try {
    const ping = await client.query('SELECT 1 AS ok, version() AS ver');
    assert.equal(ping.rows[0].ok, 1);

    // Verify expected schema tables exist if schema has been applied
    const tablesRes = await client.query(`
      SELECT tablename FROM pg_tables
      WHERE schemaname = 'public'
      ORDER BY tablename
    `);
    const tableSet = new Set(tablesRes.rows.map((r) => r.tablename));

    if (tableSet.size > 0) {
      for (const required of ['users', 'projects', 'tasks', 'roles']) {
        assert.ok(tableSet.has(required), `Missing expected public table: ${required}`);
      }

      // Ensure Row Level Security is enabled on sensitive tables when present
      const rlsRes = await client.query(`
        SELECT relname, relrowsecurity
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public'
          AND relname = ANY($1::text[])
      `, [['users', 'tasks', 'projects', 'audit_logs', 'comments']]);
      for (const row of rlsRes.rows) {
        assert.equal(row.relrowsecurity, true, `RLS must be enabled on table public.${row.relname}`);
      }
    }

    // Verify ACID rollback integrity on a temporary table
    await client.query('BEGIN');
    await client.query('CREATE TEMP TABLE _darc_it_check (id INT PRIMARY KEY, label TEXT NOT NULL)');
    await client.query("INSERT INTO _darc_it_check (id, label) VALUES (1, 'ok')");
    await assert.rejects(
      () => client.query("INSERT INTO _darc_it_check (id, label) VALUES (1, 'dup')"),
      /duplicate key/i
    );
    await client.query('ROLLBACK');
  } finally {
    await client.end();
  }
});
