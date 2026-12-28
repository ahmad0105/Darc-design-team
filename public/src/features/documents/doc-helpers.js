import { state } from '../../core/state.js';
import { API_BASE } from '../../core/api.js';
import { choose, esc, statusText, getFileFormatInfo, docBlobManager } from '../../core/utils.js';

export const GDRIVE_ROOT_FOLDER_ID = '1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH';
export const GDRIVE_ROOT_FOLDER_URL = `https://drive.google.com/drive/folders/${GDRIVE_ROOT_FOLDER_ID}?usp=sharing`;

const KNOWN_MASTER_ASSETS = new Set([
  'DARC-VILLA-ARCH-A101_Rev03.pdf',
  'SKYLINE-CW-SECTION-DETAILS-DWG.pdf',
  'RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf',
  'DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx',
  'DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx',
  'DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx',
  'DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4',
  'PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg',
  'DARC-STRUCTURAL-LAYOUT-V2.dwg'
]);

function isDemoActive() {
  if (typeof window === 'undefined') return Boolean(state.data?.isDemo || state.data?.user?.id === 'usr_demo');
  return Boolean(
    state.data?.isDemo ||
    state.currentUser?.isDemo ||
    (state.data?.user && (state.data.user.id === 'usr_demo' || state.data.user.isDemo)) ||
    (state.currentUser && (state.currentUser.id === 'usr_demo' || state.currentUser.isDemo)) ||
    (typeof localStorage !== 'undefined' && localStorage.getItem('darc_user_id') === 'usr_demo')
  );
}

export function parseSafeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed;
    }
  } catch (_) {}
  return null;
}

export function isGoogleDriveOrDocsHost(hostname = '') {
  const host = String(hostname || '').toLowerCase();
  return host === 'drive.google.com' ||
    host.endsWith('.drive.google.com') ||
    host === 'docs.google.com' ||
    host === 'drive.usercontent.google.com';
}

export function extractDriveFileIdFromUrl(rawUrl) {
  const parsed = parseSafeHttpUrl(rawUrl);
  if (!parsed || !isGoogleDriveOrDocsHost(parsed.hostname)) return null;
  const match = rawUrl.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);
  if (match && match[1] && !match[1].startsWith('demo_') && match[1] !== GDRIVE_ROOT_FOLDER_ID) {
    return match[1];
  }
  return null;
}

