import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import {
  uploadToGoogleDrive,
  deleteFromGoogleDrive,
  createResumableSession,
  finalizeGoogleDrivePermissions,
  resolveTargetFolder
} from '../../core/gdrive.js';
import { hasPermission, isProjectVisible } from '../../utils/permissions.js';
import { toCamelCase } from '../../utils/transformers.js';
import { generateSecureId, validateSafeExternalUrl } from '../../core/security.js';
import { invalidateBootstrapCache, getCachedRoles } from '../../core/cache.js';
import { inspectFileBuffer } from '../../core/antivirus.js';
import { addDemoDocument, updateDemoDocument, deleteDemoDocument } from '../demo/demo.service.js';
import { sanitizeString } from '../../core/validator.js';
import { uploadRateLimiter } from '../../core/rate-limit.js';
import { createNotification, createBatchNotifications } from '../notifications/notifications.service.js';

const DANGEROUS_EXTENSIONS = new Set([
  'exe', 'bat', 'cmd', 'sh', 'bash', 'ps1', 'vbs', 'js', 'mjs', 'cjs',
  'py', 'php', 'phtml', 'php3', 'php4', 'php5', 'phps', 'html', 'htm',
  'xhtml', 'jar', 'msi', 'dll', 'com', 'scr', 'hta', 'svg', 'apk', 'app',
  'deb', 'rpm', 'vbe', 'wsf', 'wsh', 'jsp', 'asp', 'aspx', 'cgi', 'pl',
  'elf', 'bin', 'reg', 'gadget', 'docm', 'xlsm', 'pptm', 'dotm', 'xltm',
  'inf', 'ins', 'sct', 'wsc', 'cpl', 'msc', 'msp', 'mst', 'pif', 'application'
]);

