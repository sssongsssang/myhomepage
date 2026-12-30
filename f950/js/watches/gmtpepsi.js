// Watch Box v77 — watches/gmtpepsi.js: Rolex GMT-Master II 126710BLRO ('펩시' · Cal. 3285) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v75 — 8번 · 롤렉스 GMT-Master II 126710BLRO ('펩시') — PRO
       · 공식 스펙(Cal. 3285): 40mm Oystersteel · 100m · 70시간 · 주빌리 · 양방향 24시간 Cerachrom 베젤 · Chromalight 블루 야광
       · 공식 용두 4단(트리플록): 0 잠금 · 1 수동 와인딩 · 2 로컬 시침 ±1h 점핑(날짜 연동, 퀵셋 없음) · 3 기준 시각(24h GMT 바늘+분침+로컬 시침, 초침 정지)
       · v77 MAN-01/02: 공식 베젤은 24클릭(1클릭 15° = 1시간 · 24클릭 = 360°) 양방향 24시간 베젤 —
         반시계 회전 = +1시간(빠름·증가), 시계 방향 회전 = -1시간(이름·감소), 오프셋은 -12h~+12h로 정규화
       ══════════════════════════════════════════════════════════ */
    const PEPSI_I18N = {
      ko: {
        liveTitle: 'GMT-Master II 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '100M · 70시간 · GMT',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 로컬 시침 ±1시간', crown3: '용두 3단 · 기준 시각',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 로컬 시침', crownS3: '3단 · 기준 시각',
        elapsedWord: '변경', thirdZone: '세 번째 시간대', bezelZero: '12시 정렬 · 기준 시간대',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 나사를 풀어 1단에서 태엽을 감거나, 2·3단으로 뽑아 로컬 시침·기준 시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 돌리세요.',
        turnUnit: '바퀴', hourUnit: '시간',
        dayFmt: (m, d) => `${m}월 ${d}일`,
        demoWord: '시연', modeAuto: '3285 · 오토', modeBadgeSet: '용두 · 기준 시각', modeBadgeLocal: '용두 · 로컬 시침', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        noQuickToast: 'GMT-Master II는 날짜 퀵셋이 없습니다 — 2단 로컬 시침을 ±1시간 점핑하면 날짜가 함께 넘어갑니다. 21:00~01:00 날짜 금지 시간대가 없는 이유입니다.',
        localJumpNote: (h) => `로컬 시침 ${h > 0 ? '+' : ''}${h}시간`,
        featN: {
          pepsiBezel: '24시간 베젤 · 세 번째 시간대', pepsiBezelZero: '베젤 12시(삼각형) 정렬',
          pepsiCrown0: '트리플록 용두 풀기·잠금', pepsiWind: '1단 · 수동 태엽 감기', pepsiLocal: '2단 · 로컬 시침 ±1시간 점핑',
          pepsiTime: '3단 · 기준 시각(24h GMT 바늘)', pepsiInit: '처음 맞추는 순서', pepsiNoQuick: '날짜 퀵셋 없음 · 금지 시간대 없음',
          pepsiLume: '크로마라이트 블루 야광'
        },
        featX: {
          pepsiBezel: ['양방향 · 24클릭', '베젤을 1클릭(15° = 1시간)씩 돌려 24시간 GMT 침이 가리키는 세 번째 시간대를 읽습니다 — 반시계 +1시간(빠름) · 시계 방향 -1시간(이름)'],
          pepsiBezelZero: ['삼각형 = 24', '12시 삼각형이 기준 시간대(홈)에 맞춰진 중립 위치입니다'],
          pepsiCrown0: ['반시계 풀기 · 시계 방향 잠금', '트리플록 스크류다운 — 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다'],
          pepsiWind: ['1단 · 시계 방향', '잠금을 풀고 1단에서 시계 방향으로 천천히 돌려 태엽을 감습니다 (최소 25바퀴)'],
          pepsiLocal: ['2단 · 양방향 ±1시간', '로컬 시침만 1시간씩 점핑합니다 — 자정을 넘으면 날짜가 앞뒤로 함께 바뀝니다. 기준 시각을 맞춘 뒤 이 단수에서 날짜와 현지 시각을 함께 맞춥니다'],
          pepsiTime: ['3단 · 초침 정지', '기준 시각(24시간 빨간 바늘)과 분침·로컬 시침이 함께 움직이고 초침이 멈춥니다'],
          pepsiInit: ['1단 → 3단 → 2단', '처음 착용 전: 수동 감기 → 3단 기준 시각 → 2단 로컬 시침(날짜·현지 시각) 순서로 맞춥니다'],
          pepsiNoQuick: ['날짜 퀵셋 없음', '날짜는 2단 로컬 시침 점핑에 연동됩니다 — 21:00~01:00처럼 피해야 할 날짜 조정 시간대가 없습니다'],
          pepsiLume: ['크로마라이트 블루', '인덱스·시·분·초침·GMT 바늘·베젤 12시 삼각형이 푸른빛으로 빛납니다']
        },
        caps: {
          pepsiBezel: [
            '1단계: 24시간 베젤은 양방향으로 자유롭게 돌아갑니다. 용두는 0단(잠금) 그대로 두고, 베젤을 돌려 세 번째 시간대를 읽을 위치에 맞춥니다.',
            '2단계: 24시간 베젤의 눈금은 한 바퀴가 24시간이고 24클릭(1클릭 15° = 1시간)입니다. 24시간 빨간 바늘(두 나라 시각 바늘)이 가리키는 베젤 숫자가 휴대하고 있는 기준 시간대입니다. 베젤을 반시계 방향으로 1칸(1시간) 돌리면 12시 삼각형 기준으로 세 번째 시간대가 1시간 빨라지고, 시계 방향으로 1칸 돌리면 1시간 이르러집니다(느려집니다).',
            '3단계: 예를 들어 베젤을 반시계 방향으로 1클릭(15° = 1시간) 돌리면, 24시간 바늘이 가리키는 숫자가 1시간 커져 세 번째 도시의 시각이 1시간 빨라진 것을 바로 읽을 수 있습니다. 시계 방향으로 1클릭 돌리면 1시간 줄어듭니다. 드래그하거나 베젤 버튼으로 1클릭(15°)씩 돌려 보세요.'
          ],
          pepsiBezelZero: [
            '1단계: 베젤을 양방향으로 돌려 12시의 삼각형(야광 인서트)이 맨 위에 다시 오도록 맞춥니다 — 이때가 기준 시간대(홈) 정렬입니다.',
            '2단계: 24시간 바늘은 24시간에 한 바퀴 도는 빨간 바늘입니다. 베젤이 12시 정렬일 때 이 바늘이 가리키는 베젤 숫자를 읽으면 기준 시간대의 시각(0~24시)이 됩니다.'
          ],
          pepsiCrown0: [
            '1단계: 용두는 트리플록(Triplock) 3중 방수 시스템의 스크류다운 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 1단으로 당깁니다. 물속에서는 절대 풀지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 100m(330ft) 방수가 유효한 상태입니다. 세척 전에도 용두가 잠겨 있는지 먼저 확인합니다.'
          ],
          pepsiWind: [
            '1단계: 용두 나사를 반시계 방향으로 완전히 풀어 1단 상태로 둡니다. 용두를 시계 방향으로 돌리면 태엽이 감기고, 반시계 방향으로는 감기지 않습니다. 멈춰 있던 시계는 최소 25바퀴 이상 감아야 충분히 감립니다. 끝까지 감으면 파워리저브는 약 70시간이며, 감은 뒤 용두를 0단까지 잠급니다.'
          ],
          pepsiLocal: [
            '1단계: 용두를 풀어 2단(첫 번째 홈)으로 뽑습니다. 이 상태에서도 시계는 계속 작동합니다. 이제 시침(로컬 시침)이 1시간 단위로 앞뒤로 점핑합니다.',
            '2단계: 로컬 시침을 앞으로(+1시간) 또는 뒤로(-1시간) 점핑하면 날짜도 함께 넘어갑니다 — 자정을 앞으로 지나면 날짜 +1일, 자정을 뒤로 지나면 날짜 -1일입니다. 날짜를 따로 빠르게 넘기는 퀵셋 기능이 없어 날짜 변경 금지 시간대(예: 21:00~01:00)가 없습니다.',
            '3단계: 이 점핑은 여행지의 시간대를 옮길 때(시차 ±1시간) 특히 편리합니다. 맞춘 뒤 1단으로 밀어 넣고 시계 방향으로 잠급니다.',
            '4단계: 용두를 0단으로 완전히 잠급니다 — 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 돌리면 100m 방수가 다시 유효해집니다.'
          ],
          pepsiTime: [
            '1단계: 용두를 3단(두 번째 홈)까지 뽑습니다. 초침이 그 자리에서 멈춰 초 단위로 정확히 맞출 수 있습니다.',
            '2단계: 용두를 어느 방향으로 돌려도 기준 시각의 시·분침과 24시간 빨간 바늘(GMT 침)이 함께 움직입니다. 24시간 바늘이 24시(12시 삼각형)를 가리킬 때 날짜가 바뀌는 순간이 자정(오전 0시)입니다.',
            '3단계: 시각을 맞춘 뒤 용두를 1단으로 돌려 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단).'
          ],
          pepsiInit: [
            '1단계: 감기 — 먼저 1단에서 수동으로 태엽을 감습니다(시계 방향, 최소 25바퀴).',
            '2단계: 기준 시각 — 3단으로 뽑아 24시간 바늘·분침·로컬 시침을 함께 움직여, 자정 날짜 변화를 기준으로 기준 시간대(홈) 시각을 맞춥니다.',
            '3단계: 로컬 시침·날짜 — 2단으로 돌려 로컬 시침을 ±1시간씩 점핑해 여행지의 현지 시각과 날짜를 함께 맞춘 뒤, 용두를 0단까지 잠급니다.',
            '4단계: 마무리 — 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지(0단) 잠그고, 날짜가 올바른지 확인합니다.'
          ],
          pepsiNoQuick: [
            '1단계: GMT-Master II에는 날짜를 빠르게 넘기는 별도 퀵셋 기능이 없습니다. 날짜는 2단에서 로컬 시침을 ±1시간 점핑할 때 자정을 넘으면 함께 바뀝니다.',
            '2단계: 그래서 Submariner·Seiko 같은 모델의 "21:00~01:00 날짜를 바꾸지 마세요" 경고가 필요 없습니다. 날짜를 바꾸려면 2단에서 로컬 시침을 밤 9시~새벽 1시 사이가 아닌 안전한 시간대에 원하는 날짜가 될 때까지 돌려 넘기면 됩니다.'
          ],
          pepsiLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고, 인덱스와 시·분·초침·24시간 GMT 바늘의 크로마라이트 도료가 푸른빛으로 빛납니다. 베젤의 12시 삼각형 인서트와의 함께 빛나 어두운 곳에서도 기준 시각과 세 번째 시간대를 읽을 수 있습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 크로마라이트는 빛을 저장했다가 어두워지면 서서히 푸르게 빛나는 도료입니다. Rolex에 따르면 최대 8시간까지 균일하게 빛납니다.'
          ]
        }
      },
      en: {
        liveTitle: 'GMT-Master II running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '100M · 70H · GMT',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Local hour ±1h', crown3: 'Crown 3 · Reference time',
        crownS0: '0 · Screwed down', crownS1: '1 · Manual winding', crownS2: '2 · Local hour', crownS3: '3 · Reference time',
        elapsedWord: 'Change', thirdZone: 'Third time zone', bezelZero: 'Aligned to 12 · reference zone',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 1, or pull to positions 2 and 3 to set the local hour and reference time.',
        noWind: 'Turning counter-clockwise does not wind the watch. At position 1 turn it clockwise.',
        turnUnit: ' turns', hourUnit: ' h',
        dayFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        demoWord: 'Demo', modeAuto: '3285 · AUTO', modeBadgeSet: 'CROWN · REF TIME', modeBadgeLocal: 'CROWN · LOCAL HOUR', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        noQuickToast: 'The GMT-Master II has no quick-set date — jumping the local hour ±1h at position 2 moves the date with it, so there is no forbidden date-setting window (21:00–01:00).',
        localJumpNote: (h) => `Local hour ${h > 0 ? '+' : ''}${h}h`,
        featN: {
          pepsiBezel: '24-hour bezel · third time zone', pepsiBezelZero: 'Align bezel to the 12 o’clock triangle',
          pepsiCrown0: 'Triplock crown: unscrew & lock', pepsiWind: 'Position 1 · Manual winding', pepsiLocal: 'Position 2 · Local hour jump ±1h',
          pepsiTime: 'Position 3 · Reference time (24h GMT hand)', pepsiInit: 'Initial setting order', pepsiNoQuick: 'No quick-set date · no danger window',
          pepsiLume: 'Chromalight blue lume'
        },
        featX: {
          pepsiBezel: ['Bidirectional · 24 clicks', 'Turn the bezel 1 click (15° = 1 hour) at a time to read a third time zone with the 24-hour GMT hand — counter-clockwise +1 h (ahead) · clockwise −1 h (earlier)'],
          pepsiBezelZero: ['Triangle = 24', 'The 12 o’clock triangle marks the home (reference) zone when aligned'],
          pepsiCrown0: ['CCW to unscrew · CW to screw down', 'Triplock screw-down — after use press toward the case and screw down clockwise'],
          pepsiWind: ['Position 1 · clockwise', 'Unscrew, then at position 1 turn slowly clockwise to wind the mainspring (at least 25 turns)'],
          pepsiLocal: ['Position 2 · ±1h both ways', 'Only the local hour hand jumps in 1-hour steps — crossing midnight moves the date forward or back. After setting the reference time, set the date and local time together at this position'],
          pepsiTime: ['Position 3 · stop-seconds', 'The 24-hour red hand, minute hand and local hour hand move together; the seconds hand stops'],
          pepsiInit: ['Pos 1 → Pos 3 → Pos 2', 'Before first wear: wind → set reference time at position 3 → set the date and local hour at position 2'],
          pepsiNoQuick: ['No quick-set date', 'The date is linked to the position 2 local-hour jump — there is no forbidden 21:00–01:00 date-setting window'],
          pepsiLume: ['Chromalight blue', 'Indices, hour, minute, second hand, GMT hand and the bezel 12 o’clock triangle glow blue']
        },
        caps: {
          pepsiBezel: [
            'Step 1: The 24-hour bezel turns freely in both directions. Keep the crown at position 0 (screwed down) and turn the bezel to the position where you want to read a third time zone.',
            'Step 2: The 24-hour bezel completes one turn every 24 hours in 24 clicks (1 click = 15° = 1 hour). The bezel numeral pointed to by the red 24-hour hand is your reference time zone. Turning the bezel counter-clockwise by one click (1 hour) makes the third time zone one hour ahead of the 12 o’clock triangle reference; turning it clockwise one click makes it one hour earlier.',
            'Step 3: For example, turn the bezel counter-clockwise one click (15° = 1 hour) and the numeral under the 24-hour hand increases by one — one hour ahead in a third city. One click clockwise reads one hour earlier. Drag the bezel or use the bezel buttons to turn it 1 click (15°) at a time.'
          ],
          pepsiBezelZero: [
            'Step 1: Turn the bezel (both directions) until the 12 o’clock triangle (luminous insert) is back at the top — this is the reference (home zone) alignment.',
            'Step 2: The 24-hour hand is the red hand that circles once in 24 hours. With the bezel aligned to 12, the bezel numeral it points to is the reference time zone hour (0–24).'
          ],
          pepsiCrown0: [
            'Step 1: The crown uses the Triplock triple water-resistance screw-down system. To unlock, turn it counter-clockwise and pull it out to position 1. Never unscrew it underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 100 m (330 ft) water resistance is now active. Check the crown is locked before cleaning too.'
          ],
          pepsiWind: [
            'Step 1: Unscrew the crown fully counter-clockwise to position 1. Turning the crown clockwise here winds the mainspring; counter-clockwise does not wind it. A new or stopped watch needs at least 25 turns. Fully wound, the power reserve is about 70 hours — screw the crown back to position 0 afterwards.'
          ],
          pepsiLocal: [
            'Step 1: Unscrew the crown and pull it out to position 2 (first notch). The watch keeps running. The hour hand (local hour hand) now jumps in 1-hour steps forward and backward.',
            'Step 2: Jumping the local hour hand forward (+1 h) or backward (−1 h) also moves the date with it — crossing midnight forward adds one day, crossing it backward subtracts one day. There is no separate quick-set date, so there is no forbidden date-change window (such as 21:00–01:00).',
            'Step 3: This jump is especially handy when changing time zones while travelling. Push the crown back to position 1 and screw it down clockwise.',
            'Step 4: Screw the crown fully home to position 0 — press gently toward the case and turn clockwise until it stops; 100 m water resistance is active again.'
          ],
          pepsiTime: [
            'Step 1: Pull the crown out to position 3 (second notch). The seconds hand stops so you can set the time to the precise second.',
            'Step 2: Turning the crown either way moves the reference hour and minute hands together with the 24-hour red GMT hand. When the 24-hour hand passes 24 (12 o’clock triangle) and the date changes, that moment is midnight (a.m.).',
            'Step 3: Return the crown to position 1, apply light pressure toward the case and screw it down clockwise (position 0).'
          ],
          pepsiInit: [
            'Step 1: Wind — at position 1, wind the mainspring by hand (clockwise, at least 25 turns).',
            'Step 2: Reference time — pull to position 3 and move the 24-hour hand, minute hand and local hour hand together to set the home reference time using the midnight date change.',
            'Step 3: Local hour · date — push to position 2 and jump the local hour hand ±1 hour to set both the date and the local time at your destination, then screw the crown down to position 0.',
            'Step 4: Finish — press the crown toward the case and screw it clockwise fully to position 0, then check the date is correct.'
          ],
          pepsiNoQuick: [
            'Step 1: The GMT-Master II has no separate quick-set date. The date is linked to the local hour hand: when it jumps ±1 hour at position 2 and crosses midnight, the date changes with it.',
            'Step 2: That is why the “do not change the date between 21:00 and 01:00” warning used on models such as the Submariner and Seiko does not apply here. To change the date, jump the local hour hand at position 2 through a safe hour until the desired date appears.'
          ],
          pepsiLume: [
            'Step 1: Turn on Lume — the dial dims and the Chromalight paint on the indices and the hour, minute, second and 24-hour GMT hands glows blue. The bezel’s 12 o’clock triangle insert glows too, so the reference time and third zone stay readable in the dark.',
            'Step 2: Turn off Lume to return to the normal dial. Chromalight stores light and glows blue in the dark. According to Rolex it glows evenly for up to 8 hours.'
          ]
        }
      },
      ja: {
        liveTitle: 'GMTマスターII リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '100M · 70時間 · GMT',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・ローカル時針±1時間', crown3: 'リューズ3段・基準時刻',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・ローカル時針', crownS3: '3段・基準時刻',
        elapsedWord: '変更', thirdZone: '第3タイムゾーン', bezelZero: '12時合わせ・基準タイムゾーン',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて1段でぜんまいを巻くか、2・3段に引いてローカル時針・基準時刻を合わせます。',
        noWind: '反時計回りではぜんまいは巻かれません。1段で時計回りに回してください。',
        turnUnit: '回転', hourUnit: '時間',
        dayFmt: (m, d) => `${m}月${d}日`,
        demoWord: 'デモ', modeAuto: '3285 · オート', modeBadgeSet: 'リューズ・基準時刻', modeBadgeLocal: 'リューズ・ローカル時針', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        noQuickToast: 'GMTマスターIIには日付クイックセットがありません — 2段のローカル時針を±1時間ジャンプさせると日付も一緒に変わります。そのため21:00〜01:00の日付変更禁止時間帯はありません。',
        localJumpNote: (h) => `ローカル時針 ${h > 0 ? '+' : ''}${h}時間`,
        featN: {
          pepsiBezel: '24時間ベゼル・第3タイムゾーン', pepsiBezelZero: 'ベゼル12時（三角マーク）合わせ',
          pepsiCrown0: 'トライロック リューズの解除・ロック', pepsiWind: '1段・手巻き', pepsiLocal: '2段・ローカル時針 ±1時間ジャンプ',
          pepsiTime: '3段・基準時刻（24時間GMT針）', pepsiInit: '初回設定の順序', pepsiNoQuick: '日付クイックセットなし・禁止時間帯なし',
          pepsiLume: 'クロマライト ブルー夜光'
        },
        featX: {
          pepsiBezel: ['両方向・24クリック', 'ベゼルを1クリック（15°＝1時間）ずつ回し、24時間GMT針が指す目盛りで第3タイムゾーンを読みます — 反時計＋1時間（進む）・時計回り−1時間（戻る）'],
          pepsiBezelZero: ['三角＝24', '12時の三角マークがホーム（基準タイムゾーン）の位置です'],
          pepsiCrown0: ['反時計で解除・時計回りでロック', 'トライロックのねじ込み式 — 使用後はケース側へ押しながら時計回りに締めます'],
          pepsiWind: ['1段・時計回り', 'ねじを緩め、1段で時計回りにゆっくり回してぜんまいを巻きます（最低25回）'],
          pepsiLocal: ['2段・両方向±1時間', 'ローカル時針だけが1時間ずつジャンプ — 0時を越えると日付も前後に変わります。基準時刻を合わせたあと、この段で日付と現地時刻を一緒に合わせます'],
          pepsiTime: ['3段・秒針停止', '24時間赤針・分針・ローカル時針が一緒に動き、秒針が止まります'],
          pepsiInit: ['1段 → 3段 → 2段', '初めて装着する前に：手巻き → 3段で基準時刻 → 2段で日付・ローカル時針の順に合わせます'],
          pepsiNoQuick: ['日付クイックセットなし', '日付は2段のローカル時針ジャンプに連動 — 21:00〜01:00のような日付調整禁止時間帯がありません'],
          pepsiLume: ['クロマライト ブルー', 'インデックス・時分秒針・GMT針・ベゼル12時の三角が青く光ります']
        },
        caps: {
          pepsiBezel: [
            'ステップ1：24時間ベゼルは両方向に自由に回ります。リューズは0段（ロック）のまま、ベゼルを回して第3タイムゾーンを読む位置に合わせます。',
            'ステップ2：24時間ベゼルの目盛りは一周が24時間で、24クリック（1クリック15°＝1時間）です。24時間赤針（2つのタイムゾーンを表示する針）が指すベゼルの数字が携帯している基準タイムゾーンです。ベゼルを反時計回りに1クリック（1時間）回すと、12時の三角マーク基準で第3タイムゾーンが1時間進み、時計回りに1クリック回すと1時間戻ります。',
            'ステップ3：たとえばベゼルを反時計回りに1クリック（15°＝1時間）回すと、24時間針が指す数字が1つ進み、第3の都市の時刻が1時間早くなったのをそのまま読めます。時計回りに1クリック回すと1時間戻ります。ベゼルをドラッグするか、ベゼルボタンで1クリック（15°）ずつ回してみてください。'
          ],
          pepsiBezelZero: [
            'ステップ1：ベゼルを両方向に回し、12時の三角マーク（夜光インサート）を真上に戻します — これが基準タイムゾーン（ホーム）の位置です。',
            'ステップ2：24時間針は24時間で一周する赤い針です。ベゼルが12時合わせのとき、この針が指すベゼルの数字が基準タイムゾーンの時刻（0〜24時）です。'
          ],
          pepsiCrown0: [
            'ステップ1：リューズはトライロック（Triplock）3重防水のねじ込み式です。ロックを外すときは反時計回りに回して1段に引きます。水中では絶対に緩めないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 100m（330ft）防水が有効になります。洗浄前にもリューズが締まっているか確認します。'
          ],
          pepsiWind: [
            'ステップ1：リューズのねじを反時計回りに完全に緩めて1段の状態にします。ここで時計回りに回すとぜんまいが巻かれ、反時計回りでは巻かれません。止まっていた時計は最低25回転以上巻いてください。満巻きでパワーリザーブは約70時間、巻いた後はリューズを0段まで締めます。'
          ],
          pepsiLocal: [
            'ステップ1：リューズを緩めて2段（1つ目のノッチ）へ引き出します。この状態でも時計は動き続けます。時針（ローカル時針）が1時間刻みで前後にジャンプします。',
            'ステップ2：ローカル時針を進め（+1時間）または戻す（-1時間）と、日付も一緒に変わります — 0時を越えて進めると日付+1日、0時を越えて戻すと日付-1日です。日付を素早く送るクイックセットがないため、日付変更禁止時間帯（例：21:00〜01:00）はありません。',
            'ステップ3：このジャンプは旅行先のタイムゾーンを移すとき（時差±1時間）に特に便利です。合わせたら1段に戻し、時計回りに締めます。',
            'ステップ4：リューズを0段まで完全に締めます — ケース側へ軽く押しながら時計回りに最後まで回すと、100m防水が再び有効になります。'
          ],
          pepsiTime: [
            'ステップ1：リューズを3段（2つ目のノッチ）まで引き出します。秒針がその場で止まり、秒単位で正確に時刻を合わせられます。',
            'ステップ2：リューズはどちらの方向に回しても基準時刻の時・分針と24時間赤針（GMT針）が一緒に動きます。24時間針が24時（12時の三角マーク）を指し、日付が変わる瞬間が0時（午前）です。',
            'ステップ3：時刻を合わせたらリューズを1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます（0段）。'
          ],
          pepsiInit: [
            'ステップ1：巻き上げ — まず1段で手巻きでぜんまいを巻きます（時計回り、最低25回転）。',
            'ステップ2：基準時刻 — 3段に引いて24時間針・分針・ローカル時針を一緒に動かし、0時の日付変化を基準にホームの基準時刻を合わせます。',
            'ステップ3：ローカル時針・日付 — 2段に戻し、ローカル時針を±1時間ずつジャンプさせて旅行先の現地時刻と日付を一緒に合わせたら、リューズを0段まで締めます。',
            'ステップ4：仕上げ — リューズをケース側へ押しながら時計回りに最後まで（0段）締め、日付が正しいか確認します。'
          ],
          pepsiNoQuick: [
            'ステップ1：GMTマスターIIには日付を素早く送る専用のクイックセットがありません。日付は2段でローカル時針を±1時間ジャンプさせ、0時を越えると一緒に変わります。',
            'ステップ2：そのため、サブマリーナーやセイコーのような「21:00〜01:00に日付を変えないでください」という警告は必要ありません。日付を変えるときは、2段でローカル時針を安全な時間帯から回して希望の日付になるまでジャンプさせます。'
          ],
          pepsiLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、インデックスと時・分・秒針・24時間GMT針のクロマライト塗料が青く光ります。ベゼルの12時三角インサートも一緒に光り、暗い場所でも基準時刻と第3タイムゾーンが読めます。',
            'ステップ2：夜光をオフにすると元のダイヤルに戻ります。クロマライトは光を蓄えて暗所で青く光る塗料です。ロレックスによると最大8時間均一に光ります。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서 논리 정렬(v67): 0단 잠금 → 1단 감기 → 2단 로컬 시침 → 3단 기준 시각 → 고유 기능(베젤) → 주의사항 */
    const PEPSI_FEATURES = {
      sat: [
        { id: 'pepsiBezel', key: 'Bezel · 24h', steps: [
          { crown: 0, bezel: 0, lume: false, dur: 1700 },
          { crown: 0, bezel: 1, lume: false, dur: 1900 },
          { crown: 0, bezel: 3, lume: false, dur: 2100 }
        ] },
        { id: 'pepsiBezelZero', key: 'Triangle = 24', steps: [
          { crown: 0, bezel: 6, lume: false, dur: 1800 },
          { crown: 0, bezel: 0, lume: false, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'pepsiCrown0', key: 'Triplock', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'pepsiWind', key: 'Crown 1', steps: [
          { crown: 1, wind: true, dur: 2400 }
        ] },
        { id: 'pepsiLocal', key: 'Crown 2 · ±1h', steps: [
          { crown: 2, localBy: 0, dur: 1700 },
          { crown: 2, localBy: 1, dur: 2000 },
          { crown: 2, localBy: 1, dur: 2000 },
          { crown: 0, dur: 1800 }
        ] },
        { id: 'pepsiTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1600 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'pepsiInit', key: '1단 → 3단 → 2단', steps: [
          { crown: 1, wind: true, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, localBy: 1, dur: 2000 },
          { crown: 0, dur: 1800 }
        ] },
        { id: 'pepsiNoQuick', key: 'No quick-set', steps: [
          { crown: 2, localBy: 1, dur: 2200 },
          { crown: 2, localBy: -1, dur: 2200 }
        ] }
      ],
      measure: [
        { id: 'pepsiLume', key: 'Chromalight', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const PEPSI = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 305.0, MIN0 = 61.5, SEC0 = 183.5, GMT0 = 151.0;
      const st = {
        bezelClicks: 0,   // v77 MAN-01: 24클릭 = 360° (1클릭 15° = 1시간) — 클릭 + = 시계 방향
        crownPos: 0,      // 0 잠금 · 1 수동 감기 · 2 로컬 시침 점핑 · 3 기준 시각(초침 정지)
        localJump: 0,     // 로컬 시침 ±1시간 점핑 누적(시간)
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
      function L() { return PEPSI_I18N[lang] || PEPSI_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (PEPSI_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || PEPSI_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (PEPSI_I18N.ko.caps[id] && PEPSI_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(PEPSI_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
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
      /* v77 MAN-01 · M01 · L01: 클릭 + = 시계 방향. 반시계 회전(-클릭) = +1시간(증가·빠름), 시계 방향 회전(+클릭) = -1시간(감소·이름).
         부호 있는 오프셋(-12h~+12h)으로 정규화 — 반시계 1클릭(23)이 -23시간대가 아니라 +1h로 표시된다 */
      function bzShiftHours() {
        const c = mod24(st.bezelClicks);
        if (c === 0) return 0;
        return c <= 12 ? -c : 24 - c;
      }
      function thirdZoneText() {
        if (!st.bezelClicks) return T('bezelZero');
        const d = nowDate();
        const td = new Date(d.getTime() + bzShiftHours() * 3600000);
        const sh = bzShiftHours();
        return `${T('thirdZone')} ${pad2(td.getHours())}:${pad2(td.getMinutes())} · ${sh > 0 ? '+' : ''}${sh.toFixed(Math.abs(sh % 1) > 0.01 ? 1 : 0)}h`;
      }

      function cache() {
        els = {
          svg: document.querySelector('#pepsiStage .pepsi-svg'),
          bezel: q('pepsiBezelG'), h: q('pepsiHourHand'), m: q('pepsiMinHand'), s: q('pepsiSecHand'), g: q('pepsiGmtHand'),
          date: q('pepsiDate'),
          adjBezel: q('pepsiAdjBezel'), adjDate: q('pepsiAdjDate'), adjCrown: q('pepsiAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText'),
          hotBezel: q('pepsiHotBezel'), hotCrown: q('pepsiHotCrown'), glowBezel: q('pepsiGlowBezel'), glowCrown: q('pepsiGlowCrown')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hb = q('pepsiHotBezel'), hc = q('pepsiHotCrown');
        const gb = q('pepsiGlowBezel'), gc = q('pepsiGlowCrown');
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
        for (const k in PEPSI_FEATURES) { if (PEPSI_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('pepsi')) { runAdjustHotspot('bezel', long); return; }
        startFromHot(long ? 'pepsiBezelZero' : 'pepsiBezel');
      }
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('pepsi')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'pepsiTime' : 'pepsiLocal');
      }
      function initHotspotBind() {
        const hb = q('pepsiHotBezel'), hc = q('pepsiHotCrown');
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
        const sAng = Math.floor(ssRaw * 8) * 0.75;   /* 4 Hz(28,800 vph) 8스텝/초 */
        const gAng = ((d.getHours() + d.getMinutes() / 60 + ssRaw / 3600) * 15) % 360;
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - HOUR0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - MIN0).toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${(sAng - SEC0).toFixed(2)} ${CX} ${CY})`);
        if (els.g) els.g.setAttribute('transform', `rotate(${(gAng - GMT0).toFixed(2)} ${CX} ${CY})`);
        if (els.bezel) els.bezel.setAttribute('transform', `rotate(${st.bezelClicks * 15} ${CX} ${CY})`);
        if (els.date) {
          const txt = String(loc.date.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;
            els.date.setAttribute('textLength', txt.length > 1 ? '66' : '36');
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'pepsi') return;
        const d = nowDate();
        const loc = localClock(d);
        if (els.digHM) els.digHM.textContent = `${pad2(loc.hh)}:${pad2(loc.mm)}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeLocal') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : (st.crownPos === 2 && st.localJump ? ` · ${st.localJump > 0 ? '+' : ''}${st.localJump}${T('hourUnit')}` : ''));
        document.querySelectorAll('#pepsiCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('pepsiCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(loc.date);
        if (els.adjBezel) els.adjBezel.textContent = thirdZoneText();
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      function loop() {
        if (!st.active) return;
        const d = new Date();
        const beat = Math.floor((d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000) * 8);
        if (beat !== lastBeat) {
          lastBeat = beat;
          paint();
          if (d.getSeconds() !== loop._sec) { loop._sec = d.getSeconds(); renderAdjust(); }
        }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastBeat = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── v77 MAN-01: 양방향 24클릭(1클릭 15° = 1시간 · 24클릭 = 360°) ── */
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
        const bez = q('pepsiBezelG');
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

      /* ── 용두: 0 잠금 · 1 수동 감기 · 2 로컬 시침 ±1h 점핑(날짜 연동 · 퀵셋 없음) · 3 기준 시각 ── */
      function setCrown(pos, silent) {
        const next = ((pos % 4) + 4) % 4;
        if (next !== st.crownPos) wbConfirmCancelPending();
        if (next === 3 && st.crownPos !== 3) st.hackBaseMs = Date.now() + st.timeAddMin * 60000;
        if (st.crownPos === 3 && next !== 3 && st.hackBaseMs != null) { st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; st.hackBaseMs = null; }
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } }
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown(st.crownPos + 1); }
      function crownPick(pos) {
        if (!st.active) return;
        const n = ((pos % 4) + 4) % 4;
        if (n === st.crownPos) return;
        setCrown(n);
      }
      function crownBy(dir) {
        if (!st.active) return;
        if (st.crownPos === 0) { toast(T('crown0Locked')); return; }
        if (st.crownPos === 1) {
          if (dir > 0) { st.windTurns += 1; } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          /* 2단: 로컬 시침 ±1시간 점핑 — 양방향, 자정을 넘으면 날짜 연동. 날짜 퀵셋이 없으므로 금지 시간대 경고 없음 */
          if (dir > 0) st.localJump += 1; else st.localJump -= 1;
        } else {
          if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.localJump = 0; st.timeAddMin = 0; st.crownPos = 0; st.bezelClicks = 0; st.windTurns = 0; st.hackBaseMs = null;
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
        const list = PEPSI_FEATURES[activeCat] || [];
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
        if (typeof stp.bezel === 'number') st.bezelClicks = mod24(stp.bezel);
        if (stp.localBy) st.localJump += stp.localBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (stp.wind) st.windTurns += 1;
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('pepsiStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        let hot = null;
        if (typeof stp.bezel === 'number') hot = 'bezel';
        else if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.bezel !== undefined || stp.localBy || stp.timeBy || stp.wind) clickFeedback();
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
        st.bezelClicks = 0; st.crownPos = 0; st.localJump = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('pepsiStage'); if (se) se.classList.remove('winding'); }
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
        st.bezelClicks = 0; st.crownPos = 0; st.localJump = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        initBezelDrag();
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('pepsiStage'); if (se) se.classList.remove('winding'); }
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

    /* v75: 펩시 전용 직접 조작 버튼 라우터 */
    function pepsiCall(fn, arg) {
      if (PEPSI && typeof PEPSI[fn] === 'function') PEPSI[fn](arg);
    }

    /* v75: 펩시 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastPepsi: '지금 착용 중인 롤렉스 GMT-Master II 126710BLRO 펩시입니다',
      msHintPepsi: '베젤 · 용두 0~3단',
      pepsiCatBezel: '베젤·GMT', pepsiCatSet: '용두·로컬·시각', pepsiCatLume: '야광',
      ariaHotBezelPepsi: '베젤 (2시 방향): 짧게=시계 방향 1클릭(15°·1시간 이름), 길게=반시계 방향 1클릭(1시간 빠름)',
      ariaHotCrownPepsi: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 회전',
      pepsiBezelCCW: '베젤 반시계', pepsiBezelCW: '베젤 시계',
      pepsiAdjBezel: '세 번째 시간대', pepsiAdjWaterV: '100m · 트리플록',
      pepsiAdjNote: '베젤은 양방향 24시간 눈금입니다(1클릭 = 15° = 1시간 · 24클릭 = 한 바퀴). 반시계 방향으로 돌리면 12시 삼각형 기준 세 번째 시간대가 1시간씩 빨라지고, 시계 방향으로 돌리면 1시간씩 이르러집니다. 용두는 위 0~3단 버튼으로 단수를 고르고, 1단 수동 감기 · 2단 로컬 시침 ±1시간(양방향 · 날짜 연동) · 3단 기준 시각(초침 정지)에서 회전 버튼으로 조작합니다. 날짜 퀵셋이 없어 금지 시간대가 없습니다.',
      pepsiWarnTitle: '용두를 0단까지 꼭 잠그세요 (100m · 트리플록)',
      pepsiWarnBody: '100m(330ft) 방수는 트리플록 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 풀지 마세요. 바닷물에 닿은 뒤에는 민물로 헹궈 소금·모래를 씻어내고, 청소 전에는 용두가 잠겨 있는지 먼저 확인합니다. 세라크롬 베젤은 충격에 약하니 단단한 곳에 부딪히지 않게 하세요.',
      pepsiChk1T: '용두 잠금 확인 (트리플록)', pepsiChk1D: '세척·입수 전에 용두가 0단으로 잠겨 있는지 확인',
      pepsiChk2T: '베젤 세척 (민물 · 부드러운 솔)', pepsiChk2D: '세라크롬 베젤 홈의 소금·먼지 제거 후 부드러운 솔로 씻기',
      pepsiChk3T: '바닷물 헹굼 (민물)', pepsiChk3D: '바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거, 주빌리 브레이슬릿도 함께',
      pepsiChk4T: '자가 점검 (권장 6개월)', pepsiChk4D: '방수·용두 잠금·브레이슬릿 세척 상태 스스로 확인',
      pepsiChk5T: '제조사 정기 오버홀 (약 10년)', pepsiChk5D: '롤렉스 FAQ 안내: 모델·사용량에 따라 약 10년 — 공식 리테일러·서비스센터 점검',
      pepsiSpecTitle: 'GMT-Master II 126710BLRO (Cal. 3285) 스펙',
      pepsiSpecMoveV: 'Cal. 3285 오토매틱 (양방향 퍼페추얼 로터) · 약 70시간',
      pepsiSpecAccV: '슈퍼레이티브 크로노미터 −2/+2초/일 (케이싱 후)',
      pepsiSpecMatV: '오이스터스틸 40mm / 사파이어 + 사이클롭스 렌즈',
      pepsiSpecWRL: '방수 / 야광', pepsiSpecWRV: '100m(330ft) / 크로마라이트 (푸른빛)',
      pepsiSpecBezelL: '베젤 · 용두',
      pepsiSpecBezelV: '양방향 24시간 세라크롬 베젤(레드·블루) · 24시간 바늘 · 트리플록 스크류다운 용두',
      pepsiSpecBraceL: '브레이슬릿',
      pepsiSpecBraceV: '주빌리 5열 솔리드 링크 · 오이스터록 안전 클래스프 + 이지링크(약 5mm)'
    });
    Object.assign(I18N.en, {
      toastPepsi: 'Rolex GMT-Master II 126710BLRO “Pepsi” is the watch on your wrist now',
      msHintPepsi: 'Bezel · crown 0–3',
      pepsiCatBezel: 'Bezel · GMT', pepsiCatSet: 'Crown · Local · Time', pepsiCatLume: 'Lume',
      ariaHotBezelPepsi: 'Bezel (2 o’clock side): short = 1 click clockwise (15°, −1 hour), long = 1 click counter-clockwise (+1 hour)',
      ariaHotCrownPepsi: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      pepsiBezelCCW: 'Bezel CCW', pepsiBezelCW: 'Bezel CW',
      pepsiAdjBezel: 'Third time zone', pepsiAdjWaterV: '100 m · Triplock',
      pepsiAdjNote: 'The bezel is a bidirectional 24-hour scale (1 click = 15° = 1 hour · 24 clicks = one turn). Turning it counter-clockwise makes the third time zone (read from the 12 o’clock triangle) one hour ahead per click; turning it clockwise makes it one hour earlier. Pick a crown position with the 0–3 buttons above: position 1 manual winding · position 2 local hour ±1 h both ways (date linked) · position 3 reference time (stop-seconds). There is no quick-set date, so there is no forbidden date-change window.',
      pepsiWarnTitle: 'Always screw the crown fully to position 0 (100 m · Triplock)',
      pepsiWarnBody: '100 m (330 ft) water resistance is guaranteed only with the Triplock crown fully screwed down at position 0. Never unscrew the crown while wet or underwater. After contact with sea water, rinse with fresh water to remove salt and sand, and check the crown is screwed down before cleaning. The Cerachrom bezel is brittle — avoid hard knocks.',
      pepsiChk1T: 'Crown lock check (Triplock)', pepsiChk1D: 'Before cleaning or entering water, check the crown is screwed down to position 0',
      pepsiChk2T: 'Bezel cleaning (fresh water · soft brush)', pepsiChk2D: 'Clear salt and dust from the Cerachrom bezel grooves and clean with a soft brush',
      pepsiChk3T: 'Rinse after sea water (fresh water)', pepsiChk3D: 'After sea water, rinse with fresh water to remove salt and sand — Jubilee bracelet too',
      pepsiChk4T: 'Self-check (every 6 months recommended)', pepsiChk4D: 'Check water resistance, crown seal and bracelet condition yourself',
      pepsiChk5T: 'Manufacturer overhaul (about 10 years)', pepsiChk5D: 'Rolex FAQ: about every 10 years depending on model and use — Official Rolex Retailer / Service Centre',
      pepsiSpecTitle: 'GMT-Master II 126710BLRO (Cal. 3285) specs',
      pepsiSpecMoveV: 'Cal. 3285 automatic (bidirectional Perpetual rotor) · approx. 70 h',
      pepsiSpecAccV: 'Superlative Chronometer −2/+2 s/day (after casing)',
      pepsiSpecMatV: 'Oystersteel 40 mm / sapphire with Cyclops lens',
      pepsiSpecWRL: 'Water resistance / Lume', pepsiSpecWRV: '100 m (330 ft) / Chromalight (blue glow)',
      pepsiSpecBezelL: 'Bezel · Crown',
      pepsiSpecBezelV: 'Bidirectional 24-hour Cerachrom bezel (red and blue) · 24-hour hand · Triplock screw-down crown',
      pepsiSpecBraceL: 'Bracelet',
      pepsiSpecBraceV: 'Jubilee five-piece solid links · Oysterlock safety clasp + Easylink (approx. 5 mm)'
    });
    Object.assign(I18N.ja, {
      toastPepsi: '現在着用中のロレックス GMTマスターII 126710BLRO「ペプシ」です',
      msHintPepsi: 'ベゼル・リューズ 0〜3段',
      pepsiCatBezel: 'ベゼル・GMT', pepsiCatSet: 'リューズ・ローカル・時刻', pepsiCatLume: '夜光',
      ariaHotBezelPepsi: 'ベゼル（2時側）：短押し＝時計回り1クリック（15°・1時間戻る）、長押し＝反時計回り1クリック（1時間進む）',
      ariaHotCrownPepsi: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      pepsiBezelCCW: 'ベゼル反時計', pepsiBezelCW: 'ベゼル時計回り',
      pepsiAdjBezel: '第3タイムゾーン', pepsiAdjWaterV: '100m・トライロック',
      pepsiAdjNote: 'ベゼルは両方向の24時間目盛りです（1クリック＝15°＝1時間・24クリックで一周）。反時計回りに回すと、12時の三角マーク基準で第3タイムゾーンが1時間ずつ進み、時計回りに回すと1時間ずつ戻ります。リューズは上の0〜3段ボタンで段を選び、1段手巻き・2段ローカル時針±1時間（両方向・日付連動）・3段基準時刻（秒針停止）で回転ボタンを使って操作します。日付クイックセットがないため、禁止時間帯はありません。',
      pepsiWarnTitle: 'リューズを0段まで必ず締めてください（100m・トライロック）',
      pepsiWarnBody: '100m（330ft）防水はトライロック リューズが0段に完全にねじ込まれているときだけ保証されます。濡れた状態や水中でリューズを緩めないでください。海水に触れた後は真水ですすいで塩・砂を洗い流し、洗浄前にはリューズが締まっているか確認します。セラクロム ベゼルは衝撃に弱いので硬いものにぶつけないでください。',
      pepsiChk1T: 'リューズのロック確認（トライロック）', pepsiChk1D: '洗浄・入水の前にリューズが0段にねじ込まれているか確認',
      pepsiChk2T: 'ベゼル洗浄（真水・柔らかいブラシ）', pepsiChk2D: 'セラクロム ベゼルの溝の塩・埃を取り、柔らかいブラシで洗う',
      pepsiChk3T: '海水後のすすぎ（真水）', pepsiChk3D: '海水に触れた後は真水ですすいで塩・砂を除去 — ジュビリーブレスも一緒に',
      pepsiChk4T: '自己点検（6か月ごと推奨）', pepsiChk4D: '防水・リューズのロック・ブレスレットの清潔さを自分で確認',
      pepsiChk5T: 'メーカー定期オーバーホール（約10年）', pepsiChk5D: 'ロレックスFAQ：モデル・使用状況により約10年 — 正規販売店・サービスセンターで点検',
      pepsiSpecTitle: 'GMTマスターII 126710BLRO（Cal. 3285）仕様',
      pepsiSpecMoveV: 'Cal. 3285 自動巻き（両方向パーペチュアルローター）・約70時間',
      pepsiSpecAccV: 'スーパーレイティブ クロノメーター −2/+2秒/日（ケーシング後）',
      pepsiSpecMatV: 'オイスタースチール 40mm／サファイア＋サイクロップスレンズ',
      pepsiSpecWRL: '防水・夜光', pepsiSpecWRV: '100m（330ft）／クロマライト（青い光）',
      pepsiSpecBezelL: 'ベゼル・リューズ',
      pepsiSpecBezelV: '両方向24時間セラクロム ベゼル（赤・青）・24時間針・トライロックねじ込み式リューズ',
      pepsiSpecBraceL: 'ブレスレット',
      pepsiSpecBraceV: 'ジュビリー5列ソリッドリンク・オイスターロック安全クラスプ＋イージーリンク（約5mm）'
    });