export function getDocumentShareableLink(doc) {
  const isDemo = isDemoActive() || (doc && (String(doc.id).startsWith('doc_demo') || doc.isDemo || String(doc.driveFileId || '').startsWith('demo_')));
  if (isDemo) {
    const filename = doc?.originalName;
    if (filename && KNOWN_MASTER_ASSETS.has(filename)) {
      return `/assets/${encodeURIComponent(filename)}`;
    }
    if (doc?.diskFilename && !doc.diskFilename.includes('drive.google.com') && (doc.diskFilename.startsWith('/') || /^https?:\/\//i.test(doc.diskFilename))) {
      return doc.diskFilename;
    }
    return `/assets/DARC-VILLA-ARCH-A101_Rev03.pdf`;
  }

  if (!doc) return GDRIVE_ROOT_FOLDER_URL;

  const driveId = doc.driveFileId || doc.drive_file_id;
  if (driveId && !String(driveId).startsWith('demo_') && String(driveId).length >= 25 && driveId !== GDRIVE_ROOT_FOLDER_ID) {
    return `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/view?usp=sharing`;
  }

  const targetUrl = doc.diskFilename || doc.disk_filename || doc.viewLink || doc.webViewLink || '';
  const parsedTarget = parseSafeHttpUrl(targetUrl);
  if (parsedTarget && isGoogleDriveOrDocsHost(parsedTarget.hostname)) {
    if (targetUrl.includes(GDRIVE_ROOT_FOLDER_ID)) {
      return GDRIVE_ROOT_FOLDER_URL;
    }
    if (parsedTarget.pathname.includes('/folders/')) {
      return parsedTarget.toString();
    }
    const extractedId = extractDriveFileIdFromUrl(targetUrl);
    if (extractedId && extractedId.length >= 25) {
      return `https://drive.google.com/file/d/${encodeURIComponent(extractedId)}/view?usp=sharing`;
    }
  }

  if (parsedTarget && !isGoogleDriveOrDocsHost(parsedTarget.hostname)) {
    const host = parsedTarget.hostname.toLowerCase();
    if (host !== 'localhost' && host !== '127.0.0.1' && !targetUrl.includes('demo_sample')) {
      return parsedTarget.toString();
    }
  }

  return GDRIVE_ROOT_FOLDER_URL;
}

export function buildApiDocumentUrl(docId, query = '') {
  const base = (typeof API_BASE === 'string' ? API_BASE : '').replace(/\/+$/, '');
  return `${base}/api/documents/${encodeURIComponent(docId)}${query}`;
}

export function getRealAssetUrl(doc) {
  if (!doc) return '';

  if (doc.blobUrl && typeof doc.blobUrl === 'string' && doc.blobUrl.startsWith('blob:')) {
    return doc.blobUrl;
  }
  if (doc._blobUrl && typeof doc._blobUrl === 'string' && doc._blobUrl.startsWith('blob:')) {
    return doc._blobUrl;
  }
  const cachedBlobUrl = docBlobManager.get(doc.id) || docBlobManager.get(doc.originalName);
  if (cachedBlobUrl && typeof cachedBlobUrl === 'string' && cachedBlobUrl.startsWith('blob:')) {
    return cachedBlobUrl;
  }

  const isDemo = Boolean(
    doc.id?.startsWith('doc_demo_') ||
    doc.projectId?.startsWith('prj_demo_') ||
    isDemoActive()
  );

  const originalName = (doc.originalName || '').trim();
  if (isDemo) {
    if (originalName === 'darc-walkthrough.mp4') {
      return '/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4';
    }
    if (originalName && KNOWN_MASTER_ASSETS.has(originalName)) {
      return `/assets/${encodeURIComponent(originalName)}`;
    }
  }

  const rawDisk = (doc.diskFilename || doc.disk_filename || doc.url || '').trim();
  const parsedDisk = parseSafeHttpUrl(rawDisk);
  if (parsedDisk && !isGoogleDriveOrDocsHost(parsedDisk.hostname)) {
    return parsedDisk.toString();
  }

  if (doc.id) {
    return buildApiDocumentUrl(doc.id, '?stream=1');
  }

  const safeFilename = originalName.replace(/[/\\:*?"<>|\x00-\x1f]/g, '_');
  return safeFilename ? `/assets/${encodeURIComponent(safeFilename)}` : '';
}

export function renderDocThumbnail(doc, fmt = null, variant = 'card') {
  const format = fmt || getFileFormatInfo(doc?.originalName, doc?.mimeType);
  const isDemoDoc = isDemoActive() || Boolean(doc && (String(doc.id).startsWith('doc_demo') || doc.isDemo || doc.projectId?.startsWith('prj_demo_')));
  const ext = (doc?.originalName || '').split('.').pop()?.toLowerCase() || '';
  const isWebRaster = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp'].includes(ext);
  const isThumbCapable = format.isImg || format.isVideo || format.isPdf;
  const realAssetUrl = doc ? getRealAssetUrl(doc) : '';

  let thumbUrl = '';
  let fallbackStreamUrl = '';
  if (doc?.id && !isDemoDoc && isThumbCapable) {
    thumbUrl = buildApiDocumentUrl(doc.id, `?thumbnail=1&size=${variant === 'card' ? 600 : 240}`);
    fallbackStreamUrl = isWebRaster ? buildApiDocumentUrl(doc.id, '?stream=1') : '';
  } else if (isDemoDoc && format.isImg && realAssetUrl) {
    thumbUrl = realAssetUrl;
  }

  const useCreds = thumbUrl.includes('/api/') || fallbackStreamUrl.includes('/api/');

  if (variant === 'card') {
    const blueprintFallbackHtml = `
      <div style="display:${thumbUrl ? 'none' : 'flex'};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${format.bg};color:${format.color};border:1px solid ${format.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${esc(format.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${esc(format.label)}</span>
        </div>
      </div>
    `;

    if (!thumbUrl) return blueprintFallbackHtml;

    const videoPlayChip = format.isVideo ? `
      <div class="doc-video-play-chip" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;">
        <span style="width:42px;height:42px;border-radius:50%;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);border:1.5px solid rgba(255,255,255,0.4);color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,0.35);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
        </span>
      </div>
    ` : '';

    return `
      <img
        src="${esc(thumbUrl)}"
        ${useCreds ? 'crossorigin="use-credentials"' : ''}
        ${fallbackStreamUrl ? `data-fallback-src="${esc(fallbackStreamUrl)}"` : ''}
        alt="${esc(doc.originalName || '')}"
        loading="lazy"
        decoding="async"
        style="display:block;width:100%;height:100%;object-fit:cover;position:relative;z-index:1;"
        data-img-fallback="doc"
      />
      ${blueprintFallbackHtml}
      ${videoPlayChip}
    `;
  }

  const miniFallback = `
    <span class="file-format-badge" style="display:${thumbUrl ? 'none' : 'inline-flex'};align-items:center;justify-content:center;width:36px;height:36px;background:${format.bg};color:${format.color};border:1px solid ${format.border};font-size:10px;font-weight:900;border-radius:8px;flex-shrink:0;letter-spacing:0.4px;">
      ${esc(format.ext)}
    </span>
  `;
  if (!thumbUrl) return miniFallback;

  return `
    <span style="position:relative;display:inline-flex;width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--surface-soft);border:1px solid var(--line);align-items:center;justify-content:center;">
      <img
        src="${esc(thumbUrl)}"
        ${useCreds ? 'crossorigin="use-credentials"' : ''}
        ${fallbackStreamUrl ? `data-fallback-src="${esc(fallbackStreamUrl)}"` : ''}
        alt="${esc(doc.originalName || '')}"
        loading="lazy"
        decoding="async"
        style="display:block;width:100%;height:100%;object-fit:cover;"
        data-img-fallback="doc"
      />
      ${miniFallback}
    </span>
  `;
}

export function renderDocStatusControl(doc, canManageStatus, canApprove, compact = false) {
  const docStatus = doc.status || 'draft';
  if (!canManageStatus) {
    return `
      <span class="status-badge ${esc(docStatus)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${esc(statusText(docStatus))}
      </span>
    `;
  }
  const styleAttr = compact
    ? 'font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;'
    : 'width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;';

  const showApproved = canApprove || docStatus === 'approved';
  const showSuperseded = canApprove || docStatus === 'superseded';

  return `
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${esc(doc.id)}" style="${styleAttr}">
      <option value="draft" ${docStatus === 'draft' ? 'selected' : ''}>${compact ? choose('مسودة عمل', 'Draft') : choose('مسودة عمل (Draft)', 'Draft')}</option>
      <option value="review" ${docStatus === 'review' ? 'selected' : ''}>${compact ? choose('قيد المراجعة', 'Review') : choose('قيد المراجعة الفنية (Under Review)', 'Under Review')}</option>
      ${showApproved ? `<option value="approved" ${docStatus === 'approved' ? 'selected' : ''} ${!canApprove ? 'disabled' : ''}>${compact ? choose('معتمد للتنفيذ', 'Approved') : choose('معتمد للتنفيذ (Approved)', 'Approved')}</option>` : ''}
      ${showSuperseded ? `<option value="superseded" ${docStatus === 'superseded' ? 'selected' : ''} ${!canApprove ? 'disabled' : ''}>${compact ? choose('مستبدل بنسخة أحدث', 'Superseded') : choose('مستبدل بنسخة أحدث (Superseded)', 'Superseded')}</option>` : ''}
    </select>
  `;
}

export function renderSupersededNotice(doc, docMap) {
  const repId = doc.supersededBy || doc.superseded_by;
  if (!repId && doc.status !== 'superseded') return '';
  const rep = repId ? docMap.get(repId) : null;
  if (rep) {
    return `
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${choose('استُبدل بـ:', 'Superseded by:')}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${esc(rep.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${esc(rep.originalName || rep.id)}
        </button>
      </div>
    `;
  }
  return '';
}
