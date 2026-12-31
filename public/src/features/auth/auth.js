import { state } from '../../core/state.js';
import { api, invalidateBootstrapEtag, flushPendingLogout, clearAllClientSessionData } from '../../core/api.js';
import { choose, esc, icon, t, savePreferencesCookies, setSessionIndicator, isSafeMediaUrl, applyCompanyFavicon } from '../../core/utils.js';
import { recordBreadcrumb, sendHeartbeat } from '../../core/telemetry.js';
import { modalShell, renderLoading, showToast, hideSplashScreen } from '../../shared/ui.js';
import { getOfflineBootstrap, saveOfflineBootstrap, clearOfflineBootstrap } from '../../core/offline.js';
import { isPasskeySupported, loginWithPasskey } from './passkey-client.js';

async function loadWorkspaceRuntime() {
  let ws;
  if (typeof window !== 'undefined' && typeof window.__darcBootWorkspace === 'function') {
    ws = await window.__darcBootWorkspace({ runInit: false });
  } else {
    ws = await import('../../core/workspace-boot.js');
    ws.initWorkspaceRuntime({ runInit: false });
  }
  if (ws && typeof ws.ensureWorkspaceCss === 'function') {
    await ws.ensureWorkspaceCss();
  }
  return ws;
}

function getAuthCompanyLogo() {
  let logo = '/company-logo.png';
  if (typeof localStorage !== 'undefined') {
    try {
      const cached = localStorage.getItem('darc_company_logo');
      if (isSafeMediaUrl(cached)) {
        logo = cached;
      }
    } catch (e) {}
  }
  applyCompanyFavicon(logo);
  return logo;
}

export const AUTH_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '6.9.5';

// Cloudflare Turnstile Configuration & Dynamic Testing Keys
const TURNSTILE_PROD_SITE_KEY = '0x4AAAAAAFr3zLr2zpRS2ah4';
const TURNSTILE_DUMMY_TEST_KEY = '1x00000000000000000000AA'; // Official Cloudflare Testing Key (Always Passes on localhost)

export function getActiveTurnstileSiteKey() {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local')) {
      return TURNSTILE_DUMMY_TEST_KEY;
    }
  }
  return TURNSTILE_PROD_SITE_KEY;
}

const MAX_TURNSTILE_AUTO_RETRIES = 2;
const TURNSTILE_SCRIPT_TIMEOUT_MS = 10000;
const TURNSTILE_TOKEN_TIMEOUT_MS = 12000;
const TURNSTILE_MANUAL_RETRY_TIMEOUT_MS = 8000;

let _turnstileWidgetId = null;
let _turnstileLoadPromise = null;
let _turnstileInitPromise = null;
let _cachedTurnstileToken = null;
let _turnstileSilentRenewalTimer = null;
let _turnstileAutoRetryTimer = null;
let _turnstileManualRetryTimer = null;
let _turnstileErrorRetries = 0;
let _lastTurnstileErrorCode = null;
let _isManualTurnstileRetry = false;
let _rateLimitTimer = null;
let _loginAbortController = null;
let _isLoginSubmitting = false;
let _isForgotSubmitting = false;
let _isResetSubmitting = false;
let _pendingActivationToken = null;
let _pendingResetToken = null;

export function getPendingActivationToken() {
  return _pendingActivationToken;
}

export function getPendingResetToken() {
  return _pendingResetToken;
}

export function clearPendingAuthTokens() {
  _pendingActivationToken = null;
  _pendingResetToken = null;
}

function clearTurnstileAutoRetryTimer() {
  if (_turnstileAutoRetryTimer) {
    clearTimeout(_turnstileAutoRetryTimer);
    _turnstileAutoRetryTimer = null;
  }
}

function clearTurnstileManualRetryTimer() {
  if (_turnstileManualRetryTimer) {
    clearTimeout(_turnstileManualRetryTimer);
    _turnstileManualRetryTimer = null;
  }
}

function formatTurnstileFailureMessage(code) {
  const cleanCode = code ? String(code).trim() : '';
  const codeSuffix = cleanCode ? ` (${choose('رمز', 'Code')}: ${cleanCode})` : '';
  const passkeyHint = isPasskeySupported()
    ? choose(' أو استخدم Apple Passkey للدخول.', ' or sign in with Apple Passkey.')
    : '';
  return choose(
    `تعذر إتمام التحقق الأمني${codeSuffix}. قد يكون بسبب مانع إعلانات أو إضافة متصفح أو إعدادات خصوصية Safari. أوقفها مؤقتاً ثم اضغط إعادة التحميل${passkeyHint}`,
    `Security check could not complete${codeSuffix}. An ad-blocker, browser extension, or Safari privacy setting may be interfering. Disable it temporarily and tap Reload${passkeyHint}`
  );
}

function clearRateLimitCountdown() {
  if (_rateLimitTimer) {
    clearInterval(_rateLimitTimer);
    _rateLimitTimer = null;
  }
}

function readTurnstileDomToken() {
  if (typeof document === 'undefined') return '';
  try {
    const input = document.querySelector('#turnstile-container [name="cf-turnstile-response"]');
    return typeof input?.value === 'string' ? input.value.trim() : '';
  } catch (e) {
    return '';
  }
}

function renderTurnstileNoticeHtml(msg, { showRetry = false, isInfo = false } = {}) {
  const color = isInfo ? 'var(--ink-soft)' : 'var(--red)';
  const bg = isInfo ? 'var(--surface-soft, rgba(13,98,105,0.06))' : 'rgba(239,68,68,0.08)';
  const border = isInfo ? 'var(--line)' : 'rgba(239,68,68,0.3)';
  const iconName = isInfo ? 'clock' : 'alert';
  const retryBtnHtml = showRetry ? `
    <button type="button" class="btn btn-sm btn-soft" data-action="retry-turnstile" style="align-self:flex-start;padding:5px 12px;font-size:12px;border:1px solid var(--line);border-radius:6px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
      ${icon('refresh', 13)}
      <span>${choose('إعادة تحميل التحقق الأمني', 'Reload security check')}</span>
    </button>` : '';
  return `
    <div class="login-demo" data-turnstile-notice="true" style="border-color:${border};background:${bg};color:${color};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;flex-direction:column;gap:8px;line-height:1.5;">
      <div style="display:flex;align-items:flex-start;gap:8px;">
        ${icon(iconName, 16)}
        <span>${esc(msg)}</span>
      </div>
      ${retryBtnHtml}
    </div>`;
}

function clearActiveTurnstileNotice() {
  if (typeof document === 'undefined') return;
  const errBox = document.getElementById('login-error-container');
  if (errBox && errBox.querySelector('[data-turnstile-notice="true"]')) {
    errBox.innerHTML = '';
  }
}

