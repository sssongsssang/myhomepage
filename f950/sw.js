const CACHE_NAME = 'attesa-f950-v25';
const ASSETS = [
  './',
  './index.html',
  './carbon-twill.webp',
  './hero-watch.webp',
  './hero-clean.webp',
  './hero-clean.png',
  './splash-watchbox-512.png',
  './splash-watchbox-1024.png',
  './icon-rolex-v7-192.png',
  './icon-rolex-v7-512.png',
  './icon-rolex-v7-1024.png',
  './thumbs/f950.webp',
  './thumbs/seiko.webp',
  './thumbs/sub.webp',
  './thumbs/moon.webp',
  './thumbs/royal.webp',
  './thumbs/carrera.webp',
  './manifest.webmanifest?v=25'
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
