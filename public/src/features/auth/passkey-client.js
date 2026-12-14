import { api } from '../../core/api.js';
import { state } from '../../core/state.js';

export function isPasskeySupported() {
  return (
    typeof window !== 'undefined' &&
    typeof window.PublicKeyCredential !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.credentials) &&
    typeof navigator.credentials.create === 'function' &&
    typeof navigator.credentials.get === 'function'
  );
}

function base64UrlToBuffer(base64url) {
  const padded = String(base64url).replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(String(base64url).length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function bufferToBase64Url(buf) {
  if (!buf) return '';
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export async function registerAdminPasskey(name = 'Apple Passkey') {
  if (!isPasskeySupported()) {
    throw new Error('المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.');
  }

  const options = await api('/api/auth/passkeys/register/options', { method: 'POST', body: '{}' });
  const publicKey = {
    ...options,
    challenge: base64UrlToBuffer(options.challenge),
    user: {
      ...options.user,
      id: base64UrlToBuffer(options.user.id)
    },
    excludeCredentials: Array.isArray(options.excludeCredentials)
      ? options.excludeCredentials.map((cred) => ({ ...cred, id: base64UrlToBuffer(cred.id) }))
      : []
  };

  const credential = await navigator.credentials.create({ publicKey });
  if (!credential) {
    throw new Error('تم إلغاء إنشاء مفتاح المرور.');
  }

  const serialized = {
    id: credential.id,
    rawId: bufferToBase64Url(credential.rawId),
    type: credential.type,
    authenticatorAttachment: credential.authenticatorAttachment || undefined,
    clientExtensionResults: typeof credential.getClientExtensionResults === 'function' ? credential.getClientExtensionResults() : {},
    response: {
      attestationObject: bufferToBase64Url(credential.response.attestationObject),
      clientDataJSON: bufferToBase64Url(credential.response.clientDataJSON),
      transports: typeof credential.response.getTransports === 'function' ? credential.response.getTransports() : ['internal']
    }
  };

  return await api('/api/auth/passkeys/register/verify', {
    method: 'POST',
    body: JSON.stringify({ credential: serialized, name })
  });
}

export async function loginWithPasskey(email = '', { mode = 'direct' } = {}) {
  if (!isPasskeySupported()) {
    throw new Error('المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.');
  }

  const authMode = mode === '2fa' ? '2fa' : 'direct';

  const options = await api('/api/auth/passkey/login/options', {
    method: 'POST',
    body: JSON.stringify({ email: email || undefined, mode: authMode })
  });

  const publicKey = {
    ...options,
    challenge: base64UrlToBuffer(options.challenge),
    allowCredentials: Array.isArray(options.allowCredentials)
      ? options.allowCredentials.map((cred) => ({ ...cred, id: base64UrlToBuffer(cred.id) }))
      : undefined
  };

  const credential = await navigator.credentials.get({ publicKey });
  if (!credential) {
    throw new Error('تم إلغاء التحقق بمفتاح المرور.');
  }

  const serialized = {
    id: credential.id,
    rawId: bufferToBase64Url(credential.rawId),
    type: credential.type,
    authenticatorAttachment: credential.authenticatorAttachment || undefined,
    clientExtensionResults: typeof credential.getClientExtensionResults === 'function' ? credential.getClientExtensionResults() : {},
    response: {
      authenticatorData: bufferToBase64Url(credential.response.authenticatorData),
      clientDataJSON: bufferToBase64Url(credential.response.clientDataJSON),
      signature: bufferToBase64Url(credential.response.signature),
      userHandle: credential.response.userHandle ? bufferToBase64Url(credential.response.userHandle) : null
    }
  };

  return await api('/api/auth/passkey/login/verify', {
    method: 'POST',
    body: JSON.stringify({
      credential: serialized,
      mode: authMode,
      theme: state.theme,
      lang: state.lang
    })
  });
}
