import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import {
  uploadToGoogleDrive,
  deleteFromGoogleDrive,
  trashGoogleDriveFile,
  getDriveFileStatus,
  createResumableSession,
  finalizeGoogleDrivePermissions,
  resolveTargetFolder,
  streamDriveFile,
  fetchDriveThumbnail
} from '../../core/gdrive.js';
import { hasPermission, isProjectVisible } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { generateSecureId, validateSafeExternalUrl, runInBackground, isAllowedOrigin } from '../../core/security.js';
import { invalidateBootstrapCache, getCachedRoles } from '../../core/cache.js';
import { inspectFileBuffer } from '../../core/antivirus.js';
import { addDemoDocument, updateDemoDocumentStrict, deleteDemoDocument } from '../demo/demo.service.js';
import { sanitizeString } from '../../core/validator.js';
import { isStealthUser, maskStealthDocument } from '../../utils/stealth.js';
import { uploadRateLimiter } from '../../core/rate-limit.js';
import { createNotification, createBatchNotifications } from '../notifications/notifications.service.js';

const APPROVER_ROLES = new Set([
  'reviewer',
  'project_manager',
  'portfolio_manager',
  'discipline_lead',
  'account_permissions_manager'
]);

const VALID_DOC_STATUSES = ['draft', 'review', 'approved', 'superseded'];

const DANGEROUS_EXTENSIONS = new Set([
  'exe', 'bat', 'cmd', 'sh', 'bash', 'ps1', 'vbs', 'js', 'mjs', 'cjs',
  'py', 'php', 'phtml', 'php3', 'php4', 'php5', 'phps', 'html', 'htm',
  'xhtml', 'xml', 'xsl', 'xslt', 'svgz', 'mhtml', 'mht',
  'jar', 'msi', 'dll', 'com', 'scr', 'hta', 'svg', 'apk', 'app',
  'deb', 'rpm', 'vbe', 'wsf', 'wsh', 'jsp', 'asp', 'aspx', 'cgi', 'pl',
  'elf', 'bin', 'reg', 'gadget', 'docm', 'xlsm', 'pptm', 'dotm', 'xltm',
  'inf', 'ins', 'sct', 'wsc', 'cpl', 'msc', 'msp', 'mst', 'pif', 'application'
]);

export function isDangerousFile(filename, mimeType = '') {
  if (!filename || typeof filename !== 'string') return true;
  const trimmed = filename.trim();

  // 1. Block Unicode BiDi / RTLO override attacks, control characters & HTML/attribute quote chars
  if (/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f<>"']/.test(trimmed)) return true;

  // 2. Block Directory Traversal, encoded separators & null bytes
  if (trimmed.includes('..') || trimmed.includes('/') || trimmed.includes('\\') || /%2e%2e|%2f|%5c|%00/i.test(trimmed)) return true;

  // 3. Block Hidden system files (.env, .htaccess, .git, etc.)
  if (trimmed.startsWith('.')) return true;

  // 4. Check all extensions (prevent double-extension bypass e.g. plan.dwg.exe or test.php.pdf)
  const parts = trimmed.toLowerCase().split('.');
  if (parts.length >= 2) {
    for (const part of parts.slice(1)) {
      if (DANGEROUS_EXTENSIONS.has(part.trim())) return true;
    }
  }

  // 5. Block dangerous executable, scripting, and XML/SVG MIME types
  const lowMime = (mimeType || '').toLowerCase();
  if (
    lowMime.includes('javascript') ||
    lowMime.includes('ecmascript') ||
    lowMime.includes('vbscript') ||
    lowMime.includes('html') ||
    lowMime.includes('svg+xml') ||
    /(^|\/|\+)xml\b|text\/xml|application\/xml|xhtml\+xml/i.test(lowMime) ||
    lowMime.includes('x-msdownload') ||
    lowMime.includes('x-sh') ||
    lowMime.includes('x-php') ||
    lowMime.includes('x-httpd-php') ||
    lowMime.includes('x-executable') ||
    lowMime.includes('application/x-bat') ||
    lowMime.includes('application/x-msdos-program')
  ) {
    return true;
  }
  return false;
}

/**
 * Checks if a user is authorized to upload documents / drawings
 */
async function canUserUpload(supabase, userId, roleId, projectId = null) {
  if (roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad') return true;
  if (projectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, projectId);
    if (!visible) return false;
    return (
      (await hasPermission(supabase, userId, roleId, 'edit_tasks', projectId)) ||
      (await hasPermission(supabase, userId, roleId, 'upload_documents', projectId))
    );
  }
  return await hasPermission(supabase, userId, roleId, 'upload_documents');
}

/**
 * Checks if a user is authorized to approve or modify approved engineering drawings.
 * IMPORTANT: Never delegate to 'manage_tasks' alias because PERMISSION_ALIASES maps it to 'edit_tasks'.
 */
export async function canUserApprove(supabase, userId, roleId, projectId = null) {
  if (roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad') return true;
  if (!supabase) return APPROVER_ROLES.has(roleId);

  if (projectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, projectId);
    if (!visible) return false;

    const { data: proj } = await supabase
      .from('projects')
      .select('manager_id')
      .eq('id', projectId)
      .is('deleted_at', null)
      .maybeSingle();
    if (!proj) return false;
    if (proj.manager_id === userId) return true;

    const { data: member } = await supabase
      .from('project_members')
      .select('role_id')
      .eq('project_id', projectId)
      .eq('user_id', userId)
      .maybeSingle();

    const effectiveRoleId = member?.role_id || roleId;
    if (APPROVER_ROLES.has(effectiveRoleId)) return true;

    return await hasPermission(supabase, userId, roleId, 'approve_tasks', projectId);
  }

  if (APPROVER_ROLES.has(roleId)) return true;
  return await hasPermission(supabase, userId, roleId, 'approve_tasks');
}

/**
 * Extracts canonical drawing stem by stripping file extension and trailing revision markers (_v1, -Rev03, etc.)
 */
export function extractCanonicalDrawingStem(filename) {
  const noExt = String(filename || '').trim().replace(/\.[^.]+$/, '');
  return noExt.replace(/(?:[_\-\s]*(?:v|rev|r)\d+)$/i, '').trim();
}

export function extractDriveFileId(doc) {
  const directId = doc && typeof doc === 'object' ? (doc.drive_file_id || doc.driveFileId) : null;
  if (typeof directId === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(directId.trim())) {
    return directId.trim();
  }
  const rawUrl = typeof doc === 'string' ? doc : doc?.disk_filename;
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const u = new URL(rawUrl.trim());
    const host = u.hostname.toLowerCase();
    const isGoogleHost = host === 'drive.google.com' ||
      host === 'docs.google.com' ||
      host === 'drive.usercontent.google.com' ||
      host === 'googleusercontent.com' ||
      host.endsWith('.googleusercontent.com');
    if (!isGoogleHost) return null;

    const pathMatch = u.pathname.match(/\/(?:file\/d|document\/d|spreadsheets\/d|presentation\/d|d)\/([a-zA-Z0-9_-]{10,128})/);
    if (pathMatch && pathMatch[1]) return pathMatch[1];

    const queryId = u.searchParams.get('id');
    if (queryId && /^[a-zA-Z0-9_-]{10,128}$/.test(queryId)) return queryId;
  } catch (_) {}
  return null;
}

const EXTENSION_MIME_MAP = {
  pdf: 'application/pdf',
  mp4: 'video/mp4',
  m4v: 'video/mp4',
  webm: 'video/webm',
  ogv: 'video/ogg',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  heic: 'image/heic',
  heif: 'image/heif',
  tif: 'image/tiff',
  tiff: 'image/tiff',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  aac: 'audio/aac',
  flac: 'audio/flac',
  csv: 'text/csv; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  log: 'text/plain; charset=utf-8',
  md: 'text/plain; charset=utf-8',
  ics: 'text/plain; charset=utf-8',
  json: 'application/json; charset=utf-8'
};

const WEB_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif']);

const STRICT_INLINE_MIME_ALLOWLIST = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'video/mp4',
  'video/webm',
  'video/ogg',
  'audio/mpeg',
  'audio/mp4',
  'audio/wav',
  'audio/ogg',
  'audio/webm',
  'text/plain'
]);

export function inferSafeMimeType(filename, docMime = '', upstreamMime = '', { isStream = false, isDownload = false } = {}) {
  const isGeneric = (m) => !m || /^(application|binary)\/octet-stream$/i.test(m.trim());

  let resolved = '';
  if (!isGeneric(docMime)) {
    resolved = String(docMime).trim();
  } else if (!isGeneric(upstreamMime)) {
    resolved = String(upstreamMime).trim();
  } else {
    const ext = String(filename || '').trim().toLowerCase().split('.').pop();
    if (ext && ext === 'mov') {
      resolved = (isStream && !isDownload) ? 'video/mp4' : 'video/quicktime';
    } else if (ext && EXTENSION_MIME_MAP[ext]) {
      resolved = EXTENSION_MIME_MAP[ext];
    } else {
      resolved = String(docMime || upstreamMime || 'application/octet-stream').trim() || 'application/octet-stream';
    }
  }

  let baseMime = resolved.split(';')[0].trim().toLowerCase();
  // Chrome/Edge/Firefox often reject video/quicktime MIME even for playable H.264 .mov streams
  if (isStream && !isDownload && baseMime === 'video/quicktime') {
    baseMime = 'video/mp4';
  }

  // S2: Strict inline MIME allowlist — anything outside is neutralized to application/octet-stream
  if (!STRICT_INLINE_MIME_ALLOWLIST.has(baseMime)) {
    return 'application/octet-stream';
  }
  return baseMime === 'text/plain' ? 'text/plain; charset=utf-8' : baseMime;
}

