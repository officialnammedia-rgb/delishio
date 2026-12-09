const CACHE_NAME = 'delishio-app-v5';
const CORE_ASSETS = [
  '/',
  '/marketplace',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/images/delishio-logo-white.png',
  '/images/welcome-delivery.jpg',
  '/images/delishio-loader-cloche.jpg',
  '/images/banner-burger-art.png',
  '/images/banner-pizza-art.png',
  '/images/smash-burger-hero.jpg',
  '/images/buns-bakes.jpg',
  '/fonts/plus-jakarta-sans-latin.woff2',
  '/fonts/jetbrains-mono-latin.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate for instant cold-launch rendering on installed mobile PWAs
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
