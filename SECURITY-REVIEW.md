# Security Review Remediation Status

**Reviewed source revision:** `origin/main` at `e872597`
**Scope:** Repository implementation, migrations, tests, and workflow configuration. Live GitHub and Supabase settings are noted separately where they could not be verified.

## Summary

Nine of the original 13 findings are fixed in the reviewed code, four are partially fixed, and none should be treated as fully resolved until their remaining conditions below are addressed. The additional backup-retention finding is fixed in code.

| # | Severity | Status | Finding | Evidence |
|---|---|---|---|---|
| 1 | High | Fixed in code; live approval unverified | Restore workflow shell injection | `.github/workflows/database-restore.yml:27-47` |
| 2 | High | Partially fixed | Realtime channel authorization | `darc-cloud-backend/src/index.js:992-1025`; `public/src/core/realtime.js:1400-1414` |
| 3 | Medium | Fixed | Public telemetry incident disclosure | `darc-cloud-backend/src/features/telemetry/telemetry.routes.js:246-268`; `telemetry.service.js:523-529` |
| 4 | High, conditional | Partially fixed | Broad Supabase read access may expose company settings | `darc-cloud-backend/supabase_master_enterprise_suite.sql:627-628`; `supabase_rls_scope_hardening.sql:17-19`; `src/features/whatsapp/whatsapp.routes.js:108-145` |
| 5 | Medium | Fixed in code | Upload permission not rechecked for chunks | `darc-cloud-backend/src/features/documents/documents.routes.js:1430-1448` |
| 6 | High, conditional | Partially fixed | Finalization does not bind Drive file ID to upload session | `darc-cloud-backend/src/features/documents/documents.routes.js:1225-1255` |
| 7 | Medium | Fixed | Project membership changes require membership permission | `darc-cloud-backend/src/features/projects/projects.routes.js:238-249,308-401` |
| 8 | Medium–Critical | Fixed in reviewed lockfiles | Vulnerable development/deployment dependencies | Root and backend `package-lock.json`; `npm audit` reported zero vulnerabilities at review |
| 9 | Medium | Partially fixed | Legacy AES-CBC backups remain restorable without authenticated encryption | `.github/scripts/restore-from-gdrive.mjs:201-257,311-339` |
| 10 | Medium | Fixed on reviewed API paths | Task completion approval bypass | `darc-cloud-backend/src/features/tasks/tasks.routes.js:395-404,700-707,998-1003` |
| 11 | Medium | Fixed | Client-forged audit entries used for restore authorization | `darc-cloud-backend/src/features/trash/restore.routes.js:100-131,191-205,229-246` |
| 12 | Medium | Fixed on create/update assignment paths | Task notifications to non-members | `darc-cloud-backend/src/features/tasks/tasks.routes.js:66-103,433-439,1005-1012` |
| 13 | Medium | Fixed on examined WhatsApp paths | WhatsApp credentials/messages sent over HTTP | `darc-cloud-backend/src/core/security.js:365-385`; WhatsApp routes/service |
| 14 | Critical | Fixed | Retention purge could delete unrelated Drive files | `.github/scripts/upload-to-gdrive.mjs:215-245` |

## Remaining Work

### #2 — Realtime private-channel authorization

Private per-project and per-user channels, JWT authorization, and channel RLS were added. However, if `SUPABASE_JWT_SECRET` is absent, the Worker falls back to public `darc_live`; the client also joins public CDC topics. The live secret and Supabase setting that disables public channel access were not verified.

**Required:** Fail closed in production when private-channel signing is unavailable, remove public-topic subscriptions/fallbacks, and verify deployed secrets and Supabase settings. Do not mark this fully resolved based on source changes alone.

### #4 — Supabase RLS and sensitive company settings

Policies for users, comments, and task history were scoped, but `company_select_policy` still uses `USING (true)`. The hardening migration revokes authenticated write privileges but does not revoke `SELECT`. Company records may contain WhatsApp API keys in `settings` or `custom_fields`. The report's claim that legacy policies were dropped on the live project could not be independently verified in this source review.

**Required:** Limit company reads to authorized project/company membership and prevent client roles from reading secrets. Verify deployed grants and policies through an authorized live check.

### #6 — Finalized Drive file/session binding

Finalization verifies that the file exists, is not trashed, and is in the expected project or root folder. However, a valid upload-session token is not required when the folder is known, and the token does not bind `driveFileId` to that session.

**Required:** Bind finalization to a server-issued session record containing the expected Drive file ID, and reject unrelated IDs even when they are in a readable folder.

### #9 — Legacy backup authentication

New backups use AES-256-GCM and restore rejects missing or malformed checksums. The restore code still accepts legacy AES-CBC archives, and the claimed 30-day transition does not appear to be enforced. A checksum stored beside a CBC archive does not authenticate it if both can be replaced.

**Required:** Stop accepting unauthenticated legacy archives after a defined migration window, or require independent authenticated provenance for them. Test tampered, substituted, expired, and valid archives.

## Deployment and Test Limitations

- The GitHub Environment approval requirement and reviewer configuration for `production-restore` were not verified live.
- Supabase `SUPABASE_JWT_SECRET`, channel privacy settings, deployed RLS policies, and direct PostgREST access were not verified live.
- The focused Node tests could not run in the review environment because dependencies were unavailable (`ERR_MODULE_NOT_FOUND: hono`).
- Dependency audit results apply to the reviewed lockfiles at review time and should be rerun in CI before release.
