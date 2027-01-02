#!/usr/bin/env node
/* Watch Box — 과거 결함 Mutation Test (f950/tests/audit-mutations.mjs)
 *
 *   node f950/tests/audit-mutations.mjs [--report <mutation-report.json>] [--keep]
 *
 * 원칙 (GPT v103 제3자 감사 제안서 §7):
 *   · 원본 저장소는 절대 수정하지 않는다. os.tmpdir() 임시 복사본에서만 변이를 삽입한다.
 *   · 각 변이를 하나씩 삽입한 뒤 audit-formulas.mjs 를 실행해 반드시 FAIL(exit code ≠ 0)이어야 한다.
 *     하나라도 PASS(SURVIVED)면 검사기 결함으로 보고 exit code 1.
 *   · 기준선(무변위 복사본)은 반드시 PASS(exit 0)여야 한다.
 */
process.env.TZ = process.env.TZ || 'Asia/Seoul';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const F950_DIR = path.resolve(HERE, '..');           // …/f950
const TEST_REL = path.join('tests', 'audit-formulas.mjs');

function argVal(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}
const REPORT = path.resolve(argVal('--report') || process.env.WB_MUTATION_REPORT || path.join('artifacts', 'static', 'mutation-report.json'));
const KEEP = process.argv.includes('--keep');