export function isDangerousFile(filename, mimeType = '') {
  if (!filename || typeof filename !== 'string') return true;
  const trimmed = filename.trim();

  // 1. Block Unicode BiDi / RTLO override attacks & control characters
  if (/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(trimmed)) return true;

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

  // 5. Block dangerous executable and scripting MIME types
  const lowMime = (mimeType || '').toLowerCase();
  if (
    lowMime.includes('javascript') ||
    lowMime.includes('ecmascript') ||
    lowMime.includes('vbscript') ||
    lowMime.includes('html') ||
    lowMime.includes('svg+xml') ||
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
  return roleId === 'team_lead' || roleId === 'discipline_lead' || roleId === 'team_member' || roleId === 'member' || (await hasPermission(supabase, userId, roleId, 'upload_documents'));
}

/**
 * Checks if a user is authorized to approve engineering drawings
 */
async function canUserApprove(supabase, userId, roleId, projectId = null) {
  if (roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad') return true;
  if (projectId) {
    const visible = await isProjectVisible(supabase, userId, roleId, projectId);
    if (!visible) return false;
    if (roleId === 'team_lead') return true;
    return (
      (await hasPermission(supabase, userId, roleId, 'manage_tasks', projectId)) ||
      (await hasPermission(supabase, userId, roleId, 'approve_tasks', projectId))
    );
  }
  return roleId === 'team_lead';
}

/**
 * Automatically marks prior approved versions of the same drawing as 'superseded'
 */
async function autoSupersedePriorVersions(supabase, projectId, docId, filename) {
  if (!projectId || !filename) return;
  // Extract root drawing name without version (e.g. "ARCH-FL-01_v2.dwg" -> "ARCH-FL-01")
  const basePrefix = filename.replace(/(_v\d+)?\.[^.]+$/i, '').trim();
  if (!basePrefix || basePrefix.length < 3) return;

  // Escape special SQL ILIKE wildcard characters (% and _) to prevent wildcard injection
  const safePrefix = basePrefix.replace(/[%_\\]/g, '\\$&');

  try {
    await supabase.from('documents')
      .update({ status: 'superseded', superseded_by: docId, updated_at: new Date().toISOString() })
      .eq('project_id', projectId)
      .eq('status', 'approved')
      .is('deleted_at', null)
      .neq('id', docId)
      .ilike('original_name', `${safePrefix}%`);
  } catch (err) {
    console.warn('[Documents] Auto-supersede warning:', err.message);
  }
}

/**
 * Sends notifications to Project Manager, Team Leads, and Admins when a drawing is uploaded/submitted for review
 */
async function notifyReviewersOfDocument(supabase, { docId, docName, projectId, taskId, uploaderId }) {
  if (!projectId) return;

  try {
    // 1. Get Project Details
    const { data: project } = await supabase
      .from('projects')
      .select('name_ar, name_en, code, manager_id')
      .eq('id', projectId)
      .single();

    if (!project) return;
    const projTitle = project.name_ar || project.name_en || project.code || 'المشروع';

    // 2. Identify Approvers / Reviewers to notify (exclude the uploader)
    const recipientIds = new Set();

    // 2a. Project Manager
    if (project.manager_id && project.manager_id !== uploaderId) {
      recipientIds.add(project.manager_id);
    }

    // 2b. Project Members with leader/manager roles
    const { data: leadMembers } = await supabase
      .from('project_members')
      .select('user_id')
      .eq('project_id', projectId)
      .in('role_id', ['team_lead', 'admin', 'manager']);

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

    // 3. Fetch uploader name for friendly notification text
    let uploaderName = 'مهندس في الفريق';
    if (uploaderId) {
      const { data: uploader } = await supabase
        .from('users')
        .select('name, name_en')
        .eq('id', uploaderId)
        .single();
      if (uploader && (uploader.name || uploader.name_en)) {
        uploaderName = uploader.name || uploader.name_en;
      }
    }

    // 4. Batch insert notifications via Centralized Catalog (includes automated WhatsApp sync)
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

  const { data: docs, error } = await supabase.from('documents').select('*').is('deleted_at', null);
  if (error) throw error;

  const safeDocs = (docs || []).filter(d => {
    if (String(d.id || '').startsWith('doc_demo_') || String(d.project_id || '').startsWith('prj_demo_') || String(d.uploader_id || '').startsWith('usr_demo')) {
      return false;
    }
    if (canViewAll) return true;
    if (d.project_id) return visibleSet.has(d.project_id);
    return d.uploader_id === userId;
  });

  return c.json({ documents: toCamelCase(safeDocs) });
});

// GET /api/documents/:id -> Redirect to view
app.get('/:id', async (c) => {
  const docId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(docId)) {
    return c.json({ error: 'معرف المستند غير صالح' }, 400);
  }
  const isDemo = c.get('isDemo');
  if (isDemo) {
    const { getDemoPayload } = await import('../demo/demo.service.js');
    const demoData = getDemoPayload();
    const d = (demoData.documents || []).find(x => x.id === docId) || (demoData.documents || []).find(x => x.originalName === docId);
    if (!d) return c.json({ error: 'المستند غير موجود' }, 404);
    const isDownload = c.req.query('download') === '1' || c.req.query('export') === 'download';
    const isStream = c.req.query('stream') === '1';
    if (isDownload || isStream) {
      const filename = d.originalName || `document_${docId}.pdf`;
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
  
  const isDownload = c.req.query('download') === '1' || c.req.query('export') === 'download';
  const isStream = c.req.query('stream') === '1';

  const directDriveId = doc.drive_file_id || doc.driveFileId;
  if (directDriveId && typeof directDriveId === 'string' && /^[a-zA-Z0-9_-]{20,50}$/.test(directDriveId)) {
    if (isDownload) {
      return c.redirect(`https://drive.google.com/uc?export=download&id=${directDriveId}`, 302);
    }
    if (isStream) {
      return c.redirect(`https://drive.google.com/uc?export=view&id=${directDriveId}`, 302);
    }
  }
  
  if ((isDownload || isStream) && doc.disk_filename && doc.disk_filename.startsWith('http')) {
    try {
      const u = new URL(doc.disk_filename);
      const isGoogle = u.hostname === 'google.com' || u.hostname.endsWith('.google.com') ||
                       u.hostname === 'googleusercontent.com' || u.hostname.endsWith('.googleusercontent.com');
      if (isGoogle) {
        const match = doc.disk_filename.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);
        if (match && match[1]) {
          if (isDownload) {
            return c.redirect(`https://drive.google.com/uc?export=download&id=${match[1]}`, 302);
          }
          if (isStream) {
            return c.redirect(`https://drive.google.com/uc?export=view&id=${match[1]}`, 302);
          }
        }
        return c.redirect(doc.disk_filename, 302);
      } else {
        // Open Redirect & SSRF Guard (CWE-601): Strictly allow safe public HTTP/HTTPS URLs
        const urlCheck = validateSafeExternalUrl(doc.disk_filename);
        if (urlCheck.ok) {
          return c.redirect(doc.disk_filename, 302);
        }
      }
    } catch (e) {}
  }
  return c.json({ ok: true, document: toCamelCase(doc) });
});

// POST /api/documents/session -> Create Direct Resumable Upload Session for Google Drive
app.post('/session', uploadRateLimiter(), async (c) => {
  const isDemo = c.get('isDemo');
  const body = await c.req.json().catch(() => ({}));
  const { compiledName, mimeType, projectId, taskId, size } = body;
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

  if (isDangerousFile(compiledName, mimeType)) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  if (isDemo) {
    return c.json({
      sessionUrl: 'https://demo-mock-upload.darc-design.bond/upload',
      folderId: 'fld_demo_mock',
      isDemo: true
    });
  }

  if (!(await canUserUpload(supabase, userId, roleId, projectId))) {
    return c.json({ error: 'غير مصرح لك برفع مستندات لهذا المشروع' }, 403);
  }

  const rawOrigin = c.req.header('origin');
  let safeOrigin = 'https://api.darc-design.bond';
  if (rawOrigin && (
    rawOrigin.startsWith('http://localhost:') ||
    rawOrigin.startsWith('http://127.0.0.1:') ||
    rawOrigin === 'https://darc-design.bond' ||
    rawOrigin.endsWith('.darc-design.bond') ||
    rawOrigin === 'https://darc-design-team.netlify.app' ||
    rawOrigin === 'https://darc-design-team.ahmad-hashmi-c.workers.dev'
  )) {
    safeOrigin = rawOrigin;
  }

  try {
    const targetFolderId = await resolveTargetFolder(c.env, supabase, { projectId, taskId });

    const sessionUrl = await createResumableSession(
      c.env,
      compiledName || 'document',
      mimeType || 'application/octet-stream',
      safeOrigin,
      size,
      targetFolderId
    );
    return c.json({ sessionUrl, folderId: targetFolderId });
  } catch (error) {
    console.error('[Session Create Error]', error.message);
    return c.json({ error: 'فشل بدء جلسة الرفع، يرجى إعادة المحاولة لاحقاً.' }, 500);
  }
});

// POST /api/documents/finalize -> Finalize Google Drive permissions and save metadata
app.post('/finalize', async (c) => {
  const isDemo = c.get('isDemo');
  const body = await c.req.json().catch(() => ({}));
  const { driveFileId, projectId, taskId, compiledName, mimeType, size } = body;
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');

  if (projectId && !/^[a-zA-Z0-9_-]{4,50}$/.test(projectId)) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (taskId && !/^[a-zA-Z0-9_-]{4,50}$/.test(taskId)) {
    return c.json({ error: 'معرف المهمة غير صالح' }, 400);
  }
  if (isDangerousFile(compiledName, mimeType)) {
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
      size
    });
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

  if (!(await canUserUpload(supabase, userId, roleId, projectId))) {
    return c.json({ error: 'غير مصرح لك برفع مستندات لهذا المشروع' }, 403);
  }

  if (taskId) {
    const { data: taskRow } = await supabase.from('tasks').select('id, project_id').eq('id', taskId).is('deleted_at', null).maybeSingle();
    if (!taskRow || (projectId && taskRow.project_id !== projectId)) {
      return c.json({ error: 'المهمة المحددة غير صالحة أو لا تنتمي لهذا المشروع' }, 400);
    }
  }

  try {
    let finalStatus = ['draft', 'review', 'approved', 'superseded'].includes(body.status) ? body.status : 'draft';
    if (finalStatus === 'approved') {
      const authorized = await canUserApprove(supabase, userId, roleId, projectId);
      if (!authorized) {
        finalStatus = 'review';
      }
    }

    const driveResult = await finalizeGoogleDrivePermissions(c.env, driveFileId);
    const docId = generateSecureId('doc_');
    const verifiedSize = driveResult.size || size || 0;
    const cleanName = sanitizeString(String(compiledName || 'document')).slice(0, 255);

    const docData = {
      id: docId,
      project_id: projectId || null,
      task_id: taskId || null,
      uploader_id: userId,
      original_name: cleanName,
      disk_filename: driveResult.webViewLink,
      mime_type: mimeType || 'application/octet-stream',
      size: verifiedSize,
      status: finalStatus
    };

    const { data, error } = await supabase.from('documents').insert([docData]).select().single();
    if (error) throw error;

    if (finalStatus === 'approved' && projectId) {
      await autoSupersedePriorVersions(supabase, projectId, docId, docData.original_name);
    } else if (finalStatus === 'review' && projectId) {
      const notifTask = notifyReviewersOfDocument(supabase, {
        docId,
        docName: docData.original_name,
        projectId,
        taskId,
        uploaderId: userId
      }).catch(() => {});
      if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
        c.executionCtx.waitUntil(notifTask);
      }
    }

    supabase.from('audit_logs').insert([{
      user_id: userId,
      action: 'create',
      entity_type: 'document',
      entity_id: docId,
      details: {
        name: docData.original_name,
        link: driveResult.webViewLink,
        size: verifiedSize,
        md5: driveResult.md5Checksum || null,
        status: finalStatus
      }
    }]).then().catch(() => {});

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'documents',
      action: 'INSERT',
      record: toCamelCase(data)
    });
    return c.json({ ok: true, document: toCamelCase(data) });
  } catch (err) {
    console.error('[Documents] Finalize Error:', err);
    return c.json({ error: 'فشل حفظ بيانات الملف: ' + err.message }, 500);
  }
});

