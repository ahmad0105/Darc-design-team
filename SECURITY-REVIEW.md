# Security Review and AI Remediation Prompt

> **Copy-ready task for an AI coding agent:** Review the findings and repository evidence below, verify each issue against the current code, and implement the remediations. This document describes work to perform; no fixes are included in this report itself.

## Post-Remediation Status

> **إعادة الفحص عند HEAD `0ebf4f0` لم تجد تغييرات تنفيذية منذ التحديث التوثيقي السابق. توجد تحسينات أمنية فعلية مقارنة بالمراجعة الأولى، لكن بعضها لا يغلق الثغرة بالكامل. من أصل 13 نقطة: واحدة مؤكدة الإصلاح، ثلاث جزئية، وتسع ما زالت غير معالجة.**

| # | الحالة | ملخص ما تم وما تبقى |
|---:|:---|---|
| 1 | 🔴 غير مُصلح | حقن الأوامر ما زال ممكناً لأن مدخلات restore تُدمج مباشرة في نص shell. يلزم تمريرها عبر environment variables والتعامل معها كبيانات متحقق منها. |
| 2 | 🟡 جزئي | تم تقليل محتوى البث، لكن اشتراك المستخدم ما زال على موضوع عام من دون إثبات هوية المشترك وعضويته بالمشروع وصلاحية القناة الخاصة. إعدادات Supabase الحية غير متاحة للتحقق. |
| 3 | 🔴 غير مُصلح | Telemetry العامة تقبل fingerprint من العميل وقد تعيد تفاصيل حادثة موجودة. يلزم إرجاع acknowledgment فقط وإبقاء التفاصيل خلف صلاحيات الإدارة. |
| 4 | 🔴 غير مُصلح | سياسات وممنوعات Supabase ما زالت واسعة وتسمح بقراءات تتجاوز عضوية المشروع في بعض السيناريوهات. |
| 5 | 🟡 جزئي | أُضيف التحقق من upload token وربطه بالمستخدم والجلسة، لكن مسار التوكن لا يعيد فحص عضوية المشروع أو صلاحية الرفع عند كل chunk. |
| 6 | 🟡 جزئي | أُضيف إثبات جلسة الرفع والتحقق من مجلد Drive في بعض المسارات، لكن `driveFileId` النهائي لا يزال غير مربوط بالتوكن؛ يمكن أن يحاول العميل تسجيل ملف آخر يستطيع حساب الخدمة قراءته. |
| 7 | 🔴 غير مُصلح | تحديث المشروع لا يطلب حالياً `manage_project_members` قبل تغيير الأعضاء أو المدير، رغم أنه يقتصر منفرداً على صلاحية التعديل. |
| 8 | 🔴 غير مُصلح | تبقى ثغرات dependencies معروفة في أدوات التطوير والنشر في lockfiles؛ فـVite المقفل ما زال ضمن الإصدارات المتأثرة بحسب مراجعة الاعتماديات. |
| 9 | 🔴 غير مُصلح | النسخ الاحتياطي لا يوفر مصادقة للبيانات المشفرة ويمكن للاستعادة الاستمرار عند غياب checksum. يلزم AEAD أو MAC محمي وفشل مغلق. |
| 10 | 🔴 غير مُصلح | إنشاء المهمة أو تحديثها عبر API قد يعيّن `done` دون فرض صلاحية المراجع أو المعتمد؛ يشمل ذلك مسارات الإنشاء والتحديث الفردي والجماعي. |
| 11 | ✅ تم الإصلاح | الاستعادة لم تعد تعتمد على سجلات audit القابلة للتزوير؛ فالتفويض الآن يفحص العضوية والملكية والإسناد وصلاحيات المهملات مباشرة. |
| 12 | 🔴 غير مُصلح | التحقق من المكلّفين لا يفحص عضوية المشروع، لذلك يمكن إشعار مستخدم خارجه بعنوان المهمة ومعرّفاتها. |
| 13 | 🔴 غير مُصلح | بوابة WhatsApp ما زالت تسمح بـ HTTP، بحيث قد تنتقل المفاتيح ومحتوى الإشعارات عبر اتصال غير مشفر. |

**الخلاصة:** **1 ✅ تم إصلاحه بالكامل — 3 🟡 تم إصلاحها جزئياً — 9 🔴 غير مُصلحة.** لم يمكن التحقق من إعدادات Supabase Realtime/RLS المنشورة أو حماية بيئة GitHub مباشرة من المستودع.

## Instructions for the AI coding agent

