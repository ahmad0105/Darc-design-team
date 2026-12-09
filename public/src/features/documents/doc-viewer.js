// DARC Design Team — Universal Responsive Document Viewer & Downloader Module
// World-class architectural media viewer (PDF, CAD/DWG, 4K Renders, Videos, Excel BOQ, Word Specs, PPT Slides, ZIP Archives)
// Built strictly for all devices (Mobile, Tablet, Desktop), Operating Systems (iOS, Android, macOS, Windows, Linux) and Modern Browsers (Safari, Chrome, Edge, Firefox)

import { state } from '../../core/state.js';
import { choose, esc, icon, statusText, dateLabel, getFileFormatInfo, extractDrawingVersion, detectDocumentDiscipline, getDisciplineInfo, docBlobManager } from '../../core/utils.js';
import { showToast, pushModalHistory, closeModal } from '../../shared/ui.js';
import { api, API_BASE } from '../../core/api.js';
import { isDemoSession } from '../../core/realtime.js';

// Official Project Google Drive Root Deliverables Folder ID
export const GDRIVE_ROOT_FOLDER_ID = '1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH';
export const GDRIVE_ROOT_FOLDER_URL = `https://drive.google.com/drive/folders/${GDRIVE_ROOT_FOLDER_ID}?usp=sharing`;

export function buildApiDocumentUrl(docId, query = '') {
  const base = (typeof API_BASE === 'string' ? API_BASE : '').replace(/\/+$/, '');
  return `${base}/api/documents/${encodeURIComponent(docId)}${query}`;
}

export function inferPlayableMimeType(filename, rawMime = '') {
  const normalizedRaw = (rawMime || '').split(';')[0].trim().toLowerCase();
  if (normalizedRaw && normalizedRaw !== 'application/octet-stream' && !normalizedRaw.includes('html') && !normalizedRaw.includes('javascript')) {
    return normalizedRaw;
  }
  const ext = (filename || '').split('.').pop()?.toLowerCase() || '';
  const mimeMap = {
    pdf: 'application/pdf',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif',
    bmp: 'image/bmp',
    svg: 'image/svg+xml',
    heic: 'image/heic',
    heif: 'image/heif',
    tif: 'image/tiff',
    tiff: 'image/tiff',
    mp4: 'video/mp4',
    m4v: 'video/mp4',
    mov: 'video/mp4',
    webm: 'video/webm',
    ogv: 'video/ogg',
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    m4a: 'audio/mp4',
    ogg: 'audio/ogg',
    aac: 'audio/aac',
    flac: 'audio/flac'
  };
  return mimeMap[ext] || '';
}

function parseSafeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed;
    }
  } catch (_) {}
  return null;
}

function isGoogleDriveOrDocsHost(hostname = '') {
  const host = String(hostname || '').toLowerCase();
  return host === 'drive.google.com' ||
    host.endsWith('.drive.google.com') ||
    host === 'docs.google.com' ||
    host === 'drive.usercontent.google.com';
}

function extractDriveFileIdFromUrl(rawUrl) {
  const parsed = parseSafeHttpUrl(rawUrl);
  if (!parsed || !isGoogleDriveOrDocsHost(parsed.hostname)) return null;
  const match = rawUrl.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);
  if (match && match[1] && !match[1].startsWith('demo_') && match[1] !== GDRIVE_ROOT_FOLDER_ID) {
    return match[1];
  }
  return null;
}

/**
 * Resolves the genuine Google Drive or Cloud Shareable Link for any document
 */
export function getDocumentShareableLink(doc) {
  const isDemo = isDemoSession() || (doc && (String(doc.id).startsWith('doc_demo') || doc.isDemo || String(doc.driveFileId || '').startsWith('demo_')));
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

  // 1. Direct Google Drive file ID if present and valid (alphanumeric 25+ chars, no demo mock, non-folder)
  const driveId = doc.driveFileId || doc.drive_file_id;
  if (driveId && !String(driveId).startsWith('demo_') && String(driveId).length >= 25 && driveId !== GDRIVE_ROOT_FOLDER_ID) {
    return `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/view?usp=sharing`;
  }

  // 2. Extract Google Drive ID from diskFilename or viewLink using strict URL host validation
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

  // 3. Direct HTTP(S) CDN or Cloud Storage URL (non-localhost)
  if (parsedTarget && !isGoogleDriveOrDocsHost(parsedTarget.hostname)) {
    const host = parsedTarget.hostname.toLowerCase();
    if (host !== 'localhost' && host !== '127.0.0.1' && !targetUrl.includes('demo_sample')) {
      return parsedTarget.toString();
    }
  }

  // 4. Default: Official DARC Design Team Google Drive Deliverables Folder
  return GDRIVE_ROOT_FOLDER_URL;
}

// Exact set of pre-bundled architectural master files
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

/**
 * Enterprise Secure Document Asset & Stream URL Resolver
 */
