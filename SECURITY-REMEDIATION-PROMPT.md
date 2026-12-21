# Security Findings Remediation Prompt

Copy this prompt into a coding agent working on the `ahmad0105/Darc-design-team` repository to implement the remaining security fixes.

---

## Task

Review the current branch and code before making any changes, then address the findings below with focused fixes in the relevant server code or configuration. Do not rely on the recorded status alone: verify whether each issue still exists in the current code, and do not consider an item fixed merely because it is documented as fixed.

When this prompt was updated, the recorded repository state was `origin/main` at commit `e872597`. The branch may have changed since then; inspect HEAD and the diff first, and base your work on the current state.

## Implementation Rules

1. Review repository instructions, authorization and data flows, existing tests, and all related code paths before changing each finding.
2. Implement only findings that are still reproducible. If an issue is no longer present, cite the evidence and update its status instead of adding a duplicate fix.
3. Do not weaken authentication or authorization, and do not rely on frontend validation in place of server-side checks.
4. Add focused regression tests for denied and allowed cases. Mock external services; do not use production credentials or services.
5. Preserve product behavior. For encryption or database changes, plan compatibility with existing data and do not let restores or migrations bypass security checks.
6. Do not claim to have verified live Supabase, GitHub, or other external settings unless they were actually inspected. Identify any live configuration dependency that could not be checked.
7. Update `SECURITY-REVIEW.md` and/or this file only when statuses or evidence change. Do not mark an item fixed until its acceptance criteria and relevant tests pass.
8. Run the tests and checks relevant to changed paths, and report commands, results, and remaining risks.

## Findings and Required Remediations

### 1. Shell injection in the database restore workflow

- **Recorded status:** Fixed in workflow code; live environment approval is unverified.
- **File:** `.github/workflows/database-restore.yml`, especially lines 32-33.
- **Improvement already made:** Inputs are passed through `env:` and validated as quoted shell variables; the job uses the `production-restore` GitHub Environment.
- **Remaining issue:** The repository cannot verify whether that environment actually requires approval from the intended reviewer.
- **Required change:** Verify the live environment's required reviewers and protection rules. Change workflow code only if current inspection finds unsafe input handling or missing protection.
- **Tests/acceptance:** Hostile input values cannot alter command structure. Verify dry-run and explicitly confirmed flows without performing a destructive restore.

### 2. Public Supabase Realtime channel

- **Recorded status:** Partially fixed.
- **Files:** `public/src/core/realtime.js` and `darc-cloud-backend/src/index.js`.
- **Improvement already made:** Broadcast payloads were reduced to invalidation/update metadata rather than full records; the client then retrieves data over HTTP.
- **Remaining issue:** If `SUPABASE_JWT_SECRET` is absent, the Worker falls back to public `darc_live`; the client also joins public CDC topics. Live secret configuration and Supabase's public-channel setting have not been independently verified.
- **Required change:** Remove public-topic subscriptions and fail closed in production when private-channel signing is unavailable. Verify deployed secrets and disable public channel access in Supabase; keep event payloads minimal.
- **Tests/acceptance:** Test that unauthenticated users and non-members are denied, while authorized project members can subscribe. Document any live Supabase configuration check that cannot be resolved from the repository.

### 3. Incident data disclosure through public telemetry

- **Recorded status:** Fixed in the reviewed route/service code.
- **Files:** `darc-cloud-backend/src/features/telemetry/telemetry.routes.js` and `darc-cloud-backend/src/features/telemetry/telemetry.service.js`.
- **Improvement already made:** Client-supplied fingerprints/solutions are ignored, the server computes fingerprints, and public reporting returns a minimal acknowledgment.
- **Required change:** Verify this behavior remains true on the current branch; do not duplicate the fix. Only change code if a regression reintroduces incident disclosure.
- **Tests/acceptance:** An anonymous report with a matching incident fingerprint never returns incident details; test new and duplicate reports while preserving telemetry ingestion.

### 4. Broad Supabase grants and RLS policies

