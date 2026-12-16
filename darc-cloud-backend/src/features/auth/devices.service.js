import crypto from 'node:crypto';
import { getClientIp } from '../../core/rate-limit.js';
import { persistSessionRevocation } from './password.utils.js';

const MAX_DEVICES_PER_USER = 12;

export function parseDeviceInfo(userAgent = '') {
  const ua = String(userAgent || '');
  const lower = ua.toLowerCase();

  let deviceType = 'desktop';
  if (/ipad|tablet|playbook|silk/i.test(lower) || (/android/i.test(lower) && !/mobile/i.test(lower))) {
    deviceType = 'tablet';
  } else if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(lower)) {
    deviceType = 'mobile';
  }

  let os = 'Unknown';
  if (/ipad/i.test(lower)) os = 'iPadOS';
  else if (/iphone|ipod/i.test(lower)) os = 'iOS';
  else if (/android/i.test(lower)) os = 'Android';
  else if (/windows/i.test(lower)) os = 'Windows';
  else if (/mac os x|macintosh/i.test(lower)) os = 'macOS';
  else if (/linux/i.test(lower)) os = 'Linux';

  let browser = 'Unknown';
  if (/edg\/|edga\/|edgios\//i.test(lower)) browser = 'Edge';
  else if (/opr\/|opera/i.test(lower)) browser = 'Opera';
  else if (/firefox|fxios/i.test(lower)) browser = 'Firefox';
  else if (/chrome|crios/i.test(lower)) browser = 'Chrome';
  else if (/safari/i.test(lower)) browser = 'Safari';

  const deviceLabel = (browser !== 'Unknown' && os !== 'Unknown')
    ? `${browser} on ${os}`
    : (browser !== 'Unknown' ? browser : (os !== 'Unknown' ? os : 'Web Session'));

  return { deviceType, os, browser, deviceLabel };
}

