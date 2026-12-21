# Security Findings Remediation Prompt

Copy this prompt into a coding agent working on the `ahmad0105/Darc-design-team` repository to implement the remaining security fixes.

---

## Task

Review the current branch and code before making any changes, then address the findings below with focused fixes in the relevant server code or configuration. Do not rely on the recorded status alone: verify whether each issue still exists in the current code, and do not consider an item fixed merely because it is documented as fixed.

When this prompt was prepared, the recorded repository state was `main` at commit `14f43a4`. The branch may have changed since then; inspect HEAD and the diff first, and base your work on the current state.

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

- **Recorded status:** Not fixed.
- **File:** `.github/workflows/database-restore.yml`, especially lines 32-33.
- **Remaining issue:** The `dry_run` and `confirmation_phrase` inputs are inserted directly into shell text. An input value may affect how the runner interprets commands.
- **Required change:** Pass `workflow_dispatch` values through step-level environment variables and consume them as quoted data. Validate the allowed values and compare the confirmation phrase exactly. Also review protection for steps that receive production secrets and require approval through a protected environment where supported.
- **Tests/acceptance:** Show that values containing shell metacharacters cannot alter command structure or execute commands. Verify the normal dry-run and explicitly confirmed flows without performing a destructive restore.

### 2. Public Supabase Realtime channel

- **Recorded status:** Partially fixed.
- **Files:** `public/src/core/realtime.js` and `darc-cloud-backend/src/index.js`.
- **Improvement already made:** Broadcast payloads were reduced to invalidation/update metadata rather than full records; the client then retrieves data over HTTP.
- **Remaining issue:** The client still joins `realtime:darc_live` as a public topic. The repository does not show subscriber identity or project-membership checks at join time. The deployed Supabase channel configuration cannot be verified from source alone.
- **Required change:** Use a private channel with authenticated user identity and authorize subscriptions and broadcasts against project permissions. Keep event payloads to the minimum required. Add repository SQL or configuration if those settings are controlled here.
- **Tests/acceptance:** Test that unauthenticated users and non-members are denied, while authorized project members can subscribe. Document any live Supabase configuration check that cannot be resolved from the repository.

### 3. Incident data disclosure through public telemetry

- **Recorded status:** Not fixed.
- **Files:** `darc-cloud-backend/src/features/telemetry/telemetry.routes.js` and `darc-cloud-backend/src/features/telemetry/telemetry.service.js`.
- **Remaining issue:** A public endpoint accepts a client-supplied fingerprint; on a match it may return the existing incident object, including stack traces, breadcrumbs, or user/device data.
- **Required change:** Do not use a client-supplied fingerprint to retrieve and return an existing incident. Return only a minimal acknowledgment from the public endpoint, and restrict incident details to an authorized diagnostic route. Preserve required ingestion and aggregation without exposing incident data.
- **Tests/acceptance:** An anonymous report using the fingerprint of an existing incident must not return that incident or any of its details. Test new and duplicate reports and confirm normal telemetry ingestion still works.

### 4. Broad Supabase grants and RLS policies

- **Recorded status:** Not fixed; production exploitability depends on live access settings.
- **Files:** `darc-cloud-backend/supabase_master_enterprise_suite.sql`; also review `supabase_rls_policies.sql` and `supabase_fix_all_linter_issues.sql`.
- **Remaining issue:** Policies such as `USING (true)` and tables readable by any authenticated user remain, along with broad CRUD grants to `authenticated`. If direct access is enabled, user-table policies may expose sensitive fields.
- **Required change:** Scope comment and task-history reads to project membership; prevent exposure of sensitive user fields through a view or limited grants; remove unnecessary broad grants. Review migration order so a later migration does not restore permissive access. Preserve trusted backend access according to the actual authentication model.
- **Tests/acceptance:** Verify that a non-member cannot read project data and that a member can access only their project scope. Explicitly state that deployed policies and PostgREST access have not been verified unless a live check was performed.

### 5. Upload permission is not rechecked for every chunk

- **Recorded status:** Partially fixed.
- **File:** `darc-cloud-backend/src/features/documents/documents.routes.js`, `/chunk` route near lines 1421-1437.
- **Improvement already made:** A signed upload token exists and is checked against the user and session information.
- **Remaining issue:** The token branch does not recheck current project membership or upload permission for the project/task. The token may remain valid after access is revoked.
- **Required change:** Recheck the user, project, task, and upload permission before forwarding every chunk to Drive, or reliably invalidate all active sessions immediately when permission is revoked. Do not rely on token expiration alone.
- **Tests/acceptance:** After membership or upload permission is revoked, the next chunk must be rejected before any bytes are sent to Drive; authorized users must still be able to upload.

### 6. Bind the finalized Drive file to its upload session

- **Recorded status:** Partially fixed.
- **Files:** `darc-cloud-backend/src/features/documents/documents.routes.js` and `darc-cloud-backend/src/core/gdrive.js`.
- **Improvement already made:** Finalization checks an upload-session token in some cases, and other paths check the Drive parent folder.
- **Remaining issue:** `driveFileId` remains client-supplied and is not bound to the token contents; with a valid token, a finalization path may skip checking the file location. A user may attempt to register another file readable by the service account.
- **Required change:** Bind the session proof to the final file ID or use a server-side session record identifying the file created by the upload. Verify metadata, parent folder, ownership/location before registering the file or changing permissions.
- **Tests/acceptance:** The session's actual file is accepted; an unrelated file ID, a file outside the project folder, or a file not matching the session is rejected before registration or permission changes.

### 7. Project membership can be changed without membership-management permission

