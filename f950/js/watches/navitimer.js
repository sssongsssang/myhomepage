// Watch Box v72 — watches/navitimer.js: Breitling Navitimer AB0138241C1A1 (Cal. Cal. B01) 전용 로직·데이터


    /* ══════════════════════════════════════════════════════════
       v53 — Step 6: 브라이틀링 내비타이머 크로노그래프 43mm (AB0138241C1A1 · Cal. B01)
       브라이틀링 공식 안내서(Navitimer B01 46/43/41, 2020-06) 1:1 — 용두 0단 수동 와인딩(약 40회) / 1단 날짜(시계 방향) / 2단 시각(스톱세컨즈) /
       A(2시) 시작·정지 · B(4시) 정지 시 리셋 · 30분(3시)·12시간(6시)·스몰 세컨드(9시)·날짜(6시 서브다이얼 창) · 70h · 양방향 슬라이드 룰 베젤
       ══════════════════════════════════════════════════════════ */
    const NAV_I18N = {
      ko: {
        liveTitle: '내비타이머 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: 'Cal. B01 · 70시간', heroPrefix: 'Cal. B01', hourShort: '시간', demoWord: '시연', modeAuto: 'Cal. B01 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeChrono: '크로노 · 작동', livePill: '실시간', manualPill: '수동',
        crown0: '용두 0단 · 수동 감기', crown1: '용두 1단 · 날짜 조정', crown2: '용두 2단 · 시각 조정',
        crownS0: '0단 · 수동 감기', crownS1: '1단 · 날짜 조정', crownS2: '2단 · 시각 조정',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', exTag: '예시', turnUnit: '바퀴', runWord: '작동 중', stopWord: '정지',
        modeWord: ['와인딩', '날짜', '시각'],
        windingMsg: '0단에서는 용두를 시계 방향으로 돌려야 태엽이 감깁니다. 반시계 방향은 감기지 않습니다.',
        noDateCCW: '날짜는 1단에서 시계 방향으로만 바뀝니다. 반시계 방향은 효과가 없습니다.',
        dateDanger: '지금은 밤 9시~새벽 3시(21:00~03:00) 사이입니다. 브라이틀링 공식 매뉴얼(Cal. B01)에는 별도 날짜 금지 시간대가 없지만, 일반 기계식 권장 예방 차원에서 안내합니다 — 날짜 변경이 걸리면 날짜가 넘어가지 않을 수 있어 2단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 1단(날짜 단수)에서 날짜를 맞추세요.',
        chronoRunningWarn: '크로노그래프가 작동 중입니다 — 먼저 A(2시) 푸셔로 정지한 뒤 B(4시) 푸셔로 리셋하세요. 작동 중에는 리셋 푸셔를 절대 누르지 마세요.',
        manualTitle: '직접 조작 · 내비타이머', manualCap: 'A(2시) 시작·정지 · B(4시) 리셋 · 용두 0단 와인딩 / 1단 날짜 / 2단 시각',
        manualLog: '직접 조작 모드입니다. A·B 푸셔와 용두로 크로노그래프·날짜·시각을 조작해 보세요.',
        logStart: (s) => `A 시작 → ${s}`, logStop: (s) => `A 정지 → ${s}`, logReset: 'B 리셋 → 크로노그래프 0',
        logCrown: (n) => ['용두 0단 (수동 와인딩)', '용두 1단 (날짜 퀵셋)', '용두 2단 (시각 · 스몰 세컨드 정지)'][n],
        logWind: (n, p) => `수동 와인딩 ${n}회차 · 파워 ${p}h`,
        logDate: (d) => `날짜 조정 ${d > 0 ? '+' : ''}${d}일`,
        logTime: (d) => `시각 조정 ${d > 0 ? '+' : ''}${d}분`,
        logWarn: '작동 중 리셋 푸셔 — 동작하지 않음 (정지 후 리셋)',
        mState: (run, e, crown, p, da, tm) => `${run ? '작동 중' : '정지'} ${e} · 용두 ${crown}단(${['와인딩', '날짜', '시각'][crown]}) · ${da >= 0 ? '+' : ''}${da}일 · ${tm >= 0 ? '+' : ''}${tm}분 · 파워 ${p}h`,
        monthFmt: (m, d) => `${m}월 ${d}일`,
        featN: {
          navChrono: '크로노그래프 시작·정지', navReset: '크로노그래프 리셋',
          navCounters: '30분·12시간 카운터', navBezel: '슬라이드 룰 베젤 회전',
          navWind: '0단 · 수동 와인딩', navDate: '1단 · 날짜 퀵셋', navTime: '2단 · 시각 설정 (스톱세컨즈)', navPower: '70시간 파워리저브',
          navLume: 'Super-LumiNova 야광 (시분침·인덱스)', navWater: '30m(3 bar) 방수 · 수영 부적합', navService: '개스킷 2년 · 연 1회 방수 점검'
        },
        featX: {
          navChrono: ['A · 2시 푸셔', '2시 방향 START/STOP 푸셔를 누를 때마다 중앙 크로노 초침이 시작·정지합니다 (1/4초)'],
          navReset: ['B · 4시 푸셔', '정지 상태에서 4시 방향 리셋 푸셔를 누르면 크로노그래프 바늘이 모두 0으로 돌아갑니다'],
          navCounters: ['3시 · 6시 · 9시 원', '3시 원은 스톱워치 분(최대 30분) · 6시 원은 스톱워치 시간(최대 12시간) · 9시 원은 평소 도는 현재 초'],
          navBezel: ['양방향 회전 베젤', '검정 슬라이드 룰 베젤은 양방향으로 자유롭게 돌아갑니다 — 베젤을 끌거나 ◀ ▶ 버튼으로 돌려 빨간 60 삼각을 분침에 맞추면 경과 분을 읽을 수 있습니다'],
          navWind: ['0단 · 시계 방향', '용두가 눌린 0단에서 시계 방향으로 여러 번 돌려 태엽을 감습니다 (반시계는 감기지 않음 · 힘주지 말 것)'],
          navDate: ['1단 · 시계 방향', '1단에서 시계 방향으로 돌려 날짜를 맞춥니다 — 밤 9시~새벽 3시에는 피하세요'],
          navTime: ['2단 · 초침 정지', '2단으로 뽑으면 9시 스몰 세컨드가 멈추고, 원하는 방향으로 돌려 시각을 맞춥니다'],
          navPower: ['파워리저브 70시간', '양방향 로터로 자동으로 감기며 완충 시 약 70시간 — 주말을 넘겨도 멈추지 않습니다'],
          navLume: ['Super-LumiNova', 'Super-LumiNova가 시·분침과 12개 아워 인덱스 끝의 야광 블록(12시 더블 바톤은 두 칸)에서 발광합니다 — 크로노 초침·서브다이얼 바늘은 야광 없음'],
          navWater: ['3 bar (30m)', '수영·샤워에 적합하지 않은 생활 방수입니다 — 물기 있을 때 푸셔·용두·베젤 조작 금지, 사용 후 용두를 0단에 완전히 눌러 둡니다'],
          navService: ['개스킷 2년', '브라이틀링 공식 안내서: 개스킷은 2년마다 교체, 방수 점검은 연 1회 — 스틸 브레이슬릿은 민물 헹굼·부드러운 솔 청소']
        },
        caps: {
          navChrono: [
            '1단계: 2시 방향 START/STOP 푸셔(A)를 누르면 중앙 크로노그래프 초침이 움직이기 시작합니다. Cal. B01(28,800회/시 = 4 Hz)이라 1/4초 단위로 움직이고, 9시 스몰 세컨드는 계속 시간을 보여 줍니다.',
            '2단계: 다시 누르면 그 자리에서 정지합니다 — 한 번 누를 때마다 시작과 정지가 번갈아 동작하고, 정지한 뒤에도 경과 시간은 그대로 표시됩니다.'
          ],
          navReset: [
            '1단계: A(2시) 푸셔를 누르면 크로노그래프가 시작됩니다. 중앙 초침·30분·12시간 카운터가 경과 시간을 재기 시작합니다.',
            '2단계: A(2시) 푸셔를 다시 누르면 그 자리에서 정지합니다. 정지한 뒤에도 경과 시간은 그대로 표시됩니다.',
            '3단계: 정지 상태에서 B(4시) 리셋 푸셔를 누르면 중앙 초침·30분 카운터·12시간 카운터가 모두 0으로 돌아갑니다. 작동 중에 리셋 푸셔를 누르면 무브먼트에 무리가 가니 절대 누르지 마세요(0으로 돌아가지 않으면 억지로 누르지 말고 브라이틀링 서비스센터에서 점검).'
          ],
          navCounters: [
            '1단계: 지금 빛나는 3시 원은 스톱워치의 분 — 스톱워치로 잰 분을 최대 30분까지 셉니다 (30분에 한 바퀴, 1분에 12°).',
            '2단계: 이번엔 6시 원, 스톱워치의 시간 — 잰 시간을 최대 12시간까지 셉니다 (12시간에 한 바퀴, 1시간에 30°).',
            '3단계: 마지막 9시 원은 평소 도는 현재 초 — 스톱워치를 쓰지 않을 때도 늘 지금 초를 보여 줍니다.'
          ],
          navBezel: [
            '1단계: 검정 슬라이드 룰 베젤은 양쪽 방향으로 자유롭게 돌아갑니다. 시계의 베젤을 손가락으로 끌거나 조정 화면의 베젤 ◀ ▶ 버튼으로 돌려 보세요 — 빨간 60 삼각이 조금씩 회전합니다.',
            '2단계: 빨간 60 삼각을 분침에 맞춘 뒤 분침이 지나간 베젤 눈금을 읽으면 경과 분이 됩니다. 또 안쪽(고정) 눈금과 바깥(회전) 눈금의 비율로 거리·속도·환율 같은 곱하기·나누기 계산도 할 수 있습니다 — 브라이틀링 내비타이머의 상징입니다.'
          ],
          navWind: [
            '1단계: 용두가 눌린 0단에서 용두를 시계 방향으로 천천히 돌리면 태엽이 감깁니다. 반시계 방향으로는 감기지 않습니다.',
            '2단계: 손으로 감을 때는 저항이 느껴지면 멈추세요 — 끝까지 감긴 상태에서 더 돌리면 안 됩니다(DO NOT FORCE).',
            '3단계: 완전히 감으면 파워리저브 약 70시간입니다. 자동(양방향 로터)이라 매일 착용하면 따로 감을 필요가 없습니다.'
          ],
          navDate: [
            '1단계: 용두를 1단으로 뽑습니다. 공식 안내서대로 1단에서 시계 방향으로 돌리면 날짜가 한 칸씩 넘어갑니다.',
            '2단계: 날짜는 시계 방향으로만 바뀝니다 — 반시계 방향은 효과가 없습니다. 밤 9시~새벽 3시 사이에는 날짜를 바꾸지 않는 것이 좋습니다.',
            '3단계: 원하는 날짜가 나오면 용두를 0단 쪽으로 눌러 넣고 다음 단계(시각)로 넘어갑니다.'
          ],
          navTime: [
            '1단계: 용두를 2단으로 뽑으면 9시 스몰 세컨드가 그 자리에서 멈춥니다(스톱세컨즈).',
            '2단계: 용두를 시계 방향·반시계 방향 어느 쪽으로 돌려도 시·분침이 움직입니다 — 기준 시각에 맞춰 초를 맞춥니다(해킹).',
            '3단계: 기준 시각의 0초에 맞춰 용두를 케이스 쪽으로 끝까지 눌러 0단으로 넣으면 방수와 함께 시계가 다시 움직입니다.'
          ],
          navPower: [
            '1단계: 완전히 감긴 상태(70시간) — Cal. B01의 최대 파워리저브는 약 70시간입니다.',
            '2단계: 35시간 — 남은 파워가 절반이 되었습니다. 양방향 로터로 착용 중에는 계속 감깁니다.',
            '3단계: 7시간 — 거의 멈춘 상태입니다. 오래 벗어 둘 때는 0단에서 시계 방향으로 충분히 감아 두세요.'
          ],
          navLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 시·분침의 Super-LumiNova와 12개 아워 인덱스 끝의 야광 블록이 초록빛으로 빛납니다(12시 더블 바톤은 두 칸). 크로노 초침·서브다이얼 바늘에는 야광이 없습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 밝은 빛에 몇 분 충전하면 어두운 곳에서 빛나고 서서히 어두워집니다. Super-LumiNova는 방사성 물질이 없는 무해한 축광 도료입니다.'
          ],
          navWater: [
            '1단계: 방수는 3 bar(30m)입니다. 브라이틀링 공식 안내서 기준 수영에 적합하지 않은 생활 방수이며, 용두·푸셔·베젤에 물기가 있을 때는 조작하지 마세요.',
            '2단계: 크로노그래프 푸셔와 용두는 물속에서 조작하지 마세요 — 물이 무브먼트로 들어갈 수 있습니다. 용두는 나사 잠금 방식이 아니므로 0단까지 끝까지 눌러 두기만 합니다.',
            '3단계: 바닷물에 닿은 뒤에는 민물로 헹구고, 온천·사우나의 뜨거운 김과 화학제품은 피하세요. 개스킷은 2년마다 교체하고 방수 점검은 연 1회 받습니다(공식 안내서).'
          ],
          navService: [
            '1단계: 브라이틀링 공식 안내서는 개스킷을 2년마다 교체하고 방수 점검을 연 1회 받도록 안내합니다 — 정확도와 방수 성능을 유지하기 위해서입니다.',
            '2단계: 분해 청소·급유·조정과 개스킷 교체, 방수 점검을 브라이틀링 공식 서비스센터에서 받으세요. 작동 온도는 0~50°C입니다.',
            '3단계: 충격·강한 자기장·극한 온도를 피하세요. 스틸 브레이슬릿은 땀·먼지가 끼지 않게 주기적으로 민물로 헹구고 부드러운 솔로 씻어 말립니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Navitimer running live', capIdle: 'Tap a feature card above to see each step explained here.',
        heroStatus: 'Cal. B01 · 70H', heroPrefix: 'Cal. B01', hourShort: 'H', demoWord: 'Demo', modeAuto: 'Cal. B01 · AUTO', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · DATE', modeBadgeChrono: 'CHRONO · RUN', livePill: 'LIVE', manualPill: 'MANUAL',
        crown0: 'Crown 0 · Manual winding', crown1: 'Crown 1 · Date setting', crown2: 'Crown 2 · Time setting',
        crownS0: '0 · Manual winding', crownS1: '1 · Date setting', crownS2: '2 · Time setting',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', exTag: 'Example', turnUnit: 'turns', runWord: 'Running', stopWord: 'Stopped',
        modeWord: ['WIND', 'DATE', 'TIME'],
        windingMsg: 'At position 0 turn the crown clockwise to wind. Turning counter-clockwise does not wind the watch.',
        noDateCCW: 'The date only advances clockwise at position 1. Turning counter-clockwise has no effect.',
        dateDanger: 'It is between 9 p.m. and 3 a.m. (21:00–03:00). The official Breitling manual (Cal. B01) names no date-change forbidden window; this is a general mechanical-watch precaution — to avoid any risk of the date not changing, move the time to a safe hour at position 2 first, then set the date at its position.',
        chronoRunningWarn: 'The chronograph is running — stop it with the A pusher (2 o’clock) first, then reset with the B pusher (4 o’clock). Never press the reset pusher while running.',
        manualTitle: 'Hands-on · Navitimer', manualCap: 'A (2 o’clock) start · stop · B (4 o’clock) reset · crown 0 winding / 1 date / 2 time',
        manualLog: 'Hands-on mode. Use the A · B pushers and the crown to operate the chronograph, date and time.',
        logStart: (s) => `A start → ${s}`, logStop: (s) => `A stop → ${s}`, logReset: 'B reset → chronograph 0',
        logCrown: (n) => ['Crown position 0 (manual winding)', 'Crown position 1 (date quickset)', 'Crown position 2 (time · small seconds stopped)'][n],
        logWind: (n, p) => `Manual winding turn ${n} · power ${p}h`,
        logDate: (d) => `Date adjustment ${d > 0 ? '+' : ''}${d} d`,
        logTime: (d) => `Time setting ${d > 0 ? '+' : ''}${d} min`,
        logWarn: 'Reset pusher while running — no action (reset after stopping)',
        mState: (run, e, crown, p, da, tm) => `${run ? 'Running' : 'Stopped'} ${e} · crown ${crown} (${['wind', 'date', 'time'][crown]}) · ${da >= 0 ? '+' : ''}${da} d · ${tm >= 0 ? '+' : ''}${tm} min · power ${p}h`,
        monthFmt: (m, d) => `${m}/${d}`,
        featN: {
          navChrono: 'Chronograph start · stop', navReset: 'Chronograph reset',
          navCounters: '30-minute · 12-hour counters', navBezel: 'Slide-rule bezel rotation',
          navWind: 'Position 0 · manual winding', navDate: 'Position 1 · date quickset', navTime: 'Position 2 · time (stop-seconds)', navPower: '70-hour power reserve',
          navLume: 'Super-LumiNova (hands · indexes)', navWater: '30 m (3 bar) · not for swimming', navService: 'Gasket 2 yrs · annual WR test'
        },
        featX: {
          navChrono: ['A · 2 o’clock pusher', 'Each press of the START/STOP pusher at 2 o’clock starts and stops the central chronograph hand (1/4 second)'],
          navReset: ['B · 4 o’clock pusher', 'With the chronograph stopped, the reset pusher at 4 o’clock returns all chronograph hands to zero'],
          navCounters: ['3 · 6 · 9 o’clock circles', '3 o’clock = stopwatch minutes (up to 30 min) · 6 o’clock = stopwatch hours (up to 12 h) · 9 o’clock = regular running seconds'],
          navBezel: ['Bidirectional bezel', 'The black slide-rule bezel turns freely both ways — drag it or use the ◀ ▶ bezel buttons so the red 60 triangle meets the minute hand to read elapsed minutes'],
          navWind: ['Position 0 · clockwise', 'With the crown pushed in at position 0, turn it clockwise several times to wind (counter-clockwise does not wind · do not force)'],
          navDate: ['Position 1 · clockwise', 'At position 1 turn clockwise to advance the date — avoid 9 p.m. to 3 a.m.'],
          navTime: ['Position 2 · stop-seconds', 'Pulling to position 2 stops the small seconds at 9 o’clock; turn either way to set the time'],
          navPower: ['70-hour power reserve', 'The bidirectional rotor winds automatically; fully wound it runs about 70 hours'],
          navLume: ['Super-LumiNova', 'Super-LumiNova glows on the hour and minute hands and the lume block at the tip of each of the 12 indexes (two on the double baton at 12) — the chronograph hand and subdial hands have no lume'],
          navWater: ['3 bar (30 m)', 'Everyday water resistance — not suited to swimming or showering. Never use the pushers, crown or bezel while wet; push the crown fully home after use'],
          navService: ['Gasket 2 yrs', 'Breitling manual: replace the gaskets every 2 years and have water resistance checked every year — rinse the steel bracelet in fresh water and brush it gently']
        },
        caps: {
          navChrono: [
            'Step 1: Press the START/STOP pusher (A) at 2 o’clock and the central chronograph hand starts moving. Cal. B01 (28,800 vph = 4 Hz) gives 1/4-second steps, and the small seconds at 9 o’clock keeps showing the time.',
            'Step 2: Press it again to stop the hand where it is — each press alternates start and stop, and the elapsed time stays displayed while stopped.'
          ],
          navReset: [
            'Step 1: Press the A pusher (2 o’clock) to start the chronograph. The central seconds hand, 30-minute counter and 12-hour counter begin timing.',
            'Step 2: Press the A pusher (2 o’clock) again to stop it on the spot. The elapsed time stays displayed while stopped.',
            'Step 3: With the chronograph stopped, press the reset pusher (B) at 4 o’clock: the central hand, 30-minute counter and 12-hour counter all return to zero. Never press the reset pusher while it is running — that can damage the movement. If the hands do not return to zero, do not force the pusher; have it checked at a Breitling service centre.'
          ],
          navCounters: [
            'Step 1: The 3 o’clock circle now lit is the stopwatch minutes — it counts the minutes up to 30 (one turn per 30 minutes, 12° per minute).',
            'Step 2: Next, the 6 o’clock circle shows the stopwatch hours — it counts up to 12 hours (one turn per 12 hours, 30° per hour).',
            'Step 3: Last, the 9 o’clock circle is the regular running seconds — it always shows the current seconds, even when the stopwatch is not in use.'
          ],
          navBezel: [
            'Step 1: The black slide-rule bezel turns freely in both directions. Drag the bezel on the watch or use the ◀ ▶ bezel buttons in the adjust panel — the red 60 triangle rotates step by step.',
            'Step 2: Align the red 60 triangle with the minute hand and read the bezel scale the minute hand has passed for elapsed minutes. The ratio between the fixed inner scale and the rotating outer scale also multiplies and divides distances, speeds and rates — the signature of the Breitling Navitimer.'
          ],
          navWind: [
            'Step 1: With the crown pushed in at position 0, turn it clockwise slowly to wind the mainspring. Turning it counter-clockwise does not wind it.',
            'Step 2: Stop when you feel resistance — never keep turning a fully wound watch (DO NOT FORCE).',
            'Step 3: Fully wound, the power reserve is about 70 hours. The automatic bidirectional rotor keeps it wound when worn daily.'
          ],
          navDate: [
            'Step 1: Pull the crown out to position 1. As the official guide states, turning it clockwise advances the date one day at a time.',
            'Step 2: The date only changes clockwise — turning counter-clockwise has no effect. Avoid changing the date between 9 p.m. and 3 a.m.',
            'Step 3: Once the desired date shows, push the crown back toward position 0 and move on to setting the time.'
          ],
          navTime: [
            'Step 1: Pull the crown out to position 2 — the small seconds hand at 9 o’clock stops where it is (stop-seconds).',
            'Step 2: Turn the crown either way: the hour and minute hands move so you can set the reference time, including the seconds (hacking).',
            'Step 3: Push the crown fully home to position 0 on the reference time — water resistance is restored and the watch runs again.'
          ],
          navPower: [
            'Step 1: Fully wound (70 hours) — the Cal. B01 power reserve is about 70 hours.',
            'Step 2: 35 hours — half the reserve is left. The bidirectional rotor keeps winding the watch as you wear it.',
            'Step 3: 7 hours — almost stopped. If you will leave it off for a while, wind it fully clockwise at position 0 first.'
          ],
          navLume: [
            'Step 1: Turn on lume: the dial darkens and the Super-LumiNova on the hour and minute hands and the lume block at the tip of each of the 12 indexes glows green (two blocks on the double baton at 12). The chronograph hand and the subdial hands have no lume.',
            'Step 2: Turn off lume to return to the normal dial. Charge it in bright light for a few minutes and it glows in the dark, fading gradually. Super-LumiNova is a harmless, non-radioactive phosphorescent paint.'
          ],
          navWater: [
            'Step 1: Water resistance is 3 bar (30 m) — everyday resistance that Breitling does not rate for swimming. Do not operate the crown, pushers or bezel while wet.',
            'Step 2: Never operate the chronograph pushers or the crown under water — water can enter the movement.',
            'Step 3: After the sea, rinse in fresh water; avoid hot steam from hot springs and saunas and chemicals. Replace the gaskets every 2 years and have water resistance checked every year (official manual).'
          ],
          navService: [
            'Step 1: The Breitling manual asks for gasket replacement every 2 years and an annual water-resistance check to keep accuracy and water resistance.',
            'Step 2: Cleaning, lubrication, adjustment, gasket replacement and a water-resistance test are done at a Breitling service centre. Operating temperature 0–50 °C.',
            'Step 3: Avoid shocks, strong magnetic fields and extremes of temperature. Rinse the steel bracelet in fresh water and brush it gently now and then to clear sweat and dust.'
          ]
        }
      },
      ja: {
        liveTitle: 'ナビタイマー リアルタイム作動中', capIdle: '上の機能カードをタップすると、各手順の説明がここに表示されます。',
        heroStatus: 'Cal. B01 · 70時間', heroPrefix: 'Cal. B01', hourShort: '時間', demoWord: 'デモ', modeAuto: 'Cal. B01 · オート', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeChrono: 'クロノ・作動', livePill: 'ライブ', manualPill: 'マニュアル',
        crown0: 'リューズ0段・手巻き', crown1: 'リューズ1段・日付調整', crown2: 'リューズ2段・時刻調整',
        crownS0: '0段・手巻き', crownS1: '1段・日付調整', crownS2: '2段・時刻調整',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', exTag: '例', turnUnit: '回転', runWord: '作動中', stopWord: '停止',
        modeWord: ['巻上げ', '日付', '時刻'],
        windingMsg: '0段ではリューズを時計回りに回すとぜんまいが巻けます。反時計回りでは巻けません。',
        noDateCCW: '日付は1段で時計回りに回したときだけ進みます。反時計回りは効果がありません。',
        dateDanger: '今は午後9時〜午前3時（21:00〜03:00）の間です。ブライトリングの公式マニュアル（Cal. B01）に日付変更の禁止時間帯の記載はありませんが、一般的な機械式時計の予防的な案内です — 日付が変わらないおそれがあるため、2段で時刻を安全な時間帯に移してから日付用の段で日付を合わせてください。',
        chronoRunningWarn: 'クロノグラフが作動中です — 先にA（2時）プッシャーで停止してから、B（4時）プッシャーでリセットしてください。作動中はリセットプッシャーを絶対に押さないでください。',
        manualTitle: '直接操作・ナビタイマー', manualCap: 'A（2時）開始・停止 · B（4時）リセット · リューズ0段 巻き上げ / 1段 日付 / 2段 時刻',
        manualLog: '直接操作モードです。A・Bプッシャーとリューズでクロノグラフ・日付・時刻を操作してみてください。',
        logStart: (s) => `A 開始 → ${s}`, logStop: (s) => `A 停止 → ${s}`, logReset: 'B リセット → クロノグラフ 0',
        logCrown: (n) => ['リューズ0段（手巻き）', 'リューズ1段（日付クイック）', 'リューズ2段（時刻・スモールセコンド停止）'][n],
        logWind: (n, p) => `手巻き ${n}回目 · パワー ${p}h`,
        logDate: (d) => `日付調整 ${d > 0 ? '+' : ''}${d}日`,
        logTime: (d) => `時刻調整 ${d > 0 ? '+' : ''}${d}分`,
        logWarn: '作動中のリセットプッシャー — 動作しません（停止後にリセット）',
        mState: (run, e, crown, p, da, tm) => `${run ? '作動中' : '停止'} ${e} · リューズ ${crown}段（${['巻上げ', '日付', '時刻'][crown]}） · ${da >= 0 ? '+' : ''}${da}日 · ${tm >= 0 ? '+' : ''}${tm}分 · パワー ${p}h`,
        monthFmt: (m, d) => `${m}月${d}日`,
        featN: {
          navChrono: 'クロノグラフ 開始・停止', navReset: 'クロノグラフ リセット',
          navCounters: '30分・12時間カウンター', navBezel: 'スライドルール ベゼル回転',
          navWind: '0段・手巻き', navDate: '1段・日付クイック', navTime: '2段・時刻合わせ（ストップセコンド）', navPower: '70時間パワーリザーブ',
          navLume: 'スーパールミノバ夜光（針・インデックス）', navWater: '30m（3 bar）防水・水泳不可', navService: 'パッキン2年・防水点検 年1回'
        },
        featX: {
          navChrono: ['A・2時プッシャー', '2時側のSTART/STOPプッシャーを押すたびに中央クロノ針が開始・停止します（1/4秒）'],
          navReset: ['B・4時プッシャー', '停止状態で4時側のリセットプッシャーを押すと、クロノグラフの針がすべて0に戻ります'],
          navCounters: ['3時・6時・9時の円', '3時の円＝ストップウォッチの分（最大30分）・6時の円＝ストップウォッチの時（最大12時間）・9時の円＝普段も動く現在の秒'],
          navBezel: ['両方向回転ベゼル', '黒いスライドルール ベゼルは両方向に自由に回ります — ベゼルをドラッグするか ◀ ▶ ボタンで回し、赤い60の三角を分針に合わせると経過分が読めます'],
          navWind: ['0段・時計回り', '押し込んだ0段でリューズを時計回りに数回回してぜんまいを巻きます（反時計回りは巻けません・力で回さない）'],
          navDate: ['1段・時計回り', '1段で時計回りに回して日付を合わせます — 午後9時〜午前3時は避けましょう'],
          navTime: ['2段・秒針停止', '2段に引くと9時スモールセコンドが止まり、左右どちらに回しても時刻を合わせられます'],
          navPower: ['パワーリザーブ70時間', '両方向ローターで自動巻き。満巻きで約70時間動きます'],
          navLume: ['スーパールミノバ', 'スーパールミノバが時・分針と12個のアワーインデックス先端の夜光ブロック（12時ダブルバトンは2区画）で発光します — クロノ針・サブダイヤル針は夜光なし'],
          navWater: ['3 bar（30m）', '水泳・シャワーに適さない生活防水です — 濡れているときはプッシャー・リューズ・ベゼルを操作しない。使用後はリューズを0段に完全に押し込みます'],
          navService: ['パッキン2年', 'ブライトリング公式説明書：パッキンは2年ごとに交換、防水点検は年1回 — スチールブレスは真水でゆすぎ柔らかいブラシで洗います']
        },
        caps: {
          navChrono: [
            '1段階：2時側のSTART/STOPプッシャー（A）を押すと、中央クロノグラフ針が動き始めます。4 Hz（28,800回/時）のムーブメントで1/4秒刻み、6時スモールセコンドはそのまま時刻を示し続けます。',
            '2段階：もう一度押すとその位置で停止します — 押すたびに開始と停止が交互に切り替わり、停止後も経過時間は表示されたままです。'
          ],
          navReset: [
            '1段階：A（2時）プッシャーを押すとクロノグラフが開始します。中央針・30分カウンター・12時間カウンターが経過時間を計り始めます。',
            '2段階：A（2時）プッシャーをもう一度押すとその位置で停止します。停止後も経過時間は表示されたままです。',
            '3段階：停止状態でB（4時）リセットプッシャーを押すと、中央針・30分カウンター・12時間カウンターがすべて0に戻ります。作動中にリセットプッシャーを押すとムーブメントを傷めるので絶対に押さないでください（0に戻らないときは無理に押さず、ブライトリング サービスセンターで点検を受けてください）。'
          ],
          navCounters: [
            '1段階：いま光っている3時の円はストップウォッチの「分」— 計った分を最大30分まで数えます（30分で1周、1分で12°）。',
            '2段階：次は6時の円、ストップウォッチの「時」— 計った時間を最大12時間まで数えます（12時間で1周、1時間で30°）。',
            '3段階：最後の9時の円は普段も動く現在の秒 — ストップウォッチを使っていなくても、いつも今の秒を表示します。'
          ],
          navBezel: [
            '1段階：1km区間に入ったらA（2時）で開始し、到着で停止します。30秒で到着すれば針はスライドルール目盛り120を指し、平均120km/hです。',
            '2段階：スライドルールは約7秒〜60秒の短い計測に使えます — 60秒で到着すれば目盛り60（時速60km/h）を読みます。'
          ],
          navWind: [
            '1段階：押し込んだ0段でリューズを時計回りにゆっくり回すとぜんまいが巻けます。反時計回りでは巻けません。',
            '2段階：手で巻くときは抵抗を感じたら止めます — 満巻きの状態でさらに回してはいけません（DO NOT FORCE）。',
            '3段階：満巻きでパワーリザーブ約70時間です。両方向ローターの自動巻きなので、毎日着用していれば特に巻く必要はありません。'
          ],
          navDate: [
            '1段階：リューズを1段に引きます。公式説明書どおり、1段で時計回りに回すと日付が1日ずつ進みます。',
            '2段階：日付は時計回りにだけ変わります — 反時計回りは効果がありません。午後9時〜午前3時の間は日付を変えないのがおすすめです。',
            '3段階：希望の日付が出たらリューズを0段側へ押し込み、次の手順（時刻合わせ）に進みます。'
          ],
          navTime: [
            '1段階：リューズを2段に引くと、9時のスモールセコンドがその位置で止まります（ストップセコンド）。',
            '2段階：リューズは時計回り・反時計回りのどちらに回しても時針・分針が動きます — 基準時刻に合わせて秒を合わせます（ハッキング）。',
            '3段階：基準時刻の0秒に合わせてリューズをケース側へ最後まで押し込み0段に戻すと、防水が回復して時計が再び動きます。'
          ],
          navPower: [
            '1段階：満巻きの状態（70時間）— Cal. B01 のパワーリザーブは約70時間です。',
            '2段階：35時間 — 残りパワーが半分になりました。両方向ローターで着用中は巻き続けます。',
            '3段階：7時間 — ほぼ止まりかけています。しばらく外すときは0段で時計回りに十分巻いておきましょう。'
          ],
          navLume: [
            '1段階：夜光をオンにするとダイヤルが暗くなり、時・分針のスーパールミノバと12個のアワーインデックス先端の夜光ブロックが緑色に光ります（12時のダブルバトンは2区画）。クロノ針・サブダイヤル針には夜光はありません。',
            '2段階：夜光をオフにすると元のダイヤルに戻ります。明るい光に数分当てると暗所で光り、ゆっくり暗くなります。スーパールミノバは放射性物質を含まない無害な蓄光塗料です。'
          ],
          navWater: [
            '1段階：防水は3 bar（30m）です。ブライトリング公式説明書では水泳に適さない生活防水とされ、濡れているときはリューズ・プッシャー・ベゼルを操作しないでください。',
            '2段階：クロノグラフ プッシャーとリューズは水中で操作しないでください — ムーブメントに水が入るおそれがあります。リューズはネジ込み式ではないので、0段まで押し込むだけです。',
            '3段階：海水に触れた後は真水ですすぎ、温泉・サウナの熱い蒸気や化学薬品は避けます。パッキンは2年ごとに交換し、防水点検は年1回受けます（公式説明書）。'
          ],
          navService: [
            '1段階：ブライトリング公式説明書はパッキンを2年ごとに交換し、防水点検を年1回受けるよう案内しています — 精度と防水性能を保つためです。',
            '2段階：洗浄・給油・調整、パッキン交換、防水点検はブライトリング正規サービスセンターで受けます。作動温度は0〜50°Cです。',
            '3段階：衝撃・強い磁場・極端な温度を避けてください。スチールブレスは汗やほこりがたまらないよう、ときどき真水でゆすぎ柔らかいブラシで洗って乾かします。'
          ]
        }
      }
    };

        const NAV_FEATURES = {
      sat: [
        { id: 'navChrono', key: 'A', steps: [
          { chrono: 'start', hot: 'A', dur: 3000 },
          { chrono: 'stop', hot: 'A', dur: 2400 }
        ] },
        { id: 'navReset', key: 'B', steps: [
          { chrono: 'start', hot: 'A', dur: 1900 },
          { chrono: 'stop', hot: 'A', dur: 1300 },
          { chrono: 'reset', hot: 'B', dur: 2000 }
        ] },
        { id: 'navCounters', key: '30m · 12h', steps: [
          /* 3단계 차례로 원형 링 점등 — 3시(스톱워치 분) → 6시(스톱워치 시간) → 9시(평소 도는 현재 초) */
          { chronoSet: 450000, ring: 'c30', dur: 2600 },
          { chronoSet: 16200000, ring: 'c12', dur: 2600 },
          { chronoSet: 0, ring: 'sec6', dur: 2600 }
        ] },
        { id: 'navBezel', key: 'bezel', steps: [
          { bezel: 15, dur: 2200 },
          { bezel: 45, dur: 2400 }
        ] }
      ],
      set: [
        { id: 'navWind', key: '0', steps: [
          { crown: 0, pr: 24, wind: true, dur: 2300 },
          { crown: 0, wind: true, dur: 2300 },
          { crown: 0, wind: true, dur: 2500 }
        ] },
        { id: 'navDate', key: '1', steps: [
          { crown: 1, dateBy: 0, dur: 1800 },
          { crown: 1, dateBy: 1, dur: 2200 },
          { crown: 0, dateBy: 0, dur: 1900 }
        ] },
        { id: 'navTime', key: '2', steps: [
          { crown: 2, timeBy: 0, dur: 1800 },
          { crown: 2, timeBy: 17, dur: 2500 },
          { crown: 0, timeBy: 0, dur: 1900 }
        ] },
        { id: 'navPower', key: '70h', steps: [
          { pr: 70, dur: 2200 },
          { pr: 35, dur: 2200 },
          { pr: 7, dur: 2300 }
        ] }
      ],
      measure: [
        { id: 'navLume', key: 'LumiNova', steps: [
          { lume: true, dur: 2400 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const NAV = (function () {
      const CX = 530, CY = 690;
      const PIV = { c30: [659.6, 689.4], c12: [529.5, 819.5], sec6: [400.1, 688.7] };
      const st = {
        crownPos: 0,       // 0 = 수동 와인딩, 1 = 날짜, 2 = 시각(스톱세컨즈)
        dateAdd: 0,        // 날짜 보정(일)
        timeAddMin: 0,     // 시각 보정(분)
        freezeSecAng: 0,   // 2단에서 스몰 세컨드가 멈춘 각도
        hackBaseMs: null,  // v54 (#09): 2단 시각 조정 중 고정된 표시 시각(ms)
        chronoRun: false,  // 크로노그래프 작동 여부
        chronoAccum: 0,    // 누적 경과(ms)
        chronoStart: 0,    // 시작 시각(ms)
        windTurns: 0,      // 수동 와인딩 횟수
        powerHours: 70,    // 파워리저브(시간, 0~70)
        bezelDeg: 0,       // 슬라이드 룰 베젤 회전각(도, 양방향)
        lume: false, sound: true, active: false
      };
      let els = {}, raf = 0, lastTick = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null, hotTimer = 0, manualMode = false, mLogLines = [], lastTap = {}, dragReady = false;

      function q(id) { return document.getElementById(id); }
      function L() { return NAV_I18N[lang] || NAV_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (NAV_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || NAV_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (NAV_I18N.ko.caps[id] && NAV_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(NAV_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }
      function chronoMs() { return Math.max(0, st.chronoAccum + (st.chronoRun ? (Date.now() - st.chronoStart) : 0)); }
      function fmtChrono(ms) {
        const t = Math.max(0, ms);
        const m = Math.floor(t / 60000), s = Math.floor((t % 60000) / 1000), d = Math.floor((t % 1000) / 125);
        return pad2(m) + ':' + pad2(s) + '.' + d;
      }
      function chronoStateWord() { return st.chronoRun ? T('runWord') : T('stopWord'); }

      function cache() {
        els = {
          svg: document.querySelector('#navStage .nav-svg'),
          bezelG: q('navBezelG'),
          h: q('navHourHand'), m: q('navMinHand'), ch: q('navChronoHand'),
          c30: q('navC30Hand'), c12: q('navC12Hand'), s6: q('navSec6Hand'),
          date: q('navDate'),
          adjDate: q('navAdjDate'), adjChrono: q('navAdjChrono'), adjPower: q('navAdjPower'), adjCrown: q('navAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('navSoundTx'), heroStatus: q('heroStatusText'),
          hotA: q('navHotA'), hotB: q('navHotB'), hotCrown: q('navHotCrown'),
          glowA: q('navGlowA'), glowB: q('navGlowB'), glowCrown: q('navGlowCrown'),
          ring30: q('navRing30'), ring12: q('navRing12'), ringSec: q('navRingSec6') /* v70 #5 */
        };
      }

      /* 핫스팟(A·B·Crown) 펄스 글로우 */
      function setHot(which) {
        ['A', 'B', 'Crown'].forEach((k) => {
          const b = els['hot' + k], g = els['glow' + k];
          const on = which === k || which === k.toLowerCase();
          if (b) b.classList.toggle('lit', on);
          if (g) g.classList.toggle('on', on);
        });
        syncHwTagLit(); /* v56: A·Crown·B 알약도 핫스팟과 함께 점등 */
        st.hot = which || null;
      }
      function flashHot(which, ms) {
        clearTimeout(hotTimer);
        setHot(which);
        hotTimer = setTimeout(() => { if (!demoId && !(String(which).toLowerCase() === 'crown' && st.crownPos > 0)) setHot(null); }, ms || 700); /* v64 S2: 용두 1단 이상 상시 유지 */
      }
      /* 카운터 3단계 시연 — 3시(30분)·6시(12시간)·9시(스몰 세컨드) 원형 링 중 한 곳만 차례로 점등 */
      function setBezel(deg) {
        st.bezelDeg = ((deg % 360) + 360) % 360;
        if (els.bezelG) els.bezelG.setAttribute('transform', `rotate(${st.bezelDeg.toFixed(2)} ${CX} ${CY})`);
      }
      function bezelBy(delta) {
        if (!st.active) return;
        if (!delta) return;
        setBezel(st.bezelDeg + Math.round(delta) * 2);
        renderAdjust();
      }
      function initBezelDrag() {
        if (dragReady) return;
        const bez = q('navBezelG');
        if (!bez) return;
        dragReady = true;
        let dragging = false, lastAng = 0, acc = 0, pid = null;
        const angOf = (e) => {
          const svg = els.svg || bez.ownerSVGElement;
          if (!svg || !svg.createSVGPoint) return 0;
          const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
          const m = svg.getScreenCTM(); if (!m) return 0;
          const p = pt.matrixTransform(m.inverse());
          return Math.atan2(p.x - CX, -(p.y - CY)) * 180 / Math.PI;
        };
        bez.addEventListener('pointerdown', (e) => {
          if (!st.active) return;
          e.stopPropagation(); e.preventDefault();
          dragging = true; pid = e.pointerId; lastAng = angOf(e); acc = 0;
          try { bez.setPointerCapture(pid); } catch (err) {}
        });
        bez.addEventListener('pointermove', (e) => {
          if (!dragging || e.pointerId !== pid) return;
          const a = angOf(e);
          let d = a - lastAng;
          if (d > 180) d -= 360; if (d < -180) d += 360;
          lastAng = a;
          acc += d;                       // 시계 방향 = 각도 증가
          while (acc >= 4) { acc -= 4; bezelBy(1); }
          while (acc <= -4) { acc += 4; bezelBy(-1); }
        });
        const end = () => { if (!dragging) return; dragging = false; acc = 0; try { if (pid != null && bez.releasePointerCapture) bez.releasePointerCapture(pid); } catch (err) {} pid = null; };
        bez.addEventListener('pointerup', end);
        bez.addEventListener('pointercancel', end);
      }
      function setCounterRing(which) {
        const map = { c30: els.ring30, c12: els.ring12, sec6: els.ringSec };
        Object.keys(map).forEach((k) => { if (map[k]) map[k].classList.toggle('on', which === k); });
        st.ring = which || null;
      }
      function catOf(id) {
        for (const k in NAV_FEATURES) { if (NAV_FEATURES[k].some(x => x.id === id)) return k; }
        return null;
      }
      function startFromHot(id) {
        const c = catOf(id);
        if (c) {
          const btn = document.querySelector('.cat-chip[data-cat="' + c + '"]');
          if (btn && typeof selectCat === 'function') selectCat(c, btn);
        }
        startDemo(id);
      }
      function hotAction(which, long) {
        if (!st.active) return;
        /* v66 #01 · v68 #22: ADJUST 화면(또는 가이드 직접 조작)에서는 사진 위 버튼도 1회 동작만 — 자동 시연 금지
           분기 조건은 규칙표(demoOnlyInGuide) → 1회 동작은 규칙표 hotspotInAdjust 가 실행한다 */
        if (manualMode || !adjustDemoAllowed('navitimer')) { runAdjustHotspot(which, long); return; }
        if (which === 'A') startFromHot(long ? 'navReset' : 'navChrono');
        else if (which === 'B') startFromHot('navReset');
        else startFromHot(long ? 'navTime' : 'navWind');
      }
      function initHotspotBind() {
        const a = q('navHotA'), b = q('navHotB'), c = q('navHotCrown');
        if (!a || !b || !c || a.dataset.bound === '1') return;
        a.dataset.bound = '1'; b.dataset.bound = '1'; c.dataset.bound = '1';
        bindHotspot(a, () => hotAction('A', false), () => hotAction('A', true));
        bindHotspot(b, () => hotAction('B', false), () => hotAction('B', true));
        bindHotspot(c, () => hotAction('Crown', false), () => hotAction('Crown', true));
      }
      function initManualBtnBind() {
        const btns = document.querySelectorAll('#manualPanel .nav-abtn[data-cmact]');
        btns.forEach((bt) => {
          if (bt.dataset.cmbound === '1') return;
          bt.dataset.cmbound = '1';
          let pid = null;
          bt.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            pid = e.pointerId;
            btns.forEach(x => x.classList.remove('holding', 'mctrl-press', 'tapflash'));
            bt.classList.add('mctrl-press');
            setHot(bt.dataset.cmact);
          });
          const end = () => {
            if (pid === null) return;
            pid = null;
            bt.classList.remove('mctrl-press');
            if (bt.dataset.cmact === 'A' || bt.dataset.cmact === 'B') {
              bt.classList.add('tapflash');
              setTimeout(() => bt.classList.remove('tapflash'), 220);
            }
            clearTimeout(hotTimer);
            hotTimer = setTimeout(() => { if (!demoId) setHot(null); }, 500);
          };
          bt.addEventListener('pointerup', end);
          bt.addEventListener('pointercancel', end);
          bt.addEventListener('pointerleave', end);
        });
      }

      function clickFeedback() {
        if (!soundOn) return; /* v64 M2: 전역 소리 설정 */
        try { if (navigator.vibrate) navigator.vibrate(4); } catch (e) {}
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t0 = audioCtx.currentTime;
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'square'; o.frequency.setValueAtTime(2300, t0);
          g.gain.setValueAtTime(0.045, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.022);
          o.connect(g); g.connect(audioCtx.destination); o.start(t0); o.stop(t0 + 0.03);
        } catch (e) {}
      }

      function currentSecAng() {
        const d = nowDate();
        return (d.getSeconds() + d.getMilliseconds() / 1000) * 6;
      }

      function paint() {
        if (!els.svg) return;
        const d = nowDate(); /* v54 (#09): 2단(스톱세컨즈) 중에는 고정된 hackBaseMs를 표시 */
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const stop = st.crownPos === 2;
        const ss = ssRaw;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ss / 3600) * 30;
        const mAng = mm * 6 + ss * 0.1;
        const s6Ang = stop ? st.freezeSecAng : ssRaw * 6;
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s6) els.s6.setAttribute('transform', `rotate(${s6Ang.toFixed(2)} ${PIV.sec6[0]} ${PIV.sec6[1]})`);
        if (els.bezelG) els.bezelG.setAttribute('transform', `rotate(${st.bezelDeg.toFixed(2)} ${CX} ${CY})`);
        const E = chronoMs();
        const chAng = (Math.floor(E / 125) * 0.75) % 360;   /* 4 Hz(28,800 vph) = 1/4초 스텝 */
        const c30 = (E / 60000) * 12 % 360;                 /* 30분 = 360° */
        const c12 = (E / 3600000) * 30 % 360;               /* 12시간 = 360° */
        if (els.ch) els.ch.setAttribute('transform', `rotate(${chAng.toFixed(2)} ${CX} ${CY})`);
        if (els.c30) els.c30.setAttribute('transform', `rotate(${c30.toFixed(2)} ${PIV.c30[0]} ${PIV.c30[1]})`);
        if (els.c12) els.c12.setAttribute('transform', `rotate(${c12.toFixed(2)} ${PIV.c12[0]} ${PIV.c12[1]})`);
        if (els.date) {
          const txt = String(dd.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;   /* v91: 글자 폭 강제(가로 늘리기) 제거 — 한 자리 1~9 도 자연 폭으로 중앙 정렬 */
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'navitimer') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 2 ? T('modeBadgeSet') : (st.crownPos === 1 ? T('modeBadgeDate') : (st.chronoRun ? T('modeBadgeChrono') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 0 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        { const cd = q('navDcCrownDesc'); if (cd) cd.textContent = T('crownS' + st.crownPos); const cs = q('navDcCrownSeg'); if (cs) cs.querySelectorAll('button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos)); } /* v64 M1 */
        if (els.adjChrono) els.adjChrono.textContent = `${chronoStateWord()} · ${fmtChrono(chronoMs())}`;
        if (els.adjPower) els.adjPower.innerHTML = `${Math.round(st.powerHours)}h / 70h <span class="ex-tag">${T('exTag')}</span>`; /* v55 (#22): 가상 잔량(예시) */
        if (els.soundTx) els.soundTx.textContent = soundOn ? T('soundOn') : T('soundOff');
        if (els.heroStatus) els.heroStatus.innerHTML = T('heroPrefix') + ' · ' + Math.round(st.powerHours) + T('hourShort') + ' <span class="ex-tag">' + T('exTag') + '</span>';
        if (manualMode) manualRender();
      }

      function loop() {
        if (!st.active) return;
        const d = new Date();
        const tick = Math.floor((d.getSeconds() + d.getMilliseconds() / 1000) * 8);
        if (tick !== lastTick) {
          lastTick = tick;
          paint();
          if (d.getSeconds() !== loop._sec) { loop._sec = d.getSeconds(); renderAdjust(); }
        }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastTick = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── 크로노그래프 푸셔: A(2시) 시작·정지 · B(4시) 정지 상태에서만 리셋 ── */
      function pusherA() {
        if (!st.active) return;
        if (st.chronoRun) {
          st.chronoAccum += Date.now() - st.chronoStart;
          st.chronoRun = false;
          if (manualMode) { const sTxt = fmtChrono(st.chronoAccum); manualLog(() => L().logStop(sTxt)); }
        } else {
          st.chronoStart = Date.now();
          st.chronoRun = true;
          if (manualMode) { const sTxt = fmtChrono(st.chronoAccum); manualLog(() => L().logStart(sTxt)); }
        }
        clickFeedback(); flashHot('A');
        paint(); renderAdjust();
      }
      function pusherB() {
        if (!st.active) return;
        if (st.chronoRun) {
          toast(T('chronoRunningWarn'));
          if (manualMode) manualLog(() => L().logWarn);
          flashHot('B'); clickFeedback();
          paint(); renderAdjust();
          return;
        }
        st.chronoAccum = 0; st.chronoStart = 0; st.chronoRun = false;
        if (manualMode) manualLog(() => L().logReset);
        clickFeedback(); flashHot('B');
        paint(); renderAdjust();
      }

      /* ── 용두: 0단 수동 와인딩(시계 방향) · 1단 날짜(시계 방향) · 2단 시각(양방향 · 스톱세컨즈) ── */
      function setCrown(pos, silent) {
        const next = ((pos % 3) + 3) % 3;
        if (next !== st.crownPos) wbConfirmCancelPending(); /* v68 #08: 단수가 바뀌면 대기 중인 날짜 경고 취소 */
        if (next === 2 && st.crownPos !== 2) {
          /* v54 (#09): 현재 시각 전체를 그대로 고정(해킹) */
          st.hackBaseMs = Date.now() + st.timeAddMin * 60000;
          st.freezeSecAng = currentSecAng();
        }
        if (st.crownPos === 2 && next !== 2 && st.hackBaseMs != null) {
          st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; /* 멈춘 시각부터 재진행 */
          st.hackBaseMs = null;
        }
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('Crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        if (manualMode && !silent) { const cp = st.crownPos; manualLog(() => L().logCrown(cp)); }
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown((st.crownPos + 1) % 3); }
      function crownPick(pos) { if (!st.active) return; const n = ((pos % 3) + 3) % 3; if (n === st.crownPos) return; setCrown(n); } /* v64 M1 */
      function crownBy(dir) {
        if (!st.active) return;
        if (st.crownPos === 0) {
          if (dir > 0) {
            st.windTurns += 1;
            st.powerHours = Math.min(70, st.powerHours + 2);
            if (manualMode) { const wN = st.windTurns, wP = Math.round(st.powerHours); manualLog(() => L().logWind(wN, wP)); }
            clickFeedback(); flashHot('Crown');
            const se = q('navStage'); if (se) { se.classList.add('winding'); clearTimeout(crownBy._t); crownBy._t = setTimeout(() => se.classList.remove('winding'), 600); }
          } else {
            toast(T('windingMsg'));
            clickFeedback();
          }
        } else if (st.crownPos === 1) {
          if (dir > 0) {
            /* v66 #08: 날짜 변경 금지 시간대(21:00~03:00)에는 바꾸기 전에 먼저 경고하고 중단/계속 선택 */
            const applyDate = () => {
              st.dateAdd += 1;
              if (manualMode) { const dA = st.dateAdd; manualLog(() => L().logDate(dA)); }
              clickFeedback(); flashHot('Crown'); paint(); renderAdjust();
            };
            if (!dateChangeGuard('navitimer', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); manualRender(); })) {
              flashHot('Crown');
              return false;
            }
            applyDate();
            return true;
          } else {
            toast(T('noDateCCW'));
            clickFeedback();
          }
        } else {
          if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
          if (manualMode) { const td = dir > 0 ? 1 : -1; manualLog(() => L().logTime(td)); }
          clickFeedback(); flashHot('Crown');
        }
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 30; st.hackBaseMs = null; st.freezeSecAng = 0; st.bezelDeg = 0; /* 현재 시각 복귀 후에도 최초 진입과 같은 연습 잔량(30h/70h)으로 — 바로 재감기 가능 */
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust(); manualRender();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); } /* v64 M2 */
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      function syncLume(on) { st.lume = !!on; }
      function setLumeVisual(on) {
        st.lume = !!on;
        const hero = document.querySelector('.hero-section');
        if (hero) hero.classList.toggle('lume', !!on);
        const btn = document.getElementById('lumeBtn');
        if (btn) {
          btn.classList.toggle('on', !!on);
          const tx = btn.querySelector('.lume-tx'); if (tx) tx.textContent = on ? t('lumeOn') : t('lume');
        }
        const hbtn = document.getElementById('heroLumeBtn'); if (hbtn) hbtn.classList.toggle('on', !!on);
        const fab = document.getElementById('lumeFab'); if (fab) fab.classList.toggle('on', !!on);
        lumeOn = !!on;
      }

      /* ── 직접 조작(manual) 패널 ── */
      function renderManualLog() { const el = q('navMLog'); if (el) el.innerHTML = mLogLines.map(x => '<div>' + x.build() + '</div>').join(''); }
      function manualLog(build) { /* v64 L3: 클로저로 저장 → 언어 전환 시 현재 언어로 재렌더 */
        mLogLines.unshift({ build: typeof build === 'function' ? build : () => String(build) });
        if (mLogLines.length > 30) mLogLines.pop();
        renderManualLog();
      }
      function manualRender() {
        const seg = q('navCrownSeg');
        if (seg) seg.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.ccrown === String(st.crownPos)));
        const ml = q('navModeLabel'); if (ml) ml.textContent = L().modeWord[st.crownPos];
        const sl = q('navMStateLine');
        if (sl) sl.textContent = L().mState(st.chronoRun, fmtChrono(chronoMs()), st.crownPos, Math.round(st.powerHours), st.dateAdd, st.timeAddMin);
        const cd = q('navCrownDesc'); if (cd) cd.textContent = T('crownS' + st.crownPos); /* v61: 용두 세그 아래 1줄 설명 */
      }
      function manualSetCrown(n) {
        if (!st.active) return;
        setCrown(n);
      }
      function manualRot(dir) {
        if (!st.active) return;
        crownBy(dir);
      }
      function manualTap(act, el) {
        if (!st.active) return;
        const now = Date.now();
        if (now - (lastTap[act] || 0) < 140) return;
        lastTap[act] = now;
        if (el) {
          document.querySelectorAll('#manualPanel .nav-abtn[data-cmact]').forEach(b => { if (b !== el) b.classList.remove('mctrl-press', 'tapflash'); });
          el.classList.remove('tapflash'); void el.offsetWidth;
          el.classList.add('mctrl-press', 'tapflash');
          setTimeout(() => { el.classList.remove('mctrl-press'); }, 200);
          setTimeout(() => { el.classList.remove('tapflash'); }, 230);
        }
        if (act === 'A') pusherA(); else pusherB();
      }
      function manualEnter() {
        manualMode = true; mLogLines = [];
        const el = q('navMLog'); if (el) el.innerHTML = '';
        resetOffsets();
        st.powerHours = 30; /* v66 #15: 직접 조작(감기 연습)은 30h / 70h 일부 감긴 상태에서 시작 */
        setLumeVisual(false);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        demoTitle.textContent = T('manualTitle');
        demoCaption.textContent = T('manualCap');
        setLeftNote(T('manualPill'), T('manualTitle'));
        if (demoStepPill) { demoStepPill.dataset.done = ''; setDemoPillText(T('manualPill')); }
        manualLog(() => T('manualLog'));
        manualRender();
        paint();
      }
      function manualLeave() {
        manualMode = false;
        resetLive();
      }

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = NAV_FEATURES[activeCat] || [];
        const sw = t('stepsWord');
        grid.innerHTML = list.map(f => {
          const fx = tFeatX(f.id);
          const nm = tFeatN(f.id);
          const n = f.steps.length;
          const isRun = demoId === f.id;
          const cur = isRun ? Math.min(n - 1, Math.max(0, demoIdx)) : -1;
          const dots = f.steps.map((_, i) => `<i class="${isRun && i === cur ? 'on' : ''}"></i>`).join('<b class="sdash"></b>');
          const stxt = isRun ? stepLabel(cur + 1, n, '') : `${n} ${sw}`;
          return `
          <button class="feat-btn ${isRun ? 'running' : ''}" onclick="startDemo('${f.id}')">
            <div class="feat-top">
              <span class="feat-name">${nm}</span>
              <span class="feat-key">${fx ? fx[0] : f.key}</span>
            </div>
            <div class="feat-desc">${fx ? fx[1] : ''}</div>
            <div class="feat-stepdots ${isRun ? 'live' : ''}"><span class="sdots">${dots}</span><span class="stxt">${stxt}</span></div>
          </button>`;
        }).join('');
      }

      /* ── 시연 엔진 ── */
      function showStep() {
        const f = findFeat(demoId); const stp = demoSteps[demoIdx]; if (!f || !stp) return;
        applyStep(stp);
        demoStepPill.dataset.done = '';
        setDemoPillText(demoPillWord());
        demoTitle.textContent = `${T('demoWord')}: ${tFeatN(f.id)}`;
        demoCaption.textContent = capOf(demoId, demoIdx);
        setLeftNote(stepLabel(demoIdx + 1, demoSteps.length, ''), tFeatN(f.id));
        renderFeatGrid();
      }
      function schedule() {
        clearTimeout(demoT); clearTimeout(demoDoneT);
        if (demoPaused || demoIdx < 0 || demoIdx >= demoSteps.length) return;
        const stp = demoSteps[demoIdx];
        const myGen = demoGen;
        demoT = setTimeout(() => {
          if (myGen !== demoGen) return;
          if (demoIdx + 1 < demoSteps.length) { demoIdx += 1; showStep(); schedule(); }
          else {
            demoStepPill.dataset.done = '1'; setDemoPillText(t('doneWord'));
            /* v77 M09: 복원 대기 타이머를 세대 토큰으로 관리 — 새 시연이 시작되면 이전 타이머는 무시 */
            demoDoneT = setTimeout(() => { if (myGen === demoGen && demoIdx === demoSteps.length - 1 && !demoPaused && st.active) resetLive(); }, 1200 * speedMul);
          }
        }, (stp.dur || 1600) * speedMul);
      }
      function applyStep(stp) {
        if (typeof stp.crown === 'number') setCrown(stp.crown, true);
        if (stp.dateBy) st.dateAdd += stp.dateBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (stp.chrono === 'start') { if (!st.chronoRun) { st.chronoStart = Date.now(); st.chronoRun = true; } }
        if (stp.chrono === 'stop') { if (st.chronoRun) { st.chronoAccum += Date.now() - st.chronoStart; st.chronoRun = false; } }
        if (stp.chrono === 'reset') { st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0; }
        if (typeof stp.chronoSet === 'number') { st.chronoRun = false; st.chronoAccum = stp.chronoSet; st.chronoStart = 0; }
        if (typeof stp.pr === 'number') st.powerHours = stp.pr;
        if (stp.wind) { st.windTurns += 1; st.powerHours = Math.min(70, st.powerHours + 8); }
        if (typeof stp.bezel === 'number') setBezel(stp.bezel * 2);
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('navStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        let hot = null;
        if (stp.hot) hot = stp.hot;
        else if (typeof stp.crown === 'number' || stp.wind) hot = 'Crown';
        clearTimeout(hotTimer);
        setHot(hot);
        setCounterRing(stp.ring || null); /* v70 #5: 단계별 카운터 원형 링 점등 */
        if (stp.crown !== undefined || stp.dateBy || stp.timeBy || stp.wind || typeof stp.bezel === 'number' || stp.chrono === 'start' || stp.chrono === 'stop' || stp.chrono === 'reset') clickFeedback();
        paint(); renderAdjust(); manualRender();
      }
      function startDemo(id) {
        const f = findFeat(id); if (!f) return;
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        demoId = id; demoSteps = f.steps; demoIdx = 0; demoPaused = false;
        setPlayIcon(false);
        showStep(); schedule();
      }
      function togglePlayPause() {
        if (!demoId) return;
        demoPaused = !demoPaused; setPlayIcon(demoPaused);
        if (demoPaused) { clearTimeout(demoT); clearTimeout(demoDoneT); } else schedule();
      }
      function stepDemo(delta) {
        if (!demoId || !demoSteps.length) return;
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        demoPaused = true; setPlayIcon(true);
        demoIdx = Math.max(0, Math.min(demoSteps.length - 1, demoIdx + delta));
        showStep();
      }
      function stopDemo() { clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1; clearTimeout(hotTimer); demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false; setHot(null); setCounterRing(null); /* v70 #5 */ }
      function setSpeed() { if (demoId && !demoPaused) schedule(); }

      function resetLive() {
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        setPlayIcon(false);
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 70; st.hackBaseMs = null; st.freezeSecAng = 0; st.bezelDeg = 0;
        setLumeVisual(false);
        setHot(null);
        setCounterRing(null); /* v70 #5: 카운터 링 잔재 제거 */
        { const se = q('navStage'); if (se) se.classList.remove('winding'); }
        demoTitle.textContent = T('liveTitle');
        demoStepPill.dataset.done = ''; setDemoPillText(T('livePill'));
        demoCaption.textContent = T('capIdle');
        setLeftNote(T('livePill'), T('liveTitle'));
        renderFeatGrid(); renderAdjust(); paint(); manualRender();
      }

      function onLang() {
        if (!st.active) return;
        if (manualMode) {
          demoTitle.textContent = T('manualTitle');
          demoCaption.textContent = T('manualCap');
          setLeftNote(T('manualPill'), T('manualTitle'));
          if (demoStepPill) setDemoPillText(T('manualPill'));
          renderManualLog();
          manualRender();
          return;
        }
        const f = demoId ? findFeat(demoId) : null;
        if (f) {
          demoTitle.textContent = `${T('demoWord')}: ${tFeatN(f.id)}`;
          demoCaption.textContent = capOf(demoId, demoIdx);
          setLeftNote(stepLabel(demoIdx + 1, demoSteps.length, ''), tFeatN(f.id));
        } else {
          demoTitle.textContent = T('liveTitle');
          demoCaption.textContent = T('capIdle');
          setLeftNote(T('livePill'), T('liveTitle'));
          if (demoStepPill) setDemoPillText(demoStepPill.dataset.done === '1' ? t('doneWord') : T('livePill'));
        }
        renderFeatGrid(); renderAdjust(); paint(); manualRender();
      }

      function activate() {
        if (!els.svg) cache();
        st.active = true;
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 70; st.hackBaseMs = null; st.freezeSecAng = 0; st.bezelDeg = 0;
        manualMode = false;
        initHotspotBind();
        initManualBtnBind();
        initBezelDrag();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; manualMode = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null); setCounterRing(null); /* v70 #5 */
        { const se = q('navStage'); if (se) se.classList.remove('winding'); }
      }
      function onSecond() { if (!st.active) return; paint(); renderAdjust(); }

      /* v55 (#26): 숨겨진 탭에서는 rAF 루프·시연 타이머를 멈추고, 복귀 시 현재 시각 기준으로 1회 동기화 */
      function pause() {
        if (!st.active) return;
        stopLoop(); clearTimeout(demoT); clearTimeout(demoDoneT); clearTimeout(hotTimer);
      }
      function resume() {
        if (!st.active) return;
        paint(); renderAdjust(); startLoop();
        if (demoId && !demoPaused && demoIdx >= 0) schedule();
      }

      /* ADJUST(조작) 진입 시 일부 감긴 잔량(30h / 70h)으로 시작 — 감기 연습에서 잔량 변화를 바로 체감 */
      function practiceStart() { if (!st.active) return; st.powerHours = 30; st.windTurns = 0; paint(); renderAdjust(); }

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive, initManualBtnBind, practiceStart,
        pusherA, pusherB, setCrown, crownPick, crownNext, crownBy, resetOffsets, toggleSound, setSound, syncLume, setBezel, bezelBy, initBezelDrag,
        findFeat, capOf, tFeatN, tFeatX, setHot, flashHot, setCounterRing, catOf, hotAction,
        manualEnter, manualLeave, manualSetCrown, manualRot, manualTap, manualRender,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v53: 내비타이머 직접 조작(ADJUST 시트 버튼 · 가이드 직접 조작 패널) 라우터 */
    function navCall(fn, arg) {
      if (typeof NAV !== 'undefined' && typeof NAV[fn] === 'function') NAV[fn](arg);
    }
    function navManualSetCrown(n) { if (typeof NAV !== 'undefined') NAV.manualSetCrown(n); }
    function navManualRot(d) { if (typeof NAV !== 'undefined') NAV.manualRot(d); }
    function navManualTap(act, el) { if (typeof NAV !== 'undefined') NAV.manualTap(act, el); }