export function maskClientIp(rawIp) {
  if (!rawIp) return '***';
  const ip = String(rawIp).trim();
  if (ip.includes(':')) {
    const parts = ip.split(':').filter(Boolean);
    return `${parts.slice(0, 2).join(':') || '::'}:****:****`;
  }
  const parts = ip.split('.');
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.***.***`;
  }
  return ip.slice(0, 4) + '***';
}

export function hashSessionJti(jti) {
  if (!jti || typeof jti !== 'string') return '';
  return crypto.createHash('sha256').update(jti).digest('hex').slice(0, 24);
}

export function extractGeoFromContext(c) {
  const rawCountry = c?.req?.header?.('cf-ipcountry') || c?.req?.raw?.cf?.country || '';
  const rawCity = c?.req?.header?.('cf-ipcity') || c?.req?.raw?.cf?.city || '';
  const country = /^[A-Za-z]{2,3}$/.test(String(rawCountry).trim())
    ? String(rawCountry).trim().toUpperCase()
    : null;
  const city = String(rawCity || '').replace(/[\r\n\t<>]/g, '').trim().slice(0, 80) || null;
  return { country, city };
}

export function isImpersonatedRequest(c, opts = {}) {
  if (opts?.isImpersonated === true) return true;
  if (opts?.impBy) return true;
  if (c?.get?.('isImpersonated') === true) return true;
  if (c?.get?.('impersonatedBy')) return true;
  const reqPath = String(c?.req?.path || '');
  if (reqPath.includes('/impersonate')) return true;
  return false;
}

function formatLocation(city, country) {
  if (city && country) return `${city}, ${country}`;
  if (country) return country;
  if (city) return city;
  return '';
}

function isMissingTableError(error) {
  if (!error) return false;
  const code = String(error.code || '');
  const msg = String(error.message || '').toLowerCase();
  return code === '42P01' || code === 'PGRST205' || msg.includes('user_login_devices') || msg.includes('relation') || msg.includes('does not exist');
}

function toPublicDevice(row, currentJtiHash, currentSid, isImpersonated) {
  const sessionIdHash = row.session_id_hash || row.sessionIdHash || '';
  const rowSid = row.sid || null;
  const city = row.city || null;
  const country = row.country || null;
  const matchesCurrent = Boolean(
    !isImpersonated && (
      (currentJtiHash && sessionIdHash && sessionIdHash === currentJtiHash) ||
      (currentSid && rowSid && rowSid === currentSid)
    )
  );
  return {
    id: row.id,
    deviceType: row.device_type || row.deviceType || 'desktop',
    os: row.os || 'Unknown',
    browser: row.browser || 'Unknown',
    deviceLabel: row.device_label || row.deviceLabel || `${row.browser || 'Web'} on ${row.os || 'Device'}`,
    maskedIp: row.masked_ip || row.maskedIp || '***',
    country,
    city,
    location: formatLocation(city, country),
    authMethod: row.auth_method || row.authMethod || 'password',
    sessionIdHash,
    firstSeenAt: row.first_seen_at || row.firstSeenAt || row.last_seen_at || row.lastSeenAt || null,
    lastSeenAt: row.last_seen_at || row.lastSeenAt || null,
    isCurrent: matchesCurrent
  };
}

/**
 * Records a user's login device/session.
 * SECURITY CRITICAL: NEVER records a device when the session is an Admin Impersonation
 * (explicit claim/context/path guard).
 */
export async function recordLoginDevice(c, supabase, user, opts = {}) {
  if (isImpersonatedRequest(c, opts)) {
    return { ok: true, skipped: true, reason: 'impersonated_session' };
  }
  const userId = user?.id || opts?.userId;
  if (!userId || userId === 'usr_demo' || String(userId).startsWith('usr_demo') || c?.get?.('isDemo')) {
    return { ok: true, skipped: true, reason: 'demo_session' };
  }
  if (!supabase) {
    return { ok: false, skipped: true, reason: 'no_db' };
  }

  const ua = c?.req?.header?.('user-agent') || '';
  const { deviceType, os, browser, deviceLabel } = parseDeviceInfo(ua);
  const rawIp = getClientIp(c);
  const maskedIp = maskClientIp(rawIp);
  const { country, city } = extractGeoFromContext(c);
  const authMethod = String(opts.authMethod || 'password').slice(0, 32);
  const jti = typeof opts.jti === 'string' ? opts.jti : '';
  const sid = typeof opts.sid === 'string' && opts.sid ? opts.sid : (jti || crypto.randomUUID());
  const sessionIdHash = hashSessionJti(jti || `${userId}:${Date.now()}`);
  const nowIso = opts.nowIso || new Date().toISOString();

  const deviceKey = crypto
    .createHash('sha256')
    .update(`${userId}:${deviceType}:${os}:${browser}:${maskedIp}`)
    .digest('hex')
    .slice(0, 16);
  const deviceId = `dev_${deviceKey.slice(0, 12)}`;

  // 1. Primary storage: dedicated user_login_devices table
  try {
    const tableQuery = supabase.from?.('user_login_devices');
    if (tableQuery && typeof tableQuery.upsert === 'function') {
      const rowData = {
        id: deviceId,
        user_id: userId,
        device_key: deviceKey,
        device_type: deviceType,
        os,
        browser,
        device_label: deviceLabel,
        masked_ip: maskedIp,
        country,
        city,
        auth_method: authMethod,
        session_id_hash: sessionIdHash,
        jti: jti || null,
        sid,
        last_seen_at: nowIso,
        revoked_at: null,
        updated_at: nowIso
      };
      let { error } = await tableQuery.upsert([rowData], { onConflict: 'user_id,device_key' });
      if (error && (error.code === '42703' || error.code === 'PGRST204' || String(error.message || '').includes('sid'))) {
        delete rowData.sid;
        const retry = await tableQuery.upsert([rowData], { onConflict: 'user_id,device_key' });
        error = retry.error;
      }

      if (!error) {
        return { ok: true, storage: 'table', deviceId, sessionIdHash, sid };
      }
      if (!isMissingTableError(error)) {
        console.warn('[Devices] Table upsert warning:', error.message);
      }
    }
  } catch (err) {
    // Fall through to custom_fields fallback
  }

  // 2. Resilient fallback: users.custom_fields.loginDevices (stripped by sanitizeUserCustomFields)
  try {
    const { data: uRow } = await supabase.from('users').select('custom_fields').eq('id', userId).maybeSingle();
    const existingFields = (uRow?.custom_fields && typeof uRow.custom_fields === 'object') ? uRow.custom_fields : {};
    const existingList = Array.isArray(existingFields.loginDevices) ? existingFields.loginDevices : [];
    const prev = existingList.find((d) => d && d.id === deviceId);
    const entry = {
      id: deviceId,
      deviceKey,
      deviceType,
      os,
      browser,
      deviceLabel,
      maskedIp,
      country,
      city,
      authMethod,
      sessionIdHash,
      jti: jti || null,
      sid,
      firstSeenAt: prev?.firstSeenAt || nowIso,
      lastSeenAt: nowIso
    };
    const nextList = [entry, ...existingList.filter((d) => d && d.id !== deviceId)].slice(0, MAX_DEVICES_PER_USER);
    await supabase.from('users').update({
      custom_fields: { ...existingFields, loginDevices: nextList },
      updated_at: nowIso
    }).eq('id', userId);
    return { ok: true, storage: 'custom_fields', deviceId, sessionIdHash, sid };
  } catch (err) {
    console.warn('[Devices] Fallback persist warning:', err.message);
    return { ok: false, error: err.message };
  }
}

/**
 * Updates the active jti/session_id_hash on sliding session refresh and revokes the previous jti
 * so single-device revocation remains accurate across sliding refreshes (B3).
 */
export async function updateDeviceSessionOnRefresh(supabase, userId, { sid = null, oldJti = null, newJti = null, oldExp = 0 } = {}) {
  if (!supabase || !userId || !newJti) return;
  const nowIso = new Date().toISOString();
  const newHash = hashSessionJti(newJti);

  // 1. Update matching device row in user_login_devices by sid or oldJti
  try {
    const table = supabase.from?.('user_login_devices');
    if (table && typeof table.update === 'function') {
      if (sid) {
        await table.update({ jti: newJti, session_id_hash: newHash, last_seen_at: nowIso, updated_at: nowIso })
          .eq('user_id', userId)
          .eq('sid', sid);
      } else if (oldJti) {
        await table.update({ jti: newJti, session_id_hash: newHash, last_seen_at: nowIso, updated_at: nowIso })
          .eq('user_id', userId)
          .eq('jti', oldJti);
      }
    }
  } catch (_) {}

  // 2. Revoke the superseded JTI so it cannot be replayed during the remaining 48h window
  if (oldJti && oldJti !== newJti) {
    await persistSessionRevocation(supabase, { userId, jti: oldJti, exp: oldExp }).catch(() => {});
  }
}

export async function listUserDevices(supabase, userId, { currentJti = null, currentSid = null, isImpersonated = false } = {}) {
  if (!supabase || !userId) return [];
  const currentJtiHash = hashSessionJti(currentJti);

  // 1. Try dedicated table
  try {
    const tableQuery = supabase.from?.('user_login_devices');
    if (tableQuery && typeof tableQuery.select === 'function') {
      let res = await tableQuery
        .select('id, device_type, os, browser, device_label, masked_ip, country, city, auth_method, session_id_hash, sid, first_seen_at, last_seen_at')
        .eq('user_id', userId)
        .is('revoked_at', null)
        .order('last_seen_at', { ascending: false })
        .limit(MAX_DEVICES_PER_USER);

      if (res?.error && (res.error.code === '42703' || res.error.code === 'PGRST204' || String(res.error.message || '').includes('sid'))) {
        res = await tableQuery
          .select('id, device_type, os, browser, device_label, masked_ip, country, city, auth_method, session_id_hash, first_seen_at, last_seen_at')
          .eq('user_id', userId)
          .is('revoked_at', null)
          .order('last_seen_at', { ascending: false })
          .limit(MAX_DEVICES_PER_USER);
      }

      if (!res?.error && Array.isArray(res?.data)) {
        if (res.data.length > 0) {
          return res.data.map((row) => toPublicDevice(row, currentJtiHash, currentSid, isImpersonated));
        }
      } else if (res?.error && !isMissingTableError(res.error)) {
        console.warn('[Devices] Table select warning:', res.error.message);
      }
    }
  } catch (_) {}

  // 2. Fallback to users.custom_fields.loginDevices
  try {
    const { data: uRow } = await supabase.from('users').select('custom_fields').eq('id', userId).maybeSingle();
    const list = Array.isArray(uRow?.custom_fields?.loginDevices) ? uRow.custom_fields.loginDevices : [];
    return list
      .filter((d) => d && d.id && !d.revokedAt)
      .sort((a, b) => Date.parse(b.lastSeenAt || 0) - Date.parse(a.lastSeenAt || 0))
      .slice(0, MAX_DEVICES_PER_USER)
      .map((row) => toPublicDevice(row, currentJtiHash, currentSid, isImpersonated));
  } catch (err) {
    console.warn('[Devices] Fallback list warning:', err.message);
    return [];
  }
}

export async function revokeUserDevice(supabase, userId, deviceId) {
  if (!supabase || !userId || !deviceId || !/^dev_[a-f0-9]{8,24}$/i.test(deviceId)) {
    return { ok: false, status: 400, error: 'معرف الجهاز غير صالح.' };
  }

  const nowIso = new Date().toISOString();
  let revokedJti = null;
  let revokedSid = null;
  let found = false;

  // 1. Mark revoked in user_login_devices if table exists
  try {
    const tableQuery = supabase.from?.('user_login_devices');
    if (tableQuery && typeof tableQuery.select === 'function') {
      let selRes = await tableQuery
        .select('id, jti, sid')
        .eq('id', deviceId)
        .eq('user_id', userId)
        .is('revoked_at', null)
        .maybeSingle();

      if (selRes?.error && (selRes.error.code === '42703' || selRes.error.code === 'PGRST204' || String(selRes.error.message || '').includes('sid'))) {
        selRes = await tableQuery
          .select('id, jti')
          .eq('id', deviceId)
          .eq('user_id', userId)
          .is('revoked_at', null)
          .maybeSingle();
      }

      if (!selRes?.error && selRes?.data) {
        found = true;
        revokedJti = selRes.data.jti || null;
        revokedSid = selRes.data.sid || null;
        await supabase
          .from('user_login_devices')
          .update({ revoked_at: nowIso, updated_at: nowIso })
          .eq('id', deviceId)
          .eq('user_id', userId);
      }
    }
  } catch (_) {}

  // 2. Also check custom_fields.loginDevices fallback
  try {
    const { data: uRow } = await supabase.from('users').select('custom_fields').eq('id', userId).maybeSingle();
    if (uRow) {
      const existingFields = (uRow.custom_fields && typeof uRow.custom_fields === 'object') ? uRow.custom_fields : {};
      const existingList = Array.isArray(existingFields.loginDevices) ? existingFields.loginDevices : [];
      const match = existingList.find((d) => d && d.id === deviceId);
      if (match) {
        found = true;
        if (!revokedJti && match.jti) revokedJti = match.jti;
        if (!revokedSid && match.sid) revokedSid = match.sid;
        const nextList = existingList.filter((d) => d && d.id !== deviceId);
        await supabase.from('users').update({
          custom_fields: { ...existingFields, loginDevices: nextList },
          updated_at: nowIso
        }).eq('id', userId);
      }
    }
  } catch (err) {
    console.warn('[Devices] Revoke fallback warning:', err.message);
  }

  if (!found) {
    return { ok: false, status: 404, error: 'الجهاز غير موجود أو تم تسجيل خروجه مسبقاً.' };
  }

  // 3. Persist durable revocation for BOTH jti and sid so refreshed sessions in this device family are blocked
  if (revokedJti || revokedSid) {
    await persistSessionRevocation(supabase, {
      userId,
      jti: revokedJti,
      sid: revokedSid
    });
  }

  return { ok: true, revoked: true, deviceId };
}

export function getDemoDevices() {
  const now = Date.now();
  return [
    {
      id: 'dev_demo_mac001',
      deviceType: 'desktop',
      os: 'macOS',
      browser: 'Chrome',
      deviceLabel: 'Chrome on macOS',
      maskedIp: '185.191.***.***',
      country: 'AE',
      city: 'Dubai',
      location: 'Dubai, AE',
      authMethod: 'passkey',
      sessionIdHash: 'demo_current_session_01',
      firstSeenAt: new Date(now - 5 * 24 * 3600 * 1000).toISOString(),
      lastSeenAt: new Date(now - 2 * 60 * 1000).toISOString(),
      isCurrent: true
    },
    {
      id: 'dev_demo_ios002',
      deviceType: 'mobile',
      os: 'iOS',
      browser: 'Safari',
      deviceLabel: 'Safari on iOS',
      maskedIp: '94.200.***.***',
      country: 'SA',
      city: 'Riyadh',
      location: 'Riyadh, SA',
      authMethod: 'password',
      sessionIdHash: 'demo_mobile_session_02',
      firstSeenAt: new Date(now - 12 * 24 * 3600 * 1000).toISOString(),
      lastSeenAt: new Date(now - 4 * 3600 * 1000).toISOString(),
      isCurrent: false
    }
  ];
}