export function loadTurnstileScript() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (_turnstileLoadPromise) return _turnstileLoadPromise;

  _turnstileLoadPromise = new Promise((resolve) => {
    let settled = false;
    let loadTimeout = null;
    const finish = (failed = false, targetScript = null) => {
      if (settled) return;
      settled = true;
      clearTimeout(loadTimeout);
      if (failed) {
        _turnstileLoadPromise = null;
        if (targetScript && typeof targetScript.remove === 'function') {
          try { targetScript.remove(); } catch (e) {}
        }
      }
      resolve();
    };

    window.onloadTurnstileCallback = () => {
      finish(false);
    };

    const existing = document.getElementById('cf-turnstile-script');
    if (existing) {
      if (window.turnstile) {
        finish(false);
        return;
      }
      existing.addEventListener('load', () => {
        if (window.turnstile) finish(false);
        else finish(true, existing);
      }, { once: true });
      existing.addEventListener('error', () => {
        console.warn('[Turnstile] Existing script failed to load, resetting loader');
        finish(true, existing);
      }, { once: true });
      loadTimeout = setTimeout(() => {
        if (!window.turnstile) {
          console.warn('[Turnstile] Existing script timed out, resetting loader');
          finish(true, existing);
        }
      }, TURNSTILE_SCRIPT_TIMEOUT_MS);
      return;
    }

    if (!document.querySelector('link[rel="preconnect"][href="https://challenges.cloudflare.com"]')) {
      const pre = document.createElement('link');
      pre.rel = 'preconnect';
      pre.href = 'https://challenges.cloudflare.com';
      pre.crossOrigin = 'anonymous';
      document.head.appendChild(pre);
    }

    const script = document.createElement('script');
    script.id = 'cf-turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.turnstile) finish(false);
    };
    script.onerror = () => {
      console.warn('[Turnstile] Script failed to load, retry unlocked');
      finish(true, script);
    };
    loadTimeout = setTimeout(() => {
      if (!window.turnstile) {
        console.warn('[Turnstile] Script load timed out, retry unlocked');
        finish(true, script);
      }
    }, TURNSTILE_SCRIPT_TIMEOUT_MS);
    document.body.appendChild(script);
  });

  return _turnstileLoadPromise;
}

export function cleanupTurnstile({ keepManualRetry = false } = {}) {
  if (typeof window === 'undefined') return;
  _cachedTurnstileToken = null;
  _turnstileErrorRetries = 0;
  clearTurnstileAutoRetryTimer();
  if (!keepManualRetry) {
    _lastTurnstileErrorCode = null;
    _isManualTurnstileRetry = false;
    clearTurnstileManualRetryTimer();
  }
  if (_turnstileSilentRenewalTimer) {
    clearTimeout(_turnstileSilentRenewalTimer);
    _turnstileSilentRenewalTimer = null;
  }
  notifyTurnstileTokenResolved('');
  if (window.turnstile && _turnstileWidgetId !== null) {
    try {
      window.turnstile.remove(_turnstileWidgetId);
    } catch (e) {}
    _turnstileWidgetId = null;
  }
  try {
    const container = document.getElementById('turnstile-container');
    if (container) container.innerHTML = '';
    document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(el => {
      try { el.remove(); } catch (e) {}
    });
    if (!window.turnstile) {
      const scriptEl = document.getElementById('cf-turnstile-script');
      if (scriptEl) scriptEl.remove();
      _turnstileLoadPromise = null;
    }
  } catch (e) {}
}

export async function initTurnstile() {
  if (typeof window === 'undefined') return;
  const container = document.getElementById('turnstile-container');
  if (!container) return;

  if (_turnstileInitPromise) return _turnstileInitPromise;

  _turnstileInitPromise = (async () => {
    try {
      if (!window.turnstile) {
        await loadTurnstileScript();
      }
      if (!window.turnstile) {
        return;
      }

      const freshContainer = document.getElementById('turnstile-container');
      if (!freshContainer) {
        return;
      }

      if (_turnstileWidgetId !== null) {
        try {
          window.turnstile.remove(_turnstileWidgetId);
        } catch (e) {}
        _turnstileWidgetId = null;
      }

      _cachedTurnstileToken = null;
      clearTurnstileAutoRetryTimer();

      _turnstileWidgetId = window.turnstile.render(freshContainer, {
        sitekey: getActiveTurnstileSiteKey(),
        action: 'login',
        theme: state.theme === 'dark' ? 'dark' : 'light',
        language: state.lang === 'ar' ? 'ar' : 'en',
        appearance: 'always',
        callback: (token) => {
          _turnstileErrorRetries = 0;
          _lastTurnstileErrorCode = null;
          _isManualTurnstileRetry = false;
          clearTurnstileAutoRetryTimer();
          clearTurnstileManualRetryTimer();
          notifyTurnstileTokenResolved(token);
          // Schedule proactive silent renewal at 4 minutes (240s) before Cloudflare 300s expiration
          if (_turnstileSilentRenewalTimer) clearTimeout(_turnstileSilentRenewalTimer);
          _turnstileSilentRenewalTimer = setTimeout(() => {
            if (window.turnstile && _turnstileWidgetId !== null && !_isLoginSubmitting) {
              try {
                _cachedTurnstileToken = null;
                window.turnstile.reset(_turnstileWidgetId);
              } catch (e) {}
            }
          }, 240 * 1000);
        },
        'error-callback': (err) => {
          console.warn('[Turnstile] Handshake notice:', err);
          _cachedTurnstileToken = null;
          const errCode = String(err || 'handshake_error');
          _lastTurnstileErrorCode = errCode;
          const isNonRetryable = ['110100', '110110', '110200'].includes(errCode);
          const failTurnstile = (code) => {
            clearTurnstileAutoRetryTimer();
            clearTurnstileManualRetryTimer();
            _isManualTurnstileRetry = false;
            notifyTurnstileTokenResolved('');
            if (typeof document !== 'undefined') {
              const errBox = document.getElementById('login-error-container');
              if (errBox && (!errBox.innerHTML.trim() || errBox.querySelector('[data-turnstile-notice="true"]'))) {
                errBox.innerHTML = renderTurnstileNoticeHtml(
                  formatTurnstileFailureMessage(code),
                  { showRetry: true }
                );
              }
            }
          };
          const maxRetriesForCode = errCode === '600010' ? (_isManualTurnstileRetry ? 0 : 1) : MAX_TURNSTILE_AUTO_RETRIES;
          if (!isNonRetryable && _turnstileErrorRetries < maxRetriesForCode && window.turnstile && _turnstileWidgetId !== null) {
            _turnstileErrorRetries += 1;
            const retryDelayMs = 600 * _turnstileErrorRetries;
            clearTurnstileAutoRetryTimer();
            _turnstileAutoRetryTimer = setTimeout(() => {
              _turnstileAutoRetryTimer = null;
              if (window.turnstile && _turnstileWidgetId !== null) {
                try {
                  _cachedTurnstileToken = null;
                  window.turnstile.reset(_turnstileWidgetId);
                } catch (e) {
                  failTurnstile(errCode);
                }
              } else {
                failTurnstile(errCode);
              }
            }, retryDelayMs);
            return;
          }
          failTurnstile(errCode);
        },
        'expired-callback': () => {
          _cachedTurnstileToken = null;
          clearTurnstileAutoRetryTimer();
          if (window.turnstile && _turnstileWidgetId !== null) {
            try { window.turnstile.reset(_turnstileWidgetId); } catch (e) {}
          }
        }
      });
    } catch (err) {
      console.warn('[Turnstile] Init notice:', err);
      _cachedTurnstileToken = null;
    } finally {
      _turnstileInitPromise = null;
    }
  })();

  return _turnstileInitPromise;
}

let _turnstileResolverQueue = [];