function buildContentDisposition(isDownload, filename) {
  const clean = String(filename || 'document')
    .replace(/[\r\n\x00-\x1f\x7f]/g, '')
    .trim() || 'document';
  const asciiFallback = clean.replace(/["\\/;]/g, '_').replace(/[^\x20-\x7E]/g, '_') || 'document';
  const type = isDownload ? 'attachment' : 'inline';
  return `${type}; filename="${asciiFallback}"; filename*=UTF-8''${encodeURIComponent(clean)}`;
}

const UPLOAD_TOKEN_TTL_SECONDS = 2 * 60 * 60;

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const normalized = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Base64Url(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(value || '')));
  return toBase64Url(new Uint8Array(digest));
}

async function importUploadHmacKey(secret, usages) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    usages
  );
}

/**
 * Mints a short-lived HMAC-SHA256 upload-session token bound to caller, project/task, and Drive session URL.
 */
async function signUploadSessionToken(secret, { userId, projectId, taskId, sessionUrl, ttlSeconds = UPLOAD_TOKEN_TTL_SECONDS }) {
  if (!secret || !userId || !sessionUrl) return null;
  const sessionUrlHash = await sha256Base64Url(sessionUrl);
  const payload = {
    userId,
    projectId: projectId || null,
    taskId: taskId || null,
    sessionUrlHash,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds
  };
  const payloadPart = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await importUploadHmacKey(secret, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadPart));
  return `${payloadPart}.${toBase64Url(new Uint8Array(sig))}`;
}

/**
 * Verifies an HMAC-SHA256 upload-session token locally without touching the database.
 */
async function verifyUploadSessionToken(secret, token, { userId, sessionUrl, projectId, taskId }) {
  if (!secret || typeof token !== 'string') {
    return { ok: false, status: 403, error: 'رمز جلسة الرفع غير صالح' };
  }
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { ok: false, status: 403, error: 'رمز جلسة الرفع غير صالح' };
  }
  const [payloadPart, sigPart] = parts;
  try {
    const key = await importUploadHmacKey(secret, ['verify']);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      fromBase64Url(sigPart),
      new TextEncoder().encode(payloadPart)
    );
    if (!valid) {
      return { ok: false, status: 403, error: 'رمز جلسة الرفع غير صالح' };
    }
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(payloadPart)));
    if (!payload || !Number.isFinite(payload.exp)) {
      return { ok: false, status: 403, error: 'رمز جلسة الرفع غير صالح' };
    }
    if (payload.exp <= Math.floor(Date.now() / 1000)) {
      return { ok: false, status: 401, error: 'انتهت صلاحية جلسة الرفع، يرجى إعادة المحاولة.' };
    }
    if (!payload.userId || payload.userId !== userId) {
      return { ok: false, status: 403, error: 'رمز جلسة الرفع غير مصرح به لهذا المستخدم' };
    }
    const expectedHash = await sha256Base64Url(sessionUrl);
    if (payload.sessionUrlHash !== expectedHash) {
      return { ok: false, status: 403, error: 'رمز جلسة الرفع لا يطابق رابط الجلسة' };
    }
    const tokenProjectId = payload.projectId || null;
    const tokenTaskId = payload.taskId || null;
    if ((projectId && tokenProjectId !== projectId) || ((taskId || null) !== tokenTaskId)) {
      return { ok: false, status: 403, error: 'بيانات جلسة الرفع لا تتطابق مع المستند' };
    }
    return { ok: true, projectId: tokenProjectId, taskId: tokenTaskId };
  } catch {
    return { ok: false, status: 403, error: 'رمز جلسة الرفع غير صالح' };
  }
}

/**
 * Runs active project/task validation and upload authorization concurrently when projectId is known.
 */
async function authorizeAndVerifyUploadTarget(supabase, userId, roleId, projectId, taskId) {
  if (projectId || !taskId) {
    const [check, allowed] = await Promise.all([
      verifyActiveProjectAndTask(supabase, projectId, taskId),
      canUserUpload(supabase, userId, roleId, projectId)
    ]);
    if (check.error) return { error: check.error, status: check.status };
    if (!allowed) return { error: 'غير مصرح لك برفع مستندات لهذا المشروع', status: 403 };
    return { error: null, projectId: check.projectId };
  }

  const check = await verifyActiveProjectAndTask(supabase, null, taskId);
  if (check.error) return { error: check.error, status: check.status };
  const allowed = await canUserUpload(supabase, userId, roleId, check.projectId);
  if (!allowed) return { error: 'غير مصرح لك برفع مستندات لهذا المشروع', status: 403 };
  return { error: null, projectId: check.projectId };
}

async function verifyActiveProjectAndTask(supabase, projectId, taskId) {
  let effectiveProjectId = projectId || null;

  if (effectiveProjectId) {
    const { data: project, error: projErr } = await supabase
      .from('projects')
      .select('id')
      .eq('id', effectiveProjectId)
      .is('deleted_at', null)
      .maybeSingle();
    if (projErr) throw projErr;
    if (!project) {
      return { error: 'المشروع المحدد غير موجود أو محذوف', status: 404 };
    }
  }

  if (taskId) {
    const { data: taskRow, error: taskErr } = await supabase
      .from('tasks')
      .select('id, project_id')
      .eq('id', taskId)
      .is('deleted_at', null)
      .maybeSingle();
    if (taskErr) throw taskErr;
    if (!taskRow || (effectiveProjectId && taskRow.project_id !== effectiveProjectId)) {
      return { error: 'المهمة المحددة غير صالحة أو لا تنتمي لهذا المشروع', status: 400 };
    }
    if (!effectiveProjectId && taskRow.project_id) {
      effectiveProjectId = taskRow.project_id;
    }
  }

  return { error: null, projectId: effectiveProjectId };
}

async function insertDocumentRecord(supabase, docData) {
  const first = await supabase.from('documents').insert([docData]).select().single();
  if (!first.error) return first;
  if (docData.drive_file_id !== undefined && String(first.error.message || '').includes('drive_file_id')) {
    const { drive_file_id: _ignored, ...legacyDoc } = docData;
    return await supabase.from('documents').insert([legacyDoc]).select().single();
  }
  return first;
}

/**
 * Automatically marks prior approved versions of the same canonical drawing stem as 'superseded'
 */
export async function autoSupersedePriorVersions(supabase, projectId, docId, filename, newDocCreatedAt = null) {
  if (!supabase || !projectId || !filename) return [];
  const stem = extractCanonicalDrawingStem(filename);
  if (!stem || stem.length < 3) return [];

  const safePrefix = stem.replace(/[%_\\]/g, '\\$&');
  try {
    let query = supabase
      .from('documents')
      .select('id, original_name, created_at')
      .eq('project_id', projectId)
      .eq('status', 'approved')
      .is('deleted_at', null)
      .neq('id', docId)
      .ilike('original_name', `${safePrefix}%`);

    if (newDocCreatedAt) {
      query = query.lte('created_at', newDocCreatedAt);
    }

    const { data: candidates, error: fetchErr } = await query;
    if (fetchErr || !Array.isArray(candidates) || candidates.length === 0) return [];

    const stemLower = stem.toLowerCase();
    const matchingIds = candidates
      .filter(d => extractCanonicalDrawingStem(d.original_name).toLowerCase() === stemLower)
      .map(d => d.id);

    if (matchingIds.length === 0) return [];

    const { error: updErr } = await supabase
      .from('documents')
      .update({ status: 'superseded', superseded_by: docId, updated_at: new Date().toISOString() })
      .in('id', matchingIds)
      .eq('status', 'approved')
      .is('deleted_at', null);

    if (updErr) {
      console.warn('[Documents] Auto-supersede warning:', updErr.message);
      return [];
    }
    return matchingIds;
  } catch (err) {
    console.warn('[Documents] Auto-supersede warning:', err.message);
    return [];
  }
}

/**
 * Sends notifications to Project Manager, Discipline Leads, Reviewers, and Admins when a drawing is submitted for review
 */
async function notifyReviewersOfDocument(supabase, { docId, docName, projectId, taskId, uploaderId }) {
  if (!projectId) return;

  try {
    // 1. Get Project Details
    const { data: project } = await supabase
      .from('projects')
      .select('name_ar, name_en, code, manager_id')
      .eq('id', projectId)
      .is('deleted_at', null)
      .maybeSingle();

    if (!project) return;
    const projTitle = project.name_ar || project.name_en || project.code || 'المشروع';

    // 2. Identify Approvers / Reviewers to notify (exclude the uploader)
    const recipientIds = new Set();

    // 2a. Project Manager
    if (project.manager_id && project.manager_id !== uploaderId) {
      recipientIds.add(project.manager_id);
    }

    // 2b. Project Members with reviewer / lead / manager roles
    const { data: leadMembers } = await supabase
      .from('project_members')
      .select('user_id')
      .eq('project_id', projectId)
      .in('role_id', ['discipline_lead', 'reviewer', 'project_manager', 'portfolio_manager', 'account_permissions_manager', 'admin', 'team_lead', 'manager']);

    if (leadMembers) {
      leadMembers.forEach(m => {
        if (m.user_id && m.user_id !== uploaderId) {
          recipientIds.add(m.user_id);
        }
      });
    }

    // 2c. System Admins
    const { data: admins } = await supabase
      .from('users')
      .select('id')
      .eq('role_id', 'admin')
      .eq('status', 'active');

    if (admins) {
      admins.forEach(a => {
        if (a.id && a.id !== uploaderId) {
          recipientIds.add(a.id);
        }
      });
    }

    if (recipientIds.size === 0) return;

    // 3. Fetch uploader name cleanly
    let uploaderName = 'مهندس في الفريق';
    if (uploaderId) {
      const { data: uploader } = await supabase
        .from('users')
        .select('name, name_en')
        .eq('id', uploaderId)
        .maybeSingle();
      if (uploader && (uploader.name || uploader.name_en)) {
        uploaderName = uploader.name || uploader.name_en;
      }
    }

    // 4. Batch insert notifications via Centralized Catalog
    const notifEntries = Array.from(recipientIds).map(userId => ({
      userId,
      type: 'document_review',
      params: {
        docName,
        projectName: projTitle,
        senderName: uploaderName
      },
      projectId,
      taskId: taskId || null
    }));

    await createBatchNotifications(supabase, notifEntries);
    invalidateBootstrapCache();
  } catch (err) {
    console.warn('[Documents] Failed to notify reviewers:', err.message);
  }
}