// PUT /api/documents/chunk -> Upload a Chunk and on finish save to DB
app.put('/chunk', async (c) => {
  if (c.get('isDemo')) {
    return c.json({ ok: true, isDemo: true });
  }

  const sessionUrl = c.req.header('x-session-url');
  const rawContentRange = c.req.header('content-range');
  let contentRange = null;
  if (rawContentRange) {
    const cleanRange = String(rawContentRange).trim();
    if (!/^bytes\s+([0-9]+-[0-9]+|\*)\/([0-9]+|\*)$/i.test(cleanRange)) {
      return c.json({ error: 'صيغة Content-Range غير صالحة' }, 400);
    }
    contentRange = cleanRange;
  }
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

  // Parse and authorize metadata BEFORE accepting or forwarding chunk bytes
  const rawMeta = c.req.header('x-doc-meta') || '{}';
  let docMeta = {};
  try {
    let decoded = rawMeta;
    try {
      if (rawMeta.includes('%')) decoded = decodeURIComponent(rawMeta);
    } catch (_) {}
    docMeta = JSON.parse(decoded);
  } catch (parseErr) {
    try { docMeta = JSON.parse(rawMeta); } catch (_) { docMeta = {}; }
  }
  if (!docMeta || typeof docMeta !== 'object' || Array.isArray(docMeta)) {
    docMeta = {};
  }
  delete docMeta.__proto__;
  delete docMeta.constructor;
  delete docMeta.prototype;

  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);

  const projectId = (typeof docMeta.projectId === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(docMeta.projectId)) ? docMeta.projectId : null;
  if (docMeta.projectId && !projectId) {
    return c.json({ error: 'معرف المشروع غير صالح' }, 400);
  }
  if (!(await canUserUpload(supabase, userId, roleId, projectId))) {
    return c.json({ error: 'غير مصرح لك برفع مستندات لهذا المشروع' }, 403);
  }
  if (docMeta.compiledName && isDangerousFile(docMeta.compiledName, docMeta.mimeType)) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  const MAX_CHUNK_BYTES = 32 * 1024 * 1024;
  const contentLen = parseInt(c.req.header('content-length') || '0', 10);
  if (contentLen > MAX_CHUNK_BYTES) {
    return c.json({ error: 'حجم الجزء يتجاوز الحد الأقصى المسموح به (32MB).' }, 413);
  }

  const chunk = await c.req.arrayBuffer();
  if (chunk.byteLength > MAX_CHUNK_BYTES) {
    return c.json({ error: 'حجم الجزء يتجاوز الحد الأقصى المسموح به (32MB).' }, 413);
  }

  const avScan = inspectFileBuffer(chunk);
  if (avScan.isMalware) {
    return c.json({ error: avScan.reason, code: 'MALWARE_DETECTED' }, 400);
  }

  const res = await fetch(sessionUrl, {
    method: 'PUT',
    headers: {
      'Content-Length': chunk.byteLength.toString(),
      ...(contentRange ? { 'Content-Range': contentRange } : {})
    },
    body: chunk
  });

  if (res.status === 308) {
    // Resume Incomplete - Chunk uploaded successfully, but file is not yet complete
    const rangeHeader = res.headers.get('Range');
    const respHeaders = rangeHeader ? { 'Range': rangeHeader } : {};
    return c.text('Incomplete', 308, respHeaders);
  }

  if (res.ok) {
    // File upload completed!
    const driveData = await res.json();
    
    // Now finalize permissions and save to Supabase
    try {
      const fileName = sanitizeString(String(docMeta.compiledName || driveData.name || 'document')).slice(0, 255);
      if (isDangerousFile(fileName, docMeta.mimeType)) {
        return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
      }

      let finalStatus = ['draft', 'review', 'approved', 'superseded'].includes(docMeta.status) ? docMeta.status : 'draft';
      if (finalStatus === 'approved') {
        const authorized = await canUserApprove(supabase, userId, roleId, projectId);
        if (!authorized) {
          finalStatus = 'review';
        }
      }

      const driveResult = await finalizeGoogleDrivePermissions(c.env, driveData.id);
      const docId = generateSecureId('doc_');
      const verifiedSize = driveResult.size || docMeta.size || driveData.size || 0;

      const docData = {
        id: docId,
        project_id: projectId,
        task_id: (typeof docMeta.taskId === 'string' && /^[a-zA-Z0-9_-]{4,50}$/.test(docMeta.taskId)) ? docMeta.taskId : null,
        uploader_id: userId,
        original_name: fileName,
        disk_filename: driveResult.webViewLink,
        mime_type: docMeta.mimeType || 'application/octet-stream',
        size: verifiedSize,
        status: finalStatus
      };

      const { data, error } = await supabase.from('documents').insert([docData]).select().single();
      if (error) throw error;

      if (finalStatus === 'approved' && projectId) {
        await autoSupersedePriorVersions(supabase, projectId, docId, fileName);
      } else if (finalStatus === 'review' && projectId) {
        const notifTask = notifyReviewersOfDocument(supabase, {
          docId,
          docName: docData.original_name,
          projectId,
          taskId: docData.task_id,
          uploaderId: userId
        }).catch(() => {});
        if (c.executionCtx && typeof c.executionCtx.waitUntil === 'function') {
          c.executionCtx.waitUntil(notifTask);
        }
      }

      supabase.from('audit_logs').insert([{
        user_id: userId,
        action: 'create',
        entity_type: 'document',
        entity_id: docId,
        details: {
          name: docData.original_name,
          link: driveResult.webViewLink,
          size: verifiedSize,
          md5: driveResult.md5Checksum || null,
          status: finalStatus
        }
      }]).then().catch(() => {});

      invalidateBootstrapCache();
      c.set('mutationDelta', {
        table: 'documents',
        action: 'INSERT',
        record: toCamelCase(data)
      });
      return c.json({ ok: true, document: toCamelCase(data) });
    } catch (err) {
      console.error("[Documents] Finalize Error:", err);
      return c.json({ error: 'فشل حفظ بيانات الملف' }, 500);
    }
  }

  const errData = await res.text();
  console.error("Chunk Error:", res.status, errData);
  return c.json({ error: 'فشل رفع الجزء: ' + res.status }, res.status);
});