function notifyTurnstileTokenResolved(token) {
  _cachedTurnstileToken = token || null;
  if (token) {
    _turnstileErrorRetries = 0;
    _lastTurnstileErrorCode = null;
    _isManualTurnstileRetry = false;
    clearTurnstileAutoRetryTimer();
    clearTurnstileManualRetryTimer();
    clearActiveTurnstileNotice();
  }
  if (_turnstileResolverQueue.length > 0) {
    const queue = _turnstileResolverQueue.slice();
    _turnstileResolverQueue = [];
    queue.forEach(resolve => resolve(token || ''));
  }
}

async function retryTurnstileChallenge() {
  if (typeof window === 'undefined') return;
  _turnstileErrorRetries = 0;
  _lastTurnstileErrorCode = null;
  _cachedTurnstileToken = null;
  _isManualTurnstileRetry = true;
  clearTurnstileAutoRetryTimer();
  clearTurnstileManualRetryTimer();

  const showRetryFailed = (customMsg) => {
    clearTurnstileManualRetryTimer();
    _isManualTurnstileRetry = false;
    const box = document.getElementById('login-error-container');
    if (!box) return;
    box.innerHTML = renderTurnstileNoticeHtml(
      customMsg || formatTurnstileFailureMessage(_lastTurnstileErrorCode || 'timeout'),
      { showRetry: true }
    );
  };

  const errBox = document.getElementById('login-error-container');
  if (errBox) {
    errBox.innerHTML = renderTurnstileNoticeHtml(
      choose('جاري إعادة تحميل التحقق الأمني...', 'Reloading security check...'),
      { isInfo: true }
    );
  }

  _turnstileManualRetryTimer = setTimeout(() => {
    if (!_cachedTurnstileToken && !readTurnstileDomToken()) {
      showRetryFailed();
    } else {
      clearTurnstileManualRetryTimer();
      _isManualTurnstileRetry = false;
      clearActiveTurnstileNotice();
    }
  }, TURNSTILE_MANUAL_RETRY_TIMEOUT_MS);

  try {
    // Full clean teardown + fresh widget render (fixes silent turnstile.reset() hangs on Safari)
    cleanupTurnstile({ keepManualRetry: true });
    await initTurnstile();
  } catch (e) {}

  if (!window.turnstile) {
    showRetryFailed(
      choose(
        'تعذر تحميل أداة التحقق الأمني (قد يكون بسبب مانع الإعلانات أو ضعف الشبكة). أوقفه ثم اضغط إعادة التحميل.',
        'Security check script could not load (possibly due to an ad-blocker or weak connection). Disable it and tap Reload.'
      )
    );
  }
}

if (typeof window !== 'undefined') {
  window.__darcInitTurnstile = initTurnstile;
  window.cleanupTurnstile = cleanupTurnstile;
}

async function getTurnstileToken(onWaiting) {
  if (typeof window === 'undefined') return '';

  // If Turnstile hasn't been initialized yet, trigger it now
  if (!window.turnstile || _turnstileWidgetId === null) {
    try {
      await initTurnstile();
    } catch (e) {}
  }

  // If the Turnstile script could not load at all (e.g. ad-blocker / offline), fail fast instead of hanging
  if (!window.turnstile) {
    return '';
  }

  // 1. Instant check: token pre-resolved during render (0ms latency)
  if (_cachedTurnstileToken) {
    return _cachedTurnstileToken;
  }

  if (_turnstileWidgetId !== null && window.turnstile) {
    try {
      const existing = window.turnstile.getResponse(_turnstileWidgetId);
      if (existing) {
        _cachedTurnstileToken = existing;
        return existing;
      }
    } catch (e) {}
  }

  const domExisting = readTurnstileDomToken();
  if (domExisting) {
    _cachedTurnstileToken = domExisting;
    return domExisting;
  }

  // 2. High-efficiency event-driven resolution with bounded polling fallback
  if (typeof onWaiting === 'function') {
    onWaiting();
  }
  return new Promise((resolve) => {
    let settled = false;
    let timer = null;
    let checkInterval = null;
    const onDone = (tok) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        clearInterval(checkInterval);
        const idx = _turnstileResolverQueue.indexOf(onDone);
        if (idx >= 0) _turnstileResolverQueue.splice(idx, 1);
        const cleanTok = typeof tok === 'string' ? tok.trim() : '';
        if (cleanTok) {
          _cachedTurnstileToken = cleanTok;
          _turnstileErrorRetries = 0;
          clearTurnstileAutoRetryTimer();
          clearActiveTurnstileNotice();
        }
        resolve(cleanTok);
      }
    };

    // Push into event-driven callback queue (resolved as soon as Turnstile callback fires)
    _turnstileResolverQueue.push(onDone);

    // Timeout boundary at 12000ms to accommodate mobile/VPN/cold Turnstile handshakes
    timer = setTimeout(() => {
      onDone(_cachedTurnstileToken || readTurnstileDomToken() || '');
    }, TURNSTILE_TOKEN_TIMEOUT_MS);

    // Lightweight 50ms verification checking both Turnstile SDK response and hidden DOM input
    checkInterval = setInterval(() => {
      if (settled) {
        clearInterval(checkInterval);
        return;
      }
      if (_turnstileWidgetId !== null && window.turnstile) {
        try {
          const resp = window.turnstile.getResponse(_turnstileWidgetId);
          if (resp) {
            onDone(resp);
            return;
          }
        } catch (e) {}
      }
      const domTok = readTurnstileDomToken();
      if (domTok) {
        onDone(domTok);
      }
    }, 50);
  });
}

// Calculate password strength score (0 to 4)
export function calculatePasswordStrength(pass) {
  const password = String(pass || '');
  if (!password) return { score: 0, label: '', percent: 0, color: 'var(--line)' };
  
  let score = 0;
  if (password.length >= 10) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(password)) score += 1;

  if (score === 1) return { score: 1, label: state.lang === 'ar' ? 'ضعيفة جداً' : 'Very weak', percent: 25, color: 'var(--red)' };
  if (score === 2) return { score: 2, label: state.lang === 'ar' ? 'متوسطة' : 'Fair', percent: 50, color: 'var(--amber)' };
  if (score === 3) return { score: 3, label: state.lang === 'ar' ? 'جيدة' : 'Good', percent: 75, color: 'var(--blue)' };
  return { score: 4, label: state.lang === 'ar' ? 'قوية وممتازة' : 'Strong & Secure', percent: 100, color: 'var(--mint-strong)' };
}

// Render dynamic strength meter HTML
export function renderStrengthMeterHtml(idPrefix = 'strength') {
  return `
    <div id="${idPrefix}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${idPrefix}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${idPrefix}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${state.lang === 'ar' ? '10 أحرف + أرقام ورموز' : '10+ chars, mixed, digits & symbols'}</span>
      </div>
    </div>
  `;
}

