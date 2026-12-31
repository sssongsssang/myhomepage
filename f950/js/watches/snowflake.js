// Watch Box v75 — watches/snowflake.js: Grand Seiko "Snowflake" SBGA211 (Spring Drive Cal. 9R65) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v75 — 9번 · 그랜드 세이코 "눈송이(Snowflake)" SBGA211 — PRO
       · 공식 스펙(Cal. 9R65): 41.0×49.0×12.5mm · 고강도 티타늄 100g · 10 bar(100m) · 약 72시간 · 월 ±15초(±1초/일)
         4,800 A/m 항자성 · 블루 템퍼드 스틸 초침 · Spring Drive 글라이드 초침 · 7~8시 파워리저브 인디케이터
       · 공식 용두 4단: 0 스크류다운 잠금 · 1 수동 와인딩 · 2 날짜 퀵셋(반시계 · 21:00~01:00 금지 경고) · 3 초침 정지+시각
       · 야광 없음(드레스 다이얼) — 거짓 야광 금지
       ══════════════════════════════════════════════════════════ */
    const SNOW_I18N = {
      ko: {
        liveTitle: '스노우플레이크 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '10 BAR · 72시간 · 스프링 드라이브',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 날짜 조정', crown3: '용두 3단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 날짜 조정', crownS3: '3단 · 시각 조정',
        dateDanger: '지금은 밤 9시~새벽 1시(21:00~01:00) 사이입니다 — 이 시간에 날짜를 바꾸면 날짜가 넘어가지 않을 수 있어요. 3단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 2단에서 날짜를 맞추세요.',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 나사를 풀어 1단에서 태엽을 감거나, 2·3단으로 뽑아 날짜·시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 돌리세요.',
        noDateCW: '날짜는 2단에서 반시계 방향으로 돌릴 때 바뀝니다. 시계 방향은 효과가 없습니다.',
        turnUnit: '바퀴', hourUnit: '시간', powerWord: '파워리저브', powerTag: '예시',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        noLume: '야광 없음 — 눈송이는 드레스 다이얼입니다. 인덱스·바늘에 축광 도료가 없어 야광이 빛나지 않습니다.',
        hackNote: '3단에서는 초침이 멈춥니다 — 30분 이상 멈춰 두지 말고 시각을 맞춘 뒤 바로 되돌리세요.',
        demoWord: '시연', modeAuto: '9R65 · 스프링 드라이브', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        featN: {
          snowPower: '파워리저브 인디케이터 읽기', snowGlide: '스프링 드라이브 글라이드 초침',
          snowCrown0: '스크류다운 용두 풀기·잠금', snowWind: '1단 · 수동 태엽 감기', snowDate: '2단 · 날짜 퀵셋',
          snowTime: '3단 · 초침 정지 + 시각 맞추기', snowInit: '처음 맞추는 순서', snowLume: '야광 없음(드레스 다이얼)', snowDial: '스노우플레이크 다이얼'
        },
        featX: {
          snowPower: ['7~8시 부채꼴 눈금', '태엽에 남은 양을 0~72시간 눈금으로 보여줍니다 — 1단에서 감으면 바늘이 위(0시간)에서 왼쪽 아래 검은 표시(72시간)로 내려갑니다'],
          snowGlide: ['매끈한 연속 이동', '기계식의 똑딱거림 없이 초침이 미끄러지듯 연속으로 흐릅니다(Spring Drive)'],
          snowCrown0: ['반시계 풀기 · 시계 방향 잠금', '스크류다운 — 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다 (10 bar)'],
          snowWind: ['1단 · 시계 방향', '정지 상태에서는 5바퀴(≈10시간) 감은 뒤 초침이 움직이기 시작한 다음 약 30초를 기다렸다가 용두를 당겨 시각을 맞춥니다 — 최대 72시간, 반시계는 감기지 않습니다'],
          snowDate: ['2단 · 반시계', '반시계로 돌려 날짜를 맞춥니다 (밤 9시~새벽 1시 21:00~01:00 금지)'],
          snowTime: ['3단 · 초침 정지', '3단에서 초침이 멈춥니다 — 반시계로 돌리면 시·분침이 앞으로 갑니다 (30분 이상 정지 금지)'],
          snowInit: ['1단 → 3단 → 2단', '처음 착용 전: 수동 감기 → 3단 시각(자정 기준) → 2단 날짜 순서로 맞춥니다'],
          snowLume: ['야광 없음', '드레스 다이얼 — 축광 도료가 없어 녹색 야광이 빛나지 않습니다'],
          snowDial: ['눈과 바람의 결', '특수 은도금 설원 패턴 다이얼 · 블루 템퍼드 스틸 초침']
        },
        caps: {
          snowPower: [
            '1단계: 7~8시 방향의 부채꼴 눈금이 파워리저브(태엽에 남은 양)입니다. 바늘은 태엽이 감길수록 맨 위(0시간, 방전)에서 왼쪽 아래(약 72시간, 만충 · 검은 표시)로 내려갑니다 — 눈금 막대는 아래(만충)로 갈수록 길어집니다.',
            '2단계: 완전히 감으면 약 72시간(3일) 갑니다. 1단에서 시계 방향으로 5바퀴 감을 때마다 약 10시간씩 내려가며, 왼쪽 아래 검은 표시(최대 72시간)를 넘지 않습니다.'
          ],
          snowGlide: [
            '1단계: 스프링 드라이브만의 글라이드 모션 — 초침이 똑딱거리지 않고 눈송이 위를 미끄러지듯 끊임없이 흐릅니다. 초침은 블루 템퍼드 스틸(열처리한 푸른 강철)입니다.'
          ],
          snowCrown0: [
            '1단계: 용두는 스크류다운(나사 잠금) 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 1단으로 당깁니다. 젖은 손이나 물속에서는 조작하지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 10 bar(100m) 방수가 유효한 상태입니다.'
          ],
          snowWind: [
            '1단계: 용두를 풀어 1단 상태에서 시계 방향으로 천천히 돌려 태엽을 감습니다. 5바퀴 감으면 약 10시간 분량이고, 최대 약 72시간까지 감깁니다. 반시계 방향으로는 감기지 않습니다. 정지해 있던 시계는 감다가 초침이 움직이기 시작하면 그때부터 약 30초를 기다린 뒤 용두를 당겨 시각을 맞추세요(공식 9R65 안내). 파워리저브 바늘이 내려가는 것을 확인하세요.'
          ],
          snowDate: [
            '1단계: 용두를 풀어 2단(첫 번째 홈)으로 뽑습니다. 밤 9시(21:00)~새벽 1시(01:00) 사이에는 날짜를 바꾸지 마세요 — 날짜가 바뀌지 않는 고장의 원인이 됩니다.',
            '2단계: 용두를 반시계 방향으로 돌려 날짜를 맞춥니다. 시계 방향으로는 날짜가 바뀌지 않습니다.',
            '3단계: 날짜를 맞춘 뒤 용두를 1단으로 밀어 넣고 시계 방향으로 잠급니다(0단).'
          ],
          snowTime: [
            '1단계: 용두를 3단(두 번째 홈)까지 뽑으면 초침이 그 자리에서 멈춥니다(초침 정지). 30분 이상 멈춰 두지 말고 바로 맞춘 뒤 되돌리세요.',
            '2단계: 용두를 반시계 방향으로 돌리면 시·분침이 앞으로 나아갑니다. 시침이 12시일 때 날짜가 바뀌는 순간이 자정(오전 0시)입니다 — 오전·오후를 헷갈리지 않게 이 기준으로 맞춥니다.',
            '3단계: 시각을 맞춘 뒤 용두를 1단으로 돌려 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단). 초침이 즉시 매끈하게 흐르기 시작합니다.'
          ],
          snowInit: [
            '1단계: 감기 — 1단에서 시계 방향으로 수동으로 태엽을 감습니다(5바퀴 ≈ 10시간, 최대 72시간). 멈춰 있던 시계는 초침이 움직이기 시작한 다음 약 30초를 기다린 뒤 용두를 당겨 시각을 맞춥니다.',
            '2단계: 시각 — 3단으로 뽑아 초침을 멈추고, 날짜가 바뀌는 순간을 자정으로 삼아 시각을 맞춥니다.',
            '3단계: 날짜 — 2단으로 돌려 반시계 방향으로 날짜를 맞추고(21:00~01:00 금지), 용두를 0단까지 잠급니다.',
            '4단계: 마무리 — 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지(0단) 잠그고, 초침이 매끈하게 흐르는지 확인합니다.'
          ],
          snowLume: [
            '1단계: 눈송이(SBGA211)는 드레스/헤리티지 모델로, 인덱스와 바늘에 축광 도료가 없습니다. 그래서 야광을 켜도 녹색으로 빛나지 않습니다 — 거짓 발광을 넣지 않는 것이 정확한 표현입니다.',
            '2단계: 어두운 곳에서는 다이얼의 은도금 질감과 인덱스의 반사광만 보입니다. 야광이 필요한 다이버·스포츠 모델과 달리 정장 차림에 어울리는 마감입니다.'
          ],
          snowDial: [
            '1단계: 다이얼은 단순한 흰색이 아니라 특수 은도금 가공으로 신슈 호타카 산맥의 바람에 쓸린 눈 표면의 결을 옮긴 "스노우플레이크" 패턴입니다.',
            '2단계: 초침은 열처리한 블루 템퍼드 스틸 — 푸른빛이 도는 가는 초침이 설원 위를 글라이드 모션으로 흐릅니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Snowflake running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '10 BAR · 72H · SPRING DRIVE',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Date setting', crown3: 'Crown 3 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Manual winding', crownS2: '2 · Date setting', crownS3: '3 · Time setting',
        dateDanger: 'It is between 9 p.m. and 1 a.m. (21:00–01:00) — setting the date now may stop the date from changing on the next day. Move the time to a safe hour at position 3 first, then set the date at position 2.',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 1, or pull to positions 2 and 3 to set the date and time.',
        noWind: 'Turning counter-clockwise does not wind the watch. At position 1 turn it clockwise.',
        noDateCW: 'The date changes only when turned counter-clockwise at position 2. Turning clockwise has no effect.',
        turnUnit: ' turns', hourUnit: ' h', powerWord: 'Power reserve', powerTag: 'Example',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        noLume: 'No lume — the Snowflake is a dress dial. The indices and hands have no luminous coating, so nothing glows in the dark.',
        hackNote: 'The seconds hand stops at position 3 — do not leave it stopped for 30 minutes or more; set the time and push the crown back right away.',
        demoWord: 'Demo', modeAuto: '9R65 · SPRING DRIVE', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        featN: {
          snowPower: 'Reading the power-reserve indicator', snowGlide: 'Spring Drive glide-motion seconds',
          snowCrown0: 'Screw-down crown: unscrew & lock', snowWind: 'Position 1 · Manual winding', snowDate: 'Position 2 · Quick-set date',
          snowTime: 'Position 3 · Stop-seconds + time setting', snowInit: 'Initial setting order', snowLume: 'No lume (dress dial)', snowDial: 'Snowflake dial'
        },
        featX: {
          snowPower: ['7–8 o’clock sector', 'Shows how much mainspring power remains on a 0–72 hour scale — winding at position 1 moves the hand down from the top (0 h) to the lower-left black mark (72 h)'],
          snowGlide: ['Smooth continuous sweep', 'The seconds hand glides continuously with none of the mechanical tick (Spring Drive)'],
          snowCrown0: ['CCW to unscrew · CW to screw down', 'Screw-down — after use press toward the case and screw down clockwise (10 bar)'],
          snowWind: ['Position 1 · clockwise', 'From stopped, wind 5 turns (≈10 h); once the seconds hand starts moving, wait about 30 seconds before pulling the crown to set the time — up to 72 hours, counter-clockwise does not wind'],
          snowDate: ['Position 2 · counter-clockwise', 'Turn counter-clockwise to set the date (never 21:00–01:00)'],
          snowTime: ['Position 3 · stop-seconds', 'The seconds hand stops at position 3 — turn counter-clockwise to advance the hands (do not leave stopped over 30 min)'],
          snowInit: ['Pos 1 → Pos 3 → Pos 2', 'Before first wear: wind → set the time at position 3 (midnight reference) → set the date at position 2'],
          snowLume: ['No lume', 'Dress dial — there is no luminous paint, so no green glow appears'],
          snowDial: ['Snow and wind texture', 'Silver-plated snowfield dial · blue tempered steel seconds hand']
        },
        caps: {
          snowPower: [
            'Step 1: The fan-shaped scale at 7–8 o’clock is the power-reserve indicator. As the mainspring is wound, the hand moves down from the top (0 hours, unwound) to the lower left (about 72 hours, fully wound · black mark) — the tick bars get longer toward full at the bottom.',
            'Step 2: Fully wound it runs about 72 hours (3 days). At position 1 each 5 clockwise turns add about 10 hours — the hand steps down toward the lower-left black mark, up to the 72-hour maximum.'
          ],
          snowGlide: [
            'Step 1: Spring Drive’s glide motion — the seconds hand does not tick but flows continuously over the snowflake dial. The seconds hand is heat-blued tempered steel.'
          ],
          snowCrown0: [
            'Step 1: The crown is the screw-down type. To unlock, turn it counter-clockwise and pull it out to position 1. Never operate it with wet hands or underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 10 bar (100 m) water resistance is now active.'
          ],
          snowWind: [
            'Step 1: With the crown at position 1, turn it slowly clockwise to wind the mainspring. 5 turns add about 10 hours; fully wound it holds about 72 hours. Turning counter-clockwise does not wind it. On a stopped watch, once the seconds hand starts moving, wait about 30 seconds before pulling the crown to set the time (Grand Seiko 9R65 guidance). Watch the power-reserve hand move down.'
          ],
          snowDate: [
            'Step 1: Unscrew the crown and pull it out to position 2 (first notch). Do not change the date between 9:00 p.m. and 1:00 a.m. (21:00–01:00) — the date may fail to change.',
            'Step 2: Turn the crown counter-clockwise to set the date. Turning clockwise does not change the date.',
            'Step 3: Push the crown back to position 1 and screw it down clockwise (position 0).'
          ],
          snowTime: [
            'Step 1: Pull the crown out to position 3 (second notch) and the seconds hand stops on the spot. Do not leave it stopped for 30 minutes or more — set the time and push it back right away.',
            'Step 2: Turn the crown counter-clockwise to advance the hour and minute hands. When the hour hand passes 12 o’clock and the date changes, that moment is midnight (a.m.).',
            'Step 3: Push the crown back to position 1, apply gentle pressure toward the case and screw it down clockwise (position 0). The seconds hand starts gliding immediately.'
          ],
          snowInit: [
            'Step 1: Wind — at position 1 turn clockwise by hand (5 turns ≈ 10 hours, up to 72 hours). On a stopped watch, wait about 30 seconds after the seconds hand starts moving, then pull the crown to set the time.',
            'Step 2: Time — pull to position 3, stop the seconds hand and set the time using the midnight date change.',
            'Step 3: Date — push to position 2, turn counter-clockwise to set the date (never 21:00–01:00), then screw the crown down to position 0.',
            'Step 4: Finish — press the crown toward the case and screw it clockwise fully to position 0, and check the seconds hand starts gliding smoothly.'
          ],
          snowLume: [
            'Step 1: The Snowflake (SBGA211) is a dress/heritage model: its indices and hands carry no luminous coating. Turning Lume on therefore does not make anything glow green — showing none is the accurate depiction.',
            'Step 2: In low light you see only the silver-plated dial texture and reflections on the indices. Unlike diver or sports models it is finished for formal wear.'
          ],
          snowDial: [
            'Step 1: The dial is not plain white — a special silver-plating process reproduces the wind-swept snow surface of the Hotaka mountains in Shinshu: the “Snowflake” pattern.',
            'Step 2: The seconds hand is heat-blued tempered steel — a thin blue hand gliding over the snowfield.'
          ]
        }
      },
      ja: {
        liveTitle: 'スノーフレーク リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '10 BAR · 72時間 · スプリングドライブ',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・日付調整', crown3: 'リューズ3段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・日付調整', crownS3: '3段・時刻調整',
        dateDanger: '今は午後9時〜午前1時（21:00〜01:00）の間です — この時間に日付を変えると、翌日に日付が変わらないことがあります。3段で時刻を安全な時間帯に移してから、2段で日付を合わせてください。',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて1段でぜんまいを巻くか、2・3段に引いて日付・時刻を合わせます。',
        noWind: '反時計回りではぜんまいは巻かれません。1段で時計回りに回してください。',
        noDateCW: '日付は2段で反時計回りに回したときだけ変わります。時計回りは効果がありません。',
        turnUnit: '回転', hourUnit: '時間', powerWord: 'パワーリザーブ', powerTag: '例',
        monthFmt: (m, d) => `${m}月${d}日`,
        noLume: '夜光なし — スノーフレークはドレスダイヤルです。インデックスと針に蓄光塗料がないため、暗所で光りません。',
        hackNote: '3段では秒針が止まります — 30分以上止めたままにせず、時刻を合わせたらすぐ戻してください。',
        demoWord: 'デモ', modeAuto: '9R65 · スプリングドライブ', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        featN: {
          snowPower: 'パワーリザーブ表示の読み方', snowGlide: 'スプリングドライブの滑らかな秒針',
          snowCrown0: 'スクリューダウン リューズの解除・ロック', snowWind: '1段・手巻き', snowDate: '2段・日付クイックセット',
          snowTime: '3段・秒針停止＋時刻合わせ', snowInit: '初回設定の順序', snowLume: '夜光なし（ドレスダイヤル）', snowDial: 'スノーフレーク文字盤'
        },
        featX: {
          snowPower: ['7〜8時 扇形目盛り', 'ぜんまいの残量を0〜72時間の目盛りで表示 — 1段で巻くと針は上（0時間）から左下の黒い印（72時間）へ下がります'],
          snowGlide: ['滑らかな連続運針', '機械式のカチカチ音のない、滑るように連続する秒針（スプリングドライブ）'],
          snowCrown0: ['反時計で解除・時計回りでロック', 'スクリューダウン — 使用後はケース側へ押しながら時計回りに締めます（10 bar）'],
          snowWind: ['1段・時計回り', '停止中は5回転（約10時間）巻き、秒針が動き始めてから約30秒待ってからリューズを引いて時刻を合わせます — 最大72時間、反時計回りでは巻けません'],
          snowDate: ['2段・反時計回り', '反時計回りに回して日付を合わせます（21:00〜01:00は禁止）'],
          snowTime: ['3段・秒針停止', '3段で秒針が止まります — 反時計回りで時・分針が進みます（30分以上の停止は禁止）'],
          snowInit: ['1段 → 3段 → 2段', '初めて装着する前に：手巻き → 3段で時刻（0時基準）→ 2段で日付の順に合わせます'],
          snowLume: ['夜光なし', 'ドレスダイヤル — 蓄光塗料がないため緑の夜光は光りません'],
          snowDial: ['雪と風のきらめき', '特殊銀メッキの雪原パターン文字盤・ブルースチール秒針']
        },
        caps: {
          snowPower: [
            'ステップ1：7〜8時方向の扇形の目盛りがパワーリザーブ（ぜんまいの残量）です。ぜんまいが巻かれるほど、針は一番上（0時間・巻き上げなし）から左下（約72時間・満巻き・黒い印）へ下がります — 目盛りの棒は下（満巻き）に近いほど長くなります。',
            'ステップ2：満巻きで約72時間（3日）動きます。1段で時計回りに5回転巻くごとに約10時間分ずつ針が下がり、左下の黒い印（最大72時間）を超えません。'
          ],
          snowGlide: [
            'ステップ1：スプリングドライブだけの滑らかな運針 — 秒針はカチカチと刻まず、雪の文字盤の上を滑るように絶えず流れ続けます。秒針は焼き入れしたブルースチールです。'
          ],
          snowCrown0: [
            'ステップ1：リューズはスクリューダウン（ねじ込み）式です。ロックを外すときは反時計回りに回して1段に引きます。濡れた手や水中では操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 10 bar（100m）防水が有効になります。'
          ],
          snowWind: [
            'ステップ1：リューズを緩めて1段のまま時計回りにゆっくり回し、ぜんまいを巻きます。5回転で約10時間分、最大約72時間まで巻けます。反時計回りでは巻けません。止まっていた時計は、秒針が動き始めてから約30秒待ってからリューズを引いて時刻を合わせてください（9R65公式案内）。パワーリザーブの針が下がるのを確認してください。'
          ],
          snowDate: [
            'ステップ1：リューズを緩めて2段（1つ目のノッチ）へ引き出します。午後9時（21:00）〜午前1時（01:00）の間は日付を変えないでください — 日付が変わらない故障の原因になります。',
            'ステップ2：リューズを反時計回りに回して日付を合わせます。時計回りでは日付は変わりません。',
            'ステップ3：日付を合わせたらリューズを1段に戻し、時計回りに締めます（0段）。'
          ],
          snowTime: [
            'ステップ1：リューズを3段（2つ目のノッチ）まで引き出すと、秒針がその場で止まります（秒針停止）。30分以上止めたままにせず、合わせたらすぐ戻してください。',
            'ステップ2：リューズを反時計回りに回すと時・分針が進みます。時針が12時を指すときに日付が変われば、その瞬間が0時（午前）です — 午前・午後の迷いを避けるため、この基準で合わせます。',
            'ステップ3：時刻を合わせたらリューズを1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます（0段）。秒針がすぐに滑らかに流れ始めます。'
          ],
          snowInit: [
            'ステップ1：巻き上げ — 1段で時計回りに手巻きでぜんまいを巻きます（5回転で約10時間、最大72時間）。止まっていた時計は秒針が動き始めてから約30秒待ってから、リューズを引いて時刻を合わせます。',
            'ステップ2：時刻 — 3段に引いて秒針を止め、日付が変わる瞬間を0時として時刻を合わせます。',
            'ステップ3：日付 — 2段に戻し、反時計回りに日付を合わせ（21:00〜01:00は禁止）、リューズを0段まで締めます。',
            'ステップ4：仕上げ — リューズをケース側へ押しながら時計回りに最後まで（0段）締め、秒針が滑らかに流れるか確認します。'
          ],
          snowLume: [
            'ステップ1：スノーフレーク（SBGA211）はドレス／ヘリテージモデルで、インデックスと針に蓄光塗料がありません。そのため夜光をオンにしても緑色に光りません — 偽の発光を入れないのが正確な表現です。',
            'ステップ2：暗い場所では銀メッキの文字盤の質感とインデックスの反射だけが見えます。夜光が必要なダイバー・スポーツモデルとは異なり、フォーマルに合う仕上げです。'
          ],
          snowDial: [
            'ステップ1：文字盤は単なる白ではなく、特殊な銀メッキ加工で信州・穂高連峰の風に吹かれた雪面の模様を写した「スノーフレーク」パターンです。',
            'ステップ2：秒針は焼き入れしたブルースチール — 青みを帯びた細い針が雪原の上を滑らかな運針で流れます。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서 논리 정렬: 0단 잠금 → 1단 감기 → 2단 날짜 → 3단 시각 → 처음 순서 → 고유 기능(파워리저브·글라이드) → 주의사항 */
    const SNOW_FEATURES = {
      sat: [
        { id: 'snowCrown0', key: 'Screw-down', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'snowWind', key: 'Crown 1', steps: [
          { crown: 1, wind: 5, dur: 2400 }
        ] },
        { id: 'snowDate', key: 'Crown 2 · CCW', steps: [
          { crown: 2, dateBy: 0, dur: 1800 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dateBy: 0, dur: 1800 }
        ] },
        { id: 'snowTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1600 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'snowInit', key: '1단 → 3단 → 2단', steps: [
          { crown: 1, wind: 5, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'snowPower', key: 'Power reserve', steps: [
          { power: 20, dur: 2200 },
          { power: 72, dur: 2200 }
        ] },
        { id: 'snowGlide', key: 'Glide motion', steps: [
          { glide: true, dur: 2600 }
        ] },
        { id: 'snowDial', key: 'Snowflake', steps: [
          { glide: true, dur: 2000 },
          { glide: false, dur: 1700 }
        ] }
      ],
      measure: [
        { id: 'snowLume', key: 'No lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const SNOW = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 301.7, MIN0 = 52.5, SEC0 = 256.0;
      const PRX = 466.13, PRY = 805.54;       // 파워리저브 바늘 축 (canvas)
      const PR0 = 264.4;                      // 사진 속 바늘 각도
      // 공식 9R65 취급설명서 p.18: Fully wound(72h)=왼쪽 아래(검은 표시) · Unwound(0h)=맨 위
      const PR_LOW = 358.1, PR_HIGH = 260.9;  // 0h(위) · 72h(왼쪽 아래 검은 표시) 각도 — 실측 마커 중심
      const MAX_H = 72;
      const st = {
        crownPos: 0,      // 0 잠금 · 1 수동 감기 · 2 날짜 · 3 시각(초침 정지)
        dateAdd: 0,       // 날짜 보정(일)
        timeAddMin: 0,    // 시각 보정(분)
        windTurns: 0,     // 1단 수동 감기 횟수(1바퀴 = +2시간, 5바퀴 ≈ 10시간)
        powerHours: 28,   // 가상 파워리저브(0~72h)
        hackBaseMs: null, // 3단(초침 정지) 중 고정 시각
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1, dragReady = false;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return SNOW_I18N[lang] || SNOW_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (SNOW_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || SNOW_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (SNOW_I18N.ko.caps[id] && SNOW_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(SNOW_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }
      function prAngle() { return PR_LOW + (Math.max(0, Math.min(MAX_H, st.powerHours)) / MAX_H) * (PR_HIGH - PR_LOW); }

      function cache() {
        els = {
          svg: document.querySelector('#snowStage .snow-svg'),
          h: q('snowHourHand'), m: q('snowMinHand'), s: q('snowSecHand'), pr: q('snowPrHand'),
          date: q('snowDate'),
          adjDate: q('snowAdjDate'), adjCrown: q('snowAdjCrownV'), adjPower: q('snowAdjPower'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText'),
          hotCrown: q('snowHotCrown'), glowCrown: q('snowGlowCrown')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = q('snowHotCrown'), gc = q('snowGlowCrown');
        if (hc) hc.classList.toggle('lit', which === 'crown');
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
        for (const k in SNOW_FEATURES) { if (SNOW_FEATURES[k].some(x => x.id === id)) return k; }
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
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('snowflake')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'snowTime' : 'snowDate');
      }
      function initHotspotBind() {
        const hc = q('snowHotCrown');
        if (!hc || hc.dataset.bound === '1') return;
        hc.dataset.bound = '1';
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
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const hAng = ((d.getHours() % 12) + d.getMinutes() / 60 + ssRaw / 3600) * 30;
        const mAng = d.getMinutes() * 6 + ssRaw * 0.1;
        const sAng = ssRaw * 6;   /* Spring Drive: 매끈한 연속(글라이드) 초침 */
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - HOUR0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - MIN0).toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${(sAng - SEC0).toFixed(2)} ${CX} ${CY})`);
        if (els.pr) els.pr.setAttribute('transform', `rotate(${(prAngle() - PR0).toFixed(2)} ${PRX} ${PRY})`);
        if (els.date) {
          const txt = String(dd.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;
            els.date.setAttribute('textLength', txt.length > 1 ? '52' : '27');
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'snowflake') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeDate') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        document.querySelectorAll('#snowCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('snowCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjPower) els.adjPower.innerHTML = `${Math.round(st.powerHours)}h / ${MAX_H}h <span class="ex-tag">${T('powerTag')}</span>`;
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      /* 글라이드 초침 — 매 프레임 연속 갱신 */
      function loop() {
        if (!st.active) return;
        paint();
        const d = new Date();
        if (d.getSeconds() !== loop._sec) { loop._sec = d.getSeconds(); renderAdjust(); }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastBeat = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── 용두: 0 잠금 · 1 수동 감기(+2h/바퀴) · 2 날짜(반시계 · 21:00~01:00 금지) · 3 초침 정지+시각 ── */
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
        if (!st.active) return false;
        if (st.crownPos === 0) { toast(T('crown0Locked')); return false; }
        if (st.crownPos === 1) {
          if (dir > 0) { st.windTurns += 1; st.powerHours = Math.min(MAX_H, st.powerHours + 2); } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          /* 2단: 반시계(dir<0)에서만 날짜 +1일, 21:00~01:00 금지 시간대는 공통 wbConfirm */
          if (dir < 0) {
            const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
            if (!dateChangeGuard('snowflake', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) {
              flashHot('crown');
              return false;
            }
            applyDate();
            return true;
          }
          toast(T('noDateCW'));
          clickFeedback(); flashHot('crown'); paint(); renderAdjust();
          return false;
        } else {
          /* 3단: 반시계(dir<0)로 돌리면 시·분침 전진 */
          const delta = dir < 0 ? 1 : -1;
          if (st.hackBaseMs != null) st.hackBaseMs += delta * 60000; else st.timeAddMin += delta;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
        return true;
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null;
        st.powerHours = 28;
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); }
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      /* 눈송이는 실제 야광이 없는 드레스 다이얼 — 야광 토글 시 켜는 대신 '야광 없음' 안내 후 원상 복구 */
      function syncLume(on) {
        if (on) {
          setLumeVisual(false);
          toast(T('noLume'));
        } else {
          st.lume = false;
        }
      }
      function setLumeVisual(on) {
        st.lume = !!on && false;
        const hero = document.querySelector('.hero-section');
        if (hero) hero.classList.remove('lume');
        const btn = document.getElementById('lumeBtn');
        if (btn) {
          btn.classList.remove('on');
          const tx = btn.querySelector('.lume-tx'); if (tx) tx.textContent = t('lume');
        }
        const hbtn = document.getElementById('heroLumeBtn'); if (hbtn) hbtn.classList.remove('on');
        const fab = document.getElementById('lumeFab'); if (fab) fab.classList.remove('on');
        lumeOn = false;
      }

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = SNOW_FEATURES[activeCat] || [];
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
        if (stp.wind) { const n = (typeof stp.wind === 'number') ? stp.wind : 1; st.windTurns += n; st.powerHours = Math.min(MAX_H, st.powerHours + n * 2); }
        if (typeof stp.power === 'number') st.powerHours = Math.max(0, Math.min(MAX_H, stp.power));
        if (typeof stp.lume === 'boolean') syncLume(stp.lume);
        const stageEl = document.getElementById('snowStage');
        if (stageEl) {
          stageEl.classList.toggle('winding', !!stp.wind);
          stageEl.classList.toggle('glide', !!stp.glide);
        }
        let hot = null;
        if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.dateBy || stp.timeBy || stp.wind || typeof stp.power === 'number' || stp.glide) clickFeedback();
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
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 28;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('snowStage'); if (se) { se.classList.remove('winding'); se.classList.remove('glide'); } }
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
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 28;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('snowStage'); if (se) { se.classList.remove('winding'); se.classList.remove('glide'); } }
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
        crownNext, crownBy, crownPick, setCrown, resetOffsets, toggleSound, setSound, syncLume, findFeat, capOf,
        tFeatN, tFeatX, setHot, flashHot, catOf, hotCrown,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v75: 눈송이 전용 직접 조작 버튼 라우터 */
    function snowCall(fn, arg) {
      if (SNOW && typeof SNOW[fn] === 'function') SNOW[fn](arg);
    }

    /* v75: 스노우플레이크 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastSnow: '지금 착용 중인 그랜드 세이코 스노우플레이크 SBGA211입니다',
      msHintSnow: '용두 0~3단',
      snowCatCrown: '용두·날짜·시각', snowCatPower: '파워리저브·다이얼', snowCatLume: '야광 없음',
      ariaHotCrownSnow: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 회전',
      snowAdjDate: '날짜', snowAdjCrown: '용두', snowAdjPowerL: '파워리저브',
      snowAdjWaterL: '방수 / 유리', snowAdjWaterV: '10 bar · 듀얼커브 사파이어',
      snowAdjNote: '용두는 위 0~3단 버튼으로 단수를 고르고, 1단 수동 감기(시계 방향 · 5바퀴 ≈ 10시간 · 최대 72시간, 반시계 무동작, 정지 상태는 초침이 움직이기 시작한 뒤 약 30초 기다렸다가 시각 맞춤) · 2단 날짜 퀵셋(반시계, 밤 9시~새벽 1시 21:00~01:00 금지) · 3단 초침 정지+시각 맞추기(반시계로 시·분침 전진, 30분 이상 정지 금지)에서 회전 버튼으로 조작합니다. 눈송이는 드레스 다이얼로 야광이 없습니다.',
      snowWarnTitle: '용두를 0단까지 꼭 잠그세요 (10 bar · 100m)',
      snowWarnBody: '10 bar(100m) 방수는 스크류다운 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요. 고강도 티타늄은 가볍고 튼튼하지만 강한 자성(스마트폰·스피커·자석 등 · 항자성 4,800 A/m)과 온천·사우나의 뜨거운 김, 화학용품은 피하고, 바닷물·땀에 닿은 뒤에는 민물로 헹구고 마른 천으로 닦으세요.',
      snowChk1T: '스크류다운 용두 0단 잠금 확인 (100m)', snowChk1D: '입수·세척 전에 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠갔는지 확인',
      snowChk2T: '고강도 티타늄 브레이슬릿 세척 (민물)', snowChk2D: '땀·먼지·바닷물을 민물에 적신 부드러운 천으로 닦고, 브레이슬릿은 부드러운 솔로 세척 후 건조',
      snowChk3T: '자성 주의 (항자성 4,800 A/m)', snowChk3D: '스마트폰·스피커·자석 가까이 두지 않기 — 자화되면 정확도가 떨어집니다',
      snowChk4T: '정기 점검 (사용 환경에 따라 3년 이상)', snowChk4D: '정확도 저하·이상이 느껴지면 그랜드세이코 공식 서비스센터에서 점검·오버홀 — 3단 초침 정지는 30분 이상 두지 말고, 정지 상태에서 5회 감기(≈10시간) 후 초침이 움직이기 시작하고 약 30초 기다렸다가 시각 맞추기',
      snowSpecTitle: 'Heritage “Snowflake” SBGA211 (Cal. 9R65) 스펙',
      snowSpecGlassL: '유리', snowSpecDialL: '다이얼', snowSpecOtherL: '기능', snowSpecCaseL: '케이스',
      snowSpecMoveV: 'Cal. 9R65 스프링 드라이브 자동권 (수동 감기 겸용)',
      snowSpecPRV: '약 72시간 (3일)',
      snowSpecAccV: '월차 ±15초 (일차 ±1초)',
      snowSpecCaseV: '고강도 티타늄 41.0mm × 러그 투 러그 49.0mm × 두께 12.5mm · 100g · 밴드 폭 20mm',
      snowSpecWRV: '10 bar (100m) · 항자성 4,800 A/m',
      snowSpecGlassV: '듀얼 커브드 사파이어 크리스털 (내면 반사 방지 코팅) · 시스루 케이스백',
      snowSpecDialV: '스노우플레이크 패턴 (특수 은도금) · 블루 템퍼드 스틸 초침 · 7~8시 파워리저브 인디케이터',
      snowSpecOtherV: '30석 · 글라이드 모션 초침 · 야광 없음(드레스 다이얼) · 푸시 버튼 3단 접이식 클래스프'
    });
    Object.assign(I18N.en, {
      toastSnow: 'Grand Seiko Snowflake SBGA211 is the watch on your wrist now',
      msHintSnow: 'Crown 0–3',
      snowCatCrown: 'Crown · Date · Time', snowCatPower: 'Power reserve · Dial', snowCatLume: 'No lume',
      ariaHotCrownSnow: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      snowAdjDate: 'Date', snowAdjCrown: 'Crown', snowAdjPowerL: 'Power reserve',
      snowAdjWaterL: 'Water resistance / Glass', snowAdjWaterV: '10 bar · dual-curved sapphire',
      snowAdjNote: 'Pick a crown position with the 0–3 buttons above. Position 1 manual winding (clockwise · 5 turns ≈ 10 h · up to 72 h, counter-clockwise does nothing; on a stopped watch, wait about 30 seconds after the seconds hand starts moving before setting the time) · position 2 quick-set date (counter-clockwise; never 21:00–01:00) · position 3 stop-seconds + time setting (counter-clockwise advances the hands; do not leave stopped over 30 minutes). The Snowflake is a dress dial with no lume.',
      snowWarnTitle: 'Always screw the crown fully to position 0 (10 bar · 100 m)',
      snowWarnBody: '10 bar (100 m) water resistance is guaranteed only with the screw-down crown fully locked at position 0. Never operate the crown while wet or underwater. High-Intensity Titanium is light and tough, but avoid strong magnetism (phones, speakers, magnets · anti-magnetic 4,800 A/m), hot spa or sauna steam and chemicals. After sea water or sweat, rinse with fresh water and wipe with a soft cloth.',
      snowChk1T: 'Screw-down crown fully locked at 0 (100 m)', snowChk1D: 'Before entering water or cleaning, check the crown is pressed in and screwed clockwise fully home',
      snowChk2T: 'High-Intensity Titanium bracelet cleaning (fresh water)', snowChk2D: 'Wipe sweat, dust and sea water with a soft cloth moistened with fresh water; clean the bracelet with a soft brush and dry',
      snowChk3T: 'Magnetism caution (anti-magnetic 4,800 A/m)', snowChk3D: 'Keep away from phones, speakers and magnets — magnetisation affects accuracy',
      snowChk4T: 'Regular service (over 3 years depending on use)', snowChk4D: 'If accuracy drops or something feels wrong, have it checked by a Grand Seiko service centre — never leave the seconds stopped over 30 minutes; from stopped wind 5 turns (≈10 h), then wait about 30 seconds after the seconds hand starts moving before setting the time',
      snowSpecTitle: 'Heritage “Snowflake” SBGA211 (Cal. 9R65) specs',
      snowSpecGlassL: 'Glass', snowSpecDialL: 'Dial', snowSpecOtherL: 'Functions', snowSpecCaseL: 'Case',
      snowSpecMoveV: 'Cal. 9R65 Spring Drive automatic with manual winding',
      snowSpecPRV: 'Approx. 72 hours (3 days)',
      snowSpecAccV: '±15 s per month (±1 s per day)',
      snowSpecCaseV: 'High-Intensity Titanium 41.0 × 49.0 × 12.5 mm · 100 g · 20 mm band',
      snowSpecWRV: '10 bar (100 m) · anti-magnetic 4,800 A/m',
      snowSpecGlassV: 'Dual-curved sapphire crystal (inner AR coating) · see-through case back',
      snowSpecDialV: 'Snowflake pattern (special silver plating) · blue tempered steel seconds hand · 7–8 o’clock power-reserve indicator',
      snowSpecOtherV: '30 jewels · glide-motion seconds · no lume (dress dial) · three-fold push-button clasp'
    });
    Object.assign(I18N.ja, {
      toastSnow: '現在着用中のグランドセイコー スノーフレーク SBGA211です',
      msHintSnow: 'リューズ 0〜3段',
      snowCatCrown: 'リューズ・日付・時刻', snowCatPower: 'パワーリザーブ・文字盤', snowCatLume: '夜光なし',
      ariaHotCrownSnow: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      snowAdjDate: '日付', snowAdjCrown: 'リューズ', snowAdjPowerL: 'パワーリザーブ',
      snowAdjWaterL: '防水・ガラス', snowAdjWaterV: '10 bar・デュアルカーブ サファイア',
      snowAdjNote: 'リューズは上の0〜3段ボタンで段を選びます。1段手巻き（時計回り・5回転で約10時間・最大72時間、反時計回りは無効、停止中は秒針が動き始めてから約30秒待ってから時刻合わせ）・2段日付クイックセット（反時計回り、21:00〜01:00は禁止）・3段秒針停止＋時刻合わせ（反時計回りで時・分針が進む、30分以上の停止は禁止）で回転ボタンを使って操作します。スノーフレークはドレスダイヤルで夜光はありません。',
      snowWarnTitle: 'リューズを0段まで必ず締めてください（10 bar・100m）',
      snowWarnBody: '10 bar（100m）防水はスクリューダウン リューズが0段に完全に締まっているときだけ保証されます。濡れた状態や水中でリューズを操作しないでください。高強度チタンは軽くて強い素材ですが、強い磁気（スマホ・スピーカー・磁石など・耐磁性能4,800 A/m）や温泉・サウナの熱い蒸気、化学製品は避け、海水・汗に触れた後は真水ですすいで乾いた布で拭いてください。',
      snowChk1T: 'スクリューダウン リューズ0段ロック確認（100m）', snowChk1D: '入水・洗浄の前にリューズをケース側へ押しながら時計回りに最後まで締めたか確認',
      snowChk2T: '高強度チタン ブレスレット洗浄（真水）', snowChk2D: '汗・埃・海水は真水に濡らした柔らかい布で拭き、ブレスレットは柔らかいブラシで洗って乾燥',
      snowChk3T: '磁気への注意（耐磁性能 4,800 A/m）', snowChk3D: 'スマホ・スピーカー・磁石の近くに置かない — 着磁すると精度が落ちます',
      snowChk4T: '定期点検（使用環境により3年以上）', snowChk4D: '精度低下や異常を感じたら、グランドセイコー正規サービスセンターで点検・オーバーホール — 3段の秒針停止は30分以上続けず、停止中から5回転（約10時間）巻き、秒針が動き始めてから約30秒待ってから時刻を合わせる',
      snowSpecTitle: 'ヘリテージ「スノーフレーク」SBGA211（Cal. 9R65）仕様',
      snowSpecGlassL: 'ガラス', snowSpecDialL: '文字盤', snowSpecOtherL: '機能', snowSpecCaseL: 'ケース',
      snowSpecMoveV: 'Cal. 9R65 スプリングドライブ自動巻き（手巻き付き）',
      snowSpecPRV: '約72時間（3日）',
      snowSpecAccV: '月差 ±15秒（日差 ±1秒）',
      snowSpecCaseV: '高強度チタン 41.0mm × ラグ幅49.0mm × 厚さ12.5mm・100g・バンド幅20mm',
      snowSpecWRV: '10 bar（100m）・耐磁性能 4,800 A/m',
      snowSpecGlassV: 'デュアルカーブ サファイアクリスタル（内面反射防止コーティング）・シースルーバック',
      snowSpecDialV: 'スノーフレーク パターン（特殊銀メッキ）・ブルースチール秒針・7〜8時パワーリザーブ表示',
      snowSpecOtherV: '30石・滑らかな運針・夜光なし（ドレスダイヤル）・三つ折れプッシュボタン式クラスプ'
    });