/* ── 변이 정의: 과거 실제 결함 + GPT §7 필수 목록 ── */
const MUTATIONS = [
  {
    id: 'M01-bb58-second-10x',
    title: 'BB58 초침 10배속 (0.75 → 7.5) — v100~v102 실제 결함',
    file: 'js/watches/bb58.js',
    edits: [{ find: 'Math.floor(ssRaw * 8) * 0.75;', replace: 'Math.floor(ssRaw * 8) * 7.5;' }],
    expectFailIds: ['bb58.sec.avg60'],
  },
  {
    id: 'M02-smp300-second-60x',
    title: 'Seamaster 300M 초침 60배속 ((6 / 7) → (360 / 7)) — v100~v102 실제 결함',
    file: 'js/watches/smp300.js',
    edits: [{ find: 'Math.floor(ssRaw * 7) * (6 / 7)', replace: 'Math.floor(ssRaw * 7) * (360 / 7)' }],
    expectFailIds: ['smp300.sec.avg60', 'smp300.sec.maxstep', 'smp300.sec.subsec'],
  },
  {
    id: 'M03-minute-hand-10x',
    title: '분침 회전 배율 10배속 (SPB143: mm*6+ss*0.1 → mm*60+ss*1)',
    file: 'js/watches/spb143.js',
    edits: [{ find: 'const mAng = mm * 6 + ssRaw * 0.1;', replace: 'const mAng = mm * 60 + ssRaw * 1;' }],
    expectFailIds: ['seiko.min.rate'],
  },
  {
    id: 'M04-second-direction-reversed',
    title: '초침 회전 방향 반전 (Submariner: +Math.floor → −Math.floor)',
    file: 'js/watches/submariner.js',
    edits: [{ find: 'const sAng = Math.floor(ssRaw * 8) * 0.75;', replace: 'const sAng = -Math.floor(ssRaw * 8) * 0.75;' }],
    expectFailIds: ['sub.sec.direction'],
  },
  {
    id: 'M05-smp300-dateDanger-deleted',
    title: 'core.js ADJUST_RULES.smp300.dateDanger 규칙 삭제 — v100 실제 결함',
    file: 'js/core.js',
    edits: [{ find: ', dateDanger: [20, 2]', replace: '' }],
    expectFailIds: ['dateDanger.callers_registered', 'dateDanger.smp300'],
  },
  {
    id: 'M06-navitimer-brand-copypaste',
    title: 'navitimer.js 안내문에 "태그호이어 공식 매뉴얼" 재삽입 — v100/v102 실제 결함',
    file: 'js/watches/navitimer.js',
    edits: [{ find: '브라이틀링 공식 매뉴얼', replace: '태그호이어 공식 매뉴얼' }],
    expectFailIds: ['navitimer.brand_regression', 'navitimer.manual_brand_match'],
  },
  {
    id: 'M07-i18n-key-deleted',
    title: '번역 키 1개 삭제 (markxx ko: livePill 제거) — ko/en/ja 키 불일치',
    file: 'js/watches/markxx.js',
    edits: [{ find: ", livePill: '실시간',", replace: ',' }],
    expectFailIds: ['markxx.key_parity', 'markxx.T_keys'],
  },
  {
    id: 'M08-hour-hand-24h-rotation',
    title: '시침 12시간 → 24시간 회전 오류 (Royal Oak: hh%12×30 → hh%24×15)',
    file: 'js/watches/royaloak.js',
    edits: [{ find: 'const hAng = ((hh % 12) + mm / 60 + ss / 3600) * 30;', replace: 'const hAng = ((hh % 24) + mm / 60 + ss / 3600) * 15;' }],
    expectFailIds: ['royal.hr.rate'],
  },
  {
    id: 'M09-v105-navitimer-bracelet-5row',
    title: 'Gate 31 · F-01 내비타이머 브레이슬릿 7열 → 5열 회귀 (core.js ko)',
    file: 'js/core.js',
    edits: [{ find: "navSpecStrapV:'스테인리스 스틸 브레이슬릿 (7열 링크) · 더블 폴딩(버터플라이) 클래스프'", replace: "navSpecStrapV:'스테인리스 스틸 브레이슬릿 (5열 링크) · 폴딩 클래스프'" }],
    expectFailIds: ['F01.ko'],
  },
  {
    id: 'M10-v105-markxx-lume-minutetrack',
    title: 'Gate 31 · F-02 마크 XX luminous minute track 회귀 (markxx.js en)',
    file: 'js/watches/markxx.js',
    edits: [{ find: "'Black dial · 12 o’clock triangle (2 dots) · 3·6·9·12 index bars · printed minute track and Arabic numerals (non-luminous) · central hacking seconds'", replace: "'Black dial · 12 o’clock triangle + dots · 3·6·9·12 index bars · luminous minute track · central hacking seconds'" }],
    expectFailIds: ['F02.en'],
  },
  {
    id: 'M11-v105-dw5600-hourly-only-beeps',
    title: 'Gate 31 · F-03 DW-5600 시보는 소리만 회귀 (dw5600.js en)',
    file: 'js/watches/dw5600.js',
    edits: [{ find: "'Step 2: With the backlight feature (flash alert) on, the display flashes mint together with the beeper for the alarm, the countdown timer and the hourly time signal. When it is off, only the sound plays; the D button EL light always works.'", replace: "'Step 2: With the flash alert on, the display flashes mint together with the beeper for alarms and the timer (the hourly signal only beeps). When it is off, only the sound plays; the D button EL light always works.'" }],
    expectFailIds: ['F03.en'],
  },
  {
    id: 'M12-v105-f950-weight-100g',
    title: 'Gate 31 · F-04 F950 무게 109g → 약 100g 회귀 (core.js ko)',
    file: 'js/core.js',
    edits: [{ find: "specWRV:'10기압 (100m) / 약 109g'", replace: "specWRV:'10기압 (100m) / 약 100g'" }],
    expectFailIds: ['F04.weight.ko'],
  },
  {
    id: 'M13-v105-catalog-324-year',
    title: 'Gate 31 · F-06 노틸러스 324 S C 연도 2006~2019 → 2010~2018 회귀 (catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"cal": "Cal. 26-330 S C (2019~2021) · 324 S C (2006~2019)"', replace: '"cal": "Cal. 26-330 S C (2019~2021) · 324 S C (2010~2018)"' }],
    expectFailIds: ['F06.catalog_year', 'F06.no_old_year_any'],
  },
];

function copyTree(dst) {
  fs.cpSync(path.join(F950_DIR, 'js'), path.join(dst, 'js'), { recursive: true });
  /* v105 Gate 31 은 index.html 정적 폴백(data-i18n) 도 실제로 읽는다 — 임시 사본에도 함께 복사 */
  fs.copyFileSync(path.join(F950_DIR, 'index.html'), path.join(dst, 'index.html'));
  fs.mkdirSync(path.join(dst, 'tests'), { recursive: true });
  fs.copyFileSync(path.join(F950_DIR, 'tests', 'audit-formulas.mjs'), path.join(dst, TEST_REL));
}

function runAudit(dir) {
  const rep = path.join(dir, 'report.json');
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [path.join(dir, TEST_REL), '--json', rep], {
    cwd: dir, encoding: 'utf8', timeout: 120000, env: { ...process.env, TZ: 'Asia/Seoul' },
  });
  let report = null;
  try { report = JSON.parse(fs.readFileSync(rep, 'utf8')); } catch (e) { report = null; }
  const failed = report ? report.results.filter((x) => x.status === 'FAIL' || x.status === 'BLOCKED').map((x) => x.id) : [];
  return { exit: r.status, failed, counts: report ? report.counts : null, ms: Date.now() - t0, stderr: (r.stderr || '').slice(0, 400) };
}

