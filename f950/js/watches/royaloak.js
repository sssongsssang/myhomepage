// Watch Box v72 — watches/royaloak.js: Audemars Piguet Royal Oak 15510ST (Cal. 4302) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v52 — Step 5: 오드마피게 로열 오크 셀프와인딩 41mm (15510ST.OO.1320ST.01 · Cal. 4302)
       공식 사용 안내서 1:1 — 용두 0단(A 나사 잠금 · 50m) / 1단(B 수동 와인딩 30회 · 70h) /
       2단(C 날짜 퀵셋 · 시계 방향, 18:00~01:00 금지) / 3단(D 시각 · 스톱세컨즈 · 자정 찾기)
       ══════════════════════════════════════════════════════════ */
    const RO_I18N = {
      ko: {
        liveTitle: '로열 오크 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '50M 방수 · 70시간', heroPrefix: '50M 방수', hourShort: '시간',
        crown0: '용두 0단 · 잠금', crown1: '용두 1단 · 수동 감기', crown2: '용두 2단 · 날짜 조정', crown3: '용두 3단 · 시각 조정',
        crownS0: '0단 · 잠금', crownS1: '1단 · 수동 감기', crownS2: '2단 · 날짜 조정', crownS3: '3단 · 시각 조정',
        soundOn: '소리 켜짐', soundOff: '소리 꺼짐', exTag: '예시',
        crown0Locked: '용두가 0단(나사 잠금)입니다. 1단에서 수동 와인딩, 3단에서 시각, 2단에서 날짜를 맞춥니다.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 1단에서 시계 방향으로 30회 돌려 감으세요.',
        noDateCCW: '날짜는 2단에서 시계 방향으로만 바뀝니다. 반시계 방향은 효과가 없습니다.',
        dateDanger: '밤 6시~새벽 1시(18:00~01:00)에는 날짜를 바꾸지 마세요. 기계에 무리가 갑니다 — 3단으로 자정을 지나게 돌린 뒤 2단에서 맞추세요.',
        turnUnit: '바퀴', powerLabel: '파워리저브',
        demoWord: '시연', modeAuto: '4302 · 오토', prText: '70h / 70h', modeBadgeSet: '용두 · 시각', modeBadgeDate: '용두 · 날짜', modeBadgeWind: '용두 · 감기', livePill: '실시간', manualPill: '수동',
        monthFmt: (m, d) => `${m}월 ${d}일`,
        manualTitle: '직접 조작 — 용두 0·1·2·3단', manualCap: '용두 단을 고르고 회전 버튼으로 와인딩·날짜·시각을 조작해 보세요. 3단에서는 초침이 멈춥니다.',
        manualLog: '직접 조작을 시작합니다 — 용두 0단(잠금).',
        mState: (cp, wt, da, tm) => `${cp}단(${['잠금','수동 와인딩','날짜 조정','시각 조정'][cp]}) · 파워리저브 70h · 감기 ${wt}바퀴 · 날짜 ${da >= 0 ? '+' : ''}${da}일 · 시각 ${tm >= 0 ? '+' : ''}${tm}분`,
        featN: {
          roWind: '1단 · 수동 와인딩 30회', roLock: '0단 · 나사 잠금 (50m)', roPower: '70시간 파워리저브',
          roTime: '3단 · 시각 설정 (초침 정지)', roDate: '2단 · 날짜 퀵셋', roMidnight: '자정 찾기 (날짜 점프)',
          roOrder: '공식 순서: 감기→시각→날짜→잠금', roLume: '야광 (발광 코팅)', roWater: '50m 방수 · 나사 잠금식 용두', roService: '오버홀 · 관리 주기'
        },
        featX: {
          roWind: ['용두 1단 · 시계 방향 30회', '나사 잠금을 풀고 1단에서 시계 방향으로 30번 돌려 태엽을 감습니다 (반시계는 효과 없음)'],
          roLock: ['0단 · 나사 잠금식 크라운', '조작 후 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠급니다 — 50m 방수의 기준'],
          roPower: ['Cal. 4302 · 70시간', '완충 시 70시간 파워리저브. 오래 멈춘 시계는 30회 감아 시동한 뒤 맞춥니다'],
          roTime: ['3단 · 초침 정지', '3단까지 뽑으면 초침이 멈추고, 날짜가 점프하는 자정을 찾아 시계 방향으로 시각을 맞춥니다'],
          roDate: ['2단 · 시계 방향', '2단에서 시계 방향으로 돌려 날짜를 맞춥니다 — 18:00~01:00에는 바꾸지 마세요'],
          roMidnight: ['날짜 점프 = 자정', '시계 방향으로 돌리다 날짜가 바뀌는 순간이 오전 0시 — 오전·오후를 정확히 가릅니다'],
          roOrder: ['감기 → 시각 → 날짜 → 잠금', '오드마피게 공식 안내서의 설정 순서 그대로 따라 합니다'],
          roLume: ['그랑드 타피스리 · 발광 코팅', '화이트 골드 아워 마커와 로열 오크 시·분침이 어둠 속에서 빛납니다'],
          roWater: ['5 bar (50m) · 사파이어', '스테인리스 스틸 41mm · 사파이어 크리스털 앞·뒤 · 나사 잠금식 크라운이 잠겼을 때만 유효'],
          roService: ['오버홀 5~7년 · 공식 서비스', '정기 점검은 오드마피게 공식 서비스센터에서 — 보증 2년']
        },
        caps: {
          roWind: [
            '1단계: 나사 잠금식 용두를 반시계 방향으로 풀어 1단으로 당깁니다. 파워리저브 34시간 상태에서 시작해, 용두를 시계 방향으로 돌릴 때마다 태엽이 감기며 파워리저브가 실제로 올라갑니다.',
            '2단계: 오드마피게 공식 안내서는 잠금을 푼 뒤 1단에서 시계 방향으로 30번 돌리라고 안내합니다. 반시계 방향으로는 감기지 않습니다.',
            '3단계: 가득 감기면 파워리저브는 70시간(Cal. 4302)입니다. 착용 중에는 자동으로 감기며, 감은 뒤 용두를 0단으로 눌러 시계 방향으로 나사를 잠급니다.'
          ],
          roLock: [
            '1단계: 로열 오크의 용두는 나사 잠금식(screw-locked crown)입니다. 잠금을 풀 때는 반시계 방향으로 나사를 풉니다 — 물속이나 젖은 상태에서는 절대 풀지 마세요.',
            '2단계: 모든 조작이 끝나면 용두를 케이스 쪽으로 가볍게 누르며 시계 방향으로 끝까지 잠급니다(0단).',
            '3단계: 50m(5 bar) 방수는 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 세척·입수 전에도 항상 잠금 상태를 확인합니다.'
          ],
          roPower: [
            '1단계: 완충 상태 — Cal. 4302의 파워리저브는 70시간입니다. 공식 안내서도 맞추기 전에 먼저 1단에서 30회 감으라고 안내합니다.',
            '2단계: 35시간 — 남은 파워가 절반으로 줄었습니다. 착용하지 않고 두면 70시간 뒤 멈추므로, 다시 착용할 때는 시각·날짜를 맞추기 전에 먼저 30회 감아 시동합니다.',
            '3단계: 7시간 — 거의 멈춘 상태입니다. 멈추기 전에 용두를 눌러 넣고, 시각·날짜를 맞춘 뒤 1단에서 30회 감아 다시 시동하세요. 감은 뒤에는 용두를 0단까지 잠가 방수와 방진을 유지합니다.'
          ],
          roTime: [
            '1단계: 용두를 3단까지 뽑습니다. 이 상태에서는 밸런스가 멈춰 센터 초침이 그 자리에서 정지합니다(스톱세컨즈).',
            '2단계: 공식 안내서대로 용두를 시계 방향으로 돌려 날짜가 점프하는 순간을 찾습니다 — 그 순간이 자정(오전 0시)입니다. 계속 시계 방향으로 돌려 시각을 맞춥니다(이때 날짜는 변하지 않습니다).',
            '3단계: 시각을 맞춘 뒤 용두를 2단으로 밀어 날짜를 맞추거나, 0단까지 눌러 시계 방향으로 나사를 잠급니다.'
          ],
          roDate: [
            '1단계: 용두를 2단(첫 번째 홈)으로 밀어 넣습니다. 이 상태에서도 시계와 초침은 계속 작동합니다.',
            '2단계: 용두를 시계 방향으로 돌려 오늘 날짜로 맞춥니다. 반시계 방향으로는 날짜가 바뀌지 않습니다. 밤 6시~새벽 1시(18:00~01:00)에는 기계 보호를 위해 날짜를 바꾸지 마세요 — 그 시간대라면 3단으로 자정을 지나게 돌린 뒤 2단에서 맞춥니다.',
            '3단계: 날짜를 맞춘 뒤 용두를 0단까지 눌러 시계 방향으로 나사를 끝까지 잠급니다.'
          ],
          roMidnight: [
            '1단계: 공식 안내서는 시각을 맞출 때 "날짜가 바뀌는 순간 = 자정"을 먼저 찾으라고 안내합니다. 용두를 3단으로 뽑고 시계 방향으로 천천히 돌립니다.',
            '2단계: 날짜 창의 숫자가 다음 날로 점프하는 순간이 오전 0시(자정)입니다. 그 위치를 기준으로 시침·분침을 원하는 시각까지 시계 방향으로 돌립니다.',
            '3단계: 자정을 확인한 뒤 2단으로 밀어 넣고 시계 방향으로 날짜를 맞추면 금지 시간대(18:00~01:00)를 피해 안전하게 설정할 수 있습니다.'
          ],
          roOrder: [
            '1단계: (감기) 용두 나사를 풀어 1단에서 시계 방향으로 30회 감습니다.',
            '2단계: (시각) 3단까지 뽑아 초침을 멈추고, 날짜가 점프하는 자정을 지나게 돌려 시계 방향으로 시각을 맞춥니다.',
            '3단계: (날짜) 2단으로 밀어 넣고 시계 방향으로 날짜를 맞춥니다.',
            '4단계: (잠금) 0단으로 눌러 시계 방향으로 나사를 끝까지 잠급니다 — 오드마피게 공식 사용 안내서의 순서입니다.'
          ],
          roLume: [
            '1단계: 야광을 켜면 다이얼이 어두워지고, 화이트 골드 아워 마커와 로열 오크 시·분침의 발광 코팅이 민트빛으로 빛납니다. 다이얼은 "그랑드 타피스리" 블루 뉘, 뉘아주 50이며 초침·날짜에는 야광이 없습니다.',
            '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 야광은 밝은 빛을 먼저 저장해야 빛납니다. 시간이 지나면 점점 약해지므로, 오래 어두운 곳에 둘 때는 햇빛이나 조명에 잠시 두었다가 보세요.'
          ],
          roWater: [
            '1단계: 방수는 50m(5 bar)입니다. 15510ST는 스테인리스 스틸 41mm 케이스, 반사 방지 사파이어 크리스털과 케이스백, 나사 잠금식 크라운 구조입니다.',
            '2단계: 50m 방수는 생활 방수(손 씻기·빗물) 기준으로 보고 수영·다이빙·사우나·온천에서는 착용하지 않는 것이 안전합니다. 방수는 용두가 0단으로 잠겼을 때만 유효합니다.',
            '3단계: 땀·바닷물·먼지는 민물에 적신 부드러운 천으로 닦고 마른 천으로 건조합니다. 스마트폰·스피커 같은 자석과 강한 충격은 피합니다.'
          ],
          roService: [
            '1단계: Cal. 4302(지름 32mm · 두께 4.9mm · 32석 · 부품 257개 · 28,800회/시 4Hz)는 셀프와인딩 무브먼트입니다. 정기 점검은 오드마피게 공식 서비스센터에서 받습니다.',
            '2단계: 오버홀은 보통 5~7년 주기로 권장되며, 물·땀·충격·자성에 자주 노출되면 더 일찍 필요할 수 있습니다. 구동 시간이 갑자기 짧아지거나 날짜가 잘 바뀌지 않으면 점검 시기입니다.',
            '3단계: 케이스·브레이슬릿의 스크래치는 연마(폴리싱)로 정리할 수 있지만 원래의 베벨(모서리)을 살리려면 공식 서비스센터에 맡기세요. 보증은 구매일로부터 2년입니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Royal Oak running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '50M · 70H', heroPrefix: '50M', hourShort: 'H',
        crown0: 'Crown 0 · Locked', crown1: 'Crown 1 · Manual winding', crown2: 'Crown 2 · Date setting', crown3: 'Crown 3 · Time setting',
        crownS0: '0 · Locked', crownS1: '1 · Manual winding', crownS2: '2 · Date setting', crownS3: '3 · Time setting',
        soundOn: 'Sound ON', soundOff: 'Sound OFF', exTag: 'Example',
        crown0Locked: 'The crown is at position 0 (screw-locked). Use position 1 to wind manually, position 3 to set the time and position 2 to set the date.',
        noWind: 'The crown does not wind counter-clockwise. At position 1 turn it clockwise 30 times.',
        noDateCCW: 'The date changes only clockwise at position 2. Turning counter-clockwise has no effect.',
        dateDanger: 'Do not change the date between 6 p.m. and 1 a.m. (18:00–01:00). Turn past midnight at position 3 first, then set the date at position 2.',
        turnUnit: ' turns', powerLabel: 'Power reserve',
        demoWord: 'Demo', modeAuto: '4302 · AUTO', prText: '70h / 70h', modeBadgeSet: 'CROWN · SET', modeBadgeDate: 'CROWN · DATE', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE', manualPill: 'MANUAL',
        monthFmt: (m, d) => `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${d}`,
        manualTitle: 'Manual control — crown 0·1·2·3', manualCap: 'Pick a crown position and turn with the CW/CCW buttons to wind, set the date or set the time. At position 3 the seconds hand stops.',
        manualLog: 'Manual control started — crown at position 0 (locked).',
        mState: (cp, wt, da, tm) => `Pos ${cp} (${['locked','manual winding','date setting','time setting'][cp]}) · power reserve 70 h · ${wt} turns · date ${da >= 0 ? '+' : ''}${da} d · time ${tm >= 0 ? '+' : ''}${tm} min`,
        featN: {
          roWind: '1 · Manual winding (30 turns)', roLock: '0 · Screw-locked crown (50m)', roPower: '70-hour power reserve',
          roTime: '3 · Time setting (stop-seconds)', roDate: '2 · Date quickset', roMidnight: 'Finding midnight (date jump)',
          roOrder: 'Official order: wind → time → date → lock', roLume: 'Lume (luminescent coating)', roWater: '50m water resistance · screw-locked crown', roService: 'Overhaul · service interval'
        },
        featX: {
          roWind: ['Crown 1 · clockwise 30 turns', 'Unscrew the crown to position 1 and turn it clockwise 30 times to wind (counter-clockwise does nothing)'],
          roLock: ['0 · screw-locked crown', 'After setting, press the crown toward the case and screw it clockwise fully home — the basis of 50m water resistance'],
          roPower: ['Cal. 4302 · 70 hours', '70 h power reserve when fully wound. A stopped watch: wind 30 turns first, then set it'],
          roTime: ['3 · stop-seconds', 'Pull to position 3: the seconds hand stops. Find midnight (the date jumps), then turn clockwise to set the time'],
          roDate: ['2 · clockwise', 'At position 2 turn clockwise to set the date — never between 18:00 and 01:00'],
          roMidnight: ['Date jump = midnight', 'The moment the date changes while turning clockwise is 0:00 — this separates a.m. from p.m.'],
          roOrder: ['Wind → time → date → lock', 'The exact setting order from the Audemars Piguet user guide'],
          roLume: ['Grande Tapisserie · luminescent', 'White-gold hour markers and Royal Oak hour and minute hands glow in the dark'],
          roWater: ['5 bar (50m) · sapphire', 'Steel 41 mm · sapphire crystal front and back · valid only with the screw-locked crown at position 0'],
          roService: ['Overhaul 5–7 years · AP service', 'Regular servicing at an Audemars Piguet service centre — 2-year guarantee']
        },
        caps: {
          roWind: [
            'Step 1: Unscrew the screw-locked crown counter-clockwise to position 1. Starting from a 34-hour reserve, each clockwise turn winds the mainspring and raises the power reserve shown.',
            'Step 2: The official Audemars Piguet guide says: once unscrewed to position 1, turn the crown 30 times clockwise. Counter-clockwise does not wind.',
            'Step 3: Fully wound, power reserve is 70 hours (Cal. 4302). On the wrist it winds automatically; after winding, press back to position 0 and screw clockwise.'
          ],
          roLock: [
            'Step 1: The Royal Oak crown is a screw-locked crown. Unscrew it counter-clockwise to release — never while wet or underwater.',
            'Step 2: After every setting, press the crown gently toward the case and screw it clockwise fully home (position 0).',
            'Step 3: 50 m (5 bar) water resistance is guaranteed only with the crown fully screwed down at position 0 — check it before cleaning or entering water.'
          ],
          roPower: [
            'Step 1: Fully wound — the Cal. 4302 power reserve is 70 hours. The official guide also says to wind 30 times at position 1 before setting the watch.',
            'Step 2: 35 hours — half the reserve is left. Left unworn it stops after 70 hours; before wearing it again, wind 30 turns at position 1 before setting the time and date.',
            'Step 3: 7 hours — almost stopped. Before it stops, push the crown in, set the time and date, then wind 30 turns at position 1 to restart. After winding, lock the crown back to position 0 to keep water and dust resistance.'
          ],
          roTime: [
            'Step 1: Pull the crown out to position 3. The balance stops and the centre seconds hand halts in place (stop-seconds).',
            'Step 2: As in the official guide, turn the crown clockwise until the date jumps — that moment is midnight (0:00). Keep turning clockwise to set the time (the date does not change).',
            'Step 3: Then push back to position 2 to set the date, or press to position 0 and screw clockwise to lock.'
          ],
          roDate: [
            'Step 1: Push the crown in to position 2 (the first notch). The watch and seconds hand keep running.',
            'Step 2: Turn clockwise to today’s date. Counter-clockwise does not change the date. Never change the date between 6 p.m. and 1 a.m. (18:00–01:00) — if it is that time, turn past midnight at position 3 first, then set the date at position 2.',
            'Step 3: After setting the date, press to position 0 and screw clockwise fully home.'
          ],
          roMidnight: [
            'Step 1: The official guide tells you to find midnight first: pull to position 3 and turn the crown slowly clockwise.',
            'Step 2: The instant the date window jumps to the next day is 0:00 (midnight). From there, keep turning clockwise to the time you want.',
            'Step 3: Once midnight is known, push to position 2 and set the date clockwise — safely outside the 18:00–01:00 forbidden window.'
          ],
          roOrder: [
            'Step 1: (Wind) Unscrew the crown to position 1 and turn clockwise 30 times.',
            'Step 2: (Time) Pull to position 3 so the seconds hand stops, pass midnight (date jump) and set the time clockwise.',
            'Step 3: (Date) Push to position 2 and turn clockwise to set the date.',
            'Step 4: (Lock) Press to position 0 and screw clockwise fully home — the order given in the official Audemars Piguet user guide.'
          ],
          roLume: [
            'Step 1: With lume on, the dial dims and the luminescent coating on the white-gold hour markers and Royal Oak hour and minute hands glows mint-green. The dial is “Grande Tapisserie” in Bleu Nuit, Nuage 50; the seconds hand and date have no lume.',
            'Step 2: Turn off Lume to return to the normal dial. Lume needs light first — after charging in daylight or lamp light it glows in the dark and fades over time.'
          ],
          roWater: [
            'Step 1: Water resistance is 50 m (5 bar). The 15510ST has a 41 mm stainless steel case, glareproofed sapphire crystal and case back, and a screw-locked crown.',
            'Step 2: Treat 50 m as everyday resistance (hand washing, rain) and avoid swimming, diving, saunas and hot springs. Water resistance applies only with the crown locked at position 0.',
            'Step 3: Wipe sweat, sea water and dust with a soft cloth moistened with fresh water and dry with a soft cloth. Avoid magnets (phones, speakers) and strong shocks.'
          ],
          roService: [
            'Step 1: Cal. 4302 (32 mm diameter · 4.9 mm thick · 32 jewels · 257 parts · 28,800 vph, 4 Hz) is a selfwinding movement. Servicing is done by an authorised Audemars Piguet service centre.',
            'Step 2: An overhaul is usually recommended every 5–7 years, and sooner with heavy exposure to water, sweat, shocks or magnetism. A sudden drop in running time or a sluggish date is a sign it is due.',
            'Step 3: Scratches on the case and bracelet can be polished, but for the original bevels entrust it to an AP service centre. Guarantee: 2 years from purchase.'
          ]
        }
      },
      ja: {
        liveTitle: 'ロイヤル オーク ライブ作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '50M防水 · 70時間', heroPrefix: '50M防水', hourShort: '時間',
        crown0: 'リューズ0段・ロック', crown1: 'リューズ1段・手巻き', crown2: 'リューズ2段・日付調整', crown3: 'リューズ3段・時刻調整',
        crownS0: '0段・ロック', crownS1: '1段・手巻き', crownS2: '2段・日付調整', crownS3: '3段・時刻調整',
        soundOn: 'サウンド オン', soundOff: 'サウンド オフ', exTag: '例',
        crown0Locked: 'リューズは0段（ねじ込みロック）です。1段で手巻き、3段で時刻、2段で日付を合わせます。',
        noWind: '反時計回りではゼンマイは巻けません。1段で時計回りに30回回してください。',
        noDateCCW: '日付は2段で時計回りにだけ変わります。反時計回りは効果がありません。',
        dateDanger: '午後6時〜午前1時（18:00〜01:00）に日付を変えないでください。3段で午前0時を通過させてから、2段で合わせます。',
        turnUnit: '回', powerLabel: 'パワーリザーブ',
        demoWord: 'デモ', modeAuto: '4302 · オート', prText: '70h / 70h', modeBadgeSet: 'リューズ・時刻', modeBadgeDate: 'リューズ・日付', modeBadgeWind: 'リューズ・手巻き', livePill: 'ライブ', manualPill: 'マニュアル',
        monthFmt: (m, d) => `${m}月${d}日`,
        manualTitle: '直接操作 — リューズ 0・1・2・3段', manualCap: 'リューズの段を選び、回転ボタンで巻き上げ・日付・時刻を操作してみてください。3段では秒針が止まります。',
        manualLog: '直接操作を開始します — リューズ 0段（ロック）。',
        mState: (cp, wt, da, tm) => `${cp}段（${['ロック','手巻き','日付合わせ','時刻合わせ'][cp]}）・パワーリザーブ 70h・巻き上げ ${wt}回・日付 ${da >= 0 ? '+' : ''}${da}日・時刻 ${tm >= 0 ? '+' : ''}${tm}分`,
        featN: {
          roWind: '1段・手巻き30回', roLock: '0段・ねじ込みロック（50m）', roPower: '70時間パワーリザーブ',
          roTime: '3段・時刻合わせ（秒針停止）', roDate: '2段・日付クイック', roMidnight: '午前0時を探す（日付送り）',
          roOrder: '公式順序：巻き上げ→時刻→日付→ロック', roLume: '夜光（夜光塗装）', roWater: '50m防水・ねじ込み式リューズ', roService: 'オーバーホール・管理周期'
        },
        featX: {
          roWind: ['リューズ1段・時計回り30回', 'ねじ込みロックを緩めて1段にし、時計回りに30回回して巻き上げます（反時計回りは無効）'],
          roLock: ['0段・ねじ込み式リューズ', '操作後はリューズをケース側に押し込み、時計回りに最後まで締めます — 50m防水の基本'],
          roPower: ['Cal. 4302・70時間', '満巻きで70時間。止まった時計はまず30回巻いてから合わせます'],
          roTime: ['3段・秒針停止', '3段まで引くと秒針が止まり、日付が送られる午前0時を探して時計回りに時刻を合わせます'],
          roDate: ['2段・時計回り', '2段で時計回りに回して日付を合わせます — 18:00〜01:00には変えないでください'],
          roMidnight: ['日付送り＝午前0時', '時計回りに回して日付が変わる瞬間が午前0時 — 午前・午後を正確に分けられます'],
          roOrder: ['巻き上げ→時刻→日付→ロック', 'オーデマ ピゲ公式ガイドの順序そのままです'],
          roLume: ['グランドタピスリー・夜光塗装', 'ホワイトゴールドのアワーマーカーとロイヤル オーク針が暗闇で光ります'],
          roWater: ['5 bar (50m)・サファイア', 'ステンレス 41mm・表裏サファイアクリスタル・ねじ込みリューズが0段のときだけ有効'],
          roService: ['オーバーホール5〜7年・正規サービス', '定期点検はオーデマ ピゲ正規サービスセンターで — 保証2年']
        },
        caps: {
          roWind: [
            '1段階：ねじ込み式リューズを反時計回りに緩めて1段にします。パワーリザーブ34時間の状態から始まり、時計回りに回すたびにゼンマイが巻かれてパワーリザーブが実際に上がります。',
            '2段階：オーデマ ピゲ公式ガイドは、1段で時計回りに30回回すよう案内しています。反時計回りでは巻かれません。',
            '3段階：満巻きのパワーリザーブは70時間（Cal. 4302）です。装着中は自動で巻かれ、巻いた後は0段に押し込んで時計回りに締めます。'
          ],
          roLock: [
            '1段階：ロイヤル オークのリューズはねじ込み式（screw-locked crown）です。ロック解除は反時計回り — 濡れた状態や水中では絶対に緩めないでください。',
            '2段階：すべての操作が終わったら、リューズをケース側へ軽く押しながら時計回りに最後まで締めます（0段）。',
            '3段階：50m（5 bar）防水はリューズが0段まで完全に締まっているときだけ保証されます。洗浄・入水の前にも確認します。'
          ],
          roPower: [
            '1段階：満巻き — Cal. 4302 のパワーリザーブは70時間です。公式ガイドも合わせる前にまず1段で30回巻くよう案内しています。',
            '2段階：35時間 — 残りパワーが半分になりました。装着せずに置くと70時間で止まるので、再び着ける前には時刻・日付を合わせる前にまず30回巻いて始動させます。',
            '3段階：7時間 — ほぼ止まりかけています。止まる前にリューズを押し込み、時刻・日付を合わせてから1段で30回巻いて再始動します。巻いた後はリューズを0段まで締めて防水・防塵を保ちます。'
          ],
          roTime: [
            '1段階：リューズを3段まで引きます。テンプが止まり、センターセコンドがその場で停止します（ストップセコンド）。',
            '2段階：公式ガイドどおり、時計回りに回して日付が送られる瞬間を探します — その瞬間が午前0時です。そのまま時計回りに回して時刻を合わせます（日付は変わりません）。',
            '3段階：時刻を合わせた後は2段に押し戻して日付を合わせるか、0段まで押し込んで時計回りに締めます。'
          ],
          roDate: [
            '1段階：リューズを2段（最初の溝）に押し込みます。この状態でも時計と秒針は動き続けます。',
            '2段階：時計回りに回して今日の日付に合わせます。反時計回りでは日付は変わりません。午後6時〜午前1時（18:00〜01:00）は機構保護のため日付を変えないでください — その時間帯なら3段で午前0時を通過させてから2段で合わせます。',
            '3段階：日付を合わせたら0段まで押し込み、時計回りに最後まで締めます。'
          ],
          roMidnight: [
            '1段階：公式ガイドは時刻合わせの前に「日付が変わる瞬間＝午前0時」を探すよう案内しています。リューズを3段まで引き、時計回りにゆっくり回します。',
            '2段階：日付窓の数字が翌日に送られる瞬間が午前0時です。そこを基準に、時計回りに希望の時刻まで回します。',
            '3段階：午前0時を確認したら2段に戻して時計回りに日付を合わせれば、禁止時間帯（18:00〜01:00）を避けて安全に設定できます。'
          ],
          roOrder: [
            '1段階：（巻き上げ）リューズを緩めて1段にし、時計回りに30回巻きます。',
            '2段階：（時刻）3段まで引いて秒針を止め、日付が送られる午前0時を通過させて時計回りに時刻を合わせます。',
            '3段階：（日付）2段に押し戻し、時計回りに日付を合わせます。',
            '4段階：（ロック）0段に押し込んで時計回りに最後まで締めます — オーデマ ピゲ公式ユーザーガイドの順序です。'
          ],
          roLume: [
            '1段階：夜光をオンにすると文字盤が暗くなり、ホワイトゴールドのアワーマーカーとロイヤル オーク時・分針の夜光塗装がミント色に光ります。文字盤は「グランドタピスリー」ブルー ニュイ、ニュアージュ50で、秒針・日付には夜光はありません。',
            '2段階：夜光をオフにすると元の文字盤に戻ります。夜光は光を蓄えてから光り、時間とともに弱くなります。暗い場所に長く置くときは日光や照明にしばらく当ててからご覧ください。'
          ],
          roWater: [
            '1段階：防水は50m（5 bar）です。15510ST はステンレススティール 41mm ケース、反射防止サファイアクリスタルとケースバック、ねじ込み式リューズの構造です。',
            '2段階：50m防水は日常生活防水（手洗い・雨）の目安とし、水泳・ダイビング・サウナ・温泉では着用しないのが安全です。防水はリューズが0段に締まっているときだけ有効です。',
            '3段階：汗・海水・汚れは真水に濡らした柔らかい布で拭き、乾いた布で乾かします。スマートフォンやスピーカーなどの磁気、強い衝撃は避けてください。'
          ],
          roService: [
            '1段階：Cal. 4302（直径32mm・厚さ4.9mm・32石・部品数257・28,800回/時 4Hz）は自動巻きムーブメントです。定期点検はオーデマ ピゲ正規サービスセンターで受けます。',
            '2段階：オーバーホールは通常5〜7年ごとが目安で、水・汗・衝撃・磁気に多くさらされると早まることがあります。駆動時間が急に短くなったり日付が送られにくくなったら点検時期です。',
            '3段階：ケースやブレスレットの傷は研磨で整えられますが、本来の面取りを残すには正規サービスセンターにご相談ください。保証は購入日から2年間です。'
          ]
        }
      }
    };

        const RO_FEATURES = {
      sat: [
        { id: 'roLock', key: 'Crown 0', steps: [
          { crown: 1, dur: 1800 },
          { crown: 0, dur: 2200 },
          { crown: 0, dur: 2000 }
        ] },
        { id: 'roWind', key: 'Crown 1', steps: [
          { crown: 1, pr: 34, lume: false, dur: 2400 }, /* v64 M5: 첫 단계는 34h 표시 유지 */
          { crown: 1, wind: true, lume: false, dur: 2400 },
          { crown: 1, wind: true, lume: false, dur: 2400 }
        ] },
        { id: 'roDate', key: 'Crown 2', steps: [
          { crown: 2, dateBy: 0, dur: 1700 },
          { crown: 2, dateBy: 1, dur: 2100 },
          { crown: 0, dateBy: 0, dur: 1800 }
        ] },
        { id: 'roTime', key: 'Crown 3', steps: [
          { crown: 3, timeBy: 0, dur: 1700 },
          { crown: 3, timeBy: 17, dur: 2300 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] },
        { id: 'roPower', key: '70 h', steps: [
          { crown: 1, pr: 70, dur: 2200 },
          { crown: 1, pr: 35, dur: 2300 },
          { crown: 0, pr: 7, dur: 2300 }
        ] },
        { id: 'roMidnight', key: 'Midnight', steps: [
          { crown: 3, dur: 1700 },
          { crown: 3, timeBy: 600, dur: 2800 },
          { crown: 2, dur: 1900 }
        ] },
        { id: 'roOrder', key: '1단 → 3단 → 2단 → 0단', steps: [
          { crown: 1, wind: true, dur: 1900 },
          { crown: 3, timeBy: 17, dur: 2200 },
          { crown: 2, dateBy: 1, dur: 2000 },
          { crown: 0, dur: 1900 }
        ] }
      ],
      set: [
        { id: 'roLume', key: 'Lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1700 }
        ] }
      ]
    };

    const RO = (function () {
      const CX = 530, CY = 690;
      const st = {
        crownPos: 0,      // 0 잠금(A 스크류다운) · 1 수동 와인딩(B) · 2 날짜(C) · 3 시각(D · 초침 정지)
        dateAdd: 0,       // 날짜 보정(일)
        timeAddMin: 0,    // 시각 보정(분)
        windTurns: 0,     // 1단 수동 감기 횟수
        powerHours: 70,   // v55 (#24): 가상 파워리저브(시간, 0~70) — 사양 최대 70시간과 구분해 표시
        hackBaseMs: null, // v54 (#09): 3단(D) 시각 조정 중 고정된 표시 시각(ms)
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null, hotTimer = 0, manualMode = false, mLogLines = [];

      function q(id) { return document.getElementById(id); }
      function L() { return RO_I18N[lang] || RO_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (RO_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || RO_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (RO_I18N.ko.caps[id] && RO_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(RO_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }
      function fmtDate(d) { return L().monthFmt(d.getMonth() + 1, d.getDate()); }

      function cache() {
        els = {
          svg: document.querySelector('#roStage .ro-svg'),
          h: q('roHourHand'), m: q('roMinHand'), s: q('roSecHand'),
          date: q('roDate'),
          adjDate: q('roAdjDate'), adjCrown: q('roAdjCrownV'), adjPower: q('roAdjPower'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'),
          heroStatus: q('heroStatusText'),
          hotCrown: q('roHotCrown'), glowCrown: q('roGlowCrown')
        };
      }

      function setHot(which) {
        const hc = q('roHotCrown'), gc = q('roGlowCrown');
        if (hc) hc.classList.toggle('lit', which === 'crown');
        if (gc) gc.classList.toggle('on', which === 'crown');
        syncHwTagLit(); /* v56: Crown 알약도 핫스팟과 함께 점등 */
        st.hot = which || null;
      }
      function flashHot(which, ms) {
        clearTimeout(hotTimer);
        setHot(which);
        hotTimer = setTimeout(() => { if (!demoId && !(String(which).toLowerCase() === 'crown' && st.crownPos > 0)) setHot(null); }, ms || 700); /* v64 S2: 용두 1단 이상 상시 유지 */
      }
      function catOf(id) {
        for (const k in RO_FEATURES) { if (RO_FEATURES[k].some(x => x.id === id)) return k; }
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
        /* v66 #01 · v68 #22: ADJUST 화면(또는 가이드 직접 조작)에서는 사진 위 용두도 1회 동작만 — 자동 시연 금지
           분기 조건은 규칙표(demoOnlyInGuide) → 1회 동작은 규칙표 hotspotInAdjust 가 실행한다 */
        if (manualMode || !adjustDemoAllowed('royal')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'roTime' : 'roDate');
      }
      function initHotspotBind() {
        const hc = q('roHotCrown');
        if (!hc || hc.dataset.bound === '1') return;
        hc.dataset.bound = '1';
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
        const d = nowDate(); /* v54 (#09): 3단(D·스톱세컨즈) 중에는 고정된 hackBaseMs를 표시 — 초침이 12시로 튀지 않는다 */
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const ss = ssRaw;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ss / 3600) * 30;
        const mAng = mm * 6 + ss * 0.1;
        const sAng = Math.floor(ssRaw * 8) * 0.75;   /* 4 Hz(28,800 vph) = 8스텝/초 초침 */
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng} ${CX} ${CY})`);
        if (els.date) {
          const txt = String(dd.getDate());
          if (els.date.textContent !== txt) {
            els.date.textContent = txt;
            els.date.setAttribute('textLength', txt.length > 1 ? '60' : '31');
          }
        }
      }

      function renderAdjust() {
        if (activeWatchId !== 'royal') return;
        const d = nowDate();
        const dd = new Date(d.getTime() + st.dateAdd * 86400000);
        if (els.digHM) els.digHM.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 3 ? T('modeBadgeSet') : (st.crownPos === 2 ? T('modeBadgeDate') : (st.crownPos === 1 ? T('modeBadgeWind') : T('modeAuto')));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        if (els.adjDate) els.adjDate.textContent = fmtDate(dd);
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 1 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '');
        { const rd = q('roDcCrownDesc'); if (rd) rd.textContent = T('crownS' + st.crownPos); const rs = q('roDcCrownSeg'); if (rs) rs.querySelectorAll('button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos)); } /* v64 M1 */
        if (els.adjPower) els.adjPower.innerHTML = `${Math.round(st.powerHours)}h / 70h <span class="ex-tag">${T('exTag')}</span>`; /* v55 (#24): 가상 잔량(예시) */
        if (els.heroStatus) els.heroStatus.innerHTML = T('heroPrefix') + ' · ' + Math.round(st.powerHours) + T('hourShort') + ' <span class="ex-tag">' + T('exTag') + '</span>';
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

      /* ── 용두: 0 잠금(스크류다운) · 1 수동 와인딩 · 2 날짜 · 3 시각(스톱세컨즈) ── */
      function setCrown(pos, silent) {
        const next = ((pos % 4) + 4) % 4;
        if (next !== st.crownPos) wbConfirmCancelPending(); /* v68 #08: 단수가 바뀌면 대기 중인 날짜 경고 취소 */
        if (next === 3 && st.crownPos !== 3) st.hackBaseMs = Date.now() + st.timeAddMin * 60000; /* #09: 현재 시각 고정 */
        if (st.crownPos === 3 && next !== 3 && st.hackBaseMs != null) { st.timeAddMin = (st.hackBaseMs - Date.now()) / 60000; st.hackBaseMs = null; }
        st.crownPos = next;
        if (!silent) { clickFeedback(); if (next > 0) { clearTimeout(hotTimer); setHot('crown'); } else { clearTimeout(hotTimer); setHot(null); } } /* v64 S2 */
        paint(); renderAdjust(); manualRender();
        return st.crownPos;
      }
      function crownNext() { if (!st.active) return; setCrown(st.crownPos + 1); }
      function crownPick(pos) { if (!st.active) return; const n = ((pos % 4) + 4) % 4; if (n === st.crownPos) return; setCrown(n); manualRender(); } /* v64 M1 */
      function crownBy(dir) {
        if (!st.active) return false;
        if (st.crownPos === 0) { toast(T('crown0Locked')); return false; }
        if (st.crownPos === 1) {
          if (dir > 0) { st.windTurns += 1; st.powerHours = Math.min(70, st.powerHours + 1.5); /* v55 (#24): 감을수록 가상 잔량 상승 */ } else { toast(T('noWind')); }
        } else if (st.crownPos === 2) {
          if (dir > 0) {
            /* v66 #08: 날짜 변경 금지 시간대(18:00~01:00)에는 바꾸기 전에 먼저 경고하고 중단/계속 선택 */
            const applyDate = () => {
              st.dateAdd += 1;
              if (manualMode) { const ts = nowDate().getTime() + st.dateAdd * 86400000; manualLog(() => T('crown2') + ' · ' + fmtDate(new Date(ts))); } /* v66 #05: 숫자 시각을 클로저로 저장 → 언어 전환 시 현재 언어로 재포맷 */
              clickFeedback(); flashHot('crown'); paint(); renderAdjust(); manualRender();
            };
            if (!dateChangeGuard('royal', nowDate().getHours(), T('dateDanger'), applyDate, () => { paint(); renderAdjust(); manualRender(); })) {
              flashHot('crown');
              return false;
            }
            applyDate();
            return true;
          }
          toast(T('noDateCCW'));
          clickFeedback(); flashHot('crown'); paint(); renderAdjust(); manualRender();
          return false;
        } else {
          if (st.hackBaseMs != null) st.hackBaseMs += dir * 60000; else st.timeAddMin += dir;
        }
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust(); manualRender();
        return true;
      }
      function resetOffsets() {
        st.dateAdd = 0; st.timeAddMin = 0; st.crownPos = 0; st.windTurns = 0; st.hackBaseMs = null;
        st.powerHours = 28; /* v68 #15: 현재 시각 복귀 후에도 최초 진입과 같은 연습 잔량(28h/70h)으로 — 바로 재감기 가능 */
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust(); manualRender();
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
        const fab = document.getElementById('lumeFab'); if (fab) fab.classList.toggle('on', !!on);
        lumeOn = !!on;
      }

      /* ── 직접 조작(manual) 패널 ── */
      function renderManualLog() { const el = q('roMLog'); if (el) el.innerHTML = mLogLines.map(x => '<div>' + x.build() + '</div>').join(''); }
      function manualLog(build) { /* v64 L3: 클로저로 저장 → 언어 전환 시 현재 언어로 재렌더 */
        mLogLines.unshift({ build: typeof build === 'function' ? build : () => String(build) });
        if (mLogLines.length > 30) mLogLines.pop();
        renderManualLog();
      }
      function manualRender() {
        const seg = q('roCrownSeg');
        if (seg) seg.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.rcrown === String(st.crownPos)));
        const ml = q('roModeLabel'); if (ml) ml.textContent = String(st.crownPos);
        const sl = q('roMStateLine');
        if (sl) sl.textContent = L().mState(st.crownPos, st.windTurns, st.dateAdd, st.timeAddMin);
        const cd = q('roCrownDesc'); if (cd) cd.textContent = T('crownS' + st.crownPos); /* v61: 용두 세그 아래 1줄 설명 */
      }
      function manualSetCrown(n) {
        if (!st.active) return;
        setCrown(n);
        const cn = n;
        manualLog(() => T('crown' + cn));
      }
      function manualRot(dir) {
        if (!st.active) return;
        const before = st.crownPos;
        /* v66 #05: 날짜 조작은 crownBy(applyDate)가 날짜창과 같은 st.dateAdd 기준 숫자 시각으로 기록한다 (1 빼기 버그 제거) */
        if (before === 2 && dir > 0) { crownBy(dir); return; }
        crownBy(dir);
        if (before === 1 && dir > 0) { const wN = st.windTurns; manualLog(() => T('crown1') + ' · ' + wN + T('turnUnit')); }
        else if (before === 3) { const d = nowDate(); const tTxt = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`; manualLog(() => T('crown3') + ' · ' + tTxt); }
      }
      function manualEnter() {
        manualMode = true; mLogLines = [];
        const el = q('roMLog'); if (el) el.innerHTML = '';
        resetOffsets();
        st.powerHours = 28; /* v55 (#24): 직접 조작 연습은 일부 감긴 상태(28h / 최대 70h)에서 시작 — 감으면 올라간다 */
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
        const list = RO_FEATURES[activeCat] || [];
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
        if (typeof stp.pr === 'number') st.powerHours = stp.pr;
        if (stp.wind) { st.windTurns += 1; st.powerHours = Math.min(70, st.powerHours + 12); }
        if (stp.dateBy) st.dateAdd += stp.dateBy;
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (typeof stp.lume === 'boolean') setLumeVisual(stp.lume);
        const stageEl = document.getElementById('roStage');
        if (stageEl) stageEl.classList.toggle('winding', !!stp.wind);
        let hot = null;
        if (typeof stp.crown === 'number' || stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.dateBy || stp.timeBy || stp.wind) clickFeedback();
        paint(); renderAdjust(); manualRender();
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
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 70;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('roStage'); if (se) se.classList.remove('winding'); }
        demoTitle.textContent = T('liveTitle');
        demoStepPill.dataset.done = ''; setDemoPillText(T('livePill'));
        demoCaption.textContent = T('capIdle');
        setLeftNote(T('livePill'), T('liveTitle'));
        renderFeatGrid(); renderAdjust(); paint(); manualRender();
      }

      function onLang() {
        if (!st.active) return;
        if (manualMode) { /* v64 S5: 직접 조작 중 언어 전환 — LIVE 로 초기화하지 않고 직접 조작 표시 유지 */
          demoTitle.textContent = T('manualTitle');
          demoCaption.textContent = T('manualCap');
          setLeftNote(T('manualPill'), T('manualTitle'));
          if (demoStepPill) setDemoPillText(T('manualPill'));
          renderManualLog();
          manualRender(); renderAdjust(); paint();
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
        renderFeatGrid(); renderAdjust(); manualRender(); paint();
      }

      function activate() {
        if (!els.svg) cache();
        st.active = true;
        st.crownPos = 0; st.dateAdd = 0; st.timeAddMin = 0; st.windTurns = 0; st.hackBaseMs = null; st.powerHours = 70;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('roStage'); if (se) se.classList.remove('winding'); }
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

      /* v66 #15: ADJUST(조작) 진입 시 일부 감긴 잔량(28h / 70h)으로 시작 — 감기 연습에서 잔량 변화를 바로 체감 */
      function practiceStart() { if (!st.active) return; st.powerHours = 28; st.windTurns = 0; paint(); renderAdjust(); }

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, onLangIf, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive, practiceStart,
        crownNext, crownBy, setCrown, crownPick, resetOffsets, toggleSound, setSound, syncLume,
        findFeat, capOf, tFeatN, tFeatX, setHot, flashHot, catOf, hotCrown,
        manualEnter, manualLeave, manualSetCrown, manualRot, manualRender,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v52: 로열 오크 직접 조작(ADJUST 시트 버튼 · 가이드 직접 조작 패널) 라우터 */
    function roCall(fn, arg) {
      if (typeof RO !== 'undefined' && typeof RO[fn] === 'function') RO[fn](arg);
    }
    function roManualSetCrown(n) { if (typeof RO !== 'undefined') RO.manualSetCrown(n); }
    function roManualRot(d) { if (typeof RO !== 'undefined') RO.manualRot(d); }
