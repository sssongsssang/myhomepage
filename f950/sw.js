const CACHE_NAME = 'attesa-f950-v30';
const ASSETS = [
  './',
  './index.html',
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
  './manifest.webmanifest?v=30'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

/* v29: 정적 에셋 Cache-First + 백그라운드 갱신(Stale-While-Revalidate)
   - 캐시가 있으면 즉시 그대로 응답(첫 페인트 때 재도착·재페인팅으로 인한 깜빡임 제거)
   - 동시에 네트워크에서 새 사본을 받아 다음 방문용으로 조용히 갱신
   - 캐시에 없는 첫 요청만 네트워크를 기다리고, 내비게이션 실패 시 캐시된 index.html로 폴백 */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const isNav = req.mode === 'navigate';
    let cached = await cache.match(req, { ignoreSearch: true });
    if (!cached && isNav) cached = await cache.match('./index.html');

    const network = fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        cache.put(isNav ? './index.html' : req, res.clone()).catch(() => {});
      }
      return res;
    }).catch(() => null);

    if (cached) {
      e.waitUntil(network);
      return cached;
    }
    const fresh = await network;
    if (fresh) return fresh;
    return (await cache.match('./index.html')) || Response.error();
  })());
});