You are working in the `ahmad0105/Darc-design-team` repository. Treat this as an authorized defensive security remediation task.

1. Inspect the current implementation, related authorization/data flows, repository guidance, and existing tests before changing code. The file paths below are repository-relative.
2. Verify each finding against the current branch. If code has changed or a finding cannot be reproduced from the source, explain the discrepancy and do not make an unrelated or speculative change.
3. Implement all applicable remediations below in focused, reviewable changes. Preserve intended product behavior and apply authorization on the server, not only in the UI.
4. Add or update regression tests for security boundaries and expected authorized behavior. Tests must not depend on production credentials or services; mock external systems where appropriate.
5. Do not expose secrets, weaken authentication, add unnecessary dependencies, or log sensitive data. Do not claim that a deployment or external service is secure unless its live configuration was actually verified.
6. Run the existing relevant tests, lint, dependency audits, and build commands. Report commands and results, remaining risks, and any checks blocked by unavailable external configuration.
7. Update this report only if findings or evidence materially change. Do not mark an item fixed until its acceptance criteria are met.

## Scope and limitations

This is a static repository review, not a guarantee that every vulnerability has been found. The review covered tracked source, SQL, workflow/configuration files, scripts, tests, dependency audits, and the project build. Generated bundles and binary assets were not semantically audited. Live Supabase policies and Realtime settings, GitHub permissions/protected environments, and production integration settings were unavailable; findings that depend on those settings are identified below.

## Findings and remediation requirements

### 1. Shell command injection in the database restore workflow

- **Severity:** High
- **Confidence:** 9/10
- **Evidence:** `.github/workflows/database-restore.yml:30-33`; later steps use backup credentials and production database credentials at lines 96-117.
- **Issue and impact:** `workflow_dispatch` inputs `dry_run` and `confirmation_phrase` are interpolated directly into shell command text. Shell metacharacters in those values may be interpreted as commands on the GitHub Actions runner. A person able to dispatch the workflow could potentially execute commands in a job that handles sensitive credentials.
- **Required fix:** Pass workflow inputs through step-level environment variables and consume them as quoted data. Validate `dry_run` against its exact allowed values and compare the confirmation phrase exactly. Protect secret-bearing restore steps with a GitHub Environment requiring approval, where the repository configuration supports it.
- **Acceptance criteria:** Dispatch input cannot alter shell command structure; normal dry-run and explicitly confirmed restore flows still work. Add suitable validation or regression checks for hostile input values without running destructive commands.

### 2. Workspace changes broadcast on a potentially public Supabase Realtime channel

- **Severity:** High
- **Confidence:** 9/10
- **Evidence:** `public/src/core/realtime.js:14,1118,1125-1128`; `darc-cloud-backend/src/index.js:990-1007`; example task/project payloads in `darc-cloud-backend/src/features/projects/projects.routes.js:192-196` and `darc-cloud-backend/src/features/tasks/tasks.routes.js:523-527`.
- **Issue and impact:** The client uses a public publishable key and subscribes to `realtime:darc_live`; the worker broadcasts changes to the same topic. The repository code does not show channel privacy or authorization tying each subscriber to their identity and project access. Events may contain project or task records. Actual exposure depends on the deployed Supabase channel configuration.
- **Required fix:** Replace public subscription/broadcast access with private, authenticated channels and server-side authorization tied to each user's project and record permissions. Minimize event payloads to fields required by authorized recipients. Update SQL/Supabase configuration and documentation when those files are controlled by this repository.
- **Acceptance criteria:** Unauthorized subscription is denied; users receive only updates in their permitted scope; existing authorized synchronization continues to work. Add tests for an unauthenticated user, a non-member, a project member, and an authorized user. Document any live Supabase checks that cannot be verified from this repository.

### 3. Incident details may be disclosed through the public telemetry endpoint

- **Severity:** Medium
- **Confidence:** 8/10
- **Evidence:** JWT bypass in `darc-cloud-backend/src/index.js:457-471`; response handling in `darc-cloud-backend/src/features/telemetry/telemetry.routes.js:234-252`; client-supplied fingerprint lookup and incident response in `darc-cloud-backend/src/features/telemetry/telemetry.service.js:523,558-595`.
- **Issue and impact:** `/api/telemetry/report-error` is unauthenticated. The service accepts a client-provided `fingerprint`, searches a shared in-memory incident store, and may return the matching incident object. If a caller knows or guesses an active fingerprint, the response may reveal stack traces, breadcrumbs, or user/device context.
- **Required fix:** Do not trust a client-supplied fingerprint to select and return an existing incident. Compute deduplication data server-side where appropriate, keep deduplication scoped safely, and return only a minimal acknowledgment from the public endpoint. Keep incident details available only through authorized diagnostic routes.
- **Acceptance criteria:** An anonymous report with a matching fingerprint cannot retrieve a prior incident's stack, breadcrumbs, identity, or other incident data. Test anonymous and authenticated reporting while preserving intended telemetry ingestion.

