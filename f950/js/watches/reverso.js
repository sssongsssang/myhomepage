// Watch Box v109 — watches/reverso.js: Jaeger-LeCoultre Reverso Tribute Small Seconds Q3978480 (Cal. 822/2) 전용 로직·데이터

    /* ══════════════════════════════════════════════════════════
       v109 — 17번째 LIVE 시계: 예거 르쿨트르 리베르소 트리뷰트 스몰 세컨드 Q3978480 (스틸 · 선레이 블루 다이얼 · Cal. 822/2)
       · 공식 스펙(JLC 공식 페이지·공식 안내서): 스테인리스 스틸 45.6 × 27.4mm(L×W, 러그 포함 길이) · 두께 8.51mm
         · 3 bar(30m) · 사파이어 크리스털 · 솔리드 스틸 케이스백(각인면) · 파글리아노 블루 카프스킨 스트랩(퀵 릴리스)
       · 케이스: 리베르소 특유의 회전(플립) 케이스 — 측면을 밀어 180° 뒤집으면 뒷면의 폴리시드 스틸 케이스백이 드러남
       · 다이얼: 선레이 브러시드 블루 · 아플리케 트래피즈 인덱스(12시 더블) · 도핀 시·분침 · 6시 스몰 세컨드 · 레일로드 미닛 트랙
       · 무브먼트: Cal. 822/2 수동 와인딩 · 21,600 vph(3 Hz · 초당 6틱 × 1°) · 108부품 · 19석 · 약 42시간 · 두께 2.94mm
       · 용두: 푸시인 0·1단(스크루다운 아님) — 0단 시계 방향 수동 감기(잠기는 지점까지) · 1단 시계 방향으로 시각 조정
         (Cal. 822/2 는 정지 초침(해킹) 기능이 없는 무브먼트 — 앱에서는 1단에서 기준 시각을 고정해 시연)
       · 야광 없음(드레스 모델 — 축광 도료 미사용) · 날짜 없음
       ══════════════════════════════════════════════════════════ */
    const REV_I18N = {
      ko: {
        liveTitle: '리베르소 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '30M · 42시간 · 3 Hz',
        crown0: '용두 0단 · 기본', crown1: '용두 1단 · 시각 조정',
        crownS0: '0단 · 수동 와인딩', crownS1: '1단 · 시각 조정',
        crownDesc0: '0단 — 시계 방향으로 돌리면 태엽이 감깁니다 (푸시인 · 잠금 나사 없음)',
        crownDesc1: '1단 — 뺀 상태에서 시계 방향으로 돌려 시각을 맞춥니다 (앱에서는 이 동안 바늘이 멈춰 표시)',
        turnUnit: '바퀴', timeUnit: '분', windWord: '감은 횟수', revAdjPowerV: '약 42시간',
        windFull: '태엽이 가득 감겼습니다 — 설명서는 잠기는 지점을 넘겨 더 감지 말라고 안내합니다. 이제 1단으로 뽑아 시각을 맞추세요.',
        noWind: '반시계 방향으로는 태엽이 감기지 않습니다. 0단에서 시계 방향으로 돌려 감으세요.',
        crown0Locked: '용두가 0단(눌러 넣은 상태)입니다. 0단에서 시계 방향으로 돌리면 태엽이 감기고, 한 칸 뽑아 1단으로 만들면 시각을 맞춥니다.',
        pushBackNote: '용두를 0단까지 꼭 밀어 넣으세요 (3 bar).',
        noLume: '야광 없음 — 리베르소 트리뷰트는 드레스 다이얼입니다. 아플리케 인덱스와 도핀 바늘에 축광 도료가 없어 야광이 빛나지 않습니다.',
        flipWord: '뒤집기', flipFront: '앞면 · 다이얼', flipBack: '뒷면 · 스틸 케이스백',
        flipBtnToBack: '뒤집기', flipBtnToFront: '앞면으로',
        demoWord: '시연', modeAuto: 'Cal. 822/2 · 3 Hz', modeBadgeSet: '용두 · 시각', modeBadgeWind: '용두 · 감기', livePill: '실시간',
        featN: {
          revCrown0: '용두 0 ↔ 1단 (푸시인)', revWind: '0단 · 수동 태엽 감기', revTime: '1단 · 시각 맞추기',
          revFlip: '리베르소 케이스 뒤집기 (플립)', revBeat: '3 Hz 스몰 세컨드 (21,600 vph)', revLume: '야광 없음 (드레스 다이얼)'
        },
        featX: {
          revCrown0: ['누르고 빼는 2단', '스크루다운이 아닌 푸시인 용두 — 0단(눌러 넣음)과 1단(시각 조정) 두 단수입니다'],
          revWind: ['0단 · 시계 방향', '0단에서 시계 방향으로 천천히 감습니다 — 잠기는 지점(완충)까지 감고 더 감지 않습니다 (약 42시간)'],
          revTime: ['1단 · 시계 방향', '용두를 1단으로 뽑아 시계 방향으로 돌려 원하는 시각이 될 때까지 바늘을 앞으로 움직입니다'],
          revFlip: ['측면을 밀어 180° 회전', '리베르소의 상징 — 케이스를 180° 뒤집으면 폴리시드 스틸 케이스백(각인면)이 드러납니다'],
          revBeat: ['6틱/초 · 3 Hz', '6시 스몰 세컨드가 1초에 6번 똑딱이며 흐릅니다 — 21,600회/시(3 Hz) 수동 무브먼트'],
          revLume: ['야광 없음', '드레스 다이얼 — 축광 도료가 없어 어두운 곳에서 발광하지 않습니다']
        },
        caps: {
          revCrown0: [
            '1단계: 용두를 한 칸 뽑으면 1단입니다. 리베르소의 용두는 스크루다운(나사 잠금)이 아닌 누르고 빼는 푸시인 방식입니다 — 0단은 용두가 케이스 안에 들어가 있는 기본 상태입니다.',
            '2단계: 시각을 맞춘이 끝나면 용두를 케이스 쪽으로 끝까지 밀어 넣어 0단으로 되돌립니다. 3 bar(약 30m) 방수는 용두가 0단에 완전히 들어간 상태에서 보장됩니다.'
          ],
          revWind: [
            '1단계: 용두가 0단(눌러 넣은 상태)일 때 시계 방향으로 천천히 돌리면 태엽이 감깁니다. 예거 르쿨트르 공식 안내서는 용두가 잠기는 지점에서 완충되며 그 이상 감지 말라고 안내하고, 정확도를 위해 매일 한 번 정도 감아 줄 것을 권합니다.',
            '2단계: 완충하면 약 42시간 갑니다. 반시계 방향으로는 감기지 않으며, 이 앱에서는 약 30바퀴에서 완충(잠김)에 도달합니다.'
          ],
          revTime: [
            '1단계: 용두를 1단으로 뽑습니다. Cal. 822/2 는 정지 초침(해킹) 기능이 없는 무브먼트라 실제로는 초침이 계속 흐르지만, 이 앱에서는 시각을 맞추는 동안 기준 시각을 고정해 바늘을 멈춘 상태로 보여 줍니다.',
            '2단계: 용두를 시계 방향으로 돌리면 분침과 시침이 함께 앞으로 움직입니다. 예거 르쿨트르 공식 안내서는 원하는 시각이 표시될 때까지 시계 방향으로 바늘을 움직이라고 안내합니다.',
            '3단계: 시각을 맞춘 뒤 용두를 0단까지 밀어 넣으면 그 시각을 기준으로 스몰 세컨드가 다시 3 Hz로 흐릅니다. 용두를 끝까지 넣어야 3 bar 방수가 유효합니다.'
          ],
          revFlip: [
            '1단계: 리베르소는 1931년 폴로 선수의 경기 중 시계 파손을 막기 위해 만든 회전 케이스입니다. 케이스 왼쪽 측면을 살짝 밀어(오른쪽으로) 회전 슬라이드를 풀고 케이스를 180° 뒤집으면 뒷면이 앞으로 나옵니다.',
            '2단계: 뒷면은 폴리시드 스틸 케이스백으로, 브랜드 로고와 1000시간 컨트롤 인증, 레퍼런스, 3 bar 각인이 새겨져 있고 가운데 빈 면에 개인 각인을 새길 수 있습니다. 다시 180° 뒤집으면 다이얼이 앞으로 돌아옵니다.'
          ],
          revBeat: [
            '1단계: Cal. 822/2 는 21,600회/시(3 Hz)로 진동합니다. 6시 스몰 세컨드가 1초에 6번(6분의 1초마다) 똑딱이며 6°/초로 흐르는 것을 확인해 보세요.',
            '2단계: 스몰 세컨드는 태엽이 풀려 힘이 약해져도 시·분침과 같은 속도로 움직입니다. 태엽을 완충하지 않으면 약 42시간 뒤 멈추니 0단에서 수동 감기로 시동을 겁니다.'
          ],
          revLume: [
            '1단계: 리베르소 트리뷰트 스몰 세컨드는 드레스 다이얼 모델로, 아플리케 인덱스와 도핀 시·분침 어디에도 축광 도료가 없습니다. 그래서 야광을 켜도 발광하지 않습니다 — 거짓 발광을 넣지 않는 것이 정확한 표현입니다.',
            '2단계: 어두운 곳에서는 선레이 블루 다이얼의 은은한 반사와 폴리시드 바늘의 금속 광택만 보입니다.'
          ]
        }
      },
      en: {
        liveTitle: 'Reverso running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: '30M · 42H · 3 Hz',
        crown0: 'Crown 0 · Normal', crown1: 'Crown 1 · Time setting',
        crownS0: '0 · Manual winding', crownS1: '1 · Time setting',
        crownDesc0: 'Position 0 — turn clockwise to wind the mainspring (push-pull crown, no screw lock)',
        crownDesc1: 'Position 1 — turn clockwise to set the time (the app holds the hands still while you set)',
        turnUnit: ' turns', timeUnit: ' min', windWord: 'Turns wound', revAdjPowerV: 'About 42 h',
        windFull: 'The mainspring is fully wound — the manual says not to wind past the locking point. Now pull to position 1 to set the time.',
        noWind: 'Turning counter-clockwise does not wind the mainspring. At position 0 turn the crown clockwise to wind.',
        crown0Locked: 'The crown is at position 0 (pushed in). Turn clockwise at position 0 to wind the mainspring, or pull it one notch out to position 1 to set the time.',
        pushBackNote: 'Push the crown fully back to position 0 (3 bar).',
        noLume: 'No lume — the Reverso Tribute is a dress dial. The applied indices and Dauphine hands carry no luminous coating, so nothing glows in the dark.',
        flipWord: 'Flip', flipFront: 'Front · dial', flipBack: 'Back · steel case back',
        flipBtnToBack: 'Flip', flipBtnToFront: 'Front',
        demoWord: 'Demo', modeAuto: 'CAL. 822/2 · 3 Hz', modeBadgeSet: 'CROWN · TIME', modeBadgeWind: 'CROWN · WIND', livePill: 'LIVE',
        featN: {
          revCrown0: 'Crown 0 ↔ 1 (push-pull)', revWind: 'Position 0 · Manual winding', revTime: 'Position 1 · Time setting',
          revFlip: 'Reverso case flip (reverse)', revBeat: '3 Hz small seconds (21,600 vph)', revLume: 'No lume (dress dial)'
        },
        featX: {
          revCrown0: ['Two push-pull positions', 'Not screw-down — a push-pull crown with position 0 (pushed in) and position 1 (time setting)'],
          revWind: ['Position 0 · clockwise', 'At position 0 turn slowly clockwise to wind — stop at the locking point when fully wound (about 42 hours)'],
          revTime: ['Position 1 · clockwise', 'Pull the crown to position 1 and turn clockwise until the hands show the desired time'],
          revFlip: ['Push the side, turn 180°', 'The Reverso signature — turn the case through 180° to reveal the polished steel case back (engraving surface)'],
          revBeat: ['6 beats/s · 3 Hz', 'The small seconds at 6 ticks six times a second — a 21,600 vph (3 Hz) manual-winding movement'],
          revLume: ['No lume', 'Dress dial — there is no luminous paint, so nothing glows in the dark']
        },
        caps: {
          revCrown0: [
            'Step 1: Pull the crown out one notch for position 1. The Reverso crown is a push-pull type (not screw-down): position 0 is the normal state with the crown inside the case.',
            'Step 2: When finished, push the crown fully back into the case to position 0. 3 bar (about 30 m) water resistance is guaranteed only with the crown fully home at position 0.'
          ],
          revWind: [
            'Step 1: With the crown at position 0 (pushed in), turn it slowly clockwise to wind the mainspring. The Jaeger-LeCoultre manual states the watch is fully wound when the crown locks — do not wind beyond that — and advises winding regularly, at least once a day.',
            'Step 2: Fully wound, it runs for about 42 hours. Turning counter-clockwise does not wind it; in this app the crown reaches the locking point at about 30 turns.'
          ],
          revTime: [
            'Step 1: Pull the crown out to position 1. Calibre 822/2 has no stop-seconds (hacking), so in reality the small seconds keeps running; this app holds the reference time still so you can see the hands move while setting.',
            'Step 2: Turn the crown clockwise and the minute and hour hands move forward together. The Jaeger-LeCoultre manual instructs you to move the hands clockwise until the desired time is displayed.',
            'Step 3: Push the crown back to position 0; the small seconds resumes at 3 Hz from the time you set. Water resistance of 3 bar holds only with the crown fully pushed in.'
          ],
          revFlip: [
            'Step 1: The Reverso is a swivel case created in 1931 to protect the watch during polo. Push the side of the case slightly to release the sliding carriage, then turn the case through 180° to bring the back to the front.',
            'Step 2: The back is a polished steel case back engraved with the brand logo, the 1000 Hours Control certification, the reference and 3 bar, with a blank central area that can be personalised by engraving. Turn it 180° again to bring the dial back.'
          ],
          revBeat: [
            'Step 1: Calibre 822/2 beats at 21,600 vibrations per hour (3 Hz). Watch the small seconds at 6 tick six times a second — one degree per beat, 6° per second.',
            'Step 2: The small seconds runs at the same rate as the hour and minute hands. Fully wound it runs about 42 hours; wind it by hand at position 0 when it has stopped.'
          ],
          revLume: [
            'Step 1: The Reverso Tribute Small Seconds is a dress-dial model: neither the applied indices nor the Dauphine hands carry any luminous coating, so turning Lume on does not make anything glow — showing none is the accurate depiction.',
            'Step 2: In low light you see only the soft reflection of the sunray-brushed blue dial and the polished metal of the hands.'
          ]
        }
      },
      ja: {
        liveTitle: 'レベルソ リアルタイム作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '30M · 42時間 · 3 Hz',
        crown0: 'リューズ0段・通常', crown1: 'リューズ1段・時刻調整',
        crownS0: '0段・手巻き', crownS1: '1段・時刻調整',
        crownDesc0: '0段 — 時計回りに回すとゼンマイが巻かれます（押し引き式・ねじ込みロックなし）',
        crownDesc1: '1段 — 引き出した状態で時計回りに回して時刻を合わせます（アプリでは調整中は針を止めて表示）',
        turnUnit: '回転', timeUnit: '分', windWord: '巻き上げ回数', revAdjPowerV: '約42時間',
        windFull: 'ゼンマイが満巻きになりました — 説明書は巻き止まりを越えて巻かないよう案内しています。1段に引いて時刻を合わせてください。',
        noWind: '反時計回りではゼンマイは巻けません。0段で時計回りに回してください。',
        crown0Locked: 'リューズは0段（押し込まれた状態）です。0段で時計回りに回すとゼンマイが巻かれ、1段に引くと時刻を合わせられます。',
        pushBackNote: 'リューズを0段までしっかり押し込んでください（3 bar）。',
        noLume: '夜光なし — レベルソ トリビュートはドレスダイヤルです。アップライド インデックスとドーフィン針に蓄光塗料がないため、暗所で光りません。',
        flipWord: 'フリップ', flipFront: '表面・ダイヤル', flipBack: '裏面・スチールケースバック',
        flipBtnToBack: 'フリップ', flipBtnToFront: '表面へ',
        demoWord: 'デモ', modeAuto: 'Cal. 822/2 · 3 Hz', modeBadgeSet: 'リューズ・時刻', modeBadgeWind: 'リューズ・巻き上げ', livePill: 'ライブ',
        featN: {
          revCrown0: 'リューズ 0 ↔ 1段（押し引き式）', revWind: '0段・手巻き', revTime: '1段・時刻合わせ',
          revFlip: 'レベルソ ケース フリップ', revBeat: '3 Hz スモールセコンド（21,600 vph）', revLume: '夜光なし（ドレスダイヤル）'
        },
        featX: {
          revCrown0: ['押して引く2段', 'ねじ込みではなく押し引き式 — 0段（押し込み）と1段（時刻合わせ）の2段です'],
          revWind: ['0段・時計回り', '0段で時計回りにゆっくり巻きます — 巻き止まり（満巻き）まで巻き、それ以上は巻きません（約42時間）'],
          revTime: ['1段・時計回り', 'リューズを1段に引き、時計回りに回して目的の時刻になるまで針を進めます'],
          revFlip: ['側面を押して180°回転', 'レベルソの象徴 — ケースを180°回すとポリッシュ仕上げのスチールケースバック（刻印面）が現れます'],
          revBeat: ['6ティック/秒・3 Hz', '6時のスモールセコンドが1秒に6回刻みます — 21,600振動/時（3 Hz）の手巻きムーブメント'],
          revLume: ['夜光なし', 'ドレスダイヤル — 蓄光塗料がないため暗所で発光しません']
        },
        caps: {
          revCrown0: [
            'ステップ1：リューズを1段引き出します。レベルソのリューズはねじ込み式ではなく押し引き式です — 0段はリューズがケースに収まっている通常状態です。',
            'ステップ2：操作後はリューズをケース側へ最後まで押し込んで0段に戻します。3 bar（約30m）防水はリューズが0段に完全に入っているときだけ保証されます。'
          ],
          revWind: [
            'ステップ1：リューズが0段（押し込まれた状態）のとき、時計回りにゆっくり回すとゼンマイが巻かれます。ジャガー・ルクルトの公式説明書は、リューズが止まる位置で満巻きになりそれ以上巻かないよう案内し、精度のために毎日一度は巻くことを勧めています。',
            'ステップ2：満巻きで約42時間動きます。反時計回りでは巻けません。このアプリでは約30回転で満巻き（巻き止まり）になります。'
          ],
          revTime: [
            'ステップ1：リューズを1段に引き出します。Cal. 822/2 は秒針停止（ハッキング）機能のないムーブメントのため実際にはスモールセコンドは動き続けますが、このアプリでは時刻合わせの間は基準時刻を固定して針を止めた状態で表示します。',
            'ステップ2：リューズを時計回りに回すと分針と時針が一緒に進みます。ジャガー・ルクルトの公式説明書は、希望の時刻が表示されるまで針を時計回りに動かすよう案内しています。',
            'ステップ3：時刻を合わせたらリューズを0段まで押し込みます。その時刻を基準にスモールセコンドが再び3 Hzで動き出します。3 bar防水は0段で有効です。'
          ],
          revFlip: [
            'ステップ1：レベルソは1931年、ポロ競技中の破損から時計を守るために生まれた回転ケースです。ケース左側面を少し押して回転スライドを解除し、ケースを180°回すと裏面が表に出ます。',
            'ステップ2：裏面はポリッシュ仕上げのスチールケースバックで、ブランドロゴ・1000時間コントロール認証・リファレンス・3 barの刻印があり、中央の余白には個人の刻印も入れられます。もう一度180°回すとダイヤルが表に戻ります。'
          ],
          revBeat: [
            'ステップ1：Cal. 822/2 は21,600振動/時（3 Hz）で動きます。6時のスモールセコンドが1秒に6回（6分の1秒ごとに）刻み、6°/秒で進むのを確認してください。',
            'ステップ2：スモールセコンドは時・分針と同じ速度で動きます。満巻きで約42時間動くため、止まっているときは0段の手巻きで始動させます。'
          ],
          revLume: [
            'ステップ1：レベルソ トリビュート スモールセコンドはドレスダイヤルのモデルで、アップライド インデックスにもドーフィン針にも蓄光塗料はありません。夜光をオンにしても発光しません — 偽の発光を入れないのが正確な表現です。',
            'ステップ2：暗所ではサンレイ ブルーの文字盤の柔らかな反射とポリッシュ針の金属光沢だけが見えます。'
          ]
        }
      }
    };

    /* 리베르소 Q3978480 기능 카탈로그 — 0↔1단 푸시인 · 0단 수동 감기 · 1단 시각 · 케이스 뒤집기 · 3 Hz 스몰 세컨드 · 야광 없음 */
    const REV_FEATURES = {
      sat: [
        { id: 'revCrown0', key: 'Crown 0↔1', steps: [
          { crown: 1, dur: 1900 },
          { crown: 0, dur: 2000 }
        ] },
        { id: 'revWind', key: '0 · CW', steps: [
          { crown: 0, wind: 5, dur: 2400 },
          { crown: 0, wind: 5, dur: 2400 }
        ] },
        { id: 'revTime', key: '1 · CW', steps: [
          { crown: 1, timeBy: 0, dur: 1600 },
          { crown: 1, timeBy: 17, dur: 2300 },
          { crown: 0, timeBy: 0, dur: 1800 }
        ] }
      ],
      set: [
        { id: 'revFlip', key: 'Flip 180°', steps: [
          { flip: true, dur: 2400 },
          { flip: false, dur: 2000 }
        ] },
        { id: 'revBeat', key: '3 Hz', steps: [
          { beat: true, dur: 2400 },
          { beat: false, dur: 1500 }
        ] }
      ],
      measure: [
        { id: 'revLume', key: 'No lume', steps: [
          { lume: true, dur: 2200 },
          { lume: false, dur: 1500 }
        ] }
      ]
    };

    const REV = (function () {
      const CX = 530, CY = 690;                       /* 메인 시·분침 피벗 (캔버스 좌표) */
      const SX = 530.24, SY = 836.12;                /* 6시 스몰 세컨드 피벗 */
      const FULL_TURNS = 30;                          /* 약 30바퀴 = 완충(잠김) */
      const st = {
        crownPos: 0,      // 0 수동 와인딩(눌러 넣음) · 1 시각 조정(뽑음)
        windTurns: 0,
        windFull: false,
        timeAddMin: 0,
        hackBaseMs: null, // 1단에서 고정된 기준 시각(ms)
        hackFromMs: null,
        flipped: false,
        lume: false,
        sound: true,
        active: false
      };
      let els = {}, raf = 0, lastBeat = -1;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let audioCtx = null;

      function q(id) { return document.getElementById(id); }
      function L() { return REV_I18N[lang] || REV_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (REV_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || REV_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (REV_I18N.ko.caps[id] && REV_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) {
        let hit = null;
        Object.values(REV_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; });
        return hit;
      }
      function nowDate() { return new Date(st.hackBaseMs != null ? st.hackBaseMs : Date.now() + st.timeAddMin * 60000); }

      function cache() {
        els = {
          svg: document.querySelector('#revStage .rev-svg'),
          stage: q('revStage'),
          h: q('revHourHand'), m: q('revMinHand'), s: q('revSecHand'),
          adjTime: q('revAdjTime'), adjCrown: q('revAdjCrownV'), adjPower: q('revAdjPower'), adjFace: q('revAdjFace'),
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'), heroStatus: q('heroStatusText'),
          flipBtn: q('revFlipBtn')
        };
      }

      let hotTimer = 0;
      function setHot(which) {
        const hc = q('revHotCrown'), gc = q('revGlowCrown');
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
        for (const k in REV_FEATURES) { if (REV_FEATURES[k].some(x => x.id === id)) return k; }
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
        if (!adjustDemoAllowed('reverso')) { runAdjustHotspot('crown', long); return; }
        startFromHot(long ? 'revWind' : 'revTime');
      }
      function initHotspotBind() {
        const hc = q('revHotCrown');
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

      /* 시·분침(메인 피벗) + 6시 스몰 세컨드(3 Hz = 초당 6틱 × 1°) */
      function paint() {
        if (!els.svg) return;
        const d = nowDate();
        const ssRaw = d.getSeconds() + d.getMilliseconds() / 1000;
        const hh = d.getHours(), mm = d.getMinutes();
        const hAng = ((hh % 12) + mm / 60 + ssRaw / 3600) * 30;
        const mAng = mm * 6 + ssRaw * 0.1;
        const sAng = Math.floor(ssRaw * 6) * 1.0;      /* Cal. 822/2 21,600 vph = 3 Hz → 초당 6스텝 × 1° = 6°/초 */
        if (els.h) els.h.setAttribute('transform', `rotate(${hAng.toFixed(2)} ${CX} ${CY})`);
        if (els.m) els.m.setAttribute('transform', `rotate(${mAng.toFixed(2)} ${CX} ${CY})`);
        if (els.s) els.s.setAttribute('transform', `rotate(${sAng.toFixed(1)} ${SX} ${SY})`);
      }

      function fmtDelta(min) {
        const v = Math.round(min);
        return (v >= 0 ? '+' : '') + v;
      }
      function renderAdjust() {
        if (activeWatchId !== 'reverso') return;
        const d = nowDate();
        const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        if (els.digHM) els.digHM.textContent = hm;
        if (els.adjTime) els.adjTime.textContent = hm;
        if (els.modeBadge) els.modeBadge.textContent = st.crownPos === 1 ? T('modeBadgeSet') : (st.crownPos === 0 && !st.flipped ? T('modeAuto') : T('modeBadgeSet'));
        if (els.crownPill) els.crownPill.textContent = T('crown' + st.crownPos);
        const _delta = st.crownPos === 1 ? (st.hackBaseMs != null && st.hackFromMs != null ? Math.round((st.hackBaseMs - st.hackFromMs) / 60000) : Math.round(st.timeAddMin)) : 0;
        if (els.adjCrown) els.adjCrown.textContent = T('crownS' + st.crownPos) + (st.crownPos === 0 && st.windTurns ? ` · ${st.windTurns}${T('turnUnit')}` : '') + (st.crownPos === 1 && _delta ? ` · ${fmtDelta(_delta)}${T('timeUnit')}` : '');
        document.querySelectorAll('#revCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === st.crownPos));
        { const dcd = q('revCrownDesc'); if (dcd) dcd.textContent = T('crownDesc' + st.crownPos); }
        if (els.adjPower) els.adjPower.textContent = T('revAdjPowerV');
        if (els.adjFace) els.adjFace.textContent = T(st.flipped ? 'flipBack' : 'flipFront');
        if (els.heroStatus) els.heroStatus.textContent = T('heroStatus');
        if (els.flipBtn) els.flipBtn.textContent = T(st.flipped ? 'flipBtnToFront' : 'flipBtnToBack');
      }

      /* 3 Hz 스몰 세컨드 — 1/6초 비트마다 갱신 */
      function loop() {
        if (!st.active) return;
        const d = nowDate();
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

      /* ── 용두: 푸시인 2단(0 수동 감기 · 1 시각) ── */
      function setCrown(pos, silent) {
        const next = ((pos % 2) + 2) % 2;
        if (next !== st.crownPos) wbConfirmCancelPending();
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
        if (st.crownPos === 0) {
          if (dir > 0) {
            if (st.windTurns >= FULL_TURNS) { st.windFull = true; toast(T('windFull')); return false; }
            st.windTurns += 1;
            if (st.windTurns >= FULL_TURNS) { st.windFull = true; toast(T('windFull')); }
            clickFeedback(); flashHot('crown'); paint(); renderAdjust();
            return true;
          }
          toast(T('noWind'));
          return false;
        }
        /* 1단: 시계 방향으로 시각을 맞춘다 (공식 안내서) — 반시계는 뒤로 1분 */
        if (st.hackBaseMs != null) st.hackBaseMs += (dir > 0 ? 1 : -1) * 60000; else st.timeAddMin += dir > 0 ? 1 : -1;
        clickFeedback();
        flashHot('crown');
        paint(); renderAdjust();
        return true;
      }
      function flipToggle(force) {
        if (!st.active) return;
        const next = (force === undefined) ? !st.flipped : !!force;
        if (next === st.flipped) return;
        st.flipped = next;
        const se = els.stage || q('revStage');
        if (se) se.classList.toggle('flipped', st.flipped);
        clickFeedback();
        renderAdjust();
      }
      function resetOffsets() {
        st.timeAddMin = 0; st.crownPos = 0; st.hackBaseMs = null; st.hackFromMs = null; st.windTurns = 0; st.windFull = false; st.flipped = false;
        const se = els.stage || q('revStage');
        if (se) { se.classList.remove('flipped'); se.classList.remove('winding'); se.classList.remove('beat'); }
        clearTimeout(hotTimer); setHot(null);
        paint(); renderAdjust();
      }
      function setSound(v) { st.sound = !!v; renderAdjust(); }
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      /* 리베르소 트리뷰트는 야광이 없는 드레스 다이얼 — 야광 토글 시 '야광 없음' 안내 후 원상 복구 */
      function syncLume(on) {
        if (on) {
          setLumeVisual(false);
          toast(T('noLume'));
        } else {
          st.lume = false;
        }
      }
      function setLumeVisual(on) {
        st.lume = false;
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
        const list = REV_FEATURES[activeCat] || [];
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
        if (typeof stp.crown === 'number') setCrown(stp.crown, true);
        if (stp.timeBy) { if (st.hackBaseMs != null) st.hackBaseMs += stp.timeBy * 60000; else st.timeAddMin += stp.timeBy; }
        if (stp.wind) st.windTurns = Math.min(FULL_TURNS, st.windTurns + ((typeof stp.wind === 'number') ? stp.wind : 1));
        if (typeof stp.lume === 'boolean') syncLume(stp.lume);
        if (typeof stp.flip === 'boolean') flipToggle(stp.flip);
        const se = document.getElementById('revStage');
        if (se) {
          se.classList.toggle('winding', !!stp.wind);
          se.classList.toggle('beat', !!stp.beat);
        }
        let hot = null;
        if (typeof stp.crown === 'number' && stp.crown > 0) hot = 'crown';
        if (stp.wind) hot = 'crown';
        clearTimeout(hotTimer);
        setHot(hot);
        if (stp.crown !== undefined || stp.timeBy || stp.wind || stp.beat || typeof stp.lume === 'boolean' || typeof stp.flip === 'boolean') clickFeedback();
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
        st.windTurns = 0; st.windFull = false; st.timeAddMin = 0; st.crownPos = 0; st.hackBaseMs = null; st.hackFromMs = null; st.flipped = false;
        setLumeVisual(false);
        setHot(null);
        { const se = document.getElementById('revStage'); if (se) { se.classList.remove('flipped'); se.classList.remove('winding'); se.classList.remove('beat'); } }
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
        st.windTurns = 0; st.windFull = false; st.timeAddMin = 0; st.crownPos = 0; st.hackBaseMs = null; st.hackFromMs = null; st.flipped = false;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); setHot(null);
        { const se = document.getElementById('revStage'); if (se) { se.classList.remove('flipped'); se.classList.remove('winding'); se.classList.remove('beat'); } }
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
        tFeatN, tFeatX, setHot, flashHot, catOf, hotCrown, flipToggle,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v109: 리베르소 전용 직접 조작 버튼 라우터 */
    function revCall(fn, arg) {
      if (typeof REV !== 'undefined' && REV && typeof REV[fn] === 'function') REV[fn](arg);
    }

    /* v109: 리베르소 전역 I18N 키 (index.html 라벨·CARE·ADJUST·스펙·카테고리) */
    Object.assign(I18N.ko, {
      toastRev: '지금 착용 중인 예거 르쿨트르 리베르소 트리뷰트 스몰 세컨드 Q3978480입니다',
      msHintRev: '용두 0~1단',
      revCatTime: '용두·시각', revCatCase: '케이스·무브먼트', revCatLume: '야광 없음',
      ariaHotCrownRev: '용두 (3시): 짧게=0·1단 전환, 길게=용두 시계 방향 회전',
      revAdjTimeL: '시각', revAdjCrown: '용두', revAdjPowerL: '파워리저브', revAdjPowerV: '약 42시간',
      revAdjFaceL: '케이스', revAdjFaceFront: '앞면 · 다이얼', revAdjFaceBack: '뒷면 · 스틸 케이스백',
      revAdjWaterL: '방수 / 유리', revAdjWaterV: '3 bar · 사파이어',
      revAdjNote: '리베르소 트리뷰트 스몰 세컨드(Q3978480)는 날짜창과 야광이 없는 수동 와인딩 시계입니다. 용두는 스크루다운이 아닌 푸시인 2단입니다 — 0단에서 시계 방향으로 돌리면 태엽이 감기고(약 30바퀴에 완충, 42시간), 1단으로 뽑아 시계 방향으로 돌리면 시각을 맞춥니다(Cal. 822/2는 정지 초침 기능이 없지만 앱에서는 시각 조정 동안 기준 시각을 고정해 시연합니다). 조작 후에는 용두를 0단까지 꼭 밀어 넣으세요(3 bar). 케이스 왼쪽을 밀어 180° 뒤집으면 스틸 케이스백이 나옵니다 — [뒤집기] 버튼으로 앞·뒷면을 전환해 보세요.',
      revWarnTitle: '용두를 0단까지 꼭 밀어 넣으세요 (3 bar · 30m)',
      revWarnBody: '3 bar(약 30m) 방수는 용두가 0단에 완전히 눌러 들어간 상태에서만 보장되며, 설명서는 2년마다 방수 점검을 받으라고 권합니다. 물속이나 젖은 상태에서는 용두를 조작하지 마세요. 파글리아노 블루 카프스킨 스트랩은 물·땀·화장품·향수·알코올에 약하니 수영·샤워·사우나 때는 벗고, 젖으면 그늘에서 통풍 건조하며 직사광선과 열을 피하세요. 강한 자성(스마트폰·스피커 등)과 충격·급격한 온도 변화를 피하고, 정기 점검은 예거 르쿨트르 공식 서비스센터에서 받으세요.',
      revChk1T: '용두 0단 완전히 눌림 확인 (3 bar)', revChk1D: '입수·세척 전에 용두가 케이스에 완전히 눌려 0단인지 확인 — 방수는 이 상태에서만 유효',
      revChk2T: '방수 점검 (2년마다 · 공식 서비스센터)', revChk2D: '설명서 권장 — 용두 개스킷 노후를 막기 위해 2년마다 방수 점검, 케이스를 연 직후에도 점검',
      revChk3T: '가죽 스트랩 관리 (물·땀·향수)', revChk3D: '파글리아노 카프스킨 — 물·화장품·향수·알코올·기름진 재질 피하기, 땀·습기·직사광선 피하고 마른 천으로 닦아 그늘에서 건조',
      revChk4T: '오버홀 · 정기 서비스 (예거 르쿨트르 공식 서비스센터)', revChk4D: 'Cal. 822/2 수동 와인딩 무브먼트 분해 청소·급유·조정, 케이스 연마, 방수 점검 — 1000시간 컨트롤 인증',
      revSpecTitle: 'Reverso Tribute Small Seconds Q3978480 (Cal. 822/2) 스펙',
      revSpecMoveV: '예거 르쿨트르 Cal. 822/2 수동 와인딩 · 21,600 vph (3 Hz) · 108부품 · 19석 · 배럴 1 · 두께 2.94mm · 1000시간 컨트롤',
      revSpecPRV: '약 42시간',
      revSpecCaseV: '스테인리스 스틸 45.6 × 27.4mm (L×W, 러그 포함 길이) · 두께 8.51mm · 사파이어 크리스털 · 솔리드 스틸 케이스백(각인면) · 플립(회전) 케이스',
      revSpecWRV: '3 bar (약 30m) / 사파이어 크리스털',
      revSpecDialV: '선레이 브러시드 블루 다이얼 · 아플리케 트래피즈 인덱스(12시 더블) · 도핀 시·분침 · 6시 스몰 세컨드 · 레일로드 미닛 트랙 · 야광 없음',
      revSpecStrapL: '스트랩', revSpecStrapV: '파글리아노 컬렉션 블루 카프스킨(퀵 릴리스, 러그 20mm) · 스틸 더블 폴딩 버클(18mm)',
      revSpecFuncV: '시·분·6시 스몰 세컨드(3 Hz) · 수동 와인딩 · 날짜 없음 · 야광 없음 · 리베르소 플립 케이스',
      revCrownCCW: '용두 반시계', revCrownCW: '용두 시계', revReset: '현재 시각 복귀', revCrownCCWShort: '용두 반시계', revCrownCWShort: '용두 시계', revResetShort: '현재 시각 복귀', revFlipShort: '뒤집기', revAdjFlipAria: '케이스 뒤집기 (앞면 ↔ 뒷면)'
    });
    Object.assign(I18N.en, {
      toastRev: 'Jaeger-LeCoultre Reverso Tribute Small Seconds Q3978480 is the watch on your wrist now',
      msHintRev: 'Crown 0–1',
      revCatTime: 'Crown · Time', revCatCase: 'Case · Movement', revCatLume: 'No lume',
      ariaHotCrownRev: 'Crown (3 o’clock): short = toggle position 0/1, long = turn crown clockwise',
      revAdjTimeL: 'Time', revAdjCrown: 'Crown', revAdjPowerL: 'Power reserve', revAdjPowerV: 'About 42 h',
      revAdjFaceL: 'Case', revAdjFaceFront: 'Front · dial', revAdjFaceBack: 'Back · steel case back',
      revAdjWaterL: 'Water resistance / Glass', revAdjWaterV: '3 bar · sapphire',
      revAdjNote: 'The Reverso Tribute Small Seconds (Q3978480) is a manual-winding watch with no date window and no lume. The crown is push-pull with two positions (not screw-down): turn it clockwise at position 0 to wind (fully wound at about 30 turns, 42 hours) and pull it to position 1 to set the time by turning clockwise (Calibre 822/2 has no stop-seconds; the app holds the reference time while you set). Push the crown fully back to position 0 (3 bar). Push the left side of the case and turn it 180° to reveal the steel case back — use the Flip button to switch between front and back.',
      revWarnTitle: 'Always push the crown fully in to position 0 (3 bar · 30 m)',
      revWarnBody: '3 bar (about 30 m) water resistance is guaranteed only with the crown pushed fully home at position 0; the manual recommends having water resistance checked every two years. Never operate the crown while wet or underwater. The Fagliano blue calfskin strap is sensitive to water, sweat, cosmetics, perfume and alcohol — take the watch off for swimming, showers and saunas, dry a wet strap in the shade with air circulation and avoid direct sunlight and heat. Avoid strong magnetism (phones, speakers), shocks and sudden temperature changes, and have the watch serviced by an authorised Jaeger-LeCoultre service centre.',
      revChk1T: 'Crown fully pushed in at position 0 (3 bar)', revChk1D: 'Before entering water or cleaning, check the crown is pressed fully into the case at position 0 — water resistance holds only then',
      revChk2T: 'Water-resistance check (every 2 years · service centre)', revChk2D: 'Recommended by the manual — check water resistance every two years, and whenever the case is opened, to guard against gasket ageing',
      revChk3T: 'Leather strap care (water · sweat · perfume)', revChk3D: 'Fagliano calfskin — avoid water, cosmetics, perfume, alcohol and oily materials; avoid sweat, humidity and direct sunlight; wipe with a dry cloth and dry in the shade',
      revChk4T: 'Overhaul · regular service (Jaeger-LeCoultre service centre)', revChk4D: 'Calibre 822/2 manual-winding movement cleaning, lubrication and adjustment, case polishing and water-resistance check — 1000 Hours Control certified',
      revSpecTitle: 'Reverso Tribute Small Seconds Q3978480 (Cal. 822/2) specs',
      revSpecMoveV: 'Jaeger-LeCoultre Cal. 822/2 manual winding · 21,600 vph (3 Hz) · 108 components · 19 jewels · 1 barrel · 2.94 mm thick · 1000 Hours Control',
      revSpecPRV: 'About 42 hours',
      revSpecCaseV: 'Stainless steel 45.6 × 27.4 mm (L × W, lug to lug) · 8.51 mm thick · sapphire crystal · solid steel case back (engraving surface) · flip (swivel) case',
      revSpecWRV: '3 bar (about 30 m) / sapphire crystal',
      revSpecDialV: 'Sunray-brushed blue dial · applied trapezoid indices (double at 12) · Dauphine hour and minute hands · small seconds at 6 · railroad minute track · no lume',
      revSpecStrapL: 'Strap', revSpecStrapV: 'Fagliano Collection blue calfskin (quick release, 20 mm lugs) · steel double folding buckle (18 mm)',
      revSpecFuncV: 'Hours, minutes, small seconds at 6 (3 Hz) · manual winding · no date · no lume · Reverso flip case',
      revCrownCCW: 'Turn crown counter-clockwise', revCrownCW: 'Turn crown clockwise', revReset: 'Reset to the current time', revCrownCCWShort: 'Crown CCW', revCrownCWShort: 'Crown CW', revResetShort: 'Reset time', revFlipShort: 'Flip', revAdjFlipAria: 'Flip the case (front ↔ back)'
    });
    Object.assign(I18N.ja, {
      toastRev: '現在着用中のジャガー・ルクルト レベルソ トリビュート スモールセコンド Q3978480です',
      msHintRev: 'リューズ 0〜1段',
      revCatTime: 'リューズ・時刻', revCatCase: 'ケース・ムーブメント', revCatLume: '夜光なし',
      ariaHotCrownRev: 'リューズ（3時）：短押し＝0・1段の切替、長押し＝リューズを時計回りに回す',
      revAdjTimeL: '時刻', revAdjCrown: 'リューズ', revAdjPowerL: 'パワーリザーブ', revAdjPowerV: '約42時間',
      revAdjFaceL: 'ケース', revAdjFaceFront: '表面・ダイヤル', revAdjFaceBack: '裏面・スチールケースバック',
      revAdjWaterL: '防水・ガラス', revAdjWaterV: '3 bar・サファイア',
      revAdjNote: 'レベルソ トリビュート スモールセコンド（Q3978480）は日付窓も夜光もない手巻き時計です。リューズはねじ込みではなく押し引き式の2段です — 0段の時計回りでゼンマイを巻き（約30回転で満巻き・42時間）、1段に引き出して時計回りに回すと時刻を合わせます（Cal. 822/2 は秒針停止機能のないムーブメントですが、アプリでは時刻調整中は基準時刻を固定して表示します）。操作後はリューズを0段までしっかり押し込んでください（3 bar）。ケース左側を押して180°回すとスチールケースバックが現れます —［フリップ］ボタンで表・裏を切り替えてみてください。',
      revWarnTitle: 'リューズを0段までしっかり押し込んでください（3 bar・30m）',
      revWarnBody: '3 bar（約30m）防水はリューズが0段に完全に押し込まれているときだけ保証され、説明書は2年ごとの防水点検を勧めています。水中・濡れた状態でリューズを操作しないでください。ファリアーノ ブルー カーフスキンのストラップは水・汗・化粧品・香水・アルコールに弱いため、水泳・シャワー・サウナでは外し、濡れたら日陰で風通しよく乾かして直射日光と熱を避けてください。強い磁気（スマホ・スピーカーなど）・衝撃・急な温度変化を避け、定期点検はジャガー・ルクルト正規サービスセンターで受けてください。',
      revChk1T: 'リューズ0段 完全に押し込まれているか確認（3 bar）', revChk1D: '入水・洗浄の前にリューズがケースに完全に押し込まれ0段であることを確認 — 防水はその状態でのみ有効',
      revChk2T: '防水点検（2年ごと・正規サービスセンター）', revChk2D: '説明書の推奨 — パッキンの経年劣化を防ぐため2年ごと、ケースを開けた直後にも防水点検',
      revChk3T: 'レザーストラップのケア（水・汗・香水）', revChk3D: 'ファリアーノ カーフスキン — 水・化粧品・香水・アルコール・油分を避け、汗・湿気・直射日光を避けて乾いた布で拭き日陰で乾燥',
      revChk4T: 'オーバーホール・定期点検（ジャガー・ルクルト正規サービスセンター）', revChk4D: 'Cal. 822/2 手巻きムーブメントの分解洗浄・給油・調整、ケース研磨、防水点検 — 1000時間コントロール認証',
      revSpecTitle: 'レベルソ トリビュート スモールセコンド Q3978480（Cal. 822/2）仕様',
      revSpecMoveV: 'ジャガー・ルクルト Cal. 822/2 手巻き・21,600 vph（3 Hz）・108部品・19石・香箱1・厚さ2.94mm・1000時間コントロール',
      revSpecPRV: '約42時間',
      revSpecCaseV: 'ステンレススティール 45.6 × 27.4mm（L×W、ラグを含む長さ）・厚さ8.51mm・サファイアクリスタル・ソリッド スチール ケースバック（刻印面）・フリップ（回転）ケース',
      revSpecWRV: '3 bar（約30m）/ サファイアクリスタル',
      revSpecDialV: 'サンレイ ブラッシュ ブルー文字盤・アップライド 台形インデックス（12時ダブル）・ドーフィン時・分針・6時スモールセコンド・レイルロード ミニッツトラック・夜光なし',
      revSpecStrapL: 'ストラップ', revSpecStrapV: 'ファリアーノ コレクション ブルー カーフスキン（クイックリリース、ラグ幅20mm）・スチール ダブルフォールディングバックル（18mm）',
      revSpecFuncV: '時・分・6時スモールセコンド（3 Hz）・手巻き・日付なし・夜光なし・レベルソ フリップケース',
      revCrownCCW: 'リューズ反時計回り', revCrownCW: 'リューズ時計回り', revReset: '現在時刻に戻す', revCrownCCWShort: '反時計回り', revCrownCWShort: '時計回り', revResetShort: '時刻リセット', revFlipShort: 'フリップ', revAdjFlipAria: 'ケースをフリップ（表面 ↔ 裏面）'
    });
