import crypto from 'node:crypto';
import { Buffer } from 'node:buffer';
import { addRevokedJti, setUserTokenVersion, invalidateUsersCache, invalidateUserTokenRecord } from '../../core/cache.js';

export const MAX_PASSWORD_LENGTH = 256;
export const SCRYPT_LEGACY_OPTIONS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
export const SCRYPT_HARDENED_OPTIONS = { N: 32768, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };
export const HASH_PREFIX_V2 = 's32k';

export function validatePasswordStrength(password, email = '') {
  if (typeof password !== 'string' || password.length < 10) {
    return { ok: false, error: 'كلمة المرور يجب أن تكون 10 أحرف على الأقل.' };
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    return { ok: false, error: 'كلمة المرور تتجاوز الحد الأقصى المسموح به (256 حرفاً).' };
  }
  if (!password.trim()) {
    return { ok: false, error: 'كلمة المرور لا يمكن أن تتكون من مسافات فقط.' };
  }
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (cleanEmail && password.trim().toLowerCase() === cleanEmail) {
    return { ok: false, error: 'لا يمكن استخدام البريد الإلكتروني ككلمة مرور.' };
  }
  return { ok: true };
}

export async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, SCRYPT_HARDENED_OPTIONS, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(`${HASH_PREFIX_V2}:${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

export function needsPasswordRehash(stored) {
  return typeof stored === 'string' && stored.includes(':') && !stored.startsWith(`${HASH_PREFIX_V2}:`);
}

export async function verifyPassword(password, stored) {
  if (typeof password !== 'string' || !password || password.length > MAX_PASSWORD_LENGTH || !stored || !stored.includes(':')) {
    return false;
  }
  const parts = stored.split(':');
  let salt, digest, options;
  if (parts.length === 3 && parts[0] === HASH_PREFIX_V2) {
    salt = parts[1];
    digest = parts[2];
    options = SCRYPT_HARDENED_OPTIONS;
  } else if (parts.length === 2) {
    salt = parts[0];
    digest = parts[1];
    options = SCRYPT_LEGACY_OPTIONS;
  } else {
    return false;
  }
  if (!salt || !digest) return false;
  return new Promise((resolve) => {
    crypto.scrypt(password, salt, 64, options, (err, derivedKey) => {
      if (err) resolve(false);
      else {
        const computed = derivedKey.toString('hex');
        const left = Buffer.from(computed, 'hex');
        const right = Buffer.from(digest, 'hex');
        if (left.length !== right.length) resolve(false);
        else resolve(crypto.timingSafeEqual(left, right));
      }
    });
  });
}

/**
 * Persists a session revocation (jti and/or sid) into public.revoked_sessions,
 * falling back to users.custom_fields.revokedJtis if the dedicated table is unavailable.
 */
export async function persistSessionRevocation(supabase, { userId, jti = null, sid = null, exp = 0 } = {}) {
  if (!userId || (!jti && !sid)) return { ok: false };
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = exp && Number(exp) > nowSec ? Number(exp) : (nowSec + 30 * 24 * 3600);
  const expiresAtIso = new Date(expSec * 1000).toISOString();

  // Immediately update local isolate cache
  addRevokedJti(userId, jti, expSec, sid);

  if (!supabase) return { ok: true, storage: 'memory_only' };

  const primaryJti = jti || `sid_revoke_${sid}`;
  let persistedInTable = false;

  try {
    const table = supabase.from?.('revoked_sessions');
    if (table && typeof table.upsert === 'function') {
      const { error } = await table.upsert([{
        jti: primaryJti,
        sid: sid || null,
        user_id: userId,
        expires_at: expiresAtIso
      }], { onConflict: 'jti' });
      if (!error) persistedInTable = true;
    } else if (table && typeof table.insert === 'function') {
      const { error } = await table.insert([{
        jti: primaryJti,
        sid: sid || null,
        user_id: userId,
        expires_at: expiresAtIso
      }]);
      if (!error || error.code === '23505') persistedInTable = true;
    }
  } catch (_) {}

  // Also persist into custom_fields.revokedJtis as fallback / dual-write when table isn't available
  if (!persistedInTable && jti) {
    try {
      const { data: uRow } = await supabase.from('users').select('custom_fields').eq('id', userId).maybeSingle();
      if (uRow) {
        const existing = Array.isArray(uRow.custom_fields?.revokedJtis)
          ? uRow.custom_fields.revokedJtis.filter((r) => r && r.jti && r.jti !== jti && (!r.exp || r.exp > nowSec))
          : [];
        const nextRevoked = [...existing, { jti, exp: expSec }].slice(-50);
        await supabase.from('users').update({
          custom_fields: { ...(uRow.custom_fields || {}), revokedJtis: nextRevoked },
          updated_at: new Date().toISOString()
        }).eq('id', userId);
      }
    } catch (_) {}
  }

  return { ok: true, storage: persistedInTable ? 'revoked_sessions' : 'custom_fields' };
}

/**
 * Increments a user's token_version (both dedicated column and custom_fields.tokenVersion)
 * so all existing sessions across all Worker isolates are immediately invalidated.
 */
export async function incrementUserTokenVersion(supabase, userId, currentFields = {}, currentTokenVersion = 1) {
  const prevVer = Math.max(Number(currentTokenVersion || 1), Number(currentFields?.tokenVersion || 1));
  const nextVer = prevVer + 1;
  const nextFields = { ...(currentFields || {}), tokenVersion: nextVer };
  const nowIso = new Date().toISOString();

  if (supabase) {
    let upRes = await supabase.from('users').update({
      token_version: nextVer,
      custom_fields: nextFields,
      updated_at: nowIso
    }).eq('id', userId);

    if (upRes?.error && (upRes.error.code === '42703' || upRes.error.code === 'PGRST204' || String(upRes.error.message || '').includes('token_version'))) {
      upRes = await supabase.from('users').update({
        custom_fields: nextFields,
        updated_at: nowIso
      }).eq('id', userId);
    }
    if (upRes?.error) {
      return { ok: false, error: upRes.error };
    }
  }

  setUserTokenVersion(userId, nextVer);
  invalidateUserTokenRecord(userId);
  invalidateUsersCache();
  return { ok: true, nextVer, nextFields };
}