function main() {
  const baseTmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watchbox-mutations-'));
  const out = {
    generated_at: new Date().toISOString(),
    base_commit: null,
    node: process.version,
    tz: process.env.TZ,
    temp_root: baseTmp,
    baseline: null,
    mutations: [],
    summary: { total: MUTATIONS.length, killed: 0, survived: 0, invalid: 0 },
  };
  try {
    const head = spawnSync('git', ['-C', F950_DIR, 'rev-parse', 'HEAD'], { encoding: 'utf8' });
    if (head.status === 0) out.base_commit = head.stdout.trim();
  } catch (e) { /* git 없이도 동작 */ }

  try {
    /* 기준선: 무변위 복사본은 PASS 여야 한다 */
    const bdir = path.join(baseTmp, 'baseline');
    copyTree(bdir);
    const b = runAudit(bdir);
    out.baseline = { exit: b.exit, counts: b.counts, ms: b.ms };
    process.stdout.write(`[baseline] exit=${b.exit} counts=${JSON.stringify(b.counts)} (${b.ms}ms)\n`);
    if (b.exit !== 0) {
      process.stdout.write(`  기준선이 PASS 가 아님 — 변이 검증 무효. stderr: ${b.stderr}\n`);
      out.summary.invalid++;
    }

    for (const m of MUTATIONS) {
      const dir = path.join(baseTmp, m.id);
      copyTree(dir);
      const fp = path.join(dir, m.file);
      let src = fs.readFileSync(fp, 'utf8');
      const editLog = [];
      let allApplied = true;
      for (const e of m.edits) {
        const n = src.split(e.find).length - 1;
        if (n !== 1) { editLog.push(`패턴 ${n}회(기대 1회): ${e.find.slice(0, 60)}`); allApplied = false; continue; }
        src = src.replace(e.find, e.replace);
        editLog.push(`적용 1회: ${e.find.slice(0, 48)} → ${e.replace.slice(0, 48)}`);
      }
      if (!allApplied) {
        out.summary.invalid++;
        out.mutations.push({ id: m.id, title: m.title, file: m.file, applied: false, killed: false, error: editLog.join('; ') });
        process.stdout.write(`[INVALID] ${m.id} — 변이 패턴 불일치: ${editLog.join('; ')}\n`);
        continue;
      }
      fs.writeFileSync(fp, src);
      const r = runAudit(dir);
      const hit = m.expectFailIds.filter((id) => r.failed.includes(id));
      const killed = r.exit !== 0 && hit.length > 0 && r.failed.length > 0;
      const survived = r.exit === 0;
      if (killed) out.summary.killed++;
      else if (survived) out.summary.survived++;
      else out.summary.invalid++;
      const rec = {
        id: m.id, title: m.title, file: m.file, applied: true, edit: editLog.join('; '),
        expected_fail_ids: m.expectFailIds, exit_code: r.exit, counts: r.counts,
        failed_checks: r.failed.slice(0, 20), matched_expected: hit, killed, survived, ms: r.ms,
      };
      out.mutations.push(rec);
      process.stdout.write(`[${killed ? 'KILLED' : (survived ? 'SURVIVED' : 'INVALID')}] ${m.id} — exit=${r.exit} FAIL ${r.failed.length}건 (${hit.join(', ') || '기대 ID 미검출'}) (${r.ms}ms)\n`);
    }
  } finally {
    if (!KEEP) { try { fs.rmSync(baseTmp, { recursive: true, force: true }); } catch (e) {} delete out.temp_root; }
  }

  out.summary.all_killed = out.summary.killed === out.summary.total && out.summary.survived === 0 && out.summary.invalid === 0;
  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, JSON.stringify(out, null, 2) + '\n');
  process.stdout.write('-' .repeat(66) + '\n');
  process.stdout.write(`MUTATION RESULT: ${out.summary.killed}/${out.summary.total} KILLED · SURVIVED=${out.summary.survived} · INVALID=${out.summary.invalid} → report: ${REPORT}\n`);
  process.exit(out.summary.all_killed ? 0 : 1);
}

main();