/**
 * Broadcasts a document removal event to connected Supabase Realtime subscribers.
 */
async function broadcastDocumentDeletion(env, doc) {
  if (!env?.SUPABASE_URL || !env?.SUPABASE_SERVICE_ROLE_KEY || !doc?.id) return;
  try {
    const baseUrl = String(env.SUPABASE_URL).replace(/\/+$/, '');
    const cleanServiceKey = String(env.SUPABASE_SERVICE_ROLE_KEY).trim().replace(/^["']|["']$/g, '');
    const usePrivateChannels = Boolean(env.SUPABASE_JWT_SECRET && String(env.SUPABASE_JWT_SECRET).trim().length >= 16);
    const payload = {
      table: 'documents',
      action: 'DELETE',
      entityId: doc.id,
      projectId: doc.project_id || null,
      timestamp: Date.now()
    };
    const messages = [];
    if (usePrivateChannels) {
      if (doc.project_id) {
        messages.push({ topic: `project:${doc.project_id}`, event: 'STATE_MUTATION', private: true, payload });
        messages.push({ topic: 'admin_all', event: 'STATE_MUTATION', private: true, payload });
      } else {
        messages.push({ topic: 'org_global', event: 'STATE_MUTATION', private: true, payload });
      }
    } else {
      console.warn('[Documents] Realtime broadcast skipped: SUPABASE_JWT_SECRET is unset or too short (fail-closed).');
      return;
    }
    await fetch(`${baseUrl}/realtime/v1/api/broadcast`, {
      method: 'POST',
      headers: {
        'apikey': cleanServiceKey,
        'Authorization': `Bearer ${cleanServiceKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ messages })
    });
  } catch (err) {
    console.warn('[Documents] Drive sync realtime broadcast warning:', err?.message);
  }
}

/**
 * Authoritatively verifies that a document is missing or trashed in Google Drive,
 * then soft-deletes the orphaned DB record and notifies connected clients.
 * Never mutates the DB on transient Drive/network/rate-limit errors.
 */
export async function reconcileOrphanedDocument(supabase, env, doc, { preverifiedStatus = null } = {}) {
  if (!supabase || !env || !doc?.id) return { reconciled: false, status: 'invalid' };
  const driveFileId = extractDriveFileId(doc);
  if (!driveFileId) return { reconciled: false, status: 'no_drive_id' };

  let status = preverifiedStatus;
  if (status !== 'not_found' && status !== 'trashed') {
    const check = await getDriveFileStatus(env, driveFileId);
    status = check.status;
  }

  if (status !== 'not_found' && status !== 'trashed') {
    return { reconciled: false, status };
  }

  const now = new Date().toISOString();
  const { error } = await supabase
    .from('documents')
    .update({ deleted_at: now, updated_at: now })
    .eq('id', doc.id)
    .is('deleted_at', null);

  if (error) {
    console.warn('[Documents] Failed to reconcile orphaned document:', doc.id, error.message);
    return { reconciled: false, status: 'db_error' };
  }

  try {
    await supabase.from('audit_logs').insert([{
      user_id: null,
      action: 'drive_sync_orphan',
      entity_type: 'document',
      entity_id: doc.id,
      details: {
        name: doc.original_name,
        driveFileId,
        driveStatus: status,
        project_id: doc.project_id || null,
        task_id: doc.task_id || null
      }
    }]);
  } catch (_) {}

  invalidateBootstrapCache();
  await broadcastDocumentDeletion(env, doc);
  return { reconciled: true, status };
}

/**
 * Periodic & on-demand reconciliation: checks active Drive-backed documents in batches
 * and soft-deletes any record whose backing Google Drive file was deleted or trashed externally.
 */
export async function syncDocumentsWithDrive(supabase, env, { limit = 200, concurrency = 5 } = {}) {
  if (!supabase || !env) {
    return { ok: false, checked: 0, healthy: 0, removed: 0, errors: 0, removedIds: [] };
  }
  const { data: docs, error } = await supabase
    .from('documents')
    .select('id, original_name, project_id, task_id, disk_filename, drive_file_id')
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(Math.max(1, Math.min(500, Number(limit) || 200)));

  if (error) {
    console.warn('[Documents] Drive sync query error:', error.message);
    return { ok: false, checked: 0, healthy: 0, removed: 0, errors: 1, removedIds: [] };
  }

  const driveDocs = (docs || []).filter(d => Boolean(extractDriveFileId(d)));
  let checked = 0;
  let healthy = 0;
  let removed = 0;
  let errors = 0;
  const removedIds = [];
  const step = Math.max(1, Math.min(10, Number(concurrency) || 5));

  for (let i = 0; i < driveDocs.length; i += step) {
    const batch = driveDocs.slice(i, i + step);
    const results = await Promise.allSettled(batch.map(async (doc) => {
      const driveFileId = extractDriveFileId(doc);
      const check = await getDriveFileStatus(env, driveFileId);
      checked += 1;
      if (check.status === 'exists') {
        healthy += 1;
        return;
      }
      if (check.status === 'not_found' || check.status === 'trashed') {
        const res = await reconcileOrphanedDocument(supabase, env, doc, { preverifiedStatus: check.status });
        if (res.reconciled) {
          removed += 1;
          removedIds.push(doc.id);
        } else {
          errors += 1;
        }
        return;
      }
      errors += 1;
    }));
    for (const r of results) {
      if (r.status === 'rejected') errors += 1;
    }
  }

  return { ok: true, checked, healthy, removed, errors, removedIds };
}

const app = new Hono();

app.use('*', async (c, next) => {
  c.set('supabase', getDB(c.env));
  await next();
});

// GET /api/documents -> List documents visible to user
app.get('/', async (c) => {
  const isDemo = c.get('isDemo');
  if (isDemo) {
    const { getDemoPayload } = await import('../demo/demo.service.js');
    const demoData = getDemoPayload();
    return c.json({ documents: demoData.documents });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const isGlobalAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
  let canViewAll = isGlobalAdmin;
  if (!canViewAll && roleId) {
    const roles = await getCachedRoles(supabase);
    const userRole = (roles || []).find(r => r.id === roleId);
    canViewAll = Boolean(userRole?.id === 'portfolio_manager' || userRole?.permissions?.includes('*') || userRole?.permissions?.includes('view_all_projects'));
  }

  let visibleSet = null;
  if (!canViewAll) {
    const [memberRes, managedRes] = await Promise.all([
      supabase.from('project_members').select('project_id').eq('user_id', userId),
      supabase.from('projects').select('id').eq('manager_id', userId).is('deleted_at', null)
    ]);
    visibleSet = new Set([
      ...(memberRes.data || []).map(m => m.project_id),
      ...(managedRes.data || []).map(p => p.id)
    ].filter(Boolean));
  }

  let docs = [];
  if (canViewAll) {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });
    if (error) throw error;
    docs = data || [];
  } else {
    const visibleIds = Array.from(visibleSet || []);
    const [projDocsRes, ownStandaloneRes] = await Promise.all([
      visibleIds.length > 0
        ? supabase.from('documents').select('*').is('deleted_at', null).in('project_id', visibleIds).order('created_at', { ascending: false })
        : Promise.resolve({ data: [], error: null }),
      supabase.from('documents').select('*').is('deleted_at', null).is('project_id', null).eq('uploader_id', userId).order('created_at', { ascending: false })
    ]);
    if (projDocsRes.error) throw projDocsRes.error;
    if (ownStandaloneRes.error) throw ownStandaloneRes.error;
    const seen = new Map();
    for (const d of [...(projDocsRes.data || []), ...(ownStandaloneRes.data || [])]) {
      seen.set(d.id, d);
    }
    docs = Array.from(seen.values()).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  const isAhmad = isStealthUser(userId);
  const safeDocs = docs
    .filter(d => {
      if (String(d.id || '').startsWith('doc_demo_') || String(d.project_id || '').startsWith('prj_demo_') || String(d.uploader_id || '').startsWith('usr_demo')) {
        return false;
      }
      return true;
    })
    .map(d => maskStealthDocument(d, isAhmad));

  return c.json({ documents: toCamelCase(safeDocs) });
});

// POST /api/documents/sync-drive -> Admin on-demand reconciliation with Google Drive
app.post('/sync-drive', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  if (c.get('isDemo')) {
    return c.json({ ok: true, isDemo: true, checked: 0, healthy: 0, removed: 0, errors: 0, removedIds: [] });
  }
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const isGlobalAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
  let canSync = isGlobalAdmin;
  if (!canSync && roleId) {
    const roles = await getCachedRoles(supabase);
    const userRole = (roles || []).find(r => r.id === roleId);
    canSync = Boolean(userRole?.permissions?.includes('*') || userRole?.permissions?.includes('manage_trash'));
  }
  if (!canSync) {
    return c.json({ error: 'غير مصرح لك بتشغيل مزامنة Google Drive' }, 403);
  }

  const summary = await syncDocumentsWithDrive(supabase, c.env);
  return c.json(summary);
});

// GET /api/documents/:id -> Fetch metadata, thumbnail, or stream/download authenticated file content
app.get('/:id', async (c) => {
  const docId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(docId)) {
    return c.json({ error: 'معرف المستند غير صالح' }, 400);
  }
  const isDownload = c.req.query('download') === '1' || c.req.query('export') === 'download';
  const isStream = c.req.query('stream') === '1';
  const isThumbnail = c.req.query('thumbnail') === '1';

  const isDemo = c.get('isDemo');
  if (isDemo) {
    const { getDemoPayload } = await import('../demo/demo.service.js');
    const demoData = getDemoPayload();
    const d = (demoData.documents || []).find(x => x.id === docId) || (demoData.documents || []).find(x => x.originalName === docId);
    if (!d) return c.json({ error: 'المستند غير موجود' }, 404);
    const filename = d.originalName || `document_${docId}.pdf`;
    if (isThumbnail) {
      const ext = filename.toLowerCase().split('.').pop();
      if (WEB_IMAGE_EXTENSIONS.has(ext) || ext === 'svg') {
        c.header('Cache-Control', 'private, max-age=86400');
        c.header('Vary', 'Origin, Cookie');
        return c.redirect(`/assets/${encodeURIComponent(filename)}`, 302);
      }
      return c.json({ error: 'لا تتوفر صورة مصغرة لهذا الملف في بيئة العرض' }, 404);
    }
    if (isDownload || isStream) {
      return c.redirect(`/assets/${encodeURIComponent(filename)}`, 302);
    }
    return c.json({ ok: true, document: d });
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: doc } = await supabase.from('documents').select('*').eq('id', docId).is('deleted_at', null).maybeSingle();
  if (!doc) return c.json({ error: 'المستند غير موجود' }, 404);

  if (doc.project_id) {
    if (!(await isProjectVisible(supabase, userId, roleId, doc.project_id))) {
      return c.json({ error: 'غير مصرح لك بعرض هذا المستند' }, 403);
    }
  } else if (doc.uploader_id !== userId && roleId !== 'admin' && userId !== 'usr_ahmad') {
    return c.json({ error: 'غير مصرح لك بعرض هذا المستند' }, 403);
  }

  const isHead = c.req.method === 'HEAD';

  if (isThumbnail) {
    const rawSize = Number(c.req.query('size'));
    const thumbSize = Number.isFinite(rawSize) ? Math.max(200, Math.min(2048, Math.round(rawSize))) : 1600;
    const driveFileId = extractDriveFileId(doc);

    if (driveFileId) {
      const thumbEtag = `"thumb-${doc.id}-${driveFileId}-${thumbSize}"`;
      const rawFallbackEtag = `"thumb-${doc.id}-${driveFileId}-raw"`;
      const thumbCacheControl = 'private, max-age=86400, stale-while-revalidate=604800';
      const fallbackCacheControl = 'private, max-age=3600';
      const buildThumbHeaders = (etag, cacheControl, contentType = null) => {
        const headers = new Headers();
        if (contentType) headers.set('Content-Type', contentType);
        headers.set('X-Content-Type-Options', 'nosniff');
        headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
        headers.set('Cache-Control', cacheControl);
        headers.set('Vary', 'Origin, Cookie');
        headers.set('ETag', etag);
        return headers;
      };
      const ifNoneMatch = (c.req.header('if-none-match') || '').trim();
      const clientEtags = ifNoneMatch
        ? ifNoneMatch.split(',').map((tag) => tag.replace(/^W\//i, '').trim())
        : [];
      const matchesEtag = (expected) => clientEtags.includes('*') || clientEtags.includes(expected);

      if (matchesEtag(thumbEtag)) {
        return new Response(null, { status: 304, headers: buildThumbHeaders(thumbEtag, thumbCacheControl) });
      }

      try {
        const thumbRes = await fetchDriveThumbnail(c.env, driveFileId, thumbSize);
        if (thumbRes && thumbRes.ok) {
          const headers = buildThumbHeaders(
            thumbEtag,
            thumbCacheControl,
            thumbRes.headers.get('content-type') || 'image/jpeg'
          );
          const thumbLen = thumbRes.headers.get('content-length');
          if (thumbLen) headers.set('Content-Length', thumbLen);
          if (isHead) {
            try { await thumbRes.body?.cancel?.(); } catch (_) {}
            return new Response(null, { status: 200, headers });
          }
          return new Response(thumbRes.body, { status: 200, headers });
        }
      } catch (thumbErr) {
        console.warn('[Documents] Drive thumbnail error:', thumbErr.message);
      }

      // Fallback for newly uploaded standard web images (< 8MB) before Drive finishes generating thumbnailLink
      const ext = String(doc.original_name || '').trim().toLowerCase().split('.').pop();
      const docSize = Number(doc.size) || 0;
      if (WEB_IMAGE_EXTENSIONS.has(ext) && docSize < 8 * 1024 * 1024) {
        if (matchesEtag(rawFallbackEtag)) {
          return new Response(null, { status: 304, headers: buildThumbHeaders(rawFallbackEtag, fallbackCacheControl) });
        }
        try {
          const fallbackRange = isHead ? 'bytes=0-0' : null;
          const upstream = await streamDriveFile(c.env, driveFileId, fallbackRange);
          if (upstream && (upstream.ok || upstream.status === 206)) {
            const safeMime = inferSafeMimeType(
              doc.original_name,
              doc.mime_type,
              upstream.headers.get('content-type') || '',
              { isStream: true, isDownload: false }
            );
            const headers = buildThumbHeaders(rawFallbackEtag, fallbackCacheControl, safeMime);
            if (isHead) {
              const cr = upstream.headers.get('content-range');
              const totalMatch = cr && cr.match(/\/(\d+)$/);
              const resolvedLen = totalMatch ? totalMatch[1] : (upstream.headers.get('content-length') || (docSize > 0 ? String(docSize) : null));
              if (resolvedLen) headers.set('Content-Length', resolvedLen);
              try { await upstream.body?.cancel?.(); } catch (_) {}
              return new Response(null, { status: 200, headers });
            }
            const len = upstream.headers.get('content-length');
            if (len) headers.set('Content-Length', len);
            return new Response(upstream.body, { status: 200, headers });
          }
          if (upstream && upstream.status === 404) {
            const verify = await getDriveFileStatus(c.env, driveFileId);
            if (verify.status === 'not_found' || verify.status === 'trashed') {
              runInBackground(c, reconcileOrphanedDocument(supabase, c.env, doc, { preverifiedStatus: verify.status }));
              return c.json({
                error: 'تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً',
                code: 'DRIVE_FILE_MISSING',
                docId
              }, 410);
            }
          }
        } catch (fallbackErr) {
          console.warn('[Documents] Thumbnail stream fallback error:', fallbackErr.message);
        }
      } else {
        // For non-web images or videos where thumbnailLink failed, check if Drive file itself was deleted
        const verify = await getDriveFileStatus(c.env, driveFileId);
        if (verify.status === 'not_found' || verify.status === 'trashed') {
          runInBackground(c, reconcileOrphanedDocument(supabase, c.env, doc, { preverifiedStatus: verify.status }));
          return c.json({
            error: 'تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً',
            code: 'DRIVE_FILE_MISSING',
            docId
          }, 410);
        }
      }
    }
    return c.json({ error: 'لا تتوفر صورة مصغرة لهذا الملف' }, 404);
  }

  if (isDownload || isStream) {
    const driveFileId = extractDriveFileId(doc);
    if (driveFileId) {
      try {
        const clientRange = c.req.header('Range') || null;
        const upstreamRange = isHead ? (clientRange || 'bytes=0-0') : clientRange;
        const upstream = await streamDriveFile(c.env, driveFileId, upstreamRange);
        if (!upstream || (!upstream.ok && upstream.status !== 206)) {
          if (upstream?.status === 404) {
            const verify = await getDriveFileStatus(c.env, driveFileId);
            if (verify.status === 'not_found' || verify.status === 'trashed') {
              runInBackground(c, reconcileOrphanedDocument(supabase, c.env, doc, { preverifiedStatus: verify.status }));
              return c.json({
                error: 'تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً',
                code: 'DRIVE_FILE_MISSING',
                docId
              }, 410);
            }
            return c.json({ error: 'الملف غير موجود في التخزين السحابي' }, 404);
          }
          return c.json({ error: 'تعذر جلب الملف من التخزين السحابي' }, 502);
        }

        const safeMime = inferSafeMimeType(
          doc.original_name,
          doc.mime_type || '',
          upstream.headers.get('content-type') || '',
          { isStream, isDownload }
        );

        const forceAttachment = isDownload || safeMime === 'application/octet-stream';
        const headers = new Headers();
        headers.set('Content-Type', safeMime);
        headers.set('Content-Disposition', buildContentDisposition(forceAttachment, doc.original_name));
        headers.set('X-Content-Type-Options', 'nosniff');
        headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
        headers.set('Accept-Ranges', upstream.headers.get('accept-ranges') || 'bytes');
        headers.set('Cache-Control', 'private, max-age=300');
        headers.set('Vary', 'Origin, Cookie');

        if (isHead) {
          const contentRange = upstream.headers.get('content-range');
          if (!clientRange && upstream.status === 206 && contentRange) {
            const totalMatch = contentRange.match(/\/(\d+)$/);
            const totalLen = totalMatch ? totalMatch[1] : (doc.size ? String(doc.size) : null);
            if (totalLen) headers.set('Content-Length', totalLen);
            try { await upstream.body?.cancel?.(); } catch (_) {}
            return new Response(null, { status: 200, headers });
          }
          const contentLength = upstream.headers.get('content-length') || (doc.size ? String(doc.size) : null);
          if (contentLength) headers.set('Content-Length', contentLength);
          if (contentRange && upstream.status === 206) headers.set('Content-Range', contentRange);
          try { await upstream.body?.cancel?.(); } catch (_) {}
          return new Response(null, { status: upstream.status, headers });
        }

        const contentLength = upstream.headers.get('content-length');
        if (contentLength) headers.set('Content-Length', contentLength);
        const contentRange = upstream.headers.get('content-range');
        if (contentRange && upstream.status === 206) headers.set('Content-Range', contentRange);

        return new Response(upstream.body, {
          status: upstream.status,
          headers
        });
      } catch (streamErr) {
        console.error('[Documents] Drive stream error:', streamErr.message);
        return c.json({ error: 'فشل بث الملف من التخزين السحابي' }, 502);
      }
    }

    if (doc.disk_filename && doc.disk_filename.startsWith('http')) {
      const urlCheck = validateSafeExternalUrl(doc.disk_filename);
      if (urlCheck.ok) {
        return c.redirect(doc.disk_filename, 302);
      }
    }
  }
  return c.json({ ok: true, document: toCamelCase(maskStealthDocument(doc, isStealthUser(c.get('userId')))) });
});

// POST /api/documents/session -> Create Direct Resumable Upload Session for Google Drive
app.post('/session', uploadRateLimiter(), async (c) => {
  const isDemo = c.get('isDemo');
  const body = await c.req.json().catch(() => ({}));
  const { compiledName, originalName, mimeType, projectId, taskId, size } = body;
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');

  if (projectId && !/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (taskId && !/^[a-zA-Z0-9_-]{4,50}$/.test(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  const MAX_PROD_UPLOAD_SIZE = 10 * 1024 * 1024 * 1024; // 10GB for production (CAD, BIM models, 3D point-clouds)
  const MAX_DEMO_UPLOAD_SIZE = 10 * 1024 * 1024;  // 10MB strictly for demo account
  const maxSize = isDemo ? MAX_DEMO_UPLOAD_SIZE : MAX_PROD_UPLOAD_SIZE;

  if (size && Number(size) > maxSize) {
    const limitLabel = isDemo ? '10MB (بيئة العرض التجريبية)' : '10GB';
    return c.json({ error: `حجم الملف يتجاوز الحد الأقصى المسموح به (${limitLabel}).` }, 413);
  }

  if (isDangerousFile(compiledName, mimeType) || (originalName && isDangerousFile(originalName, mimeType))) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  if (isDemo) {
    return c.json({
      sessionUrl: 'https://demo-mock-upload.darc-design.bond/upload',
      folderId: 'fld_demo_mock',
      isDemo: true
    });
  }

  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const authTarget = await authorizeAndVerifyUploadTarget(supabase, userId, roleId, projectId, taskId);
  if (authTarget.error) return c.json({ error: authTarget.error }, authTarget.status);
  const resolvedProjectId = authTarget.projectId;

  const rawOrigin = c.req.header('origin');
  const safeOrigin = (rawOrigin && isAllowedOrigin(rawOrigin))
    ? rawOrigin
    : 'https://api.darc-design.bond';

  try {
    const targetFolderId = await resolveTargetFolder(c.env, supabase, { projectId: resolvedProjectId, taskId });

    const sessionUrl = await createResumableSession(
      c.env,
      sanitizeString(String(compiledName || 'document')).slice(0, 255) || 'document',
      mimeType || 'application/octet-stream',
      safeOrigin,
      size,
      targetFolderId
    );
    const uploadToken = await signUploadSessionToken(c.env?.JWT_SECRET, {
      userId,
      projectId: resolvedProjectId,
      taskId,
      sessionUrl
    });
    return c.json({
      sessionUrl,
      folderId: targetFolderId,
      ...(uploadToken ? { uploadToken } : {})
    });
  } catch (error) {
    console.error('[Session Create Error]', error.message);
    return c.json({ error: 'فشل بدء جلسة الرفع، يرجى إعادة المحاولة لاحقاً.' }, 500);
  }
});

// POST /api/documents/finalize -> Finalize Google Drive permissions and save metadata
app.post('/finalize', async (c) => {
  const isDemo = c.get('isDemo');
  const body = await c.req.json().catch(() => ({}));
  const { driveFileId, projectId, taskId, compiledName, originalName, mimeType, size } = body;
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');

  if (projectId && !/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (taskId && !/^[a-zA-Z0-9_-]{4,50}$/.test(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }
  if (isDangerousFile(compiledName, mimeType) || (originalName && isDangerousFile(originalName, mimeType))) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  if (isDemo) {
    if (size && Number(size) > 10 * 1024 * 1024) {
      return c.json({ error: 'حجم الملف يتجاوز الحد الأقصى المسموح به (10MB في بيئة العرض).' }, 413);
    }
    const demoDoc = addDemoDocument({
      projectId,
      taskId,
      compiledName,
      mimeType,
      size,
      status: body.status
    }, { userId, roleId });
    return c.json({
      ok: true,
      isDemo: true,
      document: demoDoc
    });
  }

  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  if (!driveFileId || typeof driveFileId !== 'string' || !/^[a-zA-Z0-9_-]{10,128}$/.test(driveFileId)) {
    return c.json({ error: 'معرف ملف Google Drive غير صالح' }, 400);
  }

  const authTarget = await authorizeAndVerifyUploadTarget(supabase, userId, roleId, projectId, taskId);
  if (authTarget.error) return c.json({ error: authTarget.error }, authTarget.status);
  const resolvedProjectId = authTarget.projectId;

  // Idempotent drive_file_id deduplication (prevents double inserts when /chunk + /finalize both run)
  let existingByDrive = null;
  const dedupeRes = await supabase
    .from('documents')
    .select('*')
    .eq('drive_file_id', driveFileId)
    .is('deleted_at', null)
    .maybeSingle();
  if (!dedupeRes.error) {
    existingByDrive = dedupeRes.data;
  } else {
    const legacyDedupe = await supabase
      .from('documents')
      .select('*')
      .ilike('disk_filename', `%${driveFileId}%`)
      .is('deleted_at', null)
      .maybeSingle();
    existingByDrive = legacyDedupe.data || null;
  }
  if (existingByDrive) {
    // S6: Never return or adopt another user's/project's existing Drive file
    const visibleExisting = existingByDrive.project_id
      ? await isProjectVisible(supabase, userId, roleId, existingByDrive.project_id)
      : true;
    const isOwnerOrAdmin = existingByDrive.uploader_id === userId || roleId === 'admin' || userId === 'usr_ahmad';
    if (!visibleExisting || !isOwnerOrAdmin) {
      return c.json({ error: 'تعارض: هذا الملف مرتبط مسبقاً بمستند آخر ولا تملك صلاحية تعديله.' }, 409);
    }
    return c.json({ ok: true, idempotent: true, document: toCamelCase(existingByDrive) }, 200);
  }

  // S6: Require verified Drive location (exists, not trashed, parent matches project/root folder) AND
  // a valid server-issued upload session token bound to { userId, sessionUrl, projectId, taskId }
  // for ALL callers including admins (no bypass).
  const uploadToken = c.req.header('x-upload-token') || body.uploadToken || '';
  let hasVerifiedUploadToken = false;
  if (uploadToken && c.env?.JWT_SECRET) {
    const tokenCheck = await verifyUploadSessionToken(c.env.JWT_SECRET, uploadToken, {
      userId,
      sessionUrl: body.sessionUrl || '',
      projectId: resolvedProjectId,
      taskId: taskId || null
    });
    if (tokenCheck.ok) {
      hasVerifiedUploadToken = true;
    }
  }
  if (c.env?.JWT_SECRET && !hasVerifiedUploadToken) {
    return c.json({ error: 'تعذر التحقق من ملكية جلسة الرفع لهذا الملف (مطلوب رمز رفع صالح مرتبط بالجلسة).' }, 403);
  }
  const [driveStatus, expectedFolderId] = await Promise.all([
    getDriveFileStatus(c.env, driveFileId).catch(() => null),
    resolveTargetFolder(c.env, supabase, { projectId: resolvedProjectId, taskId }).catch(() => null)
  ]);
  const rootFolderId = String(c.env?.GDRIVE_ROOT_FOLDER_ID || '').split('?')[0].trim();
  const parents = Array.isArray(driveStatus?.meta?.parents) ? driveStatus.meta.parents : [];
  const fileExists = driveStatus?.status === 'exists' && !driveStatus.trashed;
  const parentMatches = expectedFolderId
    ? parents.includes(expectedFolderId)
    : Boolean(rootFolderId && parents.includes(rootFolderId));
  if (!fileExists || !parentMatches) {
    return c.json({ error: 'تعذر التحقق من ملكية جلسة الرفع لهذا الملف أو موقعه داخل مجلد المشروع.' }, 403);
  }

  try {
    let finalStatus = ['draft', 'review', 'approved'].includes(body.status) ? body.status : 'draft';
    const [authorizedApprove, driveResult] = await Promise.all([
      finalStatus === 'approved' ? canUserApprove(supabase, userId, roleId, resolvedProjectId) : Promise.resolve(true),
      finalizeGoogleDrivePermissions(c.env, driveFileId)
    ]);
    if (finalStatus === 'approved' && !authorizedApprove) {
      finalStatus = 'review';
    }
    const docId = generateSecureId('doc_');
    const verifiedSize = driveResult.size || size || 0;
    const cleanName = sanitizeString(String(compiledName || 'document')).slice(0, 255) || 'document';
    const webLink = driveResult.webViewLink || `https://drive.google.com/file/d/${driveFileId}/view`;

    const docData = {
      id: docId,
      project_id: resolvedProjectId,
      task_id: taskId || null,
      uploader_id: userId,
      original_name: cleanName,
      disk_filename: webLink,
      drive_file_id: driveFileId,
      mime_type: mimeType || 'application/octet-stream',
      size: verifiedSize,
      status: finalStatus
    };

    const { data, error } = await insertDocumentRecord(supabase, docData);
    if (error) {
      await deleteFromGoogleDrive(c.env, driveFileId).catch(() => {});
      throw error;
    }

    let supersededIds = [];
    if (finalStatus === 'approved' && resolvedProjectId) {
      supersededIds = await autoSupersedePriorVersions(supabase, resolvedProjectId, docId, docData.original_name, data.created_at);
    } else if (finalStatus === 'review' && resolvedProjectId) {
      runInBackground(c, notifyReviewersOfDocument(supabase, {
        docId,
        docName: docData.original_name,
        projectId: resolvedProjectId,
        taskId,
        uploaderId: userId
      }));
    }

    runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
      user_id: userId,
      action: 'create',
      entity_type: 'document',
      entity_id: docId,
      details: {
        name: docData.original_name,
        link: webLink,
        driveFileId,
        size: verifiedSize,
        md5: driveResult.md5Checksum || null,
        status: finalStatus
      }
    }])));

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'documents',
      action: 'INSERT',
      record: { ...toCamelCase(data), ...(supersededIds.length > 0 ? { supersededIds } : {}) }
    });
    return c.json({ ok: true, document: maskStealthDocument(toCamelCase(data), isStealthUser(userId)), supersededIds });
  } catch (err) {
    console.error('[Documents] Finalize Error:', err);
    return c.json({ error: 'فشل حفظ بيانات الملف، يرجى المحاولة لاحقاً.' }, 500);
  }
});

