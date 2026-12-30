// Watch Box v77 — watches/tankmust.js: Cartier Tank Must Large (WSTA0041 · 고효율 쿼츠) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v76 — 11번 · 까르띠에 탱크 머스트 라지(Tank Must Large) WSTA0041 — PRO
       · 공식 스펙: 직사각형 드레스 워치 33.7 × 25.5mm · 스틸 · 3 bar(30m) · 사파이어
         고효율 쿼츠(약 8년 배터리) · 블루 스틸 검형 시·분침 · 로마 숫자 · 블루 스피넬 카보숑 용두
       · 공식 용두 2단: 0 푸시인 잠금(3 bar) · 1 시각 맞추기 (초침 없음 · 날짜 없음 · 야광 없음)
       · v77 MAN-03/M07: 용두 1단으로 뽑으면 바늘이 그 자리에서 완전히 멈추고(해킹), 0단으로 밀어 넣는 순간부터 설정한 시각 기준으로 작동 재개
       ══════════════════════════════════════════════════════════ */
    const TANK_I18N = {
      ko: {
        liveTitle: '탱크 머스트 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '3 BAR · 쿼츠 · 약 8년',
        crown0: '용두 0단 · 기본', crown1: '용두 1단 · 시각 조정',
        crownS0: '0단 · 기본', crownS1: '1단 · 시각 조정',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐',
        crown0Locked: '용두가 0단(눌러 넣은 상태)입니다. 용두를 한 칸 뽑아 1단으로 만들면 시각을 맞출 수 있습니다.',
        turnUnit: '분', hourUnit: '시간', battWord: '배터리', battTag: '예시',
        noLume: '야광 없음 — 탱크 머스트는 드레스 다이얼입니다. 로마 숫자와 블루 스틸 바늘에 축광 도료가 없어 야광이 빛나지 않습니다.',
        timeOnlyNote: '탱크 머스트는 초침과 날짜 창이 없는 시·분 2바늘 쿼츠 시계입니다 — 평소에는 분침이 1분에 한 번 똑딱 움직이고, 용두를 1단으로 뽑으면 바늘이 그 자리에서 멈춥니다.',
        demoWord: '시연', modeAuto: '쿼츠 · 고효율', modeBadgeSet: '용두 · 시각', modeBadgeWind: '용두 · 기본', livePill: '실시간',
        previewBadge: (n) => `Pro 미리보기 · ${n}초`,
        featN: {
          tankCrown0: '푸시인 용두 잠금 (3 bar)', tankTime: '1단 · 시각 맞추기 (시·분침)', tankInit: '처음 맞추는 순서',
          tankBattery: '고효율 쿼츠 (약 8년 배터리)', tankLume: '야광 없음 (드레스 다이얼)'
        },
        featX: {
          tankCrown0: ['눌러 넣으면 0단 잠금', '용두를 케이스 쪽으로 끝까지 눌러 넣으면 3 bar(30m) 방수가 유효합니다'],
          tankTime: ['1단 · 시계 방향', '용두를 한 칸 뽑으면 바늘이 그 자리에서 멈추고, 시계 방향으로 돌리면 분침이 1분씩 앞으로 갑니다'],
          tankInit: ['1단 → 0단', '용두를 뽑아(바늘 정지) 현재 시각에 맞춘 뒤, 케이스 쪽으로 꾹 눌러 넣으면 설정한 시각부터 다시 움직입니다'],
          tankBattery: ['약 8년', '고효율 쿼츠 무브먼트로 배터리 수명이 약 8년입니다 — 초침이 없어 소모가 적습니다'],
          tankLume: ['야광 없음', '드레스 다이얼 — 축광 도료가 없어 녹색 야광이 빛나지 않습니다']
        },
        caps: {
          tankCrown0: [
            '1단계: 용두는 누르고 빼는 푸시인 방식입니다(스크류다운 아님). 0단은 용두가 케이스 안으로 들어가 있는 기본 상태입니다.',
            '2단계: 용두가 0단에 완전히 눌러 들어가야 3 bar(약 30m) 방수가 보장됩니다. 물속이나 젖은 상태에서는 용두를 조작하지 마세요.'
          ],
          tankTime: [
            '1단계: 용두를 한 칸(1단) 뽑습니다. 시·분 두 바늘만 있는 시계라 1단은 시각 조정 하나뿐입니다 — 용두를 뽑은 순간 바늘이 그 자리에서 멈춥니다(초침과 날짜는 없습니다).',
            '2단계: 용두를 시계 방향으로 돌리면 멈춰 있던 분침이 1분씩 똑딱 움직이며 시침이 함께 앞으로 갑니다. 원하는 시각보다 몇 분 뒤로 맞춘 뒤 시계 방향으로 돌려 정확히 맞추면 편합니다.',
            '3단계: 시각을 맞춘 뒤 용두를 케이스 쪽으로 끝까지 눌러 넣습니다(0단). 용두를 누르는 순간부터 설정한 시각 기준으로 바늘이 다시 움직이며, 방수는 이 0단 상태에서만 유효합니다.'
          ],
          tankInit: [
            '1단계: 용두를 한 칸 뽑아(1단 — 바늘이 멈춥니다) 시계 방향으로 돌려 현재 시각에 맞춥니다.',
            '2단계: 용두를 케이스 쪽으로 꾹 눌러 넣어 0단으로 되돌리면 설정한 시각부터 다시 작동합니다 — 3 bar 방수는 이 상태에서만 보장됩니다.'
          ],
          tankBattery: [
            '1단계: 탱크 머스트 라지(WSTA0041)는 고효율 쿼츠 무브먼트를 씁니다. 초침이 없어 전력 소모가 적어 배터리 수명이 약 8년입니다.',
            '2단계: 이 앱에서는 배터리 잔량을 예시로 보여 줍니다 — 손의 움직임이 둔해지거나 멈추면 까르띠에 공식 서비스에서 배터리와 방수 패킹을 함께 점검받으세요.'
          ],
          tankLume: [
            '1단계: 탱크 머스트는 드레스 다이얼 모델로, 로마 숫자와 블루 스틸 검형 바늘에 축광 도료가 없습니다. 그래서 야광을 켜도 발광하지 않습니다 — 거짓 발광을 넣지 않는 것이 정확한 표현입니다.',
            '2단계: 어두운 곳에서는 실버 다이얼의 반사광과 블루 스틸 바늘의 푸른빛만 보입니다. 정장 차림에 어울리도록 야광을 넣지 않은 마감입니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Tank Must running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '3 BAR · QUARTZ · ~8 YEARS',
        crown0: 'Crown 0 · Push-in', crown1: 'Crown 1 · Time setting',
        crownS0: '0 · Push-in', crownS1: '1 · Time setting',
        soundOn: 'Sound ON', soundOff: 'Sound OFF',
        crown0Locked: 'The crown is at position 0 (pushed in). Pull it out one notch to position 1 to set the time.',
        turnUnit: ' min', hourUnit: ' h', battWord: 'Battery', battTag: 'Example',
        noLume: 'No lume — the Tank Must is a dress dial. The Roman numerals and blued-steel hands have no luminous coating, so nothing glows in the dark.',
        timeOnlyNote: 'The Tank Must is a two-hand (hour and minute) quartz watch with no seconds hand and no date — the minute hand jumps once a minute, and pulling the crown to position 1 stops the hands on the spot.',
        demoWord: 'Demo', modeAuto: 'QUARTZ · HIGH AUTONOMY', modeBadgeSet: 'CROWN · TIME', modeBadgeWind: 'CROWN · PUSH-IN', livePill: 'LIVE',
        previewBadge: (n) => `Pro preview · ${n}s`,
        featN: {
          tankCrown0: 'Push-in crown lock (3 bar)', tankTime: 'Position 1 · Time setting (hour & minute)', tankInit: 'Initial setting order',
          tankBattery: 'High-autonomy quartz (~8-year battery)', tankLume: 'No lume (dress dial)'
        },
        featX: {
          tankCrown0: ['Press in to lock at position 0', 'Push the crown fully into the case and 3 bar (30 m) water resistance is active'],
          tankTime: ['Position 1 · clockwise', 'Pull the crown out one notch — the hands stop on the spot; turn clockwise to advance the minute hand one minute at a time'],
          tankInit: ['Pos 1 → Pos 0', 'Pull the crown (hands stop), set the current time, then press it firmly into the case — it resumes from the time you set'],
          tankBattery: ['About 8 years', 'The high-autonomy quartz movement gives about 8 years of battery life — no seconds hand means very low consumption'],
          tankLume: ['No lume', 'Dress dial — there is no luminous paint, so no green glow appears']
        },
        caps: {
          tankCrown0: [
            'Step 1: The crown is a push-pull type (not screw-down). Position 0 is the normal state with the crown pushed fully into the case.',
            'Step 2: 3 bar (about 30 m) water resistance is guaranteed only with the crown pushed fully home at position 0. Never operate the crown while wet or underwater.'
          ],
          tankTime: [
            'Step 1: Pull the crown out one notch to position 1. This is a two-hand watch with only hour and minute hands, so position 1 does one thing: time setting — the hands stop on the spot as soon as the crown is pulled (there is no seconds hand and no date).',
            'Step 2: Turn the crown clockwise and the stopped minute hand ticks forward one minute at a time, taking the hour hand with it. Setting a few minutes past the target and then turning back to the exact time makes fine setting easier.',
            'Step 3: Push the crown firmly back into the case to position 0. The hands resume from the time you set the moment you push it in, and water resistance holds only in this position 0 state.'
          ],
          tankInit: [
            'Step 1: Pull the crown one notch (position 1 — the hands stop) and turn it clockwise to set the current time.',
            'Step 2: Press the crown firmly into the case to return to position 0 — the watch resumes from the time you set, and 3 bar water resistance holds only in this state.'
          ],
          tankBattery: [
            'Step 1: The Tank Must Large (WSTA0041) uses a high-autonomy quartz movement. With no seconds hand its power draw is very low, giving about 8 years of battery life.',
            'Step 2: This app shows the battery level as an example — if the hands slow down or stop, have the battery and water-resistance gaskets checked together at an authorised Cartier service centre.'
          ],
          tankLume: [
            'Step 1: The Tank Must is a dress-dial model: the Roman numerals and blued-steel sword hands carry no luminous coating, so turning Lume on does not make anything glow — showing none is the accurate depiction.',
            'Step 2: In low light you see only the reflection of the silvered dial and the blue of the steel hands. The finish is made for formal wear rather than glow-in-the-dark legibility.'
          ]
        }
      },
      ja: {
        liveTitle: 'タンク マスト リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '3 BAR · クオーツ · 約8年',
        crown0: 'リューズ0段・通常', crown1: 'リューズ1段・時刻合わせ',
        crownS0: '0段・通常', crownS1: '1段・時刻合わせ',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ',
        crown0Locked: 'リューズは0段（押し込まれた状態）です。リューズを1段引き出すと時刻を合わせられます。',
        turnUnit: '分', hourUnit: '時間', battWord: 'バッテリー', battTag: '例',
        noLume: '夜光なし — タンク マストはドレスダイヤルです。ローマ数字とブルースチール針に蓄光塗料がないため、暗所で光りません。',
        timeOnlyNote: 'タンク マストは秒針も日付もない時・分2針のクオーツ時計です — 分針は1分ごとに1回刻み、リューズを1段引き出すと針はその場で止まります。',
        demoWord: 'デモ', modeAuto: 'クオーツ・高効率', modeBadgeSet: 'リューズ・時刻', modeBadgeWind: 'リューズ・通常', livePill: 'ライブ',
        previewBadge: (n) => `Pro プレビュー · ${n}秒`,
        featN: {
          tankCrown0: '押し込み式リューズのロック（3 bar）', tankTime: '1段・時刻合わせ（時・分針）', tankInit: '初回設定の順序',
          tankBattery: '高効率クオーツ（約8年の電池寿命）', tankLume: '夜光なし（ドレスダイヤル）'
        },
        featX: {
          tankCrown0: ['押し込むと0段ロック', 'リューズをケース側へ最後まで押し込むと3 bar（30m）防水が有効になります'],
          tankTime: ['1段・時計回り', 'リューズを1段引き出すと針はその場で止まり、時計回りに回すと分針が1分ずつ進みます'],
          tankInit: ['1段 → 0段', 'リューズを引き出し（針は停止）現在時刻に合わせてからケース側へ押し込むと、設定した時刻から再び動きます'],
          tankBattery: ['約8年', '高効率クオーツで電池寿命は約8年 — 秒針がないため消費が少ない'],
          tankLume: ['夜光なし', 'ドレスダイヤル — 蓄光塗料がないため緑の夜光は光りません']
        },
        caps: {
          tankCrown0: [
            'ステップ1：リューズは押し引き式（ねじ込みではありません）。0段はリューズがケースに収まっている通常状態です。',
            'ステップ2：リューズが0段に完全に押し込まれているときだけ3 bar（約30m）防水が保証されます。水中・濡れた状態で操作しないでください。'
          ],
          tankTime: [
            'ステップ1：リューズを1段引き出します。時・分の2針だけの時計なので、1段は時刻合わせだけです — リューズを引いた瞬間に針はその場で止まります（秒針と日付はありません）。',
            'ステップ2：リューズを時計回りに回すと、止まっていた分針が1分ずつ刻みながら進み、時針も一緒に動きます。目標より数分先まで進めてから戻すと合わせやすくなります。',
            'ステップ3：時刻を合わせたらリューズをケース側へ最後まで押し込みます（0段）。押し込んだ瞬間から設定した時刻を基準に針が再び動き出し、防水はこの0段の状態でのみ有効です。'
          ],
          tankInit: [
            'ステップ1：リューズを1段引き（針は停止）、時計回りに回して現在時刻に合わせます。',
            'ステップ2：リューズをケース側へ押し込んで0段に戻すと、設定した時刻から再び動き出します — 3 bar防水はこの状態でだけ保証されます。',
          ],
          tankBattery: [
            'ステップ1：タンク マスト ラージ（WSTA0041）は高効率クオーツムーブメントを搭載します。秒針がないため消費電力が少なく、電池寿命は約8年です。',
            'ステップ2：このアプリではバッテリー残量を例として表示します — 針の動きが鈍くなったり止まったりしたら、カルティエ正規サービスで電池と防水パッキンを一緒に点検してください。'
          ],
          tankLume: [
            'ステップ1：タンク マストはドレスダイヤルのモデルで、ローマ数字とブルースチールの剣針に蓄光塗料がありません。夜光をオンにしても発光しません — 偽の発光を入れないのが正確な表現です。',
            'ステップ2：暗所ではシルバー文字盤の反射とブルースチール針の青みだけが見えます。フォーマルに合うよう夜光を入れない仕上げです。'
          ]
        }
      }
    };

    /* 기능 카탈로그 — 카드 순서: 0단 잠금 → 1단 시각 → 처음 순서 → 고유 특징 → 야광 없음 */
    const TANK_FEATURES = {
      sat: [
        { id: 'tankCrown0', key: 'Push-in', steps: [
          { crown: 1, dur: 2000 },
          { crown: 0, dur: 2200 }
        ] },
        { id: 'tankTime', key: 'Crown 1', steps: [
          { crown: 1, timeBy: 0, dur: 1600 },
          { crown: 1, timeBy: 23, dur: 2200 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'tankInit', key: '1단 → 0단', steps: [
          { crown: 1, timeBy: 12, dur: 1900 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'tankBattery', key: '~8 years', steps: [
          { batt: 20, dur: 2200 },
          { batt: 92, dur: 2200 }
        ] }
      ],
      measure: [
        { id: 'tankLume', key: 'No lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const TANK = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 304.4, MIN0 = 47.7;
      const st = {
        crownPos: 0,      // 0 기본 · 1 시각 조정(뽑으면 바늘 정지)
        timeAddMin: 0,
        hackBaseMs: null, // v77 MAN-03: 1단 용두를 뽑아 멈춘 시각(고정 기준)
        hackFromMs: null, // v77 MAN-03: 1단으로 뽑은 순간의 기준 시각(조정량 표시용)
        battPct: 92,
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastMin = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return TANK_I18N[lang] || TANK_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (TANK_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || TANK_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (TANK_I18N.ko.caps[id] && TANK_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(TANK_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      /* v77 MAN-03: 용두 1단으로 뽑은 동안 바늘 완전 정지 — 밀어 넣는 순간부터 설정 시각 기준으로 재개 */
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }

      function cache() {
        els = {
          svg: document.querySelector('#tankStage .tank-svg'),
          h: q('tankHourHand'), m: q('tankMinHand'),
          adjCrown: q('tankAdjCrownV'), adjTime: q('tankAdjTime'), adjBatt: q('tankAdjBatt'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = q('tankHotCrown'), gc = q('tankGlowCrown');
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
        for (const k in TANK_FEATURES) { if (TANK_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('tankmust')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'tankCrown0' : 'tankTime');
      }
      function initHotspotBind() {
        const hc = q('tankHotCrown');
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

      /* 탱크 머스트는 초침·날짜 없음 — 분 단위로 움직이는 시·분 2바늘 */
      function paint() {
        if (!els.svg) return;
        const d = nowDate();
        const mm = d.getMinutes();
        const hAng = ((d.getHours() % 12) * 30 + mm * 0.5) % 360;
        const mAng = mm * 6;
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - HOUR0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - MIN0).toFixed(2)} ${CX} ${CY})`);
      }

      function renderAdjust() {
        if (activeWatchId !== 'tankmust') return;
        const d = nowDate();
        const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.digHM) els.digHM.textContent = hm;
        if (els.adjTime) els.adjTime.textContent = hm;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 1 ? T('modeBadgeSet') : T('modeAuto');
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        const _delta = st.crownPos === 1 ? (st.hackBaseMs != null && st.hackFromMs != null ? Math.round((st.hackBaseMs - st.hackFromMs) / 60000) : Math.round(st.timeAddMin)) : 0;
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && _delta ? ` · ${_delta >= 0 ? '+' : ''}${_delta}${T('turnUnit')}` : '');
        document.querySelectorAll('#tankCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('tankCrownDesc'); if (dcd) dcd.textContent = T('crownS' + st.crownPos); }
        if (els.adjBatt) els.adjBatt.innerHTML = `${Math.round(st.battPct)}% <span class="ex-tag">${T('battTag')}</span>`;
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
      }

      /* 분 단위 루프 — 분이 바뀔 때만 바늘을 다시 그린다 */
      function loop() {
        if (!st.active) return;
        const d = nowDate();
        const key = d.getHours() * 60 + d.getMinutes();
        if (key !== lastMin) { lastMin = key; paint(); renderAdjust(); }
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); lastMin = -1; raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      /* ── 용두: 0 기본(푸시인) · 1 시각 조정(시계 방향 전진) ── */
      function setCrown(pos, silent) {
        const next = ((pos % 2) + 2) % 2;
        /* v77 MAN-03: 0→1 뽑으면 그 시각에 고정(해킹), 1→0 밀어 넣으면 설정 시각을 새 오프셋으로 반영해 재개 */
        if (next === 1 && st.crownPos !== 1) { st.hackFromMs = Date.now() + st.timeAddMin * 60000; st.hackBaseMs = st.hackFromMs; }
        if (st.crownPos === 1 && next !== 1 && st.hackBaseMs != null) { st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; st.hackBaseMs = null; st.hackFromMs = null; }
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } }
        paint(); renderAdjust();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown(st.crownPos + 1); }
      function crownPick(pos) {
        if (!st.active) return;
        const n = ((pos % 2) + 2) % 2;
        if (n === st.crownPos) return;
        setCrown(n);
      }
      function crownBy(dir) {
        if (!st.active) return false;
        if (st.crownPos === 0) { toast(T('crown0Locked')); return false; }
        /* 1단: 시계 방향(dir>0)으로 돌리면 시·분침이 앞으로 */
        if (st.hackBaseMs != null) st.hackBaseMs += (dir > 0 ? 1 : -1) * 60000; else st.timeAddMin += dir > 0 ? 1 : -1;
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
        return true;
      }
      function resetOffsets() {
        st.timeAddMin = 0; st.crownPos = 0; st.hackBaseMs = null; st.hackFromMs = null; st.battPct = 92;
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); }
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      /* 탱크 머스트는 야광이 없는 드레스 다이얼 — 야광 토글 시 '야광 없음' 안내 후 원상 복구 */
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
        const list = TANK_FEATURES[activeCat] || [];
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
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (typeof stp.batt === 'number') st.battPct = Math.max(0, Math.min(100, stp.batt));
        if (typeof stp.lume === 'boolean') syncLume(stp.lume);
        const stageEl = document.getElementById('tankStage');
        if (stageEl) {
          stageEl.classList.remove('winding');
          stageEl.classList.remove('beat');
        }
        let hot = null;
        if (typeof stp.crown === 'number') hot = stp.crown > 0 ? 'crown' : null;
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.timeBy || typeof stp.batt === 'number') clickFeedback();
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
        st.timeAddMin = 0; st.crownPos = 0; st.hackBaseMs = null; st.hackFromMs = null; st.battPct = 92;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('tankStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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
        st.crownPos = 0; st.timeAddMin = 0; st.hackBaseMs = null; st.hackFromMs = null; st.battPct = 92;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('tankStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); } }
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

    /* v76: 탱크 머스트 전용 직접 조작 버튼 라우터 */
    function tankCall(fn, arg) {
      if (TANK && typeof TANK[fn] === 'function') TANK[fn](arg);
    }

    /* v76: 탱크 머스트 전역 I18N 키 */
    Object.assign(I18N.ko, {
      toastTank: '지금 착용 중인 까르띠에 탱크 머스트 라지 WSTA0041입니다',
      msHintTank: '용두 0~1단',
      tankCatTime: '용두·시각', tankCatMove: '무브먼트·배터리', tankCatLume: '야광 없음',
      ariaHotCrownTank: '용두 (3시): 짧게=0·1단 전환, 길게=용두 시계 방향 회전',
      tankAdjCrown: '용두', tankAdjTimeL: '시각', tankAdjMoveL: '무브먼트', tankAdjBattL: '배터리',
      tankAdjWaterL: '방수 / 유리', tankAdjWaterV: '3 bar · 사파이어',
      tankAdjMoveV: '고효율 쿼츠 · 초침 없음',
      tankAdjNote: '탱크 머스트는 초침·날짜·야광이 없는 시·분 2바늘 쿼츠 시계입니다. 용두는 위 0~1단 버튼으로 고르고(0단 다시 누르면 잠금 ↔ 1단 뽑기), 1단에서 회전 버튼으로 시계 방향 회전 시 시·분침이 앞으로 갑니다. 조작 후에는 용두를 0단까지 꼭 눌러 넣으세요(3 bar 방수).',
      tankWarnTitle: '용두를 0단까지 꼭 눌러 넣으세요 (3 bar · 30m)',
      tankWarnBody: '3 bar(약 30m) 방수는 용두가 0단에 완전히 눌러 들어간 상태에서만 보장됩니다. 물속·젖은 상태에서는 용두를 조작하지 마세요. 가죽 스트랩은 물·땀·화장품에 약하니 수영·샤워·사우나 때는 벗고, 젖으면 통풍시켜 말리며 열·직사광선은 피하세요. 온천·사우나의 뜨거운 김과 화학용품, 강한 자성(스마트폰·스피커 등)과 충격을 피하고, 정기 점검은 까르띠에 공식 서비스센터에서 받으세요.',
      tankChk1T: '용두 0단 완전히 눌림 확인 (3 bar)', tankChk1D: '입수·세척 전에 용두가 케이스에 완전히 눌려 0단인지 확인 — 방수는 이 상태에서만 유효',
      tankChk2T: '가죽 스트랩 관리 (물·땀·화장품)', tankChk2D: '그레인 카프스킨 스트랩 — 젖으면 통풍시켜 말리고 열·직사광선 금지, 수영·사우나는 착용 해제',
      tankChk3T: '방수 점검 (2년마다 · 공식 서비스센터)', tankChk3D: '개스킷은 노후·부식 — 물에 쓰는 시계는 2년마다 방수 점검',
      tankChk4T: '배터리·정기 서비스 (배터리 약 8년)', tankChk4D: '고효율 쿼츠 배터리는 약 8년 — 손이 둔해지면 공식 서비스에서 배터리·패킹 교체',
      tankSpecTitle: 'Tank Must Large WSTA0041 (고효율 쿼츠) 스펙',
      tankSpecMoveV: '고효율 쿼츠 (약 8년 배터리) · 시·분 (초침 없음)',
      tankSpecCaseV: '스틸 33.7 × 25.5mm · 두께 6.6mm · 사파이어 크리스털(정사각) · 합성 스피넬 카보숑 용두',
      tankSpecWRV: '3 bar (약 30m) / 사파이어 크리스털',
      tankSpecDialV: '실버 다이얼 · 로마 숫자 · 블루 스틸 검형 시·분침 · 미닛 트랙',
      tankSpecStrapV: '블랙 그레인 카프스킨 스트랩 (교체형) · 스틸 아르디용 버클',
      tankSpecFuncV: '시·분 · 초침 없음 · 날짜 없음 · 야광 없음 (드레스 다이얼)'
    });
    Object.assign(I18N.en, {
      toastTank: 'Cartier Tank Must Large WSTA0041 is the watch on your wrist now',
      msHintTank: 'Crown 0–1',
      tankCatTime: 'Crown · Time', tankCatMove: 'Movement · Battery', tankCatLume: 'No lume',
      ariaHotCrownTank: 'Crown (3 o’clock): short = toggle position 0/1, long = turn crown clockwise',
      tankAdjCrown: 'Crown', tankAdjTimeL: 'Time', tankAdjMoveL: 'Movement', tankAdjBattL: 'Battery',
      tankAdjWaterL: 'Water resistance / Glass', tankAdjWaterV: '3 bar · sapphire',
      tankAdjMoveV: 'High-autonomy quartz · no seconds',
      tankAdjNote: 'The Tank Must is a two-hand (hour and minute) quartz watch with no seconds hand, no date and no lume. Pick a crown position with the 0–1 buttons above (tap 0 again to push in ↔ pull out), and turn the crown clockwise at position 1 to advance the hour and minute hands. After setting, push the crown fully home to position 0 (3 bar water resistance).',
      tankWarnTitle: 'Always push the crown fully in to position 0 (3 bar · 30 m)',
      tankWarnBody: '3 bar (about 30 m) water resistance is guaranteed only with the crown pushed fully home at position 0. Never operate the crown while wet or underwater. The leather strap is sensitive to water, sweat and cosmetics — take the watch off for swimming, showers and saunas, let a wet strap dry in the air and avoid heat and direct sunlight. Avoid hot spa or sauna steam, chemicals, strong magnetism (phones, speakers) and shocks, and have the watch serviced by an authorised Cartier service centre.',
      tankChk1T: 'Crown fully pushed in at position 0 (3 bar)', tankChk1D: 'Before entering water or cleaning, check the crown is pressed fully into the case at position 0 — water resistance holds only then',
      tankChk2T: 'Leather strap care (water · sweat · cosmetics)', tankChk2D: 'Grained calfskin strap — let it dry in the air if wet, avoid heat and direct sunlight, take it off for swimming and saunas',
      tankChk3T: 'Water-resistance check (every 2 years · service centre)', tankChk3D: 'Gaskets age and corrode — have water resistance checked every 2 years',
      tankChk4T: 'Battery & regular service (battery about 8 years)', tankChk4D: 'The high-autonomy quartz battery lasts about 8 years — if the hands slow down, have the battery and gaskets replaced at a Cartier service centre',
      tankSpecTitle: 'Tank Must Large WSTA0041 (high-autonomy quartz) specs',
      tankSpecMoveV: 'High-autonomy quartz (about 8-year battery) · hours, minutes (no seconds hand)',
      tankSpecCaseV: 'Steel 33.7 × 25.5 mm · 6.6 mm thick · sapphire crystal (rectangular) · beaded crown with synthetic spinel cabochon',
      tankSpecWRV: '3 bar (about 30 m) / sapphire crystal',
      tankSpecDialV: 'Silvered dial · Roman numerals · blued-steel sword hands · minute track',
      tankSpecStrapV: 'Black grained calfskin strap (interchangeable) · steel ardillon buckle',
      tankSpecFuncV: 'Hours, minutes · no seconds hand · no date · no lume (dress dial)'
    });
    Object.assign(I18N.ja, {
      toastTank: '現在着用中のカルティエ タンク マスト ラージ WSTA0041です',
      msHintTank: 'リューズ 0〜1段',
      tankCatTime: 'リューズ・時刻', tankCatMove: 'ムーブメント・電池', tankCatLume: '夜光なし',
      ariaHotCrownTank: 'リューズ（3時）：短押し＝0・1段の切替、長押し＝リューズを時計回りに回す',
      tankAdjCrown: 'リューズ', tankAdjTimeL: '時刻', tankAdjMoveL: 'ムーブメント', tankAdjBattL: '電池',
      tankAdjWaterL: '防水・ガラス', tankAdjWaterV: '3 bar・サファイア',
      tankAdjMoveV: '高効率クオーツ・秒針なし',
      tankAdjNote: 'タンク マストは秒針・日付・夜光のない時・分2針のクオーツ時計です。リューズは上の0〜1段ボタンで選び（0段をもう一度押すと押し込み ↔ 1段引き出し）、1段で回転ボタンを時計回りに回すと時・分針が進みます。操作後はリューズを0段までしっかり押し込んでください（3 bar防水）。',
      tankWarnTitle: 'リューズを0段までしっかり押し込んでください（3 bar・30m）',
      tankWarnBody: '3 bar（約30m）防水はリューズが0段に完全に押し込まれているときだけ保証されます。水中・濡れた状態でリューズを操作しないでください。レザーストラップは水・汗・化粧品に弱いため、水泳・シャワー・サウナでは外し、濡れたら風通しの良い場所で乾かして熱・直射日光を避けてください。温泉・サウナの熱い蒸気、化学薬品、強い磁気（スマホ・スピーカーなど）・衝撃を避け、定期点検はカルティエ正規サービスセンターで受けてください。',
      tankChk1T: 'リューズ0段 完全に押し込まれているか確認（3 bar）', tankChk1D: '入水・洗浄の前にリューズがケースに完全に押し込まれ0段であることを確認 — 防水はその状態でのみ有効',
      tankChk2T: 'レザーストラップのケア（水・汗・化粧品）', tankChk2D: 'グレイン カーフスキン — 濡れたら風通し良く自然乾燥、熱・直射日光は禁止。水泳・サウナでは外す',
      tankChk3T: '防水点検（2年ごと・正規サービスセンター）', tankChk3D: 'パッキンは経年劣化・腐食する — 水を使う時計は2年ごとに防水点検',
      tankChk4T: '電池・定期整備（電池寿命 約8年）', tankChk4D: '高効率クオーツの電池は約8年 — 針の動きが鈍くなったら正規サービスで電池・パッキンを交換',
      tankSpecTitle: 'タンク マスト ラージ WSTA0041（高効率クオーツ）仕様',
      tankSpecMoveV: '高効率クオーツ（電池寿命 約8年）・時・分（秒針なし）',
      tankSpecCaseV: 'スチール 33.7 × 25.5mm・厚さ6.6mm・サファイアクリスタル（スクエア）・合成スピネル カボションのリューズ',
      tankSpecWRV: '3 bar（約30m）/ サファイアクリスタル',
      tankSpecDialV: 'シルバー文字盤・ローマ数字・ブルースチール剣針・ミニッツトラック',
      tankSpecStrapV: 'ブラック グレイン カーフスキン ストラップ（交換式）・スチール アーディロン バックル',
      tankSpecFuncV: '時・分・秒針なし・日付なし・夜光なし（ドレスダイヤル）'
    });
