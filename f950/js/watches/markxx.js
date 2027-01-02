// Watch Box v77 — watches/markxx.js: IWC Pilot's Watch Mark XX (IW328201 · Cal. 32111) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v76 — 12번 · IWC 파일럿 워치 마크 XX(Mark XX) IW328201 — PRO
       · 공식 스펙(Cal. 32111): 40mm × 10.8mm 스틸 · 10 bar(100m) · 120시간(5일) · 4 Hz(28,800 vph)
         급격한 기압 저하 방지 글래스 · 중앙 해킹 초침 · 12시 삼각형·3·6·9·12 인덱스·바늘 야광
       · 공식 용두 4단(스크류다운 · 매뉴얼 X/0/1/2 → 앱 0/1/2/3): 0 잠금 · 1 수동 감기(최대 120h)
       · v77 M08: 1단 수동 감기 1바퀴 +6시간은 앱 교육용 추정치(120h÷약 20바퀴) — 공식 수치 아님
         · 2 날짜 퀵셋(시계 방향 · 21:00~03:00 금지) · 3 시각(초침 정지)
       ══════════════════════════════════════════════════════════ */
    const MARK_I18N = {
      ko: {
        liveTitle: '마크 XX 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '100M · 120시간 · 4 Hz',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 날짜 조정', crown3: '용두 3단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 날짜 조정', crownS3: '3단 · 시각 조정',
        dateDanger: '지금은 밤 9시~새벽 3시(21:00~03:00) 사이입니다 — 이 시간에 날짜를 바꾸면 날짜 넘김 기어가 망가질 수 있어요. 3단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 2단에서 날짜를 맞추세요.',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 나사를 풀어 1단에서 태엽을 감거나, 2·3단으로 뽑아 날짜·시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 돌리세요.',
        noDateCCW: '날짜는 2단에서 시계 방향으로 돌릴 때 바뀝니다. 반시계 방향은 효과가 없습니다.',
        turnUnit: '바퀴', hourUnit: '시간', powerWord: '파워리저브', powerTag: '예시',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        hackNote: '3단에서는 초침이 멈춥니다 — 오래 멈춰 두지 말고 시각을 맞춘 뒤 바로 되돌리세요.',
        demoWord: '시연', modeAuto: '32111 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        featN: {
          markCrown0: '스크류다운 용두 풀기·잠금', markWind: '1단 · 수동 감기 (최대 120시간)', markDate: '2단 · 날짜 퀵셋',
          markTime: '3단 · 해킹 초침 + 시각 맞추기', markInit: '처음 맞추는 순서', markPower: '파워리저브 120시간 (5일)',
          markBeat: '4 Hz 초침 (28,800 vph)', markLume: '야광 (12시 삼각형·인덱스·바늘)'
        },
        featX: {
          markCrown0: ['반시계 풀기 · 시계 방향 잠금', '스크류다운 — 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다 (10 bar)'],
          markWind: ['1단 · 시계 방향', '10~20바퀴 감으면 충전, 최대 120시간(5일) — 반시계는 감기지 않습니다'],
          markDate: ['2단 · 시계 방향', '시계 방향으로 날짜를 맞춥니다 (밤 9시~새벽 3시 21:00~03:00 금지)'],
          markTime: ['3단 · 초침 정지', '3단에서 초침이 멈춥니다 — 시계 방향으로 돌리면 시·분침이 앞으로 갑니다'],
          markInit: ['1단 → 3단 → 2단', '처음 착용 전: 수동 감기 → 3단 시각(자정 기준) → 2단 날짜 순서로 맞춥니다'],
          markPower: ['120시간 (5일)', '완충하면 5일(120시간) — 1단 감기 1바퀴에 약 6시간씩 올라갑니다 (앱 교육용 추정치 · 공식 수치 아님)'],
          markBeat: ['8스텝 · 4 Hz', '초침이 1초에 8번 똑딱이며 흐릅니다 — 28,800회/시 · 21석 · 163부품'],
          markLume: ['12시 삼각형·인덱스·바늘', '12시 삼각형(점 2개)과 3·6·9·12 인덱스 바, 시·분침만 연두빛으로 빛납니다 — 분눈금과 아라비아 숫자는 인쇄(비야광)입니다']
        },
        caps: {
          markCrown0: [
            '1단계: 용두는 스크류다운(나사 잠금) 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 1단으로 당깁니다. 젖은 손이나 물속에서는 조작하지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 10 bar(100m) 방수가 유효한 상태입니다.'
          ],
          markWind: [
            '1단계: 용두를 풀어 1단 상태에서 시계 방향으로 10~20바퀴 천천히 돌려 태엽을 감습니다. 이 앱에서는 1바퀴에 약 6시간(교육용 추정치)으로 계산하며, 최대 120시간(5일)까지 감깁니다. 반시계 방향으로는 감기지 않습니다.',
            '2단계: 파일럿 워치답게 파워리저브가 5일(120시간)로 길어 금요일에 벗어 두고 월요일에 다시 차도 멈추지 않습니다. 120시간을 넘지 않게 제한됩니다.'
          ],
          markDate: [
            '1단계: 용두를 풀어 2단(첫 번째 홈 · 매뉴얼 표기 1)으로 뽑습니다. 밤 9시(21:00)~새벽 3시(03:00) 사이에는 날짜를 바꾸지 마세요 — 날짜 넘김 기어가 손상될 수 있습니다.',
            '2단계: 용두를 시계 방향으로 돌려 날짜를 맞춥니다. 반시계 방향으로는 날짜가 바뀌지 않습니다.',
            '3단계: 날짜를 맞춘 뒤 용두를 1단으로 밀어 넣고 시계 방향으로 잠급니다(0단).'
          ],
          markTime: [
            '1단계: 용두를 3단(두 번째 홈 · 매뉴얼 표기 2)까지 뽑으면 중앙 초침이 그 자리에서 멈춥니다(해킹 초침). 오래 멈춰 두지 말고 시각을 맞춘 뒤 바로 되돌리세요.',
            '2단계: 용두를 시계 방향으로 돌리면 시·분침이 앞으로 나아갑니다. 시침이 12시를 지나 날짜가 바뀌는 순간이 자정(오전 0시)입니다 — 이 기준으로 오전·오후를 맞춥니다.',
            '3단계: 시각을 맞춘 뒤 용두를 1단으로 돌려 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단).'
          ],
          markInit: [
            '1단계: 감기 — 1단에서 시계 방향으로 수동으로 태엽을 감습니다(10~20바퀴, 최대 120시간).',
            '2단계: 시각 — 3단으로 뽑아 초침을 멈추고, 날짜가 바뀌는 순간을 자정으로 삼아 시각을 맞춥니다.',
            '3단계: 날짜 — 2단으로 돌려 시계 방향으로 날짜를 맞추고(21:00~03:00 금지), 용두를 0단까지 잠급니다.',
            '4단계: 마무리 — 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지(0단) 잠그고, 초침이 흐르는지 확인합니다.'
          ],
          markPower: [
            '1단계: 마크 XX의 Cal. 32111은 파워리저브가 120시간(5일)입니다. 다이얼에 파워리저브 바늘은 없고, 이 앱에서는 남은 양을 0~120시간으로 계산해 보여 줍니다.',
            '2단계: 완전히 감으면 5일(120시간) 동안 멈추지 않습니다. 1단에서 시계 방향으로 1바퀴 감을 때마다 약 6시간씩 올라가며 120시간을 넘지 않습니다. (1바퀴 6시간은 120시간을 약 20바퀴로 나눈 앱 교육용 추정치이며 공식 수치가 아닙니다.)'
          ],
          markBeat: [
            '1단계: Cal. 32111은 28,800회/시(4 Hz) 무브먼트입니다. 초침이 1초에 8번 똑딱이며 흐르는 것을 확인해 보세요.',
            '2단계: 21석 · 163부품 · IWC 매뉴팩처 무브먼트로, 오토매틱이라 착용 중에는 손목 움직임으로 저절로 태엽이 감깁니다.'
          ],
          markLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 12시 삼각형과 두 점, 3·6·9·12시 인덱스 바, 시·분침의 야광 도료만 연두빛으로 빛납니다. 분눈금과 아라비아 숫자는 인쇄(비야광)입니다.',
            '2단계: 아라비아 숫자와 초침은 야광이 없습니다. 항공 계기처럼 어두운 곳에서도 12시 방향(삼각형)을 바로 읽을 수 있게 만든 배치입니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Mark XX running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '100M · 120H · 4 Hz',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Date setting', crown3: 'Crown 3 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Manual winding', crownS2: '2 · Date setting', crownS3: '3 · Time setting',
        dateDanger: 'It is between 9:00 p.m. and 3:00 a.m. (21:00–03:00) — changing the date now can damage the date-change gear. Move the time to a safe hour at position 3 first, then set the date at position 2.',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 1, or pull to positions 2 and 3 to set the date and time.',
        noWind: 'Turning counter-clockwise does not wind the watch. At position 1 turn it clockwise.',
        noDateCCW: 'The date changes only when turned clockwise at position 2. Counter-clockwise has no effect.',
        turnUnit: ' turns', hourUnit: ' h', powerWord: 'Power reserve', powerTag: 'Example',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        hackNote: 'The seconds hand stops at position 3 — do not leave it stopped for long; set the time and push the crown back right away.',
        demoWord: 'Demo', modeAuto: '32111 · AUTO', modeBadgeSet: 'CROWN · TIME', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        featN: {
          markCrown0: 'Screw-down crown: unscrew & lock', markWind: 'Position 1 · Manual winding (up to 120 h)', markDate: 'Position 2 · Quick-set date',
          markTime: 'Position 3 · Hacking seconds + time setting', markInit: 'Initial setting order', markPower: '120-hour power reserve (5 days)',
          markBeat: '4 Hz seconds (28,800 vph)', markLume: 'Lume (12 triangle · indices · hands)'
        },
        featX: {
          markCrown0: ['CCW to unscrew · CW to screw down', 'Screw-down — after use press toward the case and screw down clockwise (10 bar)'],
          markWind: ['Position 1 · clockwise', '10–20 turns give a full charge, up to 120 hours (5 days) — counter-clockwise does not wind'],
          markDate: ['Position 2 · clockwise', 'Turn clockwise to set the date (never 21:00–03:00)'],
          markTime: ['Position 3 · stop-seconds', 'The seconds hand stops at position 3 — turn clockwise to advance the hands'],
          markInit: ['Pos 1 → Pos 3 → Pos 2', 'Before first wear: wind → set the time at position 3 (midnight reference) → set the date at position 2'],
          markPower: ['120 hours (5 days)', 'Fully wound it runs 5 days (120 hours) — each winding turn at position 1 adds about 6 hours (app educational estimate, not an official figure)'],
          markBeat: ['8 steps · 4 Hz', 'The seconds hand beats eight times a second — 28,800 vph · 21 jewels · 163 components'],
          markLume: ['12 triangle · indices · hands', 'Only the 12 o’clock triangle (with two dots), the 3·6·9·12 index bars and the hour/minute hands glow green-white — the minute track and Arabic numerals are printed (non-luminous)']
        },
        caps: {
          markCrown0: [
            'Step 1: The crown is the screw-down type. To unlock, turn it counter-clockwise and pull it out to position 1. Never operate it with wet hands or underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 10 bar (100 m) water resistance is now active.'
          ],
          markWind: [
            'Step 1: With the crown at position 1, turn it slowly clockwise 10–20 turns to wind the mainspring. This app estimates about 6 hours per turn (an educational estimate), up to 120 hours (5 days). Turning counter-clockwise does not wind it.',
            'Step 2: Like a true pilot’s watch the 5-day (120-hour) power reserve lets you take it off on Friday and put it back on Monday without stopping. It never exceeds 120 hours.'
          ],
          markDate: [
            'Step 1: Unscrew the crown and pull it out to position 2 (first notch, “1” in the manual). Do not change the date between 9:00 p.m. and 3:00 a.m. (21:00–03:00) — the date-change gear can be damaged.',
            'Step 2: Turn the crown clockwise to set the date. Turning counter-clockwise does not change the date.',
            'Step 3: Push the crown back to position 1 and screw it down clockwise (position 0).'
          ],
          markTime: [
            'Step 1: Pull the crown out to position 3 (second notch, “2” in the manual) and the central seconds hand stops on the spot (hacking seconds). Do not leave it stopped long — set the time and push it back right away.',
            'Step 2: Turn the crown clockwise to advance the hour and minute hands. When the hour hand passes 12 o’clock and the date changes, that moment is midnight (a.m.).',
            'Step 3: Push the crown back to position 1, apply gentle pressure toward the case and screw it down clockwise (position 0).'
          ],
          markInit: [
            'Step 1: Wind — at position 1 turn clockwise by hand (10–20 turns, up to 120 hours).',
            'Step 2: Time — pull to position 3, stop the seconds hand and set the time using the midnight date change.',
            'Step 3: Date — push to position 2, turn clockwise to set the date (never 21:00–03:00), then screw the crown down to position 0.',
            'Step 4: Finish — press the crown toward the case and screw it clockwise fully to position 0, and check the seconds hand runs.'
          ],
          markPower: [
            'Step 1: The Mark XX caliber 32111 has a 120-hour (5-day) power reserve. There is no power-reserve hand on the dial; this app calculates the remaining power on a 0–120 hour scale.',
            'Step 2: Fully wound it runs 5 days (120 hours) without stopping. Each clockwise turn at position 1 adds about 6 hours, capped at 120 hours. (6 hours per turn is an app educational estimate from 120 h ÷ roughly 20 turns, not an official figure.)'
          ],
          markBeat: [
            'Step 1: Caliber 32111 beats at 28,800 vph (4 Hz). Watch the seconds hand beat eight times per second.',
            'Step 2: 21 jewels, 163 components, an IWC-manufactured movement — the automatic rotor winds the mainspring as you wear it.'
          ],
          markLume: [
            'Step 1: Turn Lume on to darken the dial, and only the 12 o’clock triangle and two dots, the 3·6·9·12 index bars and the hour/minute hands glow green-white. The minute track and Arabic numerals are printed and non-luminous.',
            'Step 2: The Arabic numerals and seconds hand do not glow. Like an aircraft instrument, the 12 o’clock triangle lets you read the orientation instantly in the dark.'
          ]
        }
      },
      ja: {
        liveTitle: 'マーク XX リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '100M · 120時間 · 4 Hz',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・日付調整', crown3: 'リューズ3段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・日付調整', crownS3: '3段・時刻調整',
        dateDanger: '今は午後9時〜午前3時（21:00〜03:00）の間です — この時間に日付を変えると、日送り機構が壊れることがあります。3段で時刻を安全な時間帯に移してから、2段で日付を合わせてください。',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて1段でぜんまいを巻くか、2・3段に引いて日付・時刻を合わせます。',
        noWind: '反時計回りではぜんまいは巻かれません。1段で時計回りに回してください。',
        noDateCCW: '日付は2段で時計回りに回したときだけ変わります。反時計回りは効果がありません。',
        turnUnit: '回転', hourUnit: '時間', powerWord: 'パワーリザーブ', powerTag: '例',
        monthFmt: (m, d) => `${m}月${d}日`,
        hackNote: '3段では秒針が止まります — 長く止めたままにせず、時刻を合わせたらすぐ戻してください。',
        demoWord: 'デモ', modeAuto: '32111 · 自動巻き', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        featN: {
          markCrown0: 'スクリューダウン リューズの解除・ロック', markWind: '1段・手巻き（最大120時間）', markDate: '2段・日付クイックセット',
          markTime: '3段・ハッキング秒針＋時刻合わせ', markInit: '初回設定の順序', markPower: 'パワーリザーブ 120時間（5日）',
          markBeat: '4 Hz 秒針（28,800 vph）', markLume: '夜光（12時三角・インデックス・針）'
        },
        featX: {
          markCrown0: ['反時計で解除・時計回りでロック', 'スクリューダウン — 使用後はケース側へ押しながら時計回りに締めます（10 bar）'],
          markWind: ['1段・時計回り', '10〜20回転で満巻き、最大120時間（5日） — 反時計回りでは巻けません'],
          markDate: ['2段・時計回り', '時計回りに回して日付を合わせます（21:00〜03:00は禁止）'],
          markTime: ['3段・秒針停止', '3段で秒針が止まります — 時計回りで時・分針が進みます'],
          markInit: ['1段 → 3段 → 2段', '初めて装着する前に：手巻き → 3段で時刻（0時基準）→ 2段で日付の順に合わせます'],
          markPower: ['120時間（5日）', '満巻きで5日（120時間）動きます — 1段の1回転で約6時間ずつ上がります（アプリの教育用推定値・公式数値ではありません）'],
          markBeat: ['8ステップ・4 Hz', '秒針が1秒に8回刻みます — 28,800回/時・21石・163部品'],
          markLume: ['12時三角・インデックス・針', '12時の三角（ドット2つ）と3・6・9・12のインデックスバー、時・分針だけが緑白に光ります — 分目盛りとアラビア数字は印刷（非夜光）です']
        },
        caps: {
          markCrown0: [
            'ステップ1：リューズはスクリューダウン（ねじ込み）式です。ロックを外すときは反時計回りに緩めて1段に引きます。濡れた手や水中では操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 10 bar（100m）防水が有効になります。'
          ],
          markWind: [
            'ステップ1：リューズを緩めて1段のまま時計回りに10〜20回転ゆっくり回し、ぜんまいを巻きます。このアプリでは1回転で約6時間（教育用推定値）として計算し、最大120時間（5日）まで巻けます。反時計回りでは巻けません。',
            'ステップ2：パイロットウォッチらしくパワーリザーブは5日（120時間）あるので、金曜日に外して月曜日に再び着けても止まりません。120時間を超えません。'
          ],
          markDate: [
            'ステップ1：リューズを緩めて2段（1つ目のノッチ・説明書表記1）へ引き出します。午後9時（21:00）〜午前3時（03:00）の間は日付を変えないでください — 日送り機構が壊れる原因になります。',
            'ステップ2：リューズを時計回りに回して日付を合わせます。反時計回りでは日付は変わりません。',
            'ステップ3：日付を合わせたらリューズを1段に戻し、時計回りに締めます（0段）。'
          ],
          markTime: [
            'ステップ1：リューズを3段（2つ目のノッチ・説明書表記2）まで引き出すと、センター秒針がその場で止まります（ハッキング秒針）。長く止めたままにせず、合わせたらすぐ戻してください。',
            'ステップ2：リューズを時計回りに回すと時・分針が進みます。時針が12時を過ぎて日付が変わる瞬間が0時（午前）です — この基準で午前・午後を合わせます。',
            'ステップ3：時刻を合わせたらリューズを1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます（0段）。'
          ],
          markInit: [
            'ステップ1：巻き上げ — 1段で時計回りに手巻きでぜんまいを巻きます（10〜20回転、最大120時間）。',
            'ステップ2：時刻 — 3段に引いて秒針を止め、日付が変わる瞬間を0時として時刻を合わせます。',
            'ステップ3：日付 — 2段に戻し、時計回りに日付を合わせ（21:00〜03:00は禁止）、リューズを0段まで締めます。',
            'ステップ4：仕上げ — リューズをケース側へ押しながら時計回りに最後まで（0段）締め、秒針が動くか確認します。'
          ],
          markPower: [
            'ステップ1：マーク XX の Cal. 32111 はパワーリザーブ120時間（5日）です。文字盤にパワーリザーブ針はなく、このアプリでは残量を0〜120時間で計算して表示します。',
            'ステップ2：満巻きで5日（120時間）止まらずに動きます。1段で時計回りに1回転巻くごとに約6時間上がり、120時間を超えません。（1回転6時間は120時間を約20回転で割ったアプリの教育用推定値で、公式数値ではありません。）'
          ],
          markBeat: [
            'ステップ1：Cal. 32111 は28,800回/時（4 Hz）のムーブメントです。秒針が1秒に8回刻むのを確認してください。',
            'ステップ2：21石・163部品・IWC自社製ムーブメントで、自動巻きのローターが着用中の腕の動きでぜんまいを巻きます。'
          ],
          markLume: [
            'ステップ1：夜光をオンにすると文字盤が暗くなり、12時の三角と2つの点、3・6・9・12のインデックスバー、時・分針の蓄光塗料だけが緑白に光ります。分目盛りとアラビア数字は印刷（非夜光）です。',
            'ステップ2：アラビア数字と秒針は光りません。航空計器のように、暗所でも12時方向（三角）をすぐ読める配置です。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서: 0단 잠금 → 1단 감기 → 날짜 → 시각 → 처음 순서 → 고유 특징 → 야광 */
    const MARK_FEATURES = {
      sat: [
        { id: 'markCrown0', key: 'Screw-down', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'markWind', key: 'Crown 1', steps: [
          { crown: 1, dur: 1800 },
          { crown: 1, wind: 20, dur: 2400 }
        ] },
        { id: 'markDate', key: 'Crown 2 · CW', steps: [
          { crown: 2, dateBy: 0, dur: 1800 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dateBy: 0, dur: 1800 }
        ] },
        { id: 'markTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1600 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'markInit', key: '1단 → 3단 → 2단', steps: [
          { crown: 1, wind: 20, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'markPower', key: '120h', steps: [
          { power: 24, dur: 2200 },
          { power: 120, dur: 2200 }
        ] },
        { id: 'markBeat', key: '4 Hz', steps: [
          { beat: true, dur: 2400 },
          { beat: false, dur: 1600 }
        ] }
      ],
      measure: [
        { id: 'markLume', key: 'Lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const MARK = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 305.5, MIN0 = 48.5, SEC0 = 218.0;
      const MAX_H = 120;
      const st = {
        crownPos: 0,      // 0 잠금 · 1 수동 감기 · 2 날짜 · 3 시각(초침 정지)
        dateAdd: 0,
        timeAddMin: 0,
        windTurns: 0,
        powerHours: 96,
        hackBaseMs: null,
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return MARK_I18N[lang] || MARK_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (MARK_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || MARK_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (MARK_I18N.ko.caps[id] && MARK_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(MARK_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#markStage .mark-svg'),
          h: q('markHourHand'), m: q('markMinHand'), s: q('markSecHand'),
          date: q('markDate'),
          adjDate: q('markAdjDate'), adjCrown: q('markAdjCrownV'), adjPower: q('markAdjPower'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = q('markHotCrown'), gc = q('markGlowCrown');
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
        for (const k in MARK_FEATURES) { if (MARK_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('markxx')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'markTime' : 'markDate');
      }
      function initHotspotBind() {
        const hc = q('markHotCrown');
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
        const sAng = Math.floor(ssRaw * 8) * 0.75;     /* 4 Hz(28,800 vph) 8스텝/초 */
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - HOUR0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - MIN0).toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${(sAng - SEC0).toFixed(2)} ${CX} ${CY})`);
        if (els.date) {
          const txt = String(dd.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;   /* v91: 글자 폭 강제(가로 늘리기) 제거 — 한 자리 1~9 도 자연 폭으로 중앙 정렬 */
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'markxx') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeDate') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        document.querySelectorAll('#markCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('markCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjPower) els.adjPower.innerHTML = `${Math.round(st.powerHours)}h / ${MAX_H}h <span class="ex-tag">${T('powerTag')}</span>`;
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      /* 4 Hz 초침 — 1/8초 비트마다 갱신 */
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

      /* ── 용두: 0 잠금 · 1 수동 감기 · 2 날짜(시계 방향 · 21:00~03:00 금지) · 3 초침 정지+시각 ── */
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
          /* v77 M08: 1바퀴 +6h는 앱 교육용 추정치(120h ÷ 약 20바퀴) — 공식 수치 아님 */
          if (dir > 0) { st.windTurns += 1; st.powerHours = Math.min(MAX_H, st.powerHours + 6); } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          /* 2단: 시계 방향(dir>0)에서만 날짜 +1일, 21:00~03:00 금지 시간대는 공통 wbConfirm */
          if (dir > 0) {
            const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
            if (!dateChangeGuard('markxx', nowDate().getHours() + nowDate().getMinutes() / 60, T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) {
              flashHot('crown');
              return false;
            }
            applyDate();
            return true;
          }
          toast(T('noDateCCW'));
          clickFeedback(); flashHot('crown'); paint(); renderAdjust();
          return false;
        } else {
          /* 3단: 시계 방향(dir>0)으로 돌리면 시·분침 전진 */
          const delta = dir > 0 ? 1 : -1;
          if (st.hackBaseMs != null) st.hackBaseMs += delta * 60000; else st.timeAddMin += delta;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
        return true;
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null;
        st.powerHours = 96;
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); }
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      function syncLume(on) { st.lume = !!on; }
      function setLumeVisual(on) { st.lume = !!on; }

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = MARK_FEATURES[activeCat] || [];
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
        if (stp.wind) { const n = (typeof stp.wind === 'number') ? stp.wind : 1; st.windTurns += n; st.powerHours = Math.min(MAX_H, st.powerHours + n * 6); }   /* v77 M08: 6h/바퀴 = 앱 교육용 추정치 */
        if (typeof stp.power === 'number') st.powerHours = Math.max(0, Math.min(MAX_H, stp.power));
        if (typeof stp.lume === 'boolean') syncLume(stp.lume);
        const stageEl = document.getElementById('markStage');
        if (stageEl) {
          stageEl.classList.toggle('winding', !!stp.wind);
          stageEl.classList.toggle('beat', !!stp.beat);
        }
        let hot = null;
        if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.dateBy || stp.timeBy || stp.wind || typeof stp.power === 'number' || stp.beat) clickFeedback();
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
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 96;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('markStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 96;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('markStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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

    /* v76: 마크 XX 전용 직접 조작 버튼 라우터 */
    function markxxCall(fn, arg) {
      if (MARK && typeof MARK[fn] === 'function') MARK[fn](arg);
    }

    /* v76: 마크 XX 전역 I18N 키 */
    Object.assign(I18N.ko, {
      toastMark: '지금 착용 중인 IWC 파일럿 워치 마크 XX IW328201입니다',
      msHintMark: '용두 0~3단',
      markCatCrown: '용두·날짜·시각', markCatPower: '파워리저브·초침', markCatLume: '야광',
      ariaHotCrownMark: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 회전',
      markAdjDate: '날짜', markAdjCrown: '용두', markAdjPowerL: '파워리저브',
      markAdjWaterL: '방수 / 유리', markAdjWaterV: '10 bar · 사파이어',
      markAdjNote: '용두는 위 0~3단 버튼으로 단수를 고르고, 1단 수동 감기(시계 방향 · 10~20바퀴 · 최대 120시간, 반시계 무동작) · 2단 날짜 퀵셋(시계 방향, 밤 9시~새벽 3시 21:00~03:00 금지) · 3단 해킹 초침+시각 맞추기(시계 방향으로 시·분침 전진)에서 회전 버튼으로 조작합니다. 1단 감기 1바퀴 약 6시간은 앱 교육용 추정치(공식 수치 아님)입니다.',
      markWarnTitle: '스크류다운 용두를 0단까지 꼭 잠그세요 (10 bar · 100m)',
      markWarnBody: '10 bar(100m) 방수는 스크류다운 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요. 볼록 사파이어 크리스털과 급격한 기압 저하 방지 글래스는 강한 충격·급격한 기압 변화를 피하고, 가죽 스트랩은 물·땀·화장품에 약하니 젖으면 통풍시켜 말리세요. 강한 자성(스마트폰·스피커 등)과 온천·사우나의 뜨거운 김, 화학용품은 피하고 정기 점검은 IWC 공식 서비스센터에서 받으세요.',
      markChk1T: '스크류다운 용두 0단 잠금 확인 (10 bar · 100m)', markChk1D: '입수·세척 전에 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠갔는지 확인',
      markChk2T: '가죽 스트랩 관리 (물·땀·화장품)', markChk2D: '블랙 카프스킨 스트랩 — 젖으면 통풍시켜 말리고 열·직사광선 금지, 수영·사우나는 착용 해제',
      markChk3T: '방수 점검 (2년마다 · 공식 서비스센터)', markChk3D: '개스킷은 노후·부식 — 물에 쓰는 시계는 2년마다 방수 점검',
      markChk4T: '오버홀 · 정기 서비스 (5~7년 주기)', markChk4D: '무브먼트 분해 청소·급유·조정, 방수 성능 확인 — 사용 환경에 따라 주기 단축',
      markSpecTitle: 'Pilot’s Watch Mark XX IW328201 (Cal. 32111) 스펙',
      markSpecMoveV: 'Cal. 32111 IWC 매뉴팩처 오토매틱 · 4 Hz (28,800 vph) · 21석 · 163부품',
      markSpecPRV: '120시간 (5일)',
      markSpecCaseV: '스테인리스 스틸 40mm · 두께 10.8mm · 볼록 사파이어 크리스털(양면 반사 방지) · 급격한 기압 저하 방지 글래스',
      markSpecWRV: '10 bar (100m) / 사파이어 크리스털',
      markSpecDialV: '블랙 다이얼 · 12시 삼각형(점 2개) · 3·6·9·12 인덱스 바 · 인쇄 분눈금·아라비아 숫자(비야광) · 중앙 해킹 초침',
      markSpecStrapV: '블랙 카프스킨 스트랩 (EasX-CHANGE® 교체형) · 스틸 핀 버클',
      markSpecFuncV: '시·분·중앙 해킹 초침 · 날짜(3시) · 스크류다운 용두 · 10 bar 방수'
    });
    Object.assign(I18N.en, {
      toastMark: 'IWC Pilot’s Watch Mark XX IW328201 is the watch on your wrist now',
      msHintMark: 'Crown 0–3',
      markCatCrown: 'Crown · Date · Time', markCatPower: 'Power reserve · Seconds', markCatLume: 'Lume',
      ariaHotCrownMark: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      markAdjDate: 'Date', markAdjCrown: 'Crown', markAdjPowerL: 'Power reserve',
      markAdjWaterL: 'Water resistance / Glass', markAdjWaterV: '10 bar · sapphire',
      markAdjNote: 'Pick a crown position with the 0–3 buttons above. Position 1 manual winding (clockwise · 10–20 turns · up to 120 h, counter-clockwise does nothing) · position 2 quick-set date (clockwise; never 21:00–03:00) · position 3 hacking seconds + time setting (clockwise advances the hands). About 6 h per winding turn is an app educational estimate, not an official figure.',
      markWarnTitle: 'Always screw the crown fully to position 0 (10 bar · 100 m)',
      markWarnBody: '10 bar (100 m) water resistance is guaranteed only with the screw-down crown fully locked at position 0. Never operate the crown while wet or underwater. Protect the convex sapphire crystal and glass secured against pressure drop from shocks and sudden pressure changes, and keep the leather strap away from water, sweat and cosmetics — let it dry in the air if wet. Avoid strong magnetism (phones, speakers), hot spa or sauna steam and chemicals, and have the watch serviced by an authorised IWC service centre.',
      markChk1T: 'Screw-down crown fully locked at 0 (10 bar · 100 m)', markChk1D: 'Before entering water or cleaning, check the crown is pressed in and screwed clockwise fully home',
      markChk2T: 'Leather strap care (water · sweat · cosmetics)', markChk2D: 'Black calfskin strap — let it dry in the air if wet, avoid heat and direct sunlight, take it off for swimming and saunas',
      markChk3T: 'Water-resistance check (every 2 years · service centre)', markChk3D: 'Gaskets age and corrode — have water resistance checked every 2 years',
      markChk4T: 'Overhaul · regular service (every 5–7 years)', markChk4D: 'Movement cleaning, lubrication, adjustment and water-resistance check — more often depending on use',
      markSpecTitle: 'Pilot’s Watch Mark XX IW328201 (Cal. 32111) specs',
      markSpecMoveV: 'Cal. 32111 IWC-manufactured automatic · 4 Hz (28,800 vph) · 21 jewels · 163 components',
      markSpecPRV: '120 hours (5 days)',
      markSpecCaseV: 'Stainless steel 40 mm · 10.8 mm thick · convex sapphire crystal (AR on both sides) · glass secured against pressure drop',
      markSpecWRV: '10 bar (100 m) / sapphire crystal',
      markSpecDialV: 'Black dial · 12 o’clock triangle (2 dots) · 3·6·9·12 index bars · printed minute track and Arabic numerals (non-luminous) · central hacking seconds',
      markSpecStrapV: 'Black calfskin strap (EasX-CHANGE® interchangeable) · steel pin buckle',
      markSpecFuncV: 'Hours, minutes, central hacking seconds · date at 3 o’clock · screw-down crown · 10 bar water resistance'
    });
    Object.assign(I18N.ja, {
      toastMark: '現在着用中のIWC パイロット・ウォッチ マーク XX IW328201です',
      msHintMark: 'リューズ 0〜3段',
      markCatCrown: 'リューズ・日付・時刻', markCatPower: 'パワーリザーブ・秒針', markCatLume: '夜光',
      ariaHotCrownMark: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      markAdjDate: '日付', markAdjCrown: 'リューズ', markAdjPowerL: 'パワーリザーブ',
      markAdjWaterL: '防水・ガラス', markAdjWaterV: '10 bar・サファイア',
      markAdjNote: 'リューズは上の0〜3段ボタンで段を選びます。1段手巻き（時計回り・10〜20回転・最大120時間、反時計回りは無効）・2段日付クイックセット（時計回り、21:00〜03:00は禁止）・3段ハッキング秒針＋時刻合わせ（時計回りで時・分針が進む）で回転ボタンを使って操作します。1回転あたり約6時間はアプリの教育用推定値（公式数値ではありません）です。',
      markWarnTitle: 'スクリューダウン リューズを0段まで必ず締めてください（10 bar・100m）',
      markWarnBody: '10 bar（100m）防水はスクリューダウン リューズが0段に完全に締まっているときだけ保証されます。濡れた状態や水中でリューズを操作しないでください。凸型サファイアクリスタルと耐気圧低下ガラスは強い衝撃や急激な気圧変化を避け、レザーストラップは水・汗・化粧品に弱いため濡れたら風通しの良い場所で乾かしてください。強い磁気（スマホ・スピーカーなど）、温泉・サウナの熱い蒸気、化学薬品を避け、定期点検はIWC正規サービスセンターで受けてください。',
      markChk1T: 'スクリューダウン リューズ0段ロック確認（10 bar・100m）', markChk1D: '入水・洗浄の前にリューズをケース側へ押しながら時計回りに最後まで締めたか確認',
      markChk2T: 'レザーストラップのケア（水・汗・化粧品）', markChk2D: 'ブラック カーフスキン — 濡れたら風通し良く自然乾燥、熱・直射日光は禁止。水泳・サウナでは外す',
      markChk3T: '防水点検（2年ごと・正規サービスセンター）', markChk3D: 'パッキンは経年劣化・腐食する — 水を使う時計は2年ごとに防水点検',
      markChk4T: 'オーバーホール・定期点検（5〜7年ごと）', markChk4D: 'ムーブメントの分解洗浄・給油・調整、防水性能の確認 — 使用環境により短縮',
      markSpecTitle: 'パイロット・ウォッチ マーク XX IW328201（Cal. 32111）仕様',
      markSpecMoveV: 'Cal. 32111 IWC自社製自動巻き・4 Hz（28,800 vph）・21石・163部品',
      markSpecPRV: '120時間（5日）',
      markSpecCaseV: 'ステンレススティール 40mm・厚さ10.8mm・凸型サファイアクリスタル（両面反射防止）・耐気圧低下ガラス',
      markSpecWRV: '10 bar（100m）/ サファイアクリスタル',
      markSpecDialV: 'ブラック文字盤・12時三角＋ドット2つ・3・6・9・12インデックスバー・印刷の分目盛りとアラビア数字（非夜光）・センター ハッキング秒針',
      markSpecStrapV: 'ブラック カーフスキン ストラップ（EasX-CHANGE® 交換式）・スチール ピンバックル',
      markSpecFuncV: '時・分・センター ハッキング秒針・日付（3時）・スクリューダウン リューズ・10 bar防水'
    });
