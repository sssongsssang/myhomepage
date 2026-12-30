// Watch Box v77 — watches/nautilus.js: Patek Philippe Nautilus 5711/1A-010 (Cal. 26-330 S C / 전기형 324 S C) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v76 — 10번 · 파텍필립 노틸러스(Nautilus) 5711/1A-010 — PRO
       · 공식 스펙(Cal. 26-330 S C): 40mm 스틸 · 120m · 35~45시간 · 4 Hz(28,800 vph)
         중앙 로터 · 블루 엠보싱 다이얼 · 12개 바통 인덱스·시/분침 슈퍼루미노바
       · 공식 용두 4단(스크류다운): 0 잠금 · 1 수동 감기 · 2 날짜 퀵셋(시계 방향 · 21:00~00:30 금지) · 3 시각(초침 정지)
       · v77 MAN-04: 5711/1A-010은 생산 연도에 따라 전기형 Cal. 324 S C(2006~2019 · 초침 정지 미지원) / 후기형 Cal. 26-330 S C(2019~ · 초침 정지 지원) — 이 시연은 후기형 기준
       · v77 MAN-14/15: 초기 감기 약 10회전 · 역방향으로 자정을 지나 되돌린 뒤에는 날짜 재보정 안내
       · v77 M08: 1단 수동 감기 1바퀴 +2.4시간은 앱 교육용 추정치(45h÷약 19바퀴) — 공식 수치 아님
       ══════════════════════════════════════════════════════════ */
    const NAUT_I18N = {
      ko: {
        liveTitle: '노틸러스 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '120M · 45시간 · 4 Hz',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 날짜 조정', crown3: '용두 3단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 날짜 조정', crownS3: '3단 · 시각 조정',
        dateDanger: '지금은 밤 9시~새벽 12시 30분(21:00~00:30) 사이입니다 — 이 시간에 날짜를 바꾸면 날짜 넘김 기어가 망가질 수 있어요. 3단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 2단에서 날짜를 맞추세요.',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(잠금)입니다. 반시계 방향으로 나사를 풀어 1단에서 태엽을 감거나, 2·3단으로 뽑아 날짜·시각을 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 돌리세요.',
        noDateCCW: '날짜는 2단에서 시계 방향으로 돌릴 때 바뀝니다. 반시계 방향은 효과가 없습니다.',
        turnUnit: '바퀴', hourUnit: '시간', powerWord: '파워리저브', powerTag: '예시',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        hackNote: '3단에서는 초침이 멈춥니다 — 초침 정지는 후기형 Cal. 26-330 S C(2019~)만 지원하고 전기형 Cal. 324 S C(2006~2019)는 초침이 멈추지 않습니다. 오래 멈춰 두지 말고 시각을 맞춘 뒤 바로 되돌리세요.',
        demoWord: '시연', modeAuto: '26-330 S C · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        featN: {
          nautCrown0: '스크류다운 용두 풀기·잠금', nautWind: '1단 · 수동 태엽 감기', nautDate: '2단 · 날짜 퀵셋',
          nautTime: '3단 · 초침 정지 + 시각 맞추기', nautInit: '처음 맞추는 순서', nautPower: '파워리저브 (35~45시간)',
          nautBeat: '4 Hz 스윕 초침 (28,800 vph)', nautLume: '슈퍼루미노바 야광'
        },
        featX: {
          nautCrown0: ['반시계 풀기 · 시계 방향 잠금', '스크류다운 — 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다 (120m)'],
          nautWind: ['1단 · 시계 방향', '시계 방향으로 약 10바퀴 감으면 시동, 최대 45시간 — 반시계는 감기지 않습니다'],
          nautDate: ['2단 · 시계 방향', '시계 방향으로 날짜를 맞춥니다 (밤 9시~새벽 12시 30분 21:00~00:30 금지)'],
          nautTime: ['3단 · 초침 정지(후기형)', '후기형 Cal. 26-330 S C(2019~)는 3단에서 초침이 멈춥니다 — 시계 방향으로 돌리면 시·분침이 앞으로 갑니다. 전기형 Cal. 324 S C는 초침 정지 없음'],
          nautInit: ['1단 → 3단 → 2단', '처음 착용 전: 수동 감기(약 10바퀴) → 3단 시각(자정 기준) → 2단 날짜 순서로 맞춥니다'],
          nautPower: ['35~45시간', '완충하면 최대 45시간 — 1단 감기 1바퀴에 약 2.4시간씩 올라갑니다 (앱 교육용 추정치 · 공식 수치 아님)'],
          nautBeat: ['8스텝 · 4 Hz', '초침이 1초에 8번 똑딱이며 흐릅니다 — 28,800회/시 고진동 무브먼트'],
          nautLume: ['화이트 그린 슈퍼루미노바', '12개 인덱스와 시·분침의 야광 도료가 어둠 속에서 연두빛으로 빛납니다']
        },
        caps: {
          nautCrown0: [
            '1단계: 용두는 스크류다운(나사 잠금) 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풀어 1단으로 당깁니다. 젖은 손이나 물속에서는 조작하지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 120m(12 bar) 방수가 유효한 상태입니다.'
          ],
          nautWind: [
            '1단계: 용두를 풀어 1단 상태에서 시계 방향으로 천천히 돌려 태엽을 감습니다. 멈춰 있던 시계는 약 10바퀴를 감아야 시동이 걸리고, 최대 약 45시간까지 감깁니다. 반시계 방향으로는 감기지 않습니다.',
            '2단계: 파워리저브는 최소 35시간~최대 45시간입니다. 1바퀴에 약 2.4시간씩 올라가며 45시간을 넘지 않습니다. (1바퀴 2.4시간은 45시간을 약 19바퀴로 나눈 앱 교육용 추정치이며 공식 수치가 아닙니다.)'
          ],
          nautDate: [
            '1단계: 용두를 풀어 2단(첫 번째 홈)으로 뽑습니다. 밤 9시(21:00)~새벽 12시 30분(00:30) 사이에는 날짜를 바꾸지 마세요 — 날짜 넘김 기어가 손상될 수 있습니다.',
            '2단계: 용두를 시계 방향으로 돌려 날짜를 맞춥니다. 반시계 방향으로는 날짜가 바뀌지 않습니다.',
            '3단계: 날짜를 맞춘 뒤 용두를 1단으로 밀어 넣고 시계 방향으로 잠급니다(0단).'
          ],
          nautTime: [
            '1단계: 용두를 3단(두 번째 홈)까지 뽑으면 초침이 그 자리에서 멈춥니다(초침 정지·해킹). 이 시연은 초침 정지가 있는 후기형 Cal. 26-330 S C(2019~) 기준이며, 전기형 Cal. 324 S C(2006~2019)는 초침 정지가 없습니다. 오래 멈춰 두지 말고 시각을 맞춘 뒤 바로 되돌리세요.',
            '2단계: 용두를 시계 방향으로 돌리면 시·분침이 앞으로 나아갑니다. 시침이 12시를 지나 날짜가 바뀌는 순간이 자정(오전 0시)입니다 — 이 기준으로 오전·오후를 맞춥니다.',
            '3단계: 시각을 맞춘 뒤 용두를 1단으로 돌려 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단). 초침이 즉시 4 Hz로 흐르기 시작합니다. 시각을 반시계 방향으로 돌려 자정을 지나 되돌리면 날짜가 뒤로 돌아가지 않으므로, 날짜가 어긋났다면 2단에서 다시 맞추세요.'
          ],
          nautInit: [
            '1단계: 감기 — 1단에서 시계 방향으로 수동으로 태엽을 감습니다(약 10바퀴로 시동, 최대 45시간).',
            '2단계: 시각 — 3단으로 뽑아 초침을 멈추고, 날짜가 바뀌는 순간을 자정으로 삼아 시각을 맞춥니다.',
            '3단계: 날짜 — 2단으로 돌려 시계 방향으로 날짜를 맞추고(21:00~00:30 금지), 용두를 0단까지 잠급니다. 시각을 반시계 방향으로 돌려 자정을 지나 되돌린 경우에는 날짜가 올바른지 확인하고 어긋났으면 이 2단에서 다시 맞추세요.',
            '4단계: 마무리 — 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지(0단) 잠그고, 초침이 흐르는지 확인합니다.'
          ],
          nautPower: [
            '1단계: 노틸러스 다이얼에는 파워리저브 바늘이 없습니다. 이 앱에서는 태엽에 남은 양을 0~45시간으로 계산해 보여 줍니다.',
            '2단계: 완전히 감으면 최대 45시간(약 2일) 갑니다. 1단에서 시계 방향으로 1바퀴 감을 때마다 약 2.4시간씩 올라가며 45시간을 넘지 않습니다. (1바퀴 2.4시간은 앱 교육용 추정치이며 공식 수치가 아닙니다.)'
          ],
          nautBeat: [
            '1단계: Cal. 26-330 S C는 28,800회/시(4 Hz) 고진동 무브먼트입니다. 초침이 1초에 8번 똑딱이며 흐르는 것을 확인해 보세요.',
            '2단계: 오토매틱(자동권)이라 착용 중에는 손목 움직임으로 저절로 태엽이 감깁니다. 멈춰 있을 때만 1단 수동 감기로 시동을 겁니다.'
          ],
          nautLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 12개 바통 인덱스와 시·분침의 화이트 그린 슈퍼루미노바가 연두빛으로 빛납니다.',
            '2단계: 초침과 날짜 창, 다이얼 문자는 야광이 없습니다. 밝은 빛을 충분히 받은 뒤 어두운 곳에서 밝기가 유지됩니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Nautilus running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '120M · 45H · 4 Hz',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Date setting', crown3: 'Crown 3 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Manual winding', crownS2: '2 · Date setting', crownS3: '3 · Time setting',
        dateDanger: 'It is between 9:00 p.m. and 12:30 a.m. (21:00–00:30) — changing the date now can damage the date-change mechanism. Move the time to a safe hour at position 3 first, then set the date at position 2.',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (screwed down). Unscrew it counter-clockwise to wind at position 1, or pull to positions 2 and 3 to set the date and time.',
        noWind: 'Turning counter-clockwise does not wind the watch. At position 1 turn it clockwise.',
        noDateCCW: 'The date changes only when turned clockwise at position 2. Counter-clockwise has no effect.',
        turnUnit: ' turns', hourUnit: ' h', powerWord: 'Power reserve', powerTag: 'Example',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        hackNote: 'The seconds hand stops at position 3 — stop-seconds is supported only by the later Cal. 26-330 S C (2019~); the earlier Cal. 324 S C (2006–2019) has no stop-seconds. Do not leave it stopped for long; set the time and push the crown back right away.',
        demoWord: 'Demo', modeAuto: '26-330 S C · AUTO', modeBadgeSet: 'CROWN · TIME', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        featN: {
          nautCrown0: 'Screw-down crown: unscrew & lock', nautWind: 'Position 1 · Manual winding', nautDate: 'Position 2 · Quick-set date',
          nautTime: 'Position 3 · Stop-seconds + time setting', nautInit: 'Initial setting order', nautPower: 'Power reserve (35–45 hours)',
          nautBeat: '4 Hz sweep seconds (28,800 vph)', nautLume: 'Super-LumiNova'
        },
        featX: {
          nautCrown0: ['CCW to unscrew · CW to screw down', 'Screw-down — after use press toward the case and screw down clockwise (120 m)'],
          nautWind: ['Position 1 · clockwise', 'About 10 clockwise turns start the watch, up to 45 hours — counter-clockwise does not wind'],
          nautDate: ['Position 2 · clockwise', 'Turn clockwise to set the date (never 21:00–00:30)'],
          nautTime: ['Position 3 · stop-seconds (later Calibre)', 'The later Cal. 26-330 S C (2019~) stops the seconds hand at position 3 — turn clockwise to advance the hands. The earlier Cal. 324 S C has no stop-seconds'],
          nautInit: ['Pos 1 → Pos 3 → Pos 2', 'Before first wear: wind (about 10 turns) → set the time at position 3 (midnight reference) → set the date at position 2'],
          nautPower: ['35–45 hours', 'Fully wound it runs up to 45 hours — each winding turn at position 1 adds about 2.4 hours (app educational estimate, not an official figure)'],
          nautBeat: ['8 steps · 4 Hz', 'The seconds hand beats eight times a second — a 28,800 vph high-frequency movement'],
          nautLume: ['White-green Super-LumiNova', 'The luminous coating on the 12 indices and hour/minute hands glows green-white in the dark']
        },
        caps: {
          nautCrown0: [
            'Step 1: The crown is the screw-down type. To unlock, turn it counter-clockwise and pull it out to position 1. Never operate it with wet hands or underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 120 m (12 bar) water resistance is now active.'
          ],
          nautWind: [
            'Step 1: With the crown at position 1, turn it slowly clockwise to wind the mainspring. A stopped watch needs about 10 turns to start; fully wound it holds about 45 hours. Turning counter-clockwise does not wind it.',
            'Step 2: The power reserve runs from 35 hours minimum to 45 hours maximum. Each turn adds about 2.4 hours and never exceeds 45 hours. (2.4 hours per turn is an app educational estimate from 45 h ÷ roughly 19 turns, not an official figure.)'
          ],
          nautDate: [
            'Step 1: Unscrew the crown and pull it out to position 2 (first notch). Do not change the date between 9:00 p.m. and 12:30 a.m. (21:00–00:30) — the date-change gear can be damaged.',
            'Step 2: Turn the crown clockwise to set the date. Turning counter-clockwise does not change the date.',
            'Step 3: Push the crown back to position 1 and screw it down clockwise (position 0).'
          ],
          nautTime: [
            'Step 1: Pull the crown out to position 3 (second notch) and the seconds hand stops on the spot (stop-seconds / hacking). This demo follows the later Cal. 26-330 S C (2019~) with stop-seconds; the earlier Cal. 324 S C (2006–2019) has no stop-seconds. Do not leave it stopped long — set the time and push it back right away.',
            'Step 2: Turn the crown clockwise to advance the hour and minute hands. When the hour hand passes 12 o’clock and the date changes, that moment is midnight (a.m.).',
            'Step 3: Push the crown back to position 1, apply gentle pressure toward the case and screw it down clockwise (position 0). The seconds hand starts beating at 4 Hz immediately. If you turned the hands counter-clockwise back past midnight, the date does not follow backwards — re-set the date at position 2 if it is off.'
          ],
          nautInit: [
            'Step 1: Wind — at position 1 turn clockwise by hand (about 10 turns to start, up to 45 hours).',
            'Step 2: Time — pull to position 3, stop the seconds hand and set the time using the midnight date change.',
            'Step 3: Date — push to position 2, turn clockwise to set the date (never 21:00–00:30), then screw the crown down to position 0. If the hands were turned counter-clockwise back past midnight, check the date and re-set it here at position 2.',
            'Step 4: Finish — press the crown toward the case and screw it clockwise fully to position 0, and check the seconds hand runs.'
          ],
          nautPower: [
            'Step 1: The Nautilus dial has no power-reserve hand. This app calculates the remaining mainspring power on a 0–45 hour scale.',
            'Step 2: Fully wound it runs up to 45 hours (about two days). Each clockwise turn at position 1 adds about 2.4 hours, capped at 45 hours. (The 2.4-hour figure is an app educational estimate, not an official figure.)'
          ],
          nautBeat: [
            'Step 1: Caliber 26-330 S C is a 28,800 vph (4 Hz) high-frequency movement. Watch the seconds hand beat eight times per second.',
            'Step 2: The automatic rotor winds the mainspring as you wear it. Use manual winding at position 1 only to start a stopped watch.'
          ],
          nautLume: [
            'Step 1: Turn Lume on to darken the dial, and the white-green Super-LumiNova on the 12 baton indices and hour/minute hands glows green-white.',
            'Step 2: The seconds hand, date window and dial text do not glow. After charging in bright light the glow holds in the dark.'
          ]
        }
      },
      ja: {
        liveTitle: 'ノーチラス リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '120M · 45時間 · 4 Hz',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・日付調整', crown3: 'リューズ3段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・日付調整', crownS3: '3段・時刻調整',
        dateDanger: '今は午後9時〜午前0時30分（21:00〜00:30）の間です — この時間に日付を変えると、日送り機構が壊れることがあります。3段で時刻を安全な時間帯に移してから、2段で日付を合わせてください。',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（ねじ込み）です。反時計回りに緩めて1段でぜんまいを巻くか、2・3段に引いて日付・時刻を合わせます。',
        noWind: '反時計回りではぜんまいは巻かれません。1段で時計回りに回してください。',
        noDateCCW: '日付は2段で時計回りに回したときだけ変わります。反時計回りは効果がありません。',
        turnUnit: '回転', hourUnit: '時間', powerWord: 'パワーリザーブ', powerTag: '例',
        monthFmt: (m, d) => `${m}月${d}日`,
        hackNote: '3段では秒針が止まります — 秒針停止は後期型 Cal. 26-330 S C（2019〜）のみで、前期型 Cal. 324 S C（2006〜2019）は停止しません。長く止めたままにせず、時刻を合わせたらすぐ戻してください。',
        demoWord: 'デモ', modeAuto: '26-330 S C · 自動巻き', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        featN: {
          nautCrown0: 'スクリューダウン リューズの解除・ロック', nautWind: '1段・手巻き', nautDate: '2段・日付クイックセット',
          nautTime: '3段・秒針停止＋時刻合わせ', nautInit: '初回設定の順序', nautPower: 'パワーリザーブ（35〜45時間）',
          nautBeat: '4 Hz 秒針（28,800 vph）', nautLume: 'スーパールミノバ夜光'
        },
        featX: {
          nautCrown0: ['反時計で解除・時計回りでロック', 'スクリューダウン — 使用後はケース側へ押しながら時計回りに締めます（120m）'],
          nautWind: ['1段・時計回り', '時計回りに約10回転で始動、最大45時間 — 反時計回りでは巻けません'],
          nautDate: ['2段・時計回り', '時計回りに回して日付を合わせます（21:00〜00:30は禁止）'],
          nautTime: ['3段・秒針停止（後期型）', '後期型 Cal. 26-330 S C（2019〜）は3段で秒針が止まります — 時計回りで時・分針が進みます。前期型 Cal. 324 S C は秒針停止なし'],
          nautInit: ['1段 → 3段 → 2段', '初めて装着する前に：手巻き（約10回転）→ 3段で時刻（0時基準）→ 2段で日付の順に合わせます'],
          nautPower: ['35〜45時間', '満巻きで最大45時間 — 1段の1回転で約2.4時間ずつ上がります（アプリの教育用推定値・公式数値ではありません）'],
          nautBeat: ['8ステップ・4 Hz', '秒針が1秒に8回刻みます — 28,800回/時の高振動ムーブメント'],
          nautLume: ['ホワイトグリーン スーパールミノバ', '12個のインデックスと時・分針の蓄光塗料が暗所で緑白に光ります']
        },
        caps: {
          nautCrown0: [
            'ステップ1：リューズはスクリューダウン（ねじ込み）式です。ロックを外すときは反時計回りに緩めて1段に引きます。濡れた手や水中では操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 120m（12 bar）防水が有効になります。'
          ],
          nautWind: [
            'ステップ1：リューズを緩めて1段のまま時計回りにゆっくり回し、ぜんまいを巻きます。止まっていた時計は約10回転で始動し、最大約45時間まで巻けます。反時計回りでは巻けません。',
            'ステップ2：パワーリザーブは最小35時間〜最大45時間です。1回転で約2.4時間上がり、45時間を超えません。（1回転2.4時間は45時間を約19回転で割ったアプリの教育用推定値で、公式数値ではありません。）'
          ],
          nautDate: [
            'ステップ1：リューズを緩めて2段（1つ目のノッチ）へ引き出します。午後9時（21:00）〜午前0時30分（00:30）の間は日付を変えないでください — 日送り機構が壊れる原因になります。',
            'ステップ2：リューズを時計回りに回して日付を合わせます。反時計回りでは日付は変わりません。',
            'ステップ3：日付を合わせたらリューズを1段に戻し、時計回りに締めます（0段）。'
          ],
          nautTime: [
            'ステップ1：リューズを3段（2つ目のノッチ）まで引き出すと、秒針がその場で止まります（秒針停止・ハッキング）。この実演は秒針停止のある後期型 Cal. 26-330 S C（2019〜）基準で、前期型 Cal. 324 S C（2006〜2019）は秒針停止がありません。長く止めたままにせず、合わせたらすぐ戻してください。',
            'ステップ2：リューズを時計回りに回すと時・分針が進みます。時針が12時を過ぎて日付が変わる瞬間が0時（午前）です — この基準で午前・午後を合わせます。',
            'ステップ3：時刻を合わせたらリューズを1段に戻し、ケース側へ軽く押しながら時計回りに最後まで締めます（0段）。秒針がすぐに4 Hzで動き始めます。針を反時計回りに回して0時を越えて戻すと日付は戻らないため、ずれた場合は2段で日付を合わせ直してください。'
          ],
          nautInit: [
            'ステップ1：巻き上げ — 1段で時計回りに手巻きでぜんまいを巻きます（約10回転で始動、最大45時間）。',
            'ステップ2：時刻 — 3段に引いて秒針を止め、日付が変わる瞬間を0時として時刻を合わせます。',
            'ステップ3：日付 — 2段に戻し、時計回りに日付を合わせ（21:00〜00:30は禁止）、リューズを0段まで締めます。針を反時計回りに回して0時を越えて戻した場合は日付を確認し、ずれていればこの2段で合わせ直してください。',
            'ステップ4：仕上げ — リューズをケース側へ押しながら時計回りに最後まで（0段）締め、秒針が動くか確認します。'
          ],
          nautPower: [
            'ステップ1：ノーチラスの文字盤にはパワーリザーブ針がありません。このアプリではぜんまいの残量を0〜45時間で計算して表示します。',
            'ステップ2：満巻きで最大45時間（約2日）動きます。1段で時計回りに1回転巻くごとに約2.4時間上がり、45時間を超えません。（2.4時間はアプリの教育用推定値で、公式数値ではありません。）'
          ],
          nautBeat: [
            'ステップ1：Cal. 26-330 S C は28,800回/時（4 Hz）の高振動ムーブメントです。秒針が1秒に8回刻むのを確認してください。',
            'ステップ2：自動巻きのローターが着用中の腕の動きでぜんまいを巻きます。手巻きは止まっている時計の始動にだけ使います。'
          ],
          nautLume: [
            'ステップ1：夜光をオンにすると文字盤が暗くなり、12個のバトンインデックスと時・分針のホワイトグリーン スーパールミノバが緑白に光ります。',
            'ステップ2：秒針・日付窓・文字盤の文字は光りません。明るい光を十分に当てると暗所で光が持続します。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서: 0단 잠금 → 1단 감기 → 날짜 → 시각 → 처음 순서 → 고유 특징 → 야광 */
    const NAUT_FEATURES = {
      sat: [
        { id: 'nautCrown0', key: 'Screw-down', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'nautWind', key: 'Crown 1', steps: [
          { crown: 1, dur: 1800 },
          { crown: 1, wind: 10, dur: 2400 }
        ] },
        { id: 'nautDate', key: 'Crown 2 · CW', steps: [
          { crown: 2, dateBy: 0, dur: 1800 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dateBy: 0, dur: 1800 }
        ] },
        { id: 'nautTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1600 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'nautInit', key: '1단 → 3단 → 2단', steps: [
          { crown: 1, wind: 10, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'nautPower', key: 'Power reserve', steps: [
          { power: 20, dur: 2200 },
          { power: 45, dur: 2200 }
        ] },
        { id: 'nautBeat', key: '4 Hz', steps: [
          { beat: true, dur: 2400 },
          { beat: false, dur: 1600 }
        ] }
      ],
      measure: [
        { id: 'nautLume', key: 'Super-LumiNova', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const NAUT = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 301.7, MIN0 = 50.0, SEC0 = 180.0;
      const MAX_H = 45;
      const st = {
        crownPos: 0,      // 0 잠금 · 1 수동 감기 · 2 날짜 · 3 시각(초침 정지)
        dateAdd: 0,
        timeAddMin: 0,
        windTurns: 0,
        powerHours: 38,
        hackBaseMs: null,
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return NAUT_I18N[lang] || NAUT_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (NAUT_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || NAUT_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (NAUT_I18N.ko.caps[id] && NAUT_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(NAUT_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#nautStage .naut-svg'),
          h: q('nautHourHand'), m: q('nautMinHand'), s: q('nautSecHand'),
          date: q('nautDate'),
          adjDate: q('nautAdjDate'), adjCrown: q('nautAdjCrownV'), adjPower: q('nautAdjPower'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = q('nautHotCrown'), gc = q('nautGlowCrown');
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
        for (const k in NAUT_FEATURES) { if (NAUT_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('nautilus')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'nautTime' : 'nautDate');
      }
      function initHotspotBind() {
        const hc = q('nautHotCrown');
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
            els.date.textContent = txt;
            els.date.setAttribute('textLength', txt.length > 1 ? '56' : '28');
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'nautilus') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeDate') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        document.querySelectorAll('#nautCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('nautCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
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

      /* ── 용두: 0 잠금 · 1 수동 감기 · 2 날짜(시계 방향 · 21:00~00:30 금지) · 3 초침 정지+시각 ── */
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
          /* v77 M08: 1바퀴 +2.4h는 앱 교육용 추정치(45h ÷ 약 19바퀴) — 공식 수치 아님 */
          if (dir > 0) { st.windTurns += 1; st.powerHours = Math.min(MAX_H, st.powerHours + 2.4); } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          /* 2단: 시계 방향(dir>0)에서만 날짜 +1일, 21:00~00:30 금지 시간대는 공통 wbConfirm */
          if (dir > 0) {
            const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
            if (!dateChangeGuard('nautilus', nowDate().getHours() + nowDate().getMinutes() / 60, T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) {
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
        st.powerHours = 38;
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
        const list = NAUT_FEATURES[activeCat] || [];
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
        if (stp.wind) { const n = (typeof stp.wind === 'number') ? stp.wind : 1; st.windTurns += n; st.powerHours = Math.min(MAX_H, st.powerHours + n * 2.4); }   /* v77 M08: 2.4h/바퀴 = 앱 교육용 추정치 */
        if (typeof stp.power === 'number') st.powerHours = Math.max(0, Math.min(MAX_H, stp.power));
        if (typeof stp.lume === 'boolean') syncLume(stp.lume);
        const stageEl = document.getElementById('nautStage');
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
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 38;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('nautStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 38;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('nautStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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

    /* v76: 노틸러스 전용 직접 조작 버튼 라우터 */
    function nautilusCall(fn, arg) {
      if (NAUT && typeof NAUT[fn] === 'function') NAUT[fn](arg);
    }

    /* v76: 노틸러스 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastNaut: '지금 착용 중인 파텍필립 노틸러스 5711/1A-010입니다',
      msHintNaut: '용두 0~3단',
      nautCatCrown: '용두·날짜·시각', nautCatPower: '파워리저브·초침', nautCatLume: '야광',
      ariaHotCrownNaut: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 회전',
      nautAdjDate: '날짜', nautAdjCrown: '용두', nautAdjPowerL: '파워리저브',
      nautAdjWaterL: '방수 / 유리', nautAdjWaterV: '120m · 사파이어',
      nautAdjNote: '용두는 위 0~3단 버튼으로 단수를 고르고, 1단 수동 감기(시계 방향 · 약 10바퀴로 시동 · 최대 45시간, 반시계 무동작) · 2단 날짜 퀵셋(시계 방향, 밤 9시~새벽 12시 30분 21:00~00:30 금지) · 3단 초침 정지+시각 맞추기(시계 방향으로 시·분침 전진)에서 회전 버튼으로 조작합니다. 초침 정지는 후기형 Cal. 26-330 S C(2019~)만 지원하며 전기형 Cal. 324 S C(2006~2019)는 없습니다. 1단 감기 1바퀴 약 2.4시간은 앱 교육용 추정치(공식 수치 아님)입니다.',
      nautWarnTitle: '스크류다운 용두를 0단까지 꼭 잠그세요 (120m)',
      nautWarnBody: '120m(12 bar) 방수는 스크류다운 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요. 스틸 브레이슬릿은 땀·바닷물·먼지를 민물에 적신 부드러운 천으로 닦고 마른 천으로 건조하며, 온천·사우나의 뜨거운 김과 유황, 강한 자성(스마트폰·스피커 등)·충격은 피하고 정기 점검은 파텍필립 공식 서비스센터에서 받으세요.',
      nautChk1T: '스크류다운 용두 0단 잠금 확인 (120m)', nautChk1D: '입수·세척 전에 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠갔는지 확인',
      nautChk2T: '스틸 브레이슬릿 세척 (민물)', nautChk2D: '땀·먼지·바닷물을 민물에 적신 부드러운 천으로 닦고, 브레이슬릿은 부드러운 솔로 세척 후 건조',
      nautChk3T: '방수 점검 (연 1회 · 공식 서비스센터)', nautChk3D: '개스킷·용두 나사·케이스백 상태 점검 — 파텍필립 공식 서비스센터',
      nautChk4T: '오버홀 · 정기 서비스 (5~8년 주기)', nautChk4D: '무브먼트 분해 청소·급유·조정, 케이스 연마·방수 성능 확인 — 전기형 Cal. 324 S C(초침 정지 없음) / 후기형 Cal. 26-330 S C(초침 정지) 구분',
      nautSpecTitle: 'Nautilus 5711/1A-010 (Cal. 26-330 S C) 스펙',
      nautSpecMoveV: 'Cal. 26-330 S C 오토매틱(2019~ 후기형 · 초침 정지) / 전기형 2006~2019 Cal. 324 S C(초침 정지 없음) · 21K 골드 센트럴 로터 · 4 Hz (28,800 vph) · 30석 · 212부품',
      nautSpecPRV: '최소 35시간 ~ 최대 45시간',
      nautSpecCaseV: '스테인리스 스틸 40mm (10-4시 방향) · 두께 8.3mm · 사파이어 크리스털 케이스백 · 스크류다운 용두',
      nautSpecWRV: '120m (12 bar) / 사파이어 크리스털',
      nautSpecDialV: '블루→블랙 그라데이션 · 수평 엠보싱 패턴 · 18K 화이트 골드 바통 인덱스(야광) · 3시 날짜 창',
      nautSpecBraceV: '스테인리스 스틸 노틸러스 브레이슬릿 · 폴딩 클래스프',
      nautSpecFuncV: '시·분·스윕 초침(4 Hz) · 날짜 · 초침 정지(후기형 26-330 S C만) · 파텍필립 씰'
    });
    Object.assign(I18N.en, {
      toastNaut: 'Patek Philippe Nautilus 5711/1A-010 is the watch on your wrist now',
      msHintNaut: 'Crown 0–3',
      nautCatCrown: 'Crown · Date · Time', nautCatPower: 'Power reserve · Seconds', nautCatLume: 'Lume',
      ariaHotCrownNaut: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      nautAdjDate: 'Date', nautAdjCrown: 'Crown', nautAdjPowerL: 'Power reserve',
      nautAdjWaterL: 'Water resistance / Glass', nautAdjWaterV: '120 m · sapphire',
      nautAdjNote: 'Pick a crown position with the 0–3 buttons above. Position 1 manual winding (clockwise · about 10 turns to start · up to 45 h, counter-clockwise does nothing) · position 2 quick-set date (clockwise; never 21:00–00:30) · position 3 stop-seconds + time setting (clockwise advances the hands). Stop-seconds is supported only by the later Cal. 26-330 S C (2019~); the earlier Cal. 324 S C (2006–2019) has none. About 2.4 h per winding turn is an app educational estimate, not an official figure.',
      nautWarnTitle: 'Always screw the crown fully to position 0 (120 m)',
      nautWarnBody: '120 m (12 bar) water resistance is guaranteed only with the screw-down crown fully locked at position 0. Never operate the crown while wet or underwater. Clean the steel bracelet with a soft cloth moistened with fresh water and dry with a soft cloth; avoid hot spa or sauna steam, sulphur, strong magnetism (phones, speakers) and shocks, and have the watch serviced by an authorised Patek Philippe service centre.',
      nautChk1T: 'Screw-down crown fully locked at 0 (120 m)', nautChk1D: 'Before entering water or cleaning, check the crown is pressed in and screwed clockwise fully home',
      nautChk2T: 'Steel bracelet cleaning (fresh water)', nautChk2D: 'Wipe sweat, dust and sea water with a soft cloth moistened with fresh water; clean the bracelet with a soft brush and dry',
      nautChk3T: 'Water-resistance check (yearly · authorised service centre)', nautChk3D: 'Gaskets, crown thread and case back — Patek Philippe service centre',
      nautChk4T: 'Overhaul · regular service (every 5–8 years)', nautChk4D: 'Movement cleaning, lubrication, adjustment, case polishing and water-resistance check — earlier Cal. 324 S C (no stop-seconds) / later Cal. 26-330 S C (stop-seconds) differ',
      nautSpecTitle: 'Nautilus 5711/1A-010 (Cal. 26-330 S C) specs',
      nautSpecMoveV: 'Cal. 26-330 S C automatic (2019~ later · stop-seconds) / 2006–2019 earlier Cal. 324 S C (no stop-seconds) · 21K gold central rotor · 4 Hz (28,800 vph) · 30 jewels · 212 parts',
      nautSpecPRV: 'Min. 35 hours – max. 45 hours',
      nautSpecCaseV: 'Stainless steel 40 mm (10–4 o’clock) · 8.3 mm thick · sapphire-crystal case back · screw-down crown',
      nautSpecWRV: '120 m (12 bar) / sapphire crystal',
      nautSpecDialV: 'Blue-to-black gradation · horizontal embossed pattern · 18K white gold baton indices (luminous) · date at 3 o’clock',
      nautSpecBraceV: 'Stainless steel Nautilus bracelet · fold-over clasp',
      nautSpecFuncV: 'Hours, minutes, sweep seconds (4 Hz) · date · stop-seconds (later 26-330 S C only) · Patek Philippe Seal'
    });
    Object.assign(I18N.ja, {
      toastNaut: '現在着用中のパテック フィリップ ノーチラス 5711/1A-010です',
      msHintNaut: 'リューズ 0〜3段',
      nautCatCrown: 'リューズ・日付・時刻', nautCatPower: 'パワーリザーブ・秒針', nautCatLume: '夜光',
      ariaHotCrownNaut: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      nautAdjDate: '日付', nautAdjCrown: 'リューズ', nautAdjPowerL: 'パワーリザーブ',
      nautAdjWaterL: '防水・ガラス', nautAdjWaterV: '120m・サファイア',
      nautAdjNote: 'リューズは上の0〜3段ボタンで段を選びます。1段手巻き（時計回り・約10回転で始動・最大45時間、反時計回りは無効）・2段日付クイックセット（時計回り、21:00〜00:30は禁止）・3段秒針停止＋時刻合わせ（時計回りで時・分針が進む）で回転ボタンを使って操作します。秒針停止は後期型 Cal. 26-330 S C（2019〜）のみで前期型 Cal. 324 S C（2006〜2019）にはありません。1回転あたり約2.4時間はアプリの教育用推定値（公式数値ではありません）です。',
      nautWarnTitle: 'スクリューダウン リューズを0段まで必ず締めてください（120m）',
      nautWarnBody: '120m（12 bar）防水はスクリューダウン リューズが0段に完全に締まっているときだけ保証されます。濡れた状態や水中でリューズを操作しないでください。スチールブレスレットは汗・海水・汚れを真水に濡らした柔らかい布で拭き、乾いた布で乾かします。温泉・サウナの熱い蒸気や硫黄、強い磁気（スマホ・スピーカーなど）・衝撃を避け、定期点検はパテック フィリップ正規サービスセンターで受けてください。',
      nautChk1T: 'スクリューダウン リューズ0段ロック確認（120m）', nautChk1D: '入水・洗浄の前にリューズをケース側へ押しながら時計回りに最後まで締めたか確認',
      nautChk2T: 'スチール ブレスレット洗浄（真水）', nautChk2D: '汗・埃・海水は真水に濡らした柔らかい布で拭き、ブレスレットは柔らかいブラシで洗って乾燥',
      nautChk3T: '防水点検（年1回・正規サービスセンター）', nautChk3D: 'パッキン・リューズねじ・ケースバックの状態を点検 — パテック フィリップ正規サービスセンター',
      nautChk4T: 'オーバーホール・定期点検（5〜8年ごと）', nautChk4D: 'ムーブメントの分解洗浄・給油・調整、ケースの研磨・防水性能の確認 — 前期型 Cal. 324 S C（秒針停止なし）／後期型 Cal. 26-330 S C（秒針停止）を区別',
      nautSpecTitle: 'ノーチラス 5711/1A-010（Cal. 26-330 S C）仕様',
      nautSpecMoveV: 'Cal. 26-330 S C 自動巻き（2019〜後期型・秒針停止）／前期型 2006〜2019 Cal. 324 S C（秒針停止なし）・21Kゴールド センターローター・4 Hz（28,800 vph）・30石・212部品',
      nautSpecPRV: '最小35時間〜最大45時間',
      nautSpecCaseV: 'ステンレススティール 40mm（10-4時方向）・厚さ8.3mm・サファイアケースバック・スクリューダウン リューズ',
      nautSpecWRV: '120m（12 bar）/ サファイアクリスタル',
      nautSpecDialV: 'ブルー→ブラック グラデーション・水平エンボス模様・18Kホワイトゴールド バトンインデックス（夜光）・3時位置デイト',
      nautSpecBraceV: 'ステンレススティール ノーチラス ブレスレット・フォールディングクラスプ',
      nautSpecFuncV: '時・分・スイープ秒針（4 Hz）・日付・秒針停止（ハッキング）・パテック フィリップ シール'
    });
