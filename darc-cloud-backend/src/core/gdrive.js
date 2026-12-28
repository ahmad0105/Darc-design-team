import crypto from 'node:crypto';
import { Buffer } from 'node:buffer';
import { singleFlight } from './cache.js';

let _cachedOAuthToken = null;
let _cachedOAuthExpiry = 0;
let _cachedSAToken = null;
let _cachedSAExpiry = 0;

export function invalidateAccessToken() {
  _cachedOAuthToken = null;
  _cachedOAuthExpiry = 0;
  _cachedSAToken = null;
  _cachedSAExpiry = 0;
}

let _devVars = null;
async function resolveEnv(env, key) {
  if (env?.[key]) return env[key];
  if (!_devVars) {
    _devVars = {};
    try {
      const { default: fs } = await import('node:fs');
      if (fs.existsSync('.dev.vars')) {
        const txt = fs.readFileSync('.dev.vars', 'utf8');
        txt.split('\n').forEach(l => {
          const idx = l.indexOf('=');
          if (idx > 0) {
            const k = l.substring(0, idx).trim();
            let v = l.substring(idx + 1).trim();
            if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
            _devVars[k] = v;
          }
        });
      }
    } catch (e) {
      _devVars = {};
    }
  }
  return _devVars?.[key] || env?.[key];
}

/**
 * Gets an OAuth2 Access Token for Google Drive using either OAuth2 User Refresh Token (5TB Quota) or Service Account.
 */
export async function getAccessToken(env) {
  const now = Math.floor(Date.now() / 1000);

  const refreshToken = await resolveEnv(env, 'GDRIVE_REFRESH_TOKEN');
  const clientId = await resolveEnv(env, 'GDRIVE_CLIENT_ID');
  const clientSecret = await resolveEnv(env, 'GDRIVE_CLIENT_SECRET');

  // 1. Prefer OAuth2 Refresh Token (Uses Ahmad Alhashmi's 5TB Google One Quota)
  if (refreshToken && clientId && clientSecret) {
    if (_cachedOAuthToken && now < _cachedOAuthExpiry - 60) {
      return _cachedOAuthToken;
    }
    const oauthToken = await singleFlight('gdrive_oauth_token', async () => {
      const innerNow = Math.floor(Date.now() / 1000);
      if (_cachedOAuthToken && innerNow < _cachedOAuthExpiry - 60) {
        return _cachedOAuthToken;
      }
      try {
        const res = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            refresh_token: refreshToken,
            grant_type: 'refresh_token'
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.access_token) {
          _cachedOAuthToken = data.access_token;
          _cachedOAuthExpiry = innerNow + (Number(data.expires_in) || 3600);
          return _cachedOAuthToken;
        }
        console.warn('[GDrive] OAuth token refresh failed, falling back to Service Account:', data);
      } catch (e) {
        console.warn('[GDrive] OAuth refresh error:', e.message);
      }
      return null;
    });
    if (oauthToken) return oauthToken;
  }

  // 2. Fallback to Service Account (cached until exp - 60s and coalesced via singleFlight)
  if (_cachedSAToken && now < _cachedSAExpiry - 60) {
    return _cachedSAToken;
  }

  const clientEmail = await resolveEnv(env, 'GDRIVE_CLIENT_EMAIL');
  let privateKey = await resolveEnv(env, 'GDRIVE_PRIVATE_KEY');
  if (!clientEmail || !privateKey) throw new Error("GDRIVE credentials (OAuth or Service Account) are missing");

  privateKey = privateKey.replace(/\\n/g, '\n');

  return singleFlight('gdrive_sa_token', async () => {
    const innerNow = Math.floor(Date.now() / 1000);
    if (_cachedSAToken && innerNow < _cachedSAExpiry - 60) {
      return _cachedSAToken;
    }

    const payload = {
      iss: clientEmail,
      sub: clientEmail,
      aud: 'https://oauth2.googleapis.com/token',
      iat: innerNow,
      exp: innerNow + 3600,
      scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/drive.metadata https://www.googleapis.com/auth/drive'
    };

    const header = { alg: 'RS256', typ: 'JWT' };
    const encodedHeader = Buffer.from(JSON.stringify(header)).toString('base64url');
    const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const unsignedToken = `${encodedHeader}.${encodedPayload}`;

    const sign = crypto.createSign('RSA-SHA256');
    sign.update(unsignedToken);
    const signature = sign.sign(privateKey, 'base64url');

    const jwt = `${unsignedToken}.${signature}`;

    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.access_token) {
      throw new Error(data.error_description || 'Failed to get GDrive access token');
    }

    _cachedSAToken = data.access_token;
    _cachedSAExpiry = innerNow + (Number(data.expires_in) || 3600);
    return _cachedSAToken;
  });
}

