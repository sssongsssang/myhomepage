// Watch Box v72 — watches/spb143.js: Seiko Prospex SPB143 (6R35) 전용 로직·데이터 (+ diverCall 공용 라우터)

    /* ══════════════════════════════════════════════════════════
       v30 — Step 2: 3핸즈 다이버 공통 엔진 (세이코 프로스펙스 SPB143)
       · 120클릭 단방향(반시계) 회전 베젤 · 12시 야광 핍 경과시간
       · 용두 0/1/2단(1단 날짜 · 2단 시각 + 해킹) · LumiBrite · 6진동(6bps) 초침
       · Step 3 서브마리너도 이 엔진(DIVER) 설정만 바꿔 재사용
       ══════════════════════════════════════════════════════════ */
    const SPB_I18N = {
      ko: {
        liveTitle: 'SPB143 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '다이버 200M · 70시간', crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 날짜 조정', crown2: '용두 2단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 날짜 조정', crownS2: '2단 · 시각 조정', crownS0Wind: '0단 · 수동 감기', crown0Unlocked: '용두 0단 · 풀림', crownDescLocked: '0단 · 잠금 — 한 번 더 탭하면 나사 풀림', crownDescWind: '0단 · 수동 감기 — 한 번 더 탭하면 잠금',
        turnUnit: '바퀴', crownUnlocked: '잠금을 풀었습니다 — 0단에서 시계 방향으로 돌리면 수동 감기, 한 번 더 누르면 1단 날짜입니다.', crownLocked: '용두를 0단까지 잠갔습니다 (200m 방수 유지).',
        dateDanger: '지금은 밤 9시~새벽 1시(21:00~01:00) 사이입니다 — 이 시간에 날짜를 바꾸면 날짜가 넘어가지 않을 수 있어요. 2단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 날짜를 맞추세요.',
        elapsedWord: '경과', minUnit: '분', clickUnit: '클릭', bezelZero: '0분 · 12시 핍 정렬',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', crown0Locked: '용두 0단에서는 회전해도 시각·날짜가 바뀌지 않습니다. 1·2단으로 뽑거나, 0단에서 태엽을 감을 수 있습니다.', noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 0단에서 시계 방향으로 돌리세요.', dateCCWOnly: '날짜는 반시계 방향으로 돌릴 때만 다음 날로 넘어갑니다. 시계 방향으로는 날짜가 바뀌지 않습니다.',
        demoWord: '시연', modeAuto: '6R35 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        featN: { spbElapsed: '경과시간 측정', spbZero: '베젤 12시 정렬', spbDate: '용두 1단 · 날짜 조정', spbTime: '용두 2단 · 시각 조정', spbWind: '0단 · 수동 태엽 감기', spbLume: 'LumiBrite 야광', spbCrown0: '스크류다운 용두 잠금' },
        featX: {
          spbElapsed: ['베젤 반시계', '12시 야광 핍을 분침에 맞추고, 분침이 가리키는 베젤 눈금을 읽습니다'],
          spbZero: ['120클릭', '단방향 베젤을 0클릭(12시)으로 되돌려 정렬합니다'],
          spbDate: ['용두 1단 · 반시계', '잠금을 풀고 1단에서 반시계로 돌려 어제 날짜를 맞춥니다 (21:00~01:00 금지)'],
          spbTime: ['용두 2단', '초침이 12시일 때 2단으로 뽑아 멈추고, 날짜가 바뀌는 순간(자정)을 기준으로 맞춥니다'],
          spbWind: ['시계 방향', '0단에서 용두를 시계 방향으로 천천히 돌려 태엽을 감습니다 (반시계는 감기지 않음)'],
          spbLume: ['야광', '인덱스 12개·시분초침·베젤 12시 핍이 발광합니다'],
          spbCrown0: ['반시계 풀기 · 시계 방향 잠금', '조작 전 반시계로 풀고, 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다']
        },
        caps: {
          spbElapsed: [
            '1단계: 용두 0단(잠금) 상태에서 베젤을 반시계 방향으로 돌려 12시 마크(야광 핍)를 현재 분침 위치에 맞춥니다.',
            '2단계: 베젤은 반시계 방향으로만 도는 단방향 120클릭입니다(1클릭 3°, 1분 = 2클릭). 시계 방향으로는 돌아가지 않으니 강제로 돌리지 마세요.',
            '3단계: 시간이 지나면 분침이 마크를 지나갑니다. 분침이 가리키는 베젤 눈금이 경과 시간입니다 — 다이빙 중에는 잔여 공기 확인용 보조 지침으로만 쓰세요.'
          ],
          spbZero: [
            '1단계: 베젤을 반시계로 60클릭(180°) 돌려 30분 지점을 12시에 맞춥니다.',
            '2단계: 시계 방향으로는 돌아가지 않습니다 — 단방향 베젤. 다시 60클릭 더 돌리면 12시 핍이 제자리로 돌아옵니다.'
          ],
          spbDate: [
            '1단계: 용두를 반시계 방향으로 돌려 잠금을 풉니다. 밤 9시(21:00)~새벽 1시(01:00) 사이에는 날짜를 바꾸지 마세요 — 날짜가 바뀌지 않는 고장이 날 수 있습니다.',
            '2단계: 용두를 1단으로 뽑고 반시계 방향으로 돌려 어제 날짜가 나올 때까지 맞춥니다. (오늘을 6일로 표시하려면 5에서 멈춥니다)',
            '3단계: 용두를 1단에서 2단으로 뽑아 분침을 돌려 날짜가 오늘로 넘어가는 순간이 자정(오전 0시)입니다. 이어서 원하는 시각을 맞춘 뒤 용두를 0단으로 밀어 넣고 시계 방향으로 잠급니다.'
          ],
          spbTime: [
            '1단계: 초침이 12시 위치일 때 용두를 2단으로 뽑습니다. 초침이 그 자리에서 멈춥니다(해킹 기능).',
            '2단계: 용두를 돌려 바늘을 앞으로 보내 날짜가 다음 날로 바뀌는 순간이 자정 → 지금이 오전입니다. 그 뒤 원하는 시각으로 맞춥니다.',
            '3단계: 기계식은 목표 시각보다 조금 뒤로 돌렸다가 다시 앞으로 돌려 정확히 맞춘 뒤, 시보에 맞춰 0단으로 밀어 넣고 시계 방향으로 잠급니다. 초침이 즉시 움직입니다.'
          ],
          spbWind: [
            '1단계: 용두를 반시계 방향으로 돌려 잠금을 풀고 0단 상태에서 시계 방향으로 천천히 돌려 태엽을 감습니다. 멈춰 있던 시계는 약 20바퀴 감으면 초침이 움직이고, 끝까지 감으면 약 70시간 갑니다(반시계 방향으로는 감기지 않습니다). 날짜와 시각은 시계를 걸기 전에 먼저 맞추세요.'
          ],
          spbLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 인덱스 12개의 LumiBrite 도료가 녹색으로 빛납니다. 시·분침과 초침의 야광부, 베젤 12시 핍도 함께 빛납니다 — 어두운 물속에서도 시간과 경과 시간을 읽을 수 있습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 약 500럭스 이상 빛에 10분쯤 충전하면 3~5시간 빛나고 서서히 어두워집니다. 무해한 축광 도료로 방사성 물질은 들어 있지 않습니다.'
          ],
          spbCrown0: [
            '1단계: 용두 잠금을 풀 때는 반시계 방향으로 돌려 나사를 풉니다. 이어서 1·2단으로 뽑아 조작합니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요.',
            '2단계: 조작 후에는 케이스 쪽으로 가볍게 누르며 시계 방향으로 천천히 끝까지 잠급니다 — 200m 다이버 방수가 유효한 상태입니다. 힘으로 밀어 넣지 마세요(나사산이 상할 수 있습니다).'
          ]
        }
      },
      en: {
        liveTitle: 'SPB143 running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: 'DIVER 200M · 70H', crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Date setting', crown2: 'Crown 2 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Date setting', crownS2: '2 · Time setting', crownS0Wind: '0 · Manual winding', crown0Unlocked: 'Crown 0 · Unlocked', crownDescLocked: '0 · Locked — tap again to unscrew', crownDescWind: '0 · Manual winding — tap again to lock',
        turnUnit: ' turns', crownUnlocked: 'Crown unlocked — turn clockwise at position 0 to wind by hand, or tap again for position 1 date.', crownLocked: 'Crown screwed down to position 0 (200 m water resistance kept).',
        dateDanger: 'It is between 9 p.m. and 1 a.m. (21:00–01:00) — setting the date now may stop the date from changing on the next day. Move the time to a safe hour at position 2 first, then set the date.',
        elapsedWord: 'Elapsed', minUnit: ' min', clickUnit: ' clicks', bezelZero: '0 min · pip at 12',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', crown0Locked: 'Turning the crown at position 0 changes neither the time nor the date. Pull it to position 1 or 2, or wind the mainspring at position 0.', noWind: 'Turning counter-clockwise does not wind the mainspring. At position 0 turn the crown clockwise.', dateCCWOnly: 'The date advances only when the crown is turned counter-clockwise. Turning it clockwise does not change the date.',
        demoWord: 'Demo', modeAuto: '6R35 · AUTO', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        featN: { spbElapsed: 'Elapsed-time measurement', spbZero: 'Align bezel to 12', spbDate: 'Crown 1 · Date setting', spbTime: 'Crown 2 · Time setting', spbWind: 'Position 0 · Manual winding', spbLume: 'LumiBrite lume', spbCrown0: 'Screw-down crown lock' },
        featX: {
          spbElapsed: ['Bezel CCW', 'Align the luminous 12 o’clock pip with the minute hand and read the bezel graduation it points to'],
          spbZero: ['120 clicks', 'Return the unidirectional bezel to 0 clicks (12 o’clock)'],
          spbDate: ['Crown 1 · CCW', 'Unlock and turn counter-clockwise at position 1 to set the previous day (never 9 p.m.–1 a.m.)'],
          spbTime: ['Crown 2', 'Pull to position 2 at 12 o’clock to hack the seconds; set the time using the date change at midnight as A.M.'],
          spbWind: ['Clockwise', 'At position 0 turn the crown slowly clockwise to wind the mainspring (counter-clockwise does not wind)'],
          spbLume: ['Lume', 'Indices, hour · minute · second hands and the bezel pip glow'],
          spbCrown0: ['CCW unlock · CW lock', 'Unlock counter-clockwise before use; after use press gently toward the case and turn clockwise to lock']
        },
        caps: {
          spbElapsed: [
            'Step 1: With the crown at 0 (locked), turn the bezel counter-clockwise until the 12 o’clock mark (luminous pip) points at the current minute hand.',
            'Step 2: The bezel is unidirectional, 120 clicks counter-clockwise (1 click = 3°, 1 minute = 2 clicks). It will not turn clockwise — do not force it.',
            'Step 3: As time passes the minute hand moves past the mark. The bezel graduation the minute hand points to is the elapsed time — use it only as a guide alongside your air gauge when diving.'
          ],
          spbZero: [
            'Step 1: Turn the bezel counter-clockwise 60 clicks (180°) to bring the 30-minute mark to 12 o’clock.',
            'Step 2: It will not turn clockwise — unidirectional bezel. 60 more clicks return the 12 o’clock pip to its home position.'
          ],
          spbDate: [
            'Step 1: Turn the crown counter-clockwise to unscrew the lock. Do not change the date between 9:00 p.m. and 1:00 a.m. — the date may fail to change the next day.',
            'Step 2: Pull the crown to position 1 and turn it counter-clockwise until the previous day’s date appears. (To display the 6th, stop at 5.)',
            'Step 3: Pull the crown out from position 1 to position 2 and turn it to advance the hands until the date changes to today — that moment is midnight (A.M.). Then set the desired time, push the crown back in to position 0 and screw it in clockwise.'
          ],
          spbTime: [
            'Step 1: Pull the crown to position 2 when the seconds hand is at 12 o’clock. The seconds hand stops on the spot (hacking).',
            'Step 2: Turn the crown to advance the hands until the date changes to the next day — that is midnight, so the time is now A.M. Advance to the correct time.',
            'Step 3: With a mechanical watch, turn the minute hand a little behind the desired time and advance it to the exact time. Push the crown back to position 0 on a time signal and lock it clockwise. The seconds hand starts immediately.'
          ],
          spbWind: [
            'Step 1: Unscrew the crown counter-clockwise, then at position 0 turn it slowly clockwise to wind the mainspring. A stopped watch starts with about 20 turns; fully wound, it runs about 70 hours (counter-clockwise does not wind). Set the date and time before wearing it.'
          ],
          spbLume: [
            'Step 1: Turn on Lume — the dial dims and the LumiBrite paint on the 12 indices glows green. The lume on the hour, minute and second hands and the bezel 12 o’clock pip glows too, so time and elapsed time stay readable in the dark.',
            'Step 2: Turn off Lume to return to the normal dial. About 10 minutes of light above 500 lux charges it for 3–5 hours of glow that gradually fades. It is harmless luminous paint with no radioactive substances.'
          ],
          spbCrown0: [
            'Step 1: To unlock, turn the crown counter-clockwise to unscrew it, then pull it to position 1 or 2 to operate. Never operate the crown while wet or underwater.',
            'Step 2: After operating, press the crown gently toward the case and turn it clockwise slowly until it stops — 200 m diver’s water resistance is now active. Do not push it in forcefully (the screw threads may be damaged).'
          ]
        }
      },
      ja: {
        liveTitle: 'SPB143 リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: 'ダイバー 200M · 70時間', crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・日付調整', crown2: 'リューズ2段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・日付調整', crownS2: '2段・時刻調整', crownS0Wind: '0段・手巻き', crown0Unlocked: 'リューズ0段・解除', crownDescLocked: '0段・ロック — もう一度タップで解除', crownDescWind: '0段・手巻き — もう一度タップでロック',
        turnUnit: '回転', crownUnlocked: 'ロックを解除しました — 0段で時計回りに回すと手巻き、もう一度押すと1段の日付です。', crownLocked: 'リューズを0段まで締めました（200m防水を維持）。',
        dateDanger: '今は午後9時〜午前1時（21:00〜01:00）の間です — この時間に日付を変えると、翌日に日付が変わらないことがあります。2段で時刻を安全な時間帯に移してから日付を合わせてください。',
        elapsedWord: '経過', minUnit: '分', clickUnit: 'クリック', bezelZero: '0分・12時ピップ一致',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', crown0Locked: 'リューズ0段では回しても時刻・日付は変わりません。1・2段に引くか、0段で手巻きができます。', noWind: '反時計回りではぜんまいは巻けません。0段で時計回りに回してください。', dateCCWOnly: '日付はリューズを反時計回りに回したときだけ翌日に進みます。時計回りに回しても日付は変わりません。',
        demoWord: 'デモ', modeAuto: '6R35 · オート', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        monthFmt: (m, d) => `${m}月${d}日`,
        featN: { spbElapsed: '経過時間の計測', spbZero: 'ベゼル12時合わせ', spbDate: 'リューズ1段・日付合わせ', spbTime: 'リューズ2段・時刻合わせ', spbWind: '0段・手巻き', spbLume: 'ルミブライト夜光', spbCrown0: 'スクリューダウンリューズのロック' },
        featX: {
          spbElapsed: ['ベゼル反時計回り', '12時の夜光ピップを分針に合わせ、分針が指すベゼルの目盛りを読みます'],
          spbZero: ['120クリック', '一方向ベゼルを0クリック（12時）に戻して揃えます'],
          spbDate: ['リューズ1段・反時計回り', 'ロックを外し1段で反時計回りに回して前日を合わせます（21:00〜01:00は禁止）'],
          spbTime: ['リューズ2段', '秒針が12時のときに2段へ引き止め、日付が変わる瞬間（0時）を基準に合わせます'],
          spbWind: ['時計回り', '0段でリューズを時計回りにゆっくり回してゼンマイを巻きます（反時計回りでは巻けません）'],
          spbLume: ['夜光', 'インデックス12個・時分秒針・ベゼル12時ピップが発光します'],
          spbCrown0: ['反時計で解除・時計回りでロック', '使う前に反時計回りで解除し、使った後はケース側へ押しながら時計回りに締めます']
        },
        caps: {
          spbElapsed: [
            'ステップ1：リューズ0段（ロック）のまま、ベゼルを反時計回りに回し、12時のマーク（夜光ピップ）を今の分針の位置に合わせます。',
            'ステップ2：ベゼルは反時計回りにのみ回る一方向120クリックです（1クリック3°、1分＝2クリック）。時計回りには回らないので無理に回さないでください。',
            'ステップ3：時間が経つと分針がマークを越えて進みます。分針が指すベゼルの目盛りが経過時間です — ダイビング中は残量ゲージの補助としてのみお使いください。'
          ],
          spbZero: [
            'ステップ1：ベゼルを反時計回りに60クリック（180°）回し、30分の目盛りを12時に合わせます。',
            'ステップ2：時計回りには戻りません — 一方向ベゼルです。さらに60クリック回すと12時のピップが元の位置に戻ります。'
          ],
          spbDate: [
            'ステップ1：リューズを反時計回りに回してロックを外します。午後9時（21:00）〜午前1時（01:00）の間は日付を変えないでください — 翌日になっても日付が変わらないなどの故障の原因になります。',
            'ステップ2：リューズを1段に引き、反時計回りに回して前日の日付が出るまで合わせます。（今日を6日と表示するには5で止めます）',
            'ステップ3：リューズを1段から2段へ引いて針を進め、日付が今日に変わる瞬間が0時（午前）です。続けて好きな時刻に合わせ、リューズを0段に押し込んで時計回りに締めます。'
          ],
          spbTime: [
            'ステップ1：秒針が12時の位置にあるときにリューズを2段へ引きます。秒針はその場で止まります（ハック機能）。',
            'ステップ2：リューズを回して針を進め、日付が翌日に変わる瞬間が0時 → いま午前です。その後、正しい時刻に合わせます。',
            'ステップ3：機械式は目標時刻より少し後ろに戻してから再び進めて正確に合わせ、時報に合わせて0段に押し込み時計回りに締めます。秒針がすぐに動き出します。'
          ],
          spbWind: [
            'ステップ1：リューズを反時計回りに回してロックを外し、0段のまま時計回りにゆっくり回してゼンマイを巻きます。止まっていた時計は約20回転で秒針が動き出し、最後まで巻くと約70時間動きます（反時計回りでは巻けません）。腕に付ける前に日付と時刻を合わせてください。'
          ],
          spbLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、12個のインデックスのルミブライトが緑色に光ります。時・分・秒針の夜光部とベゼル12時のピップも光り、暗い水中でも時刻と経過時間が読めます。',
            'ステップ2：夜光をオフにすると元のダイヤルに戻ります。約500ルクス以上の光で10分ほど充電すると3〜5時間発光し、徐々に暗くなります。放射性物質を含まない無害な蓄光塗料です。'
          ],
          spbCrown0: [
            'ステップ1：ロックを外すときはリューズを反時計回りに回してねじを緩めます。その後1・2段へ引いて操作します。濡れているときや水中ではリューズを操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りにゆっくり最後まで締めます — 200mダイバー防水が有効になります。力で押し込まないでください（ねじ山が傷むことがあります）。'
          ]
        }
      }
    };

    /* 3핸즈 다이버 공통 기능 카탈로그 — Step 3 서브마리너도 같은 id/스텝 구조를 재사용 */
        const SPB_FEATURES = {
      sat: [
        { id: 'spbElapsed', key: 'Bezel CCW', steps: [
          { crown: 0, bezel: 0, lume: false, dur: 1700 },
          { crown: 0, bezel: 24, lume: false, dur: 1900 },
          { crown: 0, bezel: 24, lume: false, dur: 2100 }
        ] },
        { id: 'spbZero', key: '120 clicks', steps: [
          { crown: 0, bezel: 60, lume: false, dur: 1800 },
          { crown: 0, bezel: 0, lume: false, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'spbCrown0', key: 'Crown 0', steps: [
          { crown: 1, locked: false, dur: 2000 },
          { crown: 0, locked: true, dur: 2200 }
        ] },
        { id: 'spbWind', key: 'Winding', steps: [
          { crown: 0, locked: false, wind: true, dur: 2400 }
        ] },
        { id: 'spbDate', key: 'Crown 1', steps: [
          { crown: 0, locked: false, dateBy: 0, dur: 1800 },
          { crown: 1, dateBy: -1, dur: 2000 },
          { crown: 0, locked: true, dateBy: 0, dur: 1800 }
        ] },
        { id: 'spbTime', key: 'Crown 2', steps: [
          { crown: 2, timeBy: 0, dur: 1600 },
          { crown: 2, timeBy: 17, dur: 2200 },
          { crown: 0, locked: true, timeBy: 0, dur: 1800 }
        ] }
      ],
      measure: [
        { id: 'spbLume', key: 'Lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const SPB = (function () {
      const CX = 530, CY = 690;
      const st = {
        bezelClicks: 0,   // 반시계 클릭 수 (1클릭 = 3°, 120클릭 = 360°)
        crownPos: 0,      // 0 수동 감기(잠금 해제 시) · 1 날짜 · 2 시각(해킹)
        locked: true,     // v54 (#11): 잠금 상태와 용두 단수를 분리
        windTurns: 0,     // 0단 수동 감기 횟수
        dateAdd: 0,       // 날짜 보정(일)
        timeAddMin: 0,    // 시각 보정(분)
        hackBaseMs: null, // v54 (#09): 시각 조정 중 고정된 표시 시각(ms)
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1, dragReady = false;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return SPB_I18N[lang] || SPB_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (SPB_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || SPB_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (SPB_I18N.ko.caps[id] && SPB_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(SPB_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#spbStage .spb-svg'),
          bezel: q('spbBezelG'), h: q('spbHourHand'), m: q('spbMinHand'), s: q('spbSecHand'),
          date: q('spbDate'), crown: q('spbCrownG'),
          adjBezel: q('spbAdjBezel'), adjDate: q('spbAdjDate'), adjCrown: q('spbAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('spbSoundTx'), heroStatus: q('heroStatusText'),
          hotBezel: q('spbHotBezel'), hotCrown: q('spbHotCrown'), glowBezel: q('spbGlowBezel'), glowCrown: q('spbGlowCrown')
        };
      }

      /* ── v33: 우측 조작부 핫스팟(Bezel · Crown) 펄스 글로우 ── */
      let hotTimer = 0;
      function setHot(which) {
        const hb = els.hotBezel || q('spbHotBezel'), hc = els.hotCrown || q('spbHotCrown');
        const gb = els.glowBezel || q('spbGlowBezel'), gc = els.glowCrown || q('spbGlowCrown');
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
        for (const k in SPB_FEATURES) { if (SPB_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('seiko')) { runAdjustHotspot('bezel', long); return; }
        startFromHot(long ? 'spbZero' : 'spbElapsed');
      }
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('seiko')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'spbTime' : 'spbDate');
      }
      function initHotspotBind() {
        const hb = q('spbHotBezel'), hc = q('spbHotCrown');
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
        const d = nowDate(); /* v54 (#09): 2단(해킹) 중에는 hackBaseMs로 시각 전체가 고정 → 초침이 12시로 튀지 않는다 */
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ssRaw / 3600) * 30;
        const mAng = mm * 6 + ssRaw * 0.1;
        const sAng = Math.floor(ssRaw * 6); // 6진동: 1초에 6번, 1°씩 스텝
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng} ${CX} ${CY})`);
        if (els.bezel) els.bezel.setAttribute('transform', `rotate(${-st.bezelClicks * 3} ${CX} ${CY})`);
        if (els.crown) els.crown.setAttribute('transform', `translate(${st.crownPos * 16},0)`);
        if (els.date) els.date.textContent = String(dd.getDate());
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
        if (activeWatchId !== 'seiko') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 2 ? T('modeBadgeSet') : (st.crownPos === 1 ? T('modeBadgeDate') : (st.locked ? T('modeAuto') : T('modeBadgeWind')));
        if (els.crownPill) els.crownPill.textContent = st.crownPos === 0 ? (st.locked ? T('crown0') : T('crown0Unlocked')) : T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = (st.crownPos === 0 ? (st.locked ? T('crownS0') : T('crownS0Wind')) : T('crownS' + st.crownPos)) + (st.crownPos === 0 && !st.locked && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        /* v61: 조작 시트 직접 조작 용두 한 줄 세그먼트 + 1줄 설명 */
        document.querySelectorAll('#diverCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('diverCrownDesc'); if (dcd) dcd.textContent = st.crownPos === 0 ? (st.locked ? T('crownDescLocked') : T('crownDescWind')) : T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjBezel) els.adjBezel.textContent = elapsedText();
        if (els.soundTx) els.soundTx.textContent = soundOn ? T('soundOn') : T('soundOff');
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      function loop() {
        if (!st.active) return;
        const d = new Date();
        const beat = Math.floor((d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000) * 6);
        if (beat !== lastBeat) {
          lastBeat = beat;
          paint();
          if (d.getSeconds() !== loop._sec) { loop._sec = d.getSeconds(); renderAdjust(); }
        }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastBeat = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── 베젤: 120클릭 단방향(반시계) ── */
      function mod120(n) { return ((Math.round(n) % 120) + 120) % 120; }
      function setBezel(clicks, silent) {
        const prev = st.bezelClicks;
        st.bezelClicks = mod120(clicks);
        if (!silent && st.bezelClicks !== prev) clickFeedback();
        paint(); renderAdjust();
        return st.bezelClicks;
      }
      function bezelBy(delta) {
        // 반시계(+)만 허용. 시계 방향(-)은 단방향 베젤이라 무시
        if (!st.active) return;
        if (delta <= 0) return;
        setBezel(st.bezelClicks + delta);
        flashHot('bezel');
      }
      function initBezelDrag() {
        if (dragReady) return;
        const bez = q('spbBezelG');
        if (!bez) return;
        dragReady = true;
        let dragging = false, lastAng = 0, acc = 0, pid = null;
        const angOf = (e) => {
          const svg = els.svg || bez.ownerSVGElement;
          if (!svg || !svg.createSVGPoint) return 0;
          const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
          const m = svg.getScreenCTM(); if (!m) return 0;
          const p = pt.matrixTransform(m.inverse());
          return Math.atan2(p.x - CX, -(p.y - CY)) * 180 / Math.PI; // 12시=0°, 시계 방향 +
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
          if (acc < 0) acc = 0;            // 시계 방향(되돌리기)은 단방향 베젤이라 반영하지 않음
          while (acc >= 3) { acc -= 3; bezelBy(1); }
        });
        const end = () => { if (!dragging) return; dragging = false; acc = 0; try { if (pid != null && bez.releasePointerCapture) bez.releasePointerCapture(pid); } catch (err) {} pid = null; };
        bez.addEventListener('pointerup', end);
        bez.addEventListener('pointercancel', end);
      }

      /* ── 용두: 잠금(스크루다운)과 단수를 분리 (#11)
         풀기 → 0단 수동 감기 → 1단 날짜 → 2단 시각(해킹) → 다시 잠그기 ── */
      function enterHack() { if (st.hackBaseMs == null) st.hackBaseMs = Date.now() + st.timeAddMin * 60000; }
      function leaveHack() {
        if (st.hackBaseMs == null) return;
        st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; /* 멈춘 시각부터 재진행 */
        st.hackBaseMs = null;
      }
      function setCrown(pos, silent) {
        const prev = st.crownPos;
        const next = ((pos % 3) + 3) % 3;
        if (next === 2 && prev !== 2) enterHack();
        if (prev === 2 && next !== 2) leaveHack();
        st.crownPos = next;
        if (next > 0) st.locked = false;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        paint(); renderAdjust();
        return st.crownPos;
      }
      /* v61: 조작 시트 용두 세그 선택 — 0단을 고르면 잠금(스크루다운), 이미 0단이면 잠금 ↔ 풀림 토글 */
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
          /* 1) 풀기: 잠금만 해제, 0단 수동 감기 상태 */
          st.locked = false;
          clickFeedback(); flashHot('crown'); toast(T('crownUnlocked'));
          paint(); renderAdjust();
          return;
        }
        if (st.crownPos === 0) { setCrown(1); return; }          /* 2) 0단 → 1단 날짜 */
        if (st.crownPos === 1) { setCrown(2); return; }          /* 3) 1단 → 2단 시각 */
        /* 4) 2단 → 다시 잠그기 (0단 잠금) */
        setCrown(0);
        st.locked = true;
        clickFeedback(); flashHot('crown'); toast(T('crownLocked'));
        paint(); renderAdjust();
      }
      function crownBy(dir) {
        if (!st.active) return;
        if (st.locked) { toast(T('crown0Locked')); return; }
        if (st.crownPos === 0) {
          /* 잠금 해제된 0단: 시계 방향 = 수동 감기 */
          if (dir > 0) { st.windTurns += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); }
          else { toast(T('noWind')); }
          return;
        }
        if (st.crownPos === 1) {
          /* v110 #01: 6R35 공식 날짜 조정 — 1단에서는 반시계 방향(dir<0) 남짐 없이 날짜 전진(+1일)만 허용한다.
             시계 방향(dir>0)은 공식 절차에 없는 역방향 변경이라 날짜를 줄이지 않고 무효 안내 토스트만 띄운다. */
          if (dir > 0) { toast(T('dateCCWOnly')); flashHot('crown'); return; }
          /* v70 #1·#2: 21:00~01:00 금지 시간대 — 규칙표(dateDanger) 공통 헴퍼가 wbConfirm(계속 변경/중단) 모달 */
          const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
          if (!dateChangeGuard('seiko', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) { flashHot('crown'); return; }
          st.dateAdd += 1;
        } else {
          /* 2단: 해킹 중 고정 시각에서 용두로 바꾼 만큼만 이동 */
          if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.bezelClicks = 0;
        st.locked = true; st.windTurns = 0; st.hackBaseMs = null;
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
        const list = SPB_FEATURES[activeCat] || [];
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
        if (typeof stp.crown === 'number') {
          const nx = ((stp.crown % 3) + 3) % 3;
          if (nx === 2 && st.crownPos !== 2) enterHack();
          if (st.crownPos === 2 && nx !== 2) leaveHack();
          st.crownPos = nx;
          if (nx > 0) st.locked = false;
        }
        if (stp.locked === true) st.locked = true;
        else if (stp.locked === false) st.locked = false;
        if (typeof stp.bezel === 'number') st.bezelClicks = mod120(stp.bezel);
        if (stp.dateBy) st.dateAdd += stp.dateBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('spbStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        /* v33: 시연 단계에 맞는 오른쪽 핫스팟 링 펄스 — 베젤 회전=Bezel / 용두(1·2단·태엽·잠금)=Crown */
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
        st.bezelClicks = 0; st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.locked = true; st.hackBaseMs = null;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('spbStage'); if (se) se.classList.remove('winding'); }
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
        st.bezelClicks = 0; st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.locked = true; st.hackBaseMs = null;
        initBezelDrag();
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('spbStage'); if (se) se.classList.remove('winding'); }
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

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive,
        bezelBy, setBezel, crownNext, crownBy, crownPick, setCrown, resetOffsets, toggleSound, setSound, syncLume, findFeat, capOf,
        tFeatN, tFeatX, setHot, flashHot, catOf, hotBezel, hotCrown,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v36: SPB143·서브마리너 공용 직접 조작 버튼 라우터 */
    function diverCall(fn, arg) {
      const m = (activeWatchId === 'sub') ? SUB : SPB;
      if (m && typeof m[fn] === 'function') m[fn](arg);
    }
