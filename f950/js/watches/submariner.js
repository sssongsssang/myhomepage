// Watch Box v72 — watches/submariner.js: Rolex Submariner Date 126610LN (Cal. 3235) 전용 로직·데이터


    /* ══════════════════════════════════════════════════════════
       v36 — Step 3: 롤렉스 서브마리너 데이트 126610LN (Cal. 3235)
       · 공식 사용안내서(IMR-SUB-EN-20) 1:1 — 용두 0/1/2/3단
         (0 잠금 · 1 수동 감기 · 2 날짜 빠른 조정 · 3 시각/스톱세컨즈)
       · 60분 단방향(반시계) 세라크롬 베젤 · 크로마라이트(푸른빛) · 300m(1,000ft) 방수
       · Pro 컬렉션(무료 아님) — 5초 실동작 미리보기 전용 엔진
       ══════════════════════════════════════════════════════════ */
    const SUB_I18N = {
      ko: {
        liveTitle: '서브마리너 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '300M 방수 · 70시간',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 날짜 조정', crown3: '용두 3단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 날짜 조정', crownS3: '3단 · 시각 조정',
        dateDanger: '지금은 밤 9시~새벽 1시(21:00~01:00) 사이입니다. 롤렉스 공식 매뉴얼(IMR-SUB-EN-20)에는 별도 날짜 금지 시간대가 없지만, 일반 기계식 권장 예방 차원에서 안내합니다 — 날짜 변경이 걸리면 날짜가 넘어가지 않을 수 있어 3단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 2단에서 날짜를 맞추세요.',
        elapsedWord: '경과', minUnit: '분', clickUnit: '클릭', bezelZero: '0분 · 12시 삼각형 정렬',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 풀어 1단에서 태엽을 감거나, 2·3단으로 뽑아 날짜·시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 돌리세요.',
        noDateCCW: '날짜는 2단에서 시계 방향으로만 바뀝니다. 반시계 방향은 효과가 없습니다.',
        turnUnit: '바퀴',
        demoWord: '시연', modeAuto: '3235 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        featN: {
          subElapsed: '경과시간 측정', subZero: '베젤 12시 정렬',
          subTime: '3단 · 시각 맞추기 (해킹)', subDate: '2단 · 날짜 맞추기',
          subWind: '1단 · 수동 태엽 감기', subInitOrder: '처음 맞추는 순서',
          subLume: '크로마라이트 야광', subCrown0: '트리플록 용두 풀기·잠금'
        },
        featX: {
          subElapsed: ['베젤 반시계 회전', '삼각형 마크(야광 캡슐)를 분침에 맞추고, 분침이 가리키는 눈금으로 잠수 시간을 읽습니다'],
          subZero: ['60분 눈금', '단방향 베젤을 12시(0분) 위치로 되돌려 정렬합니다'],
          subTime: ['3단 · 초침 정지', '3단으로 뽑아 초침을 멈추고, 날짜가 바뀌는 순간을 자정으로 삼아 시각을 맞춥니다'],
          subDate: ['2단 · 시계 방향', '2단에서 시계 방향으로 돌려 날짜를 맞춥니다 (반대 방향은 효과 없음, 시계는 계속 작동)'],
          subWind: ['1단 · 시계 방향', '잠금을 풀고 1단에서 시계 방향으로 천천히 돌려 태엽을 감습니다 (최소 25바퀴)'],
          subInitOrder: ['1단계 → 2단계 → 3단계', '처음 착용 전: 1단 수동 감기 → 자정 날짜 변화를 확인하며 시각 설정 → 날짜 설정'],
          subLume: ['크로마라이트', '인덱스·시·분·초침·베젤 12시 캡슐이 푸른빛으로 빛납니다'],
          subCrown0: ['반시계 풀기 · 시계 방향 잠금', '조작 후 1단으로 돌려 놓고 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다']
        },
        caps: {
          subElapsed: [
            '1단계: 용두가 0단(잠금)인 상태에서 베젤을 반시계 방향으로 돌려, 12시 삼각형 눈금 안의 야광 캡슐을 현재 분침 위치에 맞춥니다. 잠수 시작 시각이 표시됩니다.',
            '2단계: 베젤은 반시계 방향으로만 도는 단방향입니다 — 안전을 위해 시계 방향으로는 돌아가지 않습니다. 60분 눈금은 0.5분 칸까지 120클릭으로 나뉩니다(공식 안내서에 클릭 수 표기는 없음 · 1클릭 3°).',
            '3단계: 시간이 지나면 분침이 삼각형 마크를 지나갑니다. 분침이 가리키는 세라크롬 인서트의 눈금이 경과 시간(잠수 시간)입니다. 베젤이 실수로 돌아가도 잠수 시간은 줄어들 뿐 늘어나지 않습니다.'
          ],
          subZero: [
            '1단계: 베젤을 반시계로 60클릭(180°) 돌려 30분 눈금을 12시에 맞춥니다.',
            '2단계: 시계 방향으로는 돌아가지 않습니다 — 단방향 베젤. 60클릭 더 돌리면 12시 삼각형 캡슐이 제자리로 돌아옵니다.'
          ],
          subTime: [
            '1단계: 용두를 반시계로 완전히 풀고, 3단(두 번째 홈)까지 뽑습니다. 초침이 그 자리에서 멈춰 초 단위로 정확히 맞출 수 있습니다.',
            '2단계: 용두는 어느 방향으로 돌려도 시·분침이 움직입니다. 시침이 12시를 가리킬 때 날짜가 바뀌면 그 순간이 자정(오전 0시)입니다 — 오전·오후를 헷갈리지 않도록 이 점을 기준으로 맞춥니다.',
            '3단계: 시각을 맞춘 뒤 용두를 1단으로 돌려 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단). 물속에서 용두를 풀지 마세요.'
          ],
          subDate: [
            '1단계: 용두를 풀어 2단(첫 번째 홈)으로 뽑습니다. 이 상태에서도 시계는 계속 작동합니다.',
            '2단계: 용두를 시계 방향으로 돌려 날짜를 맞춥니다. 반시계 방향으로는 날짜가 바뀌지 않습니다. 공식 안내서에는 날짜 변경 금지 시간대가 따로 적혀 있지 않으며, 처음 맞출 때는 자정 확인(시각)을 먼저 한 뒤 날짜를 맞추는 순서를 권합니다.',
            '3단계: 날짜를 맞춘 뒤 1단으로 돌려 넣고, 가볍게 누르며 시계 방향으로 잠급니다.'
          ],
          subWind: [
            '1단계: 용두 나사를 반시계 방향으로 완전히 풀어 1단 상태로 둡니다. 이때 용두를 시계 방향으로 돌리면 태엽이 감기고, 반시계 방향으로는 감기지 않습니다. 처음 착용하거나 멈춘 시계는 최소 25바퀴 이상 감아야 충분히 감립니다. 끝까지 감으면 파워리저브는 약 70시간이고, 감은 뒤 용두를 0단까지 잠그면 300m 방수가 유지됩니다.'
          ],
          subInitOrder: [
            '1단계: 감기 — 먼저 1단에서 수동으로 태엽을 감습니다(시계 방향, 최소 25바퀴).',
            '2단계: 시각 — 3단으로 뽑아 시침을 12시로 옮겨 날짜가 넘어가는 순간을 확인하고(그 순간이 자정), 그 기준으로 시각을 맞춥니다.',
            '3단계: 날짜 — 2단으로 돌려 시계 방향으로 날짜를 맞추고, 용두를 0단까지 잠급니다.'
          ],
          subLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고, 인덱스(삼각형·원형·사각형)와 바늘의 크로마라이트 도료가 푸른빛으로 빛납니다. 시침(메르세데스)·분침·초침의 야광부와, 베젤 12시 삼각형 안의 야광 캡슐까지 함께 빛나 어두운 물속에서도 시간과 경과 시간을 읽을 수 있습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 크로마라이트는 빛을 저장했다가 어두워지면 서서히 푸르게 빛나는 도료(알루미늄·스트론튬·디스프로슘·유로퓸)입니다. Rolex에 따르면 최대 8시간까지 균일하게 빛납니다.'
          ],
          subCrown0: [
            '1단계: 용두는 트리플록(Triplock) 3중 방수 시스템의 스크류다운 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 1단으로 당깁니다. 물속에서는 절대 풀지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 300m(1,000ft) 방수가 유효한 상태입니다. 세척 전에도 용두가 잠겨 있는지 먼저 확인합니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Submariner running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '300M · 70H',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Date setting', crown3: 'Crown 3 · Time setting',
        crownS0: '0 · Screwed down', crownS1: '1 · Manual winding', crownS2: '2 · Date setting', crownS3: '3 · Time setting',
        dateDanger: 'It is between 9 p.m. and 1 a.m. (21:00–01:00). The official Rolex user guide (IMR-SUB-EN-20) names no date-change forbidden window; this is a general mechanical-watch precaution — to avoid any risk of the date not changing, move the time to a safe hour at position 3 first, then set the date at position 2.',
        elapsedWord: 'Elapsed', minUnit: ' min', clickUnit: ' clicks', bezelZero: '0 min · triangle at 12',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 1, or pull to positions 2 and 3 to set the date and time.',
        noWind: 'Turning counter-clockwise does not wind the watch. At position 1 turn it clockwise.',
        noDateCCW: 'The date changes only when turned clockwise at position 2. Turning counter-clockwise has no effect.',
        turnUnit: ' turns',
        demoWord: 'Demo', modeAuto: '3235 · AUTO', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        previewBadge: (n) => `Pro preview · ${n}s`,
        featN: {
          subElapsed: 'Elapsed-time measurement', subZero: 'Align bezel to 12',
          subTime: 'Position 3 · Time setting (hacking)', subDate: 'Position 2 · Date setting',
          subWind: 'Position 1 · Manual winding', subInitOrder: 'Initial setting order',
          subLume: 'Chromalight lume', subCrown0: 'Triplock crown: unscrew & lock'
        },
        featX: {
          subElapsed: ['Bezel CCW', 'Turn the bezel until the triangle (luminous capsule) is opposite the minute hand and read the elapsed time on the insert'],
          subZero: ['60-minute scale', 'Return the unidirectional bezel to 12 o’clock (0 minutes)'],
          subTime: ['Position 3 · stop-seconds', 'Pull to position 3 to stop the seconds hand; use the midnight date change to tell a.m. from p.m.'],
          subDate: ['Position 2 · clockwise', 'Turn clockwise at position 2 to set the date (the other way has no effect; the watch keeps running)'],
          subWind: ['Position 1 · clockwise', 'Unscrew, then turn clockwise at position 1 to wind the mainspring (at least 25 turns)'],
          subInitOrder: ['Step 1 → Step 2 → Step 3', 'Before first wear: wind at position 1 → set the time using the midnight date change → set the date'],
          subLume: ['Chromalight', 'Indices, hour, minute and second hands and the bezel capsule glow blue'],
          subCrown0: ['CCW to unscrew · CW to screw down', 'After use return to position 1, press lightly toward the case and screw down clockwise']
        },
        caps: {
          subElapsed: [
            'Step 1: With the crown at position 0 (screwed down), turn the bezel counter-clockwise until the triangle on the graduation (with its luminous capsule) is opposite the minute hand. This marks the start of the dive.',
            'Step 2: The bezel turns counter-clockwise only — for safety it will not turn clockwise. The 60-minute scale is divided into 120 clicks of half a minute (the official user guide gives no click count; 1 click = 3°).',
            'Step 3: As time passes the minute hand moves past the triangle. The graduation on the Cerachrom insert it points to is the elapsed dive time. If the bezel is knocked, it can only shorten the dive time, never lengthen it.'
          ],
          subZero: [
            'Step 1: Turn the bezel counter-clockwise 60 clicks (180°) to bring the 30-minute mark to 12 o’clock.',
            'Step 2: It does not turn clockwise — unidirectional bezel. 60 more clicks bring the 12 o’clock triangle capsule home.'
          ],
          subTime: [
            'Step 1: Unscrew the crown completely, then pull it out to position 3 (second notch). The seconds hand stops so you can set the time to the precise second.',
            'Step 2: Turn the crown in either direction to move the hour and minute hands. Move the hour hand to 12 o’clock — if the date changes, that is midnight (a.m.).',
            'Step 3: Return the crown to position 1, apply light pressure toward the case and screw it down clockwise (position 0). Never unscrew the crown underwater.'
          ],
          subDate: [
            'Step 1: Unscrew the crown and pull it out to position 2 (first notch). The watch keeps running during this operation.',
            'Step 2: Turn the crown clockwise to set the date. Turning it the other way has no effect. The official user guide names no time window in which date setting is forbidden; for initial setting it advises noting the midnight date change (time) first, then setting the date.',
            'Step 3: Push the crown back to position 1, apply light pressure and screw it down clockwise.'
          ],
          subWind: [
            'Step 1: Unscrew the crown fully counter-clockwise to position 1. Turning the crown clockwise here winds the mainspring; counter-clockwise does not wind it. A new or stopped watch needs at least 25 turns. Fully wound, the power reserve is about 70 hours — screw the crown back to position 0 to keep 300 m water resistance.'
          ],
          subInitOrder: [
            'Step 1: Wind — at position 1, wind the mainspring by hand (clockwise, at least 25 turns).',
            'Step 2: Time — pull to position 3, advance the hour hand to 12 o’clock and find the moment the date changes (that is midnight), then set the time from there.',
            'Step 3: Date — push to position 2 and turn clockwise to set the date, then screw the crown back to position 0.'
          ],
          subLume: [
            'Step 1: Turn on Lume — the dial dims and the Chromalight paint on the indices (triangle · circle · rectangle) and hands glows blue. The luminous parts of the Mercedes hour hand, minute and second hands and the capsule in the 12 o’clock triangle also glow, so time and elapsed time stay readable in dark water.',
            'Step 2: Turn off Lume to return to the normal dial. Chromalight stores light and glows blue in the dark (aluminium, strontium, dysprosium, europium). According to Rolex it glows evenly for up to 8 hours.'
          ],
          subCrown0: [
            'Step 1: The crown uses the Triplock triple water-resistance screw-down system. To unlock, turn it counter-clockwise and pull it out to position 1. Never unscrew it underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 300 m (1,000 ft) water resistance is now active. Check the crown is locked before cleaning too.'
          ]
        }
      },
      ja: {
        liveTitle: 'サブマリーナー リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '300M防水 · 70時間',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・日付調整', crown3: 'リューズ3段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・日付調整', crownS3: '3段・時刻調整',
        dateDanger: '今は午後9時〜午前1時（21:00〜01:00）の間です。ロレックスの公式マニュアル（IMR-SUB-EN-20）に日付変更の禁止時間帯の記載はありませんが、一般的な機械式時計の予防的な案内です — 日付が変わらないおそれがあるため、3段で時刻を安全な時間帯に移してから2段で日付を合わせてください。',
        elapsedWord: '経過', minUnit: '分', clickUnit: 'クリック', bezelZero: '0分・12時三角マーク一致',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて1段でゼンマイを巻くか、2・3段に引いて日付・時刻を合わせます。',
        noWind: '反時計回りではゼンマイは巻かれません。1段で時計回りに回してください。',
        noDateCCW: '日付は2段で時計回りに回したときだけ変わります。反時計回りは効果がありません。',
        turnUnit: '回転',
        demoWord: 'デモ', modeAuto: '3235 · オート', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        monthFmt: (m, d) => `${m}月${d}日`,
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        featN: {
          subElapsed: '経過時間の計測', subZero: 'ベゼル12時合わせ',
          subTime: '3段・時刻合わせ（秒針停止）', subDate: '2段・日付合わせ',
          subWind: '1段・手巻き', subInitOrder: '初回設定の順序',
          subLume: 'クロマライト夜光', subCrown0: 'トライロック リューズの解除・ロック'
        },
        featX: {
          subElapsed: ['ベゼル反時計回り', '三角形の目盛り（夜光カプセル）を分針に合わせ、分針が指すインサートの目盛りで経過時間を読みます'],
          subZero: ['60分目盛り', '一方向ベゼルを12時（0分）の位置に戻して揃えます'],
          subTime: ['3段・秒針停止', '3段に引いて秒針を止め、日付が変わる瞬間を0時として午前・午後を合わせます'],
          subDate: ['2段・時計回り', '2段で時計回りに回して日付を合わせます（逆方向は無効・時計は動き続けます）'],
          subWind: ['1段・時計回り', 'ねじを緩め、1段で時計回りにゆっくり回してゼンマイを巻きます（最低25回）'],
          subInitOrder: ['ステップ1→2→3', '初めて装着する前に：1段で手巻き → 0時の日付変化を見ながら3段で時刻設定 → 2段で日付設定'],
          subLume: ['クロマライト', 'インデックス・時分秒針・ベゼル12時のカプセルが青く光ります'],
          subCrown0: ['反時計で解除・時計回りでロック', '使った後は1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます']
        },
        caps: {
          subElapsed: [
            'ステップ1：リューズ0段（ねじ込み）のまま、ベゼルを反時計回りに回し、12時の三角形の目盛り（夜光カプセル付き）を今の分針の位置に合わせます。これが潜水開始時刻です。',
            'ステップ2：ベゼルは反時計回りにのみ回る一方向式です（安全のため時計回りには回りません）。60分目盛りは0.5分刻みで120クリックです（公式取扱説明書にクリック数の記載はありません・1クリック3°）。',
            'ステップ3：時間が経つと分針が三角形のマークを越えて進みます。分針が指すセラクロム インサートの目盛りが経過時間（潜水時間）です。ベゼルが誤って動いても潜水時間は短くなる方向にのみ変わります。'
          ],
          subZero: [
            'ステップ1：ベゼルを反時計回りに60クリック（180°）回し、30分の目盛りを12時に合わせます。',
            'ステップ2：時計回りには戻りません — 一方向ベゼルです。さらに60クリック回すと12時の三角形カプセルが元の位置に戻ります。'
          ],
          subTime: [
            'ステップ1：リューズを完全に緩め、3段（2つ目のノッチ）まで引き出します。秒針がその場で止まり、秒単位で正確に時刻を合わせられます。',
            'ステップ2：リューズはどちらの方向に回しても時針・分針が動きます。時針が12時を指すときに日付が変われば、その瞬間が0時（午前）です。午前・午後の迷いを避けるため、この点を基準に合わせます。',
            'ステップ3：時刻を合わせたらリューズを1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます（0段）。水中ではリューズを緩めないでください。'
          ],
          subDate: [
            'ステップ1：リューズを緩めて2段（1つ目のノッチ）へ引き出します。この状態でも時計は動き続けます。',
            'ステップ2：リューズを時計回りに回して日付を合わせます。反時計回りでは日付は変わりません。公式取扱説明書には日付変更の禁止時間帯の記載はありません。初めて合わせるときは、まず0時（日付が変わる瞬間）を確認して時刻を合わせ、そのあと日付を合わせる順序が勧められています。',
            'ステップ3：日付を合わせたらリューズを1段に戻し、軽く押しながら時計回りに締めます。'
          ],
          subWind: [
            'ステップ1：リューズのねじを反時計回りに完全に緩めて1段の状態にします。ここで時計回りに回すとぜんまいが巻かれ、反時計回りでは巻かれません。初めて装着するときや止まった時計は最低25回転以上巻いてください。満巻きでパワーリザーブは約70時間、巻いた後はリューズを0段まで締めると300m防水が保たれます。'
          ],
          subInitOrder: [
            'ステップ1：巻き上げ — まず1段で手巻きでゼンマイを巻きます（時計回り、最低25回転）。',
            'ステップ2：時刻 — 3段に引いて時針を12時に進め、日付が変わる瞬間（午前0時）を確認し、それを基準に時刻を合わせます。',
            'ステップ3：日付 — 2段に戻して時計回りに日付を合わせ、リューズを0段まで締めます。'
          ],
          subLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、インデックス（三角・丸・四角）と針のクロマライト塗料が青く光ります。メルセデス時針・分針・秒針の夜光部と、ベゼル12時の三角の中の夜光カプセルも一緒に光り、暗い水中でも時刻と経過時間が読めます。',
            'ステップ2：夜光をオフにすると元のダイヤルに戻ります。クロマライトは光を蓄えて暗所で青く光る塗料（アルミニウム・ストロンチウム・ジスプロシウム・ユウロピウム）です。ロレックスによると最大8時間均一に光ります。'
          ],
          subCrown0: [
            'ステップ1：リューズはトライロック（Triplock）3重防水のねじ込み式です。ロックを外すときは反時計回りに回して1段に引きます。水中では絶対に緩めないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 300m（1,000ft）防水が有効になります。洗浄前にもリューズが締まっているか確認します。'
          ]
        }
      }
    };

    /* 4단 크라운 다이버 기능 카탈로그 — 공식 안내서(Submariner Date) 1:1 */
        const SUB_FEATURES = {
      sat: [
        { id: 'subElapsed', key: 'Bezel CCW', steps: [
          { crown: 0, bezel: 0, lume: false, dur: 1700 },
          { crown: 0, bezel: 24, lume: false, dur: 1900 },
          { crown: 0, bezel: 24, lume: false, dur: 2100 }
        ] },
        { id: 'subZero', key: '60-minute', steps: [
          { crown: 0, bezel: 60, lume: false, dur: 1800 },
          { crown: 0, bezel: 0, lume: false, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'subCrown0', key: 'Triplock', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'subWind', key: 'Crown 1', steps: [
          { crown: 1, wind: true, dur: 2400 }
        ] },
        { id: 'subDate', key: 'Crown 2', steps: [
          { crown: 2, dateBy: 0, dur: 1800 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dateBy: 0, dur: 1800 }
        ] },
        { id: 'subTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1600 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'subInitOrder', key: '1단계 → 2단계 → 3단계', steps: [
          { crown: 1, wind: true, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, dateBy: 1, dur: 2000 }
        ] }
      ],
      measure: [
        { id: 'subLume', key: 'Chromalight', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const SUB = (function () {
      const CX = 530, CY = 690;
      const st = {
        bezelClicks: 0,   // 반시계 클릭 수 (1클릭 = 3°, 120클릭 = 360°)
        crownPos: 0,      // 0 잠금(스크류다운) · 1 수동 감기 · 2 날짜 · 3 시각(스톱세컨즈)
        dateAdd: 0,       // 날짜 보정(일)
        timeAddMin: 0,    // 시각 보정(분)
        windTurns: 0,     // 1단 수동 감기 횟수
        hackBaseMs: null, // v54 (#09): 3단 시각 조정 중 고정된 표시 시각(ms)
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1, dragReady = false;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return SUB_I18N[lang] || SUB_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (SUB_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || SUB_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (SUB_I18N.ko.caps[id] && SUB_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(SUB_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#subStage .sub-svg'),
          bezel: q('subBezelG'), h: q('subHourHand'), m: q('subMinHand'), s: q('subSecHand'),
          date: q('subDate'),
          adjBezel: q('spbAdjBezel'), adjDate: q('spbAdjDate'), adjCrown: q('spbAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('spbSoundTx'), heroStatus: q('heroStatusText'),
          hotBezel: q('subHotBezel'), hotCrown: q('subHotCrown'), glowBezel: q('subGlowBezel'), glowCrown: q('subGlowCrown')
        };
      }

      /* 우측 조작부 핫스팟(Bezel · Crown) 펄스 글로우 — SPB143과 동일 */
      let hotTimer = 0;
      function setHot(which) {
        const hb = q('subHotBezel'), hc = q('subHotCrown');
        const gb = q('subGlowBezel'), gc = q('subGlowCrown');
        if (hb) hb.classList.toggle('lit', which === 'bezel');
        if (hc) hc.classList.toggle('lit', which === 'crown');
        if (gb) gb.classList.toggle('on', which === 'bezel');
        if (gc) gc.classList.toggle('on', which === 'crown');
        syncHwTagLit(); /* v56: Bezel·Crown 알약도 핫스팟과 함께 점등 */
        st.hot = which || null;
      }
      function flashHot(which, ms) {
        clearTimeout(hotTimer);
        setHot(which);
        hotTimer = setTimeout(() => { if (!demoId && !(String(which).toLowerCase() === 'crown' && st.crownPos > 0)) setHot(null); }, ms || 700); /* v64 S2: 용두 1단 이상 상시 유지 */
      }
      function catOf(id) {
        for (const k in SUB_FEATURES) { if (SUB_FEATURES[k].some(x => x.id === id)) return k; }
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
      /* v66 #01 · v68 #22: ADJUST(조작) 화면에서는 사진 위 버튼도 하단 버튼과 같은 1회 동작만 — 자동 시연(startDemo) 금지
         분기 조건은 규칙표(demoOnlyInGuide) → 1회 동작은 규칙표 hotspotInAdjust 가 실행한다 */
      function hotBezel(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('sub')) { runAdjustHotspot('bezel', long); return; }
        startFromHot(long ? 'subZero' : 'subElapsed');
      }
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('sub')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'subTime' : 'subDate');
      }
      function initHotspotBind() {
        const hb = q('subHotBezel'), hc = q('subHotCrown');
        if (!hb || !hc || hb.dataset.bound === '1') return;
        hb.dataset.bound = '1'; hc.dataset.bound = '1';
        bindHotspot(hb, () => hotBezel(false), () => hotBezel(true));
        bindHotspot(hc, () => hotCrown(false), () => hotCrown(true));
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

      function paint() {
        if (!els.svg) return;
        const d = nowDate(); /* v54 (#09): 3단(스톱세컨즈) 중에는 고정된 hackBaseMs를 표시 — 초침이 12시로 튀지 않는다 */
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const ss = ssRaw;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ss / 3600) * 30;
        const mAng = mm * 6 + ss * 0.1;
        const sAng = Math.floor(ssRaw * 8) * 0.75;   /* 8스텝/초(하이비트) 초침 */
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng} ${CX} ${CY})`);
        if (els.bezel) els.bezel.setAttribute('transform', `rotate(${-st.bezelClicks * 3} ${CX} ${CY})`);
        if (els.date) {
          const txt = String(dd.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;
            els.date.setAttribute('textLength', txt.length > 1 ? '66' : '36');
          }
        }
      }

      function elapsedText() {
        if (!st.bezelClicks) return T('bezelZero');
        const d = nowDate();
        const minAng = (d.getMinutes() + d.getSeconds() / 60) * 6;
        const pipAng = (360 - st.bezelClicks * 3) % 360;
        const diff = (minAng - pipAng + 360) % 360;
        const mins = Math.round(diff / 6);
        return `${T('elapsedWord')} ${mins}${T('minUnit')} · ${st.bezelClicks}${T('clickUnit')}`;
      }

      function renderAdjust() {
        if (activeWatchId !== 'sub') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeDate') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        /* v61: 조작 시트 직접 조작 용두 한 줄 세그먼트 + 1줄 설명 */
        document.querySelectorAll('#diverCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('diverCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjBezel) els.adjBezel.textContent = elapsedText();
        if (els.soundTx) els.soundTx.textContent = soundOn ? T('soundOn') : T('soundOff');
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

      /* ── 베젤: 60분 단방향(반시계 · 120클릭 = 1클릭 3°) ── */
      function mod120(n) { return ((Math.round(n) % 120) + 120) % 120; }
      function setBezel(clicks, silent) {
        const prev = st.bezelClicks;
        st.bezelClicks = mod120(clicks);
        if (!silent && st.bezelClicks !== prev) clickFeedback();
        paint(); renderAdjust();
        return st.bezelClicks;
      }
      function bezelBy(delta) {
        if (!st.active) return;
        if (delta <= 0) return;   /* 단방향: 시계 방향은 무시 */
        setBezel(st.bezelClicks + delta);
        flashHot('bezel');
      }
      function initBezelDrag() {
        if (dragReady) return;
        const bez = q('subBezelG');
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
          acc += -d;                       // 반시계 = 각도 감소 = 클릭 +
          if (acc < 0) acc = 0;            // 시계 방향은 반영하지 않음
          while (acc >= 3) { acc -= 3; bezelBy(1); }
        });
        const end = () => { if (!dragging) return; dragging = false; acc = 0; try { if (pid != null && bez.releasePointerCapture) bez.releasePointerCapture(pid); } catch (err) {} pid = null; };
        bez.addEventListener('pointerup', end);
        bez.addEventListener('pointercancel', end);
      }

      /* ── 용두: 0 잠금 · 1 수동 감기 · 2 날짜 · 3 시각(해킹) ── */
      function setCrown(pos, silent) {
        const next = ((pos % 4) + 4) % 4;
        if (next === 3 && st.crownPos !== 3) st.hackBaseMs = Date.now() + st.timeAddMin * 60000; /* #09: 현재 시각을 그대로 고정 */
        if (st.crownPos === 3 && next !== 3 && st.hackBaseMs != null) { st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; st.hackBaseMs = null; } /* 멈춘 시각부터 재진행 */
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown(st.crownPos + 1); }
      /* v61: 조작 시트 용두 세그 선택 — 누른 단수로 바로 이동 */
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
          /* 1단: 시계 방향만 태엽이 감긴다(반시계는 효과 없음) */
          if (dir > 0) { st.windTurns += 1; } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          /* 2단: 시계 방향으로만 날짜가 바뀐다(반시계는 효과 없음) */
          if (dir > 0) {
            /* v70 #1·#2 · v77 I-3: 날짜 변경 시 규칙표(dateDanger) 공통 헬퍼가 wbConfirm 모달 — 공식 매뉴얼엔 금지 시간대 없음(일반 기계식 예방 권장) */
            const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
            if (!dateChangeGuard('sub', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) { flashHot('crown'); return; }
            st.dateAdd += 1;
          } else { toast(T('noDateCCW')); }
        } else {
          /* 3단: 어느 방향으로 돌려도 시·분침이 움직인다 (해킹 중 고정 시각에서 이동) */
          if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.bezelClicks = 0; st.windTurns = 0; st.hackBaseMs = null;
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); } /* v64 M2: 전역 소리 설정 반영 */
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
        const fab = document.getElementById('lumeFab'); if (fab) fab.classList.toggle('on', !!on); /* v64 M6: 시트 닫힘 후 히어로 야광 버튼 초록불 잔재 제거 */
        lumeOn = !!on;
      }

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = SUB_FEATURES[activeCat] || [];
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
        if (typeof stp.bezel === 'number') st.bezelClicks = mod120(stp.bezel);
        if (stp.dateBy) st.dateAdd += stp.dateBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('subStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        let hot = null;
        if (typeof stp.bezel === 'number') hot = 'bezel';
        else if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.bezel !== undefined || stp.dateBy || stp.timeBy || stp.wind) clickFeedback();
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
        st.bezelClicks = 0; st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('subStage'); if (se) se.classList.remove('winding'); }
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
        st.bezelClicks = 0; st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        initBezelDrag();
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('subStage'); if (se) se.classList.remove('winding'); }
      }
      function onSecond() { if (!st.active) return; paint(); renderAdjust(); }
      function onLangIf() { if (st.active) onLang(); }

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

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, onLangIf, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive,
        bezelBy, setBezel, crownNext, crownBy, crownPick, setCrown, resetOffsets, toggleSound, setSound, syncLume, findFeat, capOf,
        tFeatN, tFeatX, setHot, flashHot, catOf, hotBezel, hotCrown,
        getState: () => Object.assign({}, st)
      };
    })();