async function fetchDriveWithAuthRetry(env, url, initOrFactory) {
  let token = await getAccessToken(env);
  const buildInit = (t) => {
    const base = typeof initOrFactory === 'function' ? initOrFactory(t) : (initOrFactory || {});
    return {
      ...base,
      headers: {
        ...(base.headers || {}),
        'Authorization': `Bearer ${t}`
      }
    };
  };

  let res = await fetch(url, buildInit(token));
  if (res.status === 401) {
    invalidateAccessToken();
    token = await getAccessToken(env);
    res = await fetch(url, buildInit(token));
  }
  return res;
}

/**
 * Uploads a file Buffer/ArrayBuffer to Google Drive.
 */
export async function uploadToGoogleDrive(env, fileBuffer, fileName, mimeType, parentFolderId = null) {
  // Clean up the folder ID just in case it has URL params
  const rawRootId = await resolveEnv(env, 'GDRIVE_ROOT_FOLDER_ID');
  let rootFolderId = (rawRootId || '').split('?')[0];
  const targetFolder = parentFolderId || rootFolderId;

  const metadata = {
    name: fileName,
    parents: targetFolder ? [targetFolder] : []
  };

  const res = await fetchDriveWithAuthRetry(
    env,
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink,webContentLink',
    () => {
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', new Blob([fileBuffer], { type: mimeType }), fileName);
      return { method: 'POST', body: form };
    }
  );

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || 'Upload failed');

  return {
    id: data.id,
    webViewLink: data.webViewLink,
    webContentLink: data.webContentLink
  };
}

/**
 * Streams a private Google Drive file directly using authenticated Bearer credentials.
 * Supports HTTP Range forwarding (including Safari bytes=0-1 probes) and retries once on 401.
 */
