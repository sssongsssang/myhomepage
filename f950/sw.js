const CACHE_NAME = 'attesa-f950-v7';
const ASSETS = [
  './',
  './index.html',
  './hero-clean.png',
  './icon-rolex-v3-192.png',
  './icon-rolex-v3-512.png',
  './manifest.webmanifest?v=7'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