// PUT /api/documents/chunk -> Upload a Chunk and on finish save to DB
app.put('/chunk', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  // Parse metadata early so demo and production both validate meta cleanly
  const rawMeta = c.req.header('x-doc-meta') || '{}';
  let docMeta = {};
  try {
    let decoded = rawMeta;
    try {
      if (rawMeta.includes('%')) decoded = decodeURIComponent(rawMeta);
    } catch (_) {}
    docMeta = JSON.parse(decoded);
  } catch (_) {
    try { docMeta = JSON.parse(rawMeta); } catch (_) { docMeta = {}; }
  }
  if (!docMeta || typeof docMeta !== 'object' || Array.isArray(docMeta)) {
    docMeta = {};
  }
  delete docMeta.__proto__;
  delete docMeta.constructor;
  delete docMeta.prototype;

  const rawContentRange = c.req.header('content-range');
  let contentRange = null;
  if (rawContentRange) {
    const cleanRange = String(rawContentRange).trim();
    if (!/^bytes\s+([0-9]+-[0-9]+|\*)\/([0-9]+|\*)$/i.test(cleanRange)) {
      return c.json({ error: 'صيغة Content-Range غير صالحة' }, 400);
    }
    contentRange = cleanRange;
  }

  if (c.get('isDemo')) {
    if (docMeta.compiledName && isDangerousFile(docMeta.compiledName, docMeta.mimeType)) {
      return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
    }
    if (docMeta.originalName && isDangerousFile(docMeta.originalName, docMeta.mimeType)) {
      return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
    }
    if (docMeta.size && Number(docMeta.size) > 10 * 1024 * 1024) {
      return c.json({ error: 'حجم الملف يتجاوز الحد الأقصى المسموح به (10MB في بيئة العرض).' }, 413);
    }
    if (contentRange) {
      const m = contentRange.match(/^bytes\s+\d+-(\d+)\/(\d+)$/i);
      if (m && Number(m[1]) + 1 < Number(m[2])) {
        return c.text('Incomplete', 308, { Range: `bytes=0-${m[1]}` });
      }
    }
    const demoDoc = addDemoDocument({
      projectId: docMeta.projectId,
      taskId: docMeta.taskId,
      compiledName: docMeta.compiledName,
      mimeType: docMeta.mimeType,
      size: docMeta.size,
      status: docMeta.status
    }, { userId, roleId });
    return c.json({ ok: true, isDemo: true, document: demoDoc });
  }

  const sessionUrl = c.req.header('x-session-url');
  if (!sessionUrl) return c.json({ error: 'Missing x-session-url' }, 400);

  // Security check: Prevent Server-Side Request Forgery (SSRF - CWE-918)
  try {
    const parsed = new URL(sessionUrl);
    if (
      parsed.protocol !== 'https:' ||
      parsed.hostname !== 'www.googleapis.com' ||
      !parsed.pathname.startsWith('/upload/drive/') ||
      parsed.username ||
      parsed.password ||
      parsed.port
    ) {
      return c.json({ error: 'Invalid session URL' }, 403);
    }
  } catch {
    return c.json({ error: 'Invalid session URL' }, 400);
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const projectId = (typeof docMeta.projectId === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(docMeta.projectId)) ? docMeta.projectId : null;
  if (docMeta.projectId && !projectId) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  const taskId = (typeof docMeta.taskId === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(docMeta.taskId)) ? docMeta.taskId : null;
  if (docMeta.taskId && !taskId) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  if ((docMeta.compiledName && isDangerousFile(docMeta.compiledName, docMeta.mimeType)) ||
      (docMeta.originalName && isDangerousFile(docMeta.originalName, docMeta.mimeType))) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  let resolvedProjectId = null;
  const uploadTokenHeader = c.req.header('x-upload-token');
  if (c.env?.JWT_SECRET && !uploadTokenHeader) {
    return c.json({ error: 'رمز جلسة الرفع مفقود أو غير مصرح به.' }, 403);
  }
  if (uploadTokenHeader) {
    const tokenCheck = await verifyUploadSessionToken(c.env?.JWT_SECRET, uploadTokenHeader, {
      userId,
      sessionUrl,
      projectId,
      taskId
    });
    if (!tokenCheck.ok) {
      return c.json({ error: tokenCheck.error }, tokenCheck.status);
    }
    // Finding #5: Always re-verify current project membership and upload permission on every chunk
    const authTarget = await authorizeAndVerifyUploadTarget(supabase, userId, roleId, tokenCheck.projectId, taskId);
    if (authTarget.error) return c.json({ error: authTarget.error }, authTarget.status);
    resolvedProjectId = authTarget.projectId;
  } else {
    const authTarget = await authorizeAndVerifyUploadTarget(supabase, userId, roleId, projectId, taskId);
    if (authTarget.error) return c.json({ error: authTarget.error }, authTarget.status);
    resolvedProjectId = authTarget.projectId;
  }

  const MAX_CHUNK_BYTES = 32 * 1024 * 1024;
  const rawContentLen = c.req.header('content-length');
  const parsedContentLen = rawContentLen !== undefined ? parseInt(rawContentLen, 10) : NaN;
  if (Number.isFinite(parsedContentLen) && parsedContentLen > MAX_CHUNK_BYTES) {
    return c.json({ error: 'حجم الجزء يتجاوز الحد الأقصى المسموح به (32MB).' }, 413);
  }
  if (Number.isFinite(parsedContentLen) && parsedContentLen < 0) {
    return c.json({ error: 'قيمة Content-Length غير صالحة.' }, 400);
  }

  let rangeBytes = null;
  if (contentRange) {
    const rangeMatch = contentRange.match(/^bytes\s+([0-9]+)-([0-9]+)\/(?:[0-9]+|\*)$/i);
    if (rangeMatch) {
      const startByte = Number(rangeMatch[1]);
      const endByte = Number(rangeMatch[2]);
      if (endByte < startByte) {
        return c.json({ error: 'صيغة Content-Range غير صالحة' }, 400);
      }
      rangeBytes = endByte - startByte + 1;
      if (rangeBytes > MAX_CHUNK_BYTES) {
        return c.json({ error: 'حجم الجزء يتجاوز الحد الأقصى المسموح به (32MB).' }, 413);
      }
    }
  }

  // Buffer chunk 0 (bytes 0-... or unranged upload) for AV scan; stream intermediate chunks straight to Drive.
  const isIntermediateStream = Boolean(
    contentRange &&
    /^bytes\s+[1-9][0-9]*-/i.test(contentRange) &&
    c.req.raw?.body
  );

  let driveFetchInit;
  if (isIntermediateStream) {
    const streamLen = (Number.isFinite(parsedContentLen) && parsedContentLen >= 0)
      ? parsedContentLen
      : rangeBytes;
    const headers = { 'Content-Range': contentRange };
    if (Number.isFinite(streamLen) && streamLen >= 0) {
      headers['Content-Length'] = String(streamLen);
    }
    driveFetchInit = {
      method: 'PUT',
      headers,
      body: c.req.raw.body,
      duplex: 'half'
    };
  } else {
    const chunk = await c.req.arrayBuffer();
    if (chunk.byteLength > MAX_CHUNK_BYTES) {
      return c.json({ error: 'حجم الجزء يتجاوز الحد الأقصى المسموح به (32MB).' }, 413);
    }

    const avScan = inspectFileBuffer(chunk);
    if (avScan.isMalware) {
      return c.json({ error: avScan.reason, code: 'MALWARE_DETECTED' }, 400);
    }

    driveFetchInit = {
      method: 'PUT',
      headers: {
        'Content-Length': chunk.byteLength.toString(),
        ...(contentRange ? { 'Content-Range': contentRange } : {})
      },
      body: chunk
    };
  }

  const res = await fetch(sessionUrl, driveFetchInit);

  if (res.status === 308) {
    const rangeHeader = res.headers.get('Range');
    const respHeaders = rangeHeader ? { 'Range': rangeHeader } : {};
    return c.text('Incomplete', 308, respHeaders);
  }

  if (res.ok) {
    const driveData = await res.json().catch(() => null);
    if (!driveData || !driveData.id) {
      console.error('[Documents] Chunk finalize returned malformed Drive response');
      return c.json({ error: 'استجابة غير صالحة من التخزين السحابي عند إنهاء الرفع.' }, 502);
    }
    let createdDriveId = driveData.id;

    try {
      const fileName = sanitizeString(String(docMeta.compiledName || driveData.name || 'document')).slice(0, 255) || 'document';
      if (isDangerousFile(fileName, docMeta.mimeType)) {
        if (createdDriveId) await deleteFromGoogleDrive(c.env, createdDriveId).catch(() => {});
        return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
      }

      let finalStatus = ['draft', 'review', 'approved'].includes(docMeta.status) ? docMeta.status : 'draft';
      if (finalStatus === 'approved') {
        const authorized = await canUserApprove(supabase, userId, roleId, resolvedProjectId);
        if (!authorized) {
          finalStatus = 'review';
        }
      }

      const driveResult = (driveData?.id && driveData?.webViewLink)
        ? {
            id: driveData.id,
            webViewLink: driveData.webViewLink,
            webContentLink: driveData.webContentLink || null,
            size: driveData.size ? Number(driveData.size) : null,
            md5Checksum: driveData.md5Checksum || null
          }
        : await finalizeGoogleDrivePermissions(c.env, driveData.id);
      const docId = generateSecureId('doc_');
      const verifiedSize = driveResult.size || docMeta.size || driveData.size || 0;
      const webLink = driveResult.webViewLink || `https://drive.google.com/file/d/${driveData.id}/view`;

      const docData = {
        id: docId,
        project_id: resolvedProjectId,
        task_id: taskId,
        uploader_id: userId,
        original_name: fileName,
        disk_filename: webLink,
        drive_file_id: driveData.id,
        mime_type: docMeta.mimeType || 'application/octet-stream',
        size: verifiedSize,
        status: finalStatus
      };

      const { data, error } = await insertDocumentRecord(supabase, docData);
      if (error) {
        if (createdDriveId) await deleteFromGoogleDrive(c.env, createdDriveId).catch(() => {});
        throw error;
      }
      createdDriveId = null;

      let supersededIds = [];
      if (finalStatus === 'approved' && resolvedProjectId) {
        supersededIds = await autoSupersedePriorVersions(supabase, resolvedProjectId, docId, fileName, data.created_at);
      } else if (finalStatus === 'review' && resolvedProjectId) {
        runInBackground(c, notifyReviewersOfDocument(supabase, {
          docId,
          docName: docData.original_name,
          projectId: resolvedProjectId,
          taskId: docData.task_id,
          uploaderId: userId
        }));
      }

      runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
        user_id: userId,
        action: 'create',
        entity_type: 'document',
        entity_id: docId,
        details: {
          name: docData.original_name,
          link: webLink,
          driveFileId: driveData.id,
          size: verifiedSize,
          md5: driveResult.md5Checksum || null,
          status: finalStatus
        }
      }])));

      invalidateBootstrapCache();
      c.set('mutationDelta', {
        table: 'documents',
        action: 'INSERT',
        record: { ...toCamelCase(data), ...(supersededIds.length > 0 ? { supersededIds } : {}) }
      });
      return c.json({ ok: true, document: maskStealthDocument(toCamelCase(data), isStealthUser(userId)), supersededIds });
    } catch (err) {
      if (createdDriveId) {
        await deleteFromGoogleDrive(c.env, createdDriveId).catch(() => {});
      }
      console.error('[Documents] Finalize Error:', err);
      return c.json({ error: 'فشل حفظ بيانات الملف' }, 500);
    }
  }

  const errData = await res.text().catch(() => '');
  console.error('Chunk Error:', res.status, errData);
  const mappedStatus = res.status === 404 || res.status === 410 ? 410 : (res.status === 429 ? 429 : 502);
  return c.json({ error: 'فشل رفع الجزء إلى التخزين السحابي. يرجى إعادة المحاولة.' }, mappedStatus);
});