- **Recorded status:** Partially fixed; production exposure depends on deployed grants and policies.
- **Files:** `darc-cloud-backend/supabase_master_enterprise_suite.sql`; also review `supabase_rls_policies.sql` and `supabase_fix_all_linter_issues.sql`.
- **Improvement already made:** A hardening migration scopes users, comments, and task-history policies and revokes authenticated write privileges.
- **Remaining issue:** `company_select_policy` still uses `USING (true)` and authenticated `SELECT` was not revoked. Company settings/custom fields may contain WhatsApp API keys. Live policy changes claimed by the report were not independently verified.
- **Required change:** Restrict company reads and prevent client roles from reading secrets; verify deployed policies, grants, and direct PostgREST access. Review migration order and preserve trusted backend access.
- **Tests/acceptance:** A non-member cannot read company/project data or credentials; a member can access only authorized scope. Record the limits of any live verification.

### 5. Upload permission is not rechecked for every chunk

- **Recorded status:** Fixed in the reviewed chunk path.
- **File:** `darc-cloud-backend/src/features/documents/documents.routes.js`, `/chunk` route near lines 1421-1437.
- **Improvement already made:** A signed upload token is checked against the user/session, and every chunk request now performs `authorizeAndVerifyUploadTarget(...)`, including requests carrying a valid token.
- **Required change:** Verify the check occurs before forwarding bytes and is not bypassed by any alternate chunk path. Do not duplicate the fix unless current code regressed.
- **Tests/acceptance:** After membership or upload permission is revoked, the next chunk must be rejected before any bytes are sent to Drive; authorized users must still be able to upload.

### 6. Bind the finalized Drive file to its upload session

- **Recorded status:** Partially fixed.
- **Files:** `darc-cloud-backend/src/features/documents/documents.routes.js` and `darc-cloud-backend/src/core/gdrive.js`.
- **Improvement already made:** Finalization checks the Drive file's existence, non-trashed state, and expected parent folder; some paths also check an upload-session token.
- **Remaining issue:** A valid upload-session token is not required when a folder is known and does not bind `driveFileId`; a caller who knows another file ID in that folder may still attempt to register it.
- **Required change:** Bind finalization to a server-side upload-session record containing the expected Drive file ID. Reject unrelated IDs even when the file is in a readable folder.
- **Tests/acceptance:** The session's actual file is accepted; an unrelated file ID, a file outside the project folder, or a file not matching the session is rejected before registration or permission changes.

### 7. Project membership can be changed without membership-management permission

- **Recorded status:** Fixed in the reviewed project-update path.
- **File:** `darc-cloud-backend/src/features/projects/projects.routes.js`.
- **Improvement already made:** Member/manager changes require `manage_project_members` (or admin); target users are validated, desired memberships are upserted before removals.
- **Required change:** Verify the current checks and failure behavior; do not duplicate the fix unless review or tests reveal a regression.
- **Tests/acceptance:** A role with only `edit_projects` cannot change members or manager; an authorized membership manager can; ineligible accounts are rejected; a write failure does not corrupt the existing membership list.

### 8. Vulnerable development and deployment dependencies

- **Recorded status:** Fixed in the reviewed lockfiles; rerun audits before release.
- **Files:** `package-lock.json`, `darc-cloud-backend/package-lock.json`, and their corresponding manifests.
- **Improvement already made:** The cited dependencies were updated; `npm audit` reported zero vulnerabilities for root and backend lockfiles at review time.
- **Required change:** Re-run audits against current lockfiles and update only if advisories remain. Avoid unnecessary dependency changes.
- **Tests/acceptance:** Root and backend audits report no applicable vulnerabilities; relevant builds/tests pass. Explain any remaining advisory or environment-specific exception.

### 9. Backup authenticity and integrity

- **Recorded status:** Partially fixed.
- **Files:** `.github/workflows/database-backup.yml` and `.github/scripts/restore-from-gdrive.mjs`.
- **Improvement already made:** New backups use AES-256-GCM; restore rejects missing/malformed checksums and verifies GCM tags.
- **Remaining issue:** Restore still accepts legacy AES-CBC archives, and the claimed 30-day transition is not enforced. A sidecar checksum does not authenticate a CBC archive if both files can be replaced.
- **Required change:** Stop accepting unauthenticated legacy archives after a defined migration window, or require independently authenticated provenance for them.
- **Tests/acceptance:** Valid GCM archives are accepted; tampered, substituted, expired, or unauthenticated legacy archives are rejected before restore. Test without logging SQL contents or secrets.

