const CACHE_NAME = 'attesa-f950-v81';
const SW_VERSION = '81';   /* v81: HTML 버전 확인·버전 자산 불변 캐시 판정 기준 */
const ASSETS = [
  './',
  './index.html',
  './css/watchbox.css?v=81',
  './js/core.js?v=81',
  './js/catalog.js?v=81',
  './js/watches/f950.js?v=81',
  './js/watches/spb143.js?v=81',
  './js/watches/submariner.js?v=81',
  './js/watches/moonwatch.js?v=81',
  './js/watches/royaloak.js?v=81',
  './js/watches/carrera.js?v=81',
  './js/watches/dw5600.js?v=81',
  './js/watches/gmtpepsi.js?v=81',
  './js/watches/snowflake.js?v=81',
  './js/watches/nautilus.js?v=81',
  './js/watches/tankmust.js?v=81',
  './js/watches/markxx.js?v=81',
  './js/app.js?v=81',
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
  './thumbs/dw5600.webp',
  './spb143-body.webp',
  './spb143-bezel.webp',
  './spb143-lume-dial.webp',
  './spb143-lume-bezel.webp',
  './spb143-hand-hour.webp',
  './spb143-hand-minute.webp',
  './spb143-hand-second.webp',
  './spb143-lume-hand-hour.webp',
  './spb143-lume-hand-minute.webp',
  './spb143-lume-hand-second.webp',
  './spb143-hub.webp',
  './sub-body.webp',
  './sub-bezel.webp',
  './sub-cyclops.webp',
  './sub-hub.webp',
  './sub-hand-hour.webp',
  './sub-hand-minute.webp',
  './sub-hand-second.webp',
  './sub-lume-dial.webp',
  './sub-lume-bezel.webp',
  './sub-lume-hand-hour.webp',
  './sub-lume-hand-minute.webp',
  './sub-lume-hand-second.webp',
  './moon-body.webp',
  './moon-hand-hour.webp',
  './moon-hand-minute.webp',
  './moon-hand-second.webp',
  './moon-hand-chrono.webp',
  './moon-hand-c30.webp',
  './moon-hand-c12.webp',
  './moon-hub.webp',
  './moon-lume-dial.webp',
  './moon-lume-hand-hour.webp',
  './moon-lume-hand-minute.webp',
  './ro-body.webp',
  './ro-hand-hour.webp',
  './ro-hand-minute.webp',
  './ro-hand-second.webp',
  './ro-hub.webp',
  './ro-lume-dial.webp',
  './ro-lume-hand-hour.webp',
  './ro-lume-hand-minute.webp',
  './car-body.webp',
  './car-hand-hour.webp',
  './car-hand-minute.webp',
  './car-hand-chrono.webp',
  './car-hand-c30.webp',
  './car-hand-c12.webp',
  './car-hand-sec6.webp',
  './car-hub.webp',
  './car-lume-dial.webp',
  './car-lume-hand-hour.webp',
  './car-lume-hand-minute.webp',
  './dw5600-body.webp',
  './pepsi-body.webp',
  './pepsi-bezel.webp',
  './pepsi-hub.webp',
  './pepsi-hand-hour.webp',
  './pepsi-hand-minute.webp',
  './pepsi-hand-second.webp',
  './pepsi-hand-gmt.webp',
  './pepsi-lume-dial.webp',
  './pepsi-lume-bezel.webp',
  './pepsi-lume-hand-hour.webp',
  './pepsi-lume-hand-minute.webp',
  './pepsi-lume-hand-second.webp',
  './pepsi-lume-hand-gmt.webp',
  './snow-body.webp',
  './snow-hub.webp',
  './snow-hand-hour.webp',
  './snow-hand-minute.webp',
  './snow-hand-second.webp',
  './snow-pr-hand.webp',
  './nautilus-body.webp',
  './nautilus-hub.webp',
  './nautilus-hand-hour.webp',
  './nautilus-hand-minute.webp',
  './nautilus-hand-second.webp',
  './nautilus-lume-dial.webp',
  './nautilus-lume-hand-hour.webp',
  './nautilus-lume-hand-minute.webp',
  './tank-body.webp',
  './tank-hub.webp',
  './tank-hand-hour.webp',
  './tank-hand-minute.webp',
  './markxx-body.webp',
  './markxx-hub.webp',
  './markxx-hand-hour.webp',
  './markxx-hand-minute.webp',
  './markxx-hand-second.webp',
  './markxx-lume-dial.webp',
  './markxx-lume-hand-hour.webp',
  './markxx-lume-hand-minute.webp',
  './thumbs/pepsi.webp',
  './thumbs/snowflake.webp',
  './thumbs/nautilus.webp',
  './thumbs/tank.webp',
  './thumbs/markxx.webp',
  './manifest.webmanifest?v=81'
];

