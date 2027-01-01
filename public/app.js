'use strict';

window.__DARC_BUILD_VERSION__ = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '6.9.5';

import './src/core/boot-styles.js';
import { state } from './src/core/state.js';
import { flushPendingLogout, PENDING_LOGOUT_KEY } from './src/core/api.js';
import { hasSessionIndicator, savePreferencesCookies, icon, choose, resolveAuthHashRoute } from './src/core/utils.js';
import { showToast } from './src/shared/ui.js';
import { initTelemetryEngine } from './src/core/telemetry.js';
import { renderLogin } from './src/features/auth/auth.js';

// Protect runtime state from arbitrary external tampering while preserving read compatibility
if (typeof window !== 'undefined' && !('state' in window)) {
  Object.defineProperty(window, 'state', {
    value: state,
    writable: false,
    configurable: true,
    enumerable: false
  });
}

// Expose renderLogin early so api.js 401/cookie-clear guards work even before workspace-boot loads
if (typeof window !== 'undefined' && typeof window.renderLogin !== 'function') {
  window.renderLogin = renderLogin;
}

if (typeof document !== 'undefined') {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  if (state.lang === 'en') {
    document.body.classList.add('is-ltr');
  } else {
    document.body.classList.remove('is-ltr');
  }
}

// Lightweight user-facing error toast boundary (telemetry.js owns single-source error reporting)
const _noisePatterns = [
  'Turnstile', 'turnstile', 'Script error',
  'challenges.cloudflare.com', 'SafariExtensionMessageEvent',
  'Blocked a frame with origin', 'No available adapters', 'ResizeObserver loop'
];
const _isNoise = (msg) => _noisePatterns.some((p) => String(msg).includes(p));
const _extPattern = /(?:chrome|moz|safari|safari-web)-extension:\/\//i;
const _isExtensionError = (filename, stack, msg) =>
  _extPattern.test(String(filename || '')) ||
  _extPattern.test(String(stack || '')) ||
  _extPattern.test(String(msg || ''));

if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    const msg = event?.message || event?.error?.message || '';
    if (!msg || _isNoise(msg) || _isExtensionError(event?.filename, event?.error?.stack, msg)) return;
    console.error('Runtime Error:', event.error);
    if (typeof showToast === 'function') showToast(`خطأ برمجي: ${msg}`, true);
  });

  // Register Service Worker for Offline-First PWA capabilities
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then((registration) => {
        registration.addEventListener('updatefound', () => {
          const installingWorker = registration.installing;
          if (installingWorker) {
            installingWorker.addEventListener('statechange', () => {
              if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[PWA] New version ready for next visit.');
              }
            });
          }
        });
      }).catch((err) => {
        console.warn('[PWA] ServiceWorker registration skipped:', err.message);
      });
    });
  }
}

let _workspaceBootPromise = null;
function bootWorkspace({ runInit = false } = {}) {
  if (!_workspaceBootPromise) {
    _workspaceBootPromise = import('./src/core/workspace-boot.js')
      .then((ws) => {
        ws.initWorkspaceRuntime({ runInit });
        return ws;
      })
      .catch((err) => {
        _workspaceBootPromise = null;
        throw err;
      });
  } else if (runInit) {
    return _workspaceBootPromise.then((ws) => {
      ws.initWorkspaceRuntime({ runInit: true });
      return ws;
    });
  }
  return _workspaceBootPromise;
}

if (typeof window !== 'undefined') {
  window.__darcBootWorkspace = bootWorkspace;
}

