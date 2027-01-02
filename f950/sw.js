const CACHE_NAME = 'attesa-f950-v112';
const SW_VERSION = '112';   /* v81: HTML 버전 확인·버전 자산 불변 캐시 판정 기준 */
const ASSETS = [
  './',
  './index.html',
  './css/watchbox.css?v=112',
  './js/core.js?v=112',
  './js/catalog.js?v=112',
  './js/watches/f950.js?v=112',
  './js/watches/spb143.js?v=112',
  './js/watches/submariner.js?v=112',
  './js/watches/moonwatch.js?v=112',
  './js/watches/royaloak.js?v=112',
  './js/watches/carrera.js?v=112',
  './js/watches/dw5600.js?v=112',
  './js/watches/gmtpepsi.js?v=112',
  './js/watches/snowflake.js?v=112',
  './js/watches/nautilus.js?v=112',
  './js/watches/tankmust.js?v=112',
  './js/watches/markxx.js?v=112',
  './js/watches/navitimer.js?v=112',
  './js/watches/bb58.js?v=112',
  './js/watches/smp300.js?v=112',
  './js/watches/overseas.js?v=112',
  './js/watches/reverso.js?v=112',
  './js/watches/longines.js?v=112',
  './js/app.js?v=112',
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
  './nav-body.webp',
  './nav-bezel.webp',
  './nav-lume-dial.webp',
  './nav-hand-hour.webp',
  './nav-hand-minute.webp',
  './nav-hand-chrono.webp',
  './nav-hand-c30.webp',
  './nav-hand-c12.webp',
  './nav-hand-sec6.webp',
  './nav-lume-hand-hour.webp',
  './nav-lume-hand-minute.webp',
  './nav-hub.webp',
  './bb-body.webp',
  './bb-bezel.webp',
  './bb-lume-dial.webp',
  './bb-lume-bezel.webp',
  './bb-hand-hour.webp',
  './bb-hand-minute.webp',
  './bb-hand-second.webp',
  './bb-lume-hand-hour.webp',
  './bb-lume-hand-minute.webp',
  './bb-lume-hand-second.webp',
  './bb-hub.webp',
  './thumbs/pepsi.webp',
  './thumbs/snowflake.webp',
  './thumbs/nautilus.webp',
  './thumbs/tank.webp',
  './thumbs/markxx.webp',
  './thumbs/navi.webp',
  './thumbs/bb58.webp',
  './thumbs/smp300.webp',
  './thumbs/overseas.webp',
  './thumbs/reverso.webp',
  './thumbs/zulu.webp',
  './rev-body.webp',
  './rev-back.webp',
  './rev-hand-hour.webp',
  './rev-hand-minute.webp',
  './rev-hand-second.webp',
  './rev-hub.webp',
  './rev-subhub.webp',
  './ovs-body.webp',
  './ovs-lume-dial.webp',
  './ovs-hand-hour.webp',
  './ovs-hand-minute.webp',
  './ovs-hand-second.webp',
  './ovs-lume-hand-hour.webp',
  './ovs-lume-hand-minute.webp',
  './ovs-hub.webp',
  './smp-body.webp',
  './smp-bezel.webp',
  './smp-lume-dial.webp',
  './smp-lume-bezel.webp',
  './smp-hand-hour.webp',
  './smp-hand-minute.webp',
  './smp-hand-second.webp',
  './smp-lume-hand-hour.webp',
  './smp-lume-hand-minute.webp',
  './smp-lume-hand-second.webp',
  './smp-hub.webp',
  './manifest.webmanifest?v=112'
];

/* v66 #06: 설치/업데이트 안전화
   · 필수 셸 문서('./', './index.html')가 모두 2xx로 저장된 경우에만 skipWaiting() 허용
   · 하나라도 실패(예: 503)하면 새 캐시를 지우고 install을 거부 → 이전 정상 캐시·구버전 SW 유지
   · v72: 구조 분리된 CSS·JS 모듈도 필수 셸과 같이 검증한다(하나라도 실패하면 install 거부)
   · 선택 이미지·아이콘은 allSettled로 실패해도 계속 진행 */
