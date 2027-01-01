// Watch Box v99 — watches/bb58.js: Tudor Black Bay Fifty-Eight (M79030N-0001 · Cal. MT5402) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v99 — 14번째 LIVE 시계: 튜더 블랙 베이 58 (39mm 다이버 · 노데이트)
       · 60클릭 단방향(반시계) 회전 베젤 · 12시 삼각형 야광 핍 경과시간
       · 스크류다운 용두 0단(잠금/수동 감기) · 1단 시각 조정 + 해킹(초침 정지)
       · 스노우플레이크 시침 · 연필형 분침 · 다이아몬드 롤리팝 초침 (전부 SVG 벡터)
       · MT5402 28,800회/시(8진동/초) · 70시간 · COSC
       ══════════════════════════════════════════════════════════ */
    const BB_I18N = {
      ko: {
        liveTitle: '블랙 베이 58 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '다이버 200M · 70시간', crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 시각 조정', crown2: '용두 1단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 시각 조정', crownS2: '1단 · 시각 조정', crownS0Wind: '0단 · 수동 감기', crown0Unlocked: '용두 0단 · 풀림', crownDescLocked: '0단 · 잠금 — 한 번 더 탭하면 나사 풀림', crownDescWind: '0단 · 수동 감기 — 한 번 더 탭하면 잠금',
        turnUnit: '바퀴', crownUnlocked: '잠금을 풀었습니다 — 0단에서 시계 방향으로 돌리면 수동 감기, 한 번 더 누르면 1단 시각 조정입니다.', crownLocked: '용두를 0단까지 잠갔습니다 (200m 방수 유지).',
        dateDanger: '', elapsedWord: '경과', minUnit: '분', clickUnit: '클릭', bezelZero: '0분 · 12시 핍 정렬',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', crown0Locked: '용두 0단에서는 회전해도 시각이 바뀌지 않습니다. 1단으로 뽑거나, 0단에서 태엽을 감을 수 있습니다.', noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 0단에서 시계 방향으로 돌리세요.',
        demoWord: '시연', modeAuto: 'MT5402 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 시각', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        featN: { bbElapsed: '경과시간 측정', bbZero: '베젤 12시 정렬', bbTime: '용두 1단 · 시각 조정', bbWind: '0단 · 수동 태엽 감기', bbLume: '야광', bbCrown0: '스크류다운 용두 잠금' },
        featX: {
          bbElapsed: ['베젤 반시계', '12시 야광 핍을 분침에 맞추고, 분침이 가리키는 베젤 눈금을 읽습니다'],
          bbZero: ['60클릭', '단방향 베젤을 0클릭(12시)으로 되돌려 정렬합니다'],
          bbTime: ['용두 1단', '초침이 12시일 때 1단으로 뽑아 멈추고, 용두를 돌려 시각을 맞춥니다'],
          bbWind: ['시계 방향', '0단에서 용두를 시계 방향으로 천천히 돌려 태엽을 감습니다 (반시계는 감기지 않음)'],
          bbLume: ['야광', '인덱스·시분초침·베젤 12시 핍(삼각형 안)이 발광합니다'],
          bbCrown0: ['반시계 풀기 · 시계 방향 잠금', '조작 전 반시계로 풀고, 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다']
        },
        caps: {
          bbElapsed: [
            '1단계: 용두 0단(잠금) 상태에서 베젤을 반시계 방향으로 돌려 12시 삼각형 안의 야광 핍을 현재 분침 위치에 맞춥니다.',
            '2단계: 베젤은 반시계 방향으로만 도는 단방향 60클릭입니다(1클릭 6°, 1분 = 1클릭). 시계 방향으로는 돌아가지 않으니 강제로 돌리지 마세요.',
            '3단계: 시간이 지나면 분침이 핍을 지나갑니다. 분침이 가리키는 베젤 눈금이 경과 시간입니다 — 다이빙 중에는 잔여 공기 확인용 보조 지침으로만 쓰세요.'
          ],
          bbZero: [
            '1단계: 베젤을 반시계로 30클릭(180°) 돌려 30분 눈금을 12시에 맞춥니다.',
            '2단계: 시계 방향으로는 돌아가지 않습니다 — 단방향 베젤. 다시 30클릭 더 돌리면 12시 핍이 제자리로 돌아옵니다.'
          ],
          bbTime: [
            '1단계: 초침이 12시 위치일 때 용두를 1단으로 뽑습니다. 초침이 그 자리에서 멈춥니다(해킹 기능).',
            '2단계: 용두를 돌려 바늘을 원하는 시각으로 맞춥니다. 블랙 베이 58은 날짜 창이 없는 노데이트 모델이라 날짜 조정 단수는 없습니다.',
            '3단계: 기계식은 목표 시각보다 조금 뒤로 돌렸다가 다시 앞으로 돌려 정확히 맞춘 뒤, 시보에 맞춰 0단으로 밀어 넣고 시계 방향으로 잠급니다. 초침이 즉시 움직입니다.'
          ],
          bbWind: [
            '1단계: 용두를 반시계 방향으로 돌려 잠금을 풀고 0단 상태에서 시계 방향으로 천천히 돌려 태엽을 감습니다. 멈춰 있던 시계는 약 20바퀴 감으면 초침이 움직이고, 끝까지 감으면 약 70시간 갑니다(반시계 방향으로는 감기지 않습니다). 시각은 시계를 걸기 전에 먼저 맞추세요.'
          ],
          bbLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 인덱스 8개 원형·12시 삼각형·3·6·9시 바의 야광이 녹색으로 빛납니다. 스노우플레이크 시침과 분침의 야광 스트립, 초침의 다이아몬드 야광, 베젤 12시 핍도 함께 빛납니다 — 어두운 물속에서도 시간과 경과 시간을 읽을 수 있습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 약 500럭스 이상 빛에 10분쯤 충전하면 몇 시간 빛나고 서서히 어두워집니다. 무해한 축광 도료로 방사성 물질은 들어 있지 않습니다.'
          ],
          bbCrown0: [
            '1단계: 용두 잠금을 풀 때는 반시계 방향으로 돌려 나사를 풉니다. 이어서 0단에서 수동 감기, 1단으로 뽑아 시각을 조정합니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요.',
            '2단계: 조작 후에는 케이스 쪽으로 가볍게 누르며 시계 방향으로 천천히 끝까지 잠급니다 — 200m 다이버 방수가 유효한 상태입니다. 힘으로 밀어 넣지 마세요(나사산이 상할 수 있습니다).'
          ]
        }
      },
      en: {
        liveTitle: 'Black Bay 58 running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: 'DIVER 200M · 70H', crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Time setting', crown2: 'Crown 1 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Time setting', crownS2: '1 · Time setting', crownS0Wind: '0 · Manual winding', crown0Unlocked: 'Crown 0 · Unlocked', crownDescLocked: '0 · Locked — tap again to unscrew', crownDescWind: '0 · Manual winding — tap again to lock',
        turnUnit: ' turns', crownUnlocked: 'Crown unlocked — turn clockwise at position 0 to wind by hand, or tap again for position 1 time setting.', crownLocked: 'Crown screwed down to position 0 (200 m water resistance kept).',
        dateDanger: '', elapsedWord: 'Elapsed', minUnit: ' min', clickUnit: ' clicks', bezelZero: '0 min · pip at 12',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', crown0Locked: 'Turning the crown at position 0 changes nothing. Pull it to position 1 to set the time, or wind the mainspring at position 0.', noWind: 'Turning counter-clockwise does not wind the mainspring. At position 0 turn the crown clockwise.',
        demoWord: 'Demo', modeAuto: 'MT5402 · AUTO', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · SET', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        featN: { bbElapsed: 'Elapsed-time measurement', bbZero: 'Align bezel to 12', bbTime: 'Crown 1 · Time setting', bbWind: 'Position 0 · Manual winding', bbLume: 'Lume', bbCrown0: 'Screw-down crown lock' },
        featX: {
          bbElapsed: ['Bezel CCW', 'Align the luminous pip inside the 12 o’clock triangle with the minute hand and read the bezel graduation it points to'],
          bbZero: ['60 clicks', 'Return the unidirectional bezel to 0 clicks (12 o’clock)'],
          bbTime: ['Crown 1', 'Pull to position 1 at 12 o’clock to hack the seconds, then turn the crown to set the time'],
          bbWind: ['Clockwise', 'At position 0 turn the crown slowly clockwise to wind the mainspring (counter-clockwise does not wind)'],
          bbLume: ['Lume', 'Indices, hour · minute · second hands and the bezel 12 o’clock pip glow'],
          bbCrown0: ['CCW unlock · CW lock', 'Unlock counter-clockwise before use; after use press gently toward the case and turn clockwise to lock']
        },
        caps: {
          bbElapsed: [
            'Step 1: With the crown at 0 (locked), turn the bezel counter-clockwise until the luminous pip in the 12 o’clock triangle points at the current minute hand.',
            'Step 2: The bezel is unidirectional, 60 clicks counter-clockwise (1 click = 6°, 1 minute = 1 click). It will not turn clockwise — do not force it.',
            'Step 3: As time passes the minute hand moves past the pip. The bezel graduation the minute hand points to is the elapsed time — use it only as a guide alongside your air gauge when diving.'
          ],
          bbZero: [
            'Step 1: Turn the bezel counter-clockwise 30 clicks (180°) to bring the 30-minute mark to 12 o’clock.',
            'Step 2: It will not turn clockwise — unidirectional bezel. 30 more clicks return the 12 o’clock pip to its home position.'
          ],
          bbTime: [
            'Step 1: Pull the crown to position 1 when the seconds hand is at 12 o’clock. The seconds hand stops on the spot (hacking).',
            'Step 2: Turn the crown to set the hands to the correct time. The Black Bay 58 has no date window, so there is no date-setting position.',
            'Step 3: With a mechanical watch, turn the hands a little behind the desired time and advance them to the exact time. Push the crown back to position 0 on a time signal and lock it clockwise. The seconds hand starts immediately.'
          ],
          bbWind: [
            'Step 1: Unscrew the crown counter-clockwise, then at position 0 turn it slowly clockwise to wind the mainspring. A stopped watch starts with about 20 turns; fully wound, it runs about 70 hours (counter-clockwise does not wind). Set the time before wearing it.'
          ],
          bbLume: [
            'Step 1: Turn on Lume — the dial dims and the luminous paint on the 8 round indices, the 12 o’clock triangle and the 3, 6 and 9 o’clock bars glows green. The snowflake hour hand, the minute-hand lume strip, the diamond lume of the seconds hand and the bezel 12 o’clock pip glow too, so time and elapsed time stay readable in the dark.',
            'Step 2: Turn off Lume to return to the normal dial. About 10 minutes of light above 500 lux charges it for hours of glow that gradually fades. It is harmless luminous paint with no radioactive substances.'
          ],
          bbCrown0: [
            'Step 1: To unlock, turn the crown counter-clockwise to unscrew it, then wind at position 0 or pull it to position 1 to set the time. Never operate the crown while wet or underwater.',
            'Step 2: After operating, press the crown gently toward the case and turn it clockwise slowly until it stops — 200 m diver’s water resistance is now active. Do not push it in forcefully (the screw threads may be damaged).'
          ]
        }
      },
      ja: {
        liveTitle: 'ブラックベイ 58 リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: 'ダイバー 200M · 70時間', crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・時刻調整', crown2: 'リューズ1段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・時刻調整', crownS2: '1段・時刻調整', crownS0Wind: '0段・手巻き', crown0Unlocked: 'リューズ0段・解除', crownDescLocked: '0段・ロック — もう一度タップで解除', crownDescWind: '0段・手巻き — もう一度タップでロック',
        turnUnit: '回転', crownUnlocked: 'ロックを解除しました — 0段で時計回りに回すと手巻き、もう一度押すと1段の時刻合わせです。', crownLocked: 'リューズを0段まで締めました（200m防水を維持）。',
        dateDanger: '', elapsedWord: '経過', minUnit: '分', clickUnit: 'クリック', bezelZero: '0分・12時ピップ一致',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', crown0Locked: 'リューズ0段では回しても時刻は変わりません。1段に引くか、0段で手巻きができます。', noWind: '反時計回りではぜんまいは巻けません。0段で時計回りに回してください。',
        demoWord: 'デモ', modeAuto: 'MT5402 · オート', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・時刻', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        monthFmt: (m, d) => `${m}月${d}日`,
        featN: { bbElapsed: '経過時間の計測', bbZero: 'ベゼル12時合わせ', bbTime: 'リューズ1段・時刻合わせ', bbWind: '0段・手巻き', bbLume: '夜光', bbCrown0: 'スクリューダウンリューズのロック' },
        featX: {
          bbElapsed: ['ベゼル反時計回り', '12時の三角形の中の夜光ピップを分針に合わせ、分針が指すベゼルの目盛りを読みます'],
          bbZero: ['60クリック', '一方向ベゼルを0クリック（12時）に戻して揃えます'],
          bbTime: ['リューズ1段', '秒針が12時のときに1段へ引き止め、リューズを回して時刻を合わせます'],
          bbWind: ['時計回り', '0段でリューズを時計回りにゆっくり回してゼンマイを巻きます（反時計回りでは巻けません）'],
          bbLume: ['夜光', 'インデックス・時分秒針・ベゼル12時ピップが発光します'],
          bbCrown0: ['反時計で解除・時計回りでロック', '使う前に反時計回りで解除し、使った後はケース側へ押しながら時計回りに締めます']
        },
        caps: {
          bbElapsed: [
            'ステップ1：リューズ0段（ロック）のまま、ベゼルを反時計回りに回し、12時の三角形の中の夜光ピップを今の分針の位置に合わせます。',
            'ステップ2：ベゼルは反時計回りにのみ回る一方向60クリックです（1クリック6°、1分＝1クリック）。時計回りには回らないので無理に回さないでください。',
            'ステップ3：時間が経つと分針がピップを越えて進みます。分針が指すベゼルの目盛りが経過時間です — ダイビング中は残量ゲージの補助としてのみお使いください。'
          ],
          bbZero: [
            'ステップ1：ベゼルを反時計回りに30クリック（180°）回し、30分の目盛りを12時に合わせます。',
            'ステップ2：時計回りには戻りません — 一方向ベゼルです。さらに30クリック回すと12時のピップが元の位置に戻ります。'
          ],
          bbTime: [
            'ステップ1：秒針が12時の位置にあるときにリューズを1段へ引きます。秒針はその場で止まります（ハック機能）。',
            'ステップ2：リューズを回して針を正しい時刻に合わせます。ブラックベイ 58 は日付窓のないノーデイトモデルなので、日付合わせの段はありません。',
            'ステップ3：機械式は目標時刻より少し後ろに戻してから再び進めて正確に合わせ、時報に合わせて0段に押し込み時計回りに締めます。秒針がすぐに動き出します。'
          ],
          bbWind: [
            'ステップ1：リューズを反時計回りに回してロックを外し、0段のまま時計回りにゆっくり回してゼンマイを巻きます。止まっていた時計は約20回転で秒針が動き出し、最後まで巻くと約70時間動きます（反時計回りでは巻けません）。腕に付ける前に時刻を合わせてください。'
          ],
          bbLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、8個の丸インデックス・12時の三角形・3・6・9時のバーの夜光が緑色に光ります。スノーフレーク時針と分針の夜光ストリップ、秒針のダイヤモンド夜光、ベゼル12時のピップも光り、暗い水中でも時刻と経過時間が読めます。',
            'ステップ2：夜光をオフにすると元のダイヤルに戻ります。約500ルクス以上の光で10分ほど充電すると数時間発光し、徐々に暗くなります。放射性物質を含まない無害な蓄光塗料です。'
          ],
          bbCrown0: [
            'ステップ1：ロックを外すときはリューズを反時計回りに回してねじを緩めます。その後0段で手巻き、1段へ引いて時刻を合わせます。濡れているときや水中ではリューズを操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りにゆっくり最後まで締めます — 200mダイバー防水が有効になります。力で押し込まないでください（ねじ山が傷むことがあります）。'
          ]
        }
      }
    };

    /* 블랙 베이 58 기능 카탈로그 — 60클릭 단방향 베젤 · 노데이트(0단 감기/잠금 · 1단 시각) */
    const BB_FEATURES = {
      sat: [
        { id: 'bbElapsed', key: 'Bezel CCW', steps: [
          { crown: 0, bezel: 0, lume: false, dur: 1700 },
          { crown: 0, bezel: 12, lume: false, dur: 1900 },
          { crown: 0, bezel: 12, lume: false, dur: 2100 }
        ] },
        { id: 'bbZero', key: '60 clicks', steps: [
          { crown: 0, bezel: 30, lume: false, dur: 1800 },
          { crown: 0, bezel: 0, lume: false, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'bbCrown0', key: 'Crown 0', steps: [
          { crown: 0, locked: false, dur: 2000 },
          { crown: 0, locked: true, dur: 2200 }
        ] },
        { id: 'bbWind', key: 'Winding', steps: [
          { crown: 0, locked: false, wind: true, dur: 2400 }
        ] },
        { id: 'bbTime', key: 'Crown 1', steps: [
          { crown: 1, timeBy: 0, dur: 1600 },
          { crown: 1, timeBy: 17, dur: 2200 },
          { crown: 0, locked: true, timeBy: 0, dur: 1800 }
        ] }
      ],
      measure: [
        { id: 'bbLume', key: 'Lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const BB = (function () {
      const CX = 530, CY = 690;
      const st = {
        bezelClicks: 0,   // 반시계 클릭 수 (1클릭 = 6°, 60클릭 = 360°)
        crownPos: 0,      // 0 수동 감기(잠금 해제 시) · 1 시각(해킹) — 노데이트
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
      function L() { return BB_I18N[lang] || BB_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (BB_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || BB_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (BB_I18N.ko.caps[id] && BB_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(BB_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#bbStage .bb-svg'),
          bezel: q('bbBezelG'), h: q('bbHourHand'), m: q('bbMinHand'), s: q('bbSecHand'),
          date: null, crown: null,
          adjBezel: q('bbAdjBezel'), adjDate: null, adjCrown: q('bbAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('bbSoundTx'), heroStatus: q('heroStatusText'),
          hotBezel: q('bbHotBezel'), hotCrown: q('bbHotCrown'), glowBezel: q('bbGlowBezel'), glowCrown: q('bbGlowCrown')
        };
      }

      /* ── v33: 우측 조작부 핫스팟(Bezel · Crown) 펄스 글로우 ── */
      let hotTimer = 0;
      function setHot(which) {
        const hb = els.hotBezel || q('bbHotBezel'), hc = els.hotCrown || q('bbHotCrown');
        const gb = els.glowBezel || q('bbGlowBezel'), gc = els.glowCrown || q('bbGlowCrown');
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
        for (const k in BB_FEATURES) { if (BB_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('bb58')) { runAdjustHotspot('bezel', long); return; }
        startFromHot(long ? 'bbZero' : 'bbElapsed');
      }
      function hotCrown(long) {
        if (!st.active) return;
        if (!adjustDemoAllowed('bb58')) { runAdjustHotspot('crown', long); return; }
        startFromHot('bbTime');
      }
      function initHotspotBind() {
        const hb = q('bbHotBezel'), hc = q('bbHotCrown');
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
        const sAng = Math.floor(ssRaw * 8) * 0.75; // v103: MT5402 28,800회/시(4Hz) = 1초에 8스텝 × 0.75° = 6°/초 (구 7.5° 스텝은 10배속 버그)
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng} ${CX} ${CY})`);
        if (els.bezel) els.bezel.setAttribute('transform', `rotate(${-st.bezelClicks * 6} ${CX} ${CY})`);
        if (els.crown) els.crown.setAttribute('transform', `translate(${st.crownPos * 16},0)`);
        if (els.date) els.date.textContent = String(dd.getDate());
      }

      function elapsedText() {
        if (!st.bezelClicks) return T('bezelZero');
        const d = nowDate();
        const minAng = (d.getMinutes() + d.getSeconds() / 60) * 6;
        const pipAng = (360 - st.bezelClicks * 6) % 360;
        const diff = (minAng - pipAng + 360) % 360;
        const mins = Math.round(diff / 6);
        return `${T('elapsedWord')} ${mins}${T('minUnit')} · ${st.bezelClicks}${T('clickUnit')}`;
      }

      function renderAdjust() {
        if (activeWatchId !== 'bb58') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 1 ? T('modeBadgeSet') : (st.locked ? T('modeAuto') : T('modeBadgeWind'));
        if (els.crownPill) els.crownPill.textContent = st.crownPos === 0 ? (st.locked ? T('crown0') : T('crown0Unlocked')) : T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = (st.crownPos === 0 ? (st.locked ? T('crownS0') : T('crownS0Wind')) : T('crownS' + st.crownPos)) + (st.crownPos === 0 && !st.locked && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        /* v61: 조작 시트 직접 조작 용두 한 줄 세그먼트 + 1줄 설명 */
        document.querySelectorAll('#bbCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('bbCrownDesc'); if (dcd) dcd.textContent = st.crownPos === 0 ? (st.locked ? T('crownDescLocked') : T('crownDescWind')) : T('crownS' + st.crownPos); }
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

      /* ── 베젤: 60클릭 단방향(반시계) ── */
      function mod60(n) { return ((Math.round(n) % 60) + 60) % 60; }
      function setBezel(clicks, silent) {
        const prev = st.bezelClicks;
        st.bezelClicks = mod60(clicks);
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
        const bez = q('bbBezelG');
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
          while (acc >= 6) { acc -= 6; bezelBy(1); }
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
        const next = ((pos % 2) + 2) % 2;
        if (next === 1 && prev !== 1) enterHack();
        if (prev === 1 && next !== 1) leaveHack();
        st.crownPos = next;
        if (next > 0) st.locked = false;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        paint(); renderAdjust();
        return st.crownPos;
      }
      /* v61: 조작 시트 용두 세그 선택 — 0단을 고르면 잠금(스크루다운), 이미 0단이면 잠금 ↔ 풀림 토글 */
      function crownPick(pos) {
        if (!st.active) return;
        const n = ((pos % 2) + 2) % 2;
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
        if (st.crownPos === 0) { setCrown(1); return; }          /* 2) 0단 → 1단 시각(해킹) */
        /* 3) 1단 → 다시 잠그기 (0단 잠금) */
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
        /* 1단(시각): 해킹 중 고정 시각에서 용두로 바꾼 만큼만 이동 — 노데이트 모델이라 날짜 조정 없음 */
        if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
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
        const list = BB_FEATURES[activeCat] || [];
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
          const nx = ((stp.crown % 2) + 2) % 2;
          if (nx === 1 && st.crownPos !== 1) enterHack();
          if (st.crownPos === 1 && nx !== 1) leaveHack();
          st.crownPos = nx;
          if (nx > 0) st.locked = false;
        }
        if (stp.locked === true) st.locked = true;
        else if (stp.locked === false) st.locked = false;
        if (typeof stp.bezel === 'number') st.bezelClicks = mod60(stp.bezel);
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('bbStage');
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
        { const se = document.getElementById('bbStage'); if (se) se.classList.remove('winding'); }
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
        { const se = document.getElementById('bbStage'); if (se) se.classList.remove('winding'); }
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

    /* v99: 블랙 베이 58 직접 조작 버튼 라우터 */
    function bbCall(fn, arg) {
      if (activeWatchId !== 'bb58') return;
      if (typeof BB !== 'undefined' && BB && typeof BB[fn] === 'function') BB[fn](arg);
    }
