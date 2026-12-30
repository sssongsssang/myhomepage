// Watch Box v72 — watches/moonwatch.js: Omega Speedmaster Moonwatch Professional (3861) 전용 로직·데이터


    /* ══════════════════════════════════════════════════════════
       v47 — Step 4: 오메가 스피드마스터 문워치 프로페셔널 (310.30.42.50.01.001 · Cal. 3861)
       공식 USER MANUAL 1:1 — A(2시) 시작·정지 · B(4시) 리셋(정지 상태에서만) ·
       용두 0단 수동 와인딩(파워리저브 50h) / 1단 시각 설정(스톱세컨즈)
       ══════════════════════════════════════════════════════════ */
    const MOON_I18N = {
      ko: {
        liveTitle: '문워치 실시간 작동 중',
        capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '스피드마스터 · 50시간', heroPrefix: '스피드마스터', hourShort: '시간', demoWord: '시연', modeAuto: '3861 · 수동', modeBadgeSet: '용두 · 시각', modeBadgeChrono: '크로노 · 작동', livePill: '실시간', manualPill: '수동',
        crown0: '용두 0단 · 수동 감기', crown1: '용두 1단 · 시각 조정',
        crownS0: '0단 · 수동 감기', crownS1: '1단 · 시각 조정',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', exTag: '예시',
        turnUnit: '바퀴', powerWord: '파워', crownWord: '용두', posUnit: '단',
        runWord: '작동 중', stopWord: '정지',
        windingMsg: '용두 0단에서는 시계 방향으로 돌려야 태엽이 감깁니다. 반시계 방향은 감기지 않습니다.',
        chronoRunningWarn: '크로노그래프가 작동 중입니다 — 먼저 A(2시) 푸셔로 정지한 뒤 B(4시) 푸셔로 리셋하세요. 작동 중에는 리셋 푸셔를 절대 누르지 마세요.',
        manualTitle: '직접 조작 · 문워치', manualCap: 'A(2시) 시작·정지 · B(4시) 리셋 · 용두 0단(위치1) 수동 와인딩 / 1단(위치2) 시각 설정',
        manualLog: '직접 조작 모드입니다. A·B 푸셔와 용두로 크로노그래프·시각을 조작해 보세요.',
        logStart: (s) => `A 시작 → ${s}`, logStop: (s) => `A 정지 → ${s}`, logReset: 'B 리셋 → 크로노그래프 0',
        logCrown: (n) => (n === 1 ? '용두 1단 (시각 설정) · 스몰 세컨즈 정지' : '용두 0단 (수동 와인딩)'),
        logWind: (n, p) => `수동 와인딩 ${n}회차 · 파워 ${p}h`,
        logTime: (d) => `시각 조정 ${d > 0 ? '+' : ''}${d}분`,
        logWarn: '작동 중 리셋 푸셔 — 동작하지 않음 (정지 후 리셋)',
        mState: (run, e, crown, p) => `${run ? '작동 중' : '정지'} ${e} · 용두 ${crown}단 · 파워 ${p}h`,
        featN: {
          moonChrono: '크로노그래프 시작·정지', moonReset: '크로노그래프 리셋',
          moonCounters: '30분·12시간 카운터', moonTachymeter: '타키미터 속도 측정',
          moonWind: '0단(위치1) · 수동 와인딩', moonTime: '1단(위치2) · 시각 설정 (스톱세컨즈)', moonPower: '50시간 파워리저브',
          moonLume: 'Super-LumiNova 야광', moonWater: '50m 방수 · 푸셔 주의', moonService: '오버홀 5~8년 · 관리'
        },
        featX: {
          moonChrono: ['A · 2시 푸셔', '2시 방향 START/STOP 푸셔를 누를 때마다 중앙 초침이 시작·정지합니다'],
          moonReset: ['B · 4시 푸셔', '정지 상태에서 4시 방향 리셋 푸셔를 누르면 모든 크로노그래프 바늘이 0으로 돌아갑니다'],
          moonCounters: ['3시 · 6시 · 9시 원', '3시 원은 스톱워치 분(최대 30분) · 6시 원은 스톱워치 시간(최대 12시간) · 9시 원은 평소 도는 현재 초'],
          moonTachymeter: ['1km 구간 · 7~60초', '1km를 달린 시간(초)을 재면 크로노 초침이 가리키는 타키미터 눈금이 평균 속도(km/h)입니다'],
          moonWind: ['0단 · 시계 방향', '용두가 눌린 0단에서 시계 방향으로 돌려 태엽을 감습니다 (반시계는 감기지 않음 · 힘주지 말 것)'],
          moonTime: ['1단 · 초침 정지', '용두를 1단으로 뽑으면 9시 스몰 세컨즈가 멈추고, 양방향으로 돌려 시각을 맞춥니다'],
          moonPower: ['파워리저브 50시간', '완전히 감으면 약 50시간 작동 — 하루 한 번 같은 시각에 감는 것이 좋습니다'],
          moonLume: ['Super-LumiNova', '인덱스와 시·분침의 Super-LumiNova 도료가 발광합니다'],
          moonWater: ['5 bar (50m)', '푸셔와 용두는 물속에서 조작 금지 — 사용 후 용두는 0단에 눌러 방수를 유지합니다'],
          moonService: ['5~8년', '오메가 공식 서비스센터에서 5~8년마다 정기 점검(오버홀)을 받습니다']
        },
        caps: {
          moonChrono: [
            '1단계: 2시 방향 START/STOP 푸셔(A)를 누르면 중앙 크로노그래프 초침이 움직이기 시작합니다. 9시 스몰 세컨즈는 계속 시간을 보여 줍니다.',
            '2단계: 다시 누르면 그 자리에서 정지합니다 — 한 번 누를 때마다 시작과 정지가 번갈아 동작하고, 정지한 뒤에도 경과 시간은 그대로 표시됩니다.'
          ],
          moonReset: [
            '1단계: A(2시) 푸셔를 누르면 크로노그래프가 시작됩니다. 중앙 초침·30분·12시간 카운터가 경과 시간을 재기 시작합니다.',
            '2단계: A(2시) 푸셔를 다시 누르면 그 자리에서 정지합니다. 정지한 뒤에도 경과 시간은 그대로 표시됩니다.',
            '3단계: 정지 상태에서 B(4시) 리셋 푸셔를 누르면 중앙 초침·30분 카운터·12시간 카운터가 모두 0으로 돌아갑니다. 작동 중에 리셋 푸셔를 누르면 무브먼트에 무리가 가니 절대 누르지 마세요(0으로 돌아가지 않으면 억지로 누르지 말고 오메가 서비스센터에서 점검).'
          ],
          moonCounters: [
            '1단계: 지금 빛나는 3시 원은 스톱워치의 분 — 스톱워치로 잰 분을 최대 30분까지 셉니다 (30분에 한 바퀴, 1분에 12°).',
            '2단계: 이번엔 6시 원, 스톱워치의 시간 — 잰 시간을 최대 12시간까지 셉니다 (12시간에 한 바퀴, 1시간에 30°).',
            '3단계: 마지막 9시 원은 평소 도는 현재 초 — 스톱워치를 쓰지 않을 때도 늘 지금 초를 보여 줍니다.'
          ],
          moonTachymeter: [
            '1단계: 1km 구간을 지날 때 A(2시)를 눌러 시작하고, 도착하면 정지합니다. 30초에 도착하면 초침이 타키미터 눈금 120을 가리켜 평균 120km/h입니다.',
            '2단계: 타키미터 눈금은 약 7초에서 60초 사이의 짧은 측정에 쓸 수 있습니다 — 60초에 도착하면 눈금 60(시속 60km/h)을 읽습니다.'
          ],
          moonWind: [
            '1단계: 용두가 눌린 0단에서 용두를 시계 방향으로 천천히 돌리면 태엽이 감깁니다. 반시계 방향으로는 감기지 않습니다.',
            '2단계: 손으로 감을 때는 저항이 느껴지면 멈추세요 — 끝까지 감긴 상태에서 더 돌리면 안 됩니다(DO NOT FORCE).',
            '3단계: 완전히 감으면 파워리저브 약 50시간입니다. 매일 한 번 정해진 시각에 감는 습관이면 충분합니다.'
          ],
          moonTime: [
            '1단계: 용두를 1단으로 뽑으면 9시 스몰 세컨즈가 그 자리에서 멈춥니다(스톱세컨즈).',
            '2단계: 용두를 시계 방향·반시계 방향 어느 쪽으로 돌려도 시·분침이 움직입니다 — 기준 시각에 맞춰 초를 맞춥니다.',
            '3단계: 기준 시각의 0초에 맞춰 용두를 케이스 쪽으로 끝까지 눌러 0단으로 넣으면 방수와 함께 시계가 다시 움직입니다.'
          ],
          moonPower: [
            '1단계: 완전히 감긴 상태(50시간) — 파워리저브는 약 50시간입니다.',
            '2단계: 25시간 — 남은 파워가 절반으로 줄었습니다. 오토매틱이 아닌 수동 와인딩이므로 멈추기 전에 감아 주세요.',
            '3단계: 5시간 — 거의 멈춘 상태입니다. 멈추기 전에 용두 0단에서 시계 방향으로 다시 감아 주세요.'
          ],
          moonLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 인덱스와 시·분침의 Super-LumiNova가 초록빛으로 빛납니다. 시·분침의 야광부와 12시 방향의 막대·두 점 마커도 함께 발광합니다 — 크로노 초침과 서브다이얼 바늘은 야광이 없습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 밝은 빛에 몇 분 충전하면 어두운 곳에서 빛나고 서서히 어두워집니다. Super-LumiNova는 방사성 물질이 없는 무해한 축광 도료입니다.'
          ],
          moonWater: [
            '1단계: 방수는 5 bar(50m)입니다. 용두가 0단에 완전히 눌려 있을 때만 방수가 보장됩니다.',
            '2단계: 크로노그래프 푸셔와 용두는 물속에서 조작하지 마세요 — 물이 무브먼트로 들어갈 수 있습니다.',
            '3단계: 바닷물에 닿은 뒤에는 민물로 헹구고, 온천·사우나의 뜨거운 김과 화학제품은 피하세요. 방수 점검은 연 1회 공식 서비스센터에서 받습니다.'
          ],
          moonService: [
            '1단계: 오메가는 사용 환경에 따라 5~8년마다 정기 정비(오버홀)를 권장합니다 — 정확도와 방수 성능을 유지하기 위해서입니다.',
            '2단계: 분해 청소·급유·조정과 개스킷 교체, 방수 점검을 오메가 공식 서비스센터에서 받으세요.',
            '3단계: 충격·강한 자기장·극한 온도를 피하고, 보증 기간은 구매일로부터 5년입니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Moonwatch running live', capIdle: 'Tap a feature card above to see each step explained here.',
        heroStatus: 'SPEEDMASTER · 50H', heroPrefix: 'SPEEDMASTER', hourShort: 'H', demoWord: 'Demo', modeAuto: '3861 · MANUAL', modeBadgeSet: 'CROWN · SET', modeBadgeChrono: 'CHRONO · RUN', livePill: 'LIVE', manualPill: 'MANUAL',
        crown0: 'Crown 0 · Manual winding', crown1: 'Crown 1 · Time setting',
        crownS0: '0 · Manual winding', crownS1: '1 · Time setting',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', exTag: 'Example', turnUnit: 'turns', powerWord: 'Power', crownWord: 'Crown', posUnit: '',
        runWord: 'Running', stopWord: 'Stopped',
        windingMsg: 'At position 0 turn the crown forward (clockwise) to wind. Turning counter-clockwise does not wind the watch.',
        chronoRunningWarn: 'The chronograph is running — stop it with the A pusher (2 o’clock) first, then reset with the B pusher (4 o’clock). Never press the reset pusher while running.',
        manualTitle: 'Hands-on · Moonwatch', manualCap: 'A (2 o’clock) start · stop · B (4 o’clock) reset · crown 0 (pos. 1) manual winding / 1 (pos. 2) time setting',
        manualLog: 'Hands-on mode. Use the A · B pushers and the crown to operate the chronograph and set the time.',
        logStart: (s) => `A start → ${s}`, logStop: (s) => `A stop → ${s}`, logReset: 'B reset → chronograph 0',
        logCrown: (n) => (n === 1 ? 'Crown position 1 (time setting) · small seconds stopped' : 'Crown position 0 (manual winding)'),
        logWind: (n, p) => `Manual winding turn ${n} · power ${p}h`,
        logTime: (d) => `Time setting ${d > 0 ? '+' : ''}${d} min`,
        logWarn: 'Reset pusher while running — no action (reset after stopping)',
        mState: (run, e, crown, p) => `${run ? 'Running' : 'Stopped'} ${e} · crown ${crown} · power ${p}h`,
        featN: {
          moonChrono: 'Chronograph start · stop', moonReset: 'Chronograph reset',
          moonCounters: '30-minute · 12-hour counters', moonTachymeter: 'Tachymeter speed',
          moonWind: '0 (pos. 1) · manual winding', moonTime: '1 (pos. 2) · time setting (stop-seconds)', moonPower: '50-hour power reserve',
          moonLume: 'Super-LumiNova', moonWater: '50 m water resistance · pusher care', moonService: 'Overhaul every 5–8 years'
        },
        featX: {
          moonChrono: ['A · 2 o’clock pusher', 'Each press of the START/STOP pusher at 2 o’clock starts and stops the central chronograph hand'],
          moonReset: ['B · 4 o’clock pusher', 'With the chronograph stopped, the reset pusher at 4 o’clock returns all chronograph hands to zero'],
          moonCounters: ['3 · 6 · 9 o’clock circles', '3 o’clock = stopwatch minutes (up to 30 min) · 6 o’clock = stopwatch hours (up to 12 h) · 9 o’clock = regular running seconds'],
          moonTachymeter: ['1 km interval · 7–60 s', 'Time 1 km and the tachymeter scale read by the chronograph hand gives the average speed in km/h'],
          moonWind: ['Position 0 · clockwise', 'With the crown pushed in at position 0, turn it forward to wind (counter-clockwise does not wind · do not force)'],
          moonTime: ['Position 1 · stop-seconds', 'Pull the crown to position 1: the small seconds at 9 o’clock stops; turn either way to set the time'],
          moonPower: ['50-hour power reserve', 'Fully wound it runs about 50 hours — wind it once a day at the same time'],
          moonLume: ['Super-LumiNova', 'The indices and the hour and minute hands glow with Super-LumiNova'],
          moonWater: ['5 bar (50 m)', 'Never use the pushers or crown in water — push the crown home to position 0 after use'],
          moonService: ['5–8 years', 'Have your watch serviced at an authorised OMEGA service centre every 5 to 8 years']
        },
        caps: {
          moonChrono: [
            'Step 1: Press the START/STOP pusher (A) at 2 o’clock and the central chronograph hand starts moving. The small seconds at 9 o’clock keeps showing the time.',
            'Step 2: Press it again to stop the hand where it is — each press alternates start and stop, and the elapsed time stays displayed while stopped.'
          ],
          moonReset: [
            'Step 1: Press the A pusher (2 o’clock) to start the chronograph. The central seconds hand, 30-minute counter and 12-hour counter begin timing.',
            'Step 2: Press the A pusher (2 o’clock) again to stop it on the spot. The elapsed time stays displayed while stopped.',
            'Step 3: With the chronograph stopped, press the reset pusher (B) at 4 o’clock: the central hand, 30-minute counter and 12-hour counter all return to zero. Never press the reset pusher while it is running — that can damage the movement. If the hands do not return to zero, do not force the pusher; have it checked at an OMEGA service centre.'
          ],
          moonCounters: [
            'Step 1: The 3 o’clock circle now lit is the stopwatch minutes — it counts the minutes up to 30 (one turn per 30 minutes, 12° per minute).',
            'Step 2: Next, the 6 o’clock circle shows the stopwatch hours — it counts up to 12 hours (one turn per 12 hours, 30° per hour).',
            'Step 3: Last, the 9 o’clock circle is the regular running seconds — it always shows the current seconds, even when the stopwatch is not in use.'
          ],
          moonTachymeter: [
            'Step 1: Start the chronograph with A (2 o’clock) as you pass the 1 km mark and stop it on arrival. Arriving in 30 s, the hand reads 120 on the tachymeter — an average of 120 km/h.',
            'Step 2: The tachymeter scale works for short intervals of about 7 to 60 seconds — arriving in 60 s reads 60 (60 km/h).'
          ],
          moonWind: [
            'Step 1: With the crown pushed in at position 0, turn it forward slowly to wind the mainspring. Turning it counter-clockwise does not wind it.',
            'Step 2: Stop when you feel resistance — never keep turning a fully wound watch (DO NOT FORCE).',
            'Step 3: Fully wound, the power reserve is about 50 hours. Winding once a day at the same time is enough.'
          ],
          moonTime: [
            'Step 1: Pull the crown out to position 1 — the small seconds hand at 9 o’clock stops where it is (stop-seconds).',
            'Step 2: Turn the crown either way: the hour and minute hands move so you can set the reference time, including the seconds.',
            'Step 3: Push the crown fully home to position 0 on the reference time — water resistance is restored and the watch runs again.'
          ],
          moonPower: [
            'Step 1: Fully wound (50 hours) — the power reserve is about 50 hours.',
            'Step 2: 25 hours — half the reserve is left. This is a manual-winding watch, not automatic, so wind it before it stops.',
            'Step 3: 5 hours — almost stopped. Wind it again clockwise at crown position 0 before it stops.'
          ],
          moonLume: [
            'Step 1: Turn on lume: the dial darkens and the Super-LumiNova on the indices and hour and minute hands glows green. The luminous inserts of the hour and minute hands glow, as do the bar and two dots at 12 — the chronograph and subdial hands have no lume.',
            'Step 2: Turn off lume to return to the normal dial. Charge it in bright light for a few minutes and it glows in the dark, fading gradually. Super-LumiNova is a harmless, non-radioactive phosphorescent paint.'
          ],
          moonWater: [
            'Step 1: Water resistance is 5 bar (50 m) — guaranteed only with the crown pushed fully home at position 0.',
            'Step 2: Never operate the chronograph pushers or the crown under water — water can enter the movement.',
            'Step 3: After the sea, rinse in fresh water; avoid hot steam from hot springs and saunas and chemicals. Have water resistance tested once a year at a service centre.'
          ],
          moonService: [
            'Step 1: OMEGA recommends servicing (overhaul) every 5 to 8 years depending on use — to keep accuracy and water resistance.',
            'Step 2: Dismantling, cleaning, lubrication, adjustment, gasket replacement and a water-resistance test are done at an authorised OMEGA service centre.',
            'Step 3: Avoid shocks, strong magnetic fields and extremes of temperature. The warranty runs 5 years from the date of purchase.'
          ]
        }
      },
      ja: {
        liveTitle: 'ムーンウォッチ リアルタイム作動中', capIdle: '上の機能カードをタップすると、各手順の説明がここに表示されます。',
        heroStatus: 'スピードマスター · 50時間', heroPrefix: 'スピードマスター', hourShort: '時間', demoWord: 'デモ', modeAuto: '3861 · 手巻き', modeBadgeSet: 'リューズ・時刻', modeBadgeChrono: 'クロノ・作動', livePill: 'ライブ', manualPill: 'マニュアル',
        crown0: 'リューズ0段・手巻き', crown1: 'リューズ1段・時刻調整',
        crownS0: '0段・手巻き', crownS1: '1段・時刻調整',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', exTag: '例', turnUnit: '回転', powerWord: 'パワー', crownWord: 'リューズ', posUnit: '段',
        runWord: '作動中', stopWord: '停止',
        windingMsg: '0段ではリューズを時計回りに回すとぜんまいが巻けます。反時計回りでは巻けません。',
        chronoRunningWarn: 'クロノグラフが作動中です — 先にA（2時）プッシャーで停止してから、B（4時）プッシャーでリセットしてください。作動中はリセットプッシャーを絶対に押さないでください。',
        manualTitle: '直接操作・ムーンウォッチ', manualCap: 'A（2時）開始・停止 · B（4時）リセット · リューズ0段（位置1）手巻き / 1段（位置2）時刻合わせ',
        manualLog: '直接操作モードです。A・Bプッシャーとリューズでクロノグラフと時刻を操作してみてください。',
        logStart: (s) => `A 開始 → ${s}`, logStop: (s) => `A 停止 → ${s}`, logReset: 'B リセット → クロノグラフ 0',
        logCrown: (n) => (n === 1 ? 'リューズ1段（時刻合わせ）・スモールセコンド停止' : 'リューズ0段（手巻き）'),
        logWind: (n, p) => `手巻き ${n}回目 · パワー ${p}h`,
        logTime: (d) => `時刻調整 ${d > 0 ? '+' : ''}${d}分`,
        logWarn: '作動中のリセットプッシャー — 動作しません（停止後にリセット）',
        mState: (run, e, crown, p) => `${run ? '作動中' : '停止'} ${e} · リューズ ${crown}段 · パワー ${p}h`,
        featN: {
          moonChrono: 'クロノグラフ 開始・停止', moonReset: 'クロノグラフ リセット',
          moonCounters: '30分・12時間カウンター', moonTachymeter: 'タキメーター速度計測',
          moonWind: '0段（位置1）・手巻き', moonTime: '1段（位置2）・時刻合わせ（ストップセコンド）', moonPower: '50時間パワーリザーブ',
          moonLume: 'スーパールミノバ夜光', moonWater: '50m防水・プッシャー注意', moonService: 'オーバーホール5〜8年・管理'
        },
        featX: {
          moonChrono: ['A・2時プッシャー', '2時側のSTART/STOPプッシャーを押すたびに中央クロノ針が開始・停止します'],
          moonReset: ['B・4時プッシャー', '停止状態で4時側のリセットプッシャーを押すと、クロノグラフの針がすべて0に戻ります'],
          moonCounters: ['3時・6時・9時の円', '3時の円＝ストップウォッチの分（最大30分）・6時の円＝ストップウォッチの時（最大12時間）・9時の円＝普段も動く現在の秒'],
          moonTachymeter: ['1km区間・7〜60秒', '1kmを走った秒数を計ると、クロノ針が指すタキメーター目盛りが平均速度（km/h）です'],
          moonWind: ['0段・時計回り', '押し込んだ0段でリューズを時計回りに回してぜんまいを巻きます（反時計回りは巻けません・力で回さない）'],
          moonTime: ['1段・秒針停止', 'リューズを1段に引くと9時スモールセコンドが止まり、どちら向きにも回して時刻を合わせます'],
          moonPower: ['パワーリザーブ50時間', '満巻きで約50時間動きます — 毎日同じ時刻に一度巻くのがおすすめです'],
          moonLume: ['スーパールミノバ', 'インデックスと時針・分針のスーパールミノバが発光します'],
          moonWater: ['5 bar（50m）', '水中ではプッシャーとリューズを操作しない — 使用後はリューズを0段に押し込んで防水を保ちます'],
          moonService: ['5〜8年', 'オメガ正規サービスセンターで5〜8年ごとに定期点検（オーバーホール）を受けます']
        },
        caps: {
          moonChrono: [
            '1段階：2時側のSTART/STOPプッシャー（A）を押すと、中央クロノグラフ針が動き始めます。9時スモールセコンドはそのまま時刻を示し続けます。',
            '2段階：もう一度押すとその位置で停止します — 押すたびに開始と停止が交互に切り替わり、停止後も経過時間は表示されたままです。'
          ],
          moonReset: [
            '1段階：A（2時）プッシャーを押すとクロノグラフが開始します。中央針・30分カウンター・12時間カウンターが経過時間を計り始めます。',
            '2段階：A（2時）プッシャーをもう一度押すとその位置で停止します。停止後も経過時間は表示されたままです。',
            '3段階：停止状態でB（4時）リセットプッシャーを押すと、中央針・30分カウンター・12時間カウンターがすべて0に戻ります。作動中にリセットプッシャーを押すとムーブメントを傷めるので絶対に押さないでください（0に戻らないときは無理に押さず、オメガサービスセンターで点検を受けてください）。'
          ],
          moonCounters: [
            '1段階：いま光っている3時の円はストップウォッチの「分」— 計った分を最大30分まで数えます（30分で1周、1分で12°）。',
            '2段階：次は6時の円、ストップウォッチの「時」— 計った時間を最大12時間まで数えます（12時間で1周、1時間で30°）。',
            '3段階：最後の9時の円は普段も動く現在の秒 — ストップウォッチを使っていなくても、いつも今の秒を表示します。'
          ],
          moonTachymeter: [
            '1段階：1km区間に入ったらA（2時）で開始し、到着で停止します。30秒で到着すれば針はタキメーター目盛り120を指し、平均120km/hです。',
            '2段階：タキメーターは約7秒〜60秒の短い計測に使えます — 60秒で到着すれば目盛り60（時速60km/h）を読みます。'
          ],
          moonWind: [
            '1段階：押し込んだ0段でリューズを時計回りにゆっくり回すとぜんまいが巻けます。反時計回りでは巻けません。',
            '2段階：手で巻くときは抵抗を感じたら止めます — 満巻きの状態でさらに回してはいけません（DO NOT FORCE）。',
            '3段階：満巻きでパワーリザーブ約50時間です。毎日決まった時刻に一度巻けば十分です。'
          ],
          moonTime: [
            '1段階：リューズを1段に引くと、9時のスモールセコンドがその位置で止まります（ストップセコンド）。',
            '2段階：リューズは時計回り・反時計回りのどちらに回しても時針・分針が動きます — 基準時刻に合わせて秒を合わせます。',
            '3段階：基準時刻の0秒に合わせてリューズをケース側へ最後まで押し込み0段に戻すと、防水が回復して時計が再び動きます。'
          ],
          moonPower: [
            '1段階：満巻きの状態（50時間）— パワーリザーブは約50時間です。',
            '2段階：25時間 — 残りパワーが半分になりました。自動巻きではない手巻き式なので、止まる前に巻いてください。',
            '3段階：5時間 — ほぼ止まりかけています。止まる前にリューズ0段で時計回りに巻き直してください。'
          ],
          moonLume: [
            '1段階：夜光をオンにするとダイヤルが暗くなり、インデックスと時・分針のスーパールミノバが緑色に光ります。時・分針の夜光部と、12時位置のバーと2つのドットマーカーも発光します — クロノ針とサブダイヤル針には夜光はありません。',
            '2段階：夜光をオフにすると元のダイヤルに戻ります。明るい光に数分当てると暗所で光り、ゆっくり暗くなります。スーパールミノバは放射性物質を含まない無害な蓄光塗料です。'
          ],
          moonWater: [
            '1段階：防水は5 bar（50m）です。リューズが0段に完全に押し込まれているときだけ防水が保たれます。',
            '2段階：クロノグラフ プッシャーとリューズは水中で操作しないでください — ムーブメントに水が入るおそれがあります。',
            '3段階：海水に触れた後は真水ですすぎ、温泉・サウナの熱い蒸気や化学薬品は避けます。防水点検は年1回、正規サービスセンターで受けます。'
          ],
          moonService: [
            '1段階：オメガは使用環境に応じて5〜8年ごとの定期整備（オーバーホール）を推奨しています — 精度と防水性能を保つためです。',
            '2段階：分解洗浄・給油・調整、パッキン交換、防水点検はオメガ正規サービスセンターで受けます。',
            '3段階：衝撃・強い磁場・極端な温度を避けてください。保証期間はご購入日から5年間です。'
          ]
        }
      }
    };
        const MOON_FEATURES = {
      sat: [
        { id: 'moonChrono', key: 'A', steps: [
          { chrono: 'start', hot: 'A', dur: 3000 },
          { chrono: 'stop', hot: 'A', dur: 2400 }
        ] },
        { id: 'moonReset', key: 'B', steps: [
          { chrono: 'start', hot: 'A', dur: 1900 },
          { chrono: 'stop', hot: 'A', dur: 1300 },
          { chrono: 'reset', hot: 'B', dur: 2000 }
        ] },
        { id: 'moonCounters', key: '30m · 12h', steps: [
          /* v70 #5: 3단계 차례로 원형 링 점등 — 3시(스톱워치 분) → 6시(스톱워치 시간) → 9시(평소 도는 현재 초) */
          { chronoSet: 450000, ring: 'c30', dur: 2600 },
          { chronoSet: 16200000, ring: 'c12', dur: 2600 },
          { chronoSet: 0, ring: 'sec', dur: 2600 }
        ] },
        { id: 'moonTachymeter', key: 'km/h', steps: [
          { chronoSet: 30000, hot: 'A', dur: 2600 },
          { chronoSet: 60000, dur: 2600 }
        ] }
      ],
      set: [
        { id: 'moonWind', key: '0', steps: [
          { crown: 0, pr: 14, wind: true, dur: 2300 },
          { crown: 0, wind: true, dur: 2300 },
          { crown: 0, wind: true, dur: 2500 }
        ] },
        { id: 'moonTime', key: '1', steps: [
          { crown: 1, dur: 2100 },
          { crown: 1, timeBy: 17, dur: 2500 },
          { crown: 0, dur: 2100 }
        ] },
        { id: 'moonPower', key: '50h', steps: [
          { pr: 50, dur: 2200 },
          { pr: 25, dur: 2300 },
          { pr: 5, dur: 2300 }
        ] }
      ],
      measure: [
        { id: 'moonLume', key: 'LumiNova', steps: [
          { lume: true, dur: 2300 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };
    const MOON = (function () {
      const CX = 530, CY = 690;
      const PIV = { sec9: [414.77, 690.0], c30: [645.23, 690.0], c12h: [529.39, 801.82] };
      const st = {
        crownPos: 0,       // 0 = 수동 와인딩, 1 = 시각 설정(스톱세컨즈)
        timeAddMin: 0,     // 시각 보정(분)
        freezeSecAng: 0,   // 1단에서 스몰 세컨즈가 멈춘 각도
        hackBaseMs: null,  // v54 (#09): 1단 시각 조정 중 고정된 표시 시각(ms)
        chronoRun: false,  // 크로노그래프 작동 여부
        chronoAccum: 0,    // 누적 경과(ms)
        chronoStart: 0,    // 시작 시각(ms)
        powerHours: 50,    // 파워리저브(시간, 0~50)
        windTurns: 0,      // 수동 와인딩 횟수
        lume: false, sound: true, active: false
      };
      let els = {}, raf = 0, lastSec = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null, hotTimer = 0;
      let manualMode = false, mLogLines = [], lastTap = {};

      function q(id) { return document.getElementById(id); }
      function L() { return MOON_I18N[lang] || MOON_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (MOON_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || MOON_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (MOON_I18N.ko.caps[id] && MOON_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(MOON_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function chronoMs() { return Math.max(0, st.chronoAccum + (st.chronoRun ? (Date.now() - st.chronoStart) : 0)); }
      function fmtChrono(ms) {
        const t = Math.max(0, ms);
        const m = Math.floor(t / 60000), s = Math.floor((t % 60000) / 1000), d = Math.floor((t % 1000) / 100);
        return pad2(m) + ':' + pad2(s) + '.' + d;
      }
      function chronoStateWord() { return st.chronoRun ? T('runWord') : T('stopWord'); }

      function cache() {
        els = {
          svg: document.querySelector('#moonStage .moon-svg'),
          h: q('moonHourHand'), m: q('moonMinHand'), ch: q('moonChronoHand'),
          s: q('moonSecHand'), c30: q('moonMinCounterHand'), c12: q('moonHourCounterHand'),
          adjChrono: q('moonAdjChrono'), adjPower: q('moonAdjPower'), adjCrown: q('moonAdjCrown'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('spbSoundTx'), heroStatus: q('heroStatusText'),
          hotA: q('moonHotA'), hotB: q('moonHotB'), hotCrown: q('moonHotCrown'),
          glowA: q('moonGlowA'), glowB: q('moonGlowB'), glowCrown: q('moonGlowCrown'),
          ring30: q('moonRing30'), ring12: q('moonRing12'), ringSec: q('moonRingSec9') /* v70 #5 */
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
      /* v70 #5: 카운터 3단계 시연 — 3시(30분)·6시(12시간)·9시(스몰 세컨드) 원형 링 중 한 곳만 차례로 점등 */
      function setCounterRing(which) {
        const map = { c30: els.ring30, c12: els.ring12, sec: els.ringSec };
        Object.keys(map).forEach((k) => { if (map[k]) map[k].classList.toggle('on', which === k); });
        st.ring = which || null;
      }
      function catOf(id) {
        for (const k in MOON_FEATURES) { if (MOON_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (manualMode || !adjustDemoAllowed('moon')) { runAdjustHotspot(which, long); return; }
        if (which === 'A') startFromHot(long ? 'moonReset' : 'moonChrono');
        else if (which === 'B') startFromHot('moonReset');
        else startFromHot(long ? 'moonTime' : 'moonWind');
      }
      function initHotspotBind() {
        const a = q('moonHotA'), b = q('moonHotB'), c = q('moonHotCrown');
        if (!a || !b || !c || a.dataset.bound === '1') return;
        a.dataset.bound = '1'; b.dataset.bound = '1'; c.dataset.bound = '1';
        bindHotspot(a, () => hotAction('A', false), () => hotAction('A', true));
        bindHotspot(b, () => hotAction('B', false), () => hotAction('B', true));
        bindHotspot(c, () => hotAction('Crown', false), () => hotAction('Crown', true));
      }
      /* v47: 직접 조작 패널의 문워치 A·B 버튼 — 누르는 동안 그 버튼 1개만 점등(v45 단독 점등 규칙) + 해당 푸셔 글로우 */
      function initManualBtnBind() {
        const btns = document.querySelectorAll('#manualPanel .mbtn-m[data-mact]');
        btns.forEach((bt) => {
          if (bt.dataset.mbound === '1') return;
          bt.dataset.mbound = '1';
          let pid = null;
          bt.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            pid = e.pointerId;
            btns.forEach(x => x.classList.remove('holding', 'mctrl-press', 'tapflash'));
            bt.classList.add('mctrl-press');
            setHot(bt.dataset.mact);
          });
          const end = () => {
            if (pid === null) return;
            pid = null;
            bt.classList.remove('mctrl-press');
            if (bt.dataset.mact === 'A' || bt.dataset.mact === 'B') {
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

      function paint() {
        if (!els.svg) return;
        const d = nowDate(); /* v54 (#09): 1단(스톱세컨즈) 중에는 고정된 hackBaseMs를 표시 */
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const stop = st.crownPos === 1;
        const ss = ssRaw;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ss / 3600) * 30;
        const mAng = mm * 6 + ss * 0.1;
        const sAng = stop ? st.freezeSecAng : ssRaw * 6;
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng.toFixed(2)} ${PIV.sec9[0]} ${PIV.sec9[1]})`);
        const E = chronoMs();
        const chAng = (E / 1000) * 6 % 360;              /* 60초 = 360° */
        const c30 = (E / 60000) * 12 % 360;              /* 30분 = 360° */
        const c12 = (E / 3600000) * 30 % 360;            /* 12시간 = 360° */
        if (els.ch) els.ch.setAttribute('transform', `rotate(${chAng.toFixed(2)} ${CX} ${CY})`);
        if (els.c30) els.c30.setAttribute('transform', `rotate(${c30.toFixed(2)} ${PIV.c30[0]} ${PIV.c30[1]})`);
        if (els.c12) els.c12.setAttribute('transform', `rotate(${c12.toFixed(2)} ${PIV.c12h[0]} ${PIV.c12h[1]})`);
      }

      function renderAdjust() {
        if (activeWatchId !== 'moon') return;
        const d = nowDate();
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 1 ? T('modeBadgeSet') : (st.chronoRun ? T('modeBadgeChrono') : T('modeAuto'));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 0 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        { const md = q('moonDcCrownDesc'); if (md) md.textContent = T('crownS' + st.crownPos); const ms = q('moonDcCrownSeg'); if (ms) ms.querySelectorAll('button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos)); } /* v64 M1 */
        if (els.adjChrono) els.adjChrono.textContent = `${chronoStateWord()} · ${fmtChrono(chronoMs())}`;
        if (els.adjPower) els.adjPower.innerHTML = `${Math.round(st.powerHours)}h / 50h <span class="ex-tag">${T('exTag')}</span>`; /* v55 (#24): 가상 잔량(예시) */
        if (els.soundTx) els.soundTx.textContent = soundOn ? T('soundOn') : T('soundOff');
        if (els.heroStatus) els.heroStatus.innerHTML = T('heroPrefix') + ' · ' + Math.round(st.powerHours) + T('hourShort') + ' <span class="ex-tag">' + T('exTag') + '</span>';
        if (manualMode) manualRender();
      }

      function loop() {
        if (!st.active) return;
        paint();
        const s = new Date().getSeconds();
        if (s !== lastSec) { lastSec = s; renderAdjust(); }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastSec = -1; raf = requestAnimationFrame(loop); }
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

      /* ── 용두: 0단 수동 와인딩(시계 방향) · 1단 시각 설정(양방향 · 스톱세컨즈) ── */
      function currentSecAng() {
        const d = nowDate();
        return (d.getSeconds() + d.getMilliseconds() / 1000) * 6;
      }
      function setCrown(pos, silent) {
        const next = pos ? 1 : 0;
        if (next === 1 && st.crownPos === 0) {
          /* v54 (#09): 현재 시각 전체를 그대로 고정(해킹) — 초침 각도 유지 */
          st.hackBaseMs = Date.now() + st.timeAddMin * 60000;
          st.freezeSecAng = currentSecAng();
        }
        if (next === 0 && st.crownPos === 1 && st.hackBaseMs != null) {
          st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; /* 멈춘 시각부터 재진행 */
          st.hackBaseMs = null;
        }
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('Crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        if (manualMode && !silent) { const cp = st.crownPos; manualLog(() => L().logCrown(cp)); }
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown(st.crownPos === 0 ? 1 : 0); }
      function crownPick(pos) { if (!st.active) return; const n = pos ? 1 : 0; if (n === st.crownPos) return; setCrown(n); } /* v64 M1 */
      function crownBy(dir) {
        if (!st.active) return;
        if (st.crownPos === 0) {
          if (dir > 0) {
            st.windTurns += 1;
            st.powerHours = Math.min(50, st.powerHours + 3);
            if (manualMode) { const wN = st.windTurns, wP = Math.round(st.powerHours); manualLog(() => L().logWind(wN, wP)); }
            clickFeedback(); flashHot('Crown');
            const se = q('moonStage'); if (se) { se.classList.add('winding'); clearTimeout(crownBy._t); crownBy._t = setTimeout(() => se.classList.remove('winding'), 600); }
          } else {
            toast(T('windingMsg'));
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
        st.timeAddMin = 0; st.crownPos = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 18; st.hackBaseMs = null; st.freezeSecAng = 0; /* v68 #15: 현재 시각 복귀 후에도 최초 진입과 같은 연습 잔량(18h/50h)으로 — 바로 재감기 가능 */
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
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
      function renderManualLog() { const el = q('moonMLog'); if (el) el.innerHTML = mLogLines.map(x => '<div>' + x.build() + '</div>').join(''); }
      function manualLog(build) { /* v64 L3: 클로저로 저장 → 언어 전환 시 현재 언어로 재렌더 */
        mLogLines.unshift({ build: typeof build === 'function' ? build : () => String(build) });
        if (mLogLines.length > 30) mLogLines.pop();
        renderManualLog();
      }
      function manualRender() {
        const seg = q('moonCrownSeg');
        if (seg) seg.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.mcrown === String(st.crownPos)));
        const ml = q('moonModeLabel'); if (ml) ml.textContent = st.crownPos ? '1' : '0';
        const sl = q('moonMStateLine');
        if (sl) sl.textContent = L().mState(st.chronoRun, fmtChrono(chronoMs()), st.crownPos, Math.round(st.powerHours));
        const cd = q('moonCrownDesc'); if (cd) cd.textContent = T('crownS' + st.crownPos); /* v61: 용두 세그 아래 1줄 설명 */
      }
      function manualSetCrown(n) {
        if (!st.active) return;
        setCrown(n ? 1 : 0);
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
          document.querySelectorAll('#manualPanel .mbtn-m[data-mact]').forEach(b => { if (b !== el) b.classList.remove('mctrl-press', 'tapflash'); });
          el.classList.remove('tapflash'); void el.offsetWidth;
          el.classList.add('mctrl-press', 'tapflash');
          setTimeout(() => { el.classList.remove('mctrl-press'); }, 200);
          setTimeout(() => { el.classList.remove('tapflash'); }, 230);
        }
        if (act === 'A') pusherA(); else pusherB();
      }
      function manualEnter() {
        manualMode = true; mLogLines = [];
        const el = q('moonMLog'); if (el) el.innerHTML = '';
        resetOffsets();
        st.powerHours = 18; /* v55 (#24): 직접 조작 연습은 일부 감긴 상태(18h / 최대 50h)에서 시작 — 감으면 올라간다 */
        setLumeVisual(false);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        demoTitle.textContent = T('manualTitle');
        demoCaption.textContent = T('manualCap');
        setLeftNote(T('manualPill'), T('manualTitle'));
        if (demoStepPill) { demoStepPill.dataset.done = ''; setDemoPillText(T('manualPill')); }
        manualLog(() => T('manualLog'));
        manualRender();
        paint(); renderAdjust();
      }
      function manualLeave() {
        manualMode = false;
        resetLive();
      }

      /* ── 기능 카드 렌더 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = MOON_FEATURES[activeCat] || [];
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
        if (typeof stp.crown === 'number') setCrown(stp.crown ? 1 : 0, true);
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (stp.chrono === 'start') { if (!st.chronoRun) { st.chronoStart = Date.now(); st.chronoRun = true; } }
        if (stp.chrono === 'stop') { if (st.chronoRun) { st.chronoAccum += Date.now() - st.chronoStart; st.chronoRun = false; } }
        if (stp.chrono === 'reset') { st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0; }
        if (typeof stp.chronoSet === 'number') { st.chronoRun = false; st.chronoAccum = stp.chronoSet; st.chronoStart = 0; }
        if (typeof stp.pr === 'number') st.powerHours = stp.pr;
        if (stp.wind) { st.windTurns += 1; st.powerHours = Math.min(50, st.powerHours + 12); }
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = q('moonStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        let hot = null;
        if (stp.hot) hot = stp.hot;
        else if (typeof stp.crown === 'number') hot = 'Crown';
        clearTimeout(hotTimer);
        setHot(hot);
        setCounterRing(stp.ring || null); /* v70 #5: 단계별 카운터 원형 링 점등 */
        if (stp.crown !== undefined || stp.wind || stp.timeBy || stp.chrono === 'start' || stp.chrono === 'stop' || stp.chrono === 'reset') clickFeedback();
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
      function stopDemo() { clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1; clearTimeout(hotTimer); demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false; setHot(null); setCounterRing(null); /* v70 #5 */ }
      function setSpeed() { if (demoId && !demoPaused) schedule(); }

      function resetLive() {
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        setPlayIcon(false);
        st.crownPos = 0; st.timeAddMin = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 50; st.hackBaseMs = null; st.freezeSecAng = 0;
        setLumeVisual(false);
        setHot(null);
        setCounterRing(null); /* v70 #5: 카운터 링 잔재 제거 */
        const se = q('moonStage'); if (se) se.classList.remove('winding');
        demoTitle.textContent = T('liveTitle');
        demoStepPill.dataset.done = ''; setDemoPillText(T('livePill'));
        demoCaption.textContent = T('capIdle');
        setLeftNote(T('livePill'), T('liveTitle'));
        renderFeatGrid(); renderAdjust(); paint();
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
        renderFeatGrid(); renderAdjust();
      }

      function activate() {
        if (!els.svg) cache();
        st.active = true;
        st.crownPos = 0; st.timeAddMin = 0; st.chronoRun = false; st.chronoAccum = 0; st.chronoStart = 0;
        st.windTurns = 0; st.powerHours = 50; st.hackBaseMs = null; st.freezeSecAng = 0;
        manualMode = false;
        initHotspotBind();
        initManualBtnBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; manualMode = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null); setCounterRing(null); /* v70 #5 */
        const se = q('moonStage'); if (se) se.classList.remove('winding');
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

      /* v66 #15: ADJUST(조작) 진입 시 일부 감긴 잔량으로 시작 — 감기 연습에서 잔량 변화를 바로 체감 */
      function practiceStart() { if (!st.active) return; st.powerHours = 18; st.windTurns = 0; paint(); renderAdjust(); }

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive, initManualBtnBind, practiceStart,
        pusherA, pusherB, setCrown, crownPick, crownNext, crownBy, resetOffsets, toggleSound, setSound, syncLume,
        findFeat, capOf, tFeatN, tFeatX, setHot, flashHot, setCounterRing, catOf, hotAction,
        manualEnter, manualLeave, manualSetCrown, manualRot, manualTap, manualRender,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v47: 문워치 직접 조작(ADJUST 시트 버튼) 라우터 */
    function moonCall(fn, arg) {
      if (typeof MOON !== 'undefined' && typeof MOON[fn] === 'function') MOON[fn](arg);
    }
    function moonManualSetCrown(n) { if (typeof MOON !== 'undefined') MOON.manualSetCrown(n); }
    function moonManualRot(d) { if (typeof MOON !== 'undefined') MOON.manualRot(d); }
    function moonManualTap(act, el) { if (typeof MOON !== 'undefined') MOON.manualTap(act, el); }
