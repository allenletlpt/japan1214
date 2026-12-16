const CACHE_NAME = 'hokkaido2026-pwa-v4';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './img/icon-180.png',
  './img/icon-192.png',
  './img/icon-512.png',
  './img/jr_hokuto7_qr.png',
  './1218_voucher.png',
  './1218_voucher2.png',
  './img/satudora_coupon.jpg',
  './img/1792034927714.jpg',
  './img/1792034865178.jpg',
  './img/1792034973288.jpg',
  './img/1792034985122.jpg',
  './img/1792034962262.jpg',
  './img/1792034884015.jpg',
  './img/1792034951170.jpg',
  './img/1792035045578.jpg',
  './img/1792034938112.jpg',
  './img/1792035055281.jpg',
  './img/1792035030869.jpg',
  './img/1792034912556.jpg'
];

const EXTERNAL_ASSETS = [
  'https://code.jquery.com/jquery-3.6.0.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      );
      await Promise.all(
        EXTERNAL_ASSETS.map((url) =>
          fetch(url, { mode: 'cors' })
            .then((res) => (res.ok ? cache.put(url, res) : null))
            .catch(() =>
              fetch(url, { mode: 'no-cors' })
                .then((res) => cache.put(url, res))
                .catch(() => {})
            )
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Weather API: network-first, fallback to cache
  if (url.hostname === 'api.open-meteo.com') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // HTML navigation: network-first so GitHub Pages updates appear immediately, fallback to cache offline
  if (req.mode === 'navigate' || (url.origin === self.location.origin && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')))) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match('./index.html') || caches.match('./'))
        )
    );
    return;
  }

  // Static assets (same-origin images, jQuery CDN, Google Fonts): cache-first with background refresh
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