export async function streamDriveFile(env, fileId, rangeHeader = null, method = 'GET') {
  if (!fileId || typeof fileId !== 'string') {
    throw new Error('Invalid Google Drive file ID');
  }
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media&supportsAllDrives=true`;
  const reqMethod = method === 'HEAD' ? 'HEAD' : 'GET';

  const doFetch = async (token) => {
    const headers = {
      'Authorization': `Bearer ${token}`
    };
    if (rangeHeader && typeof rangeHeader === 'string') {
      headers['Range'] = rangeHeader;
    }
    return await fetch(url, { method: reqMethod, headers, redirect: 'follow' });
  };

  let token = await getAccessToken(env);
  let res = await doFetch(token);
  if (res.status === 401) {
    invalidateAccessToken();
    token = await getAccessToken(env);
    res = await doFetch(token);
  }
  return res;
}

export async function deleteFromGoogleDrive(env, fileId) {
  if (!fileId || typeof fileId !== 'string') {
    return { ok: true, status: 404, notFound: true };
  }
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?supportsAllDrives=true`;
  let token = await getAccessToken(env);
  let res = await fetch(url, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (res.status === 401) {
    invalidateAccessToken();
    token = await getAccessToken(env);
    res = await fetch(url, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
  }
  if (res.ok || res.status === 404) {
    return { ok: true, status: res.status, notFound: res.status === 404 };
  }
  const err = await res.text().catch(() => '');
  console.warn('[GDrive] Failed to delete file:', res.status, err);
  return { ok: false, status: res.status, error: err || `HTTP ${res.status}` };
}

/**
 * Moves a Google Drive file to/from Drive Trash (reversible soft delete sync).
 */
export async function setGoogleDriveFileTrashed(env, fileId, trashed = true) {
  if (!fileId || typeof fileId !== 'string') {
    return { ok: false, status: 400, error: 'Invalid Google Drive file ID' };
  }
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?supportsAllDrives=true&fields=id,trashed`;
  const body = JSON.stringify({ trashed: Boolean(trashed) });

  let token = await getAccessToken(env);
  let res = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body
  });
  if (res.status === 401) {
    invalidateAccessToken();
    token = await getAccessToken(env);
    res = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body
    });
  }

  if (res.ok) {
    return { ok: true, status: res.status, trashed: Boolean(trashed) };
  }
  if (res.status === 404) {
    // Trashing an already-deleted file is idempotently ok; untrashing a permanently deleted file cannot succeed
    return { ok: Boolean(trashed), status: 404, notFound: true };
  }
  const err = await res.text().catch(() => '');
  console.warn(`[GDrive] Failed to set trashed=${Boolean(trashed)} for ${fileId}:`, res.status, err);
  return { ok: false, status: res.status, error: err || `HTTP ${res.status}` };
}

export async function trashGoogleDriveFile(env, fileId) {
  return setGoogleDriveFileTrashed(env, fileId, true);
}

export async function untrashGoogleDriveFile(env, fileId) {
  return setGoogleDriveFileTrashed(env, fileId, false);
}

/**
 * Extracts a Google Drive file ID from a document row (drive_file_id / driveFileId) or Google Drive URL.
 */
export function extractDriveFileId(docOrUrl) {
  const directId = docOrUrl && typeof docOrUrl === 'object' ? (docOrUrl.drive_file_id || docOrUrl.driveFileId) : null;
  if (typeof directId === 'string' && /^[a-zA-Z0-9_-]{10,128}$/.test(directId.trim())) {
    return directId.trim();
  }
  const rawUrl = typeof docOrUrl === 'string' ? docOrUrl : docOrUrl?.disk_filename;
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

/**
 * Authoritatively checks whether a Google Drive file still exists and is not trashed.
 * Distinguishes confirmed missing/trashed states from transient network/auth/rate-limit errors.
 */
export async function getDriveFileStatus(env, fileId) {
  if (!fileId || typeof fileId !== 'string') {
    return { status: 'error', httpStatus: 400 };
  }
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=id,trashed,name,mimeType,size,parents&supportsAllDrives=true`;
  try {
    let token = await getAccessToken(env);
    let res = await fetch(url, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.status === 401) {
      invalidateAccessToken();
      token = await getAccessToken(env);
      res = await fetch(url, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      });
    }
    if (res.status === 404) {
      return { status: 'not_found', trashed: true, httpStatus: 404 };
    }
    if (!res.ok) {
      return { status: 'error', httpStatus: res.status };
    }
    const meta = await res.json().catch(() => ({}));
    if (meta.trashed === true) {
      return { status: 'trashed', trashed: true, httpStatus: 200, meta };
    }
    return { status: 'exists', trashed: false, httpStatus: 200, meta };
  } catch (err) {
    return { status: 'error', httpStatus: 0, error: err?.message || 'Network error' };
  }
}

// In-memory cache for folder IDs: key = `${parentId}:${folderName}`, value = folderId
const _folderCache = new Map();

function invalidateFolderCache(folderId = null) {
  if (!folderId) {
    _folderCache.clear();
    return;
  }
  const cleanId = String(folderId).split('?')[0];
  for (const [k, v] of _folderCache.entries()) {
    if (v === cleanId || k.startsWith(`${cleanId}:`)) {
      _folderCache.delete(k);
    }
  }
}

/**
 * Finds or creates a folder on Google Drive under parentId.
 * If the folder already exists, returns its ID.
 * If not, creates it immediately and returns the new ID.
 */
export async function getOrCreateFolder(env, folderName, parentId) {
  if (!folderName || !parentId) return parentId;
  const cleanParentId = parentId.split('?')[0];
  const cacheKey = `${cleanParentId}:${folderName}`;
  if (_folderCache.has(cacheKey)) {
    return _folderCache.get(cacheKey);
  }

  return singleFlight(`gdrive_folder:${cacheKey}`, async () => {
    if (_folderCache.has(cacheKey)) {
      return _folderCache.get(cacheKey);
    }
    if (_folderCache.size > 1000) {
      let evicted = 0;
      for (const oldestKey of _folderCache.keys()) {
        _folderCache.delete(oldestKey);
        evicted++;
        if (evicted >= 200) break;
      }
    }

    const safeName = folderName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const safeParentId = cleanParentId.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const q = `name = '${safeName}' and '${safeParentId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;

    try {
      const searchRes = await fetchDriveWithAuthRetry(
        env,
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id)&pageSize=1&supportsAllDrives=true&includeItemsFromAllDrives=true`,
        { method: 'GET' }
      );
      const searchData = await searchRes.json().catch(() => ({}));
      if (searchData.files && searchData.files.length > 0) {
        const foundId = searchData.files[0].id;
        _folderCache.set(cacheKey, foundId);
        return foundId;
      }
    } catch (e) {
      console.warn('[GDrive] Search folder error:', e.message);
    }

    // Folder doesn't exist, create it immediately
    try {
      const createRes = await fetchDriveWithAuthRetry(
        env,
        'https://www.googleapis.com/drive/v3/files?fields=id&supportsAllDrives=true',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: folderName,
            mimeType: 'application/vnd.google-apps.folder',
            parents: [cleanParentId]
          })
        }
      );
      const createData = await createRes.json().catch(() => ({}));
      if (createRes.ok && createData.id) {
        _folderCache.set(cacheKey, createData.id);
        return createData.id;
      }
      console.warn('[GDrive] Failed to create folder:', createData);
    } catch (e) {
      console.warn('[GDrive] Create folder error:', e.message);
    }

    return cleanParentId; // fallback
  });
}