### 4. Supabase RLS policies and grants may permit reads outside project scope

- **Severity:** Medium; actual exposure depends on deployed Supabase configuration and whether clients can access PostgREST as `authenticated`.
- **Confidence:** 9/10 that the policies/grants exist in the repository; lower for production exploitability.
- **Evidence:** `darc-cloud-backend/supabase_master_enterprise_suite.sql:685,788-790,830-832,856`; similar policies in `darc-cloud-backend/supabase_rls_policies.sql:92-95` and `darc-cloud-backend/supabase_fix_all_linter_issues.sql:145`.
- **Issue and impact:** A `users` read policy and a `comments` policy use `USING (true)`, while `task_history` read access allows any authenticated Supabase user. The migration also grants CRUD permissions on all `public` tables to `authenticated`. If applied and directly reachable, this may expose user, comment, or task-history data outside project membership, potentially including sensitive user fields.
- **Required fix:** Scope comment and task-history policies to project membership; limit user reads to safe fields or a suitable view; review and remove broad CRUD grants. Confirm compatibility with the actual auth model (internal JWT versus Supabase Auth/service role) and preserve trusted backend access. Review migration order so a later SQL file does not restore permissive access.
- **Acceptance criteria:** SQL tests or documented verification show that a non-member cannot read project data and a member can access only their project scope. Do not claim public exposure based only on repository SQL: the application currently uses a service-role backend key, so live direct-access configuration must be checked separately.

### 5. Upload permission is not rechecked for every chunk request

- **Severity:** Medium
- **Confidence:** 8/10
- **Evidence:** `darc-cloud-backend/src/features/documents/documents.routes.js:243,282-290,1363-1376`.
- **Issue and impact:** An upload token remains valid for two hours. The chunk-upload path verifies the token and its user/project/task/Drive-session binding but does not recheck current project membership or upload permission, unlike an alternate path that calls `authorizeAndVerifyUploadTarget`. A user whose permission is revoked may be able to continue sending chunks while the token and Drive session remain valid.
- **Required fix:** Recheck current user, project, task, and upload authorization on every chunk and finalize request, or provide reliable immediate invalidation when permission is revoked. Shorten token lifetime if appropriate without breaking legitimate chunked uploads.
- **Acceptance criteria:** After membership or upload permission is revoked, the next upload request is rejected before any bytes are forwarded to Drive. Add negative and authorized-user regression tests.

### 6. Document finalization trusts a client-provided Google Drive file ID

- **Severity:** High, conditional on an attacker learning an ID readable by the server's Drive account.
- **Confidence:** 8/10
- **Evidence:** Client file acceptance/registration in `darc-cloud-backend/src/features/documents/documents.routes.js:1120-1165`; project-based access in `documents.routes.js:840-849,1192-1217`; service-account file lookup in `darc-cloud-backend/src/core/gdrive.js:106-113,563-577`.
- **Issue and impact:** `/api/documents/finalize` accepts `driveFileId` from the request and checks upload permission for the target project, but does not prove that the file came from an upload session initiated by that user. The server queries Drive using its own credentials and then registers the file. If a user authorized to upload learns an ID of a file the server can read, they may attempt to attach it to a project where they can upload. The review did not establish that Drive IDs are guessable; the risk is conditional on the ID being disclosed or otherwise known.
- **Required fix:** Bind finalization to a server-issued upload-session proof restricted to the user, target project/task, and Drive upload/session/file ID. Verify the actual Drive file metadata and ownership/location against the intended destination before saving or serving it. Reject files not proven to originate from that user's session.
- **Acceptance criteria:** A valid session file can be finalized; an unrelated ID and a file outside the target location cannot. A client cannot attach an arbitrary Drive file to a project and read it through the server.

### 7. Project membership can be changed without the dedicated membership permission