// Lightweight click handler for unauthenticated #login / #forgot screens before workspace bundle loads
if (typeof document !== 'undefined') {
  document.addEventListener('click', (event) => {
    if (window.__darcWorkspaceBooted) return;
    const target = event.target?.closest?.('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'goto-forgot') {
      renderLogin('', 'forgot');
      return;
    }
    if (action === 'goto-login') {
      renderLogin('', 'login');
      return;
    }
    if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = state.theme;
      savePreferencesCookies({ theme: state.theme });
      target.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 16);
      const nextLabel = state.theme === 'dark'
        ? choose('التبديل إلى الوضع النهاري', 'Switch to light theme')
        : choose('التبديل إلى الوضع الليلي', 'Switch to dark theme');
      target.title = state.theme === 'dark' ? choose('الوضع النهاري', 'Light mode') : choose('الوضع الليلي', 'Dark mode');
      target.setAttribute('aria-label', nextLabel);
      return;
    }
    if (action === 'toggle-lang') {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      savePreferencesCookies({ lang: state.lang });
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
      document.body.classList.toggle('is-ltr', state.lang === 'en');
      const currentEmail = document.getElementById('login-email')?.value || document.getElementById('forgot-email')?.value || '';
      const currentPass = document.getElementById('login-password')?.value || '';
      const isForgot = !!document.getElementById('forgot-form');
      renderLogin('', isForgot ? 'forgot' : 'login', false);
      const emailEl = document.getElementById(isForgot ? 'forgot-email' : 'login-email');
      const passEl = document.getElementById('login-password');
      if (emailEl && currentEmail) emailEl.value = currentEmail;
      if (passEl && currentPass) passEl.value = currentPass;
      return;
    }
    if (action === 'quick-fill-login') {
      const email = target.dataset.email || '';
      const pass = target.dataset.pass || '';
      const autoSubmit = target.dataset.autosubmit === 'true';
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      if (emailInput) emailInput.value = email;
      if (passInput) passInput.value = pass;
      if (autoSubmit) {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
          if (typeof loginForm.requestSubmit === 'function') loginForm.requestSubmit();
          else loginForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }
      }
      return;
    }
    if (action === 'toggle-password-visibility') {
      const inputId = target.dataset.target;
      const input = inputId ? document.getElementById(inputId) : null;
      if (input) {
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        target.innerHTML = icon(showing ? 'eye' : 'eyeOff', 16);
      }
    }
  });
}

function isSimpleUnauthRoute() {
  if (typeof window === 'undefined') return false;
  if (hasSessionIndicator()) return false;
  const authRoute = resolveAuthHashRoute(window.location.hash, window.location.search);
  if (authRoute?.mode === 'activate' || authRoute?.mode === 'reset') {
    return false;
  }
  return true;
}

if (typeof window !== 'undefined') {
  initTelemetryEngine();

  // Flush any pending offline logout immediately on unauthenticated boot or reconnect
  const flushPendingLogoutIfOnline = () => {
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem(PENDING_LOGOUT_KEY) && typeof navigator !== 'undefined' && navigator.onLine) {
        flushPendingLogout().catch(() => {});
      }
    } catch (_) {}
  };
  flushPendingLogoutIfOnline();
  window.addEventListener('online', flushPendingLogoutIfOnline);

  // Lightweight hashchange router while still on unauthenticated shell (before workspace-boot loads)
  window.addEventListener('hashchange', () => {
    if (window.__darcWorkspaceBooted) return;
    const authRoute = resolveAuthHashRoute(window.location.hash, window.location.search);
    if (authRoute?.mode === 'forgot') {
      renderLogin('', 'forgot');
    } else if (authRoute?.mode === 'login') {
      renderLogin('', 'login');
    } else if (authRoute?.mode === 'activate' || authRoute?.mode === 'reset') {
      bootWorkspace({ runInit: true }).catch((err) => {
        console.error('[Boot] Failed to load auth flow:', err);
        showToast(choose('تعذر تحميل الصفحة — يرجى إعادة المحاولة.', 'Failed to load page — please retry.'), true);
      });
    }
  });

  if (isSimpleUnauthRoute()) {
    const authRoute = resolveAuthHashRoute(window.location.hash, window.location.search);
    renderLogin('', authRoute?.mode === 'forgot' ? 'forgot' : 'login');

    // Warm workspace chunk & deferred CSS on first user intent so cold #login LCP has zero competing downloads
    let _warmed = false;
    const warmWorkspace = () => {
      if (_warmed) return;
      _warmed = true;
      if (!window.__darcWorkspaceBooted && !_workspaceBootPromise) {
        import('./src/core/workspace-boot.js').catch(() => {});
        import('./src/styles/workspace-bundle.css').catch(() => {});
      }
    };
    const intentEvents = ['pointerdown', 'focusin', 'keydown'];
    const onIntent = () => {
      for (const evt of intentEvents) document.removeEventListener(evt, onIntent);
      warmWorkspace();
    };
    for (const evt of intentEvents) {
      document.addEventListener(evt, onIntent, { once: true, passive: true });
    }
  } else {
    bootWorkspace({ runInit: true }).catch((err) => {
      console.error('[Boot] Failed to initialize workspace:', err);
      showToast(choose('تعذر تحميل مساحة العمل — يرجى إعادة تحميل الصفحة.', 'Failed to load workspace — please reload.'), true);
    });
  }
}