// Helper: Setup live password meter and match checking
function bindLivePasswordChecks(formId, passName, confirmName, meterPrefix, submitBtnSelector) {
  const form = document.getElementById(formId);
  if (!form) return;

  const passInput = form.querySelector(`input[name="${passName}"]`);
  const confirmInput = form.querySelector(`input[name="${confirmName}"]`);
  const submitBtn = form.querySelector(submitBtnSelector || 'button[type="submit"]');
  const meterWrap = document.getElementById(`${meterPrefix}-meter-wrap`);
  const meterBar = document.getElementById(`${meterPrefix}-meter-bar`);
  const meterLabel = document.getElementById(`${meterPrefix}-meter-label`);
  const matchIndicator = document.getElementById(`${meterPrefix}-match-indicator`);

  function update() {
    const p1 = passInput ? passInput.value : '';
    const p2 = confirmInput ? confirmInput.value : '';

    if (p1 && meterWrap && meterBar && meterLabel) {
      meterWrap.style.display = 'flex';
      const strength = calculatePasswordStrength(p1);
      meterBar.style.width = `${strength.percent}%`;
      meterBar.style.background = strength.color;
      meterLabel.textContent = strength.label;
      meterLabel.style.color = strength.color;
    } else if (meterWrap) {
      meterWrap.style.display = 'none';
    }

    if (confirmInput && matchIndicator) {
      if (!p2) {
        matchIndicator.style.display = 'none';
        if (submitBtn) submitBtn.disabled = false;
      } else if (p1 === p2) {
        matchIndicator.style.display = 'block';
        matchIndicator.style.color = 'var(--mint-strong)';
        matchIndicator.textContent = state.lang === 'ar' ? 'كلمتا المرور متطابقتان' : 'Passwords match';
        if (submitBtn) submitBtn.disabled = false;
      } else {
        matchIndicator.style.display = 'block';
        matchIndicator.style.color = 'var(--red)';
        matchIndicator.textContent = state.lang === 'ar' ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match';
        if (submitBtn) submitBtn.disabled = true;
      }
    }
  }

  passInput?.addEventListener('input', update);
  confirmInput?.addEventListener('input', update);
}

// Helper: CapsLock active indicator (password visibility toggle is handled solely by global delegation in events.js)
function bindUniversalPasswordToggles() {
  // CapsLock active indicator
  document.querySelectorAll('input[type="password"]').forEach(input => {
    const handleCaps = (e) => {
      const capsOn = e.getModifierState && e.getModifierState('CapsLock');
      let warning = input.parentElement.parentElement.querySelector('.capslock-warning');
      if (capsOn) {
        if (!warning) {
          warning = document.createElement('div');
          warning.className = 'capslock-warning';
          warning.style.fontSize = '11px';
          warning.style.color = 'var(--amber)';
          warning.style.marginTop = '4px';
          warning.style.display = 'flex';
          warning.style.alignItems = 'center';
          warning.style.gap = '4px';
          warning.innerHTML = `<span class="ui-inline-icon icon-warning">${icon('alert', 13)}</span> <span>${state.lang === 'ar' ? 'زر الحروف الكبيرة (Caps Lock) مفعّل' : 'Caps Lock is active'}</span>`;
          input.parentElement.parentElement.appendChild(warning);
        }
      } else if (warning) {
        warning.remove();
      }
    };
    input.addEventListener('keydown', handleCaps);
    input.addEventListener('keyup', handleCaps);
  });
}

// Rate-limiting Countdown Timer (single active timer guard)
function startRateLimitCountdown(buttonEl, seconds = 60) {
  if (!buttonEl || !(seconds > 0)) return;
  clearRateLimitCountdown();
  buttonEl.disabled = true;
  let remaining = Math.ceil(seconds);
  const originalText = buttonEl.innerHTML;
  buttonEl.innerHTML = `<span>${state.lang === 'ar' ? `يرجى الانتظار (${remaining} ثانية)...` : `Please wait (${remaining}s)...`}</span>`;

  _rateLimitTimer = setInterval(() => {
    if (!buttonEl.isConnected) {
      clearRateLimitCountdown();
      return;
    }
    remaining--;
    if (remaining <= 0) {
      clearRateLimitCountdown();
      buttonEl.disabled = false;
      buttonEl.innerHTML = originalText;
      return;
    }
    buttonEl.innerHTML = `<span>${state.lang === 'ar' ? `يرجى الانتظار (${remaining} ثانية)...` : `Please wait (${remaining}s)...`}</span>`;
  }, 1000);
}