export function getRealAssetUrl(doc) {
  if (!doc) return '';

  // 1. In-Memory Blob URL (Active user upload session in browser memory)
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

  // 2. Pre-Bundled Architectural Master Assets (Demo showcase sessions)
  const isDemo = Boolean(
    doc.id?.startsWith('doc_demo_') ||
    doc.projectId?.startsWith('prj_demo_') ||
    isDemoSession()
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

  // 3. Direct HTTP(S) Cloud / CDN / Object Storage URL (excluding Drive links so proxy stream handles auth)
  const rawDisk = (doc.diskFilename || doc.disk_filename || doc.url || '').trim();
  const parsedDisk = parseSafeHttpUrl(rawDisk);
  if (parsedDisk && !isGoogleDriveOrDocsHost(parsedDisk.hostname)) {
    return parsedDisk.toString();
  }

  // 4. Fallback to authenticated API stream (with API_BASE) or safe asset path
  if (doc.id) {
    return buildApiDocumentUrl(doc.id, '?stream=1');
  }

  const safeFilename = originalName.replace(/[/\\:*?"<>|\x00-\x1f]/g, '_');
  return safeFilename ? `/assets/${encodeURIComponent(safeFilename)}` : '';
}

/**
 * Copies genuine Google Drive shareable link to clipboard with instant visual feedback
 */
export async function handleCopyDocLink(doc, btnElement = null) {
  if (!doc) return;

  const link = getDocumentShareableLink(doc);
  let copied = false;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(link);
      copied = true;
    } else {
      const input = document.createElement('textarea');
      input.value = link;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      copied = document.execCommand('copy');
      input.remove();
    }
  } catch (err) {
    console.warn('[DocViewer] Clipboard writeText failed:', err);
    window.prompt(choose('انسخ رابط Google Drive من هنا:', 'Copy Google Drive link:'), link);
    copied = true;
  }

  if (copied) {
    if (btnElement) {
      const originalHtml = btnElement.innerHTML;
      btnElement.innerHTML = `${icon('check', 14)} <span style="font-size:11px;font-weight:700;">${choose('تم النسخ', 'Copied')}</span>`;
      btnElement.style.color = 'var(--mint-strong, #10b981)';
      btnElement.style.transition = 'all 0.2s ease';
      setTimeout(() => {
        btnElement.innerHTML = originalHtml;
        btnElement.style.color = '';
      }, 2200);
    }
    const isDemo = isDemoSession() || (doc && (String(doc.id).startsWith('doc_demo') || doc.isDemo || String(doc.driveFileId || '').startsWith('demo_')));
    showToast(choose(
      isDemo ? `تم نسخ رابط المستند بنجاح` : `تم نسخ رابط المخرج الهندسي في Google Drive بنجاح`,
      isDemo ? `Document link copied successfully` : `Google Drive deliverable link copied`
    ));
  }
}

/**
 * Universal Document Downloader
 */
export async function downloadDocument(docId) {
  if (!docId) return;

  let doc = (state.data?.documents || []).find(d => d.id === docId);
  if (!doc) {
    try {
      const res = await api(`/api/documents/${encodeURIComponent(docId)}`);
      if (res && res.document) doc = res.document;
    } catch (_) {}
  }

  if (!doc) {
    showToast(choose('المستند غير موجود أو تم نقله لسلة المهملات.', 'Document not found.'), true);
    return;
  }

  showToast(choose(`جاري بدء تحميل "${doc.originalName}"...`, `Starting download of "${doc.originalName}"...`));
  const safeDownloadName = (doc.originalName || 'document').replace(/[/\\:*?"<>|\x00-\x1f]/g, '_');
  const isDemo = isDemoSession() || (String(doc.id).startsWith('doc_demo') || doc.isDemo || doc.projectId?.startsWith('prj_demo_'));

  // 1. Authenticated binary retrieval via API stream/download proxy (or direct demo asset)
  try {
    let blob = null;
    const downloadEndpoint = doc.id && !isDemo
      ? buildApiDocumentUrl(doc.id, '?download=1')
      : getRealAssetUrl(doc);

    if (downloadEndpoint && !isGoogleDriveOrDocsHost(parseSafeHttpUrl(downloadEndpoint)?.hostname)) {
      try {
        const needsCreds = downloadEndpoint.includes('/api/');
        const res = await fetch(downloadEndpoint, needsCreds ? { credentials: 'include' } : undefined);
        if (res.status === 410) {
          if (Array.isArray(state.data?.documents)) {
            state.data.documents = state.data.documents.filter(d => d.id !== doc.id);
          }
          showToast(choose(
            'تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.',
            'This file was deleted from Google Drive and the list has been synced.'
          ), true);
          if (typeof window.render === 'function') window.render();
          return;
        }
        if (res.ok) {
          blob = await res.blob();
        }
      } catch (e) {
        console.warn('[DocViewer] Real asset fetch error:', e);
      }
    }

    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      _downloadBlobUrls.add(blobUrl);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = safeDownloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => {
        try { URL.revokeObjectURL(blobUrl); } catch (_) {}
        _downloadBlobUrls.delete(blobUrl);
      }, 30000);
      showToast(choose(`تم تنزيل المستند الأصلي "${doc.originalName}" بنجاح`, `Downloaded "${doc.originalName}" successfully`));
      return;
    }

    // 2. Fallback: validated Google Drive link or API download URL
    const driveId = (doc.driveFileId && !String(doc.driveFileId).startsWith('demo_') && doc.driveFileId !== GDRIVE_ROOT_FOLDER_ID)
      ? doc.driveFileId
      : extractDriveFileIdFromUrl(doc.diskFilename || doc.disk_filename || '');
    if (driveId) {
      const directDownloadUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`;
      const a = document.createElement('a');
      a.href = directDownloadUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.download = safeDownloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(choose(`تم بدء تنزيل "${doc.originalName}" من Google Drive بنجاح.`, `Downloaded "${doc.originalName}" from Google Drive.`));
      return;
    }

    window.open(buildApiDocumentUrl(doc.id, '?download=1'), '_blank');
    showToast(choose(`تم بدء تنزيل "${doc.originalName}" بنجاح.`, `Downloaded "${doc.originalName}" successfully.`));
  } catch (err) {
    console.error('[DocViewer] Local download creation failed:', err);
    window.open(buildApiDocumentUrl(doc.id, '?download=1'), '_blank');
  }
}

const _activeBlobUrls = new Set();
const _downloadBlobUrls = new Set();
let _previewOpenerEl = null;

export function registerActiveBlobUrl(url) {
  if (url && typeof url === 'string' && url.startsWith('blob:')) {
    _activeBlobUrls.add(url);
  }
}

export function revokeAllActiveBlobUrls() {
  if (typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') return;
  _activeBlobUrls.forEach(url => {
    try {
      URL.revokeObjectURL(url);
    } catch (_) {}
  });
  _activeBlobUrls.clear();
}

function isUrlHeldInBlobCache(url) {
  if (!url) return false;
  for (const entry of docBlobManager.cache.values()) {
    if (entry?.url === url) return true;
  }
  return false;
}

async function fetchDocumentStreamBlob(doc, signal = null) {
  const assetUrl = getRealAssetUrl(doc);
  if (!assetUrl) return { ok: false, error: 'Missing asset URL' };

  if (assetUrl.startsWith('blob:')) {
    return { ok: true, blobUrl: assetUrl, blob: null, fromCache: true };
  }

  const parsed = parseSafeHttpUrl(assetUrl);
  if (parsed && isGoogleDriveOrDocsHost(parsed.hostname)) {
    return { ok: false, error: 'External Drive link cannot be fetched directly' };
  }

  const cacheKey = doc.id || doc.originalName;
  const cached = cacheKey ? docBlobManager.get(cacheKey) : null;
  if (cached && cached.startsWith('blob:')) {
    return { ok: true, blobUrl: cached, blob: null, fromCache: true };
  }

  const needsCreds = assetUrl.includes('/api/');
  const res = await fetch(assetUrl, {
    ...(needsCreds ? { credentials: 'include' } : {}),
    ...(signal ? { signal } : {})
  });
  if (!res.ok) {
    if (res.status === 410) {
      if (doc?.id && Array.isArray(state.data?.documents)) {
        state.data.documents = state.data.documents.filter(d => d.id !== doc.id);
      }
      showToast(choose(
        'تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.',
        'This file was deleted from Google Drive and the list has been synced.'
      ), true);
      if (typeof window.render === 'function') window.render();
      return {
        ok: false,
        status: 410,
        missingInDrive: true,
        error: choose('تم حذف هذا الملف من Google Drive', 'File deleted from Google Drive')
      };
    }
    return { ok: false, status: res.status, error: `HTTP ${res.status}` };
  }
  const rawBlob = await res.blob();
  const headerMime = (res.headers?.get?.('content-type') || '').split(';')[0].trim().toLowerCase();
  const inferredMime = inferPlayableMimeType(doc.originalName, rawBlob.type || headerMime || doc.mimeType);
  const needsRewrap = (!rawBlob.type || rawBlob.type === 'application/octet-stream') && Boolean(inferredMime);
  const blob = needsRewrap ? new Blob([rawBlob], { type: inferredMime }) : rawBlob;
  const blobUrl = URL.createObjectURL(blob);
  if (cacheKey) {
    docBlobManager.set(cacheKey, blobUrl, blob.size);
  } else {
    registerActiveBlobUrl(blobUrl);
  }
  return { ok: true, blobUrl, blob, mimeType: blob.type || inferredMime || headerMime || '' };
}

/**
 * Enterprise Safe Modal Closer & Resource Deallocator
 */
export function closeDocumentPreviewModal(fromPopstate = false) {
  const overlay = document.getElementById('preview-modal-overlay');
  if (!overlay) return;

  // 1. Release active media / audio / video hardware decoders
  overlay.querySelectorAll('video, audio').forEach(mediaEl => {
    try {
      mediaEl.pause();
      mediaEl.removeAttribute('src');
      mediaEl.load();
    } catch (_) {}
  });

  // 2. Wipe 2D/3D Canvases to release GPU backing stores
  overlay.querySelectorAll('canvas').forEach(cvs => {
    try {
      cvs.width = 0;
      cvs.height = 0;
    } catch (_) {}
  });

  // 3. Clear all active Iframes and embedded Objects to free child process heaps
  overlay.querySelectorAll('iframe, object').forEach(el => {
    try {
      el.src = 'about:blank';
      el.data = 'about:blank';
    } catch (_) {}
  });

  // 4. Revoke ephemeral preview blob URLs (download blobs & LRU docBlobManager entries remain safe)
  revokeAllActiveBlobUrls();

  // 5. Remove keyboard & popstate listeners + scoped preview timers/aborts
  if (window.__docPreviewKeyHandler) {
    window.removeEventListener('keydown', window.__docPreviewKeyHandler);
    window.__docPreviewKeyHandler = null;
  }

  if (Array.isArray(window.__docPreviewCleanups)) {
    window.__docPreviewCleanups.forEach(fn => {
      try { fn(); } catch (_) {}
    });
    window.__docPreviewCleanups = [];
  }

  overlay.style.display = 'none';
  overlay.innerHTML = '';
  document.body.style.overflow = '';

  if (!fromPopstate) {
    closeModal(true, false);
  }

  const returnTarget = _previewOpenerEl;
  _previewOpenerEl = null;
  if (returnTarget && typeof returnTarget.focus === 'function' && returnTarget.isConnected) {
    try { returnTarget.focus({ preventScroll: true }); } catch (_) {}
  }
}

/**
 * Injects responsive CSS rules optimized for mobile (iOS/Android), tablet and desktop
 */
function ensureDocViewerStyles() {
  if (document.getElementById('darc-doc-viewer-responsive-styles')) return;
  const style = document.createElement('style');
  style.id = 'darc-doc-viewer-responsive-styles';
  style.textContent = `
    #preview-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(8, 14, 18, 0.92);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(0px, 1.5vw, 16px);
      box-sizing: border-box;
      animation: docModalFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes docModalFadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }
    .doc-modal-container {
      background: var(--surface, #ffffff);
      width: 100%;
      max-width: 1280px;
      height: 94vh;
      border-radius: 16px;
      box-shadow: 0 30px 80px rgba(0,0,0,0.6);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--line, #e2e8f0);
    }
    @media (max-width: 768px) {
      #preview-modal-overlay {
        padding: 0 !important;
      }
      .doc-modal-container {
        height: 100vh !important;
        height: 100dvh !important;
        max-width: 100vw !important;
        border-radius: 0 !important;
        border: none !important;
      }
      .doc-modal-header {
        padding: 8px 10px !important;
        gap: 6px !important;
      }
      .doc-modal-header h3 {
        font-size: 13px !important;
      }
      .doc-modal-header-actions {
        width: 100%;
        justify-content: flex-end;
      }
      .doc-modal-header-actions .btn span.btn-label {
        display: none !important;
      }
      .doc-modal-header-actions .btn {
        padding: 6px 10px !important;
        min-height: 44px !important;
      }
      #close-doc-preview-btn {
        min-width: 44px !important;
        min-height: 44px !important;
      }
    }
    [dir="rtl"] #video-playback-rate,
    [dir="rtl"] .doc-viewer-select {
      padding-inline: 10px 28px !important;
      background-position: left 8px center !important;
    }
    /* Touch momentum scrolling */
    .touch-scroll {
      -webkit-overflow-scrolling: touch;
      overflow-scrolling: touch;
    }
    /* Custom clean scrollbars */
    .doc-custom-scrollbar::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    .doc-custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.05);
    }
    .doc-custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(13, 98, 105, 0.35);
      border-radius: 3px;
    }
    .doc-custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(13, 98, 105, 0.6);
    }
  `;
  document.head.appendChild(style);
}

/**
 * Lightweight, non-blocking ASCII DXF parser for AutoCAD blueprints
 */
export function parseDxfAscii(text) {
  if (!text || typeof text !== 'string') return null;
  if (text.startsWith('AutoCAD Binary DXF')) return null;
  const lines = text.split(/\r?\n/);
  if (lines.length < 4) return null;

  const entities = [];
  const layers = new Set();
  let inEntities = false;
  let currentEntity = null;

  for (let i = 0; i < lines.length - 1; i += 2) {
    const rawCode = lines[i].trim();
    const rawVal = lines[i + 1]?.trim() || '';
    const c = parseInt(rawCode, 10);
    if (isNaN(c)) continue;

    if (c === 0) {
      if (rawVal === 'SECTION') {
        // Section start
      } else if (rawVal === 'ENDSEC') {
        if (inEntities && currentEntity) entities.push(currentEntity);
        currentEntity = null;
        inEntities = false;
      } else if (rawVal === 'EOF') {
        break;
      } else if (inEntities) {
        if (currentEntity) entities.push(currentEntity);
        currentEntity = { type: rawVal, layer: '0' };
      }
    } else if (c === 2 && rawVal === 'ENTITIES') {
      inEntities = true;
    } else if (inEntities && currentEntity) {
      if (c === 8) {
        currentEntity.layer = rawVal || '0';
        layers.add(currentEntity.layer);
      } else if (c === 10) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.x1 = n;
      } else if (c === 20) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.y1 = n;
      } else if (c === 11) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.x2 = n;
      } else if (c === 21) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.y2 = n;
      } else if (c === 40) {
        const n = Number(rawVal);
        if (Number.isFinite(n) && n >= 0) currentEntity.radius = n;
      } else if (c === 50) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.startAngle = n;
      } else if (c === 51) {
        const n = Number(rawVal);
        if (Number.isFinite(n)) currentEntity.endAngle = n;
      } else if (c === 62) {
        const col = parseInt(rawVal, 10);
        if (Number.isInteger(col)) currentEntity.colorIndex = col;
      } else if (c === 1) {
        currentEntity.text = rawVal;
      }
    }
  }
  if (inEntities && currentEntity) entities.push(currentEntity);
  if (entities.length > 0 && layers.size === 0) layers.add('0');
  return { entities, layers: Array.from(layers) };
}

export function computeDxfBounds(entities) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const e of (Array.isArray(entities) ? entities : [])) {
    if (!e || typeof e !== 'object') continue;
    if (Number.isFinite(e.x1)) {
      minX = Math.min(minX, e.x1);
      maxX = Math.max(maxX, e.x1);
    }
    if (Number.isFinite(e.y1)) {
      minY = Math.min(minY, e.y1);
      maxY = Math.max(maxY, e.y1);
    }
    if (Number.isFinite(e.x2)) {
      minX = Math.min(minX, e.x2);
      maxX = Math.max(maxX, e.x2);
    }
    if (Number.isFinite(e.y2)) {
      minY = Math.min(minY, e.y2);
      maxY = Math.max(maxY, e.y2);
    }
  }
  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return { minX: -20, maxX: 20, minY: -15, maxY: 15, width: 40, height: 30 };
  }
  return { minX, maxX, minY, maxY, width: Math.max(1, maxX - minX), height: Math.max(1, maxY - minY) };
}

/**
 * World-Class Universal Document Preview Modal
 * Delivers zero-latency, cross-device native interactive viewers for all critical formats:
 * - PDF Blueprints (Architectural & Engineering drawings)
 * - Excel Sheets (Interactive BOQ Data Grid with multi-sheet tabs and search)
 * - Word Docs (Executive Technical Specifications with section navigation)
 * - PowerPoint Decks (Interactive Architectural Concept Carousel with touch swipe)
 * - AutoCAD DWG/CAD (Interactive 2D Vector CAD Canvas with grid & layers)
 * - 4K Renders & Images (Multi-touch pan, pinch-to-zoom & rotation)
 * - 4K Site Walkthroughs (HTML5 Video with speed & timestamp chips)
 * - ZIP Packages (Deliverables manifest & instant download)
 */
export async function openDocumentPreviewModal(docId) {
  if (!docId) return;

  ensureDocViewerStyles();

  let doc = (state.data?.documents || []).find(d => d.id === docId);
  if (!doc) {
    try {
      const fetched = await api(`/api/documents/${encodeURIComponent(docId)}`);
      if (fetched && (fetched.id || fetched.document?.id)) {
        doc = fetched.document || fetched;
        if (state.data && !state.data.documents) state.data.documents = [];
        if (state.data?.documents) state.data.documents.push(doc);
      }
    } catch (err) {
      console.warn('[DocViewer] Failed to fetch doc on demand:', err);
    }
  }

  if (!doc) {
    showToast(choose('المستند غير موجود أو تم نقله لسلة المهملات.', 'Document not found.'), true);
    return;
  }

  const ext = (doc.originalName || '').split('.').pop()?.toLowerCase() || '';
  const fmt = getFileFormatInfo(doc.originalName, doc.mimeType);
  const version = extractDrawingVersion(doc.originalName) || 'V1';
  const discKey = detectDocumentDiscipline(doc);
  const disc = getDisciplineInfo(discKey);
  const sizeFormatted = doc.size > 1024 * 1024
    ? (doc.size / (1024 * 1024)).toFixed(1) + ' MB'
    : Math.round((doc.size || 0) / 1024) + ' KB';

  const isPdf = ext === 'pdf' || fmt.isPdf;
  const isCad = ['dwg', 'dxf'].includes(ext) || fmt.isCad;
  const isBim = ['rvt', 'rfa', 'ifc', 'skp', 'pln', '3ds'].includes(ext) || fmt.isBim;
  const isCsv = ext === 'csv' || (doc.mimeType && doc.mimeType.includes('csv'));
  const isExcel = (['xlsx', 'xls'].includes(ext) || fmt.isExcel) && !isCsv;
  const isWord = ['docx', 'doc', 'rtf', 'odt'].includes(ext) || fmt.isWord;
  const isPpt = ['pptx', 'ppt', 'key'].includes(ext) || fmt.isPpt;
  const isZip = ['zip', 'rar', '7z', 'tar'].includes(ext) || fmt.isZip;
  const isImg = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'heic', 'heif', 'gif', 'bmp', 'tif', 'tiff'].includes(ext) || fmt.isImg;
  const isVideo = ['mp4', 'webm', 'mov', 'm4v', 'ogv'].includes(ext) || (doc.mimeType && doc.mimeType.startsWith('video/'));
  const isAudio = ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac'].includes(ext) || (doc.mimeType && doc.mimeType.startsWith('audio/'));
  const isText = ['txt', 'json', 'md', 'log', 'xml', 'yaml', 'yml', 'ics', 'vcf', 'sql', 'css', 'scss', 'ts', 'py', 'ini'].includes(ext) || (doc.mimeType && doc.mimeType.startsWith('text/') && !isCsv);

  const isDemo = isDemoSession() || (doc && (String(doc.id).startsWith('doc_demo') || doc.isDemo || doc.projectId?.startsWith('prj_demo_')));
  const shareLink = getDocumentShareableLink(doc);

  // Google Drive Direct Embed Resolver (strict URL validation)
  const rawDriveId = doc.driveFileId || doc.drive_file_id;
  let gdriveEmbedUrl = null;
  if (rawDriveId && !String(rawDriveId).startsWith('demo_') && String(rawDriveId).length >= 20 && rawDriveId !== GDRIVE_ROOT_FOLDER_ID) {
    gdriveEmbedUrl = `https://drive.google.com/file/d/${encodeURIComponent(rawDriveId)}/preview`;
  } else {
    const rawTarget = doc.diskFilename || doc.disk_filename || doc.viewLink || doc.webViewLink || doc.url || '';
    const extractedDriveId = extractDriveFileIdFromUrl(rawTarget);
    if (extractedDriveId) {
      gdriveEmbedUrl = `https://drive.google.com/file/d/${encodeURIComponent(extractedDriveId)}/preview`;
    }
  }

  let overlay = document.getElementById('preview-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'preview-modal-overlay';
    document.body.appendChild(overlay);
  }
  const wasAlreadyOpen = overlay.style.display === 'flex' && overlay.innerHTML.trim() !== '';
  if (!wasAlreadyOpen) {
    _previewOpenerEl = document.activeElement;
    pushModalHistory('doc-preview');
  }
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', doc.originalName || choose('معاينة المستند', 'Document preview'));

  // Render Responsive Modal Shell
  overlay.innerHTML = `
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${fmt.bg};color:${fmt.color};border:1px solid ${fmt.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${fmt.ext}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(doc.originalName)}">
              ${esc(doc.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${version}</span>
              <span>•</span>
              <span style="background:${disc.bg};color:${disc.color};border:1px solid ${disc.border};padding:1px 6px;border-radius:4px;font-weight:800;">${choose(disc.labelAr, disc.labelEn)}</span>
              <span>•</span>
              <span>${sizeFormatted}</span>
              <span>•</span>
              <span class="status-badge ${esc(doc.status || 'draft')}" style="font-size:10px;padding:2px 7px;">${esc(statusText(doc.status || 'draft'))}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons (Responsive on Mobile) -->
        <div class="doc-modal-header-actions" style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
          <!-- Dual Engine Switcher -->
          <div class="doc-viewer-engine-switch" style="display:inline-flex;align-items:center;background:var(--surface-soft, #f1f5f9);border:1px solid var(--line, #e2e8f0);border-radius:8px;padding:2px;gap:2px;">
            <button type="button" class="btn btn-sm" id="btn-engine-native" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:var(--brand-teal, #0d6269);color:#ffffff;transition:all 0.15s;" title="${choose('عرض بالمستعرض المدمج فائق الدقة', 'View in Native High-Fidelity Viewer')}">
              ${choose('المستعرض المدمج', 'Native')}
            </button>
            <button type="button" class="btn btn-sm" id="btn-engine-drive" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:transparent;color:var(--ink-soft, #475569);transition:all 0.15s;" title="${choose('عرض بتضمين Google Drive', 'View in Google Drive Viewer')}">
              Google Drive
            </button>
          </div>

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${choose(isDemo ? 'نسخ رابط المستند' : 'نسخ رابط Google Drive', isDemo ? 'Copy Document Link' : 'Copy Drive Link')}">
            ${icon('link', 14)} <span class="btn-label">${choose('نسخ الرابط', 'Copy Link')}</span>
          </button>
          <a href="${esc(shareLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${choose(isDemo ? 'فتح المستند' : 'فتح في Google Drive', isDemo ? 'Open Document' : 'Open in Drive')}">
            ${icon('external', 13)} <span class="btn-label">${isDemo ? choose('فتح الملف', 'Open File') : 'Google Drive'}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${choose('تحميل المخطط', 'Download')}">
            ${icon('download', 14)} <span class="btn-label">${choose('تنزيل الملف', 'Download')}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${choose('إغلاق', 'Close')}" title="${choose('إغلاق (Esc)', 'Close (Esc)')}">
            ${icon('close', 18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `;

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Wire Keyboard Escape Listener
  if (window.__docPreviewKeyHandler) {
    window.removeEventListener('keydown', window.__docPreviewKeyHandler);
  }
  window.__docPreviewKeyHandler = (e) => {
    if (e.key === 'Escape') closeDocumentPreviewModal();
  };
  window.addEventListener('keydown', window.__docPreviewKeyHandler);

  // Wire Header Actions
  document.getElementById('modal-copy-link-btn')?.addEventListener('click', (e) => {
    handleCopyDocLink(doc, e.currentTarget);
  });
  document.getElementById('modal-download-btn')?.addEventListener('click', () => {
    downloadDocument(doc.id);
  });
  document.getElementById('close-doc-preview-btn')?.addEventListener('click', () => closeDocumentPreviewModal(false));
  document.getElementById('close-doc-preview-btn')?.focus({ preventScroll: true });

  overlay.onclick = (e) => {
    if (e.target === overlay) closeDocumentPreviewModal(false);
  };

  const viewport = document.getElementById('doc-viewer-viewport');
  if (!viewport) return;

  function cleanupActivePreview() {
    viewport.querySelectorAll('video, audio').forEach(mediaEl => {
      try {
        mediaEl.pause();
        mediaEl.removeAttribute('src');
        mediaEl.load();
      } catch (_) {}
    });
    viewport.querySelectorAll('iframe, object').forEach(el => {
      try {
        el.src = 'about:blank';
        el.data = 'about:blank';
      } catch (_) {}
    });
    if (Array.isArray(window.__docPreviewCleanups)) {
      window.__docPreviewCleanups.forEach(fn => {
        try { fn(); } catch (_) {}
      });
      window.__docPreviewCleanups = [];
    }
    for (const url of Array.from(_activeBlobUrls)) {
      if (!isUrlHeldInBlobCache(url)) {
        try { URL.revokeObjectURL(url); } catch (_) {}
        _activeBlobUrls.delete(url);
      }
    }
  }

  function setEngine(engine) {
    const btnNative = document.getElementById('btn-engine-native');
    const btnDrive = document.getElementById('btn-engine-drive');

    if (btnNative && btnDrive) {
      if (engine === 'native') {
        btnNative.style.background = 'var(--brand-teal, #0d6269)';
        btnNative.style.color = '#ffffff';
        btnDrive.style.background = 'transparent';
        btnDrive.style.color = 'var(--ink-soft, #475569)';
      } else {
        btnDrive.style.background = 'var(--brand-teal, #0d6269)';
        btnDrive.style.color = '#ffffff';
        btnNative.style.background = 'transparent';
        btnNative.style.color = 'var(--ink-soft, #475569)';
      }
    }

    cleanupActivePreview();
    viewport.innerHTML = '';

    if (engine === 'drive') {
      renderDriveEngine();
    } else {
      renderNativeEngine();
    }
  }

  function renderDriveEngine() {
    if (gdriveEmbedUrl) {
      viewport.innerHTML = `
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${choose('مستعرض Google Drive السحابي الرسمي', 'Official Google Drive Cloud Viewer')}</span>
            </div>
            <a href="${esc(shareLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${icon('external', 12)} ${choose('فتح في علامة تبويب جديدة', 'Open in New Tab')}
            </a>
          </div>
          <iframe 
            src="${esc(gdriveEmbedUrl)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `;
    } else {
      viewport.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${icon('external', 36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${choose('معاينة Google Drive السحابية', 'Google Drive Cloud Preview')}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${choose('هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.', 'This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.')}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${icon('eye', 13)} <span>${choose('العودة للمستعرض المدمج', 'Back to Native Viewer')}</span>
              </button>
              <a href="${esc(shareLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${icon('external', 13)} <span>${choose('مجلد Google Drive', 'Google Drive Folder')}</span>
              </a>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btn-revert-native')?.addEventListener('click', () => setEngine('native'));
    }
  }

  function renderHonestFileCard({ title, subtitle, headerBg, badgeText, noteText, primaryDownloadLabel }) {
    const uploadDate = dateLabel(doc.createdAt || doc.created_at || doc.uploadedAt);
    const statusKey = doc.status || 'draft';
    const cardThumbSrc = (doc.id && !isDemo) ? buildApiDocumentUrl(doc.id, '?thumbnail=1&size=800') : '';
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${headerBg};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${headerBg};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${esc(badgeText)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(doc.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${esc(subtitle)} • ${esc(sizeFormatted)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${headerBg};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${icon('download', 13)} ${esc(primaryDownloadLabel || choose('تنزيل الملف الأصلي', 'Download Original'))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${cardThumbSrc ? `<img id="honest-card-thumb" src="${esc(cardThumbSrc)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />` : ''}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${fmt.bg};color:${fmt.color};border:2px solid ${fmt.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${esc(fmt.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${esc(title || doc.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${esc(noteText)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${choose('الإصدار', 'Revision')}</div><div style="font-weight:800;">${esc(version)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${choose('الحجم', 'Size')}</div><div style="font-weight:800;">${esc(sizeFormatted)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${choose('التخصص', 'Discipline')}</div><div style="font-weight:800;">${esc(choose(disc.labelAr, disc.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${choose('الحالة', 'Status')}</div><div><span class="status-badge ${esc(statusKey)}" style="font-size:10px;padding:2px 8px;">${esc(statusText(statusKey))}</span></div></div>
              ${uploadDate ? `<div><div style="color:var(--muted, #64748b);font-size:11px;">${choose('التاريخ', 'Date')}</div><div style="font-weight:700;">${esc(uploadDate)}</div></div>` : ''}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${icon('download', 14)} ${esc(primaryDownloadLabel || choose('تنزيل الملف', 'Download File'))} (${esc(sizeFormatted)})
              </button>
              ${gdriveEmbedUrl ? `
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${icon('external', 14)} ${choose('عرض عبر Google Drive', 'Preview via Google Drive')}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
    const honestThumb = document.getElementById('honest-card-thumb');
    const honestBadge = document.getElementById('honest-card-badge');
    if (honestThumb) {
      honestThumb.addEventListener('load', () => {
        honestThumb.style.display = 'block';
        if (honestBadge) honestBadge.style.display = 'none';
      });
      honestThumb.addEventListener('error', () => honestThumb.remove());
    }
    document.getElementById('honest-card-header-dl')?.addEventListener('click', () => downloadDocument(doc.id));
    document.getElementById('honest-card-cta-dl')?.addEventListener('click', () => downloadDocument(doc.id));
    document.getElementById('honest-card-drive-btn')?.addEventListener('click', () => setEngine('drive'));
  }

  async function fetchBoundedText(url, signal, maxBytes = 512 * 1024) {
    const isApiUrl = url.includes('/api/');
    const res = await fetch(url, {
      ...(isApiUrl ? { credentials: 'include', headers: { Range: `bytes=0-${maxBytes - 1}` } } : {}),
      signal
    });
    if (!res.ok && res.status !== 206) {
      throw new Error(`HTTP ${res.status}`);
    }
    if (!res.body || typeof res.body.getReader !== 'function') {
      const fullText = await res.text();
      return { text: fullText.slice(0, maxBytes), truncated: fullText.length > maxBytes };
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let text = '';
    let totalBytes = 0;
    let truncated = res.status === 206;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.byteLength) {
          const remaining = maxBytes - totalBytes;
          if (value.byteLength >= remaining) {
            text += decoder.decode(value.subarray(0, remaining), { stream: false });
            totalBytes += remaining;
            truncated = true;
            try { await reader.cancel(); } catch (_) {}
            break;
          }
          totalBytes += value.byteLength;
          text += decoder.decode(value, { stream: true });
        }
      }
      if (!truncated) text += decoder.decode();
    } finally {
      try { reader.releaseLock(); } catch (_) {}
    }
    return { text, truncated };
  }

  function renderNativeEngine() {
    const previewAbort = new AbortController();
    window.__docPreviewCleanups = window.__docPreviewCleanups || [];
    window.__docPreviewCleanups.push(() => previewAbort.abort());

  // ═════════════════════════════════════════════════════════════════════════════
  // 1. RENDER PDF ARCHITECTURAL BLUEPRINTS
  // ═════════════════════════════════════════════════════════════════════════════
  if (isPdf) {
    const docStatus = doc.status || 'draft';
    const stampLabel = isDemo
      ? choose('عينة استعراضية معتمدة', 'Demo Showcase Blueprint')
      : statusText(docStatus);

    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${choose('عارض مستندات PDF', 'PDF Document Viewer')}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${esc(stampLabel)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${choose('نافذة كاملة مستقلة', 'Full Window')}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${icon('download', 12)} ${choose('تنزيل PDF', 'Download PDF')}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${choose('جارٍ تحميل مستند PDF...', 'Loading PDF document...')}
          </div>
        </div>
      </div>
    `;

    let resolvedPdfUrl = isDemo ? getRealAssetUrl(doc) : '';
    const openPdfNewTab = () => {
      if (!isDemo) {
        // Omit noreferrer for first-party api.darc-design.bond so Safari/Firefox send SameSite=Strict session cookie
        window.open(buildApiDocumentUrl(doc.id, '?stream=1'), '_blank');
        return;
      }
      const target = resolvedPdfUrl || buildApiDocumentUrl(doc.id, '?stream=1');
      if (!target) return;
      if (target.startsWith('blob:') || target.includes('/api/')) {
        window.open(target, '_blank');
      } else {
        window.open(target, '_blank', 'noopener,noreferrer');
      }
    };

    document.getElementById('pdf-open-newtab')?.addEventListener('click', openPdfNewTab);
    document.getElementById('pdf-download-btn')?.addEventListener('click', () => {
      downloadDocument(doc.id);
    });

    const mountPdfUrl = (pdfUrl) => {
      const container = document.getElementById('pdf-frame-container');
      if (!container || !container.isConnected) return;
      resolvedPdfUrl = pdfUrl;
      const hashParams = '#toolbar=1&navpanes=1&scrollbar=1';
      const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '') : '';
      const isTouchOrMobilePdf = /iPad|iPhone|iPod|Android/i.test(ua) ||
        (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
        (typeof window !== 'undefined' && window.innerWidth <= 768);
      const mobileBanner = isTouchOrMobilePdf ? `
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${choose('على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.', 'On iOS/mobile browsers, inline PDF preview may show page 1 only.')}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${choose('فتح PDF الكامل', 'Open Full PDF')}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${choose('تنزيل', 'Download')}</button>
          </div>
        </div>
      ` : '';
      container.style.flexDirection = 'column';
      container.innerHTML = `
        ${mobileBanner}
        <iframe
          id="pdf-native-frame"
          src="${esc(pdfUrl)}${hashParams}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${esc(doc.originalName)}"
          allow="fullscreen"
        ></iframe>
      `;
      document.getElementById('pdf-mobile-open-btn')?.addEventListener('click', openPdfNewTab);
      document.getElementById('pdf-mobile-dl-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    };

    const renderPdfFallback = () => {
      const container = document.getElementById('pdf-frame-container');
      if (!container || !container.isConnected) return;
      container.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
          <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
            ${choose('تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.', 'Could not load embedded PDF preview. You can download it directly or open it via Google Drive.')}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
              ${icon('download', 14)} ${choose('تنزيل PDF', 'Download PDF')}
            </button>
            ${gdriveEmbedUrl ? `
              <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                ${icon('external', 14)} ${choose('عرض عبر Google Drive', 'Open in Drive')}
              </button>
            ` : ''}
          </div>
        </div>
      `;
      document.getElementById('pdf-fallback-dl')?.addEventListener('click', () => downloadDocument(doc.id));
      document.getElementById('pdf-fallback-drive')?.addEventListener('click', () => setEngine('drive'));
    };

    if (isDemo && resolvedPdfUrl) {
      mountPdfUrl(resolvedPdfUrl);
    } else {
      fetchDocumentStreamBlob(doc, previewAbort.signal)
        .then((res) => {
          if (previewAbort.signal.aborted) return;
          if (res.ok && res.blobUrl) {
            let pdfSrc = res.blobUrl;
            if (res.blob && res.blob.type !== 'application/pdf') {
              const typedPdf = new Blob([res.blob], { type: 'application/pdf' });
              pdfSrc = URL.createObjectURL(typedPdf);
              registerActiveBlobUrl(pdfSrc);
            }
            mountPdfUrl(pdfSrc);
          } else {
            renderPdfFallback();
          }
        })
        .catch(() => {
          if (!previewAbort.signal.aborted) renderPdfFallback();
        });
    }
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 2. RENDER 4K ARCHITECTURAL RENDERS & IMAGES (WITH PINCH-ZOOM & CLAMPED PAN)
  // ═════════════════════════════════════════════════════════════════════════════
  if (isImg) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${choose('تكبير', 'Zoom In')}">${icon('plus', 14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${choose('تصغير', 'Zoom Out')}">${icon('minus', 14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${choose('تدوير 90 درجة', 'Rotate 90')}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${choose('إعادة ضبط', 'Reset')}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${choose('جارٍ تحميل الصورة...', 'Loading image...')}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${esc(doc.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;

    let scale = 1;
    let rotation = 0;
    let panX = 0;
    let panY = 0;
    let isPanning = false;
    let startX = 0;
    let startY = 0;
    const activePointers = new Map();
    let pinchStartDist = 0;
    let pinchStartScale = 1;

    const img = document.getElementById('active-preview-img');
    const loadingEl = document.getElementById('img-loading-state');
    const zoomText = document.getElementById('img-zoom-level');
    const viewportBox = document.getElementById('img-pan-viewport');

    function clampPan() {
      const vw = viewportBox?.clientWidth || 800;
      const vh = viewportBox?.clientHeight || 600;
      const maxX = Math.max(160, vw * Math.max(1, scale) * 0.65);
      const maxY = Math.max(160, vh * Math.max(1, scale) * 0.65);
      panX = Math.max(-maxX, Math.min(maxX, panX));
      panY = Math.max(-maxY, Math.min(maxY, panY));
    }

    function updateTransform() {
      clampPan();
      if (img) {
        img.style.transform = `translate(${panX}px, ${panY}px) scale(${scale}) rotate(${rotation}deg)`;
      }
      if (zoomText) {
        zoomText.textContent = `${Math.round(scale * 100)}%`;
      }
    }

    const renderImgError = () => {
      if (!loadingEl || !loadingEl.isConnected) return;
      if (img) img.style.display = 'none';
      loadingEl.style.display = 'block';
      loadingEl.innerHTML = `
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${choose('تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.', 'This image format cannot be rendered natively in this browser. Download the original file.')}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${icon('download', 13)} ${choose('تنزيل الصورة', 'Download Image')}</button>
        </div>
      `;
      document.getElementById('img-error-dl')?.addEventListener('click', () => downloadDocument(doc.id));
    };

    const fetchThumbnailFallback = async () => {
      if (isDemo || !doc.id || previewAbort.signal.aborted) return false;
      try {
        const thumbRes = await fetch(buildApiDocumentUrl(doc.id, '?thumbnail=1&size=1600'), {
          credentials: 'include',
          signal: previewAbort.signal
        });
        if (!thumbRes.ok) return false;
        const rawThumbBlob = await thumbRes.blob();
        const thumbBlob = (!rawThumbBlob.type || rawThumbBlob.type === 'application/octet-stream')
          ? new Blob([rawThumbBlob], { type: 'image/jpeg' })
          : rawThumbBlob;
        if (previewAbort.signal.aborted || !img || !img.isConnected) return false;
        const thumbUrl = URL.createObjectURL(thumbBlob);
        registerActiveBlobUrl(thumbUrl);
        img.src = thumbUrl;
        return true;
      } catch (_) {
        return false;
      }
    };

    const isNonWebRaster = ['heic', 'heif', 'tif', 'tiff'].includes(ext);
    let triedThumbFallback = false;

    if (img) {
      img.addEventListener('load', () => {
        if (previewAbort.signal.aborted || !img.isConnected) return;
        scale = 1;
        rotation = 0;
        panX = 0;
        panY = 0;
        updateTransform();
        img.style.display = 'block';
        if (loadingEl && loadingEl.isConnected) loadingEl.style.display = 'none';
      });
      img.addEventListener('error', async () => {
        if (previewAbort.signal.aborted) return;
        if (!triedThumbFallback && !isDemo) {
          triedThumbFallback = true;
          const ok = await fetchThumbnailFallback();
          if (ok) return;
        }
        renderImgError();
      });
    }

    (async () => {
      // Chrome/Firefox/Edge cannot decode HEIC/TIFF natively: prefer Drive JPEG thumbnail first for non-Safari
      const isSafari = typeof navigator !== 'undefined' && /^((?!chrome|android).)*safari/i.test(navigator.userAgent || '');
      if (isNonWebRaster && !isSafari && !isDemo) {
        triedThumbFallback = true;
        const thumbOk = await fetchThumbnailFallback();
        if (thumbOk) return;
      }

      const res = await fetchDocumentStreamBlob(doc, previewAbort.signal);
      if (previewAbort.signal.aborted || !img || !img.isConnected) return;
      if (res.ok && res.blobUrl) {
        let finalImgSrc = res.blobUrl;
        if (ext === 'svg' && res.blob && res.blob.type !== 'image/svg+xml') {
          const svgBlob = new Blob([res.blob], { type: 'image/svg+xml' });
          finalImgSrc = URL.createObjectURL(svgBlob);
          registerActiveBlobUrl(finalImgSrc);
        }
        img.src = finalImgSrc;
      } else if (isDemo) {
        img.src = getRealAssetUrl(doc);
      } else {
        if (!triedThumbFallback) {
          triedThumbFallback = true;
          const ok = await fetchThumbnailFallback();
          if (ok) return;
        }
        renderImgError();
      }
    })().catch(() => renderImgError());

    document.getElementById('img-zoom-in')?.addEventListener('click', () => {
      scale = Math.min(5.0, scale + 0.25);
      updateTransform();
    });
    document.getElementById('img-zoom-out')?.addEventListener('click', () => {
      scale = Math.max(0.4, scale - 0.25);
      updateTransform();
    });
    document.getElementById('img-rotate-btn')?.addEventListener('click', () => {
      rotation = (rotation + 90) % 360;
      updateTransform();
    });
    document.getElementById('img-reset-btn')?.addEventListener('click', () => {
      scale = 1;
      rotation = 0;
      panX = 0;
      panY = 0;
      updateTransform();
    });

    if (viewportBox) {
      viewportBox.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.15 : -0.15;
        scale = Math.max(0.4, Math.min(5.0, scale + delta));
        updateTransform();
      }, { passive: false });

      viewportBox.addEventListener('pointerdown', (e) => {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { viewportBox.setPointerCapture(e.pointerId); } catch (_) {}
        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
          pinchStartScale = scale;
          isPanning = false;
        } else if (activePointers.size === 1) {
          isPanning = true;
          startX = e.clientX - panX;
          startY = e.clientY - panY;
          viewportBox.style.cursor = 'grabbing';
        }
      });

      viewportBox.addEventListener('pointermove', (e) => {
        if (activePointers.has(e.pointerId)) {
          activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }
        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (pinchStartDist > 0 && dist > 0) {
            scale = Math.max(0.4, Math.min(5.0, pinchStartScale * (dist / pinchStartDist)));
            updateTransform();
          }
          return;
        }
        if (!isPanning) return;
        panX = e.clientX - startX;
        panY = e.clientY - startY;
        updateTransform();
      });

      const endPan = (e) => {
        activePointers.delete(e.pointerId);
        if (activePointers.size === 1) {
          const remaining = Array.from(activePointers.values())[0];
          isPanning = true;
          startX = remaining.x - panX;
          startY = remaining.y - panY;
        } else {
          isPanning = false;
          pinchStartDist = 0;
          viewportBox.style.cursor = 'grab';
        }
      };
      viewportBox.addEventListener('pointerup', endPan);
      viewportBox.addEventListener('pointercancel', endPan);

      viewportBox.addEventListener('dblclick', () => {
        scale = scale === 1 ? 2 : 1;
        panX = 0;
        panY = 0;
        updateTransform();
      });
    }
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 3. RENDER ARCHITECTURAL WALKTHROUGH VIDEOS
  // ═════════════════════════════════════════════════════════════════════════════
  if (isVideo) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${esc(fmt.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${choose('مشغل الفيديو', 'Video Player')}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${esc(sizeFormatted)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <select id="video-playback-rate" class="doc-viewer-select" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 8px;font-size:11px;font-weight:700;cursor:pointer;">
              <option value="0.75">0.75x</option>
              <option value="1" selected>1.0x ${choose('عادي', 'Normal')}</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2.0x</option>
            </select>
            <button type="button" class="btn btn-sm" id="video-pip-btn" style="background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${icon('eye', 13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${icon('download', 13)} <span>${choose('تنزيل الفيديو', 'Download Video')}</span>
            </button>
          </div>
        </div>

        <div id="video-player-stage" style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden;">
          <div id="video-loading-overlay" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:5;background:rgba(0,0,0,0.45);color:#e2e8f0;font-size:13px;font-weight:700;">
            ${choose('جارٍ تحميل الفيديو...', 'Loading video...')}
          </div>
          <video
            id="darc-main-video-player"
            controls
            autoplay
            playsinline
            webkit-playsinline
            preload="metadata"
            style="max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;outline:none;"
          ></video>
        </div>

        ${isDemo ? `
          <div style="padding:8px 16px;background:rgba(15,23,42,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${icon('pin', 12)} <span>${choose('محطات الجولة:', 'Keyframes:')}</span></span>
            <button type="button" class="video-jump-btn" data-sec="0" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:00 ${choose('المدخل والمجلس', 'Majlis & Entry')}
            </button>
            <button type="button" class="video-jump-btn" data-sec="4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:04 ${choose('الصالة الرئيسية والبهو', 'Main Hall')}
            </button>
            <button type="button" class="video-jump-btn" data-sec="8" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:08 ${choose('المسبح والحديقة الخلفية', 'Courtyard & Pool')}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    const vidEl = document.getElementById('darc-main-video-player');
    if (vidEl) {
      const videoLoadingEl = document.getElementById('video-loading-overlay');
      const hideVideoLoading = () => {
        if (videoLoadingEl && videoLoadingEl.isConnected) videoLoadingEl.style.display = 'none';
      };
      vidEl.addEventListener('loadedmetadata', hideVideoLoading);
      vidEl.addEventListener('canplay', hideVideoLoading);
      vidEl.addEventListener('playing', hideVideoLoading);

      const renderVideoError = () => {
        hideVideoLoading();
        const stage = document.getElementById('video-player-stage');
        if (!stage || !stage.isConnected) return;
        const isMov = ext === 'mov';
        stage.innerHTML = `
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${isMov
              ? choose('هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.', 'This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari.')
              : choose('تعذر تشغيل الفيديو داخل المستعرض.', 'Could not stream video in browser.')}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${icon('download', 13)} ${choose('تنزيل الفيديو', 'Download Video')}</button>
          </div>
        `;
        document.getElementById('video-err-dl')?.addEventListener('click', () => downloadDocument(doc.id));
      };

      if (isDemo) {
        vidEl.src = getRealAssetUrl(doc);
      } else {
        let triedBlobFallback = false;
        vidEl.crossOrigin = 'use-credentials';
        vidEl.poster = buildApiDocumentUrl(doc.id, '?thumbnail=1&size=1600');
        vidEl.addEventListener('error', () => {
          // Only attempt full-blob fallback for smaller videos (<= 25MB) to prevent mobile RAM OOM
          const canBlobFallback = !triedBlobFallback && (!doc.size || doc.size <= 25 * 1024 * 1024);
          if (!canBlobFallback || previewAbort.signal.aborted) {
            renderVideoError();
            return;
          }
          triedBlobFallback = true;
          fetchDocumentStreamBlob(doc, previewAbort.signal)
            .then((res) => {
              if (previewAbort.signal.aborted || !vidEl.isConnected) return;
              if (res.ok && res.blobUrl) {
                vidEl.removeAttribute('crossorigin');
                vidEl.src = res.blobUrl;
              } else {
                renderVideoError();
              }
            })
            .catch(() => renderVideoError());
        });
        vidEl.src = buildApiDocumentUrl(doc.id, '?stream=1');
      }

      document.querySelectorAll('.video-jump-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sec = parseFloat(btn.dataset.sec || '0');
          vidEl.currentTime = sec;
          vidEl.play().catch(() => {});
        });
      });

      document.getElementById('video-playback-rate')?.addEventListener('change', (e) => {
        vidEl.playbackRate = parseFloat(e.target.value || '1');
      });

      document.getElementById('video-pip-btn')?.addEventListener('click', async () => {
        try {
          if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
          } else if (vidEl.requestPictureInPicture) {
            await vidEl.requestPictureInPicture();
          }
        } catch (_) {}
      });
    }

    document.getElementById('video-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 3B. RENDER AUDIO FILES
  // ═════════════════════════════════════════════════════════════════════════════
  if (isAudio) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${esc(fmt.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${esc(doc.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${esc(sizeFormatted)} • ${esc(version)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${choose('جارٍ تحميل الملف الصوتي...', 'Loading audio stream...')}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${icon('download', 13)} ${choose('تنزيل الملف الصوتي', 'Download Audio')}
          </button>
        </div>
      </div>
    `;
    document.getElementById('audio-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    const audioContainer = document.getElementById('audio-player-container');
    if (audioContainer) {
      const mountAudioStream = (srcUrl, withCreds) => {
        audioContainer.innerHTML = '';
        const audioEl = document.createElement('audio');
        audioEl.id = 'darc-main-audio-player';
        audioEl.controls = true;
        audioEl.autoplay = true;
        audioEl.preload = 'metadata';
        audioEl.style.width = '100%';
        if (withCreds) audioEl.crossOrigin = 'use-credentials';
        audioEl.src = srcUrl;
        audioContainer.appendChild(audioEl);
        return audioEl;
      };
      if (isDemo) {
        const assetUrl = getRealAssetUrl(doc);
        if (assetUrl) mountAudioStream(assetUrl, false);
      } else {
        let triedAudioFallback = false;
        const audioEl = mountAudioStream(buildApiDocumentUrl(doc.id, '?stream=1'), true);
        audioEl?.addEventListener('error', () => {
          if (triedAudioFallback || previewAbort.signal.aborted) {
            audioContainer.textContent = choose('تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.', 'Could not stream audio. Use the Download button.');
            return;
          }
          triedAudioFallback = true;
          fetchDocumentStreamBlob(doc, previewAbort.signal)
            .then((res) => {
              if (previewAbort.signal.aborted || !audioContainer.isConnected) return;
              if (res.ok && res.blobUrl) {
                mountAudioStream(res.blobUrl, false);
              } else {
                audioContainer.textContent = choose('تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.', 'Could not stream audio. Use the Download button.');
              }
            })
            .catch(() => {
              if (audioContainer.isConnected) {
                audioContainer.textContent = choose('تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.', 'Could not stream audio. Use the Download button.');
              }
            });
        });
      }
    }
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 3C. RENDER REAL CSV TABLES
  // ═════════════════════════════════════════════════════════════════════════════
  if (isCsv) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(doc.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${icon('download', 13)} ${choose('تنزيل CSV', 'Download CSV')}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${choose('جارٍ قراءة بيانات الجدول...', 'Loading CSV table...')}</div>
        </div>
      </div>
    `;
    document.getElementById('csv-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));

    const parseCsv = (text) => {
      const rows = [];
      let row = [];
      let cell = '';
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const next = text[i + 1];
        if (inQuotes) {
          if (ch === '"' && next === '"') { cell += '"'; i++; }
          else if (ch === '"') { inQuotes = false; }
          else { cell += ch; }
        } else if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(cell); cell = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(cell); rows.push(row); row = []; cell = ''; i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(cell); rows.push(row); row = []; cell = '';
        } else {
          cell += ch;
        }
      }
      if (cell.length || row.length) {
        row.push(cell);
        rows.push(row);
      }
      return rows.filter(r => r.some(c => c.trim() !== ''));
    };

    const assetUrl = getRealAssetUrl(doc);
    fetchBoundedText(assetUrl, previewAbort.signal, 512 * 1024)
      .then(({ text: rawText, truncated: streamTruncated }) => {
        const body = document.getElementById('csv-viewer-body');
        if (previewAbort.signal.aborted || !body || !body.isConnected) return;
        const parsedRows = parseCsv(rawText);
        const rowTruncated = parsedRows.length > 500;
        const rows = parsedRows.slice(0, 500);
        const truncated = streamTruncated || rowTruncated;
        if (!rows.length) {
          body.innerHTML = `<div style="padding:24px;text-align:center;color:var(--muted);">${choose('ملف CSV فارغ.', 'CSV file is empty.')}</div>`;
          return;
        }
        const headers = rows[0];
        const dataRows = rows.slice(1);
        body.innerHTML = `
          ${truncated ? `<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${choose('يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.', 'Showing first 512 KB / 500 rows for performance.')}</div>` : ''}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${headers.map(h => `<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${esc(h)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${dataRows.map(r => `
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${headers.map((_, idx) => `<td style="padding:8px 12px;">${esc(r[idx] ?? '')}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        `;
      })
      .catch(() => {
        const body = document.getElementById('csv-viewer-body');
        if (body && body.isConnected) {
          body.innerHTML = `<div style="padding:24px;text-align:center;color:var(--muted);">${choose('تعذر قراءة ملف CSV. استخدم زر التنزيل.', 'Could not load CSV data. Use the Download button.')}</div>`;
        }
      });
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 3D. RENDER PLAIN TEXT / JSON / MARKDOWN / LOG / YAML
  // ═════════════════════════════════════════════════════════════════════════════
  if (isText) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${fmt.bg};color:${fmt.color};border:1px solid ${fmt.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${esc(fmt.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(doc.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${icon('copy', 13)} ${choose('نسخ المحتوى', 'Copy Text')}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${icon('download', 13)} ${choose('تنزيل', 'Download')}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${choose('جارٍ تحميل محتوى الملف...', 'Loading file content...')}</div>
        </div>
      </div>
    `;
    document.getElementById('text-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));

    const assetUrl = getRealAssetUrl(doc);
    fetchBoundedText(assetUrl, previewAbort.signal, 512 * 1024)
      .then(({ text: rawText, truncated }) => {
        const body = document.getElementById('text-viewer-body');
        if (previewAbort.signal.aborted || !body || !body.isConnected) return;
        let displayText = rawText;
        if (ext === 'json' && !truncated) {
          try { displayText = JSON.stringify(JSON.parse(displayText), null, 2); } catch (_) {}
        }
        const preDir = ['json', 'xml', 'yaml', 'yml', 'sql', 'css', 'scss', 'ts', 'py', 'ini'].includes(ext) ? 'ltr' : 'auto';
        let icsSummaryHtml = '';
        if (ext === 'ics') {
          const unfolded = displayText.replace(/\r?\n[ \t]/g, '');
          const pickIcs = (key) => {
            const m = unfolded.match(new RegExp(`^${key}(?:;[^:]*)?:(.*)$`, 'im'));
            return m ? m[1].trim().replace(/\\n/g, ' ').replace(/\\,/g, ',') : '';
          };
          const summary = pickIcs('SUMMARY');
          const dtStart = pickIcs('DTSTART');
          const dtEnd = pickIcs('DTEND');
          const location = pickIcs('LOCATION');
          if (summary || dtStart || location) {
            icsSummaryHtml = `
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${icon('calendar', 14)} <span>${esc(summary || choose('حدث تقويم', 'Calendar Event'))}</span></div>
                ${dtStart ? `<div><strong>${choose('البداية:', 'Start:')}</strong> <span dir="ltr">${esc(dtStart)}</span>${dtEnd ? ` · <strong>${choose('النهاية:', 'End:')}</strong> <span dir="ltr">${esc(dtEnd)}</span>` : ''}</div>` : ''}
                ${location ? `<div><strong>${choose('الموقع:', 'Location:')}</strong> ${esc(location)}</div>` : ''}
              </div>
            `;
          }
        }
        body.innerHTML = `
          ${truncated ? `<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${choose('تم اقتطاع العرض عند 512 كيلوبايت للأداء.', 'Preview truncated at 512 KB for performance.')}</div>` : ''}
          ${icsSummaryHtml}
          <pre dir="${preDir}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${esc(displayText)}</pre>
        `;
        const copyBtn = document.getElementById('text-copy-btn');
        if (copyBtn) {
          copyBtn.disabled = false;
          copyBtn.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(displayText);
              showToast(choose('تم نسخ محتوى الملف.', 'Copied text to clipboard.'));
            } catch (_) {}
          });
        }
      })
      .catch(() => {
        const body = document.getElementById('text-viewer-body');
        if (body && body.isConnected) {
          body.innerHTML = `<div style="padding:24px;text-align:center;color:var(--muted);">${choose('تعذر قراءة محتوى الملف. استخدم زر التنزيل.', 'Could not load text content. Use the Download button.')}</div>`;
        }
      });
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 4. RENDER AUTOCAD DWG / DXF & 3D BIM VECTOR BLUEPRINTS
  // ═════════════════════════════════════════════════════════════════════════════
  if (isCad || isBim) {
    if (!isDemo && (ext !== 'dxf' || (doc.size || 0) > 15 * 1024 * 1024)) {
      renderHonestFileCard({
        title: doc.originalName,
        subtitle: isBim ? choose('نموذج BIM هندسي', 'BIM Engineering Model') : choose('ملف رسم هندسي CAD', 'CAD Engineering Drawing'),
        headerBg: '#0284c7',
        badgeText: fmt.ext,
        noteText: ext === 'dxf'
          ? choose(
            'حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.',
            'This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive.'
          )
          : choose(
            'ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.',
            'Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive.'
          ),
        primaryDownloadLabel: choose('تنزيل ملف CAD / BIM', 'Download CAD / BIM')
      });
      return;
    }

    let parsedDxf = null;
    const assetUrl = getRealAssetUrl(doc);

    const layerColors = {
      'WALLS': '#4ade80',
      'COLUMNS': '#f87171',
      'AXES': '#38bdf8',
      'DIMS': '#f472b6',
      'DOORS': '#facc15',
      'WINDOWS': '#60a5fa'
    };

    const defaultLayersHtml = `
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#38bdf8;">
        <input type="checkbox" id="layer-axes" checked style="cursor:pointer;" /> ${choose('المحاور (Axes)', 'Axes')}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#4ade80;">
        <input type="checkbox" id="layer-columns" checked style="cursor:pointer;" /> ${choose('الأعمدة (Columns)', 'Columns')}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#facc15;">
        <input type="checkbox" id="layer-walls" checked style="cursor:pointer;" /> ${choose('الجدران والكمرات (Walls)', 'Walls')}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#f472b6;">
        <input type="checkbox" id="layer-dims" checked style="cursor:pointer;" /> ${choose('الأبعاد (Dimensions)', 'Dimensions')}
      </label>
    `;

    viewport.innerHTML = `
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0c1015;user-select:none;">
        <!-- CAD Inspection Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(16,20,24,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:20;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 200px;">
            <span style="font-weight:900;color:#0284c7;background:rgba(2,132,199,0.15);padding:3px 8px;border-radius:4px;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
              ${icon('compass', 13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${esc(doc.originalName)}">${esc(doc.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${icon('plus', 14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${icon('minus', 14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${icon('download', 13)} <span>${choose('تنزيل DWG / DXF', 'Download CAD')}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${choose('الطبقات:', 'Layers:')}</span>
          ${defaultLayersHtml}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;

    const canvas = document.getElementById('cad-canvas');
    const box = document.getElementById('cad-canvas-box');
    const coordsEl = document.getElementById('cad-coords');

    if (canvas && box) {
      const ctx = canvas.getContext('2d');
      let cadScale = 1.0;
      let cadPanX = 0;
      let cadPanY = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;

      const layerAxes = document.getElementById('layer-axes');
      const layerCols = document.getElementById('layer-columns');
      const layerWalls = document.getElementById('layer-walls');
      const layerDims = document.getElementById('layer-dims');

      // Async Vector DXF Fetch & Parse Pipeline
      if (assetUrl && typeof window !== 'undefined' && window.fetch) {
        fetch(assetUrl, {
          ...(assetUrl.includes('/api/') ? { credentials: 'include' } : {}),
          signal: previewAbort.signal
        })
          .then(r => r.ok ? r.text() : '')
          .then(textRes => {
            if (previewAbort.signal.aborted || !canvas.isConnected) return;
            if (textRes && !textRes.startsWith('AutoCAD Binary DXF') && (textRes.includes('SECTION') || textRes.includes('ENTITIES'))) {
              const parsed = parseDxfAscii(textRes);
              if (parsed && parsed.entities && parsed.entities.length > 0) {
                parsedDxf = parsed;
                const toggleBar = viewport.querySelector('.cad-layer-bar');
                if (toggleBar) {
                  toggleBar.innerHTML = `<span style="font-weight:700;color:#cbd5e1;">${choose('الطبقات:', 'Layers:')}</span>` +
                    parsed.layers.map((layer, idx) => {
                      const color = layerColors[layer.toUpperCase()] || `hsl(${(idx * 75) % 360}, 85%, 65%)`;
                      return `
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${color};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${esc(layer)}" checked style="cursor:pointer;" /> ${esc(layer)}
                        </label>
                      `;
                    }).join('');
                  toggleBar.querySelectorAll('.cad-layer-chk').forEach(chk => chk.addEventListener('change', drawCad));
                }
                drawCad();
                return;
              }
            }
            if (!isDemo) {
              renderHonestFileCard({
                title: doc.originalName,
                subtitle: choose('ملف رسم هندسي CAD', 'CAD Engineering Drawing'),
                headerBg: '#0284c7',
                badgeText: fmt.ext,
                noteText: choose(
                  'تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.',
                  'This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive.'
                ),
                primaryDownloadLabel: choose('تنزيل ملف CAD', 'Download CAD')
              });
            }
          })
          .catch(() => {
            if (!previewAbort.signal.aborted && !isDemo) {
              renderHonestFileCard({
                title: doc.originalName,
                subtitle: choose('ملف رسم هندسي CAD', 'CAD Engineering Drawing'),
                headerBg: '#0284c7',
                badgeText: fmt.ext,
                noteText: choose(
                  'تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.',
                  'Could not fetch DXF data for inline preview. You can download the file directly.'
                ),
                primaryDownloadLabel: choose('تنزيل ملف CAD', 'Download CAD')
              });
            }
          });
      }

      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = box.clientWidth * dpr;
        canvas.height = box.clientHeight * dpr;
        drawCad();
      }

      function drawCad() {
        if (!ctx || !canvas.isConnected) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // Fill blueprint background
        ctx.fillStyle = '#0b1016';
        ctx.fillRect(0, 0, w, h);

        // Center origin + apply pan/zoom
        ctx.translate(w / 2 + cadPanX, h / 2 + cadPanY);
        ctx.scale(cadScale, cadScale);

        // 1. Metric Background Grid (1m and 5m lines)
        ctx.lineWidth = 1 / cadScale;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        for (let x = -400; x <= 400; x += 20) {
          ctx.beginPath();
          ctx.moveTo(x, -300);
          ctx.lineTo(x, 300);
          ctx.stroke();
        }
        for (let y = -300; y <= 300; y += 20) {
          ctx.beginPath();
          ctx.moveTo(-400, y);
          ctx.lineTo(400, y);
          ctx.stroke();
        }

        // Major grid (5m)
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.12)';
        for (let x = -400; x <= 400; x += 100) {
          ctx.beginPath();
          ctx.moveTo(x, -300);
          ctx.lineTo(x, 300);
          ctx.stroke();
        }
        for (let y = -300; y <= 300; y += 100) {
          ctx.beginPath();
          ctx.moveTo(-400, y);
          ctx.lineTo(400, y);
          ctx.stroke();
        }

        // If Real Parsed DXF Entities exist: Render Real Geometry!
        if (parsedDxf && parsedDxf.entities && parsedDxf.entities.length > 0) {
          const activeLayers = new Set();
          viewport.querySelectorAll('.cad-layer-chk:checked').forEach(cb => activeLayers.add(cb.dataset.cadLayer));

          parsedDxf.entities.forEach(e => {
            if (!activeLayers.has(e.layer)) return;
            const color = layerColors[(e.layer || '').toUpperCase()] || '#38bdf8';
            if (e.type === 'LINE' && Number.isFinite(e.x1) && Number.isFinite(e.y1) && Number.isFinite(e.x2) && Number.isFinite(e.y2)) {
              ctx.beginPath();
              ctx.moveTo(e.x1 * 20, -e.y1 * 20);
              ctx.lineTo(e.x2 * 20, -e.y2 * 20);
              ctx.strokeStyle = color;
              ctx.lineWidth = Math.max(1, 2.5 / cadScale);
              ctx.stroke();
            } else if (e.type === 'POINT' && Number.isFinite(e.x1) && Number.isFinite(e.y1)) {
              ctx.fillStyle = color;
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1 / cadScale;
              const ptSize = Math.max(6, 12 / cadScale);
              ctx.fillRect(e.x1 * 20 - ptSize/2, -e.y1 * 20 - ptSize/2, ptSize, ptSize);
              ctx.strokeRect(e.x1 * 20 - ptSize/2, -e.y1 * 20 - ptSize/2, ptSize, ptSize);
            } else if (e.type === 'CIRCLE' && Number.isFinite(e.x1) && Number.isFinite(e.y1)) {
              const r = Math.max(1, (Number.isFinite(e.radius) && e.radius > 0 ? e.radius : 1) * 20);
              ctx.beginPath();
              ctx.arc(e.x1 * 20, -e.y1 * 20, r, 0, Math.PI * 2);
              ctx.strokeStyle = color;
              ctx.lineWidth = Math.max(1, 2 / cadScale);
              ctx.stroke();
            }
          });
          ctx.restore();
          return;
        }

        if (!isDemo) {
          ctx.restore();
          return;
        }

        // Fallback: Structural Elements Procedural Data
        const axesX = [
          { label: '1', x: -240 },
          { label: '2', x: -120 },
          { label: '3', x: 0 },
          { label: '4', x: 120 },
          { label: '5', x: 240 }
        ];
        const axesY = [
          { label: 'A', y: -160 },
          { label: 'B', y: -60 },
          { label: 'C', y: 60 },
          { label: 'D', y: 160 }
        ];

        // 2. Structural Axes Layer
        if (layerAxes?.checked) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
          ctx.setLineDash([8 / cadScale, 4 / cadScale, 2 / cadScale, 4 / cadScale]);
          ctx.lineWidth = 1.2 / cadScale;

          // Vertical axes
          axesX.forEach(ax => {
            ctx.beginPath();
            ctx.moveTo(ax.x, -210);
            ctx.lineTo(ax.x, 210);
            ctx.stroke();

            // Axis bubbles
            ctx.setLineDash([]);
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.arc(ax.x, -225, 12, 0, Math.PI * 2);
            ctx.arc(ax.x, 225, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ax.label, ax.x, -225);
            ctx.fillText(ax.label, ax.x, 225);
            ctx.setLineDash([8 / cadScale, 4 / cadScale, 2 / cadScale, 4 / cadScale]);
          });

          // Horizontal axes
          axesY.forEach(ay => {
            ctx.beginPath();
            ctx.moveTo(-290, ay.y);
            ctx.lineTo(290, ay.y);
            ctx.stroke();

            ctx.setLineDash([]);
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.arc(-305, ay.y, 12, 0, Math.PI * 2);
            ctx.arc(305, ay.y, 12, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ay.label, -305, ay.y);
            ctx.fillText(ay.label, 305, ay.y);
            ctx.setLineDash([8 / cadScale, 4 / cadScale, 2 / cadScale, 4 / cadScale]);
          });
          ctx.setLineDash([]);
        }

        // 3. Walls & Boundary Beams Layer
        if (layerWalls?.checked) {
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2.5 / cadScale;
          // Outer Villa Perimeter
          ctx.strokeRect(-240, -160, 480, 320);

          // Internal Shear and Room Boundary Walls
          ctx.strokeRect(-120, -160, 240, 100);
          ctx.strokeRect(-240, 60, 240, 100);

          // Cantilever pool edge
          ctx.strokeStyle = '#38bdf8';
          ctx.strokeRect(120, 60, 140, 100);
        }

        // 4. Columns Layer
        if (layerCols?.checked) {
          ctx.fillStyle = '#4ade80';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1 / cadScale;

          axesX.forEach(ax => {
            axesY.forEach(ay => {
              // Draw 18x18 column
              ctx.fillRect(ax.x - 9, ay.y - 9, 18, 18);
              ctx.strokeRect(ax.x - 9, ay.y - 9, 18, 18);

              // Hatching
              ctx.beginPath();
              ctx.moveTo(ax.x - 9, ay.y - 9);
              ctx.lineTo(ax.x + 9, ay.y + 9);
              ctx.stroke();
            });
          });
        }

        // 5. Dimensions Layer
        if (layerDims?.checked) {
          ctx.strokeStyle = '#f472b6';
          ctx.fillStyle = '#f472b6';
          ctx.lineWidth = 1.2 / cadScale;
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';

          // Dimensions between vertical axes
          for (let i = 0; i < axesX.length - 1; i++) {
            const x1 = axesX[i].x;
            const x2 = axesX[i + 1].x;
            const midX = (x1 + x2) / 2;
            ctx.beginPath();
            ctx.moveTo(x1, -190);
            ctx.lineTo(x2, -190);
            ctx.stroke();
            ctx.fillText('6.00m', midX, -196);
          }
        }

        ctx.restore();
      }

      const resizeTimer = setTimeout(resizeCanvas, 50);
      window.addEventListener('resize', resizeCanvas);
      window.__docPreviewCleanups = window.__docPreviewCleanups || [];
      window.__docPreviewCleanups.push(() => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', resizeCanvas);
      });

      // Layer change redraw
      viewport.querySelectorAll('.cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims').forEach(chk => {
        chk?.addEventListener('change', drawCad);
      });

      // Pan & Zoom + 2-finger pinch handlers
      const cadPointers = new Map();
      let cadPinchStartDist = 0;
      let cadPinchStartScale = 1;

      document.getElementById('cad-zoom-in')?.addEventListener('click', () => {
        cadScale = Math.min(4.0, cadScale * 1.25);
        drawCad();
      });
      document.getElementById('cad-zoom-out')?.addEventListener('click', () => {
        cadScale = Math.max(0.3, cadScale * 0.8);
        drawCad();
      });
      document.getElementById('cad-reset')?.addEventListener('click', () => {
        cadScale = 1.0;
        cadPanX = 0;
        cadPanY = 0;
        drawCad();
      });

      box.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.15 : 0.87;
        cadScale = Math.max(0.3, Math.min(4.0, cadScale * factor));
        drawCad();
      }, { passive: false });

      box.addEventListener('pointerdown', (e) => {
        cadPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { box.setPointerCapture(e.pointerId); } catch (_) {}
        if (cadPointers.size === 2) {
          const pts = Array.from(cadPointers.values());
          cadPinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
          cadPinchStartScale = cadScale;
          isDragging = false;
        } else {
          isDragging = true;
          dragStartX = e.clientX - cadPanX;
          dragStartY = e.clientY - cadPanY;
          box.style.cursor = 'grabbing';
        }
      });

      box.addEventListener('pointermove', (e) => {
        if (cadPointers.has(e.pointerId)) {
          cadPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }
        const rect = box.getBoundingClientRect();
        const mx = (((e.clientX - rect.left - (rect.width / 2) - cadPanX) / cadScale) / 20).toFixed(2);
        const my = (((e.clientY - rect.top - (rect.height / 2) - cadPanY) / cadScale) / 20).toFixed(2);
        if (coordsEl) coordsEl.textContent = `X: ${mx}m | Y: ${my}m`;

        if (cadPointers.size === 2) {
          const pts = Array.from(cadPointers.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (cadPinchStartDist > 0 && dist > 0) {
            cadScale = Math.max(0.3, Math.min(4.0, cadPinchStartScale * (dist / cadPinchStartDist)));
            drawCad();
          }
          return;
        }
        if (!isDragging) return;
        cadPanX = e.clientX - dragStartX;
        cadPanY = e.clientY - dragStartY;
        drawCad();
      });

      const stopDrag = (e) => {
        cadPointers.delete(e.pointerId);
        if (cadPointers.size < 2) cadPinchStartDist = 0;
        isDragging = false;
        box.style.cursor = 'crosshair';
      };
      box.addEventListener('pointerup', stopDrag);
      box.addEventListener('pointercancel', stopDrag);
    }

    document.getElementById('cad-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 5. RENDER EXCEL SPREADSHEETS (INTERACTIVE BOQ DATA GRID)
  // ═════════════════════════════════════════════════════════════════════════════
  if (isExcel) {
    if (!isDemo) {
      renderHonestFileCard({
        title: doc.originalName,
        subtitle: choose('جدول بيانات Microsoft Excel', 'Microsoft Excel Spreadsheet'),
        headerBg: '#107c41',
        badgeText: 'XLSX',
        noteText: choose(
          'ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.',
          'Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked.'
        ),
        primaryDownloadLabel: choose('تنزيل ملف Excel', 'Download Spreadsheet')
      });
      return;
    }
    const sheetsData = [
      {
        id: 'structural',
        title: choose('أعمال الهيكل الإنشائي والعظم', 'Structural & Concrete Works'),
        rows: [
          { code: '01.01', desc: choose('حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس', 'Excavation & site prep to foundation depth'), unit: 'م3', qty: 1200, rate: 45, total: 54000, status: 'approved' },
          { code: '01.02', desc: choose('خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد', 'Plain blinding concrete C20 (100mm) under footings'), unit: 'م3', qty: 180, rate: 280, total: 50400, status: 'approved' },
          { code: '01.03', desc: choose('خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات', 'Reinforced concrete C35 SRC for footings and column necks'), unit: 'م3', qty: 420, rate: 390, total: 163800, status: 'approved' },
          { code: '01.04', desc: choose('حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)', 'Deformed high-strength rebar Grade 60 (ASTM A615)'), unit: 'طن', qty: 48, rate: 3250, total: 156000, status: 'approved' },
          { code: '01.05', desc: choose('خرسانة مسلحة للأعمدة والجدران الاستنادية C40', 'Reinforced concrete C40 for columns and retaining walls'), unit: 'م3', qty: 260, rate: 420, total: 109200, status: 'approved' },
          { code: '01.06', desc: choose('عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم', 'Waterproofing bituminous primer + 4mm modified bitumen membrane'), unit: 'م2', qty: 850, rate: 65, total: 55250, status: 'approved' },
          { code: '01.07', desc: choose('أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة', 'Hollow-block and flat slab concrete with drop beams'), unit: 'م3', qty: 520, rate: 410, total: 213200, status: 'approved' }
        ]
      },
      {
        id: 'finishes',
        title: choose('التشطيبات المعمارية الفاخرة', 'Architectural Finishes'),
        rows: [
          { code: '02.01', desc: choose('تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية', 'Italian Travertine stone cladding for exterior facades'), unit: 'م2', qty: 640, rate: 480, total: 307200, status: 'approved' },
          { code: '02.02', desc: choose('واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco', 'Double-glazed thermally broken curtain walls (Schüco profile)'), unit: 'م2', qty: 220, rate: 1150, total: 253000, status: 'approved' },
          { code: '02.03', desc: choose('أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية', 'Statuario Italian marble flooring for main majlis & halls'), unit: 'م2', qty: 380, rate: 620, total: 235600, status: 'approved' },
          { code: '02.04', desc: choose('أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية', 'Moisture-resistant gypsum ceilings with magnetic track lighting'), unit: 'م2', qty: 580, rate: 195, total: 113100, status: 'approved' },
          { code: '02.05', desc: choose('أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية', 'Natural walnut flush doors (3.2m height) with concealed hinges'), unit: 'عدد', qty: 18, rate: 4800, total: 86400, status: 'approved' },
          { code: '02.06', desc: choose('دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات', 'Luxury decorative microcement internal wall finishes'), unit: 'م2', qty: 1200, rate: 85, total: 102000, status: 'approved' }
        ]
      },
      {
        id: 'mep',
        title: choose('الأنظمة الكهروميكانيكية والتكييف', 'MEP & HVAC Systems'),
        rows: [
          { code: '03.01', desc: choose('نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي', 'Inverter VRF central concealed AC system with smart zone thermostats'), unit: 'نظام', qty: 1, rate: 280000, total: 280000, status: 'approved' },
          { code: '03.02', desc: choose('شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت', 'Acoustic PPR plumbing & drainage networks with booster pumps'), unit: 'مقطوعية', qty: 1, rate: 95000, total: 95000, status: 'approved' },
          { code: '03.03', desc: choose('نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX', 'KNX Smart Home automation for lighting, climate and shading'), unit: 'نظام', qty: 1, rate: 145000, total: 145000, status: 'approved' },
          { code: '03.04', desc: choose('لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك', 'Schneider Electric main electrical distribution boards & RCBOs'), unit: 'لوحة', qty: 6, rate: 14000, total: 84000, status: 'approved' },
          { code: '03.05', desc: choose('أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة', 'Advanced addressable fire alarm, smoke detectors & clean agent extinguishers'), unit: 'نظام', qty: 1, rate: 48000, total: 48000, status: 'approved' }
        ]
      }
    ];

    let activeSheetIdx = 0;
    let excelSearchQuery = '';

    function renderExcelTable() {
      const currentSheet = sheetsData[activeSheetIdx];
      const q = excelSearchQuery.toLowerCase().trim();
      const filteredRows = currentSheet.rows.filter(r => {
        if (!q) return true;
        return r.code.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.unit.toLowerCase().includes(q);
      });

      const sheetSubtotal = filteredRows.reduce((sum, r) => sum + r.total, 0);

      const tableEl = document.getElementById('excel-interactive-table-body');
      const subtotalEl = document.getElementById('excel-sheet-subtotal');
      const countEl = document.getElementById('excel-filtered-count');

      if (countEl) countEl.textContent = `${filteredRows.length} ${choose('بند', 'items')}`;
      if (subtotalEl) subtotalEl.textContent = `${sheetSubtotal.toLocaleString()} ${choose('ر.س', 'SAR')}`;

      if (tableEl) {
        tableEl.innerHTML = filteredRows.map(r => `
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${esc(r.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${esc(r.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${esc(r.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${r.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${r.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${r.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${icon('check', 11)} ${choose('معتمد', 'Approved')}</span>
            </td>
          </tr>
        `).join('');
      }
    }

    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${esc(doc.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${choose('جداول حساب الكميات والمقايسة المعتمدة', 'Approved Bill of Quantities')}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${icon('printer', 13)} ${choose('طباعة المقايسة', 'Print BOQ')}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${icon('download', 13)} ${choose('تنزيل ملف XLSX الأصلي', 'Download XLSX')}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${sheetsData.map((s, idx) => `
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${idx}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${idx === 0 ? '#107c41' : 'var(--line, #e2e8f0)'};background:${idx === 0 ? '#107c41' : 'var(--surface, #ffffff)'};color:${idx === 0 ? '#ffffff' : 'var(--ink, #0f172a)'};white-space:nowrap;transition:all 0.15s ease;">
                ${esc(s.title)}
              </button>
            `).join('')}
          </div>

          <!-- Live Search Input -->
          <div style="position:relative;min-width:240px;flex:1;max-width:360px;">
            <input 
              type="search" 
              id="excel-live-search" 
              placeholder="${choose('بحث في بنود جدول الكميات...', 'Search BOQ items...')}" 
              style="width:100%;padding:7px 12px;font-size:12px;border:1px solid var(--line, #e2e8f0);border-radius:8px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);outline:none;box-sizing:border-box;"
            />
          </div>
        </div>

        <!-- Spreadsheet Grid Container -->
        <div style="flex:1;overflow:auto;position:relative;" class="touch-scroll doc-custom-scrollbar">
          <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:start;">
            <thead style="position:sticky;top:0;background:var(--surface-soft, #f1f5f9);z-index:5;border-bottom:2px solid var(--line, #cbd5e1);color:var(--ink, #0f172a);font-weight:800;">
              <tr>
                <th style="padding:10px 14px;text-align:start;white-space:nowrap;">${choose('رقم البند', 'Item #')}</th>
                <th style="padding:10px 14px;text-align:start;">${choose('التوصيف والمواصفات الهندسية', 'Description & Engineering Specs')}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${choose('الوحدة', 'Unit')}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${choose('الكمية', 'Qty')}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${choose('السعر الفردي (ر.س)', 'Rate (SAR)')}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${choose('الإجمالي (ر.س)', 'Total (SAR)')}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${choose('الحالة', 'Status')}</th>
              </tr>
            </thead>
            <tbody id="excel-interactive-table-body">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>

        <!-- Spreadsheet Footer Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 20px;background:var(--surface-soft, #f8fafc);border-top:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;font-size:12px;">
          <div style="display:flex;align-items:center;gap:10px;color:var(--ink-soft, #475569);font-weight:700;">
            <span id="excel-filtered-count">0 بند</span>
            <span>•</span>
            <span>${choose('العملة: ريال سعودي (SAR)', 'Currency: Saudi Riyal (SAR)')}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-weight:700;color:var(--ink-soft, #475569);">${choose('إجمالي القسم المحدد:', 'Subtotal:')}</span>
            <span id="excel-sheet-subtotal" style="font-size:15px;font-weight:900;color:#107c41;font-family:monospace;">0 ر.س</span>
          </div>
        </div>
      </div>
    `;

    renderExcelTable();

    // Sheet switching
    document.querySelectorAll('.excel-sheet-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSheetIdx = parseInt(btn.dataset.sheetIdx, 10) || 0;
        document.querySelectorAll('.excel-sheet-tab-btn').forEach((b, idx) => {
          if (idx === activeSheetIdx) {
            b.style.background = '#107c41';
            b.style.borderColor = '#107c41';
            b.style.color = '#ffffff';
          } else {
            b.style.background = 'var(--surface, #ffffff)';
            b.style.borderColor = 'var(--line, #e2e8f0)';
            b.style.color = 'var(--ink, #0f172a)';
          }
        });
        renderExcelTable();
      });
    });

    // Search filter
    document.getElementById('excel-live-search')?.addEventListener('input', (e) => {
      excelSearchQuery = e.target.value || '';
      renderExcelTable();
    });

    document.getElementById('excel-print-btn')?.addEventListener('click', () => window.print());
    document.getElementById('excel-direct-download')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 6. RENDER WORD DOCUMENTS (EXECUTIVE TECHNICAL SPECIFICATIONS)
  // ═════════════════════════════════════════════════════════════════════════════
  if (isWord) {
    if (!isDemo) {
      renderHonestFileCard({
        title: doc.originalName,
        subtitle: choose('مستند Microsoft Word', 'Microsoft Word Document'),
        headerBg: '#2b579a',
        badgeText: 'DOCX',
        noteText: choose(
          'مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.',
          'Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text.'
        ),
        primaryDownloadLabel: choose('تنزيل مستند Word', 'Download Word File')
      });
      return;
    }
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${esc(doc.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${choose('دفاتر الشروط والمواصفات الفنية المعتمدة', 'Approved Technical Specifications Document')}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${icon('printer', 13)} ${choose('طباعة الوثيقة', 'Print Specs')}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${icon('download', 13)} ${choose('تنزيل DOCX الأصلي', 'Download DOCX')}
            </button>
          </div>
        </div>

        <!-- Section Navigation Chips -->
        <div style="padding:8px 18px;background:rgba(15,23,42,0.9);border-bottom:1px solid #334155;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
          <span style="font-size:11px;color:#94a3b8;font-weight:700;white-space:nowrap;">${choose('فهرس البنود:', 'Index:')}</span>
          <a href="#spec-sec-1" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">1. ${choose('الاشتراطات العامة', 'General')}</a>
          <a href="#spec-sec-2" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">2. ${choose('الخرسانة والحديد', 'Structural')}</a>
          <a href="#spec-sec-3" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">3. ${choose('العوازل والواجهات', 'Insulation & Facades')}</a>
          <a href="#spec-sec-4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">4. ${choose('كود البناء SBC', 'SBC Codes')}</a>
        </div>

        <!-- Executive Document Body (A4 styled layout) -->
        <div style="flex:1;overflow-y:auto;padding:24px 16px;display:flex;justify-content:center;background:#0d1117;" class="touch-scroll doc-custom-scrollbar">
          <div style="width:100%;max-width:880px;background:#ffffff;color:#0f172a;border-radius:12px;box-shadow:0 15px 40px rgba(0,0,0,0.5);padding:clamp(20px, 4vw, 48px);box-sizing:border-box;font-family:system-ui, -apple-system, sans-serif;line-height:1.7;">
            
            <!-- Document Formal Letterhead -->
            <div style="border-bottom:2px solid #2b579a;padding-bottom:18px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
              <div>
                <h1 style="margin:0 0 6px;font-size:22px;color:#2b579a;font-weight:900;">DARC DESIGN TEAM</h1>
                <p style="margin:0;font-size:13px;color:#64748b;font-weight:700;">${choose('قسم إدارة الجودة والمواصفات الهندسية التنفيذية', 'Engineering Quality & Technical Specifications Division')}</p>
              </div>
              <div style="text-align:end;font-size:11px;color:#64748b;">
                <div><strong>${choose('رقم الوثيقة:', 'Doc Code:')}</strong> SPEC-2026-VILLA-01-REV03</div>
                <div><strong>${choose('تاريخ الاعتماد:', 'Date:')}</strong> 2026-11-01</div>
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${icon('check', 11)} ${choose('معتمد للتنفيذ', 'Approved for Construction')}</span></div>
              </div>
            </div>

            <!-- Title -->
            <div style="background:#f1f5f9;border-inline-start:4px solid #2b579a;padding:14px 18px;margin-bottom:30px;border-radius:4px;">
              <h2 style="margin:0 0 4px;font-size:17px;font-weight:900;color:#0f172a;">${choose('دفتر المواصفات الفنية العامة والخاصة لمشروع فيلا النخيل السكنية', 'General & Particular Technical Specifications for Palm Villa Project')}</h2>
              <p style="margin:0;font-size:12px;color:#475569;">${choose('مطابقة للمخططات المعمارية والإنشائية المعتمدة وكود البناء السعودي (SBC)', 'Compliant with Approved Drawings and the Saudi Building Code (SBC)')}</p>
            </div>

            <!-- Section 1 -->
            <section id="spec-sec-1" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">1. ${choose('الاشتراطات العامة وضبط الجودة بالموقع', '1. General Requirements & Site Quality Control')}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${choose(
                  'يلتزم المقاول المنفذ بالتقيد التام بجميع المخططات المعتمدة الصادرة عن استشاري المشروع (DARC Design Team). لا يُسمح بإجراء أي تعديل أو استبدال في المواد أو الأبعاد دون الحصول على اعتماد خطي مسبق (RFI / Material Approval Request).',
                  'The contractor shall strictly adhere to all approved drawings issued by the consultant (DARC Design Team). No modifications or substitutions shall be executed without prior written approval.'
                )}
              </p>
              <ul style="font-size:13px;color:#334155;padding-inline-start:20px;margin:0;">
                <li>${choose('تقديم عينات المواد والتشطيبات للاستشاري قبل التوريد بمدة لا تقل عن 15 يوماً.', 'Submit material samples at least 15 days prior to site delivery.')}</li>
                <li>${choose('توثيق جميع مراحل الصب والتأسيس بتقرير مصور واختبارات مختبر معتمد.', 'Document all concrete pours with certified third-party lab testing.')}</li>
              </ul>
            </section>

            <!-- Section 2 -->
            <section id="spec-sec-2" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">2. ${choose('مواصفات الأعمال الخرسانية وحديد التسليح', '2. Concrete & Structural Steel Specifications')}</h3>
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:14px;border:1px solid #cbd5e1;">
                <thead>
                  <tr style="background:#f8fafc;color:#0f172a;">
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:start;">${choose('العنصر الإنشائي', 'Structural Element')}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${choose('رتبة الخرسانة (f’c)', 'Concrete Grade')}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${choose('نوع الإسمنت', 'Cement Type')}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${choose('هبوط الخرسانة (Slump)', 'Slump Test')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${choose('القواعد والرقاب والميد', 'Footings & Grade Beams')}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C35 (35 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${choose('مقاوم للأملاح Type V', 'Sulfate Resistant')}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">120 ± 25 mm</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${choose('الأعمدة والأسقف والكمرات', 'Columns & Slabs')}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C40 (40 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${choose('بورتلاندي عادي Type I', 'Ordinary Portland')}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">140 ± 25 mm</td>
                  </tr>
                </tbody>
              </table>
              <p style="font-size:12px;color:#475569;margin:0;">
                ${choose(
                  'حديد التسليح: مطابق للمواصفة ASTM A615 Grade 60 بحد خضوع لا يقل عن 420 ميجاباسكال، مع حماية أطراف التشريك والربط بسلك مجلفن نمرة 18.',
                  'Reinforcing steel: Conforming to ASTM A615 Grade 60 with yield strength not less than 420 MPa.'
                )}
              </p>
            </section>

            <!-- Section 3 -->
            <section id="spec-sec-3" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">3. ${choose('أنظمة العزل والكسوات المعمارية والواجهات', '3. Insulation, Facades & Cladding')}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${choose(
                  'تُنفذ العوازل المائية للأسطح بنظام الممبرين المزدوج (Dual Layer 4mm SBS Membrane) مع ضمان لا يقل عن 10 سنوات، وتُعزل الجدران الخارجية بألواح بوليسترين مبثوق XPS سمك 75مم لتحقيق معامل انتقال حراري U-value مطابق لمعايير المركز السعودي لكفاءة الطاقة (SEEC).',
                  'Waterproofing for roof slabs shall be executed with dual 4mm SBS modified membrane carrying a 10-year warranty. External walls insulated with 75mm XPS.'
                )}
              </p>
            </section>

            <!-- Section 4 -->
            <section id="spec-sec-4">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">4. ${choose('الالتزام بكود البناء السعودي (SBC)', '4. Compliance with Saudi Building Code')}</h3>
              <p style="font-size:13px;color:#334155;margin:0;">
                ${choose(
                  'تمت صياغة واعتماد هذه المواصفات لتتوافق بشكل كامل مع اشتراطات SBC 201 (المعماري)، SBC 304 (الخرساني)، SBC 601 (كفاءة الطاقة)، و SBC 801 (الحماية من الحريق).',
                  'These specifications comply fully with SBC 201 (Architectural), SBC 304 (Structural Concrete), SBC 601 (Energy), and SBC 801 (Fire Protection).'
                )}
              </p>
            </section>
          </div>
        </div>
      </div>
    `;

    document.getElementById('word-print-btn')?.addEventListener('click', () => window.print());
    document.getElementById('word-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 7. RENDER PRESENTATIONS (INTERACTIVE ARCHITECTURAL SLIDE DECK)
  // ═════════════════════════════════════════════════════════════════════════════
  if (isPpt) {
    if (!isDemo) {
      renderHonestFileCard({
        title: doc.originalName,
        subtitle: choose('عرض تقديمي PowerPoint', 'Microsoft PowerPoint Presentation'),
        headerBg: '#d24726',
        badgeText: 'PPTX',
        noteText: choose(
          'العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.',
          'Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview.'
        ),
        primaryDownloadLabel: choose('تنزيل العرض التقديمي', 'Download Presentation')
      });
      return;
    }
    const slides = [
      {
        number: 1,
        title: choose('فلسفة التصميم والمفهوم المعماري', 'Design Philosophy & Architectural Concept'),
        subtitle: choose('فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase', 'Palm Villa Luxury Residence — Concept Deliverables'),
        theme: '#090d13',
        accent: '#d24726',
        html: `
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="font-size:12px;font-weight:900;color:#d24726;background:rgba(210,71,38,0.18);padding:4px 14px;border-radius:20px;letter-spacing:1px;margin-bottom:16px;">
              DARC ARCHITECTURAL PORTFOLIO 2026
            </span>
            <h1 style="font-size:clamp(22px, 4vw, 38px);font-weight:900;color:#ffffff;margin:0 0 12px;line-height:1.2;">
              PALM VILLA LUXURY CONCEPT
            </h1>
            <p style="font-size:clamp(13px, 1.8vw, 16px);color:#94a3b8;max-width:620px;line-height:1.6;margin:0 0 24px;">
              ${choose('دمج العمارة النجدية المعاصرة بالخطوط الهندسية الحديثة، مع تعزيز الانفتاح البصري والخصوصية العائلية المطلقة.', 'Seamless blend of contemporary regional architecture and modern minimalism, maximizing indoor-outdoor spatial harmony.')}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:12px;color:#cbd5e1;">
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${icon('pin', 12)} ${choose('الرياض / نخلة جميرا', 'Riyadh / Palm Jumeirah')}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${icon('compass', 12)} ${choose('المساحة المبنية: 1,450 م2', 'BUA: 1,450 sqm')}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${icon('building', 12)} ${choose('الإصدار: Rev 03', 'Revision: Rev 03')}</span>
            </div>
          </div>
        `
      },
      {
        number: 2,
        title: choose('دراسة الكتلة والتوجيه البيئي', 'Massing & Solar Shading Analysis'),
        subtitle: choose('تحليل مسار الشمس وحركة الرياح لتخفيض الأحمال الحرارية بنسبة 35%', 'Solar path & wind direction study yielding 35% thermal load reduction'),
        theme: '#0d1117',
        accent: '#0284c7',
        html: `
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#0284c7;font-weight:800;font-size:12px;text-transform:uppercase;">Analysis & Simulation</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${choose('دراسة التوجيه ومسار الإشعاع الشمسي', 'Microclimate & Solar Shading Analysis')}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${choose(
                  'تم توجيه الفتحات الزجاجية الكبرى نحو الشمال والشمال الشرقي، مع استخدام كواسر شمسية عمودية (Vertical Louvers) في الواجهات الغربية والجنوبية لتجنب وهج الشمس المباشر.',
                  'Primary fenestrations oriented towards North and Northeast, complemented by motorized architectural louvers on the West elevation to mitigate solar heat gain.'
                )}
              </p>
              <div style="display:grid;gap:8px;font-size:12px;">
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${icon('zap', 14)}</span> ${choose('توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.', '32% estimated annual HVAC cooling load reduction.')}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${icon('leaf', 14)}</span> ${choose('استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.', 'Optimal daylight autonomy across all active family spaces.')}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${icon('sun', 44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${choose('توزيع الإشعاع الشمسي المباشر', 'Direct Radiation Spectrum')}</h4>
              <p style="color:#64748b;font-size:11px;margin:0;">SBC 601 Certified Passive Thermal Envelope</p>
            </div>
          </div>
        `
      },
      {
        number: 3,
        title: choose('المخطط التوجيهي والفصل الحركي', 'Zoning & Circulation Flow'),
        subtitle: choose('التدرج من الفضاءات العامة إلى غرف النوم العائلية الخاصة', 'Public hospitality zones to private family living quarters'),
        theme: '#090d13',
        accent: '#10b981',
        html: `
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#10b981;font-weight:800;font-size:12px;">Spatial Hierarchy</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${choose('التوزيع الفضائي والتدرج الوظيفي', 'Spatial Flow & Privacy Gradients')}</h2>
              <ul style="color:#cbd5e1;font-size:13px;line-height:1.8;padding-inline-start:20px;margin:0;">
                <li><strong>${choose('الجناح الرسمي (Ground Floor Majlis):', 'Formal Majlis:')}</strong> ${choose('مدخل مستقل، بهو استقبال واسع، دورات مياه وصالة طعام فاخرة.', 'Dedicated guest entrance, expansive atrium, and luxury formal dining.')}</li>
                <li><strong>${choose('قلب الفيلا (Central Family Living):', 'Family Heart:')}</strong> ${choose('صالة عائلية بارتفاع مزدوج (Double Height) مطلة على الحديقة والمسبح.', 'Double-height living space with panoramic glazed connection to pool.')}</li>
                <li><strong>${choose('الجناح الخاص (First Floor Suites):', 'Private Suites:')}</strong> ${choose('4 أجنحة نوم ماستر مع تراسات معلقة وغرفة معيشة خاصة.', '4 Master bedroom suites with cantilevered balconies.')}</li>
              </ul>
            </div>
            <div style="background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${icon('building', 44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${choose('مخطط الحركة والخصوصية التامة', 'Circulation & Privacy Blueprint')}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${choose('فصل تام لحركة الضيوف عن خصوصية أهل المنزل.', 'Zero visual overlap between guest circulation and family quarters.')}</p>
            </div>
          </div>
        `
      },
      {
        number: 4,
        title: choose('لوحة المواد والكسوات المعمارية', 'Materiality & Texture Palette'),
        subtitle: choose('حجر ترافنتينو، خشب تيرموود معالج، زجاج عاكس وألمنيوم برونزي', 'Travertine stone, thermo-treated oak, bronze anodized aluminum'),
        theme: '#0c1015',
        accent: '#f59e0b',
        html: `
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:0 0 20px;font-weight:900;">${choose('لوحة المواد والتشطيبات الفاخرة المعتمدة', 'Curated Architectural Material Board')}</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;">
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#e2d9cc;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${choose('حجر ترافنتينو بيج روماني', 'Roman Travertine')}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${choose('ملمس طبيعي معالج للواجهات الخارجية وممرات المدخل.', 'Honed unfilled finish for primary exterior facades.')}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#654321;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${choose('خشب تيرموود معالج بالحرارة', 'Thermo-Wood Slats')}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${choose('مقاوم للعوامل الجوية والحرارة العالية مع كواسر شمسية.', 'Weather-resistant acoustic external louvers.')}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#38bdf8;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${choose('زجاج Low-E مزدوج العزل', 'Low-E Performance Glass')}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${choose('عزل صوتي 42dB مع نفاذية ضوء ممتازة وعزل حراري.', 'U-value: 1.1 W/m²K, 42dB acoustic isolation.')}</p>
              </div>
            </div>
          </div>
        `
      },
      {
        number: 5,
        title: choose('الابتكار الإنشائي والحلول الهندسية', 'Structural Innovation & Cantilevers'),
        subtitle: choose('أطراف معلقة (Cantilevers) بطول 4.20م مع بلاطات لاكمرية مسبقة الإجهاد', 'Post-tensioned 4.2m cantilevers creating column-free covered terraces'),
        theme: '#090d13',
        accent: '#8b5cf6',
        html: `
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#8b5cf6;font-weight:800;font-size:12px;">Structural Feasibility</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${choose('الحلول الإنشائية للأسقف الطائرة', 'Post-Tensioned Cantilevered Structure')}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${choose(
                  'استخدام كمرات مدفونة بنظام الكابلات مسبقة الإجهاد (Post-Tension) لإلغاء أي أعمدة في منطقة المسبح والجلسة الخارجية المفتوحة، مما يمنح إطلالة بانورامية كاملة بدون عوائق بصرية.',
                  'Integration of post-tensioned embedded transfer girders enables a 4.2m column-free overhang across the poolside terrace for uninterrupted panoramic outdoor living.'
                )}
              </p>
            </div>
            <div style="background:rgba(139,92,246,0.06);border:1px solid rgba(139,92,246,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${icon('construction', 44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${choose('بروز حر بطول 4.20م بدون أعمدة', '4.20m Column-Free Overhang')}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${choose('التحقق الإنشائي وفق كود SBC 304', 'SBC 304 Reinforced Concrete Verification')}</p>
            </div>
          </div>
        `
      },
      {
        number: 6,
        title: choose('السيناريوهات الليلية وتصميم الإنارة', 'Nightscape & Lighting Symphony'),
        subtitle: choose('درجات حرارة لونية دافئة (2700K - 3000K) مع إنارة جدارية مخفية', 'Warm 2700K-3000K indirect wash lighting emphasizing facade depth'),
        theme: '#070a0f',
        accent: '#f43f5e',
        html: `
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="color:#f43f5e;font-weight:800;font-size:12px;margin-bottom:12px;">Illumination Design</span>
            <h2 style="color:#ffffff;font-size:clamp(20px, 3vw, 30px);font-weight:900;margin:0 0 16px;">${choose('الرؤية الليلية وتوزيع الإنارة المعمارية', 'Architectural Nightscape & Facade Lighting')}</h2>
            <p style="color:#94a3b8;font-size:14px;max-width:620px;line-height:1.7;margin:0 0 24px;">
              ${choose(
                'تم تصميم الإنارة المعمارية لتعزيز بروز كتل الحجر والخشب ليلاً بدون أي تلوث ضوئي، مع تخصيص مسارات إنارة أرضية خفية حول المسبح والحدائق العلوية.',
                'Indirect warm linear wash illumination elevates natural textures, while shielded low-glare ground fixtures define evening circulation.'
              )}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn-primary" id="ppt-slide-download-btn" style="background:#d24726;border:none;padding:10px 22px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${icon('download', 14)} ${choose('تنزيل العرض التقديمي الكامل (PPTX)', 'Download Complete Presentation (PPTX)')}
              </button>
            </div>
          </div>
        `
      }
    ];

    let currentSlide = 0;

    function renderSlide() {
      const s = slides[currentSlide];
      const container = document.getElementById('ppt-slide-canvas-viewport');
      const counterEl = document.getElementById('ppt-slide-counter');
      const dotsEl = document.getElementById('ppt-slide-dots-container');

      if (counterEl) counterEl.textContent = `${choose('شريحة', 'Slide')} ${currentSlide + 1} / ${slides.length}`;

      if (dotsEl) {
        dotsEl.innerHTML = slides.map((_, i) => `
          <button type="button" class="ppt-dot" data-dot-idx="${i}" style="width:${i === currentSlide ? '24px' : '8px'};height:8px;border-radius:4px;border:none;background:${i === currentSlide ? '#d24726' : 'rgba(255,255,255,0.3)'};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${choose('انتقال للشريحة', 'Go to slide')} ${i + 1}"></button>
        `).join('');

        dotsEl.querySelectorAll('.ppt-dot').forEach(btn => {
          btn.addEventListener('click', () => {
            currentSlide = parseInt(btn.dataset.dotIdx, 10) || 0;
            renderSlide();
          });
        });
      }

      if (container) {
        container.style.backgroundColor = s.theme;
        container.innerHTML = s.html;

        document.getElementById('ppt-slide-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
      }
    }

    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${esc(doc.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${choose('عرض المفهوم المعماري الأولي', 'Concept Design Presentation Deck')}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${choose('شريحة', 'Slide')} 1 / ${slides.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${icon('download', 13)} ${choose('تنزيل PPTX الأصلي', 'Download PPTX')}
            </button>
          </div>
        </div>

        <!-- Slide Display Viewport with Touch Navigation -->
        <div style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;" id="ppt-touch-wrapper">
          <!-- Slide Canvas -->
          <div id="ppt-slide-canvas-viewport" style="width:100%;height:100%;overflow:hidden;transition:background-color 0.3s ease;">
            <!-- Slide Injected Here -->
          </div>

          <!-- Prev/Next Overlay Buttons (Apple HIG touch friendly >= 48px) -->
          <button type="button" id="ppt-prev-btn" style="position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${choose('الشريحة السابقة', 'Previous Slide')}">
            ${state.lang === 'ar' ? '›' : '‹'}
          </button>
          <button type="button" id="ppt-next-btn" style="position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${choose('الشريحة التالية', 'Next Slide')}">
            ${state.lang === 'ar' ? '‹' : '›'}
          </button>
        </div>

        <!-- Bottom Controls & Dots Indicator -->
        <div style="padding:10px 18px;background:rgba(10,14,20,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div id="ppt-slide-dots-container" style="display:flex;align-items:center;gap:6px;">
            <!-- Dots injected dynamically -->
          </div>
          <div style="font-size:11px;color:#94a3b8;">
            ${choose('استخدم الأسهم ‹ › أو اسحب الشاشة للتنقل بين الشرائح', 'Use ‹ › arrows or touch swipe to navigate slides')}
          </div>
        </div>
      </div>
    `;

    renderSlide();

    const goNext = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      renderSlide();
    };
    const goPrev = () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      renderSlide();
    };

    document.getElementById('ppt-next-btn')?.addEventListener('click', goNext);
    document.getElementById('ppt-prev-btn')?.addEventListener('click', goPrev);

    // Keyboard arrow keys (RTL-aware)
    const isRtlDeck = () => state.lang === 'ar' || (typeof document !== 'undefined' && document.documentElement?.dir === 'rtl');
    const arrowKeyHandler = (e) => {
      const rtl = isRtlDeck();
      if (e.key === 'ArrowRight') {
        if (rtl) goPrev(); else goNext();
      } else if (e.key === 'ArrowLeft') {
        if (rtl) goNext(); else goPrev();
      } else if (e.key === 'ArrowDown') {
        goNext();
      } else if (e.key === 'ArrowUp') {
        goPrev();
      }
    };
    window.addEventListener('keydown', arrowKeyHandler);
    window.__docPreviewCleanups = window.__docPreviewCleanups || [];
    window.__docPreviewCleanups.push(() => window.removeEventListener('keydown', arrowKeyHandler));

    // Touch Swipe Gestures (RTL-aware)
    const touchWrapper = document.getElementById('ppt-touch-wrapper');
    if (touchWrapper) {
      let touchStartX = 0;
      touchWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      touchWrapper.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 40) {
          const rtl = isRtlDeck();
          if (diff < 0) {
            if (rtl) goPrev(); else goNext();
          } else {
            if (rtl) goNext(); else goPrev();
          }
        }
      }, { passive: true });
    }

    document.getElementById('ppt-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 8. RENDER ARCHIVE / ZIP DELIVERABLE PACKAGES
  // ═════════════════════════════════════════════════════════════════════════════
  if (isZip) {
    viewport.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${icon('package', 18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${esc(doc.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${sizeFormatted}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${icon('download', 13)} ${choose('تنزيل كامل الحزمة المضغوطة', 'Download Full Archive')}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${icon('package', 48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${esc(doc.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${choose('ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.', 'Authentic archive deliverable. Ready for direct binary download and local extraction.')}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${icon('download', 14)} ${choose('تنزيل الحزمة المضغوطة الآن', 'Download Archive Now')} (${sizeFormatted})
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('zip-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
    document.getElementById('zip-cta-download')?.addEventListener('click', () => downloadDocument(doc.id));
    return;
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // 9. FALLBACK FOR OTHER DELIVERABLES
  // ═════════════════════════════════════════════════════════════════════════════
  viewport.innerHTML = `
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${fmt.bg};color:${fmt.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${fmt.border};">
        ${fmt.ext}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${esc(doc.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${choose('هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.', 'This architectural document is ready for direct download or local desktop review.')}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${icon('download', 14)} ${choose('تنزيل الملف الآن', 'Download File')} (${sizeFormatted})
        </button>
      </div>
    </div>
  `;

  document.getElementById('fallback-download-btn')?.addEventListener('click', () => downloadDocument(doc.id));
  }

  // Wire Engine Switcher Buttons
  document.getElementById('btn-engine-native')?.addEventListener('click', () => setEngine('native'));
  document.getElementById('btn-engine-drive')?.addEventListener('click', () => setEngine('drive'));

  // Initialize Native High-Fidelity Viewer by default
  setEngine('native');
}
