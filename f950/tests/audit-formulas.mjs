#!/usr/bin/env node
/* Watch Box — Node.js 독립 수식·규칙 감사 (브라우저 없음 · f950/tests/audit-formulas.mjs)
 *
 *   node f950/tests/audit-formulas.mjs [--json <report.json>]
 *
 * 원칙 (GPT v103 제3자 감사 제안서 §6·§7·§9·§10·§11):
 *   · 테스트에 정상 수식을 복사해 두고 그 사본을 검사하지 않는다.
 *     실제 앱 코드(f950/js/watches/*.js · f950/js/watches/f950.js · f950/js/core.js)를
 *     Node vm 샌드박스에서 그대로 실행해 SVG 에 찍힌 rotate() 결과를 읽어 검증한다.
 *   · 수식 오라클(정상 물리값)은 테스트 쪽에 독립적으로 둔다: 초침 6°/s, 분침 0.1°/s,
 *     시침 1/120°/s, GMT 24h 침 1/240°/s, 초당 n스텝은 6/n° · floor(초*n).
 *   · Gate 27 수식 불변조건 · Gate 28 dateDanger 규칙 완전성 · Gate 29 제조사 복붙 오류 ·
 *     Gate 30 다국어(ko/en/ja) 키 완전성 · Gate 31 매뉴얼 수치 회귀 방지(v105) ·
 *     Gate 32 중복 DOM id·중복 블록 전수 0(v106 — ADJUST 15종·CARE 15종·url(#…) 참조).
 *     Gate 33 홈 브랜드 실물 썸네일·헤더 LIVE 카운트 동적 일치(v107 — 실동작 13개 브랜드 thumb 파일, 'N LIVE' 하드코딩 0).
 *     Gate 34 GPT @Browser 검수 5건 전수(v110 — SPB143 단방향 날짜 · DW ALM B 길게 라벨 · 모델 전환 토스트 초기화 · 17종 스펙 라벨/값 정합 · BB58·SMP300·Navitimer careMeta 누락 0 · 홈 썸네일 파일/프리캐시).
 *     Gate 35 홈 브랜드 썸네일 17종 전수 재제작·버전 v111(v111 — 320×320 RGBA WebP alpha 플래그·17종 파일/프리캐시·v111 버전 표기 일치).
 *   · PASS/FAIL/SKIP/BLOCKED/UNVERIFIED 를 분리 집계하며 SKIP 을 PASS 로 합산하지 않는다.
 *   · 하나라도 FAIL 이면 exit code 1.
 */
process.env.TZ = process.env.TZ || 'Asia/Seoul';

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const F950_DIR = path.resolve(HERE, '..');
const JS_DIR = path.join(F950_DIR, 'js');
const WATCH_DIR = path.join(JS_DIR, 'watches');

const RealDate = Date;

/* ───────────────────────── 결과 기록 ───────────────────────── */
const results = [];
const counts = { PASS: 0, FAIL: 0, SKIP: 0, BLOCKED: 0, UNVERIFIED: 0 };

function record(gate, id, status, detail = '') {
  counts[status] = (counts[status] || 0) + 1;
  results.push({ gate, id, status, detail });
  const tag = `[${status}]`;
  if (status === 'PASS') process.stdout.write(`${tag} ${gate} ${id}${detail ? ' — ' + detail : ''}\n`);
  else process.stdout.write(`${tag} ${gate} ${id} — ${detail}\n`);
}
function check(gate, id, cond, detail = '') {
  record(gate, id, cond ? 'PASS' : 'FAIL', detail);
  return !!cond;
}
const fmt = (n, d = 3) => (typeof n === 'number' && Number.isFinite(n) ? n.toFixed(d) : String(n));
const wrap360 = (x) => ((x % 360) + 360) % 360;
/* 두 정규화 각도 사이의 부호 있는 최소 회전량 (-180, 180] */
function signedDelta(prev, cur) {
  let d = ((cur - prev) % 360 + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

/* ───────────────────────── 최소 DOM 스텁 ───────────────────────── */
function makeEl(id) {
  const attrs = {};
  const classes = new Set();
  return {
    id, style: {}, dataset: {}, textContent: '', innerHTML: '', hidden: false, disabled: false, value: '',
    scrollTop: 0, scrollLeft: 0, offsetWidth: 100, offsetHeight: 100, clientWidth: 100, clientHeight: 100,
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] !== undefined ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    hasAttribute(k) { return attrs[k] !== undefined; },
    classList: {
      add(...c) { c.forEach((x) => classes.add(x)); },
      remove(...c) { c.forEach((x) => classes.delete(x)); },
      toggle(c, f) { if (f === undefined) { classes.has(c) ? classes.delete(c) : classes.add(c); } else if (f) classes.add(c); else classes.delete(c); },
      contains(c) { return classes.has(c); },
    },
    addEventListener() {}, removeEventListener() {},
    querySelector() { return makeEl(id + ' q'); },
    querySelectorAll() { return []; },
    appendChild() {}, insertBefore() {}, removeChild() {}, remove() {},
    closest() { return null; },
    getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100 }; },
    focus() {}, blur() {}, click() {}, setPointerCapture() {}, releasePointerCapture() {},
  };
}

const CORE_ELEMENT_VARS = [
  'hotA', 'hotCrown', 'hotB', 'hwGlowA', 'hwGlowCrown', 'hwGlowB', 'crownStem', 'hdrDot', 'hdrLiveTime',
  'digHM', 'digZone', 'localSummary', 'almSummary', 'dstSummary', 'modeBadge', 'crownStatePill',
  'demoTitle', 'demoStepPill', 'lnStep', 'lnTitle', 'lnBody', 'playPauseBtn',
];

function createSandbox(watchId, extra = {}) {
  const els = new Map();
  const getEl = (id) => { if (!els.has(id)) els.set(id, makeEl(id)); return els.get(id); };
  const document = {
    getElementById: (id) => getEl(id),
    querySelector: (sel) => getEl('sel:' + sel),
    querySelectorAll: () => [],
    addEventListener() {}, removeEventListener() {},
    body: makeEl('body'), documentElement: makeEl('html'), hidden: false,
    createElement: (tag) => makeEl('new:' + tag),
  };
  let fakeNow = new RealDate(2027, 0, 2, 10, 8, 10, 62).getTime();
  class FakeDate extends RealDate {
    constructor(...a) { if (a.length === 0) super(fakeNow); else super(...a); }
    static now() { return fakeNow; }
  }
  FakeDate.parse = RealDate.parse;
  FakeDate.UTC = RealDate.UTC;
  const sb = {
    console, Math, JSON, Object, Array, String, Number, Boolean, Error, Date: FakeDate, document,
    navigator: { vibrate() {}, userAgent: 'node-formula-audit' },
    localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    performance: { now: () => fakeNow },
    lang: 'ko', activeWatchId: watchId, soundOn: false, lumeOn: false, interactMode: 'auto',
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    alert() {}, confirm() { return false; }, scrollTo() {}, open() {},
    __setNow: (ms) => { fakeNow = ms; }, __getNow: () => fakeNow,
    __els: els, __getEl: getEl,
    /* core.js 공통 헬퍼 스텁(수식 계산 경로 밖의 UI 보조만 대체) */
    pad2: (n) => String(n).padStart(2, '0'), demoCaption: { textContent: '' },
    bindHotspot() {}, syncHwTagLit() {}, setLeftNote() {}, setDemoPillText() {},
    adjustRuleFor() { return null; }, adjustDemoAllowed() { return true; }, runAdjustHotspot() {},
    dateChangeGuard() { return true; }, wbConfirm() {}, wbConfirmCancelPending() {}, toast() {}, hapticTap() {},
    I18N: { ko: {}, en: {}, ja: {} }, t: (k) => k, T: (k) => k,
    tFeat: (k) => k, tFeatX: (k) => k, fillHomeTokens: (s) => s, stepLabel: () => '', stepStatus: () => '',
    clockIsVisible: () => true, applyWatchUI() {}, switchTab() {}, setActiveWatch() {}, openSheet() {}, closeSheet() {}, setPlayIcon() {}, syncSpeedCycleUI() {}, setInteractMode() {}, enterManual() {}, leaveManual() {}, manualLeave() {}, setManualUI() {}, updateDcButtons() {},
    renderFeatGrid() {}, showToast() {}, soundOn: false,
    F950_ADJUST_RULES: { leapStepDeg: 6, swapModes: ['TME', 'LLI'], almToggleCrown: 2, setEntryLongA: true },
    handsFrozen: false, clockPausedHidden: false, hdrBadge: makeEl('hdrBadge'),
    activeCat: 'sat', activeDemoId: null, demoIndex: -1, demoPaused: false, demoSteps: [], activeCatIdx: 0,
  };
  for (const n of CORE_ELEMENT_VARS) sb[n] = getEl(n);
  Object.assign(sb, extra);
  sb.window = sb;
  sb.globalThis = sb;
  return sb;
}