export function renderLogin(errorMessage = '', mode = 'login', isSuccess = false) {
  clearRateLimitCountdown();
  clearTurnstileAutoRetryTimer();
  clearTurnstileManualRetryTimer();
  if (_turnstileSilentRenewalTimer) {
    clearTimeout(_turnstileSilentRenewalTimer);
    _turnstileSilentRenewalTimer = null;
  }
  _turnstileErrorRetries = 0;
  _lastTurnstileErrorCode = null;
  _isManualTurnstileRetry = false;
  notifyTurnstileTokenResolved('');
  state.view = 'login';
  hideSplashScreen();

  // Instant visitor tracking for login view: record breadcrumb and fire non-blocking heartbeat
  try {
    recordBreadcrumb('auth.view', `عرض شاشة الدخول (${mode})`);
    if (typeof sendHeartbeat === 'function') {
      sendHeartbeat(false);
    }
  } catch (e) {}
  
  // Instantly synchronize browser URL address bar to #login or #forgot
  if (typeof window !== 'undefined') {
    const targetHash = mode === 'forgot' ? '#forgot' : '#login';
    if (window.location.hash !== targetHash) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', targetHash);
      } else {
        window.location.hash = targetHash;
      }
    }
  }

  document.body.classList.remove('in-app');
  document.body.classList.toggle('is-ltr', state.lang === 'en');
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.theme || 'light';
  
  let formContent = '';
  const messageHtml = errorMessage ? `<div class="login-demo" style="border-color:${isSuccess ? '#cce3e0' : 'var(--red-soft)'};background:${isSuccess ? '#f0f9f7' : 'var(--red-soft)'};color:${isSuccess ? 'var(--teal)' : 'var(--red)'};margin-top:0;margin-bottom:15px">${icon(isSuccess ? 'check' : 'alert', 15)}<span>${esc(errorMessage)}</span></div>` : '';
  const savedEmail = (typeof localStorage !== 'undefined' ? localStorage.getItem('darc_last_email') : '') || '';

  if (mode === 'login') {
    formContent = `
      <form id="login-form">
        <div class="field">
          <label for="login-email">${t('emailAddress')}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${esc(savedEmail)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${t('password')}</label>
            <button type="button" class="btn-link" data-action="goto-forgot" style="font-size:12px;color:var(--blue);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${choose('نسيت كلمة المرور؟', 'Forgot password?')}</button>
          </div>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
            <button type="button" data-action="toggle-password-visibility" data-target="login-password" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 16px;font-size:12px;">
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:var(--ink-soft);user-select:none;">
            <input type="checkbox" id="remember-email-check" ${savedEmail ? 'checked' : ''} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${choose('تذكر بريدي الإلكتروني على هذا الجهاز', 'Remember my email on this device')}</span>
          </label>
        </div>
        <div id="login-error-container">${messageHtml}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrowRight', 16)} ${t('login')}</button>
        ${isPasskeySupported() ? `
        <button type="button" id="passkey-login-btn" class="btn btn-soft btn-block" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);">
          ${icon('lock', 15)}
          <span>${choose('الدخول باستخدام Apple Passkey / البصمة', 'Sign in with Apple Passkey')}</span>
        </button>` : ''}
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${icon('sparkles', 15)}</span>
            <span>${choose('بيئة العرض التجريبي (Demo Showcase)', 'Live Demo Showcase')}</span>
          </div>
          <span style="font-size:10px;background:rgba(20,184,166,0.18);color:var(--teal, #0d6269);padding:2px 8px;border-radius:12px;font-weight:700;">
            ${choose('حساب تجريبي Demo', 'Demo Account')}
          </span>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);display:flex;flex-direction:column;gap:3px;font-family:var(--font-mono, monospace);">
          <div><strong>${choose('البريد:', 'Email:')}</strong> <code>demo@darc-design.bond</code></div>
          <div><strong>${choose('كلمة المرور:', 'Password:')}</strong> <code>demo123456</code></div>
        </div>
        <button type="button" class="btn btn-sm btn-soft" data-action="quick-fill-login" data-email="demo@darc-design.bond" data-pass="demo123456" data-autosubmit="true" style="width:100%;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:6px;cursor:pointer;">
          <span>${icon('zap', 14)}</span>
          <span>${choose('تعبئة تلقائية ودخول فوري', 'Auto-fill & Sign In')}</span>
        </button>
      </div>
    `;
  } else if (mode === 'forgot') {
    formContent = `
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${t('emailAddress')}</label><input id="forgot-email" name="email" type="email" autocomplete="email" placeholder="name@darc.com" value="${esc(savedEmail)}" required /></div>
        ${messageHtml}
        <button class="btn btn-primary btn-block" type="submit">${choose('إرسال رابط الاستعادة', 'Send reset link')}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${choose('العودة لتسجيل الدخول', 'Back to login')}</button></div>
      </form>
    `;
  }

  document.getElementById('app').innerHTML = `
    <div class="login-shell ${state.lang === 'en' ? 'is-ltr' : ''}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${esc(getAuthCompanyLogo())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span>
            <div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${choose('مساحة تشغيل المشاريع', 'Project operations workspace')}</div></div>
          </div>
          <div class="login-art-content">
            <p class="eyebrow">${choose('وضوح · مسؤولية · إنجاز', 'CLARITY · OWNERSHIP · DELIVERY')}</p>
            <h1>${choose('كل مشروع واضح. كل خطوة محسوبة.', 'Every project clear. Every move accounted for.')}</h1>
            <p>${choose('لوحة هادئة لإدارة التصميم والتنفيذ، تجمع فريق DARC حول أحدث قرار وأهم موعد.', 'A calm operating layer for design and delivery, bringing the DARC team around the latest decision and the next important deadline.')}</p>
          </div>
          <div class="login-note">© 2026 DARC Design Team · <a href="/privacy" style="color:inherit;text-decoration:underline;opacity:0.92;">${choose('الخصوصية والشروط', 'Privacy & Terms')}</a></div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${mode === 'login' ? choose('مرحبًا بعودتك', 'WELCOME BACK') : choose('استعادة الحساب', 'ACCOUNT RECOVERY')}</p><h2>${mode === 'login' ? t('login') : choose('نسيت كلمة المرور', 'Forgot Password')}</h2><p class="intro">${mode === 'login' ? t('loginIntro') : choose('أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.', 'Enter your email to receive a reset link.')}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${state.theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}" aria-label="${state.theme === 'dark' ? choose('التبديل إلى الوضع النهاري', 'Switch to light theme') : choose('التبديل إلى الوضع الليلي', 'Switch to dark theme')}">${icon(state.theme === 'dark' ? 'sun' : 'moon', 16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${state.lang === 'ar' ? 'Switch interface language to English' : 'التحويل إلى اللغة العربية'}">${state.lang === 'ar' ? 'EN' : 'عربي'}</button>
              </div>
            </div>
            ${formContent}
          </div>
        </section>
      </div>
    </div>`;

  bindUniversalPasswordToggles();

  const showLoginError = (msg, isSuccess = false, options = {}) => {
    const errBox = document.getElementById('login-error-container');
    if (errBox) {
      if (!msg) {
        errBox.innerHTML = '';
        return;
      }
      if (options.isTurnstileNotice) {
        errBox.innerHTML = renderTurnstileNoticeHtml(msg, { showRetry: Boolean(options.showTurnstileRetry), isInfo: Boolean(options.isInfo) });
        return;
      }
      const color = isSuccess ? 'var(--mint-strong)' : 'var(--red)';
      const bg = isSuccess ? 'var(--mint)' : 'rgba(239,68,68,0.08)';
      const border = isSuccess ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)';
      const iconName = isSuccess ? 'check' : 'alert';
      errBox.innerHTML = `
        <div class="login-demo" style="border-color:${border};background:${bg};color:${color};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${icon(iconName, 16)}
          <span>${esc(msg)}</span>
        </div>`;
    } else if (msg) {
      showToast(msg, !isSuccess);
    }
  };

  document.getElementById('login-error-container')?.addEventListener('click', (event) => {
    if (event.target?.closest?.('[data-action="retry-turnstile"]')) {
      event.preventDefault();
      retryTurnstileChallenge();
    }
  });

  document.getElementById('login-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (_isLoginSubmitting) return; // Strict Synchronous Double-Click Debounce

    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const rememberMe = document.getElementById('remember-email-check')?.checked;
    const button = event.currentTarget.querySelector('button[type="submit"]');
    const defaultBtnHtml = `${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrowRight', 16)} ${t('login')}`;
    
    // Clear previous error
    showLoginError('');

    _isLoginSubmitting = true;
    const siblingPasskeyBtn = document.getElementById('passkey-login-btn');
    if (siblingPasskeyBtn) siblingPasskeyBtn.disabled = true;
    if (button) {
      button.disabled = true;
      button.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${icon('clock', 15)} ${choose('جاري التحقق وتسجيل الدخول...', 'Verifying & signing in...')}</span>`;
    }

    if (_loginAbortController) {
      _loginAbortController.abort();
    }
    _loginAbortController = new AbortController();

    const isDemo = email.trim().toLowerCase() === 'demo@darc-design.bond' || email.trim().toLowerCase() === 'demo@darc.local';
    let turnstileToken = '';
    if (!isDemo) {
      turnstileToken = await getTurnstileToken(() => {
        if (button) {
          button.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${icon('clock', 15)} ${choose('جاري إتمام التحقق الأمني...', 'Completing security check...')}</span>`;
        }
      });
      if (button && _isLoginSubmitting) {
        button.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${icon('clock', 15)} ${choose('جاري التحقق وتسجيل الدخول...', 'Verifying & signing in...')}</span>`;
      }
    }

    try {
      await flushPendingLogout();
      let loginRes = await api('/api/auth/login', {
        method: 'POST',
        signal: _loginAbortController.signal,
        body: JSON.stringify({ email, password, turnstileToken, theme: state.theme, lang: state.lang })
      });

      if (loginRes?.requiresPasskey2fa) {
        if (button) {
          button.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${icon('lock', 15)} ${choose('يرجى التأكيد عبر Apple Passkey...', 'Confirm with Apple Passkey...')}</span>`;
        }
        loginRes = await loginWithPasskey(loginRes.email || email, { mode: '2fa' });
      }

      await clearAllClientSessionData({ broadcast: false, reason: 'login_transition' });
      if (typeof localStorage !== 'undefined') {
        if (rememberMe) {
          localStorage.setItem('darc_last_email', email);
        } else {
          localStorage.removeItem('darc_last_email');
        }
      }
      if (loginRes?.bootstrap) {
        state.data = loginRes.bootstrap;
        saveOfflineBootstrap(loginRes.bootstrap);
      } else if (loginRes?.user?.id === 'usr_demo' || loginRes?.isDemo) {
        state.data = { isDemo: true, user: loginRes.user };
      }

      // Load workspace runtime & CSS BEFORE mutating URL/Turnstile so network failure leaves #login clean
      const ws = await loadWorkspaceRuntime();
      cleanupTurnstile();
      setSessionIndicator(true);
      savePreferencesCookies({ theme: state.theme, lang: state.lang });
      state.view = 'dashboard';
      if (typeof window !== 'undefined') {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#dashboard');
        } else {
          window.location.hash = '#dashboard';
        }
      }

      // 1. Ultra-Fast Zero-Latency Path: If backend pre-bundled bootstrap (e.g. demo sandbox)
      if (loginRes?.bootstrap) {
        ws.hydrateWorkspacePreferences?.();
        ws.renderApp();
        ws.ensureRealtimeConnected();
        if (typeof window.startLiveSync === 'function') window.startLiveSync();
        ws.loadData(true).catch(() => {});
        _isLoginSubmitting = false;
        return;
      }

      // 2. High-Performance Instant Paint: Use offline cache if matching user exists
      const cached = getOfflineBootstrap();
      if (cached && cached.user && (cached.user.id === loginRes?.user?.id || loginRes?.user?.email === cached.user?.email)) {
        cached.user = loginRes.user || cached.user;
        state.data = cached;
        ws.hydrateWorkspacePreferences?.();
        ws.renderApp(); // Instant 0ms Paint!
        ws.ensureRealtimeConnected();
        if (typeof window.startLiveSync === 'function') window.startLiveSync();
        ws.loadData(true).catch(() => {});
        _isLoginSubmitting = false;
        return;
      }

      // 3. Clean first-time login transition (purge any prior user's stale offline cache)
      if (cached) {
        try { await clearOfflineBootstrap(); } catch (e) {}
      }
      invalidateBootstrapEtag();
      renderLoading();
      await ws.loadData();
      ws.hydrateWorkspacePreferences?.();
      ws.renderApp();
      ws.ensureRealtimeConnected();
      if (typeof window.startLiveSync === 'function') window.startLiveSync();
      _isLoginSubmitting = false;
    } catch (error) {
      _isLoginSubmitting = false;
      if (siblingPasskeyBtn) siblingPasskeyBtn.disabled = false;
      if (button) {
        button.disabled = false;
        button.innerHTML = defaultBtnHtml;
      }
      if (error?.name === 'AbortError') {
        return;
      }
      console.error("Login Error:", error);

      const isTurnstileChallengeMissing =
        error.code === 'TURNSTILE_CHALLENGE_REQUIRED' ||
        Boolean(error.message && (error.message.includes('متكررة') || error.message.includes('TURNSTILE_CHALLENGE_REQUIRED') || error.message.includes('أوقف مانع الإعلانات')));

      if (isTurnstileChallengeMissing) {
        const freshAfterFail = _cachedTurnstileToken || readTurnstileDomToken();
        if (!freshAfterFail && !_turnstileAutoRetryTimer && typeof window !== 'undefined' && window.turnstile && _turnstileWidgetId !== null) {
          _cachedTurnstileToken = null;
          try { window.turnstile.reset(_turnstileWidgetId); } catch (e) {}
        }
      } else {
        _cachedTurnstileToken = null;
        if (typeof window !== 'undefined' && window.turnstile && _turnstileWidgetId !== null) {
          try { window.turnstile.reset(_turnstileWidgetId); } catch (e) {}
        }
      }

      // User-friendly, crystal-clear Arabic error clarification
      let friendlyMessage = error.message;
      let errorOptions = {};

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        friendlyMessage = choose(
          'لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.',
          'No internet connection. Please check your network and try again.'
        );
      } else if (isTurnstileChallengeMissing) {
        const scriptBlocked = typeof window !== 'undefined' && !window.turnstile;
        const freshNow = _cachedTurnstileToken || readTurnstileDomToken();
        friendlyMessage = scriptBlocked
          ? choose(
              'تعذر تحميل أداة التحقق الأمني (قد يكون بسبب مانع الإعلانات أو ضعف الشبكة). أوقفه ثم اضغط إعادة التحميل.',
              'Security check script could not load (possibly due to an ad-blocker or weak connection). Disable it and tap Reload.'
            )
          : freshNow
            ? choose(
                'اكتمل التحقق الأمني الآن، يمكنك الضغط على تسجيل الدخول للمتابعة.',
                'Security check completed — click Sign In to continue.'
              )
            : formatTurnstileFailureMessage(_lastTurnstileErrorCode || '');
        errorOptions = { isTurnstileNotice: true, showTurnstileRetry: !freshNow, isInfo: Boolean(freshNow) };
        const realRetrySec = Number(error.retryAfter);
        const newBtn = document.querySelector('#login-form button[type="submit"]');
        if (newBtn && Number.isFinite(realRetrySec) && realRetrySec > 0) {
          startRateLimitCountdown(newBtn, realRetrySec);
        }
      } else if (error.message && (error.message.includes('Turnstile') || error.message.includes('التحقق الأمني'))) {
        friendlyMessage = choose(
          'انتهت صلاحية رمز التحقق الأمني أو تعذر التحقق منه. اضغط إعادة تحميل التحقق الأمني ثم حاول مجدداً.',
          'Security check token expired or could not be verified. Reload the security check and try again.'
        );
        errorOptions = { isTurnstileNotice: true, showTurnstileRetry: true };
      } else if (error.message && (error.message.includes('429') || error.message.includes('كثيرة') || error.message.includes('rate'))) {
        const realRetrySec = Number(error.retryAfter);
        const waitSec = Number.isFinite(realRetrySec) && realRetrySec > 0 ? realRetrySec : 60;
        friendlyMessage = choose(
          'تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.',
          'Too many login attempts. For security, please wait one minute before trying again.'
        );
        const newBtn = document.querySelector('#login-form button[type="submit"]');
        startRateLimitCountdown(newBtn, waitSec);
      } else if (error.message && (error.message.includes('401') || error.message.includes('غير صحيحة') || error.message.includes('credentials'))) {
        friendlyMessage = choose(
          'البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.',
          'Incorrect email or password. Please verify your credentials and try again.'
        );
        const passInput = document.getElementById('login-password');
        if (passInput) {
          passInput.value = '';
          try { passInput.focus(); } catch (e) {}
        }
      } else if (error.message && (error.message.includes('مفعل') || error.message.includes('موقوف') || error.message.includes('inactive'))) {
        friendlyMessage = choose(
          'حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.',
          'This account is suspended or inactive. Please contact your system administrator.'
        );
      } else if (!friendlyMessage || friendlyMessage.includes('Failed to fetch') || friendlyMessage.includes('NetworkError') || friendlyMessage.includes('Network request failed')) {
        friendlyMessage = choose(
          'تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.',
          'Could not reach the authentication server. Please check your connection and try again.'
        );
      }

      showLoginError(friendlyMessage, false, errorOptions);
    }
  });

  document.getElementById('passkey-login-btn')?.addEventListener('click', async () => {
    if (_isLoginSubmitting) return;
    _isLoginSubmitting = true;
    const passkeyBtn = document.getElementById('passkey-login-btn');
    const siblingSubmitBtn = document.querySelector('#login-form button[type="submit"]');
    if (siblingSubmitBtn) siblingSubmitBtn.disabled = true;
    const typedEmail = String(document.getElementById('login-email')?.value || '').trim();
    const rememberMe = document.getElementById('remember-email-check')?.checked;
    const defaultHtml = passkeyBtn?.innerHTML || '';
    showLoginError('');
    if (passkeyBtn) {
      passkeyBtn.disabled = true;
      passkeyBtn.innerHTML = `<span>${choose('جاري التحقق عبر Apple Passkey...', 'Verifying Apple Passkey...')}</span>`;
    }
    try {
      await flushPendingLogout();
      const loginRes = await loginWithPasskey(typedEmail);
      await clearAllClientSessionData({ broadcast: false, reason: 'login_transition' });
      if (typeof localStorage !== 'undefined') {
        const effectiveEmail = typedEmail || loginRes?.user?.email || '';
        if (rememberMe && effectiveEmail) {
          localStorage.setItem('darc_last_email', effectiveEmail);
        } else {
          localStorage.removeItem('darc_last_email');
        }
      }
      if (loginRes?.bootstrap) {
        state.data = loginRes.bootstrap;
        saveOfflineBootstrap(loginRes.bootstrap);
      }
      const ws = await loadWorkspaceRuntime();
      cleanupTurnstile();
      setSessionIndicator(true);
      savePreferencesCookies({ theme: state.theme, lang: state.lang });
      state.view = 'dashboard';
      if (typeof window !== 'undefined') {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#dashboard');
        } else {
          window.location.hash = '#dashboard';
        }
      }
      if (loginRes?.bootstrap) {
        ws.hydrateWorkspacePreferences?.();
        ws.renderApp();
        ws.ensureRealtimeConnected();
        if (typeof window.startLiveSync === 'function') window.startLiveSync();
        ws.loadData(true).catch(() => {});
        _isLoginSubmitting = false;
        return;
      }
      const cached = getOfflineBootstrap();
      if (cached && cached.user && (cached.user.id === loginRes?.user?.id || loginRes?.user?.email === cached.user?.email)) {
        cached.user = loginRes.user || cached.user;
        state.data = cached;
        ws.hydrateWorkspacePreferences?.();
        ws.renderApp();
        ws.ensureRealtimeConnected();
        if (typeof window.startLiveSync === 'function') window.startLiveSync();
        ws.loadData(true).catch(() => {});
        _isLoginSubmitting = false;
        return;
      }
      if (cached) {
        try { await clearOfflineBootstrap(); } catch (e) {}
      }
      invalidateBootstrapEtag();
      renderLoading();
      await ws.loadData();
      ws.hydrateWorkspacePreferences?.();
      ws.renderApp();
      ws.ensureRealtimeConnected();
      if (typeof window.startLiveSync === 'function') window.startLiveSync();
      _isLoginSubmitting = false;
    } catch (err) {
      _isLoginSubmitting = false;
      if (siblingSubmitBtn) siblingSubmitBtn.disabled = false;
      if (passkeyBtn) {
        passkeyBtn.disabled = false;
        passkeyBtn.innerHTML = defaultHtml;
      }
      showLoginError(err?.message || choose('فشل تسجيل الدخول عبر Apple Passkey.', 'Apple Passkey sign-in failed.'));
    }
  });

  document.getElementById('forgot-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (_isForgotSubmitting) return;
    _isForgotSubmitting = true;
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '').trim();
    const button = event.currentTarget.querySelector('button[type="submit"]');
    const originalText = button ? button.innerHTML : '';
    if (button) {
      button.disabled = true;
      button.innerHTML = `<span>${choose('جاري إرسال الرابط...', 'Sending reset link...')}</span>`;
    }
    try {
      await api('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
      if (button) {
        button.disabled = false;
        button.innerHTML = originalText;
      }
      showLoginError(choose('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح', 'Password reset link sent to your email successfully'), true);
    } catch (error) {
      if (button) {
        button.disabled = false;
        button.innerHTML = originalText;
      }
      showLoginError(error.message);
    } finally {
      _isForgotSubmitting = false;
    }
  });

  if (mode === 'login') {
    // Initialize Turnstile immediately so it pre-solves in background while user types credentials
    initTurnstile();
  } else {
    cleanupTurnstile();
  }
}

