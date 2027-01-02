// Watch Box v108 — watches/overseas.js: Vacheron Constantin Overseas 4500V/110A-B128 (Cal. 5100) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v108 — 16번째 LIVE 시계: 바쉐론 콘스탄틴 오버시즈 4500V/110A-B128 (스틸 · 래커 블루 선버스트 다이얼 · Cal. 5100)
       · 공식 스펙: 스테인리스 스틸 41mm × 11.0mm · 150m(15 bar) · Cal. 5100 인하우스 오토매틱 4 Hz(28,800 vph)
         · 172부품 · 37석 · 60시간 파워리저브 · 제네바 씰(Hallmark of Geneva) · 연철 내자성 케이지 · 사파이어 케이스백
       · 6개 노치의 몰티즈 크로스 베젤 · 래커 블루 선버스트 다이얼(미닛 트랙 2열) · 18K 골드 아플리케 바톤 인덱스(12시 더블·3시 날짜창)
         · 블루 Super-LumiNova(시·분침 + 11개 인덱스 바) · 초침은 카운터웨이트 리프형
       · 용두(스크류다운): 0단(잠금 ↔ 나사 풀림 · 수동 와인딩) · 1단(날짜 퀵셋 · 시계 방향) · 2단(시각 조정 + 초침 정지 해킹)
       · 날짜 빠른 보정 금지 시간대 20:00~02:00 공통 경고 모달 (VC 설명서: 22:00~자정 · 자정 날짜 넘김 누락 주의)
       · 퀵체인지 스트랩: 도구 없이 스틸/레더/러버 교체(트리거를 당겨 빼고, 삽입 후 '클릭' 소리 확인)
       ══════════════════════════════════════════════════════════ */
    const OVS_I18N = {
      ko: {
        liveTitle: '오버시즈 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '150M · 60시간 · 4 Hz',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 날짜 조정', crown2: '용두 2단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 날짜 조정', crownS2: '2단 · 시각 조정', crownS0Wind: '0단 · 수동 감기', crown0Unlocked: '용두 0단 · 풀림', crownDescLocked: '0단 · 잠금 — 한 번 더 탭하면 나사 풀림', crownDescWind: '0단 · 수동 감기 — 한 번 더 탭하면 잠금',
        turnUnit: '바퀴', crownUnlocked: '잠금을 풀었습니다 — 0단에서 시계 방향으로 돌리면 수동 감기, 한 번 더 누르면 1단 날짜입니다.', crownLocked: '용두를 0단까지 잠갔습니다 (150m 방수 유지).',
        dateDanger: '지금은 밤 8시~새벽 2시(20:00~02:00) 사이입니다 — 이 시간에 날짜를 바꾸면 날짜가 넘어가지 않을 수 있어요. 2단으로 시각을 안전한 시간대로 먼저 옮긴 뒤 날짜를 맞추세요.',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', crown0Locked: '용두 0단에서는 회전해도 시각·날짜가 바뀌지 않습니다. 1·2단으로 뽑거나, 0단에서 태엽을 감을 수 있습니다.', noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 0단에서 시계 방향으로 돌리세요.',
        noDateCCW: '날짜는 1단에서 시계 방향(태엽 감는 방향)으로 돌릴 때 바뀝니다. 반시계 방향은 효과가 없습니다.',
        demoWord: '시연', modeAuto: '5100 · 오토', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        featN: { ovsCrown0: '스크류다운 용두 잠금', ovsWind: '0단 · 수동 태엽 감기', ovsDate: '1단 · 날짜 퀵셋', ovsTime: '2단 · 초침 정지 + 시각 맞추기', ovsStrap: '퀵체인지 스트랩 (도구 없이)', ovsBeat: '4 Hz 스윕 초침 (28,800 vph)', ovsLume: '블루 Super-LumiNova 야광' },
        featX: {
          ovsCrown0: ['반시계 풀기 · 시계 방향 잠금', '스크류다운 — 조작 전 반시계로 풀고, 조작 후 케이스 쪽으로 눌러 시계 방향으로 잠급니다 (150m)'],
          ovsWind: ['0단 · 시계 방향', '잠금을 푼 0단에서 시계 방향으로 천천히 돌려 태엽을 감습니다 — 반시계는 감기지 않고, 끝에서 멈춰도 손상되지 않습니다'],
          ovsDate: ['1단 · 시계 방향', '1단에서 시계 방향(태엽 감는 방향)으로 돌려 날짜를 맞춥니다 (20:00~02:00 금지)'],
          ovsTime: ['2단 · 초침 정지', '2단으로 뽑으면 초침이 멈춥니다 — 용두를 돌려 시각을 맞춥니다 (날짜가 바뀌는 순간이 자정)'],
          ovsStrap: ['도구 없이 원터치', '트리거를 당겨 스틸 브레이슬릿·레더·러버 스트랩을 도구 없이 교체합니다 — 넣으면 딸깍 소리로 고정'],
          ovsBeat: ['8스텝 · 4 Hz', '초침이 1초에 8번 똑딱이며 흐릅니다 — 28,800회/시(4 Hz) 고진동 무브먼트'],
          ovsLume: ['블루 Super-LumiNova', '11개 인덱스 바와 시·분침의 야광 도료가 어둠 속에서 푸른빛으로 빛납니다']
        },
        caps: {
          ovsCrown0: [
            '1단계: 용두는 스크류다운(나사 잠금) 방식입니다. 잠금을 풀 때는 반시계 방향으로 나사를 돌려 풉니다. 젖은 손이나 물속에서는 조작하지 마세요.',
            '2단계: 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르면서 시계 방향으로 끝까지 잠급니다 — 150m(15 bar) 방수가 유효한 상태입니다.'
          ],
          ovsWind: [
            '1단계: 용두를 반시계 방향으로 돌려 잠금을 풀고 0단 상태에서 시계 방향으로 천천히 몇 바퀴 돌려 태엽을 감습니다. 오래 착용하지 않았을 때만 감으면 되고, 완충하면 약 60시간 갑니다. 반시계 방향으로는 감기지 않으며 끝에서 멈추는 잠금장치가 없어 무리해도 손상되지 않습니다.'
          ],
          ovsDate: [
            '1단계: 잠금을 풀고 용두를 1단으로 뽑습니다. 밤 8시(20:00)~새벽 2시(02:00) 사이에는 날짜를 바꾸지 마세요 — 바쉐론 콘스탄틴 설명서는 밤 10시(22:00)~자정 사이에 날짜를 급보정하면 자정에 날짜가 넘어가지 않는다고 경고합니다.',
            '2단계: 용두를 시계 방향(태엽 감는 방향)으로 돌려 오늘 날짜로 맞춥니다. 반시계 방향으로는 날짜가 바뀌지 않습니다.',
            '3단계: 날짜를 맞춘 뒤 용두를 0단으로 밀어 넣고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 나사를 잠급니다. 달력은 매달의 일수를 자동으로 반영하지 않으므로 31일이 아닌 달은 손으로 맞춥니다.'
          ],
          ovsTime: [
            '1단계: 용두를 2단까지 뽑으면 초침이 그 자리에서 멈춥니다(초침 정지·해킹).',
            '2단계: 용두를 돌려 시각을 맞춥니다. 시침이 12시를 지나 날짜가 바뀌는 순간이 자정(오전 0시)입니다. 오후에 시각을 맞출 때는 마지막 날짜 변경 뒤 시침이 한 바퀴 이상 지났는지 확인하세요. 날짜 변경 시각을 지나도록 바늘을 반시계로 되돌리지 마세요.',
            '3단계: 시각을 맞춘 뒤 용두를 0단으로 밀어 넣고 케이스 쪽으로 눌러 시계 방향으로 잠급니다. 초침이 즉시 4 Hz로 흐르기 시작합니다.'
          ],
          ovsStrap: [
            '1단계: 오버시즈는 스틸 브레이슬릿과 레더·러버 스트랩을 도구 없이 바꾸는 퀵체인지 시스템입니다. 스트랩을 뺄 때는 러그 안쪽 트리거(레버)를 스트랩 쪽으로 당기면서 스트랩을 살짝 빼냅니다.',
            '2단계: 끼울 때는 스트랩 끝의 인서트를 러그 바(barrette) 아래에 맞춘 뒤 밀어 넣어 "딸깍" 소리를 확인합니다. 스틸 브레이슬릿은 이지핏(클래스프 양쪽에서 각각 2mm 여유)으로 길이를 조절합니다.'
          ],
          ovsBeat: [
            '1단계: Cal. 5100은 28,800회/시(4 Hz) 고진동 무브먼트입니다. 초침이 1초에 8번 똑딱이며 흐르는 것을 확인해 보세요.',
            '2단계: 오토매틱(자동권)이라 착용 중에는 22K 골드 윈드로즈 로터가 손목 움직임으로 태엽을 감아 최대 60시간 갑니다. 멈춰 있을 때만 0단 수동 감기로 시동을 겁니다.'
          ],
          ovsLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고 11개 바톤 인덱스(12시 더블, 3시는 날짜창)와 시·분침의 블루 Super-LumiNova가 푸른빛으로 빛납니다.',
            '2단계: 초침·날짜창·문자에는 야광이 없습니다. 밝은 빛을 충분히 받은 뒤 어두운 곳에서 밝기가 유지됩니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Overseas running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '150M · 60H · 4 Hz',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Date setting', crown2: 'Crown 2 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Date setting', crownS2: '2 · Time setting', crownS0Wind: '0 · Manual winding', crown0Unlocked: 'Crown 0 · Unscrewed', crownDescLocked: '0 · Locked — tap again to unscrew', crownDescWind: '0 · Manual winding — tap again to lock',
        turnUnit: ' turns', crownUnlocked: 'Crown unscrewed — turn clockwise at position 0 to wind by hand, or tap again for position 1 date.', crownLocked: 'Crown screwed down to position 0 (150 m water resistance kept).',
        dateDanger: 'It is between 8 p.m. and 2 a.m. (20:00–02:00) — setting the date now may prevent the date from changing. Move the time to a safe hour at position 2 first, then set the date.',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', crown0Locked: 'Turning the crown at position 0 changes neither the time nor the date. Pull it to position 1 or 2, or wind the mainspring at position 0.', noWind: 'Turning counter-clockwise does not wind the mainspring. At position 0 turn the crown clockwise.',
        noDateCCW: 'The date changes only when turned clockwise (the winding direction) at position 1. Counter-clockwise has no effect.',
        demoWord: 'Demo', modeAuto: '5100 · AUTO', modeBadgeSet: 'CROWN · TIME', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        featN: { ovsCrown0: 'Screw-down crown lock', ovsWind: 'Position 0 · Manual winding', ovsDate: 'Position 1 · Quick-set date', ovsTime: 'Position 2 · Stop-seconds + time setting', ovsStrap: 'Quick-change strap (no tools)', ovsBeat: '4 Hz sweep seconds (28,800 vph)', ovsLume: 'Blue Super-LumiNova' },
        featX: {
          ovsCrown0: ['CCW to unscrew · CW to screw down', 'Screw-down — unscrew counter-clockwise before use; after use press toward the case and screw down clockwise (150 m)'],
          ovsWind: ['Position 0 · clockwise', 'At position 0 turn clockwise slowly to wind the mainspring — counter-clockwise does not wind, and there is no stop so it cannot be over-wound'],
          ovsDate: ['Position 1 · clockwise', 'Turn clockwise (the winding direction) at position 1 to set the date (never 20:00–02:00)'],
          ovsTime: ['Position 2 · stop-seconds', 'Pull to position 2 to stop the seconds — turn the crown to set the time (the date change marks midnight)'],
          ovsStrap: ['Tool-free quick change', 'Pull the trigger to release the steel bracelet, leather or rubber strap — push in until it clicks'],
          ovsBeat: ['8 steps · 4 Hz', 'The seconds hand beats eight times a second — a 28,800 vph (4 Hz) high-frequency movement'],
          ovsLume: ['Blue Super-LumiNova', 'The luminous coating on the 11 baton indices and the hour and minute hands glows blue in the dark']
        },
        caps: {
          ovsCrown0: [
            'Step 1: The crown is the screw-down type. To unlock, turn it counter-clockwise to unscrew it. Never operate it with wet hands or underwater.',
            'Step 2: When finished, press the crown gently toward the case and screw it clockwise fully home — 150 m (15 bar) water resistance is now active.'
          ],
          ovsWind: [
            'Step 1: Unscrew the crown counter-clockwise, then at position 0 turn it slowly clockwise a few turns to wind the mainspring. Wind only after the watch has been left unworn; fully wound it runs about 60 hours. Counter-clockwise does not wind it, and there is no end stop to damage the mechanism.'
          ],
          ovsDate: [
            'Step 1: Unscrew the crown and pull it to position 1. Do not change the date between 8 p.m. and 2 a.m. (20:00–02:00) — the Vacheron Constantin booklet warns that a rapid date correction between 10 p.m. and midnight prevents the next date change at midnight.',
            'Step 2: Turn the crown clockwise (the winding direction) to set today’s date. Counter-clockwise does not change the date.',
            'Step 3: Push the crown back to position 0, press gently toward the case and screw it clockwise. The calendar does not account for the number of days in each month, so correct it by hand in months with fewer than 31 days.'
          ],
          ovsTime: [
            'Step 1: Pull the crown to position 2 — the seconds hand stops on the spot (stop-seconds).',
            'Step 2: Turn the crown to set the time. The moment the hour hand passes 12 and the date changes is midnight (a.m.). When setting in the afternoon, make sure the hour hand has completed more than one full turn since the last date change. Do not pass the date-change time by turning the hands backwards.',
            'Step 3: Push the crown back to position 0, press toward the case and screw it clockwise. The seconds hand starts sweeping at 4 Hz immediately.'
          ],
          ovsStrap: [
            'Step 1: The Overseas has a tool-free interchangeable strap system for the steel bracelet, leather and rubber straps. To remove a strap, pull the trigger (lever) inside the lug toward the strap while easing the strap out.',
            'Step 2: To fit, place the strap insert under the lug bar (barrette) and push until you hear a “click”. The steel bracelet has an easy-fit system giving 2 mm on each side of the clasp.'
          ],
          ovsBeat: [
            'Step 1: Calibre 5100 beats at 28,800 vibrations per hour (4 Hz). Watch the seconds hand tick eight times a second.',
            'Step 2: It is self-winding: while worn, the 22K gold wind-rose rotor winds the mainspring through wrist motion for up to 60 hours. Only wind it by hand at position 0 when it has stopped.'
          ],
          ovsLume: [
            'Step 1: Turn on Lume — the dial dims and the blue Super-LumiNova on the 11 baton indices (double at 12, date window at 3) and the hour and minute hands glows blue in the dark.',
            'Step 2: The seconds hand, date window and dial text carry no lume. A few minutes of bright light charges it, fading gradually.'
          ]
        }
      },
      ja: {
        liveTitle: 'オーヴァーシーズ リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '150M · 60時間 · 4 Hz',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・日付調整', crown2: 'リューズ2段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・日付調整', crownS2: '2段・時刻調整', crownS0Wind: '0段・手巻き', crown0Unlocked: 'リューズ0段・解除', crownDescLocked: '0段・ロック — もう一度タップで解除', crownDescWind: '0段・手巻き — もう一度タップでロック',
        turnUnit: '回転', crownUnlocked: 'ロックを解除しました — 0段で時計回りに回すと手巻き、もう一度押すと1段の日付です。', crownLocked: 'リューズを0段まで締めました（150m防水を維持）。',
        dateDanger: '今は午後8時〜午前2時（20:00〜02:00）の間です — この時間の日付合わせは日付送りに影響することがあります。2段で時刻を安全な時間帯へ移してから日付を合わせてください。',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', crown0Locked: 'リューズ0段では回しても時刻・日付は変わりません。1段・2段に引くか、0段で手巻きができます。', noWind: '反時計回りではぜんまいは巻けません。0段で時計回りに回してください。',
        noDateCCW: '日付は1段で時計回り（巻き上げ方向）に回したときだけ変わります。反時計回りは無効です。',
        demoWord: 'デモ', modeAuto: '5100 · オート', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ',
        monthFmt: (m, d) => `${m}月${d}日`,
        featN: { ovsCrown0: 'スクリューダウン リューズのロック', ovsWind: '0段・手巻き', ovsDate: '1段・日付クイックセット', ovsTime: '2段・秒針停止＋時刻合わせ', ovsStrap: 'クイックチェンジ ストラップ（工具不要）', ovsBeat: '4 Hz スイープ秒針（28,800 vph）', ovsLume: 'ブルー スーパールミノバ夜光' },
        featX: {
          ovsCrown0: ['反時計で解除・時計回りでロック', 'スクリューダウン — 使う前に反時計回りで解除し、使った後はケース側へ押しながら時計回りに締めます（150m）'],
          ovsWind: ['0段・時計回り', 'ロックを外した0段で時計回りにゆっくり回してゼンマイを巻きます — 反時計回りでは巻けず、巻き止まりのロックもないので機構を傷めません'],
          ovsDate: ['1段・時計回り', '1段で時計回り（巻き上げ方向）に回して日付を合わせます（20:00〜02:00は避ける）'],
          ovsTime: ['2段・秒針停止', '2段に引くと秒針が止まります — リューズを回して時刻を合わせます（日付が変わる瞬間が午前0時）'],
          ovsStrap: ['工具なしでワンタッチ交換', 'トリガーを引いてスチール・レザー・ラバーのストラップを工具なしで交換 — 差し込むと「カチッ」と音がして固定されます'],
          ovsBeat: ['8ステップ・4 Hz', '秒針が1秒に8回刻みながら進みます — 28,800振動/時（4 Hz）の高振動ムーブメント'],
          ovsLume: ['ブルー スーパールミノバ', '11本のバトンインデックスと時・分針の夜光塗料が暗闇で青く光ります']
        },
        caps: {
          ovsCrown0: [
            'ステップ1：リューズはスクリューダウン式です。ロックを外すときは反時計回りに回してねじを緩めます。濡れた手や水中では操作しないでください。',
            'ステップ2：操作後はケース側へ軽く押しながら時計回りに最後まで締めます — 150m（15 bar）防水が有効になります。'
          ],
          ovsWind: [
            'ステップ1：リューズを反時計回りに回してロックを外し、0段のまま時計回りにゆっくり数回転させてゼンマイを巻きます。長く着用しなかったときだけ巻けば十分で、満巻きで約60時間動きます。反時計回りでは巻けず、巻き止まりのロック機構もないため無理に回しても故障しません。'
          ],
          ovsDate: [
            'ステップ1：ロックを外してリューズを1段に引きます。午後8時（20:00）〜午前2時（02:00）の日付合わせは避けてください — ヴァシュロン・コンスタンタンの説明書は、午後10時（22:00）〜午前0時の日付早送りは日付送りが行われないと警告しています。',
            'ステップ2：リューズを時計回り（巻き上げ方向）に回して今日の日付に合わせます。反時計回りでは日付は変わりません。',
            'ステップ3：リューズを0段に押し戻し、ケース側へ軽く押しながら時計回りに締めてロックします。カレンダーは月ごとの日数を自動で考慮しないため、31日未満の月は手動で合わせます。'
          ],
          ovsTime: [
            'ステップ1：リューズを2段まで引くと秒針がその場で止まります（秒針停止）。',
            'ステップ2：リューズを回して時刻を合わせます。時針が12時を過ぎて日付が変わる瞬間が午前0時です。午後に時刻を合わせるときは、最後の日付変更から時針が1回転以上進んでいるか確認してください。日付変更時刻を越えるように針を反時計回りに戻さないでください。',
            'ステップ3：時刻を合わせたらリューズを0段に押し込み、ケース側へ押しながら時計回りに締めます。秒針がすぐに4 Hzで動き始めます。'
          ],
          ovsStrap: [
            'ステップ1：オーヴァーシーズはスチールブレスレットとレザー・ラバーストラップを工具なしで交換できるクイックチェンジ式です。外すときはラグ内側のトリガー（レバー）をストラップ側へ引きながら少しずつ抜きます。',
            'ステップ2：付けるときはストラップ先端のインサートをラグのバー（バレット）の下に合わせて押し込み、「カチッ」と音を確認します。スチールブレスレットはイージーフィット（クラスプ両側で各2mm）で長さを調整できます。'
          ],
          ovsBeat: [
            'ステップ1：Cal. 5100は28,800振動/時（4 Hz）の高振動ムーブメントです。秒針が1秒に8回刻む様子を確認してみてください。',
            'ステップ2：自動巻きのため、着用中は22Kゴールドのウィンドローズ風ローターが腕の動きでゼンマイを巻き、最大60時間動きます。止まっているときだけ0段の手巻きで始動させます。'
          ],
          ovsLume: [
            'ステップ1：夜光をオンにするとダイヤルが暗くなり、11本のバトンインデックス（12時はダブル、3時は日付窓）と時・分針のブルー スーパールミノバが青く光ります。',
            'ステップ2：秒針・日付窓・文字には夜光はありません。明るい光に数分あてると蓄光し、徐々に暗くなります。'
          ]
        }
      }
    };

    /* 오버시즈 4500V 기능 카탈로그 — 스크류다운 용두 3단(0 잠금/수동 감기 · 1 날짜 · 2 시각·해킹) · 퀵체인지 스트랩 · 4 Hz */
    const OVS_FEATURES = {
      sat: [
        { id: 'ovsCrown0', key: 'Screw-down', steps: [
          { crown: 0, locked: false, dur: 2000 },
          { crown: 0, locked: true, dur: 2200 }
        ] },
        { id: 'ovsWind', key: 'Crown 0 · CW', steps: [
          { crown: 0, locked: false, wind: true, dur: 2400 }
        ] },
        { id: 'ovsDate', key: 'Crown 1 · CW', steps: [
          { crown: 0, locked: false, dateBy: 0, dur: 1700 },
          { crown: 1, dateBy: 1, dur: 2000 },
          { crown: 0, locked: true, dateBy: 0, dur: 1800 }
        ] },
        { id: 'ovsTime', key: 'Crown 2', steps: [
          { crown: 2, timeBy: 0, dur: 1600 },
          { crown: 2, timeBy: 17, dur: 2200 },
          { crown: 0, locked: true, timeBy: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'ovsStrap', key: 'Quick-change', steps: [
          { crown: 0, locked: true, strap: true, dur: 2100 },
          { strap: false, dur: 1700 }
        ] },
        { id: 'ovsBeat', key: '4 Hz', steps: [
          { beat: true, dur: 2400 },
          { beat: false, dur: 1600 }
        ] }
      ],
      measure: [
        { id: 'ovsLume', key: 'Super-LumiNova', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const OVS = (function () {
      const CX = 530, CY = 690;
      const HOUR0 = 302.0, MIN0 = 60.55, SEC0 = 222.77;   /* v108: 공식 팩샷(10:05:37) 기준 손끝 각도 */
      const st = {
        crownPos: 0,      // 0 수동 감기(잠금 해제 시) · 1 날짜 · 2 시각(초침 정지)
        locked: true,     // 스크류다운 잠금과 단수 분리
        windTurns: 0,     // 0단 수동 감기 횟수
        dateAdd: 0,       // 날짜 보정(일)
        timeAddMin: 0,    // 시각 보정(분)
        hackBaseMs: null, // 시각 조정 중 고정된 표시 시각(ms)
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return OVS_I18N[lang] || OVS_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (OVS_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || OVS_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (OVS_I18N.ko.caps[id] && OVS_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(OVS_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#ovsStage .ovs-svg'),
          h: q('ovsHourHand'), m: q('ovsMinHand'), s: q('ovsSecHand'),
          date: q('ovsDate'), crown: q('ovsCrownG'),
          adjDate: q('ovsAdjDate'), adjCrown: q('ovsAdjCrownV'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          soundTx: q('ovsSoundTx'), heroStatus: q('heroStatusText'),
          hotCrown: q('ovsHotCrown'), glowCrown: q('ovsGlowCrown')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = els.hotCrown || q('ovsHotCrown'), gc = els.glowCrown || q('ovsGlowCrown');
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
        for (const k in OVS_FEATURES) { if (OVS_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('overseas')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'ovsTime' : 'ovsDate');
      }
      function initHotspotBind() {
        const hc = q('ovsHotCrown');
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
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ssRaw / 3600) * 30;
        const mAng = mm * 6 + ssRaw * 0.1;
        const sAng = (Math.floor(ssRaw * 8) * 0.75).toFixed(2);   /* Cal. 5100 28,800vph = 4 Hz → 초당 8스텝 × 0.75° = 6°/초 */
        if (els.h) els.h.setAttribute('transform', `rotate(${(hAng - HOUR0).toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${(mAng - MIN0).toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${(sAng - SEC0).toFixed(2)} ${CX} ${CY})`);
        if (els.crown) els.crown.setAttribute('transform', `translate(${st.crownPos * 16},0)`);
        if (els.date) {
          const dnum = String(dd.getDate());
          if (els.date.textContent !== dnum) els.date.textContent = dnum;
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'overseas') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 2 ? T('modeBadgeSet') : (st.crownPos === 1 ? T('modeBadgeDate') : (st.locked ? T('modeAuto') : T('modeBadgeWind')));
        if (els.crownPill) els.crownPill.textContent = st.crownPos === 0 ? (st.locked ? T('crown0') : T('crown0Unlocked')) : T('crown' + st.crownPos);
        if (els.adjCrown) els.adjCrown.textContent = (st.crownPos === 0 ? (st.locked ? T('crownS0') : T('crownS0Wind')) : T('crownS' + st.crownPos)) + (st.crownPos === 0 && !st.locked && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        document.querySelectorAll('#ovsCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('ovsCrownDesc'); if (dcd) dcd.textContent = st.crownPos === 0 ? (st.locked ? T('crownDescLocked') : T('crownDescWind')) : T('crownS' + st.crownPos); }
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.soundTx) els.soundTx.textContent = soundOn ? T('soundOn') : T('soundOff');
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

      /* ── 용두: 스크류다운 잠금과 단수 분리 — 풀기 → 0단 수동 감기 → 1단 날짜 → 2단 시각(해킹) → 잠금 ── */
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
          /* 1단 날짜: VC 설명서 — 용두를 태엽 감는 방향(시계 방향)으로 돌려 날짜 조정. 20:00~02:00 금지 시간대 공통 경고 모달 */
          if (dir > 0) {
            const applyDate = () => { st.dateAdd += 1; clickFeedback(); flashHot('crown'); paint(); renderAdjust(); };
            if (!dateChangeGuard('overseas', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); })) { flashHot('crown'); return; }
            applyDate();
            return;
          }
          toast(T('noDateCCW')); clickFeedback(); flashHot('crown'); paint(); renderAdjust();
          return;
        }
        /* 2단: 해킹 중 고정 시각에서 용두로 바꾼 만큼만 이동 */
        if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.locked = true; st.windTurns = 0; st.hackBaseMs = null;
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
        const list = OVS_FEATURES[activeCat] || [];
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
        if (stp.dateBy) st.dateAdd += stp.dateBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (stp.wind) st.windTurns += (typeof stp.wind === 'number') ? stp.wind : 1;
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('ovsStage');
        if (stageEl) {
          stageEl.classList.toggle('winding', !!stp.wind);
          stageEl.classList.toggle('beat', !!stp.beat);
          stageEl.classList.toggle('strap', !!stp.strap);
        }
        let hot = null;
        if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.dateBy || stp.timeBy || stp.wind || stp.beat || stp.strap) clickFeedback();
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
        st.crownPos = 0; st.locked = true; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('ovsStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); se.classList.remove('strap'); } }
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
        st.crownPos = 0; st.locked = true; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('ovsStage'); if (se) { se.classList.remove('winding'); se.classList.remove('beat'); se.classList.remove('strap'); } }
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

    /* v108: 오버시즈 전용 직접 조작 버튼 라우터 */
    function ovsCall(fn, arg) {
      if (typeof OVS !== 'undefined' && OVS && typeof OVS[fn] === 'function') OVS[fn](arg);
    }

    /* v108: 오버시즈 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastOvs: '지금 착용 중인 바쉐론 콘스탄틴 오버시즈 4500V/110A-B128입니다',
      msHintOvs: '용두 0~2단',
      ovsCatCrown: '용두·날짜·시각', ovsCatSet: '스트랩·초침', ovsCatLume: '야광',
      ariaHotCrownOvs: '용두 (3시): 짧게=다음 단수, 길게=용두 반시계 회전',
      ovsAdjDate: '날짜', ovsAdjCrown: '용두', ovsAdjWaterL: '방수 / 유리', ovsAdjWaterV: '150m · 사파이어',
      ovsAdjStrapL: '스트랩', ovsAdjStrapV: '퀵체인지 (스틸·레더·러버)',
      ovsAdjNote: '용두는 스크류다운 방식으로 0단(잠금/수동 감기) · 1단(날짜) · 2단(시각) 세 단수입니다 — 0단을 다시 누르면 잠금 ↔ 나사 풀림이 바뀌고, 0단에서 시계 방향으로 돌리면 수동 태엽 감기, 1단에서 시계 방향(태엽 감는 방향)으로 날짜, 2단에서 회전 버튼으로 시각(초침 정지)을 조정합니다. 20:00~02:00에는 날짜를 바꾸지 마세요. 오버시즈는 트리거를 당겨 스틸·레더·러버 스트랩을 도구 없이 바꾸는 퀵체인지 시스템입니다.',
      ovsWarnTitle: '스크류다운 용두를 0단까지 꼭 잠그세요 (150m)',
      ovsWarnBody: '150m(15 bar) 방수는 스크류다운 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 조작하지 마세요. 스틸 브레이슬릿은 땀·바닷물·먼지를 민물에 적신 부드러운 천으로 닦고 마른 천으로 건조하며, 온천·사우나의 뜨거운 김과 유황, 강한 자성(스마트폰·스피커 등)·충격은 피하고 정기 점검은 바쉐론 콘스탄틴 공식 서비스센터에서 받으세요.',
      ovsChk1T: '스크류다운 용두 0단 잠금 확인 (150m)', ovsChk1D: '입수·세척 전에 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠갔는지 확인',
      ovsChk2T: '스틸 브레이슬릿 세척 (민물)', ovsChk2D: '땀·먼지·바닷물을 민물에 적신 부드러운 천으로 닦고, 브레이슬릿은 부드러운 솔로 세척 후 건조',
      ovsChk3T: '퀵체인지 스트랩 결합 확인', ovsChk3D: '스트랩 교체 후 인서트를 러그 바 아래에 맞춰 밀어 넣고 "딸깍" 소리로 고정 확인 — 이지핏 클래스프 2mm 여유 점검',
      ovsChk4T: '오버홀 · 정기 서비스 (바쉐론 콘스탄틴 공식 서비스센터)', ovsChk4D: '무브먼트 분해 청소·급유·조정, 케이스 연마, 방수·자성 성능 확인 — 제네바 씰 인증 Cal. 5100',
      ovsSpecTitle: 'Overseas 4500V/110A-B128 (Cal. 5100) 스펙',
      ovsSpecMoveV: 'Cal. 5100 인하우스 오토매틱 · 22K 골드 윈드로즈 로터 · 4 Hz (28,800 vph) · 172부품 · 37석 · 제네바 씰(Hallmark of Geneva)',
      ovsSpecPRV: '약 60시간 (트윈 배럴)',
      ovsSpecCaseV: '스테인리스 스틸 41mm × 11.0mm · 사파이어 크리스털(양면 무반사) · 사파이어 케이스백 · 스크류다운 용두 · 연철 내자성 케이지',
      ovsSpecWRV: '150m (15 bar) / 사파이어 크리스털',
      ovsSpecDialV: '래커 블루 선버스트 다이얼 · 미닛 트랙 2열(원형 새틴 내부·벨벳 외부) · 18K 골드 아플리케 바톤 인덱스(12시 더블·3시 날짜창) · 블루 Super-LumiNova',
      ovsSpecBraceL: '브레이슬릿', ovsSpecBraceV: '스테인리스 스틸 하프 몰티즈 크로스 링크(폴리시드/새틴) · 트리플 블레이드 폴딩 클래스프 · 퀵체인지(스틸·레더·러버, 도구 없이) · 이지핏 2mm',
      ovsSpecFuncV: '시·분·센트럴 스윕 초침(4 Hz) · 3시 날짜 · 초침 정지 · 150m · 제네바 씰',
      ovsCrownCCW: '용두 반시계', ovsCrownCW: '용두 시계', ovsReset: '현재 시각 복귀', ovsCrownCCWShort: '용두 반시계', ovsCrownCWShort: '용두 시계', ovsResetShort: '현재 시각 복귀'
    });
    Object.assign(I18N.en, {
      toastOvs: 'Vacheron Constantin Overseas 4500V/110A-B128 is the watch on your wrist now',
      msHintOvs: 'Crown 0–2',
      ovsCatCrown: 'Crown · Date · Time', ovsCatSet: 'Strap · Seconds', ovsCatLume: 'Lume',
      ariaHotCrownOvs: 'Crown (3 o’clock): short = next position, long = turn crown counter-clockwise',
      ovsAdjDate: 'Date', ovsAdjCrown: 'Crown', ovsAdjWaterL: 'Water resistance / Glass', ovsAdjWaterV: '150 m · sapphire',
      ovsAdjStrapL: 'Strap', ovsAdjStrapV: 'Quick-change (steel · leather · rubber)',
      ovsAdjNote: 'The screw-down crown has three positions: 0 (locked / manual winding), 1 (date) and 2 (time). Tap position 0 again to toggle lock ↔ unscrew; at position 0 turn clockwise to wind, at position 1 turn clockwise (the winding direction) to set the date, and at position 2 use the turn buttons to set the time (stop-seconds). Never change the date 20:00–02:00. The Overseas uses a tool-free quick-change system: pull the trigger to swap the steel, leather or rubber strap.',
      ovsWarnTitle: 'Always screw the crown fully to position 0 (150 m)',
      ovsWarnBody: '150 m (15 bar) water resistance is guaranteed only with the screw-down crown fully locked at position 0. Never operate the crown while wet or underwater. Clean the steel bracelet with a soft cloth moistened with fresh water and dry with a soft cloth; avoid hot spa or sauna steam, sulphur, strong magnetism (phones, speakers) and shocks, and have the watch serviced by an authorised Vacheron Constantin service centre.',
      ovsChk1T: 'Screw-down crown fully locked at 0 (150 m)', ovsChk1D: 'Before entering water or cleaning, check the crown is pressed in and screwed clockwise fully home',
      ovsChk2T: 'Steel bracelet cleaning (fresh water)', ovsChk2D: 'Wipe sweat, dust and sea water with a soft cloth moistened with fresh water; clean the bracelet with a soft brush and dry',
      ovsChk3T: 'Quick-change strap engagement check', ovsChk3D: 'After swapping a strap, seat the insert under the lug bar and push in until it clicks — check the 2 mm easy-fit clasp play',
      ovsChk4T: 'Overhaul · regular service (Vacheron Constantin service centre)', ovsChk4D: 'Movement cleaning, lubrication, adjustment, case polishing and water-resistance / anti-magnetism check — Hallmark of Geneva Cal. 5100',
      ovsSpecTitle: 'Overseas 4500V/110A-B128 (Cal. 5100) specs',
      ovsSpecMoveV: 'Cal. 5100 in-house automatic · 22K gold wind-rose rotor · 4 Hz (28,800 vph) · 172 components · 37 jewels · Hallmark of Geneva',
      ovsSpecPRV: 'About 60 hours (twin barrels)',
      ovsSpecCaseV: 'Stainless steel 41 mm × 11.0 mm · sapphire crystal (glareproofed both sides) · sapphire case back · screw-down crown · soft-iron anti-magnetic ring',
      ovsSpecWRV: '150 m (15 bar) / sapphire crystal',
      ovsSpecDialV: 'Lacquered blue sunburst dial · two-tier minutes track (circular satin inner, velvet outer) · 18K gold applied baton indices (double at 12, date at 3) · blue Super-LumiNova',
      ovsSpecBraceL: 'Bracelet', ovsSpecBraceV: 'Stainless steel half Maltese-cross links (polished/satin) · triple-blade folding clasp · quick-change (steel, leather, rubber, no tools) · 2 mm easy-fit',
      ovsSpecFuncV: 'Hours, minutes, central sweep seconds (4 Hz) · date at 3 · stop-seconds · 150 m · Hallmark of Geneva',
      ovsCrownCCW: 'Turn crown counter-clockwise', ovsCrownCW: 'Turn crown clockwise', ovsReset: 'Reset to the current time', ovsCrownCCWShort: 'Crown CCW', ovsCrownCWShort: 'Crown CW', ovsResetShort: 'Reset time'
    });
    Object.assign(I18N.ja, {
      toastOvs: '現在着用中のヴァシュロン・コンスタンタン オーヴァーシーズ 4500V/110A-B128です',
      msHintOvs: 'リューズ 0〜2段',
      ovsCatCrown: 'リューズ・日付・時刻', ovsCatSet: 'ストラップ・秒針', ovsCatLume: '夜光',
      ariaHotCrownOvs: 'リューズ（3時）：短押し＝次の段、長押し＝リューズを反時計回りに回す',
      ovsAdjDate: '日付', ovsAdjCrown: 'リューズ', ovsAdjWaterL: '防水・ガラス', ovsAdjWaterV: '150m・サファイア',
      ovsAdjStrapL: 'ストラップ', ovsAdjStrapV: 'クイックチェンジ（スチール・レザー・ラバー）',
      ovsAdjNote: 'リューズはスクリューダウン式で0段（ロック／手巻き）・1段（日付）・2段（時刻）の3段です。0段をもう一度押すとロック ↔ 解除が切り替わり、0段の時計回りで手巻き、1段の時計回り（巻き上げ方向）で日付、2段の回転ボタンで時刻（秒針停止）を調整します。20:00〜02:00は日付を変えないでください。オーヴァーシーズはトリガーを引いてスチール・レザー・ラバーのストラップを工具なしで交換できるクイックチェンジ式です。',
      ovsWarnTitle: 'スクリューダウン リューズを0段まで必ず締めてください（150m）',
      ovsWarnBody: '150m（15 bar）防水はスクリューダウン リューズが0段に完全に締まっているときだけ保証されます。濡れた状態や水中でリューズを操作しないでください。スチールブレスレットは汗・海水・汚れを真水に濡らした柔らかい布で拭き、乾いた布で乾かします。温泉・サウナの熱い蒸気や硫黄、強い磁気（スマホ・スピーカーなど）・衝撃を避け、定期点検はヴァシュロン・コンスタンタン正規サービスセンターで受けてください。',
      ovsChk1T: 'スクリューダウン リューズ0段ロック確認（150m）', ovsChk1D: '入水・洗浄の前にリューズをケース側へ押しながら時計回りに最後まで締めたか確認',
      ovsChk2T: 'スチール ブレスレット洗浄（真水）', ovsChk2D: '汗・埃・海水は真水に濡らした柔らかい布で拭き、ブレスレットは柔らかいブラシで洗って乾燥',
      ovsChk3T: 'クイックチェンジ ストラップの結合確認', ovsChk3D: 'ストラップ交換後、インサートをラグのバーの下に合わせて押し込み「カチッ」と音で固定を確認 — イージーフィットの2mm余裕も点検',
      ovsChk4T: 'オーバーホール・定期点検（ヴァシュロン・コンスタンタン正規サービスセンター）', ovsChk4D: 'ムーブメントの分解洗浄・給油・調整、ケース研磨、防水・耐磁性の確認 — ジュネーブ・シール認定 Cal. 5100',
      ovsSpecTitle: 'オーヴァーシーズ 4500V/110A-B128（Cal. 5100）仕様',
      ovsSpecMoveV: 'Cal. 5100 自社製自動巻き・22Kゴールド ウィンドローズ風ローター・4 Hz（28,800 vph）・172部品・37石・ジュネーブ・シール（Poinçon de Genève）',
      ovsSpecPRV: '約60時間（ツインバレル）',
      ovsSpecCaseV: 'ステンレススティール 41mm × 11.0mm・サファイアクリスタル（両面無反射）・サファイアケースバック・スクリューダウン リューズ・軟鉄製耐磁性リング',
      ovsSpecWRV: '150m（15 bar）/ サファイアクリスタル',
      ovsSpecDialV: 'ラッカー ブルー サンレイダイヤル・2列のミニッツトラック（内側サーキュラーサテン・外側ベルベット）・18Kゴールド アップライド バトンインデックス（12時ダブル・3時日付窓）・ブルー スーパールミノバ',
      ovsSpecBraceL: 'ブレスレット', ovsSpecBraceV: 'ステンレススティール ハーフ マルタ十字リンク（ポリッシュ／サテン）・トリプルブレード フォールディングクラスプ・クイックチェンジ（スチール・レザー・ラバー、工具不要）・2mm イージーフィット',
      ovsSpecFuncV: '時・分・センタービート秒針（4 Hz）・3時日付・秒針停止・150m・ジュネーブ・シール',
      ovsCrownCCW: 'リューズ反時計回り', ovsCrownCW: 'リューズ時計回り', ovsReset: '現在時刻に戻す', ovsCrownCCWShort: '反時計回り', ovsCrownCWShort: '時計回り', ovsResetShort: '時刻リセット'
    });