const REQUIRED_SHELL = ['./', './index.html'];
const REQUIRED_MODULES = [
  './css/watchbox.css?v=112',
  './js/core.js?v=112',
  './js/catalog.js?v=112',
  './js/watches/f950.js?v=112',
  './js/watches/spb143.js?v=112',
  './js/watches/submariner.js?v=112',
  './js/watches/moonwatch.js?v=112',
  './js/watches/royaloak.js?v=112',
  './js/watches/carrera.js?v=112',
  './js/watches/dw5600.js?v=112',
  './js/watches/gmtpepsi.js?v=112',
  './js/watches/snowflake.js?v=112',
  './js/watches/nautilus.js?v=112',
  './js/watches/tankmust.js?v=112',
  './js/watches/markxx.js?v=112',
  './js/watches/navitimer.js?v=112',
  './js/watches/bb58.js?v=112',
  './js/app.js?v=112'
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
  './nav-body.webp',
  './nav-bezel.webp',
  './nav-lume-dial.webp',
  './nav-hand-hour.webp',
  './nav-hand-minute.webp',
  './nav-hand-chrono.webp',
  './nav-hand-c30.webp',
  './nav-hand-c12.webp',
  './nav-hand-sec6.webp',
  './nav-lume-hand-hour.webp',
  './nav-lume-hand-minute.webp',
  './nav-hub.webp',
  './bb-body.webp',
  './bb-bezel.webp',
  './bb-lume-dial.webp',
  './bb-lume-bezel.webp',
  './bb-hand-hour.webp',
  './bb-hand-minute.webp',
  './bb-hand-second.webp',
  './bb-lume-hand-hour.webp',
  './bb-lume-hand-minute.webp',
  './bb-lume-hand-second.webp',
  './bb-hub.webp',
  './smp-body.webp',
  './smp-bezel.webp',
  './smp-lume-dial.webp',
  './smp-lume-bezel.webp',
  './smp-hand-hour.webp',
  './smp-hand-minute.webp',
  './smp-hand-second.webp',
  './smp-lume-hand-hour.webp',
  './smp-lume-hand-minute.webp',
  './smp-lume-hand-second.webp',
  './smp-hub.webp',
  './ovs-body.webp',
  './ovs-lume-dial.webp',
  './ovs-hand-hour.webp',
  './ovs-hand-minute.webp',
  './ovs-hand-second.webp',
  './ovs-lume-hand-hour.webp',
  './ovs-lume-hand-minute.webp',
  './ovs-hub.webp',
  './rev-body.webp',
  './rev-back.webp',
  './rev-hand-hour.webp',
  './rev-hand-minute.webp',
  './rev-hand-second.webp',
  './rev-hub.webp',
  './rev-subhub.webp',
  './lng-body.webp',
  './lng-bezel.webp',
  './lng-lume-dial.webp',
  './lng-lume-bezel.webp',
  './lng-hand-hour.webp',
  './lng-hand-minute.webp',
  './lng-hand-second.webp',
  './lng-hand-gmt.webp',
  './lng-lume-hand-hour.webp',
  './lng-lume-hand-minute.webp',
  './lng-lume-hand-second.webp',
  './lng-lume-hand-gmt.webp',
  './lng-hub.webp',
];
/* v83 H82-02 · M82-02 · M82-03: 자산 응답 진위 검증 공통 헬퍼 — install 검증과 런타임 fetch 백그라운드 캐시 갱신 양쪽에 동일 적용.
   · HTTP 200~299 & type === 'basic'
   · 이미지(.webp/.png/.jpg/.jpeg/.svg): content-type 이 image/* 이고 + 바이너리 매직 바이트가 맞아야 한다(손상 파일·가짜 헤더 차단)
     - .webp = RIFF....WEBP / .png = 89 50 4E 47 / .jpg·.jpeg = FF D8 FF / .svg = UTF-8 텍스트 안에 <svg
   · JS/CSS: 올바른 content-type (javascript|ecmascript / text/css) */