- **Severity:** Medium; applies when a role has `edit_projects` but not `manage_project_members`.
- **Confidence:** 8/10
- **Evidence:** `darc-cloud-backend/src/features/projects/projects.routes.js:233-235,299-334`; permission definition in `darc-cloud-backend/src/features/bootstrap/bootstrap.route.js:5-7`.
- **Issue and impact:** The project update handler accepts `memberIds` or `managerId` from a user with `edit_projects`, then changes memberships or the manager without separately checking `manage_project_members`. A role intended only to edit project details may therefore grant access to a selected account or revoke other members' access.
- **Required fix:** Separate descriptive project-field updates from membership/manager changes. Require `manage_project_members` for the latter and validate the status/eligibility of target accounts. Make membership updates atomic or handle partial failures safely.
- **Acceptance criteria:** A user with only `edit_projects` cannot alter members or manager; an authorized membership manager can. Failures must not leave the project with its membership list accidentally removed. Add tests for these cases and inactive target accounts.

### 8. Known vulnerabilities in development and deployment dependencies

- **Severity:** Ranges from Medium to Critical depending on the advisory and usage context. The affected dependencies were in development/deployment tooling, not the production dependency tree.
- **Confidence:** High; confirmed by `npm audit` against both lockfiles.
- **Evidence and locked versions:**
  - Root `package-lock.json` / `package.json`: `cross-spawn@7.0.6` (Critical; command injection depending on usage and Windows), `vite@8.3.4` (Critical when the dev server is exposed to a network), `minimatch@10.2.6` and `semver@7.8.5` (Medium).
  - Root and `darc-cloud-backend/package-lock.json`: `wrangler@4.156.0` uses `miniflare@5.20261023.3-beta` and `ws@8.21.0` (High; WebSocket memory exhaustion); `semver@7.8.5` also appears in Wrangler/Miniflare dependencies (Medium).
  - Advisory IDs: `cross-spawn` — `GHSA-ghv9-86vm-4v8m`, `GHSA-m6qr-m48x-3xhh`, `GHSA-w3gc-668g-rf8f`; Vite — `GHSA-p4f5-76q4-ffq7`; `minimatch` — `GHSA-g3hv-75wg-m249`, `GHSA-c859-jr93-m5j4`; `semver` — `GHSA-rfgr-cjwv-66j6`; `ws` — `GHSA-37g9-w4hg-h9qr`.
- **Issue and impact:** The full audit reported 9 findings in the root lockfile and 4 in the backend lockfile, with overlap. Affected tooling may impact a developer or CI/deployment runner when the vulnerable tool or path is used. For example, an exposed Vite development server may be at risk on an untrusted network. This does not establish that the production service is vulnerable.
- **Required fix:** Update affected dependencies to non-vulnerable compatible versions using npm and update both lockfiles. Until updated, do not expose the development server to untrusted networks.
- **Acceptance criteria:** Relevant advisories are cleared from both lockfiles; `npm audit`, existing tests, lint, and builds pass. Check dependency compatibility with the supported Node and Cloudflare deployment environments; do not add unnecessary packages.

### 9. Backup integrity/authenticity is not sufficiently verified

- **Severity:** Defensive hardening item; confidence 8/10 that authenticity guarantees are insufficient. Exploitation requires the ability to alter both a backup and its verification data in Drive.
- **Evidence:** `.github/workflows/database-backup.yml:89-93`; `.github/scripts/restore-from-gdrive.mjs:283-301`.
- **Issue and impact:** Backups use AES-CBC, which does not authenticate ciphertext. Restore proceeds when the SHA-256 file is missing, and a separate checksum does not prove authenticity if an attacker can change both the backup and checksum.
- **Required fix:** Use authenticated encryption (AEAD), or encrypt-then-MAC/signing with a separate protected key. Fail closed if required authentication metadata is absent or invalid, before decompression or SQL execution. Plan a safe migration strategy for existing backups.
- **Acceptance criteria:** Tampered, substituted, or unauthenticated backups are rejected before restore; missing required authentication data is a hard failure. A valid backup passes a dry-run/rehearsal. Add tests for tampering, substitution, and missing metadata; do not leak SQL contents or secrets in logs.

### 10. Task approval rules can be bypassed through API status changes

- **Severity:** Medium
- **Confidence:** 10/10
- **Evidence:** Client-supplied status during task creation in `darc-cloud-backend/src/features/tasks/tasks.routes.js:372-375`; assignee/editor updates without approval-role enforcement at `tasks.routes.js:870-890,935-939`; bulk update at `tasks.routes.js:630-670,721-770`; UI approval rule at `public/src/features/tasks/tasks.js:1040-1044`.
- **Issue and impact:** Server routes validate that a status value is allowed but do not consistently enforce reviewer/approver authorization when transitioning to `done`, or when creating a task already in a final state. An assignee, additional assignee, or other editor may bypass the UI by calling the API directly or using bulk update. A task may be marked complete without the designated approval.
- **Required fix:** Enforce status-transition rules on the server for task creation, individual updates, and bulk updates. Apply the intended `review_tasks`, `approve_tasks`, and `edit_tasks` permissions consistently, including the designated approver.
- **Acceptance criteria:** No API route can reach a protected `done` state without satisfying the approval rule. Ordinary authorized transitions still work. Test creation as `done`, unauthorized individual and bulk updates, and authorized approver/editor flows.