export function renderActivation(token, errorMessage = '') {
  const effectiveToken = (typeof token === 'string' && token.trim()) ? token.trim() : (_pendingActivationToken || '');
  if (effectiveToken) _pendingActivationToken = effectiveToken;
  if (typeof window !== 'undefined' && window.history?.replaceState && window.location.hash !== '#activate') {
    window.history.replaceState(null, '', '#activate');
  }
  hideSplashScreen();
  document.body.classList.remove('in-app');
  document.body.classList.toggle('is-ltr', state.lang === 'en');
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.theme || 'light';

  document.getElementById('app').innerHTML = `
    <div class="login-shell ${state.lang === 'en' ? 'is-ltr' : ''}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${esc(getAuthCompanyLogo())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${choose('تفعيل حساب الفريق', 'Team account activation')}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${choose('خطوة واحدة للبدء', 'ONE STEP TO START')}</p><h1>${choose('أكمل حسابك وانضم إلى مساحة العمل.', 'Finish your account and join the workspace.')}</h1><p>${choose('اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.', 'Choose a secure password to access your projects and assigned work.')}</p></div>
          <div class="login-note">© 2026 DARC Design Team · <a href="/privacy" style="color:inherit;text-decoration:underline;opacity:0.92;">${choose('الخصوصية والشروط', 'Privacy & Terms')}</a></div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${choose('دعوة DARC الرسمية', 'DARC INVITE')}</p><h2>${choose('تفعيل الحساب', 'Activate account')}</h2><p class="intro">${choose('يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.', 'Your password must be at least 10 characters with numbers and symbols.')}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${icon(state.theme === 'dark' ? 'sun' : 'moon', 16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${state.lang === 'ar' ? 'EN' : 'عربي'}</button>
              </div>
            </div>
            <form id="activation-form" method="post">
              <input type="hidden" name="token" value="${esc(effectiveToken)}" />
              <div class="field">
                <label for="act-pass">${t('password')}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${renderStrengthMeterHtml('act')}
              </div>
              <div class="field">
                <label for="act-pass-confirm">${choose('تأكيد كلمة المرور', 'Confirm password')}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass-confirm" name="passwordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="act-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${errorMessage ? `<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${icon('alert', 15)}<span>${esc(errorMessage)}</span></div>` : ''}
              <button class="btn btn-primary btn-block" type="submit">${icon('shield', 16)} ${choose('تفعيل الحساب والدخول', 'Activate and sign in')}</button>
            </form>
            <div class="login-demo">${icon('lock', 16)}<span>${choose('جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.', 'Your session is encrypted and your password is never stored in plain text.')}</span></div>
          </div>
        </section>
      </div>
    </div>`;

  bindUniversalPasswordToggles();
  bindLivePasswordChecks('activation-form', 'password', 'passwordConfirm', 'act', '#activation-form button[type="submit"]');

  // Defense-in-depth: guarantee #activation-form can never fall back to native HTTP GET if workspace handleSubmit is not yet bound
  document.getElementById('activation-form')?.addEventListener('submit', async (event) => {
    if (typeof window !== 'undefined' && window.__darcWorkspaceBooted) return;
    event.preventDefault();
    try {
      const ws = await loadWorkspaceRuntime();
      if (ws?.Events?.handleSubmit) {
        await ws.Events.handleSubmit(event);
      } else if (typeof window.handleSubmit === 'function') {
        await window.handleSubmit(event);
      }
    } catch (err) {
      showToast(err?.message || choose('تعذر إتمام تفعيل الحساب — يرجى المحاولة مجدداً.', 'Failed to activate account — please try again.'), true);
    }
  });
}