function parseRotate(attr) {
  if (!attr) return null;
  const m = /rotate\(\s*(-?[0-9.]+)/.exec(attr);
  return m ? parseFloat(m[1]) : null;
}

/* ───────────────────────── 시계 프로파일 (15종) ─────────────────────────
 *  second.mode:
 *    stepped    — 초당 hz 스텝 × 6/hz° (기계식 스텝 상한 6/hz° 검사)
 *    continuous — 매끄러운 연속 이동(평균 6°/s 만 검사; mechanicalHz 가 있으면 상한 6*dt 검사)
 *    none       — 초침 없음(tankmust) → SKIP
 *    digital    — 디지털 LCD(dw5600) → SKIP
 */
const WATCH_SPECS = [
  { wid: 'f950', label: 'Citizen Attesa F950', file: 'watches/f950.js', driver: 'f950', mode: 'TIME',
    el: { sec: 'mainSecHand', min: 'mainMinHand', hr: 'mainHourHand' },
    second: { mode: 'stepped', hz: 1, note: '쿼츠/GPS 1Hz 1초 스텝 6°' } },
  { wid: 'seiko', label: 'Seiko SPB143', file: 'watches/spb143.js', obj: 'SPB',
    el: { sec: 'spbSecHand', min: 'spbMinHand', hr: 'spbHourHand' },
    second: { mode: 'stepped', hz: 6, note: '6R35 21,600vph 6Hz × 1°' } },
  { wid: 'sub', label: 'Submariner 126610LN', file: 'watches/submariner.js', obj: 'SUB',
    el: { sec: 'subSecHand', min: 'subMinHand', hr: 'subHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 3235 8Hz × 0.75°' } },
  { wid: 'moon', label: 'Speedmaster Moonwatch', file: 'watches/moonwatch.js', obj: 'MOON',
    el: { sec: 'moonSecHand', min: 'moonMinHand', hr: 'moonHourHand', chrono: 'moonChronoHand' },
    second: { mode: 'continuous', hz: 6, mechanicalHz: 6, note: '서브 초침(9시) 글라이드 6°/s · 3861 6Hz 상한 1°' },
    chrono: { el: 'moonChronoHand', after3s: 18.0 } },
  { wid: 'royal', label: 'Royal Oak 15510ST', file: 'watches/royaloak.js', obj: 'RO',
    el: { sec: 'roSecHand', min: 'roMinHand', hr: 'roHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 4302 8Hz × 0.75°' } },
  { wid: 'carrera', label: 'Carrera CBS2210', file: 'watches/carrera.js', obj: 'CAR',
    el: { sec: 'carSec6Hand', min: 'carMinHand', hr: 'carHourHand', chrono: 'carChronoHand' },
    second: { mode: 'continuous', hz: 8, mechanicalHz: 8, note: '서브 초침(6시) 글라이드 6°/s · TH20-00 8Hz 상한 0.75°' },
    chrono: { el: 'carChronoHand', after3s: 18.0 } },
  { wid: 'pepsi', label: 'GMT-Master II 126710BLRO', file: 'watches/gmtpepsi.js', obj: 'PEPSI',
    el: { sec: 'pepsiSecHand', min: 'pepsiMinHand', hr: 'pepsiHourHand', gmt: 'pepsiGmtHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 3285 8Hz × 0.75°' }, gmt: true },
  { wid: 'snowflake', label: 'Grand Seiko Snowflake SBGA211', file: 'watches/snowflake.js', obj: 'SNOW',
    el: { sec: 'snowSecHand', min: 'snowMinHand', hr: 'snowHourHand' },
    second: { mode: 'continuous', hz: null, exemptMaxStep: true, note: '9R65 Spring Drive 연속 글라이드(기계식 스텝 상한 예외)' } },
  { wid: 'nautilus', label: 'Nautilus 5711/1A-010', file: 'watches/nautilus.js', obj: 'NAUT',
    el: { sec: 'nautSecHand', min: 'nautMinHand', hr: 'nautHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 26-330 S C 8Hz × 0.75°' } },
  { wid: 'tankmust', label: 'Tank Must Large WSTA0041', file: 'watches/tankmust.js', obj: 'TANK',
    el: { sec: null, min: 'tankMinHand', hr: 'tankHourHand' },
    second: { mode: 'none', hz: null, note: '초침 없음(시침·분침 2침)' }, minStep: 'minute' },
  { wid: 'markxx', label: 'Pilot’s Watch Mark XX IW328201', file: 'watches/markxx.js', obj: 'MARK',
    el: { sec: 'markSecHand', min: 'markMinHand', hr: 'markHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 32111 8Hz × 0.75°' } },
  { wid: 'navitimer', label: 'Navitimer B01 Chronograph 43', file: 'watches/navitimer.js', obj: 'NAV',
    el: { sec: 'navSec6Hand', min: 'navMinHand', hr: 'navHourHand', chrono: 'navChronoHand' },
    second: { mode: 'continuous', hz: 8, mechanicalHz: 8, note: '서브 초침(9시) 글라이드 6°/s · Cal. B01 8Hz 상한 0.75°' },
    chrono: { el: 'navChronoHand', after3s: 18.0 } },
  { wid: 'bb58', label: 'Black Bay 58 M79030N-0001', file: 'watches/bb58.js', obj: 'BB',
    el: { sec: 'bbSecHand', min: 'bbMinHand', hr: 'bbHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'MT5402 28,800vph 8Hz × 0.75° (v103 재발 방지)' } },
  { wid: 'smp300', label: 'Seamaster Diver 300M', file: 'watches/smp300.js', obj: 'SMP',
    el: { sec: 'smpSecHand', min: 'smpMinHand', hr: 'smpHourHand' },
    second: { mode: 'stepped', hz: 7, note: 'Cal. 8800 25,200vph 7Hz × 6/7° (v103 재발 방지)' } },
  { wid: 'overseas', label: 'Overseas 4500V/110A-B128', file: 'watches/overseas.js', obj: 'OVS',
    el: { sec: 'ovsSecHand', min: 'ovsMinHand', hr: 'ovsHourHand' },
    second: { mode: 'stepped', hz: 8, note: 'Cal. 5100 28,800vph 8Hz × 0.75°' } },
  { wid: 'reverso', label: 'Reverso Tribute Small Seconds Q3978480', file: 'watches/reverso.js', obj: 'REV',
    el: { sec: 'revSecHand', min: 'revMinHand', hr: 'revHourHand' },
    second: { mode: 'stepped', hz: 6, note: 'Cal. 822/2 21,600vph 6Hz × 1° (스몰 세컨드)' } },
  { wid: 'longines', label: 'Spirit Zulu Time 42 L3.812.4.63.6', file: 'watches/longines.js', obj: 'LNG',
    el: { sec: 'lngSecHand', min: 'lngMinHand', hr: 'lngHourHand', gmt: 'lngGmtHand' },
    second: { mode: 'stepped', hz: 7, note: 'Cal. L844.4 25,200vph 7Hz × 6/7°' }, gmt: true },
  { wid: 'dw5600', label: 'G-SHOCK DW-5600E-1', file: 'watches/dw5600.js', obj: 'DW',
    el: { sec: null, min: null, hr: null },
    second: { mode: 'digital', hz: null, note: '디지털 LCD — 아날로그 초침 없음' } },
];

/* ───────────────────────── 모듈 로더 ───────────────────────── */
function loadModule(spec) {
  const sb = createSandbox(spec.wid);
  const ctx = vm.createContext(sb);
  let src = fs.readFileSync(path.join(JS_DIR, spec.file), 'utf8');
  const out = { spec, sb, ctx, rawSrc: src };
  if (spec.driver === 'f950') {
    vm.runInContext(src, ctx, { filename: spec.file });
    const upd = vm.runInContext('updateLiveClocks', ctx);
    out.M = { ready: true, paint: () => upd(), getState: () => ({}) };
    out.activated = true;
    return out;
  }
  /* 내부 paint()/cache() 노출: 반환 객체 리터럴에 둘을 덧붙인다(앱 코드 실행 경로는 그대로) */
  const needle = 'getState: () => Object.assign({}, st)';
  if (!src.includes(needle)) throw new Error(`${spec.file}: getState 반환 지점을 찾지 못함`);
  src = src.replace(needle, needle + ', __paint: paint, __cache: cache, __activate: activate');
  vm.runInContext(src, ctx, { filename: spec.file });
  const M = vm.runInContext(spec.obj, ctx);
  if (!M || !M.ready) throw new Error(`${spec.file}: ${spec.obj} 모듈 로드 실패`);
  M.__cache();
  M.paint = () => M.__paint();
  try { M.__activate(); out.activated = true; } catch (e) { out.activated = false; out.activateError = e.message; }
  out.M = M;
  return out;
}

/* ───────────────────────── Gate 27: 수식 불변조건 ───────────────────────── */
const T0 = new RealDate(2027, 0, 2, 10, 8, 10, 62).getTime();       // 10:08:10.062
const SWEEP_MS = 60000;
const SWEEP_STEP = 125;
const EPS = 0.035;        // toFixed(2) 반올림(±0.005) + 여유
const EPS_SUB = 0.03;

function secOfLocal(ms) {
  const d = new RealDate(ms);
  return d.getSeconds() + d.getMilliseconds() / 1000;
}
function stepIndexAbs(ms, hz) { return Math.floor((ms / 1000) * hz); }

function expectedSecRel(spec, t0, tNow) {
  const sec = spec.second;
  if (sec.mode === 'stepped') {
    const hz = sec.hz;
    return (stepIndexAbs(tNow, hz) - stepIndexAbs(t0, hz)) * (6 / hz);
  }
  return ((tNow - t0) / 1000) * 6;   // continuous: 6°/s
}

function readAngles(mod, spec) {
  const a = {};
  for (const k of ['sec', 'min', 'hr', 'gmt', 'chrono']) {
    const id = spec.el[k];
    if (!id) continue;
    const raw = mod.sb.__getEl(id).getAttribute('transform');
    a[k] = parseRotate(raw);
  }
  return a;
}

function paintAt(mod, tMs) {
  mod.sb.__setNow(tMs);
  mod.M.paint();
}

function gate27ForWatch(mod) {
  const { spec, sb } = mod;
  const G = 'Gate27';
  const w = spec.wid;

  /* ── 초침 ── */
  if (spec.second.mode === 'none' || spec.second.mode === 'digital') {
    const why = spec.second.mode === 'none' ? '초침 없음(탱크 머스트 2침)' : '디지털 LCD(DW-5600) — 아날로그 초침 없음';
    for (const id of ['sec.avg60', 'sec.subsec', 'sec.direction', 'sec.maxstep', 'sec.stepsPersec', 'sec.boundary59_00', 'sec.oracle_cross']) {
      record(G, `${w}.${id}`, 'SKIP', why);
    }
  } else if (spec.second.mode === 'stepped' || spec.second.mode === 'continuous') {
    const sec = spec.second;
    const hz = sec.hz;
    const stepped = sec.mode === 'stepped';
    const maxStep = stepped ? 6 / hz : (sec.mechanicalHz ? 6 / sec.mechanicalHz : null);
    let prev = null, cum = 0, firstNeg = null, firstBig = null, firstOracle = null, steps = 0;
    const subTargets = [125, 250, 500];
    const subGot = {};
    const samples = [];
    for (let dt = 0; dt <= SWEEP_MS; dt += SWEEP_STEP) {
      const t = T0 + dt;
      paintAt(mod, t);
      const cur = parseRotate(sb.__getEl(spec.el.sec).getAttribute('transform'));
      if (cur === null) { record(G, `${w}.sec.read`, 'FAIL', `${spec.el.sec} rotate() 없음 @${dt}ms`); break; }
      if (prev !== null) {
        const d = signedDelta(prev, cur);
        if (d < -0.011 && firstNeg === null) firstNeg = { dt, d };
        if (d > 0.02) steps += 0;
        if (maxStep !== null && d > maxStep + 0.03 && firstBig === null) firstBig = { dt, d };
        cum += d;
        if (dt > 0 && dt <= 1000 && d > 0.02) steps++;
      }
      if (subTargets.includes(dt)) subGot[dt] = { raw: cur, cum };
      const exp = expectedSecRel(spec, T0, t);
      if (Math.abs(cum - exp) > EPS && firstOracle === null) firstOracle = { dt, cum, exp };
      if (dt <= 5000 || dt % 1000 === 0 || dt >= 49500) samples.push({ dtMs: dt, angle: cur, cum });
      prev = cur;
    }
    /* 60초 누적 회전량 */
    check(G, `${w}.sec.avg60`, Math.abs(cum - 360) <= 0.15, `60초 누적 ${fmt(cum)}° (기대 +360° ±0.15) · ${sec.note}`);
    /* 125/250/500ms 서브초 샘플 */
    const subBad = [];
    for (const dt of subTargets) {
      if (!subGot[dt]) { subBad.push(`${dt}ms 샘플 없음`); continue; }
      const exp = expectedSecRel(spec, T0, T0 + dt);
      if (Math.abs(subGot[dt].cum - exp) > EPS_SUB) subBad.push(`${dt}ms 실제 ${fmt(subGot[dt].cum)}° ≠ 기대 ${fmt(exp)}°`);
    }
    check(G, `${w}.sec.subsec`, subBad.length === 0,
      `125/250/500ms 누적 ${fmt(subGot[125]?.cum)}/${fmt(subGot[250]?.cum)}/${fmt(subGot[500]?.cum)}° (기대 ${fmt(expectedSecRel(spec, T0, T0 + 125))}/${fmt(expectedSecRel(spec, T0, T0 + 250))}/${fmt(expectedSecRel(spec, T0, T0 + 500))}°)` + (subBad.length ? ' · ' + subBad.join('; ') : ''));
    /* 방향 (+) */
    check(G, `${w}.sec.direction`, firstNeg === null,
      firstNeg ? `음의 스텝 ${fmt(firstNeg.d)}° @${firstNeg.dt}ms` : '125ms 전 구간 단조 증가');
    /* 최대 스텝 */
    if (sec.exemptMaxStep) {
      record(G, `${w}.sec.maxstep`, 'SKIP', 'Spring Drive 연속 이동 — 기계식 스텝 상한 예외(평균·방향·60초 360°는 검사)');
    } else {
      const bound = stepped ? 6 / hz : 6 * (SWEEP_STEP / 1000);
      check(G, `${w}.sec.maxstep`, firstBig === null,
        firstBig ? `스텝 ${fmt(firstBig.d)}° @${firstBig.dt}ms > 상한 ${fmt(bound)}°` : `최대 스텝 ≤ ${fmt(bound)}° (${stepped ? `6/${hz}°` : '연속 6°×0.125s'})`);
    }
    /* 초당 스텝 수 (기계식 스텝만) */
    if (stepped) {
      check(G, `${w}.sec.stepsPersec`, steps === hz, `1초 [T0,T0+1s] 스텝 ${steps}회 (기대 ${hz}Hz)`);
    } else {
      record(G, `${w}.sec.stepsPersec`, 'SKIP', '연속(글라이드) 이동 — 스텝 횟수 개념 없음');
    }
    /* 59→00초 경계 */
    const Tb = new RealDate(2027, 0, 2, 10, 8, 59, 0).getTime();
    let bPrev = null, bCum = 0, bBig = null, bNeg = null;
    for (let dt = 0; dt <= 1000; dt += 125) {
      paintAt(mod, Tb + dt);
      const cur = parseRotate(sb.__getEl(spec.el.sec).getAttribute('transform'));
      if (bPrev !== null) {
        const d = signedDelta(bPrev, cur);
        if (d < -0.011 && !bNeg) bNeg = { dt, d };
        if (maxStep !== null && d > maxStep + 0.03 && !bBig) bBig = { dt, d };
        bCum += d;
      }
      bPrev = cur;
    }
    check(G, `${w}.sec.boundary59_00`, Math.abs(bCum - 6) <= 0.1 && !bBig && !bNeg,
      `10:08:59.000→10:09:00.000 누적 ${fmt(bCum)}° (기대 +6° ±0.1)` + (bNeg ? ` · 역방향 ${fmt(bNeg.d)}°@${bNeg.dt}ms` : '') + (bBig ? ` · 큰 스텝 ${fmt(bBig.d)}°@${bBig.dt}ms` : ''));
    /* 실제 렌더 각도 ↔ 독립 오라클 교차 검증 (전 구간) */
    check(G, `${w}.sec.oracle_cross`, firstOracle === null,
      firstOracle ? `@${firstOracle.dt}ms 누적 ${fmt(firstOracle.cum)}° ≠ 오라클 ${fmt(firstOracle.exp)}°` : `${samples.length} 샘플 전 구간 오라클 일치(±${EPS}°)`);
  }

  /* ── 분침 · 시침 (초침 없는 tankmust 포함 · 디지털 dw5600 제외) ── */
  if (spec.el.min) {
    const a0 = (paintAt(mod, T0), readAngles(mod, spec));
    const at = (dt) => { paintAt(mod, T0 + dt); return readAngles(mod, spec); };
    const a1 = at(1000), a3 = at(3000), a49 = at(49900), a60 = at(60000);
    const d1 = signedDelta(a0.min, a1.min), d3 = signedDelta(a0.min, a3.min), d59 = signedDelta(a0.min, a49.min), d60 = signedDelta(a0.min, a60.min);
    if (spec.minStep === 'minute') {
      /* Tank Must: 초침 없는 2침 모델 — 분침은 분 경계에서 6° 스텝(분 단위 이동) */
      check(G, `${w}.min.rate`, Math.abs(d1) <= 0.011 && Math.abs(d3) <= 0.011 && Math.abs(d59) <= 0.011 && Math.abs(d60 - 6) <= 0.05,
        `분침(분 단위 스텝) 1s=${fmt(d1)}° 3s=${fmt(d3)}° 49.9s=${fmt(d59)}° 60s=${fmt(d60)}° (기대 0/0/0/6.0° — 분 경계 6° 이동)`);
    } else {
      check(G, `${w}.min.rate`, Math.abs(d1 - 0.1) <= 0.03 && Math.abs(d3 - 0.3) <= 0.03 && Math.abs(d60 - 6) <= 0.05 && d1 >= -0.011 && d3 >= -0.011 && d60 >= -0.011,
        `분침 1s=${fmt(d1)}° 3s=${fmt(d3)}° 60s=${fmt(d60)}° (기대 0.1/0.3/6.0°)`);
    }

    /* 시침: 60초 +0.5° · 1시간 +30° · 12구간 누적 360°(12시간 주기) */
    const h1m = at(60000), h60m = at(3600000);
    const dh60 = signedDelta(a0.hr, h1m.hr), dh3600 = signedDelta(a0.hr, h60m.hr);
    let hp = a0.hr, hCum = 0, hNeg = null;
    for (let k = 1; k <= 24; k++) {
      paintAt(mod, T0 + k * 30 * 60000);
      const cur = parseRotate(sb.__getEl(spec.el.hr).getAttribute('transform'));
      const d = signedDelta(hp, cur);
      if (d < -0.011 && !hNeg) hNeg = { k, d };
      hCum += d; hp = cur;
    }
    check(G, `${w}.hr.rate`, Math.abs(dh60 - 0.5) <= 0.03 && Math.abs(dh3600 - 30) <= 0.06 && Math.abs(hCum - 360) <= 0.1 && !hNeg,
      `시침 60s=${fmt(dh60)}° 1h=${fmt(dh3600)}° 12h누적=${fmt(hCum)}° (기대 0.5/30/360° · 12시간 1회전)`);
  } else if (spec.second.mode === 'digital') {
    record(G, `${w}.min.rate`, 'SKIP', '디지털 LCD — 아날로그 분침 없음');
    record(G, `${w}.hr.rate`, 'SKIP', '디지털 LCD — 아날로그 시침 없음');
  }

  /* ── GMT 24시간 침 (펩시) ── */
  if (spec.gmt) {
    const g = (dt) => { paintAt(mod, T0 + dt); return parseRotate(sb.__getEl(spec.el.gmt).getAttribute('transform')); };
    const g0 = g(0), g60 = g(60000), g1h = g(3600000);
    const d60 = signedDelta(g0, g60), d1h = signedDelta(g0, g1h);
    let gp = g0, gCum = 0, gNeg = null;
    for (let k = 1; k <= 48; k++) {
      const cur = g(k * 30 * 60000);
      const d = signedDelta(gp, cur);
      if (d < -0.011 && !gNeg) gNeg = { k, d };
      gCum += d; gp = cur;
    }
    check(G, `${w}.gmt.rate`, Math.abs(d60 - 0.25) <= 0.03 && Math.abs(d1h - 15) <= 0.06 && Math.abs(gCum - 360) <= 0.12 && !gNeg,
      `GMT침 60s=${fmt(d60)}° 1h=${fmt(d1h)}° 24h누적=${fmt(gCum)}° (기대 0.25/15/360° · 24시간 1회전)`);
  }

  /* ── 크로노그래프 초침 공식 (moon/carrera/navitimer 별도) ── */
  if (spec.chrono) {
    if (!mod.activated) {
      record(G, `${w}.chrono`, 'BLOCKED', `모듈 activate 실패로 크로노 상태 구동 불가: ${mod.activateError}`);
    } else {
      const M = mod.M;
      try {
        paintAt(mod, T0);
        const c0 = parseRotate(sb.__getEl(spec.chrono.el).getAttribute('transform'));
        M.pusherA();                                  // 시작
        paintAt(mod, T0 + 3000);
        const c3 = parseRotate(sb.__getEl(spec.chrono.el).getAttribute('transform'));
        M.pusherA();                                  // 정지
        paintAt(mod, T0 + 5000);
        const cStop = parseRotate(sb.__getEl(spec.chrono.el).getAttribute('transform'));
        M.pusherB();                                  // 리셋
        paintAt(mod, T0 + 5000);
        const cRst = parseRotate(sb.__getEl(spec.chrono.el).getAttribute('transform'));
        check(G, `${w}.chrono`, Math.abs(c0) <= 0.01 && Math.abs(c3 - spec.chrono.after3s) <= 0.05 && Math.abs(cStop - c3) <= 0.01 && Math.abs(cRst) <= 0.01,
          `크로노 초침 0→3s ${fmt(c3)}°(기대 ${spec.chrono.after3s}°) 정지유지 ${fmt(cStop)}° 리셋 ${fmt(cRst)}°`);
      } catch (e) {
        record(G, `${w}.chrono`, 'FAIL', `크로노 수식 실행 예외: ${e.message}`);
      }
    }
  }
}

/* ───────────────────────── Gate 28: dateDanger 규칙 완전성 ───────────────────────── */
function stripComments(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; out += ' '; continue; }
    if (c === '/' && d === '/') { const e = src.indexOf('\n', i + 2); i = e < 0 ? n : e; out += ' '; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const q = c; out += c; i++;
      while (i < n) {
        const ch = src[i]; out += ch;
        if (ch === '\\') { out += src[i + 1] || ''; i += 2; continue; }
        i++;
        if (ch === q) break;
      }
      continue;
    }
    out += c; i++;
  }
  return out;
}

/* 중괄호 짝맞춤으로 객체/함수 본문 잘라내기(문자열·주석·템플릿 리터럴 무시) */
function sliceBalanced(src, openIdx) {
  const open = src[openIdx];
  const close = open === '{' ? '}' : (open === '(' ? ')' : ']');
  let depth = 0, i = openIdx;
  const n = src.length;
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '/' && d === '/') { const e = src.indexOf('\n', i + 2); i = e < 0 ? n : e; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const q = c; i++;
      while (i < n) {
        if (src[i] === '\\') { i += 2; continue; }
        if (src[i] === q) { i++; break; }
        i++;
      }
      continue;
    }
    if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) return { text: src.slice(openIdx, i + 1), end: i + 1 }; }
    i++;
  }
  return null;
}