/**
 * Resolves or creates the Google Drive hierarchy for a project and task.
 * Hierarchy: Root Folder -> Project Folder -> Task Folder
 * Runs project and task DB metadata queries in parallel (or skips them if pre-fetched).
 * @param {any} env
 * @param {any} supabase
 * @param {{ projectId?: string|null, taskId?: string|null, project?: any, task?: any }} [options]
 */
export async function resolveTargetFolder(env, supabase, { projectId, taskId, project = null, task = null } = {}) {
  const rawRootId = await resolveEnv(env, 'GDRIVE_ROOT_FOLDER_ID');
  let currentParentId = (rawRootId || '').split('?')[0];
  if (!currentParentId) return null;

  let resolvedProject = project;
  let resolvedTask = task;

  if (supabase && ((projectId && !resolvedProject) || (taskId && !resolvedTask))) {
    const [projRes, taskRes] = await Promise.all([
      (projectId && !resolvedProject)
        ? supabase.from('projects').select('name_ar, name_en, code').eq('id', projectId).is('deleted_at', null).maybeSingle()
        : Promise.resolve({ data: resolvedProject }),
      (taskId && !resolvedTask)
        ? supabase.from('tasks').select('title_ar, title_en').eq('id', taskId).is('deleted_at', null).maybeSingle()
        : Promise.resolve({ data: resolvedTask })
    ]);
    resolvedProject = projRes?.data || null;
    resolvedTask = taskRes?.data || null;
  }

  // 1. Resolve Project Folder
  if (resolvedProject) {
    try {
      const projName = resolvedProject.name_ar || resolvedProject.name_en || projectId;
      const folderName = resolvedProject.code ? `${resolvedProject.code} - ${projName}` : projName;
      currentParentId = await getOrCreateFolder(env, folderName, currentParentId);
    } catch (e) {
      console.warn('[GDrive] Project folder resolution warning:', e.message);
    }
  }

  // 2. Resolve Task Folder (inside Project Folder)
  if (resolvedTask) {
    try {
      const taskName = resolvedTask.title_ar || resolvedTask.title_en || taskId;
      currentParentId = await getOrCreateFolder(env, taskName, currentParentId);
    } catch (e) {
      console.warn('[GDrive] Task folder resolution warning:', e.message);
    }
  }

  return currentParentId;
}

/**
 * Creates a resumable upload session on Google Drive.
 * Returns the resumable upload URL with CORS enabled for the given origin.
 */