### 11. Client-forged audit entries can be used to authorize restore

- **Severity:** Medium
- **Confidence:** 9/10
- **Evidence:** Client controls `action`, `entityType`, and `entityId` in `darc-cloud-backend/src/features/audit/audit.routes.js:305-333`; restore uses the latest task `delete` entry for authorization in `darc-cloud-backend/src/features/trash/restore.routes.js:255-271`; audit timestamp default in `darc-cloud-backend/supabase_master_enterprise_suite.sql:284-292`.
- **Issue and impact:** An authenticated user can insert an audit record claiming `action=delete`, `entityType=task`, and the ID of a deleted task. Restore then treats the latest record as proof that the user is authorized, even though no trusted deletion operation created it. A project member who knows a deleted task ID may forge evidence and pass the restore check, potentially restoring the task and related documents.
- **Required fix:** Do not allow clients to create security-sensitive or deletion audit events with user-controlled fields. Generate these records only from trusted server-side delete operations, and never use client-writable audit data as authorization evidence.
- **Acceptance criteria:** Creating a client audit record cannot change restore authorization. Test a project member forging a delete record and attempting to restore another user's task/document; the operation must be rejected unless a trusted deletion record grants access.

### 12. Task notifications may disclose information to users outside the project

- **Severity:** Medium; applies when an active user from outside the project is assigned.
- **Confidence:** 9/10
- **Evidence:** Assignee/reviewer/approver validation checks user status but not project membership in `darc-cloud-backend/src/features/tasks/tasks.routes.js:66-85,404-410`; task creation notification at `tasks.routes.js:500-511`; user notification retrieval at `darc-cloud-backend/src/features/notifications/notifications.routes.js:131-140`.
- **Issue and impact:** The server permits assigning an active assignee, reviewer, or approver from any project because `validateActiveUsers` does not verify project membership. Assigning a task sends the assignee a notification containing its title and task/project IDs. The recipient may not otherwise be allowed to read that project or task.
- **Required fix:** Before saving an assignment or sending a notification, require each assignee, reviewer, and approver to be an authorized project member, or implement an explicitly intended and documented limited-access model.
- **Acceptance criteria:** An active user outside the project cannot receive task title or identifiers in notifications. Assignment to an authorized project member continues to work. Test project member, active non-member, and inactive user, including bulk assignment paths.

### 13. WhatsApp credentials and messages may be sent over unencrypted HTTP

- **Severity:** Medium; requires a WhatsApp gateway configured with an `http://` URL and an API key.
- **Confidence:** 9/10
- **Evidence:** HTTP and HTTPS accepted by `darc-cloud-backend/src/core/security.js:374-376`; gateway URL accepted/stored in `darc-cloud-backend/src/features/whatsapp/whatsapp.routes.js:72-80`; API key is sent in `apikey` and `Authorization` headers along with notification content in `darc-cloud-backend/src/features/whatsapp/whatsapp.service.js:346-354,415-439`.
- **Issue and impact:** URL validation accepts an unencrypted public endpoint, and the worker sends the gateway key and message content to the configured URL over HTTP. If an administrator configures HTTP and an attacker can observe or modify the network path, credentials and notification content may be exposed or altered.
- **Required fix:** Require HTTPS in production during URL validation, configuration saving, and every send/connectivity check. Permit HTTP only through an explicit, isolated development-only setting that cannot be enabled in production. Never send secrets over HTTP.
- **Acceptance criteria:** No production request sends an API key or message to an unencrypted endpoint, including when legacy HTTP settings are stored. Test HTTP rejection in production, HTTPS acceptance, and isolated development HTTP behavior if supported.

## Final report required from the AI agent

After implementation, provide:

- A concise summary of fixes and changed files.
- A finding-by-finding status: fixed, not applicable after verification, or blocked, with a reason.
- Tests, audits, lint, and build commands run and their results.
- Any live Supabase, GitHub, or production configuration that remains unverified.
- Any compatibility or rollout steps required, especially for backup encryption and existing backups.

Do not state that all project vulnerabilities have been eliminated. State only what was verified and identify remaining uncertainty.