function assetExt(path) {
  const clean = String(path || '').split('#')[0].split('?')[0].toLowerCase();
  const m = /\.([a-z0-9]+)$/.exec(clean);
  return m ? m[1] : '';
}
function bytesAt(buf, sig, at) {
  if (!buf || buf.length < at + sig.length) return false;
  for (let i = 0; i < sig.length; i++) { if (buf[at + i] !== sig[i]) return false; }
  return true;
}
async function isValidAssetResponse(res, path) {
  if (!res) return false;
  if (!res.ok || res.status < 200 || res.status >= 300) return false;
  if (res.type !== 'basic') return false;
  const ext = assetExt(path);
  const ct = (res.headers.get('content-type') || '').trim();
  if (ext === 'js') return /(javascript|ecmascript)/i.test(ct);
  if (ext === 'css') return /text\/css/i.test(ct);
  if (ext === 'webp' || ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'svg') {
    if (!/^image\//i.test(ct)) return false;
    try {
      const buf = new Uint8Array(await res.clone().arrayBuffer());
      if (ext === 'webp') return bytesAt(buf, [0x52, 0x49, 0x46, 0x46], 0) && bytesAt(buf, [0x57, 0x45, 0x42, 0x50], 8);
      if (ext === 'png') return bytesAt(buf, [0x89, 0x50, 0x4E, 0x47], 0);
      if (ext === 'jpg' || ext === 'jpeg') return bytesAt(buf, [0xFF, 0xD8, 0xFF], 0);
      if (ext === 'svg') {
        let txt = '';
        try { txt = new TextDecoder('utf-8').decode(buf); } catch (err) { txt = ''; }
        return txt.toLowerCase().indexOf('<svg') !== -1;
      }
    } catch (err) { return false; }
  }
  return true;
}
/* v83 H82-03: 현재 캐시에 없을 때 activate 가 남겨 둔 직전 버전 캐시에서 같은 URL(같은 ?v=)만 찾는다 —
   버전이 다른 자산이 섞이지 않으면서 열려 있던 구버전 탭의 자산 요청이 오프라인에서도 이어진다 */
async function matchPrevVersionCache(req) {
  try {
    const keys = await caches.keys();
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k === CACHE_NAME || k.indexOf('attesa-f950-') !== 0) continue;
      const oldCache = await caches.open(k);
      const hit = await oldCache.match(req, { ignoreSearch: false });
      if (hit) return hit;
    }
  } catch (err) {}
  return undefined;
}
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
          /* v81 M80-05 · v83 M82-02/M82-03: 필수 자산 전부 공통 진위 검증 — content-type + 이미지 매직 바이트 + JS/CSS MIME */
          if (!(await isValidAssetResponse(res, u))) { failed = { url: u, kind: kindOf(i) }; break; }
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
    caches.keys().then((keys) => {
      /* v53: 같은 origin 의 다른 앱(chinese/·french/·osaka/ 등) 캐시는 건드리지 않는다 — 이 앱 접두사만 정리
         v83 H82-03: 전부 지우지 않고 현재 캐시(attesa-f950-v83) + 직전 버전 캐시 1개(숫자 내림차순 상위 2개)만 남긴다 —
         이미 열려 있던 구버전 탭이 오프라인으로 전환돼도 자기 버전(?v=) 자산을 남은 캐시에서 계속 받는다 */
      const mine = keys.filter((k) => k.startsWith('attesa-f950-'));
      const verOf = (k) => { const m = /^attesa-f950-v(\d+)$/.exec(k); return m ? parseInt(m[1], 10) : -1; };
      const ranked = mine.slice().sort((a, b) => verOf(b) - verOf(a));
      const keep = new Set([CACHE_NAME]);
      for (let i = 0; i < ranked.length && keep.size < 2; i++) { if (!keep.has(ranked[i])) keep.add(ranked[i]); }
      return Promise.all(mine.filter((k) => !keep.has(k)).map((k) => caches.delete(k)));
    }).then(() => self.clients.claim())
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
       v81 H80-01: 네트워크 HTML 이 현재 SW_VERSION(?v=112)을 담고 있을 때만 ./index.html 캐시를 갱신한다.
       다른 버전 HTML 은 화면에만 응답하고 캐시는 건드리지 않아 구·신 버전 자산 혼합을 막는다 */
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match('./index.html');
      try {
        const res = await fetchWithTimeout(req, { cache: 'no-store' });
        if (res && res.ok && res.status < 500 && res.type === 'basic') {
          let sameVersion = false;
          try {
            /* v83 H82-01: HTML content-type 이 text/html 일 때만 + ?v=112 과 ?v=1120 을 구분하는 정확한 정규식 판정
               (단순 indexOf('?v=112') 는 ?v=1120 도 통과시켰다) */
            const pageType = (res.headers.get('content-type') || '').toLowerCase();
            if (pageType.indexOf('text/html') !== -1) {
              const body = await res.clone().text();
              sameVersion = new RegExp('[?&]v=' + SW_VERSION + '(?![0-9])').test(body);
            }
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
    /* v83 H82-03: 현재 캐시에 없으면 직전 버전 캐시 1개에서 같은 URL(같은 ?v=)만 폴백 */
    if (!cached && isCode) cached = await matchPrevVersionCache(req);
    if (cached && isVersionedCode) return cached;

    const network = fetchWithTimeout(req).then(async (res) => {
      if (res && res.ok && res.status < 500 && res.type === 'basic') {
        /* v83 H82-02 · M82-03: 런타임 백그라운드 캐시 갱신도 install 과 같은 isValidAssetResponse 검증을 통과한 응답만 저장 */
        let good = false;
        try { good = await isValidAssetResponse(res, path); } catch (err) { good = false; }
        if (good) cache.put(req, res.clone()).catch(() => {});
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