### 10. Task approval can be bypassed by changing status

- **Recorded status:** Fixed on the reviewed API paths.
- **File:** `darc-cloud-backend/src/features/tasks/tasks.routes.js`.
- **Improvement already made:** `canApproveTaskCompletion(...)` is enforced during creation, bulk updates, and single-task PATCH when setting `status = 'done'`.
- **Required change:** Verify each path remains covered and preserve the tests; do not duplicate the fix unless a bypass is found.
- **Tests/acceptance:** Creating a final-state task without permission is rejected; unauthorized individual and bulk transitions are rejected; authorized approver transitions continue to work under the current policy.

### 11. Client-forged audit entries used to authorize restore — preserve the existing fix

- **Recorded status:** Fixed; preserve this behavior.
- **Files:** `darc-cloud-backend/src/features/audit/audit.routes.js` and `darc-cloud-backend/src/features/trash/restore.routes.js`.
- **Fix already made:** Client-created audit actions are restricted to an allowlist, and restore checks membership/ownership/assignment/trash permissions directly instead of treating a client-created audit entry as proof of deletion.
- **Required change:** Do not reuse client-writable audit records as authorization evidence or expand the allowlist to permit forged delete/restore events. If these routes are modified, preserve direct authorization checks and add a regression test.
- **Tests/acceptance:** A client-submitted audit event cannot grant restore access; a user authorized under the current restore rules can still restore.

### 12. Task information disclosed through assignments to non-members

- **Recorded status:** Fixed on reviewed create/update assignment paths.
- **Files:** `darc-cloud-backend/src/features/tasks/tasks.routes.js` and `darc-cloud-backend/src/features/notifications/notifications.routes.js`.
- **Improvement already made:** `validateActiveUsers(..., projectId)` requires assignees, reviewers, and approvers to be active project members, the project manager, or a global admin.
- **Required change:** Verify create/update and bulk paths use this check before notification delivery; do not duplicate the fix unless a bypass is found.
- **Tests/acceptance:** An active project member is accepted; an active non-member and an inactive user are rejected; no title or identifier is sent to an unauthorized recipient.

### 13. WhatsApp credentials sent over HTTP

- **Recorded status:** Fixed on the examined WhatsApp paths.
- **Files:** `darc-cloud-backend/src/core/security.js`, `darc-cloud-backend/src/features/whatsapp/whatsapp.routes.js`, and `darc-cloud-backend/src/features/whatsapp/whatsapp.service.js`.
- **Improvement already made:** `validateSafeExternalUrl` rejects HTTP by default, and save/test/send/health-probe paths use it without the insecure-HTTP opt-in.
- **Required change:** Verify every current path still uses HTTPS-only validation, including legacy stored settings. Preserve SSRF protections.
- **Tests/acceptance:** HTTP is rejected before sending headers or body; permitted HTTPS works; unsafe URLs and invalid legacy settings fail with a clear, safe error.

### 14. Backup retention purge could delete unrelated Drive files

- **Recorded status:** Fixed in the reviewed script.
- **File:** `.github/scripts/upload-to-gdrive.mjs`.
- **Improvement already made:** `purgeOldBackups` only deletes names matching the anchored `darc_backup_*.sql.gz.enc` archive/checksum pattern.
- **Required change:** Verify the strict filename match remains in place and preserve it; do not broaden the purge matcher.
- **Tests/acceptance:** Matching backup/archive sidecars are eligible for retention cleanup; unrelated Drive files are never deleted.

## Required Handoff

After implementation, provide:

- The status of every item: fixed, partially fixed, not fixed, or unverifiable.
- A concise explanation of what actually changed, with file paths.
- Tests and checks run, with their results.
- Any live configuration or permissions outside the repository that require manual verification.
- Remaining risks. Do not claim everything is fixed if any item remains partial or unverifiable.