function gate28(coreSrc) {
  const G = 'Gate28';
  /* 1) 실제 core.js 의 ADJUST_RULES 객체 소스 추출 후 실행 */
  const idx = coreSrc.indexOf('const ADJUST_RULES = {');
  if (idx < 0) { record(G, 'rules.extract', 'FAIL', 'core.js 에서 ADJUST_RULES 를 찾지 못함'); return; }
  const openIdx = coreSrc.indexOf('{', idx);
  const bal = sliceBalanced(coreSrc, openIdx);
  if (!bal) { record(G, 'rules.extract', 'FAIL', 'ADJUST_RULES 객체 본문 균형 실패'); return; }
  let ADJUST_RULES;
  try {
    const ctx = vm.createContext({ console });
    ADJUST_RULES = vm.runInContext('(' + bal.text + ')', ctx, { filename: 'core.js#ADJUST_RULES' });
    check(G, 'rules.extract', true, `core.js ADJUST_RULES ${Object.keys(ADJUST_RULES).length}종 실행 추출`);
  } catch (e) { record(G, 'rules.extract', 'FAIL', `ADJUST_RULES 실행 추출 실패: ${e.message}`); return; }

  /* 2) dateHourInDanger 실제 소스 실행 */
  let hourInDanger = null;
  const fnIdx = coreSrc.indexOf('function dateHourInDanger(');
  if (fnIdx >= 0) {
    const b = coreSrc.indexOf('{', fnIdx);
    const fb = sliceBalanced(coreSrc, b);
    if (fb) {
      try {
        hourInDanger = vm.runInContext('(' + coreSrc.slice(fnIdx, fb.end).replace('function dateHourInDanger', 'function') + ')', vm.createContext({ console }));
      } catch (e) { hourInDanger = null; }
    }
  }
  check(G, 'helper.extract', typeof hourInDanger === 'function', typeof hourInDanger === 'function' ? 'core.js dateHourInDanger 실행 추출' : 'core.js dateHourInDanger 추출 실패');

  /* 3) WATCHES 목록 추출 */
  const wIdx = coreSrc.indexOf('const WATCHES = [');
  let watchIds = [];
  if (wIdx >= 0) {
    const b = sliceBalanced(coreSrc, coreSrc.indexOf('[', wIdx));
    if (b) {
      const re = /id:\s*'([a-z0-9]+)'/g; let m;
      while ((m = re.exec(b.text))) if (m[1] !== 'add') watchIds.push(m[1]);
    }
  }
  check(G, 'watches.list', watchIds.length === 18, `WATCHES ${watchIds.length}종: ${watchIds.join(',')}`);

  /* 4) 모든 시계가 ADJUST_RULES 에 등록 */
  const missingRule = watchIds.filter((id) => !ADJUST_RULES[id]);
  check(G, 'rules.all_watches', missingRule.length === 0, missingRule.length ? `규칙 누락: ${missingRule.join(',')}` : `15종 전부 등록`);

  /* 5) 날짜 퀵셋을 호출하는 시계(dateChangeGuard) 전부에 dateDanger 명시 등록 + 형식·경계값 */
  const callers = [];
  for (const id of watchIds) {
    const fp = path.join(JS_DIR, specFileFor(id));
    if (!fs.existsSync(fp)) continue;
    const s = stripComments(fs.readFileSync(fp, 'utf8'));
    if (/dateChangeGuard\s*\(\s*['"]/.test(s)) {
      const m = /dateChangeGuard\s*\(\s*['"]([a-z0-9]+)['"]/.exec(s);
      callers.push(m[1]);
    }
  }
  const unregistered = callers.filter((id) => !ADJUST_RULES[id] || !Array.isArray(ADJUST_RULES[id].dateDanger));
  check(G, 'dateDanger.callers_registered', unregistered.length === 0 && callers.length === 10,
    unregistered.length ? `dateChangeGuard 호출자에 dateDanger 누락: ${unregistered.join(',')}` : `날짜 퀵셋 ${callers.length}종 전부 dateDanger 등록(${callers.join(',')})`);

  /* 6) dateDanger 형식·경계값: [start, end) 숫자, 0<=start<24, 0<=end<=24, start!=end */
  const fmtBad = [];
  for (const [id, rule] of Object.entries(ADJUST_RULES)) {
    if (!rule || rule.dateDanger === undefined) continue;
    const r = rule.dateDanger;
    if (!Array.isArray(r) || r.length !== 2 || !r.every((v) => typeof v === 'number' && Number.isFinite(v))) { fmtBad.push(`${id}: 형식 ${JSON.stringify(r)}`); continue; }
    const [a, b] = r;
    if (a < 0 || a >= 24 || b < 0 || b >= 24 || a === b) fmtBad.push(`${id}: 경계값 [${a}, ${b})`);
  }
  check(G, 'dateDanger.format', fmtBad.length === 0, fmtBad.length ? fmtBad.join('; ') : 'dateDanger 9종 [시작, 종료) 숫자 형식 유효');

  /* 7) smp300 = [20, 2] 고정(오메가 Cal. 8800 · v100/v102 회귀) */
  const smpRule = ADJUST_RULES.smp300 && ADJUST_RULES.smp300.dateDanger;
  check(G, 'dateDanger.smp300', Array.isArray(smpRule) && smpRule[0] === 20 && smpRule[1] === 2,
    `ADJUST_RULES.smp300.dateDanger = ${JSON.stringify(smpRule)} (기대 [20, 2])`);
  /* 7-2) overseas = [20, 2] 고정 (바쉐론 Cal. 5100 · v108) */
  const ovsRule = ADJUST_RULES.overseas && ADJUST_RULES.overseas.dateDanger;
  check(G, 'dateDanger.overseas', Array.isArray(ovsRule) && ovsRule[0] === 20 && ovsRule[1] === 2,
    `ADJUST_RULES.overseas.dateDanger = ${JSON.stringify(ovsRule)} (기대 [20, 2])`);

  /* 8) dateHourInDanger 경계 동작(시작 포함·종료 제외·자정 통과) */
  if (typeof hourInDanger === 'function') {
    const bad = [];
    for (const [id, rule] of Object.entries(ADJUST_RULES)) {
      const r = rule.dateDanger; if (!Array.isArray(r)) continue;
      const [a, b] = r;
      const cases = [
        [(a - 1 / 60 + 24) % 24, false, `${a - 1}분`],
        [a, true, `시작 ${a}:00`],
        [a + 1 / 60, true, `${a}:01`],
        [(b - 1 / 60 + 24) % 24, true, `종료 1분 전`],
        [b, false, `종료 ${b}:00`],
        [(b + 1 / 60) % 24, false, `종료 +1분`],
      ];
      for (const [h, exp, lab] of cases) {
        const got = hourInDanger(h, r);
        if (got !== exp) bad.push(`${id} ${lab}(${fmt(h, 4)}시) → ${got} (기대 ${exp})`);
      }
      /* 자정 통과 확인: 구간 길이 */
      const len = ((b - a + 24) % 24) * 60;
      if (len <= 0) bad.push(`${id} 구간 길이 ${len}분`);
    }
    check(G, 'dateHourInDanger.boundaries', bad.length === 0, bad.length ? bad.join('; ') : '9종 규칙 전부 시작 포함·종료 제외·자정 통과 경계 일치');
  } else {
    record(G, 'dateHourInDanger.boundaries', 'BLOCKED', 'dateHourInDanger 추출 실패');
  }

  /* 9) dateChangeGuard 호출은 있으나 ADJUST_RULES.dateDanger 없는 경우를 '안전'으로 넘기지 않는가:
        실제 core.js dateChangeGuard 소스가 rule/dateDanger 를 읽는지 확인 */
  const guardIdx = coreSrc.indexOf('function dateChangeGuard(');
  const guardText = guardIdx >= 0 ? coreSrc.slice(guardIdx, guardIdx + 600) : '';
  check(G, 'dateChangeGuard.reads_rule', /ADJUST_RULES\s*\[/.test(guardText) && /dateHourInDanger\s*\(/.test(guardText),
    'dateChangeGuard 가 ADJUST_RULES[watchId].dateDanger → dateHourInDanger 경로로 읽음');
}

function specFileFor(id) {
  const map = { f950: 'watches/f950.js', seiko: 'watches/spb143.js', sub: 'watches/submariner.js', moon: 'watches/moonwatch.js', royal: 'watches/royaloak.js', carrera: 'watches/carrera.js', dw5600: 'watches/dw5600.js', pepsi: 'watches/gmtpepsi.js', snowflake: 'watches/snowflake.js', nautilus: 'watches/nautilus.js', tankmust: 'watches/tankmust.js', markxx: 'watches/markxx.js', navitimer: 'watches/navitimer.js', bb58: 'watches/bb58.js', smp300: 'watches/smp300.js', overseas: 'watches/overseas.js', reverso: 'watches/reverso.js', longines: 'watches/longines.js' };
  return map[id] || '';
}

/* ───────────────────────── Gate 29: 제조사 복붙 오류 ───────────────────────── */
const OWN_BRAND = {
  f950: ['Citizen', 'CITIZEN', '시티즌', 'シチズン', 'Attesa', 'ATTESA', '아테사', 'アテッサ'],
  seiko: ['Seiko', 'SEIKO', '세이코', 'セイコー', 'Prospex', 'SPB143'],
  sub: ['Rolex', 'ROLEX', '롤렉스', 'ロレックス'],
  moon: ['Omega', 'OMEGA', '오메가', 'オメガ'],
  royal: ['Audemars Piguet', 'AUDEMARS PIGUET', 'Audemars', '오데마 피게', 'オーデマ ピゲ'],
  carrera: ['TAG Heuer', 'TAG HEUER', '태그호이어', '태그 호이어', 'タグ・ホイヤー'],
  dw5600: ['Casio', 'CASIO', '카시오', 'カシオ', 'G-SHOCK'],
  pepsi: ['Rolex', 'ROLEX', '롤렉스', 'ロレックス'],
  snowflake: ['Grand Seiko', 'GRAND SEIKO', '그랜드 세이코', 'グランドセイコー'],
  nautilus: ['Patek Philippe', 'PATEK PHILIPPE', 'Patek', '파텍필립', '파텍 필립', 'パテック フィリップ'],
  tankmust: ['Cartier', 'CARTIER', '까르띠에', 'カルティエ'],
  markxx: ['IWC', 'IWC SCHAFFHAUSEN', '아이더블유씨'],
  navitimer: ['Breitling', 'BREITLING', '브라이틀링', 'ブライトリング'],
  bb58: ['Tudor', 'TUDOR', '튜더', 'チューダー'],
  smp300: ['Omega', 'OMEGA', '오메가', 'オメガ'],
  overseas: ['Vacheron Constantin', 'VACHERON CONSTANTIN', 'Vacheron', '바쉐론 콘스탄틴', 'ヴァシュロン・コンスタンタン'],
  reverso: ['Jaeger-LeCoultre', 'JAEGER-LECOULTRE', 'Jaeger LeCoultre', '예거 르쿨트르', '예거르쿨트르', 'ジャガー・ルクルト'],
  longines: ['Longines', 'LONGINES', '롱진', 'ロンジン'],
};
const FOREIGN_BRAND = {
  Rolex: ['Rolex', 'ROLEX', '롤렉스', 'ロレックス'],
  Tudor: ['Tudor', 'TUDOR', '튜더', 'チューダー'],
  Omega: ['Omega', 'OMEGA', '오메가', 'オメガ'],
  Seiko: ['Seiko', 'SEIKO', '세이코', 'セイコー'],
  GrandSeiko: ['Grand Seiko', 'GRAND SEIKO', '그랜드 세이코', 'グランドセイコー'],
  AP: ['Audemars Piguet', 'AUDEMARS PIGUET', '오데마 피게', 'オーデマ ピゲ'],
  TAGHeuer: ['TAG Heuer', 'TAG HEUER', '태그호이어', '태그 호이어', 'タグ・ホイヤー'],
  Casio: ['Casio', 'CASIO', '카시오', 'カシオ'],
  Patek: ['Patek Philippe', 'PATEK PHILIPPE', '파텍필립', '파텍 필립', 'パテック フィリップ'],
  Cartier: ['Cartier', 'CARTIER', '까르띠에', 'カルティエ'],
  IWC: ['IWC'],
  Breitling: ['Breitling', 'BREITLING', '브라이틀링', 'ブライトリング'],
  Citizen: ['Citizen', 'CITIZEN', '시티즌', 'シチズン'],
  VacheronConstantin: ['Vacheron Constantin', 'VACHERON CONSTANTIN', 'Vacheron', '바쉐론 콘스탄틴', 'ヴァシュロン・コンスタンタン'],
  JaegerLeCoultre: ['Jaeger-LeCoultre', 'JAEGER-LECOULTRE', 'Jaeger LeCoultre', 'LeCoultre', '예거 르쿨트르', '예거르쿨트르', 'ジャガー・ルクルト'],
  Longines: ['Longines', 'LONGINES', '롱진', 'ロンジン'],
};
const OWN_KEY = { f950: 'Citizen', seiko: 'Seiko', sub: 'Rolex', moon: 'Omega', royal: 'AP', carrera: 'TAGHeuer', dw5600: 'Casio', pepsi: 'Rolex', snowflake: 'GrandSeiko', nautilus: 'Patek', tankmust: 'Cartier', markxx: 'IWC', navitimer: 'Breitling', bb58: 'Tudor', smp300: 'Omega', overseas: 'VacheronConstantin', reverso: 'JaegerLeCoultre', longines: 'Longines' };
/* 공식 매뉴얼·칼리버 문맥 단어(제조사가 틀리면 즉시 오기) */
const MANUAL_CTX = /(공식\s*매뉴얼|공식\s*안내서|공식\s*설명서|official\s+[A-Za-z]*\s*manual|official\s+[A-Za-z]*\s*guide|公式マニュアル|公式説明書|説明書|매뉴얼|manual|칼리버|calibre|caliber)/i;
/* 알려진 정당한 비교·설명 예외(타 브랜드 언급이 오기가 아닌 문맥) */
const BRAND_EXCEPTIONS = [
  /Submariner\s*[·・]\s*Seiko/,
  /サブマリーナーやセイコー/,
  /Seamaster\s*[·・]\s*Submariner/,
];

function gate29() {
  const G = 'Gate29';
  for (const spec of WATCH_SPECS) {
    const raw = fs.readFileSync(path.join(JS_DIR, spec.file), 'utf8');
    const src = stripComments(raw);
    const own = OWN_KEY[spec.wid];
    const ownTokens = FOREIGN_BRAND[own] || [];
    /* 1) 타 브랜드 토큰이 공식 매뉴얼·칼리버 문맥 ±60자 안에 등장하면 오기 */
    const hits = [];
    for (const [brand, toks] of Object.entries(FOREIGN_BRAND)) {
      if (brand === own) continue;
      for (const tok of toks) {
        let pos = 0;
        while (true) {
          const at = src.indexOf(tok, pos);
          if (at < 0) break;
          pos = at + tok.length;
          const win = src.slice(Math.max(0, at - 60), Math.min(src.length, at + tok.length + 60));
          if (brand === 'Seiko' && /Grand Seiko/i.test(win)) continue;          // Grand Seiko 안의 Seiko
          if (brand === 'Citizen' && own !== 'Citizen' && !MANUAL_CTX.test(win)) continue;
          if (!MANUAL_CTX.test(win)) continue;
          if (BRAND_EXCEPTIONS.some((r) => r.test(win))) continue;
          hits.push(`${tok}: …${win.replace(/\s+/g, ' ').slice(0, 80)}…`);
        }
      }
    }
    check(G, `${spec.wid}.foreign_brand_in_manual`, hits.length === 0,
      hits.length ? hits.slice(0, 3).join(' | ') : `타 브랜드 매뉴얼·칼리버 문맥 0건 (제조사 ${own})`);
  }

  /* 2) 과거 실제 오기 회귀: navitimer 에 태그호이어/카레라/カレラ 금지 + 브라이틀링 공식 매뉴얼 존재 */
  const nav = stripComments(fs.readFileSync(path.join(WATCH_DIR, 'navitimer.js'), 'utf8'));
  const navBad = ['태그호이어', '태그 호이어', 'TAG Heuer', 'TAG HEUER', 'タグ・ホイヤー', '카레라', '까레라', 'カレラ', 'Carrera'].filter((t) => nav.includes(t));
  check(G, 'navitimer.brand_regression', navBad.length === 0, navBad.length ? `금지 문구 잔존: ${navBad.join(',')}` : '태그호이어·카레라·カレラ 0건');
  check(G, 'navitimer.own_manual', nav.includes('브라이틀링 공식 매뉴얼') && nav.includes('official Breitling manual') && nav.includes('ブライトリングの公式マニュアル'),
    'ko/en/ja 공식 매뉴얼 문구가 모두 Breitling');

  /* 3) dateDanger 경고문에 공식 매뉴얼을 인용하는 시계는 자기 제조사 이름을 써야 한다 */
  for (const spec of WATCH_SPECS) {
    if (spec.driver === 'f950') continue;
    const mod = loadModuleQuiet(spec);
    if (!mod) continue;
    const I = vm.runInContext(spec.obj + '_I18N', mod.ctx);
    const own = OWN_KEY[spec.wid];
    const bad = [];
    for (const lang of ['ko', 'en', 'ja']) {
      const txtAll = collectStrings(I[lang]).filter((s) => MANUAL_CTX.test(s));
      for (const s of txtAll) {
        const ownHere = (FOREIGN_BRAND[own] || []).some((t) => s.includes(t));
        if (!ownHere) continue;   // 다른 모델 예외 문맥 등은 위 1) 검사에서 처리
        for (const [brand, toks] of Object.entries(FOREIGN_BRAND)) {
          if (brand === own) continue;
          if (brand === 'Seiko' && /Grand Seiko/i.test(s)) continue;
          for (const t of toks) if (s.includes(t) && !BRAND_EXCEPTIONS.some((r) => r.test(s))) bad.push(`${lang}:${t}`);
        }
      }
    }
    check(G, `${spec.wid}.manual_brand_match`, bad.length === 0, bad.length ? bad.slice(0, 3).join(', ') : '공식 매뉴얼·설명서 인용 제조사 일치');
  }
}
function collectStrings(o, out = []) {
  if (typeof o === 'string') out.push(o);
  else if (Array.isArray(o)) o.forEach((v) => collectStrings(v, out));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) collectStrings(o[k], out);
  return out;
}
const modCache = new Map();
function loadModuleQuiet(spec) {
  if (modCache.has(spec.wid)) return modCache.get(spec.wid);
  try { const m = loadModule(spec); modCache.set(spec.wid, m); return m; } catch (e) { return null; }
}

/* ───────────────────────── Gate 30: 다국어 키 완전성 ───────────────────────── */
function gate30() {
  const G = 'Gate30';
  const I18N_OBJ = { bb58: 'BB_I18N', carrera: 'CAR_I18N', moonwatch: 'MOON_I18N', gmtpepsi: 'PEPSI_I18N', markxx: 'MARK_I18N', nautilus: 'NAUT_I18N', navitimer: 'NAV_I18N', royaloak: 'RO_I18N', reverso: 'REV_I18N', longines: 'LNG_I18N', smp300: 'SMP_I18N', overseas: 'OVS_I18N', snowflake: 'SNOW_I18N', spb143: 'SPB_I18N', submariner: 'SUB_I18N', tankmust: 'TANK_I18N', dw5600: 'DW_I18N' };
  const specByFile = Object.fromEntries(WATCH_SPECS.filter((s) => s.obj).map((s) => [path.basename(s.file, '.js'), s]));
  const EMPTY_ALLOW = new Set(['dateDanger']);   // bb58(노데이트)는 dateDanger:'' 가 정상
  const EMPTY_ALLOW_SPECIFIC = new Set(['moonwatch/en/posUnit']);
  for (const [w, objName] of Object.entries(I18N_OBJ)) {
    const spec = specByFile[w];
    const mod = loadModuleQuiet(spec);
    if (!mod) { record(G, `${w}.load`, 'FAIL', `${w}.js 로드 실패`); continue; }
    const I = vm.runInContext(objName, mod.ctx);
    if (!I || !I.ko || !I.en || !I.ja) { record(G, `${w}.langs`, 'FAIL', 'ko/en/ja 언어 블록 누락'); continue; }
    const diffs = [];
    const badStr = [];
    const placeholders = [];
    function walk(k, a, b, c) {
      const kinds = [a, b, c].map((v) => Array.isArray(v) ? 'array' : (v && typeof v === 'object' ? 'object' : (typeof v === 'function' ? 'fn' : typeof v)));
      if (kinds[0] !== kinds[1] || kinds[0] !== kinds[2]) { diffs.push(`${k}: 종류 불일치 ${kinds.join('/')}`); return; }
      if (kinds[0] === 'object') {
        const ka = Object.keys(a), kb = Object.keys(b), kc = Object.keys(c);
        for (const key of ka) if (!(key in b) || !(key in c)) diffs.push(`${k ? k + '.' : ''}${key} 누락(${! (key in b) ? 'en' : 'ja'})`);
        for (const key of kb) if (!(key in a)) diffs.push(`${k ? k + '.' : ''}${key} ko 누락`);
        for (const key of kc) if (!(key in a)) diffs.push(`${k ? k + '.' : ''}${key} ko 누락`);
        for (const key of ka) if (key in b && key in c) walk(k ? k + '.' + key : key, a[key], b[key], c[key]);
      } else if (kinds[0] === 'array') {
        if (a.length !== b.length || a.length !== c.length) diffs.push(`${k}: 배열 길이 ${a.length}/${b.length}/${c.length}`);
        const n = Math.min(a.length, b.length, c.length);
        for (let i = 0; i < n; i++) walk(`${k}[${i}]`, a[i], b[i], c[i]);
      } else if (kinds[0] === 'string') {
        for (const [lang, v] of [['ko', a], ['en', b], ['ja', c]]) {
          if (v === '' && !EMPTY_ALLOW.has(k) && !EMPTY_ALLOW_SPECIFIC.has(`${w}/${lang}/${k}`)) badStr.push(`${lang}:${k} 빈 문자열`);
          if (/undefined|NaN/.test(v)) badStr.push(`${lang}:${k} '${v.slice(0, 24)}'`);
        }
        const ph = (s) => { const m = s.match(/\{[A-Za-z0-9_]+\}/g) || []; return [...new Set(m)].sort().join(','); };
        const p = [ph(a), ph(b), ph(c)];
        if (p[0] !== p[1] || p[0] !== p[2]) placeholders.push(`${k}: ${p.join(' | ')}`);
      } else if (kinds[0] === 'fn') {
        /* monthFmt 등 함수형 포맷터는 존재 여부만 확인 */
      } else if (a !== b || a !== c) {
        diffs.push(`${k}: 값 ${a}/${b}/${c}`);
      }
    }
    walk('', I.ko, I.en, I.ja);
    check(G, `${w}.key_parity`, diffs.length === 0, diffs.length ? diffs.slice(0, 5).join('; ') : 'ko/en/ja 키 집합·구조 일치');
    check(G, `${w}.values_valid`, badStr.length === 0 && placeholders.length === 0,
      badStr.length || placeholders.length ? [...badStr, ...placeholders].slice(0, 5).join('; ') : '빈 문자열·undefined·NaN·플레이스홀더 불일치 0건');
    /* T('리터럴키') 호출이 ko/en/ja 모두에 존재 */
    const src = fs.readFileSync(path.join(JS_DIR, spec.file), 'utf8');
    const keysKo = new Set(); const p = new Set();
    (function keys(o, pre) { if (o && typeof o === 'object' && !Array.isArray(o)) for (const k of Object.keys(o)) keys(o[k], pre ? pre + '.' + k : k); else p.add(pre); })(I.ko, '');
    const missing = new Set(); let m; const re = /\bT\(\s*'([A-Za-z0-9_]+)'\s*\)/g;
    while ((m = re.exec(src))) if (!p.has(m[1])) missing.add(m[1]);
    check(G, `${w}.T_keys`, missing.size === 0, missing.size ? `T() 리터럴 키 누락: ${[...missing].slice(0, 5).join(',')}` : 'T() 리터럴 키 전부 존재');
  }
  /* core.js I18N ko/en/ja 키 집합 일치 (index.html 인라인 I18N 도 동일 규칙) */
  const core = fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8');
  const iIdx = core.indexOf('const I18N = {');
  if (iIdx >= 0) {
    const bal = sliceBalanced(core, core.indexOf('{', iIdx));
    try {
      const I18N = vm.runInContext('(' + bal.text + ')', vm.createContext({ console }));
      const p = (o, pre = '', out = new Set()) => { if (o && typeof o === 'object' && !Array.isArray(o)) { for (const k of Object.keys(o)) p(o[k], pre ? pre + '.' + k : k, out); } else out.add(pre); return out; };
      const kk = p(I18N.ko), ke = p(I18N.en), kj = p(I18N.ja);
      const diff = [];
      for (const k of kk) if (!ke.has(k) || !kj.has(k)) diff.push(`누락 ${k}`);
      for (const k of ke) if (!kk.has(k)) diff.push(`ko 누락 ${k}`);
      for (const k of kj) if (!kk.has(k)) diff.push(`ko 누락 ${k}`);
      check(G, 'core_i18n.key_parity', diff.length === 0, diff.length ? diff.slice(0, 5).join('; ') : `core I18N ko/en/ja ${kk.size}키 일치`);
    } catch (e) {
      record(G, 'core_i18n.key_parity', 'FAIL', 'core I18N 추출 실패: ' + e.message);
    }
  }
}

/* ───────────────────────── Gate 31: 매뉴얼 수치 회귀 방지 (v105 · F-01~F-09) ─────────────────────────
 * 15종 정밀 감사(report.md · audit-15.json)에서 확정된 매뉴얼 불일치 5건 + 카탈로그/다국어 주의 4건을
 * 문구·데이터 수준에서 회귀 방지한다. 실제 앱 코드(core.js I18N · 각 시계 모듈 I18N · catalog.js · index.html 폴백)를
 * 그대로 읽어 검증하므로 테스트 쪽 사본 수식을 검사하지 않는다.
 */
function gate31() {
  const G = 'Gate31';
  const coreSrc = fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8');
  const htmlSrc = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const catSrc = fs.readFileSync(path.join(JS_DIR, 'catalog.js'), 'utf8');

  /* core.js I18N (ko/en/ja) 추출 */
  let CI = null;
  try {
    const iIdx = coreSrc.indexOf('const I18N = {');
    const bal = sliceBalanced(coreSrc, coreSrc.indexOf('{', iIdx));
    CI = vm.runInContext('(' + bal.text + ')', vm.createContext({ console }));
  } catch (e) { CI = null; }
  check(G, 'core_i18n.extract', !!(CI && CI.ko && CI.en && CI.ja), CI ? 'core.js I18N ko/en/ja 추출' : 'core.js I18N 추출 실패');

  /* index.html 정적 폴백(data-i18n, ko) 읽기 */
  const staticText = (key) => {
    const re = new RegExp('data-i18n="' + key + '"[^>]*>([^<]*)<');
    const m = re.exec(htmlSrc);
    return m ? m[1] : null;
  };
  /* 시계 모듈의 자체 I18N(own) + 전역 I18N(g) 읽기 */
  const OWN_I18N_OBJ = { markxx: 'MARK_I18N', dw5600: 'DW_I18N', carrera: 'CAR_I18N', nautilus: 'NAUT_I18N' };
  const modI18N = (wid) => {
    const spec = WATCH_SPECS.find((s) => s.wid === wid);
    const mod = spec ? loadModuleQuiet(spec) : null;
    if (!mod) return null;
    try {
      return { own: vm.runInContext(OWN_I18N_OBJ[wid], mod.ctx), g: vm.runInContext('I18N', mod.ctx) };
    } catch (e) { return null; }
  };
  const allOf = (mod, lang) => (!mod ? [] : [...collectStrings((mod.own && mod.own[lang]) || {}), ...collectStrings((mod.g && mod.g[lang]) || {})]);
  const clip = (s, n = 64) => String(s == null ? '' : s).replace(/\s+/g, ' ').slice(0, n);

  /* ── F-01 브라이틀링 내비타이머 B01 43 · 스틸 브레이슬릿 행 수 5열 → 7열 ── */
  if (CI) {
    const nk = (CI.ko && CI.ko.navSpecStrapV) || '', ne = (CI.en && CI.en.navSpecStrapV) || '', nj = (CI.ja && CI.ja.navSpecStrapV) || '';
    check(G, 'F01.ko', /7열/.test(nk) && !/5열/.test(nk), `ko: ${clip(nk, 70)}`);
    check(G, 'F01.en', /(?:seven-row|7-row)/i.test(ne) && !/5-row/i.test(ne), `en: ${clip(ne, 70)}`);
    check(G, 'F01.ja', /7連/.test(nj) && !/5連/.test(nj), `ja: ${clip(nj, 70)}`);
    const st = staticText('navSpecStrapV') || '';
    check(G, 'F01.index_fallback', /7열/.test(st) && !/5열/.test(st) && st === nk, `index 폴백 7열·core ko 일치: ${clip(st, 60)}`);
  } else {
    for (const id of ['F01.ko', 'F01.en', 'F01.ja', 'F01.index_fallback']) record(G, id, 'FAIL', 'core.js I18N 추출 실패');
  }

  /* ── F-02 IWC 마크 XX · 다이얼 야광 범위(분눈금·아라비아 숫자는 인쇄/비야광) ── */
  const mk = modI18N('markxx');
  if (mk) {
    const mko = allOf(mk, 'ko'), mke = allOf(mk, 'en'), mkja = allOf(mk, 'ja');
    const gk = (mk.g && mk.g.ko) || {}, ge = (mk.g && mk.g.en) || {}, gj = (mk.g && mk.g.ja) || {};
    const ok = (mk.own && mk.own.ko) || {}, oe = (mk.own && mk.own.en) || {}, oj = (mk.own && mk.own.ja) || {};
    const kFeat = (ok.featX && ok.featX.markLume && ok.featX.markLume[1]) || '';
    const kCap = (ok.caps && ok.caps.markLume && ok.caps.markLume[0]) || '';
    const eFeat = (oe.featX && oe.featX.markLume && oe.featX.markLume[1]) || '';
    const eCap = (oe.caps && oe.caps.markLume && oe.caps.markLume[0]) || '';
    const jFeat = (oj.featX && oj.featX.markLume && oj.featX.markLume[1]) || '';
    const jCap = (oj.caps && oj.caps.markLume && oj.caps.markLume[0]) || '';
    const kDial = gk.markSpecDialV || '', eDial = ge.markSpecDialV || '', jDial = gj.markSpecDialV || '';

    const badKo = mko.filter((s) => /분눈금\s*야광/.test(s) || /분눈금,\s*시·분침/.test(s));
    check(G, 'F02.ko', badKo.length === 0 && /12시 삼각형/.test(kDial) && /3·6·9·12/.test(kDial) && /(비야광|인쇄)/.test(kDial) && /시·분침/.test(kFeat) && /(비야광|인쇄)/.test(kCap),
      badKo.length ? `금지 문구 ${badKo.length}건: ${clip(badKo[0])}` : `ko 야광 범위 정정 · ${clip(kDial, 66)}`);

    const badEn = mke.filter((s) => /luminous\s+minute\s+track/i.test(s));
    check(G, 'F02.en', badEn.length === 0 && /index bars/i.test(eDial) && /non-luminous/i.test(eDial) && /index bars/i.test(eFeat) && /non-luminous/i.test(eCap),
      badEn.length ? `금지 문구 ${badEn.length}건: ${clip(badEn[0])}` : `en 야광 범위 정정 · ${clip(eDial, 66)}`);

    const badJa = mkja.filter((s) => /夜光の分目盛/.test(s) || /分目盛り、/.test(s));
    check(G, 'F02.ja', badJa.length === 0 && /インデックスバー/.test(jDial) && /非夜光/.test(jDial) && /インデックスバー/.test(jFeat) && /非夜光/.test(jCap),
      badJa.length ? `금지 문구 ${badJa.length}건: ${clip(badJa[0])}` : `ja 야광 범위 정정 · ${clip(jDial, 66)}`);
  } else {
    for (const id of ['F02.ko', 'F02.en', 'F02.ja']) record(G, id, 'FAIL', 'markxx.js 로드 실패');
  }

  /* ── F-03 카시오 G-SHOCK DW-5600E-1 · 백라이트 기능(플래시 알림)은 시보도 점멸 ── */
  const dw = modI18N('dw5600');
  if (dw) {
    const get = (lang) => {
      const o = (dw.own && dw.own[lang]) || {};
      return [((o.featX && o.featX.dwFlash) || [])[1] || '', ((o.caps && o.caps.dwFlash) || [])[1] || ''];
    };
    const [kf, kc] = get('ko'), [ef, ec] = get('en'), [jf, jc] = get('ja');
    const k = [kf, kc], e = [ef, ec], j = [jf, jc];
    const kBad = k.filter((s) => /시보[^.]{0,20}소리만|정각[^.]{0,8}소리만|알림\(시보\)[^.]{0,10}소리만/.test(s));
    check(G, 'F03.ko', kBad.length === 0 && k.every((s) => /알람·타이머/.test(s) && /시보/.test(s) && /점멸/.test(s) && /백라이트 기능/.test(s) && /플래시 알림/.test(s)),
      kBad.length ? `금지 문구: ${clip(kBad[0])}` : `ko featX·caps 모두 알람·타이머·시보 점멸`);
    const eBad = e.filter((s) => /hourly\s+(?:time\s+)?signal[^.]{0,30}only\s+(?:beeps|sounds|rings)/i.test(s) || /\(the hourly signal only beeps\)/i.test(s));
    check(G, 'F03.en', eBad.length === 0 && e.every((s) => /hourly time signal/i.test(s) && /flashes mint/i.test(s) && /backlight feature \(flash alert\)/i.test(s)),
      eBad.length ? `금지 문구: ${clip(eBad[0])}` : `en featX·caps 모두 alarm·timer·hourly time signal 점멸`);
    const jBad = j.filter((s) => /時報[^。]{0,20}(音のみ|音だけ)/.test(s) || s.includes('（時報は音のみ）'));
    check(G, 'F03.ja', jBad.length === 0 && j.every((s) => /時報/.test(s) && /点滅/.test(s) && /バックライト機能（フラッシュアラート）/.test(s)),
      jBad.length ? `금지 문구: ${clip(jBad[0])}` : `ja featX·caps 모두 アラーム・タイマー・時報 点滅`);
    check(G, 'F03.index_no_old', !/시보는 소리만|hourly signal only beeps|時報は音のみ/.test(htmlSrc), 'index.html 옛 시보 소리만 문구 0건');
  } else {
    for (const id of ['F03.ko', 'F03.en', 'F03.ja', 'F03.index_no_old']) record(G, id, 'FAIL', 'dw5600.js 로드 실패');
  }

  /* ── F-04 시티즌 아테사 F950 · 무게 109g · 케이스 44.0×15.1mm ── */
  if (CI) {
    for (const lang of ['ko', 'en', 'ja']) {
      const v = (CI[lang] && CI[lang].specWRV) || '';
      check(G, `F04.weight.${lang}`, /109\s*g/.test(v) && !/100\s*g/.test(v), `${lang} specWRV: ${clip(v, 44)}`);
    }
    const caseOk = ['ko', 'en', 'ja'].every((lang) => {
      const cv = (CI[lang] && CI[lang].specCaseV) || '';
      return /44\.0/.test(cv) && /15\.1/.test(cv) && !!(CI[lang] && CI[lang].specCaseL);
    });
    check(G, 'F04.case_size', caseOk, `ko: ${clip(CI.ko.specCaseV, 34)} · en: ${clip(CI.en.specCaseV, 34)} · ja: ${clip(CI.ja.specCaseV, 34)}`);
    const swr = staticText('specWRV') || '', scv = staticText('specCaseV') || '';
    check(G, 'F04.index_fallback', /109g/.test(swr) && !/100g/.test(swr) && swr === CI.ko.specWRV && /44\.0/.test(scv) && /15\.1/.test(scv) && scv === CI.ko.specCaseV,
      `index 폴백 무게·케이스 행 core ko 일치`);
  } else {
    for (const id of ['F04.weight.ko', 'F04.weight.en', 'F04.weight.ja', 'F04.case_size', 'F04.index_fallback']) record(G, id, 'FAIL', 'core.js I18N 추출 실패');
  }

  /* ── F-05 태그호이어 까레라 · 국제보증 2년 + My TAG Heuer 등록 시 3년 연장(총 5년) ── */
  if (CI) {
    const ck = (CI.ko && CI.ko.carSpecFuncV) || '', ce = (CI.en && CI.en.carSpecFuncV) || '', cj = (CI.ja && CI.ja.carSpecFuncV) || '';
    check(G, 'F05.ko', ck.includes('국제보증 2년') && ck.includes('My TAG Heuer') && ck.includes('3년') && ck.includes('총 5년') && !/보증 5년\s*$/.test(ck), `ko: ${clip(ck.slice(-60), 60)}`);
    check(G, 'F05.en', /international warranty/i.test(ce) && /2 years/i.test(ce) && ce.includes('My TAG Heuer') && /3-year/i.test(ce) && /5 years total/i.test(ce), `en: ${clip(ce.slice(-70), 70)}`);
    check(G, 'F05.ja', cj.includes('国際保証2年') && cj.includes('My TAG Heuer') && cj.includes('3年') && cj.includes('計5年'), `ja: ${clip(cj.slice(-46), 46)}`);
    const cst = staticText('carSpecFuncV') || '';
    check(G, 'F05.index_fallback', cst === ck && cst.includes('국제보증 2년') && cst.includes('My TAG Heuer'), 'index 폴백 carSpecFuncV core ko 일치');
    const car = modI18N('carrera');
    if (car) {
      const care = (l) => ((car.own && car.own[l] && car.own[l].caps && car.own[l].caps.carService) || [])[2] || '';
      const ck2 = care('ko'), ce2 = care('en'), cj2 = care('ja');
      const careOk = ck2.includes('국제보증') && ck2.includes('2년') && ck2.includes('My TAG Heuer') && ck2.includes('3년') && ck2.includes('총 5년')
        && /international warranty/i.test(ce2) && /2 years/i.test(ce2) && /3 years/i.test(ce2) && /5 years total/i.test(ce2) && ce2.includes('My TAG Heuer')
        && cj2.includes('国際保証') && cj2.includes('2年') && cj2.includes('My TAG Heuer') && cj2.includes('3年') && cj2.includes('計5年');
      check(G, 'F05.care_copy', careOk, `carrera CARE 3언어 보증 조건 문구 일치`);
    } else record(G, 'F05.care_copy', 'FAIL', 'carrera.js 로드 실패');
  } else {
    for (const id of ['F05.ko', 'F05.en', 'F05.ja', 'F05.index_fallback', 'F05.care_copy']) record(G, id, 'FAIL', 'core.js I18N 추출 실패');
  }

  /* ── F-06/F-07 catalog.js · 노틸러스 324 S C (2006~2019) · F950 case 44mm ── */
  let CAT = null;
  try {
    const ci = catSrc.indexOf('const CATALOG = ');
    const cb = sliceBalanced(catSrc, catSrc.indexOf('[', ci));
    CAT = JSON.parse(cb.text);
  } catch (e) { CAT = null; }
  check(G, 'catalog.parse', Array.isArray(CAT) && CAT.length === 152, CAT ? `catalog ${CAT.length} 모델 파싱` : 'catalog 파싱 실패');
  if (Array.isArray(CAT)) {
    const pp = CAT.find((m) => m.id === 'pp-5711');
    const cal = (pp && pp.cal) || '';
    check(G, 'F06.catalog_year', /324 S C \(2006~2019\)/.test(cal) && !/2010~2018/.test(cal) && /26-330 S C/.test(cal), `pp-5711 cal: ${clip(cal, 64)}`);
    const f9 = CAT.find((m) => m.id === 'f950');
    check(G, 'F07.catalog_case', !!f9 && f9.case === '44mm', `f950 case: ${clip(f9 && f9.case, 20)}`);
    check(G, 'F06.no_old_year_any', !CAT.some((m) => /324 S C \(2010~2018\)/.test(m.cal || '')), 'catalog 전체 324 S C (2010~2018) 0건');
  } else {
    for (const id of ['F06.catalog_year', 'F07.catalog_case', 'F06.no_old_year_any']) record(G, id, 'FAIL', 'catalog 파싱 실패');
  }

  /* ── F-08 파텍필립 노틸러스 · ja 스펙 후기형 26-330 S C만 해킹 명시 ── */
  const nt = modI18N('nautilus');
  if (nt) {
    const nk = (nt.g && nt.g.ko && nt.g.ko.nautSpecFuncV) || '';
    const nen = (nt.g && nt.g.en && nt.g.en.nautSpecFuncV) || '';
    const nja = (nt.g && nt.g.ja && nt.g.ja.nautSpecFuncV) || '';
    check(G, 'F08.nautilus_ja_hacking', /秒針停止（後期型 26-330 S C のみ）/.test(nja) && !/秒針停止（ハッキング）/.test(nja), `ja: ${clip(nja, 68)}`);
    check(G, 'F08.hacking_condition_all_langs', /후기형\s*26-330 S C만/.test(nk) && /later 26-330 S C only/i.test(nen) && /後期型 26-330 S C のみ/.test(nja), 'ko·en·ja 모두 후기형 26-330 S C만 조건 명시');
  } else {
    for (const id of ['F08.nautilus_ja_hacking', 'F08.hacking_condition_all_langs']) record(G, id, 'FAIL', 'nautilus.js 로드 실패');
  }

  /* ── F-09 IWC 마크 XX · ja 글라스 표기 ドーム型 → 凸型 통일 ── */
  if (mk) {
    const mja = (mk.g && mk.g.ja) || {};
    const wb = mja.markWarnBody || '';
    const caseV = mja.markSpecCaseV || '';
    const anyDome = allOf(mk, 'ja').filter((s) => /ドーム型/.test(s));
    check(G, 'F09.markxx_ja_glass', /凸型/.test(wb) && /凸型サファイアクリスタル/.test(wb) && /凸型サファイアクリスタル/.test(caseV) && anyDome.length === 0,
      anyDome.length ? `ドーム型 잔존 ${anyDome.length}건` : `ja markWarnBody·markSpecCaseV 모두 凸型サファイアクリスタル`);
  } else {
    record(G, 'F09.markxx_ja_glass', 'FAIL', 'markxx.js 로드 실패');
  }
}

/* ───────────────────────── Gate 32: 중복 DOM id · 중복 블록 전수 0 (v106) ─────────────────────────
 * v105에서 발견된 중복을 재발 방지한다:
 *  ① BB58 ADJUST 화면에 회전 베젤·용두·방수 그리드가 두 번 표시됨(bbAdjGrid 블록 2중 · id 3종 2중)
 *  ② sub·moon·ro·car·nav CARE 체크리스트 패널이 두 번 표시됨(careMeta_* id 21종 2중)
 *  ③ SVG 그라디언트 subHub 와 허브 이미지 subHub 의 id 충돌
 * 실제 f950/index.html 원문을 태그 단위로 훑어(id 속성 · url(#…) 참조) 검사한다.
 *  · index.html 전체 DOM id 중복 0건 + url(#id) 참조가 정확히 1개 id로 해석
 *  · 15종 ADJUST(#adjFixed) — 시계별로 보이는 .adj-grid 정확히 1개, 그리드 안 라벨/값 셀 중복 0건
 *  · .adj-grid 블록끼리 클래스 조합·내용 서명 중복 0건
 *  · 15종 CARE(#sheetCare) — 시계별 체크리스트 패널 1개 · 스펙 표 1개
 */
const HTML_VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function htmlTokenize(html) {
  const tokens = [];
  const n = html.length;
  const lc = html.toLowerCase();
  let i = 0;
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt < 0) break;
    if (html.startsWith('<!--', lt)) { const e = html.indexOf('-->', lt + 4); i = e < 0 ? n : e + 3; continue; }
    if (html.startsWith('<![CDATA[', lt)) { const e = html.indexOf(']]>', lt + 9); i = e < 0 ? n : e + 3; continue; }
    if (html[lt + 1] === '!' || html[lt + 1] === '?') { const e = html.indexOf('>', lt + 2); i = e < 0 ? n : e + 1; continue; }
    let j = lt + 1, q = null;
    while (j < n) {
      const ch = html[j];
      if (q) { if (ch === q) q = null; }
      else if (ch === '"' || ch === "'") q = ch;
      else if (ch === '>') break;
      j++;
    }
    const raw = html.slice(lt + 1, j);
    const closeM = /^\/\s*([a-zA-Z][\w:-]*)/.exec(raw);
    if (closeM) {
      tokens.push({ tag: closeM[1].toLowerCase(), close: true, selfClose: false, start: lt, end: j + 1, attrs: {} });
      i = j + 1; continue;
    }
    const openM = /^([a-zA-Z][\w:-]*)/.exec(raw);
    if (openM) {
      const tag = openM[1].toLowerCase();
      const attrText = raw.slice(openM[0].length);
      const attrs = {};
      const attrRe = /([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let am;
      while ((am = attrRe.exec(attrText))) {
        const k = am[1].toLowerCase();
        if (!(k in attrs)) attrs[k] = am[2] !== undefined ? am[2] : (am[3] !== undefined ? am[3] : (am[4] !== undefined ? am[4] : ''));
      }
      const selfClose = /\/\s*$/.test(raw) || HTML_VOID_TAGS.has(tag);
      tokens.push({ tag, close: false, selfClose, start: lt, end: j + 1, attrs });
      i = j + 1;
      if (!selfClose && (tag === 'script' || tag === 'style')) {
        const c = lc.indexOf('</' + tag, i);
        i = c < 0 ? n : c;
      }
      continue;
    }
    i = lt + 1;
  }
  return tokens;
}

function htmlFindClose(tokens, idx) {
  const tag = tokens[idx].tag;
  let depth = 0;
  for (let k = idx; k < tokens.length; k++) {
    const t = tokens[k];
    if (t.tag !== tag) continue;
    if (t.close) { depth--; if (depth === 0) return k; }
    else if (!t.selfClose) depth++;
  }
  return -1;
}

function htmlLineIndex(html) {
  const starts = [0];
  for (let i = 0; i < html.length; i++) if (html.charCodeAt(i) === 10) starts.push(i + 1);
  return (pos) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= pos) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
}

function htmlNormText(s) {
  return String(s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

function gate32() {
  const G = 'Gate32';
  const html = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const tokens = htmlTokenize(html);
  const lineAt = htmlLineIndex(html);
  const classOf = (t) => (t.attrs.class || '').split(/\s+/).filter(Boolean);

  /* 요소 id → 등장 목록 */
  const idHits = new Map();
  for (const t of tokens) {
    if (t.close) continue;
    const id = t.attrs.id;
    if (!id) continue;
    if (!idHits.has(id)) idHits.set(id, []);
    idHits.get(id).push({ line: lineAt(t.start), tag: t.tag });
  }
  const dupIds = [...idHits.entries()].filter(([, v]) => v.length > 1);
  check(G, 'id_unique', dupIds.length === 0,
    dupIds.length
      ? `중복 id ${dupIds.length}종: ${dupIds.slice(0, 8).map(([k, v]) => `${k}×${v.length}(L${v.map((x) => x.line).join(',L')})`).join('; ')}`
      : `DOM id ${idHits.size}종 모두 1회씩`);

  /* url(#id) 참조가 정확히 1개 요소로 해석되는지 (SVG 그라디언트·필터 포함) */
  const refs = new Set();
  const refRe = /url\(\s*#([^)\s]+)\s*\)/g;
  let rm;
  while ((rm = refRe.exec(html))) refs.add(rm[1]);
  const badRefs = [...refs].filter((r) => (idHits.get(r) || []).length !== 1);
  check(G, 'svg_ref_unique', badRefs.length === 0,
    badRefs.length ? `url(#…) 대상이 0개/2개 이상: ${badRefs.slice(0, 8).join(', ')}` : `url(#…) 참조 ${refs.size}종 모두 id 1회로 해석`);

  /* v105에서 깨졌던 핵심 id 가 정확히 1회씩 존재 */
  const keyIds = ['bbAdjGrid', 'bbAdjBezel', 'bbAdjCrownV', 'subHub', 'subHubGrad',
    'careMeta_sub_crown', 'careMeta_moon_water', 'careMeta_ro_crown', 'careMeta_car_crown', 'careMeta_nav_crown',
    'careMeta_sub_overhaul', 'careMeta_moon_service', 'careMeta_ro_overhaul', 'careMeta_car_service', 'careMeta_nav_service'];
  const missingKey = keyIds.filter((k) => (idHits.get(k) || []).length !== 1);
  check(G, 'key_ids_once', missingKey.length === 0,
    missingKey.length ? `1회가 아닌 핵심 id: ${missingKey.join(', ')}` : `핵심 id ${keyIds.length}종 각 1회`);

  /* 시계별로 보이는 *-only 클래스 (CSS 표시 규칙과 동일: 허용 목록에 없는 only 토큰이 하나라도 있으면 숨김) */
  const WATCH_ONLY = {
    f950: ['f950-only'],
    seiko: ['spb-only', 'spb143-only'],
    sub: ['spb-only', 'sub-only'],
    moon: ['moon-only'],
    royal: ['ro-only'],
    carrera: ['car-only'],
    pepsi: ['pepsi-only'],
    snowflake: ['snow-only'],
    nautilus: ['nautilus-only'],
    tankmust: ['tank-only'],
    markxx: ['markxx-only'],
    navitimer: ['nav-only'],
    bb58: ['bb-only', 'bb58-only'],
    smp300: ['smp-only'],
    overseas: ['ovs-only'],
    reverso: ['rev-only'],
    longines: ['lng-only'],
    dw5600: ['dw-only'],
  };
  const visibleFor = (classes, wid) => {
    const allow = WATCH_ONLY[wid] || [];
    return classes.filter((c) => c.endsWith('-only')).every((c) => allow.includes(c));
  };
  const findByIdx = (id) => tokens.findIndex((t) => !t.close && t.attrs.id === id);
  const wids = WATCH_SPECS.map((s) => s.wid);

  /* ── ADJUST(#adjFixed): 시계별 보이는 .adj-grid 1개 · 라벨/값 셀 중복 0 · 블록 서명 중복 0 ── */
  const adjIdx = findByIdx('adjFixed');
  const adjClose = adjIdx >= 0 ? htmlFindClose(tokens, adjIdx) : -1;
  check(G, 'adjust.present', adjIdx >= 0 && adjClose > adjIdx, adjIdx >= 0 && adjClose > adjIdx ? `#adjFixed L${lineAt(tokens[adjIdx].start)}` : '#adjFixed 없음');
  const adjGrids = [];
  if (adjIdx >= 0 && adjClose > adjIdx) {
    for (let k = adjIdx + 1; k < adjClose; k++) {
      const t = tokens[k];
      if (t.close || !classOf(t).includes('adj-grid')) continue;
      const c = htmlFindClose(tokens, k);
      if (c < 0) continue;
      const cells = [];
      for (let m = k + 1; m < c; m++) {
        const ct = tokens[m];
        if (ct.close || !classOf(ct).includes('adj-cell')) continue;
        const cc = htmlFindClose(tokens, m);
        if (cc < 0) continue;
        const ch = html.slice(ct.end, tokens[cc].start);
        const labTag = /<div[^>]*class="[^"]*\badj-label\b[^"]*"[^>]*>/.exec(ch);
        const labM = /<div[^>]*class="[^"]*\badj-label\b[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(ch);
        const valM = /<div[^>]*class="[^"]*\badj-val\b[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(ch);
        const keyM = labTag ? /data-i18n="([^"]*)"/.exec(labTag[0]) : null;
        cells.push({
          line: lineAt(ct.start),
          key: keyM ? keyM[1] : '',
          label: htmlNormText(labM ? labM[1] : ''),
          value: htmlNormText(valM ? valM[1] : ''),
        });
        m = cc;
      }
      const sig = cells.map((c) => `${c.key}|${c.label}|${c.value}`).join(' ~ ');
      adjGrids.push({ line: lineAt(t.start), id: t.attrs.id || '', classes: classOf(t), cells, sig });
      k = c;
    }
  }
  const gridClassSig = adjGrids.map((g) => g.classes.filter((c) => c.endsWith('-only')).sort().join('+') + '#' + g.cells.map((c) => c.key).join(','));
  const dupGridClass = [...new Set(gridClassSig.filter((s, i) => gridClassSig.indexOf(s) !== i))];
  const dupGridSig = adjGrids.filter((g, i) => adjGrids.findIndex((x) => x.sig === g.sig) !== i).map((g) => `L${g.line}`);
  check(G, 'adj_grid_blocks_unique', adjGrids.length > 0 && dupGridClass.length === 0 && dupGridSig.length === 0,
    dupGridClass.length || dupGridSig.length
      ? `같은 시계·같은 내용의 .adj-grid 중복: ${dupGridClass.join(', ')} ${dupGridSig.join(',')}`
      : `.adj-grid ${adjGrids.length}개 블록 모두 시계·내용이 서로 다름`);

  for (const wid of wids) {
    const vis = adjGrids.filter((g) => visibleFor(g.classes, wid));
    check(G, `adj.${wid}.single_grid`, vis.length === 1,
      vis.length === 1
        ? `${wid}: .adj-grid 1개 (${vis[0].cells.length}셀 · L${vis[0].line})`
        : `${wid}: 보이는 .adj-grid ${vis.length}개 (기대 1개) L${vis.map((g) => g.line).join(',L')}`);
    const cells = vis.flatMap((g) => g.cells);
    const sigs = cells.map((c) => `${c.label}=${c.value}`);
    const dupSig = [...new Set(sigs.filter((s, i) => sigs.indexOf(s) !== i))];
    const labels = cells.map((c) => c.label);
    const dupLab = [...new Set(labels.filter((s, i) => labels.indexOf(s) !== i))];
    const keys = cells.map((c) => c.key).filter(Boolean);
    const dupKey = [...new Set(keys.filter((s, i) => keys.indexOf(s) !== i))];
    check(G, `adj.${wid}.no_dup_cells`, vis.length === 1 && cells.length > 0 && dupSig.length === 0 && dupLab.length === 0 && dupKey.length === 0,
      dupSig.length || dupLab.length || dupKey.length
        ? `${wid}: 중복 셀 ${dupSig.slice(0, 3).join(' / ')}${dupLab.length ? ' · 중복 라벨 ' + dupLab.join(', ') : ''}${dupKey.length ? ' · 중복 키 ' + dupKey.join(', ') : ''}`
        : `${wid}: 라벨 ${labels.length}개·값 중복 0`);
  }
  const unclaimedAdj = adjGrids.filter((g) => !wids.some((w) => visibleFor(g.classes, w)));
  check(G, 'adj.all_grids_claimed', adjGrids.length > 0 && unclaimedAdj.length === 0,
    unclaimedAdj.length === 0
      ? `.adj-grid ${adjGrids.length}개 모두 시계 매핑에 포함`
      : `시계 매핑에 없는 .adj-grid ${unclaimedAdj.length}개 (L${unclaimedAdj.map((g) => g.line).join(',L')})`);

  /* ── CARE(#sheetCare): 시계별 체크리스트 패널 1개 · 스펙 표 1개 ── */
  const careIdx = findByIdx('sheetCare');
  const careClose = careIdx >= 0 ? htmlFindClose(tokens, careIdx) : -1;
  check(G, 'care.present', careIdx >= 0 && careClose > careIdx, careIdx >= 0 && careClose > careIdx ? `#sheetCare L${lineAt(tokens[careIdx].start)}` : '#sheetCare 없음');
  const carePanels = [];
  if (careIdx >= 0 && careClose > careIdx) {
    for (let k = careIdx + 1; k < careClose; k++) {
      const t = tokens[k];
      if (t.close || !classOf(t).includes('panel-card')) continue;
      const c = htmlFindClose(tokens, k);
      if (c < 0) continue;
      const inner = html.slice(t.end, tokens[c].start);
      carePanels.push({
        line: lineAt(t.start),
        classes: classOf(t),
        rows: (inner.match(/class="[^"]*\bcheck-row\b/g) || []).length,
        spec: /class="[^"]*\bspec-table\b/.test(inner),
      });
      k = c;
    }
  }
  for (const wid of wids) {
    const vis = carePanels.filter((p) => visibleFor(p.classes, wid));
    const lists = vis.filter((p) => p.rows > 0);
    const specs = vis.filter((p) => p.spec);
    check(G, `care.${wid}.single_checklist`, lists.length === 1,
      lists.length === 1
        ? `${wid}: CARE 체크리스트 1개 (${lists[0].rows}항목 · L${lists[0].line})`
        : `${wid}: CARE 체크리스트 패널 ${lists.length}개 (기대 1개) L${lists.map((p) => p.line).join(',L')}`);
    check(G, `care.${wid}.single_spec`, specs.length === 1,
      specs.length === 1 ? `${wid}: 스펙 표 1개 (L${specs[0].line})` : `${wid}: 스펙 표 ${specs.length}개 (기대 1개) L${specs.map((p) => p.line).join(',L')}`);
  }
  const orphanPanels = carePanels.filter((p) => !wids.some((w) => visibleFor(p.classes, w)));
  check(G, 'care.all_panels_claimed', orphanPanels.length === 0,
    orphanPanels.length === 0
      ? `panel-card ${carePanels.length}개 모두 시계 매핑에 포함`
      : `시계 매핑에 없는 panel-card ${orphanPanels.length}개 (L${orphanPanels.map((p) => p.line).join(',L')})`);
}

/* ───────────────────────── Gate 33: 홈 브랜드 실물 썸네일 · 헤더 LIVE 카운트 동적 일치 (v107) ─────────────────────────
 * v106 라이브 홈에서 확인된 결함 2건을 재발 방지한다:
 *  ① 실동작 시계가 있는데도 CAT_BRANDS 에 thumb 가 없어 브랜드 카드 오른쪽이 빈 엠블럼으로 표시됨
 *     (파텍필립·까르띠에·IWC·브라이틀링·그랜드 세이코·튜더 6곳)
 *  ② 실동작 15종인데 헤더 배지가 '12 LIVE' 로 하드코딩돼 있었음
 * 실제 f950/js/catalog.js 를 Node vm 샌드박스에서 통째로 실행해 검사한다(테스트 쪽 사본 수치가 아니라
 * 앱 코드의 CAT_BRANDS · CATALOG · syncHdrLivePill · renderBrandHome 을 그대로 읽는다).
 *  · 실동작(live) 모델이 있는 브랜드는 모두 thumb 보유 · thumbs/*.webp 파일 존재(3KB 이상) ·
 *    그 브랜드 실동작 모델의 썸네일과 동일 · sw.js 프리캐시 등록
 *  · 실동작 모델이 없는 브랜드(vc·jlc·longines)는 thumb 없음(엠블럼 유지)
 *  · 렌더된 홈 카드(.bc-visual)에 실동작 브랜드 전부 실물 <img src="thumbs/…"> 가 뜬다
 *  · index.html 정적 헤더 배지 텍스트 == 실제 live 수 + ' LIVE' · index.html 안 다른 'N LIVE' 하드코딩 0건
 *  · 렌더 후 헤더 배지 == 실제 live 수 · CATALOG 에 실동작 모델을 1개 추가하면 '16 LIVE' 로 따라오고
 *    되돌리면 원래 수로 복귀(동적 계산 증명 — 하드코딩이면 실패) · catalog.js 안 'NN LIVE' 숫자 리터럴 0건
 */
function gate33() {
  const G = 'Gate33';
  const catSrc = fs.readFileSync(path.join(JS_DIR, 'catalog.js'), 'utf8');
  const html = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const swSrc = fs.readFileSync(path.join(F950_DIR, 'sw.js'), 'utf8');

  /* catalog.js 전체를 실제 앱 코드 그대로 vm 샌드박스에서 실행 */
  const els = new Map();
  const mk33 = (id) => ({
    id, style: {}, dataset: {}, textContent: '', innerHTML: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    querySelector() { return null; }, querySelectorAll() { return []; },
    getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0, right: 0, bottom: 0 }; },
    addEventListener() {}, removeEventListener() {}, setAttribute() {}, getAttribute() { return null; },
    scrollTo() {}, scrollLeft: 0, offsetWidth: 100, clientWidth: 100, offsetParent: null,
  });
  const doc33 = {
    getElementById(id) { if (!els.has(id)) els.set(id, mk33(id)); return els.get(id); },
    querySelector() { return null; }, querySelectorAll() { return []; },
    body: mk33('body'), documentElement: mk33('html'),
    addEventListener() {}, removeEventListener() {}, createElement() { return mk33('new'); },
  };
  const sb33 = {
    console, Math, JSON, Object, Array, String, Number, Boolean, Error, Date, WeakMap, Set, Map, RegExp, parseInt, parseFloat, isNaN,
    document: doc33, navigator: { vibrate() {} },
    localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0,
    getComputedStyle: () => ({ fontSize: '10px' }),
    lang: 'ko', activeWatchId: 'f950', DEV_UNLOCK_ALL: true,
    t: (k) => k, hapticTap() {}, toast() {}, logWatchEvent() {}, syncFavBtn() {}, addEventListener() {}, fitBrandWords() {},
  };
  sb33.window = sb33; sb33.globalThis = sb33;

  let ctx33 = null, CAT_BRANDS33 = null, CATALOG33 = null, loadErr = '';
  try {
    ctx33 = vm.createContext(sb33);
    vm.runInContext(catSrc, ctx33, { filename: 'catalog.js#Gate33' });
    CAT_BRANDS33 = vm.runInContext('CAT_BRANDS', ctx33);
    CATALOG33 = vm.runInContext('CATALOG', ctx33);
  } catch (e) { loadErr = e.message; }
  check(G, 'catalog.load', Array.isArray(CAT_BRANDS33) && Array.isArray(CATALOG33),
    Array.isArray(CAT_BRANDS33) && Array.isArray(CATALOG33) ? `catalog.js 실행: 브랜드 ${CAT_BRANDS33.length} · 모델 ${CATALOG33.length}` : `catalog.js 로드 실패: ${loadErr}`);
  if (!Array.isArray(CAT_BRANDS33) || !Array.isArray(CATALOG33)) return;

  const liveModels = CATALOG33.filter((m) => !!m.live);
  const liveN = liveModels.length;
  const expected = liveN + ' LIVE';
  check(G, 'live_total', liveN > 0, `실동작(live) 모델 ${liveN}종`);

  /* ① 브랜드 카드 썸네일 — 실동작 브랜드는 thumb 필수 + 실제 파일 + 그 브랜드 실동작 모델 썸네일과 동일 + 프리캐시 */
  const liveBrandKeys = [...new Set(liveModels.map((m) => m.brand))];
  const badBrands = [];
  for (const key of liveBrandKeys) {
    const b = CAT_BRANDS33.find((x) => x.key === key);
    if (!b) { badBrands.push(`${key}: CAT_BRANDS에 없음`); continue; }
    const th = b.thumb || '';
    if (!th) { badBrands.push(`${key}: thumb 없음`); continue; }
    if (!/^thumbs\/[a-z0-9_-]+\.webp$/.test(th)) { badBrands.push(`${key}: thumb 경로 형식 이상(${th})`); continue; }
    const fp = path.join(F950_DIR, th);
    if (!fs.existsSync(fp)) { badBrands.push(`${key}: 파일 없음(${th})`); continue; }
    const sz = fs.statSync(fp).size;
    if (sz < 3000) { badBrands.push(`${key}: 파일 너무 작음(${th} ${sz}B)`); continue; }
    const mine = liveModels.filter((m) => m.brand === key && m.thumb);
    if (!mine.some((m) => m.thumb === th)) { badBrands.push(`${key}: ${th} 가 이 브랜드 실동작 모델 썸네일(${mine.map((m) => m.thumb).join(',') || '없음'})과 다름`); continue; }
    if (!swSrc.includes("'./" + th + "'")) badBrands.push(`${key}: sw.js 프리캐시에 ./${th} 없음`);
  }
  check(G, 'brand.thumb_all_live_brands', badBrands.length === 0,
    badBrands.length ? `썸네일 누락/불일치 ${badBrands.length}곳: ${badBrands.join('; ')}`
      : `실동작 브랜드 ${liveBrandKeys.length}곳 모두 thumb 파일·모델 썸네일 일치·sw 프리캐시 등록`);

  /* 실동작 모델이 없는 브랜드는 엠블럼 유지(thumb 없음) */
  const deadBrands = CAT_BRANDS33.filter((b) => !liveModels.some((m) => m.brand === b.key));
  const deadWithThumb = deadBrands.filter((b) => b.thumb);
  check(G, 'brand.no_live_keeps_emblem', deadWithThumb.length === 0,
    deadWithThumb.length ? `실동작 없는 브랜드에 thumb: ${deadWithThumb.map((b) => b.key + '=' + b.thumb).join(', ')}`
      : `실동작 없는 브랜드 ${deadBrands.length}곳(${deadBrands.map((b) => b.key).join('·')}) 모두 엠블럼 유지`);

  /* ② 렌더된 홈 카드에 실동작 브랜드 전부 실물 썸네일 img (엠블럼 bc-plate 아님) */
  let rendOk = false, rendDetail = '';
  const noImg = [];
  try {
    vm.runInContext('renderBrandHome()', ctx33);
    const listHtml = String(els.get('brandList').innerHTML || '');
    const cards = listHtml.split('<article class="bcard').slice(1);
    for (const key of liveBrandKeys) {
      const card = cards.find((c) => c.includes('data-brand="' + key + '"'));
      if (!card) { noImg.push(`${key}: 카드 없음`); continue; }
      const mm = /<span class="bc-visual"><img src="([^"]+)"/.exec(card);
      const b = CAT_BRANDS33.find((x) => x.key === key);
      if (!mm) { noImg.push(`${key}: 실물 썸네일 img 없음` + (/bc-plate/.test(card) ? ' (엠블럼 bc-plate)' : '')); continue; }
      if (mm[1] !== (b && b.thumb)) noImg.push(`${key}: 렌더 src(${mm[1]}) != CAT_BRANDS.thumb(${b && b.thumb})`);
    }
    rendOk = noImg.length === 0 && cards.length === CAT_BRANDS33.length;
    rendDetail = rendOk ? `홈 카드 ${cards.length}개 · 실동작 브랜드 ${liveBrandKeys.length}곳 모두 bc-visual 실물 img`
      : `홈 카드 ${cards.length}개/${CAT_BRANDS33.length} · 문제: ${noImg.join('; ')}`;
  } catch (e) { rendDetail = `renderBrandHome 예외: ${e.message}`; }
  check(G, 'home.render_thumb_img', rendOk, rendDetail);

  /* ③ index.html 정적 헤더 배지 — 실제 live 수와 일치, 다른 'N LIVE' 하드코딩 0건 */
  const tokens33 = htmlTokenize(html);
  const pillIdx = tokens33.findIndex((t) => !t.close && t.attrs.id === 'hdrLivePill');
  let pillStatic = '';
  if (pillIdx >= 0) {
    const pillClose = htmlFindClose(tokens33, pillIdx);
    if (pillClose > pillIdx) pillStatic = htmlNormText(html.slice(tokens33[pillIdx].end, tokens33[pillClose].start));
  }
  check(G, 'pill.static_text', pillIdx >= 0 && pillStatic === expected,
    pillIdx >= 0 ? `index.html 헤더 배지 "${pillStatic}" (실동작 ${liveN}종 → 기대 "${expected}")` : 'index.html #hdrLivePill 없음');
  const liveTexts = html.match(/\b\d+\s*LIVE\b/g) || [];
  const staleStatic = liveTexts.filter((s) => s.replace(/\s+/g, ' ') !== expected);
  check(G, 'pill.no_stale_static', liveTexts.length === 1 && staleStatic.length === 0,
    liveTexts.length === 1 && staleStatic.length === 0 ? `index.html 'N LIVE' 하드코딩 1곳 = "${expected}" 뿐`
      : `index.html 'N LIVE' 텍스트 ${liveTexts.length}곳: ${liveTexts.join(', ')} (기대 1곳 "${expected}")`);

  /* catalog.js 안에 'NN LIVE' 숫자 리터럴 금지(동적 계산만 허용) + renderBrandHome 이 syncHdrLivePill 을 부르는지 */
  const litMatch = /(['"`])\s*\d+\s+LIVE\s*\1/.exec(catSrc);
  check(G, 'pill.no_hardcoded_literal', !litMatch, litMatch ? `catalog.js 에 숫자 리터럴 ${litMatch[0]}` : "catalog.js 'NN LIVE' 숫자 리터럴 0건");
  let callsSync = false, body33 = '';
  const rbhIdx = catSrc.indexOf('function renderBrandHome(');
  if (rbhIdx >= 0) {
    const bo = catSrc.indexOf('{', rbhIdx);
    const bl = bo >= 0 ? sliceBalanced(catSrc, bo) : null;
    body33 = bl ? bl.text : '';
    callsSync = /syncHdrLivePill\s*\(\s*\)\s*;/.test(body33);
  }
  check(G, 'pill.render_calls_sync', callsSync, callsSync ? 'renderBrandHome → syncHdrLivePill() 호출' : 'renderBrandHome 이 syncHdrLivePill() 을 부르지 않음');

  /* ④ 동적 계산 증명 — 렌더 직후 == 실제 수, CATALOG 에 실동작 1개 추가 → (liveN+1) LIVE, 되돌림 → expected */
  const txtEl = els.get('hdrLiveText');
  const before = txtEl ? String(txtEl.textContent) : '';
  let plus = '', after = '', dynErr = '';
  try {
    const extra = { id: '__gate33_extra_live__', brand: liveBrandKeys[0], line: 'Gate33', cat: 'dive', name: 'Gate33 Extra Live' };
    CATALOG33.push(extra);
    extra.live = 'gate33extra';
    vm.runInContext('renderBrandHome()', ctx33);
    plus = txtEl ? String(txtEl.textContent) : '';
    CATALOG33.pop();
    vm.runInContext('renderBrandHome()', ctx33);
    after = txtEl ? String(txtEl.textContent) : '';
  } catch (e) { dynErr = e.message; }
  check(G, 'pill.dynamic_after_render', before === expected,
    dynErr ? `예외: ${dynErr}` : `렌더 후 헤더 배지 "${before}" (기대 "${expected}")`);
  check(G, 'pill.dynamic_follows_catalog', plus === (liveN + 1) + ' LIVE' && after === expected,
    dynErr ? `예외: ${dynErr}` : `실동작 +1 → "${plus}" (기대 "${liveN + 1} LIVE") · 되돌림 → "${after}" (기대 "${expected}")`);
}


/* ───────────────────────── Gate 34: GPT @Browser 검수 5건 + 홈 썸네일 자산 회귀 방지 (v110) ─────────────────────────
 * 데스크탑 GPT @Browser 전수 검수(v105)에서 미해결로 남은 5건을 실제 앱 코드 기준으로 재발 방지한다:
 *  ① SPB143 날짜 역방향 변경 제거 — 6R35 공식 순서대로 1단 반시계(dir<0)만 +1일, 시계 방향(dir>0)은 무효 토스트
 *  ② G-SHOCK DW-5600 — ALM(알람) 모드 B 길게 라벨/동작 분리(모드별 라벨·aria + 실제 동작 일치)
 *  ③ 모델 전환 시 이전 시계 토스트 텍스트·타이머·aria-live 즉시 초기화(resetToast → setActiveWatch)
 *  ④ 17종 스펙 항목명 ↔ 값 정합성 — 방수/무게/항자성/유리 라벨과 값이 1:1 일치(공통 specWRL 오용 0)
 *  ⑤ BB58(+SMP300·Navitimer) CARE 체크리스트 careMeta_* 누락 0 — 모든 careMeta_* id 가 CARE_DEFS 에 존재
 *  + 홈 브랜드 썸네일 17종: 카탈로그 thumb 경로·실제 파일 존재·sw 프리캐시 등록(투명 alpha 픽셀 검사는 audit-watchbox.py)
 */
function gate34() {
  const G = 'Gate34';
  const core = fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8');
  const html = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const swSrc = fs.readFileSync(path.join(F950_DIR, 'sw.js'), 'utf8');
  const appSrc = fs.readFileSync(path.join(JS_DIR, 'app.js'), 'utf8');
  const spbSrc = fs.readFileSync(path.join(WATCH_DIR, 'spb143.js'), 'utf8');
  const dwSrc = fs.readFileSync(path.join(WATCH_DIR, 'dw5600.js'), 'utf8');
  const f950Src = fs.readFileSync(path.join(WATCH_DIR, 'f950.js'), 'utf8');

  /* ── ① SPB143: 반시계 방향 날짜 전진만 — 정적 + 실제 SPB 모듈 VM 실행 ── */
  check(G, 'spb.no_reverse_formula', !/\(\s*dir\s*<\s*0\s*\?\s*1\s*:\s*-1\s*\)/.test(spbSrc),
    /\(\s*dir\s*<\s*0\s*\?\s*1\s*:\s*-1\s*\)/.test(spbSrc) ? 'spb143.js 에 역방향 날짜 공식 (dir<0?1:-1) 재등장' : '역방향 날짜 공식 (dir<0?1:-1) 0건');
  check(G, 'spb.cw_guard_toast', /if \(dir > 0\) \{ toast\(T\('dateCCWOnly'\)\);/.test(spbSrc) && spbSrc.includes("dateChangeGuard('seiko'"),
    /if \(dir > 0\) \{ toast\(T\('dateCCWOnly'\)\);/.test(spbSrc) ? '시계 방향(dir>0) 무효 토스트 + dateChangeGuard(21:00~01:00) 유지' : '시계 방향 무효 처리/금지 시간대 가드 누락');
  let sim = null, simErr = '';
  try {
    const srcUse = spbSrc.replace('getState: () => Object.assign({}, st)', 'getState: () => Object.assign({}, st), __paint: paint, __cache: cache, __activate: activate');
    const sb = createSandbox('seiko');
    const toasts = []; const guards = [];
    sb.toast = (m) => { toasts.push(String(m)); };
    sb.dateChangeGuard = (wid, hour, body, apply, cancel) => { guards.push({ wid, hour, body, apply }); return true; };
    const ctx = vm.createContext(sb);
    vm.runInContext(srcUse, ctx, { filename: 'spb143.js#Gate34' });
    const M = vm.runInContext('SPB', ctx);
    M.__cache(); M.paint = () => M.__paint(); if (typeof M.__activate === 'function') M.__activate();
    const ccwTxt = vm.runInContext('SPB_I18N.ko.dateCCWOnly', ctx);
    sb.__setNow(new RealDate(2027, 0, 2, 10, 8, 10, 62).getTime());
    M.resetLive(); M.crownPick(1);
    const d0 = M.getState().dateAdd;
    M.crownBy(-1); const dCCW = M.getState().dateAdd; const gCCW = guards.length;
    M.crownBy(1);  const dCW = M.getState().dateAdd; const gCW = guards.length; const tCW = toasts[toasts.length - 1] || '';
    M.crownBy(1);  const dCW2 = M.getState().dateAdd;
    sim = { d0, dCCW, dCW, dCW2, gCCW, gCW, tCW, ccwTxt, toasts };
  } catch (e) { simErr = e.message; }
  const spbOk = !!sim && sim.dCCW === sim.d0 + 1 && sim.dCW === sim.dCCW && sim.dCW2 === sim.dCW
    && sim.gCCW === 1 && sim.gCW === 1 && sim.tCW === sim.ccwTxt && !!sim.tCW;
  check(G, 'spb.single_direction_runtime', spbOk,
    simErr ? `SPB 실행 예외: ${simErr}`
      : spbOk ? `VM 실측: 반시계 ${sim.d0}→${sim.dCCW} (+1) · 시계 방향 ${sim.dCCW}→${sim.dCW} 유지(2회째 ${sim.dCW2}) · 무효 토스트 일치 · 가드 호출 반시계 1회/시계 0회`
        : `VM 실측 실패: ${JSON.stringify(sim || {})}`);
  let spbKeyParity = false;
  try {
    const bal = sliceBalanced(spbSrc, spbSrc.indexOf('{', spbSrc.indexOf('const SPB_I18N = {')));
    const o = vm.runInContext('(' + bal.text + ')', vm.createContext({ console }));
    spbKeyParity = ['ko', 'en', 'ja'].every((l) => o[l] && typeof o[l].dateCCWOnly === 'string' && o[l].dateCCWOnly.length > 0);
  } catch (e) { spbKeyParity = false; }
  check(G, 'spb.dateCCWOnly_i18n', spbKeyParity, spbKeyParity ? 'dateCCWOnly ko/en/ja 3언어 존재' : 'dateCCWOnly 번역 키 누락');

  /* ── ② G-SHOCK ALM 모드 B 길게: 모드별 라벨/aria가 실제 동작과 1:1 ── */
  const dwCoreKo = (core.match(/dwMBtnBLongAlm:'([^']*)'/) || [])[1] || '';
  const dwOk = /function syncBLongLabels\(\)/.test(dwSrc)
    && /if \(st\.mode === 'ALM'\) return 'Alm';/.test(dwSrc)
    && /if \(st\.mode === 'TMR'\) return 'Tmr';/.test(dwSrc)
    && /if \(st\.mode === 'STW'\) return 'Stw';/.test(dwSrc)
    && /if \(st\.setting !== null\) return 'Set';/.test(dwSrc)
    && (dwSrc.match(/syncBLongLabels\(\);/g) || []).length >= 2
    && html.includes('id="dwDcBLongTx"') && html.includes('id="dwManualBLong"')
    && ['dwBtnBLongAlm', 'dwBtnBLongTmr', 'dwBtnBLongStw', 'dwBtnBLongSet', 'dwMBtnBLongAlm', 'dwMBtnBLongTmr', 'dwMBtnBLongStw', 'dwMBtnBLongSet', 'ariaHotDwBAlm', 'ariaHotDwBTmr', 'ariaHotDwBStw', 'ariaHotDwBSet'].every((k) => core.includes(k + ':'))
    && !!dwCoreKo && /알람|시보/.test(dwCoreKo);
  check(G, 'dw.alm_bLong_label_sync', dwOk,
    dwOk ? `모드별 B 길게 라벨 동기화 점검: syncBLongLabels + ALM/TMR/STW/Set 키 12개(3언어) + 양쪽 버튼/aria 배선 (ALM=${dwCoreKo})`
      : 'ALM 모드 B 길게 라벨/동작 분리 배선 누락');

  /* ── ③ 모델 전환 시 토스트 텍스트·타이머·aria-live 초기화 ── */
  const rtIdx = core.indexOf('function resetToast()');
  const rtBody = rtIdx >= 0 ? sliceBalanced(core, core.indexOf('{', rtIdx)).text : '';
  const toastOk = rtIdx >= 0 && /clearTimeout\(toastTimer\)/.test(rtBody) && /toastTimer\s*=\s*null/.test(rtBody)
    && /textContent\s*=\s*''/.test(rtBody) && /classList\.remove\('show'\)/.test(rtBody) && /setAttribute\('aria-live',\s*'off'\)/.test(rtBody) && /setAttribute\('aria-live',\s*'polite'\)/.test(rtBody)
    && /resetToast\(\);/.test(appSrc) && /resetToast\(\);/.test(appSrc.slice(appSrc.indexOf('function setActiveWatch('), appSrc.indexOf('function applyWatchUI(')))
    && /<div id="toast"[^>]*aria-live="polite"/.test(html);
  check(G, 'toast.reset_on_watch_switch', toastOk,
    toastOk ? 'resetToast(): 타이머 해제·텍스트 비움·show 제거·aria-live off→polite + setActiveWatch 호출 + #toast aria-live' : '모델 전환 토스트 초기화 배선 누락');

  /* ── ④ 17종 스펙 항목명 ↔ 값 정합성 (ko/en/ja) ── */
  const dict = { ko: {}, en: {}, ja: {} };
  try {
    const bi = core.indexOf('const I18N = {');
    const cI = vm.runInContext('(' + sliceBalanced(core, core.indexOf('{', bi)).text + ')', vm.createContext({ console }));
    for (const l of ['ko', 'en', 'ja']) Object.assign(dict[l], cI[l] || {});
  } catch (e) { record(G, 'spec.core_i18n_parse', 'FAIL', 'core I18N 추출 실패: ' + e.message); }
  for (const f of fs.readdirSync(WATCH_DIR).filter((x) => x.endsWith('.js'))) {
    const src = fs.readFileSync(path.join(WATCH_DIR, f), 'utf8');
    const re = /Object\.assign\(I18N\.(ko|en|ja)\s*,\s*\{/g; let m;
    while ((m = re.exec(src))) {
      try {
        const o = vm.runInContext('(' + sliceBalanced(src, src.indexOf('{', m.index + m[0].length - 1)).text + ')', vm.createContext({ console }));
        Object.assign(dict[m[1]], o);
      } catch (e) { /* 함수형 값 등은 스펙 라벨과 무관 */ }
    }
  }
  const specProblems = [];
  const specRows = [];
  const tblRe = /<table class="spec-table">([\s\S]*?)<\/table>/g; let tm;
  while ((tm = tblRe.exec(html))) {
    const before = html.slice(0, tm.index);
    const cardM = [...before.matchAll(/<div class="panel-card ([^"]+)">/g)];
    const card = cardM.length ? cardM[cardM.length - 1][1] : '?';
    const rows = tm[1].split(/<tr[^>]*>/).slice(1);
    for (const row of rows) {
      const tds = [...row.matchAll(/<td[^>]*data-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/td>/g)];
      if (tds.length < 2) continue;
      specRows.push({ card, labelKey: tds[0][1], valKey: tds[1][1] });
    }
  }
  const hasGlass = (s) => /(사파이어|sapphire|サファイア|글라스|ガラス|glass|크리스털|crystal|クリスタル)/i.test(s);
  const hasMag = (s) => /(항자성|anti-magnetic|耐磁)/i.test(s);
  const hasWeight = (s) => /(\d+(\.\d+)?\s*(g|ｇ|グラム|grams?))(?![a-z])/i.test(s);
  const hasWater = (s) => /(\d+\s*(m|bar|atm|기압)\b|water|방수|防水)/i.test(s);
  const hasLume = (s) => /(lumi|super-lumi|lume|야광|夜光|크로마라이트|クロマライト|chromalight|ルミノバ|ルミブライト)/i.test(s);
  for (const r of specRows) {
    for (const l of ['ko', 'en', 'ja']) {
      const lab = dict[l][r.labelKey], val = dict[l][r.valKey];
      if (lab === undefined) { specProblems.push(`${r.card} ${l} 라벨키 ${r.labelKey} 사전 없음`); continue; }
      if (val === undefined) { specProblems.push(`${r.card} ${l} 값키 ${r.valKey} 사전 없음`); continue; }
      if (/무게|Weight|重量/i.test(lab) && !hasWeight(val)) specProblems.push(`${r.card} ${l} '${lab}' 값에 무게 없음: ${val.slice(0, 24)}`);
      if (/유리|Glass|ガラス|風防|Crystal|クリスタル/i.test(lab) && !hasGlass(val)) specProblems.push(`${r.card} ${l} '${lab}' 값에 유리 정보 없음: ${val.slice(0, 24)}`);
      if (/항자성|Anti-magnetic|耐磁/i.test(lab) && !hasMag(val)) specProblems.push(`${r.card} ${l} '${lab}' 값에 항자성 정보 없음: ${val.slice(0, 24)}`);
      if (/방수|Water resistance|防水/i.test(lab) && !hasWater(val)) specProblems.push(`${r.card} ${l} '${lab}' 값에 방수 정보 없음: ${val.slice(0, 24)}`);
      if (/야광|Lume|夜光/i.test(lab) && !hasLume(val)) specProblems.push(`${r.card} ${l} '${lab}' 값에 야광 정보 없음: ${val.slice(0, 24)}`);
      if (r.labelKey === 'specWRL' && !hasWeight(val)) specProblems.push(`${r.card} ${l} 공통 specWRL(방수/무게) 행 값에 무게 없음: ${val.slice(0, 24)}`);
    }
  }
  // 핵심 행이 전용 키를 쓰는지
  const rowKey = (valKey) => (specRows.find((r) => r.valKey === valKey) || {}).labelKey;
  for (const [vk, want] of [['snowSpecWRV', 'specWRLMag'], ['nautSpecWRV', 'specWRLGlass'], ['tankSpecWRV', 'specWRLGlass'], ['markSpecWRV', 'specWRLGlass'], ['ovsSpecWRV', 'specWRLGlass'], ['revSpecWRV', 'specWRLGlass'], ['lngSpecWRV', 'specWRLGlass']]) {
    if (rowKey(vk) !== want) specProblems.push(`${vk}: 라벨 키 ${rowKey(vk) || '없음'} (기대 ${want})`);
  }
  const glassKo = dict.ko.specWRLGlass || '', magKo = dict.ko.specWRLMag || '';
  if (!/유리/.test(glassKo)) specProblems.push(`specWRLGlass ko='${glassKo}'`);
  if (!/항자성/.test(magKo)) specProblems.push(`specWRLMag ko='${magKo}'`);
  check(G, 'spec.label_value_all17', specRows.length >= 100 && specProblems.length === 0,
    specProblems.length ? specProblems.slice(0, 8).join('; ') : `17종 스펙 표 ${specRows.length}행 × ko/en/ja 라벨↔값 1:1 일치 (specWRLGlass='${glassKo}' · specWRLMag='${magKo}')`);

  /* ── ⑤ CARE careMeta_* 누락 0 (BB58·SMP300·Navitimer 포함 전수) ── */
  const metaIds = [...html.matchAll(/id="careMeta_([a-z0-9_]+)"/g)].map((m) => m[1]);
  const defs = [...f950Src.matchAll(/\{\s*key:\s*'([a-z0-9_]+)'\s*,\s*interval:\s*(\d+)\s*\}/g)].map((m) => ({ key: m[1], interval: Number(m[2]) }));
  const defMap = Object.fromEntries(defs.map((d) => [d.key, d.interval]));
  const missingMeta = [...new Set(metaIds)].filter((k) => !(k in defMap));
  const orphanDefs = defs.map((d) => d.key).filter((k) => !metaIds.includes(k));
  const careRows = [...html.matchAll(/data-care-key="([a-z0-9_]+)"/g)].map((m) => m[1]);
  const rowsNoMeta = careRows.filter((k) => !metaIds.includes(k));
  const bbNeed = ['bb_bezel', 'bb_water', 'bb_overhaul', 'bb_clean', 'smp_bezel', 'smp_water', 'smp_overhaul', 'smp_clean', 'nav_crown', 'nav_rinse', 'nav_water', 'nav_service'];
  const bbMissing = bbNeed.filter((k) => !(k in defMap));
  check(G, 'care.careMeta_all_rows', missingMeta.length === 0 && orphanDefs.length === 0 && rowsNoMeta.length === 0 && bbMissing.length === 0,
    (missingMeta.length || orphanDefs.length || rowsNoMeta.length || bbMissing.length)
      ? `CARE_DEFS 누락 ${missingMeta.join(',') || '0'} · 고아 정의 ${orphanDefs.join(',') || '0'} · 메타div 없는 행 ${rowsNoMeta.join(',') || '0'} · BB/SMP/Nav 누락 ${bbMissing.join(',') || '0'}`
      : `careMeta_* id ${metaIds.length}개 ↔ CARE_DEFS ${defs.length}개 1:1 (BB58·SMP300·Navitimer 12항목 포함)`);

  /* ── 홈 브랜드 썸네일 파일·프리캐시(픽셀 alpha 검사는 audit-watchbox.py Gate 34) ── */
  const thumbs = [...new Set([...html.matchAll(/id="bcThumb[^"]*"[^>]*/g)].map((m) => m[0]))];
  const catThumbHits = [...core.matchAll(/thumbs\/[a-z0-9_-]+\.webp/g)].map((m) => m[0]);
  const catSrc = fs.readFileSync(path.join(JS_DIR, 'catalog.js'), 'utf8');
  const thumbPaths = [...new Set([...catSrc.matchAll(/thumbs\/[a-z0-9_-]+\.webp/g)].map((m) => m[0]))];
  const missingThumbFiles = thumbPaths.filter((th) => !fs.existsSync(path.join(F950_DIR, th)));
  const missingThumbPre = thumbPaths.filter((th) => !swSrc.includes("'./" + th + "'"));
  check(G, 'thumbs.catalog_files_precache', thumbPaths.length >= 17 && missingThumbFiles.length === 0 && missingThumbPre.length === 0,
    (thumbPaths.length < 17 || missingThumbFiles.length || missingThumbPre.length)
      ? `thumb 경로 ${thumbPaths.length}개 · 파일 누락 ${missingThumbFiles.join(',') || '0'} · 프리캐시 누락 ${missingThumbPre.join(',') || '0'}`
      : `카탈로그 thumb ${thumbPaths.length}개 파일·sw 프리캐시 등록 확인(alpha 투명 검사는 audit-watchbox.py)`);
}

/* ───────────────────────── Gate 35: 홈 브랜드 썸네일 17종 전수 재제작·버전 v111 (v111) ─────────────────────────
 * 상훈 님 지적(#72980·#72983·#72984) — v110 썸네일은 구형 thumbs_before 배경 재사용(tank 구형 이미지) + 전체 bbox(용두 포함) 중심 정렬로
 * 다이얼 중심이 원형 판 중심에서 왼쪽으로 쏠렸다. v111 은 17종 전부를 라이브 스테이지 RGBA 렌더에서 새로 만들어
 * 다이얼 중심을 (160,160)에 두고 케이스(용두 제외) 지름을 균일화했다 — 정적 검사:
 *  ① 버전 v111 일치(index ?v=111 · ?v=110 잔존 0 · sw CACHE_NAME attesa-f950-v111 · SW_VERSION '111' · manifest ?v=111)
 *  ② 카탈로그 thumb 경로 정확히 17종 · 파일 존재(>=8KB) · WebP VP8X 320×320 + alpha 플래그(0x10) · sw 프리캐시
 *  ③ 17종 전부 서로 다른 파일(중복 0) · 구형 thumbs_before 참조 0
 *  (픽셀 다이얼 중심·케이스 지름 실측은 audit-watchbox.py 항목 28)
 */
function gate35() {
  const G = 'Gate35';
  const html = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const swSrc = fs.readFileSync(path.join(F950_DIR, 'sw.js'), 'utf8');
  const catSrc = fs.readFileSync(path.join(JS_DIR, 'catalog.js'), 'utf8');
  const appSrc = [html, swSrc, catSrc, fs.readFileSync(path.join(JS_DIR, 'app.js'), 'utf8'), fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8')].join('\n');

  const v112ok = html.includes('?v=112') && !html.includes('?v=111') && swSrc.includes("attesa-f950-v112") && swSrc.includes("SW_VERSION = '112'") && swSrc.includes('manifest.webmanifest?v=112') && !swSrc.includes('attesa-f950-v111') && !swSrc.includes('?v=111');
  check(G, 'v112.version_markers', v112ok,
    v112ok ? 'index ?v=112 · sw attesa-f950-v112/SW_VERSION 112 · manifest ?v=112 · 구버전 v111 표기 0'
      : `버전 표기 불일치(?v=112 ${html.includes('?v=112')} / ?v=111 ${html.includes('?v=111')} / sw v112 ${swSrc.includes('attesa-f950-v112')})`);

  const EXPECT = ['bb58', 'carrera', 'dw5600', 'f950', 'markxx', 'moon', 'nautilus', 'navi', 'overseas', 'pepsi', 'reverso', 'royal', 'seiko', 'smp300', 'snowflake', 'sub', 'tank', 'zulu'];
  const thumbPaths = [...new Set([...catSrc.matchAll(/thumbs\/[a-z0-9_-]+\.webp/g)].map((m) => m[0]))].sort();
  const expectPaths = EXPECT.map((t) => `thumbs/${t}.webp`).sort();
  const listOk = thumbPaths.length === 18 && thumbPaths.every((p, i) => p === expectPaths[i]);
  check(G, 'v112.thumbs18_list', listOk,
    listOk ? '카탈로그 thumb 경로 정확히 18종 일치' : `카탈로그 thumb 경로 불일치: ${thumbPaths.join(',')}`);

  const bad = [];
  const hashes = new Map();
  for (const t of EXPECT) {
    const rel = `thumbs/${t}.webp`;
    const fp = path.join(F950_DIR, rel);
    if (!fs.existsSync(fp)) { bad.push(`${rel} 없음`); continue; }
    const buf = fs.readFileSync(fp);
    if (buf.length < 8000) bad.push(`${rel} 너무 작음(${buf.length}B)`);
    if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP' || buf.toString('ascii', 12, 16) !== 'VP8X') {
      bad.push(`${rel} WebP VP8X 아님`); continue;
    }
    const flags = buf[20]; const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)); const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    if (!(flags & 0x10)) bad.push(`${rel} alpha 플래그 없음(flags=0x${flags.toString(16)})`);
    if (w !== 320 || h !== 320) bad.push(`${rel} 캔버스 ${w}×${h} (기대 320×320)`);
    if (!swSrc.includes(`'./${rel}'`)) bad.push(`${rel} sw 프리캐시 누락`);
    const hx = crypto.createHash('md5').update(buf).digest('hex');
    if (hashes.has(hx)) bad.push(`${rel} == ${hashes.get(hx)} (중복)`); else hashes.set(hx, rel);
  }
  check(G, 'v112.thumbs18_webp_rgba320', bad.length === 0,
    bad.length ? bad.join('; ') : '18종 존재·8KB↑·VP8X alpha·320×320·sw 프리캐시·중복 0');

  const legacyRe = /thumbs_before|thumbs_pre|thumbs_old/;
  check(G, 'v112.no_legacy_thumbs_ref', !legacyRe.test(appSrc),
    legacyRe.test(appSrc) ? '구형 thumbs_before 계열 참조 재등장' : '구형 thumbs_before 계열 참조 0건(앱 코드·catalog·sw·index)');
}

/* ───────────────────────── Gate 36 (v112): 18번째 LIVE — 롱진 스피릿 줄루 타임 42 L3.812.4.63.6 ─────────────────────────
 *  · Cal. L844.4 25,200 vph = 3.5 Hz → 초침 초당 7틱 × 6/7° (6°/s)
 *  · 24시간 GMT 침 15°/h (24시간 1회전)
 *  · 트루 GMT 독립 시침: 1단 ±1시간 점핑(양방향) · 자정 통과 시 날짜 연동 · 분·초·24시간 침 불변
 *  · 날짜 퀵셋 없음 → dateChangeGuard 호출 0 · ADJUST_RULES.longines.dateDanger 없음
 *  · 2단 해킹(초침 정지) · 스크류인 0단(잠금 ↔ 풀림 · 시계 방향 수동 감기만) · 양방향 24클릭 베젤(1클릭 15°)
 *  · 스펙 3언어(25,200 vph · COSC · 72시간 · 42mm × 13.9mm · 10 bar · 사파이어) · CARE careMeta 4항목 · CATALOG live 연결 · 썸네일
 */
function gate36() {
  const G = 'Gate36';
  const html = fs.readFileSync(path.join(F950_DIR, 'index.html'), 'utf8');
  const lngSrc = fs.readFileSync(path.join(WATCH_DIR, 'longines.js'), 'utf8');
  const f950Src = fs.readFileSync(path.join(WATCH_DIR, 'f950.js'), 'utf8');
  const coreSrc = fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8');
  const swSrc = fs.readFileSync(path.join(F950_DIR, 'sw.js'), 'utf8');
  const catSrc = fs.readFileSync(path.join(JS_DIR, 'catalog.js'), 'utf8');
  const spec = WATCH_SPECS.find((s) => s.wid === 'longines');
  let mod = null;
  try { mod = loadModule(spec); } catch (e) { record(G, 'zulu.load', 'FAIL', 'longines.js 로드 실패: ' + e.message); return; }
  const M = mod.M, sb = mod.sb;
  const T = (h, mi, sec, ms) => new RealDate(2027, 0, 2, h, mi, sec, ms || 0).getTime();
  const rot = (id) => parseRotate(sb.__getEl(id).getAttribute('transform'));
  const txt = (id) => sb.__getEl(id).textContent;

  /* 1) 초침 3.5 Hz — 1초에 7틱, 틱당 6/7°, 누적 6° */
  sb.__setNow(T(10, 8, 10)); M.paint();
  let prev = rot('lngSecHand'), steps = 0, maxStep = 0, cum = 0, neg = false;
  for (let dt = 10; dt <= 1010; dt += 10) {
    sb.__setNow(T(10, 8, 10) + dt); M.paint();
    const cur = rot('lngSecHand');
    const d = cur - prev;
    if (d < 0) neg = true;
    if (d > 1e-6) { steps++; if (d > maxStep) maxStep = d; }
    cum += d; prev = cur;
  }
  check(G, 'zulu.beat_3_5hz', steps === 7 && Math.abs(maxStep - 6 / 7) <= 0.006 && Math.abs(cum - 6) <= 0.02 && !neg,
    `초침 1초 ${steps}틱 · 최대 스텝 ${fmt(maxStep)}° (기대 6/7=${fmt(6 / 7)}°) · 누적 ${fmt(cum)}° (기대 6°)`);

  /* 2) 24시간 GMT 침 15°/h · 시침 30°/h */
  sb.__setNow(T(10, 8, 10)); M.paint();
  const g0 = rot('lngGmtHand'), hh0 = rot('lngHourHand');
  sb.__setNow(T(11, 8, 10)); M.paint();
  const g1 = rot('lngGmtHand'), hh1 = rot('lngHourHand');
  sb.__setNow(T(22, 8, 10)); M.paint();
  const g12 = rot('lngGmtHand');
  const dg1 = signedDelta(g0, g1), dg12 = signedDelta(g0, g12), dh1 = signedDelta(hh0, hh1);
  check(G, 'zulu.gmt_24h_15deg', Math.abs(dg1 - 15) <= 0.02 && Math.abs(dg12 - 180) <= 0.05 && Math.abs(dh1 - 30) <= 0.05,
    `GMT침 1시간 ${fmt(dg1)}° 12시간 ${fmt(dg12)}° (기대 15/180° · 24시간 1회전) · 시침 1시간 ${fmt(dh1)}°`);

  /* 3) 1단 독립 시침 +1시간 점핑: 자정 통과 시 날짜 +1 · 분·초·GMT 침 불변 */
  M.resetLive();
  sb.__setNow(T(23, 30, 0)); M.paint();
  const h0 = rot('lngHourHand'), m0 = rot('lngMinHand'), s0 = rot('lngSecHand'), gg0 = rot('lngGmtHand'), dt0 = txt('lngDate');
  M.crownPick(1); M.crownBy(1); M.paint();
  const h1 = rot('lngHourHand'), dt1 = txt('lngDate'), j1 = M.getState().localJump;
  const dH = signedDelta(h0, h1);
  check(G, 'zulu.local_jump_plus1', j1 === 1 && Math.abs(dH - 30) <= 0.05 && dt0 === '2' && dt1 === '3'
      && Math.abs(rot('lngMinHand') - m0) < 1e-6 && Math.abs(rot('lngSecHand') - s0) < 1e-6 && Math.abs(rot('lngGmtHand') - gg0) < 1e-6,
    `23:30 → +1h: 시침 ${fmt(dH)}° (기대 +30°) · 날짜 ${dt0}→${dt1} (기대 2→3) · 분·초·GMT 침 불변`);

  /* 4) 1단 독립 시침 -1시간: 자정 뒤로 넘어가면 날짜 -1 */
  M.resetLive();
  sb.__setNow(T(0, 30, 0)); M.paint();
  M.crownPick(1); M.crownBy(-1); M.paint();
  const dHm = signedDelta(0.5 * 30, rot('lngHourHand')), dt2 = txt('lngDate'), j2 = M.getState().localJump;
  check(G, 'zulu.local_jump_minus1', j2 === -1 && Math.abs(dHm + 30) <= 0.05 && dt2 === '1',
    `00:30 → -1h: 시침 ${fmt(dHm)}° (기대 −30° → 23:30으로 되돌아감) · 날짜 ${dt2} (기대 1)`);

  /* 5) 2단 기준 시각: 해킹(초침 정지) · 0단 복귀 시 해제 · 스크류인 잠금 */
  M.resetLive();
  sb.__setNow(T(10, 8, 10)); M.paint();
  M.crownPick(2); M.paint();
  const hkOn = M.getState().hackBaseMs !== null, hkPos = M.getState().crownPos;
  const mF = rot('lngMinHand'), sF = rot('lngSecHand');
  sb.__setNow(T(10, 8, 20)); M.paint();
  const frozen = Math.abs(rot('lngMinHand') - mF) < 1e-6 && Math.abs(rot('lngSecHand') - sF) < 1e-6;
  M.crownPick(0); M.paint();
  const hkOff = M.getState().hackBaseMs === null && M.getState().locked === true && M.getState().crownPos === 0;
  check(G, 'zulu.hack_pos2', hkOn && hkPos === 2 && frozen && hkOff,
    `2단 해킹=${hkOn}·pos=${hkPos}·정지=${frozen} · 0단 복귀 해제·잠금=${hkOff}`);

  /* 6) 스크류인 용두: 0단 한 번 더 = 잠금↔풀림 · 0단 수동 감기는 시계 방향만 */
  M.resetLive();
  sb.__setNow(T(10, 8, 10)); M.paint();
  const lock0 = M.getState().locked === true;
  M.crownPick(0); const unl = M.getState().locked === false;
  M.crownBy(1); M.crownBy(1); M.crownBy(-1);
  const wt = M.getState().windTurns === 2;
  check(G, 'zulu.screw_wind_cw_only', lock0 && unl && wt,
    `초기 잠금=${lock0} · 0단 토글 풀림=${unl} · CW 2회−CCW 1회 감기횟수=${M.getState().windTurns} (기대 2 · CCW 무효)`);

  /* 7) 양방향 24클릭 베젤 — 1클릭 15° · 24클릭 = 360°(0) */
  M.resetLive();
  sb.__setNow(T(10, 8, 10)); M.paint();
  M.bezelBy(1); const b1 = rot('lngBezelG');
  M.bezelBy(1); const b2 = rot('lngBezelG');
  M.bezelBy(-2); const b0 = rot('lngBezelG');
  M.bezelBy(24); const b24 = rot('lngBezelG');
  check(G, 'zulu.bezel_24click_15deg', b1 === 15 && b2 === 30 && b0 === 0 && b24 === 0,
    `베젤 1클릭 ${b1}° · 2클릭 ${b2}° · 역회전 복귀 ${b0}° · 24클릭 ${b24}° (기대 15/30/0/0)`);

  /* 8) 날짜 퀵셋 없음 → dateChangeGuard 0 · ADJUST_RULES.longines.dateDanger 없음 */
  const lngNoCmt = lngSrc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const ruleLine = (coreSrc.match(/^\s*longines:\s*\{.*$/m) || [''])[0];
  check(G, 'zulu.no_quickset_no_danger', !/dateChangeGuard\s*\(/.test(lngNoCmt) && ruleLine.length > 0 && !/dateDanger/.test(ruleLine) && lngSrc.includes('날짜 퀵셋'),
    `dateChangeGuard 호출 0 · ADJUST_RULES.longines dateDanger 없음 · '날짜 퀵셋 없음' 안내 문구 존재`);

  /* 9) 스펙 3언어 — 25,200 vph(3.5 Hz) · COSC · 72시간 · 42mm × 13.9mm · 10 bar · 사파이어 · 방수/유리 라벨(specWRLGlass) */
  const I = vm.runInContext('I18N', mod.ctx);
  const koOk = /25,200/.test(I.ko.lngSpecMoveV || '') && /3\.5 Hz/.test(I.ko.lngSpecMoveV || '') && /COSC/.test(I.ko.lngSpecMoveV || '') && /L844\.4/.test(I.ko.lngSpecMoveV || '')
    && /72시간/.test(I.ko.lngSpecPRV || '') && /42mm/.test(I.ko.lngSpecCaseV || '') && /13\.9mm/.test(I.ko.lngSpecCaseV || '') && /사파이어/.test(I.ko.lngSpecCaseV || '')
    && /10 bar/.test(I.ko.lngSpecWRV || '') && /사파이어/.test(I.ko.lngSpecWRV || '');
  const enOk = /25,200/.test(I.en.lngSpecMoveV || '') && /3\.5 Hz/.test(I.en.lngSpecMoveV || '') && /72 hours/.test(I.en.lngSpecPRV || '') && /10 bar/.test(I.en.lngSpecWRV || '');
  const jaOk = /25,200/.test(I.ja.lngSpecMoveV || '') && /3\.5 Hz/.test(I.ja.lngSpecMoveV || '') && /72時間/.test(I.ja.lngSpecPRV || '') && /10 bar/.test(I.ja.lngSpecWRV || '');
  const rowOk = html.includes('<td data-i18n="specWRLGlass">방수 · 유리</td><td data-i18n="lngSpecWRV">');
  check(G, 'zulu.spec_3lang', koOk && enOk && jaOk && rowOk, `ko=${koOk} en=${enOk} ja=${jaOk} · 방수/유리 라벨=specWRLGlass ${rowOk}`);

  /* 10) CARE careMeta 4항목 — CARE_DEFS 등록 · careMeta_* · data-care-key 1:1 */
  const careKeys = ['lng_crown', 'lng_bezel', 'lng_rinse', 'lng_service'];
  const defMap = Object.fromEntries([...f950Src.matchAll(/\{\s*key:\s*'([a-z0-9_]+)'\s*,\s*interval:\s*(\d+)\s*\}/g)].map((m) => [m[1], Number(m[2])]));
  const metaIds = [...html.matchAll(/id="careMeta_([a-z0-9_]+)"/g)].map((m) => m[1]);
  const careRows = [...html.matchAll(/data-care-key="([a-z0-9_]+)"/g)].map((m) => m[1]);
  const careOk = careKeys.every((k) => defMap[k] !== undefined && metaIds.includes(k) && careRows.includes(k)) && metaIds.length === careRows.length;
  check(G, 'zulu.caremeta_4', careOk,
    careOk ? `CARE_DEFS ${careKeys.map((k) => k + '=' + defMap[k] + '일').join(' · ')} · careMeta_/data-care-key ${metaIds.length}쌍` : `careMeta 누락: ${careKeys.filter((k) => defMap[k] === undefined || !metaIds.includes(k) || !careRows.includes(k)).join(',')}`);

  /* 11) CATALOG 연결 · 브랜드 thumb · 18종 파일 존재 · zulu.webp RGBA320 VP8X · sw 프리캐시 */
  const brandLine = (catSrc.match(/"key": "longines"[^}]*\}/) || [''])[0];
  const modelLine = (catSrc.match(/\{[^{}]*"id": "lng-l38124636"[^{}]*\}/) || [''])[0];
  const catOk = /"thumb": "thumbs\/zulu\.webp"/.test(brandLine) && /"live": "longines"/.test(modelLine) && /"free": false/.test(modelLine) && /"thumb": "thumbs\/zulu\.webp"/.test(modelLine);
  check(G, 'zulu.catalog_live', catOk, catOk ? 'CAT_BRANDS.longines thumb=thumbs/zulu.webp · CATALOG lng-l38124636 live=longines · free=false' : `catalog 연결 불일치 brand=${brandLine.slice(0, 90)} model=${modelLine.slice(0, 120)}`);

  const thumbBad = [];
  const th18 = [...new Set([...catSrc.matchAll(/thumbs\/[a-z0-9_-]+\.webp/g)].map((m) => m[0]))].sort();
  if (th18.length !== 18) thumbBad.push(`thumb 목록 ${th18.length}종`);
  for (const rel of th18) {
    const fp = path.join(F950_DIR, rel);
    if (!fs.existsSync(fp)) { thumbBad.push(`${rel} 없음`); continue; }
    const buf = fs.readFileSync(fp);
    if (buf.length < 8000) thumbBad.push(`${rel} ${buf.length}B(<8KB)`);
    if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP' || buf.toString('ascii', 12, 16) !== 'VP8X') { thumbBad.push(`${rel} VP8X 아님`); continue; }
    const flags = buf[20]; const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)); const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    if (!(flags & 0x10)) thumbBad.push(`${rel} alpha 플래그 없음`);
    if (w !== 320 || h !== 320) thumbBad.push(`${rel} ${w}×${h}`);
    if (!swSrc.includes(`'./${rel}'`)) thumbBad.push(`${rel} sw 프리캐시 누락`);
  }
  check(G, 'zulu.thumbs_18_rgba320', thumbBad.length === 0, thumbBad.length ? thumbBad.slice(0, 6).join('; ') : `18종 320×320 RGBA(VP8X alpha) WebP · sw 프리캐시 · zulu.webp 포함`);

  /* 12) 무대 배선 · f950.js 디스패치 · 헤더 18 LIVE */
  const ids = ['lngStage', 'lngBezelG', 'lngBezelRing', 'lngSecHand', 'lngMinHand', 'lngHourHand', 'lngGmtHand', 'lngDate', 'lngHub',
    'lngAdjGrid', 'lngCrownRow', 'lngCrownSeg', 'lngCrownDesc', 'lngHotBezel', 'lngHotCrown', 'lngTagBezel', 'lngTagCrown',
    'lngLeaderBezel', 'lngLeaderCrown', 'lngGlowBezel', 'lngGlowCrown'];
  const missingIds = ids.filter((id) => !html.includes('id="' + id + '"'));
  const disp = (f950Src.match(/activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG\.ready\) \{ LNG\./g) || []).length;
  check(G, 'zulu.stage_wiring', missingIds.length === 0 && disp >= 7 && html.includes('>18 LIVE<'),
    `무대 id ${ids.length}종 ${missingIds.length ? '누락 ' + missingIds.join(',') : '확인'} · f950.js LNG 디스패치 ${disp}종(기대 7) · 헤더 '18 LIVE' ${html.includes('>18 LIVE<')}`);
}

/* ───────────────────────── 실행 ───────────────────────── */
function jsonArg() {
  const i = process.argv.indexOf('--json');
  return i >= 0 && process.argv[i + 1] ? path.resolve(process.argv[i + 1]) : null;
}

function main() {
  process.stdout.write('Watch Box — formula & rule audit (actual app code in Node vm sandbox)\n');
  process.stdout.write(`f950 dir: ${F950_DIR}\n`);
  process.stdout.write(`TZ=${process.env.TZ} node=${process.version}\n`);

  /* Gate 27 */
  for (const spec of WATCH_SPECS) {
    let mod;
    try { mod = loadModule(spec); } catch (e) {
      record('Gate27', `${spec.wid}.load`, 'FAIL', `모듈 로드 실패: ${e.message}`);
      continue;
    }
    modCache.set(spec.wid, mod);
    try { gate27ForWatch(mod); } catch (e) {
      record('Gate27', `${spec.wid}.exception`, 'FAIL', `검사 예외: ${e.message}`);
    }
  }

  /* Gate 28 */
  try { gate28(fs.readFileSync(path.join(JS_DIR, 'core.js'), 'utf8')); }
  catch (e) { record('Gate28', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 29 */
  try { gate29(); }
  catch (e) { record('Gate29', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 30 */
  try { gate30(); }
  catch (e) { record('Gate30', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 31 */
  try { gate31(); }
  catch (e) { record('Gate31', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 32 */
  try { gate32(); }
  catch (e) { record('Gate32', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 33 */
  try { gate33(); }
  catch (e) { record('Gate33', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 34 */
  try { gate34(); }
  catch (e) { record('Gate34', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 35 */
  try { gate35(); }
  catch (e) { record('Gate35', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  /* Gate 36 */
  try { gate36(); }
  catch (e) { record('Gate36', 'exception', 'FAIL', `검사 예외: ${e.message}`); }

  const executed = counts.PASS + counts.FAIL;
  process.stdout.write('-' .repeat(66) + '\n');
  process.stdout.write(`RESULT: PASS=${counts.PASS} FAIL=${counts.FAIL} SKIP=${counts.SKIP} BLOCKED=${counts.BLOCKED} UNVERIFIED=${counts.UNVERIFIED} (실제 실행 ${executed}건 · SKIP 은 PASS 에 합산하지 않음)\n`);
  const out = jsonArg();
  if (out) {
    const summary = {
      generated_at: new RealDate().toISOString(),
      commit_sha: process.env.GITHUB_SHA || null,
      app_version: 'v112',
      runtime: { node: process.version, tz: process.env.TZ },
      counts: { ...counts },
      executed_checks: executed,
      total_checks: results.length,
      results,
    };
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, JSON.stringify(summary, null, 2) + '\n');
    process.stdout.write(`report: ${out}\n`);
  }
  process.exit(counts.FAIL > 0 || counts.BLOCKED > 0 ? 1 : 0);
}

main();