- **Recorded status:** Not fixed.
- **File:** `darc-cloud-backend/src/features/projects/projects.routes.js`.
- **Remaining issue:** The update route checks `edit_projects`, then accepts `memberIds` or `managerId` without separately checking `manage_project_members`.
- **Required change:** Separate descriptive project-field changes from member/manager changes, and require the dedicated membership-management permission for the latter. Validate target-account eligibility and make membership updates atomic or otherwise safe against partial failure.
- **Tests/acceptance:** A role with only `edit_projects` cannot change members or manager; an authorized membership manager can; ineligible accounts are rejected; a write failure does not corrupt the existing membership list.

### 8. Vulnerable development and deployment dependencies

- **Recorded status:** Not fixed.
- **Files:** `package-lock.json`, `darc-cloud-backend/package-lock.json`, and their corresponding manifests.
- **Remaining issue:** The review found affected locked versions, including Vite and dependencies/tooling related to cross-spawn, Wrangler/Miniflare, ws, semver, and minimatch. Recheck current versions and advisory ranges before updating, as lockfiles may have changed.
- **Required change:** Update affected dependencies to safe versions compatible with Node and Cloudflare environments; update lockfiles with npm and avoid unnecessary new packages. Until Vite is fixed, do not expose its development server to untrusted networks.
- **Tests/acceptance:** Run `npm audit` at the repository root and backend, plus relevant tests and builds. Explain any remaining advisory or environment-specific exception.

### 9. Backup authenticity and integrity

- **Recorded status:** Not fixed.
- **Files:** `.github/workflows/database-backup.yml` and `.github/scripts/restore-from-gdrive.mjs`.
- **Remaining issue:** AES-CBC does not authenticate ciphertext, and restore proceeds when the checksum file is missing. A checksum stored beside the backup does not prove authenticity if both can be replaced.
- **Required change:** Use AEAD or authenticated encryption with a MAC/signature key protected separately. Reject backups missing authentication data or failing verification before decompression or SQL execution. Plan a safe transition for existing backups that does not bypass fail-closed behavior.
- **Tests/acceptance:** A valid backup is accepted; tampering, substitution, or missing authentication data is rejected before restore. Test dry-run/rehearsal without logging SQL contents or secrets.

### 10. Task approval can be bypassed by changing status

- **Recorded status:** Not fixed.
- **File:** `darc-cloud-backend/src/features/tasks/tasks.routes.js`.
- **Remaining issue:** Create, individual-update, and bulk-update routes can accept `done` through the API without consistently enforcing the designated reviewer or approver's authority.
- **Required change:** Enforce status-transition rules server-side in creation, individual updates, and bulk updates. Do not allow bypass of `approve_tasks`, `review_tasks`, or the designated approver/reviewer rules. Frontend checks are not sufficient.
- **Tests/acceptance:** Creating a final-state task without permission is rejected; unauthorized individual and bulk transitions are rejected; authorized approver transitions continue to work under the current policy.

### 11. Client-forged audit entries used to authorize restore — preserve the existing fix

- **Recorded status:** Fixed; preserve this behavior.
- **Files:** `darc-cloud-backend/src/features/audit/audit.routes.js` and `darc-cloud-backend/src/features/trash/restore.routes.js`.
- **Fix already made:** Client-created audit actions are restricted to an allowlist, and restore checks membership/ownership/assignment/trash permissions directly instead of treating a client-created audit entry as proof of deletion.
- **Required change:** Do not reuse client-writable audit records as authorization evidence or expand the allowlist to permit forged delete/restore events. If these routes are modified, preserve direct authorization checks and add a regression test.
- **Tests/acceptance:** A client-submitted audit event cannot grant restore access; a user authorized under the current restore rules can still restore.

### 12. Task information disclosed through assignments to non-members

- **Recorded status:** Not fixed.
- **Files:** `darc-cloud-backend/src/features/tasks/tasks.routes.js` and `darc-cloud-backend/src/features/notifications/notifications.routes.js`.
- **Remaining issue:** `validateActiveUsers` checks account activity but not project membership; notifications may include task titles and identifiers.
- **Required change:** Verify that every assignee, reviewer, and approver is a member or otherwise authorized for the project before saving the assignment or sending a notification. Apply this to bulk assignment as well, unless a documented and enforced limited-access model exists.
- **Tests/acceptance:** An active project member is accepted; an active non-member and an inactive user are rejected; no title or identifier is sent to an unauthorized recipient.

### 13. WhatsApp credentials sent over HTTP

- **Recorded status:** Not fixed.
- **Files:** `darc-cloud-backend/src/core/security.js`, `darc-cloud-backend/src/features/whatsapp/whatsapp.routes.js`, and `darc-cloud-backend/src/features/whatsapp/whatsapp.service.js`.
- **Remaining issue:** URL validation accepts `http://`; the WhatsApp send path may send an API key and message content to that address.
- **Required change:** Reject HTTP for production and for legacy stored settings at send time. Revalidate the URL before every connection. Preserve existing SSRF protections; do not broaden allowed destinations without justification.
- **Tests/acceptance:** HTTP is rejected before sending headers or body; permitted HTTPS works; unsafe URLs and invalid legacy settings fail with a clear, safe error.

## Required Handoff

After implementation, provide:

- The status of every item: fixed, partially fixed, not fixed, or unverifiable.
- A concise explanation of what actually changed, with file paths.
- Tests and checks run, with their results.
- Any live configuration or permissions outside the repository that require manual verification.
- Remaining risks. Do not claim everything is fixed if any item remains partial or unverifiable.
