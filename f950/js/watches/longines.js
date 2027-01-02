// Watch Box v112 — watches/longines.js: Longines Spirit Zulu Time 42 L3.812.4.63.6 (Cal. L844.4 · 트루 GMT) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v112 — 18번째 LIVE 시계: 롱진 스피릿 줄루 타임 42 L3.812.4.63.6 (스틸 · 앤트러사이트 샌드블라스트 다이얼 · 그린 세라믹 베젤)
       · 공식 스펙(롱진 공식 페이지·기술시트·L844 매뉴얼): 스테인리스 스틸 42mm × 13.9mm · 10 bar(100m) · 돔형 사파이어(양면 멀티 AR)
         · Cal. L844.4(ETA A31.L411 베이스) 오토매틱 · 25,200 vph(3.5 Hz) · 21석 · 실리콘 밸런스 스프링 · COSC 크로노미터 · 약 72시간
         · 6시 날짜창 · 24시간 GMT 침(트루 GMT: 독립 시현 시침 점프) · 양방향 24시간 그린 세라믹 베젤 · 슈퍼루미노바(그린)
       · 용두(스크류인): 0단 = 잠금 ↔ 나사 풀림(시계 방향 수동 감기, 약 30바퀴) · 1단 = 독립 현지 시침 ±1시간 점핑(날짜 연동)
         · 2단 = 기준 시각(분침·초침 정지 해킹 + 24시간 GMT 침 함께 조정)
       · 날짜 퀵셋 없음 → 날짜는 1단 현지 시침 점프의 자정 통과로만 바뀐다(금지 시간대 없음, L844 매뉴얼에도 해당 경고 없음)
       ══════════════════════════════════════════════════════════ */
    const LNG_I18N = {
      ko: {
        liveTitle: '스피릿 줄루 타임 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '100M · 72시간 · 3.5 Hz',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 현지 시각 ±1시간', crown2: '용두 2단 · 기준 시각',
        crownS0: '0단 · 잠금', crownS1: '1단 · 현지 시각(±1h)', crownS2: '2단 · 기준 시각',
        crownS0Wind: '0단 · 수동 감기', crown0Unlocked: '용두 0단 · 풀림',
        crownDescLocked: '0단 · 잠금 — 한 번 더 탭하면 나사가 풀립니다 (수동 감기)', crownDescWind: '0단 · 수동 감기 — 한 번 더 탭하면 잠금',
        turnUnit: '바퀴', hourUnit: '시간',
        crownUnlocked: '나사를 풀었습니다 — 0단에서 시계 방향으로 돌리면 수동 감기(약 30바퀴), 한 번 더 누르면 1단 현지 시각입니다.',
        crownLocked: '용두를 0단까지 잠갔습니다 (10 bar 방수 유지).',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 나사를 풀어 0단에서 수동 감기를 하거나, 1·2단으로 뽑아 현지 시각·기준 시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 0단에서 시계 방향으로 돌리세요.',
        elapsedWord: '변경', thirdZone: '세 번째 시간대', bezelZero: '12시 정렬 · 기준 시간대',
        dayFmt: (m, d) => `${m}월 ${d}일`,
        demoWord: '시연', modeAuto: '844.4 · 오토', modeBadgeSet: '용두 · 기준 시각', modeBadgeLocal: '용두 · 현지 시각', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        noQuickToast: '스피릿 줄루 타임은 날짜 퀵셋이 없습니다 — 1단에서 현지 시침을 ±1시간 점핑하면 자정을 넘을 때 날짜가 함께 바뀝니다. 날짜 조정 금지 시간대가 없습니다.',
        localJumpNote: (h) => `현지 시침 ${h > 0 ? '+' : ''}${h}시간`,
        featN: {
          lngBezel: '24시간 베젤 · 세 번째 시간대', lngBezelZero: '베젤 12시(삼각형) 정렬',
          lngCrown0: '스크류인 용두 풀기·잠금', lngWind: '0단 · 수동 태엽 감기', lngLocal: '1단 · 현지 시침 ±1시간 점핑',
          lngTime: '2단 · 기준 시각(초침 정지)', lngInit: '처음 맞추는 순서', lngNoQuick: '날짜 퀵셋 없음 · 금지 시간대 없음',
          lngBeat: '3.5 Hz 스윕 초침 (25,200 vph)', lngLume: '그린 Super-LumiNova®'
        },
        featX: {
          lngBezel: ['양방향 · 24클릭', '베젤을 1클릭(15° = 1시간)씩 돌려 24시간 GMT 침이 가리키는 세 번째 시간대를 읽습니다 — 반시계 +1시간(빨라짐) · 시계 방향 -1시간(느려짐)'],
          lngBezelZero: ['삼각형 = 24', '12시 삼각형이 기준 시간대(홈)에 맞춰진 중립 위치입니다'],
          lngCrown0: ['반시계 풀기 · 시계 방향 잠금', '스크류인 — 조작 전 반시계로 나사를 풀고, 조작 후 1단으로 밀어 넣은 뒤 케이스 쪽으로 누르며 시계 방향으로 잠급니다'],
          lngWind: ['0단 · 시계 방향', '나사를 푼 0단에서 시계 방향으로 천천히 돌려 태엽을 감습니다 — 약 30바퀴면 충분하고, 반시계로는 감기지 않습니다'],
          lngLocal: ['1단 · 양방향 ±1시간', '현지 시침만 1시간씩 점핑합니다 — 자정을 넘으면 날짜가 함께 바뀌고, 분침·초침·24시간 GMT 침은 그대로입니다'],
          lngTime: ['2단 · 초침 정지', '분침·초침과 24시간 GMT 침을 함께 움직여 기준 시간대 시각을 맞춥니다 — 초침이 멈춰 초 단위로 맞출 수 있습니다'],
          lngInit: ['0단 → 2단 → 1단', '처음 착용 전: 수동 감기 → 2단 기준 시각 → 1단 현지 시침(날짜·현지 시각) 순서로 맞춥니다'],
          lngNoQuick: ['날짜는 현지 시침에 연동', '1단에서 현지 시침을 ±1시간 점핑할 때 자정을 넘으면 날짜가 바뀝니다 — 21:00~01:00 같은 날짜 조정 금지 시간대가 없습니다'],
          lngBeat: ['초당 7틱 · 6/7°', 'Cal. L844.4는 25,200회/시(3.5 Hz) — 초침이 1초에 7번, 0.857°씩 똑딱이며 흐릅니다'],
          lngLume: ['그린 Super-LumiNova®', '아라비아 숫자 12개와 시간 인덱스, 시·분침, GMT 화살표·초침 다이아몬드, 베젤 12시 삼각형이 초록빛으로 빛납니다']
        },
        caps: {
          lngBezel: [
            '1단계: 24시간 베젤은 양방향으로 자유롭게 돌아갑니다. 용두는 0단(잠금) 그대로 두고, 베젤을 돌려 세 번째 시간대를 읽을 위치에 맞춥니다.',
            '2단계: 세라믹 베젤의 눈금은 한 바퀴가 24시간이고 24클릭(1클릭 15° = 1시간)입니다. 24시간 GMT 침이 가리키는 베젤 숫자가 기준 시간대 시각(0~24시)입니다. 베젤을 반시계 방향으로 1칸 돌리면 12시 삼각형 기준 세 번째 시간대가 1시간 빨라지고, 시계 방향으로 1칸 돌리면 1시간 느려집니다.',
            '3단계: 예를 들어 베젤을 반시계 방향으로 1클릭(15° = 1시간) 돌리면 24시간 침이 가리키는 숫자가 1시간 커져 세 번째 도시의 시각이 1시간 빨라진 것을 바로 읽을 수 있습니다. 드래그하거나 베젤 버튼으로 1클릭(15°)씩 돌려 보세요.'
          ],
          lngBezelZero: [
            '1단계: 베젤을 양방향으로 돌려 12시의 야광 삼각형이 맨 위에 다시 오도록 맞춥니다 — 이때가 기준 시간대(홈) 정렬입니다.',
            '2단계: 24시간 GMT 침은 24시간에 한 바퀴 도는 화살표 바늘입니다. 베젤이 12시 정렬일 때 이 바늘이 가리키는 베젤 숫자를 읽으면 기준 시간대의 시각이 됩니다.'
          ],
          lngCrown0: [
            '1단계: 용두는 스크류인(나사 잠금) 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 0단으로 당깁니다. 물속이나 젖은 상태에서는 절대 풀지 마세요.',
            '2단계: 조작이 끝나면 용두를 1단(눌러 넣은 위치)으로 밀어 넣고, 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 10 bar(100m) 방수가 유효한 상태입니다.'
          ],
          lngWind: [
            '1단계: 용두 나사를 반시계 방향으로 풀어 0단으로 둡니다. 이 상태에서 용두를 시계 방향으로 돌리면 태엽이 감기고, 반시계 방향으로는 감기지 않습니다.',
            '2단계: 롱진 설명서는 오래 착용하지 않았을 때 수동으로 약 30바퀴 감으라고 안내합니다. 완충하면 파워리저브는 약 72시간이고, 감은 뒤에는 용두를 0단(잠금)으로 꼭 잠급니다.'
          ],
          lngLocal: [
            '1단계: 나사를 푼 용두를 1단으로 뽑습니다. 이 상태에서도 시계는 계속 작동합니다. 이제 현지 시침만 1시간 단위로 앞뒤로 점핑합니다.',
            '2단계: 현지 시침을 앞(+1시간) 또는 뒤(-1시간)로 점핑해도 분침·초침·24시간 GMT 침은 움직이지 않습니다. 자정을 앞으로 지나면 날짜 +1일, 뒤로 지나면 날짜 -1일로 날짜가 함께 바뀝니다.',
            '3단계: 시차가 있는 여행지에서 현지 시각과 날짜를 바꿀 때 쓰는 트루 GMT(독립 시침 점프) 방식입니다. 날짜를 빠르게 넘기는 퀵셋이 없어 날짜 조정 금지 시간대가 없으며, 31일이 아닌 달은 날짜를 손으로 맞춥니다.',
            '4단계: 맞춘 뒤 용두를 0단으로 밀어 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 나사를 잠급니다.'
          ],
          lngTime: [
            '1단계: 용두를 2단까지 뽑습니다. 초침이 60초 자리에서 그대로 멈춰 초 단위로 정확히 맞출 수 있습니다.',
            '2단계: 용두를 어느 방향으로 돌려도 기준 시각의 시·분침과 24시간 GMT 침이 함께 움직입니다. 24시간 침이 베젤의 24시(12시 삼각형)를 가리킬 때가 기준 시간대의 자정이고, 이때 날짜가 바뀝니다.',
            '3단계: 기준 시간대 시각을 맞춘 뒤 용두를 0단으로 밀어 넣고, 케이스 쪽으로 눌러 시계 방향으로 끝까지 잠급니다.'
          ],
          lngInit: [
            '1단계: 감기 — 반시계 방향으로 나사를 풀고 0단에서 시계 방향으로 약 30바퀴 감습니다.',
            '2단계: 기준 시간 — 2단으로 뽑아 24시간 GMT 침과 분침을 움직여 기준 시간대(홈) 시각을 맞춥니다.',
            '3단계: 현지 시각·날짜 — 1단으로 돌려 현지 시침을 ±1시간씩 점핑해 여행지의 현지 시각과 날짜를 맞춥니다.',
            '4단계: 마무리 — 용두를 0단으로 밀어 넣고 시계 방향으로 끝까지 잠근 뒤 날짜와 시각을 확인합니다.'
          ],
          lngNoQuick: [
            '1단계: 스피릿 줄루 타임(Cal. L844.4)에는 날짜를 따로 빠르게 넘기는 날짜 퀵셋이 없습니다. 날짜는 1단에서 현지 시침을 ±1시간 점핑할 때 자정을 넘으면 함께 바뀝니다.',
            '2단계: 그래서 일반 날짜 퀵셋 시계의 "21:00~01:00에 날짜를 바꾸지 마세요" 같은 금지 시간대가 없습니다. 날짜를 바꾸려면 1단에서 현지 시침을 원하는 날짜가 될 때까지 점핑하면 됩니다.'
          ],
          lngBeat: [
            '1단계: Cal. L844.4는 25,200회/시(3.5 Hz) 무브먼트입니다. 초침이 1초에 7번(한 번에 360°÷420 = 0.857°) 똑딱이며 흐릅니다.',
            '2단계: 오토매틱(자동권)이라 착용 중에는 손목 움직임으로 태엽이 감기고, 완충하면 실리콘 밸런스 스프링 덕분에 약 72시간 갑니다. 멈춰 있을 때만 0단 수동 감기로 시동을 겁니다.'
          ],
          lngLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 아라비아 숫자 12개, 12개의 시간 인덱스, 시·분침, GMT 화살표, 초침 다이아몬드, 베젤 12시 삼각형의 그린 Super-LumiNova®가 초록빛으로 빛납니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. Super-LumiNova®는 빛을 저장했다가 어두워지면 서서히 빛나는 도료입니다. 밝은 빛을 충분히 받은 뒤 어두운 곳에서 밝기가 유지됩니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Spirit Zulu Time running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '100M · 72H · 3.5 Hz',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Local hour ±1h', crown2: 'Crown 2 · Reference time',
        crownS0: '0 · Locked', crownS1: '1 · Local hour (±1h)', crownS2: '2 · Reference time',
        crownS0Wind: '0 · Manual winding', crown0Unlocked: 'Crown 0 · Unscrewed',
        crownDescLocked: '0 · Locked — tap again to unscrew (manual winding)', crownDescWind: '0 · Manual winding — tap again to lock',
        turnUnit: ' turns', hourUnit: ' h',
        crownUnlocked: 'Crown unscrewed — turn clockwise at position 0 to wind (about 30 turns), or tap again for position 1 local hour.',
        crownLocked: 'Crown screwed down to position 0 (10 bar water resistance kept).',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 0, or pull to positions 1 and 2 to set the local hour and reference time.',
        noWind: 'Turning counter-clockwise does not wind the mainspring. At position 0 turn the crown clockwise.',
        elapsedWord: 'Change', thirdZone: 'Third time zone', bezelZero: 'Aligned to 12 · reference zone',
        dayFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        demoWord: 'Demo', modeAuto: '844.4 · AUTO', modeBadgeSet: 'CROWN · REF TIME', modeBadgeLocal: 'CROWN · LOCAL HOUR', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        noQuickToast: 'The Spirit Zulu Time has no quick-set date — jumping the local hour ±1h at position 1 moves the date when it crosses midnight. There is no forbidden date-setting window.',
        localJumpNote: (h) => `Local hour ${h > 0 ? '+' : ''}${h}h`,
        featN: {
          lngBezel: '24-hour bezel · third time zone', lngBezelZero: 'Align bezel to the 12 o’clock triangle',
          lngCrown0: 'Screw-in crown: unscrew & lock', lngWind: 'Position 0 · Manual winding', lngLocal: 'Position 1 · Local hour jump ±1h',
          lngTime: 'Position 2 · Reference time (stop-seconds)', lngInit: 'Initial setting order', lngNoQuick: 'No quick-set date · no danger window',
          lngBeat: '3.5 Hz sweep seconds (25,200 vph)', lngLume: 'Green Super-LumiNova®'
        },
        featX: {
          lngBezel: ['Bidirectional · 24 clicks', 'Turn the bezel 1 click (15° = 1 hour) at a time to read a third time zone with the 24-hour GMT hand — counter-clockwise +1 h (ahead) · clockwise −1 h (earlier)'],
          lngBezelZero: ['Triangle = 24', 'The 12 o’clock triangle marks the home (reference) zone when aligned'],
          lngCrown0: ['CCW to unscrew · CW to screw down', 'Screw-in — unscrew counter-clockwise before use; after use push to position 1, press toward the case and screw clockwise'],
          lngWind: ['Position 0 · clockwise', 'With the crown unscrewed at position 0, turn slowly clockwise to wind the mainspring — about 30 turns; counter-clockwise does not wind'],
          lngLocal: ['Position 1 · ±1h both ways', 'Only the local hour hand jumps in 1-hour steps — crossing midnight moves the date with it; minutes, seconds and the 24-hour GMT hand stay put'],
          lngTime: ['Position 2 · stop-seconds', 'The minute hand, seconds hand and 24-hour GMT hand move together to set the reference time — the seconds hand stops for second-accurate setting'],
          lngInit: ['Pos 0 → Pos 2 → Pos 1', 'Before first wear: wind → set the reference time at position 2 → set the date and local hour at position 1'],
          lngNoQuick: ['Date linked to the local hour', 'The date changes when the local hour hand jumps ±1h at position 1 and crosses midnight — there is no forbidden 21:00–01:00 date-setting window'],
          lngBeat: ['7 ticks a second · 6/7°', 'Calibre L844.4 beats at 25,200 vph (3.5 Hz) — the seconds hand ticks seven times a second, 0.857° each step'],
          lngLume: ['Green Super-LumiNova®', 'The 12 Arabic numerals, 12 hour markers, hour and minute hands, GMT arrow, seconds diamond and bezel 12 o’clock triangle glow green']
        },
        caps: {
          lngBezel: [
            'Step 1: The 24-hour bezel turns freely in both directions. Keep the crown at position 0 (screwed down) and turn the bezel to the position where you want to read a third time zone.',
            'Step 2: The ceramic bezel scale completes one turn every 24 hours in 24 clicks (1 click = 15° = 1 hour). The bezel numeral pointed to by the 24-hour GMT hand is the reference zone time (0–24 h). Turning the bezel counter-clockwise one click makes the third time zone one hour ahead of the 12 o’clock triangle; one click clockwise makes it one hour earlier.',
            'Step 3: For example, turn the bezel counter-clockwise one click (15° = 1 hour) and the numeral under the 24-hour hand increases by one — one hour ahead in a third city. Drag the bezel or use the bezel buttons to turn it 1 click (15°) at a time.'
          ],
          lngBezelZero: [
            'Step 1: Turn the bezel (both directions) until the luminous 12 o’clock triangle is back at the top — this is the reference (home zone) alignment.',
            'Step 2: The 24-hour GMT hand is the arrow hand that circles once in 24 hours. With the bezel aligned to 12, the bezel numeral it points to is the reference zone time.'
          ],
          lngCrown0: [
            'Step 1: The crown is a screw-in type. To unlock, turn it counter-clockwise to unscrew it to position 0. Never unscrew it underwater or while wet.',
            'Step 2: When finished, push the crown in to position 1, press it gently toward the case and screw it clockwise fully home — 10 bar (100 m) water resistance is now active.'
          ],
          lngWind: [
            'Step 1: Unscrew the crown counter-clockwise to position 0. Turning the crown clockwise here winds the mainspring; counter-clockwise does not wind it.',
            'Step 2: The Longines manual recommends about thirty turns when the watch has not been worn. Fully wound, the power reserve is about 72 hours — screw the crown back to position 0 afterwards.'
          ],
          lngLocal: [
            'Step 1: Pull the unscrewed crown out to position 1. The watch keeps running. The local hour hand now jumps in 1-hour steps forward and backward.',
            'Step 2: Jumping the local hour hand forward (+1 h) or backward (−1 h) leaves the minute hand, seconds hand and 24-hour GMT hand untouched. Crossing midnight forward adds one day; crossing it backward subtracts one day.',
            'Step 3: This is the true-GMT (independent hour jump) way to change local time and date when travelling across zones. There is no quick-set date and so no forbidden date-change window; correct the date by hand after months with fewer than 31 days.',
            'Step 4: Push the crown back to position 0, press gently toward the case and screw clockwise.'
          ],
          lngTime: [
            'Step 1: Pull the crown out to position 2. The seconds hand stops on the spot so you can set the time to the precise second.',
            'Step 2: Turning the crown either way moves the reference hour and minute hands together with the 24-hour GMT hand. When the 24-hour hand points to 24 (the 12 o’clock triangle) it is midnight in the reference zone and the date changes.',
            'Step 3: Push the crown back to position 0, press toward the case and screw clockwise fully home.'
          ],
          lngInit: [
            'Step 1: Wind — unscrew counter-clockwise and at position 0 wind clockwise about thirty turns.',
            'Step 2: Reference time — pull to position 2 and move the 24-hour GMT hand and minute hand to set the home reference time.',
            'Step 3: Local time · date — push to position 1 and jump the local hour hand ±1 hour to set the destination’s local time and date.',
            'Step 4: Finish — push the crown to position 0, screw it clockwise fully home, then check the date and time.'
          ],
          lngNoQuick: [
            'Step 1: The Spirit Zulu Time (Cal. L844.4) has no separate quick-set date. The date is linked to the local hour hand: when it jumps ±1 hour at position 1 and crosses midnight, the date changes with it.',
            'Step 2: That is why the “do not change the date between 21:00 and 01:00” warning of ordinary quick-set watches does not apply. To change the date, jump the local hour hand at position 1 until the desired date appears.'
          ],
          lngBeat: [
            'Step 1: Calibre L844.4 beats at 25,200 vibrations per hour (3.5 Hz). The seconds hand ticks seven times a second (360° ÷ 420 = 0.857° per tick).',
            'Step 2: It is self-winding: while worn, wrist motion winds the mainspring, and the silicon balance spring helps it run about 72 hours fully wound. Only wind it by hand at position 0 when it has stopped.'
          ],
          lngLume: [
            'Step 1: Turn on Lume — the dial dims and the green Super-LumiNova® on the 12 Arabic numerals, 12 hour markers, hour and minute hands, GMT arrow, seconds diamond and the bezel 12 o’clock triangle glows green.',
            'Step 2: Turn off Lume to return to the normal dial. Super-LumiNova® stores light and glows in the dark. Charge it in bright light for a few minutes for the best result.'
          ]
        }
      },
      ja: {
        liveTitle: 'スピリット ズールータイム リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '100M · 72時間 · 3.5 Hz',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・ローカル時針±1時間', crown2: 'リューズ2段・基準時刻',
        crownS0: '0段・ロック', crownS1: '1段・ローカル時針(±1h)', crownS2: '2段・基準時刻',
        crownS0Wind: '0段・手巻き', crown0Unlocked: 'リューズ0段・解除',
        crownDescLocked: '0段・ロック — もう一度タップでねじが外れます（手巻き）', crownDescWind: '0段・手巻き — もう一度タップでロック',
        turnUnit: '回転', hourUnit: '時間',
        crownUnlocked: 'ねじを外しました — 0段で時計回りに回すと手巻き（約30回転）、もう一度押すと1段ローカル時針です。',
        crownLocked: 'リューズを0段まで締めました（10 bar 防水を維持）。',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて0段で手巻きをするか、1・2段に引いてローカル時刻・基準時刻を合わせます。',
        noWind: '反時計回りではぜんまいは巻かれません。0段で時計回りに回してください。',
        elapsedWord: '変更', thirdZone: '第3タイムゾーン', bezelZero: '12時合わせ・基準タイムゾーン',
        dayFmt: (m, d) => `${m}月${d}日`,
        demoWord: 'デモ', modeAuto: '844.4 · オート', modeBadgeSet: 'リューズ・基準時刻', modeBadgeLocal: 'リューズ・ローカル時針', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        noQuickToast: 'スピリット ズールータイムには日付クイックセットがありません — 1段でローカル時針を±1時間ジャンプさせると0時を越えるときに日付も一緒に変わります。日付変更禁止時間帯はありません。',
        localJumpNote: (h) => `ローカル時針 ${h > 0 ? '+' : ''}${h}時間`,
        featN: {
          lngBezel: '24時間ベゼル・第3タイムゾーン', lngBezelZero: 'ベゼル12時（三角マーク）合わせ',
          lngCrown0: 'ねじ込み式リューズの解除・ロック', lngWind: '0段・手巻き', lngLocal: '1段・ローカル時針 ±1時間ジャンプ',
          lngTime: '2段・基準時刻（秒針停止）', lngInit: '初回設定の順序', lngNoQuick: '日付クイックセットなし・禁止時間帯なし',
          lngBeat: '3.5 Hz スイープ秒針（25,200 vph）', lngLume: 'グリーン Super-LumiNova®'
        },
        featX: {
          lngBezel: ['両方向・24クリック', 'ベゼルを1クリック（15°＝1時間）ずつ回し、24時間GMT針が指す目盛りで第3タイムゾーンを読みます — 反時計＋1時間（進む）・時計回り−1時間（戻る）'],
          lngBezelZero: ['三角＝24', '12時の三角マークがホーム（基準タイムゾーン）の位置です'],
          lngCrown0: ['反時計で解除・時計回りでロック', 'ねじ込み式 — 使用前に反時計回りに緩め、使用後は1段に押し込んでケース側へ押しながら時計回りに締めます'],
          lngWind: ['0段・時計回り', 'ねじを緩めた0段で時計回りにゆっくり回してぜんまいを巻きます — 約30回転で十分、反時計回りでは巻かれません'],
          lngLocal: ['1段・両方向±1時間', 'ローカル時針だけが1時間ずつジャンプ — 0時を越えると日付も一緒に変わり、分針・秒針・24時間GMT針は動きません'],
          lngTime: ['2段・秒針停止', '分針・秒針・24時間GMT針が一緒に動き、基準タイムゾーンの時刻を合わせます — 秒針が止まり秒単位で合わせられます'],
          lngInit: ['0段 → 2段 → 1段', '初めて装着する前に：手巻き → 2段で基準時刻 → 1段で日付・ローカル時針の順に合わせます'],
          lngNoQuick: ['日付はローカル時針に連動', '1段でローカル時針を±1時間ジャンプさせ、0時を越えると日付が変わります — 21:00〜01:00のような日付調整禁止時間帯がありません'],
          lngBeat: ['1秒に7回・6/7°', 'Cal. L844.4は25,200回/時（3.5 Hz）— 秒針が1秒に7回、0.857°ずつ刻んで進みます'],
          lngLume: ['グリーン Super-LumiNova®', 'アラビア数字12個・12個のインデックス・時分針・GMT矢印・秒針ダイヤ・ベゼル12時の三角が緑色に光ります']
        },
        caps: {
          lngBezel: [
            'ステップ1：24時間ベゼルは両方向に自由に回ります。リューズは0段（ロック）のまま、ベゼルを回して第3タイムゾーンを読む位置に合わせます。',
            'ステップ2：セラミックベゼルの目盛りは一周が24時間で、24クリック（1クリック15°＝1時間）です。24時間GMT針が指すベゼルの数字が基準タイムゾーンの時刻（0〜24時）です。ベゼルを反時計回りに1クリック回すと、12時の三角マーク基準で第3タイムゾーンが1時間進み、時計回りに1クリック回すと1時間戻ります。',
            'ステップ3：たとえばベゼルを反時計回りに1クリック（15°＝1時間）回すと、24時間針が指す数字が1つ進み、第3の都市の時刻が1時間早くなったのをそのまま読めます。ベゼルをドラッグするか、ベゼルボタンで1クリック（15°）ずつ回してみてください。'
          ],
          lngBezelZero: [
            'ステップ1：ベゼルを両方向に回し、12時の夜光三角マークを真上に戻します — これが基準タイムゾーン（ホーム）の位置です。',
            'ステップ2：24時間GMT針は24時間で一周する矢印の針です。ベゼルが12時合わせのとき、この針が指すベゼルの数字が基準タイムゾーンの時刻です。'
          ],
          lngCrown0: [
            'ステップ1：リューズはねじ込み式です。ロックを外すときは反時計回りに回して0段に緩めます。水中や濡れた状態では絶対に緩めないでください。',
            'ステップ2：操作後はリューズを1段に押し込み、ケース側へ軽く押しながら時計回りに最後まで締めます — 10 bar（100m）防水が有効になります。'
          ],
          lngWind: [
            'ステップ1：リューズのねじを反時計回りに緩めて0段にします。ここで時計回りに回すとぜんまいが巻かれ、反時計回りでは巻かれません。',
            'ステップ2：ロンジンの説明書は、長く着用していないときは手巻きで約30回転巻くよう案内しています。満巻きでパワーリザーブは約72時間、巻いた後はリューズを0段まで締めます。'
          ],
          lngLocal: [
            'ステップ1：ねじを緩めたリューズを1段へ引き出します。この状態でも時計は動き続けます。ローカル時針だけが1時間刻みで前後にジャンプします。',
            'ステップ2：ローカル時針を進め（+1時間）または戻す（−1時間）とき、分針・秒針・24時間GMT針は動きません。0時を越えて進めると日付+1日、越えて戻すと日付−1日です。',
            'ステップ3：時差のある旅行先で現地時刻と日付を変えるトラベラーGMT（独立時針ジャンプ）方式です。日付クイックセットがないため日付変更禁止時間帯はなく、31日未満の月は日付を手で合わせます。',
            'ステップ4：合わせたらリューズを0段に押し込み、ケース側へ軽く押しながら時計回りに締めます。'
          ],
          lngTime: [
            'ステップ1：リューズを2段まで引き出します。秒針がその場で止まり、秒単位で正確に時刻を合わせられます。',
            'ステップ2：リューズはどちらの方向に回しても基準時刻の時・分針と24時間GMT針が一緒に動きます。24時間針が24時（12時の三角マーク）を指す瞬間が基準タイムゾーンの0時で、日付が変わります。',
            'ステップ3：基準時刻を合わせたらリューズを0段に押し込み、ケース側へ押しながら時計回りに最後まで締めます。'
          ],
          lngInit: [
            'ステップ1：巻き上げ — 反時計回りにねじを緩め、0段で時計回りに約30回転巻きます。',
            'ステップ2：基準時刻 — 2段に引いて24時間GMT針と分針を動かし、ホームの基準時刻を合わせます。',
            'ステップ3：ローカル時刻・日付 — 1段に戻し、ローカル時針を±1時間ずつジャンプさせて旅行先の現地時刻と日付を合わせます。',
            'ステップ4：仕上げ — リューズを0段に押し込み時計回りに最後まで締め、日付と時刻を確認します。'
          ],
          lngNoQuick: [
            'ステップ1：スピリット ズールータイム（Cal. L844.4）には日付を素早く送るクイックセットがありません。日付は1段でローカル時針を±1時間ジャンプさせ、0時を越えると一緒に変わります。',
            'ステップ2：そのため一般的な日付クイックセット時計の「21:00〜01:00に日付を変えないでください」という禁止時間帯がありません。日付を変えるときは1段でローカル時針を希望の日付になるまでジャンプさせます。'
          ],
          lngBeat: [
            'ステップ1：Cal. L844.4は25,200回/時（3.5 Hz）のムーブメントです。秒針が1秒に7回（1回あたり360°÷420＝0.857°）刻んで進みます。',
            'ステップ2：自動巻きのため、着用中は腕の動きでぜんまいが巻かれ、シリコン バランススプリングのおかげで満巻きから約72時間動きます。止まっているときだけ0段の手巻きで始動します。'
          ],
          lngLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、アラビア数字12個・12個のインデックス・時分針・GMT矢印・秒針のダイヤ・ベゼル12時の三角のグリーン Super-LumiNova®が緑色に光ります。',
            'ステップ2：夜光をオフにすると元のダイヤルに戻ります。Super-LumiNova®は光を蓄えて暗所で光る塗料です。明るい光を十分に当てると暗い場所でも明るさが保たれます。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서 논리 정렬: 베젤 → 0단 잠금 → 감기 → 현지 시침 → 기준 시각 → 주의사항 → 초침·야광 */
    const LNG_FEATURES = {
      sat: [
        { id: 'lngBezel', key: 'Bezel · 24h', steps: [
          { crown: 0, bezel: 0, lume: false, dur: 1700 },
          { crown: 0, bezel: 1, lume: false, dur: 1900 },
          { crown: 0, bezel: 3, lume: false, dur: 2100 }
        ] },
        { id: 'lngBezelZero', key: 'Triangle = 24', steps: [
          { crown: 0, bezel: 6, lume: false, dur: 1800 },
          { crown: 0, bezel: 0, lume: false, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'lngCrown0', key: 'Screw-in', steps: [
          { crown: 1, locked: false, dur: 2000 },
          { crown: 0, locked: true, dur: 2200 }
        ] },
        { id: 'lngWind', key: 'Crown 0', steps: [
          { crown: 0, locked: false, wind: true, dur: 2400 }
        ] },
        { id: 'lngLocal', key: 'Crown 1 · ±1h', steps: [
          { crown: 1, localBy: 0, dur: 1700 },
          { crown: 1, localBy: 1, dur: 2000 },
          { crown: 1, localBy: 1, dur: 2000 },
          { crown: 0, locked: true, dur: 1800 }
        ] },
        { id: 'lngTime', key: 'Crown 2', steps: [
          { crown: 2, timeBy: 0, dur: 1600 },
          { crown: 2, timeBy: 17, dur: 2200 },
          { crown: 0, locked: true, timeBy: 0, dur: 1800 }
        ] },
        { id: 'lngInit', key: '0단 → 2단 → 1단', steps: [
          { crown: 0, locked: false, wind: true, dur: 1900 },
          { crown: 2, timeBy: 17, dur: 2200 },
          { crown: 1, localBy: 1, dur: 2000 },
          { crown: 0, locked: true, dur: 1800 }
        ] },
        { id: 'lngNoQuick', key: 'No quick-set', steps: [
          { crown: 1, localBy: 1, dur: 2200 },
          { crown: 1, localBy: -1, dur: 2200 }
        ] }
      ],
      measure: [
        { id: 'lngBeat', key: '3.5 Hz', steps: [
          { crown: 0, beat: true, dur: 2400 },
          { crown: 0, beat: false, dur: 1500 }
        ] },
        { id: 'lngLume', key: 'Super-LumiNova', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const LNG = (function () {
      const CX = 530, CY = 690;
      const st = {
        bezelClicks: 0,   // 24클릭 = 360° (1클릭 15° = 1시간) — 클릭 + = 시계 방향
        crownPos: 0,      // 0 잠금/수동 감기 · 1 현지 시침 점핑 · 2 기준 시각(초침 정지)
        locked: true,     // 스크류인 용두 잠금
        localJump: 0,     // 현지 시침 ±1시간 점핑 누적(시간)
        timeAddMin: 0,    // 기준 시각 보정(분)
        windTurns: 0,
        hackBaseMs: null,
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1, dragReady = false;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return LNG_I18N[lang] || LNG_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (LNG_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || LNG_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (LNG_I18N.ko.caps[id] && LNG_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(LNG_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function mod24(n) { return ((Math.round(n) % 24) + 24) % 24; }
      function localClock(d) {
        const total = d.getHours() + st.localJump;
        const dayShift = Math.floor(total / 24);
        const hh = ((total % 24) + 24) % 24;
        const ld = new Date(d.getFullYear(), d.getMonth(), d.getDate() + dayShift, hh, d.getMinutes(), d.getSeconds());
        return { hh: hh, mm: d.getMinutes(), ss: d.getSeconds(), date: ld, dayShift: dayShift };
      }
      function fmtDate(d) { return L().dayFmt(d.getMonth() + 1, d.getDate()); }
      /* 클릭 + = 시계 방향. 반시계 회전(-클릭) = +1시간(빠름), 시계 방향 회전(+클릭) = -1시간(느림).
         부호 있는 오프셋(-12h~+12h)으로 정규화 */
      function bzShiftHours() {
        const c = mod24(st.bezelClicks);
        if (c === 0) return 0;
        return c <= 12 ? -c : 24 - c;
      }
      function thirdZoneText() {
        if (!st.bezelClicks) return T('bezelZero');
        const d = nowDate();
        const sh = bzShiftHours();
        const td = new Date(d.getTime() + sh * 3600000);
        return `${T('thirdZone')} ${pad2(td.getHours())}:${pad2(td.getMinutes())} · ${sh > 0 ? '+' : ''}${sh.toFixed(0)}h`;
      }

      function cache() {
        els = {
          svg: document.querySelector('#lngStage .lng-svg'),
          bezel: q('lngBezelG'), h: q('lngHourHand'), m: q('lngMinHand'), s: q('lngSecHand'), g: q('lngGmtHand'),
          date: q('lngDate'),
          adjBezel: q('lngAdjBezel'), adjDate: q('lngAdjDate'), adjCrown: q('lngAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText'),
          hotBezel: q('lngHotBezel'), hotCrown: q('lngHotCrown'), glowBezel: q('lngGlowBezel'), glowCrown: q('lngGlowCrown')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hb = q('lngHotBezel'), hc = q('lngHotCrown');
        const gb = q('lngGlowBezel'), gc = q('lngGlowCrown');
        if (hb) hb.classList.toggle('lit', which === 'bezel');
        if (hc) hc.classList.toggle('lit', which === 'crown');
        if (gb) gb.classList.toggle('on', which === 'bezel');
        if (gc) gc.classList.toggle('on', which === 'crown');
        syncHwTagLit();
        st.hot = which || null;
      }
      function flashHot(which, ms) {
        clearTimeout(hotTimer);
        setHot(which);
        hotTimer = setTimeout(() => { if (!demoId && !(String(which).toLowerCase() === 'crown' && st.crownPos > 0)) setHot(null); }, ms || 700);
      }
      function catOf(id) {
        for (const k in LNG_FEATURES) { if (LNG_FEATURES[k].some(x => x.id === id)) return k; }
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
      function hotBezel(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('longines')) { runAdjustHotspot('bezel', long); return; }
        startFromHot(long ? 'lngBezelZero' : 'lngBezel');
      }
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('longines')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'lngTime' : 'lngLocal');
      }
      function initHotspotBind() {
        const hb = q('lngHotBezel'), hc = q('lngHotCrown');
        if (!hb || !hc || hb.dataset.bound === '1') return;
        hb.dataset.bound = '1'; hc.dataset.bound = '1';
        bindHotspot(hb, () => hotBezel(false), () => hotBezel(true));
        bindHotspot(hc, () => hotCrown(false), () => hotCrown(true));
      }

      function clickFeedback() {
        if (!soundOn) return;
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

      function paint() {
        if (!els.svg) return;
        const d = nowDate();
        const loc = localClock(d);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const hAng = ((loc.hh % 12) + loc.mm / 60 + loc.ss / 3600) * 30;
        const mAng = loc.mm * 6 + ssRaw * 0.1;
        const sAng = Math.floor(ssRaw * 7) * (6 / 7);   /* Cal. L844.4 25,200 vph = 3.5 Hz → 초당 7틱 × 6/7° = 6°/초 */
        const gAng = ((d.getHours() + d.getMinutes() / 60 + ssRaw / 3600) * 15) % 360;
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - 0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - 0).toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${(sAng - 0).toFixed(2)} ${CX} ${CY})`);
        if (els.g) els.g.setAttribute('transform', `rotate(${(gAng - 0).toFixed(2)} ${CX} ${CY})`);
        if (els.bezel) els.bezel.setAttribute('transform', `rotate(${st.bezelClicks * 15} ${CX} ${CY})`);
        if (els.date) {
          const txt = String(loc.date.getDate());
          if (els.date.textContent !== txt) els.date.textContent = txt;
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'longines') return;
        const d = nowDate();
        const loc = localClock(d);
        if (els.digHM) els.digHM.textContent = `${pad2(loc.hh)}:${pad2(loc.mm)}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 2 ? T('modeBadgeSet') : (st.crownPos === 1 ? T('modeBadgeLocal') : (st.locked ? T('modeAuto') : T('modeBadgeWind')));
        if (els.crownPill) els.crownPill.textContent = st.crownPos === 0 ? (st.locked ? T('crown0') : T('crown0Unlocked')) : T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = (st.crownPos === 0 ? (st.locked ? T('crownS0') : T('crownS0Wind')) : T('crownS' + st.crownPos)) + (st.crownPos === 0 && !st.locked && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : (st.crownPos === 1 && st.localJump ? ` · ${st.localJump > 0 ? '+' : ''}${st.localJump}${T('hourUnit')}` : ''));
        document.querySelectorAll('#lngCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('lngCrownDesc'); if (dcd) dcd.textContent = st.crownPos === 0 ? (st.locked ? T('crownDescLocked') : T('crownDescWind')) : T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(loc.date);
        if (els.adjBezel) els.adjBezel.textContent = thirdZoneText();
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      /* 3.5 Hz 초침 — 1/7초 비트마다 갱신 */
      function loop() {
        if (!st.active) return;
        const d = new Date();
        const beat = Math.floor((d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000) * 7);
        if (beat !== lastBeat) {
          lastBeat = beat;
          paint();
          if (d.getSeconds() !== loop._sec) { loop._sec = d.getSeconds(); renderAdjust(); }
        }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastBeat = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── 양방향 24클릭(1클릭 15° = 1시간 · 24클릭 = 360°) ── */
      function setBezel(clicks, silent) {
        const prev = st.bezelClicks;
        st.bezelClicks = mod24(clicks);
        if (!silent && st.bezelClicks !== prev) clickFeedback();
        paint(); renderAdjust();
        return st.bezelClicks;
      }
      function bezelBy(delta) {
        if (!st.active) return;
        if (!delta) return;
        setBezel(st.bezelClicks + Math.round(delta));
        flashHot('bezel');
      }
      function initBezelDrag() {
        if (dragReady) return;
        const bez = q('lngBezelG');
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
          acc += d;                       // 시계 방향 = 각도 증가 = 클릭 +
          while (acc >= 15) { acc -= 15; bezelBy(1); }
          while (acc <= -15) { acc += 15; bezelBy(-1); }
        });
        const end = () => { if (!dragging) return; dragging = false; acc = 0; try { if (pid != null && bez.releasePointerCapture) bez.releasePointerCapture(pid); } catch (err) {} pid = null; };
        bez.addEventListener('pointerup', end);
        bez.addEventListener('pointercancel', end);
      }

      /* ── 용두(스크류인): 0단 잠금 ↔ 풀림(수동 감기) · 1단 현지 시침 ±1h · 2단 기준 시각(초침 정지) ── */
      function enterHack() { if (st.hackBaseMs == null) st.hackBaseMs = Date.now() + st.timeAddMin * 60000; }
      function leaveHack() {
        if (st.hackBaseMs == null) return;
        st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000;
        st.hackBaseMs = null;
      }
      function setCrown(pos, silent) {
        const prev = st.crownPos;
        const next = ((pos % 3) + 3) % 3;
        if (next !== prev) wbConfirmCancelPending();
        if (next === 2 && prev !== 2) enterHack();
        if (prev === 2 && next !== 2) leaveHack();
        st.crownPos = next;
        if (next > 0) st.locked = false;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } }
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownPick(pos) {
        if (!st.active) return;
        const n = ((pos % 3) + 3) % 3;
        if (n === st.crownPos) {
          if (n === 0) {
            st.locked = !st.locked;
            clickFeedback(); flashHot('crown');
            toast(T(st.locked ? 'crownLocked' : 'crownUnlocked'));
            paint(); renderAdjust();
          }
          return;
        }
        setCrown(n);
        if (n === 0) { st.locked = true; toast(T('crownLocked')); }
        paint(); renderAdjust();
      }
      function crownNext() {
        if (!st.active) return;
        if (st.locked) {
          st.locked = false;
          clickFeedback(); flashHot('crown'); toast(T('crownUnlocked'));
          paint(); renderAdjust();
          return;
        }
        if (st.crownPos === 0) { setCrown(1); return; }
        if (st.crownPos === 1) { setCrown(2); return; }
        setCrown(0);
        st.locked = true;
        clickFeedback(); flashHot('crown'); toast(T('crownLocked'));
        paint(); renderAdjust();
      }
      function crownBy(dir) {
        if (!st.active) return;
        if (st.locked) { toast(T('crown0Locked')); return; }
        if (st.crownPos === 0) {
          if (dir > 0) { st.windTurns += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); }
          else { toast(T('noWind')); }
          return;
        }
        if (st.crownPos === 1) {
          /* 1단: 독립 현지 시침 ±1시간 점핑(양방향 · 자정 통과 시 날짜 연동 · 퀵셋 없음 → 금지 시간대 없음) */
          if (dir > 0) st.localJump += 1; else st.localJump -= 1;
          clickFeedback(); flashHot('crown'); paint(); renderAdjust();
          return;
        }
        /* 2단: 해킹 중 고정 시각에서 용두로 바꾼 만큼만 이동(분침·초침 정지 + GMT 침 함께) */
        if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.localJump = 0; st.timeAddMin = 0; st.crownPos = 0; st.locked = true; st.bezelClicks = 0; st.windTurns = 0; st.hackBaseMs = null;
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); }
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

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = LNG_FEATURES[activeCat] || [];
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
            demoDoneT = setTimeout(() => { if (myGen === demoGen && demoIdx === demoSteps.length - 1 && !demoPaused && st.active) resetLive(); }, 1200 * speedMul);
          }
        }, (stp.dur || 1600) * speedMul);
      }
      function applyStep(stp) {
        if (typeof stp.crown === 'number') {
          const nx = ((stp.crown % 3) + 3) % 3;
          if (nx === 2 && st.crownPos !== 2) enterHack();
          if (st.crownPos === 2 && nx !== 2) leaveHack();
          st.crownPos = nx;
          if (nx > 0) st.locked = false;
        }
        if (stp.locked === true) st.locked = true;
        else if (stp.locked === false) st.locked = false;
        if (typeof stp.bezel === 'number') st.bezelClicks = mod24(stp.bezel);
        if (stp.localBy) st.localJump += stp.localBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy * 60000; }
        if (stp.wind) st.windTurns += (typeof stp.wind === 'number') ? stp.wind : 1;
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('lngStage');
        if (stageEl) {
          stageEl.classList.toggle('winding', !!stp.wind);
          stageEl.classList.toggle('beat', !!stp.beat);
        }
        let hot = null;
        if (typeof stp.bezel === 'number') hot = 'bezel';
        else if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.bezel !== undefined || stp.localBy || stp.timeBy || stp.wind || stp.beat) clickFeedback();
        paint(); renderAdjust();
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
      function stopDemo() { clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1; clearTimeout(hotTimer); demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false; setHot(null); }
      function setSpeed() { if (demoId && !demoPaused) schedule(); }

      function resetLive() {
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        setPlayIcon(false);
        st.bezelClicks = 0; st.crownPos = 0; st.locked = true; st.localJump = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('lngStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
        demoTitle.textContent = T('liveTitle');
        demoStepPill.dataset.done = ''; setDemoPillText(T('livePill'));
        demoCaption.textContent = T('capIdle');
        setLeftNote(T('livePill'), T('liveTitle'));
        renderFeatGrid(); renderAdjust(); paint();
      }

      function onLang() {
        if (!st.active) return;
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
        renderFeatGrid(); renderAdjust();
      }

      function activate() {
        if (!els.svg) cache();
        st.active = true;
        st.bezelClicks = 0; st.crownPos = 0; st.locked = true; st.localJump = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        initBezelDrag();
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('lngStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
      }
      function onSecond() { if (!st.active) return; paint(); renderAdjust(); }
      function pause() {
        if (!st.active) return;
        stopLoop(); clearTimeout(demoT); clearTimeout(demoDoneT); clearTimeout(hotTimer);
      }
      function resume() {
        if (!st.active) return;
        paint(); renderAdjust(); startLoop();
        if (demoId && !demoPaused && demoIdx >= 0) schedule();
      }

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive,
        bezelBy, setBezel, crownNext, crownBy, crownPick, setCrown, resetOffsets, toggleSound, setSound, syncLume, findFeat, capOf,
        tFeatN, tFeatX, setHot, flashHot, catOf, hotBezel, hotCrown,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v112: 롱진 전용 직접 조작 버튼 라우터 */
    function lngCall(fn, arg) {
      if (typeof LNG !== 'undefined' && LNG && typeof LNG[fn] === 'function') LNG[fn](arg);
    }

    /* v112: 롱진 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastLng: '지금 착용 중인 롱진 스피릿 줄루 타임 42 L3.812.4.63.6입니다',
      msHintLng: '베젤 · 용두 0~2단',
      lngCatBezel: '베젤·GMT', lngCatSet: '용두·현지·시각', lngCatLume: '야광·초침',
      ariaHotBezelLng: '베젤 (2시 방향): 짧게=시계 방향 1클릭(15°·1시간 느려짐), 길게=반시계 방향 1클릭(1시간 빨라짐)',
      ariaHotCrownLng: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 방향 회전',
      lngBezelCCW: '베젤 반시계', lngBezelCW: '베젤 시계',
      lngAdjBezel: '세 번째 시간대', lngAdjDate: '날짜', lngAdjCrown: '용두', lngAdjWaterL: '방수 / 유리', lngAdjWaterV: '100m · 사파이어',
      lngAdjNote: '베젤은 양방향 24시간 눈금입니다(1클릭 = 15° = 1시간 · 24클릭 = 한 바퀴). 반시계 방향으로 돌리면 12시 삼각형 기준 세 번째 시간대가 1시간씩 빨라지고, 시계 방향으로 돌리면 1시간씩 느려집니다. 용두는 스크류인 0~2단입니다 — 0단을 다시 누르면 잠금 ↔ 나사 풀림이 바뀌고 0단에서 시계 방향으로 수동 감기, 1단에서 현지 시침 ±1시간(양방향 · 날짜 연동), 2단에서 기준 시각(초침 정지 · GMT 침 함께)을 조정합니다. 날짜 퀵셋이 없어 금지 시간대가 없습니다.',
      lngWarnTitle: '스크류인 용두를 0단까지 꼭 잠그세요 (10 bar · 100m)',
      lngWarnBody: '10 bar(100m) 방수는 스크류인 용두가 1단(눌러 넣은 위치)으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 풀지 마세요. 바닷물·수영 후에는 민물로 헹궈 소금·땀을 씻어내고, 청소 전에는 용두가 잠겨 있는지 먼저 확인합니다. 그린 세라믹 베젤 인서트는 충격에 약하니 단단한 곳에 부딪히지 않게 하고, 온천·사우나의 뜨거운 김과 강한 자성(스마트폰·스피커 등)은 피하세요.',
      lngChk1T: '스크류인 용두 0단 잠금 확인 (100m)', lngChk1D: '입수·세척 전에 용두가 눌러 넣어져 시계 방향으로 끝까지 잠겼는지 확인',
      lngChk2T: '세라믹 베젤 · 브레이슬릿 세척 (민물 · 부드러운 솔)', lngChk2D: '땀·먼지·소금기를 민물에 적신 부드러운 천과 솔로 씻어내고 마른 천으로 건조',
      lngChk3T: '바닷물 헹굼 (민물)', lngChk3D: '바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거 — 스틸 브레이슬릿 틈까지',
      lngChk4T: '오버홀 · 정기 서비스 (롱진 공식 서비스센터)', lngChk4D: 'Cal. L844.4 분해 청소·급유·조정, 방수·자성 점검 — COSC 크로노미터 인증',
      lngSpecTitle: 'Spirit Zulu Time 42 L3.812.4.63.6 (Cal. L844.4) 스펙',
      lngSpecMoveV: 'Cal. L844.4 오토매틱 (ETA A31.L411 베이스) · 25,200 vph (3.5 Hz) · 21석 · 실리콘 밸런스 스프링 · COSC 크로노미터 인증',
      lngSpecPRV: '약 72시간',
      lngSpecCaseV: '스테인리스 스틸 42mm × 13.9mm · 돔형 사파이어 크리스털(양면 멀티 레이어 무반사 코팅) · 6스크류 케이스백 · 스크류인 용두',
      lngSpecWRV: '10 bar (100m) / 사파이어 크리스털',
      lngSpecDialV: '앤트러사이트 샌드블라스트 다이얼 · 아플리케 골드 아라비아 숫자 12개 · 6시 날짜창 · 24시간 GMT 침(블랙·길트 화살표) · 그린 Super-LumiNova®',
      lngSpecBezelL: '베젤 · 용두', lngSpecBezelV: '양방향 회전 24시간 베젤 · 그린 세라믹 인서트 · 래커드 24시간 숫자 · 12시 Super-LumiNova® 삼각형 · 스크류인 용두',
      lngSpecBraceL: '브레이슬릿', lngSpecBraceV: '스테인리스 스틸 3열 링크 · 안전 폴딩 클래스프 + 푸시피스 오프닝 · 인터체인지어블 시스템',
      lngSpecFuncV: '시·분·초(3.5 Hz · 초침 정지) · 6시 날짜 · 24시간 GMT 침 · 독립 시침 ±1시간 점프 · 10 bar',
      lngCrownCCW: '용두 반시계', lngCrownCW: '용두 시계', lngReset: '현재 시각 복귀', lngCrownCCWShort: '용두 반시계', lngCrownCWShort: '용두 시계', lngResetShort: '현재 시각 복귀'
    });
    Object.assign(I18N.en, {
      toastLng: 'Longines Spirit Zulu Time 42 L3.812.4.63.6 is the watch on your wrist now',
      msHintLng: 'Bezel · crown 0–2',
      lngCatBezel: 'Bezel · GMT', lngCatSet: 'Crown · Local · Time', lngCatLume: 'Lume · Seconds',
      ariaHotBezelLng: 'Bezel (2 o’clock side): short = 1 click clockwise (15°, −1 hour), long = 1 click counter-clockwise (+1 hour)',
      ariaHotCrownLng: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      lngBezelCCW: 'Bezel CCW', lngBezelCW: 'Bezel CW',
      lngAdjBezel: 'Third time zone', lngAdjDate: 'Date', lngAdjCrown: 'Crown', lngAdjWaterL: 'Water resistance / Glass', lngAdjWaterV: '100 m · sapphire',
      lngAdjNote: 'The bezel is a bidirectional 24-hour scale (1 click = 15° = 1 hour · 24 clicks = one turn). Turning it counter-clockwise makes the third time zone (read from the 12 o’clock triangle) one hour ahead per click; clockwise makes it one hour earlier. The screw-in crown has three positions — tap position 0 again to toggle lock ↔ unscrew; at position 0 turn clockwise to wind, at position 1 jump the local hour ±1 h both ways (date linked), at position 2 set the reference time (stop-seconds, 24-hour GMT hand moves too). There is no quick-set date, so there is no forbidden date-change window.',
      lngWarnTitle: 'Always screw the crown fully to position 0 (10 bar · 100 m)',
      lngWarnBody: '10 bar (100 m) water resistance is guaranteed only with the screw-in crown pushed in to position 1 and fully screwed down. Never unscrew the crown while wet or underwater. After sea water or swimming, rinse with fresh water to remove salt and sweat, and check the crown is locked before cleaning. The green ceramic bezel insert is brittle — avoid hard knocks — and keep away from hot spa or sauna steam and strong magnetism (phones, speakers).',
      lngChk1T: 'Screw-in crown fully locked at 0 (100 m)', lngChk1D: 'Before entering water or cleaning, check the crown is pushed in and screwed clockwise fully home',
      lngChk2T: 'Ceramic bezel · bracelet cleaning (fresh water · soft brush)', lngChk2D: 'Wash off sweat, dust and salt with a soft cloth and brush moistened with fresh water, then dry with a soft cloth',
      lngChk3T: 'Rinse after sea water (fresh water)', lngChk3D: 'After sea water, rinse with fresh water to remove salt and sand — including the steel bracelet links',
      lngChk4T: 'Overhaul · regular service (Longines service centre)', lngChk4D: 'Cal. L844.4 cleaning, lubrication and adjustment, water-resistance and magnetism check — COSC certified chronometer',
      lngSpecTitle: 'Spirit Zulu Time 42 L3.812.4.63.6 (Cal. L844.4) specs',
      lngSpecMoveV: 'Cal. L844.4 automatic (ETA A31.L411 base) · 25,200 vph (3.5 Hz) · 21 jewels · silicon balance spring · COSC certified chronometer',
      lngSpecPRV: 'About 72 hours',
      lngSpecCaseV: 'Stainless steel 42 mm × 13.9 mm · domed sapphire crystal (multi-layer AR coating both sides) · case back with 6 screws · screw-in crown',
      lngSpecWRV: '10 bar (100 m) / sapphire crystal',
      lngSpecDialV: 'Anthracite sandblasted dial · 12 applied gold Arabic numerals · date aperture at 6 · 24-hour GMT hand (black and gilt arrow) · green Super-LumiNova®',
      lngSpecBezelL: 'Bezel · Crown', lngSpecBezelV: 'Bidirectional rotating 24-hour bezel · green ceramic insert · lacquered 24-hour numerals · 12 o’clock Super-LumiNova® triangle · screw-in crown',
      lngSpecBraceL: 'Bracelet', lngSpecBraceV: 'Stainless steel three-row links · safety folding clasp with push-piece opening · interchangeable system',
      lngSpecFuncV: 'Hours, minutes, seconds (3.5 Hz · stop-seconds) · date at 6 · 24-hour GMT hand · independent hour hand ±1 h jump · 10 bar',
      lngCrownCCW: 'Turn crown counter-clockwise', lngCrownCW: 'Turn crown clockwise', lngReset: 'Reset to the current time', lngCrownCCWShort: 'Crown CCW', lngCrownCWShort: 'Crown CW', lngResetShort: 'Reset time'
    });
    Object.assign(I18N.ja, {
      toastLng: '現在着用中のロンジン スピリット ズールータイム 42 L3.812.4.63.6です',
      msHintLng: 'ベゼル・リューズ 0〜2段',
      lngCatBezel: 'ベゼル・GMT', lngCatSet: 'リューズ・ローカル・時刻', lngCatLume: '夜光・秒針',
      ariaHotBezelLng: 'ベゼル（2時側）：短押し＝時計回り1クリック（15°・1時間戻る）、長押し＝反時計回り1クリック（1時間進む）',
      ariaHotCrownLng: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      lngBezelCCW: 'ベゼル反時計回り', lngBezelCW: 'ベゼル時計回り',
      lngAdjBezel: '第3タイムゾーン', lngAdjDate: '日付', lngAdjCrown: 'リューズ', lngAdjWaterL: '防水・ガラス', lngAdjWaterV: '100m・サファイア',
      lngAdjNote: 'ベゼルは両方向の24時間目盛りです（1クリック＝15°＝1時間・24クリックで一周）。反時計回りに回すと12時の三角マーク基準で第3タイムゾーンが1時間ずつ進み、時計回りに回すと1時間ずつ戻ります。リューズはねじ込み式の0〜2段です — 0段をもう一度押すとロック ↔ 解除が切り替わり、0段の時計回りで手巻き、1段でローカル時針±1時間（両方向・日付連動）、2段で基準時刻（秒針停止・GMT針も一緒に）を調整します。日付クイックセットがないため禁止時間帯はありません。',
      lngWarnTitle: 'ねじ込み式リューズを0段まで必ず締めてください（10 bar・100m）',
      lngWarnBody: '10 bar（100m）防水は、ねじ込み式リューズが1段（押し込んだ位置）に完全に締まっているときだけ保証されます。濡れた状態や水中でリューズを緩めないでください。海水・水泳の後は真水ですすいで塩・汗を洗い流し、洗浄前にはリューズが締まっているか確認します。グリーンのセラミックベゼルインサートは衝撃に弱いので硬いものにぶつけないでください。温泉・サウナの熱い蒸気や強い磁気（スマホ・スピーカーなど）は避けてください。',
      lngChk1T: 'ねじ込み式リューズ0段ロック確認（100m）', lngChk1D: '入水・洗浄の前に、リューズが押し込まれ時計回りに最後まで締まっているか確認',
      lngChk2T: 'セラミックベゼル・ブレスレット洗浄（真水・柔らかいブラシ）', lngChk2D: '汗・埃・塩分は真水に濡らした柔らかい布とブラシで洗い流し、乾いた布で乾燥',
      lngChk3T: '海水後のすすぎ（真水）', lngChk3D: '海水に触れた後は真水ですすいで塩・砂を除去 — スチールブレスレットの隙間まで',
      lngChk4T: 'オーバーホール・定期点検（ロンジン正規サービスセンター）', lngChk4D: 'Cal. L844.4 の分解洗浄・給油・調整、防水・耐磁性の点検 — COSC クロノメーター認定',
      lngSpecTitle: 'スピリット ズールータイム 42 L3.812.4.63.6（Cal. L844.4）仕様',
      lngSpecMoveV: 'Cal. L844.4 自動巻き（ETA A31.L411 ベース）・25,200 vph（3.5 Hz）・21石・シリコン バランススプリング・COSC クロノメーター認定',
      lngSpecPRV: '約72時間',
      lngSpecCaseV: 'ステンレススティール 42mm × 13.9mm・ドーム型サファイアクリスタル（両面マルチARコーティング）・6本スクリュー ケースバック・ねじ込み式リューズ',
      lngSpecWRV: '10 bar（100m）/ サファイアクリスタル',
      lngSpecDialV: 'アンスラサイト サンドブラスト ダイヤル・アップライド ゴールド アラビア数字12個・6時日付窓・24時間GMT針（ブラック＆ギルト矢印）・グリーン Super-LumiNova®',
      lngSpecBezelL: 'ベゼル・リューズ', lngSpecBezelV: '両方向回転24時間ベゼル・グリーン セラミック インサート・ラッカー仕上げの24時間数字・12時 Super-LumiNova® 三角マーク・ねじ込み式リューズ',
      lngSpecBraceL: 'ブレスレット', lngSpecBraceV: 'ステンレススティール3列リンク・安全フォールディングクラスプ＋プッシュピース オープニング・インターチェンジャブルシステム',
      lngSpecFuncV: '時・分・秒（3.5 Hz・秒針停止）・6時日付・24時間GMT針・独立時針±1時間ジャンプ・10 bar',
      lngCrownCCW: 'リューズ反時計回り', lngCrownCW: 'リューズ時計回り', lngReset: '現在時刻に戻す', lngCrownCCWShort: '反時計回り', lngCrownCWShort: '時計回り', lngResetShort: '時刻リセット'
    });