// POST /api/documents -> Upload file to GDrive with Smart Naming (Legacy Fallback)
app.post('/', uploadRateLimiter(), async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');

  let body;
  try {
    body = await c.req.parseBody();
  } catch {
    return c.json({ error: 'تعذر قراءة بيانات الملف المرفق.' }, 400);
  }
  const file = body['file'];
  const projectId = typeof body['projectId'] === 'string' && body['projectId'].trim() ? body['projectId'].trim() : null;
  const taskId = typeof body['taskId'] === 'string' && body['taskId'].trim() ? body['taskId'].trim() : null;
  const rawCompiledName = body['compiledName'] ? String(body['compiledName']) : (file?.name || 'document');
  const compiledName = sanitizeString(rawCompiledName).slice(0, 255) || 'document';

  if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') {
    return c.json({ error: 'لم يتم إرفاق ملف صالح' }, 400);
  }
  if (projectId && !/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (taskId && !/^[a-zA-Z0-9_-]{4,50}$/.test(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }

  const isDemo = c.get('isDemo');
  const maxMultipartSize = isDemo ? 10 * 1024 * 1024 : 25 * 1024 * 1024;
  if (file.size > maxMultipartSize) {
    const limitLabel = isDemo ? '10MB (بيئة العرض التجريبية)' : '25MB (للرفع المباشر - يرجى استخدام الرفع المقسم)';
    return c.json({ error: `حجم الملف يتجاوز الحد الأقصى (${limitLabel}).` }, 413);
  }

  if (isDangerousFile(compiledName, file?.type) || (file?.name && isDangerousFile(file.name, file?.type))) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  if (isDemo) {
    const demoDoc = addDemoDocument({
      projectId,
      taskId,
      originalName: compiledName,
      mimeType: file?.type,
      size: file?.size,
      status: body.status
    }, { userId, roleId });
    return c.json({
      ok: true,
      isDemo: true,
      document: demoDoc
    });
  }

  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const authTarget = await authorizeAndVerifyUploadTarget(supabase, userId, roleId, projectId, taskId);
  if (authTarget.error) return c.json({ error: authTarget.error }, authTarget.status);
  const resolvedProjectId = authTarget.projectId;

  let createdDriveId = null;
  try {
    const arrayBuffer = await file.arrayBuffer();
    const avScan = inspectFileBuffer(arrayBuffer);
    if (avScan.isMalware) {
      return c.json({ error: avScan.reason, code: 'MALWARE_DETECTED' }, 400);
    }

    let finalStatus = ['draft', 'review', 'approved'].includes(body.status) ? body.status : 'draft';
    const [authorizedApprove, targetFolderId] = await Promise.all([
      finalStatus === 'approved' ? canUserApprove(supabase, userId, roleId, resolvedProjectId) : Promise.resolve(true),
      resolveTargetFolder(c.env, supabase, { projectId: resolvedProjectId, taskId })
    ]);
    if (finalStatus === 'approved' && !authorizedApprove) {
      finalStatus = 'review';
    }

    const driveResult = await uploadToGoogleDrive(c.env, arrayBuffer, compiledName, file.type, targetFolderId);
    createdDriveId = driveResult.id || null;

    const docId = generateSecureId('doc_');
    const webLink = driveResult.webViewLink || (createdDriveId ? `https://drive.google.com/file/d/${createdDriveId}/view` : compiledName);
    const docData = {
      id: docId,
      project_id: resolvedProjectId,
      task_id: taskId,
      uploader_id: userId,
      original_name: compiledName,
      disk_filename: webLink,
      drive_file_id: createdDriveId,
      mime_type: file.type,
      size: file.size,
      status: finalStatus
    };

    const { data, error } = await insertDocumentRecord(supabase, docData);
    if (error) {
      if (createdDriveId) await deleteFromGoogleDrive(c.env, createdDriveId).catch(() => {});
      throw error;
    }
    createdDriveId = null;

    let supersededIds = [];
    if (finalStatus === 'approved' && resolvedProjectId) {
      supersededIds = await autoSupersedePriorVersions(supabase, resolvedProjectId, docId, compiledName, data.created_at);
    } else if (finalStatus === 'review' && resolvedProjectId) {
      runInBackground(c, notifyReviewersOfDocument(supabase, {
        docId,
        docName: compiledName,
        projectId: resolvedProjectId,
        taskId,
        uploaderId: userId
      }));
    }

    runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
      user_id: userId,
      action: 'create',
      entity_type: 'document',
      entity_id: docId,
      details: { name: compiledName, link: webLink, driveFileId: docData.drive_file_id, status: finalStatus }
    }])));

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'documents',
      action: 'INSERT',
      record: { ...toCamelCase(data), ...(supersededIds.length > 0 ? { supersededIds } : {}) }
    });
    return c.json({ ok: true, document: toCamelCase(data), supersededIds }, 201);
  } catch (error) {
    if (createdDriveId) {
      await deleteFromGoogleDrive(c.env, createdDriveId).catch(() => {});
    }
    console.error('[Documents] Upload Error:', error);
    return c.json({ error: 'فشل رفع الملف، يرجى إعادة المحاولة لاحقاً.' }, 500);
  }
});

