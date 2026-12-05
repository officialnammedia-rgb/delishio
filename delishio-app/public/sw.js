const CACHE_NAME = 'delishio-app-v1';
const CORE_ASSETS = [
  '/',
  '/marketplace',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/images/delishio-logo-white.png',
  '/images/welcome-delivery.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
