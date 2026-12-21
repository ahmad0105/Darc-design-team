/**
 * DARC Design Team — Pre-Boot Security, Theme, API Base & Image Fallback Bootstrap
 * Extracted from inline <script> blocks so CSP script-src strictly forbids 'unsafe-inline'.
 */
(function () {
  // 1. Dynamic API Base Resolver for Multi-Cloud (Cloudflare / Netlify / Localhost / Custom Domains)
  if (typeof window !== 'undefined') {
    const h = window.location.hostname;
    if (h === 'darc-design.bond' || h.endsWith('.darc-design.bond') || h.endsWith('.workers.dev') || h.endsWith('.pages.dev')) {
      window.__API_BASE__ = 'https://api.darc-design.bond';
    }
  }

  // 2. Safe Theme & Locale Pre-Paint + Zero-Trust Session Pre-flight
  try {
    const getCookieVal = (key) => {
      if (!document.cookie) return null;
      const pairs = document.cookie.split('; ');
      for (let i = 0; i < pairs.length; i++) {
        const parts = pairs[i].split('=');
        if (parts[0] === key) return decodeURIComponent(parts.slice(1).join('='));
      }
      return null;
    };

    // A. Language: Cookie -> LocalStorage -> Device Language
    let effectiveLang = getCookieVal('darc_lang') || localStorage.getItem('darc-locale');
    let prefsCookie = null;
    if (!effectiveLang) {
      prefsCookie = getCookieVal('darc_prefs');
      if (prefsCookie) {
        try { effectiveLang = JSON.parse(prefsCookie).lang; } catch (e) {}
      }
    }
    if (effectiveLang !== 'ar' && effectiveLang !== 'en') {
      const navLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      effectiveLang = navLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';
    }
    document.documentElement.lang = effectiveLang;
    document.documentElement.dir = effectiveLang === 'ar' ? 'rtl' : 'ltr';

    // B. Theme: Cookie -> LocalStorage -> Device Theme
    let effectiveTheme = getCookieVal('darc_theme') || localStorage.getItem('darc-theme');
    if (!effectiveTheme) {
      prefsCookie = prefsCookie || getCookieVal('darc_prefs');
      if (prefsCookie) {
        try { effectiveTheme = JSON.parse(prefsCookie).theme; } catch (e) {}
      }
    }
    if (effectiveTheme !== 'dark' && effectiveTheme !== 'light') {
      effectiveTheme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = effectiveTheme;

    // C. Zero-Trust Session Pre-flight: purge legacy JWT + clear stale caches when logged out
    try { localStorage.removeItem('darc_token'); } catch (e) {}
    const loggedInIndicator = getCookieVal('darc_logged_in');
    if (loggedInIndicator !== '1') {
      try {
        localStorage.removeItem('darc_user_id');
        localStorage.removeItem('darc_offline_bootstrap');
        localStorage.removeItem('darc_offline_queue');
        localStorage.removeItem('darc_offline_mutations_queue');
        localStorage.removeItem('darc_doc_disk_lru_v1');
        localStorage.removeItem('darc_offline_dead_letter_queue');
        localStorage.removeItem('darc_demo_company_logo');
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.removeItem('darc_bootstrap_etag');
          sessionStorage.removeItem('darc_trash_cache');
          sessionStorage.removeItem('darc_last_route');
          sessionStorage.removeItem('darc_diagnostics_cache_v2');
          sessionStorage.removeItem('darc_analytics_cache_v2');
          sessionStorage.removeItem('darc_notif_channels_cache');
          sessionStorage.removeItem('darc_sid');
        }
        if (typeof caches !== 'undefined' && typeof caches.delete === 'function') {
          caches.delete('darc-doc-disk-cache-v1').catch(() => {});
        }
        if (typeof indexedDB !== 'undefined' && typeof indexedDB.deleteDatabase === 'function') {
          try { indexedDB.deleteDatabase('darc_offline_db'); } catch (_) {}
        }
      } catch (e) {}
    } else {
      try {
        const rawBootstrap = localStorage.getItem('darc_offline_bootstrap');
        if (rawBootstrap) {
          const parsedBootstrap = JSON.parse(rawBootstrap);
          if (!parsedBootstrap || !parsedBootstrap.data || !parsedBootstrap.data.user) {
            localStorage.removeItem('darc_offline_bootstrap');
          }
        }
      } catch (e) {
        try { localStorage.removeItem('darc_offline_bootstrap'); } catch (err) {}
      }
    }
  } catch (e) {}

  // 3. CSP-Safe Capturing Image Error Fallback Handler (replaces all inline onerror="..." attributes)
  document.addEventListener('error', (event) => {
    const img = event.target;
    if (!img || img.tagName !== 'IMG') return;
    const mode = img.dataset?.imgFallback;
    if (!mode) return;

    if (mode === 'splash') {
      if (img.parentElement) img.parentElement.textContent = 'D';
      return;
    }
    if (mode === 'brand') {
      if (img.parentElement) {
        const span = document.createElement('span');
        span.style.fontWeight = '900';
        span.style.fontSize = '22px';
        span.style.color = '#fff';
        span.textContent = 'D';
        img.parentElement.replaceChildren(span);
      }
      return;
    }
    if (mode === 'avatar') {
      const parent = img.parentElement;
      if (parent) {
        if (img.dataset.bg) parent.style.background = img.dataset.bg;
        parent.textContent = img.dataset.initials || '';
      }
      return;
    }
    if (mode === 'sibling') {
      img.style.display = 'none';
      if (img.nextElementSibling) img.nextElementSibling.style.display = 'flex';
      return;
    }
    if (mode === 'doc') {
      const fallbackSrc = img.dataset.fallbackSrc;
      if (fallbackSrc) {
        delete img.dataset.fallbackSrc;
        img.src = fallbackSrc;
        return;
      }
      img.style.display = 'none';
      const next = img.nextElementSibling;
      if (next) {
        next.style.display = next.classList.contains('file-format-badge') ? 'inline-flex' : 'flex';
      }
      const playChip = img.parentElement && img.parentElement.querySelector('.doc-video-play-chip');
      if (playChip) playChip.style.display = 'none';
    }
  }, true);

  // 4. Hydrate Saved Company Logo on Splash Screen
  const applySplashLogo = () => {
    try {
      const savedLogo = localStorage.getItem('darc_company_logo');
      if (
        savedLogo &&
        (/^(https?:\/\/|\/(?!\/))/i.test(savedLogo) || /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(savedLogo)) &&
        !/\.svg($|\?)|javascript:/i.test(savedLogo)
      ) {
        const splashImg = document.querySelector('.darc-splash-logo img');
        if (splashImg) splashImg.src = savedLogo;
      }
    } catch (e) {}
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySplashLogo, { once: true });
  } else {
    applySplashLogo();
  }

  // 5. Silent Auto-Healing Boundary for Stale Module Cache
  window.__darc_heal_active = false;
  function triggerAutoHeal(reason) {
    if (window.__darc_heal_active) return false;
    const LAST_HEAL_KEY = 'darc_last_heal_ts';
    const now = Date.now();
    let lastHeal = 0;
    try { lastHeal = Number(sessionStorage.getItem(LAST_HEAL_KEY) || 0); } catch (e) {}

    if (now - lastHeal > 10000) {
      window.__darc_heal_active = true;
      try { sessionStorage.setItem(LAST_HEAL_KEY, String(now)); } catch (e) {}
      console.warn('[DARC Auto-Heal] Stale cache detected (' + reason + '). Purging caches and auto-reloading silently...');

      const purgePromises = [];
      if ('caches' in window) {
        purgePromises.push(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).catch(() => {}));
      }
      if ('serviceWorker' in navigator) {
        purgePromises.push(navigator.serviceWorker.getRegistrations().then((regs) => Promise.all(regs.map((r) => r.unregister()))).catch(() => {}));
      }
      try {
        localStorage.removeItem('darc_offline_bootstrap');
        localStorage.removeItem('darc_offline_queue');
      } catch (e) {}

      Promise.all(purgePromises).finally(() => {
        window.location.reload();
      });
      return true;
    }
    return false;
  }

  window.addEventListener('error', (event) => {
    const msg = String(event?.message || event?.error?.message || '');
    if (
      msg.indexOf('does not provide an export named') !== -1 ||
      msg.indexOf('Failed to fetch dynamically imported module') !== -1 ||
      msg.indexOf('Loading chunk') !== -1
    ) {
      triggerAutoHeal(msg);
    }
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reason = String(event?.reason?.message || event?.reason || '');
    if (
      reason.indexOf('does not provide an export named') !== -1 ||
      reason.indexOf('Failed to fetch dynamically imported module') !== -1 ||
      reason.indexOf('Loading chunk') !== -1
    ) {
      triggerAutoHeal(reason);
    }
  });
})();