// PATCH /api/documents/:id -> Update Document Name or Status
app.patch('/:id', async (c) => {
  const docId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(docId)) {
    return c.json({ error: 'معرف المستند غير صالح' }, 400);
  }
  const body = await c.req.json().catch(() => ({}));

  if (body.originalName !== undefined) {
    if (typeof body.originalName !== 'string' || !body.originalName.trim() || body.originalName.length > 255) {
      return c.json({ error: 'اسم المستند غير صالح' }, 400);
    }
    if (isDangerousFile(body.originalName.trim())) {
      return c.json({ error: 'صيغة الملف غير مسموح برفعها أو تسميتها لأسباب أمنية.' }, 400);
    }
  }
  if (body.status !== undefined && !VALID_DOC_STATUSES.includes(body.status)) {
    return c.json({ error: 'حالة المستند غير صالحة' }, 400);
  }

  const userId = c.get('userId');
  const roleId = c.get('roleId');

  if (c.get('isDemo')) {
    const res = updateDemoDocumentStrict(docId, {
      ...(body.originalName !== undefined ? { originalName: body.originalName } : {}),
      ...(body.status !== undefined ? { status: body.status } : {}),
      ...(body.supersededBy !== undefined ? { supersededBy: body.supersededBy } : {})
    }, { userId, roleId });
    if (res.error) return c.json({ error: res.error }, res.status || 400);
    return c.json({ ok: true, isDemo: true, document: res.document, supersededIds: res.supersededIds || [] });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: doc } = await supabase
    .from('documents')
    .select('id, project_id, task_id, uploader_id, original_name, status, superseded_by, created_at')
    .eq('id', docId)
    .is('deleted_at', null)
    .maybeSingle();
  if (!doc) return c.json({ error: 'المستند غير موجود' }, 404);

  const isVisible = doc.project_id
    ? await isProjectVisible(supabase, userId, roleId, doc.project_id)
    : (doc.uploader_id === userId || roleId === 'admin' || userId === 'usr_ahmad');
  if (!isVisible) {
    return c.json({ error: 'غير مصرح لك بتعديل هذا الملف' }, 403);
  }

  const isApprover = await canUserApprove(supabase, userId, roleId, doc.project_id);

  // Lock mutations/renames/downgrades of already-approved drawings to approvers/admins
  if (doc.status === 'approved' && !isApprover) {
    return c.json({ error: 'غير مصرح لك بتعديل أو تغيير حالة مستند معتمد' }, 403);
  }

  const canModifyDoc = isApprover ||
    doc.uploader_id === userId ||
    (await hasPermission(supabase, userId, roleId, 'edit_tasks', doc.project_id)) ||
    (await hasPermission(supabase, userId, roleId, 'review_tasks', doc.project_id));
  if (!canModifyDoc) {
    return c.json({ error: 'غير مصرح لك بتعديل هذا الملف' }, 403);
  }

  const updates = {};
  if (body.originalName !== undefined) {
    const cleanName = sanitizeString(body.originalName).slice(0, 255);
    if (!cleanName) return c.json({ error: 'اسم المستند غير صالح' }, 400);
    updates.original_name = cleanName;
  }

  if (body.status !== undefined) {
    if (body.status === 'approved' && !isApprover) {
      return c.json({ error: 'غير مصرح لك باعتماد هذا المخطط (صلاحية مدير أو مراجع/معتمد فقط)' }, 403);
    }
    if (body.status === 'superseded') {
      const targetSup = body.supersededBy || body.superseded_by || doc.superseded_by;
      if (!targetSup || typeof targetSup !== 'string' || targetSup === docId || !/^[a-zA-Z0-9_-]{4,50}$/.test(targetSup)) {
        return c.json({ error: 'لا يمكن تعيين الحالة إلى مستبدل دون تحديد معرف المستند البديل' }, 400);
      }
      const { data: repDoc } = await supabase
        .from('documents')
        .select('id, project_id')
        .eq('id', targetSup)
        .is('deleted_at', null)
        .maybeSingle();
      if (!repDoc || (doc.project_id && repDoc.project_id !== doc.project_id)) {
        return c.json({ error: 'المستند البديل غير صالح أو لا ينتمي لنفس المشروع' }, 400);
      }
      updates.superseded_by = targetSup;
    }
    updates.status = body.status;
  }
  updates.updated_at = new Date().toISOString();

  const { data, error } = await supabase.from('documents').update(updates).eq('id', docId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!data) return c.json({ error: 'المستند غير موجود' }, 404);

  let supersededIds = [];
  if (data.status === 'approved' && doc.project_id) {
    supersededIds = await autoSupersedePriorVersions(supabase, doc.project_id, docId, updates.original_name || doc.original_name, doc.created_at);
    if (body.status === 'approved' && doc.uploader_id && doc.uploader_id !== userId) {
      runInBackground(c, createNotification(supabase, {
        userId: doc.uploader_id,
        type: 'document_approved',
        params: {
          docName: updates.original_name || doc.original_name
        },
        projectId: doc.project_id,
        taskId: doc.task_id
      }));
    }

    if (body.status === 'approved') {
      runInBackground(c, import('../whatsapp/whatsapp.service.js').then(async ({ getWhatsAppConfig, sendWhatsAppAlert }) => {
        const waConfig = await getWhatsAppConfig(supabase);
        if (waConfig.enabled && waConfig.notifyOnApproval) {
          const { data: proj } = await supabase.from('projects').select('name_ar, name_en').eq('id', doc.project_id).maybeSingle();
          const { data: approver } = await supabase.from('users').select('name, name_en').eq('id', userId).maybeSingle();
          await sendWhatsAppAlert(waConfig, 'document_approved', {
            docName: updates.original_name || doc.original_name,
            projectName: proj?.name_ar || proj?.name_en || 'مشروع هندسي',
            version: 'معتمد',
            approvedBy: approver?.name || approver?.name_en || 'المشرف الهندسي'
          }, supabase).catch(() => {});
        }
      }));
    }
  } else if (body.status === 'review' && doc.status !== 'review' && doc.project_id) {
    runInBackground(c, notifyReviewersOfDocument(supabase, {
      docId,
      docName: updates.original_name || doc.original_name,
      projectId: doc.project_id,
      taskId: doc.task_id,
      uploaderId: userId
    }));
  }

  runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
    user_id: userId,
    action: 'update',
    entity_type: 'document',
    entity_id: docId,
    details: {
      name: updates.original_name || doc.original_name,
      oldStatus: doc.status,
      newStatus: data.status,
      ...(supersededIds.length > 0 ? { supersededIds } : {})
    }
  }])));

  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'documents',
    action: 'UPDATE',
    record: { ...toCamelCase(data), ...(supersededIds.length > 0 ? { supersededIds } : {}) }
  });
  return c.json({ ok: true, document: maskStealthDocument(toCamelCase(data), isStealthUser(userId)), supersededIds });
});

