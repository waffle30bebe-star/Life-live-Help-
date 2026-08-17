// Life Live Help - High-Reliability Emergency Offline Service Worker
const CACHE_VERSION = 'v2';
const STATIC_CACHE = `llh-static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `llh-runtime-${CACHE_VERSION}`;
const FONT_CACHE = `llh-fonts-${CACHE_VERSION}`;

// Pre-cached critical assets for 100% offline availability
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.svg',
  '/icon-512.svg',
];

// Install: Immediately cache the core application shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        console.log('[LifeLiveHelp SW] Pre-caching core emergency offline shell');
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('[LifeLiveHelp SW] Pre-cache non-fatal error:', err);
        return self.skipWaiting();
      })
  );
});

// Activate: Purge obsolete caches from previous app versions
self.addEventListener('activate', (event) => {
  const currentCaches = [STATIC_CACHE, RUNTIME_CACHE, FONT_CACHE];
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (!currentCaches.includes(cacheName)) {
              console.log('[LifeLiveHelp SW] Deleting obsolete cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch Strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 1. Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }

  // 2. Offline Fallback for AI and Backend APIs
  if (
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('googleapis.com/v1') ||
    url.hostname.includes('openrouter.ai') ||
    url.hostname.includes('firestore.googleapis.com')
  ) {
    event.respondWith(
      fetch(request).catch(() => {
        return new Response(
          JSON.stringify({
            offline: true,
            error: 'Modo Fuera de Línea',
            message: 'Esta función requiere conexión a internet activa. Todas las Guías de Primeros Auxilios, Fauna Venenosa, Urgencias Veterinarias, Metrónomo RCP y Ficha Médica continúan funcionando 100% offline.',
          }),
          {
            status: 503,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      })
    );
    return;
  }

  // 3. Google Fonts Caching (Cache First)
  if (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;

        return fetch(request)
          .then((networkResponse) => {
            if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
              const clone = networkResponse.clone();
              caches.open(FONT_CACHE).then((cache) => cache.put(request, clone));
            }
            return networkResponse;
          })
          .catch(() => {
            // Graceful fallback to system font
            return new Response('', { status: 200, headers: { 'Content-Type': 'text/css' } });
          });
      })
    );
    return;
  }

  // 4. HTML Navigation Requests (Single Page Application SPA Fallback)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cache = await caches.open(STATIC_CACHE);
          const cachedNavigate = await cache.match(request);
          if (cachedNavigate) return cachedNavigate;
          const rootCached = await cache.match('/');
          if (rootCached) return rootCached;
          return cache.match('/index.html');
        })
    );
    return;
  }

  // 5. Static Assets (JS, CSS, SVGs, Images) - Stale While Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
