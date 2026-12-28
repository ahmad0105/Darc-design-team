import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const PREBOOT_SRC = fs.readFileSync(path.resolve('static/preboot.js'), 'utf8');

function runPrebootInSandbox({ lang = 'ar', theme = 'light', onLine = true, appText = '', hasSplash = true } = {}) {
  const timers = [];
  const lsData = new Map([
    ['darc_offline_bootstrap', '{"old":true}'],
    ['darc_offline_queue', '[{"pending":1}]']
  ]);
  const ssData = new Map([
    ['darc_bootstrap_etag', '"v1"'],
    ['darc_last_heal_ts', '12345']
  ]);
  let reloaded = 0;

  const makeEl = (tag) => {
    const attrs = new Map();
    const listeners = new Map();
    const children = [];
    const el = {
      tagName: tag.toUpperCase(),
      id: '',
      type: '',
      disabled: false,
      textContent: '',
      style: { cssText: '', display: 'block', opacity: '1', pointerEvents: 'auto', transition: '', color: '' },
      parentNode: {},
      setAttribute: (k, v) => attrs.set(k, v),
      getAttribute: (k) => attrs.get(k) || null,
      addEventListener: (ev, fn) => listeners.set(ev, fn),
      click: () => listeners.get('click')?.(),
      appendChild: (c) => { children.push(c); return c; },
      remove: () => { el.removed = true; },
      children,
      querySelector: (sel) => {
        if (sel === '.darc-splash-bar') return bar;
        if (sel === '.darc-splash-sub') return sub;
        if (sel === '.darc-splash-box') return box;
        if (sel === '#darc-splash-actions') return children.find((c) => c.id === 'darc-splash-actions') || box.children.find((c) => c.id === 'darc-splash-actions') || null;
        return null;
      }
    };
    return el;
  };

  const bar = makeEl('div');
  const sub = makeEl('div');
  const box = makeEl('div');
  const splash = hasSplash ? makeEl('div') : null;
  if (splash) splash.setAttribute('role', 'status');
  const appEl = makeEl('div');
  appEl.textContent = appText;

  const documentElement = {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    dataset: { theme }
  };

  const windowObj = {
    location: { hostname: 'localhost', reload: () => { reloaded++; } },
    addEventListener: () => {},
    matchMedia: () => ({ matches: theme === 'dark' })
  };

  const sandbox = {
    window: windowObj,
    document: {
      cookie: `darc_logged_in=1; darc_lang=${lang}; darc_theme=${theme}`,
      readyState: 'complete',
      documentElement,
      addEventListener: () => {},
      createElement: (tag) => makeEl(tag),
      getElementById: (id) => {
        if (id === 'darc-splash-screen') return splash;
        if (id === 'app') return appEl;
        return null;
      },
      querySelector: () => null
    },
    navigator: { onLine, languages: [lang], language: lang },
    localStorage: {
      getItem: (k) => lsData.get(k) || null,
      removeItem: (k) => lsData.delete(k)
    },
    sessionStorage: {
      getItem: (k) => ssData.get(k) || null,
      removeItem: (k) => ssData.delete(k),
      setItem: (k, v) => ssData.set(k, v)
    },
    caches: {
      keys: async () => ['darc-cache-v1'],
      delete: async () => true
    },
    indexedDB: { deleteDatabase: () => {} },
    setTimeout: (fn, ms) => {
      const id = timers.length + 1;
      timers.push({ id, fn, ms, cleared: false });
      return id;
    },
    clearTimeout: (id) => {
      const t = timers.find((x) => x.id === id);
      if (t) t.cleared = true;
    },
    console,
    Promise,
    JSON,
    Date,
    Number,
    String
  };

  vm.runInNewContext(PREBOOT_SRC, sandbox);

  const flushTimer = (ms) => {
    for (const t of timers) {
      if (t.ms === ms && !t.cleared) t.fn();
    }
  };

  return {
    timers, splash, bar, sub, box, lsData, ssData, windowObj, flushTimer,
    getReloads: () => reloaded
  };
}

test('Splash watchdog: Arabic soft (8s) and hard (14s) timeouts set role=alert and hide progress bar', () => {
  const env = runPrebootInSandbox({ lang: 'ar', theme: 'light', onLine: true });
  env.flushTimer(8000);
  assert.match(env.sub.textContent, /التحميل يستغرق وقتاً أطول/);
  const actions = env.box.children.find((c) => c.id === 'darc-splash-actions');
  assert.ok(actions && actions.children.length === 2);

  env.flushTimer(14000);
  assert.equal(env.splash.getAttribute('role'), 'alert');
  assert.equal(env.bar.style.display, 'none');
  assert.match(env.sub.textContent, /تعذر إكمال التحميل/);
});

test('Splash watchdog: Dark mode + offline mode uses readable dark button contrast and offline text', () => {
  const env = runPrebootInSandbox({ lang: 'en', theme: 'dark', onLine: false });
  env.flushTimer(8000);
  assert.match(env.sub.textContent, /offline/i);
  const actions = env.box.children.find((c) => c.id === 'darc-splash-actions');
  const resetBtn = actions.children[1];
  assert.match(resetBtn.style.cssText, /#112023/);
  assert.match(resetBtn.style.cssText, /#e6f0f0/);
});

test('Splash watchdog: Reset Cache clears stale caches, preserves offline queue, prevents double-click, and reloads', async () => {
  const env = runPrebootInSandbox({ lang: 'ar', theme: 'light' });
  env.flushTimer(8000);
  const actions = env.box.children.find((c) => c.id === 'darc-splash-actions');
  const [reloadBtn, resetBtn] = actions.children;

  resetBtn.click();
  assert.equal(resetBtn.disabled, true);
  assert.equal(reloadBtn.disabled, true);
  assert.equal(env.lsData.has('darc_offline_bootstrap'), false, 'must clear stale bootstrap cache');
  assert.equal(env.lsData.has('darc_offline_queue'), true, 'must PRESERVE unsynced offline mutations queue');
  assert.equal(env.ssData.has('darc_bootstrap_etag'), false);

  await new Promise((r) => setTimeout(r, 20));
  assert.equal(env.getReloads(), 1, 'must reload exactly once');
  resetBtn.click();
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(env.getReloads(), 1, 'second click while disabled must be ignored');
});

test('Splash watchdog: normal boot cancellation and auto-hide when #app already rendered', () => {
  const canceled = runPrebootInSandbox({ lang: 'ar' });
  canceled.windowObj.__darcClearSplashWatchdog();
  assert.ok(canceled.timers.every((t) => t.cleared), 'all watchdog timers must be cleared');

  const ready = runPrebootInSandbox({ lang: 'ar', appText: 'Loaded Workspace' });
  ready.flushTimer(8000);
  assert.equal(ready.splash.style.opacity, '0', 'splash must auto-hide when #app already has content');
  assert.equal(ready.box.children.length, 0, 'must NOT render recovery buttons when app is ready');
});

test('Splash watchdog: ui.js cancels watchdog and preboot.js has no inline onclick handlers', () => {
  const ui = fs.readFileSync(path.resolve('public/src/shared/ui.js'), 'utf8');
  assert.doesNotMatch(PREBOOT_SRC, /onclick\s*=/i);
  assert.match(ui, /window\.__darcClearSplashWatchdog\(\)/);
});