export function renderResetPassword(token, errorMessage = '') {
  const rawToken = (typeof token === 'string' && token.trim()) ? token.trim() : (_pendingResetToken || '');
  const cleanToken = (rawToken && /^[a-zA-Z0-9_-]{24,128}$/.test(rawToken)) ? rawToken : null;
  if (cleanToken) _pendingResetToken = cleanToken;
  if (typeof window !== 'undefined' && window.history?.replaceState && window.location.hash !== '#reset-password') {
    window.history.replaceState(null, '', '#reset-password');
  }
  hideSplashScreen();
  document.body.classList.remove('in-app');
  document.body.classList.toggle('is-ltr', state.lang === 'en');
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = state.theme || 'light';

  const tokenError = (!cleanToken && !errorMessage) ? choose('رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.', 'Invalid or missing password reset link. Please request a new link.') : '';

  document.getElementById('app').innerHTML = `
    <div class="login-shell ${state.lang === 'en' ? 'is-ltr' : ''}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${esc(getAuthCompanyLogo())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${choose('استعادة كلمة المرور', 'Password Recovery')}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${choose('استعادة الحساب', 'ACCOUNT RECOVERY')}</p><h1>${choose('اختر كلمة مرور جديدة لحسابك.', 'Choose a new password for your account.')}</h1><p>${choose('كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.', 'Password should be strong and unique.')}</p></div>
          <div class="login-note">© 2026 DARC Design Team · <a href="/privacy" style="color:inherit;text-decoration:underline;opacity:0.92;">${choose('الخصوصية والشروط', 'Privacy & Terms')}</a></div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${choose('استعادة الحساب', 'ACCOUNT RECOVERY')}</p><h2>${choose('كلمة مرور جديدة', 'New Password')}</h2><p class="intro">${choose('أدخل كلمة المرور الجديدة وقم بتأكيدها.', 'Enter and confirm your new password.')}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${icon(state.theme === 'dark' ? 'sun' : 'moon', 16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${state.lang === 'ar' ? 'EN' : 'عربي'}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${esc(cleanToken || '')}" />
              <div class="field">
                <label for="rst-pass">${choose('كلمة المرور الجديدة', 'New Password')}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${!cleanToken ? 'disabled' : ''} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${renderStrengthMeterHtml('rst')}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${choose('تأكيد كلمة المرور الجديدة', 'Confirm New Password')}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${!cleanToken ? 'disabled' : ''} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${(errorMessage || tokenError) ? `<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${icon('alert', 15)}<span>${esc(errorMessage || tokenError)}</span></div>` : ''}
              <button class="btn btn-primary btn-block" type="submit" ${!cleanToken ? 'disabled' : ''}>${choose('حفظ وتسجيل الدخول', 'Save and login')}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`;

  bindUniversalPasswordToggles();
  bindLivePasswordChecks('reset-form', 'newPassword', 'newPasswordConfirm', 'rst', '#reset-form button[type="submit"]');

  document.getElementById('reset-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (_isResetSubmitting) return;
    const form = new FormData(event.currentTarget);
    const p1 = form.get('newPassword');
    const p2 = form.get('newPasswordConfirm');
    if (p1 !== p2) {
      renderResetPassword(cleanToken || token, choose('كلمتا المرور غير متطابقتين.', 'Passwords do not match.'));
      return;
    }
    _isResetSubmitting = true;
    const button = event.currentTarget.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      await flushPendingLogout();
      const resetRes = await api('/api/auth/reset-password', { method: 'POST', body: JSON.stringify({ token: cleanToken || token, newPassword: p1 }) });
      _pendingResetToken = null;
      if (resetRes?.requiresPasskey2fa) {
        try {
          if (button) {
            button.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${icon('lock', 15)} ${choose('يرجى التأكيد عبر Apple Passkey...', 'Confirm with Apple Passkey...')}</span>`;
          }
          await loginWithPasskey(resetRes.email || '', { mode: '2fa' });
        } catch (_) {
          if (typeof window !== 'undefined' && window.history?.replaceState) {
            window.history.replaceState(null, '', '#login');
          }
          renderLogin(
            choose('تم تحديث كلمة المرور بنجاح. يرجى تأكيد الدخول عبر Apple Passkey للمتابعة.', 'Password updated successfully. Please confirm sign-in with your Apple Passkey.'),
            'login',
            true
          );
          return;
        }
      }
      try { await clearOfflineBootstrap(); } catch (e) {}
      invalidateBootstrapEtag();
      setSessionIndicator(true);
      window.history.replaceState({}, '', '#dashboard');
      renderLoading();
      try {
        const ws = await loadWorkspaceRuntime();
        await ws.loadData();
        ws.renderApp();
        ws.ensureRealtimeConnected();
        if (typeof window.startLiveSync === 'function') window.startLiveSync();
      } catch (_) {
        renderLogin(
          choose('تم تحديث كلمة المرور بنجاح. يرجى تسجيل الدخول للمتابعة.', 'Password updated successfully. Please sign in to continue.'),
          'login',
          true
        );
      }
    } catch (error) {
      renderResetPassword(cleanToken || token, error.message);
    } finally {
      _isResetSubmitting = false;
    }
  });
}

export function openForcePasswordModal(user) {
  const isPending = user.status === 'pending';
  const form = `
    <form id="force-password-form" data-user-id="${esc(user.id)}" data-is-pending="${isPending}">
      <div class="field">
        <label for="force-pass-input">${isPending ? choose('كلمة المرور للبدء', 'Initial password') : choose('كلمة المرور الجديدة', 'New password')}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" autocomplete="new-password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}" aria-label="${choose('إظهار/إخفاء كلمة المرور', 'Show/Hide password')}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${renderStrengthMeterHtml('force')}
        ${!user.email ? `<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${icon('alert', 12)} ${choose('تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.', 'Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.')}</small>` : (!isPending ? `<small class="field-hint" style="margin-top:6px;display:block;">${choose('سيتم طرد المستخدم من جميع أجهزته فوراً.', 'The user will be signed out of all devices immediately.')}</small>` : '')}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${isPending ? choose('تفعيل الحساب', 'Activate account') : choose('حفظ وتغيير', 'Save and change')}</button>
      </div>
    </form>
  `;
  document.getElementById('modal-root').innerHTML = modalShell(
    isPending ? choose('تفعيل الحساب يدوياً', 'Activate account manually') : choose('تغيير كلمة المرور إجبارياً', 'Force change password'),
    isPending ? choose(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${esc(user.name)}.`, `Set an initial password to activate ${esc(user.name)}'s account.`) : choose(`تعيين كلمة مرور جديدة لحساب ${esc(user.name)}`, `Set a new password for ${esc(user.name)}`),
    form,
    'force-password'
  );

  bindUniversalPasswordToggles();
  bindLivePasswordChecks('force-password-form', 'newPassword', null, 'force', '#force-password-form button[type="submit"]');
}
