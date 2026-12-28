import test from 'node:test';
import assert from 'node:assert/strict';
import { state } from '../public/src/core/state.js';
import { applyCompanyFavicon, __resetFaviconStateForTests } from '../public/src/core/utils.js';

function createDomMocks({ origin = 'https://panel.darc-design.bond', storage = {} } = {}) {
  const links = new Map();
  const createdImages = [];
  const canvasSizes = [];
  const drawCalls = [];

  const makeLink = (rel) => {
    const attrs = new Map([['rel', rel]]);
    return {
      setAttribute: (k, v) => attrs.set(k, v),
      getAttribute: (k) => attrs.get(k) || null
    };
  };

  const doc = {
    head: {
      appendChild: (el) => {
        links.set(el.getAttribute('rel'), el);
      }
    },
    querySelector: (selector) => {
      const m = selector.match(/link\[rel="([^"]+)"\]/);
      if (!m) return null;
      return links.get(m[1]) || null;
    },
    createElement: (tag) => {
      if (tag === 'link') return makeLink('');
      if (tag === 'canvas') {
        const canvas = {
          width: 0,
          height: 0,
          getContext: () => ({
            beginPath() {},
            moveTo() {},
            lineTo() {},
            quadraticCurveTo() {},
            closePath() {},
            clip() {},
            drawImage: (_img, x, y, w, h) => {
              drawCalls.push({ size: canvas.width, x, y, w, h });
            }
          }),
          toDataURL: () => {
            canvasSizes.push(canvas.width);
            return `data:image/png;base64,mock_${canvas.width}`;
          }
        };
        return canvas;
      }
      return {};
    }
  };

  class MockImage {
    constructor() {
      this.crossOrigin = null;
      this.naturalWidth = 200;
      this.naturalHeight = 200;
      this.onload = null;
      this.onerror = null;
      this._src = '';
      createdImages.push(this);
    }
    set src(val) {
      this._src = val;
    }
    get src() {
      return this._src;
    }
  }

  const localStorageMock = {
    getItem: (k) => (k in storage ? storage[k] : null)
  };

  return {
    links,
    createdImages,
    canvasSizes,
    drawCalls,
    doc,
    win: { location: { origin } },
    ImageMock: MockImage,
    localStorageMock
  };
}

function withMocks(env, fn) {
  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  const prevImg = globalThis.Image;
  const prevLs = globalThis.localStorage;
  const prevData = state.data;

  globalThis.document = env.doc;
  globalThis.window = env.win;
  globalThis.Image = env.ImageMock;
  globalThis.localStorage = env.localStorageMock;
  __resetFaviconStateForTests();

  try {
    return fn();
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
    globalThis.Image = prevImg;
    globalThis.localStorage = prevLs;
    state.data = prevData;
    __resetFaviconStateForTests();
  }
}

test('applyCompanyFavicon: rejects unsafe URLs and uses valid fallback apple-touch-icon', () => {
  const env = createDomMocks();
  withMocks(env, () => {
    applyCompanyFavicon('javascript:alert(1)');
    assert.equal(env.links.get('icon')?.getAttribute('type'), 'image/svg+xml');
    assert.equal(env.links.get('apple-touch-icon')?.getAttribute('href'), '/company-logo.png');
    assert.equal(env.createdImages.length, 0);
  });
});

test('applyCompanyFavicon: reads demo logo key when state.data.isDemo is true', () => {
  const env = createDomMocks({
    storage: {
      darc_company_logo: '/real-logo.png',
      darc_demo_company_logo: '/demo-logo.png'
    }
  });
  withMocks(env, () => {
    state.data = { isDemo: true, company: {} };
    applyCompanyFavicon();
    assert.equal(env.createdImages.length, 1);
    assert.equal(env.createdImages[0].src, '/demo-logo.png');
  });
});

test('applyCompanyFavicon: scales square logos full-bleed (64 & 180) and wide logos with contain-fit padding', () => {
  const env = createDomMocks();
  withMocks(env, () => {
    applyCompanyFavicon('/company-logo.png');
    const sqImg = env.createdImages[0];
    assert.equal(sqImg.crossOrigin, null, 'same-origin logo must not force CORS mode');
    sqImg.naturalWidth = 400;
    sqImg.naturalHeight = 400;
    sqImg.onload();
    assert.deepEqual(env.canvasSizes, [64, 180]);
    assert.deepEqual(env.drawCalls[0], { size: 64, x: 0, y: 0, w: 64, h: 64 });
    assert.equal(env.links.get('icon')?.getAttribute('href'), 'data:image/png;base64,mock_64');
    assert.equal(env.links.get('apple-touch-icon')?.getAttribute('href'), 'data:image/png;base64,mock_180');

    // Wide logo (400x100) must keep aspect ratio and add padding
    applyCompanyFavicon('/wide-logo.png');
    const wideImg = env.createdImages[1];
    wideImg.naturalWidth = 400;
    wideImg.naturalHeight = 100;
    wideImg.onload();
    const wideCall = env.drawCalls.find((c) => c.size === 64 && c.h < 64);
    assert.ok(wideCall, 'wide logo must be contain-fitted without vertical stretching');
    assert.ok(wideCall.w <= 54 && wideCall.w / wideCall.h >= 3.8);
  });
});

test('applyCompanyFavicon: cross-origin error falls back to safe URL, and same-origin error does not retry-loop', () => {
  const env = createDomMocks();
  withMocks(env, () => {
    // 1. Cross-origin image lacking CORS headers
    applyCompanyFavicon('https://cdn.example.com/logo.png');
    const extImg = env.createdImages[0];
    assert.equal(extImg.crossOrigin, 'anonymous');
    extImg.onerror();
    assert.equal(env.links.get('icon')?.getAttribute('href'), 'https://cdn.example.com/logo.png');

    // 2. Broken same-origin image must NOT trigger retry storm on repeated renderApp() calls
    applyCompanyFavicon('/missing-logo.png');
    assert.equal(env.createdImages.length, 2);
    env.createdImages[1].onerror();
    assert.equal(env.links.get('icon')?.getAttribute('type'), 'image/svg+xml');
    applyCompanyFavicon('/missing-logo.png');
    assert.equal(env.createdImages.length, 2, 'must not re-fetch identical failed logo URL');
  });
});
