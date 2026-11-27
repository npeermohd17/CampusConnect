/* CampusConnect — Service Worker: caches all app assets for full offline use. */
const CACHE = 'campusconnect-v2';
const ASSETS = [
  '/',
  '/index.html',
  '/style.css?v=14',
  '/script.js?v=14',
  '/data.js?v=14',
  '/icons.js?v=14',
  '/manifest.json',
  '/assets/hero.webp',
  '/assets/hero-960.webp',
  '/assets/logo-192.png',
  '/assets/logo-192.webp',
  '/assets/map.webp',
  '/RYMEC-CampusConnect-Map.png',
  '/RYMEC-Home-Hero.png',
  '/RYMEC-Logo.png',
];

/* Pre-cache everything on install */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* Remove old caches on activate */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* Serve from cache first, fall back to network */
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request)
      .then(r => r || fetch(e.request))
  );
});