/* v66 #06: 설치/업데이트 안전화
   · 필수 셸 문서('./', './index.html')가 모두 2xx로 저장된 경우에만 skipWaiting() 허용
   · 하나라도 실패(예: 503)하면 새 캐시를 지우고 install을 거부 → 이전 정상 캐시·구버전 SW 유지
   · v72: 구조 분리된 CSS·JS 모듈도 필수 셸과 같이 검증한다(하나라도 실패하면 install 거부)
   · 선택 이미지·아이콘은 allSettled로 실패해도 계속 진행 */
const REQUIRED_SHELL = ['./', './index.html'];
const REQUIRED_MODULES = [
  './css/watchbox.css?v=81',
  './js/core.js?v=81',
  './js/catalog.js?v=81',
  './js/watches/f950.js?v=81',
  './js/watches/spb143.js?v=81',
  './js/watches/submariner.js?v=81',
  './js/watches/moonwatch.js?v=81',
  './js/watches/royaloak.js?v=81',
  './js/watches/carrera.js?v=81',
  './js/watches/dw5600.js?v=81',
  './js/watches/gmtpepsi.js?v=81',
  './js/watches/snowflake.js?v=81',
  './js/watches/nautilus.js?v=81',
  './js/watches/tankmust.js?v=81',
  './js/watches/markxx.js?v=81',
  './js/app.js?v=81'
];
/* v77 H03: 12종 실동작에 필요한 모든 본체·바늘·베젤·허브·야광 레이어 이미지(94개)를 필수 프리캐시로 승격 —
   하나라도 404/실패하면 install을 거부해 반쪽 설치를 막는다. v76: 12종 본체만(12개) */