// POST /api/documents -> Upload file to GDrive with Smart Naming (Legacy Fallback)
app.post('/', uploadRateLimiter(), async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const supabase = c.get('supabase');
  
  const body = await c.req.parseBody();
  const file = body['file'];
  const projectId = body['projectId'];
  const taskId = body['taskId'];
  const compiledName = body['compiledName'] || file?.name || 'document';
  
  if (!file) return c.json({ error: 'لم يتم إرفاق ملف' }, 400);

  const isDemo = c.get('isDemo');
  const maxMultipartSize = isDemo ? 10 * 1024 * 1024 : 25 * 1024 * 1024;
  if (file.size > maxMultipartSize) {
    const limitLabel = isDemo ? '10MB (بيئة العرض التجريبية)' : '25MB (للرفع المباشر - يرجى استخدام الرفع المقسم)';
    return c.json({ error: `حجم الملف يتجاوز الحد الأقصى (${limitLabel}).` }, 413);
  }

  if (isDangerousFile(compiledName || file?.name, file?.type)) {
    return c.json({ error: 'صيغة الملف غير مسموح برفعها لأسباب أمنية.' }, 400);
  }

  if (isDemo) {
    const demoDoc = addDemoDocument({
      projectId,
      taskId,
      originalName: compiledName || file?.name,
      mimeType: file?.type,
      size: file?.size
    });
    return c.json({
      ok: true,
      isDemo: true,
      document: demoDoc
    });
  }

  if (!(await canUserUpload(supabase, userId, roleId, projectId))) {
    return c.json({ error: 'غير مصرح لك برفع مستندات لهذا المشروع' }, 403);
  }

  try {
    let finalStatus = ['draft', 'review', 'approved', 'superseded'].includes(body.status) ? body.status : 'draft';
    if (finalStatus === 'approved') {
      const authorized = await canUserApprove(supabase, userId, roleId, projectId);
      if (!authorized) {
        finalStatus = 'review';
      }
    }

    const arrayBuffer = await file.arrayBuffer();
    const avScan = inspectFileBuffer(arrayBuffer);
    if (avScan.isMalware) {
      return c.json({ error: avScan.reason, code: 'MALWARE_DETECTED' }, 400);
    }
    const targetFolderId = await resolveTargetFolder(c.env, supabase, { projectId, taskId });
    const driveResult = await uploadToGoogleDrive(c.env, arrayBuffer, compiledName, file.type, targetFolderId);
    
    const docId = generateSecureId('doc_');
    const docData = {
      id: docId,
      project_id: projectId || null,
      task_id: taskId || null,
      uploader_id: userId,
      original_name: compiledName,
      disk_filename: driveResult.webViewLink,
      mime_type: file.type,
      size: file.size,
      status: finalStatus
    };
    
    const { data, error } = await supabase.from('documents').insert([docData]).select().single();
    if (error) throw error;

    if (finalStatus === 'approved' && projectId) {
      await autoSupersedePriorVersions(supabase, projectId, docId, compiledName);
    } else if (finalStatus === 'review' && projectId) {
      notifyReviewersOfDocument(supabase, {
        docId,
        docName: compiledName,
        projectId,
        taskId,
        uploaderId: userId
      }).catch(() => {});
    }
    
    supabase.from('audit_logs').insert([{
      user_id: userId,
      action: 'create',
      entity_type: 'document',
      entity_id: docId,
      details: { name: compiledName, link: driveResult.webViewLink, status: finalStatus }
    }]).then().catch(() => {});

    invalidateBootstrapCache();
    c.set('mutationDelta', {
      table: 'documents',
      action: 'INSERT',
      record: toCamelCase(data)
    });
    return c.json({ ok: true, document: toCamelCase(data) }, 201);
  } catch (error) {
    console.error("[Documents] Upload Error:", error);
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
  const VALID_STATUSES = ['draft', 'review', 'approved', 'superseded'];
  if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
    return c.json({ error: 'حالة المستند غير صالحة' }, 400);
  }

  if (c.get('isDemo')) {
    const updated = updateDemoDocument(docId, {
      ...(body.originalName !== undefined ? { originalName: sanitizeString(body.originalName).slice(0, 255) } : {}),
      ...(body.status !== undefined ? { status: body.status } : {})
    });
    if (!updated) return c.json({ error: 'المستند غير موجود' }, 404);
    return c.json({ ok: true, isDemo: true, document: updated });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  const { data: doc } = await supabase.from('documents').select('project_id, task_id, uploader_id, original_name, status').eq('id', docId).is('deleted_at', null).maybeSingle();
  if (!doc) return c.json({ error: 'المستند غير موجود' }, 404);

  const isVisible = doc.project_id ? await isProjectVisible(supabase, userId, roleId, doc.project_id) : (doc.uploader_id === userId || roleId === 'admin' || userId === 'usr_ahmad');
  if (!isVisible || (doc.uploader_id !== userId && !(await hasPermission(supabase, userId, roleId, 'edit_tasks', doc.project_id)))) {
    return c.json({ error: 'غير مصرح لك بتعديل هذا الملف' }, 403);
  }
  
  const updates = {};
  if (body.originalName !== undefined) {
    updates.original_name = sanitizeString(body.originalName).slice(0, 255);
  }

  if (body.status !== undefined) {
    if (body.status === 'approved') {
      const authorized = await canUserApprove(supabase, userId, roleId, doc.project_id);
      if (!authorized) {
        return c.json({ error: 'غير مصرح لك باعتماد هذا المخطط (صلاحية مدير أو قائد مشروع فقط)' }, 403);
      }
    }
    updates.status = body.status;
  }
  updates.updated_at = new Date().toISOString();
  
  const { data, error } = await supabase.from('documents').update(updates).eq('id', docId).is('deleted_at', null).select().maybeSingle();
  if (error) throw error;
  if (!data) return c.json({ error: 'المستند غير موجود' }, 404);

  if (body.status === 'approved' && doc.project_id) {
    await autoSupersedePriorVersions(supabase, doc.project_id, docId, updates.original_name || doc.original_name);
    if (doc.uploader_id && doc.uploader_id !== userId) {
      createNotification(supabase, {
        userId: doc.uploader_id,
        type: 'document_approved',
        params: {
          docName: updates.original_name || doc.original_name
        },
        projectId: doc.project_id,
        taskId: doc.task_id
      }).catch(() => {});
    }

    // Dispatch company-level WhatsApp alert if notifyOnApproval is enabled
    import('../whatsapp/whatsapp.service.js').then(async ({ getWhatsAppConfig, sendWhatsAppAlert }) => {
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
    }).catch(() => {});
  } else if (body.status === 'review' && doc.status !== 'review' && doc.project_id) {
    notifyReviewersOfDocument(supabase, {
      docId,
      docName: updates.original_name || doc.original_name,
      projectId: doc.project_id,
      taskId: doc.task_id,
      uploaderId: userId
    }).catch(() => {});
  }
  
  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'documents',
    action: 'UPDATE',
    record: toCamelCase(data)
  });
  return c.json({ ok: true, document: toCamelCase(data) });
});