export async function createResumableSession(env, fileName, mimeType, origin = null, fileSize = null, parentFolderId = null) {
  const rawFolderId = await resolveEnv(env, 'GDRIVE_ROOT_FOLDER_ID');
  let rootFolderId = (rawFolderId || '').split('?')[0];
  const targetFolder = parentFolderId || rootFolderId;

  const metadata = {
    name: fileName,
    parents: targetFolder ? [targetFolder] : []
  };

  const headers = {
    'Content-Type': 'application/json',
    'X-Upload-Content-Type': mimeType
  };
  if (fileSize) {
    headers['X-Upload-Content-Length'] = fileSize.toString();
  }
  if (origin) {
    headers['Origin'] = origin;
  }

  const res = await fetchDriveWithAuthRetry(
    env,
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id,name,size,md5Checksum,webViewLink,webContentLink',
    {
      method: 'POST',
      headers,
      body: JSON.stringify(metadata)
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Failed to create resumable session');
  }

  // The Resumable URL is in the Location header
  return res.headers.get('Location');
}

/**
 * Fetches Google Drive file metadata (view/content links, size, checksum) without granting public access.
 */
export async function finalizeGoogleDrivePermissions(env, fileId) {
  const fileRes = await fetchDriveWithAuthRetry(
    env,
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=webViewLink,webContentLink,size,md5Checksum&supportsAllDrives=true`,
    { method: 'GET' }
  );
  const fileInfo = await fileRes.json().catch(() => ({}));

  return {
    id: fileId,
    webViewLink: fileInfo.webViewLink,
    webContentLink: fileInfo.webContentLink,
    size: fileInfo.size ? Number(fileInfo.size) : null,
    md5Checksum: fileInfo.md5Checksum || null
  };
}

/**
 * Fetches a high-resolution browser-compatible JPEG thumbnail for a Google Drive file.
 * Enables cross-browser preview for formats like HEIC, TIFF, RAW, and video posters
 * without granting public ACLs on the Drive file.
 */
export async function fetchDriveThumbnail(env, fileId, size = 1600) {
  if (!fileId || typeof fileId !== 'string') return null;

  const metaUrl = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=thumbnailLink,mimeType&supportsAllDrives=true`;
  let token = await getAccessToken(env);
  let metaRes = await fetch(metaUrl, { headers: { 'Authorization': `Bearer ${token}` } });
  if (metaRes.status === 401) {
    invalidateAccessToken();
    token = await getAccessToken(env);
    metaRes = await fetch(metaUrl, { headers: { 'Authorization': `Bearer ${token}` } });
  }
  if (!metaRes.ok) {
    return null;
  }
  const meta = await metaRes.json().catch(() => ({}));
  if (!meta.thumbnailLink || typeof meta.thumbnailLink !== 'string') {
    return null;
  }

  const clampedSize = Math.max(200, Math.min(2048, Number(size) || 1600));
  let sizedUrl = meta.thumbnailLink;
  if (/=s\d+/.test(sizedUrl)) {
    sizedUrl = sizedUrl.replace(/=s\d+/, `=s${clampedSize}`);
  } else if (/=w\d+-h\d+/.test(sizedUrl)) {
    sizedUrl = sizedUrl.replace(/=w\d+-h\d+/, `=w${clampedSize}-h${clampedSize}`);
  }

  const fetchThumbUrl = async (targetUrl) => {
    let isSignedGoogleUserContent = false;
    try {
      const parsed = new URL(targetUrl);
      isSignedGoogleUserContent = parsed.hostname.endsWith('.googleusercontent.com');
    } catch {
      return null;
    }

    // Signed lh3.googleusercontent.com URLs often return 401/403 when sent an Authorization header;
    // try without Bearer first for googleusercontent.com and fall back to Bearer if needed.
    const tryOrder = isSignedGoogleUserContent ? [false, true] : [true, false];
    for (const withAuth of tryOrder) {
      try {
        const res = await fetch(targetUrl, {
          ...(withAuth ? { headers: { 'Authorization': `Bearer ${token}` } } : {}),
          redirect: 'follow'
        });
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res.ok && (!ct || ct.startsWith('image/'))) {
          return res;
        }
      } catch (_) {}
    }
    return null;
  };

  const sizedRes = await fetchThumbUrl(sizedUrl);
  if (sizedRes) return sizedRes;

  // Fallback to the raw signed thumbnailLink if resizing query failed signature check
  if (sizedUrl !== meta.thumbnailLink) {
    return await fetchThumbUrl(meta.thumbnailLink);
  }
  return null;
}
