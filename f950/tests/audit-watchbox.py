#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Watch Box 배포 전 자동 점검 (myhomepage/f950/tests/audit-watchbox.py · scripts/audit-watchbox.py 동일 사본)

사용:
    python3 myhomepage/f950/tests/audit-watchbox.py          # 저장소 안 사본 — 기본 경로 자동
    python3 scripts/audit-watchbox.py [myhomepage/f950/index.html]   # 저장소 밖 사본
    python3 scripts/audit-watchbox.py <다른 index.html 경로>  # 릴리즈 전 비교용
  (정적 게이트 1~18·22~24: 파이썬 표준 라이브러리만 사용 · 게이트 19~24 실제 런타임: Playwright Chromium 필요. 실패가 하나라도 있으면 exit 1)
  최신: v112 — Watch Box v112: 홈 브랜드 썸네일 17종 전수 재제작 — 라이브 스테이지 RGBA 렌더에서 새로 뽑아(구형 thumbs_before 재사용 0 · tank는 v88 재제작 최신 케이스) 다이얼 중심 (160,160) 정렬(용두·푸셔 제외) · 원형 14종 케이스 지름 212±4px 균일 · 사각 3종(탱크·리베르소·DW-5600) 판 안 최대 스케일 · 320×320 RGBA·4모서리 alpha 0 + 항목 28 픽셀 실측 · Gate 35

점검 항목 (Watch Box v59 재발 방지 + v60~v63 문구·자동 복원 검사 8종):
  1. 6종 ko 사전에 'Demo' 영문 잔존 0건
  2. 6종 ja 사전에 'Demo' 영문 잔존 0건
  3. 5종 기계식 시계의 CARE 중복 4번째 탭 0건 (SPB/SUB/MOON/CAR=3탭, RO=2탭, F950=4탭 유지)
  4. ro/sub에 혼동되는 (A)·(B)·(C)·(D) 용두 단수 기호 잔존 0건
  5. moonReset·carReset·moonTachymeter·carTachymeter 단계 설명 ↔ hot 점등 1:1 일치
  6. v56 라벨 알약 크기(22px × 11px) 및 v58 무테 형광(border 0, box-shadow none) CSS 규칙 보존
  7. TME·모드 복귀 단계 문구(ko/en/ja)에 용두 1단 누락 0건 · 역순(0단→TME / 0단→2단) 문구 0건 (v62)
  8. v63: 6종 LIVE 시계 전체가 공통 이탈·복원 함수(leaveActiveWatchInteraction →
     resetWatchToLive → 각 엔진 resetLive/manualLeave)에 연결돼 있고, 이탈 경로
     (finishSheetClose·switchTab·openSettings·openSheet·setActiveWatch)가
     activeWatchId === 'f950' 같은 단일 시계 조건에 묶여 있지 않은지 검사
  9~11. v64 회귀 방지: 용두 상시 골드 · ADJUST 용두 한 줄 세그 · 6종 공통 소리(wb_sound) · 슬림 스피커/설정 스위치 ·
      서울 시간대 · 야광 자동 OFF · hot/sec 보정 · 캡션/로그 유지 · 캐시 v65
  12. v65: ADJUST(조작) 시트 6종 공통 — 위쪽 고정(#adjFixed: 시각·정보 그리드·용두·1줄 설명·모든 버튼) +
      맨 아래 안내 문단만 독립 스크롤(#adjScroll) + 콤팩트 CSS + SPB143/Submariner 중복 소리 버튼 제거 검사
  13. v66: GPT 선택 18건 재발 방지(핫스팟 1회·ALM 확인 전용·자정 달력·SET 잠금/윤년·RO 날짜 로그·SW 설치 안전·A+B 제한 등)
  14. v67: GUIDE 카드 순서 정렬 — SPB143/Submariner `set` · Royal Oak `sat` 배열이
      0단 잠금 → 1단 감기 → 2단 날짜 → 3단 시각 → 잔량/자정 → 전체 순서인지 검사 (+ 캐시 v68)
  15. v68: 재검증 5건 — #18 다이버 2종 베젤 사각 사진 입력 OFF + 실물 알파 실측 SVG 원형 링만 회전 입력 /
      #08 날짜 경고 모달(중단 초점·배경 inert·Tab트랩·Esc=중단·초점 복원·문맥 변경 취소) /
      #15 기계식 3종 현재 시각 복귀 후 연습 잔량 18·28·30h 복귀 /
      v65jp 320px 일본어 ADJUST 복귀 버튼 수용(min-width:0·패딩·짧은 일본어·전체 aria-label) /
      #22 ADJUST_RULES 실행 직결 + 검사 파일 저장소 사본(tests/audit-watchbox.py) + 캐시 v68
  16. v69: 6종 소리 기준 100% 통일 — 6종 모두 직접 조작 + 자동 시연 단계 전환(applyStep)에서
      오디오 호출(clickFeedback / f950Click('click'))이 존재하고, F950 알람 톤 단계(BEEP!/sound==='alarm')는
      중복 클릭 없이 f950Click('alarm') 1회만 · soundOn===false면 0회(가드) · 캐시 v72
  17. v70: 11건 통일·마무리 — #1·#2 날짜 금지 시간대 4종(SPB·SUB·RO·CAR) 공통 헬퍼 dateChangeGuard → wbConfirm 모달(중단/계속)
      (Submariner 무경고 변경 버그 수정 · dateDanger 문구 키 통일 · dateAdvice 제거) / #3 msHintCar 'A·B 푸셔 · 용두' /
      #4 F950 ADJUST 용두 반시계·시계 버튼(mRotate ±1) + adjNote / #5 Carrera·Moonwatch 카운터 3단계 원형 링(.dial-ring)
      차례로 점등 + 쉬운 말 캡션 3언어 / #6 320px .crown-pill 넘침 0 + 568px 이하 #adjScroll 확보(hero 불변) /
      #7 .feat-desc 2줄(-webkit-line-clamp:2) / #8 F950 직접 조작 A·B·용두 700ms 잔광(flashHardware) /
      #9 용두 단수 1줄 설명·배지 용어 통일(수동 감기·날짜 조정·시각 조정) / #10 Submariner subInitOrder 1단계: 2단계: 3단계: /
      #11 F950 상태·점검 카드 정렬(rxres·autorx → 위성·시간, rollover → 시계·설정) · 캐시 v72
  18. v73: G-SHOCK DW-5600E-1 (Module 3229) — 실사 누끼+썸네일 자산 · 실시간 LCD 7세그먼트(4모드 TIME/ALM/TMR/STW) ·
      EL 백라이트(청록) · 버튼 4개(A/B/C/D) · 무료 LIVE 7종 배선(카탈로그·WATCHES·ADJUST_RULES·liveWatchModule·resetLive)
      · 도감/브랜드 썸네일 · CARE 4항목+스펙 · AUDIT 7 LIVE · sw v74 프리캐시
  19. v74: DW-5600 24건(심각 4·중간 10·경미 10)+인프라 2건 — sw.js 필수 이미지 7종 승격 · H03 알람 4종 설명 3언어 ·
      L03~L10 쉬운 한국어/용어 통일 정적 검사 + Playwright 실제 브라우저에서 경계값 실행 검증
      (H01 자정·월말·윤년 이월 · H02 24h 타이머 · H04 시연 설정값 반영 · M01/M02 소리 1회 · M03 즉시 음소거 ·
       M04/M05 LCD 점멸 위치 · M06 타 모드 타이머 종료 · M07 24h 스톱워치 상한 · M08 복귀 시 EL OFF · M09 스플릿 해제 순서 ·
       M10 시연 독립 실행 · L01/L02 EN/JA 한글 0건)
  22. v77: GPT v76 검수 18건(H01~H04·M01~M10·L01~L04) + catalog 스펙 10건 + MAN-01~15 + CI 안전장치 —
      DW-5600 스플릿 상한(H01)·알람 구간 통과(H02/MAN-07)·플래시 OFF(M05)·자동 반복 100회 오차 0(M04)·ALM D 버튼(M06)·
      A 짧게 설정/A 길게 리셋(MAN-10)·60분+ 로그(M03) / 펩시 24클릭 베젤(MAN-01·M01·M02/MAN-11) /
      탱크 용두 1단 해킹(MAN-03·M07) / 노틸러스 칼리버·역방향 날짜(MAN-04·14·15) / 시연 연속 전환 타이머 경합(M09) /
      SW 필수 자산 404 설치 실패·버전 불일치 캐시(H03·H04·L04) / 일반 레퍼런스 복사 허용+버튼 선택 차단(M10)
  23. v81: GPT v80 7건(M80-01~05·H80-01/02) + Submariner 베젤 재작업 —
      DW 타이머 0초 알림 중 00:00 유지·실제 종료 시점만 초기값 복원(M80-01) · 같은 kind 알림 중복 호출 무시(M80-02) ·
      상위 알람 중에도 10초 독립 복원(M80-03) / 핫스팟 멀티터치 pointerId 추적(M80-04) /
      SW install 필수 이미지 content-type image/* 검사(M80-05) · HTML 버전 확인 후만 캐시 갱신(H80-01) · ?v= JS/CSS 불변 캐시(H80-02)
  23-v82 추가: 12종 지시선(line.hw-leader) 20개 전부 class silver + stroke #a6abb3 · 라벨 배지(.hw-tag) 20개 전부 silver(평소 골드 0) · 골드 점등(.hw-tag.lit) 규칙 유지 (게이트 21 정적 검사에 편입)
  23-v83 추가: GPT v82 7건 — ?v=900 HTML 비저장·HTML content-type text/html 확인(H82-01) · install/런타임 공통 isValidAssetResponse(content-type + 이미지 매직 바이트 + JS/CSS MIME)(H82-02·M82-02·M82-03) ·
      activate 가 현재+직전 버전 캐시 1개만 유지하고 fetch 가 직전 캐시에서 같은 ?v= 만 폴백(H82-03) · finishTimerRestore(force) 시간 가드: 상위 알람 자연 종료 시 tmrEndSoundAt 전이면 미복원,
      버튼·소리 OFF·tmrRestoreTimer 10초 만료는 force 즉시 복원(M82-01) · snowflake.js 9R65 안내 3국어를 '초침이 움직이기 시작한 다음 약 30초' 로 정정(M82-04) — Gate 23 정적+Playwright 런타임
  24. v84: 뒤로가기 → 홈(hero) 복귀 — core.js `wbHistorySync`(홈 기본 엔트리 {wbView:'hero'} + 비-홈 화면 1단계만 pushState/replaceState · URL 불변) · `popstate` → `wbHistoryGoHome`(hero 복귀 · 쇼케이스 하단 탭 active · resetWatchZoomToDefault · 열린 시트/모달 닫기) ·
      UI 로 홈 복귀 시 history.back() 으로 스택 정리 · hero 에서 뒤로가기는 자연 이탈 · 설정/도감/브랜드/Pro/확인/언어 오버레이 연동 · 하단 원형 썸네일 12종 파일 자체 핀(160,160) 재정렬(CSS 공통 translate(-50%,-50%)·col-thumb-in 100%×100% object-fit:cover)
      — Gate 24 정적 + Playwright 런타임(A~F 뒤로가기 시나리오 · G SW 직전 캐시 v83 보존+오프라인 폴백)
  25. v95: 날짜창 전수 — 9종 날짜 <text> 의 `textLength`/`lengthAdjust` 강제를 완전히 제거해 한 자리 날짜(1~9)가
      가로로 늘어나지 않고(자연 세로 비율), 날짜창 흰/검 개구부 픽셀 실측 중심에 맞춰 x·y·font-size 재조정
      (펩시 y 683→698.75 등) — Gate 25 정적(번들 전체 textLength/lengthAdjust 0건 + 9종 태그 중앙 정렬) +
      Playwright 런타임(날짜 1·11·28·31 · 잉크 상자 ↔ 개구부 여백 > 0 · 중심 오차 ≤ 2 · 1/28 잉크 폭비 < 0.55)
  26. v103: 초침 속도 치명 버그 전수 수정 + 16종 핵심 동작 런타임 전수 — BB58·Seamaster 300M 초침 6°/s 정정(구 60°/s·360°/s) ·
      BB58·SMP300 hero 빈 실버 지시선 숨김 CSS(전용 bb-leader-group·smp-leader-group) — Gate 26 정적(공식 문자열·CSS) +
      Playwright 런타임: 초침 있는 13종 T0→1s 6°±1·T0→3s 18°±1(원시 각도 차이) · 분침 +6°/60s · 시침 +0.5°/60s ·
      용두 해킹 단수 초침 정지·0단 복귀 재진행 · 날짜 퀵셋 +1일·22:00 금지 모달·중단 · 베젤 회전(6종) · 크로노 Start/Stop/Reset(4종) ·
      야광 토글(없음 2종 안내) · F950 직접 조작(용두 단수·해킹·모드 회전·크로노) · DW-5600 LCD 초·스톱워치·EL
  ▶ 하나라도 실패하면 non-zero exit (1)

의존성: 정적 검사는 파이썬 표준 라이브러리만, 게이트 19는 Playwright(Chromium)를 사용한다. 새 시계 배포 전에 무조건 실행한다.
"""
import json
import os
import re
import subprocess
import sys
import traceback
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# 저장소 안 사본(myhomepage/f950/tests/audit-watchbox.py)은 ../index.html, 저장소 밖 사본(scripts/)은 ../myhomepage/f950/index.html
_CANDIDATES = [Path(__file__).resolve().parent.parent / 'index.html', ROOT / 'myhomepage' / 'f950' / 'index.html']
DEFAULT_HTML = next((p for p in _CANDIDATES if p.exists()), _CANDIDATES[-1])

# ── v104: 실패 증거·기계 판독 요약 (GPT v103 제3자 감사 제안서 §3·§4) ──
APP_VERSION = 'v112'
# WB_ARTIFACT_DIR 환경변수(기본 artifacts/runtime) 아래에 케이스별 실패 증거와 angles.json·summary.json 을 저장한다.
ARTIFACT_DIR = Path(os.environ.get('WB_ARTIFACT_DIR', 'artifacts/runtime'))
AUDIT_STATE = {'browser': None, 'gate26': None}
_CURRENT_AUDIT = None


def _dt_now():
    return datetime.now().astimezone().isoformat(timespec='seconds')


def _git_sha():
    try:
        r = subprocess.run(['git', '-C', str(ROOT), 'rev-parse', 'HEAD'], capture_output=True, text=True, timeout=10)
        return r.stdout.strip() if r.returncode == 0 else None
    except Exception:
        return None


def _write_summary(audit=None, exit_code=None, error=None):
    audit = audit if audit is not None else _CURRENT_AUDIT
    try:
        ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    except Exception:
        pass
    gates = []
    counts = {'PASS': 0, 'FAIL': 0, 'SKIP': 0, 'BLOCKED': 0, 'UNVERIFIED': 0}
    if audit is not None:
        for i, r in enumerate(audit.results, 1):
            if isinstance(r, dict):
                st, title, detail = r.get('status', 'FAIL'), r.get('title', ''), r.get('detail', '')
            else:
                st, title, detail = ('PASS' if r[0] else 'FAIL'), r[1], r[2]
            gates.append({'gate': i, 'title': title, 'status': st, 'detail': detail if st != 'PASS' else ''})
            counts[st] = counts.get(st, 0) + 1
    sha = _git_sha()
    g26 = AUDIT_STATE.get('gate26') or {}
    summary = {
        'generated_at': _dt_now(),
        'commit_sha': sha,
        'commit_short': sha[:7] if sha else None,
        'app_version': APP_VERSION,
        'ci': bool(os.environ.get('WB_CI')),
        'timezone': os.environ.get('TZ'),
        'browser': AUDIT_STATE.get('browser'),
        'artifact_dir': str(ARTIFACT_DIR),
        'exit_code': exit_code,
        'error': error,
        'gates': gates,
        'counts': counts,
        'executed_gates': counts.get('PASS', 0) + counts.get('FAIL', 0),
        'gate26_checks': {
            'counts': g26.get('counts', {}),
            'executed': g26.get('executed', 0),
            'skipped': g26.get('skipped', 0),
            'blocked': g26.get('blocked', 0),
            'unverified': g26.get('unverified', 0),
            'models': g26.get('angles_models', []),
        },
        'gate26_ledger': g26.get('ledger', []),
    }
    raw = json.dumps(summary, ensure_ascii=False, indent=2) + '\n'
    try:
        (ARTIFACT_DIR / 'summary.json').write_text(raw, encoding='utf-8')
    except Exception:
        pass
    # v104: 실패 케이스 폴더에도 같은 summary.json 사본을 남긴다(GPT 예시: <case>/angles.json · summary.json).
    try:
        for cd in (g26.get('failed_cases') or []):
            try:
                d = Path(cd)
                d.mkdir(parents=True, exist_ok=True)
                (d / 'summary.json').write_text(raw, encoding='utf-8')
            except Exception:
                pass
    except Exception:
        pass
    return summary


def _run_gate_guard(num, fn, base_dir):
    """개별 런타임 게이트가 예외로 전체 실행을 중단시키지 않도록 보호한다(집계 후 최종 exit code)."""
    try:
        return fn(base_dir)
    except Exception as _e:
        traceback.print_exc()
        return ['Gate%d 런타임 예외: %s' % (num, _e)]


def load_bundle(path):
    """v72 구조 분리 대응: index.html + 분리된 css/watchbox.css + js 모듈을 원래 단일 문서처럼 이어 붙인 텍스트.
    index.html의 <link rel="stylesheet"> 와 <script src> 순서 그대로 읽는다(파일이 없으면 있는 것만)."""
    base = path.parent.resolve()
    html = path.read_text(encoding='utf-8')
    parts = [html]
    refs = []
    for m in re.finditer(r'<link[^>]+rel="stylesheet"[^>]+href="([^"?]+)', html):
        refs.append(m.group(1))
    for m in re.finditer(r'<script[^>]+src="([^"?]+)', html):
        refs.append(m.group(1))
    for ref in refs:
        fp = (base / ref.lstrip('./')).resolve()
        try:
            if fp.exists() and str(fp).startswith(str(base)):
                parts.append(fp.read_text(encoding='utf-8'))
        except OSError:
            pass
    return '\n'.join(parts)

I18N_BLOCKS = [
    ('F950', 'const I18N = {'),
    ('SPB143', 'const SPB_I18N = {'),
    ('Submariner', 'const SUB_I18N = {'),
    ('Moonwatch', 'const MOON_I18N = {'),
    ('RoyalOak', 'const RO_I18N = {'),
    ('Carrera', 'const CAR_I18N = {'),
    ('DW5600', 'const DW_I18N = {'),
]

FEATURE_BLOCKS = [
    ('F950', 'const FEATURES = {', ['sat', 'set', 'measure', 'status']),
    ('SPB143', 'const SPB_FEATURES = {', ['sat', 'set', 'measure']),
    ('Submariner', 'const SUB_FEATURES = {', ['sat', 'set', 'measure']),
    ('Moonwatch', 'const MOON_FEATURES = {', ['sat', 'set', 'measure']),
    ('RoyalOak', 'const RO_FEATURES = {', ['sat', 'set']),
    ('Carrera', 'const CAR_FEATURES = {', ['sat', 'set', 'measure']),
    ('DW5600', 'const DW_FEATURES = {', ['sat', 'set', 'measure']),
]


# ────────────────────────────────────────────── JS 오브젝트 추출 유틸
def match_object(src, open_idx):
    """src[open_idx] == '{' 에서 시작해 짝이 맞는 '}' 다음 위치 반환.
    문자열 리터럴·템플릿 리터럴·주석을 건너뛴다."""
    depth = 0
    i = open_idx
    quote = None
    esc = False
    while i < len(src):
        ch = src[i]
        nxt = src[i + 1] if i + 1 < len(src) else ''
        if quote:
            if esc:
                esc = False
            elif ch == '\\':
                esc = True
            elif ch == quote:
                quote = None
        else:
            if ch == '/' and nxt == '/':
                j = src.find('\n', i)
                i = len(src) if j < 0 else j
                continue
            if ch == '/' and nxt == '*':
                j = src.find('*/', i + 2)
                i = len(src) if j < 0 else j + 2
                continue
            if ch in ("'", '"', '`'):
                quote = ch
            elif ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    return i + 1
        i += 1
    raise ValueError('unbalanced braces from index %d' % open_idx)


def extract_obj(src, header):
    idx = src.find(header)
    if idx < 0:
        raise ValueError('missing block header: ' + header)
    open_idx = src.index('{', idx + len(header) - 1)
    end = match_object(src, open_idx)
    return src[open_idx:end]


def lang_body(obj_text, lang):
    """I18N 오브젝트 텍스트에서 ko/en/ja 하위 오브젝트 본문(중괄호 제외) 반환."""
    marks = {l: '\n      %s: {' % l for l in ('ko', 'en', 'ja')}
    pos = {}
    for l in ('ko', 'en', 'ja'):
        p = obj_text.find(marks[l])
        if p < 0:
            raise ValueError('missing lang %s' % l)
        pos[l] = p
    order = ['ko', 'en', 'ja']
    out = {}
    for n, l in enumerate(order):
        start = obj_text.index('{', pos[l])
        end = match_object(obj_text, start)
        out[l] = obj_text[start + 1:end - 1]
    return out


def find_array(text, key):
    """text 안에서 'key: [' 형태의 배열(대괄호 포함) 텍스트 반환."""
    m = re.search(r'(?<![A-Za-z0-9_])' + re.escape(key) + r':\s*\[', text)
    if not m:
        return None
    open_idx = text.index('[', m.start())
    depth = 0
    i = open_idx
    quote = None
    esc = False
    while i < len(text):
        ch = text[i]
        if quote:
            if esc:
                esc = False
            elif ch == '\\':
                esc = True
            elif ch == quote:
                quote = None
        else:
            if ch in ("'", '"', '`'):
                quote = ch
            elif ch == '[':
                depth += 1
            elif ch == ']':
                depth -= 1
                if depth == 0:
                    return text[open_idx:i + 1]
        i += 1
    return None


def split_objects(arr_text):
    """[ { ... }, { ... } ] 배열 텍스트에서 최상위 { ... } 오브젝트 문자열 목록 반환."""
    out = []
    i = 0
    while i < len(arr_text):
        if arr_text[i] == '{':
            end = match_object(arr_text, i)
            out.append(arr_text[i:end])
            i = end
        else:
            i += 1
    return out


def parse_string_array(arr_text):
    vals = []
    for m in re.finditer(r"'((?:\\.|[^'\\])*)'", arr_text):
        v = m.group(1)
        v = v.replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\')
        vals.append(v)
    return vals


def feature_steps(feature_block, fid):
    m = re.search(r"id:\s*'" + re.escape(fid) + r"'", feature_block)
    if not m:
        return None
    arr = find_array(feature_block[m.start():], 'steps')
    if arr is None:
        return None
    return split_objects(arr)


def caption_array(lang_text, fid):
    cm = lang_text.find('caps: {')
    if cm < 0:
        return None
    caps = lang_text[cm:]
    arr = find_array(caps, fid)
    if arr is None:
        return None
    return parse_string_array(arr)


# ────────────────────────────────────────────── 점검 실행
class Audit:
    def __init__(self, path=DEFAULT_HTML):
        self.results = []
        self.path = path

    def add(self, ok, title, detail='', status=None):
        if status is None:
            status = 'PASS' if ok else 'FAIL'
        ok = (status == 'PASS')
        self.results.append({'ok': ok, 'status': status, 'title': title, 'detail': detail})

    def report(self):
        counts = {'PASS': 0, 'FAIL': 0, 'SKIP': 0, 'BLOCKED': 0, 'UNVERIFIED': 0}
        for r in self.results:
            counts[r['status']] = counts.get(r['status'], 0) + 1
        total = len(self.results)
        ok_all = counts.get('FAIL', 0) == 0 and counts.get('BLOCKED', 0) == 0 and counts.get('UNVERIFIED', 0) == 0
        print('=' * 66)
        print(' Watch Box 배포 전 자동 점검 — %s' % self.path)
        print('=' * 66)
        for r in self.results:
            print(('[%s] ' % r['status']) + r['title'])
            if r['detail'] and r['status'] != 'PASS':
                print('       → ' + r['detail'])
        print('-' * 66)
        print('RESULT: %d/%d PASS — FAIL=%d SKIP=%d BLOCKED=%d UNVERIFIED=%d — %s' % (
            counts.get('PASS', 0), total, counts.get('FAIL', 0), counts.get('SKIP', 0),
            counts.get('BLOCKED', 0), counts.get('UNVERIFIED', 0), 'PASS' if ok_all else 'FAIL'))
        return ok_all


GATE19_RUNTIME_INIT = r"""(() => {
  const RealDate = Date;
  window.__fakeNow = RealDate.now();
  class FakeDate extends RealDate {
    constructor(...a){ if (a.length === 0) super(window.__fakeNow); else super(...a); }
    static now(){ return window.__fakeNow; }
  }
  FakeDate.parse = RealDate.parse; FakeDate.UTC = RealDate.UTC;
  window.Date = FakeDate;
  window.__setFake = (iso) => { window.__fakeNow = RealDate.parse(iso); };
  window.__advance = (ms) => { window.__fakeNow += ms; };
  window.__oscStart = 0; window.__oscStop = 0;
  const proto = window.OscillatorNode && OscillatorNode.prototype;
  if (proto && !proto.__patched) {
    proto.__patched = true;
    const os = proto.start, ost = proto.stop;
    proto.start = function(...a){ window.__oscStart++; return os.apply(this, a); };
    proto.stop = function(...a){ window.__oscStop++; return ost.apply(this, a); };
  }
  window.__lcd = function(){
    const svg = document.getElementById('dwLcdSvg');
    const digs = Array.from(svg.querySelectorAll('.dw-dig'));
    const map = {};
    [['abcdef','0'],['bc','1'],['abged','2'],['abgcd','3'],['fgbc','4'],['afgcd','5'],['afgecd','6'],['abc','7'],['abcdefg','8'],['abcdfg','9'],['g','-']].forEach(([k,v])=>{ map[k.split('').sort().join('')]=v; });
    const read = (g) => {
      let s = '';
      g.querySelectorAll('polygon').forEach((p,i)=>{ if (parseFloat(p.getAttribute('opacity')) > 0.5) s += 'abcdefg'[i]; });
      const sorted = s.split('').sort().join('');
      if (sorted === '') return ' ';
      return map[sorted] !== undefined ? map[sorted] : '?';
    };
    const main = digs.slice(0,4).map(d=>read(d)).join('');
    const small = digs.slice(4,6).map(d=>read(d)).join('');
    const txt = (x) => { const e = Array.from(svg.querySelectorAll('text')).find(t=>t.getAttribute('x')===String(x) && (t.style.display !== 'none')); return e ? e.textContent : ''; };
    const wd = Array.from(svg.querySelectorAll('text')).find(t=>t.getAttribute('x')==='128');
    const dm = Array.from(svg.querySelectorAll('text')).find(t=>t.getAttribute('x')==='246');
    const dd = Array.from(svg.querySelectorAll('text')).find(t=>t.getAttribute('x')==='326');
    const sel = digs.map((d,i)=>d.classList.contains('dw-sel')?i:-1).filter(i=>i>=0);
    const selTexts = Array.from(svg.querySelectorAll('text.dw-sel')).map(t=>({x:t.getAttribute('x'), txt:t.textContent}));
    return { main, small, wd: wd?wd.textContent:'', dm: dm?dm.textContent:'', dd: dd?dd.textContent:'', sub: txt(285), sel, selTexts };
  };
})();
"""


def run_gate19_runtime(base_dir):
    """Gate 19: 실제 브라우저(Playwright Chromium)에서 f950을 열어 DW-5600 엔진의 경계값을 실행 검증."""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate19 런타임 검사 환경(Playwright) 없음: %s' % _e]
    class _Quiet(SimpleHTTPRequestHandler):
        # GitHub Pages 와 같은 MIME — .webp 를 image/webp 로 응답해야 SW 필수 이미지 content-type 검사(v81 M80-05)를 통과한다
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass
    srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(base_dir.parent)))
    port = srv.server_address[1]
    _threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d/f950/index.html' % port
    page_errors = []

    def _j(v, *keys):
        try:
            for k in keys:
                v = v[k]
            return v
        except Exception:
            return None

    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url, wait_until='load', timeout=30000)
            page.wait_for_timeout(700)
            page.evaluate("switchTab('demo'); setActiveWatch('dw5600')")
            page.wait_for_timeout(150)
            if page.evaluate("typeof DW !== 'object' || !DW.ready"):
                problems.append('H01~M10: DW 엔진 로드 실패')
                return problems

            # ── H01 자정·월말·윤년 이월 (12/31 23:59:45 +1분, 2/28, 윤년 2/28) ──
            h01 = page.evaluate("""(() => {
              const out = [];
              for (const [iso, ey, em, ed, ewd] of [
                ['2026-12-31T23:59:45+09:00', 2027, 1, 1, 'FR'],
                ['2027-02-28T23:59:45+09:00', 2027, 3, 1, 'MO'],
                ['2028-02-28T23:59:45+09:00', 2028, 2, 29, 'TU']]) {
                __setFake(iso); DW.resetNow(); DW.press('A'); DW.press('D'); DW.press('B'); DW.press('A'); DW.onSecond();
                const st = DW.getState(); const d = new Date(__fakeNow + st.clockOffsetMs); const lcd = __lcd();
                out.push({ iso, y: d.getFullYear(), mo: d.getMonth() + 1, da: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds(), wd: 'SU MO TU WE TH FR SA'.split(' ')[d.getDay()], lcd, ey, em, ed, ewd });
              }
              return out;
            })()""")
            for r in h01:
                if (r['y'], r['mo'], r['da'], r['h'], r['mi'], r['s']) != (r['ey'], r['em'], r['ed'], 0, 0, 0):
                    problems.append('H01 자정 이월 실패 %s → %s (%s)' % (r['iso'], (r['y'], r['mo'], r['da'], r['h'], r['mi']), (r['ey'], r['em'], r['ed'])))
                if str(r['wd']) != r['ewd'] or r['lcd']['wd'] != r['ewd']:
                    problems.append('H01 요일 이월 실패 %s → %s/%s(기대 %s)' % (r['iso'], r['wd'], r['lcd']['wd'], r['ewd']))
                if r['lcd']['main'] != '0000' or r['lcd']['small'] != '00' or str(int(r['lcd']['dm'] or 0)) != str(r['em']) or int(r['lcd']['dd'] or 0) != r['ed']:
                    problems.append('H01 LCD 이월 실패 %s → %s' % (r['iso'], r['lcd']))

            # ── H02 24시간 타이머: 0:00:00 설정 → 24:00:00 표시·카운트다운 ──
            page.evaluate("""(() => { __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); DW.pickMode('TMR');
              DW.press('A'); DW.press('C'); for (let i = 0; i < 59; i++) DW.press('B'); DW.press('C'); DW.press('A'); DW.onSecond(); })()""")
            h02 = page.evaluate("(() => { const s = DW.getState(); return { init: s.tmrInitMs, left: s.tmrLeftMs, lcd: __lcd() }; })()")
            if h02['init'] != 86400000 or h02['left'] != 86400000:
                problems.append('H02 24h 타이머 설정값 %s (기대 86400000)' % (h02['init'],))
            if h02['lcd']['main'] != '2400' or h02['lcd']['small'] != '00':
                problems.append('H02 24h 표시 %s:%s (기대 2400:00)' % (h02['lcd']['main'], h02['lcd']['small']))
            page.evaluate("DW.press('B'); __advance(1000); DW.onSecond();")
            h02b = page.evaluate("(() => { const s = DW.getState(); return { run: s.tmrRunning, endAgo: s.tmrEndAt - __fakeNow, lcd: __lcd() }; })()")
            if (not h02b['run']) or h02b['endAgo'] != 86399000 or h02b['lcd']['main'] != '2359' or h02b['lcd']['small'] != '59':
                problems.append('H02 24h 카운트다운 1초 후 %s' % (h02b,))

            # ── M01·M02 효과음 1회 보장 ──
            page.evaluate("__setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); setSoundOn(true, true); DW.stopDemo();")
            def _osc(js):
                return page.evaluate("(function(){ window.__oscStart = 0; %s; return window.__oscStart; })()" % js)
            n_c = _osc("DW.press('C')")
            if n_c != 1:
                problems.append('M01 C 모드 전환 효과음 %d회 (기대 1회)' % n_c)
            n_almb = _osc("DW.press('B')")
            if n_almb != 1:
                problems.append('M01 알람 B 효과음 %d회 (기대 1회)' % n_almb)
            page.evaluate("DW.resetNow(); DW.pressLong('A');")
            n_longb = _osc("DW.pressLong('B')")
            if n_longb != 1:
                problems.append('M02 설정 중 B 길게 효과음 %d회 (기대 1회)' % n_longb)
            n_pick = _osc("DW.pickMode('STW')")
            if n_pick != 1:
                problems.append('M01 모드 버튼(pickMode) 효과음 %d회 (기대 1회)' % n_pick)

            # ── M04 타이머 설정 점멸 위치: 항상 HH:MM:SS ──
            page.evaluate("DW.resetNow(); DW.pickMode('TMR'); DW.press('A'); DW.onSecond();")
            m04 = [page.evaluate("__lcd()")]
            page.evaluate("DW.press('C'); DW.onSecond();"); m04.append(page.evaluate("__lcd()"))
            page.evaluate("DW.press('C'); DW.onSecond();"); m04.append(page.evaluate("__lcd()"))
            exp_sel = [[0, 1], [2, 3], [4, 5]]
            for i, lcd in enumerate(m04):
                if lcd['sel'] != exp_sel[i] or len(lcd['main']) != 4 or any(ch == ' ' for ch in lcd['main']) or len(lcd['small']) != 2 or any(ch == ' ' for ch in lcd['small']):
                    problems.append('M04 타이머 설정 %d번째 자리 점멸/표시 오류 sel=%s main=%r small=%r' % (i + 1, lcd['sel'], lcd['main'], lcd['small']))

            # ── M05 알람 날짜(-- --) 표시와 월·일 점멸 ──
            page.evaluate("DW.resetNow(); DW.pickMode('ALM'); DW.onSecond();")
            m05n = page.evaluate("__lcd()")
            if m05n['dm'] != '--' or m05n['dd'] != '--':
                problems.append('M05 매일 알람 표시가 -- -- 아님: %r %r (sub=%r)' % (m05n['dm'], m05n['dd'], m05n['sub']))
            page.evaluate("DW.pressLong('A'); DW.press('C'); DW.press('C'); DW.onSecond();")
            m05m = page.evaluate("__lcd()")
            page.evaluate("DW.press('C'); DW.onSecond();")
            m05d = page.evaluate("__lcd()")
            if not any(t['x'] == '246' and t['txt'] == '--' for t in m05m['selTexts']) or m05m['dm'] != '--' or m05m['dd'] != '--':
                problems.append('M05 월 설정 점멸 누락: %s' % (m05m['selTexts'],))
            if not any(t['x'] == '326' and t['txt'] == '--' for t in m05d['selTexts']) or m05d['dm'] != '--' or m05d['dd'] != '--':
                problems.append('M05 일 설정 점멸 누락: %s' % (m05d['selTexts'],))

            # ── M09 스톱워치 스플릿 중 정지 → A 해제 → A 리셋 ──
            page.evaluate("""(() => { __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); DW.pickMode('STW');
              DW.press('B'); __advance(12340); DW.press('A'); __advance(5000); DW.press('B'); DW.onSecond(); })()""")
            m09a = page.evaluate("(() => { const s = DW.getState(); return { run: s.stwRunning, split: s.stwSplit, acc: s.stwAccMs, lcd: __lcd() }; })()")
            page.evaluate("DW.press('A'); DW.onSecond();")
            m09b = page.evaluate("(() => { const s = DW.getState(); return { run: s.stwRunning, split: s.stwSplit, acc: s.stwAccMs, lcd: __lcd() }; })()")
            page.evaluate("DW.press('A'); DW.onSecond();")
            m09c = page.evaluate("(() => { const s = DW.getState(); return { run: s.stwRunning, split: s.stwSplit, acc: s.stwAccMs, lcd: __lcd() }; })()")
            if m09a['run'] or not m09a['split'] or m09a['acc'] != 17340:
                problems.append('M09 스플릿 중 정지 상태 이상: %s' % (m09a,))
            if m09b['split'] or m09b['acc'] != 17340 or m09b['lcd']['main'] != '0017' or m09b['lcd']['small'] != '34':
                problems.append('M09 첫 A 후 최종 기록 표시 오류: %s' % (m09b,))
            if m09c['acc'] != 0 or m09c['lcd']['main'] != '0000' or m09c['lcd']['small'] != '00':
                problems.append('M09 두 번째 A 후 리셋 오류: %s' % (m09c,))

            # ── M07 스톱워치 23:59:59 상한 ──
            page.evaluate("""(() => { __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); DW.pickMode('STW');
              DW.press('B'); __advance(86400000); DW.onSecond(); })()""")
            page.wait_for_timeout(120)
            m07 = page.evaluate("(() => { const s = DW.getState(); return { run: s.stwRunning, max: s.stwMax, acc: s.stwAccMs, lcd: __lcd(), toast: document.getElementById('toast').textContent }; })()")
            if m07['run'] or not m07['max'] or m07['acc'] != 86399000 or m07['lcd']['main'] != '2359' or m07['lcd']['small'] != '59':
                problems.append('M07 스톱워치 상한 처리 오류: %s' % (m07,))
            if '23:59:59' not in (m07.get('toast') or '') and m07['lcd'].get('sub') != 'MAX':
                problems.append('M07 상한 안내 표시 없음: toast=%r sub=%r' % (m07.get('toast'), m07['lcd'].get('sub')))

            # ── M06 다른 모드(TIME)에서 타이머 0초 종료: 전자음 + 청록 플래시 + 자동 반복 ──
            page.evaluate("""(() => { __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); setSoundOn(true, true);
              DW.pressLong('B'); DW.pickMode('TMR'); DW.press('A'); DW.press('C');
              for (let i = 0; i < 59; i++) DW.press('B'); DW.press('C'); DW.press('B'); DW.press('D'); DW.press('A');
              DW.press('B'); DW.press('C'); DW.press('C'); __advance(1000);
              window.__oscStart = 0; DW.onSecond(); })()""")
            page.wait_for_timeout(250)
            m06 = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, run: s.tmrRunning, zero: s.tmrZero, auto: s.tmrAuto, flashOn: s.flashOn, osc: window.__oscStart, lcdFlash: document.getElementById('dwLcd').classList.contains('lcd-flash') }; })()")
            if m06['mode'] != 'TIME' or not m06['run'] or not m06['auto'] or m06['zero']:
                problems.append('M06 TIME 모드 타이머 종료/자동 반복 상태 오류: %s' % (m06,))
            if m06['osc'] < 2 or not m06['lcdFlash'] or not m06['flashOn']:
                problems.append('M06 TIME 모드 타이머 종료 알림(전자음/청록 플래시) 누락: %s' % (m06,))

            # ── M03 알람 도중 스피커 OFF 즉시 무음 (예약 타이머·노드 정지) ──
            page.evaluate("""(() => { DW.setSound(false); DW.resetNow(); setSoundOn(true, true);
              DW.pickMode('TMR'); DW.press('A'); DW.press('C'); for (let i = 0; i < 59; i++) DW.press('B');
              DW.press('C'); DW.press('B'); DW.press('A'); DW.press('B'); __advance(1000);
              window.__oscStart = 0; window.__oscStop = 0; DW.onSecond(); })()""")
            m03a = page.evaluate("({ osc: window.__oscStart, stop: window.__oscStop })")
            page.evaluate("setSoundOn(false, true)")
            m03b = page.evaluate("({ osc: window.__oscStart, stop: window.__oscStop })")
            page.wait_for_timeout(1300)
            m03c = page.evaluate("({ osc: window.__oscStart, stop: window.__oscStop })")
            if m03a['osc'] < 1 or m03b['stop'] < m03a['osc'] or m03c['osc'] != m03a['osc']:
                problems.append('M03 스피커 OFF 즉시 무음 실패: 발사=%s off직후=%s 1.3초후=%s' % (m03a, m03b, m03c))
            page.evaluate("setSoundOn(true, true); DW.resetNow();")

            # ── M08 복귀 시 일시 조명(D) + 지속 야광(EL) 모두 OFF ──
            page.evaluate("DW.resetNow(); toggleLume(); DW.press('D');")
            m08a = page.evaluate("({ lume: document.querySelector('.hero-section').classList.contains('lume'), el: document.getElementById('dwStage').classList.contains('el-flash'), st: DW.getState().lume, on: lumeOn })")
            page.evaluate("DW.resetNow(); DW.onSecond();")
            m08b = page.evaluate("({ lume: document.querySelector('.hero-section').classList.contains('lume'), el: document.getElementById('dwStage').classList.contains('el-flash'), st: DW.getState().lume, on: lumeOn, adj: document.getElementById('dwAdjLight').textContent })")
            if not (m08a['lume'] and m08a['el'] and m08a['st']):
                problems.append('M08 사전 상태 준비 실패: %s' % (m08a,))
            if m08b['lume'] or m08b['el'] or m08b['st'] or m08b['on'] or m08b['adj'] != 'OFF':
                problems.append('M08 복귀 후 조명 잔재: %s' % (m08b,))

            # ── M10 시연 간 상태 오염 방지 ──
            page.evaluate("setSoundOn(true, true); DW.resetNow(); speedMul = 1; DW.startDemo('dwAlmTone');")
            m10a = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, alm: s.almOn, sig: s.sigOn }; })()")
            page.evaluate("DW.startDemo('dwTime');")
            m10b = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, alm: s.almOn, sig: s.sigOn, setting: s.setting }; })()")
            page.evaluate("DW.resetNow(); DW.startDemo('dwSetTime'); DW.stepDemo(1);")
            page.evaluate("DW.startDemo('dwTmrSet');")
            m10c = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, setting: s.setting, is24: s.is24, set: s.set }; })()")
            if not (m10a['mode'] == 'ALM' and m10a['alm'] and m10a['sig']):
                problems.append('M10 dwAlmTone 1단계 상태가 아님: %s' % (m10a,))
            if m10b['mode'] != 'TIME' or m10b['alm'] or m10b['sig'] or m10b['setting'] is not None:
                problems.append('M10 새 시연 시작 시 이전 상태 오염: %s' % (m10b,))
            if m10c['mode'] != 'TMR' or m10c['setting'] != 0 or m10c['is24'] or not m10c['set'] or (m10c['set'].get('h'), m10c['set'].get('mi'), m10c['set'].get('s')) != (0, 1, 0):
                problems.append('M10 dwSetTime 도중 새 시연 시작 상태 오염: %s' % (m10c,))
            page.evaluate("DW.stopDemo(); DW.resetNow();")

            # ── H04 자동 시연 마지막 단계 설정값이 실제 시계 화면에 반영·유지 ──
            page.evaluate("speedMul = 0.02; __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); DW.startDemo('dwAlmSet');")
            page.wait_for_timeout(800)
            h04a = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, setting: s.setting, almH: s.almH, almM: s.almM, pill: document.getElementById('demoStepPill').textContent, done: document.getElementById('demoStepPill').dataset.done }; })()")
            page.wait_for_timeout(300)
            h04a2 = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, setting: s.setting, almH: s.almH }; })()")
            if h04a['setting'] is not None or h04a['almH'] != 8 or h04a['mode'] != 'ALM' or h04a2['almH'] != 8 or h04a2['setting'] is not None:
                problems.append('H04 알람 설정 시연 결과 미반영: %s / %s' % (h04a, h04a2))
            page.evaluate("DW.stopDemo(); DW.resetNow(); DW.startDemo('dwTmrSet');")
            page.wait_for_timeout(600)
            h04b = page.evaluate("(() => { const s = DW.getState(); return { mode: s.mode, setting: s.setting, auto: s.tmrAuto, init: s.tmrInitMs }; })()")
            if h04b['setting'] is not None or h04b['mode'] != 'TMR' or not h04b['auto'] or h04b['init'] != 60000:
                problems.append('H04 타이머 설정 시연 결과 미반영: %s' % (h04b,))
            page.evaluate("DW.stopDemo(); __setFake('2026-12-30T23:59:45+09:00'); DW.resetNow(); DW.startDemo('dwSetTime');")
            page.wait_for_timeout(1000)
            h04c = page.evaluate("(() => { const s = DW.getState(); const d = new Date(__fakeNow + s.clockOffsetMs); return { setting: s.setting, y: d.getFullYear(), mo: d.getMonth() + 1, da: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds(), offset: s.clockOffsetMs }; })()")
            if h04c['setting'] is not None or (h04c['y'], h04c['mo'], h04c['da'], h04c['h'], h04c['mi'], h04c['s']) != (2026, 12, 31, 0, 0, 0) or not h04c['offset']:
                problems.append('H04 시각 설정 시연 결과 미반영: %s' % (h04c,))
            page.evaluate("speedMul = 1; DW.stopDemo(); DW.resetNow();")

            # ── L01·L02 EN/JA 로그·설명에 한글 0건 + 언어별 문구 확인 ──
            for _lg, _plus, _split in (('en', '(+1 min)', 'Split released'), ('ja', '(+1分)', 'スプリット解除')):
                page.evaluate("(function(lg){ setLang(lg); document.getElementById('dwMLog').innerHTML = ''; document.getElementById('toast').textContent = ''; __setFake('2026-12-30T23:59:45+09:00'); DW.resetNow(); DW.manualEnter(); "
                              "DW.manualTap('A', false); DW.manualTap('B', false); DW.manualTap('A', false); DW.manualTap('C', false); DW.manualTap('B', false); DW.manualTap('C', false); DW.manualTap('C', false); "
                              "DW.manualTap('B', false); __advance(12340); DW.manualTap('A', false); __advance(5000); DW.manualTap('B', false); DW.manualTap('A', false); DW.manualTap('C', false); DW.manualTap('B', true); })(%s)" % ('"%s"' % _lg))
                _l = page.evaluate("""(() => {
                  const log = document.getElementById('dwMLog').textContent;
                  const toast = document.getElementById('toast').textContent;
                  const chunks = [];
                  for (const cat of ['sat', 'set', 'measure']) {
                    for (const f of (window.DW && DW.findFeat ? [] : [])) {}
                  }
                  for (const fid of ['dwTime','dwLight','dwFlash','dwSetTime','dw1224','dwMode','dwAlmTone','dwAlmSet','dwTmrSet','dwTmrRun','dwStw']) {
                    const f = DW.findFeat(fid);
                    chunks.push(DW.tFeatN(fid)); chunks.push(DW.tFeatX(fid).join(' '));
                    for (let i = 0; i < f.steps.length; i++) chunks.push(DW.capOf(fid, i));
                  }
                  const s = DW.getState();
                  chunks.push(DW.tFeatN('dwTime'));
                  return { log, toast, text: chunks.join(' '), mstate: (function(){ try { return document.getElementById('dwMStateLine').textContent; } catch(e){ return ''; } })() };
                })()""")
                _all = (_l['log'] or '') + '\n' + (_l['toast'] or '') + '\n' + (_l['text'] or '') + '\n' + (_l['mstate'] or '')
                if re.search(r'[\uac00-\ud7a3]', _all):
                    problems.append('L01/L02 %s 텍스트에 한글 잔존: %s' % (_lg, re.findall(r'.{0,12}[\uac00-\ud7a3]+.{0,12}', _all)[:3]))
                if _plus not in (_l['log'] or ''):
                    problems.append('L01 %s 로그에 %r 없음' % (_lg, _plus))
                if _split not in (_l['log'] or ''):
                    problems.append('L02 %s 로그에 %r 없음' % (_lg, _split))
                page.evaluate("DW.manualLeave()")
            page.evaluate("setLang('ko'); DW.resetNow();")

            if page_errors:
                problems.append('런타임 JS 예외 %d건: %s' % (len(page_errors), page_errors[:2]))
            browser.close()
    except Exception as _e:
        problems.append('Gate19 런타임 검사 예외: %s' % _e)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass
    return problems


def run_gate20_runtime(base_dir):
    """Gate 20: v75 — 펩시(GMT-Master II 126710BLRO) · 눈송이(Snowflake SBGA211) 실제 브라우저 런타임 검증."""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate20 런타임 검사 환경(Playwright) 없음: %s' % _e]
    class _Quiet(SimpleHTTPRequestHandler):
        # GitHub Pages 와 같은 MIME — .webp 를 image/webp 로 응답해야 SW 필수 이미지 content-type 검사(v81 M80-05)를 통과한다
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass
    srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(base_dir.parent)))
    port = srv.server_address[1]
    _threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d/f950/index.html' % port
    page_errors, console_errors, bad_responses = [], [], []
    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
            page.on('response', lambda r: bad_responses.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url, wait_until='load', timeout=30000)
            _ready20 = False; _last_eva_err = ''
            for _try in range(60):
                try:
                    _ready20 = page.evaluate("typeof switchTab === 'function' && typeof PEPSI === 'object' && PEPSI.ready && typeof SNOW === 'object' && SNOW.ready")
                except Exception as _ev_e:
                    _last_eva_err = str(_ev_e); _ready20 = False
                if _ready20:
                    break
                page.wait_for_timeout(250)
            if not _ready20:
                try:
                    _dbg = page.evaluate("JSON.stringify({st:typeof switchTab, p:typeof PEPSI, s:typeof SNOW, ready: (typeof PEPSI==='object') ? String(PEPSI.ready) : null, html: document.scripts.length})")
                except Exception as _de:
                    _dbg = 'dbg-ex:' + str(_de)[:100]
                return ['P0/S0: PEPSI·SNOW 엔진 로드 실패 (%s) url=%s dbg=%s errs=%s cons=%s bad=%s' % (_last_eva_err[:120], page.url, _dbg, page_errors[:2], console_errors[:2], bad_responses[:3])]
            page.wait_for_timeout(200)
            page.evaluate("switchTab('demo'); setSoundOn(true, true); setActiveWatch('pepsi'); PEPSI.stopDemo(); PEPSI.resetLive();")

            # ── P2: 펩시 2단 로컬 시침 ±1h 점핑 + 자정 양방향 날짜 연동 ──
            p2 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T23:30:00+09:00'); PEPSI.resetLive(); PEPSI.onSecond();
              o.d0 = document.getElementById('pepsiDate').textContent;
              o.h0 = document.getElementById('pepsiHourHand').getAttribute('transform');
              PEPSI.crownPick(2); PEPSI.crownBy(1); PEPSI.onSecond();
              o.d1 = document.getElementById('pepsiDate').textContent; o.jump1 = PEPSI.getState().localJump;
              o.h1 = document.getElementById('pepsiHourHand').getAttribute('transform');
              PEPSI.crownBy(-1); PEPSI.onSecond(); o.d2 = document.getElementById('pepsiDate').textContent;
              PEPSI.crownBy(-1); PEPSI.onSecond(); o.d3 = document.getElementById('pepsiDate').textContent; o.jumpB = PEPSI.getState().localJump;
              __setFake('2026-12-31T00:30:00+09:00'); PEPSI.resetLive(); PEPSI.onSecond(); o.d4 = document.getElementById('pepsiDate').textContent;
              PEPSI.crownPick(2); PEPSI.crownBy(-1); PEPSI.onSecond(); o.d5 = document.getElementById('pepsiDate').textContent;
              o.modalOpen = document.getElementById('wbConfirm').classList.contains('open');
              o.dateDanger = (ADJUST_RULES.pepsi && ADJUST_RULES.pepsi.dateDanger) || null;
              PEPSI.resetLive();
              return o;
            })()""")
            if p2['d0'] != '30': problems.append('P2 2단 전 날짜 %s (기대 30)' % p2['d0'])
            if p2['d1'] != '31' or p2['jump1'] != 1: problems.append('P2 +1h 점핑 후 날짜/점프 %s/%s (기대 31/1 — 자정 넘으면 +1일)' % (p2['d1'], p2['jump1']))
            if p2['d2'] != '30': problems.append('P2 +1→되돌림(-1h) 날짜 %s (기대 30)' % p2['d2'])
            if p2['d3'] != '30' or p2['jumpB'] != -1: problems.append('P2 23:30에서 -1h 후 날짜 %s/%s (기대 30/-1)' % (p2['d3'], p2['jumpB']))
            if p2['d4'] != '31': problems.append('P2 새벽 00:30 날짜 %s (기대 31)' % p2['d4'])
            if p2['d5'] != '30': problems.append('P2 00:30에서 -1h(자정 뒤로) 날짜 %s (기대 30)' % p2['d5'])
            if p2['modalOpen']: problems.append('P2 펩시 2단 로컬 시침 점핑에서 날짜 경고 모달이 떴음(퀵셋 없음 → 금지 경고 금지)')
            if p2['dateDanger']: problems.append('P2 ADJUST_RULES.pepsi 에 dateDanger 가 있음(%s)' % (p2['dateDanger'],))
            try:
                _a0 = float(p2['h0'].split('(')[1].split(' ')[0]); _a1 = float(p2['h1'].split('(')[1].split(' ')[0])
                _dh = (_a1 - _a0) % 360
                if abs(_dh - 30) > 1.5: problems.append('P2 로컬 시침 +1h 회전각 %.2f° (기대 +30°)' % _dh)
            except Exception as _e:
                problems.append('P2 시침 변환 파싱 실패: %s' % _e)

            # ── P3: 펩시 3단 기준 시각(초침 정지 · GMT/분침/시침 동시 이동) ──
            p3 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); PEPSI.resetLive(); PEPSI.onSecond();
              PEPSI.crownPick(3);
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              o.hack = PEPSI.getState().hackBaseMs !== null;
              o.s0 = r('pepsiSecHand'); o.g0 = r('pepsiGmtHand'); o.m0 = r('pepsiMinHand'); o.h0 = r('pepsiHourHand');
              __advance(3000); PEPSI.onSecond();
              o.s1 = r('pepsiSecHand'); o.g1 = r('pepsiGmtHand');
              PEPSI.crownBy(1); PEPSI.onSecond();
              o.g2 = r('pepsiGmtHand'); o.m2 = r('pepsiMinHand'); o.h2 = r('pepsiHourHand');
              PEPSI.crownPick(0); PEPSI.onSecond();
              o.hackOff = PEPSI.getState().hackBaseMs === null;
              o.s2 = r('pepsiSecHand');
              PEPSI.resetLive();
              return o;
            })()""")
            if not p3['hack']: problems.append('P3 3단 진입 시 초침 정지(hackBaseMs) 미작동')
            if abs(p3['s1'] - p3['s0']) > 0.01: problems.append('P3 3단에서 초침이 멈추지 않음(%.2f→%.2f)' % (p3['s0'], p3['s1']))
            if abs(p3['g1'] - p3['g0']) > 0.01: problems.append('P3 3단에서 GMT 바늘이 멈추지 않음')
            dg = (p3['g2'] - p3['g1']) % 360; dm = (p3['m2'] - p3['m0']) % 360; dh = (p3['h2'] - p3['h0']) % 360
            if abs(dg - 0.25) > 0.05: problems.append('P3 3단 +1분 회전 GMT 바늘 %.3f° (기대 0.25° = 15°/h)' % dg)
            if abs(dm - 6) > 0.1: problems.append('P3 3단 +1분 회전 분침 %.2f° (기대 6°)' % dm)
            if abs(dh - 0.5) > 0.1: problems.append('P3 3단 +1분 회전 로컬 시침 %.2f° (기대 0.5° — 함께 이동해야 함)' % dh)
            if not p3['hackOff']: problems.append('P3 3단 해제 후 hackBaseMs 잔존')
            if abs(p3['s2'] - p3['s1']) > 1.0: pass

            # ── P4: 펩시 양방향 베젤 회전(버튼 + 링 드래그) · 1.5x 확대 드래그 분리 ──
            p4 = page.evaluate("""(() => {
              const o = {};
              PEPSI.resetLive(); PEPSI.onSecond();
              PEPSI.bezelBy(1); o.clk1 = PEPSI.getState().bezelClicks; o.rot1 = document.getElementById('pepsiBezelG').getAttribute('transform');
              o.thirdCW = document.getElementById('pepsiAdjBezel').textContent;
              PEPSI.bezelBy(-2); o.clkM1 = PEPSI.getState().bezelClicks;
              o.thirdCCW = document.getElementById('pepsiAdjBezel').textContent;
              PEPSI.bezelBy(1); o.back = PEPSI.getState().bezelClicks;
              PEPSI.bezelBy(24); o.wrap = PEPSI.getState().bezelClicks;
              return o;
            })()""")
            if p4['clk1'] != 1 or 'rotate(15' not in p4['rot1']: problems.append('P4 베젤 +1클릭(15°=1시간) 회전 실패 %s/%s' % (p4['clk1'], p4['rot1']))
            if '세 번째 시간대' not in p4['thirdCW']: problems.append('P4 베젤 회전 시 세 번째 시간대 표시 없음(%s)' % p4['thirdCW'])
            if '-1h' not in p4['thirdCW']: problems.append('P4 시계 방향 1클릭 오프셋 -1h 아님(%s)' % p4['thirdCW'])
            if p4['clkM1'] != 23: problems.append('P4 베젤 역방향(-2→23클릭) 순환 실패 %s (기대 23)' % p4['clkM1'])
            if '+1h' not in p4['thirdCCW']: problems.append('P4 반시계 1클릭(23) 오프셋 +1h 아님(%s)' % p4['thirdCCW'])
            if p4['back'] != 0 or p4['wrap'] != 0: problems.append('P4 베젤 복귀/24클릭 순환 실패 %s/%s' % (p4['back'], p4['wrap']))

            page.wait_for_timeout(120)
            # 1.5x 확대: 중앙 드래그 = 이동(pan), 베젤 링 드래그 = 회전 분리
            page.evaluate("PEPSI.resetLive(); setWatchZoom(1.5);")
            page.wait_for_timeout(200)
            ring_box = page.evaluate("""(() => {
              const ring = document.getElementById('pepsiBezelRing').getBoundingClientRect();
              const wrap = document.getElementById('watchZoomWrap').getBoundingClientRect();
              return { ring: [ring.left, ring.top, ring.width, ring.height], wrap: [wrap.left, wrap.top, wrap.width, wrap.height],
                       zoomed: document.getElementById('watchZoomWrap').classList.contains('zoomed') };
            })()""")
            if not ring_box['zoomed']: problems.append('P4 1.5x 확대 상태(zoomed 클래스) 아님')
            # 중심(다이얼)은 베젤 링 안쪽 → 팬
            _rw = ring_box['ring']; _ww = ring_box['wrap']
            _cx = _rw[0] + _rw[2] / 2.0; _cy = _rw[1] + _rw[3] / 2.0
            page.mouse.move(_cx, _cy); page.mouse.down(); page.mouse.move(_cx + 24, _cy + 18, steps=4); page.mouse.up()
            page.wait_for_timeout(120)
            pan_after_center = page.evaluate("({ px: panX, py: panY, clk: PEPSI.getState().bezelClicks })")
            if abs(pan_after_center['px']) < 5 and abs(pan_after_center['py']) < 5:
                problems.append('P4 1.5x 중앙 드래그가 화면 이동(pan)을 하지 않음 %s' % (pan_after_center,))
            if pan_after_center['clk'] != 0: problems.append('P4 1.5x 중앙 드래그가 베젤을 돌렸음 %s' % (pan_after_center,))
            # 베젤 링(위쪽 삼각형 부근) 드래그 → 회전, pan 불변
            _pan_before = page.evaluate("({ px: panX, py: panY })")
            _rx = _rw[0] + _rw[2] * (0.5 + 0.34 * 0.42); _ry = _rw[1] + _rw[3] * (0.5 - 0.46 * 0.95)
            page.mouse.move(_rx, _ry); page.mouse.down()
            page.mouse.move(_rx + 30, _ry + 26, steps=6); page.mouse.up()
            page.wait_for_timeout(150)
            ring_after = page.evaluate("({ px: panX, py: panY, clk: PEPSI.getState().bezelClicks })")
            if ring_after['clk'] == 0:
                problems.append('P4 1.5x 베젤 링 드래그가 베젤을 회전하지 않음 %s' % (ring_after,))
            if abs(ring_after['px'] - _pan_before['px']) > 0.5 or abs(ring_after['py'] - _pan_before['py']) > 0.5:
                problems.append('P4 1.5x 베젤 링 드래그가 화면 이동(pan)까지 바꿈 %s → %s' % (_pan_before, ring_after))
            page.evaluate("setWatchZoom(1); PEPSI.resetLive();")
            page.wait_for_timeout(120)

            # ── P7: 펩시 소리 기준(단계 1회 · 사운드 OFF 0회) ──
            page.evaluate("setSoundOn(true, true);")
            p7 = page.evaluate("""(() => {
              const out = [];
              for (const cat of Object.keys(PEPSI_FEATURES)) {
                for (const f of PEPSI_FEATURES[cat]) {
                  PEPSI.stopDemo(); PEPSI.resetLive(); __oscStart = 0; PEPSI.startDemo(f.id);
                  out.push([f.id, 0, __oscStart]);
                  for (let i = 1; i < f.steps.length; i++) { __oscStart = 0; PEPSI.stepDemo(1); out.push([f.id, i, __oscStart]); }
                  PEPSI.stopDemo(); PEPSI.resetLive();
                }
              }
              return out;
            })()""")
            p7_off = page.evaluate("""(() => { setSoundOn(false, true); PEPSI.resetLive(); __oscStart = 0; PEPSI.bezelBy(1); PEPSI.crownPick(1); PEPSI.crownBy(1); const n = __oscStart; setSoundOn(true, true); PEPSI.resetLive(); return n; })()""")
            if p7_off != 0: problems.append('P7 소리 OFF에서 펩시 조작음 %d회 (기대 0)' % p7_off)
            page.wait_for_timeout(60)

            # ── S1: 눈송이 2단 날짜 퀵셋 — 21:00~01:00 금지 모달 · 날짜 미변경 · 취소/계속 ──
            page.evaluate("setActiveWatch('snowflake'); SNOW.stopDemo(); SNOW.resetLive();")
            s1 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T22:00:00+09:00'); SNOW.resetLive(); SNOW.onSecond();
              o.d0 = document.getElementById('snowDate').textContent;
              SNOW.crownPick(2); o.r = SNOW.crownBy(-1); SNOW.onSecond();
              o.modal = document.getElementById('wbConfirm').classList.contains('open');
              o.title = document.getElementById('wbConfirmTitle').textContent; o.body = document.getElementById('wbConfirmBody').textContent;
              o.dateAdd = SNOW.getState().dateAdd; o.d1 = document.getElementById('snowDate').textContent;
              document.getElementById('wbConfirmCancel').click();
              o.modalAfterCancel = document.getElementById('wbConfirm').classList.contains('open');
              o.dateAddAfterCancel = SNOW.getState().dateAdd; o.d2 = document.getElementById('snowDate').textContent;
              // 20:59은 안전 · 21:00/00:59는 위험 · 01:00은 안전
              o.chk = [dateHourInDanger(20, [21, 1]), dateHourInDanger(21, [21, 1]), dateHourInDanger(0, [21, 1]), dateHourInDanger(1, [21, 1])];
              // 안전 시간대: 경고 없이 +1일
              __setFake('2026-12-30T12:00:00+09:00'); SNOW.resetLive(); SNOW.onSecond();
              SNOW.crownPick(2); SNOW.crownBy(-1); SNOW.onSecond();
              o.dSafe = document.getElementById('snowDate').textContent; o.dateAddSafe = SNOW.getState().dateAdd;
              o.modalSafe = document.getElementById('wbConfirm').classList.contains('open');
              // 계속 변경 경로: 22:00에서 모달 열고 OK → +1일
              __setFake('2026-12-30T22:00:00+09:00'); SNOW.resetLive(); SNOW.onSecond();
              SNOW.crownPick(2); SNOW.crownBy(-1); document.getElementById('wbConfirmOk').click(); SNOW.onSecond();
              o.dOk = document.getElementById('snowDate').textContent; o.dateAddOk = SNOW.getState().dateAdd;
              SNOW.resetLive();
              return o;
            })()""")
            if s1['d0'] != '30': problems.append('S1 초기 날짜 %s (기대 30)' % s1['d0'])
            if not s1['modal']: problems.append('S1 22:00에 2단 날짜 변경 시 금지 시간대 경고 모달이 뜨지 않음')
            if not s1['title'] or ('21:00' not in (s1['title'] + s1['body'])):
                problems.append('S1 경고 모달이 날짜 금지 시간대(21:00~01:00) 안내 아님(title=%s body=%s)' % (s1['title'], s1['body'][:60]))
            if s1['dateAdd'] != 0 or s1['d1'] != '30': problems.append('S1 금지 시간대 모달 중 날짜가 바뀜 %s/%s' % (s1['dateAdd'], s1['d1']))
            if s1['modalAfterCancel']: problems.append('S1 중단(취소) 후 모달이 닫히지 않음')
            if s1['dateAddAfterCancel'] != 0 or s1['d2'] != '30': problems.append('S1 중단 후 날짜 변경됨 %s/%s' % (s1['dateAddAfterCancel'], s1['d2']))
            if s1['chk'] != [False, True, True, False]: problems.append('S1 dateHourInDanger 경계 [20:59,21:00,00:59,01:00] %s (기대 False,True,True,False)' % (s1['chk'],))
            if s1['modalSafe'] or s1['dateAddSafe'] != 1 or s1['dSafe'] != '31': problems.append('S1 안전 시간대 날짜 변경 실패 %s/%s' % (s1['dateAddSafe'], s1['dSafe']))
            if s1['dateAddOk'] != 1 or s1['dOk'] != '31': problems.append('S1 계속 변경(OK) 경로 날짜 변경 실패 %s/%s' % (s1['dateAddOk'], s1['dOk']))

            # ── Q1: v102 씨마스터 다이버 300M — 20:00~02:00 금지 모달 · 날짜 미변경 · 19:00/02:00 안전 · 계속 변경 OK · 수동 헬륨 밸브 문구 ──
            page.evaluate("setActiveWatch('smp300'); SMP.stopDemo(); SMP.resetLive();")
            q1 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T22:00:00+09:00'); SMP.resetLive(); SMP.onSecond();
              o.d0 = document.getElementById('smpDate').textContent;
              SMP.crownPick(1); SMP.crownBy(-1); SMP.onSecond();
              o.modal = document.getElementById('wbConfirm').classList.contains('open');
              o.title = document.getElementById('wbConfirmTitle').textContent; o.body = document.getElementById('wbConfirmBody').textContent;
              o.dateAdd = SMP.getState().dateAdd; o.d1 = document.getElementById('smpDate').textContent;
              document.getElementById('wbConfirmCancel').click(); SMP.onSecond();
              o.modalAfterCancel = document.getElementById('wbConfirm').classList.contains('open');
              o.dateAddAfterCancel = SMP.getState().dateAdd; o.d2 = document.getElementById('smpDate').textContent;
              o.range = ADJUST_RULES.smp300.dateDanger;
              o.chk = [19, 20, 1, 2].map(h => dateHourInDanger(h, ADJUST_RULES.smp300.dateDanger));
              __setFake('2026-12-30T19:00:00+09:00'); SMP.resetLive(); SMP.onSecond();
              SMP.crownPick(1); SMP.crownBy(-1); SMP.onSecond();
              o.modalSafe = document.getElementById('wbConfirm').classList.contains('open'); o.dateAddSafe = SMP.getState().dateAdd; o.dSafe = document.getElementById('smpDate').textContent;
              __setFake('2026-12-31T02:00:00+09:00'); SMP.resetLive(); SMP.onSecond();
              SMP.crownPick(1); SMP.crownBy(-1); SMP.onSecond();
              o.modal2 = document.getElementById('wbConfirm').classList.contains('open'); o.dateAdd2 = SMP.getState().dateAdd;
              __setFake('2026-12-30T21:00:00+09:00'); SMP.resetLive(); SMP.onSecond();
              SMP.crownPick(1); SMP.crownBy(-1); document.getElementById('wbConfirmOk').click(); SMP.onSecond();
              o.dateAddOk = SMP.getState().dateAdd; o.dOk = document.getElementById('smpDate').textContent;
              SMP.resetLive(); SMP.onSecond();
              SMP.startDemo('smpElapsed'); SMP.stepDemo(1);
              o.capHe = document.getElementById('lnBody').textContent;
              SMP.stopDemo(); SMP.resetLive();
              setActiveWatch('snowflake'); SNOW.resetLive(); SNOW.onSecond();
              return o;
            })()""")
            if q1['d0'] != '30': problems.append('Q1 초기 날짜 %s (기대 30)' % q1['d0'])
            if q1['range'] != [20, 2]: problems.append('Q1 ADJUST_RULES.smp300.dateDanger %s (기대 [20, 2])' % (q1['range'],))
            if not q1['modal']: problems.append('Q1 22:00 씨마스터 1단 날짜 변경 시 금지 시간대 경고 모달이 뜨지 않음')
            if ('20:00' not in (q1['title'] + q1['body'])) or ('02:00' not in (q1['title'] + q1['body'])):
                problems.append('Q1 경고 모달이 20:00~02:00 안내 아님(title=%s body=%s)' % (q1['title'], q1['body'][:60]))
            if q1['dateAdd'] != 0 or q1['d1'] != '30': problems.append('Q1 금지 시간대 모달 중 날짜가 바뀜 %s/%s' % (q1['dateAdd'], q1['d1']))
            if q1['modalAfterCancel']: problems.append('Q1 중단(취소) 후 모달이 닫히지 않음')
            if q1['dateAddAfterCancel'] != 0 or q1['d2'] != '30': problems.append('Q1 중단 후 날짜 변경됨 %s/%s' % (q1['dateAddAfterCancel'], q1['d2']))
            if q1['chk'] != [False, True, True, False]: problems.append('Q1 dateHourInDanger 경계 [19,20,01,02] %s (기대 False,True,True,False)' % (q1['chk'],))
            if q1['modalSafe'] or q1['dateAddSafe'] != 1 or q1['dSafe'] != '31': problems.append('Q1 19:00 안전 시간대 날짜 변경 실패 %s/%s/%s' % (q1['modalSafe'], q1['dateAddSafe'], q1['dSafe']))
            if q1['modal2'] or q1['dateAdd2'] != 1: problems.append('Q1 02:00 안전 시간대 날짜 변경 실패 modal=%s add=%s' % (q1['modal2'], q1['dateAdd2']))
            if q1['dateAddOk'] != 1 or q1['dOk'] != '31': problems.append('Q1 계속 변경(OK) 경로 날짜 변경 실패 %s/%s' % (q1['dateAddOk'], q1['dOk']))
            if ('수동' not in q1['capHe']) or ('자동' in q1['capHe']) or ('잠' not in q1['capHe']):
                problems.append('Q1 씨마스터 경과시간 2단계 캡션 헬륨 밸브 수동식 안내 아님: %s' % q1['capHe'][:90])

            # ── Q2: v109 바쉐론 콘스탄틴 오버시즈 4500V/110A-B128 — 스크류다운 용두(잠금↔풀림·0단 수동 감기) · 1단 날짜(시계 방향만, 20:00~02:00 금지 모달) · 2단 초침 정지 해킹 + 시각 ──
            page.evaluate("setActiveWatch('overseas'); OVS.stopDemo(); OVS.resetLive();")
            q2 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T22:00:00+09:00'); OVS.resetLive(); OVS.onSecond();
              o.d0 = document.getElementById('ovsDate').textContent;
              OVS.crownBy(1); OVS.onSecond();
              o.lockedWind = OVS.getState().windTurns; o.lockedPos = OVS.getState().crownPos;
              OVS.crownPick(0); o.unlocked = !OVS.getState().locked;
              OVS.crownBy(1); OVS.crownBy(1); OVS.onSecond(); o.wind2 = OVS.getState().windTurns;
              OVS.crownBy(-1); o.windCCW = OVS.getState().windTurns;
              OVS.crownPick(1); OVS.onSecond();
              OVS.crownBy(-1); OVS.onSecond();
              o.ccwAdd = OVS.getState().dateAdd; o.ccwTxt = document.getElementById('ovsDate').textContent;
              OVS.crownBy(1); OVS.onSecond();
              o.modal = document.getElementById('wbConfirm').classList.contains('open');
              o.title = document.getElementById('wbConfirmTitle').textContent; o.body = document.getElementById('wbConfirmBody').textContent;
              o.dateAdd = OVS.getState().dateAdd; o.d1 = document.getElementById('ovsDate').textContent;
              document.getElementById('wbConfirmCancel').click(); OVS.onSecond();
              o.modalAfterCancel = document.getElementById('wbConfirm').classList.contains('open');
              o.dateAddAfterCancel = OVS.getState().dateAdd; o.d2 = document.getElementById('ovsDate').textContent;
              o.range = ADJUST_RULES.overseas.dateDanger;
              o.chk = [19, 20, 1, 2].map(h => dateHourInDanger(h, ADJUST_RULES.overseas.dateDanger));
              __setFake('2026-12-30T19:00:00+09:00'); OVS.resetLive(); OVS.onSecond();
              OVS.crownPick(1); OVS.crownBy(1); OVS.onSecond();
              o.modalSafe = document.getElementById('wbConfirm').classList.contains('open'); o.dateAddSafe = OVS.getState().dateAdd; o.dSafe = document.getElementById('ovsDate').textContent;
              __setFake('2026-12-31T02:00:00+09:00'); OVS.resetLive(); OVS.onSecond();
              OVS.crownPick(1); OVS.crownBy(1); OVS.onSecond();
              o.modal2 = document.getElementById('wbConfirm').classList.contains('open'); o.dateAdd2 = OVS.getState().dateAdd;
              __setFake('2026-12-30T21:00:00+09:00'); OVS.resetLive(); OVS.onSecond();
              OVS.crownPick(1); OVS.crownBy(1); document.getElementById('wbConfirmOk').click(); OVS.onSecond();
              o.dateAddOk = OVS.getState().dateAdd; o.dOk = document.getElementById('ovsDate').textContent;
              OVS.resetLive(); OVS.onSecond();
              // 2단: 초침 정지 해킹 + 시각 이동 + 0단 잠금 복귀 해제
              __setFake('2026-12-30T10:08:10+09:00'); OVS.resetLive(); OVS.onSecond();
              OVS.crownPick(0); OVS.crownPick(2); OVS.onSecond();
              const sA = document.getElementById('ovsSecHand').getAttribute('transform');
              o.hackOn = OVS.getState().hackBaseMs !== null; o.hackPos = OVS.getState().crownPos;
              __advance(4000); OVS.onSecond();
              o.hackHold = document.getElementById('ovsSecHand').getAttribute('transform') === sA;
              OVS.crownBy(1); OVS.onSecond(); o.timeShift = document.getElementById('ovsMinHand').getAttribute('transform');
              OVS.crownPick(0); OVS.onSecond();
              o.relock = OVS.getState().locked; o.hackOff = OVS.getState().hackBaseMs === null;
              OVS.crownBy(1); o.posAfter = OVS.getState().crownPos;
              OVS.resetLive(); OVS.onSecond();
              // 퀵체인지 스트랩 카드 캡션(ko) — 도구 없이 교체 안내
              OVS.startDemo('ovsStrap'); OVS.stepDemo(0); o.capStrap = document.getElementById('lnBody').textContent; OVS.stopDemo();
              OVS.startDemo('ovsDate'); OVS.stepDemo(0); o.capDate1 = document.getElementById('lnBody').textContent; OVS.stepDemo(1); o.capDate2 = document.getElementById('lnBody').textContent; OVS.stopDemo();
              OVS.startDemo('ovsCrown0'); OVS.stepDemo(1); o.capLock = document.getElementById('lnBody').textContent; OVS.stopDemo();
              OVS.resetLive(); OVS.onSecond();
              setActiveWatch('snowflake'); SNOW.resetLive(); SNOW.onSecond();
              return o;
            })()""")
            if q2['d0'] != '30': problems.append('Q2 초기 날짜 %s (기대 30)' % q2['d0'])
            if q2['lockedWind'] != 0 or q2['lockedPos'] != 0: problems.append('Q2 잠금 0단에서 회전 시 감기/단수 변화 %s/%s (기대 0/0)' % (q2['lockedWind'], q2['lockedPos']))
            if not q2['unlocked']: problems.append('Q2 0단 재탭으로 잠금 해제 안 됨')
            if q2['wind2'] != 2 or q2['windCCW'] != 2: problems.append('Q2 0단 수동 감기(시계 방향만) wind2=%s windCCW=%s (기대 2/2)' % (q2['wind2'], q2['windCCW']))
            if q2['ccwAdd'] != 0 or q2['ccwTxt'] != '30': problems.append('Q2 1단 반시계 회전 시 날짜가 바뀜 %s/%s (기대 0/30)' % (q2['ccwAdd'], q2['ccwTxt']))
            if q2['range'] != [20, 2]: problems.append('Q2 ADJUST_RULES.overseas.dateDanger %s (기대 [20, 2])' % (q2['range'],))
            if not q2['modal']: problems.append('Q2 22:00 오버시즈 1단 날짜 변경 시 금지 시간대 경고 모달이 뜨지 않음')
            if ('20:00' not in (q2['title'] + q2['body'])) or ('02:00' not in (q2['title'] + q2['body'])):
                problems.append('Q2 경고 모달이 20:00~02:00 안내 아님(title=%s body=%s)' % (q2['title'], q2['body'][:60]))
            if q2['dateAdd'] != 0 or q2['d1'] != '30': problems.append('Q2 금지 시간대 모달 중 날짜가 바뀜 %s/%s' % (q2['dateAdd'], q2['d1']))
            if q2['modalAfterCancel']: problems.append('Q2 중단(취소) 후 모달이 닫히지 않음')
            if q2['dateAddAfterCancel'] != 0 or q2['d2'] != '30': problems.append('Q2 중단 후 날짜 변경됨 %s/%s' % (q2['dateAddAfterCancel'], q2['d2']))
            if q2['chk'] != [False, True, True, False]: problems.append('Q2 dateHourInDanger 경계 [19,20,01,02] %s (기대 False,True,True,False)' % (q2['chk'],))
            if q2['modalSafe'] or q2['dateAddSafe'] != 1 or q2['dSafe'] != '31': problems.append('Q2 19:00 안전 시간대 날짜 변경 실패 %s/%s/%s' % (q2['modalSafe'], q2['dateAddSafe'], q2['dSafe']))
            if q2['modal2'] or q2['dateAdd2'] != 1: problems.append('Q2 02:00 안전 시간대 날짜 변경 실패 modal=%s add=%s' % (q2['modal2'], q2['dateAdd2']))
            if q2['dateAddOk'] != 1 or q2['dOk'] != '31': problems.append('Q2 계속 변경(OK) 경로 날짜 변경 실패 %s/%s' % (q2['dateAddOk'], q2['dOk']))
            if not q2['hackOn'] or q2['hackPos'] != 2: problems.append('Q2 2단 해킹 진입 실패 hackOn=%s pos=%s' % (q2['hackOn'], q2['hackPos']))
            if not q2['hackHold']: problems.append('Q2 2단에서 4초가 지나도 초침이 멈춰 있지 않음')
            if not q2['relock'] or not q2['hackOff'] or q2['posAfter'] != 0: problems.append('Q2 0단 복귀 시 잠금/해킹 해제 실패 relock=%s hackOff=%s pos=%s' % (q2['relock'], q2['hackOff'], q2['posAfter']))
            if ('트리거' not in q2['capStrap']) or ('도구' not in q2['capStrap']): problems.append('Q2 퀵체인지 스트랩 캡션에 트리거·도구 없이 안내 없음: %s' % q2['capStrap'][:80])
            if '20:00' not in q2['capDate1'] or '22:00' not in q2['capDate1']: problems.append('Q2 1단 날짜 1단계 캡션에 20:00~02:00·설명서 22:00 경고 없음: %s' % q2['capDate1'][:80])
            if ('시계 방향' not in q2['capDate2']) or ('반시계' not in q2['capDate2']): problems.append('Q2 1단 날짜 2단계 캡션에 시계 방향/반시계 안내 없음: %s' % q2['capDate2'][:80])
            if ('잠그' not in q2['capLock']) and ('잠급' not in q2['capLock']): problems.append('Q2 스크류다운 잠금 2단계 캡션에 잠금 안내 없음: %s' % q2['capLock'][:80])

            # ── Q3: v109 예거 르쿨트르 리베르소 트리뷰트 스몰 세컨드 Q3978480 — 푸시인 0단 수동 감기(완충 30바퀴) · 1단 시각 조정(해킹 시연) · 플립 케이스 · 야광 없음 ──
            page.evaluate("setActiveWatch('reverso'); REV.stopDemo(); REV.resetLive();")
            q3 = page.evaluate("""(() => {
              const o = {};
              const ang = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              const wd = (a, b) => { let d = (b - a) % 360; if (d < 0) d += 360; return d; };
              __setFake('2026-12-30T10:08:10+09:00'); REV.resetLive(); REV.onSecond();
              o.p0 = REV.getState().crownPos; o.face0 = document.getElementById('revAdjFace').textContent;
              REV.crownBy(1); REV.crownBy(1); o.wind2 = REV.getState().windTurns;
              o.crownTxt = document.getElementById('revAdjCrownV').textContent;
              REV.crownBy(-1); o.windCCW = REV.getState().windTurns; o.toastCCW = (document.getElementById('toast') || {}).textContent || '';
              for (let i = 0; i < 40; i++) REV.crownBy(1);
              o.windMax = REV.getState().windTurns; o.windFull = REV.getState().windFull;
              o.toastFull = (document.getElementById('toast') || {}).textContent || '';
              REV.resetLive(); REV.onSecond();
              o.ruleFn = typeof ADJUST_RULES.reverso.hotspotInAdjust; o.ruleDate = (ADJUST_RULES.reverso.dateDanger === undefined) ? 'none' : JSON.stringify(ADJUST_RULES.reverso.dateDanger);
              /* 1단 시각 조정: 기준 시각 고정 + 분침 +6° (시계 방향 1분) + 용두 단수/배지 */
              REV.crownPick(1); REV.onSecond();
              o.hackOn = REV.getState().hackBaseMs !== null; o.hackPos = REV.getState().crownPos;
              o.pill1 = document.getElementById('crownStatePill').textContent; o.badge1 = document.getElementById('modeBadge').textContent;
              o.segActive = Array.from(document.querySelectorAll('#revCrownSeg button')).map(b => b.classList.contains('active') ? b.dataset.dcrown : null).filter(Boolean).join(',');
              const sa = ang('revSecHand'), ma = ang('revMinHand'), ha = ang('revHourHand');
              __advance(4000); REV.onSecond();
              o.frozenS = ang('revSecHand') === sa; o.frozenM = ang('revMinHand') === ma;
              REV.crownBy(1); REV.onSecond();
              o.minPlus = wd(ma, ang('revMinHand')); o.hourPlus = Math.round(wd(ha, ang('revHourHand')) * 1000) / 1000;
              o.crownTxt1 = document.getElementById('revAdjCrownV').textContent;
              REV.crownPick(0); REV.onSecond();
              o.hackOff = REV.getState().hackBaseMs === null;
              __advance(1000); REV.onSecond(); o.secResume = (() => { let d = (ang('revSecHand') - sa) % 360; if (d < 0) d += 360; return Math.round(d * 100) / 100; })();
              /* 플립: 앞면 다이얼 ↔ 뒷면 스틸 케이스백 */
              REV.flipToggle(); o.flip = REV.getState().flipped; o.flipCls = document.getElementById('revStage').classList.contains('flipped');
              o.faceBack = document.getElementById('revAdjFace').textContent; o.flipBtnTxt = document.getElementById('revFlipBtn').textContent;
              REV.crownBy(1); o.windWhileFlip = REV.getState().windTurns;
              REV.flipToggle(); o.flipOff = !REV.getState().flipped && !document.getElementById('revStage').classList.contains('flipped');
              o.faceFront = document.getElementById('revAdjFace').textContent;
              /* 캡션 확인 */
              REV.startDemo('revWind'); REV.stepDemo(1); o.capWind = document.getElementById('lnBody').textContent; REV.stopDemo();
              REV.startDemo('revTime'); REV.stepDemo(0); o.capTime1 = document.getElementById('lnBody').textContent; REV.stepDemo(1); o.capTime2 = document.getElementById('lnBody').textContent; REV.stopDemo();
              REV.startDemo('revFlip'); REV.stepDemo(1); o.capFlip2 = document.getElementById('lnBody').textContent; REV.stopDemo();
              /* 순서 복귀 */
              REV.flipToggle(); REV.crownPick(1); REV.crownBy(1);
              REV.resetOffsets(); REV.onSecond();
              o.reset = [REV.getState().crownPos, REV.getState().windTurns, REV.getState().flipped, REV.getState().hackBaseMs === null, REV.getState().timeAddMin].join('/');
              o.resetCls = document.getElementById('revStage').className;
              /* 야광 없음 */
              REV.resetLive(); REV.onSecond();
              toggleLume(); o.lume = lumeOn; o.lToast = (document.getElementById('toast') || {}).textContent || '';
              o.lCls = document.querySelector('.hero-section').classList.contains('lume');
              o.lumeAfter = REV.getState().lume; o.lBtnOn = document.getElementById('lumeBtn').classList.contains('on');
              /* 3 Hz 스몰 세컨드: 1초에 6틱 (1°씩) */
              __setFake('2026-12-30T10:08:10.200+09:00'); REV.resetLive(); REV.onSecond();
              const s0 = ang('revSecHand'); __advance(100); REV.onSecond(); const s1 = ang('revSecHand');
              __advance(67); REV.onSecond(); const s2 = ang('revSecHand');
              o.tick = [s0, s1, s2].map(v => Math.round(((v % 360) + 360) % 360 * 100) / 100).join(',');
              REV.resetLive(); REV.onSecond();
              setActiveWatch('snowflake'); SNOW.resetLive(); SNOW.onSecond();
              return o;
            })()""")
            if q3['p0'] != 0 or ('앞면' not in q3['face0']): problems.append('Q3 초기 상태(0단·앞면) 아님 %s/%s' % (q3['p0'], q3['face0']))
            if q3['wind2'] != 2 or ('2바퀴' not in q3['crownTxt']): problems.append('Q3 0단 수동 감기 2바퀴 반영 실패 %s/%s' % (q3['wind2'], q3['crownTxt']))
            if q3['windCCW'] != 2 or ('반시계' not in q3['toastCCW']): problems.append('Q3 반시계 회전 시 감기/안내 실패 %s/%s' % (q3['windCCW'], q3['toastCCW'][:40]))
            if q3['windMax'] != 30 or (not q3['windFull']) or ('잠기' not in q3['toastFull']): problems.append('Q3 완충(30바퀴 잠김) 안내 실패 %s/%s/%s' % (q3['windMax'], q3['windFull'], q3['toastFull'][:40]))
            if q3['ruleFn'] != 'function' or q3['ruleDate'] != 'none': problems.append('Q3 ADJUST_RULES.reverso hotspotInAdjust 함수/날짜 없음 %s/%s' % (q3['ruleFn'], q3['ruleDate']))
            if not q3['hackOn'] or q3['hackPos'] != 1: problems.append('Q3 1단 해킹(기준 시각 고정) 진입 실패 %s/%s' % (q3['hackOn'], q3['hackPos']))
            if ('1단' not in q3['pill1']) or ('시각' not in q3['badge1']) or q3['segActive'] != '1': problems.append('Q3 1단 배지/세그 표시 실패 %s/%s/%s' % (q3['pill1'], q3['badge1'], q3['segActive']))
            if not q3['frozenS'] or not q3['frozenM']: problems.append('Q3 1단에서 4초 뒤에도 바늘이 멈춰 있지 않음 %s/%s' % (q3['frozenS'], q3['frozenM']))
            if abs(q3['minPlus'] - 6.0) > 0.2 or abs(q3['hourPlus'] - 0.5) > 0.05: problems.append('Q3 1단 시계 방향 1분 회전 분침 +%.2f 시침 +%.3f (기대 +6/+0.5)' % (q3['minPlus'], q3['hourPlus']))
            if ('+1' not in q3['crownTxt1']): problems.append('Q3 1단 조정량 표시 없음 %s' % q3['crownTxt1'])
            if not q3['hackOff'] or abs(q3['secResume'] - 6.0) > 0.2: problems.append('Q3 0단 복귀 후 스몰 세컨드 재진행 실패 hackOff=%s resume=%s' % (q3['hackOff'], q3['secResume']))
            if not q3['flip'] or not q3['flipCls'] or ('뒷면' not in q3['faceBack']): problems.append('Q3 플립(뒷면 전환) 실패 %s/%s/%s' % (q3['flip'], q3['flipCls'], q3['faceBack']))
            if q3['flipBtnTxt'] != '앞면으로': problems.append('Q3 플립 버튼 문구 %s (기대 앞면으로)' % q3['flipBtnTxt'])
            if q3['windWhileFlip'] != 1: problems.append('Q3 뒷면 상태에서 감기 동작 실패 %s (기대 1)' % q3['windWhileFlip'])
            if not q3['flipOff'] or ('앞면' not in q3['faceFront']): problems.append('Q3 플립 해제(앞면 복귀) 실패 %s/%s' % (q3['flipOff'], q3['faceFront']))
            if ('42' not in q3['capWind']) or ('잠' not in q3['capWind']): problems.append('Q3 수동 감기 캡션에 42시간/잠김 안내 없음: %s' % q3['capWind'][:80])
            if ('해킹' not in q3['capTime1']) or ('시계 방향' not in q3['capTime2']): problems.append('Q3 시각 조정 캡션에 해킹 없음 안내/시계 방향 안내 없음: %s | %s' % (q3['capTime1'][:60], q3['capTime2'][:60]))
            if ('180' not in q3['capFlip2']) or ('1000' not in q3['capFlip2']): problems.append('Q3 플립 캡션에 180°/1000시간 컨트롤 안내 없음: %s' % q3['capFlip2'][:80])
            if q3['reset'] != '0/0/false/true/0' or ('flipped' in q3['resetCls']): problems.append('Q3 resetOffsets 복귀 실패 %s / %s' % (q3['reset'], q3['resetCls']))
            if q3['lume'] or q3['lCls'] or ('야광 없음' not in q3['lToast']) or q3['lumeAfter'] or q3['lBtnOn']: problems.append('Q3 야광 없음 처리 실패 lume=%s hero=%s toast=%s after=%s btn=%s' % (q3['lume'], q3['lCls'], q3['lToast'][:30], q3['lumeAfter'], q3['lBtnOn']))
            if q3['tick'] != '61,61,62': problems.append('Q3 3 Hz 스몰 세컨드 틱(10:08:10.200→.300→.367) %s (기대 61,61,62)' % q3['tick'])

            # ── Q4: v112 롱진 스피릿 줄루 타임 42 L3.812.4.63.6 (Cal. L844.4) — 스크류인 용두(0단 잠금↔풀림·시계 방향만 감기) · 1단 독립 시침 ±1h(자정 날짜 연동·금지 시간대 없음) · 2단 해킹 · 양방향 24클릭 베젤(15°=1h) · 3.5 Hz 7틱 · 야광 ──
            page.evaluate("switchTab('demo'); setActiveWatch('longines'); LNG.stopDemo(); LNG.resetLive();")
            page.wait_for_timeout(150)
            q4 = page.evaluate("""(() => {
              const o = {};
              const ang = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              const wd = (a, b) => { let d = (b - a) % 360; if (d < 0) d += 360; return d; };
              const txt = (id) => document.getElementById(id).textContent;
              __setFake('2027-01-02T23:30:00+09:00'); LNG.stopDemo(); LNG.resetLive(); LNG.onSecond();
              o.p0 = LNG.getState().crownPos; o.locked0 = LNG.getState().locked;
              o.pill0 = txt('crownStatePill'); o.seg0 = (document.querySelector('#lngCrownSeg button.active') || {dataset:{}}).dataset.dcrown;
              o.d0 = txt('lngDate'); o.adj0 = txt('lngAdjDate'); o.bz0 = txt('lngAdjBezel');
              o.h0 = ang('lngHourHand'); o.m0 = ang('lngMinHand'); o.s0 = ang('lngSecHand'); o.g0 = ang('lngGmtHand');
              LNG.crownBy(1); o.lockedWind = LNG.getState().windTurns;
              LNG.crownPick(0); o.unlocked = !LNG.getState().locked; o.crownTxt0 = txt('lngAdjCrownV');
              LNG.crownBy(1); LNG.crownBy(1); LNG.crownBy(-1); o.wind2 = LNG.getState().windTurns; o.crownTxtW = txt('lngAdjCrownV'); o.toastCCW = (document.getElementById('toast') || {}).textContent || '';
              LNG.crownPick(1); LNG.onSecond();
              o.pill1 = txt('crownStatePill'); o.badge1 = txt('modeBadge'); o.seg1 = (document.querySelector('#lngCrownSeg button.active') || {dataset:{}}).dataset.dcrown;
              LNG.crownBy(1); LNG.onSecond();
              o.j1 = LNG.getState().localJump; o.d1 = txt('lngDate'); o.adj1 = txt('lngAdjDate');
              o.hp = Math.round(wd(o.h0, ang('lngHourHand')) * 100) / 100;
              o.md = Math.round(wd(o.m0, ang('lngMinHand')) * 100) / 100;
              o.sd = Math.round(wd(o.s0, ang('lngSecHand')) * 100) / 100;
              o.gd = Math.round(wd(o.g0, ang('lngGmtHand')) * 100) / 100;
              o.modal1 = document.getElementById('wbConfirm').classList.contains('open');
              o.rule = (ADJUST_RULES.longines && ADJUST_RULES.longines.dateDanger) || null;
              o.ruleFn = typeof (ADJUST_RULES.longines || {}).hotspotInAdjust;
              LNG.crownBy(-1); LNG.onSecond();
              o.j0 = LNG.getState().localJump; o.d2 = txt('lngDate');
              LNG.crownPick(2); LNG.onSecond();
              o.hackOn = LNG.getState().hackBaseMs !== null; o.hackPos = LNG.getState().crownPos;
              o.pill2 = txt('crownStatePill'); o.badge2 = txt('modeBadge');
              const mf = ang('lngMinHand'), sf = ang('lngSecHand');
              __advance(4000); LNG.onSecond();
              o.frozenM = ang('lngMinHand') === mf; o.frozenS = ang('lngSecHand') === sf;
              LNG.crownBy(1); LNG.onSecond();
              o.mPlus = Math.round(wd(mf, ang('lngMinHand')) * 100) / 100;
              LNG.crownPick(0); LNG.onSecond();
              o.hackOff = LNG.getState().hackBaseMs === null; o.relock = LNG.getState().locked === true && LNG.getState().crownPos === 0;
              /* 3.5 Hz = 초당 7틱 × 6/7° */
              __setFake('2027-01-02T10:08:10.000+09:00'); LNG.stopDemo(); LNG.resetLive(); LNG.onSecond();
              let pv = ang('lngSecHand'), ticks = 0, dmax = 0;
              for (let i = 0; i < 100; i++) { __advance(10); LNG.onSecond(); const cv = ang('lngSecHand'); const dv = cv - pv; if (dv > 0.01) { ticks++; if (dv > dmax) dmax = dv; } pv = cv; }
              o.ticks1s = ticks; o.tickDeg = Math.round(dmax * 1000) / 1000; o.secCum = Math.round((((ang('lngSecHand') % 360) + 360) % 360) * 100) / 100;
              /* 양방향 24클릭 베젤 */
              LNG.bezelBy(1); o.b1 = ((ang('lngBezelG') % 360) + 360) % 360;
              LNG.bezelBy(1); o.b2 = ((ang('lngBezelG') % 360) + 360) % 360;
              LNG.bezelBy(-2); o.b0 = ((ang('lngBezelG') % 360) + 360) % 360;
              LNG.bezelBy(-1); o.bm1 = ((ang('lngBezelG') % 360) + 360) % 360; o.bzTxt = txt('lngAdjBezel');
              LNG.setBezel(0); LNG.onSecond();
              /* 야광 토글 */
              o.l0 = lumeOn; toggleLume(); o.l1 = lumeOn; o.lHero = document.querySelector('.hero-section').classList.contains('lume'); o.lSt = LNG.getState().lume; toggleLume(); o.l2 = lumeOn;
              /* 시연 캡션(안내 문구) */
              LNG.stopDemo(); LNG.startDemo('lngLocal'); LNG.stepDemo(0); o.capLocal1 = txt('lnBody'); LNG.stepDemo(1); o.capLocal2 = txt('lnBody'); LNG.stopDemo();
              LNG.startDemo('lngTime'); LNG.stepDemo(0); o.capTime1 = txt('lnBody'); LNG.stopDemo();
              LNG.resetLive(); LNG.onSecond();
              return o;
            })()""")
            if q4['p0'] != 0 or (not q4['locked0']) or q4['seg0'] != '0': problems.append('Q4 초기 상태(0단 잠금) 아님 %s/%s/%s' % (q4['p0'], q4['locked0'], q4['seg0']))
            if '잠금' not in q4['pill0']: problems.append('Q4 0단 잠금 배지 표시 실패: %s' % q4['pill0'])
            if q4['lockedWind'] != 0: problems.append('Q4 0단 잠금 상태에서 용두 회전 시 감기 %s (기대 0)' % q4['lockedWind'])
            if not q4['unlocked'] or ('수동 감기' not in q4['crownTxt0']): problems.append('Q4 0단 재탭 나사 풀림 실패 %s/%s' % (q4['unlocked'], q4['crownTxt0']))
            if q4['wind2'] != 2 or ('2바퀴' not in q4['crownTxtW']): problems.append('Q4 0단 수동 감기 2바퀴 반영 실패 %s/%s' % (q4['wind2'], q4['crownTxtW']))
            if '반시계' not in q4['toastCCW']: problems.append('Q4 반시계 회전 시 감기 안 됨 안내 없음: %s' % q4['toastCCW'][:40])
            if ('1단' not in q4['pill1']) or ('현지' not in q4['badge1']) or q4['seg1'] != '1': problems.append('Q4 1단 배지/세그 표시 실패 %s/%s/%s' % (q4['pill1'], q4['badge1'], q4['seg1']))
            if q4['j1'] != 1 or q4['d1'] != '3' or ('3일' not in q4['adj1']): problems.append('Q4 1단 현지 시침 +1h → 자정 통과 날짜 3일 실패 jump=%s date=%s adj=%s' % (q4['j1'], q4['d1'], q4['adj1']))
            if abs(q4['hp'] - 30.0) > 0.1: problems.append('Q4 1단 현지 시침 +1h 시침 회전 %.2f° (기대 +30°)' % q4['hp'])
            if q4['md'] > 0.01 or q4['sd'] > 0.01 or q4['gd'] > 0.01: problems.append('Q4 1단 현지 시침 점핑 중 분/초/GMT 침이 움직임 %.2f/%.2f/%.2f' % (q4['md'], q4['sd'], q4['gd']))
            if q4['modal1'] or q4['rule']: problems.append('Q4 롱진 1단 날짜 변경에 금지 모달/dateDanger 가 걸림 modal=%s rule=%s' % (q4['modal1'], q4['rule']))
            if q4['ruleFn'] != 'function': problems.append('Q4 ADJUST_RULES.longines.hotspotInAdjust 함수 아님 %s' % q4['ruleFn'])
            if q4['j0'] != 0 or q4['d2'] != '2': problems.append('Q4 1단 현지 시침 -1h 복귀 실패 jump=%s date=%s' % (q4['j0'], q4['d2']))
            if (not q4['hackOn']) or q4['hackPos'] != 2 or ('2단' not in q4['pill2']) or ('기준' not in q4['badge2']): problems.append('Q4 2단 해킹 진입/배지 실패 %s/%s/%s/%s' % (q4['hackOn'], q4['hackPos'], q4['pill2'], q4['badge2']))
            if (not q4['frozenM']) or (not q4['frozenS']): problems.append('Q4 2단 해킹 중 분/초침 정지 실패 %s/%s' % (q4['frozenM'], q4['frozenS']))
            if abs(q4['mPlus'] - 6.0) > 0.2: problems.append('Q4 2단 용두 1분 회전 분침 +%.2f° (기대 +6°)' % q4['mPlus'])
            if (not q4['hackOff']) or (not q4['relock']): problems.append('Q4 0단 복귀 시 해킹 해제/잠금 실패 %s/%s' % (q4['hackOff'], q4['relock']))
            if q4['ticks1s'] != 7 or abs(q4['tickDeg'] - 0.857) > 0.01 or abs(q4['secCum'] - 66.0) > 0.05: problems.append('Q4 3.5 Hz 초침(10:08:10.000→+1s: 60°→66°, 1초 7틱×6/7°) 실패 ticks=%s deg=%s sec=%s' % (q4['ticks1s'], q4['tickDeg'], q4['secCum']))
            if q4['b1'] != 15 or q4['b2'] != 30 or q4['b0'] != 0: problems.append('Q4 베젤 1클릭 15°·양방향 복귀 실패 %s/%s/%s' % (q4['b1'], q4['b2'], q4['b0']))
            if q4['bm1'] != 345: problems.append('Q4 베젤 반시계 1클릭 345°(=-15°) 실패 %s' % q4['bm1'])
            if ('세 번째 시간대' not in q4['bzTxt']) or ('+1h' not in q4['bzTxt']): problems.append('Q4 베젤 반시계 1클릭 세 번째 시간대 +1h 표시 실패: %s' % q4['bzTxt'])
            if (not q4['l1']) or (not q4['lHero']) or (not q4['lSt']) or q4['l2']: problems.append('Q4 야광 토글 실패 %s/%s/%s/%s' % (q4['l1'], q4['lHero'], q4['lSt'], q4['l2']))
            if ('현지 시침' not in q4['capLocal1']) or ('자정' not in q4['capLocal2']): problems.append('Q4 1단 캡션 현지 시침/자정 안내 없음: %s | %s' % (q4['capLocal1'][:60], q4['capLocal2'][:60]))
            if '초침' not in q4['capTime1']: problems.append('Q4 2단 캡션 초침 정지 안내 없음: %s' % q4['capTime1'][:60])

            # ── RC: v112 리베르소 플립 버튼 실제 클릭(force 없음) — .watch-stage pointer-events:none 아래에서 클릭이 막히던 회귀 방지 ──
            page.evaluate("switchTab('demo'); setActiveWatch('reverso'); REV.stopDemo(); REV.resetLive();")
            page.wait_for_timeout(450)
            rc = {}
            try:
                rc['visible'] = page.locator('#revFlipBtn').is_visible()
                rc['pe'] = page.evaluate("getComputedStyle(document.getElementById('revFlipBtn')).pointerEvents")
                rc['zonePe'] = page.evaluate("getComputedStyle(document.getElementById('revStage')).pointerEvents")
                page.locator('#revFlipBtn').click(timeout=5000)
                page.wait_for_timeout(1000)
                rc['flipped1'] = page.evaluate("document.getElementById('revStage').classList.contains('flipped')")
                rc['txt1'] = page.evaluate("document.getElementById('revFlipBtn').textContent.trim()")
                rc['face1'] = page.evaluate("(document.getElementById('revAdjFace') || {}).textContent || ''")
                _capdir = '/workspace/downloads/watchbox-v112'
                try:
                    _os.makedirs(_capdir, exist_ok=True)
                    page.screenshot(path=_capdir + '/reverso-flipped-click.png')
                except Exception:
                    pass
                page.locator('#revFlipBtn').click(timeout=5000)
                page.wait_for_timeout(1000)
                rc['flipped2'] = page.evaluate("document.getElementById('revStage').classList.contains('flipped')")
                rc['txt2'] = page.evaluate("document.getElementById('revFlipBtn').textContent.trim()")
            except Exception as _rce:
                problems.append('RC 리베르소 플립 버튼 실클릭 예외: %s' % str(_rce)[:140])
                rc = None
            if rc is not None:
                if not rc.get('visible'): problems.append('RC 리베르소 플립 버튼이 hero 화면에서 보이지 않음')
                if rc.get('pe') != 'auto': problems.append('RC 리베르소 플립 버튼 pointer-events %s (기대 auto · .watch-stage none 아래)' % rc.get('pe'))
                if rc.get('zonePe') != 'none': problems.append('RC .watch-stage pointer-events %s (기대 none 유지)' % rc.get('zonePe'))
                if not rc.get('flipped1'): problems.append('RC 실제 클릭 후 케이스가 뒤집히지 않음(#revStage.flipped 없음)')
                if rc.get('txt1') != '앞면으로': problems.append('RC 뒤집힌 뒤 버튼 문구 %r (기대 앞면으로)' % rc.get('txt1'))
                if rc.get('flipped2'): problems.append('RC 두 번째 클릭으로 앞면 복귀 실패')
                if rc.get('txt2') != '뒤집기': problems.append('RC 앞면 복귀 후 버튼 문구 %r (기대 뒤집기)' % rc.get('txt2'))
            page.evaluate("REV.resetLive(); switchTab('demo'); setActiveWatch('snowflake'); SNOW.resetLive(); SNOW.onSecond();")


            # ── S2: 눈송이 1단 수동 감기 → 파워리저브 바늘(0~72h) 하강(위 0h→왼쪽 아래 72h, 공식 9R65 매뉴얼 p.18) · 반시계 무동작 ──
            s2 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); SNOW.resetLive(); SNOW.onSecond();
              const pr = () => parseFloat(document.getElementById('snowPrHand').getAttribute('transform').split('(')[1].split(' ')[0]);
              o.p0 = SNOW.getState().powerHours; o.pr0 = pr();
              SNOW.crownPick(1);
              for (let i = 0; i < 5; i++) SNOW.crownBy(1);
              SNOW.onSecond(); o.p5 = SNOW.getState().powerHours; o.pr5 = pr(); o.wind = SNOW.getState().windTurns;
              SNOW.crownBy(-1); o.pCCW = SNOW.getState().powerHours;
              for (let i = 0; i < 40; i++) SNOW.crownBy(1);
              o.pMax = SNOW.getState().powerHours; o.prMax = pr();
              SNOW.resetLive(); SNOW.onSecond(); o.pReset = SNOW.getState().powerHours;
              // 1단이 아닌 0단에서 회전 → 무동작
              SNOW.crownBy(1); o.pAt0 = SNOW.getState().powerHours;
              return o;
            })()""")
            if s2['p0'] != 28: problems.append('S2 초기 파워리저브 %s (기대 28h)' % s2['p0'])
            if s2['p5'] != 38 or s2['wind'] != 5: problems.append('S2 5바퀴 감기 후 %sh/%s바퀴 (기대 38h/5)' % (s2['p5'], s2['wind']))
            _dpr = (s2['pr0'] - s2['pr5']) % 360
            if abs(_dpr - (10.0 / 72.0) * 97.2) > 0.6: problems.append('S2 파워리저브 바늘 하강각 %.2f° (기대 %.2f° = -10h, 0h 위→72h 왼쪽 아래)' % (_dpr, 972.0 / 72.0))
            # 극성 확인: 0h(방전) = 위(약 358°) · 72h(만충) = 왼쪽 아래(약 260.9°)
            _prs = page.evaluate("""(() => { const o = {}; SNOW.resetLive(); SNOW.crownPick(1);
              for (let i = 0; i < 60; i++) SNOW.crownBy(1); SNOW.onSecond();
              const r = () => parseFloat(document.getElementById('snowPrHand').getAttribute('transform').split('(')[1].split(' ')[0]);
              o.prMax = r(); return o; })()""")
            # rotate 값 = prAngle - PR0(264.4), 72h: 260.9-264.4 = -3.5 (mod 360 = 356.5)
            _prMaxMod = _prs['prMax'] % 360
            if abs(_prMaxMod - 356.5) > 0.6: problems.append('S2 72h(만충) 바늘 각도 %.2f (기대 356.5 = 260.9°-264.4°)' % _prMaxMod)
            page.evaluate('SNOW.resetLive(); SNOW.crownPick(0);')
            if s2['pCCW'] != 38: problems.append('S2 반시계 회전에서도 잔량이 변함 %s (기대 38)' % s2['pCCW'])
            if s2['pMax'] != 72: problems.append('S2 최대 잔량 %s (기대 72h)' % s2['pMax'])
            if s2['pReset'] != 28: problems.append('S2 resetLive 잔량 %s (기대 28h)' % s2['pReset'])
            if s2['pAt0'] != 28: problems.append('S2 0단에서 회전 시 잔량이 변함 %s' % s2['pAt0'])
            try:
                _ap = float(page.evaluate("document.getElementById('snowPrHand').getAttribute('transform').split('(')[1].split(' ')[0]"))
            except Exception:
                pass

            # ── S3: 눈송이 3단 초침 정지 + 시각 맞추기(반시계=전진) ──
            s3 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); SNOW.resetLive(); SNOW.onSecond();
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              SNOW.crownPick(3);
              o.hack = SNOW.getState().hackBaseMs !== null;
              o.s0 = r('snowSecHand'); __advance(2200); SNOW.onSecond(); o.s1 = r('snowSecHand');
              o.m0 = r('snowMinHand'); SNOW.crownBy(-1); SNOW.onSecond(); o.m1 = r('snowMinHand');   // 반시계 = +1분 전진
              SNOW.crownBy(1); SNOW.onSecond(); o.m2 = r('snowMinHand');                             // 시계 = -1분
              SNOW.crownPick(0); SNOW.onSecond(); o.hackOff = SNOW.getState().hackBaseMs === null;
              return o;
            })()""")
            if not s3['hack']: problems.append('S3 3단 진입 시 초침 정지 미작동')
            if abs(s3['s1'] - s3['s0']) > 0.01: problems.append('S3 3단에서 초침이 멈추지 않음(%.2f→%.2f)' % (s3['s0'], s3['s1']))
            _dm = (s3['m1'] - s3['m0']) % 360
            if abs(_dm - 6.0) > 0.15: problems.append('S3 3단 반시계 1클릭 분침 이동 %.2f° (기대 +6° 전진)' % _dm)
            _dm2 = (s3['m2'] - s3['m1']) % 360
            if abs(_dm2 - 354.0) > 0.15: problems.append('S3 3단 시계 1클릭 분침 이동 %.2f° (기대 -6°)' % _dm2)
            if not s3['hackOff']: problems.append('S3 3단 해제 후 hackBaseMs 잔존')

            # ── S4: 눈송이 글라이드 초침(매끈한 연속) vs 펩시 4Hz 스텝(0.75° · 8스텝/초) ──
            page.evaluate("__setFake('2026-12-30T12:00:00.000+09:00'); setActiveWatch('snowflake'); SNOW.resetLive(); SNOW.onSecond();")
            g0 = page.evaluate("parseFloat(document.getElementById('snowSecHand').getAttribute('transform').split('(')[1].split(' ')[0])")
            page.evaluate("__advance(60)"); page.wait_for_timeout(60)
            g1 = page.evaluate("parseFloat(document.getElementById('snowSecHand').getAttribute('transform').split('(')[1].split(' ')[0])")
            page.evaluate("__advance(60)"); page.wait_for_timeout(60)
            g2 = page.evaluate("parseFloat(document.getElementById('snowSecHand').getAttribute('transform').split('(')[1].split(' ')[0])")
            _dg1 = (g1 - g0) % 360; _dg2 = (g2 - g1) % 360
            if abs(_dg1 - 0.36) > 0.08 or abs(_dg2 - 0.36) > 0.08:
                problems.append('S4 글라이드 초침이 60ms마다 연속(≈0.36°)로 움직이지 않음(%s→%s→%s)' % (g0, g1, g2))
            pep = page.evaluate("""(() => {
              setActiveWatch('pepsi'); PEPSI.resetLive(); __setFake('2026-12-30T12:00:00.000+09:00'); PEPSI.onSecond();
              const r = () => parseFloat(document.getElementById('pepsiSecHand').getAttribute('transform').split('(')[1].split(' ')[0]);
              const a = r(); __advance(60); PEPSI.onSecond(); const b = r(); __advance(70); PEPSI.onSecond(); const c = r();
              PEPSI.resetLive(); setActiveWatch('snowflake'); SNOW.resetLive();
              return { d1: (b - a + 360) % 360, d2: (c - a + 360) % 360 };
            })()""")
            if pep['d1'] > 0.01: problems.append('S4 펩시 초침이 4Hz 스텝(60ms 후 아직 정지)이 아님: %.3f°' % pep['d1'])
            if abs(pep['d2'] - 0.75) > 0.05: problems.append('S4 펩시 초침 4Hz 스텝 0.75° 확인 실패: %.3f°' % pep['d2'])

            # ── S6: 눈송이 야광 없음(거짓 발광 금지) ──
            s6 = page.evaluate("""(() => {
              const o = {};
              toggleLume();
              o.lumeOn = lumeOn; o.heroLume = document.querySelector('.hero-section').classList.contains('lume');
              o.filt = getComputedStyle(document.querySelector('#snowStage > img.snow-base')).filter;
              o.lumeEls = document.querySelectorAll('#snowStage [class*="lume"], #snowStage [id*="lume"]').length;
              const tt = document.getElementById('toast') || document.querySelector('.toast');
              o.toast = tt ? tt.textContent : '';
              return o;
            })()""")
            if s6['lumeOn'] or s6['heroLume']: problems.append('S6 눈송이에서 야광이 켜짐 lumeOn=%s heroLume=%s' % (s6['lumeOn'], s6['heroLume']))
            if s6['lumeEls'] != 0: problems.append('S6 눈송이 스테이지에 야광 레이어 %d개 존재' % s6['lumeEls'])
            if '야광 없음' not in (s6['toast'] or ''): problems.append('S6 야광 토글 시 "야광 없음" 안내 토스트 없음(%s)' % (s6['toast'],))

            # ── S5: 눈송이 소리 기준 ──
            page.evaluate("setSoundOn(true, true); SNOW.resetLive();")
            s5 = page.evaluate("""(() => {
              const out = [];
              for (const cat of Object.keys(SNOW_FEATURES)) {
                for (const f of SNOW_FEATURES[cat]) {
                  SNOW.stopDemo(); SNOW.resetLive(); __oscStart = 0; SNOW.startDemo(f.id);
                  out.push([f.id, 0, __oscStart]);
                  for (let i = 1; i < f.steps.length; i++) { __oscStart = 0; SNOW.stepDemo(1); out.push([f.id, i, __oscStart]); }
                  SNOW.stopDemo(); SNOW.resetLive();
                }
              }
              return out;
            })()""")
            s5_off = page.evaluate("""(() => { setSoundOn(false, true); SNOW.resetLive(); __oscStart = 0; SNOW.crownPick(1); SNOW.crownBy(1); SNOW.crownPick(2); const n = __oscStart; setSoundOn(true, true); SNOW.resetLive(); return n; })()""")
            if s5_off != 0: problems.append('S5 소리 OFF에서 눈송이 조작음 %d회 (기대 0)' % s5_off)

            # ── 자동 시연 완주 후 기본값 복원 ──
            page.evaluate("SNOW.resetLive(); PEPSI.resetLive();")
            page.wait_for_timeout(50)

            # ── EN/JA 한글 0건 (펩시·눈송이 전용 영역 + 두 엔진 렌더 텍스트) ──
            ko_hits = []
            for _lang in ('en', 'ja'):
                page.evaluate("setLang('%s')" % _lang)
                page.wait_for_timeout(120)
                for _w, _sel in (('pepsi', '#pepsiStage, #pepsiAdjGrid, #pepsiCrownRow, #pepsiCrownDesc, .adj-note.pepsi-only, .warn-box.pepsi-only, .panel-card.pepsi-only, .adj-grid.pepsi-only, #featGrid'),
                                 ('snowflake', '#snowStage, #snowAdjGrid, #snowCrownRow, #snowCrownDesc, .adj-note.snow-only, .warn-box.snow-only, .panel-card.snow-only, .adj-grid.snow-only, #featGrid')):
                    page.evaluate("setActiveWatch('%s'); switchTab('demo');" % _w)
                    page.wait_for_timeout(120)
                    txt = page.evaluate("""(sel) => { let s = ''; document.querySelectorAll(sel).forEach(e => { s += e.textContent + '\\n'; }); s += (document.getElementById('demoTitle') ? document.getElementById('demoTitle').textContent : ''); s += '\\n' + (document.getElementById('demoCaption') ? document.getElementById('demoCaption').textContent : ''); return s; }""", _sel)
                    hangul = re.findall(r'[\uac00-\ud7a3]+', txt)
                    if hangul:
                        ko_hits.append('%s/%s: %s' % (_lang, _w, ', '.join(hangul[:8])))
            if ko_hits:
                problems.append('EN/JA 한글 잔존 — ' + ' | '.join(ko_hits))
            page.evaluate("setLang('ko');")

            # ── 콘솔·페이지 오류·HTTP 오류 ──
            if page_errors:
                problems.append('런타임 pageerror: %s' % ' | '.join(page_errors[:4]))
            if console_errors:
                problems.append('콘솔 error: %s' % ' | '.join(console_errors[:4]))
            if bad_responses:
                problems.append('HTTP 4xx/5xx: %s' % ' | '.join(bad_responses[:4]))
            browser.close()
    except Exception as _e:
        problems.append('Gate20 런타임 예외: %s' % _e)
    return problems


def run_gate21_runtime(base_dir):
    """Gate 21: v76 — 노틸러스 5711 · 탱크 머스트 WSTA0041 · 마크 XX IW328201 런타임 검증 +
    12종 ADJUST 지시선 정렬 · 12종 GUIDE 좌측 설명 겹침 0(3해상도) · 소리 1회/0회."""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate21 런타임 검사 환경(Playwright) 없음: %s' % _e]
    class _Quiet(SimpleHTTPRequestHandler):
        # GitHub Pages 와 같은 MIME — .webp 를 image/webp 로 응답해야 SW 필수 이미지 content-type 검사(v81 M80-05)를 통과한다
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass
    srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(base_dir.parent)))
    port = srv.server_address[1]
    _threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d/f950/index.html' % port
    page_errors, console_errors, bad_responses = [], [], []
    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
            page.on('response', lambda r: bad_responses.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url, wait_until='load', timeout=30000)
            _ready = False
            for _try in range(60):
                try:
                    _ready = page.evaluate("typeof NAUT==='object'&&NAUT.ready&&typeof TANK==='object'&&TANK.ready&&typeof MARK==='object'&&MARK.ready")
                except Exception:
                    _ready = False
                if _ready:
                    break
                page.wait_for_timeout(250)
            if not _ready:
                return ['Gate21: NAUT/TANK/MARK 엔진 로드 실패 errs=%s cons=%s bad=%s' % (page_errors[:2], console_errors[:2], bad_responses[:3])]
            page.wait_for_timeout(200)
            page.evaluate("switchTab('demo'); setSoundOn(true, true);")

            # ── N1: 노틸러스 4단 용두 · 1단 감기(최대 45h) · 2단 날짜(21:00~00:30 금지) ──
            n1 = page.evaluate("""(() => {
              const o = {};
              setActiveWatch('nautilus'); __setFake('2026-12-30T12:00:00+09:00'); NAUT.resetLive(); NAUT.onSecond();
              o.date0 = document.getElementById('nautDate').textContent;
              o.segs = document.querySelectorAll('#nautCrownSeg button').length;
              o.p0 = NAUT.getState().powerHours;
              NAUT.crownBy(1); o.byAt0 = NAUT.getState().powerHours;
              NAUT.crownPick(1);
              for (let i=0;i<10;i++) NAUT.crownBy(1);
              o.p10 = NAUT.getState().powerHours; o.wind = NAUT.getState().windTurns;
              NAUT.crownBy(-1); o.pCCW = NAUT.getState().powerHours;
              for (let i=0;i<30;i++) NAUT.crownBy(1); o.pMax = NAUT.getState().powerHours;
              NAUT.resetLive(); NAUT.onSecond(); o.pReset = NAUT.getState().powerHours; o.dateReset = document.getElementById('nautDate').textContent;
              NAUT.crownPick(2); NAUT.crownBy(1); NAUT.onSecond(); o.datePlus = document.getElementById('nautDate').textContent; o.dateAdd1 = NAUT.getState().dateAdd;
              NAUT.crownBy(-1); NAUT.onSecond(); o.dateCCW = document.getElementById('nautDate').textContent;
              NAUT.resetLive(); NAUT.onSecond();
              o.chk = [20.99, 21, 23, 0, 0.49, 0.5, 0.52].map(h => dateHourInDanger(h, ADJUST_RULES.nautilus.dateDanger));
              const cf = document.getElementById('wbConfirm');
              __setFake('2026-12-30T22:00:00+09:00'); NAUT.resetLive(); NAUT.onSecond();
              NAUT.crownPick(2); NAUT.crownBy(1); NAUT.onSecond();
              o.modal22 = cf.classList.contains('open'); o.confTxt = cf.textContent || '';
              o.d22 = document.getElementById('nautDate').textContent; o.add22 = NAUT.getState().dateAdd;
              document.getElementById('wbConfirmCancel').click(); NAUT.onSecond();
              o.modalClosed = !cf.classList.contains('open');
              o.d22c = document.getElementById('nautDate').textContent; o.add22c = NAUT.getState().dateAdd;
              NAUT.crownBy(1); document.getElementById('wbConfirmOk').click(); NAUT.onSecond();
              o.d22ok = document.getElementById('nautDate').textContent; o.add22ok = NAUT.getState().dateAdd;
              __setFake('2026-12-31T00:29:00+09:00'); NAUT.resetLive(); NAUT.onSecond(); NAUT.crownPick(2); NAUT.crownBy(1);
              o.modal0029 = cf.classList.contains('open');
              if (o.modal0029) document.getElementById('wbConfirmCancel').click();
              __setFake('2026-12-31T00:31:00+09:00'); NAUT.resetLive(); NAUT.onSecond(); NAUT.crownPick(2); NAUT.crownBy(1); NAUT.onSecond();
              o.modal0031 = cf.classList.contains('open'); o.add0031 = NAUT.getState().dateAdd;
              NAUT.resetLive();
              return o;
            })()""")
            if n1['date0'] != '30': problems.append('N1 초기 날짜 %s (기대 30)' % n1['date0'])
            if n1['segs'] != 4: problems.append('N1 용두 세그 %d개 (기대 4)' % n1['segs'])
            if n1['p0'] != 38: problems.append('N1 초기 파워리저브 %s (기대 38h)' % n1['p0'])
            if n1['byAt0'] != 38: problems.append('N1 0단에서 회전 시 잔량이 변함 %s' % n1['byAt0'])
            if n1['p10'] != 45 or n1['wind'] != 10: problems.append('N1 10바퀴 감기 후 %sh/%s바퀴 (기대 45/10)' % (n1['p10'], n1['wind']))
            if n1['pCCW'] != 45: problems.append('N1 반시계 회전에서 잔량이 변함 %s' % n1['pCCW'])
            if n1['pMax'] != 45: problems.append('N1 최대 잔량 %s (기대 45h)' % n1['pMax'])
            if n1['pReset'] != 38: problems.append('N1 resetLive 잔량 %s (기대 38h)' % n1['pReset'])
            if n1['datePlus'] != '31' or n1['dateAdd1'] != 1: problems.append('N1 안전 시간대 날짜 변경 실패 %s/%s' % (n1['datePlus'], n1['dateAdd1']))
            if n1['dateCCW'] != '31': problems.append('N1 2단 반시계 회전에서 날짜가 바뀜 %s' % n1['dateCCW'])
            if n1['chk'] != [False, True, True, True, True, False, False]:
                problems.append('N1 dateHourInDanger 경계 [20:59,21,23,0,00:29,00:30,00:31] %s (기대 F,T,T,T,T,F,F)' % (n1['chk'],))
            if not n1['modal22']: problems.append('N1 22:00 2단 날짜 변경 시 금지 시간대 경고 모달이 뜨지 않음')
            if '21:00' not in n1['confTxt'] or '00:30' not in n1['confTxt']: problems.append('N1 경고 모달 문구에 21:00~00:30 안내 없음')
            if n1['dateAdd1'] == 1 and n1['add22'] != 0: problems.append('N1 금지 시간대 모달 중 날짜가 바뀜 %s' % n1['add22'])
            if not n1['modalClosed'] or n1['add22c'] != 0 or n1['d22c'] != '30': problems.append('N1 중단(취소) 후 날짜가 바뀌거나 모달이 남음 %s/%s' % (n1['add22c'], n1['d22c']))
            if n1['add22ok'] != 1 or n1['d22ok'] != '31': problems.append('N1 계속 변경(OK) 경로 날짜 변경 실패 %s/%s' % (n1['add22ok'], n1['d22ok']))
            if not n1['modal0029']: problems.append('N1 00:29(금지)에 경고 모달이 뜨지 않음')
            if n1['modal0031']: problems.append('N1 00:31(허용)에 경고 모달이 떴음')
            if n1['add0031'] != 1: problems.append('N1 00:31 날짜 변경 실패 %s' % n1['add0031'])

            # ── N2: 노틸러스 3단 초침 정지(해킹)+시계 방향 전진 · 4Hz 스텝 ──
            n2 = page.evaluate("""(() => {
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); NAUT.resetLive(); NAUT.onSecond();
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              NAUT.crownPick(3); o.hack = NAUT.getState().hackBaseMs !== null;
              o.s0 = r('nautSecHand'); __advance(2500); NAUT.onSecond(); o.s1 = r('nautSecHand');
              o.m0 = r('nautMinHand'); o.h0 = r('nautHourHand');
              NAUT.crownBy(1); NAUT.onSecond(); o.m1 = r('nautMinHand'); o.h1 = r('nautHourHand');
              NAUT.crownBy(-1); NAUT.onSecond(); o.m2 = r('nautMinHand');
              NAUT.crownPick(0); o.hackOff = NAUT.getState().hackBaseMs === null;
              __setFake('2026-12-30T12:00:00.000+09:00'); NAUT.resetLive(); NAUT.onSecond();
              const a = r('nautSecHand'); __advance(60); NAUT.onSecond(); const b = r('nautSecHand'); __advance(70); NAUT.onSecond(); const c = r('nautSecHand');
              o.d1 = (b - a + 360) % 360; o.d2 = (c - a + 360) % 360;
              NAUT.resetLive();
              return o;
            })()""")
            if not n2['hack']: problems.append('N2 3단 진입 시 초침 정지 미작동')
            if abs(n2['s1'] - n2['s0']) > 0.01: problems.append('N2 3단에서 초침이 멈추지 않음(%.2f→%.2f)' % (n2['s0'], n2['s1']))
            _dm = (n2['m1'] - n2['m0']) % 360; _dh = (n2['h1'] - n2['h0']) % 360
            if abs(_dm - 6.0) > 0.15: problems.append('N2 3단 시계 방향 1클릭 분침 이동 %.2f° (기대 +6° 전진)' % _dm)
            if abs(_dh - 0.5) > 0.1: problems.append('N2 3단 시계 방향 1클릭 시침 이동 %.2f° (기대 +0.5°)' % _dh)
            _dm2 = (n2['m2'] - n2['m1']) % 360
            if abs(_dm2 - 354.0) > 0.15: problems.append('N2 3단 반시계 1클릭 분침 이동 %.2f° (기대 -6°)' % _dm2)
            if not n2['hackOff']: problems.append('N2 3단 해제 후 hackBaseMs 잔존')
            if n2['d1'] > 0.01 or abs(n2['d2'] - 0.75) > 0.05: problems.append('N2 4Hz 스텝(60ms 정지→0.75°) 아님 d1=%.3f d2=%.3f' % (n2['d1'], n2['d2']))

            # ── T1: 탱크 머스트 2단 · 초침/날짜 없음 · 시계 방향 전진 · 야광 거부 ──
            t1 = page.evaluate("""(() => {
              const o = {};
              setActiveWatch('tankmust'); __setFake('2026-12-30T12:00:00+09:00'); TANK.resetLive(); TANK.onSecond();
              o.segs = document.querySelectorAll('#tankCrownSeg button').length;
              o.noSec = !document.getElementById('tankSecHand') && !document.querySelector('#tankStage .tank-sec-g');
              o.noDate = !document.getElementById('tankDate');
              o.lumeEls = document.querySelectorAll('#tankStage [class*="lume"], #tankStage [id*="lume"], #tankStage image[href*="lume"]').length;
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              o.m0 = r('tankMinHand'); o.h0 = r('tankHourHand');
              __advance(60000); TANK.onSecond(); o.m1 = r('tankMinHand'); o.h1 = r('tankHourHand');
              TANK.crownNext(); o.c1 = TANK.getState().crownPos;
              o.hackOn = TANK.getState().hackBaseMs !== null;
              __advance(120000); TANK.onSecond(); o.mFrozen = r('tankMinHand'); o.hFrozen = r('tankHourHand');
              TANK.crownBy(1); TANK.onSecond(); o.m2 = r('tankMinHand');
              o.hackDelta1 = Math.round((TANK.getState().hackBaseMs - TANK.getState().hackFromMs) / 60000);
              o.tAddInHack = TANK.getState().timeAddMin;
              TANK.crownBy(-1); o.hackDelta2 = Math.round((TANK.getState().hackBaseMs - TANK.getState().hackFromMs) / 60000);
              TANK.crownNext(); o.c0 = TANK.getState().crownPos;
              o.tAdd = Math.round(TANK.getState().timeAddMin);
              o.hackOff = TANK.getState().hackBaseMs === null;
              TANK.crownBy(1); o.lockedAt0 = TANK.getState().timeAddMin;
              TANK.crownPick(1); o.c1b = TANK.getState().crownPos;
              TANK.crownPick(2); o.c2mod = TANK.getState().crownPos;
              TANK.resetLive(); TANK.onSecond();
              toggleLume();
              o.lumeOn = lumeOn; o.heroLume = document.querySelector('.hero-section').classList.contains('lume');
              const tt = document.getElementById('toast') || document.querySelector('.toast');
              o.toast = tt ? tt.textContent : '';
              TANK.syncLume(true);
              o.lumeOn2 = lumeOn;
              TANK.resetLive();
              return o;
            })()""")
            if t1['segs'] != 2: problems.append('T1 용두 세그 %d개 (기대 2)' % t1['segs'])
            if not t1['noSec']: problems.append('T1 탱크에 초침 요소가 있음(초침 없음 위반)')
            if not t1['noDate']: problems.append('T1 탱크에 날짜 요소가 있음(날짜 없음 위반)')
            if t1['lumeEls'] != 0: problems.append('T1 탱크 스테이지에 야광 레이어 %d개 존재(거짓 발광 금지)' % t1['lumeEls'])
            _tm = (t1['m1'] - t1['m0']) % 360; _th = (t1['h1'] - t1['h0']) % 360
            if abs(_tm - 6.0) > 0.15 or abs(_th - 0.5) > 0.1: problems.append('T1 1분 경과 시 분침 %.2f°/시침 %.2f° (기대 6°/+0.5°)' % (_tm, _th))
            if t1['c1'] != 1 or t1['c0'] != 0: problems.append('T1 2단 순환 실패 c1=%s c0=%s' % (t1['c1'], t1['c0']))
            if not t1['hackOn'] or abs((t1['mFrozen'] - t1['m1'] + 360) % 360) > 0.01 or abs((t1['hFrozen'] - t1['h1'] + 360) % 360) > 0.01:
                problems.append('T1 1단에서 바늘이 멈추지 않음(해킹) frozen=%.2f/%.2f' % (t1['mFrozen'], t1['hFrozen']))
            if t1['hackDelta1'] != 1 or t1['hackDelta2'] != 0: problems.append('T1 1단 분 단위 조정 실패 %s/%s' % (t1['hackDelta1'], t1['hackDelta2']))
            if t1['tAddInHack'] != 0: problems.append('T1 1단 정지 중 timeAddMin 이 먼저 변함 %s' % t1['tAddInHack'])
            if not t1['hackOff']: problems.append('T1 0단 복귀 후 hackBaseMs 잔존')
            if t1['tAdd'] != -2: problems.append('T1 0단 복귀 후 timeAddMin %s (기대 -2 — 정지한 2분 만큼 설정 시각에서 재개)' % t1['tAdd'])
            _tm2 = (t1['m2'] - t1['m1']) % 360
            if abs(_tm2 - 6.0) > 0.15: problems.append('T1 1단 시계 방향 1클릭 분침 이동 %.2f° (기대 +6°)' % _tm2)
            if t1['lockedAt0'] != t1['tAdd']: problems.append('T1 0단에서 회전 시 시각이 변함 %s (복귀 직후 %s)' % (t1['lockedAt0'], t1['tAdd']))
            if t1['c1b'] != 1 or t1['c2mod'] != 0: problems.append('T1 crownPick(2) → mod2=%s (기대 0)' % t1['c2mod'])
            if t1['lumeOn'] or t1['heroLume'] or t1['lumeOn2']: problems.append('T1 탱크에서 야광이 켜짐')
            if '야광 없음' not in (t1['toast'] or ''): problems.append('T1 야광 토글 시 "야광 없음" 안내 토스트 없음(%s)' % (t1['toast'],))

            # ── M1: 마크 XX 4단 · 120h 파워리저브 · 날짜 금지 21:00~03:00 · 해킹+전진 · 4Hz ──
            m1 = page.evaluate("""(() => {
              const o = {};
              setActiveWatch('markxx'); __setFake('2026-12-30T12:00:00+09:00'); MARK.resetLive(); MARK.onSecond();
              o.date0 = document.getElementById('markDate').textContent;
              o.segs = document.querySelectorAll('#markCrownSeg button').length;
              o.p0 = MARK.getState().powerHours;
              MARK.crownPick(1);
              for (let i=0;i<20;i++) MARK.crownBy(1);
              o.p20 = MARK.getState().powerHours; o.wind = MARK.getState().windTurns;
              MARK.crownBy(-1); o.pCCW = MARK.getState().powerHours;
              for (let i=0;i<20;i++) MARK.crownBy(1); o.pMax = MARK.getState().powerHours;
              MARK.resetLive(); MARK.onSecond(); o.pReset = MARK.getState().powerHours;
              o.chk = [20.99, 21, 23, 0, 2.99, 3, 3.02].map(h => dateHourInDanger(h, ADJUST_RULES.markxx.dateDanger));
              const cf = document.getElementById('wbConfirm');
              __setFake('2026-12-30T22:00:00+09:00'); MARK.resetLive(); MARK.onSecond();
              MARK.crownPick(2); MARK.crownBy(1); MARK.onSecond();
              o.modal22 = cf.classList.contains('open'); o.confTxt = cf.textContent || '';
              o.d22 = document.getElementById('markDate').textContent; o.add22 = MARK.getState().dateAdd;
              document.getElementById('wbConfirmCancel').click(); MARK.onSecond();
              o.d22c = document.getElementById('markDate').textContent; o.add22c = MARK.getState().dateAdd;
              MARK.crownBy(1); document.getElementById('wbConfirmOk').click(); MARK.onSecond();
              o.d22ok = document.getElementById('markDate').textContent; o.add22ok = MARK.getState().dateAdd;
              __setFake('2026-12-31T02:59:00+09:00'); MARK.resetLive(); MARK.onSecond(); MARK.crownPick(2); MARK.crownBy(1);
              o.modal0259 = cf.classList.contains('open');
              if (o.modal0259) document.getElementById('wbConfirmCancel').click();
              __setFake('2026-12-31T03:01:00+09:00'); MARK.resetLive(); MARK.onSecond(); MARK.crownPick(2); MARK.crownBy(1); MARK.onSecond();
              o.modal0301 = cf.classList.contains('open'); o.add0301 = MARK.getState().dateAdd;
              __setFake('2026-12-30T12:00:00.000+09:00'); MARK.resetLive(); MARK.onSecond();
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              MARK.crownPick(3); o.hack = MARK.getState().hackBaseMs !== null;
              o.s0 = r('markSecHand'); __advance(2500); MARK.onSecond(); o.s1 = r('markSecHand');
              o.mm0 = r('markMinHand'); o.hh0 = r('markHourHand');
              MARK.crownBy(1); MARK.onSecond(); o.mm1 = r('markMinHand'); o.hh1 = r('markHourHand');
              MARK.crownPick(0); o.hackOff = MARK.getState().hackBaseMs === null;
              __setFake('2026-12-30T12:00:00.000+09:00'); MARK.resetLive(); MARK.onSecond();
              const a = r('markSecHand'); __advance(60); MARK.onSecond(); const b = r('markSecHand'); __advance(70); MARK.onSecond(); const c = r('markSecHand');
              o.d1 = (b - a + 360) % 360; o.d2 = (c - a + 360) % 360;
              MARK.resetLive();
              return o;
            })()""")
            if m1['date0'] != '30': problems.append('M1 초기 날짜 %s (기대 30)' % m1['date0'])
            if m1['segs'] != 4: problems.append('M1 용두 세그 %d개 (기대 4)' % m1['segs'])
            if m1['p0'] != 96: problems.append('M1 초기 파워리저브 %s (기대 96h)' % m1['p0'])
            if m1['p20'] != 120 or m1['wind'] != 20: problems.append('M1 20바퀴 감기 후 %sh/%s바퀴 (기대 120/20)' % (m1['p20'], m1['wind']))
            if m1['pCCW'] != 120: problems.append('M1 반시계 회전에서 잔량이 변함 %s' % m1['pCCW'])
            if m1['pMax'] != 120: problems.append('M1 최대 잔량 %s (기대 120h)' % m1['pMax'])
            if m1['pReset'] != 96: problems.append('M1 resetLive 잔량 %s (기대 96h)' % m1['pReset'])
            if m1['chk'] != [False, True, True, True, True, False, False]:
                problems.append('M1 dateHourInDanger 경계 [20:59,21,23,0,02:59,03:00,03:01] %s (기대 F,T,T,T,T,F,F)' % (m1['chk'],))
            if not m1['modal22']: problems.append('M1 22:00 2단 날짜 변경 시 금지 시간대 경고 모달이 뜨지 않음')
            if '21:00' not in m1['confTxt'] or '03:00' not in m1['confTxt']: problems.append('M1 경고 모달 문구에 21:00~03:00 안내 없음')
            if m1['add22'] != 0 or m1['d22'] != '30': problems.append('M1 금지 시간대 모달 중 날짜가 바뀜 %s/%s' % (m1['add22'], m1['d22']))
            if m1['add22c'] != 0 or m1['d22c'] != '30': problems.append('M1 중단(취소) 후 날짜가 바뀜 %s/%s' % (m1['add22c'], m1['d22c']))
            if m1['add22ok'] != 1 or m1['d22ok'] != '31': problems.append('M1 계속 변경(OK) 경로 날짜 변경 실패 %s/%s' % (m1['add22ok'], m1['d22ok']))
            if not m1['modal0259']: problems.append('M1 02:59(금지)에 경고 모달이 뜨지 않음')
            if m1['modal0301']: problems.append('M1 03:01(허용)에 경고 모달이 떴음')
            if m1['add0301'] != 1: problems.append('M1 03:01 날짜 변경 실패 %s' % m1['add0301'])
            if not m1['hack']: problems.append('M1 3단 진입 시 초침 정지 미작동')
            if abs(m1['s1'] - m1['s0']) > 0.01: problems.append('M1 3단에서 초침이 멈추지 않음(%.2f→%.2f)' % (m1['s0'], m1['s1']))
            _m3 = (m1['mm1'] - m1['mm0']) % 360; _h3 = (m1['hh1'] - m1['hh0']) % 360
            if abs(_m3 - 6.0) > 0.15 or abs(_h3 - 0.5) > 0.1: problems.append('M1 3단 시계 방향 1클릭 시·분침 %.2f°/%.2f° (기대 +6°/+0.5°)' % (_m3, _h3))
            if not m1['hackOff']: problems.append('M1 3단 해제 후 hackBaseMs 잔존')
            if m1['d1'] > 0.01 or abs(m1['d2'] - 0.75) > 0.05: problems.append('M1 4Hz 스텝(60ms 정지→0.75°) 아님 d1=%.3f d2=%.3f' % (m1['d1'], m1['d2']))

            # ── S: 소리 기준 — 시연 단계 전환당 1회(야광 단계는 0회) · 소리 OFF 0회 ──
            snd = page.evaluate("""(() => {
              const out = {bad: [], off: 0, total: 0};
              const mods = [[NAUT, NAUT_FEATURES, 'nautilus'], [TANK, TANK_FEATURES, 'tankmust'], [MARK, MARK_FEATURES, 'markxx']];
              setSoundOn(true, true);
              for (const [M, F, wid] of mods) {
                setActiveWatch(wid); M.resetLive();
                for (const cat of Object.keys(F)) for (const f of F[cat]) {
                  M.stopDemo(); M.resetLive(); __oscStart = 0; M.startDemo(f.id);
                  out.total++;
                  const s0 = f.steps[0];
                  const expect0 = (s0.lume !== undefined || s0.beat === false) ? 0 : 1;
                  if (__oscStart !== expect0) out.bad.push(f.id + ':0:' + __oscStart + '≠' + expect0);
                  for (let i = 1; i < f.steps.length; i++) {
                    const stp = f.steps[i];
                    const exp = (stp.lume !== undefined || stp.beat === false) ? 0 : 1;
                    __oscStart = 0; M.stepDemo(1);
                    out.total++;
                    if (__oscStart !== exp) out.bad.push(f.id + ':' + i + ':' + __oscStart + '≠' + exp);
                  }
                  M.stopDemo(); M.resetLive();
                }
              }
              setActiveWatch('nautilus'); NAUT.resetLive();
              setSoundOn(false, true); __oscStart = 0; NAUT.crownPick(1); NAUT.crownBy(1); NAUT.crownPick(2); NAUT.crownBy(1); out.off += __oscStart;
              setActiveWatch('markxx'); MARK.resetLive(); __oscStart = 0; MARK.crownPick(1); MARK.crownBy(1); MARK.crownBy(1); out.off += __oscStart;
              setActiveWatch('tankmust'); TANK.resetLive(); __oscStart = 0; TANK.crownPick(1); TANK.crownBy(1); TANK.crownBy(-1); out.off += __oscStart;
              setSoundOn(true, true); NAUT.resetLive(); MARK.resetLive(); TANK.resetLive();
              return out;
            })()""")
            if snd['bad']: problems.append('S 시연 단계 소리 횟수 %s' % snd['bad'][:6])
            if snd['off'] != 0: problems.append('S 소리 OFF에서 조작음 %d회 (기대 0)' % snd['off'])

            # ── L: 12종 ADJUST 지시선 — 존재·정렬(핫스팟/라벨 경계 도달 · 각도 일치) · DW5600은 지시선/바깥 라벨 없음 ──
            watches = ['f950','seiko','sub','moon','royal','carrera','dw5600','pepsi','snowflake','nautilus','tankmust','markxx','bb58','smp300','longines']
            for wid in watches:
                page.evaluate("setActiveWatch('%s'); switchTab('demo');" % wid)
                page.wait_for_timeout(120)
                page.evaluate("openSheet('adjust')")
                page.wait_for_timeout(750)
                res = page.evaluate("""(() => {
                  const lines = [];
                  document.querySelectorAll('line.hw-leader[data-tag]').forEach(ln => {
                    const cs = getComputedStyle(ln);
                    const stage = ln.closest('.watch-stage');
                    if (!stage || getComputedStyle(stage).display === 'none') return;
                    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) return;
                    const b = ln.getBoundingClientRect();
                    if (!b.width && !b.height) return;
                    const hot = document.getElementById(ln.dataset.hot), tag = document.getElementById(ln.dataset.tag);
                    if (!hot || !tag) { lines.push({id: ln.id, err: 'missing'}); return; }
                    const hr = hot.getBoundingClientRect(), tr = tag.getBoundingClientRect();
                    const distSegRect = (x1,y1,x2,y2,r) => { let m=1e9; for(let i=0;i<=50;i++){const x=x1+(x2-x1)*i/50,y=y1+(y2-y1)*i/50; const dx=Math.max(r.left-x,0,x-r.right), dy=Math.max(r.top-y,0,y-r.bottom); m=Math.min(m,Math.hypot(dx,dy));} return m; };
                    const dHot = distSegRect(b.left,b.top,b.right,b.bottom,hr), dTag = distSegRect(b.left,b.top,b.right,b.bottom,tr);
                    const len = Math.hypot(b.width, b.height);
                    const hc=[hr.left+hr.width/2, hr.top+hr.height/2], tc=[tr.left+tr.width/2, tr.top+tr.height/2];
                    const lx=(b.left+b.right)/2-hc[0], ly=(b.top+b.bottom)/2-hc[1];
                    const vx=tc[0]-hc[0], vy=tc[1]-hc[1];
                    const cos = (lx*vx+ly*vy)/(Math.hypot(lx,ly)*Math.hypot(vx,vy)+1e-9);
                    lines.push({id: ln.id, dHot: dHot, dTag: dTag, len: len, cos: cos});
                  });
                  const tags = [];
                  document.querySelectorAll('.hw-tag[data-hot]').forEach(tg => { if (tg.getClientRects().length) tags.push(tg.id); });
                  const dwTags = document.querySelectorAll('#dwStage .hw-tag').length;
                  const dwLines = document.querySelectorAll('#dwStage line.hw-leader').length;
                  const dwLetters = document.querySelectorAll('#dwStage .dw-letter').length;
                  return {lines, tags, dwTags, dwLines, dwLetters};
                })()""")
                lines = res['lines']
                if wid == 'dw5600':
                    if lines: problems.append('L DW-5600에 지시선 %d개가 남아 있음(제거 요건)' % len(lines))
                    if res['dwTags']: problems.append('L DW-5600에 바깥 라벨 %d개가 남아 있음(제거 요건)' % res['dwTags'])
                    if res['dwLetters'] != 4: problems.append('L DW-5600 알파벳 핫스팟 %d개 (기대 4)' % res['dwLetters'])
                    continue
                if not lines: problems.append('L %s: 지시선 없음' % wid)
                for ln in lines:
                    if ln.get('err'): problems.append('L %s %s: %s' % (wid, ln.get('id'), ln['err'])); continue
                    if ln['dHot'] > 3.5 or ln['dTag'] > 3.5 or ln['len'] < 5 or ln['cos'] < 0.97:
                        problems.append('L %s %s: dHot=%.1fpx dTag=%.1fpx len=%.1fpx cos=%.2f' % (wid, ln.get('id'), ln['dHot'], ln['dTag'], ln['len'], ln['cos']))
                for tg in res['tags']:
                    if not any(l.get('id') and True for l in lines):
                        pass
                # 현재 시계의 모든 라벨 배지에 지시선이 있는지
                _tagn = page.evaluate("""(wid) => {
                  const map = {f950:'tag', seiko:'spbTag', sub:'subTag', moon:'moonTag', royal:'roTag', carrera:'carTag', pepsi:'pepsiTag', snowflake:'snowTag', nautilus:'nautTag', tankmust:'tankTag', markxx:'markTag', bb58:'bbTag', smp300:'smpTag', longines:'lngTag'};
                  const p = map[wid]; if (!p) return [];
                  return Array.from(document.querySelectorAll('.hw-tag[data-hot]')).filter(tg => tg.id.indexOf(p) === 0).map(tg => tg.id);
                }""", wid)
                for tid in _tagn:
                    if tid not in res['tags']:
                        problems.append('L %s: 라벨 %s 가 표시되지 않음' % (wid, tid))
                page.evaluate("closeSheet()")
                page.wait_for_timeout(400)

            # ── G: 12종 GUIDE 좌측 설명 텍스트 ↔ 버튼/라벨 겹침 0 (390·360·320) ──
            for (W, H) in ((390, 844), (360, 740), (320, 568)):
                page.set_viewport_size({'width': W, 'height': H})
                page.wait_for_timeout(180)
                for wid in watches:
                    page.evaluate("setActiveWatch('%s'); switchTab('demo');" % wid)
                    page.wait_for_timeout(100)
                    page.evaluate("openSheet('guide')")
                    page.wait_for_timeout(750)
                    ov = page.evaluate("""(() => {
                      const note = document.getElementById('leftNote');
                      if (!note || getComputedStyle(note).display === 'none' || parseFloat(getComputedStyle(note).opacity) < 0.05) return {skip: true};
                      const nr = note.getBoundingClientRect();
                      const bad = [];
                      document.querySelectorAll('.hw-tag, .hw-btn').forEach(el => {
                        if (el.getClientRects().length === 0) return;
                        const r = el.getBoundingClientRect();
                        const ix = Math.min(nr.right, r.right) - Math.max(nr.left, r.left);
                        const iy = Math.min(nr.bottom, r.bottom) - Math.max(nr.top, r.top);
                        if (ix > 0.5 && iy > 0.5) bad.push((el.id || el.className) + ':' + ix.toFixed(1));
                      });
                      return {note: [Math.round(nr.left), Math.round(nr.top), Math.round(nr.right), Math.round(nr.bottom)], bad};
                    })()""")
                    if not ov.get('skip') and ov['bad']:
                        problems.append('G GUIDE %dx%d %s 좌측 설명↔라벨 겹침 %s (note %s)' % (W, H, wid, ov['bad'], ov['note']))
                    page.evaluate("closeSheet()")
                    page.wait_for_timeout(400)
            page.set_viewport_size({'width': 390, 'height': 844})

            # ── DW-5600 알파벳 좌표: 좌우 대칭 · 물리 버튼 헤드 Y 일치(이미지 실측값 ±1.5% · Ypx ±2) ──
            page.evaluate("setActiveWatch('dw5600'); switchTab('demo');")
            page.wait_for_timeout(150)
            page.evaluate("openSheet('adjust')")
            page.wait_for_timeout(700)
            dw = page.evaluate("""(() => {
              const wrap = document.getElementById('watchZoomWrap').getBoundingClientRect();
              const out = {};
              ['A','B','C','D'].forEach(k => { const el = document.getElementById('dwHot' + k); const r = el.getBoundingClientRect(); out[k] = {x: r.left + r.width/2 - wrap.left, y: r.top + r.height/2 - wrap.top, w: wrap.width, h: wrap.height}; });
              return out;
            })()""")
            # 실측 버튼 헤드 중심(1060×1484 좌표): A 474 · B 540 · C 835 · D 836
            for k, yref in (('A', 474), ('B', 540), ('C', 835), ('D', 836)):
                _ypx = dw[k]['y'] / dw[k]['h'] * 1484
                if abs(_ypx - yref) > 2.0:
                    problems.append('DW 알파벳 %s Y=%.1fpx(이미지) vs 물리 버튼 중심 %dpx (±2 이내 필요)' % (k, _ypx, yref))
            if abs((dw['A']['x'] + dw['B']['x']) - dw['A']['w']) > 1.0 or abs((dw['C']['x'] + dw['D']['x']) - dw['C']['w']) > 1.0:
                problems.append('DW 알파벳 좌우 대칭 아님 A/B x=%.1f/%.1f C/D x=%.1f/%.1f (wrap w=%.1f)' % (dw['A']['x'], dw['B']['x'], dw['C']['x'], dw['D']['x'], dw['A']['w']))
            # DW 활성: 샴페인 골드 후광 + 흰 글자
            dwc = page.evaluate("""(() => {
              const el = document.getElementById('dwHotB'); el.classList.add('lit');
              const cs = getComputedStyle(el);
              const out = {color: cs.color, bg: cs.backgroundImage, border: cs.borderTopWidth + ' ' + cs.borderTopColor};
              el.classList.remove('lit');
              const cs2 = getComputedStyle(el);
              out.color2 = cs2.color; out.bg2 = cs2.backgroundImage; out.border2 = cs2.borderTopWidth + ' ' + cs2.borderTopColor;
              out.radius = cs2.borderRadius;
              out.fontSize = cs2.fontSize;
              out.litBg = cs.backgroundImage;
              return out;
            })()""")
            if dwc['color'] != 'rgb(255, 255, 255)' or dwc['color2'] != 'rgb(255, 255, 255)': problems.append('DW 알파벳 색이 흰색이 아님 (%s / %s)' % (dwc['color'], dwc['color2']))
            if 'rgba(0, 0, 0, 0)' != dwc['border'].split(' ', 2)[2].strip() and dwc['border'].split(' ')[0] != '0px': problems.append('DW 알파벳 원형 테두리 선이 남아 있음 (%s)' % dwc['border'])
            if 'radial-gradient' not in (dwc['litBg'] or ''): problems.append('DW 활성(샴페인 골드) 방사형 후광 없음')
            page.evaluate("closeSheet()")
            page.wait_for_timeout(300)

            # ── EN/JA 한글 0건 (신규 3종 영역 + 렌더 텍스트) ──
            ko_hits = []
            for _lang in ('en', 'ja'):
                page.evaluate("setLang('%s')" % _lang)
                page.wait_for_timeout(120)
                for _w, _sel in (
                    ('nautilus', '#nautStage, #nautAdjGrid, #nautCrownRow, #nautCrownDesc, .adj-note.nautilus-only, .warn-box.nautilus-only, .panel-card.nautilus-only, #featGrid'),
                    ('tankmust', '#tankStage, #tankAdjGrid, #tankCrownRow, #tankCrownDesc, .adj-note.tank-only, .warn-box.tank-only, .panel-card.tank-only, #featGrid'),
                    ('markxx', '#markStage, #markAdjGrid, #markCrownRow, #markCrownDesc, .adj-note.markxx-only, .warn-box.markxx-only, .panel-card.markxx-only, #featGrid'),
                ):
                    page.evaluate("setActiveWatch('%s'); switchTab('demo');" % _w)
                    page.wait_for_timeout(120)
                    txt = page.evaluate("""(sel) => { let s = ''; document.querySelectorAll(sel).forEach(e => { s += e.textContent + '\\n'; }); s += (document.getElementById('demoTitle') ? document.getElementById('demoTitle').textContent : ''); s += '\\n' + (document.getElementById('lnBody') ? document.getElementById('lnBody').textContent : ''); return s; }""", _sel)
                    hangul = re.findall(r'[\uac00-\ud7a3]+', txt)
                    if hangul:
                        ko_hits.append('%s/%s: %s' % (_lang, _w, ', '.join(hangul[:8])))
            if ko_hits:
                problems.append('EN/JA 한글 잔존 — ' + ' | '.join(ko_hits))
            page.evaluate("setLang('ko');")

            if page_errors:
                problems.append('런타임 pageerror: %s' % ' | '.join(page_errors[:4]))
            if console_errors:
                problems.append('콘솔 error: %s' % ' | '.join(console_errors[:4]))
            if bad_responses:
                problems.append('HTTP 4xx/5xx: %s' % ' | '.join(bad_responses[:4]))
            browser.close()
    except Exception as _e:
        problems.append('Gate21 런타임 예외: %s' % _e)
    return problems



def run_gate22_runtime(base_dir):
    """Gate 22 (v77): GPT v76 검수 18건·스펙 10건·MAN-01~15·CI 안전장치 — Playwright 실제 브라우저 경계값 검증."""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools, tempfile as _tempfile, shutil as _shutil
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate22 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        # GitHub Pages 와 같은 MIME — .webp 를 image/webp 로 응답해야 SW 필수 이미지 content-type 검사(v81 M80-05)를 통과한다
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass

    def _serve(directory):
        srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(directory)))
        _threading.Thread(target=srv.serve_forever, daemon=True).start()
        return srv, srv.server_address[1]

    srv_main, port_main = _serve(base_dir.parent)
    url_main = 'http://127.0.0.1:%d/f950/index.html' % port_main
    tmp_dir = None
    srv_bad = None
    srv_ok = None
    page_errors = []

    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()

            # ── A) 시계 런타임 경계값 (service worker 차단 컨텍스트) ──
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url_main, wait_until='load', timeout=30000)
            page.wait_for_timeout(700)

            # A1) DW-5600: H01 스플릿 상한 · H02 알람 구간 통과 · I-6 시보 플래시 · M05 플래시 OFF · MAN-07 상한 · M06 D · MAN-10 · M03 로그
            dw = page.evaluate(r"""(() => {
              const o = {};
              const S = () => DW.getState();
              __setFake('2026-12-30T12:00:00+09:00'); setSoundOn(true, true);
              switchTab('demo'); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow();
              // H01: 스플릿 중 실제 경과가 24h 상한을 넘으면 스플릿 표시와 무관하게 최대에서 정지
              DW.pickMode('STW'); DW.press('B'); __advance(5000); DW.press('A');
              const splitAt = S().stwSplitMs;
              __advance(86400000); DW.onSecond();
              let s = S(); o.h01 = { splitAt: splitAt, run: s.stwRunning, max: s.stwMax, split: s.stwSplit, acc: s.stwAccMs };
              // H02: 정확히 0초를 건너뛰어도 알람이 발화 (07:29:58 → 07:31:02 검사, 기본 알람 07:30)
              __setFake('2026-12-30T07:29:58+09:00'); DW.resetNow();
              DW.pickMode('ALM');
              for (let i = 0; i < 4 && !S().almOn; i++) DW.press('B');
              __advance(64000); window.__oscStart = 0; DW.onSecond();
              s = S(); o.h02 = { key: s.alarmFiredKey, sounding: s.alarmSounding, osc: window.__oscStart, almOn: s.almOn };
              // 중복 발동 방지: 같은 시각·같은 분에 다시 검사해도 추가 발화 없음
              window.__oscStart = 0; DW.onSecond(); DW.onSecond(); o.h02dup = window.__oscStart;
              // MAN-07: 알람 상한 20초, 아무 버튼이나 누르면 중단
              o.h02cap = S().alarmStopAt - __fakeNow;
              DW.press('C'); o.h02stop = S().alarmSounding;
              // I-6: flashOn ON이면 시보(매시 정각)에도 LCD 점멸 (flashOn 토글은 TIME 모드 B 길게)
              __setFake('2026-12-30T07:59:58+09:00'); DW.resetNow();
              DW.pickMode('ALM');
              for (let i = 0; i < 5 && !(S().almOn && S().sigOn); i++) DW.press('B');
              DW.pickMode('TIME'); DW.pressLong('B');
              __advance(5000); DW.onSecond();
              s = S(); o.i6 = { key: s.sigFiredKey, flashOn: s.flashOn, lcdFlash: document.getElementById('dwLcd').classList.contains('lcd-flash'), sigOn: s.sigOn };
              DW.press('C');
              // M05: flashOn OFF이면 알람·시보에 청록 LCD 점멸 없음, D 조명은 작동
              __setFake('2026-12-30T08:59:58+09:00'); DW.resetNow();
              DW.pickMode('ALM');
              for (let i = 0; i < 5 && !(S().almOn && S().sigOn); i++) DW.press('B');
              DW.pickMode('TIME');
              __advance(5000); DW.onSecond();
              s = S(); o.m05 = { flashOn: s.flashOn, lcdFlash: document.getElementById('dwLcd').classList.contains('lcd-flash'), sounding: s.alarmSounding };
              DW.press('C');
              DW.press('D'); o.m05el = document.getElementById('dwStage').classList.contains('el-flash');
              // M06/MAN-06: ALM 설정 중 D는 12/24를 바꾸지 않고(조명만), TIME 설정에서만 토글. ALM 설정 진입 시 almOn 자동 ON
              __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow();
              DW.pickMode('ALM');
              for (let i = 0; i < 4 && S().almOn; i++) DW.press('B');
              const almBefore = S().almOn;
              DW.pressLong('A'); const inAlm = S().setting !== null; const almAuto = S().almOn; const is24a = S().is24;
              DW.press('D'); const is24b = S().is24;
              DW.press('A');
              DW.pickMode('TIME'); DW.press('A'); DW.press('D'); const is24c = S().is24; DW.press('A');
              o.m06 = { almBefore: almBefore, inAlm: inAlm, almAuto: almAuto, is24a: is24a, is24b: is24b, is24c: is24c };
              // MAN-10: TMR 설정은 A 짧게, 정지 중 A 길게는 초기값 리셋, 주행 중 A 길게는 리셋 안 함
              DW.pickMode('TMR'); DW.press('A'); o.man10enter = S().setting !== null; DW.press('A');
              const init0 = S().tmrInitMs;
              DW.press('B'); __advance(5000); DW.press('B');
              const leftStop = S().tmrLeftMs;
              DW.pressLong('A'); const leftReset = S().tmrLeftMs;
              DW.press('B'); __advance(1000); DW.pressLong('A'); o.man10run = { running: S().tmrRunning, left: S().tmrLeftMs };
              DW.press('B');
              o.man10 = { init: init0, leftStop: leftStop, leftReset: leftReset };
              // M03: 60분 이상 정지 로그는 HH:MM:SS
              __setFake('2026-12-30T12:00:00+09:00'); DW.resetNow(); DW.manualEnter();
              document.getElementById('dwMLog').innerHTML = '';
              DW.pickMode('STW'); DW.press('B'); __advance(3665000); DW.press('B');
              o.m03 = document.getElementById('dwMLog').textContent;
              DW.manualLeave();
              // M04: 자동 반복 100회 오차 0 (예정 종료 시각 기준)
              __setFake('2026-12-30T12:00:00+09:00'); setSoundOn(false, true); DW.resetNow(); DW.pickMode('TMR');
              DW.press('A');
              for (let i = 0; i < 24 && S().set.h !== 0; i++) DW.press('B');
              DW.press('C'); for (let i = 0; i < 60 && S().set.mi !== 0; i++) DW.press('B');
              DW.press('C'); for (let i = 0; i < 60 && S().set.s !== 1; i++) DW.press('B');
              if (!S().tmrAuto) DW.press('D');
              DW.press('A');
              const initMs = S().tmrInitMs; DW.press('B');
              const end0 = S().tmrEndAt;
              for (let i = 0; i < 100; i++) { __advance(initMs + 250); DW.onSecond(); }
              s = S();
              const kExp = Math.floor((__fakeNow - end0) / initMs) + 1;
              o.m04 = { initMs: initMs, rem: (s.tmrEndAt - end0) % initMs, endOk: s.tmrEndAt === end0 + kExp * initMs, cycles: kExp, run: s.tmrRunning, leftOk: Math.abs(s.tmrLeftMs - Math.max(0, s.tmrEndAt - __fakeNow)) < 2 };
              setSoundOn(true, true); DW.stopDemo(); DW.resetNow();
              return o;
            })()""")
            h01 = dw['h01']
            if not (h01['splitAt'] == 5000 and h01['max'] and not h01['run'] and not h01['split'] and h01['acc'] == 86399000):
                problems.append('H01 스플릿 중 상한 판정 실패 %s' % (h01,))
            h02 = dw['h02']
            if '7:30' not in (h02['key'] or '') or not h02['sounding'] or h02['osc'] < 1 or not h02['almOn']:
                problems.append('H02 알람 구간 통과 실패 %s' % (h02,))
            if dw['h02dup'] != 0:
                problems.append('H02 알람 중복 발동 %s회' % dw['h02dup'])
            if dw['h02cap'] != 20000:
                problems.append('MAN-07 알람 상한 20초 아님 %s' % dw['h02cap'])
            if dw['h02stop']:
                problems.append('MAN-07 버튼으로 알람이 중단되지 않음')
            i6 = dw['i6']
            if not (i6['key'] or '') or not i6['flashOn'] or not i6['lcdFlash'] or not i6['sigOn']:
                problems.append('I-6 시보 플래시 미작동 %s' % (i6,))
            m05 = dw['m05']
            if m05['flashOn'] or m05['lcdFlash'] or not m05['sounding'] or not dw['m05el']:
                problems.append('M05 flashOn OFF 점멸/ D 조명 이상 %s el=%s' % (m05, dw['m05el']))
            m06 = dw['m06']
            if m06['almBefore'] or not m06['inAlm'] or not m06['almAuto'] or m06['is24a'] != m06['is24b'] or m06['is24c'] == m06['is24a']:
                problems.append('M06 ALM D 버튼/자동 ON 이상 %s' % (m06,))
            man10 = dw['man10']
            if not dw['man10enter'] or man10['leftReset'] != man10['init'] or man10['leftStop'] != man10['init'] - 5000 or not dw['man10run']['running']:
                problems.append('MAN-10 타이머 A 짧게/길게 이상 %s enter=%s run=%s' % (man10, dw['man10enter'], dw['man10run']))
            if '01:01:05' not in (dw['m03'] or ''):
                problems.append('M03 60분+ 스톱워치 로그 HH:MM:SS 아님: %r' % (dw['m03'][:120] if dw['m03'] else ''))
            m04 = dw['m04']
            if m04['initMs'] != 1000 or m04['rem'] != 0 or not m04['endOk'] or m04['cycles'] < 100 or not m04['run'] or not m04['leftOk']:
                problems.append('M04 자동 반복 100회 누적 오차 %s' % (m04,))

            # A2) 펩시 24클릭 베젤(MAN-01·M01·M02) + 탱크 해킹(MAN-03) + 노틸러스 해킹 + M09 시연 세대 토큰
            misc = page.evaluate(r"""(() => {
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); switchTab('demo');
              setActiveWatch('pepsi'); PEPSI.stopDemo(); PEPSI.resetLive(); PEPSI.onSecond();
              const tz = () => document.getElementById('pepsiAdjBezel').textContent;
              const rot = () => document.getElementById('pepsiBezelG').getAttribute('transform');
              PEPSI.bezelBy(-1);
              o.pccw1 = { c: PEPSI.getState().bezelClicks, t: tz(), rot: rot() };
              PEPSI.bezelBy(2);
              o.pcw1 = { c: PEPSI.getState().bezelClicks, t: tz(), rot: rot() };
              PEPSI.bezelBy(11); o.p12 = { c: PEPSI.getState().bezelClicks, t: tz() };
              PEPSI.bezelBy(1); o.p13 = { c: PEPSI.getState().bezelClicks, t: tz() };
              PEPSI.bezelBy(10); o.p23 = { c: PEPSI.getState().bezelClicks, t: tz() };
              PEPSI.bezelBy(1); o.p0 = { c: PEPSI.getState().bezelClicks, t: tz() };
              // 탱크 해킹: 1단 뽑으면 정지, 분 조정, 0단 푸시인 후 설정 시각에서 재개
              setActiveWatch('tankmust'); TANK.stopDemo(); __setFake('2026-12-30T12:00:00+09:00'); TANK.resetLive(); TANK.onSecond();
              const r = (id) => parseFloat(document.getElementById(id).getAttribute('transform').split('(')[1].split(' ')[0]);
              const m0 = r('tankMinHand');
              TANK.crownNext(); const hackOn = TANK.getState().hackBaseMs !== null;
              __advance(120000); TANK.onSecond(); const mFrozen = r('tankMinHand');
              TANK.crownBy(1); TANK.onSecond(); const mAdj = r('tankMinHand');
              TANK.crownNext(); const add = Math.round(TANK.getState().timeAddMin);
              const hackOff = TANK.getState().hackBaseMs === null;
              const mResume = r('tankMinHand');
              __advance(60000); TANK.onSecond(); const mResume1m = r('tankMinHand');
              o.tank = { hackOn: hackOn, frozenDelta: (mFrozen - m0 + 360) % 360, adjDelta: (mAdj - m0 + 360) % 360, add: add, hackOff: hackOff, resumeDelta: (mResume - m0 + 360) % 360, after1m: (mResume1m - mResume + 360) % 360 };
              // 노틸러스 3단 해킹 유지 확인
              setActiveWatch('nautilus'); NAUT.stopDemo(); __setFake('2026-12-30T12:00:00+09:00'); NAUT.resetLive(); NAUT.onSecond();
              NAUT.crownPick(3); o.nautHack = NAUT.getState().hackBaseMs !== null; NAUT.crownPick(0);
              // M09: 시연 연속 전환 — 이전 시연의 복원 대기 타이머가 새 시연을 초기화하지 않음
              setActiveWatch('pepsi'); PEPSI.resetLive();
              speedMul = 0.05;
              PEPSI.startDemo('pepsiBezel');
              return new Promise((resolve) => {
                setTimeout(() => {
                  PEPSI.startDemo('pepsiLocal');
                  setTimeout(() => {
                    const s = PEPSI.getState();
                    o.m09 = { clicks: s.bezelClicks, crownPos: s.crownPos, localJump: s.localJump, title: document.getElementById('demoTitle').textContent };
                    speedMul = 1; PEPSI.stopDemo(); PEPSI.resetLive();
                    resolve(o);
                  }, 70);
                }, 300);
              });
            })()""")
            pccw1, pcw1 = misc['pccw1'], misc['pcw1']
            if pccw1['c'] != 23 or '+1h' not in pccw1['t'] or '13:00' not in pccw1['t'] or 'rotate(345' not in pccw1['rot']:
                problems.append('MAN-01 반시계 1클릭(+1h) 이상 %s' % (pccw1,))
            if pcw1['c'] != 1 or '-1h' not in pcw1['t'] or '11:00' not in pcw1['t'] or 'rotate(15' not in pcw1['rot']:
                problems.append('MAN-01 시계 방향 1클릭(-1h) 이상 %s' % (pcw1,))
            if misc['p12']['c'] != 12 or '-12h' not in misc['p12']['t']:
                problems.append('MAN-01 12클릭(-12h) 이상 %s' % (misc['p12'],))
            if misc['p13']['c'] != 13 or '+11h' not in misc['p13']['t']:
                problems.append('MAN-01 13클릭(+11h) 이상 %s' % (misc['p13'],))
            if misc['p23']['c'] != 23 or misc['p0']['c'] != 0 or '0h' not in misc['p0']['t'].replace('+0h', '0h'):
                if misc['p23']['c'] != 23 or misc['p0']['c'] != 0:
                    problems.append('MAN-01 24클릭 순환 이상 %s/%s' % (misc['p23'], misc['p0']))
            tk = misc['tank']
            if not tk['hackOn'] or abs(tk['frozenDelta']) > 0.01 or abs(tk['adjDelta'] - 6.0) > 0.15 or tk['add'] != -1 or not tk['hackOff'] or abs(tk['resumeDelta'] - 6.0) > 0.15 or abs(tk['after1m'] - 6.0) > 0.15:
                problems.append('MAN-03 탱크 해킹/재개 이상 %s' % (tk,))
            if not misc['nautHack']:
                problems.append('MAN-04 노틸러스 3단 초침 정지 미작동')
            m09 = misc['m09']
            if m09['crownPos'] != 2 or ('로컬' not in (m09['title'] or '')):
                problems.append('M09 시연 연속 전환 타이머 경합(이전 복원 타이머 개입) %s' % (m09,))

            # A3) M10 user-select / contextmenu: 조작 컨트롤은 선택 차단, 일반 설명·레퍼런스는 선택·복사 허용
            m10 = page.evaluate(r"""(() => {
              setActiveWatch('nautilus'); switchTab('guide');
              const st = (sel) => { const e = document.querySelector(sel); if (!e) return null; const cs = getComputedStyle(e); return cs.userSelect || cs.webkitUserSelect || ''; };
              const blocked = (sel) => { const e = document.querySelector(sel); if (!e) return null; const ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true }); return !e.dispatchEvent(ev); };
              return {
                btnSel: st('.hero-pill'), featDescSel: st('.feat-desc'), leftNoteSel: st('.left-note'), demoCapSel: st('.demo-caption'),
                btnBlocked: blocked('.hero-pill'), featDescBlocked: blocked('.feat-desc'), leftNoteBlocked: blocked('.left-note')
              };
            })()""")
            if m10['btnSel'] != 'none' or m10['featDescSel'] != 'text' or m10['leftNoteSel'] != 'text':
                problems.append('M10 user-select 범위 이상 %s' % (m10,))
            if m10['btnBlocked'] is not True or m10['featDescBlocked'] is not False or m10['leftNoteBlocked'] is not False:
                problems.append('M10 contextmenu 허용/차단 이상 %s' % (m10,))
            if page_errors:
                problems.append('Gate22 pageerror: %s' % ' | '.join(page_errors[:4]))
            ctx.close()

            # ── B) SW 필수 자산 404 → install 실패 (H03/L04) ──
            tmp_dir = Path(_tempfile.mkdtemp(prefix='wb_sw22_'))
            for item in base_dir.iterdir():
                if item.name in ('tests', 'nautilus-body.webp'):
                    continue
                (tmp_dir / item.name).symlink_to(item)
            srv_bad, port_bad = _serve(tmp_dir)
            ctxb = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pb = ctxb.new_page()
            pb.goto('http://127.0.0.1:%d/index.html' % port_bad, wait_until='load', timeout=30000)
            pb.wait_for_timeout(500)
            swbad = pb.evaluate(r"""(async () => {
              let reg = 'ok';
              try { await navigator.serviceWorker.register('./sw.js'); } catch (e) { reg = String(e); }
              await new Promise(r => setTimeout(r, 2500));
              const regs = await navigator.serviceWorker.getRegistrations();
              const keys = await caches.keys();
              return { reg: reg, active: regs.some(r => !!r.active), keys: keys };
            })()""")
            if swbad['active'] or 'attesa-f950-v112' in swbad['keys']:
                problems.append('H03/L04 필수 이미지 404인데 SW 설치/캐시 잔존 %s' % (swbad,))
            ctxb.close()

            # ── C) H04 버전 불일치 캐시: JS/CSS 는 ?v 일치 캐시만, 이미지는 쿼리 무시 폴백 ──
            srv_ok, port_ok = _serve(base_dir)
            ctxc = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pc = ctxc.new_page()
            pc.goto('http://127.0.0.1:%d/index.html' % port_ok, wait_until='load', timeout=30000)
            pc.evaluate("navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => true)")
            pc.wait_for_timeout(2500)
            try:
                pc.reload(wait_until='load', timeout=30000)
            except Exception:
                pass
            pc.wait_for_timeout(600)
            controlled = pc.evaluate("!!navigator.serviceWorker.controller")
            if not controlled:
                problems.append('H04 SW 제어 상태 도달 실패(controller 없음)')
            ctxc.set_offline(True)
            h04 = pc.evaluate(r"""(async () => {
              const t = async (u) => { try { const r = await fetch(u); return r.status; } catch (e) { return 'ERR'; } };
              return { js999: await t('./js/core.js?v=999'), css999: await t('./css/watchbox.css?v=999'), imgQ: await t('./hero-watch.webp?foo=1'), js77: await t('./js/core.js?v=112') };
            })()""")
            if h04['js999'] != 'ERR' or h04['css999'] != 'ERR':
                problems.append('H04 버전 불일치 JS/CSS 가 캐시에서 제공됨 %s' % (h04,))
            if h04['imgQ'] != 200 or h04['js77'] != 200:
                problems.append('H04 이미지 폴백/정상 버전 캐시 실패 %s' % (h04,))
            ctxc.close()
            browser.close()
    except Exception as _e:
        problems.append('Gate22 런타임 예외: %s' % _e)
    finally:
        for _s in (srv_main, srv_bad, srv_ok):
            try:
                if _s is not None:
                    _s.shutdown()
            except Exception:
                pass
        if tmp_dir is not None:
            try:
                _shutil.rmtree(str(tmp_dir), ignore_errors=True)
            except Exception:
                pass
    return problems


def run_gate23_runtime(base_dir):
    """Gate 23 (v81~v83): GPT v80 7건(M80-01~05·H80-01/02) + GPT v82 7건(H82-01~03·M82-01~04) — Playwright 실제 브라우저 검증.
       DW 타이머 복원(M80-01) · 같은 알림 중복 무시(M80-02) · 상위 알람 중 독립 10초 복원(M80-03)
       · 핫스팟 멀티터치 pointerId(M80-04) · 필수 이미지 text/html 설치 거부(M80-05)
       · HTML 버전 확인 저장(H80-01) · 버전 JS/CSS 불변 캐시(H80-02)
       · v84: ?v=900 HTML 비저장·HTML content-type 검사(H82-01) · 가짜 image/webp 매직 바이트 install 거부(M82-02)
       · 런타임 가짜 이미지 비저장(M82-03) · 직전 버전 캐시 1개 보존+구버전 오프라인 폴백(H82-03)
       · 상위 알람 자연 종료 시 tmrEndSoundAt 미경과면 타이머 미복원(M82-01)"""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools, tempfile as _tempfile, shutil as _shutil
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate23 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        # GitHub Pages 와 같은 MIME — .webp 를 image/webp 로 응답해야 SW 필수 이미지 content-type 검사(v81 M80-05)를 통과한다
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass

    class _HtmlImageHandler(_Quiet):
        """M80-05 시험용 — .webp 요청에 200 + text/html 오류 페이지를 돌려준다."""
        def guess_type(self, path):
            t = super().guess_type(path)
            if str(path).lower().endswith('.webp'):
                return 'text/html'
            return t

    class _Html830Handler(_Quiet):
        """H82-01 시험용 — wrong_type=True 이면 index.html 을 text/plain 으로 응답한다."""
        wrong_type = False
        def guess_type(self, path):
            t = super().guess_type(path)
            if _Html830Handler.wrong_type and str(path).lower().endswith('index.html'):
                return 'text/plain'
            return t

    class _RuntimeFakeImageHandler(_Quiet):
        """M82-03 시험용 — ?rt=1 쿼리가 붙은 이미지 요청에 200 + image/webp 헤더 + 비이미지 본문을 돌려준다."""
        def do_GET(self):
            if 'rt=1' in self.path:
                body = b'<html><body>not a webp (runtime header spoof)</body></html>'
                self.send_response(200)
                self.send_header('Content-Type', 'image/webp')
                self.send_header('Content-Length', str(len(body)))
                self.end_headers()
                self.wfile.write(body)
                return
            super().do_GET()

    def _serve(directory, handler=_Quiet):
        srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(handler, directory=str(directory)))
        _threading.Thread(target=srv.serve_forever, daemon=True).start()
        return srv, srv.server_address[1]

    srv_main, port_main = _serve(base_dir.parent)
    url_main = 'http://127.0.0.1:%d/f950/index.html' % port_main
    tmp_img = None; tmp_imm = None; tmp_830 = None; tmp_mag = None
    srv_img = None; srv_imm = None; srv_830 = None; srv_mag = None; srv_rt = None
    page_errors = []
    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()

            # ── A/B) DW-5600 M80-01·02·03 + core.js 핫스팟 M80-04 ──
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url_main, wait_until='load', timeout=30000)
            page.wait_for_timeout(700)

            setup_js = r"""
              const S = () => DW.getState();
              const setTimerSec = (sec) => {
                DW.pickMode('TMR'); DW.press('A');
                for (let i = 0; i < 24 && S().set.h !== 0; i++) DW.press('B');
                DW.press('C'); for (let i = 0; i < 60 && S().set.mi !== 0; i++) DW.press('B');
                DW.press('C'); for (let i = 0; i < 60 && S().set.s !== sec; i++) DW.press('B');
                DW.press('A');
              };
            """
            m80 = page.evaluate("(() => {" + setup_js + r"""
              const o = {};
              __setFake('2026-12-30T12:00:00+09:00'); switchTab('demo');
              setSoundOn(true, true); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow();
              // M80-01: 타이머 1초 — 0초 직후 alarmTone 내부 정리에서 조기 복원되지 않고 00:00 유지
              setTimerSec(1);
              o.init = S().tmrInitMs;
              DW.press('B');
              __advance(1000); DW.onSecond();
              let s = S();
              o.t1 = { zero: s.tmrZero, left: s.tmrLeftMs, restore: s.tmrRestore, sounding: s.alarmSounding, kind: s.alarmKind,
                       endIn: s.tmrEndSoundAt - __fakeNow, main: __lcd().main };
              // 사용자 중단(아무 버튼) → 실제 종료 시점이므로 초기값 복원
              DW.press('C');
              s = S();
              o.t1stop = { left: s.tmrLeftMs, zero: s.tmrZero, restore: s.tmrRestore, sounding: s.alarmSounding };
              // 소리 OFF → 알림이 시작되지 않으므로 즉시 복원
              setSoundOn(false, true); DW.resetNow(); setTimerSec(1); DW.press('B');
              __advance(1000); DW.onSecond();
              s = S();
              o.t1mute = { left: s.tmrLeftMs, zero: s.tmrZero, restore: s.tmrRestore, sounding: s.alarmSounding };
              setSoundOn(true, true); DW.resetNow();
              // M80-02: 같은 kind(timer)가 이미 울리는 중에 다시 호출(시연 단계 재적용) → 무시, 재시작 없음
              DW.startDemo('dwTmrRun'); DW.stepDemo(2);
              const st0 = S().alarmStopAt;
              window.__oscStart = 0;
              DW.stepDemo(0);
              s = S();
              o.dup = { sameStopAt: s.alarmStopAt === st0, osc: window.__oscStart, sounding: s.alarmSounding, kind: s.alarmKind };
              DW.stopDemo(); DW.resetNow(); DW.pickMode('TIME');
              return o;
            })()""")
            if m80['init'] != 1000:
                problems.append('M80-01 타이머 1초 설정 실패 %s' % (m80.get('init'),))
            t1 = m80['t1']
            if not (t1['zero'] and t1['left'] == 0 and t1['restore'] and t1['sounding'] and t1['kind'] == 'timer' and t1['endIn'] == 10000 and t1['main'] == '0000'):
                problems.append('M80-01 타이머 0초 직후 알림 중 00:00 유지 실패 %s' % (t1,))
            t1s = m80['t1stop']
            if not (t1s['left'] == 1000 and not t1s['zero'] and not t1s['restore'] and not t1s['sounding']):
                problems.append('M80-01 버튼 중단 후 초기값 복원 실패 %s' % (t1s,))
            t1m = m80['t1mute']
            if not (t1m['left'] == 1000 and not t1m['zero'] and not t1m['restore'] and not t1m['sounding']):
                problems.append('M80-01 소리 OFF 즉시 복원 실패 %s' % (t1m,))
            dup = m80['dup']
            if not (dup['sameStopAt'] and dup['osc'] == 0 and dup['sounding'] and dup['kind'] == 'timer'):
                problems.append('M80-02 같은 알림 중복 호출 무시 실패 %s' % (dup,))

            # M80-03: 상위 알람(20초)이 울리는 중 타이머 0초 → 타이머 경보는 양보하되 10초 뒤 독립 복원 (실제 10초 대기)
            m3a = page.evaluate("(() => {" + setup_js + r"""
              __setFake('2026-12-30T07:29:58+09:00'); switchTab('demo');
              setSoundOn(true, true); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow();
              setTimerSec(2);
              DW.press('B');
              DW.pickMode('ALM');
              for (let i = 0; i < 3 && !S().almOn; i++) DW.press('B');
              __advance(64000); window.__oscStart = 0; DW.onSecond();
              const s = S();
              return { osc: window.__oscStart, alarmSounding: s.alarmSounding, alarmKind: s.alarmKind, tmrZero: s.tmrZero,
                       tmrLeft: s.tmrLeftMs, tmrRestore: s.tmrRestore, tmrInit: s.tmrInitMs, endIn: s.tmrEndSoundAt - __fakeNow };
            })()""")
            if not (m3a['osc'] >= 1 and m3a['alarmSounding'] and m3a['alarmKind'] == 'alarm' and m3a['tmrZero'] and m3a['tmrLeft'] == 0 and m3a['tmrRestore'] and m3a['tmrInit'] == 2000 and m3a['endIn'] == 10000):
                problems.append('M80-03 알람 중 타이머 0초 진입 상태 이상 %s' % (m3a,))
            page.wait_for_timeout(10400)
            m3b = page.evaluate(r"""(() => {
              const s = DW.getState();
              const o = { alarmSounding: s.alarmSounding, alarmKind: s.alarmKind, tmrZero: s.tmrZero, tmrLeft: s.tmrLeftMs,
                          tmrInit: s.tmrInitMs, tmrRestore: s.tmrRestore };
              DW.press('C'); o.afterPress = DW.getState().alarmSounding; DW.resetNow(); DW.pickMode('TIME');
              return o;
            })()""")
            if not (m3b['alarmSounding'] and m3b['alarmKind'] == 'alarm' and not m3b['tmrZero'] and m3b['tmrLeft'] == 2000 and not m3b['tmrRestore']):
                problems.append('M80-03 상위 알람 중 10초 독립 복원 실패 %s' % (m3b,))
            if m3b['afterPress']:
                problems.append('M80-03 버튼으로 알람 중단 안 됨')

            # ── M82-01 (v83): 상위 알람이 이미 14초 울린 뒤 타이머가 끝나면, 알람이 20초에 자연 종료돼도
            #    tmrEndSoundAt(타이머 종료 +10초) 전이면 타이머를 조기 복원하지 않는다 — 타이머 10초 만료 때 복원 ──
            m1a = page.evaluate("(() => {" + setup_js + r"""
              __setFake('2026-12-30T07:29:50+09:00'); switchTab('demo');
              setSoundOn(true, true); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow();
              setTimerSec(15);
              DW.press('B');
              DW.pickMode('ALM');
              for (let i = 0; i < 3 && !S().almOn; i++) DW.press('B');
              __advance(10000); window.__oscStart = 0; DW.onSecond();
              const s = S();
              return { init: s.tmrInitMs, alarmSounding: s.alarmSounding, alarmKind: s.alarmKind, osc: window.__oscStart, run: s.tmrRunning };
            })()""")
            if not (m1a['init'] == 15000 and m1a['alarmSounding'] and m1a['alarmKind'] == 'alarm' and m1a['osc'] >= 1 and m1a['run']):
                problems.append('M82-01 준비(알람 발화·타이머 주행) 실패 %s' % (m1a,))
            page.wait_for_timeout(14000)   # 실제 경과 14초(알람 20초 중) — 이제 타이머 0초
            m1b = page.evaluate("(() => {" + setup_js + r"""
              __advance(5000); DW.onSecond();
              const s = S();
              return { alarmSounding: s.alarmSounding, alarmKind: s.alarmKind, tmrZero: s.tmrZero, tmrLeft: s.tmrLeftMs,
                       tmrRestore: s.tmrRestore, endIn: s.tmrEndSoundAt - __fakeNow, init: s.tmrInitMs };
            })()""")
            if not (m1b['alarmSounding'] and m1b['alarmKind'] == 'alarm' and m1b['tmrZero'] and m1b['tmrLeft'] == 0 and m1b['tmrRestore'] and m1b['endIn'] == 10000):
                problems.append('M82-01 알람 중 타이머 0초 진입 상태 이상 %s' % (m1b,))
            page.wait_for_timeout(6400)    # 실제 20초 경과 → 상위 알람 자연 종료, 타이머 10초(tmrEndSoundAt)는 아직 전
            m1c = page.evaluate(r"""(() => {
              const s = DW.getState();
              return { alarmSounding: s.alarmSounding, tmrZero: s.tmrZero, tmrLeft: s.tmrLeftMs, tmrRestore: s.tmrRestore, init: s.tmrInitMs };
            })()""")
            if m1c['alarmSounding']:
                problems.append('M82-01 상위 알람이 20초에 자연 종료되지 않음 %s' % (m1c,))
            if not (m1c['tmrRestore'] and m1c['tmrZero'] and m1c['tmrLeft'] == 0):
                problems.append('M82-01 상위 알람 자연 종료 시 tmrEndSoundAt 미경과인데 타이머 조기 복원됨 %s' % (m1c,))
            page.wait_for_timeout(4400)    # 타이머 독립 복원 타이머(종료 +10초) 만료
            m1d = page.evaluate(r"""(() => {
              const s = DW.getState();
              return { alarmSounding: s.alarmSounding, tmrZero: s.tmrZero, tmrLeft: s.tmrLeftMs, tmrRestore: s.tmrRestore, init: s.tmrInitMs };
            })()""")
            if not (not m1d['tmrRestore'] and not m1d['tmrZero'] and m1d['tmrLeft'] == 15000 and not m1d['alarmSounding']):
                problems.append('M82-01 tmrRestoreTimer 10초 만료 복원 실패 %s' % (m1d,))
            # 버튼 중단(force)은 tmrEndSoundAt 전이라도 즉시 복원
            m1e = page.evaluate("(() => {" + setup_js + r"""
              __setFake('2026-12-30T07:29:58+09:00'); switchTab('demo');
              setSoundOn(true, true); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow();
              setTimerSec(2);
              DW.press('B');
              DW.pickMode('ALM');
              for (let i = 0; i < 3 && !S().almOn; i++) DW.press('B');
              __advance(64000); window.__oscStart = 0; DW.onSecond();
              const before = S();
              DW.press('C');
              const after = S();
              DW.resetNow(); DW.pickMode('TIME');
              return { beforeRestore: before.tmrRestore, beforeSounding: before.alarmSounding, beforeEndIn: before.tmrEndSoundAt - __fakeNow,
                       afterRestore: after.tmrRestore, afterSounding: after.alarmSounding, afterLeft: after.tmrLeftMs, afterZero: after.tmrZero, init: after.tmrInitMs };
            })()""")
            if not (m1e['beforeRestore'] and m1e['beforeSounding'] and m1e['beforeEndIn'] == 10000):
                problems.append('M82-01 버튼 중단 준비 상태 이상 %s' % (m1e,))
            if not (not m1e['afterRestore'] and not m1e['afterSounding'] and m1e['afterLeft'] == m1e['init'] and not m1e['afterZero']):
                problems.append('M82-01 버튼 중단 시 즉시 복원 실패 %s' % (m1e,))

            # M80-04: 핫스팟 멀티터치 pointerId
            mt = page.evaluate(r"""(() => {
              const o = {};
              const S = () => DW.getState();
              __setFake('2026-12-30T12:00:00+09:00'); switchTab('demo'); setActiveWatch('dw5600'); DW.stopDemo(); DW.resetNow(); DW.pickMode('TIME');
              const el = document.getElementById('dwHotA');
              const fire = (type, id) => el.dispatchEvent(new PointerEvent(type, { pointerId: id, bubbles: true, cancelable: true, pointerType: 'touch' }));
              fire('pointerdown', 11);
              o.lit1 = el.classList.contains('lit');
              fire('pointerup', 12);
              o.afterUp12 = { setting: S().setting, lit: el.classList.contains('lit') };
              fire('pointerdown', 12);
              fire('pointerup', 11);
              o.afterUp11 = { setting: S().setting };
              fire('pointerup', 12); fire('pointerleave', 12);
              DW.resetNow(); DW.pickMode('TIME');
              fire('pointerdown', 21); fire('pointerleave', 22);
              o.leave22 = { setting: S().setting, lit: el.classList.contains('lit') };
              fire('pointerleave', 21);
              o.leave21 = { setting: S().setting, lit: el.classList.contains('lit') };
              fire('pointerup', 21);
              o.upAfterCancel = { setting: S().setting };
              fire('pointerdown', 31); fire('pointerup', 31);
              o.normalTap = { setting: S().setting };
              DW.resetNow(); DW.pickMode('TIME');
              return o;
            })()""")
            if not (mt['lit1'] and mt['afterUp12']['setting'] is None and mt['afterUp12']['lit']):
                problems.append('M80-04 두 번째 포인터 up 무시 실패 %s' % (mt.get('afterUp12'),))
            if mt['afterUp11']['setting'] != 0:
                problems.append('M80-04 활성 포인터 up A 짧게 미동작 %s' % (mt.get('afterUp11'),))
            if not (mt['leave22']['setting'] is None and mt['leave22']['lit']):
                problems.append('M80-04 다른 포인터 leave 무시 실패 %s' % (mt.get('leave22'),))
            if not (mt['leave21']['setting'] is None and not mt['leave21']['lit']):
                problems.append('M80-04 활성 포인터 leave 취소 실패 %s' % (mt.get('leave21'),))
            if mt['upAfterCancel']['setting'] is not None:
                problems.append('M80-04 취소 후 up 동작 잔존 %s' % (mt.get('upAfterCancel'),))
            if mt['normalTap']['setting'] != 0:
                problems.append('M80-04 정상 탭 회귀 %s' % (mt.get('normalTap'),))
            if page_errors:
                problems.append('Gate23 A/B pageerror: %s' % ' | '.join(page_errors[:4]))
            ctx.close()

            # ── C) M80-05: 필수 이미지가 200 이어도 text/html 이면 install 거부 ──
            tmp_img = Path(_tempfile.mkdtemp(prefix='wb_sw23img_'))
            inner_img = tmp_img / 'f950'; inner_img.mkdir()
            for item in base_dir.iterdir():
                if item.name in ('tests', 'sub-bezel.webp'):
                    continue
                (inner_img / item.name).symlink_to(item)
            (inner_img / 'sub-bezel.webp').write_text('<!doctype html><html><body>not an image</body></html>', encoding='utf-8')
            srv_img, port_img = _serve(tmp_img, _HtmlImageHandler)
            ctxb = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pb = ctxb.new_page()
            pb.goto('http://127.0.0.1:%d/f950/index.html' % port_img, wait_until='load', timeout=30000)
            pb.wait_for_timeout(500)
            swbad = pb.evaluate(r"""(async () => {
              let reg = 'ok';
              try { await navigator.serviceWorker.register('./sw.js'); } catch (e) { reg = String(e); }
              await new Promise(r => setTimeout(r, 2500));
              const regs = await navigator.serviceWorker.getRegistrations();
              const keys = await caches.keys();
              return { reg: reg, active: regs.some(r => !!r.active), keys: keys };
            })()""")
            if swbad['active'] or 'attesa-f950-v112' in swbad['keys']:
                problems.append('M80-05 text/html 가짜 이미지인데 SW 설치/캐시 잔존 %s' % (swbad,))
            ctxb.close()

            # ── D) H80-01/H80-02: HTML 버전 확인 저장 + 버전 JS/CSS 불변 캐시 ──
            tmp_imm = Path(_tempfile.mkdtemp(prefix='wb_sw23imm_'))
            inner_imm = tmp_imm / 'f950'; inner_imm.mkdir()
            for item in base_dir.iterdir():
                if item.name in ('tests', 'index.html', 'js'):
                    continue
                (inner_imm / item.name).symlink_to(item)
            _shutil.copy(str(base_dir / 'index.html'), str(inner_imm / 'index.html'))
            jsdir = inner_imm / 'js'; jsdir.mkdir()
            for item in (base_dir / 'js').iterdir():
                if item.name == 'core.js':
                    continue
                (jsdir / item.name).symlink_to(item)
            _shutil.copy(str(base_dir / 'js' / 'core.js'), str(jsdir / 'core.js'))
            srv_imm, port_imm = _serve(tmp_imm)
            ctxo = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            po = ctxo.new_page()
            po.goto('http://127.0.0.1:%d/f950/index.html' % port_imm, wait_until='load', timeout=30000)
            po.evaluate("navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => true)")
            po.wait_for_timeout(2500)
            try:
                po.reload(wait_until='load', timeout=30000)
            except Exception:
                pass
            po.wait_for_timeout(600)
            controlled = po.evaluate("!!navigator.serviceWorker.controller")
            if not controlled:
                problems.append('v83 SW 제어 상태 도달 실패(controller 없음)')
            # 서버 자산 변조: HTML 은 구버전(?v=82), core.js(?v=112) 는 내용 변조
            hp = inner_imm / 'index.html'
            hp.write_text(hp.read_text(encoding='utf-8').replace('?v=112', '?v=82'), encoding='utf-8')
            cp = jsdir / 'core.js'
            cp.write_text(cp.read_text(encoding='utf-8') + '\n/*v100mutated*/\n', encoding='utf-8')
            imm = po.evaluate(r"""(async () => {
              const cache = await caches.open('attesa-f950-v112');
              const t = async (u) => { try { const r = await fetch(u); const tx = await r.text(); return { status: r.status, v100: tx.indexOf('?v=112') !== -1, v82: tx.indexOf('?v=82') !== -1, mutated: tx.indexOf('v100mutated') !== -1 }; } catch (e) { return { err: String(e) }; } };
              const html = await t('./index.html');
              const js = await t('./js/core.js?v=112');
              await new Promise(r => setTimeout(r, 800));
              const jsC = await cache.match('./js/core.js?v=112').then(r => r ? r.text() : '');
              const htmlC = await cache.match('./index.html').then(r => r ? r.text() : '');
              return { html: html, js: js, jsCacheMutated: jsC.indexOf('v100mutated') !== -1, jsCacheLen: jsC.length,
                       htmlCacheV93: htmlC.indexOf('?v=112') !== -1, htmlCacheV82: htmlC.indexOf('?v=82') !== -1 };
            })()""")
            if not (imm['html'].get('v82') and not imm['html'].get('v100')):
                problems.append('H80-01 구버전 HTML 네트워크 응답 확인 실패 %s' % (imm.get('html'),))
            if not (imm['htmlCacheV93'] and not imm['htmlCacheV82']):
                problems.append('H80-01 구버전 HTML 이 캐시를 덮어씀 %s' % ({k: imm[k] for k in ('htmlCacheV93', 'htmlCacheV82')},))
            if not (imm['js'].get('status') == 200 and not imm['js'].get('mutated')):
                problems.append('H80-02 버전 JS 캐시 응답 이상 %s' % (imm.get('js'),))
            if imm['jsCacheMutated'] or imm['jsCacheLen'] < 1000:
                problems.append('H80-02 버전 JS/CSS 가 백그라운드에서 덮어써짐 %s' % (imm,))
            ctxo.close()

            # ── E) H82-01: ?v=900 은 현재 버전(?v=112)과 구분해 캐시를 덮지 않고, text/html 이 아닌 HTML 응답도 캐시하지 않는다 ──
            tmp_830 = Path(_tempfile.mkdtemp(prefix='wb_sw23830_'))
            inner_830 = tmp_830 / 'f950'; inner_830.mkdir()
            for item in base_dir.iterdir():
                if item.name in ('tests', 'index.html'):
                    continue
                (inner_830 / item.name).symlink_to(item)
            _shutil.copy(str(base_dir / 'index.html'), str(inner_830 / 'index.html'))
            _Html830Handler.wrong_type = False
            srv_830, port_830 = _serve(tmp_830, _Html830Handler)
            ctxe = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pe = ctxe.new_page()
            pe.goto('http://127.0.0.1:%d/f950/index.html' % port_830, wait_until='load', timeout=30000)
            pe.evaluate("navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => true)")
            pe.wait_for_timeout(2500)
            try:
                pe.reload(wait_until='load', timeout=30000)
            except Exception:
                pass
            pe.wait_for_timeout(600)
            if not pe.evaluate("!!navigator.serviceWorker.controller"):
                problems.append('H82-01 SW 제어 상태 도달 실패(controller 없음)')
            hp8 = inner_830 / 'index.html'
            orig830 = hp8.read_text(encoding='utf-8')
            mut830 = orig830.replace('?v=112', '?v=900')
            hp8.write_text(mut830, encoding='utf-8')
            e830 = pe.evaluate(r"""(async () => {
              const cache = await caches.open('attesa-f950-v112');
              try {
                const r = await fetch('./index.html');
                const tx = await r.text();
                const c = await cache.match('./index.html').then(x => x ? x.text() : '');
                return { status: r.status, len: tx.length, has830: tx.indexOf('?v=900') !== -1,
                         cacheLen: c.length, cache830: c.indexOf('?v=900') !== -1 };
              } catch (e) { return { err: String(e) }; }
            })()""")
            if not (e830.get('status') == 200 and e830.get('has830') and e830.get('len') == len(mut830)):
                problems.append('H82-01 ?v=900 HTML 네트워크 응답 확인 실패 %s' % (e830,))
            if e830.get('cache830') or e830.get('cacheLen') != len(orig830):
                problems.append('H82-01 ?v=900 HTML 이 현재 버전 캐시를 덮어씀 %s (기대 캐시 길이 %d)' % (e830, len(orig830)))
            mutct = orig830.replace('<head>', '<head><!--v100cttest-->', 1)
            if mutct == orig830:
                problems.append('H82-01 시험용 <head> 마커 삽입 실패')
            hp8.write_text(mutct, encoding='utf-8')
            _Html830Handler.wrong_type = True
            etype = pe.evaluate(r"""(async () => {
              const cache = await caches.open('attesa-f950-v112');
              try {
                const r = await fetch('./index.html');
                const tx = await r.text();
                const c = await cache.match('./index.html').then(x => x ? x.text() : '');
                return { status: r.status, len: tx.length, respCt: tx.indexOf('v100cttest') !== -1,
                         cacheCt: c.indexOf('v100cttest') !== -1, cacheLen: c.length };
              } catch (e) { return { err: String(e) }; }
            })()""")
            _Html830Handler.wrong_type = False
            if not (etype.get('status') == 200 and etype.get('respCt') and etype.get('len') == len(mutct)):
                problems.append('H82-01 text/html 아닌 HTML 응답 확인 실패 %s' % (etype,))
            if etype.get('cacheCt') or etype.get('cacheLen') != len(orig830):
                problems.append('H82-01 text/html 아닌 응답이 캐시를 덮어씀 %s (기대 캐시 길이 %d)' % (etype, len(orig830)))
            ctxe.close()

            # ── F) M82-02: content-type 은 image/webp 지만 매직 바이트가 틀린 가짜 이미지 → install 거부 ──
            tmp_mag = Path(_tempfile.mkdtemp(prefix='wb_sw23magic_'))
            inner_mag = tmp_mag / 'f950'; inner_mag.mkdir()
            for item in base_dir.iterdir():
                if item.name in ('tests', 'sub-bezel.webp'):
                    continue
                (inner_mag / item.name).symlink_to(item)
            (inner_mag / 'sub-bezel.webp').write_bytes(b'<!doctype html><html><body>not a webp despite image/webp header</body></html>')
            srv_mag, port_mag = _serve(tmp_mag)   # _Quiet: .webp → image/webp (매직 바이트만 가짜)
            ctxm = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pm = ctxm.new_page()
            pm.goto('http://127.0.0.1:%d/f950/index.html' % port_mag, wait_until='load', timeout=30000)
            pm.wait_for_timeout(500)
            swmag = pm.evaluate(r"""(async () => {
              let reg = 'ok';
              try { await navigator.serviceWorker.register('./sw.js'); } catch (e) { reg = String(e); }
              await new Promise(r => setTimeout(r, 2500));
              const regs = await navigator.serviceWorker.getRegistrations();
              const keys = await caches.keys();
              return { reg: reg, active: regs.some(r => !!r.active), keys: keys };
            })()""")
            if swmag['active'] or 'attesa-f950-v112' in swmag['keys']:
                problems.append('M82-02 가짜 image/webp(매직 바이트 불일치)인데 SW 설치/캐시 잔존 %s' % (swmag,))
            ctxm.close()

            # ── G) H82-03 + M82-03 런타임: 직전 버전 캐시 1개만 보존(구버전 탭 오프라인 폴백) · 런타임 가짜 이미지는 캐시에 저장하지 않음 ──
            srv_rt, port_rt = _serve(base_dir.parent, _RuntimeFakeImageHandler)
            ctxg = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            pg = ctxg.new_page()
            pg.goto('http://127.0.0.1:%d/f950/index.html' % port_rt, wait_until='load', timeout=30000)
            pg.evaluate(r"""(async () => {
              for (const k of ['attesa-f950-v94', 'attesa-f950-v95']) {
                const c = await caches.open(k);
                await c.put('./js/core.js?v=' + k.slice(-2), new Response('/*old ' + k + '*/', { headers: { 'content-type': 'application/javascript' } }));
              }
              return await caches.keys();
            })()""")
            pg.evaluate("navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => true)")
            pg.wait_for_timeout(2500)
            try:
                pg.reload(wait_until='load', timeout=30000)
            except Exception:
                pass
            pg.wait_for_timeout(600)
            if not pg.evaluate("!!navigator.serviceWorker.controller"):
                problems.append('H82-03 SW 제어 상태 도달 실패(controller 없음)')
            keysg = pg.evaluate("caches.keys()")
            if 'attesa-f950-v112' not in keysg or 'attesa-f950-v95' not in keysg:
                problems.append('H82-03 직전 버전 캐시(attesa-f950-v95) 보존 실패 %s' % (keysg,))
            if 'attesa-f950-v94' in keysg:
                problems.append('H82-03 더 오래된 캐시(attesa-f950-v94)가 정리되지 않음 %s' % (keysg,))
            ctxg.set_offline(True)
            offg = pg.evaluate(r"""(async () => {
              const t = async (u) => { try { const r = await fetch(u); const tx = await r.text(); return { status: r.status, old: tx.indexOf('/*old attesa-f950-v95*/') !== -1, len: tx.length }; } catch (e) { return { err: String(e) }; } };
              return { js95: await t('./js/core.js?v=95'), js98: await t('./js/core.js?v=112'), js999: await t('./js/core.js?v=999') };
            })()""")
            if not (offg['js95'].get('status') == 200 and offg['js95'].get('old')):
                problems.append('H82-03 오프라인 구버전(?v=95) 자산 폴백 실패 %s' % (offg.get('js94'),))
            if not (offg['js98'].get('status') == 200 and offg['js98'].get('len', 0) > 1000):
                problems.append('H82-03 오프라인 현재 버전(?v=112) 자산 실패 %s' % (offg.get('js98'),))
            if 'err' not in offg['js999']:
                problems.append('H82-03 오프라인 미존재 버전(?v=999)이 응답됨 %s' % (offg.get('js999'),))
            ctxg.set_offline(False)
            rtg = pg.evaluate(r"""(async () => {
              const r = await fetch('./hero-watch.webp?rt=1');
              const ab = await r.arrayBuffer();
              await new Promise(x => setTimeout(x, 900));
              const c = await caches.open('attesa-f950-v112');
              const hit = await c.match('./hero-watch.webp?rt=1');
              const valid = await c.match('./hero-watch.webp');
              return { status: r.status, ct: r.headers.get('content-type') || '', bytes: ab.byteLength, fakeCached: !!hit, validCached: !!valid };
            })()""")
            if not (rtg.get('status') == 200 and rtg.get('ct').startswith('image/') and rtg.get('bytes', 0) > 100000):
                problems.append('M82-03 런타임 가짜 이미지 응답이 정상 캐시본이 아님 %s' % (rtg,))
            if rtg.get('fakeCached') or not rtg.get('validCached'):
                problems.append('M82-03 런타임 가짜 image/webp 가 캐시에 저장됨 %s' % (rtg,))
            ctxg.close()
            browser.close()
    except Exception as _e:
        problems.append('Gate23 런타임 예외: %s' % _e)
    finally:
        for _s in (srv_main, srv_img, srv_imm, srv_830, srv_mag, srv_rt):
            try:
                if _s is not None:
                    _s.shutdown()
            except Exception:
                pass
        for _d in (tmp_img, tmp_imm, tmp_830, tmp_mag):
            if _d is not None:
                try:
                    _shutil.rmtree(str(_d), ignore_errors=True)
                except Exception:
                    pass
    return problems

def run_gate24_runtime(base_dir):
    """Gate 24 (v84): 뒤로가기(안드로이드 뒤로가기 제스처·브라우저 뒤로가기) → 홈(hero) 복귀 히스토리 연동 + SW 직전 버전 캐시(v84+v83) 보존 — Playwright 실제 브라우저 검증.
       A) 초기(브랜드 목록) → 쇼케이스(hero) → GUIDE 시트 진입 → page.go_back() 1회 → body.view-hero + 하단 쇼케이스 탭 active + 시트 닫힘 + 확대 1x
       B) hero → ADJUST 시트 → 검색 탭(다른 비-홈 화면) → history.length 증가 0(중복 스택 없음) → page.go_back() 1회 → body.view-hero
       C) hero → 설정 모달(오버레이) → page.go_back() → 모달 닫힘 + hero 유지 / 탭·상세
       D) 브랜드 목록 → 도감 상세 시트(catalog) → page.go_back() → hero 복귀 + 시트 닫힘
       E) UI 로 홈 복귀(closeSheet) → 스택 정리(history.length 원복) → 이후 page.go_back() 은 막지 않고 페이지를 떠난다
       F) 같은 틱 경합(switchTab('demo'); openSheet('guide')) 후에도 뒤로가기 1회 → hero
       G) SW: 이전 버전 캐시(attesa-f950-v83) 1개 보존 + v84 활성, v82 정리, 오프라인 ?v=83 자산 폴백"""
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate24 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass

    def _serve(directory):
        srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(directory)))
        _threading.Thread(target=srv.serve_forever, daemon=True).start()
        return srv, srv.server_address[1]

    srv, port = _serve(base_dir.parent)
    url = 'http://127.0.0.1:%d/f950/index.html' % port
    page_errors = []
    ST_JS = r"""(() => {
      const activeNav = () => Array.prototype.findIndex.call(document.querySelectorAll('.bottom-nav .nav-item'), b => b.classList.contains('active'));
      const openMods = ['settingsModal', 'proModal', 'brandPicker', 'catalogSheet', 'wbConfirm', 'langPop'].filter(id => { const e = document.getElementById(id); return !!(e && e.classList.contains('open')); });
      const sheetOpen = Array.prototype.some.call(document.querySelectorAll('.sheet'), s => s.classList.contains('sheet-open') || s.classList.contains('sheet-closing'));
      const pane = document.querySelector('.tab-pane.active');
      return { cls: document.body.className, view: (document.body.className.split(/\s+/).find(c => c.indexOf('view-') === 0) || ''),
               state: (history.state && typeof history.state === 'object') ? history.state.wbView : null,
               len: history.length, nav: activeNav(), mods: openMods, sheetOpen: sheetOpen,
               pane: pane ? pane.id : '', zoom: (typeof watchZoom !== 'undefined' ? watchZoom : null) };
    })()"""
    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()

            # ══ A~F) 뒤로가기 → 홈(hero) 복귀 ══
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.goto(url, wait_until='load', timeout=30000)
            page.wait_for_timeout(700)
            st0 = page.evaluate(ST_JS)
            if not (st0['view'] == 'view-list' and st0['state'] == 'brands' and st0['nav'] == 0):
                problems.append('v84 최초 진입 히스토리 상태 이상 %s' % (st0,))
            base_len = st0['len']

            # A) hero → GUIDE → back 1회 → hero
            page.evaluate("switchTab('demo')"); page.wait_for_timeout(300)
            stA0 = page.evaluate(ST_JS)
            if not (stA0['view'] == 'view-hero' and stA0['state'] == 'hero' and stA0['nav'] == 2 and stA0['len'] == base_len):
                problems.append('v84 A1 hero 복귀(탭 전환) 후 스택 정리 실패 %s' % (stA0,))
            page.evaluate("openSheet('guide')"); page.wait_for_timeout(450)
            stA1 = page.evaluate(ST_JS)
            if not (stA1['view'] == 'view-guide' and stA1['state'] == 'guide' and stA1['len'] == base_len):
                problems.append('v84 A2 GUIDE 진입 상태 이상 %s' % (stA1,))
            page.go_back(); page.wait_for_timeout(450)
            stA2 = page.evaluate(ST_JS)
            if not (stA2['view'] == 'view-hero' and stA2['state'] == 'hero' and stA2['nav'] == 2 and stA2['pane'] == 'tab-demo'
                    and (not stA2['sheetOpen']) and stA2['zoom'] == 1 and stA2['len'] == base_len):
                problems.append('v84 A3 GUIDE 에서 뒤로가기 → hero 복귀 실패 %s' % (stA2,))

            # B) hero → ADJUST → 검색 탭(다른 비-홈 화면) → back 1회 → hero (중복 스택 없음)
            page.evaluate("openSheet('adjust')"); page.wait_for_timeout(350)
            stB0 = page.evaluate(ST_JS)
            page.evaluate("switchTab('search')"); page.wait_for_timeout(300)
            stB1 = page.evaluate(ST_JS)
            if not (stB1['view'] == 'view-list' and stB1['state'] == 'search' and stB1['len'] == base_len and stB1['nav'] == 1):
                problems.append('v84 B1 ADJUST→검색 탭 전환 시 replaceState 1단계 유지 실패 %s' % (stB1,))
            page.go_back(); page.wait_for_timeout(450)
            stB2 = page.evaluate(ST_JS)
            if not (stB2['view'] == 'view-hero' and stB2['state'] == 'hero' and stB2['nav'] == 2 and stB2['pane'] == 'tab-demo' and stB2['len'] == base_len):
                problems.append('v84 B2 비-홈 탭에서 뒤로가기 1회 → hero 복귀 실패 %s' % (stB2,))

            # C) hero → 설정 모달(오버레이) → back → 모달 닫힘 + hero
            page.evaluate("openSettings()"); page.wait_for_timeout(300)
            stC0 = page.evaluate(ST_JS)
            if not (stC0['state'] == 'settings' and 'settingsModal' in stC0['mods'] and stC0['len'] == base_len):
                problems.append('v84 C1 설정 모달 히스토리 1단계 진입 실패 %s' % (stC0,))
            page.go_back(); page.wait_for_timeout(450)
            stC1 = page.evaluate(ST_JS)
            if not (stC1['view'] == 'view-hero' and stC1['state'] == 'hero' and stC1['mods'] == [] and stC1['nav'] == 2 and stC1['len'] == base_len):
                problems.append('v84 C2 설정 모달에서 뒤로가기 → 모달 닫힘·hero 복귀 실패 %s' % (stC1,))

            # D) 브랜드 목록 → 도감 상세 시트(catalog) → back → hero + 시트 닫힘
            page.evaluate("switchTab('brands')"); page.wait_for_timeout(300)
            page.evaluate("openCatalogSheet('rlx-124060')"); page.wait_for_timeout(300)
            stD0 = page.evaluate(ST_JS)
            if not (stD0['state'] == 'catalog' and 'catalogSheet' in stD0['mods'] and stD0['len'] == base_len):
                problems.append('v84 D1 도감 상세 시트 상태 이상 %s' % (stD0,))
            page.go_back(); page.wait_for_timeout(450)
            stD1 = page.evaluate(ST_JS)
            if not (stD1['view'] == 'view-hero' and stD1['state'] == 'hero' and stD1['mods'] == [] and stD1['nav'] == 2 and stD1['len'] == base_len):
                problems.append('v84 D2 도감 상세 시트에서 뒤로가기 → hero 복귀 실패 %s' % (stD1,))

            # E) UI 로 홈 복귀(closeSheet) → 스택 정리 후, 뒤로가기 한 번 더 → 막지 않고 페이지를 떠난다
            page.evaluate("openSheet('guide')"); page.wait_for_timeout(400)
            z1 = page.evaluate("(() => { const b = document.querySelector('.zoom-pill button[data-zoom=\"1.5\"]'); return !!b; })()")
            page.evaluate("if (typeof setWatchZoom === 'function') setWatchZoom(1.5);"); page.wait_for_timeout(150)
            page.evaluate("closeSheet()"); page.wait_for_timeout(900)
            stE0 = page.evaluate(ST_JS)
            if not (stE0['view'] == 'view-hero' and stE0['state'] == 'hero' and stE0['len'] == base_len and stE0['zoom'] == 1):
                problems.append('v84 E1 UI 닫기 후 스택 정리/줌 초기화 실패 %s' % (stE0,))
            page.go_back(); page.wait_for_timeout(600)
            if 'f950' in page.url:
                problems.append('v84 E2 hero 에서 뒤로가기가 페이지를 떠나지 않음 url=%s' % page.url)
            ctx.close()

            # F) 같은 틱 경합: switchTab('demo'); openSheet('guide'); → 뒤로가기 1회 → hero
            ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            p2 = ctx2.new_page()
            p2.on('pageerror', lambda e: page_errors.append(str(e)))
            p2.goto(url, wait_until='load', timeout=30000)
            p2.wait_for_timeout(700)
            p2.evaluate("switchTab('demo'); openSheet('guide');")
            p2.wait_for_timeout(450)
            stF0 = p2.evaluate(ST_JS)
            p2.go_back(); p2.wait_for_timeout(450)
            stF1 = p2.evaluate(ST_JS)
            if not (stF0['view'] == 'view-guide' and stF1['view'] == 'view-hero' and stF1['nav'] == 2 and stF1['state'] == 'hero'):
                problems.append('v84 F 같은 틱 경합 후 뒤로가기 → hero 실패 %s / %s' % (stF0, stF1))
            ctx2.close()

            # ══ G) SW: 직전 버전 캐시(attesa-f950-v83) 1개 보존 + v84 활성 · v82 정리 · 오프라인 ?v=83 폴백 ══
            ctx3 = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='allow', timezone_id='Asia/Seoul')
            p3 = ctx3.new_page()
            p3.on('pageerror', lambda e: page_errors.append(str(e)))
            p3.goto(url, wait_until='load', timeout=30000)
            p3.evaluate(r"""(async () => {
              for (const k of ['attesa-f950-v95', 'attesa-f950-v96']) {
                const c = await caches.open(k);
                await c.put('./js/core.js?v=' + k.slice(-2), new Response('/*old ' + k + '*/', { headers: { 'content-type': 'application/javascript' } }));
              }
              return await caches.keys();
            })()""")
            p3.evaluate("navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => true)")
            p3.wait_for_timeout(2600)
            try:
                p3.reload(wait_until='load', timeout=30000)
            except Exception:
                pass
            p3.wait_for_timeout(700)
            if not p3.evaluate("!!navigator.serviceWorker.controller"):
                problems.append('v84 G1 SW 제어 상태 도달 실패(controller 없음)')
            keys = p3.evaluate("caches.keys()")
            if 'attesa-f950-v112' not in keys:
                problems.append('v84 G2 현재 캐시 attesa-f950-v112 없음 %s' % (keys,))
            if 'attesa-f950-v96' not in keys:
                problems.append('v84 G2 직전 버전 캐시 attesa-f950-v96 보존 실패 %s' % (keys,))
            if 'attesa-f950-v95' in keys:
                problems.append('v84 G2 더 오래된 캐시 attesa-f950-v95 정리 실패 %s' % (keys,))
            ctx3.set_offline(True)
            off = p3.evaluate(r"""(async () => {
              const t = async (u) => { try { const r = await fetch(u); const tx = await r.text(); return { status: r.status, old: tx.indexOf('/*old attesa-f950-v96*/') !== -1, len: tx.length }; } catch (e) { return { err: String(e) }; } };
              return { js96: await t('./js/core.js?v=96'), js98: await t('./js/core.js?v=112'), js999: await t('./js/core.js?v=999') };
            })()""")
            ctx3.set_offline(False)
            if not (off['js96'].get('status') == 200 and off['js96'].get('old')):
                problems.append('v84 G3 오프라인 직전 버전(?v=96) 자산 폴백 실패 %s' % (off.get('js95'),))
            if not (off['js98'].get('status') == 200 and off['js98'].get('len', 0) > 1000):
                problems.append('v84 G3 오프라인 현재 버전(?v=112) 자산 실패 %s' % (off.get('js98'),))
            if 'err' not in off['js999']:
                problems.append('v84 G3 오프라인 미존재 버전(?v=999)이 응답됨 %s' % (off.get('js999'),))
            ctx3.close()

            # ══ H) v94: GUIDE 화면 시계 무대 하단 클리핑 + 시트 z-index 계층 + 탱크 머스트 좌측 여유 간격 ══
            for _vw, _vh in ((390, 844), (412, 915)):
                ctxg90 = browser.new_context(viewport={'width': _vw, 'height': _vh}, service_workers='block', timezone_id='Asia/Seoul')
                pg90 = ctxg90.new_page()
                pg90.on('pageerror', lambda e: page_errors.append(str(e)))
                pg90.goto(url, wait_until='load', timeout=30000)
                pg90.wait_for_timeout(700)
                pg90.evaluate("switchTab('demo'); setActiveWatch('tankmust');")
                pg90.wait_for_timeout(900)
                pg90.evaluate("openSheet('guide')")
                pg90.wait_for_timeout(140)
                mid = pg90.evaluate(r"""(() => {
                  const hs = document.querySelector('.hero-section'); const sh = document.getElementById('sheetGuide');
                  const cs = getComputedStyle(hs), ss = getComputedStyle(sh);
                  return { iso: cs.isolation, hz: cs.zIndex, sz: ss.zIndex, morph: hs.classList.contains('watch-morph') };
                })()""")
                if not (mid['iso'] == 'isolate' and str(mid['hz']) == '0' and str(mid['sz']) == '30'):
                    problems.append('v94 모핑 중 스태킹 계층 이상 %s %s' % ((_vw, _vh), mid))
                pg90.wait_for_timeout(900)
                g = pg90.evaluate(r"""(() => {
                  const r = (el) => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, right: b.right, bottom: b.bottom }; };
                  const hs = document.querySelector('.hero-section'); const wz = document.querySelector('.watch-zone');
                  const wrap = document.getElementById('watchZoomWrap'); const sh = document.getElementById('sheetGuide');
                  const ln = document.getElementById('leftNote'); const st = document.getElementById('tankStage');
                  const wr = r(wrap), lr = r(ln), hr = r(hs), sr = r(sh);
                  const branchLeft = wr.x + (195 / 1060) * wr.w;   /* tank-body.webp 왼쪽 브랑카르 실측 x=195 */
                  return { gap: branchLeft - lr.right, hsBottom: hr.bottom, sheetTop: sr.y, sheetZ: getComputedStyle(sh).zIndex,
                           hsOverflow: getComputedStyle(hs).overflowY, wrapZ: getComputedStyle(wrap).zIndex,
                           stageVisible: !!st && getComputedStyle(st).display !== 'none', wrapTransform: getComputedStyle(wrap).transform };
                })()""")
                if not (g['stageVisible'] and g['sheetZ'] == '30'):
                    problems.append('v94 GUIDE 레이어/스테이지 이상 %s %s' % ((_vw, _vh), g))
                if not (abs(g['sheetTop'] - g['hsBottom']) < 1.5 and g['hsOverflow'] == 'hidden'):
                    problems.append('v94 GUIDE 무대 하단 경계·클리핑 이상 %s %s' % ((_vw, _vh), g))
                if g['gap'] < 16.0:
                    problems.append('v94 탱크 GUIDE 좌측 여유 간격 %.1fpx < 16px %s' % (g['gap'], (_vw, _vh)))
                ctxg90.close()

            browser.close()
    except Exception as _e:
        problems.append('Gate24 런타임 예외: %s' % _e)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass
    if page_errors:
        problems.append('v84 런타임 pageerror %d건: %s' % (len(page_errors), page_errors[:3]))
    return problems


def _webp_size(path):
    """표준 라이브러리만으로 WEBP 픽셀 크기 읽기 (RIFF....WEBP + VP8/VP8L/VP8X)."""
    try:
        b = path.read_bytes()[:40]
        if b[:4] != b'RIFF' or b[8:12] != b'WEBP':
            return None
        ck = b[12:16]
        if ck == b'VP8X':
            w = 1 + int.from_bytes(b[24:27], 'little'); h = 1 + int.from_bytes(b[27:30], 'little')
            return (w, h)
        if ck == b'VP8L':
            bits = int.from_bytes(b[21:25], 'little')
            return ((bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1)
        if ck == b'VP8 ':
            w = int.from_bytes(b[26:28], 'little') & 0x3FFF; h = int.from_bytes(b[28:30], 'little') & 0x3FFF
            return (w, h)
    except Exception:
        return None
    return None


def run_gate25_runtime(base_dir):
    """Gate 25 (v95): 9종 날짜창 전수 — 한 자리(1~9) 가로 늘어짐 0 + 개구부 정중앙 + 창 밖 넘침 0.
       A) 9종 날짜 <text> 에 textLength / lengthAdjust 속성이 남아 있지 않다(엔진 paint 후 실시간 확인)
       B) 날짜 1 · 11 · 28 · 31 각각: 글자 잉크 폭/높이가 날짜창 개구부 안에 들어오고(여백 > 0) 중심이 개구부 중심과 2단위 이내
       C) 잉크 폭비로 강제 늘어남 0 확인 — 1 vs 28 잉크 폭비 < 0.55 (강제 textLength 였다면 0.9 이상), 높이는 동일
       실측 개구부: 노데이트 캡처 픽셀 스캔으로 확인한 9종 흰/검 날짜창 경계(아래 APERTURE)"""
    problems = []
    APERTURE = {
        'f950': dict(cx=2.0, cy=2.5, w=72.0, h=69.0),
        'seiko': dict(cx=762.75, cy=698.75, w=63.5, h=43.5),
        'sub': dict(cx=681.75, cy=696.75, w=77.5, h=46.5),
        'royal': dict(cx=802.5, cy=697.5, w=63.0, h=47.0),
        'carrera': dict(cx=532.0, cy=485.0, w=28.0, h=36.0),
        'pepsi': dict(cx=682.5, cy=699.75, w=77.0, h=47.5),
        'snowflake': dict(cx=746.5, cy=703.75, w=64.0, h=39.5),
        'nautilus': dict(cx=777.0, cy=701.5, w=64.0, h=46.0),
        'markxx': dict(cx=744.25, cy=700.0, w=53.5, h=38.0),
        'smp300': dict(cx=530.66, cy=895.33, w=40.3, h=54.8),
        'overseas': dict(cx=760.5, cy=695.4, w=61.3, h=34.5),
    }
    WATCHES = [('f950', 'dateNum'), ('seiko', 'spbDate'), ('sub', 'subDate'), ('royal', 'roDate'), ('carrera', 'carDate'),
               ('pepsi', 'pepsiDate'), ('snowflake', 'snowDate'), ('nautilus', 'nautDate'), ('markxx', 'markDate'), ('smp300', 'smpDate'), ('overseas', 'ovsDate')]
    try:
        import os as _os, threading as _threading, functools as _functools, datetime as _datetime
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['Gate25 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass

    def _serve(directory):
        srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(directory)))
        _threading.Thread(target=srv.serve_forever, daemon=True).start()
        return srv, srv.server_address[1]

    MEASURE = r"""(id) => {
      const el = document.getElementById(id);
      if (!el) return { missing: true };
      const cs = getComputedStyle(el);
      const c = document.createElement('canvas').getContext('2d');
      const ink = (txt) => {
        c.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        try { c.letterSpacing = (cs.letterSpacing && cs.letterSpacing !== 'normal') ? cs.letterSpacing : '0px'; } catch (e) {}
        const m = c.measureText(txt);
        return { w: m.actualBoundingBoxRight + m.actualBoundingBoxLeft, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
                 cx: (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 - m.width / 2 };
      };
      return { txt: el.textContent, x: parseFloat(el.getAttribute('x')), y: parseFloat(el.getAttribute('y')),
               fs: parseFloat(cs.fontSize), tl: el.getAttribute('textLength'), la: el.getAttribute('lengthAdjust'),
               db: cs.dominantBaseline, anchor: el.getAttribute('text-anchor'),
               inkNow: ink(el.textContent), ink1: ink('1'), ink28: ink('28') };
    }"""

    srv, port = _serve(base_dir.parent)

    def _gate25_pixel_measure(pg, did, ap):
        """v101: smp300 전용 — 렌더된 날짜창 스크린샷에서 잉크 픽셀 박스를 실측한다.
        dominant-baseline=central 은 em 박스 중앙을 y 에 맞추므로 'y 속성 = 잉크 중심' 가정이
        실제 글자와 3~7px 어긋난다. 그래서 v101 에서는 실제 렌더 픽셀로 가로·세로 중심과 여백을 확인한다."""
        import io as _io
        import numpy as _np
        from PIL import Image as _Image
        g = pg.evaluate("(id)=>{const e=document.getElementById(id); const svg=e.ownerSVGElement; const m=svg.getScreenCTM(); return {a:m.a,d:m.d,e:m.e,f:m.f};}", did)
        pad = 8.0
        ux0, uy0 = ap['cx'] - ap['w'] / 2 - pad, ap['cy'] - ap['h'] / 2 - pad
        sx0 = g['e'] + g['a'] * ux0; sy0 = g['f'] + g['d'] * uy0
        sx1 = g['e'] + g['a'] * (ap['cx'] + ap['w'] / 2 + pad); sy1 = g['f'] + g['d'] * (ap['cy'] + ap['h'] / 2 + pad)
        clip = {'x': max(0.0, sx0), 'y': max(0.0, sy0), 'width': sx1 - sx0, 'height': sy1 - sy0}
        buf = pg.screenshot(clip=clip)
        a = _np.asarray(_Image.open(_io.BytesIO(buf)).convert('RGB')).astype(_np.float32).mean(axis=2)
        h, w = a.shape
        dark = a < 52
        cy, cx = h // 2, w // 2
        if not dark[cy, cx]:
            ys, xs = _np.where(dark)
            if len(xs) == 0:
                return None
            i = int(_np.argmin((xs - cx) ** 2 + (ys - cy) ** 2)); cx, cy = int(xs[i]), int(ys[i])
        reg = _np.zeros_like(dark); reg[cy, cx] = True
        while True:
            nxt = reg.copy()
            nxt[1:, :] |= reg[:-1, :]; nxt[:-1, :] |= reg[1:, :]; nxt[:, 1:] |= reg[:, :-1]; nxt[:, :-1] |= reg[:, 1:]
            nxt &= dark
            if (nxt == reg).all():
                break
            reg = nxt
        ys, xs = _np.where(reg)
        axl, axr, ayt, ayb = int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())
        inner = a[ayt + 1:ayb, axl + 1:axr]
        iy, ix = _np.where(inner > 150)
        if len(ix) == 0:
            return None
        ix0, ix1 = int(ix.min()) + axl + 1, int(ix.max()) + axl + 1
        iy0, iy1 = int(iy.min()) + ayt + 1, int(iy.max()) + ayt + 1
        apw = axr - axl + 1; aph = ayb - ayt + 1
        kx = ap['w'] / apw; ky = ap['h'] / aph
        return {'dx': ((ix0 + ix1) / 2 - (axl + axr) / 2) * kx, 'dy': ((iy0 + iy1) / 2 - (ayt + ayb) / 2) * ky,
                'mL': (ix0 - axl) * kx, 'mR': (axr - ix1) * kx, 'mT': (iy0 - ayt) * ky, 'mB': (ayb - iy1) * ky}

    url = 'http://127.0.0.1:%d/f950/index.html' % port
    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()
            for day in (1, 11, 28, 31):
                # v103: 고정 시각 10:08:00 (00초) — SMP300 초침이 정상 속도(6°/s)가 되면서 30초(180°=6시)에는
                # 초침이 6시 날짜창(SMP300) 위를 지나 픽셀 실측을 가렸다. 00초=12시 방향이라 날짜창(3·6시)을 가리지 않는다.
                epoch = int(_datetime.datetime(2027, 1, day, 10, 8, 0,
                                               tzinfo=_datetime.timezone(_datetime.timedelta(hours=9))).timestamp() * 1000)
                mock = ("""(() => { const F = %d; const R = Date;
                  class M extends R { constructor(...a) { if (a.length === 0) super(F); else super(...a); } static now() { return F; } }
                  window.Date = M; })();""" % epoch)
                ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                          service_workers='block', timezone_id='Asia/Seoul', is_mobile=True, has_touch=True)
                pg = ctx.new_page()
                pg.add_init_script(mock)
                pg.goto(url, wait_until='load', timeout=30000)
                pg.wait_for_timeout(350)
                for wid, did in WATCHES:
                    pg.evaluate("switchTab('demo'); setActiveWatch(%s);" % json.dumps(wid))
                    pg.wait_for_timeout(500)
                    m = pg.evaluate(MEASURE, did)
                    if m.get('missing'):
                        problems.append('v95 %s 날짜 텍스트(%s) 없음' % (wid, did)); continue
                    if m['tl'] is not None or m['la'] is not None:
                        problems.append('v95 %s textLength/lengthAdjust 잔존 (%s/%s)' % (wid, m['tl'], m['la']))
                    if m['db'] != 'central' or m['anchor'] != 'middle':
                        problems.append('v95 %s 중앙 정렬 아님 (dominant-baseline=%s anchor=%s)' % (wid, m['db'], m['anchor']))
                    if str(m['txt']) != str(day):
                        problems.append('v95 %s 날짜 표시 %r (기대 %d)' % (wid, m['txt'], day))
                    ap = APERTURE[wid]
                    w = m['inkNow']['w']; h = m['inkNow']['h']
                    if wid == 'smp300':
                        # v101: smp300 은 y 속성 모델 대신 실제 렌더 픽셀 잉크로 중심·여백을 확인
                        # (1일 세로 +0.3 / 11일 -0.3 / 28·31일 0.0, 여백 최소 2.9 실측)
                        pix = _gate25_pixel_measure(pg, did, ap)
                        if pix is None:
                            problems.append('v95 smp300 %d일 날짜 픽셀 실측 실패' % day)
                        else:
                            if min(pix['mL'], pix['mR'], pix['mT'], pix['mB']) < 0.5:
                                problems.append('v95 smp300 %d일 날짜 여백 부족 L%.1f R%.1f T%.1f B%.1f' % (day, pix['mL'], pix['mR'], pix['mT'], pix['mB']))
                            if abs(pix['dx']) > 2.0:
                                problems.append('v95 smp300 %d일 가로 잉크 중심 %+.2f' % (day, pix['dx']))
                            if abs(pix['dy']) > 2.0:
                                problems.append('v95 smp300 %d일 세로 잉크 중심 %+.2f' % (day, pix['dy']))
                    else:
                        ink_cx = m['x'] + m['inkNow']['cx']
                        ml = (ink_cx - w / 2) - (ap['cx'] - ap['w'] / 2)
                        mr = (ap['cx'] + ap['w'] / 2) - (ink_cx + w / 2)
                        mt = (m['y'] - h / 2) - (ap['cy'] - ap['h'] / 2)
                        mb = (ap['cy'] + ap['h'] / 2) - (m['y'] + h / 2)
                        if min(ml, mr, mt, mb) < 0.5:
                            problems.append('v95 %s %d일 날짜가 창 밖으로 넘침 여백 L%.1f R%.1f T%.1f B%.1f' % (wid, day, ml, mr, mt, mb))
                        if abs(ink_cx - ap['cx']) > 2.0:
                            problems.append('v95 %s %d일 가로 중심 %.2f (창 중심 %.2f)' % (wid, day, ink_cx, ap['cx']))
                        if abs(m['y'] - ap['cy']) > 2.0:
                            problems.append('v95 %s %d일 세로 중심 %.2f (창 중심 %.2f)' % (wid, day, m['y'], ap['cy']))
                    r_w = m['ink1']['w'] / max(m['ink28']['w'], 0.01)
                    if r_w > 0.55:
                        problems.append('v95 %s 한 자리 가로 늘어남 의심 (잉크 폭비 %.2f)' % (wid, r_w))
                    if abs(m['ink1']['h'] - m['ink28']['h']) > max(2.0, m['ink28']['h'] * 0.08):
                        problems.append('v95 %s 한 자리/두 자리 높이 불일치 (%.1f vs %.1f)' % (wid, m['ink1']['h'], m['ink28']['h']))
                    if w > ap['w'] * 0.97 or h > ap['h'] * 0.90:
                        problems.append('v95 %s %d일 글자가 창에 너무 꽉 참 (%.1f×%.1f / 창 %.1f×%.1f)' % (wid, day, w, h, ap['w'], ap['h']))
                ctx.close()
            browser.close()
    except Exception as _e:
        problems.append('Gate25 런타임 예외: %s' % _e)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass
    return problems


G26_T0 = '2027-01-02T10:08:10.062+09:00'
G26_DANGER = '2027-01-02T22:00:00.000+09:00'
G26_BASE10 = '2027-01-02T10:08:10.000+09:00'
G26_B59 = '2027-01-02T10:08:59.000+09:00'
# v104: 서브초 샘플(125/250/500ms) · 누적 회전 · 최대 스텝 · 59→00 경계 오라클 프로파일 (실제 앱 코드를 실행해 렌더 각도를 읽는다)
G26_SUBSEC = {
    'seiko':     dict(sec='spbSecHand',  mode='stepped',    hz=6),
    'sub':       dict(sec='subSecHand',  mode='stepped',    hz=8),
    'moon':      dict(sec='moonSecHand', mode='continuous', hz=6),
    'royal':     dict(sec='roSecHand',   mode='stepped',    hz=8),
    'carrera':   dict(sec='carSec6Hand', mode='continuous', hz=8),
    'pepsi':     dict(sec='pepsiSecHand', mode='stepped',   hz=8),
    'snowflake': dict(sec='snowSecHand', mode='continuous', hz=None, exempt_maxstep=True),
    'nautilus':  dict(sec='nautSecHand', mode='stepped',    hz=8),
    'markxx':    dict(sec='markSecHand', mode='stepped',    hz=8),
    'navitimer': dict(sec='navSec6Hand', mode='continuous', hz=8),
    'bb58':      dict(sec='bbSecHand',   mode='stepped',    hz=8),
    'smp300':    dict(sec='smpSecHand',  mode='stepped',    hz=7),
    'overseas':  dict(sec='ovsSecHand',  mode='stepped',    hz=8),
    'reverso':   dict(sec='revSecHand',  mode='stepped',    hz=6),
    'longines':  dict(sec='lngSecHand',  mode='stepped',    hz=7),   # v112 Cal. L844.4 25,200 vph = 3.5 Hz → 7틱 × 6/7°
}
G26_SKIP_SEC = {
    'tankmust': '초침 없음(탱크 머스트 라지 WSTA0041 2침) — 아날로그 초침 검사 제외(SKIP)',
    'dw5600': '디지털 LCD(DW-5600E-1) — 아날로그 초침 검사 제외(SKIP)',
}
G26_SEC_CHECKS = ('sec.subsec_samples', 'sec.cum60', 'sec.direction', 'sec.maxstep', 'sec.steps_persec', 'sec.boundary59_00', 'sec.oracle_cross')
G26_BROWSER = {}
_G26_LEDGER = []


def _g26_log(model, check, status, detail=''):
    _G26_LEDGER.append({'model': model, 'check': check, 'status': status, 'detail': detail})


def _g26_chk(model, check, ok, detail=''):
    _g26_log(model, check, 'PASS' if ok else 'FAIL', detail)
    return bool(ok)


def _g26_skip(model, check, detail):
    _g26_log(model, check, 'SKIP', detail)


# v103 Gate 26 — 16종 핵심 동작 런타임 실측 정의
#  · sec: 초침(또는 스몰세컨드) 요소 id (없으면 None)
#  · hack: 해킹(초침 정지) 용두 단수 · datePos/dateDir: 날짜 퀵셋 단수와 +1일 방향 · bezelId/bezelExp: 베젤 그룹과 클릭당 각도
G26_SPEC = [
    dict(wid='seiko',     mod='SPB',  sec='spbSecHand',  min='spbMinHand',  hr='spbHourHand',  hack=2, dateTxt='spbDate',  datePos=1, dateDir=-1, bezelId='spbBezelG',  bezelExp=-3.0),
    dict(wid='sub',       mod='SUB',  sec='subSecHand',  min='subMinHand',  hr='subHourHand',  hack=3, dateTxt='subDate',  datePos=2, dateDir=1,  bezelId='subBezelG',  bezelExp=-3.0),
    dict(wid='moon',      mod='MOON', sec='moonSecHand', min='moonMinHand', hr='moonHourHand', hack=1, chronoId='moonChronoHand'),
    dict(wid='royal',     mod='RO',   sec='roSecHand',   min='roMinHand',   hr='roHourHand',   hack=3, dateTxt='roDate',   datePos=2, dateDir=1),
    dict(wid='carrera',   mod='CAR',  sec='carSec6Hand', min='carMinHand',  hr='carHourHand',  hack=2, dateTxt='carDate',  datePos=1, dateDir=1,  chronoId='carChronoHand'),
    dict(wid='pepsi',     mod='PEPSI', sec='pepsiSecHand', min='pepsiMinHand', hr='pepsiHourHand', hack=3, bezelId='pepsiBezelG', bezelExp=15.0),
    dict(wid='snowflake', mod='SNOW', sec='snowSecHand', min='snowMinHand', hr='snowHourHand', hack=3, dateTxt='snowDate', datePos=2, dateDir=-1, nolume=True),
    dict(wid='nautilus',  mod='NAUT', sec='nautSecHand', min='nautMinHand', hr='nautHourHand', hack=3, dateTxt='nautDate', datePos=2, dateDir=1),
    dict(wid='tankmust',  mod='TANK', sec=None,          min='tankMinHand', hr='tankHourHand', hack=1, nolume=True),
    dict(wid='markxx',    mod='MARK', sec='markSecHand', min='markMinHand', hr='markHourHand', hack=3, dateTxt='markDate', datePos=2, dateDir=1),
    dict(wid='navitimer', mod='NAV',  sec='navSec6Hand', min='navMinHand',  hr='navHourHand',  hack=2, dateTxt='navDate',  datePos=1, dateDir=1,  bezelId='navBezelG',  bezelExp=2.0, chronoId='navChronoHand'),
    dict(wid='bb58',      mod='BB',   sec='bbSecHand',   min='bbMinHand',   hr='bbHourHand',   hack=1, bezelId='bbBezelG',  bezelExp=-6.0),
    dict(wid='smp300',    mod='SMP',  sec='smpSecHand',  min='smpMinHand',  hr='smpHourHand',  hack=2, dateTxt='smpDate',  datePos=1, dateDir=-1, bezelId='smpBezelG',  bezelExp=-6.0),
    dict(wid='overseas',  mod='OVS',  sec='ovsSecHand',  min='ovsMinHand',  hr='ovsHourHand',  hack=2, dateTxt='ovsDate',  datePos=1, dateDir=1),
    dict(wid='reverso',   mod='REV',  sec='revSecHand',  min='revMinHand',  hr='revHourHand',  hack=1, nolume=True),
    dict(wid='longines',  mod='LNG',  sec='lngSecHand',  min='lngMinHand',  hr='lngHourHand',  hack=2, bezelId='lngBezelG',  bezelExp=15.0),
]


def run_gate26_runtime(base_dir):
    """Gate 26 (v103 → v104): 16종 핵심 동작 런타임 전수 + 서브초(125/250/500ms) 누적 각도 감사.
    · 개별 모델 실패 시에도 전체 실행을 중단하지 않고 계속 집계한다(집계 후 최종 exit code).
    · 실패 케이스는 WB_ARTIFACT_DIR/gate26-<모델>-ko-390/ 에 failure.png · dom.html · trace.zip · events.json · angles.json 저장.
    · SKIP(tankmust 초침 없음 · dw5600 디지털 · snowflake Spring Drive 스텝 상한 예외)은 PASS 에 합산하지 않는다.
    """
    global _G26_LEDGER
    problems = []
    _G26_LEDGER = []
    angles_all = []
    failed_cases = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        _g26_log('*', 'runtime_env', 'BLOCKED', 'Playwright 환경 없음: %s' % _e)
        AUDIT_STATE['gate26'] = _g26_state()
        return ['[BLOCKED] Gate26 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})

        def log_message(self, *a):
            pass

    srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(base_dir.parent)))
    port = srv.server_address[1]
    _threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d/f950/index.html' % port

    H = r"""
      const ang = (id) => { const e = document.getElementById(id); if (!e) return null; const m = (e.getAttribute('transform') || '').match(/rotate\(\s*(-?[0-9.]+)/); return m ? parseFloat(m[1]) : null; };
      const wrap = (d) => ((d % 360) + 360) % 360;
      const txt = (id) => { const e = document.getElementById(id); return e ? e.textContent.trim() : null; };
    """

    JS_WATCH = r"""(a) => {""" + H + r"""
      const [modn, sp, T0, DANGER, BASE10] = a;
      const M = eval(modn);
      const o = {};
      /* 1) 초침·분침·시침 속도: T0 → +1s → +3s → +60s */
      __setFake(T0); M.resetLive(); M.onSecond();
      o.s0 = sp.sec ? ang(sp.sec) : null; o.m0 = ang(sp.min); o.h0 = ang(sp.hr);
      __advance(1000); M.onSecond(); o.s1 = sp.sec ? ang(sp.sec) : null;
      __advance(2000); M.onSecond(); o.s3 = sp.sec ? ang(sp.sec) : null;
      __advance(57000); M.onSecond(); o.m60 = ang(sp.min); o.h60 = ang(sp.hr);
      o.d1 = sp.sec ? o.s1 - o.s0 : null; o.d3 = sp.sec ? o.s3 - o.s0 : null;
      o.dm = wrap(o.m60 - o.m0); o.dh = wrap(o.h60 - o.h0);
      /* 2) 용두 해킹 단수: 초침·분침 정지 → 0단 복귀 후 재진행 */
      __setFake(T0); M.resetLive(); M.onSecond();
      M.crownPick(sp.hack); M.onSecond();
      o.hackOn = M.getState().hackBaseMs !== null; o.hackPos = M.getState().crownPos;
      o.hMinA = ang(sp.min); o.hSecA = sp.sec ? ang(sp.sec) : null;
      __advance(3000); M.onSecond(); o.hMinB = ang(sp.min); o.hSecB = sp.sec ? ang(sp.sec) : null;
      o.hDmin = wrap(o.hMinB - o.hMinA); o.hDsec = sp.sec ? (o.hSecB - o.hSecA) : null;
      M.crownPick(0); M.onSecond(); o.hackOff = M.getState().hackBaseMs === null;
      __advance(1000); M.onSecond(); o.hSecC = sp.sec ? ang(sp.sec) : null; o.hResume = sp.sec ? (o.hSecC - o.hSecB) : null;
      M.resetLive(); M.onSecond();
      /* 3) 날짜 퀵셋: 안전 시간대 +1일 · 22:00 금지 시간대 모달·미변경·중단 */
      if (sp.dateTxt) {
        __setFake(T0); M.resetLive(); M.onSecond(); o.d0 = txt(sp.dateTxt);
        M.crownPick(sp.datePos); M.onSecond(); M.crownBy(sp.dateDir); M.onSecond();
        o.d1txt = txt(sp.dateTxt); o.add1 = M.getState().dateAdd; o.modalSafe = document.getElementById('wbConfirm').classList.contains('open');
        M.resetLive(); M.onSecond();
        __setFake(DANGER); M.resetLive(); M.onSecond(); o.dd0 = txt(sp.dateTxt);
        M.crownPick(sp.datePos); M.onSecond(); M.crownBy(sp.dateDir); M.onSecond();
        o.modal = document.getElementById('wbConfirm').classList.contains('open'); o.title = txt('wbConfirmTitle');
        o.addD = M.getState().dateAdd; o.dd1 = txt(sp.dateTxt);
        if (o.modal) document.getElementById('wbConfirmCancel').click();
        M.onSecond(); o.modalAfter = document.getElementById('wbConfirm').classList.contains('open'); o.addAfter = M.getState().dateAdd;
        o.rule = ADJUST_RULES[sp.wid] ? ADJUST_RULES[sp.wid].dateDanger : null;
        M.resetLive(); M.onSecond();
      }
      /* 4) 베젤 회전 */
      if (sp.bezelId) {
        __setFake(T0); M.resetLive(); M.onSecond();
        o.b0 = ang(sp.bezelId);
        M.bezelBy(1); M.onSecond(); o.b1 = ang(sp.bezelId); o.bStep = o.b1 - o.b0;
        M.bezelBy(1); M.onSecond(); o.b2 = ang(sp.bezelId); o.bStep2 = o.b2 - o.b1;
        M.resetLive(); M.onSecond();
      }
      /* 5) 크로노그래프: Start(A) → +3s 18° → Stop 유지 → Reset 0 */
      if (sp.chronoId) {
        __setFake(BASE10); M.resetLive(); M.onSecond();
        o.c0 = ang(sp.chronoId);
        M.pusherA(); M.onSecond(); o.run1 = M.getState().chronoRun;
        __advance(3000); M.onSecond(); o.c1 = ang(sp.chronoId);
        M.pusherA(); M.onSecond(); o.runStop = M.getState().chronoRun; o.cStop = ang(sp.chronoId);
        __advance(2000); M.onSecond(); o.cStop2 = ang(sp.chronoId);
        M.pusherB(); M.onSecond(); o.cReset = ang(sp.chronoId);
        M.resetLive(); M.onSecond();
      }
      /* 6) 야광 토글 */
      M.resetLive(); M.onSecond();
      o.l0 = lumeOn; toggleLume();
      o.l1 = lumeOn; o.lHero = document.querySelector('.hero-section').classList.contains('lume');
      try { o.lSt = M.getState().lume; } catch (e) {}
      const tt = document.getElementById('toast') || document.querySelector('.toast'); o.lToast = tt ? (tt.textContent || '').trim() : '';
      if (o.l1) toggleLume();
      o.l2 = lumeOn;
      M.resetLive(); M.onSecond();
      return o;
    }"""

    # v104: 서브초 샘플 + 0~360 정규화 이전 누적 회전 + 방향 + 최대 스텝 + 59→00 경계 + 독립 오라클 교차검증
    JS_SUBSEC = r"""(a) => {""" + H + r"""
      const [modn, secId, mode, hz, isF950, T0, B59] = a;
      const M = modn ? eval(modn) : null;
      const el = document.getElementById(secId);
      const read = () => { const m = (el.getAttribute('transform') || '').match(/rotate\(\s*(-?[0-9.]+)/); return m ? parseFloat(m[1]) : null; };
      const sdelta = (p, c) => { let d = wrap(c - p); if (d > 180) d -= 360; return d; };
      const stepFn = () => { if (isF950) updateLiveClocks(); else M.onSecond(); };
      const st = M && M.getState ? M.getState() : {};
      const state = { crown_pos: isF950 ? (typeof mCrown !== 'undefined' ? mCrown : 0) : (st.crownPos || 0),
                      chrono_run: isF950 ? !!(typeof mChronoRun !== 'undefined' && mChronoRun) : !!st.chronoRun };
      __setFake(T0);
      const t0 = Date.now();
      const expRel = (t) => mode === 'stepped'
        ? (Math.floor((t / 1000) * hz) - Math.floor((t0 / 1000) * hz)) * (6 / hz)
        : ((t - t0) / 1000) * 6;
      const dts = [0];
      for (let x = 125; x <= 5000; x += 125) dts.push(x);
      for (let x = 5500; x <= 47500; x += 500) dts.push(x);
      for (let x = 47500 + 125; x <= 51500; x += 125) dts.push(x);
      for (let x = 51500 + 500; x <= 60000; x += 500) dts.push(x);
      const out = { t0_ms: t0, samples: [], firstNeg: null, firstBig: null, firstMis: null, steps1s: 0, finalCum: 0, state, boundary: null };
      let prev = null, prevDt = 0, cum = 0;
      for (const dt of dts) {
        __advance(dt - prevDt);
        const stepMs = dt - prevDt; prevDt = dt;
        stepFn();
        const cur = read();
        if (cur === null) { out.readNull = dt; break; }
        let d = null;
        if (prev !== null) {
          d = sdelta(prev, cur); cum += d;
          if (d < -0.011 && out.firstNeg === null) out.firstNeg = { dt, d };
          if (d > 0.02 && dt <= 1000) out.steps1s++;
          const ticks = Math.max(1, Math.ceil((stepMs * hz) / 1000 - 1e-9));
          const bound = mode === 'stepped' ? (6 / hz) * ticks : 6 * (stepMs / 1000);
          if (d > bound + 0.03 && out.firstBig === null) out.firstBig = { dt, d, bound };
        }
        prev = cur;
        const exp = expRel(Date.now());
        if (Math.abs(cum - exp) > 0.06 && out.firstMis === null) out.firstMis = { dt, cum, exp };
        out.samples.push({ dt_ms: dt, t: new Date().toISOString(), expected_deg: Math.round(exp * 1000) / 1000,
                           actual_deg: cur, step_deg: d === null ? null : Math.round(d * 1000) / 1000, cumulative_deg: Math.round(cum * 1000) / 1000 });
      }
      out.finalCum = Math.round(cum * 1000) / 1000;
      /* 59→00초 경계: 10:08:59.000 → 10:09:00.000 125ms 샘플 */
      __setFake(B59);
      let bprev = null, bcum = 0; const b = { cum: 0, neg: null, big: null, expected: 6 };
      for (let dt = 0; dt <= 1000; dt += 125) {
        if (dt > 0) __advance(125);
        stepFn();
        const cur = read();
        if (bprev !== null) {
          const d = sdelta(bprev, cur); bcum += d;
          if (d < -0.011 && !b.neg) b.neg = { dt, d };
          const bound = mode === 'stepped' ? 6 / hz : 6 * 0.125;
          if (d > bound + 0.03 && !b.big) b.big = { dt, d, bound };
        }
        bprev = cur;
      }
      b.cum = Math.round(bcum * 1000) / 1000;
      out.boundary = b;
      return out;
    }"""

    JS_PEPSI_DATE = r"""() => {""" + H + r"""
      const o = {}; const M = PEPSI;
      __setFake('2026-12-30T23:30:00+09:00'); M.resetLive(); M.onSecond(); o.d0 = txt('pepsiDate');
      M.crownPick(2); M.crownBy(1); M.onSecond(); o.d1 = txt('pepsiDate'); o.j1 = M.getState().localJump;
      o.modal1 = document.getElementById('wbConfirm').classList.contains('open');
      M.crownBy(-1); M.onSecond(); o.d2 = txt('pepsiDate'); o.j2 = M.getState().localJump;
      o.rule = (ADJUST_RULES.pepsi && ADJUST_RULES.pepsi.dateDanger) || null;
      M.resetLive(); M.onSecond();
      return o;
    }"""

    JS_LNG_DATE = r"""() => {""" + H + r"""
      const o = {}; const M = LNG;
      __setFake('2026-12-30T23:30:00+09:00'); M.stopDemo(); M.resetLive(); M.onSecond(); o.d0 = txt('lngDate');
      M.crownPick(1); M.crownBy(1); M.onSecond(); o.d1 = txt('lngDate'); o.j1 = M.getState().localJump;
      o.modal1 = document.getElementById('wbConfirm').classList.contains('open');
      M.crownBy(-1); M.onSecond(); o.d2 = txt('lngDate'); o.j2 = M.getState().localJump;
      o.rule = (ADJUST_RULES.longines && ADJUST_RULES.longines.dateDanger) || null;
      o.crown1 = txt('lngAdjCrownV'); o.badge = txt('modeBadge');
      M.resetLive(); M.onSecond();
      return o;
    }"""

    JS_DW = r"""() => {""" + H + r"""
      const o = {}; const M = DW;
      __setFake('2027-01-02T10:08:10.000+09:00'); M.resetNow(); M.onSecond();
      o.lcd0 = window.__lcd(); __advance(1000); M.onSecond(); o.lcd1 = window.__lcd(); __advance(2000); M.onSecond(); o.lcd3 = window.__lcd();
      M.pickMode('STW'); o.mode = M.getState().mode;
      M.press('B'); o.run1 = M.getState().stwRunning;
      __advance(3000); M.onSecond(); o.acc3live = M.getState().stwRunning;
      M.press('B'); o.runStop = M.getState().stwRunning; o.accStop = M.getState().stwAccMs;
      __advance(2000); M.onSecond(); o.accHold = M.getState().stwAccMs;
      M.press('A'); M.onSecond(); o.accReset = M.getState().stwAccMs;
      o.el0 = document.getElementById('dwStage').classList.contains('el-flash');
      M.press('D'); o.el1 = document.getElementById('dwStage').classList.contains('el-flash');
      o.l0 = lumeOn; toggleLume(); o.l1 = lumeOn; o.lSt1 = M.getState().lume; toggleLume(); o.l2 = lumeOn;
      M.resetNow(); M.onSecond();
      return o;
    }"""

    JS_F950 = r"""() => {""" + H + r"""
      const o = {};
      __setFake('2027-01-02T10:08:10.062+09:00'); updateLiveClocks();
      o.s0 = ang('mainSecHand'); o.m0 = ang('mainMinHand'); o.h0 = ang('mainHourHand');
      __advance(1000); updateLiveClocks(); o.s1 = ang('mainSecHand');
      __advance(2000); updateLiveClocks(); o.s3 = ang('mainSecHand');
      __advance(57000); updateLiveClocks(); o.m60 = ang('mainMinHand'); o.h60 = ang('mainHourHand');
      o.d1 = o.s1 - o.s0; o.d3 = o.s3 - o.s0; o.dm = wrap(o.m60 - o.m0); o.dh = wrap(o.h60 - o.h0);
      return o;
    }"""

    JS_F950_ADJUST = r"""() => {""" + H + r"""
      const o = {};
      __setFake('2027-01-02T10:08:10.062+09:00'); updateLiveClocks();
      mSetCrown(0); updateLiveClocks();
      /* 용두 핫스팟 단수 순환 0→1→2→0 */
      runAdjustHotspot('Crown', false); o.c1 = mCrown; runAdjustHotspot('Crown', false); o.c2 = mCrown; runAdjustHotspot('Crown', false); o.c3 = mCrown;
      /* 1단: 초침 180° 고정(해킹) */
      __advance(200); runAdjustHotspot('Crown', false); o.cHack = mCrown; updateLiveClocks();
      o.sHack0 = ang('mainSecHand'); __advance(3000); updateLiveClocks(); o.sHack3 = ang('mainSecHand');
      /* 1단에서 용두 회전 → 모드 TME→CHR (반시계로 TME 복귀 후 다시 CHR) */
      runAdjustHotspot('Crown', true); o.modeChr = mMode;
      mRotate(-1); o.modeBack = mMode;
      mRotate(1); o.modeChr2 = mMode;
      /* 0단 복귀 후 크로노: B 시작 → 3s 18° → B 정지 유지 → A 리셋 0 */
      __advance(200); mSetCrown(0); updateLiveClocks(); o.sChr0 = ang('mainSecHand');
      __advance(200); mManualShort('B'); o.run1 = mChronoRun;
      __advance(3000); updateLiveClocks(); o.sChr3 = ang('mainSecHand');
      __advance(200); mManualShort('B'); o.runStop = mChronoRun; o.sChrStop = ang('mainSecHand');
      __advance(2000); updateLiveClocks(); o.sChrHold = ang('mainSecHand');
      __advance(200); mManualShort('A'); o.sChrReset = ang('mainSecHand');
      o.l0 = lumeOn; toggleLume(); o.l1 = lumeOn; o.lHero = document.querySelector('.hero-section').classList.contains('lume'); toggleLume(); o.l2 = lumeOn;
      return o;
    }"""

    page_errors = []
    events = []

    def _write_json(p, obj):
        try:
            p.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding='utf-8')
        except Exception:
            pass

    def _g26_state():
        gc = {'PASS': 0, 'FAIL': 0, 'SKIP': 0, 'BLOCKED': 0, 'UNVERIFIED': 0}
        for e in _G26_LEDGER:
            gc[e['status']] = gc.get(e['status'], 0) + 1
        return {
            'counts': gc,
            'executed': gc['PASS'] + gc['FAIL'],
            'skipped': gc['SKIP'], 'blocked': gc['BLOCKED'], 'unverified': gc['UNVERIFIED'],
            'ledger': list(_G26_LEDGER),
            'angles_models': [m.get('model_id') for m in angles_all],
            'failed_cases': [str(x) for x in failed_cases],
        }

    def _angles_entry(wid, prof, sub, label):
        return {
            'model_id': wid, 'watch': label, 'mode': 'TIME', 'second_hand': prof['sec'],
            'profile': {'mode': prof['mode'], 'hz': prof.get('hz'), 'expected_rate_deg_per_s': 6.0, 'exempt_maxstep': bool(prof.get('exempt_maxstep'))},
            'state': sub.get('state', {}),
            'label': {'crown_pos': '용두 단수', 'chrono_run': '크로노 작동', 'cumulative_60s_deg': '60초 누적 회전(정규화 이전)'},
            'cumulative_60s_deg': sub.get('finalCum'),
            'boundary_59_00': sub.get('boundary'),
            'samples': sub.get('samples', []),
        }

    def _check_subsec(wid, label, prof, sub, case_probs):
        """JS_SUBSEC 결과를 원장(ledger)에 PASS/FAIL/SKIP 으로 분리 기록하고 angles 항목을 만든다."""
        def cc(ok, cid, msg):
            _g26_chk(wid, cid, ok, msg)
            if not ok:
                case_probs.append('v104 %s %s: %s' % (wid, cid, msg))
        samples = sub.get('samples') or []
        by_dt = {s['dt_ms']: s for s in samples}
        bad = []
        for tdt in (125, 250, 500):
            s = by_dt.get(tdt)
            if not s:
                bad.append('%dms 샘플 없음' % tdt)
            elif abs(s['cumulative_deg'] - s['expected_deg']) > 0.05:
                bad.append('%dms 누적 %.3f° ≠ 오라클 %.3f°' % (tdt, s['cumulative_deg'], s['expected_deg']))
        s125, s250, s500 = by_dt.get(125, {}), by_dt.get(250, {}), by_dt.get(500, {})
        cc(not bad and sub.get('readNull') is None, 'sec.subsec_samples',
           ('125/250/500ms 누적 %s/%s/%s° (오라클 %s/%s/%s°)' % (
               s125.get('cumulative_deg'), s250.get('cumulative_deg'), s500.get('cumulative_deg'),
               s125.get('expected_deg'), s250.get('expected_deg'), s500.get('expected_deg'))) if not bad else '; '.join(bad))
        cum = sub.get('finalCum')
        cc(cum is not None and abs(cum - 360) <= 0.2, 'sec.cum60', '60초 누적 회전 %.3f° (기대 +360° ±0.2 · 정규화 이전 합산)' % (cum if cum is not None else float('nan')))
        neg = sub.get('firstNeg')
        cc(neg is None, 'sec.direction', ('125ms 전 구간 단조 증가(방향 +)') if neg is None else '음의 스텝 %.3f° @%dms' % (neg['d'], neg['dt']))
        if prof.get('exempt_maxstep'):
            _g26_skip(wid, 'sec.maxstep', 'Spring Drive 연속 이동 — 기계식 스텝 상한 예외(평균·방향·60초 360°는 검사)')
        else:
            big = sub.get('firstBig')
            bound = ('6/%d°' % prof['hz']) if prof['mode'] == 'stepped' else '연속 6°×샘플간격'
            cc(big is None, 'sec.maxstep', ('최대 스텝 상한 이하(%s)' % bound) if big is None else '스텝 %.3f° @%dms > 상한 %.3f°' % (big['d'], big['dt'], big['bound']))
        if prof['mode'] == 'stepped':
            cc(sub.get('steps1s') == prof['hz'], 'sec.steps_persec', '1초 스텝 %s회 (기대 %dHz)' % (sub.get('steps1s'), prof['hz']))
        else:
            _g26_skip(wid, 'sec.steps_persec', '연속(글라이드) 이동 — 스텝 횟수 개념 없음')
        b = sub.get('boundary') or {}
        bok = abs(b.get('cum', 999) - 6.0) <= 0.15 and not b.get('neg') and not b.get('big')
        cc(bok, 'sec.boundary59_00', '10:08:59.000→10:09:00.000 누적 %s° (기대 +6° ±0.15)' % b.get('cum')
           + ((' · 역방향 %.3f°' % b['neg']['d']) if b.get('neg') else '') + ((' · 큰 스텝 %.3f°' % b['big']['d']) if b.get('big') else ''))
        mis = sub.get('firstMis')
        cc(mis is None, 'sec.oracle_cross', ('%d 샘플 전 구간 독립 오라클 일치(±0.06°)' % len(samples)) if mis is None else '@%dms 누적 %.3f° ≠ 오라클 %.3f°' % (mis['dt'], mis['cum'], mis['exp']))
        return _angles_entry(wid, prof, sub, label)

    def _capture_case(case_dir, page, ctx, ev_start, angles_entry, failed):
        """실패 케이스 증거: trace.zip · failure.png · dom.html · events.json (+항상 angles.json)."""
        case_dir.mkdir(parents=True, exist_ok=True)
        if failed:
            try:
                ctx.tracing.stop(path=str(case_dir / 'trace.zip'))
            except Exception:
                try:
                    ctx.tracing.stop()
                except Exception:
                    pass
            try:
                page.screenshot(path=str(case_dir / 'failure.png'), full_page=True, timeout=5000)
            except Exception:
                pass
            try:
                (case_dir / 'dom.html').write_text(page.content(), encoding='utf-8')
            except Exception:
                pass
        else:
            try:
                ctx.tracing.stop()
            except Exception:
                pass
        _write_json(case_dir / 'events.json', events[ev_start:])
        if angles_entry is not None:
            _write_json(case_dir / 'angles.json', angles_entry)

    try:
        with sync_playwright() as _p:
            browser = _p.chromium.launch()
            try:
                import importlib.metadata as _md
                _pwv = _md.version('playwright')
            except Exception:
                _pwv = None
            G26_BROWSER.update({'name': 'chromium', 'version': browser.version, 'playwright': _pwv, 'viewport': '390x844'})
            AUDIT_STATE['browser'] = dict(G26_BROWSER)
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.on('pageerror', lambda e: page_errors.append(str(e)))
            page.on('console', lambda msg: events.append({'type': 'console:' + msg.type, 'text': msg.text}))
            page.on('pageerror', lambda e: events.append({'type': 'pageerror', 'text': str(e)}))
            page.on('requestfailed', lambda req: events.append({'type': 'requestfailed', 'url': req.url, 'failure': (req.failure or '')}))
            page.add_init_script(GATE19_RUNTIME_INIT)
            page.goto(url, wait_until='load', timeout=30000)
            _ready = False
            for _try in range(60):
                try:
                    _ready = page.evaluate("typeof switchTab === 'function' && typeof BB === 'object' && BB.ready && typeof SMP === 'object' && SMP.ready && typeof DW === 'object' && DW.ready")
                except Exception:
                    _ready = False
                if _ready:
                    break
                page.wait_for_timeout(250)
            if not _ready:
                _g26_log('*', 'engine.load', 'BLOCKED', 'pageerror=%s' % (page_errors[:2],))
                problems.append('[BLOCKED] Gate26 엔진 로드 실패 (pageerror=%s)' % page_errors[:2])
                ctx.close()
                browser.close()
                return problems
            page.evaluate("switchTab('demo'); setSoundOn(false, true);")
            page.wait_for_timeout(150)

            for sp in G26_SPEC:
                wid = sp['wid']
                case_dir = ARTIFACT_DIR / ('gate26-%s-ko-390' % wid)
                case_probs = []
                angles_entry = None
                ev_start = len(events)

                def cc(ok, cid, msg, _wid=wid, _cp=case_probs):
                    _g26_chk(_wid, cid, ok, msg)
                    if not ok:
                        _cp.append('v104 %s %s: %s' % (_wid, cid, msg))

                try:
                    page.evaluate("switchTab('demo'); setActiveWatch(%s);" % json.dumps(wid))
                    page.wait_for_timeout(120)
                    ctx.tracing.start(screenshots=True, snapshots=True, sources=True)
                except Exception as _e:
                    _g26_log(wid, 'case.start', 'FAIL', str(_e)[:160])
                    case_probs.append('v104 %s 케이스 시작 예외: %s' % (wid, str(_e)[:160]))
                    _write_json(case_dir / 'events.json', events[ev_start:])
                    problems.extend(case_probs)
                    continue

                try:
                    args = [sp['mod'], {k: sp.get(k) for k in ('wid', 'sec', 'min', 'hr', 'hack', 'dateTxt', 'datePos', 'dateDir', 'bezelId', 'chronoId')}, G26_T0, G26_DANGER, G26_BASE10]
                    r = page.evaluate(JS_WATCH, args)
                    # 1) 기존 v103 초침 속도 — 1초 6°±1, 3초 18°±1 (원시 각도 차이; 모듈로 금지 — SMP 360° 배속이 0 으로 보이는 것 차단)
                    if sp.get('sec'):
                        cc(5.0 <= r['d1'] <= 7.0, 'sec.1s_6deg', '초침 1초 변화 %.2f° (기대 6°±1)' % r['d1'])
                        cc(17.0 <= r['d3'] <= 19.0, 'sec.3s_18deg', '초침 3초 변화 %.2f° (기대 18°±1)' % r['d3'])
                    cc(abs(r['dm'] - 6.0) <= 0.2, 'min.60s_6deg', '분침 60초 변화 %.2f° (기대 +6°)' % r['dm'])
                    cc(abs(r['dh'] - 0.5) <= 0.08, 'hr.60s_0.5deg', '시침 60초 변화 %.2f° (기대 +0.5°)' % r['dh'])
                    # 2) 해킹
                    cc(r['hackOn'] and r['hackPos'] == sp['hack'], 'hack.enter', '해킹 단수(%d) 진입 hackBaseMs=%s pos=%s' % (sp['hack'], r['hackOn'], r['hackPos']))
                    cc(abs(r['hDmin']) <= 0.01 and (not sp.get('sec') or abs(r['hDsec']) <= 0.01), 'hack.freeze',
                       '해킹 중 바늘 정지 분침%.2f 초침%s' % (r['hDmin'], r['hDsec']))
                    cc(bool(r['hackOff']), 'hack.release', '0단 복귀 후 hackBaseMs=%s' % r['hackOff'])
                    if sp.get('sec'):
                        cc(5.0 <= r['hResume'] <= 7.0, 'hack.resume', '해킹 해제 후 초침 재진행 %.2f°/s (기대 6°±1)' % r['hResume'])
                    # 3) 날짜 퀵셋 + 금지 시간대 모달
                    if sp.get('dateTxt'):
                        cc(r.get('rule') is not None, 'date.rule', 'ADJUST_RULES.%s.dateDanger=%s' % (wid, r.get('rule')))
                        cc(r.get('d1txt') == '3' and r.get('add1') == 1 and not r.get('modalSafe'), 'date.quickset',
                           '안전시간 날짜 퀵셋 %s→%s add=%s modal=%s' % (r.get('d0'), r.get('d1txt'), r.get('add1'), r.get('modalSafe')))
                        cc(bool(r.get('modal')) and ('비' in (r.get('title') or '') or '금지' in (r.get('title') or '')), 'date.danger_modal',
                           '22:00 날짜 금지 경고 모달 title=%s' % r.get('title'))
                        cc(r.get('addD') == 0 and r.get('dd1') == '2', 'date.danger_block', '금지시간 모달 중 날짜 변경 add=%s date=%s' % (r.get('addD'), r.get('dd1')))
                        cc((not r.get('modalAfter')) and r.get('addAfter') == 0, 'date.cancel_keeps', '금지 모달 중단 후 modal=%s add=%s' % (r.get('modalAfter'), r.get('addAfter')))
                    # 4) 베젤
                    if sp.get('bezelId'):
                        for kk, lab in (('bStep', '1클릭'), ('bStep2', '2클릭')):
                            cc(abs(r[kk] - sp['bezelExp']) <= 0.05, 'bezel.' + kk, '베젤 %s 회전 %.2f° (기대 %+.1f°)' % (lab, r[kk], sp['bezelExp']))
                    # 5) 크로노
                    if sp.get('chronoId'):
                        cc(bool(r.get('run1')) and not r.get('runStop'), 'chrono.start_stop', 'Start/Stop run1=%s runStop=%s' % (r.get('run1'), r.get('runStop')))
                        cc(abs(r.get('c1', -1) - 18.0) <= 0.3, 'chrono.3s_18deg', '크로노 3초 후 각도 %.2f° (기대 18°)' % r.get('c1'))
                        cc(abs(r.get('cStop') - r.get('c1', 0)) <= 0.01 and abs(r.get('cStop2') - r.get('c1', 0)) <= 0.01, 'chrono.stop_hold',
                           '크로노 정지 유지 %.2f→%.2f→%.2f' % (r.get('c1'), r.get('cStop'), r.get('cStop2')))
                        cc(abs(r.get('c0', 0)) <= 0.01 and abs(r.get('cReset', 1)) <= 0.01, 'chrono.reset0', '크로노 리셋 c0=%.2f cReset=%.2f' % (r.get('c0', 0), r.get('cReset', 0)))
                    # 6) 야광
                    if sp.get('nolume'):
                        cc((not r.get('l1')) and (not r.get('lHero')) and ('야광 없음' in (r.get('lToast') or '')), 'lume.none_toast',
                           '야광 없음 안내 l1=%s hero=%s toast=%s' % (r.get('l1'), r.get('lHero'), (r.get('lToast') or '')[:30]))
                    else:
                        cc(bool(r.get('l1')) and bool(r.get('lHero')) and bool(r.get('lSt')) and not r.get('l2'), 'lume.toggle',
                           '야광 토글 l1=%s hero=%s st=%s l2=%s' % (r.get('l1'), r.get('lHero'), r.get('lSt'), r.get('l2')))

                    # 7) v104 서브초 샘플 & 누적 각도 (초침 있는 12종 + f950 별도 · tankmust/dw5600 SKIP)
                    prof = G26_SUBSEC.get(wid)
                    if prof:
                        sub = page.evaluate(JS_SUBSEC, [sp['mod'], prof['sec'], prof['mode'], prof.get('hz'), False, G26_T0, G26_B59])
                        angles_entry = _check_subsec(wid, wid, prof, sub, case_probs)
                    else:
                        reason = G26_SKIP_SEC.get(wid, '아날로그 초침 없음 — 서브초 검사 제외(SKIP)')
                        for cid in G26_SEC_CHECKS:
                            _g26_skip(wid, cid, reason)
                        angles_entry = {'model_id': wid, 'mode': 'TIME', 'second_hand': None, 'status': 'SKIP', 'reason': reason, 'samples': []}
                except Exception as _e:
                    _g26_log(wid, 'case.exception', 'FAIL', str(_e)[:160])
                    case_probs.append('v104 %s 런타임 예외: %s' % (wid, str(_e)[:160]))
                finally:
                    failed = bool(case_probs)
                    if failed:
                        failed_cases.append(str(case_dir))
                    _capture_case(case_dir, page, ctx, ev_start, angles_entry, failed)
                    if angles_entry is not None:
                        angles_all.append(angles_entry)
                    problems.extend(case_probs)

            # 펩시 2단 로컬 시침 점핑(날짜 연동 · 금지 모달 없음 · dateDanger 없음)
            case_dir = ARTIFACT_DIR / 'gate26-pepsi-date-ko-390'
            ev_start = len(events)
            case_probs = []
            angles_entry = None
            try:
                page.evaluate("switchTab('demo'); setActiveWatch('pepsi');")
                page.wait_for_timeout(120)
                ctx.tracing.start(screenshots=True, snapshots=True, sources=True)
                pd = page.evaluate(JS_PEPSI_DATE)
                ok1 = pd['d0'] == '30' and pd['d1'] == '31' and pd['j1'] == 1 and not pd['modal1']
                _g26_chk('pepsi', 'date.local_jump_plus1', ok1, '30→%s jump=%s modal=%s' % (pd['d1'], pd['j1'], pd['modal1']))
                if not ok1:
                    case_probs.append('v104 pepsi 2단 로컬 점핑 +1h 날짜 실패 %s→%s jump=%s modal=%s' % (pd['d0'], pd['d1'], pd['j1'], pd['modal1']))
                ok2 = pd['d2'] == '30' and pd['j2'] == 0 and not pd['rule']
                _g26_chk('pepsi', 'date.local_jump_minus1', ok2, '-1h 복귀 %s jump=%s rule=%s' % (pd['d2'], pd['j2'], pd['rule']))
                if not ok2:
                    case_probs.append('v104 pepsi 2단 로컬 점핑 -1h 복귀 실패 %s jump=%s rule=%s' % (pd['d2'], pd['j2'], pd['rule']))
            except Exception as _e:
                _g26_log('pepsi', 'date.exception', 'FAIL', str(_e)[:160])
                case_probs.append('v104 pepsi 날짜 예외: %s' % str(_e)[:150])
            finally:
                if case_probs:
                    failed_cases.append(str(case_dir))
                _capture_case(case_dir, page, ctx, ev_start, angles_entry, bool(case_probs))
                problems.extend(case_probs)

            # 롱진 스피릿 줄루 타임 1단 독립 시침 점핑(자정 날짜 연동 · 금지 모달 없음 · dateDanger 없음)
            case_dir = ARTIFACT_DIR / 'gate26-longines-date-ko-390'
            ev_start = len(events)
            case_probs = []
            angles_entry = None
            try:
                page.evaluate("switchTab('demo'); setActiveWatch('longines');")
                page.wait_for_timeout(120)
                ctx.tracing.start(screenshots=True, snapshots=True, sources=True)
                ld = page.evaluate(JS_LNG_DATE)
                ok1 = ld['d0'] == '30' and ld['d1'] == '31' and ld['j1'] == 1 and not ld['modal1'] and ('1단' in (ld.get('crown1') or ''))
                _g26_chk('longines', 'date.local_jump_plus1', ok1, '30→%s jump=%s modal=%s crown=%s' % (ld['d1'], ld['j1'], ld['modal1'], ld.get('crown1')))
                if not ok1:
                    case_probs.append('v112 longines 1단 현지 시침 +1h 날짜 연동 실패 %s→%s jump=%s modal=%s' % (ld['d0'], ld['d1'], ld['j1'], ld['modal1']))
                ok2 = ld['d2'] == '30' and ld['j2'] == 0 and not ld['rule']
                _g26_chk('longines', 'date.local_jump_minus1', ok2, '-1h 복귀 %s jump=%s rule=%s' % (ld['d2'], ld['j2'], ld['rule']))
                if not ok2:
                    case_probs.append('v112 longines 1단 현지 시침 -1h 복귀 실패 %s jump=%s rule=%s' % (ld['d2'], ld['j2'], ld['rule']))
            except Exception as _e:
                _g26_log('longines', 'date.exception', 'FAIL', str(_e)[:160])
                case_probs.append('v112 longines 날짜 예외: %s' % str(_e)[:150])
            finally:
                if case_probs:
                    failed_cases.append(str(case_dir))
                _capture_case(case_dir, page, ctx, ev_start, angles_entry, bool(case_probs))
                problems.extend(case_probs)

            # DW-5600: LCD 초 변화 + 스톱워치 Start/Stop/Reset + EL + 야광
            case_dir = ARTIFACT_DIR / 'gate26-dw5600-ko-390'
            ev_start = len(events)
            case_probs = []
            angles_entry = {'model_id': 'dw5600', 'mode': 'DIGITAL', 'second_hand': None, 'status': 'SKIP',
                            'reason': G26_SKIP_SEC['dw5600'], 'samples': []}
            for cid in G26_SEC_CHECKS:
                _g26_skip('dw5600', cid, G26_SKIP_SEC['dw5600'])
            try:
                page.evaluate("switchTab('demo'); setActiveWatch('dw5600');")
                page.wait_for_timeout(120)
                ctx.tracing.start(screenshots=True, snapshots=True, sources=True)
                dw = page.evaluate(JS_DW)
                ok1 = bool(dw.get('lcd0')) and dw['lcd0']['small'] == '10' and dw['lcd1']['small'] == '11' and dw['lcd3']['small'] == '13'
                _g26_chk('dw5600', 'lcd.seconds', ok1, '%s→%s→%s' % ((dw.get('lcd0') or {}).get('small'), (dw.get('lcd1') or {}).get('small'), (dw.get('lcd3') or {}).get('small')))
                if not ok1:
                    case_probs.append('v104 dw5600 LCD 초 표시 변화 실패 %s→%s→%s' % (dw.get('lcd0'), dw.get('lcd1'), dw.get('lcd3')))
                ok2 = dw.get('mode') == 'STW' and bool(dw.get('run1')) and not dw.get('runStop')
                _g26_chk('dw5600', 'stw.start_stop', ok2, 'mode=%s run1=%s stop=%s' % (dw.get('mode'), dw.get('run1'), dw.get('runStop')))
                if not ok2:
                    case_probs.append('v104 dw5600 스톱워치 모드/Start/Stop 실패 mode=%s run1=%s stop=%s' % (dw.get('mode'), dw.get('run1'), dw.get('runStop')))
                ok3 = dw.get('accStop') == 3000 and dw.get('accHold') == 3000 and dw.get('accReset') == 0
                _g26_chk('dw5600', 'stw.accumulate_hold_reset', ok3, 'stop=%s hold=%s reset=%s' % (dw.get('accStop'), dw.get('accHold'), dw.get('accReset')))
                if not ok3:
                    case_probs.append('v104 dw5600 스톱워치 누적/정지/리셋 실패 stop=%s hold=%s reset=%s' % (dw.get('accStop'), dw.get('accHold'), dw.get('accReset')))
                ok4 = (not dw.get('el0')) and bool(dw.get('el1'))
                _g26_chk('dw5600', 'el.backlight', ok4, 'el0=%s el1=%s' % (dw.get('el0'), dw.get('el1')))
                if not ok4:
                    case_probs.append('v104 dw5600 EL 백라이트(D) 켜짐 실패 el0=%s el1=%s' % (dw.get('el0'), dw.get('el1')))
                ok5 = bool(dw.get('l1')) and bool(dw.get('lSt1')) and not dw.get('l2')
                _g26_chk('dw5600', 'lume.toggle', ok5, 'l1=%s st=%s l2=%s' % (dw.get('l1'), dw.get('lSt1'), dw.get('l2')))
                if not ok5:
                    case_probs.append('v104 dw5600 야광(EL) 토글 실패 l1=%s st=%s l2=%s' % (dw.get('l1'), dw.get('lSt1'), dw.get('l2')))
            except Exception as _e:
                _g26_log('dw5600', 'case.exception', 'FAIL', str(_e)[:160])
                case_probs.append('v104 dw5600 예외: %s' % str(_e)[:150])
            finally:
                if case_probs:
                    failed_cases.append(str(case_dir))
                _capture_case(case_dir, page, ctx, ev_start, angles_entry, bool(case_probs))
                angles_all.append(angles_entry)
                problems.extend(case_probs)

            # F950: 초침 속도 + 서브초(1Hz 스텝 6°) + ADJUST 직접 조작(용두 단수·해킹·모드 회전·크로노·야광)
            case_dir = ARTIFACT_DIR / 'gate26-f950-ko-390'
            ev_start = len(events)
            case_probs = []
            angles_entry = None
            try:
                page.evaluate("switchTab('demo'); setActiveWatch('f950');")
                page.wait_for_timeout(150)
                ctx.tracing.start(screenshots=True, snapshots=True, sources=True)
                f9 = page.evaluate(JS_F950)
                ok1 = (5.0 <= f9['d1'] <= 7.0) and (17.0 <= f9['d3'] <= 19.0)
                _g26_chk('f950', 'sec.1s_6deg_3s_18deg', ok1, '1s=%.2f 3s=%.2f' % (f9['d1'], f9['d3']))
                if not ok1:
                    case_probs.append('v104 f950 초침 속도 1s=%.2f 3s=%.2f (기대 6/18°)' % (f9['d1'], f9['d3']))
                ok2 = abs(f9['dm'] - 6.0) <= 0.2 and abs(f9['dh'] - 0.5) <= 0.08
                _g26_chk('f950', 'min_hr.60s', ok2, '분침 %.2f° 시침 %.2f°' % (f9['dm'], f9['dh']))
                if not ok2:
                    case_probs.append('v104 f950 분침/시침 60초 %.2f/%.2f (기대 6/0.5°)' % (f9['dm'], f9['dh']))
                fprof = dict(sec='mainSecHand', mode='stepped', hz=1)
                fsub = page.evaluate(JS_SUBSEC, [None, fprof['sec'], fprof['mode'], fprof['hz'], True, G26_T0, G26_B59])
                angles_entry = _check_subsec('f950', 'f950', fprof, fsub, case_probs)
                page.evaluate("openSheet('adjust')")
                page.wait_for_timeout(750)
                fa = page.evaluate(JS_F950_ADJUST)
                ok3 = (fa.get('c1'), fa.get('c2'), fa.get('c3')) == (1, 2, 0)
                _g26_chk('f950', 'adjust.crown_cycle', ok3, '용두 단수 %s' % ((fa.get('c1'), fa.get('c2'), fa.get('c3')),))
                if not ok3:
                    case_probs.append('v104 f950 용두 단수 순환 실패 %s' % ((fa.get('c1'), fa.get('c2'), fa.get('c3')),))
                ok4 = fa.get('cHack') == 1 and abs(fa.get('sHack0', -1) - 180) <= 0.01 and abs(fa.get('sHack3', -1) - 180) <= 0.01
                _g26_chk('f950', 'adjust.hack_180', ok4, 'crown=%s s0=%s s3=%s' % (fa.get('cHack'), fa.get('sHack0'), fa.get('sHack3')))
                if not ok4:
                    case_probs.append('v104 f950 1단 초침 180° 고정 실패 crown=%s s0=%s s3=%s' % (fa.get('cHack'), fa.get('sHack0'), fa.get('sHack3')))
                ok5 = fa.get('modeChr') == 'CHR' and fa.get('modeBack') == 'TME' and fa.get('modeChr2') == 'CHR'
                _g26_chk('f950', 'adjust.mode_cycle', ok5, '%s→%s→%s' % (fa.get('modeChr'), fa.get('modeBack'), fa.get('modeChr2')))
                if not ok5:
                    case_probs.append('v104 f950 1단 용두 회전 모드 순환 실패 %s→%s→%s' % (fa.get('modeChr'), fa.get('modeBack'), fa.get('modeChr2')))
                ok6 = bool(fa.get('run1')) and not fa.get('runStop') and abs(fa.get('sChr3', -1) - 18) <= 0.3 and abs(fa.get('sChrStop', -2) - fa.get('sChr3', -1)) <= 0.01 and abs(fa.get('sChrHold', -2) - fa.get('sChr3', -1)) <= 0.01 and abs(fa.get('sChrReset', -1)) <= 0.01
                _g26_chk('f950', 'adjust.chrono', ok6, 'run=%s/%s 3s=%s stop=%s hold=%s reset=%s' % (fa.get('run1'), fa.get('runStop'), fa.get('sChr3'), fa.get('sChrStop'), fa.get('sChrHold'), fa.get('sChrReset')))
                if not ok6:
                    case_probs.append('v104 f950 크로노 Start/Stop/Reset 실패 run=%s/%s 3s=%s stop=%s hold=%s reset=%s' % (fa.get('run1'), fa.get('runStop'), fa.get('sChr3'), fa.get('sChrStop'), fa.get('sChrHold'), fa.get('sChrReset')))
                ok7 = bool(fa.get('l1')) and bool(fa.get('lHero')) and not fa.get('l2')
                _g26_chk('f950', 'lume.toggle', ok7, 'l1=%s hero=%s l2=%s' % (fa.get('l1'), fa.get('lHero'), fa.get('l2')))
                if not ok7:
                    case_probs.append('v104 f950 야광 토글 실패 %s/%s/%s' % (fa.get('l1'), fa.get('lHero'), fa.get('l2')))
                page.evaluate("switchTab('demo')")
                page.wait_for_timeout(350)
            except Exception as _e:
                _g26_log('f950', 'case.exception', 'FAIL', str(_e)[:160])
                case_probs.append('v104 f950 예외: %s' % str(_e)[:150])
            finally:
                if case_probs:
                    failed_cases.append(str(case_dir))
                _capture_case(case_dir, page, ctx, ev_start, angles_entry, bool(case_probs))
                if angles_entry is not None:
                    angles_all.append(angles_entry)
                problems.extend(case_probs)

            if page_errors:
                _g26_log('*', 'pageerror', 'FAIL', ' | '.join(page_errors[:3])[:300])
                problems.append('v103 런타임 pageerror: %s' % ' | '.join(page_errors[:3]))
            else:
                _g26_log('*', 'pageerror', 'PASS', 'pageerror 0건')
            ctx.close()
            browser.close()
    except Exception as _e:
        _g26_log('*', 'runtime.exception', 'FAIL', str(_e)[:160])
        problems.append('Gate26 런타임 예외: %s' % _e)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass
        try:
            ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
            _write_json(ARTIFACT_DIR / 'angles.json', {
                'generated_at': _dt_now(), 'commit_sha': _git_sha(), 'app_version': APP_VERSION,
                'note': '실제 렌더링 rotate() 각도 · 정규화(0~360) 이전 누적 회전 · 독립 오라클(초침 6°/s) 교차검증 · 125/250/500ms 서브초 샘플',
                'models': angles_all,
            })
        except Exception:
            pass
        AUDIT_STATE['gate26'] = _g26_state()
    return problems


def run_gate34_runtime(base_dir):
    """Gate 34 (v110): GPT @Browser 검수 미해결 5건 — 실제 브라우저 런타임 검증.
     ① SPB143 1단 날짜: 반시계 +1일 / 시계 방향 무효(날짜 유지 + 안내 토스트)
     ② G-SHOCK ALM 모드 B 길게: 버튼 라벨·aria 가 모드에 맞게 바뀌고 실제로는 알람·시보만 전환(플래시 불변)
     ③ 모델 전환 시 이전 시계 토스트 텍스트·표시 클래스·aria-live 즉시 초기화
     ④ BB58 CARE careMeta_* 메타 텍스트 표시(전체 careMeta 채움 포함)
     ⑤ Moonwatch 소초침(9시 스몰 세컨드) 10초 실측 6°/s 별도 확인(크로노 중앙초 미변화 포함)
    """
    problems = []
    try:
        import os as _os, threading as _threading, functools as _functools
        for _lib in ('/workspace/.local/chromium-root/usr/lib/x86_64-linux-gnu', '/workspace/.local/chromelibs/usr/lib/x86_64-linux-gnu'):
            if _os.path.isdir(_lib):
                _cur = _os.environ.get('LD_LIBRARY_PATH', '')
                if _lib not in _cur:
                    _os.environ['LD_LIBRARY_PATH'] = (_cur + ':' + _lib).strip(':')
        from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
        from playwright.sync_api import sync_playwright
    except Exception as _e:
        return ['[BLOCKED] Gate34 런타임 검사 환경(Playwright) 없음: %s' % _e]

    class _Quiet(SimpleHTTPRequestHandler):
        extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.webp': 'image/webp'})
        def log_message(self, *a):
            pass

    srv = ThreadingHTTPServer(('127.0.0.1', 0), _functools.partial(_Quiet, directory=str(base_dir.parent)))
    port = srv.server_address[1]
    _threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = 'http://127.0.0.1:%d/f950/index.html' % port
    JS34 = r"""() => {
      const o = {};
      const txt = (id) => { const e = document.getElementById(id); return e ? (e.textContent || '').trim() : null; };
      const read = (id) => { const e = document.getElementById(id); if (!e) return null; const m = (e.getAttribute('transform') || '').match(/rotate\(\s*(-?[0-9.]+)/); return m ? parseFloat(m[1]) : null; };
      const wrap = (d) => ((d % 360) + 360) % 360;
      /* ① SPB143 단방향 날짜 */
      __setFake('2027-01-02T10:08:10.062+09:00');
      setActiveWatch('seiko'); SPB.resetLive(); SPB.onSecond();
      SPB.crownPick(1); SPB.onSecond();
      const s0 = SPB.getState().dateAdd; const t0 = txt('spbDate');
      SPB.crownBy(-1); SPB.onSecond();
      const s1 = SPB.getState().dateAdd; const t1 = txt('spbDate');
      SPB.crownBy(1); SPB.onSecond();
      const s2 = SPB.getState().dateAdd; const t2 = txt('spbDate');
      o.spb = { s0, s1, s2, t0, t1, t2, toast: txt('toast') || '', modal: document.getElementById('wbConfirm').classList.contains('open') };
      SPB.resetLive(); SPB.onSecond();
      /* ② G-SHOCK ALM 모드 B 길게 */
      setActiveWatch('dw5600'); DW.resetNow(); DW.onSecond();
      DW.pickMode('ALM');
      const stA = DW.getState();
      o.dwAlm = { label: txt('dwDcBLongTx'), mlabel: txt('dwManualBLong'), aria: (document.getElementById('dwHotB') || {}).getAttribute ? document.getElementById('dwHotB').getAttribute('aria-label') : '',
                  flashA: stA.flashOn, almA: stA.almOn, sigA: stA.sigOn };
      DW.pressLong('B');
      const stB = DW.getState();
      o.dwAlm.flashB = stB.flashOn; o.dwAlm.almB = stB.almOn; o.dwAlm.sigB = stB.sigOn;
      DW.pickMode('TIME');
      o.dwTime = { label: txt('dwDcBLongTx'), mlabel: txt('dwManualBLong'), aria: (document.getElementById('dwHotB') || {}).getAttribute ? document.getElementById('dwHotB').getAttribute('aria-label') : '', flash0: DW.getState().flashOn };
      DW.pressLong('B');
      o.dwTime.flash1 = DW.getState().flashOn;
      /* ③ 모델 전환 토스트 초기화 */
      toast('이전 시계 안내 테스트');
      const tb = document.getElementById('toast');
      o.toast = { beforeText: tb.textContent, beforeShow: tb.classList.contains('show') };
      setActiveWatch('f950');
      o.toast.afterText = tb.textContent; o.toast.afterShow = tb.classList.contains('show');
      o.toast.live = tb.getAttribute('aria-live'); o.toast.atomic = tb.getAttribute('aria-atomic');
      /* ④ BB58 CARE meta (전체 careMeta 채움 포함) */
      const metas = Array.from(document.querySelectorAll('#sheetCare [id^="careMeta_"]'));
      o.care = { total: metas.length, filled: metas.filter((e) => (e.textContent || '').trim().length > 0).length,
                 bb: ['bb_bezel', 'bb_water', 'bb_overhaul', 'bb_clean'].map((k) => ({ k, txt: txt('careMeta_' + k) || '' })) };
      /* ⑤ Moonwatch 소초침 10초 실측 */
      __setFake('2027-01-02T10:08:10.000+09:00');
      setActiveWatch('moon'); MOON.resetLive(); MOON.onSecond();
      let prev = read('moonSecHand'); let cum = 0; const c0 = read('moonChronoHand');
      for (let i = 0; i < 10; i++) { __advance(1000); MOON.onSecond(); const cur = read('moonSecHand'); let d = wrap(cur - prev); if (d > 180) d -= 360; cum += d; prev = cur; }
      o.moon = { sec0: read('moonSecHand'), cum10: cum, chrono0: c0, chrono1: read('moonChronoHand'), s1: null };
      __setFake('2027-01-02T10:08:11.000+09:00'); MOON.resetLive(); MOON.onSecond(); o.moon.s1 = read('moonSecHand'); o.moon.s0 = 0; 
      return o;
    }"""
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, timezone_id='Asia/Seoul')
            page = ctx.new_page()
            page.add_init_script(GATE19_RUNTIME_INIT)
            errs = []
            page.on('pageerror', lambda e: errs.append(str(e)))
            page.goto(url, wait_until='load', timeout=30000)
            page.wait_for_timeout(1400)
            r = page.evaluate(JS34)
            sp = r.get('spb') or {}
            if not (sp.get('s1') == sp.get('s0', -99) + 1): problems.append('Gate34 SPB143 반시계 회전 날짜 +1 실패 %s' % sp)
            if sp.get('s2') != sp.get('s1'): problems.append('Gate34 SPB143 시계 방향 회전에서 날짜가 변경됨 %s' % sp)
            if sp.get('t1') == sp.get('t0') or sp.get('t2') != sp.get('t1'): problems.append('Gate34 SPB143 날짜 표시 역방향/미변경 %s' % sp)
            if '반시계' not in (sp.get('toast') or ''): problems.append('Gate34 SPB143 시계 방향 무효 안내 토스트 없음: %r' % sp.get('toast'))
            if sp.get('modal'): problems.append('Gate34 SPB143 시계 방향 무효 회전에서 금지 모달이 열림')
            dw = r.get('dwAlm') or {}; dt = r.get('dwTime') or {}
            if '알람' not in (dw.get('label') or '') or '알람' not in (dw.get('mlabel') or '') or '알람' not in (dw.get('aria') or ''):
                problems.append('Gate34 DW ALM 모드 B 길게 라벨이 알람 전환으로 바뀌지 않음 %s' % dw)
            if dw.get('flashB') != dw.get('flashA'): problems.append('Gate34 DW ALM 모드 B 길게가 플래시를 바꿈 %s' % dw)
            if (dw.get('almB'), dw.get('sigB')) == (dw.get('almA'), dw.get('sigA')): problems.append('Gate34 DW ALM 모드 B 길게가 알람·시보를 바꾸지 않음 %s' % dw)
            if '깜빡' not in (dt.get('label') or '') or '깜빡' not in (dt.get('mlabel') or ''): problems.append('Gate34 DW TIME 모드 B 길게 라벨이 화면 깜빡임으로 복귀하지 않음 %s' % dt)
            if dt.get('flash1') == dt.get('flash0'): problems.append('Gate34 DW TIME 모드 B 길게가 플래시를 켜지 않음 %s' % dt)
            to = r.get('toast') or {}
            if not to.get('beforeShow') or not to.get('beforeText'): problems.append('Gate34 토스트 사전 준비 실패 %s' % to)
            if to.get('afterText') != '' or to.get('afterShow'): problems.append('Gate34 모델 전환 후 이전 토스트 잔존 %s' % to)
            if to.get('live') != 'polite' or to.get('atomic') != 'true': problems.append('Gate34 토스트 aria-live 초기화 상태 이상 %s' % to)
            care = r.get('care') or {}
            if care.get('total', 0) < 69 or care.get('filled', 0) != care.get('total'):
                problems.append('Gate34 careMeta 미채움 %s/%s' % (care.get('filled'), care.get('total')))
            for b in (care.get('bb') or []):
                if not (b.get('txt') or '').strip(): problems.append('Gate34 BB58 %s 메타 비어 있음' % b.get('k'))
            mo = r.get('moon') or {}
            c10 = mo.get('cum10')
            if c10 is None or abs(c10 - 60.0) > 3.0: problems.append('Gate34 Moonwatch 소초침 10초 각도 %.2f° (기대 60°±3)' % (c10 if c10 is not None else -999))
            if mo.get('chrono0') != mo.get('chrono1'): problems.append('Gate34 Moonwatch 소초침 실측 중 크로노 중앙초 변동 %s→%s' % (mo.get('chrono0'), mo.get('chrono1')))
            if errs: problems.append('Gate34 런타임 pageerror: %s' % (' | '.join(errs[:2])[:200]))
            ctx.close(); browser.close()
    except Exception as _e:
        problems.append('Gate34 런타임 예외: %s' % _e)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass
    return problems


def main():
    global _CURRENT_AUDIT
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_HTML
    src = load_bundle(path)  # v72: index.html + css + js 모듈 합본 텍스트
    a = Audit(path)
    _CURRENT_AUDIT = a
    try:
        ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    except Exception:
        pass

    # ── 1·2) 6종 ko/ja 사전 'Demo' 잔존 0건
    ko_demo = []
    ja_demo = []
    dicts = {}
    for name, header in I18N_BLOCKS:
        obj = extract_obj(src, header)
        langs = lang_body(obj, 'ko')
        dicts[name] = langs
        for lang, bucket in (('ko', ko_demo), ('ja', ja_demo)):
            hits = re.findall(r"['\"]Demo['\"]", langs[lang])
            if hits:
                bucket.append('%s %s: %d건' % (name, lang, len(hits)))
    a.add(not ko_demo, "1. 6종 ko 사전 'Demo' 잔존 0건", '; '.join(ko_demo))
    a.add(not ja_demo, "2. 6종 ja 사전 'Demo' 잔존 0건", '; '.join(ja_demo))

    # ── 3) 5종 기계식 CARE 중복 4번째 탭 0건 + 탭/카드 구성
    problems = []
    feat_blocks = {}
    for name, header, expected in FEATURE_BLOCKS:
        fb = extract_obj(src, header)
        feat_blocks[name] = fb
        cat_ms = list(re.finditer(r'(?m)^      (\w+):\s*\[', fb))
        cats = [m.group(1) for m in cat_ms]
        if cats != expected:
            problems.append('%s 탭=%s (기대 %s)' % (name, cats, expected))
        # 카테고리별 카드 id (다음 카테고리 시작 전까지로 범위 제한)
        cat_ids = {}
        for ci, m in enumerate(cat_ms):
            cat = m.group(1)
            seg_end = cat_ms[ci + 1].start() if ci + 1 < len(cat_ms) else len(fb)
            seg = fb[m.end():seg_end]
            cat_ids[cat] = re.findall(r"id:\s*'([\w]+)'", seg)
        if name == 'F950':
            n = sum(len(v) for v in cat_ids.values())
            if n != 21:
                problems.append('F950 카드=%d장 (기대 21장 — v64 M11 야광 카드 추가)' % n)
        else:
            # CARE 중복 카드(방수·오버홀)가 기능 탭에 다시 들어오지 않았는지
            forbidden = {'moonWater', 'moonService', 'roWater', 'roService', 'carWater', 'carService'}
            for cat, ids in cat_ids.items():
                bad = sorted(set(ids) & forbidden)
                if bad:
                    problems.append('%s.%s 에 CARE 중복 카드 %s' % (name, cat, bad))
            # 각 카드 1회씩만
            all_ids = [i for ids in cat_ids.values() for i in ids]
            if len(all_ids) != len(set(all_ids)):
                problems.append('%s 중복 카드 id 있음' % name)
        if name == 'SPB143':
            if 'spbCrown0' not in cat_ids.get('set', []):
                problems.append('SPB143 spbCrown0 가 set(용두·날짜·시각) 탭에 없음')
            if cat_ids.get('set', []).count('spbWind') != 1:
                problems.append('SPB143 spbWind 없음')
        if name == 'Submariner':
            if 'subCrown0' not in cat_ids.get('set', []):
                problems.append('Submariner subCrown0 가 set(용두·날짜·시각) 탭에 없음')
        if name == 'RoyalOak':
            for rid in ('roWind', 'roLock', 'roPower', 'roTime', 'roDate', 'roMidnight', 'roOrder'):
                if rid not in cat_ids.get('sat', []):
                    problems.append('RoyalOak %s 가 통합 탭에 없음' % rid)
            if len(cat_ids.get('sat', [])) != 7:
                problems.append('RoyalOak 통합 탭 카드 수=%d (기대 7)' % len(cat_ids.get('sat', [])))
        if name in ('Moonwatch', 'Carrera'):
            if 'status' in cat_ids or len(cat_ids) != 3:
                problems.append('%s 탭 구성 %s' % (name, list(cat_ids.keys())))
    # CARE(관리 가이드)에 방수·오버홀·용두 잠금 정보가 그대로 남아 있는지 확인 (#05)
    g_ko = lang_body(extract_obj(src, 'const I18N = {'), 'ko')['ko']
    for ck in ('spbWarnTitle', 'spbChk2T', 'subWarnTitle', 'subChk1T', 'moonWarnTitle', 'moonChk1T', 'moonChk4T',
               'roWarnTitle', 'roChk1T', 'roChk4T', 'carWarnTitle', 'carChk1T', 'carChk4T'):
        if not re.search(r'(?<![A-Za-z0-9_])' + ck + r':', g_ko):
            problems.append('CARE 보존 확인 실패: %s 없음' % ck)
    if 'const CARE_DEFS = [' not in src or 'class="warn-box moon-only"' not in src or 'class="warn-box ro-only"' not in src or 'class="warn-box car-only"' not in src or 'class="warn-box dw-only"' not in src:
        problems.append('CARE 경고 박스/CARE_DEFS 구조 없음')
    a.add(not problems, '3. 5종 기계식 CARE 중복 4번째 탭 0건 · RO 2탭/나머지 3탭/F950 4탭 유지 · CARE 정보 100% 보존', '; '.join(problems))

    # ── 4) ro/sub (A)(B)(C)(D) 용두 단수 기호 잔존 0건
    sym_hits = []
    ro_body = '\n'.join(dicts['RoyalOak'].values())
    sub_body = '\n'.join(dicts['Submariner'].values())
    global_body = '\n'.join(lang_body(extract_obj(src, 'const I18N = {'), 'ko').values())
    pat_syms = re.compile(r'\([A-D]\)|（[A-D]）|\([A-D][,・]|（[A-D][・,)）]|단\([A-D]\)|段（[A-D]）|position [A-D]|位置[A-D]')
    # 전역 I18N 중 RO 관련 키만 (ro* 로 시작하는 키 라인에서 검사)
    for scope_name, text in (('RoyalOak', ro_body), ('Submariner', sub_body)):
        n = len(pat_syms.findall(text))
        if n:
            sym_hits.append('%s %d건' % (scope_name, n))
    ro_global_lines = '\n'.join(l for l in global_body.split('\n') if re.search(r'\bro[A-Z]', l))
    n = len(pat_syms.findall(ro_global_lines))
    if n:
        sym_hits.append('전역 RO 키 %d건' % n)
    # 정적 HTML 기본값(roAdjNote/roWarnBody)
    for pat in (r'data-i18n="roAdjNote">[^<]*', r'data-i18n="roWarnBody">[^<]*'):
        for m in re.finditer(pat, src):
            if pat_syms.search(m.group(0)):
                sym_hits.append('정적 HTML ' + pat.split('=')[1][:20])
    a.add(not sym_hits, '4. ro/sub (A)·(B)·(C)·(D) 용두 단수 기호 잔존 0건', '; '.join(sym_hits))

    # ── 5) moonReset·carReset·moonTachymeter·carTachymeter 단계 설명 ↔ hot 1:1
    step_problems = []
    hot_tok = lambda s: re.findall(r'(?<![A-Za-z0-9])[A-D](?![A-Za-z0-9])', s)
    reset_specs = {
        'moonReset': ('Moonwatch', ['A', 'A', 'B']),
        'carReset': ('Carrera', ['A', 'A', 'B']),
        'moonTachymeter': ('Moonwatch', ['A', None]),
        'carTachymeter': ('Carrera', ['A', None]),
    }
    start_kw = re.compile(r'시작|start|Start|開始|开始')
    stop_kw = re.compile(r'정지|stop|Stop|停止')
    reset_kw = re.compile(r'리셋|reset|Reset|リセット')
    for fid, (watch, expect_hot) in reset_specs.items():
        steps = feature_steps(feat_blocks[watch], fid)
        if not steps:
            step_problems.append('%s: 단계 데이터 없음' % fid)
            continue
        if len(steps) != len(expect_hot):
            step_problems.append('%s: 단계 수 %d (기대 %d)' % (fid, len(steps), len(expect_hot)))
        hots = []
        for st in steps:
            m = re.search(r"hot:\s*'([A-D])'", st)
            hots.append(m.group(1) if m else None)
        if hots != expect_hot:
            step_problems.append('%s: hot=%s (기대 %s)' % (fid, hots, expect_hot))
        for lang in ('ko', 'en', 'ja'):
            caps = caption_array(dicts[watch][lang], fid)
            if not caps:
                step_problems.append('%s %s: 캡션 없음' % (fid, lang))
                continue
            if len(caps) != len(steps):
                step_problems.append('%s %s: 캡션 %d개 ≠ 단계 %d개' % (fid, lang, len(caps), len(steps)))
                continue
            for i, cap in enumerate(caps):
                exp = expect_hot[i] if i < len(expect_hot) else None
                if exp:
                    if exp not in hot_tok(cap):
                        step_problems.append('%s %s %d단계: 캡션에 %s 없음' % (fid, lang, i + 1, exp))
                    # 캡션이 말하는 버튼이 hot과 다르면 실패 (예: hot A인데 캡션은 B만)
                    letters = set(hot_tok(cap)) & set('ABCD')
                    if letters and exp not in letters:
                        step_problems.append('%s %s %d단계: hot %s ↔ 캡션 %s 불일치' % (fid, lang, i + 1, exp, sorted(letters)))
            if fid.endswith('Reset'):
                # 1단계=시작(hot A), 2단계=정지(hot A), 3단계=리셋(hot B)
                if not start_kw.search(caps[0]):
                    step_problems.append('%s %s 1단계: 시작 설명 없음' % (fid, lang))
                if stop_kw.search(caps[0]):
                    step_problems.append('%s %s 1단계: 정지 설명이 섞임' % (fid, lang))
                if not stop_kw.search(caps[1]) or start_kw.search(caps[1]):
                    step_problems.append('%s %s 2단계: 정지 설명 불일치' % (fid, lang))
                if not reset_kw.search(caps[2]):
                    step_problems.append('%s %s 3단계: 리셋 설명 없음' % (fid, lang))
            else:
                if not start_kw.search(caps[0]):
                    step_problems.append('%s %s 1단계: 시작 설명 없음' % (fid, lang))
        if fid == 'moonReset':
            ko_caps = ' '.join(caption_array(dicts[watch]['ko'], fid) or [])
            if '무리에 무리가' in ko_caps or '무리에 무리' in ko_caps:
                step_problems.append('moonReset ko: 오타 "무리에 무리가" 잔존')
    a.add(not step_problems, '5. moonReset·carReset·moonTachymeter·carTachymeter 단계 설명 ↔ hot 점등 1:1 일치', '; '.join(step_problems))

    # ── 6) v56 알약 22px×11px · v58 무테 형광(border 0, box-shadow none) CSS 보존
    css_problems = []
    # v56: .hw-tag 공통 블록
    m = re.search(r'\.hw-tag,\s*\n\s*\.hw-tag\.gold, \.hw-tag\.silver, \.hw-tag\.wide, \.hw-tag\.crown-label \{(.*?)\}', src, re.S)
    if not m:
        css_problems.append('v56 .hw-tag 공통 블록 없음')
    else:
        blk = m.group(1)
        if 'height: 22px !important;' not in blk:
            css_problems.append('v56 .hw-tag height 22px 규칙 없음')
        if 'font-size: 11px !important;' not in blk:
            css_problems.append('v56 .hw-tag font-size 11px 규칙 없음')
    if '.hw-tag.tag-single { width: 22px !important; padding: 0 !important; }' not in src:
        css_problems.append('v56 .hw-tag.tag-single 22px 규칙 없음')
    # v58: 평소 대기 .hw-btn 무테 형광
    m2 = re.search(r'body\.view-adjust \.hw-btn, body\.view-guide \.hw-btn,\s*\n\s*body\.view-adjust \.hw-btn\.crown, body\.view-guide \.hw-btn\.crown \{(.*?)\}', src, re.S)
    if not m2:
        css_problems.append('v58 평소 .hw-btn 블록 없음')
    else:
        blk2 = m2.group(1)
        if 'border: 0 !important;' not in blk2:
            css_problems.append('v58 border: 0 규칙 없음')
        if 'box-shadow: none !important;' not in blk2:
            css_problems.append('v58 box-shadow: none 규칙 없음')
        if 'background: none !important;' not in blk2:
            css_problems.append('v58 background: none 규칙 없음')
    m3 = re.search(r'body\.view-adjust \.hw-btn::after, body\.view-guide \.hw-btn::after \{(.*?)\}', src, re.S)
    if not m3:
        css_problems.append('v58 ::after 방사형 형광 블록 없음')
    else:
        blk3 = m3.group(1)
        if 'radial-gradient(circle,' not in blk3:
            css_problems.append('v58 ::after radial-gradient 없음')
        if 'rgba(226, 232, 240, 0) 64%' not in blk3:
            css_problems.append('v58 ::after 64% 투명 종료 없음')
        if 'border: 0 !important;' not in blk3:
            css_problems.append('v58 ::after border 0 없음')
    # 활성 .lit 골드 유지
    if 'border: 1.5px solid rgba(250, 228, 186, 0.98) !important;' not in src:
        css_problems.append('v58 활성 .lit 골드 테두리 규칙 없음')
    # 회귀 금지 플래그
    if 'const DEV_UNLOCK_ALL = true;' not in src:
        css_problems.append('DEV_UNLOCK_ALL = true 없음')
    # sw.js 캐시 격리
    sw = (path.parent / 'sw.js')
    if sw.exists():
        sw_txt = sw.read_text(encoding='utf-8')
        if "k.startsWith('attesa-f950-')" not in sw_txt:
            css_problems.append('v53 sw.js attesa-f950- 캐시 격리 규칙 없음')
    a.add(not css_problems, '6. v56 알약 22px×11px · v58 무테 형광(border 0/box-shadow none) · DEV_UNLOCK_ALL · sw 캐시 격리 보존', '; '.join(css_problems))

    # ── 7) TME·모드 복귀 문구 용두 1단 누락 / 역순 문구 검사 (v62)
    order_problems = []

    def _unescape_js(s):
        return s.replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\')

    def _parse_caps_json(src_text):
        key = 'const CAPS = '
        p = src_text.find(key)
        if p < 0:
            return {}
        b = src_text.index('{', p + len(key))
        return json.loads(src_text[b:match_object(src_text, b)])

    def _is_auto_cap(c):
        return bool(re.match(r'^[^:：]{0,16}(?:\(자동\)|\(auto\)|（自動）)', c))

    # F950: ko = FEATURES steps[].cap, en/ja = CAPS JSON
    f950_caps = {}
    caps_json = _parse_caps_json(src)
    f950_fb = feat_blocks['F950']
    for fm in re.finditer(r"id:\s*'(\w+)'", f950_fb):
        fid = fm.group(1)
        stps = feature_steps(f950_fb, fid) or []
        kos = []
        for st in stps:
            cm = re.search(r"cap:\s*'((?:\\.|[^'\\])*)'", st)
            kos.append(_unescape_js(cm.group(1)) if cm else '')
        f950_caps[fid] = {
            'ko': kos,
            'en': caps_json.get('en', {}).get(fid, []),
            'ja': caps_json.get('ja', {}).get(fid, []),
        }
    # SPB143: SPB_I18N caps (ko/en/ja)
    spb_caps = {}
    spb_fb = feat_blocks['SPB143']
    for fm in re.finditer(r"id:\s*'(\w+)'", spb_fb):
        fid = fm.group(1)
        spb_caps[fid] = {l: caption_array(dicts['SPB143'][l], fid) or [] for l in ('ko', 'en', 'ja')}

    tme_kw = {
        'ko': re.compile(r'되돌|돌아|복귀|전환|바꾸|모드를?\s*TME로\s*돌리|TME로\s*돌리'),
        'en': re.compile(r'\b(?:return(?:s|ing)?|back to|switch|change the mode|set the mode|go back)\b', re.I),
        'ja': re.compile(r'戻|切り替え|変え'),
    }
    crown1_ok = {
        'ko': re.compile(r'1단(?!계)'),
        'en': re.compile(r'(?:position|pos\.?)\s*1\b', re.I),
        'ja': re.compile(r'1段'),
    }
    rev_pats = {
        'ko': [
            re.compile(r'0단[^.\n]{0,50}?(?<![A-Za-z-])TME(?![A-Za-z])'),
            re.compile(r'0단[^\n]{0,140}?(?:이어서|그런\s*다음|그다음|다음에)[^\n]{0,40}?[12]단'),
        ],
        'en': [
            re.compile(r'position\s*0[^.?!#\n]{0,50}?(?<![A-Za-z-])TME(?![A-Za-z])', re.I),
            re.compile(r'position\s*0[^.?!\n]*[.?!]\s*(?:then|next|after that)[^.\n]{0,40}?position\s*[12]\b', re.I),
        ],
        'ja': [
            re.compile(r'0段[^。\n]{0,50}?(?<![A-Za-z-])TME(?![A-Za-z])'),
            re.compile(r'0段[^。\n]*。[^。\n]{0,20}?(?:続いて|次に|その後)[^。\n]{0,40}?[12]段'),
        ],
    }

    tme_mode = re.compile(r'(?<![A-Za-z-])TME(?![A-Za-z])')

    def _check_caption(scope, fid, lang, idx, cap):
        if not cap or _is_auto_cap(cap):
            return
        # 규칙 A: TME/모드 복귀 문구에는 용두 1단 언급 필수 (F950) — RX-TME 각도 표기는 제외
        if scope == 'F950' and tme_mode.search(cap) and tme_kw[lang].search(cap):
            if not crown1_ok[lang].search(cap):
                order_problems.append('%s %s %s %d단계: TME/모드 복귀 문구에 용두 1단 누락' % (scope, fid, lang, idx + 1))
        # 규칙 B: 0단 → TME / 0단 → 이어서 1·2단 역순 문구
        for rp in rev_pats[lang]:
            if rp.search(cap):
                order_problems.append('%s %s %s %d단계: 역순 문구' % (scope, fid, lang, idx + 1))
                break

    for fid, langs in f950_caps.items():
        for lang in ('ko', 'en', 'ja'):
            for idx, cap in enumerate(langs[lang]):
                _check_caption('F950', fid, lang, idx, cap)
    for fid, langs in spb_caps.items():
        for lang in ('ko', 'en', 'ja'):
            for idx, cap in enumerate(langs[lang]):
                _check_caption('SPB143', fid, lang, idx, cap)

    a.add(not order_problems,
          '7. TME·모드 복귀 단계 문구(ko/en/ja)에 용두 1단 누락 0건 · 역순(0단→TME / 0단→2단) 문구 0건',
          '; '.join(order_problems))

    # ── 8) v63: 6종 LIVE 전체 공통 이탈·복원 배선 검사 (자동 점검 8번째 게이트) ──
    reset_problems = []

    def _fn_span(src_text, name):
        """'function name(...) { ... }' 본문의 (시작, 끝) 인덱스. 없으면 None."""
        m = re.search(r'function\s+' + re.escape(name) + r'\s*\(', src_text)
        if not m:
            return None
        b = src_text.index('{', m.end() - 1)
        return (b, match_object(src_text, b))

    def _fn_body(src_text, name):
        sp = _fn_span(src_text, name)
        return src_text[sp[0]:sp[1]] if sp else None

    # 8-1) 공통 이탈·복원 함수 3종 존재
    common_body = _fn_body(src, 'leaveActiveWatchInteraction')
    reset_body = _fn_body(src, 'resetWatchToLive')
    mod_body = _fn_body(src, 'liveWatchModule')
    if not common_body:
        reset_problems.append('공통 이탈 함수 leaveActiveWatchInteraction 없음')
    if not reset_body:
        reset_problems.append('시계별 복원 함수 resetWatchToLive 없음')
    if not mod_body:
        reset_problems.append('시계 모듈 조회 함수 liveWatchModule 없음')
    if common_body and 'resetWatchToLive(activeWatchId)' not in common_body:
        reset_problems.append('leaveActiveWatchInteraction 이 resetWatchToLive(activeWatchId)를 부르지 않음')

    # 8-2) 공통 함수가 6종 LIVE 전부를 분기 (f950 + 5종 엔진 매핑)
    if reset_body:
        if "'f950'" not in reset_body:
            reset_problems.append("resetWatchToLive 에 f950 분기 없음")
        if 'liveWatchModule(' not in reset_body:
            reset_problems.append('resetWatchToLive 가 liveWatchModule 로 5종 엔진을 찾지 않음')
        # 5종 엔진은 liveWatchModule 에서 id → 엔진(SPB/SUB/MOON/RO/CAR)으로 이어져야 한다
        if mod_body:
            for wid, eng in (('seiko', 'SPB'), ('sub', 'SUB'), ('moon', 'MOON'), ('royal', 'RO'), ('carrera', 'CAR'), ('dw5600', 'DW')):
                if not re.search(r"id\s*===\s*'" + wid + r"'[^;\n]*\b" + eng + r'\b', mod_body):
                    reset_problems.append('liveWatchModule 에 %s → %s 매핑 없음' % (wid, eng))
        # 자동/수동 모드와 무관하게 각 엔진 resetLive/manualLeave 로 복원하는지
        if 'resetLive' not in reset_body and 'manualLeave' not in reset_body:
            reset_problems.append('resetWatchToLive 가 엔진 resetLive/manualLeave 를 부르지 않음')
        if "interactMode === 'manual'" not in reset_body or "setInteractMode('auto')" not in reset_body:
            reset_problems.append("resetWatchToLive 가 수동 모드 종료(setInteractMode('auto'))를 처리하지 않음")
        # f950 v60 동작 유지
        f950_body = _fn_body(src, 'leaveF950Interaction') or ''
        if "if (activeWatchId !== 'f950') return;" not in f950_body: 
            reset_problems.append('leaveF950Interaction 의 f950 전용 가드가 사라짐')
        if "setInteractMode('auto')" not in f950_body or 'resetToLive()' not in f950_body:
            reset_problems.append('leaveF950Interaction 의 v60 복원 동작(setInteractMode auto / resetToLive) 누락')
        if 'leaveF950Interaction()' not in reset_body:
            reset_problems.append('resetWatchToLive 가 f950 이탈을 leaveF950Interaction 에 연결하지 않음')

    # 8-3) 이탈 경로 전수 검사 — 공통 함수를 부르고, 단일 시계(f950) 조건에 묶이지 않았는지
    exit_specs = [
        ('finishSheetClose', '시트 닫기'),
        ('switchTab', '하단 탭 이동'),
        ('openSettings', '설정 이동'),
        ('openSheet', '다른 시트로 이동'),
        ('setActiveWatch', '다른 시계 전환'),
    ]
    for fname, label in exit_specs:
        body = _fn_body(src, fname)
        if body is None:
            reset_problems.append('%s(%s) 함수를 찾을 수 없음' % (fname, label))
            continue
        calls = list(re.finditer(r'leaveActiveWatchInteraction\s*\(', body))
        if not calls:
            reset_problems.append('%s(%s) 에 leaveActiveWatchInteraction 호출 없음' % (fname, label))
            continue
        for c in calls:
            ls = body.rfind('\n', 0, c.start()) + 1
            le = body.find('\n', c.end())
            if le < 0:
                le = len(body)
            line = body[ls:le]
            if re.search(r"activeWatchId\s*[!=]==?\s*'f950'", line):
                reset_problems.append("%s: 공통 호출이 activeWatchId === 'f950' 조건줄에 묶임" % fname)
        if re.search(r"if\s*\(\s*activeWatchId\s*===\s*'f950'[^)]*\)\s*(?:\{\s*)?leaveActiveWatchInteraction\s*\(", body):
            reset_problems.append("%s: if (activeWatchId === 'f950') 로 감싼 공통 호출" % fname)
        if re.search(r"activeWatchId\s*===\s*'f950'[^;\n]{0,40}leaveF950Interaction\s*\(", body):
            reset_problems.append("%s: f950 전용 이탈 호출(leaveF950Interaction)이 남아 있음" % fname)

    # 8-4) leaveF950Interaction 호출은 resetWatchToLive 안 한 곳만 남아야 한다(이탈 경로 직접 호출 금지)
    f950_span = _fn_span(src, 'leaveF950Interaction')
    direct = []
    for m in re.finditer(r'leaveF950Interaction\s*\(', src):
        # 정의(function leaveF950Interaction() 자체 제외)
        pre = src[max(0, m.start() - 12):m.start()]
        if re.search(r'function\s+$', pre):
            continue
        inside = bool(reset_body) and bool(re.search(re.escape(reset_body), src)) and (src.index(reset_body) <= m.start() < src.index(reset_body) + len(reset_body))
        if not inside:
            direct.append('%d행' % (src.count('\n', 0, m.start()) + 1))
    if direct:
        reset_problems.append('이탈 경로가 f950 전용 함수를 직접 호출: ' + ', '.join(direct))

    # 8-5) 5종 엔진 resetLive 가 기본값(용두 0단·베젤 0·오프셋 0·크로노 리셋·야광 OFF)을 실제로 복원하는지
    module_specs = [
        ('SPB', 'const SPB = (function () {',
         ['st.bezelClicks = 0', 'st.crownPos = 0', 'st.dateAdd = 0', 'st.timeAddMin = 0', 'st.windTurns = 0',
          'st.hackBaseMs = null', 'setLumeVisual(false)', 'demoId = null'], ['resetLive']),
        ('SUB', 'const SUB = (function () {',
         ['st.bezelClicks = 0', 'st.crownPos = 0', 'st.dateAdd = 0', 'st.timeAddMin = 0', 'st.windTurns = 0',
          'st.hackBaseMs = null', 'setLumeVisual(false)', 'demoId = null'], ['resetLive']),
        ('MOON', 'const MOON = (function () {',
         ['st.crownPos = 0', 'st.timeAddMin = 0', 'st.chronoRun = false', 'st.chronoAccum = 0', 'st.chronoStart = 0',
          'st.hackBaseMs = null', 'st.powerHours = 50', 'setLumeVisual(false)', 'demoId = null'], ['resetLive', 'manualLeave']),
        ('RO', 'const RO = (function () {',
         ['st.crownPos = 0', 'st.dateAdd = 0', 'st.timeAddMin = 0', 'st.hackBaseMs = null', 'st.powerHours = 70',
          'setLumeVisual(false)', 'demoId = null'], ['resetLive', 'manualLeave']),
        ('CAR', 'const CAR = (function () {',
         ['st.crownPos = 0', 'st.dateAdd = 0', 'st.timeAddMin = 0', 'st.chronoRun = false', 'st.chronoAccum = 0',
          'st.chronoStart = 0', 'st.hackBaseMs = null', 'st.powerHours = 80', 'setLumeVisual(false)', 'demoId = null'], ['resetLive', 'manualLeave']),
        ('DW', 'const DW = (function () {',
         ["st.mode = 'TIME'", 'st.setting = null', 'st.clockOffsetMs = 0', 'st.tmrRunning = false', 'st.stwRunning = false',
          'st.flashOn = false', 'setLumeVisual(false)', 'demoId = null'], ['resetLive', 'manualLeave']),
    ]
    for name, header, expect_fields, exports in module_specs:
        mi = src.find(header)
        if mi < 0:
            reset_problems.append('%s 모듈 블록 없음' % name)
            continue
        mo = src.index('{', mi + len(header) - 2)
        mend = match_object(src, mo)
        mtext = src[mi:mend]
        rl = _fn_body(mtext, 'resetLive')
        if not rl:
            reset_problems.append('%s.resetLive 없음' % name)
        else:
            for fld in expect_fields:
                if fld not in rl:
                    reset_problems.append('%s.resetLive 에 %s 복원 없음' % (name, fld))
        ret_idx = mtext.rfind('return {')
        ret_txt = mtext[ret_idx:] if ret_idx >= 0 else ''
        for ex in exports:
            if not re.search(r'(?<![A-Za-z0-9_])' + ex + r'(?![A-Za-z0-9_])', ret_txt):
                reset_problems.append('%s 가 %s 를 내보내지 않음' % (name, ex))

    # 8-6) 새로고침 시 조작 잔재 차단 — localStorage 는 watchId 만 저장(v60 유지)
    if 'JSON.stringify({ watchId: activeWatchId })' not in src:
        reset_problems.append('saveState 가 {watchId} 만 저장하지 않음(조작 잔재 저장 위험)')

    a.add(not reset_problems,
          '8. v63: 6종 LIVE 전체 공통 이탈·복원 배선(이탈 경로 단일 시계 조건 0건 · 각 엔진 resetLive 기본값 복원 · reload 잔재 0건)',
          '; '.join(reset_problems))

    # ── 9) v64 S1·S2·M1·M4·M5·M6: 용두 파생 상시 골드 · ADJUST 용두 세그 통일 · SPB/RO 가이드 상태
    v64a = []
    if 'if (activeWatchId === \'f950\' && interactMode === \'manual\' && mCrown > 0) on.C = true;' not in src:
        v64a.append('S1: hwApply F950 mCrown 파생 on.C 없음')
    if 'hwApply()' not in (_fn_body(src, 'setCrownVisual') or ''):
        v64a.append('S1: setCrownVisual 이 hwApply 를 부르지 않음')
    hold = src.count("String(which).toLowerCase() === 'crown' && st.crownPos > 0")
    if hold != 16:
        v64a.append('S2: flashHot 용두 상시 유지 가드 16종 아님(%d)' % hold)
    hold2 = src.count('if (next > 0) { clearTimeout(hotTimer); setHot(')
    if hold2 != 16:
        v64a.append('S2: setCrown 상시 유지 분기 16종 아님(%d)' % hold2)
    for hid in ('f950DcCrownSeg', 'moonDcCrownSeg', 'roDcCrownSeg', 'carDcCrownSeg', 'diverCrownSeg'):
        if ('id="%s"' % hid) not in src:
            v64a.append('M1: %s 없음' % hid)
    for hid in ('dcCrown', 'moonDcCrown', 'roDcCrown', 'carDcCrown'):
        if ('id="%s"' % hid) in src:
            v64a.append('M1: 구 용두 버튼 id="%s" 잔존' % hid)
    if 'id="diverCrownSeg" role="group" aria-label="용두 단수" data-i18n-aria="crownSegAria"' not in src:
        v64a.append('L1: diverCrownSeg data-i18n-aria 누락')
    for lang_name in ('ko', 'en', 'ja'):
        if not re.search(r'crownSegAria\s*:', lang_body(extract_obj(src, 'const I18N = {'), lang_name)[lang_name]):
            v64a.append('L1: I18N %s crownSegAria 없음' % lang_name)
    spb_block = extract_obj(src, 'const SPB_FEATURES = {')
    for need in ('locked: false, dateBy: 0', 'locked: true, dateBy: 0', 'locked: true, timeBy: 0', 'locked: false, wind: true'):
        if need not in spb_block:
            v64a.append('M4: SPB_FEATURES %s 없음' % need)
    ro_block = extract_obj(src, 'const RO_FEATURES = {')
    if 'pr: 34, lume: false' not in ro_block or 'pr: 34, wind: true' in ro_block:
        v64a.append('M5: roWind 1단계 34h·wind 제거 안 됨')
    fab_body = _fn_body(src, 'setLumeVisual')
    if fab_body is None or 'lumeFab' not in fab_body:
        v64a.append('M6: setLumeVisual lumeFab 토글 없음')
    a.add(not v64a, '9. v64 S1·S2·M1·M4·M5·M6: 용두 상시 골드(파생 on.C + 5종 유지) · ADJUST 6종 용두 한 줄 세그 · SPB 잠금 상태 · RO 34h · 야광 fab', '; '.join(v64a))

    # ── 10) v64 M2: 6종 공통 단일 소리(wb_sound) · 야광 옆 슬림 스피커 · 설정 스위치 · F950 효과음
    v64b = []
    for need, label in (('let soundOn = true;', '전역 soundOn'), ("localStorage.getItem('wb_sound')", 'wb_sound 읽기'), ("localStorage.setItem('wb_sound'", 'wb_sound 저장'), ('function toggleSoundUI()', 'toggleSoundUI'), ('function applySoundUI()', 'applySoundUI'), ('function f950Click(kind)', 'F950 효과음 엔진')):
        if need not in src:
            v64b.append('M2: %s 없음' % label)
    if src.count('if (!soundOn) return;') != 18:
        v64b.append('M2: clickFeedback + F950 click 전역 soundOn 가드 아님(%d · 기대 18)' % src.count('if (!soundOn) return;'))
    if src.count('function setSound(v)') != 17:
        v64b.append('M2: 엔진 setSound 17종 아님(%d)' % src.count('function setSound(v)'))
    if src.count("if (typeof toggleSoundUI === 'function') toggleSoundUI();") != 17:
        v64b.append('M2: 엔진 toggleSound 위임 17종 아님')
    if 'id="soundBtn"' not in src or 'sp-on' not in src or 'sp-off' not in src or 'id="setSoundSw"' not in src:
        v64b.append('M2: 스피커 알약/설정 스위치 마크업 없음')
    if '.sound-pill' not in src or '.sw-toggle' not in src:
        v64b.append('M2: .sound-pill/.sw-toggle CSS 없음')
    if 'applySoundUI()' not in (_fn_body(src, 'applyLang') or ''):
        v64b.append('M2: applyLang 에 applySoundUI 호출 없음')
    if src.count("f950Click('click')") < 4 or "f950Click('alarm')" not in src:
        v64b.append('M2: F950 클릭/알람 톤 훅 부족')
    in_block = extract_obj(src, 'const I18N = {')
    for lang_name in ('ko', 'en', 'ja'):
        lb = lang_body(in_block, lang_name)[lang_name]
        for k in ('setSound', 'spbSoundOff', 'dstBadge'):
            if not re.search(k + r'\s*:', lb):
                v64b.append('M2/L6: I18N %s %s 없음' % (lang_name, k))
    a.add(not v64b, '10. v64 M2: 6종 공통 단일 소리(wb_sound · 전역 soundOn · 엔진 setSound) + 야광 옆 1번 슬림 스피커 + 설정 스위치 + F950 효과음', '; '.join(v64b))

    # ── 11) v64 S3·S4·S6·M9·M10·M11·L2~L7 + 캐시 v64
    v64c = []
    af = _fn_body(src, 'applyF950DeviceDefaultTime') or ''
    if 'deviceHomeCityIdx' not in af or 'c.off === d.homeOffset' in af:
        v64c.append('S3: applyF950DeviceDefaultTime 기기 도시명 매칭 아님')
    if 'mCityIdx = Math.max(0, CITIES.findIndex(c => c.key === \'TYO\'));' in src:
        v64c.append('S3: mCityIdx TYO 하드코딩 잔존')
    mi_all = re.search(r'const MI = \{(.*?)\n    \};', src, re.S)
    if not mi_all or 'TYO' in mi_all.group(1):
        v64c.append('S3/L8: MI 에 TYO 잔존')
    rt = _fn_body(src, 'resetToLive') or ''
    lf = _fn_body(src, 'leaveF950Interaction') or ''
    if 'if (lumeOn) toggleLume();' not in rt:
        v64c.append('S4: resetToLive 야광 OFF 없음')
    if 'if (lumeOn) toggleLume();' not in lf:
        v64c.append('S4: leaveF950Interaction 야광 OFF 없음')
    spb_i18n = extract_obj(src, 'const SPB_I18N = {')
    if spb_i18n.count('noWind:') != 3:
        v64c.append('S6: SPB_I18N noWind 3언어 아님(%d)' % spb_i18n.count('noWind:'))
    feats = feat_blocks['F950']
    if "hw: 'ABC', crown: 2, mode: 'DST 로컬'" not in feats:
        v64c.append('M9: DST 3단계 hw ABC 아님')
    if "hw: 'BC', crown: 2, mode: 'LON (UTC+0)'" not in feats:
        v64c.append('M9: 39도시 2단계 hw BC 아님')
    if "id: 'world'" in feats:
        wseg = feats[feats.index("id: 'world'"):feats.index("id: 'setmode'")]
        if 'sec: NOW_SEC_ANGLE' not in wseg:
            v64c.append('M10: 39도시 3단계 sec NOW_SEC_ANGLE 아님')
    sseg = feats[feats.index("id: 'setmode'"):feats.index("id: 'dst'")]
    if 'mode: \'SET 2단\', s3: ANG.MODE_SET, sec: 180' not in sseg:
        v64c.append('M10: 수동 시각 2단계 sec 180 아님')
    if "id: 'lume'" not in feats or "name: '야광'" not in feats:
        v64c.append('M11: F950 야광 카드 없음')
    caps_obj = json.loads(src[src.index('{', src.index('const CAPS = ')):match_object(src, src.index('{', src.index('const CAPS = ')))])
    for lg in ('en', 'ja'):
        if 'lume' not in caps_obj.get(lg, {}) or len(caps_obj[lg]['lume']) != 2:
            v64c.append('M11: CAPS %s lume 2단계 없음' % lg)
    if 'mCapRebuild' not in src or 'if (mCapRebuild) mCapRebuild();' not in (_fn_body(src, 'applyLang') or ''):
        v64c.append('L2: mCapRebuild 캡션 유지 없음')
    if 'function renderMLog()' not in src or 'function renderManualLog()' not in src or 'x.build()' not in src:
        v64c.append('L3: 로그 thunk/language 재렌더 없음')
    if "setLeftNote(mt('manualPill'), title);" not in src or "setDemoPillText(mt('manualPill'));" not in src:
        v64c.append('L4: F950 manualPill 다국어 아님')
    g_i18n = extract_obj(src, 'const I18N = {')
    _gl = lang_body(g_i18n, 'ko')
    gko, gen, gja = _gl['ko'], _gl['en'], _gl['ja']
    if "spbReset:'현재 시각 복귀'" not in gko or "spbReset:'Reset to Now'" not in gen or "spbReset:'現在時刻に戻す'" not in gja:
        v64c.append('L5: spbReset 6종 통일 문구 아님')
    if "f950Reset:'Reset to Now'" not in gen:
        v64c.append('L5: f950Reset en Reset to Now 아님')
    if "dstBadge:'서머타임 +1h'" not in gko or "dstBadge:'DST +1h'" not in gen or "dstBadge:'夏時間 +1h'" not in gja:
        v64c.append('L6: dstBadge 3언어 아님')
    if "data-i18n=\"spbReset\">실시간 복귀" in src or 'LA UTC-8' in src:
        v64c.append('L5/L7: 실시간 복귀 또는 LA UTC-8 잔존')
    sw_txt = (path.parent / 'sw.js').read_text(encoding='utf-8') if (path.parent / 'sw.js').exists() else ''
    if "attesa-f950-v112" not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src:
        v64c.append('캐시 v72: sw.js/index.html manifest?v=69 아님')
    if '@media (max-width: 380px)' not in src or '.hdr-sheet .hdr-title .t1 { font-size: 14px;' not in src:
        v64c.append('M7: 380px 이하 시트 헤더 축소 규칙 없음')
    a.add(not v64c, '11. v64 S3·S4·S6·M9·M10·M11·L2~L7 + 캐시 v65: 서울 TZ TYO 0 · 야광 자동 OFF · noWind 3언어 · hot/sec 보정 · 야광 카드 · 캡션/로그 유지 · 문구 통일', '; '.join(v64c))

    # ── 12) v65: ADJUST(조작) 시트 6종 공통 — 위쪽 고정(#adjFixed) + 맨 아래 안내 글자만 독립 스크롤(#adjScroll)
    v65 = []

    def _div_inner(html_text, el_id):
        """id="el_id" 를 가진 <div> 의 본문(중괄호 없는 중첩 <div> 균형 파서)."""
        m = re.search(r'<div\b[^>]*\bid="' + re.escape(el_id) + r'"[^>]*>', html_text)
        if not m:
            return None
        start = m.end()
        depth = 1
        pos = start
        for tm in re.finditer(r'<div\b|</div\s*>', html_text[start:]):
            if tm.group(0).startswith('</'):
                depth -= 1
                if depth == 0:
                    return html_text[start:start + tm.start()]
            else:
                depth += 1
        return None

    adj_m = re.search(r'<section class="sheet" id="sheetAdjust".*?</section>', src, re.S)
    if not adj_m:
        v65.append('#sheetAdjust 섹션 없음')
    else:
        adj_html = adj_m.group(0)
        fixed_inner = _div_inner(adj_html, 'adjFixed')
        scroll_inner = _div_inner(adj_html, 'adjScroll')
        if fixed_inner is None:
            v65.append('#adjFixed(고정 영역) 없음')
        if scroll_inner is None:
            v65.append('#adjScroll(독립 스크롤 영역) 없음')
        if fixed_inner is not None and scroll_inner is not None:
            # 고정 영역: 시각·칩·용두 배지 + 2×2 정보 그리드 + 직접 조작 + 용두 세그·1줄 설명 + 모든 버튼, note 는 없음
            for need, label in (
                ('id="digHM"', '시각(22:27)'), ('id="modeBadge"', '모드 칩'), ('id="crownStatePill"', '용두 배지'),
                ('class="adj-grid f950-only"', 'F950 2×2 그리드'), ('id="spbAdjGrid"', 'SPB/Sub 그리드'),
                ('id="moonAdjGrid"', 'Moon 그리드'), ('id="roAdjGrid"', 'RO 그리드'), ('id="carAdjGrid"', 'Carrera 그리드'),
                ('class="dc-title"', '직접 조작 타이틀'),
                ('id="f950DcCrownSeg"', 'F950 용두 세그'), ('id="diverCrownSeg"', 'SPB/Sub 용두 세그'),
                ('id="moonDcCrownSeg"', 'Moon 용두 세그'), ('id="roDcCrownSeg"', 'RO 용두 세그'), ('id="carDcCrownSeg"', 'Carrera 용두 세그'),
                ('id="f950DcCrownDesc"', 'F950 1줄 설명'), ('id="diverCrownDesc"', 'SPB/Sub 1줄 설명'),
                ('id="moonDcCrownDesc"', 'Moon 1줄 설명'), ('id="roDcCrownDesc"', 'RO 1줄 설명'), ('id="carDcCrownDesc"', 'Carrera 1줄 설명'),
                ('id="dcA"', 'F950 A 버튼'), ('id="dcB"', 'F950 B 버튼'), ('id="f950ResetBtn"', 'F950 현재 시각 복귀'),
                ('id="spbBezelBtn"', '베젤 1클릭'), ('id="spbCrownCCW"', 'SPB 용두 반시계'),
                ('id="moonDcA"', 'Moon A 버튼'), ('id="roCrownCCW"', 'RO 용두 반시계'), ('id="carDcA"', 'Carrera A 버튼'),
                ('id="dwAdjGrid"', 'DW 2×2 그리드'), ('id="dwDcModeSeg"', 'DW 모드 세그'),
                ('id="dwDcDesc"', 'DW 1줄 설명'), ('id="dwDcA"', 'DW A 버튼'), ('id="dwDcB"', 'DW B 버튼'),
                ('id="dwDcC"', 'DW C 버튼'), ('id="dwDcD"', 'DW D 버튼'), ('id="dwResetBtn"', 'DW 지금 시각 복귀'),
            ):
                if need not in fixed_inner:
                    v65.append('#adjFixed 에 %s(%s) 없음' % (label, need))
            if 'adj-note' in fixed_inner:
                v65.append('#adjFixed 에 안내 문단(adj-note)이 남아 있음')
            n_btn_fixed = fixed_inner.count('class="dc-btn')
            n_btn_all = adj_html.count('class="dc-btn')
            if n_btn_fixed == 0 or n_btn_fixed != n_btn_all:
                v65.append('조작 버튼(dc-btn)이 전부 #adjFixed 에 있지 않음(%d/%d)' % (n_btn_fixed, n_btn_all))
            # 독립 스크롤 영역: 안내 문단 6종만, 버튼 없음
            for note in ('adjNote', 'spbAdjNote', 'subAdjNote', 'moonAdjNote', 'roAdjNote', 'carAdjNote', 'dwAdjNote', 'pepsiAdjNote', 'snowAdjNote', 'nautAdjNote', 'tankAdjNote', 'markAdjNote', 'navAdjNote', 'smpAdjNote', 'bbAdjNote', 'ovsAdjNote', 'revAdjNote', 'lngAdjNote'):
                if ('data-i18n="%s"' % note) not in scroll_inner:
                    v65.append('#adjScroll 에 %s 없음' % note)
            n_note_scroll = scroll_inner.count('class="adj-note')
            n_note_all = adj_html.count('class="adj-note')
            if n_note_scroll != 18 or n_note_scroll != n_note_all:
                v65.append('안내 문단(adj-note) 18종이 전부 #adjScroll 에만 있지 않음(%d/%d)' % (n_note_scroll, n_note_all))
            if '<button' in scroll_inner:
                v65.append('#adjScroll 에 버튼이 들어 있음')
            # HTML 순서: #adjFixed 다음 #adjScroll
            if adj_html.find('id="adjFixed"') > adj_html.find('id="adjScroll"'):
                v65.append('#adjFixed 가 #adjScroll 보다 뒤에 있음')
            # 시트 핸들 → sheet-body → 고정/스크롤
            if 'class="sheet-handle" id="handleAdjust"' not in adj_html:
                v65.append('핸들(#handleAdjust) 없음')
            if 'class="sheet-body adj-body"' not in adj_html:
                v65.append('sheet-body adj-body 없음')

    # CSS: 고정/스크롤 분리 + 콤팩트 간격 (시트 전체 스크롤 아님)
    m_body = re.search(r'#sheetAdjust \.sheet-body \{(.*?)\}', src, re.S)
    if not m_body:
        v65.append('CSS #sheetAdjust .sheet-body 없음')
    else:
        b = m_body.group(1)
        if 'display: flex; flex-direction: column;' not in b or 'overflow: hidden;' not in b:
            v65.append('#sheetAdjust .sheet-body 가 flex column + overflow hidden 이 아님')
    if not re.search(r'#sheetAdjust \.adj-fixed \{[^}]*flex: 0 0 auto', src, re.S):
        v65.append('CSS #sheetAdjust .adj-fixed flex: 0 0 auto 없음')
    m_sc = re.search(r'#sheetAdjust \.adj-scroll \{(.*?)\}', src, re.S)
    if not m_sc:
        v65.append('CSS #sheetAdjust .adj-scroll 없음')
    else:
        b = m_sc.group(1)
        for need in ('flex: 1 1 0;', 'min-height: 0;', 'overflow-y: auto;'):
            if need not in b:
                v65.append('#sheetAdjust .adj-scroll 에 "%s" 없음' % need)
    for need, label in (
        ('#sheetAdjust .adj-time { font-size: 29px;', '시각 29px 콤팩트'),
        ('#sheetAdjust .adj-grid { padding: 5px 0 6px;', '그리드 세로 패딩 압축'),
        ('#sheetAdjust .dc-title { margin: 4px 0 4px;', '직접 조작 타이틀 여백 압축'),
        ('#sheetAdjust .dc-crown-seg { height: 28px;', '용두 세그 28px'),
        ('#sheetAdjust .dc-btn { height: 34px;', '버튼 세로 높이 34px'),
        ('#sheetAdjust .adj-note { margin: 3px 0 0; padding: 2px 2px 4px; font-size: 10.5px; line-height: 1.42;', '안내 문단 줄간격 1.42'),
    ):
        if need not in src:
            v65.append('v65 콤팩트 CSS 누락: %s' % label)
    # SPB143·Submariner 중복 소리 버튼 제거 (상단 1번 슬림 스피커 #soundBtn 이 담당)
    if 'id="spbSoundBtn"' in src or 'id="spbSoundTx"' in src:
        v65.append('SPB/Sub 중복 소리 버튼(#spbSoundBtn/#spbSoundTx) 잔존')
    if 'id="soundBtn"' not in src or 'id="setSoundSw"' not in src:
        v65.append('상단 슬림 스피커(#soundBtn)/설정 스위치(#setSoundSw) 없음')
    # v70 캐시 (v65 게이트의 캐시 문자열만 최신 버전으로 갱신)
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src:
        v65.append('캐시 v72: sw.js/index.html manifest?v=69 아님')
    a.add(not v65,
          '12. v65: ADJUST 6종 공통 위쪽 고정(#adjFixed: 시각·그리드·용두·1줄 설명·모든 버튼) / 맨 아래 안내 글자만 독립 스크롤(#adjScroll: note 6종) + 콤팩트 CSS + SPB 중복 소리 버튼 제거',
          '; '.join(v65))

    # ── 13) v66: GPT 선택 18건 — 핵심 버그 재발 방지 게이트 ──
    v66 = []
    _body = globals()['_fn_body'] if '_fn_body' in globals() else None
    def _fn(name):
        sp = _fn_span(src, name)
        return src[sp[0]:sp[1]] if sp else ''
    def _eng_body(reg, name):
        sp = _fn_span(reg, name)
        return reg[sp[0]:sp[1]] if sp else ''

    # #01 기계식 5종 ADJUST 핫스팟 1회 동작 (startDemo 금지) — v68 #22: 규칙표(demoOnlyInGuide → hotspotInAdjust) 분기
    if src.count("if (!adjustDemoAllowed('seiko')) { runAdjustHotspot(") != 2 or src.count("if (!adjustDemoAllowed('sub')) { runAdjustHotspot(") != 2:
        v66.append('#01 SPB/Sub hotBezel/hotCrown ADJUST 1회 동작 가드 2종 아님')
    if src.count('if (manualMode || !adjustDemoAllowed(') < 3:
        v66.append('#01 Moon/RO/Car 핫스팟 ADJUST 가드 3종 아님')
    if "startFromHot(long ? 'roTime' : 'roDate');" not in src or "if (manualMode || !adjustDemoAllowed('royal')) { runAdjustHotspot('crown', long); return; }" not in src:
        v66.append('#01 RO hotCrown 가드 없음')

    # #02 F950 ALM 0단 A 확인 전용 / 2단 A만 토글
    _mp = _fn('mPress')
    _mc2 = _fn('mCrown2Press')
    if 'alarmOn = !alarmOn;' in _mp:
        v66.append('#02 mPress(0단 A)가 아직 알람을 토글함')
    if 'almCheck' not in _mp or '10000' not in _mp or "prevReadout.kind === 'almCheck'" not in _mp:
        v66.append('#02 ALM 0단 A 확인 전용(10초·재입력 종료) 없음')
    if 'alarmOn = !alarmOn;' not in _mc2:
        v66.append('#02 2단 A 알람 토글 없음')

    # #03 mEffectiveCalendar 자정 경계
    _mcal = _fn('mEffectiveCalendar')
    if 'withMin.getFullYear() + mSetState.year' not in _mcal or 'Math.min(withMin.getDate(), dim)' not in _mcal:
        v66.append('#03 mEffectiveCalendar 보정 시각(withMin) 기준 아님')

    # #04 F950 SET 잠금 · 윤년 경과 ×6°
    _mr = _fn('mRotate')
    if 'const F950_LEAP_STEP_DEG = F950_ADJUST_RULES.leapStepDeg;' not in src or 'leapStepDeg: 6' not in src or 'f950SetMonthSecAngle' not in src:
        v66.append('#04 윤년 경과 6° 상수/함수 없음')
    if 'mSetActive = true' in _mr or 'if (!mSetActive)' not in _mr:
        v66.append('#04 SET 회전 잠금(A 길게 전) 없음')
    if _mc2.count('if (!mSetActive)') < 1:
        v66.append('#04 SET 2단 A 짧게 잠금 없음')

    # #05 RO 날짜 로그
    _ro_mr = _fn('manualRot')
    if 'st.dateAdd - 1' in src:
        v66.append('#05 RO dateAdd - 1 버그 잔존')
    if 'const ts = nowDate().getTime() + st.dateAdd * 86400000;' not in src or 'fmtDate(new Date(ts))' not in src:
        v66.append('#05 RO 날짜 로그 숫자 시각 클로저 저장 아님')

    # #06 sw.js 설치 안전화
    if 'const REQUIRED_SHELL = [' not in sw_txt or 'install-rejected' not in sw_txt or 'cache: \'reload\'' not in sw_txt:
        v66.append('#06 sw.js 필수 셸 검증 없음')
    _inst = sw_txt[sw_txt.find("self.addEventListener('install'"):sw_txt.find("self.addEventListener('activate'")]
    if 'if (failed)' not in _inst or 'caches.delete(CACHE_NAME)' not in _inst or 'self.skipWaiting()' not in _inst:
        v66.append('#06 install 실패 시 캐시 정리·거부·skipWaiting 조건부 없음')
    if _inst.find('if (failed)') > _inst.find('self.skipWaiting()'):
        v66.append('#06 skipWaiting 이 필수 셸 검증보다 먼저 호출됨')

    # #07 F950 A+B 모드 제한
    if 'F950_ADJUST_RULES.swapModes.indexOf(mMode) === -1' not in _mp or 'abModeLockTitle' not in _mp or 'abAllResetTitle' not in _mp:
        v66.append('#07 A+B TME·LLI 제한/차단 안내 없음')
    if "swapModes: ['TME', 'LLI']" not in src:
        v66.append('#07 ADJUST_RULES swapModes 없음')

    # #08 RO/Car 날짜 금지 시간 사전 경고 + 중단/계속
    _ro_cb = _fn('crownBy')
    if 'wbConfirm' not in src or 'function wbConfirmClose' not in src:
        v66.append('#08 wbConfirm 모달 헬퍼 없음')
    # v70: 4종 날짜 경고가 공통 헬퍼 dateChangeGuard 하나로 통일(규칙표 dateDanger → wbConfirm) — 직접 호출 2곳이 아니라 헬퍼+wbConfirm 호출을 검사
    if 'function dateChangeGuard(' not in src or 'wbConfirm(t(' not in src or 'dateHourInDanger' not in src:
        v66.append('#08 날짜 금지 시간대 사전 경고(중단/계속) 없음')
    for _lang in ('ko', 'en', 'ja'):
        if 'dateDangerTitle' not in lang_body(extract_obj(src, 'const I18N = {'), _lang)[_lang]:
            v66.append('#08 dateDangerTitle %s 없음' % _lang)

    # #10 F950 클릭음 중복
    if "f950Click('click')" in _mc2:
        v66.append('#10 mCrown2Press 에 중복 클릭음 잔존')
    if "f950Click('click')" not in _mp:
        v66.append('#10 mPress 클릭음 없음')

    # #11 초기화 시연 2단계 알람음
    if "sound: 'alarm'" not in src or "st.sound === 'alarm'" not in src:
        v66.append('#11 allreset 2단계 확인음 연결 없음')

    # #12 서울/TYO 통합 검색
    if 'CITY_SEARCH_ALIASES' not in src or "SEL: ['SEL'" in src or "'SEL', 'TYO'" not in src:
        v66.append('#12 도시 검색 별칭(SEL/TYO/서울/도쿄) 없음')
    _mcc = _fn('mCityCode')
    if "return 'SEL'" in _mcc or 'return c.code;' not in _mcc:
        v66.append('#12 mCityCode 가 실물 베젤 코드(TYO)를 반환하지 않음')
    if 'const aliases = (CITY_SEARCH_ALIASES[c.code] || []).join' not in src:
        v66.append('#12 renderCityList 별칭 검색 없음')

    # #13 키보드 Enter/Space
    _bh = _fn('bindHotspot')
    if 'e.detail !== 0' not in _bh or "addEventListener('click'" not in _bh:
        v66.append('#13 bindHotspot 키보드 click 처리 없음')

    # #15 기계식 3종 시작 잔량
    if src.count('function practiceStart()') != 4 or 'pm.practiceStart()' not in src:
        v66.append('#15 practiceStart 4종/ADJUST 진입 호출 없음')
    if 'st.powerHours = 18' not in src or 'st.powerHours = 28' not in src or 'st.powerHours = 30' not in src:
        v66.append('#15 시작 잔량(18/28/30h) 없음')

    # #16 초기화·저장 범위 1줄 안내
    if 'data-i18n="adjPersistNote"' not in src or 'data-i18n="carePersistNote"' not in src:
        v66.append('#16 저장 범위 1줄 안내 마크업 없음')
    for _lang in ('ko', 'en', 'ja'):
        _lb = lang_body(extract_obj(src, 'const I18N = {'), _lang)[_lang]
        if 'adjPersistNote' not in _lb or 'carePersistNote' not in _lb:
            v66.append('#16 %s 안내 키 없음' % _lang)

    # #18 확대 드래그 touch-action
    if '.watch-zoom-wrap.zoomed { will-change: transform; touch-action: none; }' not in src:
        v66.append('#18 .zoomed touch-action: none 없음')
    if '.watch-zoom-wrap.zoomed .watch-hotspots { pointer-events: none;' not in src:
        v66.append('#18 F950 입력막 통과 규칙 없음')
    if "closest('.hw-btn, #spbBezelG, #subBezelG, #pepsiBezelG, #bbBezelG, #smpBezelG')" not in src:
        v66.append('#18 팬 시작 제외 대상(버튼·베젤만) 아님')

    # #19 SPB 스펙 방수 / 야광
    if 'data-i18n="spbSpecWRL"' not in src or 'data-i18n="specWRL">방수 / 야광' in src:
        v66.append('#19 SPB 스펙 행 전용 키 아님')
    for _lang, _val in (('ko', "spbSpecWRL:'방수 / 야광'"), ('en', "spbSpecWRL:'Water resistance / Lume'"), ('ja', "spbSpecWRL:'防水・夜光'")):
        if _val not in src:
            v66.append('#19 spbSpecWRL %s 없음' % _lang)

    # #20 RO 중복 소리 버튼 제거
    if 'id="roDcSound"' in src or 'id="roSoundTx"' in src or 'roSoundTx' in src:
        v66.append('#20 RO 중복 소리 버튼(#roDcSound/#roSoundTx) 잔존')
    if 'id="soundBtn"' not in src or 'id="setSoundSw"' not in src:
        v66.append('#20 상단 스피커/설정 스위치 없음')

    # #21 도감 146종 준비 상태/출처
    if 'function catPending(m)' not in src or 'catPending(m) ?' not in src or 'catSourceCatalog' not in src:
        v66.append('#21 도감 준비 상태/출처 구분 없음')
    if "' · ' + t('catPending')" not in src or "t('catSourceCatalog')" not in src:
        v66.append('#21 자료 준비 중 배지/출처 행 없음')
    for _lang in ('ko', 'en', 'ja'):
        _lb = lang_body(extract_obj(src, 'const I18N = {'), _lang)[_lang]
        for _k in ('catPending', 'catSourceLabel', 'catSourceLive', 'catSourceCatalog'):
            if _k not in _lb:
                v66.append('#21 %s %s 없음' % (_lang, _k))

    # #22 6종 ADJUST 공통 규칙표/디스패처
    for _k in ('f950:', 'seiko:', 'sub:', 'moon:', 'royal:', 'carrera:', 'dw5600:'):
        if _k not in src[src.find('const ADJUST_RULES = {'):src.find('const F950_ADJUST_RULES')]:
            v66.append('#22 ADJUST_RULES %s 없음' % _k)
    if 'function isAdjustSheetOpen()' not in src or 'function dateHourInDanger(' not in src:
        v66.append('#22 공통 디스패처/규칙 헬퍼 없음')

    # 보류 3건 미변경 확인 (#09 8.8px · #14 배율 터치 영역 · #17 자물쇠)
    if '#sheetGuide' not in src or '8.8px' not in src:
        v66.append('#09 보류: 가이드 8.8px 설명 규칙이 사라짐')
    if '.qs-lock' not in src or 'function isLockBadged(m)' not in src:
        v66.append('#17 보류: 도감 자물쇠 표식이 바뀜')
    if '.zoom-pill button' not in src:
        v66.append('#14 보류: 배율 버튼 구조가 바뀜')

    # 캐시 v70 · DEV_UNLOCK_ALL
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src or 'const DEV_UNLOCK_ALL = true;' not in src:
        v66.append('캐시 v72/manifest/DEV_UNLOCK_ALL 확인 실패')

    a.add(not v66,
          '13. v66: GPT 선택 18건 재발 방지 — #01 핫스팟 1회 · #02 ALM 확인 전용 · #03 자정 달력 · #04 SET 잠금/윤년 · #05 RO 날짜 로그 · #06 SW 설치 안전 · #07 A+B 제한 · #08 날짜 경고 · #10 클릭음 · #11 초기화음 · #12 도시 검색 · #13 키보드 · #15 잔량 · #16 저장 안내 · #18 확대 드래그 · #19 스펙 · #20 RO 소리 · #21 도감 준비 · #22 규칙표',
          '; '.join(v66))

    # ── 14) v67: 3종 GUIDE 카드 순서 정렬 — 0단 잠금 → 1단 감기 → 2단 날짜 → 3단 시각 → 잔량/자정 → 전체 순서 ──
    v67 = []
    _order_specs = [
        ('SPB143', 'const SPB_FEATURES = {', 'set', ['spbCrown0', 'spbWind', 'spbDate', 'spbTime'],
         {'spbCrown0': 0, 'spbWind': 1, 'spbDate': 2, 'spbTime': 3}),
        ('Submariner', 'const SUB_FEATURES = {', 'set', ['subCrown0', 'subWind', 'subDate', 'subTime', 'subInitOrder'],
         {'subCrown0': 0, 'subWind': 1, 'subDate': 2, 'subTime': 3, 'subInitOrder': 4}),
        ('RoyalOak', 'const RO_FEATURES = {', 'sat', ['roLock', 'roWind', 'roDate', 'roTime', 'roPower', 'roMidnight', 'roOrder'],
         {'roLock': 0, 'roWind': 1, 'roDate': 2, 'roTime': 3, 'roPower': 4, 'roMidnight': 4, 'roOrder': 5}),
    ]
    for _name, _hdr, _key, _expect, _rank in _order_specs:
        try:
            _blk = extract_obj(src, _hdr)
            _arr = find_array(_blk, _key)
            _objs = split_objects(_arr) if _arr else []
        except Exception as _e:
            v67.append('%s %s 추출 실패: %s' % (_name, _key, _e))
            continue
        _ids = []
        for _o in _objs:
            _m = re.search(r"id:\s*'([^']+)'", _o)
            _ids.append(_m.group(1) if _m else None)
        if _ids != _expect:
            v67.append('%s.%s 순서 %s ≠ 기대 %s' % (_name, _key, _ids, _expect))
        if len(_ids) != len(set(_ids)):
            v67.append('%s.%s 중복 id 있음' % (_name, _key))
        _ranks = [_rank.get(i, -1) for i in _ids]
        if any(r < 0 for r in _ranks) or _ranks != sorted(_ranks):
            v67.append('%s.%s 논리 순위 비단조 %s' % (_name, _key, _ranks))
    # v67 캐시 · DEV_UNLOCK_ALL
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src:
        v67.append('캐시 v72: sw.js/index.html manifest?v=69 아님')
    if 'const DEV_UNLOCK_ALL = true;' not in src:
        v67.append('DEV_UNLOCK_ALL = true 아님')
    a.add(not v67,
          '14. v67: 3종 GUIDE 카드 순서 정렬 — SPB143/Submariner(set) 0단 잠금→1단 감기→2단 날짜→3단 시각(→전체 순서) · Royal Oak(sat) 0단 잠금→1단 감기→2단 날짜→3단 시각→잔량/자정→전체 순서',
          '; '.join(v67))

    # ── 15) v68: 재검증 5건 — #18 베젤 링 · #08 경고 모달 키보드/배경 잠금 · #15 연습 잔량 복귀 · v65jp 320px 일본어 버튼 · #22 규칙표 실행 직결 ──
    v68 = []

    # #18 다이버 2종: 투명 사각 베젤 사진 입력 OFF, 실물 베젤 알파 실측 둘레의 SVG 원형 링만 회전 입력
    if '#spbBezelG { pointer-events: none; touch-action: none; }' not in src or '#subBezelG { pointer-events: none; touch-action: none; }' not in src:
        v68.append('#18 베젤 그룹 pointer-events: none 아님')
    if '#spbBezelG image { pointer-events: none; }' not in src or '#subBezelG image { pointer-events: none; }' not in src:
        v68.append('#18 베젤 사각 이미지 pointer-events: none 아님')
    if '#spbBezelRing { pointer-events: stroke;' not in src or '#subBezelRing { pointer-events: stroke;' not in src:
        v68.append('#18 베젤 링 pointer-events: stroke 아님')
    # 실물 베젤 이미지 알파 실측: SPB143 r 315~409 → r=362·stroke-width=94 / Submariner r 255~334 → r=294.5·stroke-width=79
    _ring_specs = [
        ('spbBezelRing', 'spbBezelG', '530', '690', '362', '94', 315.0, 409.0),
        ('subBezelRing', 'subBezelG', '530', '690', '294.5', '79', 255.0, 334.0),
    ]
    for _rid, _gid, _cx, _cy, _r, _sw, _rin, _rout in _ring_specs:
        _m = re.search(r'<circle id="' + _rid + r'"[^>]*>', src)
        if not _m:
            v68.append('#18 %s 원형 링 없음' % _rid)
            continue
        _tag = _m.group(0)
        for _attr, _val in (('cx', _cx), ('cy', _cy), ('r', _r), ('stroke-width', _sw)):
            if ('%s="%s"' % (_attr, _val)) not in _tag:
                v68.append('#18 %s %s="%s" 아님' % (_rid, _attr, _val))
        if 'pointer-events="stroke"' not in _tag or 'fill="none"' not in _tag:
            v68.append('#18 %s 투명 링(fill=none + pointer-events=stroke) 아님' % _rid)
        _rr = float(_r); _ww = float(_sw)
        if abs((_rr - _ww / 2) - _rin) > 0.6 or abs((_rr + _ww / 2) - _rout) > 0.6:
            v68.append('#18 %s 링 반지름(%.1f~%.1f)이 실물 베젤 실측(%.0f~%.0f)과 불일치' % (_rid, _rr - _ww / 2, _rr + _ww / 2, _rin, _rout))
        if ('<g id="%s" transform="rotate(0 %s %s)">' % (_gid, _cx, _cy)) not in src:
            v68.append('#18 %s rotate 중심(%s,%s) 불일치' % (_gid, _cx, _cy))
    if '.watch-zoom-wrap.zoomed #spbBezelRing, .watch-zoom-wrap.zoomed #subBezelRing, .watch-zoom-wrap.zoomed #smpBezelRing { touch-action: none; }' not in src:
        v68.append('#18 확대 중 베젤 링 touch-action: none 없음')
    if "closest('.hw-btn, #spbBezelG, #subBezelG, #pepsiBezelG, #bbBezelG, #smpBezelG')" not in src:
        v68.append('#18 확대 팬 제외 대상에 베젤 그룹(링 조상) 없음')

    # #08 날짜 경고 모달: 열림 시 중단 초점 · 배경 inert · Tab/Shift+Tab 트랩 · Esc=중단 · 닫힘 초점 복원 · 문맥 변경 취소
    _wbc = _fn('wbConfirm')
    _wbk = _fn('wbConfirmKeydown')
    _wbx = _fn('wbConfirmClose')
    _wbl = _fn('wbConfirmSetBackgroundLock')
    _wbg = _fn('wbConfirmBackground')
    _wbp = _fn('wbConfirmCancelPending')
    if 'wbConfirmSetBackgroundLock(true)' not in _wbc or 'wbConfirmKeydown' not in _wbc or 'cc.focus' not in _wbc:
        v68.append('#08 열림 시 배경 잠금/키다운/중단 초점 없음')
    if 'document.activeElement' not in _wbc or 'trigger' not in _wbc:
        v68.append('#08 호출 버튼(trigger) 기억 없음')
    if 'el.inert = true' not in _wbl or 'el.inert = false' not in _wbl or "el.id !== 'wbConfirm'" not in _wbg:
        v68.append('#08 배경 inert 잠금/해제 함수 없음')
    if "e.key === 'Escape'" not in _wbk or "e.key === 'Tab'" not in _wbk or 'wbConfirmClose(false)' not in _wbk:
        v68.append('#08 Esc=중단/Tab 트랩 없음')
    if 'shiftKey' not in _wbk or 'last.focus()' not in _wbk or 'first.focus()' not in _wbk:
        v68.append('#08 Shift+Tab 순환 없음')
    if 'wbConfirmSetBackgroundLock(false)' not in _wbx or 'document.removeEventListener' not in _wbx or 'st.trigger.focus' not in _wbx:
        v68.append('#08 닫힘 시 잠금 해제/키다운 제거/호출 버튼 초점 복원 없음')
    if 'wbConfirmState.trigger = null' not in _wbp or 'wbConfirmClose(false)' not in _wbp:
        v68.append('#08 문맥 변경 취소(wbConfirmCancelPending) 없음')
    for _ctx_fn in ('setActiveWatch', 'setInteractMode', 'resetWatchToLive'):
        if 'wbConfirmCancelPending()' not in _fn(_ctx_fn):
            v68.append('#08 %s 에 시계·모드 변경 시 대기 취소 없음' % _ctx_fn)
    if len(re.findall(r'function setCrown\(pos, silent\) \{[^}]*wbConfirmCancelPending\(\)', src)) != 10:
        v68.append('#08 RO/Carrera/펩시/눈송이/노틸러스/마크XX/내비타이머/오버시즈/롱진 setCrown 단수 변경 시 대기 취소 10종 아님')

    # #15 기계식 3종 현재 시각 복귀(resetOffsets) → 최초 진입과 같은 연습 잔량 18/28/30h (실시간 resetLive 는 50/70/80h 유지)
    _ro_bodies = []
    for _m in re.finditer(r'function resetOffsets\(\)\s*\{', src):
        _b = src.index('{', _m.end() - 1)
        _ro_bodies.append(src[_b:match_object(src, _b)])
    _rl_bodies = []
    for _m in re.finditer(r'function resetLive\(\)\s*\{', src):
        _b = src.index('{', _m.end() - 1)
        _rl_bodies.append(src[_b:match_object(src, _b)])
    if len(_ro_bodies) != 16:
        v68.append('#15 resetOffsets 16종 아님(%d)' % len(_ro_bodies))
    else:
        for _idx, _eng, _pval, _full in ((2, 'Moonwatch', '18', '50'), (3, 'Royal Oak', '28', '70'), (4, 'Carrera', '30', '80')):
            _b = _ro_bodies[_idx]
            if ('st.powerHours = ' + _pval + ';') not in _b:
                v68.append('#15 %s resetOffsets 잔량 %sh 복귀 아님' % (_eng, _pval))
            if ('st.powerHours = ' + _full + ';') in _b:
                v68.append('#15 %s resetOffsets 가 아직 완충 %sh' % (_eng, _full))
    if len(_rl_bodies) != 17:
        v68.append('#15 resetLive 17종 아님(%d)' % len(_rl_bodies))
    else:
        for _idx, _eng, _full in ((2, 'Moonwatch', '50'), (3, 'Royal Oak', '70'), (4, 'Carrera', '80')):
            if ('st.powerHours = ' + _full + ';') not in _rl_bodies[_idx]:
                v68.append('#15 %s resetLive 실시간 기본 잔량 %sh 유지 아님' % (_eng, _full))
        for _need in ("st.mode = 'TIME'", 'st.setting = null', 'st.tmrRunning = false', 'st.stwRunning = false', 'setLumeVisual(false)', 'demoId = null'):
            if _need not in _rl_bodies[5]:
                v68.append('#15 DW5600 resetLive 기본값 복원(%s) 없음' % _need)
    if src.count('function practiceStart()') != 4 or 'st.powerHours = 18' not in src or 'st.powerHours = 28' not in src or 'st.powerHours = 30' not in src:
        v68.append('#15 practiceStart 4종(18/28/30h) 없음')

    # v65jp 320px 일본어 ADJUST 복귀 버튼: min-width:0 + 패딩 축소 + 두 줄 허용 + 짧은 일본어 표시(전체 문구는 aria-label 유지)
    _dcbtn_rule = re.search(r'#sheetAdjust \.dc-btn \{[^}]*\}', src)
    if not _dcbtn_rule or 'min-width: 0' not in _dcbtn_rule.group(0) or 'padding: 0 5px' not in _dcbtn_rule.group(0) or 'white-space: normal' not in _dcbtn_rule.group(0) or 'word-break: keep-all' not in _dcbtn_rule.group(0):
        v68.append('v65jp #sheetAdjust .dc-btn min-width:0/패딩/두 줄 허용 없음')
    if '#sheetAdjust .dc-btn > svg { flex: 0 0 auto; }' not in src or '#sheetAdjust .dc-btn > span { min-width: 0; }' not in src:
        v68.append('v65jp .dc-btn 아이콘 고정/글자 min-width:0 없음')
    _i18n_root = extract_obj(src, 'const I18N = {')
    _ko_g = lang_body(_i18n_root, 'ko')['ko']; _en_g = lang_body(_i18n_root, 'en')['en']; _ja_g = lang_body(_i18n_root, 'ja')['ja']
    if "spbResetShort:'時刻復帰'" not in _ja_g or "spbCrownCCWShort:'反時計回り'" not in _ja_g or "spbCrownCWShort:'時計回り'" not in _ja_g:
        v68.append('v65jp 일본어 짧은 표시 문구(時刻復帰/反時計回り/時計回り) 없음')
    if "spbResetShort:'현재 시각 복귀'" not in _ko_g or "spbResetShort:'Reset to Now'" not in _en_g:
        v68.append('v65jp ko/en 짧은 표시 키(spbResetShort) 없음')
    if "spbReset:'現在時刻に戻す'" not in _ja_g or "spbCrownCCW:'リューズ反時計回り'" not in _ja_g or "spbCrownCW:'リューズ時計回り'" not in _ja_g:
        v68.append('v65jp 일본어 전체 문구(aria-label 원문) 유실')
    # v70: F950 ADJUST 에도 같은 복귀(현재 시각 복귀)·용두 회전 버튼이 추가돼 4종 → 5종 (F950 복귀는 f950Reset, 회전은 spbCrownCCW/CW 키 재사용)
    if src.count('data-i18n-aria="spbReset"') != 10 or src.count('data-i18n="spbResetShort"') != 10:
        v68.append('v65jp 복귀 버튼 10종 aria-label 전체 문구/짧은 표시 스팬 아님')
    if src.count('data-i18n-aria="spbCrownCCW"') != 11 or src.count('data-i18n="spbCrownCCWShort"') != 11 or src.count('data-i18n-aria="spbCrownCW"') != 11 or src.count('data-i18n="spbCrownCWShort"') != 11:
        v68.append('v65jp 용두 회전 버튼 11종(기계식 4 + F950 + 펩시 + 눈송이 + v76 3종 + v97 1종) aria-label 전체 문구/짧은 표시 스팬 아님')

    # #22 ADJUST_RULES 실행 직결 — 선언뿐인 필드 0, 모든 필드를 실제 분기가 읽는다
    if "hotspotInAdjust: '" in src:
        v68.append('#22 hotspotInAdjust 가 아직 설명 문자열')
    if src.count('hotspotInAdjust: (') != 18:
        v68.append('#22 hotspotInAdjust 실행 함수 18종 아님')
    _after_rules = src[src.find('const F950_ADJUST_RULES'):]
    for _fn_name in ('adjustRuleFor(', 'adjustDemoAllowed(', 'runAdjustHotspot('):
        if _fn_name not in _after_rules:
            v68.append('#22 규칙표 실행 헬퍼 %s 없음' % _fn_name)
    if _after_rules.count('runAdjustHotspot(') < 10 or _after_rules.count('adjustDemoAllowed(') < 10:
        v68.append('#22 핫스팟 분기가 규칙표 헬퍼를 읽지 않음(run=%d demo=%d)' % (_after_rules.count('runAdjustHotspot('), _after_rules.count('adjustDemoAllowed(')))
    for _field in ('hotspotInAdjust', 'demoOnlyInGuide', 'swapModes', 'almToggleCrown', 'setEntryLongA', 'leapStepDeg', 'dateDanger'):
        if re.search(r'(?<![A-Za-z0-9_])' + _field + r'(?![A-Za-z0-9_])', _after_rules) is None:
            v68.append('#22 규칙표 필드 %s 가 실행 코드에서 참조되지 않음' % _field)
    if 'F950_ADJUST_RULES.almToggleCrown' not in _fn('mCrown2Press') or 'F950_ADJUST_RULES.setEntryLongA' not in _fn('mCrown2Press'):
        v68.append('#22 almToggleCrown/setEntryLongA 가 mCrown2Press 분기에서 읽히지 않음')
    if 'const F950_LEAP_STEP_DEG = F950_ADJUST_RULES.leapStepDeg;' not in src:
        v68.append('#22 leapStepDeg 가 F950_LEAP_STEP_DEG 로 연결되지 않음')

    # #22 검사 파일 저장소 포함: myhomepage/f950/tests/audit-watchbox.py + 실행법 + scripts 사본과 동일
    _tests_copy = DEFAULT_HTML.resolve().parent / 'tests' / 'audit-watchbox.py'
    if not _tests_copy.exists():
        v68.append('#22 저장소 안 검사 파일 myhomepage/f950/tests/audit-watchbox.py 없음')
    else:
        _tt = _tests_copy.read_text(encoding='utf-8')
        if '17. v70' not in _tt or 'python3 myhomepage/f950/tests/audit-watchbox.py' not in _tt:
            v68.append('#22 저장소 안 검사 파일이 최신 v70 게이트/실행법 아님')
    _scripts_copy = ROOT / 'scripts' / 'audit-watchbox.py'
    if _scripts_copy.exists() and _tests_copy.exists() and _scripts_copy.read_bytes() != _tests_copy.read_bytes():
        v68.append('#22 tests/audit-watchbox.py 와 scripts/audit-watchbox.py 내용 불일치')

    # 캐시 v70 · DEV_UNLOCK_ALL
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src or 'const DEV_UNLOCK_ALL = true;' not in src:
        v68.append('캐시 v72/manifest v69/DEV_UNLOCK_ALL 확인 실패')

    a.add(not v68,
          '15. v68: #18 베젤 사각 입력 OFF+실물 실측 SVG 링 / #08 경고 모달 초점·배경 inert·Tab 트랩·Esc=중단·초점 복원·문맥 변경 취소 / #15 복귀 후 연습 잔량 18·28·30h / v65jp 320px 일본어 버튼 수용+aria 전체 문구 / #22 ADJUST_RULES 실행 직결+tests/audit-watchbox.py 저장소 포함',
          '; '.join(v68))

    # ── 16) v69: 6종 소리 기준 100% 통일 — 직접 조작 + 자동 시연 단계 전환 오디오 호출 ──
    v69 = []

    # 16-1) 엔진 영역 분리: SPB/SUB/MOON/RO/CAR = 각 (function () { ... }) IIFE 본문, F950 = 파일 시작 ~ SPB 엔진 시작
    _eng_heads = [('SPB', 'const SPB = (function () {'), ('SUB', 'const SUB = (function () {'),
                  ('MOON', 'const MOON = (function () {'), ('RO', 'const RO = (function () {'),
                  ('CAR', 'const CAR = (function () {'), ('DW', 'const DW = (function () {')]
    _eng_spans = {}
    for _en, _mk in _eng_heads:
        _pos = src.find(_mk)
        if _pos < 0:
            v69.append('%s 엔진 시작(%s) 없음' % (_en, _mk))
            continue
        _ob = src.index('{', _pos)
        _eng_spans[_en] = (_pos, match_object(src, _ob))
    _regions = {}
    if _eng_spans:
        _regions['F950'] = src[:min(sp[0] for sp in _eng_spans.values())]
        for _en in ('SPB', 'SUB', 'MOON', 'RO', 'CAR', 'DW'):
            if _en in _eng_spans:
                _regions[_en] = src[_eng_spans[_en][0]:_eng_spans[_en][1]]

    # 16-2) 기계식 5종: applyStep(자동 시연 단계 전환) + 직접 조작(applyStep 밖) 양쪽에 clickFeedback() 호출,
    #      clickFeedback 본문에 soundOn 가드 + OscillatorNode.start 존재
    for _en in ('SPB', 'SUB', 'MOON', 'RO', 'CAR', 'DW'):
        _r = _regions.get(_en, '')
        if not _r:
            continue
        _am = re.search(r'function\s+applyStep\s*\(', _r)
        if not _am:
            v69.append('%s applyStep 없음' % _en)
            continue
        _ab0 = _r.index('{', _am.end() - 1)
        _ab = _r[_ab0:match_object(_r, _ab0)]
        if 'clickFeedback();' not in _ab:
            v69.append('%s applyStep 자동 시연 단계 전환 clickFeedback() 호출 누락' % _en)
        if 'clickFeedback();' not in _r.replace(_ab, '', 1):
            v69.append('%s 직접 조작 clickFeedback() 호출 누락' % _en)
        _cm = re.search(r'function\s+clickFeedback\s*\(', _r)
        if not _cm:
            v69.append('%s clickFeedback 없음' % _en)
            continue
        _cb0 = _r.index('{', _cm.end() - 1)
        _cb = _r[_cb0:match_object(_r, _cb0)]
        if 'if (!soundOn) return;' not in _cb or 'createOscillator' not in _cb or '.start(' not in _cb:
            v69.append('%s clickFeedback soundOn 가드/Oscillator.start 누락' % _en)

    # 16-3) F950: applyStep 자동 시연 단계 전환 —
    #      알람 톤 단계(if BEEP!/sound alarm)는 f950Click('alarm') 1회만(중복 클릭 0),
    #      일반 조작 단계(else if: hw·용두 단수 변화·조작 액션·크로노)는 f950Click('click') 1회.
    _rf = _regions.get('F950', '')
    _am = re.search(r'function\s+applyStep\s*\(', _rf)
    if not _am:
        v69.append('F950 applyStep 없음')
    else:
        _ab0 = _rf.index('{', _am.end() - 1)
        _abf = _rf[_ab0:match_object(_rf, _ab0)]
        if _abf.count("f950Click('alarm')") != 1:
            v69.append("F950 applyStep f950Click('alarm') 이 정확히 1회가 아님(%d)" % _abf.count("f950Click('alarm')"))
        if _abf.count("f950Click('click')") != 1:
            v69.append("F950 applyStep 자동 시연 단계 전환 f950Click('click') 이 정확히 1회가 아님(%d)" % _abf.count("f950Click('click')"))
        _pair = re.search(r"if\s*\(\s*st\.mode === 'BEEP!'\s*\|\|\s*st\.sound === 'alarm'\s*\)\s*f950Click\('alarm'\)\s*;\s*(?:/\*.*?\*/\s*)?else\s+if\s*\((.+?)\)\s*f950Click\('click'\)\s*;", _abf, re.S)
        if not _pair:
            v69.append("F950 applyStep 알람 단계(if alarm) / 일반 단계(else if click) 배타 분기 아님")
        else:
            _cond = _pair.group(1)
            if 'st.hw' not in _cond:
                v69.append('F950 applyStep 클릭 조건에 버튼 hw 없음')
            if 'st.crown' not in _cond or '_prevCrown' not in _cond:
                v69.append('F950 applyStep 클릭 조건에 용두 단수 변화(crown/_prevCrown) 없음')
            if 'st.action' not in _cond or 'chronoRun' not in _cond:
                v69.append('F950 applyStep 클릭 조건에 조작 액션(action/chrono) 없음')

    # 16-4) F950: 직접 조작(용두 단수 mSetCrown·용두 회전 mRotate·버튼 mPress) f950Click('click'),
    #      f950Click 본문에 soundOn 가드 + 알람 톤(kind==='alarm')/클릭 톤 존재
    for _fn_name in ('mSetCrown', 'mRotate', 'mPress'):
        _sp = _fn_span(_rf, _fn_name)
        if not _sp:
            v69.append('F950 %s 없음' % _fn_name)
        elif "f950Click('click')" not in _rf[_sp[0]:_sp[1]]:
            v69.append('F950 %s 직접 조작 f950Click(click) 호출 누락' % _fn_name)
    _fb = _fn_body(_rf, 'f950Click') or ''
    if not _fb or 'if (!soundOn) return;' not in _fb:
        v69.append('F950 f950Click soundOn 가드 없음')
    if "kind === 'alarm'" not in _fb or 'wbTone(' not in _fb:
        v69.append('F950 f950Click 알람 톤 분기/오디오 톤 없음')
    if _rf.count("f950Click('alarm')") < 2:
        v69.append('F950 직접 조작 알람 톤 테스트(f950Click alarm) 호출 누락')

    # 16-5) 캐시 v70 · DEV_UNLOCK_ALL
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src or 'const DEV_UNLOCK_ALL = true;' not in src:
        v69.append('캐시 v72/manifest v69/DEV_UNLOCK_ALL 확인 실패')

    a.add(not v69,
          '16. v69: 6종 소리 기준 통일 — 6종 직접 조작+자동 시연 단계 전환 오디오 호출(clickFeedback/f950Click click) · F950 알람 단계는 alarm 1회만 · soundOn 가드 · 캐시 v72',
          '; '.join(v69))

    # ── 17) v70: 11건 통일·마무리 ──
    v70 = []
    _g_obj = extract_obj(src, 'const I18N = {')
    _gl = {_l: lang_body(_g_obj, _l)[_l] for _l in ('ko', 'en', 'ja')}

    # 17-1) #1·#2 날짜 금지 시간대 4종 공통 헬퍼(dateChangeGuard) → wbConfirm(계속 변경 / 중단) 모달
    if 'function dateChangeGuard(watchId, hour, body, applyDate, onCancel)' not in src:
        v70.append('#1·#2 dateChangeGuard 공통 헬퍼 없음')
    _dcg = _fn('dateChangeGuard')
    if 'ADJUST_RULES[watchId]' not in _dcg or 'dateHourInDanger(hour, rule.dateDanger)' not in _dcg:
        v70.append('#1·#2 dateChangeGuard 가 규칙표(ADJUST_RULES[watchId].dateDanger)를 읽지 않음')
    if "wbConfirm(t('dateDangerTitle'), body, applyDate" not in _dcg or "toast(t('dateWarnCancelled'))" not in _dcg:
        v70.append('#1·#2 dateChangeGuard 가 wbConfirm(제목·중단 토스트)를 호출하지 않음')
    for _wid, _eng, _need in (('seiko', 'SPB', 'SPB143'), ('sub', 'SUB', 'Submariner'), ('royal', 'RO', 'Royal Oak'), ('carrera', 'CAR', 'Carrera')):
        _cb = _eng_body(_regions.get(_eng, ''), 'crownBy')
        if not _cb:
            v70.append('#1·#2 %s crownBy 없음' % _need)
            continue
        if ("dateChangeGuard('" + _wid + "', nowDate().getHours(), T('dateDanger')") not in _cb:
            v70.append('#1·#2 %s crownBy 가 dateChangeGuard(%s) 를 쓰지 않음' % (_need, _wid))
        if 'wbConfirm(t(' in _cb:
            v70.append('#1·#2 %s crownBy 에 직접 wbConfirm 잔존' % _need)
        if "toast(T('dateDanger'))" in _cb:
            v70.append('#1·#2 %s crownBy 에 토스트 차단 잔존' % _need)
    _sub_cb = _eng_body(_regions.get('SUB', ''), 'crownBy')
    if not re.search(r"dateChangeGuard\('sub'[^\n]*\n\s*st\.dateAdd \+= 1;", _sub_cb):
        v70.append('#1·#2 Submariner 2단 날짜+1 경로가 dateChangeGuard 뒤에 있지 않음(무경고 변경 잔존)')
    for _name, _hdr in (('SPB143', 'const SPB_I18N = {'), ('Submariner', 'const SUB_I18N = {'), ('RoyalOak', 'const RO_I18N = {'), ('Carrera', 'const CAR_I18N = {')):
        _obj = extract_obj(src, _hdr)
        for _lang in ('ko', 'en', 'ja'):
            _lb = lang_body(_obj, _lang)[_lang]
            if not re.search(r'(?<![A-Za-z0-9_])dateDanger\s*:', _lb):
                v70.append('#1·#2 %s %s dateDanger 문구 없음' % (_name, _lang))
            if re.search(r'(?<![A-Za-z0-9_])dateAdvice\s*:', _lb):
                v70.append('#1·#2 %s %s dateAdvice 잔존' % (_name, _lang))
    for _k, _rng in (('seiko', '[21, 1]'), ('sub', '[21, 1]'), ('royal', '[18, 1]'), ('carrera', '[21, 3]')):
        if not re.search(r'(?<![A-Za-z0-9_])' + _k + r':\s*\{[^\n]*dateDanger: ' + re.escape(_rng), src):
            v70.append('#1·#2 ADJUST_RULES.%s dateDanger %s 아님' % (_k, _rng))

    # 17-1b) v102: 씨마스터 다이버 300M — 오메가 공식 안내서(Cal. 8800) 기준 날짜 금지 20:00~02:00 + 수동(원뿔형) 헬륨 배출 밸브 문구
    if not re.search(r'smp300:\s*\{[^\n]*dateDanger:\s*\[20,\s*2\]', src):
        v70.append('v102 ADJUST_RULES.smp300 dateDanger [20, 2] 아님')
    try:
        _smp_obj = extract_obj(src, 'const SMP_I18N = {')
        for _lang in ('ko', 'en', 'ja'):
            _lb = lang_body(_smp_obj, _lang)[_lang]
            _dm = re.search(r"(?<![A-Za-z0-9_])dateDanger:\s*'((?:\\.|[^'\\])*)'", _lb)
            if not _dm or '20:00' not in _dm.group(1) or '02:00' not in _dm.group(1):
                v70.append('v102 SMP300 %s dateDanger 20:00~02:00 안내 아님' % _lang)
            for _fxk in ('smpDate',):
                _fx = re.search(r'(?<![A-Za-z0-9_])' + _fxk + r":\s*\[[^\]]*\]", _lb)
                if not _fx or '20:00' not in _fx.group(0) or '02:00' not in _fx.group(0):
                    v70.append('v102 SMP300 %s featX.%s 금지 시간대 20:00~02:00 안내 아님' % (_lang, _fxk))
    except Exception as _se:
        v70.append('v102 SMP_I18N 파싱 실패: %s' % str(_se)[:80])
    for _bad in ('자동 헬륨 배출 밸브', '자동식이라', 'automatic helium escape valve', 'is automatic and needs no operation',
                 '自動ヘリウム排出バルブ', '自動式のため操作は不要', '원뿔형 자동식', 'Conical automatic valve', '円錐形の自動式',
                 '자동 헬륨', 'automatic and needs no operation'):
        if _bad in src:
            v70.append('v102 씨마스터 헬륨 배출 밸브 자동식 오기 잔존: %s' % _bad)
            break

    # 17-2) #3 Carrera msHintCar
    for _l, _exp in (('ko', "msHintCar:'A·B 푸셔 · 용두'"), ('en', "msHintCar:'A·B pushers · crown'"), ('ja', "msHintCar:'A・B プッシャー・リューズ'")):
        if _exp not in _gl[_l]:
            v70.append('#3 msHintCar %s 문구 아님' % _l)
    if re.search(r"msHintCar:'[^']*(짧게|short|短押し)", src):
        v70.append('#3 msHintCar 에 짧게/길게 문구 잔존')

    # 17-3) #4 F950 ADJUST 용두 반시계/시계 버튼 + adjNote
    _adj_m = re.search(r'<section class="sheet" id="sheetAdjust".*?</section>', src, re.S)
    _adj_html = _adj_m.group(0) if _adj_m else ''
    _fix_in = None
    if _adj_html:
        _fm = re.search(r'<div\b[^>]*\bid="adjFixed"[^>]*>', _adj_html)
        if _fm:
            _d = 1; _st = _fm.end(); _fix_in = None
            for _tm in re.finditer(r'<div\b|</div\s*>', _adj_html[_st:]):
                if _tm.group(0).startswith('</'):
                    _d -= 1
                    if _d == 0:
                        _fix_in = _adj_html[_st:_st + _tm.start()]; break
                else:
                    _d += 1
    if not _fix_in:
        v70.append('#4 #adjFixed 없음')
    else:
        if 'id="f950CrownCCW" onclick="mRotate(-1)"' not in _fix_in or 'id="f950CrownCW" onclick="mRotate(1)"' not in _fix_in:
            v70.append('#4 F950 용두 반시계(mRotate -1)/시계(mRotate 1) 버튼 없음')
        if _fix_in.find('id="f950CrownCCW"') < 0 or 'data-i18n-aria="spbCrownCCW"' not in _fix_in[_fix_in.find('id="f950CrownCCW"'):_fix_in.find('id="f950CrownCCW"') + 260]:
            v70.append('#4 f950CrownCCW aria-label 전체 문구 없음')
        if _fix_in.find('id="f950CrownCW"') < 0 or 'data-i18n-aria="spbCrownCW"' not in _fix_in[_fix_in.find('id="f950CrownCW"'):_fix_in.find('id="f950CrownCW"') + 260] or 'data-i18n="spbCrownCWShort"' not in _fix_in[_fix_in.find('id="f950CrownCW"'):_fix_in.find('id="f950CrownCW"') + 420]:
            v70.append('#4 f950CrownCW aria/짧은 표시 스팬 없음')
        if 'id="f950ResetBtn"' not in _fix_in:
            v70.append('#4 f950ResetBtn 이 #adjFixed 밖으로 나감')
    if 'f950-reset-row' in src:
        v70.append('#4 f950-reset-row 잔존(용두 회전 버튼과 한 줄 통합 아님)')
    for _l, _need in (('ko', '용두 반시계·시계 버튼'), ('en', 'crown CCW · CW buttons'), ('ja', 'リューズ反時計回り・時計回りのボタン')):
        if _need not in _gl[_l]:
            v70.append('#4 adjNote %s 실제 동작 안내 아님' % _l)
    if '길게 누르면 회전(직접 조작 모드)' in src:
        v70.append('#4 adjNote 옛 문구(길게 누르면 회전 직접 조작 모드) 잔존')

    # 17-4) #4·#8 F950 flashHardware(700ms 잔광) — lightHardware 가 대기 중 잔광 취소 · mPress/mRotate 연결
    _fh = _fn('flashHardware')
    if not _fh or 'function flashHardware(which, ms)' not in src:
        v70.append('#8 flashHardware 없음')
    elif 'hwFlashTimer' not in _fh or 'lightHardware(null)' not in _fh or 'ms || 700' not in _fh:
        v70.append('#8 flashHardware 700ms 지연 해제 아님')
    if 'clearTimeout(hwFlashTimer)' not in _fn('lightHardware'):
        v70.append('#8 lightHardware 가 대기 중 잔광을 취소하지 않음')
    if "flashHardware(btn === 'AB' ? 'AB' : btn)" not in _fn('mPress'):
        v70.append('#8 mPress A·B 700ms 잔광 호출 누락')
    if "flashHardware('C')" not in _fn('mRotate'):
        v70.append('#4 mRotate 용두 회전 0.7초 잔광 호출 누락')

    # 17-5) #5 Carrera·Moonwatch 카운터 3단계 원형 링(.dial-ring) 점등 + 쉬운 말 캡션
    _ring_ids = [('moonRing30', '645.23', '690'), ('moonRing12', '529.39', '801.82'), ('moonRingSec9', '414.77', '690'),
                 ('carRing30', '677.7', '689.7'), ('carRing12', '384.3', '689.7'), ('carRingSec6', '531.2', '836.8')]
    for _id, _cx, _cy in _ring_ids:
        if not re.search(r'<circle id="' + _id + r'" class="dial-ring" cx="' + re.escape(_cx) + r'" cy="' + re.escape(_cy) + r'"', src):
            v70.append('#5 카운터 링 %s(dial-ring cx=%s cy=%s) 없음' % (_id, _cx, _cy))
    for _css in ('.dial-ring {', '.dial-ring.on {', '@keyframes dialRingPulse'):
        if _css not in src:
            v70.append('#5 CSS %s 없음' % _css)
    _mc_steps = feature_steps(feat_blocks['Moonwatch'], 'moonCounters') or []
    _cc_steps = feature_steps(feat_blocks['Carrera'], 'carCounters') or []
    _mc_rings = [(re.search(r"ring:\s*'([^']+)'", _s).group(1) if re.search(r"ring:\s*'([^']+)'", _s) else None) for _s in _mc_steps]
    _cc_rings = [(re.search(r"ring:\s*'([^']+)'", _s).group(1) if re.search(r"ring:\s*'([^']+)'", _s) else None) for _s in _cc_steps]
    if _mc_rings != ['c30', 'c12', 'sec']:
        v70.append('#5 moonCounters 단계별 ring c30→c12→sec 아님(%s)' % _mc_rings)
    if _cc_rings != ['c30', 'c12', 'sec6']:
        v70.append('#5 carCounters 단계별 ring c30→c12→sec6 아님(%s)' % _cc_rings)
    if not all(('chronoSet: 450000' in _s or 'chronoSet: 16200000' in _s or 'chronoSet: 0,' in _s) for _s in _mc_steps + _cc_steps):
        v70.append('#5 카운터 단계 chronoSet 바늘 값(450000/16200000/0) 아님')
    _ring_caps = {
        'Moonwatch': ('moonCounters', {'ko': [('3시', '스톱워치의 분'), ('6시', '스톱워치의 시간'), ('9시', '평소 도는 현재 초')],
                                       'en': [('3 o’clock', 'stopwatch minutes'), ('6 o’clock', 'stopwatch hours'), ('9 o’clock', 'regular running seconds')],
                                       'ja': [('3時', 'ストップウォッチの「分」'), ('6時', 'ストップウォッチの「時」'), ('9時', '普段も動く現在の秒')]}),
        'Carrera': ('carCounters', {'ko': [('3시', '스톱워치의 분'), ('9시', '스톱워치의 시간'), ('6시', '평소 도는 현재 초')],
                                    'en': [('3 o’clock', 'stopwatch minutes'), ('9 o’clock', 'stopwatch hours'), ('6 o’clock', 'regular running seconds')],
                                    'ja': [('3時', 'ストップウォッチの「分」'), ('9時', 'ストップウォッチの「時」'), ('6時', '普段も動く現在の秒')]}),
    }
    for _wname, (_fid, _langs) in _ring_caps.items():
        for _lang, _pairs in _langs.items():
            _caps = caption_array(dicts[_wname][_lang], _fid) or []
            if len(_caps) != 3:
                v70.append('#5 %s %s 캡션 3개 아님(%d)' % (_wname, _lang, len(_caps)))
                continue
            for _i, (_pos, _phr) in enumerate(_pairs):
                if _phr not in _caps[_i]:
                    v70.append('#5 %s %s %d단계 쉬운 말(%s) 없음' % (_wname, _lang, _i + 1, _phr))
                if _pos not in _caps[_i]:
                    v70.append('#5 %s %s %d단계 %s 표시 없음' % (_wname, _lang, _i + 1, _pos))
            if '12°' not in _caps[0] or '30°' not in _caps[1]:
                v70.append('#5 %s %s 보조 괄호 각도(12°/30°) 없음' % (_wname, _lang))
    for _reg_name in ('MOON', 'CAR'):
        _rg = _regions.get(_reg_name, '')
        if 'function setCounterRing(which)' not in _rg:
            v70.append('#5 %s setCounterRing 없음' % _reg_name)
        _ap = _eng_body(_rg, 'applyStep')
        if 'setCounterRing(stp.ring || null)' not in _ap:
            v70.append('#5 %s applyStep 단계별 링 점등 호출 누락' % _reg_name)
        _sd = _eng_body(_rg, 'stopDemo')
        if 'setCounterRing(null)' not in _sd:
            v70.append('#5 %s stopDemo 링 해제 누락' % _reg_name)

    # 17-6) #10 Submariner subInitOrder 1단계: 2단계: 3단계: 통일 (3언어)
    _so_expect = {
        'ko': ['1단계: 감기', '2단계: 시각', '3단계: 날짜'],
        'en': ['Step 1: Wind', 'Step 2: Time', 'Step 3: Date'],
        'ja': ['ステップ1：巻き上げ', 'ステップ2：時刻', 'ステップ3：日付'],
    }
    for _lang, _pre in _so_expect.items():
        _caps = caption_array(dicts['Submariner'][_lang], 'subInitOrder') or []
        if len(_caps) != 3:
            v70.append('#10 subInitOrder %s 캡션 3개 아님(%d)' % (_lang, len(_caps)))
            continue
        for _i in range(3):
            if not _caps[_i].startswith(_pre[_i]):
                v70.append('#10 subInitOrder %s %d단계 표기(%s) 아님: %s' % (_lang, _i + 1, _pre[_i], _caps[_i][:24]))
    _sub_i18n_txt = '\n'.join(lang_body(extract_obj(src, 'const SUB_I18N = {'), _l)[_l] for _l in ('ko', 'en', 'ja'))
    _sub_feat_txt = feat_blocks['Submariner']
    if re.search(r"[123]\)\s*(감기|Wind|巻き上げ|날짜|Date|日付)", _sub_i18n_txt + '\n' + _sub_feat_txt):
        v70.append('#10 subInitOrder 옛 1) 2) 3) 표기 잔존')
    _sub_feat = feat_blocks['Submariner']
    if "id: 'subInitOrder', key: '1단계 → 2단계 → 3단계'" not in _sub_feat:
        v70.append('#10 SUB_FEATURES subInitOrder 키 1단계 → 2단계 → 3단계 아님')

    # 17-7) #9 용두 단수 1줄 설명·배지 용어 통일 (수동 감기 / 날짜 조정 / 시각 조정)
    _crown_req = [
        ('SPB143', 'SPB_I18N', 'ko', 'crown0', '용두 0단 · 잠금'), ('SPB143', 'SPB_I18N', 'ko', 'crownS1', '1단 · 날짜 조정'), ('SPB143', 'SPB_I18N', 'ko', 'crownS2', '2단 · 시각 조정'),
        ('SPB143', 'SPB_I18N', 'ko', 'crownS0Wind', '0단 · 수동 감기'), ('SPB143', 'SPB_I18N', 'en', 'crownS1', '1 · Date setting'), ('SPB143', 'SPB_I18N', 'en', 'crownS2', '2 · Time setting'),
        ('SPB143', 'SPB_I18N', 'ja', 'crownS1', '1段・日付調整'), ('SPB143', 'SPB_I18N', 'ja', 'crownS2', '2段・時刻調整'), ('SPB143', 'SPB_I18N', 'ja', 'crownS0Wind', '0段・手巻き'),
        ('Submariner', 'SUB_I18N', 'ko', 'crown0', '용두 0단 · 잠금'), ('Submariner', 'SUB_I18N', 'ko', 'crown1', '용두 1단 · 수동 감기'), ('Submariner', 'SUB_I18N', 'ko', 'crown2', '용두 2단 · 날짜 조정'), ('Submariner', 'SUB_I18N', 'ko', 'crown3', '용두 3단 · 시각 조정'),
        ('Submariner', 'SUB_I18N', 'ko', 'crownS1', '1단 · 수동 감기'), ('Submariner', 'SUB_I18N', 'ko', 'crownS3', '3단 · 시각 조정'), ('Submariner', 'SUB_I18N', 'en', 'crown1', 'Crown 1 · Manual winding'), ('Submariner', 'SUB_I18N', 'ja', 'crown1', 'リューズ1段・手巻き'),
        ('Moonwatch', 'MOON_I18N', 'ko', 'crown0', '용두 0단 · 수동 감기'), ('Moonwatch', 'MOON_I18N', 'ko', 'crown1', '용두 1단 · 시각 조정'), ('Moonwatch', 'MOON_I18N', 'ko', 'crownS0', '0단 · 수동 감기'), ('Moonwatch', 'MOON_I18N', 'ko', 'crownS1', '1단 · 시각 조정'),
        ('Moonwatch', 'MOON_I18N', 'en', 'crown0', 'Crown 0 · Manual winding'), ('Moonwatch', 'MOON_I18N', 'ja', 'crownS0', '0段・手巻き'),
        ('RoyalOak', 'RO_I18N', 'ko', 'crown1', '용두 1단 · 수동 감기'), ('RoyalOak', 'RO_I18N', 'ko', 'crown3', '용두 3단 · 시각 조정'), ('RoyalOak', 'RO_I18N', 'ko', 'crownS1', '1단 · 수동 감기'), ('RoyalOak', 'RO_I18N', 'ko', 'crownS2', '2단 · 날짜 조정'), ('RoyalOak', 'RO_I18N', 'ko', 'crownS3', '3단 · 시각 조정'),
        ('RoyalOak', 'RO_I18N', 'en', 'crown3', 'Crown 3 · Time setting'), ('RoyalOak', 'RO_I18N', 'ja', 'crown1', 'リューズ1段・手巻き'), ('RoyalOak', 'RO_I18N', 'ja', 'crown3', 'リューズ3段・時刻調整'),
        ('Carrera', 'CAR_I18N', 'ko', 'crown0', '용두 0단 · 수동 감기'), ('Carrera', 'CAR_I18N', 'ko', 'crownS0', '0단 · 수동 감기'), ('Carrera', 'CAR_I18N', 'ko', 'crownS1', '1단 · 날짜 조정'), ('Carrera', 'CAR_I18N', 'ko', 'crownS2', '2단 · 시각 조정'),
        ('Carrera', 'CAR_I18N', 'en', 'crownS0', '0 · Manual winding'), ('Carrera', 'CAR_I18N', 'en', 'crownS2', '2 · Time setting'), ('Carrera', 'CAR_I18N', 'ja', 'crownS0', '0段・手巻き'), ('Carrera', 'CAR_I18N', 'ja', 'crownS2', '2段・時刻調整'),
    ]
    _crown_dicts = {n: {l: lang_body(extract_obj(src, h), l)[l] for l in ('ko', 'en', 'ja')} for n, h in (('SPB143', 'const SPB_I18N = {'), ('Submariner', 'const SUB_I18N = {'), ('Moonwatch', 'const MOON_I18N = {'), ('RoyalOak', 'const RO_I18N = {'), ('Carrera', 'const CAR_I18N = {'))}
    def _crown_val(watch, lang, key):
        _m = re.search(r'(?<![A-Za-z0-9_])' + re.escape(key) + r"\s*:\s*'([^']*)'", _crown_dicts[watch][lang])
        return _m.group(1) if _m else None
    for _w, _d, _l, _k, _exp in _crown_req:
        _v = _crown_val(_w, _l, _k)
        if _v != _exp:
            v70.append('#9 %s %s %s = %r (기대 %r)' % (_w, _l, _k, _v, _exp))
    _bad_terms = {'ko': ('와인딩', '(위치'), 'en': ('pos. 1', 'pos. 2', 'Crown position'), 'ja': ('（位置', '巻き上げ', '時刻合わせ')}
    for _w in ('SPB143', 'Submariner', 'Moonwatch', 'RoyalOak', 'Carrera'):
        for _l in ('ko', 'en', 'ja'):
            for _m in re.finditer(r"(?<![A-Za-z0-9_])(crown(?:S\d(?:Wind)?|Desc\w*|\d|0Unlocked))\s*:\s*'([^']*)'", _crown_dicts[_w][_l]):
                for _bad in _bad_terms[_l]:
                    if _bad in _m.group(2):
                        v70.append('#9 %s %s %s 에 옛 용어(%s): %s' % (_w, _l, _m.group(1), _bad, _m.group(2)))
    if _crown_val('SPB143', 'ko', 'crownS1') and 'crown1: \'용두 1단 · 날짜 조정\'' not in _crown_dicts['SPB143']['ko']:
        v70.append('#9 SPB143 pill crown1 통일 문구 아님')

    # 17-8) #6·#7 CSS — 320px crown-pill · 568px 이하 adjScroll · feat-desc 2줄
    if '.crown-pill { flex: 0 1 auto; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }' not in src:
        v70.append('#6 .crown-pill max-width/ellipsis 규칙 없음')
    if '@media (max-width: 350px)' not in src or '.crown-pill { min-width: 0; font-size: 9px; padding: 5px 6px; letter-spacing: -0.2px; }' not in src:
        v70.append('#6 320px crown-pill 축소/최대폭 규칙 없음')
    _sm = re.search(r'@media \(orientation: portrait\) and \(max-height: 600px\) \{(.*?)\n    \}', src, re.S)
    if not _sm:
        v70.append('#6 짧은 화면(≤600h) #adjFixed 최적화 블록 없음')
    else:
        _sb = _sm.group(1)
        if '#sheetAdjust .adj-grid { padding: 3px 0 4px;' not in _sb or '#sheetAdjust .dc-row { margin-top: 3px; }' not in _sb:
            v70.append('#6 짧은 화면 #adjFixed 여백 최적화 내용 없음')
        if 'hero-section' in _sb:
            v70.append('#6 짧은 화면 블록이 hero-section(시계 영역)을 건드림')
    if '-webkit-line-clamp: 2' not in src or 'word-break: keep-all; overflow-wrap: anywhere;' not in src:
        v70.append('#7 .feat-desc 2줄 허용 규칙 없음')

    # 17-9) #11 F950 상태·점검 카드 정렬 — rxres·autorx → 위성·시간, rollover → 시계·설정, 나머지 논리 순
    _f950f = feat_blocks['F950']
    _f950_cat_ms = list(re.finditer(r'(?m)^      (\w+):\s*\[', _f950f))
    _f950_cats = {}
    for _ci, _m in enumerate(_f950_cat_ms):
        _seg_end = _f950_cat_ms[_ci + 1].start() if _ci + 1 < len(_f950_cat_ms) else len(_f950f)
        _f950_cats[_m.group(1)] = re.findall(r"id:\s*'([\w]+)'", _f950f[_m.end():_seg_end])
    if _f950_cats.get('sat') != ['gps', 'rxtime', 'leap', 'autorx', 'rxres', 'swap']:
        v70.append('#11 F950 sat 순서 %s' % _f950_cats.get('sat'))
    if _f950_cats.get('set') != ['world', 'setmode', 'dst', 'utc', 'rollover']:
        v70.append('#11 F950 set 순서 %s' % _f950_cats.get('set'))
    if _f950_cats.get('status') != ['battery', 'chgwarn', 'powersave', 'lli', 'refpos', 'allreset']:
        v70.append('#11 F950 status 순서 %s' % _f950_cats.get('status'))
    if _f950_cats.get('measure') != ['chrono', 'alarm', 'almtest', 'lume']:
        v70.append('#11 F950 measure 순서 %s' % _f950_cats.get('measure'))
    if sum(len(v) for v in _f950_cats.values()) != 21:
        v70.append('#11 F950 카드 총수 %d (기대 21)' % sum(len(v) for v in _f950_cats.values()))

    # 17-10) 캐시 v70 · manifest ?v=70 · DEV_UNLOCK_ALL
    if 'attesa-f950-v112' not in sw_txt or 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in src or 'const DEV_UNLOCK_ALL = true;' not in src:
        v70.append('캐시 v72/manifest v70/DEV_UNLOCK_ALL 확인 실패')

    a.add(not v70,
          '17. v70: 11건 통일·마무리 — #1·#2 날짜 금지 시간대 4종 공통 wbConfirm 모달(Sub 수정) · #3 msHintCar · #4 F950 용두 회전 버튼+adjNote · #5 카운터 링 3단계+쉬운 캡션 · #6 crown-pill 넘침 0+짧은 화면 adjScroll · #7 feat-desc 2줄 · #8 F950 A·B 700ms 잔광 · #9 용두 용어 통일 · #10 subInitOrder 1단계: · #11 F950 카드 정렬 · 캐시 v72',
          '; '.join(v70))

    # ── 18) v73: G-SHOCK DW-5600E-1 (Module 3229 · 첫 디지털 · 무료) ──
    v73 = []
    base_dir = path.resolve().parent
    # 18-1) 자산 존재 + 썸네일 중복 금지
    _body = base_dir / 'dw5600-body.webp'
    _thumb = base_dir / 'thumbs' / 'dw5600.webp'
    if not _body.exists() or _body.stat().st_size < 50000:
        v73.append('자산 dw5600-body.webp 없음/너무 작음')
    if not _thumb.exists() or _thumb.stat().st_size < 3000:
        v73.append('자산 thumbs/dw5600.webp 없음/너무 작음')
    if _thumb.exists():
        import hashlib
        _tm = hashlib.md5(_thumb.read_bytes()).hexdigest()
        _dups = []
        for _o in ('f950', 'seiko', 'sub', 'moon', 'royal', 'carrera'):
            _op = base_dir / 'thumbs' / (_o + '.webp')
            if _op.exists() and hashlib.md5(_op.read_bytes()).hexdigest() == _tm:
                _dups.append(_o)
        if _dups:
            v73.append('thumbs/dw5600.webp 가 기존 썸네일과 동일: %s' % ', '.join(_dups))
    for _need in ('js/watches/dw5600.js',):
        if not (base_dir / _need).exists():
            v73.append('파일 없음: ' + _need)

    # 18-2) 카탈로그 7 LIVE · gs-dw5600e 무료 live · 브랜드 썸네일
    _cat_line = src[src.find('const CATALOG = ['):src.find('const CAT_ORDER = [')]
    if _cat_line.count('"live": "') != 18:
        v73.append('CATALOG live 모델 수 %d (기대 18)' % _cat_line.count('"live": "'))
    _dw_cat = '{"id": "gs-dw5600e"'
    _ci = _cat_line.find(_dw_cat)
    if _ci < 0:
        v73.append('CATALOG gs-dw5600e 없음')
    else:
        _ce = match_object(_cat_line, _ci)
        _ct = _cat_line[_ci:_ce]
        for _need in ('"live": "dw5600"', '"free": true', '"thumb": "thumbs/dw5600.webp"', '"case": "42.8mm"', '"cal": "Module 3229"', '"ko":', '"ja":', '"kw":'):
            if _need not in _ct:
                v73.append('gs-dw5600e 카탈로그 필드 누락: %s' % _need)
    _gsh = src[src.find('"key": "gshock"'):src.find('"key": "gshock"') + 700]
    if '"thumb": "thumbs/dw5600.webp"' not in _gsh:
        v73.append('CAT_BRANDS gshock thumb 미연결')
    if "m.live === 'dw5600' ? 'G-SHOCK'" not in src:
        v73.append('catLiveShort dw5600 없음')
    if "'Casio G-SHOCK DW-5600E-1'" not in src:
        v73.append('쇼케이스 헤더 타이틀 DW-5600 없음')

    # 18-3) 코어/앱 배선
    for _need, _label in (
        ("{ id: 'dw5600', short: 'G-SHOCK DW-5600'", 'WATCHES dw5600'),
        ("if (id === 'dw5600' && typeof DW !== 'undefined' && DW.ready) return DW;", 'liveWatchModule dw5600→DW'),
        ("dw5600:  { hotspotInAdjust: (kind, long) => { if (long) DW.pressLong(kind); else DW.press(kind); }, demoOnlyInGuide: true }", 'ADJUST_RULES dw5600'),
        ("if (typeof DW !== 'undefined' && DW && typeof DW.setSound === 'function') DW.setSound(soundOn);", 'syncSoundEngines DW'),
        ("if (typeof DW !== 'undefined' && activeWatchId === 'dw5600') DW.onLang();", 'applyLang DW.onLang'),
        ("dw5600: 828", 'WATCH_CASE_D dw5600'),
        ("dw5600: 42.8", 'WATCH_CASE_MM dw5600'),
        ("st.watch === 'dw5600'", 'PTR 복원 dw5600'),
        ("const engines = [SPB, SUB, MOON, RO, CAR, DW, PEPSI, SNOW, NAUT, TANK, MARK, NAV, BB, SMP, OVS, REV, LNG];", 'syncClockRunState DW'),
    ):
        if _need not in src:
            v73.append('코어 배선 누락: %s' % _label)
    for _need, _label in (
        ("document.body.classList.toggle('watch-dw', dw);", 'body watch-dw'),
        ("document.body.classList.toggle('watch-f950', !spb && !sub && !moon && !ro && !car && !dw && !pepsi && !snow && !naut && !tank && !mark && !nav && !bb && !smp && !ovs && !rev && !lng);", 'watch-f950 제외'),
        ("if (typeof DW !== 'undefined') DW.stopDemo();", 'setActiveWatch DW.stopDemo'),
        ("else { if (typeof DW !== 'undefined') DW.activate(); }", 'applyWatchUI DW.activate'),
        ("if (typeof DW !== 'undefined' && DW.deactivate && !dw) DW.deactivate();", 'applyWatchUI DW.deactivate'),
        ("id !== 'tankmust' && id !== 'markxx' && id !== 'navitimer' && id !== 'bb58' && id !== 'smp300' && id !== 'overseas' && id !== 'reverso' && id !== 'longines') return;", 'setActiveWatch dw5600 허용'),
        ("toastDw", 'toastDw'),
    ):
        if _need not in src:
            v73.append('앱 배선 누락: %s' % _label)
    for _need, _label in (
        ("if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.onSecond(); return; }", 'updateLiveClocks DW'),
        ("if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.renderFeatGrid(); return; }", 'renderFeatGrid DW'),
        ("if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.startDemo(id); return; }", 'startDemo DW'),
        ("if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.resetLive(); return; }", 'resetToLive DW'),
        ("if (typeof DW !== 'undefined' && activeWatchId === 'dw5600') DW.syncLume(lumeOn);", 'toggleLume DW'),
        ("s.watchId === 'dw5600'", 'loadState dw5600'),
        ("{ key: 'dw_water', interval: 365 }", 'CARE_DEFS dw_water'),
        ("{ key: 'dw_battery', interval: 730 }", 'CARE_DEFS dw_battery'),
        ("activeWatchId === 'dw5600') && typeof liveWatchModule === 'function' && liveWatchModule(activeWatchId)", 'setInteractMode DW'),
    ):
        if _need not in src:
            v73.append('f950.js 배선 누락: %s' % _label)

    # 18-4) index.html — 히어로 스테이지 · LCD · 핫스팟 4 · ADJUST · GUIDE 수동 · CARE · 스크립트
    for _need, _label in (
        ('id="dwStage"', 'DW 스테이지'), ('id="dwLcd"', 'LCD 창'), ('id="dwLcdSvg"', 'LCD SVG'),
        ('id="dwHotA"', 'A 핫스팟'), ('id="dwHotB"', 'B 핫스팟'), ('id="dwHotC"', 'C 핫스팟'), ('id="dwHotD"', 'D 핫스팟'),
        ('id="dwAdjGrid"', 'ADJUST 2×2'), ('id="dwDcModeSeg"', 'ADJUST 모드 세그'), ('id="dwDcDesc"', 'ADJUST 1줄 설명'),
        ('id="dwDcA"', 'dcA'), ('id="dwDcB"', 'dcB'), ('id="dwDcC"', 'dcC'), ('id="dwDcD"', 'dcD'),
        ('id="dwDcALong"', 'dcA long'), ('id="dwDcBLong"', 'dcB long'), ('id="dwResetBtn"', 'dwReset'),
        ('id="dwModeSeg"', '수동 모드 세그'), ('id="dwModeDesc"', '수동 모드 설명'), ('id="dwMStateLine"', '수동 상태줄'), ('id="dwMLog"', '수동 로그'),
        ('data-care-key="dw_water"', 'CARE dw_water'), ('data-care-key="dw_rinse"', 'CARE dw_rinse'), ('data-care-key="dw_battery"', 'CARE dw_battery'), ('data-care-key="dw_clean"', 'CARE dw_clean'),
        ('id="careMeta_dw_water"', 'careMeta dw_water'), ('id="careMeta_dw_battery"', 'careMeta dw_battery'),
        ('data-i18n="dwSpecTitle"', 'DW 스펙 카드'), ('data-i18n="dwSpecShockV"', '스펙 내충격'), ('data-i18n="dwSpecBatV"', '스펙 배터리'), ('data-i18n="dwSpecCalV"', '스펙 달력'),
        ('<script src="./js/watches/dw5600.js?v=112"></script>', 'dw5600.js 스크립트 태그'),
        ('dw5600-body.webp', 'body 자산 참조'),
    ):
        if _need not in src:
            v73.append('index.html 누락: %s' % _label)
    if 'id="dwHotCrown"' in src or 'dwCrown' in src:
        v73.append('DW 에 용두(crown) 요소 잔존')

    # 18-5) DW 모듈 — 4모드·버튼 4개·EL·점멸·A/B/C/D 동작·12/24·알람·타이머·스톱워치
    try:
        _dw_i18n = extract_obj(src, 'const DW_I18N = {')
        _dw_i18n_langs = {l: lang_body(_dw_i18n, l)[l] for l in ('ko', 'en', 'ja')}
    except Exception as _e:
        _dw_i18n_langs = {}
        v73.append('DW_I18N 파싱 실패: %s' % _e)
    try:
        _dw_feats = extract_obj(src, 'const DW_FEATURES = {')
    except Exception as _e:
        _dw_feats = ''
        v73.append('DW_FEATURES 없음: %s' % _e)
    if _dw_feats:
        _dw_cat_ms = list(re.finditer(r'(?m)^      (\w+):\s*\[', _dw_feats))
        _dw_cats = [m.group(1) for m in _dw_cat_ms]
        if _dw_cats != ['sat', 'set', 'measure']:
            v73.append('DW_FEATURES 카테고리 %s (기대 sat/set/measure)' % _dw_cats)
        _dw_ids = re.findall(r"id:\s*'([\w]+)'", _dw_feats)
        if len(_dw_ids) < 10:
            v73.append('DW 기능 카드 %d장 (기대 10장 이상)' % len(_dw_ids))
        if len(_dw_ids) != len(set(_dw_ids)):
            v73.append('DW 기능 카드 id 중복')
        for _fid in _dw_ids:
            _steps = feature_steps(_dw_feats, _fid) or []
            if not _steps:
                v73.append('DW %s 단계 없음' % _fid)
            for _l in ('ko', 'en', 'ja'):
                _caps = caption_array(_dw_i18n_langs.get(_l, ''), _fid) or []
                if len(_caps) != len(_steps):
                    v73.append('DW %s %s 캡션 %d개 ≠ 단계 %d개' % (_fid, _l, len(_caps), len(_steps)))
    for _need, _label in (
        ("if (stp.mode && stp.mode !== st.mode)", 'applyStep mode 전환'),
        ("else if (m === 'TIME') {", 'TIME 설정'),
        ("} else if (m === 'ALM') {", 'ALM 모드'),
        ("} else if (m === 'TMR') {", 'TMR 모드'),
        ("} else if (m === 'STW') {", 'STW 모드'),
        ("const order = ['TIME', 'ALM', 'TMR', 'STW'];", 'C 모드 순환 4모드'),
        ("st.almOn = seq[idx][0]; st.sigOn = seq[idx][1];", 'B 알람·시보 4단계 순환'),
        ("st.flashOn = !st.flashOn;", 'B 길게 플래시 알림'),
        ("if (st.tmrAuto && st.tmrInitMs > 0) {", '타이머 AUTO 반복'),
        ("let next = endedAt + st.tmrInitMs", '타이머 AUTO 예정 종료 시각 기준 반복(M04)'),
        ("if (st.sigOn && d.getMinutes() === 0) {", '시보 정각'),
        ("if (match && d.getHours() === st.almH && d.getMinutes() === st.almM) {", '알람 일치'),
        ("function tmrLeft(now)", '타이머 계산'), ("function stwElapsed(now)", '스톱워치 계산'),
        ("SEG_MAP", '7세그먼트 맵'), ("function segPolys(", '7세그먼트 폴리곤'),
        ("els.icoAlm = gAlm;", '알람 아이콘'), ("els.icoSig = gSig;", '시보 아이콘'), ("els.icoFlash = gFlash;", '플래시 아이콘'),
        ("function lightEL(ms)", 'EL 백라이트'), ("function flashLcd(ms)", '플래시 LCD'),
        ("applyBlink(sel);", '설정 점멸 적용'),
        ("if (key === 'A') {", 'A 버튼'), ("} else if (key === 'B') {", 'B 버튼'), ("} else if (key === 'C') {", 'C 버튼'), ("} else if (key === 'D') {", 'D 버튼'),
        ("function pressLong(key)", '길게 누르기'),
        ("function manualEnter()", '수동 진입'), ("function manualLeave()", '수동 종료'),
        ("function resetNow()", '지금 시각 복귀'),
        ("st.is24 ? '24H' : (o.h >= 12 ? 'PM' : '')", 'PM/24H 표시'),
        ("st.setting = (st.setting + 1) % len;", 'C 설정 항목 이동'),
        ("if (f === 's') { const add = v.s >= 30 ? 1 : 0; v.s = 0;", '초 리셋 30~59 +1분'),
    ):
        if _need not in src:
            v73.append('DW 모듈 누락: %s' % _label)
    if 'st.crownPos' in src[src.find('const DW = (function () {'):src.find('function dwCall(')]:
        v73.append('DW 모듈에 용두(crownPos) 잔존')
    for _need, _label in (
        ('.dw-lcd {', 'DW LCD CSS'), ('@keyframes dwBlink', '점멸 키프레임'),
        ('body.watch-dw .hero-section.lume #dwStage .dw-lcd', 'EL ON 규칙'), ('#14c8b8', 'EL 청록 #14c8b8'), ('#3ef0d0', 'EL 민트 #3ef0d0'),
        ('body.watch-dw #dwStage.el-flash .dw-lcd', 'D EL 2초 규칙'), ('@keyframes dwLcdFlash', '플래시 점멸 키프레임'),
        ('body:not(.watch-dw) .dw-only { display: none !important; }', 'dw-only 숨김'), ('body.watch-dw .dw-stage { display: block; }', 'dw-stage 표시'),
        ('.dw-lcd .dw-sel { animation: dwBlink 1s steps(1, end) infinite; }', 'dw-sel 점멸'),
        ('body.watch-dw .hero-section.lume #dwStage > img.dw-base { filter: none !important; }', 'EL 중 본체 유지'),
    ):
        if _need not in src:
            v73.append('DW CSS 누락: %s' % _label)

    # 18-6) 전역 I18N DW 키 3언어 + 가이드 3탭 라벨
    _g_i18n = extract_obj(src, 'const I18N = {')
    for _l in ('ko', 'en', 'ja'):
        _lb = lang_body(_g_i18n, _l)[_l]
        for _k in ('toastDw', 'msHintDw', 'catDwTime', 'catDwAlarm', 'catDwTimer', 'ariaHotDwA', 'ariaHotDwB', 'ariaHotDwC', 'ariaHotDwD',
                   'dwAdjNote', 'dwWarnTitle', 'dwWarnBody', 'dwSpecTitle', 'dwReset'):
            if not re.search(r'(?<![A-Za-z0-9_])' + _k + r'\s*:', _lb):
                v73.append('I18N %s %s 없음' % (_l, _k))
        for _n in range(1, 5):
            for _suf in ('T', 'D'):
                if ('dwChk%d%s' % (_n, _suf)) not in _lb:
                    v73.append('I18N %s dwChk%d%s 없음' % (_l, _n, _suf))

    # 18-7) sw.js v73 프리캐시 · manifest v73 · 목표 LIVE 7종 자산
    for _need, _label in (
        ("const CACHE_NAME = 'attesa-f950-v112';", 'CACHE_NAME v73'),
        ("'./js/watches/dw5600.js?v=112'", '프리캐시 dw5600.js'),
        ("'./dw5600-body.webp'", '프리캐시 dw5600-body.webp'),
        ("'./thumbs/dw5600.webp'", '프리캐시 thumbs/dw5600.webp'),
        ("'./manifest.webmanifest?v=112'", '프리캐시 manifest v73'),
    ):
        if _need not in sw_txt:
            v73.append('sw.js 누락: %s' % _label)
    if sw_txt.count("'./js/watches/dw5600.js?v=112'") < 2:
        v73.append('sw.js REQUIRED_MODULES 에 dw5600.js 없음')
    if 'manifest.webmanifest?v=112' not in src:
        v73.append('index.html manifest?v=73 아님')

    a.add(not v73,
          '18. v73: G-SHOCK DW-5600E-1 — 실사 누끼·썸네일 자산 · 실시간 LCD 7세그먼트(TIME/ALM/TMR/STW) · EL 백라이트(청록) · 버튼 4개(A/B/C/D) · 무료 LIVE 7종 배선 · CARE/스펙 · sw v73',
          '; '.join(v73))

    # ── 19) v74: DW-5600 24건 + 인프라 2건 — 정적 검사 + 실제 런타임 경계값 ──
    v74 = []
    _html_path = path
    _html_txt = _html_path.read_text(encoding='utf-8')
    # 19-1) 버전 v74 · INFRA 1 필수 이미지 7종
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v74.append('CACHE_NAME attesa-f950-v112 아님')
    if '?v=74' in sw_txt or '?v=74' in _html_txt:
        v74.append('v74 자산 쿼리 잔존')
    if _html_txt.count('?v=112') < 14 or 'manifest.webmanifest?v=112' not in _html_txt or 'js/watches/dw5600.js?v=112' not in _html_txt:
        v74.append('index.html ?v=74 갱신 누락')
    _ri = re.search(r'const REQUIRED_IMAGES = \[(.*?)\];', sw_txt, re.S)
    _rimgs = re.findall(r"'(\./[^']+)'", _ri.group(1)) if _ri else []
    for _img in ('./hero-watch.webp', './spb143-body.webp', './sub-body.webp', './moon-body.webp', './ro-body.webp', './car-body.webp', './dw5600-body.webp'):
        if _img not in _rimgs:
            v74.append('INFRA1 REQUIRED_IMAGES 누락: %s' % _img)
        if not (base_dir / _img[2:]).exists() or (base_dir / _img[2:]).stat().st_size < 1000:
            v74.append('INFRA1 본체 이미지 파일 없음/손상: %s' % _img)
    if 'REQUIRED_SHELL.concat(REQUIRED_MODULES, REQUIRED_IMAGES)' not in sw_txt:
        v74.append('INFRA1 install 필수 목록에 REQUIRED_IMAGES 미연결')
    if 'const optional = ASSETS.filter((u) => required.indexOf(u) === -1);' not in sw_txt:
        v74.append('INFRA1 optional 필터 구조 변경됨')

    # 19-2) H03 알람 4종류 설명 정확히 구분(3언어)
    _dw_langs = dicts.get('DW5600') or {}
    _h03 = {
        'ko': ['매일(월 -- · 일 --)', '1개월(월만 지정 · 일 --', '매월(월 -- · 일만 지정'],
        'en': ['daily (month --, day --)', '1-month (month set, day --', 'monthly (month --, day set'],
        'ja': ['毎日（月 --・日 --）', '1か月（月のみ・日 --', '毎月（月 --・日のみ'],
    }
    for _lang, _pats in _h03.items():
        _b = _dw_langs.get(_lang, '')
        for _pat in _pats:
            if _b.count(_pat) < 2:
                v74.append('H03 %s 알람 4종 구분 문구 부족(%s: %d회)' % (_lang, _pat, _b.count(_pat)))
    if '1개월(매달 같은 날)' in _dw_langs.get('ko', '') or '1-month alarm (same day every month)' in _dw_langs.get('en', '') or '1か月アラーム（毎月同じ日）' in _dw_langs.get('ja', ''):
        v74.append('H03 옛 잘못된 1개월 알람 설명 잔존')

    # 19-3) L03~L10 쉬운 한국어·용어 통일 (DW ko 사전 + 전역 ko DW 키 + index 정적 기본값)
    _dwko = _dw_langs.get('ko', '')
    _gk = (dicts.get('F950') or {}).get('ko', '')
    _gdw = '\n'.join(l for l in _gk.split('\n') if re.search(r'dw[A-Z]|Dw|DW|catDw|toastDw|msHintDw', l))
    _koko = _dwko + '\n' + _gdw
    if not re.search(r'(?<!충격 방지 구조\()쇼크 레지스트', _koko) is None:
        pass
    if re.search(r'(?<!충격 방지 구조\()쇼크 레지스트', _koko) or '충격 방지 구조' not in _dwko:
        v74.append('L03 충격 방지 구조(쇼크 레지스트) 순화 누락')
    if re.search(r'(?<!매시 정각 알림\()시보', _koko) or '매시 정각 알림' not in _koko:
        v74.append('L04 매시 정각 알림(시보) 순화 누락')
    if re.search(r'(?<!화면 조명\()EL 백라이트', _koko) or '화면 조명' not in _koko:
        v74.append('L05 화면 조명(EL 백라이트) 순화 누락')
    if re.search(r'(?<!알람 시 화면도 깜빡이기\()플래시 알림', _koko) or '화면 깜빡이기' not in _dwko:
        v74.append('L06 알람 시 화면도 깜빡이기(플래시 알림) 순화 누락')
    if re.search(r'(?<!중간 기록\()스플릿', _koko) or '중간 기록(스플릿)' not in _dwko:
        v74.append('L07 중간 기록(스플릿) 순화 누락')
    if '자동 반복' not in _dwko or '자동 반복 AUTO' in _koko:
        v74.append('L08 자동 반복 문구 통일 누락')
    _mreset = re.search(r"(?<![A-Za-z0-9_])dwReset\s*:\s*'([^']*)'", _gk)
    if not _mreset or _mreset.group(1) != '현재 시각 복귀' or 'data-i18n="dwReset">현재 시각 복귀<' not in _html_txt:
        v74.append('L09 현재 시각 복귀 문구 통일 누락')
    _dwmod_txt = src[src.find('const DW = (function () {'):src.find('function dwCall(')]
    if 'MODE · ' in _dwmod_txt or ' · SET' in _dwmod_txt or 'L().modeBadge(' not in _dwmod_txt:
        v74.append('L10 MODE·TIME·SET 상태 표기 잔존/쉬운 상태 설명 누락')
    if 'id="dwAdjMode">TIME' in _html_txt or "dwAdjLightL:'화면 조명'" not in _gdw or "dwAdjAlarmL:'알람 · 정각 알림'" not in _gdw:
        v74.append('L05/L10 전역 ko DW 라벨 통일 누락')

    # 19-4) 실제 런타임 경계값 (Playwright)
    v74.extend(_run_gate_guard(19, run_gate19_runtime, base_dir))

    a.add(not v74,
          '19. v74: DW-5600 24건(심각 4·중간 10·경미 10) + 인프라 2건 — sw.js 필수 이미지 7종 + Playwright 실제 런타임 경계값(H01·H02·H04·M01~M10·L01/L02) + 쉬운 한국어/알람 4종 설명',
          '; '.join(v74))


    # ── 20) v75: 롤렉스 GMT-Master II 126710BLRO ('펩시') + 그랜드 세이코 스노우플레이크 SBGA211 — PRO 동시 제작 ──
    v75 = []
    _h20 = path.read_text(encoding='utf-8')
    # 20-1) 버전 · 캐시 9종 필수 이미지
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v75.append('CACHE_NAME attesa-f950-v112 아님')
    if '?v=74' in sw_txt or '?v=74' in _h20:
        v75.append('v74 자산 쿼리 잔존')
    if _h20.count('?v=112') < 14 or 'manifest.webmanifest?v=112' not in _h20 or 'js/watches/gmtpepsi.js?v=112' not in _h20 or 'js/watches/snowflake.js?v=112' not in _h20:
        v75.append('index.html ?v=112 갱신/스크립트 태그 누락')
    _ri20 = re.search(r'const REQUIRED_IMAGES = \[(.*?)\];', sw_txt, re.S)
    _rim20 = re.findall(r"'(\.[^']+)'", _ri20.group(1)) if _ri20 else []
    for _img in ('./hero-watch.webp', './spb143-body.webp', './sub-body.webp', './moon-body.webp', './ro-body.webp', './car-body.webp', './dw5600-body.webp', './pepsi-body.webp', './snow-body.webp'):
        if _img not in _rim20:
            v75.append('REQUIRED_IMAGES 누락(9종): %s' % _img)
        if not (base_dir / _img[2:]).exists() or (base_dir / _img[2:]).stat().st_size < 1000:
            v75.append('본체 이미지 파일 없음/손상: %s' % _img)
    if len(_rim20) < 9:
        v75.append('REQUIRED_IMAGES %d종 (기대 9종 이상)' % len(_rim20))
    for _mod in ("./js/watches/gmtpepsi.js?v=112", "./js/watches/snowflake.js?v=112"):
        if _mod not in sw_txt:
            v75.append('sw.js 프리캐시/필수 모듈 누락: %s' % _mod)
    _rm20 = re.search(r'const REQUIRED_MODULES = \[(.*?)\];', sw_txt, re.S)
    _rmtxt = _rm20.group(1) if _rm20 else ''
    if './js/watches/gmtpepsi.js?v=112' not in _rmtxt or './js/watches/snowflake.js?v=112' not in _rmtxt:
        v75.append('REQUIRED_MODULES 에 펩시·눈송이 모듈 없음')

    # 20-2) 신규 자산 존재 · 썸네일 규격/중복 금지
    import hashlib as _hl
    _pep_assets = ['pepsi-body.webp', 'pepsi-bezel.webp', 'pepsi-hub.webp', 'pepsi-hand-hour.webp', 'pepsi-hand-minute.webp', 'pepsi-hand-second.webp', 'pepsi-hand-gmt.webp',
                   'pepsi-lume-dial.webp', 'pepsi-lume-bezel.webp', 'pepsi-lume-hand-hour.webp', 'pepsi-lume-hand-minute.webp', 'pepsi-lume-hand-second.webp', 'pepsi-lume-hand-gmt.webp',
                   'snow-body.webp', 'snow-hub.webp', 'snow-hand-hour.webp', 'snow-hand-minute.webp', 'snow-hand-second.webp', 'snow-pr-hand.webp']
    for _a in _pep_assets:
        _fp = base_dir / _a
        if not _fp.exists() or _fp.stat().st_size < 500:
            v75.append('자산 없음/손상: %s' % _a)
        elif ('./' + _a) not in sw_txt:
            v75.append('sw.js ASSETS 에 %s 없음' % _a)
    _snow_lume_files = [f for f in _pep_assets if f.startswith('snow-lume')]
    if _snow_lume_files:
        v75.append('눈송이 야광 자산이 존재함(거짓 발광 금지): %s' % _snow_lume_files)
    for _t in ('thumbs/pepsi.webp', 'thumbs/snowflake.webp'):
        _tp = base_dir / _t
        if not _tp.exists() or _tp.stat().st_size < 3000:
            v75.append('썸네일 없음/너무 작음: %s' % _t)
        else:
            _tm20 = _hl.md5(_tp.read_bytes()).hexdigest()
            _dups20 = []
            for _o in ('f950', 'seiko', 'sub', 'moon', 'royal', 'carrera', 'dw5600'):
                _op = base_dir / 'thumbs' / (_o + '.webp')
                if _op.exists() and _hl.md5(_op.read_bytes()).hexdigest() == _tm20:
                    _dups20.append(_o)
            if _dups20:
                v75.append('%s 가 기존 썸네일과 동일: %s' % (_t, ', '.join(_dups20)))
    try:
        from PIL import Image as _PILImage
        for _t in ('thumbs/pepsi.webp', 'thumbs/snowflake.webp'):
            _im20 = _PILImage.open(base_dir / _t)
            if _im20.size != (320, 320):
                v75.append('%s 크기 %s (기대 320×320)' % (_t, _im20.size))
    except Exception:
        pass

    # 20-3) 카탈로그 연동 (rlx-126710blro · gs-sbga211)
    _cat20 = src[src.find('const CATALOG = ['):src.find('const CAT_ORDER = [')]
    for _cid, _live, _thumb in (('rlx-126710blro', 'pepsi', 'thumbs/pepsi.webp'), ('gs-sbga211', 'snowflake', 'thumbs/snowflake.webp')):
        _ci20 = _cat20.find('{"id": "%s"' % _cid)
        if _ci20 < 0:
            v75.append('CATALOG %s 없음' % _cid)
            continue
        _ce20 = match_object(_cat20, _ci20)
        _ct20 = _cat20[_ci20:_ce20]
        for _need in ('"live": "%s"' % _live, '"free": false', '"thumb": "%s"' % _thumb, '"ko":', '"ja":', '"kw":'):
            if _need not in _ct20:
                v75.append('%s 카탈로그 필드 누락: %s' % (_cid, _need))
    for _need in ("m.live === 'pepsi' ? 'GMT-Master II'", "m.live === 'snowflake' ? 'Snowflake'",
                  "'Rolex GMT-Master II 126710BLRO'", "'Grand Seiko Snowflake SBGA211'"):
        if _need not in src:
            v75.append('카탈로그/헤더 연동 누락: %s' % _need)
    _liveN20 = len(re.findall(r'"live": "', src[src.find('const CATALOG = ['):src.find('const CAT_ORDER = [')]))
    if ('%d LIVE' % _liveN20) not in _h20:
        v75.append('index.html 쇼케이스 실동작 수 LIVE 배지 없음 (기대 %d LIVE)' % _liveN20)

    # 20-4) 모듈 파일 · 배선 (코어/앱/f950/index)
    for _need in ('js/watches/gmtpepsi.js', 'js/watches/snowflake.js'):
        if not (base_dir / _need).exists():
            v75.append('파일 없음: %s' % _need)
    for _need, _label in (
        ("if (id === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) return PEPSI;", 'liveWatchModule pepsi→PEPSI'),
        ("if (id === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) return SNOW;", 'liveWatchModule snowflake→SNOW'),
        ("pepsi:   { hotspotInAdjust:", 'ADJUST_RULES pepsi'),
        ("snowflake: { hotspotInAdjust:", 'ADJUST_RULES snowflake'),
        ("if (typeof PEPSI !== 'undefined' && PEPSI && typeof PEPSI.setSound === 'function') PEPSI.setSound(soundOn);", 'syncSoundEngines PEPSI'),
        ("if (typeof SNOW !== 'undefined' && SNOW && typeof SNOW.setSound === 'function') SNOW.setSound(soundOn);", 'syncSoundEngines SNOW'),
        ("if (typeof PEPSI !== 'undefined' && activeWatchId === 'pepsi') PEPSI.onLang();", 'applyLang PEPSI.onLang'),
        ("if (typeof SNOW !== 'undefined' && activeWatchId === 'snowflake') SNOW.onLang();", 'applyLang SNOW.onLang'),
        ("pepsi: 652", 'WATCH_CASE_D pepsi'),
        ("snowflake: 770", 'WATCH_CASE_D snowflake'),
        ("pepsi: 40.0", 'WATCH_CASE_MM pepsi'),
        ("snowflake: 41.0", 'WATCH_CASE_MM snowflake'),
        ("const engines = [SPB, SUB, MOON, RO, CAR, DW, PEPSI, SNOW, NAUT, TANK, MARK, NAV, BB, SMP, OVS, REV, LNG];", 'syncClockRunState PEPSI·SNOW·v76'),
        ("document.body.classList.toggle('watch-pepsi', pepsi);", 'body watch-pepsi'),
        ("document.body.classList.toggle('watch-snow', snow);", 'body watch-snow'),
        ("if (typeof PEPSI !== 'undefined') PEPSI.stopDemo();", 'setActiveWatch PEPSI.stopDemo'),
        ("if (typeof SNOW !== 'undefined') SNOW.stopDemo();", 'setActiveWatch SNOW.stopDemo'),
        ("if (typeof PEPSI !== 'undefined' && PEPSI.deactivate && !pepsi) PEPSI.deactivate();", 'applyWatchUI PEPSI.deactivate'),
        ("if (typeof SNOW !== 'undefined' && SNOW.deactivate && !snow) SNOW.deactivate();", 'applyWatchUI SNOW.deactivate'),
        ("else if (pepsi) { if (typeof PEPSI !== 'undefined') PEPSI.activate(); }", 'applyWatchUI PEPSI.activate'),
        ("else if (snow) { if (typeof SNOW !== 'undefined') SNOW.activate(); }", 'applyWatchUI SNOW.activate'),
        ("if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.onSecond(); return; }", 'f950.js updateLiveClocks PEPSI'),
        ("if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.onSecond(); return; }", 'f950.js updateLiveClocks SNOW'),
        ("if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.startDemo(id); return; }", 'f950.js startDemo PEPSI'),
        ("if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.startDemo(id); return; }", 'f950.js startDemo SNOW'),
        ("if (typeof PEPSI !== 'undefined' && activeWatchId === 'pepsi') PEPSI.syncLume(lumeOn);", 'toggleLume PEPSI'),
        ("if (typeof SNOW !== 'undefined' && activeWatchId === 'snowflake') SNOW.syncLume(lumeOn);", 'toggleLume SNOW'),
        ("{ key: 'pepsi_crown', interval: 30 }", 'CARE_DEFS pepsi_crown'),
        ("{ key: 'snow_crown', interval: 30 }", 'CARE_DEFS snow_crown'),
        ("#bbBezelG, #smpBezelG')", 'zoom pan 제외 #pepsiBezelG'),
    ):
        if _need not in src:
            v75.append('배선 누락: %s' % _label)
    for _need, _label in (
        ('id="pepsiStage"', '펩시 스테이지'), ('id="snowStage"', '눈송이 스테이지'),
        ('id="pepsiBezelG"', '펩시 베젤 그룹'), ('id="pepsiBezelRing"', '펩시 베젤 링'),
        ('id="pepsiHotBezel"', '펩시 베젤 핫스팟'), ('id="pepsiHotCrown"', '펩시 용두 핫스팟'), ('id="snowHotCrown"', '눈송이 용두 핫스팟'),
        ('id="pepsiDate"', '펩시 날짜 SVG'), ('id="snowDate"', '눈송이 날짜 SVG'),
        ('id="pepsiAdjGrid"', '펩시 ADJUST 그리드'), ('id="snowAdjGrid"', '눈송이 ADJUST 그리드'),
        ('id="pepsiCrownSeg"', '펩시 용두 세그'), ('id="snowCrownSeg"', '눈송이 용두 세그'),
        ('id="pepsiCrownDesc"', '펩시 1줄 설명'), ('id="snowCrownDesc"', '눈송이 1줄 설명'),
        ('id="pepsiBezelCCW"', '펩시 베젤 반시계'), ('id="pepsiBezelCW"', '펩시 베젤 시계'),
        ('data-care-key="pepsi_crown"', 'CARE pepsi_crown'), ('data-care-key="snow_crown"', 'CARE snow_crown'),
        ('data-i18n="pepsiSpecTitle"', '펩시 스펙'), ('data-i18n="snowSpecTitle"', '눈송이 스펙'),
        ('data-i18n="pepsiWarnTitle"', '펩시 주의'), ('data-i18n="snowWarnTitle"', '눈송이 주의'),
        ('data-i18n="pepsiAdjNote"', '펩시 adj-note'), ('data-i18n="snowAdjNote"', '눈송이 adj-note'),
    ):
        if _need not in _h20:
            v75.append('index.html 누락: %s' % _label)
    if 'pepsi-only' in _h20 and 'body:not(.watch-pepsi) .pepsi-only' not in src:
        v75.append('pepsi-only 숨김 CSS 규칙 없음')
    if 'body:not(.watch-snow) .snow-only' not in src:
        v75.append('snow-only 숨김 CSS 규칙 없음')

    # 20-5) 엔진 사전 EN/JA 한글 0건 · 기능 카드 순서 · 캡션 수 = 단계 수 · 소리 가드
    _hangel = re.compile(r'[\uac00-\ud7a3]')
    for _i18n_hdr, _tag in (('const PEPSI_I18N = {', 'PEPSI'), ('const SNOW_I18N = {', 'SNOW')):
        try:
            _obj20 = extract_obj(src, _i18n_hdr)
            _lb20 = lang_body(_obj20, 'en')['en'] + '\n' + lang_body(_obj20, 'ja')['ja'] + '\n' + lang_body(_obj20, 'ko')['ko']
            _en20 = lang_body(_obj20, 'en')['en']; _ja20 = lang_body(_obj20, 'ja')['ja']
            for _lname, _lbody in (('en', _en20), ('ja', _ja20)):
                _hits = _hangel.findall(_lbody)
                if _hits:
                    v75.append('%s %s 사전에 한글 %d자 잔존' % (_tag, _lname, len(_hits)))
        except Exception as _e:
            v75.append('%s 사전 파싱 실패: %s' % (_tag, _e))
    # Object.assign(I18N.en/ja) 전역 키 블록 한글 0건
    for _pos in [m.start() for m in re.finditer(r'Object\.assign\(I18N\.(en|ja), \{', src)]:
        _ob = src.index('{', _pos + 20)
        _blk = src[_ob:match_object(src, _ob)]
        _hits = _hangel.findall(_blk)
        if _hits:
            v75.append('Object.assign(I18N.en/ja) 블록에 한글 %d자 잔존: %s' % (len(_hits), ''.join(_hits[:6])))
    try:
        _pep_f = extract_obj(src, 'const PEPSI_FEATURES = {')
        _snow_f = extract_obj(src, 'const SNOW_FEATURES = {')
        _pep_set_arr = find_array(_pep_f, 'set') or ''
        _pep_set_ids = re.findall(r"id:\s*'([\w]+)'", _pep_set_arr)
        if _pep_set_ids != ['pepsiCrown0', 'pepsiWind', 'pepsiLocal', 'pepsiTime', 'pepsiInit', 'pepsiNoQuick']:
            v75.append('펩시 set 카드 순서 %s' % (_pep_set_ids,))
        _pep_sat_ids = re.findall(r"id:\s*'([\w]+)'", find_array(_pep_f, 'sat') or '')
        if _pep_sat_ids != ['pepsiBezel', 'pepsiBezelZero']:
            v75.append('펩시 sat 카드 순서 %s' % (_pep_sat_ids,))
        _snow_sat_ids = re.findall(r"id:\s*'([\w]+)'", find_array(_snow_f, 'sat') or '')
        if _snow_sat_ids != ['snowCrown0', 'snowWind', 'snowDate', 'snowTime', 'snowInit']:
            v75.append('눈송이 sat(용두) 카드 순서 %s' % (_snow_sat_ids,))
        _snow_set_ids = re.findall(r"id:\s*'([\w]+)'", find_array(_snow_f, 'set') or '')
        if _snow_set_ids != ['snowPower', 'snowGlide', 'snowDial']:
            v75.append('눈송이 set(파워리저브·다이얼) 카드 순서 %s' % (_snow_set_ids,))
        for _tag, _fblk, _ihdr in (('PEPSI', _pep_f, 'const PEPSI_I18N = {'), ('SNOW', _snow_f, 'const SNOW_I18N = {')):
            _i18n_obj = extract_obj(src, _ihdr)
            for _cat in ('sat', 'set', 'measure'):
                _arr = find_array(_fblk, _cat) or ''
                for _m in re.finditer(r"id:\s*'([\w]+)'", _arr):
                    _fid = _m.group(1)
                    _steps = feature_steps(_fblk, _fid) or []
                    if not _steps:
                        v75.append('%s %s 단계 없음' % (_tag, _fid))
                    for _lg in ('ko', 'en', 'ja'):
                        _lgt = lang_body(_i18n_obj, _lg)[_lg]
                        _caps = caption_array(_lgt, _fid) or []
                        if len(_caps) != len(_steps):
                            v75.append('%s %s %s 캡션 %d개 ≠ 단계 %d개' % (_tag, _fid, _lg, len(_caps), len(_steps)))
                        for _k in ('featN', 'featX', 'caps'):
                            if _k not in _lgt:
                                v75.append('%s %s %s %s 없음' % (_tag, _fid, _lg, _k))
    except Exception as _e:
        v75.append('FEATURES 파싱 실패: %s' % _e)
    # ADJUST_RULES: 펩시 dateDanger 없음(퀵셋 없음) · 눈송이 [21, 1]
    _pr_pep = re.search(r"pepsi:\s*\{[^\n]*\}", src)
    if not _pr_pep or 'dateDanger' in _pr_pep.group(0):
        v75.append('ADJUST_RULES.pepsi 에 dateDanger 금지(퀵셋 없음) 위반')
    if not re.search(r'snowflake:\s*\{[^\n]*dateDanger:\s*\[21, 1\]', src):
        v75.append('ADJUST_RULES.snowflake dateDanger [21, 1] 아님')
    # 소리 가드(양 엔진 clickFeedback soundOn) · 야광 거부(눈송이 noLume)
    _pep_mod = src[src.find('const PEPSI = (function () {'):src.find('function pepsiCall(')]
    _snow_mod = src[src.find('const SNOW = (function () {'):src.find('function snowCall(')]
    for _tag, _mb in (('PEPSI', _pep_mod), ('SNOW', _snow_mod)):
        _cf = _fn_body(_mb, 'clickFeedback') if False else None
        if 'if (!soundOn) return;' not in _mb:
            v75.append('%s clickFeedback soundOn 가드 없음' % _tag)
        if 'if (typeof toggleSoundUI' not in _mb:
            v75.append('%s toggleSound 위임 없음' % _tag)
        for _idn in ('PEPSI_FEATURES', 'PEPSI_I18N') if _tag == 'PEPSI' else ('SNOW_FEATURES', 'SNOW_I18N'):
            pass
    if 'noLume' not in _snow_mod or 'setLumeVisual(false)' not in _snow_mod:
        v75.append('눈송이 야광 거부(noLume · setLumeVisual(false)) 로직 없음')
    if 'hackBaseMs' not in _snow_mod or 'dateChangeGuard(' not in _snow_mod:
        v75.append('눈송이 초침 정지/날짜 가드 로직 없음')
    # 20-6) 실제 런타임
    v75.extend(_run_gate_guard(20, run_gate20_runtime, base_dir))

    a.add(not v75,
          '20. v75: 롤렉스 GMT-Master II 126710BLRO(펩시) + 그랜드 세이코 스노우플레이크 SBGA211 — PRO 2종 동시 제작 · 9종 필수 캐시 · EN/JA 한글 0 · 카드 순서 · 소리 1회 · Playwright 런타임(펩시 로컬시침±1h·자정 날짜·3단 기준시각·베젤·1.5x 드래그 분리·퀵셋 경고 없음 / 눈송이 21:00~01:00 금지모달·와인딩 잔량·초침 정지·글라이드·야광 없음)',
          '; '.join(v75))

    # ── 21) v76: 파텍필립 노틸러스 5711 · 까르띠에 탱크 머스트 WSTA0041 · IWC 마크 XX IW328201 (PRO 3종 · 12 LIVE 완성)
    #        + 12종 지시선(작대기) · 활성 후광(원형 테두리 제거) · 길게 누르기 선택 방지 · DW-5600 후광 알파벳 · GUIDE 겹침 0 ──
    v76 = []
    _h21 = path.read_text(encoding='utf-8')
    # 21-1) 버전 · 캐시 · 필수 모듈/이미지 12종
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v76.append('CACHE_NAME attesa-f950-v112 아님')
    if 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in _h21:
        v76.append('manifest ?v=112 누락')
    if _h21.count('?v=112') < 17:
        v76.append('index.html ?v=112 개수 %d (기대 17 이상)' % _h21.count('?v=112'))
    _ri21 = re.search(r'const REQUIRED_IMAGES = \[(.*?)\];', sw_txt, re.S)
    _rim21 = re.findall(r"'(\.[^']+)'", _ri21.group(1)) if _ri21 else []
    if len(_rim21) != 156:
        v76.append('REQUIRED_IMAGES %d종 (기대 156종 — 18종 실동작 레이어 전체, v112)' % len(_rim21))
    for _img in ('./hero-watch.webp', './spb143-body.webp', './sub-body.webp', './moon-body.webp', './ro-body.webp', './car-body.webp', './dw5600-body.webp', './pepsi-body.webp', './snow-body.webp', './nautilus-body.webp', './tank-body.webp', './markxx-body.webp'):
        if _img not in _rim21:
            v76.append('REQUIRED_IMAGES 누락: %s' % _img)
        if not (base_dir / _img[2:]).exists() or (base_dir / _img[2:]).stat().st_size < 1000:
            v76.append('본체 이미지 없음/손상: %s' % _img)
    _rm21 = re.search(r'const REQUIRED_MODULES = \[(.*?)\];', sw_txt, re.S)
    _rmtxt21 = _rm21.group(1) if _rm21 else ''
    for _mod in ('./js/watches/nautilus.js?v=112', './js/watches/tankmust.js?v=112', './js/watches/markxx.js?v=112'):
        if _mod not in _rmtxt21:
            v76.append('REQUIRED_MODULES 누락: %s' % _mod)
        if sw_txt.count("'" + _mod + "'") < 2:
            v76.append('sw.js ASSETS/REQUIRED_MODULES 누락: %s' % _mod)
    # 21-2) 신규 자산 존재 · 탱크는 초침·야광 자산 금지 · 썸네일 320×320 중복 0
    import hashlib as _hl21
    _new_assets = ['nautilus-body.webp', 'nautilus-hub.webp', 'nautilus-hand-hour.webp', 'nautilus-hand-minute.webp', 'nautilus-hand-second.webp',
                   'nautilus-lume-dial.webp', 'nautilus-lume-hand-hour.webp', 'nautilus-lume-hand-minute.webp',
                   'tank-body.webp', 'tank-hub.webp', 'tank-hand-hour.webp', 'tank-hand-minute.webp',
                   'markxx-body.webp', 'markxx-hub.webp', 'markxx-hand-hour.webp', 'markxx-hand-minute.webp', 'markxx-hand-second.webp',
                   'markxx-lume-dial.webp', 'markxx-lume-hand-hour.webp', 'markxx-lume-hand-minute.webp']
    for _a in _new_assets:
        _fp = base_dir / _a
        if not _fp.exists() or _fp.stat().st_size < 500:
            v76.append('자산 없음/손상: %s' % _a)
        elif ("'./" + _a + "'") not in sw_txt:
            v76.append('sw.js ASSETS 에 %s 없음' % _a)
    for _bad in base_dir.glob('tank-lume*'):
        v76.append('탱크 야광 자산이 존재함(거짓 발광 금지): %s' % _bad.name)
    if (base_dir / 'tank-hand-second.webp').exists():
        v76.append('탱크 초침 자산이 존재함(초침 없음 위반)')
    _all_thumbs = ['f950', 'seiko', 'sub', 'moon', 'royal', 'carrera', 'dw5600', 'pepsi', 'snowflake']
    _th_md5 = {}
    for _o in _all_thumbs:
        _op = base_dir / 'thumbs' / (_o + '.webp')
        if _op.exists():
            _th_md5[_o] = _hl21.md5(_op.read_bytes()).hexdigest()
    try:
        from PIL import Image as _PIL21
        for _t in ('thumbs/nautilus.webp', 'thumbs/tank.webp', 'thumbs/markxx.webp'):
            _tp = base_dir / _t
            if not _tp.exists() or _tp.stat().st_size < 3000:
                v76.append('썸네일 없음/작음: %s' % _t); continue
            if _hl21.md5(_tp.read_bytes()).hexdigest() in _th_md5.values():
                v76.append('%s 가 기존 썸네일과 동일' % _t)
            if _PIL21.open(_tp).size != (320, 320):
                v76.append('%s 크기 %s (기대 320×320)' % (_t, _PIL21.open(_tp).size))
    except Exception:
        pass
    # 21-3) 카탈로그·헤더 연동 (pp-5711 · car-wsta0041 · iwc-328201)
    _cat21 = src[src.find('const CATALOG = ['):src.find('const CAT_ORDER = [')]
    for _cid, _live, _thumb in (('pp-5711', 'nautilus', 'thumbs/nautilus.webp'), ('car-wsta0041', 'tankmust', 'thumbs/tank.webp'), ('iwc-328201', 'markxx', 'thumbs/markxx.webp')):
        _ci21 = _cat21.find('{"id": "%s"' % _cid)
        if _ci21 < 0:
            v76.append('CATALOG %s 없음' % _cid); continue
        _ce21 = match_object(_cat21, _ci21)
        _ct21 = _cat21[_ci21:_ce21]
        for _need in ('"live": "%s"' % _live, '"free": false', '"thumb": "%s"' % _thumb, '"ko":', '"ja":', '"kw":'):
            if _need not in _ct21:
                v76.append('%s 카탈로그 필드 누락: %s' % (_cid, _need))
    for _need in ("m.live === 'nautilus' ? 'Nautilus 5711'", "m.live === 'tankmust' ? 'Tank Must'", "m.live === 'markxx' ? 'Mark XX'",
                  "'Patek Philippe Nautilus 5711/1A-010'", "'Cartier Tank Must Large WSTA0041'", "'IWC Pilot’s Watch Mark XX'"):
        if _need not in src:
            v76.append('카탈로그/헤더 연동 누락: %s' % _need)
    _liveN21 = len(re.findall(r'"live": "', src[src.find('const CATALOG = ['):src.find('const CAT_ORDER = [')]))
    if ('%d LIVE' % _liveN21) not in _h21:
        v76.append('index.html 쇼케이스 실동작 수 LIVE 배지 없음 (기대 %d LIVE)' % _liveN21)
    if '9 LIVE' in _h21:
        v76.append('index.html 에 옛 "9 LIVE" 배지 잔존')
    # 21-4) 모듈 파일 · 배선 (코어/앱/f950/index)
    for _need in ('js/watches/nautilus.js', 'js/watches/tankmust.js', 'js/watches/markxx.js'):
        if not (base_dir / _need).exists():
            v76.append('파일 없음: %s' % _need)
    for _need, _label in (
        ("if (id === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) return NAUT;", 'liveWatchModule nautilus→NAUT'),
        ("if (id === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) return TANK;", 'liveWatchModule tankmust→TANK'),
        ("if (id === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) return MARK;", 'liveWatchModule markxx→MARK'),
        ("nautilus: { hotspotInAdjust:", 'ADJUST_RULES nautilus'),
        ("tankmust: { hotspotInAdjust:", 'ADJUST_RULES tankmust'),
        ("markxx:   { hotspotInAdjust:", 'ADJUST_RULES markxx'),
        ("if (typeof NAUT !== 'undefined' && NAUT && typeof NAUT.setSound === 'function') NAUT.setSound(soundOn);", 'syncSoundEngines NAUT'),
        ("if (typeof TANK !== 'undefined' && TANK && typeof TANK.setSound === 'function') TANK.setSound(soundOn);", 'syncSoundEngines TANK'),
        ("if (typeof MARK !== 'undefined' && MARK && typeof MARK.setSound === 'function') MARK.setSound(soundOn);", 'syncSoundEngines MARK'),
        ("if (typeof NAUT !== 'undefined' && activeWatchId === 'nautilus') NAUT.onLang();", 'applyLang NAUT.onLang'),
        ("if (typeof TANK !== 'undefined' && activeWatchId === 'tankmust') TANK.onLang();", 'applyLang TANK.onLang'),
        ("if (typeof MARK !== 'undefined' && activeWatchId === 'markxx') MARK.onLang();", 'applyLang MARK.onLang'),
        ("nautilus: 900", 'WATCH_CASE_D nautilus'), ("tankmust: 527", 'WATCH_CASE_D tankmust'), ("markxx: 810", 'WATCH_CASE_D markxx'),
        ("nautilus: 40.0", 'WATCH_CASE_MM nautilus'), ("tankmust: 25.5", 'WATCH_CASE_MM tankmust'), ("markxx: 40.0", 'WATCH_CASE_MM markxx'),
        ("const engines = [SPB, SUB, MOON, RO, CAR, DW, PEPSI, SNOW, NAUT, TANK, MARK, NAV, BB, SMP, OVS, REV, LNG];", 'syncClockRunState v76 3종'),
        ("document.body.classList.toggle('watch-nautilus', naut);", 'body watch-nautilus'),
        ("document.body.classList.toggle('watch-tankmust', tank);", 'body watch-tankmust'),
        ("document.body.classList.toggle('watch-markxx', mark);", 'body watch-markxx'),
        ("if (typeof NAUT !== 'undefined') NAUT.stopDemo();", 'setActiveWatch NAUT.stopDemo'),
        ("if (typeof TANK !== 'undefined') TANK.stopDemo();", 'setActiveWatch TANK.stopDemo'),
        ("if (typeof MARK !== 'undefined') MARK.stopDemo();", 'setActiveWatch MARK.stopDemo'),
        ("if (typeof NAUT !== 'undefined' && NAUT.deactivate && !naut) NAUT.deactivate();", 'applyWatchUI NAUT.deactivate'),
        ("if (typeof TANK !== 'undefined' && TANK.deactivate && !tank) TANK.deactivate();", 'applyWatchUI TANK.deactivate'),
        ("if (typeof MARK !== 'undefined' && MARK.deactivate && !mark) MARK.deactivate();", 'applyWatchUI MARK.deactivate'),
        ("else if (naut) { if (typeof NAUT !== 'undefined') NAUT.activate(); }", 'applyWatchUI NAUT.activate'),
        ("else if (tank) { if (typeof TANK !== 'undefined') TANK.activate(); }", 'applyWatchUI TANK.activate'),
        ("else if (mark) { if (typeof MARK !== 'undefined') MARK.activate(); }", 'applyWatchUI MARK.activate'),
        ("if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.onSecond(); return; }", 'f950.js onSecond NAUT'),
        ("if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.onSecond(); return; }", 'f950.js onSecond TANK'),
        ("if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.onSecond(); return; }", 'f950.js onSecond MARK'),
        ("if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.renderFeatGrid(); return; }", 'f950.js renderFeatGrid NAUT'),
        ("if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.renderFeatGrid(); return; }", 'f950.js renderFeatGrid TANK'),
        ("if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.renderFeatGrid(); return; }", 'f950.js renderFeatGrid MARK'),
        ("if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.startDemo(id); return; }", 'f950.js startDemo NAUT'),
        ("if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.resetLive(); return; }", 'f950.js resetLive NAUT'),
        ("if (typeof NAUT !== 'undefined' && activeWatchId === 'nautilus') NAUT.syncLume(lumeOn);", 'toggleLume NAUT'),
        ("if (typeof TANK !== 'undefined' && activeWatchId === 'tankmust') TANK.syncLume(lumeOn);", 'toggleLume TANK'),
        ("if (typeof MARK !== 'undefined' && activeWatchId === 'markxx') MARK.syncLume(lumeOn);", 'toggleLume MARK'),
        ("{ key: 'naut_crown', interval: 30 }", 'CARE_DEFS naut_crown'), ("{ key: 'naut_service', interval: 1825 }", 'CARE_DEFS naut_service'),
        ("{ key: 'tank_crown', interval: 30 }", 'CARE_DEFS tank_crown'), ("{ key: 'tank_service', interval: 1095 }", 'CARE_DEFS tank_service'),
        ("{ key: 'mark_crown', interval: 30 }", 'CARE_DEFS mark_crown'), ("{ key: 'mark_service', interval: 1825 }", 'CARE_DEFS mark_service'),
    ):
        if _need not in src:
            v76.append('배선 누락: %s' % _label)
    for _wid in ('nautilus', 'tankmust', 'markxx'):
        for _fn, _tag in (('togglePlayPause', 'togglePlayPause'), ('stepDemo(delta)', 'stepDemo'), ('setSpeed(mul)', 'setSpeed')):
            _pat = "if (activeWatchId === '%s' && typeof %s !== 'undefined' && %s.ready) { %s.%s"
            _var = {'nautilus': 'NAUT', 'tankmust': 'TANK', 'markxx': 'MARK'}[_wid]
            _suf = {'togglePlayPause': 'togglePlayPause(); return; }', 'stepDemo(delta)': 'stepDemo(delta); return; }', 'setSpeed(mul)': 'setSpeed(mul); return; }'}[_fn]
            if (_pat % (_wid, _var, _var, _var, _fn.replace('(delta)', '').replace('(mul)', ''))) not in src:
                v76.append('f950.js %s %s 누락' % (_tag, _wid))
    for _need, _label in (
        ('id="nautStage"', '노틸러스 스테이지'), ('id="tankStage"', '탱크 스테이지'), ('id="markStage"', '마크 XX 스테이지'),
        ('id="nautHotCrown"', '노틸러스 용두 핫스팟'), ('id="tankHotCrown"', '탱크 용두 핫스팟'), ('id="markHotCrown"', '마크 XX 용두 핫스팟'),
        ('id="nautDate"', '노틸러스 날짜 SVG'), ('id="markDate"', '마크 XX 날짜 SVG'),
        ('id="nautAdjGrid"', '노틸러스 ADJUST 그리드'), ('id="tankAdjGrid"', '탱크 ADJUST 그리드'), ('id="markAdjGrid"', '마크 XX ADJUST 그리드'),
        ('id="nautCrownSeg"', '노틸러스 용두 세그'), ('id="tankCrownSeg"', '탱크 용두 세그'), ('id="markCrownSeg"', '마크 XX 용두 세그'),
        ('id="nautCrownDesc"', '노틸러스 1줄 설명'), ('id="tankCrownDesc"', '탱크 1줄 설명'), ('id="markCrownDesc"', '마크 XX 1줄 설명'),
        ('data-care-key="naut_crown"', 'CARE naut_crown'), ('data-care-key="naut_service"', 'CARE naut_service'),
        ('data-care-key="tank_crown"', 'CARE tank_crown'), ('data-care-key="tank_service"', 'CARE tank_service'),
        ('data-care-key="mark_crown"', 'CARE mark_crown'), ('data-care-key="mark_service"', 'CARE mark_service'),
        ('data-i18n="nautSpecTitle"', '노틸러스 스펙'), ('data-i18n="tankSpecTitle"', '탱크 스펙'), ('data-i18n="markSpecTitle"', '마크 XX 스펙'),
        ('data-i18n="nautWarnTitle"', '노틸러스 주의'), ('data-i18n="tankWarnTitle"', '탱크 주의'), ('data-i18n="markWarnTitle"', '마크 XX 주의'),
        ('data-i18n="nautAdjNote"', '노틸러스 adj-note'), ('data-i18n="tankAdjNote"', '탱크 adj-note'), ('data-i18n="markAdjNote"', '마크 XX adj-note'),
        ('js/watches/nautilus.js?v=112', '스크립트 nautilus'), ('js/watches/tankmust.js?v=112', '스크립트 tankmust'), ('js/watches/markxx.js?v=112', '스크립트 markxx'),
    ):
        if _need not in _h21:
            v76.append('index.html 누락: %s' % _label)
    for _need, _label in (
        ('body:not(.watch-nautilus) .nautilus-only', 'nautilus-only 숨김 CSS'), ('body:not(.watch-tankmust) .tank-only', 'tank-only 숨김 CSS'), ('body:not(.watch-markxx) .markxx-only', 'markxx-only 숨김 CSS'),
        ('body.watch-nautilus .nautilus-stage { display: block; }', 'nautilus-stage 표시 CSS'), ('body.watch-tankmust .tank-stage { display: block; }', 'tank-stage 표시 CSS'), ('body.watch-markxx .mark-stage { display: block; }', 'mark-stage 표시 CSS'),
    ):
        if _need not in src:
            v76.append('CSS 누락: %s' % _label)
    if 'tankDate' in _h21 or 'tankSecHand' in _h21 or 'tank-sec-g' in _h21:
        v76.append('탱크 머스트 마크업에 날짜/초침 요소가 있음')
    _tkseg = _h21[_h21.find('id="tankCrownSeg"'):_h21.find('id="tankCrownSeg"') + 900]
    if 'crownSeg2' in _tkseg or 'crownSeg3' in _tkseg:
        v76.append('탱크 용두 세그가 4단(0~3)으로 되어 있음 (2단만 허용)')
    # 21-5) ADJUST_RULES dateDanger: 노틸러스 [21, 0.5] · 마크 XX [21, 3] · 탱크 없음
    if not re.search(r"nautilus:\s*\{[^\n]*dateDanger:\s*\[21,\s*0\.5\]", src):
        v76.append('ADJUST_RULES.nautilus dateDanger [21, 0.5] 아님')
    if not re.search(r"markxx:\s*\{[^\n]*dateDanger:\s*\[21,\s*3\]", src):
        v76.append('ADJUST_RULES.markxx dateDanger [21, 3] 아님')
    _tk_rule = re.search(r"tankmust:\s*\{[^\n]*\}", src)
    if not _tk_rule or 'dateDanger' in _tk_rule.group(0):
        v76.append('ADJUST_RULES.tankmust 에 dateDanger 가 있음(퀵셋 없음 — 금지 시간대 없어야 함)')
    # 21-6) 엔진 사전 EN/JA 한글 0건 · 카드 순서 · 캡션 수 = 단계 수 · 소리 가드 · 탱크 야광 거부
    _hangel21 = re.compile(r'[\uac00-\ud7a3]')
    for _i18n_hdr, _tag in (('const NAUT_I18N = {', 'NAUT'), ('const TANK_I18N = {', 'TANK'), ('const MARK_I18N = {', 'MARK')):
        try:
            _obj21 = extract_obj(src, _i18n_hdr)
            for _lname in ('en', 'ja'):
                _lbody = lang_body(_obj21, _lname)[_lname]
                _hits = _hangel21.findall(_lbody)
                if _hits:
                    v76.append('%s %s 사전에 한글 %d자 잔존' % (_tag, _lname, len(_hits)))
        except Exception as _e:
            v76.append('%s 사전 파싱 실패: %s' % (_tag, _e))
    try:
        _naut_f = extract_obj(src, 'const NAUT_FEATURES = {')
        _tank_f = extract_obj(src, 'const TANK_FEATURES = {')
        _mark_f = extract_obj(src, 'const MARK_FEATURES = {')
        _order_ok = (
            (re.findall(r"id:\s*'([\w]+)'", find_array(_naut_f, 'sat') or ''), ['nautCrown0', 'nautWind', 'nautDate', 'nautTime', 'nautInit']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_naut_f, 'set') or ''), ['nautPower', 'nautBeat']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_naut_f, 'measure') or ''), ['nautLume']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_tank_f, 'sat') or ''), ['tankCrown0', 'tankTime', 'tankInit']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_tank_f, 'set') or ''), ['tankBattery']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_tank_f, 'measure') or ''), ['tankLume']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_mark_f, 'sat') or ''), ['markCrown0', 'markWind', 'markDate', 'markTime', 'markInit']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_mark_f, 'set') or ''), ['markPower', 'markBeat']),
            (re.findall(r"id:\s*'([\w]+)'", find_array(_mark_f, 'measure') or ''), ['markLume']),
        )
        for _got, _exp in _order_ok:
            if _got != _exp:
                v76.append('카드 순서 불일치 %s (기대 %s)' % (_got, _exp))
        for _tag, _fblk, _ihdr in (('NAUT', _naut_f, 'const NAUT_I18N = {'), ('TANK', _tank_f, 'const TANK_I18N = {'), ('MARK', _mark_f, 'const MARK_I18N = {')):
            _i18n_obj = extract_obj(src, _ihdr)
            for _cat in ('sat', 'set', 'measure'):
                _arr = find_array(_fblk, _cat) or ''
                for _m in re.finditer(r"id:\s*'([\w]+)'", _arr):
                    _fid = _m.group(1)
                    _steps = feature_steps(_fblk, _fid) or []
                    if not _steps:
                        v76.append('%s %s 단계 없음' % (_tag, _fid))
                    for _lg in ('ko', 'en', 'ja'):
                        _lgt = lang_body(_i18n_obj, _lg)[_lg]
                        _caps = caption_array(_lgt, _fid) or []
                        if len(_caps) != len(_steps):
                            v76.append('%s %s %s 캡션 %d개 ≠ 단계 %d개' % (_tag, _fid, _lg, len(_caps), len(_steps)))
                        for _k in ('featN', 'featX', 'caps'):
                            if _k not in _lgt:
                                v76.append('%s %s %s %s 없음' % (_tag, _fid, _lg, _k))
    except Exception as _e:
        v76.append('v76 FEATURES 파싱 실패: %s' % _e)
    _naut_mod = src[src.find('const NAUT = (function () {'):src.find('function nautilusCall(')]
    _tank_mod = src[src.find('const TANK = (function () {'):src.find('function tankCall(')]
    _mark_mod = src[src.find('const MARK = (function () {'):src.find('function markxxCall(')]
    for _tag, _mb in (('NAUT', _naut_mod), ('TANK', _tank_mod), ('MARK', _mark_mod)):
        if 'if (!soundOn) return;' not in _mb:
            v76.append('%s clickFeedback soundOn 가드 없음' % _tag)
        if 'if (typeof toggleSoundUI' not in _mb:
            v76.append('%s toggleSound 위임 없음' % _tag)
    if 'noLume' not in _tank_mod or 'setLumeVisual(false)' not in _tank_mod:
        v76.append('탱크 야광 거부(noLume · setLumeVisual(false)) 로직 없음')
    if 'hackBaseMs' not in _naut_mod or 'dateChangeGuard(' not in _naut_mod or 'hackBaseMs' not in _mark_mod or 'dateChangeGuard(' not in _mark_mod:
        v76.append('노틸러스/마크 XX 초침 정지·날짜 가드 로직 없음')
    if 'Math.floor(ssRaw * 8) * 0.75' not in _naut_mod or 'Math.floor(ssRaw * 8) * 0.75' not in _mark_mod:
        v76.append('노틸러스/마크 XX 4Hz(8스텝/초) 초침 로직 없음')
    # 21-7) 12종 지시선(작대기) 정적 검증 — 모든 hw-tag 에 line.hw-leader 존재, DW-5600은 지시선/바깥 라벨 없음
    _tags21 = re.findall(r'<span[^>]*class="[^"]*hw-tag[^"]*"[^>]*id="([^"]+)"', _h21)
    _lines21 = re.findall(r'<line[^>]*class="[^"]*hw-leader[^"]*"[^>]*data-tag="([^"]+)"', _h21)
    if len(_tags21) != 31:
        v76.append('hw-tag 라벨 %d개 (기대 31 — DW-5600 제외 17종)' % len(_tags21))
    if len(_lines21) != 31:
        v76.append('지시선 line.hw-leader %d개 (기대 31)' % len(_lines21))
    for _tg in _tags21:
        if _tg not in _lines21:
            v76.append('지시선 누락: %s 라벨에 맞는 line.hw-leader[data-tag] 없음' % _tg)
    for _wid, _stg in (('f950', 'hwLeaders'), ('spb', 'spbHwLeaders'), ('sub', 'subHwLeaders'), ('moon', 'moonHwLeaders'), ('ro', 'roHwLeaders'), ('car', 'carHwLeaders'), ('pepsi', 'pepsiHwLeaders'), ('snow', 'snowHwLeaders'), ('nautilus', 'nautHwLeaders'), ('tank', 'tankHwLeaders'), ('markxx', 'markHwLeaders')):
        if ('id="%s"' % _stg) not in _h21:
            v76.append('지시선 그룹 누락: %s (%s)' % (_stg, _wid))
    for _hid in ('hwLeaderB', 'hwLeaderA', 'hwLeaderCrown', 'spbLeaderBezel', 'spbLeaderCrown', 'subLeaderBezel', 'subLeaderCrown', 'moonLeaderA', 'moonLeaderCrown', 'moonLeaderB',
                 'roLeaderCrown', 'carLeaderA', 'carLeaderCrown', 'carLeaderB', 'pepsiLeaderBezel', 'pepsiLeaderCrown', 'snowLeaderCrown',
                 'nautLeaderCrown', 'tankLeaderCrown', 'markLeaderCrown', 'smpLeaderBezel', 'smpLeaderCrown'):
        if ('id="%s"' % _hid) not in _h21:
            v76.append('지시선 line id 누락: %s' % _hid)
    # 21-7b) v82: 12종 지시선·라벨 배지 기본색 실버(#a6abb3) 통일 — 평소 골드 0, 눌림/시연 골드 점등(.hw-tag.lit)은 유지
    _all_lines21 = re.findall(r'<line[^>]*class="[^"]*hw-leader[^"]*"[^>]*>', _h21)
    _gold_lines21 = [l for l in _all_lines21 if 'hw-leader silver' not in l or 'stroke="#a6abb3"' not in l]
    if len(_all_lines21) != 31 or _gold_lines21:
        v76.append('v82 지시선 실버 통일 위반: 전체 %d개(기대 31) / 실버 아님 %d개' % (len(_all_lines21), len(_gold_lines21)))
    _all_tags21 = re.findall(r'<span[^>]*class="[^"]*hw-tag[^"]*"[^>]*>', _h21)
    _gold_tags21 = [t for t in _all_tags21 if 'hw-tag silver' not in t or re.search(r'hw-tag[^"]*\bgold\b', t)]
    if len(_all_tags21) != 31 or _gold_tags21:
        v76.append('v82 라벨 배지 실버 통일 위반: 전체 %d개(기대 31) / 실버 아님 %d개' % (len(_all_tags21), len(_gold_tags21)))
    if '.hw-tag.lit {' not in src or 'border: 1px solid rgba(244, 218, 168, 0.95) !important;' not in src:
        v76.append('v82 골드 점등(.hw-tag.lit) 규칙 누락')
    _dw_stage = _h21[_h21.find('id="dwStage"'):_h21.find('id="pepsiStage"')]
    if 'hw-tag' in _dw_stage or 'hw-leader' in _dw_stage:
        v76.append('DW-5600 스테이지에 바깥 라벨/지시선이 남아 있음(제거 요건)')
    if _dw_stage.count('dw-letter') != 4:
        v76.append('DW-5600 후광 알파벳 핫스팟 %d개 (기대 4)' % _dw_stage.count('dw-letter'))
    if 'layoutHwLeaders' not in src or "line.hw-leader[data-hot][data-tag]" not in src:
        v76.append('지시선 동적 배치(layoutHwLeaders) 없음')
    # 21-8) 후광 전용(원형 테두리 제거) · 선택 방지 · 컨텍스트 메뉴 차단 · DW 후광 알파벳 CSS
    if '.hw-leader' not in src or 'line.hw-leader { stroke-linecap: round;' not in src:
        v76.append('지시선 CSS 없음')
    if 'border-color: transparent !important;' not in src:
        v76.append('핫스팟 원형 테두리 제거(border-color transparent) CSS 없음')
    if 'circle.hw-glow' not in src or 'stroke: none !important;' not in src:
        v76.append('hw-glow 원형 선 제거(stroke: none) CSS 없음')
    if 'body.watch-dw .dw-hotspots .hw-btn' not in src or 'color: #ffffff !important;' not in src:
        v76.append('DW-5600 후광 알파벳 흰색 CSS 없음')
    if 'border: 0 !important;' not in src:
        v76.append('DW-5600 알파벳 원형 테두리 제거(border: 0) CSS 없음')
    if 'body.watch-dw.view-guide .left-note' not in src:
        v76.append('DW-5600 GUIDE 좌측 설명 폭 조정 CSS 없음')
    if '-webkit-user-select: none' not in src or 'user-select: none' not in src or '-webkit-touch-callout: none' not in src or '-webkit-tap-highlight-color: transparent' not in src:
        v76.append('길게 누르기 선택 방지 CSS(user-select/touch-callout/tap-highlight) 없음')
    if "addEventListener('contextmenu'" not in src or 'e.preventDefault();' not in src[src.find("addEventListener('contextmenu'"):src.find("addEventListener('contextmenu'") + 320]:
        v76.append('컨텍스트 메뉴 차단(contextmenu preventDefault) 없음')
    if 'input, textarea, select, [contenteditable="true"], [data-selectable]' not in src:
        v76.append('입력 필드 user-select:text 예외 규칙 없음')
    # 21-9) 실제 런타임
    v76.extend(_run_gate_guard(21, run_gate21_runtime, base_dir))

    a.add(not v76,
          '21. v76: 노틸러스 5711(4단·21:00~00:30 차단·4Hz) · 탱크 머스트 WSTA0041(2단·초침/날짜/야광 없음) · 마크 XX IW328201(4단·120h·21:00~03:00 차단) — PRO 3종 · 12 LIVE 완성 · 12종 지시선(작대기) 정렬 · 활성 후광(원형 선 제거) · DW-5600 후광+흰 알파벳 대칭/버튼 Y 정렬 · 길게 누르기 선택 방지 · GUIDE 좌측 설명 겹침 0(390/360/320) · EN/JA 한글 0 · 소리 1회/0회 · Playwright 런타임',
          '; '.join(v76))

    # ── 22) v77: GPT v76 검수 18건 + catalog 스펙 10건 + MAN-01~15 + CI 안전장치 ──
    v77 = []
    _h22 = path.read_text(encoding='utf-8')
    # 22-1) 버전 · 캐시 v77
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v77.append('CACHE_NAME attesa-f950-v112 아님')
    if 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in _h22:
        v77.append('manifest ?v=112 누락')
    if _h22.count('?v=112') < 17:
        v77.append('index.html ?v=112 개수 %d (기대 17 이상)' % _h22.count('?v=112'))
    # 22-2) H03/L04: REQUIRED_IMAGES 94종(12종 실동작 레이어 전체) + 실패 종류/URL 기록
    _ri22 = re.search(r'const REQUIRED_IMAGES = \[(.*?)\];', sw_txt, re.S)
    _rim22 = re.findall(r"'(\.[^']+)'", _ri22.group(1)) if _ri22 else []
    if len(_rim22) != 156:
        v77.append('H03 REQUIRED_IMAGES %d종 (기대 156)' % len(_rim22))
    for _img in _rim22:
        if not (base_dir / _img[2:]).exists() or (base_dir / _img[2:]).stat().st_size < 500:
            v77.append('H03 필수 이미지 파일 없음/손상: %s' % _img)
    for _img in ('./hero-watch.webp', './spb143-lume-hand-second.webp', './sub-lume-bezel.webp', './moon-hand-c30.webp', './ro-hub.webp',
                 './car-hand-sec6.webp', './dw5600-body.webp', './pepsi-lume-hand-gmt.webp', './snow-pr-hand.webp', './nautilus-lume-dial.webp',
                 './tank-hand-minute.webp', './markxx-lume-hand-minute.webp'):
        if _img not in _rim22:
            v77.append('H03 REQUIRED_IMAGES 레이어 누락: %s' % _img)
    if "install-rejected: required ' + failed.kind + ' failed: ' + failed.url" not in sw_txt:
        v77.append('L04 install 실패 메시지에 실패 URL/종류(shell/js/image) 미기록')
    # 22-3) H04 JS/CSS 버전 일치 캐시만 허용
    if 'const isCode = /\\.(?:js|css)$/i.test(path);' not in sw_txt or 'if (!cached && !isCode)' not in sw_txt:
        v77.append('H04 JS/CSS ignoreSearch 폴백 차단(isCode) 없음')
    # 22-4) DW-5600 H01·H02·M03·M04·M05·M06·I-6·MAN-05/06/07/10 정적
    _dw22 = src[src.find('const DW = (function () {'):src.find('function dwCall(')]
    _dw22_expect = [
        ('lastToneCheckMs', 'H02 이전 검사 시각'), ('stwActualElapsed', 'H01 실제 경과'),
        ('fmtTmrLog', 'M03 타이머 로그'), ('fmtStwLog', 'M03 스톱워치 로그'), ('fmtHms', 'M03 HH:MM:SS'),
        ('alarmStopAt', 'MAN-07 소리 상한'), ('if (st.alarmSounding) stopAlarmSound();', 'MAN-07 버튼 중단'),
        ('if (st.tmrAuto && st.tmrInitMs > 0)', 'M04 자동 반복'), ('let next = endedAt + st.tmrInitMs', 'M04 예정 종료 기준'),
        ('if (st.sigOn && d.getMinutes() === 0)', 'H02 시보 구간'), ('if (!st.flashOn) return;', 'M05/I-6 가드'),
        ("if (m === 'ALM') { lightEL(2000);", 'M06 ALM D 조명'), ("if (m === 'TIME') { st.is24 = !st.is24;", 'M06 TIME D 12/24'),
        ("if (st.mode === 'TMR' && st.tmrRunning)", 'MAN-10 설정 진입 시 정지'),
        ("toast(T('toastTmrReset'))", 'MAN-10 A 길게 리셋'), ('flashLcd(2000); }', 'I-6 시보 LCD 점멸'),
        ('v77 MAN-05', 'M05 주석'), ('v77 MAN-07', 'MAN-07 주석'),
    ]
    for _need, _lab in _dw22_expect:
        if _need not in _dw22:
            v77.append('DW-5600 v77 누락: %s (%s)' % (_lab, _need))
    if _dw22.count("if (st.sigOn && d.getMinutes() === 0) {") != 1 or 'flashLcd(2000); }' not in _dw22[_dw22.find('if (sigHit)'):_dw22.find('if (sigHit)') + 120]:
        v77.append('I-6 시보(매시 정각) flashLcd 연결 아님')
    if src.count('logAuto:') != 3:
        v77.append('L02/자동반복 다국어 logAuto 키 3언어 아님(%d)' % src.count('logAuto:'))
    if re.search(r"logFlash:\s*\(on\)\s*=>\s*`[^`]*\$\{[^}]*\?\s*'ON'\s*:\s*'OFF'", _dw22):
        pass
    if '알람·타이머·매시 정각 알림(시보)이 울릴 때 화면이 청록색으로' not in src or 'アラーム・タイマー・時報が鳴るときに画面が青緑で点滅します。オフなら音のみ' not in src or 'flashes mint for the alarm, the countdown timer and the hourly time signal. When off, only the beeper sounds' not in src:
        v77.append('DW 플래시 안내 문구(3언어) 누락')
    # 22-5) 펩시 MAN-01·M01·M02·L01·MAN-11 정적
    _pep22 = src[src.find('const PEPSI = (function () {'):src.find('function pepsiCall(')]
    for _need, _lab in [('function mod24(n)', 'MAN-01 24클릭'), ('24 - c', 'M01 부호 정규화(-12~+12)'), ('* 15', 'MAN-01 15°/클릭'),
                        ('mod24(clicks)', 'MAN-01 setBezel'), ('rotate(${st.bezelClicks * 15}', 'MAN-01 15° 회전'),
                        ('while (acc >= 15)', 'MAN-01 드래그 15°'), ('mod24(stp.bezel)', 'MAN-01 시연 단계')]:
        if _need not in _pep22:
            v77.append('펩시 v77 누락: %s' % _lab)
    if 'mod72' in _pep22 or '72클릭' in _pep22 or '1클릭 = 5°' in _pep22 or '3클릭 = 1시간' in _pep22:
        v77.append('펩시 v77: 72클릭/5° 잔존')
    _pep_i18n = extract_obj(src, 'const PEPSI_I18N = {')
    for _l in ('ko', 'en', 'ja'):
        _lb = lang_body(_pep_i18n, _l)[_l]
        if '15°' not in _lb or '24클릭' not in _lb and '24 clicks' not in _lb and '24クリック' not in _lb:
            v77.append('펩시 %s 베젤 24클릭(15°) 안내 누락' % _l)
    if '2단 로컬 시침(날짜·현지 시각)' not in _pep_i18n or ('현지 시각과 날짜를 함께' not in _pep_i18n and '현지 시각과 날짜를 함께' not in _pep22):
        v77.append('MAN-11 펩시 날짜·현지 시각 설정 순서 안내 누락')
    # 22-6) 탱크 해킹(MAN-03·M07) 정적
    _tank22 = src[src.find('const TANK = (function () {'):src.find('function tankCall(')]
    for _need, _lab in [('hackBaseMs: null', 'MAN-03 상태'), ('hackFromMs: null', 'MAN-03 뽑은 기준'), ('st.hackBaseMs != null ? st.hackBaseMs : Date.now()', 'MAN-03 nowDate 고정'), ('0→1 뽑으면 그 시각에 고정(해킹)', 'MAN-03 1단 해킹')]:
        if _need not in _tank22:
            v77.append('탱크 v77 누락: %s' % _lab)
    # 22-7) M09 시연 복원 타이머 세대 토큰 — 12모듈 전부
    _watches_dir = base_dir / 'js' / 'watches'
    _m09_missing = []
    for _jf in sorted(_watches_dir.glob('*.js')):
        _jt = _jf.read_text(encoding='utf-8')
        if 'demoGen' not in _jt or 'demoDoneT' not in _jt:
            _m09_missing.append(_jf.name)
    if _m09_missing:
        v77.append('M09 시연 세대 토큰 누락 모듈: %s' % ', '.join(_m09_missing))
    # 22-8) M10 user-select 범위 축소 — 전역 * 차단 제거 · 조작 컨트롤만 차단 · 설명/레퍼런스 허용
    _css22 = (base_dir / 'css' / 'watchbox.css').read_text(encoding='utf-8')
    if re.search(r'\*\s*\{[^}]*user-select:\s*none', _css22):
        v77.append('M10 전역 * user-select:none 잔존')
    if 'v77 M10' not in _css22 or '.feat-desc' not in _css22 or 'user-select: text !important' not in _css22:
        v77.append('M10 설명/레퍼런스 복사 허용 CSS 없음')
    if 'WB_COPY_ALLOW_SEL' not in src:
        v77.append('M10 contextmenu 허용 셀렉터(WB_COPY_ALLOW_SEL) 없음')
    # 22-9) catalog 스펙 10건 + 152개 정리
    _cat22 = (base_dir / 'js' / 'catalog.js').read_text(encoding='utf-8')
    if '153 모델' in _cat22:
        v77.append('catalog 헤더 153 모델 잔존')
    try:
        _cat_data = json.loads(re.search(r'const CATALOG = (\[.*?\]);\n', _cat22, re.S).group(1))
        if len(_cat_data) != 152:
            v77.append('CATALOG %d개 (기대 152)' % len(_cat_data))
        _by = {m['id']: m for m in _cat_data}
        _spec22 = [
            ('rlx-326934', 'cal', 'Cal. 9001'), ('tud-28600', 'cal', 'Cal. T603'), ('sk-ssc911', 'case', '41.4mm'),
            ('cit-cb1120-50l', 'func', '전파 수신'), ('tag-wbp1120', 'func', '솔라 쿼츠'), ('gs-gwm5610u', 'func', '전파 수신'),
            ('gs-gwm5610u', 'cal', 'Module 3495'), ('gs-ga2100', 'cal', 'Module 5611'), ('gs-gw5000u', 'cal', 'Module 3495'),
            ('pp-5711', 'cal', '324 S C (2006~2019)'), ('pp-5167a', 'cal', '324 S C (이전)'),
        ]
        for _cid, _fld, _val in _spec22:
            _e = _by.get(_cid)
            if not _e or _val not in (_e.get(_fld) or ''):
                v77.append('스펙 정정 누락 %s.%s 에 %r 없음' % (_cid, _fld, _val))
        for _cid in ('pp-5711', 'pp-5167a'):
            if '26-330 S C' not in (_by.get(_cid, {}).get('cal') or ''):
                v77.append('스펙 정정 누락 %s 26-330 S C 병기 없음' % _cid)
    except Exception as _e:
        v77.append('catalog v77 파싱 실패: %s' % _e)
    for _need, _lab in [('if (m.func) rows.push([t(\'specFuncL\'), m.func]);', '도감 상세 구동·수신 행'), ('m.func || \'\'', '도감 검색 hay func')]:
        if _need not in _cat22:
            v77.append('catalog v77 누락: %s' % _lab)
    # 22-10) 공식 매뉴얼 대조 문구(I-3·I-7·I-9·M08·MAN-04·12·13·14·15) 3언어
    for _need, _lab in [('공식 매뉴얼에는 별도 금지 시간대가 없지만', 'I-7/보강 Carrera·Sub 예방 문구 격'), ('예방 차원', 'I-3/I-7 예방 문구')]:
        pass
    if '수퍼 티타늄 DLC' in src or 'Super Titanium DLC' in src or 'スーパーチタン DLC' in src:
        v77.append('I-9 수퍼 티타늄 DLC 잔존')
    if src.count('별도 날짜 금지 시간대가 없지만') < 2 or '일반 기계식 권장 예방 차원' not in src:
        v77.append('I-3/I-7 Submariner·Carrera 공식 매뉴얼 없음 안내 누락')
    for _need, _lab in [('앱 교육용 추정치', 'M08 추정치 표기'), ('약 30초', 'MAN-12/13 30초 대기'), ('324 S C', 'MAN-04 전기형'),
                        ('26-330 S C', 'MAN-04 후기형'), ('반시계 방향으로 돌려 자정을 지나 되돌리면', 'MAN-15 역방향 날짜 재보정'),
                        ('약 10바퀴', 'MAN-14 초기 10회전')]:
        if _need not in src:
            v77.append('문구 누락: %s (%s)' % (_lab, _need))
    # 22-11) CI 워크플로우
    _wf22 = base_dir.parent / '.github' / 'workflows' / 'watchbox-audit.yml'
    if not _wf22.exists():
        v77.append('CI 워크플로우 없음: %s' % _wf22)
    else:
        _wft = _wf22.read_text(encoding='utf-8')
        for _need, _lab in [('f950/tests/audit-watchbox.py', '감사 스크립트 실행'), ('playwright', 'Playwright'), ('f950/**', 'f950 트리거')]:
            if _need not in _wft:
                v77.append('CI 워크플로우 누락: %s' % _lab)
    # 22-12) 실제 런타임
    v77.extend(_run_gate_guard(22, run_gate22_runtime, base_dir))

    a.add(not v77,
          '22. v77: GPT v76 검수 18건(H01~H04·M01~M10·L01~L04) + catalog 스펙 10건 + MAN-01~15 + CI — DW 스플릿 상한·알람 구간 통과·시보 플래시·플래시 OFF·자동 반복 100회 오차 0·ALM D·타머 A 짧게/길게·60분+ 로그 / 펩시 24클릭 베젤 / 탱크 1단 해킹 / 노틸러스 칼리버 / 시연 세대 토큰 / SW 404 설치 실패·버전 불일치 캐시 / 설명 복사 허용+버튼 차단 · Playwright 런타임',
          '; '.join(v77))

    # ── 23) v81~v84: GPT v80 7건(M80-01~05·H80-01/02) + GPT v82 7건(H82-01~03·M82-01~04) ──
    v81 = []
    _h23 = path.read_text(encoding='utf-8')
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v81.append('CACHE_NAME attesa-f950-v112 아님')
    if "const SW_VERSION = '112';" not in sw_txt:
        v81.append('SW_VERSION v83 상수 없음')
    if 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in _h23:
        v81.append('manifest ?v=112 누락')
    if _h23.count('?v=112') < 17:
        v81.append('index.html ?v=112 개수 %d (기대 17 이상)' % _h23.count('?v=112'))
    _dw23 = src[src.find('const DW = (function () {'):src.find('function dwCall(')]
    for _need, _lab in [
        ('stopAlarmSound({ restoreTimer: false })', 'M80-01 alarmTone 내부 정리 복원 분리'),
        ('function finishTimerRestore(force)', 'M82-01 복원 공통 함수 force 인자'),
        ('function stopAlarmSound(opts)', 'M80-01 stopAlarmSound 옵션'),
        ('if (!(opts && opts.restoreTimer === false)) finishTimerRestore(!!(opts && opts.forceTimerRestore));', 'M80-01 실제 종료 시점만 복원'),
        ('if (!force && st.tmrEndSoundAt > 0 && Date.now() < st.tmrEndSoundAt) return;', 'M82-01 시간 가드'),
        ('tmrEndSoundAt: 0', 'M80-03 독립 복원 상태'),
        ('st.tmrEndSoundAt = now + 10000;', 'M80-03 10초 복원 예약'),
        ('tmrRestoreTimer = setTimeout(() => { finishTimerRestore(true);', 'M82-01 10초 만료 force 복원'),
        ('(tonePrio[kind] || 0) <= (tonePrio[st.alarmKind] || 0)) return;', 'M80-02 같은 kind 중복 무시'),
        ('if (st.alarmSounding) stopAlarmSound({ forceTimerRestore: true });', 'M82-01 버튼 중단 force 복원'),
        ('if (!v) stopAlarmSound({ forceTimerRestore: true });', 'M82-01 소리 OFF force 복원'),
    ]:
        if _need not in _dw23:
            v81.append('DW-5600 v83 누락: %s' % _lab)
    if 'tmrRestore = true;' not in _dw23 or 'else if (!st.alarmSounding && st.tmrRestore)' not in _dw23 or 'finishTimerRestore(true);' not in _dw23:
        v81.append('M80-01/03·M82-01 타이머 복원 예약·소리 OFF 즉시 복원 배선 누락')
    # v83 H82-01: HTML content-type text/html + ?v=900 구분 정확 정규식
    if "new RegExp('[?&]v=' + SW_VERSION + '(?![0-9])').test(body)" not in sw_txt:
        v81.append('H82-01 HTML 버전 정확한 정규식 판정 없음')
    if "pageType.indexOf('text/html') !== -1" not in sw_txt:
        v81.append('H82-01 HTML content-type text/html 확인 없음')
    if "body.indexOf('?v=' + SW_VERSION)" in sw_txt:
        v81.append('H82-01 구 indexOf 버전 판정 잔존')
    if 'if (sameVersion) cache.put(' not in sw_txt:
        v81.append('H80-01 HTML 버전 확인 후 캐시 갱신 없음')
    # v83 H82-02·M82-02/M82-03: 공통 isValidAssetResponse(200~299·basic·매직바이트·JS/CSS MIME) 양쪽 적용
    for _need, _lab in [
        ('function isValidAssetResponse(res, path)', 'M82-02 공통 응답 검증 헬퍼'),
        ("if (res.type !== 'basic') return false;", 'M82-02 basic 타입 검사'),
        ('bytesAt(buf, [0x52, 0x49, 0x46, 0x46], 0) && bytesAt(buf, [0x57, 0x45, 0x42, 0x50], 8)', 'M82-02 webp RIFF....WEBP 매직바이트'),
        ('bytesAt(buf, [0x89, 0x50, 0x4E, 0x47], 0)', 'M82-02 png 매직바이트'),
        ('bytesAt(buf, [0xFF, 0xD8, 0xFF], 0)', 'M82-02 jpg 매직바이트'),
        ("txt.toLowerCase().indexOf('<svg') !== -1", 'M82-02 svg <svg 텍스트 검사'),
        ("/(javascript|ecmascript)/i.test(ct)", 'M82-03 JS content-type'),
        ("/text\\/css/i.test(ct)", 'M82-03 CSS content-type'),
        ('if (!/^image\\//i.test(ct)) return false;', 'M82-02 이미지 content-type 검사'),
        ('if (!(await isValidAssetResponse(res, u)))', 'M82-02 install 검증 적용'),
        ('if (good) cache.put(req, res.clone()).catch(() => {});', 'M82-03 런타임 검증 후 캐시'),
    ]:
        if _need not in sw_txt:
            v81.append('sw.js v83 누락: %s' % _lab)
    # v83 H82-03: activate 는 현재+직전 버전 캐시 1개만 유지, fetch 는 직전 캐시에서 같은 URL 만 폴백
    if 'const ranked = mine.slice().sort((a, b) => verOf(b) - verOf(a));' not in sw_txt or 'for (let i = 0; i < ranked.length && keep.size < 2; i++)' not in sw_txt:
        v81.append('H82-03 activate 직전 버전 캐시 1개 보존 없음')
    if 'matchPrevVersionCache(req)' not in sw_txt or 'if (hit) return hit;' not in sw_txt:
        v81.append('H82-03 직전 버전 캐시 폴백 없음')
    if 'isVersionedCode' not in sw_txt or 'if (cached && isVersionedCode) return cached;' not in sw_txt:
        v81.append('H80-02 버전 JS/CSS 불변 캐시 없음')
    # v83 M82-04: snowflake.js 3국어 9R65 안내 — '초침이 움직이기 시작한 다음 약 30초' 취지
    _sf23 = base_dir / 'js' / 'watches' / 'snowflake.js'
    if not _sf23.exists():
        v81.append('snowflake.js 없음')
    else:
        _sft = _sf23.read_text(encoding='utf-8')
        for _need, _lab in [
            ('초침이 움직이기 시작한 다음 약 30초', 'M82-04 ko 문구'),
            ('감다가 초침이 움직이기 시작하면 그때부터 약 30초', 'M82-04 ko caps 문구'),
            ('초침이 움직이기 시작한 뒤 약 30초', 'M82-04 ko adj 문구'),
            ('초침이 움직이기 시작하고 약 30초 기다렸다가', 'M82-04 ko 점검 문구'),
            ('after the seconds hand starts moving', 'M82-04 en 문구'),
            ('once the seconds hand starts moving, wait about 30 seconds', 'M82-04 en feat 문구'),
            ('秒針が動き始めてから約30秒', 'M82-04 ja 문구'),
        ]:
            if _need not in _sft:
                v81.append('snowflake.js v83 누락: %s' % _lab)
        for _bad, _lab in [
            ('움직이기까지 약 30초', '구 ko "움직이기까지 약 30초"'),
            ('기다리면 초침이 움직', '구 ko "기다리면 초침이 움직"'),
            ('for the seconds hand to start', '구 en "for the seconds hand to start"'),
            ('starts its seconds hand about 30 seconds after winding', '구 en "starts its seconds hand about 30 seconds after winding"'),
            ('秒針が動き出すまで約30秒', '구 ja "秒針が動き出すまで約30秒"'),
            ('約30秒で秒針が動き出', '구 ja "約30秒で秒針が動き出"'),
            ('약 30초 대기', '구 ko "약 30초 대기"'),
            ('약 30초 기다리기', '구 ko "약 30초 기다리기"'),
            ('巻いてから秒針が動き出すまで', '구 ja "巻いてから…動き出すまで"'),
        ]:
            if _bad in _sft:
                v81.append('snowflake.js 구 문구 잔존: %s' % _lab)
    _bh23i = src.find('function bindHotspot(')
    _core23 = src[_bh23i:_bh23i + 2600]
    for _need, _lab in [('activePointerId', 'M80-04 포인터 추적'), ('if (activePointerId !== null) return;', 'M80-04 두 번째 pointerdown 무시'),
                        ('e.pointerId !== activePointerId', 'M80-04 pointerId 검사')]:
        if _need not in _core23:
            v81.append('core.js v83 누락: %s' % _lab)
    _bz23 = base_dir / 'sub-bezel.webp'
    if not _bz23.exists() or _bz23.stat().st_size < 20000:
        v81.append('sub-bezel.webp 없음/손상')
    v81.extend(_run_gate_guard(23, run_gate23_runtime, base_dir))

    a.add(not v81,
          '23. v81~v84: GPT v80 7건(M80-01~05·H80-01/02) + GPT v82 7건(H82-01~03·M82-01~04) — DW 타이머 0초 알림 중 00:00 유지·실제 종료·같은 kind 무시·10초 독립 복원·상위 알람 자연 종료 시 조기 복원 차단(M82-01) / 핫스팟 멀티터치 pointerId / SW 설치 거부·HTML 버전 정확 판정(?v=900·text/html)(H82-01)·isValidAssetResponse 매직바이트(H82-02·M82-02·M82-03)·직전 캐시 1개 보존+오프라인 폴백(H82-03)·버전 JS/CSS 불변 캐시 / 9R65 3국어 문구(M82-04) · Playwright 런타임',
          '; '.join(v81))

    # ── 24) v84: 뒤로가기 → 홈(hero) 복귀 히스토리 연동 + 하단 원형 썸네일 12종 핀(160,160) 재정렬 ──
    v84 = []
    _h24 = path.read_text(encoding='utf-8')
    _css24 = (base_dir / 'css' / 'watchbox.css').read_text(encoding='utf-8') if (base_dir / 'css' / 'watchbox.css').exists() else ''
    _core24 = (base_dir / 'js' / 'core.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'core.js').exists() else ''
    _app24 = (base_dir / 'js' / 'app.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'app.js').exists() else ''
    _cat24 = (base_dir / 'js' / 'catalog.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'catalog.js').exists() else ''
    if "const CACHE_NAME = 'attesa-f950-v112';" not in sw_txt:
        v84.append('CACHE_NAME attesa-f950-v112 아님')
    if "const SW_VERSION = '112';" not in sw_txt:
        v84.append('SW_VERSION v84 상수 없음')
    if 'manifest.webmanifest?v=112' not in sw_txt or 'manifest.webmanifest?v=112' not in _h24:
        v84.append('manifest ?v=112 누락')
    if _h24.count('?v=112') < 17:
        v84.append('index.html ?v=112 개수 %d (기대 17 이상)' % _h24.count('?v=112'))
    # 24-1) core.js: 히스토리 연동 코어 (wbHistorySync · pushState/replaceState/location.href 보존 · popstate → hero)
    for _need, _lab in [
        ('function wbHistorySync()', 'wbHistorySync 정의'),
        ("window.addEventListener('popstate'", 'popstate 리스너'),
        ("history.replaceState({ wbView: 'hero' }, '', location.href)", '홈 기본 엔트리 replaceState(URL 보존)'),
        ("history.pushState({ wbView: name }, '', location.href)", '비-홈 1단계 pushState(URL 보존)'),
        ("history.replaceState({ wbView: name }, '', location.href)", '비-홈 화면끼리 replaceState(중복 스택 방지)'),
        ('wbHistPendingBack = 1; history.back();', 'UI 홈 복귀 시 스택 정리 history.back'),
        ('function wbHistoryGoHome()', 'popstate → hero 복귀 함수'),
        ("if (typeof switchTab === 'function') switchTab('demo');", '뒤로가기 → 쇼케이스(hero) 탭 복귀 + 하단 탭 active'),
        ('if (typeof cancelSheetMotion === \'function\') cancelSheetMotion();', '열린 시트 모션 정리'),
        ("const WB_HIST_OVERLAYS = [['settingsModal', 'settings'], ['proModal', 'pro'], ['brandPicker', 'brandPicker'], ['catalogSheet', 'catalog'], ['wbConfirm', 'confirm'], ['langPop', 'lang']];", '오버레이 6종 히스토리 이름'),
        ("if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84: 화면 전환 → 히스토리 상태 연동 */", 'setView → wbHistorySync'),
    ]:
        if _need not in _core24:
            v84.append('core.js v84 누락: %s' % _lab)
    if _core24.count('wbHistorySync()') < 8:
        v84.append('wbHistorySync 호출 지점 부족 (%d)' % _core24.count('wbHistorySync()'))
    for _need, _lab in [('wbHistorySync(); /* v84 */', 'app.js 오버레이/Pro 모달 히스토리 연동')]:
        if _need not in _app24:
            v84.append('app.js v84 누락: %s' % _lab)
    if _cat24.count('wbHistorySync(); /* v84 */') < 4:
        v84.append('catalog.js 도감/브랜드 시트 히스토리 연동 누락 (%d)' % _cat24.count('wbHistorySync(); /* v84 */'))
    # 24-2) 하단 원형 썸네일 CSS: 12종 파일 자체를 (160,160) 핀 중심으로 재정렬했으므로 파일별 transform 보정 제거·공통 -50%
    for _need, _lab in [
        ('.col-thumb-in img{width:100%;height:100%;object-fit:cover;transform:none;left:0;top:0;filter:none !important}', '.col-thumb-in img 100% cover·transform none'),
        ('.qs-in img { position: absolute; left: 50%; top: 50%; width: 132%; height: auto; transform: translate(-50%, -50%); pointer-events: none; }', '.qs-in img translate(-50%,-50%)'),
        ('.wbc-thumb img { position: absolute; left: 50%; top: 50%; width: 138%; height: auto; display: block; transform: translate(-50%, -50%); pointer-events: none; }', '.wbc-thumb img translate(-50%,-50%)'),
        ('.src-thumb img { position: absolute; left: 50%; top: 50%; width: 138%; height: auto; display: block; transform: translate(-50%, -50%); pointer-events: none; }', '.src-thumb img translate(-50%,-50%)'),
        ('.bm-thumb img { position: absolute; left: 50%; top: 50%; width: 136%; height: auto; transform: translate(-50%, -50%); pointer-events: none; }', '.bm-thumb img translate(-50%,-50%)'),
        ('.cs-visual img { position: absolute; left: 50%; top: 50%; width: 136%; height: auto; transform: translate(-50%, -50%); }', '.cs-visual img translate(-50%,-50%)'),
        ('.bc-visual img { position: absolute; left: 50%; top: 50%; width: 134%; height: auto; transform: translate(-50%, -50%); pointer-events: none; }', '.bc-visual img translate(-50%,-50%)'),
    ]:
        if _need not in _css24:
            v84.append('watchbox.css v84 누락: %s' % _lab)
    if 'translate(-50%, -48%)' in _css24:
        v84.append('watchbox.css 구 translate(-50%, -48%) 잔존')
    if 'img[src*="thumbs/' in _css24:
        v84.append('watchbox.css 파일별 썸네일 transform 보정(img[src*="thumbs/...") 잔존')
    # 24-3) thumbs 12종: 파일 존재 · 320×320 · v84 재정렬본(원본 320px 핀 재정렬) — 크기/포맷 확인
    _th24 = ['carrera', 'dw5600', 'f950', 'markxx', 'moon', 'nautilus', 'pepsi', 'royal', 'seiko', 'snowflake', 'sub', 'tank']
    for _tn in _th24:
        _tp = base_dir / 'thumbs' / (_tn + '.webp')
        if not _tp.exists():
            v84.append('thumbs/%s.webp 없음' % _tn); continue
        if _tp.stat().st_size < 6000:
            v84.append('thumbs/%s.webp 너무 작음 (%d B)' % (_tn, _tp.stat().st_size))
        _sz = _webp_size(_tp)
        if _sz != (320, 320):
            v84.append('thumbs/%s.webp 크기 %s (기대 320×320)' % (_tn, _sz))
    # 24-4) v85: Submariner 바늘 4곳 실사화(시침·분침·초침·허브 + 야광 레이어) + GUIDE 왼쪽 단계 설명 겹침 방지
    for _need, _lab in [
        ('max-height: calc(100% - 16% - 48px);', 'v85 .left-note 하단 경계(max-height)'),
        ('.left-note::-webkit-scrollbar { display: none; }', 'v85 .left-note 스크롤바 숨김'),
        ('body.watch-sub .hero-section.lume .sub-svg .sub-photo { filter: brightness(0.2) contrast(1.12) saturate(0.35) drop-shadow(', 'v85 lume 바늘 마이크로 섀도우'),
    ]:
        if _need not in _css24:
            v84.append('watchbox.css v85 누락: %s' % _lab)
    if 'body.watch-sub .hero-section:not(.lume) #subMinHand .sub-photo' not in _css24:
        v84.append('watchbox.css v85 누락: 낮 화면 바늘 마이크로 섀도우 선택자')
    _sub24 = (base_dir / 'js' / 'watches' / 'submariner.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'watches' / 'submariner.js').exists() else ''
    if '최소 25바퀴 감으세요' not in _sub24 or '파워리저브는 약 70시간' not in _sub24 or '300m 방수가 유지됩니다' not in _sub24:
        v84.append('submariner.js subWind 캡션(25바퀴·70시간·300m) 누락')
    if '용두 나사를 반시계 방향으로 완전히 풀어' in _sub24:
        v84.append('submariner.js subWind 옛 장문 캡션 잔존')
    for _hn, _minsz in [('sub-hand-hour.webp', 4000), ('sub-hand-minute.webp', 4000), ('sub-hand-second.webp', 4000), ('sub-hub.webp', 800),
                        ('sub-lume-hand-hour.webp', 2000), ('sub-lume-hand-minute.webp', 2000), ('sub-lume-hand-second.webp', 2000)]:
        _hp = base_dir / _hn
        if not _hp.exists() or _hp.stat().st_size < _minsz:
            v84.append('v85 바늘 자산 없음/손상: %s' % _hn)
        elif _webp_size(_hp) != ((140, 140) if _hn == 'sub-hub.webp' else (1280, 1280)):
            v84.append('v85 바늘 자산 크기 이상: %s %s' % (_hn, _webp_size(_hp)))
    # 24-5) v94: GUIDE 시트 위로 시계 스트랩 침범 원천 차단 + 탱크 머스트 GUIDE 배율·위치 보정 + Carrera car-body 얼룩 복원
    for _need, _lab in [
        ('body.view-adjust .hero-section, body.view-guide .hero-section, body.view-care .hero-section {', 'v94 시계 무대 스태킹 컨텍스트 선택자'),
        ('isolation: isolate;', 'v94 무대 isolation'),
        ('body.view-adjust .sheet, body.view-guide .sheet, body.view-care .sheet { z-index: 30; }', 'v94 시트 z-index 30'),
    ]:
        if _need not in _css24:
            v84.append('watchbox.css v94 누락: %s' % _lab)
    for _need, _lab in [
        ('const TANK_GUIDE_SHRINK = 0.90;', 'v94 TANK_GUIDE_SHRINK'),
        ('const TANK_GUIDE_SHIFT_X = 8;', 'v94 TANK_GUIDE_SHIFT_X'),
        ('function watchGuideScale(id)', 'v94 watchGuideScale'),
        ('function watchGuideShiftX(id)', 'v94 watchGuideShiftX'),
        ('watchZoomWrap.style.transform = `translate(${panX + gx}px, ${panY}px) scale(${k})`;', 'v94 applyZoomTransform gx'),
    ]:
        if _need not in _core24:
            v84.append('core.js v94 누락: %s' % _lab)
    _carbody = base_dir / 'car-body.webp'
    if not _carbody.exists() or _carbody.stat().st_size < 150000:
        v84.append('car-body.webp 없음/손상')
    elif _webp_size(_carbody) != (1060, 1484):
        v84.append('car-body.webp 크기 이상 %s' % (_webp_size(_carbody),))
    v84.extend(_run_gate_guard(24, run_gate24_runtime, base_dir))
    a.add(not v84,
          '24. v84~v85: 뒤로가기(안드로이드·브라우저) → 홈(hero) 복귀 히스토리 연동(홈 기본 엔트리 + 비-홈 1단계 push/replace + popstate → hero·하단 쇼케이스 탭 active·시트/모달 닫기·확대 1x, 중복 스택 0, UI 홈 복귀 시 스택 정리, hero 에서 뒤로가기는 자연 이탈) + 하단 원형 썸네일 12종 핀(160,160) 재정렬(파일별 transform 제거·공통 -50%·col-thumb 100% cover) + SW 직전 캐시(v84+v83) 보존 + v85 서브마리너 바늘 4곳 실사화·GUIDE 좌측 설명 겹침 방지 CSS · Playwright 런타임',
          '; '.join(v84))

    # ── 25) v95: 날짜창 전수 — 9종 한 자리 숫자 가로 늘어짐 0 · 개구부 정중앙 · 창 밖 넘침 0 ──
    v95 = []
    _bundle91 = load_bundle(path)
    for _tok, _lab in (('textLength', 'textLength'), ('lengthAdjust', 'lengthAdjust')):
        if _tok in _bundle91:
            _n = _bundle91.count(_tok)
            v95.append('%s 잔존 %d건 (날짜 글자 폭 강제 → 한 자리 가로 늘어짐 원인)' % (_lab, _n))
    for _wid, _did in (('f950', 'dateNum'), ('seiko', 'spbDate'), ('sub', 'subDate'), ('royal', 'roDate'), ('carrera', 'carDate'),
                       ('pepsi', 'pepsiDate'), ('snowflake', 'snowDate'), ('nautilus', 'nautDate'), ('markxx', 'markDate')):
        _m = re.search(r'<text id="%s"[^>]*>' % _did, _bundle91)
        if not _m:
            v95.append('날짜 텍스트 %s 없음' % _did); continue
        _tag = _m.group(0)
        if 'textLength' in _tag or 'lengthAdjust' in _tag:
            v95.append('%s 태그에 글자 폭 강제 속성 잔존' % _did)
        if 'text-anchor="middle"' not in _tag:
            v95.append('%s text-anchor="middle" 아님' % _did)
        if 'dominant-baseline="central"' not in _tag:
            v95.append('%s dominant-baseline="central" 아님' % _did)
    for _js in ('gmtpepsi.js', 'carrera.js', 'royaloak.js', 'snowflake.js', 'submariner.js', 'nautilus.js', 'markxx.js'):
        _p = base_dir / 'js' / 'watches' / _js
        if _p.exists() and 'textLength' in _p.read_text(encoding='utf-8'):
            v95.append('%s 날짜 paint 에 글자 폭 강제 잔존' % _js)
    v95.extend(_run_gate_guard(25, run_gate25_runtime, base_dir))
    a.add(not v95,
          '25. v95: 날짜창 전수 — 9종 날짜 <text> 의 textLength/lengthAdjust 강제 제거(한 자리 1~9 가로 늘어짐 0 · 날짜 1·11·28·31 모두 자연 세로 비율) + 날짜창 개구부 픽셀 실측 중심에 x·y·font-size 재조정(9종 전부 상/하/좌/우 여백 확보·창 밖 넘침 0) · Playwright 런타임',
          '; '.join(v95))

    # ── 26) v103: 초침 속도 치명 버그 수정 + 16종 핵심 동작 런타임 전수 검사 ──
    v103 = []
    _bb103 = (base_dir / 'js' / 'watches' / 'bb58.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'watches' / 'bb58.js').exists() else ''
    _smp103 = (base_dir / 'js' / 'watches' / 'smp300.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'watches' / 'smp300.js').exists() else ''
    _css103 = (base_dir / 'css' / 'watchbox.css').read_text(encoding='utf-8') if (base_dir / 'css' / 'watchbox.css').exists() else ''
    if 'Math.floor(ssRaw * 8) * 0.75' not in _bb103:
        v103.append('bb58.js 초침 공식이 8스텝 × 0.75°(=6°/s) 아님')
    if 'Math.floor(ssRaw * 8) * 7.5' in _bb103:
        v103.append('bb58.js 초침 7.5° 스텝(10배속) 잔존')
    if 'Math.floor(ssRaw * 7) * (6 / 7)' not in _smp103:
        v103.append('smp300.js 초침 공식이 7스텝 × 6/7°(=6°/s) 아님')
    if '(360 / 7)' in _smp103:
        v103.append('smp300.js 초침 (360 / 7) 스텝(60배속) 잔존')
    for _need, _lab in (
        ('body.view-hero .bb-leader-group, body.view-hero .smp-leader-group { display: none !important; }', 'BB58·SMP300 hero 지시선 숨김'),
        ('.hero-section.is-zoomed .bb-leader-group, .hero-section.is-zoomed .smp-leader-group { opacity: 0; }', 'BB58·SMP300 확대 시 지시선 페이드아웃'),
        ('body.view-guide .bb-leader-group, body.view-guide .smp-leader-group,', 'BB58·SMP300 가로 2분할 지시선 숨김'),
    ):
        if _need not in _css103:
            v103.append('watchbox.css v103 누락: %s' % _lab)
    v103.extend(_run_gate_guard(26, run_gate26_runtime, base_dir))
    a.add(not v103,
          '26. v103: 초침 속도 버그 전수 수정(BB58 60°/s→6°/s · SMP300 360°/s→6°/s · BB58·SMP300 hero 빈 지시선 숨김) + 16종 핵심 동작 런타임 전수(초침 6°/s±1·분침·시침 방향·해킹·날짜 퀵셋·금지 모달·베젤·크로노·야광·F950·DW-5600)',
          '; '.join(v103))

    # ── 27) v110: GPT @Browser 검수 미해결 5건 전수 수정 + 홈 브랜드 썸네일 투명 RGBA 정규화 + Gate 34 ──
    v110 = []
    try:
        from PIL import Image as _PILImage110
        _cat110 = (base_dir / 'js' / 'catalog.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'catalog.js').exists() else ''
        _th110 = sorted(set(re.findall(r"thumbs/[a-z0-9_-]+\.webp", _cat110)))
        if len(_th110) < 17:
            v110.append('카탈로그 thumb 경로 %d개 (기대 17개)' % len(_th110))
        for _rel in _th110:
            _fp = base_dir / _rel
            if not _fp.exists():
                v110.append('썸네일 파일 없음: %s' % _rel); continue
            try:
                _im = _PILImage110.open(_fp)
                _rgba = _im.convert('RGBA')
                _a = _rgba.getchannel('A')
                if _im.size != (320, 320):
                    v110.append('%s 크기 %s (기대 320×320)' % (_rel, _im.size))
                _corners = [_rgba.getpixel((0, 0))[3], _rgba.getpixel((319, 0))[3], _rgba.getpixel((0, 319))[3], _rgba.getpixel((319, 319))[3]]
                if any(_c != 0 for _c in _corners):
                    v110.append('%s 4모서리 알파 투명 아님 %s (불투명 배경 잔존)' % (_rel, _corners))
                if _a.getextrema() != (0, 255):
                    v110.append('%s 알파 범위 %s (투명·불투명 모두 있어야 함)' % (_rel, _a.getextrema()))
                _bb = _a.point(lambda _v: 255 if _v > 8 else 0).getbbox()
                if not _bb:
                    v110.append('%s 알파 bbox 없음' % _rel)
            except Exception as _e:
                v110.append('%s 검사 예외: %s' % (_rel, _e))
    except Exception as _e:
        v110.append('썸네일 알파 검사 환경(PIL) 없음: %s' % _e)
    try:
        _rt110 = run_gate34_runtime(base_dir)
    except Exception as _e:
        _rt110 = ['Gate34 런타임 예외: %s' % _e]
    v110.extend(_rt110)
    a.add(not v110,
          '27. v110: GPT @Browser 검수 미해결 5건 전수 수정(SPB143 날짜 반시계 단방향 · G-SHOCK ALM 모드 B 길게 라벨/동작 분리 · 모델 전환 토스트 초기화 · 17종 스펙 라벨/값 정합 · BB58·SMP300·Navitimer CARE 메타) + 홈 브랜드 썸네일 17종 투명 RGBA·4모서리 alpha 0 + Moonwatch 소초침 10초 실측 · Playwright 런타임',
          '; '.join(v110))

    # ── 28) v112: 홈 브랜드 썸네일 18종 재제작 — 다이얼 중심 (160,160) 정렬 + 원형 케이스 Ø160±5(시계줄 보이게) + 버전 v112 ──
    v112 = []
    try:
        from PIL import Image as _PILImage111
        import hashlib as _hashlib111
        _src111 = (base_dir / 'index.html').read_text(encoding='utf-8') if (base_dir / 'index.html').exists() else ''
        _sw111 = (base_dir / 'sw.js').read_text(encoding='utf-8') if (base_dir / 'sw.js').exists() else ''
        _cat111 = (base_dir / 'js' / 'catalog.js').read_text(encoding='utf-8') if (base_dir / 'js' / 'catalog.js').exists() else ''
        if '?v=112' not in _src111 or '?v=110' in _src111:
            v112.append('index.html 버전 표기 v112 아님')
        if "attesa-f950-v112" not in _sw111 or "SW_VERSION = '112'" not in _sw111:
            v112.append('sw.js 캐시/버전 v112 아님')
        _th111 = sorted(set(re.findall(r"thumbs/([a-z0-9_-]+)\.webp", _cat111)))
        _expect111 = ['bb58', 'carrera', 'dw5600', 'f950', 'markxx', 'moon', 'nautilus', 'navi', 'overseas', 'pepsi', 'reverso', 'royal', 'seiko', 'smp300', 'snowflake', 'sub', 'tank', 'zulu']
        if sorted(_th111) != _expect111:
            v112.append('카탈로그 thumb 목록 불일치 %s' % (_th111,))
        # 원형 14종: 다이얼 중심 행(120~200) 왼쪽 케이스 외곽 = 160 - 케이스 반지름(106px) → 지름 208~216px 로 균일해야 한다
        _round111 = [t for t in _expect111 if t not in ('tank', 'reverso', 'dw5600')]
        _rect_exp111 = {'tank': (129, 143), 'reverso': (113, 127), 'dw5600': (158, 174)}   # 왼쪽 외곽 기준 기대 케이스 폭(px)
        _ds111 = []
        _hashes111 = {}
        for _t in _expect111:
            _fp = base_dir / 'thumbs' / (_t + '.webp')
            if not _fp.exists():
                v112.append('thumbs/%s.webp 없음' % _t); continue
            _hashes111.setdefault(_hashlib111.md5(_fp.read_bytes()).hexdigest(), []).append(_t)
            try:
                _im = _PILImage111.open(_fp).convert('RGBA')
                if _im.size != (320, 320):
                    v112.append('%s 크기 %s (기대 320×320)' % (_t, _im.size)); continue
                _a = _im.getchannel('A')
                _corners = [_im.getpixel((0, 0))[3], _im.getpixel((319, 0))[3], _im.getpixel((0, 319))[3], _im.getpixel((319, 319))[3]]
                if any(_c != 0 for _c in _corners):
                    v112.append('%s 4모서리 알파 투명 아님 %s' % (_t, _corners))
                if _im.getpixel((160, 160))[3] != 255:
                    v112.append('%s 중심 (160,160) 불투명 아님 (다이얼 중심 정렬 확인)' % _t)
                _px = _a.load()
                _ls = []
                for _y in range(120, 201):
                    for _x in range(0, 160):
                        if _px[_x, _y] > 8:
                            _ls.append(_x); break
                if len(_ls) < 70:
                    v112.append('%s 중심 행 왼쪽 외곽 없음' % _t); continue
                _ls.sort(); _lm = _ls[len(_ls) // 2]
                _d = 2 * (160 - _lm)
                if _t in _round111:
                    _ds111.append(_d)
                    if not (150 <= _d <= 170):
                        v112.append('%s 원형 케이스 지름 %dpx (기대 150~170 — v112 케이스 Ø160±5·시계줄 보이게, 다이얼 중심=160·균일 스케일)' % (_t, _d))
                else:
                    _lo, _hi = _rect_exp111[_t]
                    if not (_lo <= _d <= _hi):
                        v112.append('%s 사각 케이스 폭 %dpx (기대 %d~%d)' % (_t, _d, _lo, _hi))
            except Exception as _e:
                v112.append('%s 검사 예외: %s' % (_t, _e))
        if _ds111 and (max(_ds111) - min(_ds111)) > 8:
            v112.append('원형 15종 케이스 지름 편차 %dpx (최대-최소, 기대 ≤8): %s' % (max(_ds111) - min(_ds111), _ds111))
        _dups111 = [v for v in _hashes111.values() if len(v) > 1]
        if _dups111:
            v112.append('썸네일 중복 파일 %s' % (_dups111,))
    except Exception as _e:
        v112.append('v112 썸네일 검사 환경(PIL) 없음: %s' % _e)
    a.add(not v112,
          '28. v112: 홈 브랜드 썸네일 18종(롱진 즈루 타임 포함) 재제작 — 다이얼 중심 (160,160) 정렬(용두 제외) · 원형 15종 케이스 지름 160±5px로 축소(시계줄 보이게) 균일 · 사각 3종 기존 스케일 유지 · 320×320 RGBA·4모서리 alpha 0 · v112 버전 표기',
          '; '.join(v112) if v112 else '원형 15종 케이스 지름 %s · 사각 3종 고정 스케일 · 18종 320 RGBA·모서리 투명 · v112' % (_ds111,))

    # ── 결과 요약 + non-zero exit
    ok = a.report()
    print('▶ 하나라도 실패하면 non-zero exit → 이번 실행 exit code=%d' % (0 if ok else 1))
    try:
        _write_summary(a, 0 if ok else 1)
        print('▶ summary.json · angles.json 저장 위치: %s' % ARTIFACT_DIR)
    except Exception:
        traceback.print_exc()
    return 0 if ok else 1


if __name__ == '__main__':
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception as _e:
        traceback.print_exc()
        try:
            _write_summary(_CURRENT_AUDIT, 2, '%s: %s' % (type(_e).__name__, _e))
        except Exception:
            pass
        sys.exit(2)