// DELETE /api/documents/:id -> Soft delete to Trash (retained for 30 days)
app.delete('/:id', async (c) => {
  const docId = c.req.param('id');
  if (!/^[a-zA-Z0-9_-]{4,50}$/.test(docId)) {
    return c.json({ error: 'معرف المستند غير صالح' }, 400);
  }

  if (c.get('isDemo')) {
    const deleted = deleteDemoDocument(docId);
    if (!deleted) return c.json({ error: 'المستند غير موجود أو محذوف مسبقاً' }, 404);
    return c.json({ ok: true, isDemo: true, message: 'تم نقل المستند إلى سلة المهملات بنجاح.' });
  }

  const supabase = c.get('supabase');
  if (!supabase) return c.json({ error: 'قاعدة البيانات غير متاحة' }, 503);
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  
  const { data: doc } = await supabase.from('documents').select('*').eq('id', docId).is('deleted_at', null).maybeSingle();
  if (!doc) return c.json({ error: 'المستند غير موجود أو محذوف مسبقاً' }, 404);

  const isVisible = doc.project_id ? await isProjectVisible(supabase, userId, roleId, doc.project_id) : (doc.uploader_id === userId || roleId === 'admin' || userId === 'usr_ahmad');
  const canDelete = (roleId === 'admin' || userId === 'usr_ahmad') ||
    (isVisible && (
      (doc.uploader_id === userId) ||
      (await hasPermission(supabase, userId, roleId, 'delete_documents', doc.project_id)) ||
      (await hasPermission(supabase, userId, roleId, 'edit_tasks', doc.project_id))
    ));

  if (!canDelete) {
    return c.json({ error: 'غير مصرح لك بحذف هذا الملف' }, 403);
  }

  const now = new Date().toISOString();
  const { error } = await supabase.from('documents').update({ deleted_at: now, updated_at: now }).eq('id', docId);
  if (error) throw error;

  // Log deletion in audit_logs so trash knows who deleted it
  supabase.from('audit_logs').insert([{
    user_id: userId,
    action: 'delete',
    entity_type: 'document',
    entity_id: docId,
    details: { name: doc.original_name, project_id: doc.project_id, task_id: doc.task_id }
  }]).then().catch(() => {});

  // Note: We do NOT delete from Google Drive here. The file is preserved in Trash
  // for 30 days so users can restore it. It is permanently deleted only upon manual purge or 30-day cleanup.

  invalidateBootstrapCache();
  c.set('mutationDelta', {
    table: 'documents',
    action: 'DELETE',
    record: { id: docId, projectId: doc.project_id, taskId: doc.task_id }
  });

  return c.json({ ok: true, message: 'تم نقل المستند إلى سلة المهملات بنجاح.' });
});

export default app;
