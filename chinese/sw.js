/* 중국어 리포트 — 오프라인에서도 어제까지의 리포트를 보여 준다 */
const CACHE = 'chinese-v10';
const SHELL = ['./', './index.html', './manifest.webmanifest', './voice.js',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './data/index.json', './audio/map.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isData = url.pathname.indexOf('/data/') >= 0 || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');

  if (isData) {
    /* 데이터는 항상 새것 우선, 실패하면 캐시 */
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