const REQUIRED_IMAGES = [
  './hero-watch.webp',
  './spb143-body.webp',
  './spb143-bezel.webp',
  './spb143-lume-dial.webp',
  './spb143-lume-bezel.webp',
  './spb143-hand-hour.webp',
  './spb143-hand-minute.webp',
  './spb143-hand-second.webp',
  './spb143-lume-hand-hour.webp',
  './spb143-lume-hand-minute.webp',
  './spb143-lume-hand-second.webp',
  './spb143-hub.webp',
  './sub-body.webp',
  './sub-bezel.webp',
  './sub-cyclops.webp',
  './sub-hub.webp',
  './sub-hand-hour.webp',
  './sub-hand-minute.webp',
  './sub-hand-second.webp',
  './sub-lume-dial.webp',
  './sub-lume-bezel.webp',
  './sub-lume-hand-hour.webp',
  './sub-lume-hand-minute.webp',
  './sub-lume-hand-second.webp',
  './moon-body.webp',
  './moon-hand-hour.webp',
  './moon-hand-minute.webp',
  './moon-hand-second.webp',
  './moon-hand-chrono.webp',
  './moon-hand-c30.webp',
  './moon-hand-c12.webp',
  './moon-hub.webp',
  './moon-lume-dial.webp',
  './moon-lume-hand-hour.webp',
  './moon-lume-hand-minute.webp',
  './ro-body.webp',
  './ro-hand-hour.webp',
  './ro-hand-minute.webp',
  './ro-hand-second.webp',
  './ro-hub.webp',
  './ro-lume-dial.webp',
  './ro-lume-hand-hour.webp',
  './ro-lume-hand-minute.webp',
  './car-body.webp',
  './car-hand-hour.webp',
  './car-hand-minute.webp',
  './car-hand-chrono.webp',
  './car-hand-c30.webp',
  './car-hand-c12.webp',
  './car-hand-sec6.webp',
  './car-hub.webp',
  './car-lume-dial.webp',
  './car-lume-hand-hour.webp',
  './car-lume-hand-minute.webp',
  './dw5600-body.webp',
  './pepsi-body.webp',
  './pepsi-bezel.webp',
  './pepsi-hub.webp',
  './pepsi-hand-hour.webp',
  './pepsi-hand-minute.webp',
  './pepsi-hand-second.webp',
  './pepsi-hand-gmt.webp',
  './pepsi-lume-dial.webp',
  './pepsi-lume-bezel.webp',
  './pepsi-lume-hand-hour.webp',
  './pepsi-lume-hand-minute.webp',
  './pepsi-lume-hand-second.webp',
  './pepsi-lume-hand-gmt.webp',
  './snow-body.webp',
  './snow-hub.webp',
  './snow-hand-hour.webp',
  './snow-hand-minute.webp',
  './snow-hand-second.webp',
  './snow-pr-hand.webp',
  './nautilus-body.webp',
  './nautilus-hub.webp',
  './nautilus-hand-hour.webp',
  './nautilus-hand-minute.webp',
  './nautilus-hand-second.webp',
  './nautilus-lume-dial.webp',
  './nautilus-lume-hand-hour.webp',
  './nautilus-lume-hand-minute.webp',
  './tank-body.webp',
  './tank-hub.webp',
  './tank-hand-hour.webp',
  './tank-hand-minute.webp',
  './markxx-body.webp',
  './markxx-hub.webp',
  './markxx-hand-hour.webp',
  './markxx-hand-minute.webp',
  './markxx-hand-second.webp',
  './markxx-lume-dial.webp',
  './markxx-lume-hand-hour.webp',
  './markxx-lume-hand-minute.webp',
];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const required = REQUIRED_SHELL.concat(REQUIRED_MODULES, REQUIRED_IMAGES);
    /* v80 L78-04: 모듈 목록 안의 CSS(.css)는 'css'로 구분해 실패 종류를 정확히 기록한다 */
    const kindOf = (i) => i < REQUIRED_SHELL.length ? 'shell' : (i < REQUIRED_SHELL.length + REQUIRED_MODULES.length ? (/\.css(?:\?|$)/i.test(required[i]) ? 'css' : 'js') : 'image');
    /* v77 L04: 어떤 필수 자산이 실패했는지 URL과 종류(shell/js/css/image)를 그대로 기록한다 */
    let failed = null;
    const results = await Promise.allSettled(
      required.map((u) => cache.add(new Request(u, { cache: 'reload' })))
    );
    for (let i = 0; i < results.length; i++) {
      if (results[i].status !== 'fulfilled') { failed = { url: required[i], kind: kindOf(i) }; break; }
    }
    if (!failed) {
      for (let i = 0; i < required.length; i++) {
        const u = required[i];
        try {
          const res = await cache.match(u);
          if (!res || !res.ok || res.status < 200 || res.status >= 300) { failed = { url: u, kind: kindOf(i) }; break; }
          /* v81 M80-05: 필수 이미지는 content-type 이 image/* 여야 한다 — 200 이어도 HTML 오류 페이지가 이미지로 통과하지 않게 거부 */
          if (kindOf(i) === 'image') {
            const ct = (res.headers.get('content-type') || '').trim();
            if (!/^image\//i.test(ct)) { failed = { url: u, kind: 'image' }; break; }
          }
        } catch (err) { failed = { url: u, kind: kindOf(i) }; break; }
      }
    }
    if (failed) {
      /* 필수 자산 실패 → 이번에 연 캐시만 정리하고 install 거부(구버전 캐시·활성 SW 보존) */
      try { await caches.delete(CACHE_NAME); } catch (err) {}
      throw new Error('install-rejected: required ' + failed.kind + ' failed: ' + failed.url);
    }
    /* 선택 에셋은 개별 캐싱(allSettled) — 일부 누락·실패해도 설치 진행 */
    const optional = ASSETS.filter((u) => required.indexOf(u) === -1);
    await Promise.allSettled(optional.map((u) => cache.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      /* v53: 같은 origin 의 다른 앱(chinese/·french/·osaka/ 등) 캐시는 건드리지 않는다 — 이 앱 접두사만 정리 */
      Promise.all(keys.filter((k) => k.startsWith('attesa-f950-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

/* v31: 하이브리드 전략 — 배포 직후 한 번에 최신 화면 + 시계 깜빡임 0
   - HTML / 내비게이션(req.mode === 'navigate' 또는 index.html): Network-First
     · 네트워크에서 항상 최신 HTML을 받아 즉시 표시(+캐시 갱신), 오프라인/실패 시에만 캐시 폴백
     · v30에서 Cache-First라 새 버전이 두 번째 방문에야 보이던 문제 해결
   - 정적 이미지·아이콘·썸네일(*.webp, *.png, *.svg): Cache-First + 백그라운드 갱신(SWR)
     · 캐시가 있으면 즉시 그대로 응답 → 첫 페인트 때 재도착·재페인팅으로 인한 깜빡임 0
   - v55 (#27): 서버 5xx 응답·응답 지연(타임아웃)에도 저장된 정상 캐시로 폴백한다.
     비정상(5xx) 응답은 정상본으로 캐시에 덮어쓰지 않는다. */
const NET_TIMEOUT_MS = 6000;
function fetchWithTimeout(input, init) {
  return new Promise((resolve, reject) => {
    let done = false;
    let ctrl = null;
    try { ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null; } catch (err) { ctrl = null; }
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      try { if (ctrl) ctrl.abort(); } catch (err) {}
      reject(new Error('sw-timeout'));
    }, NET_TIMEOUT_MS);
    const opts = Object.assign({}, init || {});
    if (ctrl) opts.signal = ctrl.signal;
    fetch(input, opts).then((res) => {
      if (done) return;
      done = true; clearTimeout(timer); resolve(res);
    }, (err) => {
      if (done) return;
      done = true; clearTimeout(timer); reject(err);
    });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const isHtml = req.mode === 'navigate' || /\/f950\/(index\.html)?$/.test(path);

  if (isHtml) {
    /* Network-First: HTML은 항상 네트워크 우선 — 실패(오프라인)·5xx·타임아웃이면 저장된 정상본(캐시) 폴백
       v81 H80-01: 네트워크 HTML 이 현재 SW_VERSION(?v=81)을 담고 있을 때만 ./index.html 캐시를 갱신한다.
       다른 버전 HTML 은 화면에만 응답하고 캐시는 건드리지 않아 구·신 버전 자산 혼합을 막는다 */
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match('./index.html');
      try {
        const res = await fetchWithTimeout(req, { cache: 'no-store' });
        if (res && res.ok && res.status < 500 && res.type === 'basic') {
          let sameVersion = false;
          try {
            const body = await res.clone().text();
            sameVersion = body.indexOf('?v=' + SW_VERSION) !== -1;
          } catch (err) { sameVersion = false; }
          if (sameVersion) cache.put('./index.html', res.clone()).catch(() => {});
          return res;
        }
        if (cached) return cached;      /* 5xx 등 비정상 응답 → 직전 정상본 */
        return res;
      } catch (err) {
        if (cached) return cached;
        return Response.error();
      }
    })());
    return;
  }

  /* 정적 에셋(이미지·아이콘·매니페스트 등): Cache-First + Stale-While-Revalidate */
  e.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    /* v77 H04: JS/CSS는 버전(?v=)이 일치하는 캐시만 허용 — ignoreSearch로 이전 버전 자산이 섞이는 것을 막는다.
       이미지·아이콘 등 정적 에셋만 쿼리를 무시한 폴백 허용
       v81 H80-02: ?v= 쿼리가 붙은 JS/CSS 캐시는 불변(immutable) — 캐시 히트 시 백그라운드로 다시 받아 덮어쓰지 않고
       캐시된 버전을 그대로 반환한다(네트워크 미스 시에만 받아 저장) */
    const isCode = /\.(?:js|css)$/i.test(path);
    const isVersionedCode = isCode && /[?&]v=/.test(url.search);
    let cached = await cache.match(req, { ignoreSearch: false });
    if (!cached && !isCode) cached = await cache.match(req, { ignoreSearch: true });
    if (cached && isVersionedCode) return cached;

    const network = fetchWithTimeout(req).then((res) => {
      if (res && res.ok && res.status < 500 && res.type === 'basic') {
        cache.put(req, res.clone()).catch(() => {});
        return res;
      }
      if (res && res.status >= 500) return null;   /* 5xx → 정상 캐시로 폴백, 캐시 오염 금지 */
      return res;
    }).catch(() => null);

    if (cached) {
      e.waitUntil(network);
      return cached;
    }
    const fresh = await network;
    if (fresh) return fresh;
    return Response.error();
  })());
});
