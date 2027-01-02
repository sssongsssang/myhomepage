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
    edits: [{ find: "else if (kind === 'crown') { if (long) SMP.crownBy(-1); else SMP.crownNext(); } }, demoOnlyInGuide: true, dateDanger: [20, 2] },", replace: "else if (kind === 'crown') { if (long) SMP.crownBy(-1); else SMP.crownNext(); } }, demoOnlyInGuide: true }," }],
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
  {
    id: 'M14-v106-bb58-adj-grid-dup',
    title: 'Gate 32 · v106 BB58 ADJUST 회전 베젤·용두·방수 그리드 2중 복제 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: "            <div class=\"adj-grid bb-only\" id=\"bbAdjGrid\">\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjBezel\">회전 베젤</div>\n                <div class=\"adj-val\" id=\"bbAdjBezel\">0분 · 12시 핍 정렬</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjCrown\">용두</div>\n                <div class=\"adj-val\" id=\"bbAdjCrownV\">0단 · 잠금</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjWater\">방수</div>\n                <div class=\"adj-val\"><span data-i18n=\"bbAdjWaterV\">200m (660ft) 다이버</span></div>\n              </div>\n            </div>", replace: "            <div class=\"adj-grid bb-only\" id=\"bbAdjGrid\">\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjBezel\">회전 베젤</div>\n                <div class=\"adj-val\" id=\"bbAdjBezel\">0분 · 12시 핍 정렬</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjCrown\">용두</div>\n                <div class=\"adj-val\" id=\"bbAdjCrownV\">0단 · 잠금</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjWater\">방수</div>\n                <div class=\"adj-val\"><span data-i18n=\"bbAdjWaterV\">200m (660ft) 다이버</span></div>\n              </div>\n            </div>\n            <div class=\"adj-grid bb-only\" id=\"bbAdjGrid\">\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjBezel\">회전 베젤</div>\n                <div class=\"adj-val\" id=\"bbAdjBezel\">0분 · 12시 핍 정렬</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjCrown\">용두</div>\n                <div class=\"adj-val\" id=\"bbAdjCrownV\">0단 · 잠금</div>\n              </div>\n              <div class=\"adj-cell\">\n                <div class=\"adj-label\" data-i18n=\"bbAdjWater\">방수</div>\n                <div class=\"adj-val\"><span data-i18n=\"bbAdjWaterV\">200m (660ft) 다이버</span></div>\n              </div>\n            </div>" }],
    expectFailIds: ['id_unique', 'key_ids_once', 'adj_grid_blocks_unique', 'adj.bb58.single_grid', 'adj.bb58.no_dup_cells'],
  },
  {
    id: 'M15-v106-subhub-id-collision',
    title: 'Gate 32 · v106 subHub 그라디언트 id 충돌 회귀 (subHubGrad → subHub, index.html)',
    file: 'index.html',
    edits: [{ find: "<radialGradient id=\"subHubGrad\" cx=\"36%\" cy=\"30%\" r=\"82%\">", replace: "<radialGradient id=\"subHub\" cx=\"36%\" cy=\"30%\" r=\"82%\">" }],
    expectFailIds: ['id_unique', 'svg_ref_unique', 'key_ids_once'],
  },
  {
    id: 'M16-v106-care-checklist-dup',
    title: 'Gate 32 · v106 Submariner CARE 체크리스트 패널 2중 복제 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: "<div class=\"panel-card sub-only\">\n          <div class=\"sec-title\">\n            <span class=\"s-ico\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><path d=\"M12 3.2 19 6v5.6c0 4.2-2.8 7.4-7 9.2-4.2-1.8-7-5-7-9.2V6z\"/><polyline points=\"9 12.2 11.2 14.4 15.2 10.2\"/></svg> <span data-i18n=\"careChkTitle\">관리 체크리스트</span></span>\n            <span style=\"font-size:10.5px; color:var(--text-dim);\" data-i18n=\"careChkHint\">자동 저장</span>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_crown\" onclick=\"toggleCareCheck(this, 'sub_crown')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk1T\">용두 잠금 확인 (트리플록)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk1D\">세척·입수 전에 용두가 0단으로 잠겨 있는지 확인</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_crown\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_rinse\" onclick=\"toggleCareCheck(this, 'sub_rinse')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk2T\">바닷물 헹굼 (민물)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk2D\">바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_rinse\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_clean\" onclick=\"toggleCareCheck(this, 'sub_clean')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk3T\">비눗물·부드러운 브러시 세척</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk3D\">케이스·브레이슬릿을 비눗물과 부드러운 솔로 가끔 청소, 극세사 천으로 닦기</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_clean\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_service\" onclick=\"toggleCareCheck(this, 'sub_service')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk4T\">자가 점검 (권장 6개월)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk4D\">방수·용두 잠금·브레이슬릿 세척 상태 스스로 확인 (권장 6개월)</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_service\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_overhaul\" onclick=\"toggleCareCheck(this, 'sub_overhaul')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk5T\">제조사 정기 오버홀 (약 10년)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk5D\">롤렉스 FAQ 안내: 모델·사용량에 따라 약 10년 — 공식 리테일러·서비스센터 점검</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_overhaul\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n        </div>", replace: "<div class=\"panel-card sub-only\">\n          <div class=\"sec-title\">\n            <span class=\"s-ico\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><path d=\"M12 3.2 19 6v5.6c0 4.2-2.8 7.4-7 9.2-4.2-1.8-7-5-7-9.2V6z\"/><polyline points=\"9 12.2 11.2 14.4 15.2 10.2\"/></svg> <span data-i18n=\"careChkTitle\">관리 체크리스트</span></span>\n            <span style=\"font-size:10.5px; color:var(--text-dim);\" data-i18n=\"careChkHint\">자동 저장</span>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_crown\" onclick=\"toggleCareCheck(this, 'sub_crown')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk1T\">용두 잠금 확인 (트리플록)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk1D\">세척·입수 전에 용두가 0단으로 잠겨 있는지 확인</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_crown\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_rinse\" onclick=\"toggleCareCheck(this, 'sub_rinse')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk2T\">바닷물 헹굼 (민물)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk2D\">바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_rinse\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_clean\" onclick=\"toggleCareCheck(this, 'sub_clean')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk3T\">비눗물·부드러운 브러시 세척</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk3D\">케이스·브레이슬릿을 비눗물과 부드러운 솔로 가끔 청소, 극세사 천으로 닦기</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_clean\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_service\" onclick=\"toggleCareCheck(this, 'sub_service')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk4T\">자가 점검 (권장 6개월)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk4D\">방수·용두 잠금·브레이슬릿 세척 상태 스스로 확인 (권장 6개월)</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_service\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_overhaul\" onclick=\"toggleCareCheck(this, 'sub_overhaul')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk5T\">제조사 정기 오버홀 (약 10년)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk5D\">롤렉스 FAQ 안내: 모델·사용량에 따라 약 10년 — 공식 리테일러·서비스센터 점검</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_overhaul\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n        </div>\n\n        <div class=\"panel-card sub-only\">\n          <div class=\"sec-title\">\n            <span class=\"s-ico\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><path d=\"M12 3.2 19 6v5.6c0 4.2-2.8 7.4-7 9.2-4.2-1.8-7-5-7-9.2V6z\"/><polyline points=\"9 12.2 11.2 14.4 15.2 10.2\"/></svg> <span data-i18n=\"careChkTitle\">관리 체크리스트</span></span>\n            <span style=\"font-size:10.5px; color:var(--text-dim);\" data-i18n=\"careChkHint\">자동 저장</span>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_crown\" onclick=\"toggleCareCheck(this, 'sub_crown')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk1T\">용두 잠금 확인 (트리플록)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk1D\">세척·입수 전에 용두가 0단으로 잠겨 있는지 확인</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_crown\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_rinse\" onclick=\"toggleCareCheck(this, 'sub_rinse')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk2T\">바닷물 헹굼 (민물)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk2D\">바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_rinse\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_clean\" onclick=\"toggleCareCheck(this, 'sub_clean')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk3T\">비눗물·부드러운 브러시 세척</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk3D\">케이스·브레이슬릿을 비눗물과 부드러운 솔로 가끔 청소, 극세사 천으로 닦기</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_clean\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_service\" onclick=\"toggleCareCheck(this, 'sub_service')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk4T\">자가 점검 (권장 6개월)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk4D\">방수·용두 잠금·브레이슬릿 세척 상태 스스로 확인 (권장 6개월)</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_service\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n          <div class=\"check-row\" data-care-key=\"sub_overhaul\" onclick=\"toggleCareCheck(this, 'sub_overhaul')\">\n            <div>\n              <div style=\"font-size:12px; font-weight:600;\" data-i18n=\"subChk5T\">제조사 정기 오버홀 (약 10년)</div>\n              <div style=\"font-size:10.5px; color:var(--text-dim); margin-top:2px;\" data-i18n=\"subChk5D\">롤렉스 FAQ 안내: 모델·사용량에 따라 약 10년 — 공식 리테일러·서비스센터 점검</div>\n              <div class=\"care-meta\" id=\"careMeta_sub_overhaul\"></div>\n            </div>\n            <div class=\"check-box\"><svg class=\"ico14\" viewBox=\"0 0 24 24\"><polyline points=\"5.5 12.5 10 17 18.5 7.5\"/></svg></div>\n          </div>\n        </div>" }],
    expectFailIds: ['id_unique', 'key_ids_once', 'care.sub.single_checklist'],
  },
  {
    id: 'M17-v107-brand-thumb-missing',
    title: 'Gate 33 · v107 파텍필립 브랜드 카드 썸네일 누락 회귀 (CAT_BRANDS.thumb 제거, catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"emblem": "diamond", "thumb": "thumbs/nautilus.webp", "since": 1839', replace: '"emblem": "diamond", "since": 1839' }],
    expectFailIds: ['brand.thumb_all_live_brands', 'home.render_thumb_img'],
  },
  {
    id: 'M18-v107-live-pill-stale-12',
    title: 'Gate 33 · v107/v109/v112 헤더 배지 "18 LIVE" → "12 LIVE" 하드코딩 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: '<span class="hdr-live-pill" id="hdrLivePill"><i></i><span id="hdrLiveText">18 LIVE</span></span>', replace: '<span class="hdr-live-pill" id="hdrLivePill"><i></i><span id="hdrLiveText">12 LIVE</span></span>' }],
    expectFailIds: ['pill.static_text', 'pill.no_stale_static'],
  },
  {
    id: 'M19-v107-live-pill-hardcoded-js',
    title: 'Gate 33 · v107 헤더 LIVE 배지 동적 계산 → "15 LIVE" 리터럴 고정 회귀 (catalog.js syncHdrLivePill)',
    file: 'js/catalog.js',
    edits: [{ find: "el.textContent = catLiveTotal() + ' LIVE';", replace: "el.textContent = '15 LIVE';" }],
    expectFailIds: ['pill.no_hardcoded_literal', 'pill.dynamic_follows_catalog'],
  },
  {
    id: 'M20-v108-overseas-second-10x',
    title: 'Gate 27 · v108 오버시즈 Cal. 5100 초침 10배속 (0.75 → 7.5) 회귀',
    file: 'js/watches/overseas.js',
    edits: [{ find: 'Math.floor(ssRaw * 8) * 0.75', replace: 'Math.floor(ssRaw * 8) * 7.5' }],
    expectFailIds: ['overseas.sec.avg60', 'overseas.sec.maxstep'],
  },
  {
    id: 'M21-v108-overseas-dateDanger-deleted',
    title: 'Gate 28 · v108 core.js ADJUST_RULES.overseas.dateDanger [20,2] 삭제 회귀',
    file: 'js/core.js',
    edits: [{ find: "      overseas: { hotspotInAdjust: (kind, long) => { if (long) OVS.crownBy(-1); else OVS.crownNext(); }, demoOnlyInGuide: true, dateDanger: [20, 2] },",
              replace: "      overseas: { hotspotInAdjust: (kind, long) => { if (long) OVS.crownBy(-1); else OVS.crownNext(); }, demoOnlyInGuide: true }," }],
    expectFailIds: ['dateDanger.callers_registered', 'dateDanger.overseas'],
  },
  {
    id: 'M22-v108-overseas-brand-copypaste',
    title: 'Gate 29 · v108 overseas.js 설명서 인용 문맥에 타 브랜드(오메가 설명서) 복붙 회귀',
    file: 'js/watches/overseas.js',
    edits: [{ find: '바쉐론 콘스탄틴 설명서는 밤 10시(22:00)', replace: '오메가 공식 매뉴얼은 밤 10시(22:00)' }],
    expectFailIds: ['overseas.foreign_brand_in_manual'],
  },
  {
    id: 'M23-v108-vc-thumb-missing',
    title: 'Gate 33 · v108 CAT_BRANDS vc 실동작 thumb 누락 회귀 (catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"emblem": "star4", "thumb": "thumbs/overseas.webp", "since": 1755', replace: '"emblem": "star4", "since": 1755' }],
    expectFailIds: ['brand.thumb_all_live_brands', 'home.render_thumb_img'],
  },
  {
    id: 'M24-v109-reverso-second-10x',
    title: 'Gate 27 · v109 리베르소 Cal. 822/2 스몰 세컨드 10배속 (1.0 → 10.0) 회귀',
    file: 'js/watches/reverso.js',
    edits: [{ find: 'Math.floor(ssRaw * 6) * 1.0', replace: 'Math.floor(ssRaw * 6) * 10.0' }],
    expectFailIds: ['reverso.sec.avg60', 'reverso.sec.maxstep'],
  },
  {
    id: 'M25-v109-reverso-hour-24h',
    title: 'Gate 27 · v109 리베르소 시침 12시간 → 24시간 회전 오류 회귀',
    file: 'js/watches/reverso.js',
    edits: [{ find: 'const hAng = ((hh % 12) + mm / 60 + ssRaw / 3600) * 30;', replace: 'const hAng = ((hh % 24) + mm / 60 + ssRaw / 3600) * 15;' }],
    expectFailIds: ['reverso.hr.rate'],
  },
  {
    id: 'M26-v109-reverso-brand-copypaste',
    title: 'Gate 29 · v109 reverso.js 공식 안내서 인용 문맥에 타 브랜드(오메가 공식 매뉴얼) 복붙 회귀',
    file: 'js/watches/reverso.js',
    edits: [{ find: '예거 르쿨트르 공식 안내서는 용두가 잠기는 지점에서', replace: '오메가 공식 매뉴얼은 용두가 잠기는 지점에서' }],
    expectFailIds: ['reverso.foreign_brand_in_manual'],
  },
  {
    id: 'M27-v109-reverso-i18n-key-deleted',
    title: 'Gate 30 · v109 REV_I18N ko: livePill 키 삭제 — ko/en/ja 키 불일치 회귀',
    file: 'js/watches/reverso.js',
    edits: [{ find: ", livePill: '실시간',", replace: ',' }],
    expectFailIds: ['reverso.key_parity', 'reverso.T_keys'],
  },
  {
    id: 'M28-v109-reverso-adjust-rule-deleted',
    title: 'Gate 28 · v109 core.js ADJUST_RULES.reverso 규칙 삭제 회귀',
    file: 'js/core.js',
    edits: [{ find: '      reverso:  { hotspotInAdjust: (kind, long) => { if (long) REV.crownBy(1); else REV.crownNext(); }, demoOnlyInGuide: true },\n', replace: '' }],
    expectFailIds: ['rules.all_watches'],
  },
  {
    id: 'M29-v109-jlc-thumb-missing',
    title: 'Gate 33 · v109 CAT_BRANDS jlc 실동작 thumb 누락 회귀 (catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"emblem": "reverso", "thumb": "thumbs/reverso.webp", "since": 1833', replace: '"emblem": "reverso", "since": 1833' }],
    expectFailIds: ['brand.thumb_all_live_brands', 'home.render_thumb_img'],
  },
  {
    id: 'M30-v110-spb143-date-reverse',
    title: 'Gate 34 · v110 SPB143 날짜 시계 방향 역방향 감소 회귀 (spb143.js)',
    file: 'js/watches/spb143.js',
    edits: [{ find: "if (dir > 0) { toast(T('dateCCWOnly')); flashHot('crown'); return; }", replace: "if (dir > 0) { st.dateAdd -= 1; flashHot('crown'); return; }" }],
    expectFailIds: ['spb.cw_guard_toast', 'spb.single_direction_runtime'],
  },
  {
    id: 'M31-v110-dw-alm-blong-label',
    title: 'Gate 34 · v110 G-SHOCK ALM 모드 B 길게 라벨 미분리(화면 깜빡임 고정) 회귀 (dw5600.js)',
    file: 'js/watches/dw5600.js',
    edits: [{ find: "if (st.mode === 'ALM') return 'Alm';", replace: "if (st.mode === 'ALM') return '';" }],
    expectFailIds: ['dw.alm_bLong_label_sync'],
  },
  {
    id: 'M32-v110-toast-reset-missing',
    title: 'Gate 34 · v110 모델 전환 시 토스트 초기화(resetToast) 누락 회귀 (app.js)',
    file: 'js/app.js',
    edits: [{ find: "      resetToast(); /* v110 #07: 이전 시계의 토스트 텍스트·타이머·aria-live 즉시 초기화 */\n", replace: "\n" }],
    expectFailIds: ['toast.reset_on_watch_switch'],
  },
  {
    id: 'M33-v110-spec-snow-label-key',
    title: 'Gate 34 · v110 Snowflake 방수·항자성 라벨을 공통 specWRL(방수/무게)로 되돌림 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: 'data-i18n="specWRLMag">방수 · 항자성', replace: 'data-i18n="specWRL">방수 · 항자성' }],
    expectFailIds: ['spec.label_value_all17'],
  },
  {
    id: 'M34-v110-bb58-caremeta-missing',
    title: 'Gate 34 · v110 BB58 CARE careMeta 정의(bb_bezel) 삭제 회귀 (f950.js)',
    file: 'js/watches/f950.js',
    edits: [{ find: "{ key: 'bb_bezel', interval: 30 }, ", replace: '' }],
    expectFailIds: ['care.careMeta_all_rows'],
  },
  {
    id: 'M35-v110-spec-wrl-glass-key-missing',
    title: 'Gate 34 · v110 공통 번역 키 specWRLGlass 삭제 회귀 (core.js)',
    file: 'js/core.js',
    edits: [{ find: "specWRLGlass:'방수 · 유리', specWRLMag:'방수 · 항자성',", replace: "specWRLMag:'방수 · 항자성'," }],
    expectFailIds: ['spec.label_value_all17'],
  },
  {
    id: 'M36-v112-sw-cache-name-regress',
    title: 'Gate 35 · v112 sw.js 캐시 이름을 구버전 v111 으로 되돌림 회귀 (sw.js)',
    file: 'sw.js',
    edits: [{ find: "const CACHE_NAME = 'attesa-f950-v112';", replace: "const CACHE_NAME = 'attesa-f950-v111';" }],
    expectFailIds: ['v112.version_markers'],
  },
  {
    id: 'M37-v112-tank-thumb-path-broken',
    title: 'Gate 35 · v112 카탈로그 tank 썸네일 경로 깨짐 회귀 (catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"thumb": "thumbs/tank.webp", "since": 1847', replace: '"thumb": "thumbs/tank_old.webp", "since": 1847' }],
    expectFailIds: ['v112.thumbs18_list'],
  },
  {
    id: 'M38-v112-index-script-version-stale',
    title: 'Gate 35 · v112 index.html core.js 버전 표기 v111 잔존 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: '<script src="./js/core.js?v=112"></script>', replace: '<script src="./js/core.js?v=111"></script>' }],
    expectFailIds: ['v112.version_markers'],
  },
  {
    id: 'M39-v112-tank-thumb-precache-missing',
    title: 'Gate 35 · v112 sw.js tank 썸네일 프리캐시 누락 회귀 (sw.js)',
    file: 'sw.js',
    edits: [{ find: "  './thumbs/tank.webp',\n", replace: '' }],
    expectFailIds: ['v112.thumbs18_webp_rgba320'],
  },
  {
    id: 'M40-v112-zulu-second-10x',
    title: 'Gate 36 · v112 롱진 스피릿 줄루 타임 초침 10배속 (3.5 Hz 6/7° → 60/7°) 회귀 (longines.js)',
    file: 'js/watches/longines.js',
    edits: [{ find: 'Math.floor(ssRaw * 7) * (6 / 7)', replace: 'Math.floor(ssRaw * 7) * (60 / 7)' }],
    expectFailIds: ['longines.sec.avg60', 'zulu.beat_3_5hz'],
  },
  {
    id: 'M41-v112-zulu-gmt-30deg-per-hour',
    title: 'Gate 36 · v112 롱진 24시간 GMT 침 30°/h (12시간 1회전) 오류 회귀 (longines.js)',
    file: 'js/watches/longines.js',
    edits: [{ find: '* 15) % 360', replace: '* 30) % 360' }],
    expectFailIds: ['longines.gmt.rate', 'zulu.gmt_24h_15deg'],
  },
  {
    id: 'M42-v112-zulu-local-jump-no-date',
    title: 'Gate 36 · v112 롱진 1단 현지 시침 점핑의 자정 날짜 연동(dayShift) 제거 회귀 (longines.js)',
    file: 'js/watches/longines.js',
    edits: [{ find: 'const dayShift = Math.floor(total / 24);', replace: 'const dayShift = 0;' }],
    expectFailIds: ['zulu.local_jump_plus1', 'zulu.local_jump_minus1'],
  },
  {
    id: 'M43-v112-zulu-caremeta-missing',
    title: 'Gate 36 · v112 롱진 CARE careMeta 정의(lng_crown) 삭제 회귀 (f950.js)',
    file: 'js/watches/f950.js',
    edits: [{ find: "      { key: 'lng_crown', interval: 30 },\n", replace: '' }],
    expectFailIds: ['zulu.caremeta_4', 'care.careMeta_all_rows'],
  },
  {
    id: 'M44-v112-zulu-spec-wrl-label',
    title: 'Gate 36 · v112 롱진 방수·유리 행 라벨을 공통 specWRL(방수/무게)로 되돌림 회귀 (index.html)',
    file: 'index.html',
    edits: [{ find: '<td data-i18n="specWRLGlass">방수 · 유리</td><td data-i18n="lngSpecWRV">', replace: '<td data-i18n="specWRL">방수 · 유리</td><td data-i18n="lngSpecWRV">' }],
    expectFailIds: ['zulu.spec_3lang', 'spec.label_value_all17'],
  },
  {
    id: 'M45-v112-zulu-brand-thumb-path-broken',
    title: 'Gate 36 · v112 롱진 브랜드 카드 thumb 경로 깨짐 회귀 (catalog.js)',
    file: 'js/catalog.js',
    edits: [{ find: '"thumb": "thumbs/zulu.webp", "since": 1832', replace: '"thumb": "thumbs/zulu_old.webp", "since": 1832' }],
    expectFailIds: ['v112.thumbs18_list', 'zulu.catalog_live'],
  },
  {
    id: 'M46-v112-zulu-screw-wind-ccw',
    title: 'Gate 36 · v112 롱진 0단 수동 감기가 반시계(CCW)에도 감기는 오류 회귀 (longines.js)',
    file: 'js/watches/longines.js',
    edits: [{ find: 'if (dir > 0) { st.windTurns += 1; clickFeedback(); flashHot(\'crown\'); paint(); renderAdjust(); }\n          else { toast(T(\'noWind\')); }', replace: 'st.windTurns += 1; clickFeedback(); flashHot(\'crown\'); paint(); renderAdjust();' }],
    expectFailIds: ['zulu.screw_wind_cw_only'],
  },
];

function copyTree(dst) {
  fs.cpSync(path.join(F950_DIR, 'js'), path.join(dst, 'js'), { recursive: true });
  /* v105 Gate 31 은 index.html 정적 폴백(data-i18n) 도 실제로 읽는다 — 임시 사본에도 함께 복사 */
  fs.copyFileSync(path.join(F950_DIR, 'index.html'), path.join(dst, 'index.html'));
  /* v107 Gate 33 은 sw.js 프리캐시 목록과 thumbs/*.webp 실제 파일도 읽는다 — 임시 사본에도 함께 복사 */
  fs.copyFileSync(path.join(F950_DIR, 'sw.js'), path.join(dst, 'sw.js'));
  fs.cpSync(path.join(F950_DIR, 'thumbs'), path.join(dst, 'thumbs'), { recursive: true });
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
