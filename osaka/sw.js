const CACHE_NAME = 'osaka-trip-v10';
const ASSETS = [
  './',
  './index.html',
  './icon-192.png',
  './icon-512.png',
  './icon-1024.png',
  './manifest.webmanifest?v=2'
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
  // 배경음악(bgm.mp3 · bgm2~4.mp3)과 Range 요청은 서비스워커가 가로막지 않고 브라우저에 그대로 맡긴다.
  // (캐시된 200 응답을 Range 요청에 돌려주면 재생·탐색이 깨질 수 있음)
  const url = new URL(e.request.url);
  if (/\.mp3$/i.test(url.pathname) || e.request.headers.has('range')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