// DELETE /api/documents/:id -> Soft delete to Trash (retained for 30 days)
app.delete('/:id', async (c) => {
  const docId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(docId)) {
    return c.json({ error: 'معرف المستند غير صالح' }, 400);
  }
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  if (c.get('isDemo')) {
    const res = deleteDemoDocument(docId, { userId, roleId, detailed: true });
    if (!res.ok) return c.json({ error: res.error }, res.status || 404);
    return c.json({ ok: true, isDemo: true, message: 'تم نقل المستند إلى سلة المهملات بنجاح.' });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const { data: doc } = await supabase.from('documents').select('*').eq('id', docId).is('deleted_at', null).maybeSingle();
  if (!doc) return c.json({ error: 'المستند غير موجود أو محذوف مسبقاً' }, 404);

  const isVisible = doc.project_id
    ? await isProjectVisible(supabase, userId, roleId, doc.project_id)
    : (doc.uploader_id === userId || roleId === 'admin' || userId === 'usr_ahmad');

  let canDelete = false;
  if (roleId === 'admin' || userId === 'usr_ahmad') {
    canDelete = true;
  } else if (isVisible) {
    const [isApprover, hasDelPerm, hasEditPerm] = await Promise.all([
      canUserApprove(supabase, userId, roleId, doc.project_id),
      hasPermission(supabase, userId, roleId, 'delete_documents', doc.project_id),
      hasPermission(supabase, userId, roleId, 'edit_tasks', doc.project_id)
    ]);
    if (doc.status === 'approved') {
      canDelete = isApprover || hasDelPerm;
    } else {
      canDelete = doc.uploader_id === userId || hasDelPerm || hasEditPerm || isApprover;
    }
  }

  if (!canDelete) {
    return c.json({ error: 'غير مصرح لك بحذف هذا الملف' }, 403);
  }

  const now = new Date().toISOString();
  const { error } = await supabase.from('documents').update({ deleted_at: now, updated_at: now }).eq('id', docId);
  if (error) throw error;

  // Bidirectional sync (Portal -> Drive): move backing Drive file to Drive Trash (reversible for 30 days)
  const driveFileId = extractDriveFileId(doc);
  if (driveFileId) {
    runInBackground(c, trashGoogleDriveFile(c.env, driveFileId).catch(() => {}));
  }

  runInBackground(c, Promise.resolve(supabase.from('audit_logs').insert([{
    user_id: userId,
    action: 'delete',
    entity_type: 'document',
    entity_id: docId,
    details: { name: doc.original_name, project_id: doc.project_id, task_id: doc.task_id }
  }])));

  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'documents',
    action: 'DELETE',
    record: { id: docId, projectId: doc.project_id, taskId: doc.task_id }
  });

  return c.json({ ok: true, message: 'تم نقل المستند إلى سلة المهملات بنجاح.' });
});

export default app;
