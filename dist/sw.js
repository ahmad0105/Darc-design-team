// DARC Design Team — Enterprise Resilient Service Worker & Offline PWA Engine
const CACHE_NAME = 'darc-cache-v6.9.7';
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/preboot.js',
  '/company-logo.png',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).catch((err) => {
      console.warn('[SW] Precache failed:', err);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. Skip non-GET, cross-origin (e.g. Turnstile, Supabase, extensions), and API requests
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // 2. Navigation requests (HTML): Network-First, fallback to cached HTML if offline
  if (event.request.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const cc = (response.headers.get('cache-control') || '').toLowerCase();
          if (response && response.status === 200 && !cc.includes('no-store') && !cc.includes('private')) {
            const puts = [];
            const cloneIndex = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              puts.push(cache.put('/index.html', cloneIndex));
              if (url.pathname !== '/' && url.pathname !== '/index.html') {
                puts.push(cache.put(url.pathname, response.clone()));
              }
              return Promise.all(puts);
            }).catch(() => {});
          }
          return response;
        })
        .catch(() => {
          return caches.match(url.pathname).then((res) => {
            if (res) return res;
            return caches.match('/index.html').then((idx) => idx || caches.match('/'));
          });
        })
    );
    return;
  }

  // 3. Static hashed assets (/assets/*.js, *.css): Cache-First since filenames are content-hashed and immutable
  if (url.pathname.startsWith('/assets/')) {
    // Explicitly SKIP heavy media, videos, PDFs, and CAD drawings from Service Worker Cache Storage (OWASP Client Memory Exhaustion Guard)
    const isHeavyMedia = /\.(mp4|webm|mov|m4v|pdf|dwg|dxf|zip|xlsx|xls|csv|docx|doc|pptx|ppt)($|\?)/i.test(url.pathname);
    if (isHeavyMedia || event.request.headers.get('range')) {
      return; // Direct network stream, NEVER cache in browser Cache Storage
    }

    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          const ct = (response.headers.get('content-type') || '').toLowerCase();
          const cc = (response.headers.get('cache-control') || '').toLowerCase();
          const isHtmlFallback = ct.includes('text/html');
          if (response && response.status === 200 && !isHtmlFallback && !cc.includes('no-store') && !cc.includes('private')) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
          }
          return response;
        });
      })
    );
    return;
  }

  // 4. Other static assets (manifest, fonts, icons): Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        const cc = (networkResponse.headers.get('cache-control') || '').toLowerCase();
        if (networkResponse && networkResponse.status === 200 && !cc.includes('no-store') && !cc.includes('private')) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return networkResponse;
      }).catch(() => cached || new Response('', { status: 503, statusText: 'Service Unavailable' }));

      return cached || fetchPromise;
    })
  );
});

// 5. Native Push & Notification Click Handlers (Cross-Platform Mobile & Desktop)
function resolveSafeSameOriginUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || '/'), self.location.origin);
    if (parsed.origin === self.location.origin && (parsed.protocol === 'https:' || parsed.protocol === 'http:')) {
      return parsed.href;
    }
  } catch (e) {}
  return self.location.origin + '/';
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const urlToOpen = resolveSafeSameOriginUrl(event.notification.data?.url || '/');

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          if ('navigate' in client && urlToOpen) {
            try { await client.navigate(urlToOpen); } catch (e) {}
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen);
      }
    })
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'DARC Design Team', body: event.data ? event.data.text() : 'تنبيه جديد في مساحة العمل' };
  }

  const title = data.title || 'DARC Design Team';
  const options = {
    body: data.body || 'تنبيه جديد في مساحة العمل',
    icon: data.icon || '/favicon.ico',
    badge: data.badge || '/favicon.ico',
    tag: data.tag || `darc_${Date.now()}`,
    vibrate: [100, 50, 100],
    data: { url: data.url || '/' }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});
