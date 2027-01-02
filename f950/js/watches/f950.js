// Watch Box v72 — watches/f950.js: Citizen Attesa F950 (CC4000-59E · Cal. F950) 전용 로직·데이터
    const FEATN = {
      en: { 'GPS 위치+시간':'GPS Position + Time','초고속 시간 수신':'Rapid Time Sync','윤초(Leap Second) 수신':'Leap Second Sync','홈·로컬 교체':'Home / Local Swap','39도시 수동 변경':'39-City Manual Select','수동 시각·달력':'Manual Time & Calendar','서머타임 (DST)':'Daylight Saving (DST)','UTC 모드':'UTC Mode','스톱워치 (CHR)':'Stopwatch (CHR)','알람 확인·설정':'Alarm Check & Set','알람 소리 테스트':'Alarm Sound Test','배터리 잔량 확인':'Battery Level','빛 발전량 (LLI)':'Light Generation (LLI)','수신 결과 확인':'RX Result Check','기준 위치 점검·보정':'Home Position Check','전체 공장초기화 (All Reset)':'All Reset','자동 위성 수신':'Auto Satellite Sync','파워 세이브':'Power Save','충전 경고 (2초 운침)':'Charge Warning (2s tick)','롤오버 번호':'Rollover Number','야광':'Lume' },
      ja: { 'GPS 위치+시간':'GPS 位置＋時刻','초고속 시간 수신':'高速時刻受信','윤초(Leap Second) 수신':'うるう秒受信','홈·로컬 교체':'ホーム・ローカル入替','39도시 수동 변경':'39都市 手動選択','수동 시각·달력':'手動時刻・カレンダー','서머타임 (DST)':'サマータイム (DST)','UTC 모드':'UTC モード','스톱워치 (CHR)':'ストップウォッチ (CHR)','알람 확인·설정':'アラーム確認・設定','알람 소리 테스트':'アラーム音テスト','배터리 잔량 확인':'バッテリー残量','빛 발전량 (LLI)':'発電量 (LLI)','수신 결과 확인':'受信結果確認','기준 위치 점검·보정':'基準位置 点検・補正','전체 공장초기화 (All Reset)':'全工場初期化 (All Reset)','자동 위성 수신':'自動衛星受信','파워 세이브':'パワーセーブ','충전 경고 (2초 운침)':'充電警告 (2秒運針)','롤오버 번호':'ロールオーバー番号', '야광':'夜光' }
    };

    const FEATX = {"en": {"GPS 위치+시간": ["B 2s", "Auto-receive current location time zone + time (30 s – 2 min)"], "초고속 시간 수신": ["A 2s", "Quickly sync time only in 3–30 seconds"], "윤초(Leap Second) 수신": ["A 7s", "Forced satellite receive incl. leap-second data (36 s – 13 min)"], "홈·로컬 교체": ["A+B ×1", "Instant swap between main watch and 6 o’clock dual time"], "39도시 수동 변경": ["Crown 2", "Select time zone by rotating crown at 2 in TME/LLI (second hand = city code)"], "수동 시각·달력": ["SET+Crown 2", "Press A to choose hour·min → date → year·month → weekday, then set with crown"], "서머타임 (DST)": ["Crown2 + A", "9 o’clock hand ON 210.5° / OFF 147° · hour hand ±1 h"], "UTC 모드": ["Crown 1 → UTC", "The 6 o’clock dual time always shows UTC"], "스톱워치 (CHR)": ["CHR+B/A", "B start·stop · A reset · 9 o’clock 1/20 s (while stopped) · 6 o’clock 24-hour dial"], "알람 확인·설정": ["ALM+A / Crown 2", "A shows ON 234° / OFF 216° · set time with crown at 2"], "알람 소리 테스트": ["ALM+B 2s", "Monitor function to preview the actual alarm sound"], "배터리 잔량 확인": ["TME+B ×1", "9 o’clock hand Lv.4 10.5°–Lv.0 108.5° · second hand = home city ({HC} {HS} s)"], "빛 발전량 (LLI)": ["LLI+B ×1", "Second hand shows light generation from 12 to 6 o’clock (Lv.0–6, 30° steps)"], "수신 결과 확인": ["TME+A ×1", "Second hand shows last RX result OK (17.6°) / NO (342.1°)"], "기준 위치 점검·보정": ["CHR+Crown2+A", "Check alignment: all hands at 12 (0) and function hand at 0.0"], "전체 공장초기화 (All Reset)": ["CHR+Crown2+AB 4s", "Reset all settings and enter home-position correction mode"], "자동 위성 수신": ["Auto", "No reception for 6+ days and 20 s of sunlight → receives time automatically"], "파워 세이브": ["Auto", "Stops hour·minute·second hands after long darkness (keeps internal time)"], "충전 경고 (2초 운침)": ["Auto", "When battery is low, the second hand ticks once every 2 seconds"], "롤오버 번호": ["SET+B 7s", "Check GPS week-number rollover generation · 2026 is gen 1"], "야광": ["Lume", "Indices, hour · minute · second hands and subdial hands glow"]}, "ja": {"GPS 위치+시간": ["B 2秒", "現在地のタイムゾーン＋時刻を自動受信 (30秒〜2分)"], "초고속 시간 수신": ["A 2秒", "3〜30秒で時刻だけを高速同期"], "윤초(Leap Second) 수신": ["A 7秒", "うるう秒データを含む強制衛星受信 (36秒〜13分)"], "홈·로컬 교체": ["A+B 1回", "メイン時計と6時デュアルタイムを即時入替"], "39도시 수동 변경": ["リューズ2段", "TME/LLIでリューズ2段回転でタイムゾーン選択 (秒針＝都市コード)"], "수동 시각·달력": ["SET+リューズ2段", "Aで時・分→日付→年・月→曜日を選び、リューズで調整"], "서머타임 (DST)": ["リューズ2段+A", "9時針 ON 210.5° / OFF 147°・時針 ±1時間"], "UTC 모드": ["リューズ1段 → UTC", "6時デュアルタイムは常にUTCを表示"], "스톱워치 (CHR)": ["CHR+B/A", "B スタート・ストップ／A リセット／9時 1/20秒(停止中)・6時 24時間計"], "알람 확인·설정": ["ALM+A / リューズ2段", "Aで ON 234° / OFF 216° 表示・リューズ2段で時刻設定"], "알람 소리 테스트": ["ALM+B 2秒", "モニター機能で実際のアラーム音をプレビュー"], "배터리 잔량 확인": ["TME+B 1回", "9時針 Lv.4 10.5°〜Lv.0 108.5°・秒針＝ホーム都市 ({HC} {HS}秒)"], "빛 발전량 (LLI)": ["LLI+B 1回", "秒針が12時〜6時 (Lv.0〜6、30°間隔) で発電量を表示"], "수신 결과 확인": ["TME+A 1回", "秒針が直前の受信結果 OK(17.6°)/NO(342.1°) を表示"], "기준 위치 점검·보정": ["CHR+リューズ2段+A", "全針12時(0時)・機能針0.0の整列を検証"], "전체 공장초기화 (All Reset)": ["CHR+リューズ2段+AB 4秒", "全設定を初期化し基準位置補正モードへ"], "자동 위성 수신": ["自動", "6日以上未受信＋日光20秒 → 自動で時刻受信"], "파워 세이브": ["自動", "長時間暗いと時・分・秒針が自動停止 (内部時刻は保持)"], "충전 경고 (2초 운침)": ["自動", "電池切れ寸前で秒針が2秒ごとに1目盛り"], "롤오버 번호": ["SET+B 7秒", "GPS週番号の世代確認・2026年は第1世代"], "야광": ["夜光", "インデックス12個・時分秒針・サブダイヤル針が発光します"]}};

    /* ══ v26: 시연 단계 캡션 60개 KO/EN/JA · 단계 상태 · 모드 · 도시명 번역 ══ */
    const CAPS = {"en": {"gps": ["Step 1: In TME (or UTC) mode with the crown at 0, press and hold B (2 o’clock) for 2 seconds or more. The second hand moves to RX-GPS (1–2 o’clock, 46.5° = 7.75 s). Release to start reception.", "Step 2: Receives location (latitude/longitude) and time from 4 or more GPS satellites for 30 seconds to 2 minutes. The second hand stays at RX-GPS during reception.", "Step 3: When reception finishes, the second hand points to the newly set time zone (e.g. {HC} = {HS} s, {HA}°), then returns to showing seconds."], "rxtime": ["Step 1: In TME (or UTC) with the crown at 0, press and hold A (4 o’clock) for 2 seconds or more. The second hand moves to RX-TME (10–11 o’clock, 312° = −48°, 52 s).", "Step 2: In about 3–30 seconds it receives time and date; the second hand points to the result OK (17.6°, just right of 12), then returns to showing seconds."], "leap": ["Step 1: In TME (or UTC) with the crown at 0, hold A (4 o’clock) for 7 seconds or more. The second hand points to RX-TME (312°) and makes one more full turn.", "Step 2: When the second hand completes a turn and points to RX-TME (312°) again, release. Leap-second reception begins (about 36 s – 13 min).", "Step 3: When reception finishes, the second hand points to the result OK (17.6°), then returns to showing seconds."], "swap": ["Step 1: In TME (or LLI) with the crown at 0, briefly press A and B together once. A confirmation tone sounds and the time switches.", "Step 2: The main hour/minute hands and the 6 o’clock dual time cross-rotate to swap home and local time. The date and weekday also change to the new home time."], "world": ["Step 1: In TME (or LLI) mode, pull the crown to position 2. The second hand points to the current home city code ({HC}, {HS} s = {HA}°) and the 9 o’clock hand shows the DST setting.", "Step 2: Turn the crown to the desired city code (e.g. LON = 0 s, PAR = 2 s, NYC = 50 s). Press B to switch to local time-zone setting.", "Step 3: Push the crown back to position 0. The selected city’s time is applied and the second hand returns to showing seconds."], "setmode": ["Step 1: Pull the crown to position 1; the second hand stops at 30 seconds. Turn the crown to align the 3 o’clock mode hand with SET.", "Step 2: Pull the crown to position 2; the second hand stops.", "Step 3: Press and hold A (4 o’clock) for 2 seconds or more; the minute hand moves slightly and time/calendar adjustment mode begins.", "Step 4: Each press of A cycles the target: hour·minute → date → year·month → weekday. Turn the crown to adjust (year·month is shown by the second hand) and push the crown in to 0 on the time signal.", "Step 5: Pull the crown out to position 1, turn the 3 o’clock mode hand to TME, then push the crown to position 0; the second hand resumes showing seconds and you are done."], "dst": ["Step 1: In TME (or LLI) mode, pull the crown to position 2. The 9 o’clock function hand shows the home DST setting: ON = 210.5° (about 7 o’clock), OFF = 147° (about 5 o’clock).", "Step 2: Each press of A (4 o’clock) toggles DST ON/OFF. When ON, home time advances by 1 hour.", "Step 3: Press B (2 o’clock) to switch the target to local time (the minute hand moves slightly); use A to toggle local DST separately.", "Step 4: Push the crown back to position 0 to return to the time with the DST setting applied."], "utc": ["Step 1: Pull the crown to position 1; the second hand stops at 30 seconds. Turn the crown to align the 3 o’clock mode hand with UTC.", "Step 2: Push the crown to position 0; the 6 o’clock dual time always shows UTC in 24-hour format. Home time, date and weekday stay unchanged."], "chrono": ["Step 1: Pull the crown to position 1; the second hand stops at 30 seconds. Turn the crown to align the 3 o’clock mode hand with CHR.", "Step 2: Push the crown to position 0; the chronograph hands point to 0.00 s. (Pulling the crown stops and resets the measurement.)", "Step 3: Press B (2 o’clock) to start/stop! The main second hand shows chrono seconds and the 6 o’clock dual time shows chrono minutes·hours.", "Step 4: Press B again to stop. Only while stopped does the 9 o’clock function hand show 1/20 seconds (e.g. 0.35 s = 126°).", "Step 5: After stopping, press A (4 o’clock) to reset all chrono hands to 0.00."], "alarm": ["Step 1: Pull the crown to position 1; the second hand stops at 30 seconds. Turn the crown to align the 3 o’clock mode hand with ALM.", "Step 2: Push the crown to position 0; the 6 o’clock dial shows the current alarm time (07:00) in 24-hour format.", "Step 3: Press A (4 o’clock); the second hand points to the current alarm setting: ON = 234° (39 s), OFF = 216° (36 s). After 10 seconds it returns to showing seconds automatically.", "Step 4: Pull the crown to position 2 and press A to toggle ALM ON/OFF. Turn the crown to set the alarm time, push the crown in one click to position 1 to return the mode to TME, then push it to position 0."], "almtest": ["Step 1: Pull the crown to position 1 to align the 3 o’clock mode hand with ALM, then push the crown to position 0.", "Step 2: Press and hold B (2 o’clock) for 2 seconds or more; the alarm monitor sounds so you can preview the chime.", "Step 3: Pull the crown to position 1, turn the 3 o’clock mode hand to TME, then push the crown to position 0 to return to the current time display."], "battery": ["Step 1: In TME (or UTC) with the crown at 0, briefly press B (2 o’clock) once. The 9 o’clock function hand points to charge Lv.4 (10.5°, full) and the second hand to the home city code ({HC} = {HS} s, {HA}°).", "Step 2: The levels are Lv.4 = 10.5° · Lv.3 = 35.5° · Lv.2 = 60° · Lv.1 = 84° · Lv.0 = 108.5°. Press B again or wait 10 seconds to return to showing seconds automatically."], "lli": ["Step 1: Pull the crown to position 1; the second hand stops at 30 seconds. Turn the crown to align the 3 o’clock mode hand with LLI.", "Step 2: Push the crown to position 0; the 9 o’clock function hand points to the current charge level (power-reserve level).", "Step 3: Press B (2 o’clock); the second hand points to the light-generation level, from Lv.0 = 0° (12 o’clock) to Lv.6 = 180° (6 o’clock) in 30° steps, e.g. Lv.5 = 150° (5 o’clock). Returns automatically after 30 seconds."], "rxres": ["Step 1: In TME (or UTC) mode with the crown at 0, press A (4 o’clock) once; the second hand points to the last reception result. OK = 17.6° (just right of 12), NO = 342.1° (just left of 12).", "Step 2: The result is kept for the last 6 days, after which it shows NO. Press A again or wait 10 seconds to return to showing seconds automatically."], "refpos": ["Step 1: In CHR mode, pull the crown to position 2; the second hand, function hand and dual time move to the 0 position and stop. Then hold A (4 o’clock); all hands and the date move to the current home position.", "Step 2: If the home position is correct, push the crown in one click to position 1, turn the 3 o’clock mode hand to TME, then push the crown to position 0 to return. If not, use A to select the target (function hand·date → dual time → hour·minute → second), correct it with the crown, then return the same way (position 1 → TME → position 0)."], "allreset": ["Step 1: In CHR mode with the crown at position 2, press and hold A and B together for 4 seconds or more, then release.", "Step 2: On release, the alarm sounds and everything moves to the home position and resets — calendar: leap year January (second hand 5 s = 30°), world time: LON, reception result: NO, DST: OFF, alarm: OFF·0:00.", "Step 3: After the reset the watch enters home-position correction mode. Use A to choose the target, correct the home position with the crown, then set the world time again."], "autorx": ["Step 1 (auto): When all of these match, it receives by itself without any touch — ① no satellite signal for 6 days or more ② strong direct sunlight on the dial for 20 seconds or more ③ crown at 0 and mode TME (or UTC) ④ home time 06:00–18:00 ⑤ the second hand is not in 2-second tick.", "Step 2 (auto): The second hand moves to RX-TME (312°) and receives the time automatically. It stays there during reception.", "Step 3 (auto): When reception ends, the second hand briefly points to OK (17.6°), then returns to showing seconds. To turn off auto reception, set a mode other than TME·UTC."], "powersave": ["Step 1 (auto): If the dial stays dark for a long time, the hour, minute and second hands stop automatically. The internal circuit keeps running so the time and calendar stay accurate, and the alarm does not sound in this state.", "Step 2: Even with the hands stopped, time keeps passing. Power save does not operate while the crown is pulled to position 1 or 2.", "Step 3: When light starts generating power or a button is pressed, power save is released and the hands immediately return to the current time."], "chgwarn": ["Step 1 (auto): When the battery is nearly empty, the second hand moves one step every 2 seconds (2-second tick). The time and date remain accurate.", "Step 2: In this state satellite reception and position acquisition are unavailable; only charge check, world-time setting, manual time setting and all reset work. Charge right away in direct sunlight.", "Step 3: After 5 days without charging it stops completely. If more than 30 days pass after stopping, over-discharge protection prevents charging, so keep it in a place with light."], "rollover": ["Step 1: Pull the crown to position 1 to align the 3 o’clock mode hand with SET, then pull the crown to position 2; the second hand stops.", "Step 2: Holding B (2 o’clock) for 2 seconds or more shows the leap-year setting with the second·minute hands; holding for 7 seconds or more makes the second hand point to the current rollover number (0–5). In 2026 it is generation 1 (2019-07-04 – 2038-11-21).", "Step 3: The rollover number is normally updated automatically, so you do not need to check it in daily use. Push the crown in one click to position 1, turn the 3 o’clock mode hand to TME, then push the crown to position 0 to finish."], "lume": ["Step 1: Turn on lume — the dial dims and the 12 indices, the luminous inserts of the hour, minute and second hands and the luminous parts of the 9, 6 and 3 o’clock subdial hands glow green.", "Step 2: Turn off lume to return to the normal dial. Charge it in bright light and it glows in the dark, fading gradually over time."]}, "ja": {"gps": ["ステップ1：TME（またはUTC）モード・リューズ0段でBボタン（2時）を2秒以上長押しすると、秒針がRX-GPS（1〜2時、46.5°＝7.75秒）へ移動します。離すと受信が始まります。", "ステップ2：GPS衛星4機以上から位置（緯度・経度）と時刻を30秒〜2分間受信します。受信中は秒針がRX-GPSに留まります。", "ステップ3：受信が終わると秒針が新しく設定されたタイムゾーン（例：{HC}＝{HS}秒、{HA}°）を指し、その後、秒表示に戻ります。"], "rxtime": ["ステップ1：TME（またはUTC）・リューズ0段でAボタン（4時）を2秒以上長押しすると、秒針がRX-TME（10〜11時、312°＝−48°、52秒）へ移動します。", "ステップ2：約3〜30秒で時刻・カレンダーを受信し、秒針が結果OK（17.6°＝12時のすぐ右）を指してから秒表示に戻ります。"], "leap": ["ステップ1：TME（またはUTC）・リューズ0段でAボタン（4時）を7秒以上長押しします。秒針がRX-TME（312°）を指した後、もう一周回転します。", "ステップ2：秒針が一周して再びRX-TME（312°）を指したら離します。うるう秒の受信が始まります（約36秒〜13分）。", "ステップ3：受信が終わると秒針が結果OK（17.6°）を指してから秒表示に戻ります。"], "swap": ["ステップ1：TME（またはLLI）・リューズ0段でA・Bボタンを同時に1回短く押します。確認音とともに時刻が切り替わります。", "ステップ2：メインの時・分針と6時のデュアルタイムが交差回転し、ホーム・ローカルの時刻が入れ替わります。日付・曜日も新しいホームタイム基準に変わります。"], "world": ["ステップ1：TME（またはLLI）モードでリューズを2段まで引くと、秒針が現在のホーム都市コード（{HC}、{HS}秒＝{HA}°）を指し、9時針はサマータイム設定を示します。", "ステップ2：リューズを回して目的の都市コードに合わせます（例：LON＝0秒、PAR＝2秒、NYC＝50秒）。Bボタンを押すとローカルタイムゾーン設定に切り替わります。", "ステップ3：リューズを0段に押し戻すと、選んだ都市の時刻が適用され、秒針が秒表示に戻ります。"], "setmode": ["ステップ1：リューズを1段引くと秒針が30秒で止まります。リューズを回して3時のモード針をSETに合わせます。", "ステップ2：リューズを2段まで引くと秒針が止まります。", "ステップ3：Aボタン（4時）を2秒以上押し続けると分針がわずかに動き、時刻・カレンダー補正モードになります。", "ステップ4：Aボタンを押すたびに対象が時・分 → 日付 → 年・月 → 曜日 の順に変わります。リューズで合わせ（年・月は秒針で表示）、時報に合わせてリューズを0段に戻します。", "ステップ5：リューズを1段に引いて3時のモード針をTMEに合わせ、リューズを0段に戻すと秒針が秒表示に戻り、完了です。"], "dst": ["ステップ1：TME（またはLLI）モードでリューズを2段引くと、9時の機能針がホームタイムのサマータイム（DST）設定を示します。ON＝210.5°（約7時）、OFF＝147°（約5時）。", "ステップ2：Aボタン（4時）を押すたびにDST ON/OFFが切り替わります。ONならホームタイムの時刻が＋1時間になります。", "ステップ3：Bボタン（2時）を押すと対象がローカルタイムに変わり（分針がわずかに動く）、AボタンでローカルのDSTを個別に切り替えます。", "ステップ4：リューズを0段に戻すと、サマータイム設定が反映された時刻に戻ります。"], "utc": ["ステップ1：リューズを1段引くと秒針が30秒で止まります。リューズを回して3時のモード針をUTCに合わせます。", "ステップ2：リューズを0段に戻すと、6時のデュアルタイムは常にUTC時刻を24時間表示します。ホームタイム・日付・曜日はそのままです。"], "chrono": ["ステップ1：リューズを1段引くと秒針が30秒で止まります。リューズを回して3時のモード針をCHRに合わせます。", "ステップ2：リューズを0段に戻すと、クロノグラフ針が0.00秒を指します。（リューズを引くと計測は停止・リセットされます。）", "ステップ3：Bボタン（2時）でスタート／ストップ！メイン秒針はクロノ秒、6時のデュアルタイムはクロノ分・時を表示します。", "ステップ4：Bボタンをもう一度押すと停止します。停止中のみ9時の機能針が1/20秒を表示します（例：0.35秒＝126°）。", "ステップ5：停止後にAボタン（4時）を押すと、すべてのクロノ針が0.00にリセットされます。"], "alarm": ["ステップ1：リューズを1段引くと秒針が30秒で止まります。リューズを回して3時のモード針をALMに合わせます。", "ステップ2：リューズを0段に戻すと、6時ダイヤルが現在のアラーム時刻（07:00）を24時間形式で示します。", "ステップ3：Aボタン（4時）を押すと、秒針が現在のアラーム設定を指します。ON＝234°（39秒）、OFF＝216°（36秒）。10秒後に自動で秒表示に戻ります。", "ステップ4：リューズを2段引いてAボタンを押すとALM ON/OFFが切り替わります。リューズを回してアラーム時刻を合わせ、リューズを1段まで押し戻して3時のモード針をTMEに合わせ、さらにリューズを0段に戻します。"], "almtest": ["ステップ1：リューズを1段引いて3時のモード針をALMに合わせ、リューズを0段に戻します。", "ステップ2：Bボタン（2時）を2秒以上長押しするとアラームモニター音が鳴り、ベルの音を事前に聞けます。", "ステップ3：リューズを1段引いて3時のモード針をTMEに合わせ、リューズを0段に戻すと現在時刻の表示に戻ります。"], "battery": ["ステップ1：TME（またはUTC）・リューズ0段でBボタン（2時）を短く1回押すと、9時の機能針が残量Lv.4（10.5°、満充電）を、秒針がホーム都市コード（{HC}＝{HS}秒、{HA}°）を指します。", "ステップ2：残量目盛りはLv.4＝10.5°・Lv.3＝35.5°・Lv.2＝60°・Lv.1＝84°・Lv.0＝108.5°です。Bをもう一度押すか10秒後に自動で秒表示に戻ります。"], "lli": ["ステップ1：リューズを1段引くと秒針が30秒で止まります。リューズを回して3時のモード針をLLIに合わせます。", "ステップ2：リューズを0段に戻すと、9時の機能針が現在の充電残量（パワーリザーブレベル）を指します。", "ステップ3：Bボタン（2時）を押すと、秒針が発電量レベルを指します。Lv.0＝0°（12時）からLv.6＝180°（6時）まで30°間隔、例：Lv.5＝150°（5時方向）。30秒後に自動復帰。"], "rxres": ["ステップ1：TME（またはUTC）モード・リューズ0段でAボタン（4時）を1回押すと、秒針が直前の受信結果を指します。OK＝17.6°（12時のすぐ右）、NO＝342.1°（12時のすぐ左）。", "ステップ2：結果は直近6日間保持され、その後はNOを指します。Aをもう一度押すか10秒後に自動で秒表示に戻ります。"], "refpos": ["ステップ1：CHRモードでリューズを2段引くと、秒針・機能針・デュアルタイムが0位置へ移動して止まります。続いてAボタン（4時）を長押しすると、すべての針と日付が現在の基準位置へ移動します。", "ステップ2：基準位置が合っていれば、リューズを1段まで押し戻して3時のモード針をTMEに合わせ、リューズを0段に戻して復帰します。ずれていればAボタンで対象（機能針・日付 → デュアルタイム → 時・分針 → 秒針）を選んでリューズで補正し、同じ順序（1段 → TME → 0段）で戻ります。"], "allreset": ["ステップ1：CHRモードでリューズを2段引いた状態で、A・Bボタンを同時に4秒以上押してから離します。", "ステップ2：離すとアラーム音とともに基準位置へ移動し初期化されます — カレンダー：閏年1月（秒針5秒＝30°）、世界時：LON、受信結果：NO、DST：OFF、アラーム：OFF・0:00。", "ステップ3：初期化後は基準位置補正モードになります。Aボタンで対象を選び、リューズで基準位置を補正してから、続けて世界時（ワールドタイム）を再設定します。"], "autorx": ["ステップ1（自動）：次の条件がすべて揃うと、手を触れなくても自動で受信します — ①6日以上衛星信号を受けていない ②ダイヤルに強い直射日光が20秒以上当たっている ③リューズ0段・モードTME（またはUTC）④ホームタイムが06:00〜18:00 ⑤秒針が2秒運針でない。", "ステップ2（自動）：秒針がRX-TME（312°）へ移動し、時刻を自動受信します。受信中は秒針がその位置に留まります。", "ステップ3（自動）：受信が終わると秒針がOK（17.6°）をしばらく指してから秒表示に戻ります。自動受信を止めたいときは、モードをTME・UTC以外にします。"], "powersave": ["ステップ1（自動）：ダイヤルに長く光が当たらないと、時・分・秒針が自動で止まります。内部回路は動き続けるため時刻・カレンダーは正確に保たれ、この状態ではアラームも鳴りません。", "ステップ2：針が止まっていても時刻は進み続けています。リューズを1・2段に引くとパワーセーブは働きません。", "ステップ3：光を受けて発電が始まるかボタンを押すと、パワーセーブが解除され、針は現在時刻へすぐに戻ります。"], "chgwarn": ["ステップ1（自動）：電池がほぼ空になると、秒針が2秒ごとに1目盛りずつ動きます（2秒運針）。時刻・日付の表示は正確なままです。", "ステップ2：この状態では衛星受信・位置取得などは使えず、発電量確認・世界時設定・手動時刻合わせ・オールリセットだけが可能です。直射日光ですぐに充電してください。", "ステップ3：充電せずに5日経つと完全に止まります。止まってから30日を超えると過放電防止で充電できなくなるため、光の当たる場所に置いてください。"], "rollover": ["ステップ1：リューズを1段引いて3時のモード針をSETに合わせた後、リューズを2段まで引くと秒針が止まります。", "ステップ2：Bボタン（2時）を2秒以上押すと秒針・分針が閏年設定を、続けて7秒以上押すと秒針が現在のロールオーバー番号（0〜5）を指します。2026年現在は第1世代（2019-07-04〜2038-11-21）です。", "ステップ3：ロールオーバー番号は通常自動で更新されるため、普段見る必要はありません。リューズを1段まで押し戻して3時のモード針をTMEに合わせ、リューズを0段に戻して終わりです。"], "lume": ["ステップ1：夜光をオンにすると文字盤が暗くなり、インデックス12個、時・分・秒針の夜光部、9時・6時・3時のサブダイヤル針の発光部が緑色に光ります。", "ステップ2：夜光をオフにすると元の文字盤に戻ります。明るい光に当てておくと暗所で光り、時間とともに徐々に暗くなります。"]}};
    const STEP_ST = {"gps": ["holdB", "receiving", "done"], "rxtime": ["holdA", "done"], "leap": ["holdA7", "receiving", "done"], "swap": ["pressAB", "swapping"], "world": ["crown2", "selectCity", "crownPush"], "setmode": ["crown1", "crown2", "holdA", "selectTarget", "done"], "dst": ["crown2", "dstToggle", "pressB", "crownPush"], "utc": ["crown1", "crownPush"], "chrono": ["crown1", "crownPush", "pressB", "stopped", "reset"], "alarm": ["crown1", "crownPush", "pressA", "almToggle"], "almtest": ["crown1", "holdB", "done"], "battery": ["pressB", "levelCheck"], "lli": ["crown1", "crownPush", "pressB"], "rxres": ["pressA", "done"], "refpos": ["crown2", "crownPush"], "allreset": ["holdAB", "done", "homePos"], "autorx": ["auto", "receiving", "done"], "powersave": ["auto", "sleeping", "waking"], "chgwarn": ["lowBattery", "tick", "needCharge"], "rollover": ["crown1", "pressB", "done"], "lume": ["lumeOn", "lumeOff"]};
    const ST_I18N = {"ko": {"holdB": "B 2초 길게 누르기", "holdA": "A 2초 길게 누르기", "holdA7": "A 7초 길게 누르기", "receiving": "위성 신호 수신 중", "done": "완료", "pressAB": "A+B 동시에 짧게", "swapping": "홈·로컬 교체 중", "crown2": "용두 2단 뽑기", "selectCity": "도시 선택 중", "crownPush": "용두 0단으로 넣기", "crown1": "용두 1단 뽑기", "selectTarget": "보정 대상 선택", "dstToggle": "DST 전환", "pressB": "B 버튼 누르기", "pressA": "A 버튼 누르기", "stopped": "계측 정지", "reset": "크로노 리셋", "almToggle": "알람 ON/OFF", "levelCheck": "잔량 확인 중", "holdAB": "A+B 4초 길게 누르기", "homePos": "기준 위치 보정", "auto": "자동 동작", "sleeping": "파워 세이브 동작", "waking": "시각 표시 복귀", "lowBattery": "충전 경고", "tick": "2초 운침 중", "needCharge": "충전 필요", "lumeOn": "야광 켜기", "lumeOff": "야광 끄기"}, "en": {"holdB": "Hold B for 2 s", "holdA": "Hold A for 2 s", "holdA7": "Hold A for 7 s", "receiving": "Receiving satellite signal", "done": "Complete", "pressAB": "Press A+B together", "swapping": "Swapping home/local", "crown2": "Pull crown to 2", "selectCity": "Selecting city", "crownPush": "Push crown in", "crown1": "Pull crown to 1", "selectTarget": "Selecting target", "dstToggle": "Toggling DST", "pressB": "Press B", "pressA": "Press A", "stopped": "Measurement stopped", "reset": "Chrono reset", "almToggle": "Alarm ON/OFF", "levelCheck": "Checking battery level", "holdAB": "Hold A+B for 4 s", "homePos": "Home-position adjustment", "auto": "Automatic", "sleeping": "Power save active", "waking": "Returning to time", "lowBattery": "Charge warning", "tick": "2-second tick", "needCharge": "Charging needed", "lumeOn": "Lume on", "lumeOff": "Lume off"}, "ja": {"holdB": "Bを2秒長押し", "holdA": "Aを2秒長押し", "holdA7": "Aを7秒長押し", "receiving": "衛星信号を受信中", "done": "完了", "pressAB": "A+Bを同時に短押し", "swapping": "ホーム・ローカル入替中", "crown2": "リューズを2段引き", "selectCity": "都市を選択中", "crownPush": "リューズを0段に戻す", "crown1": "リューズを1段引き", "selectTarget": "補正対象を選択", "dstToggle": "DST切替", "pressB": "Bを押す", "pressA": "Aを押す", "stopped": "計測停止", "reset": "クロノリセット", "almToggle": "アラーム ON/OFF", "levelCheck": "残量確認中", "holdAB": "A+Bを4秒長押し", "homePos": "基準位置補正", "auto": "自動動作", "sleeping": "パワーセーブ作動", "waking": "時刻表示へ復帰", "lowBattery": "充電警告", "tick": "2秒運針中", "needCharge": "充電必要", "lumeOn": "夜光オン", "lumeOff": "夜光オフ"}};
    const MODE_I18N = {"en": {"7초 유지": "Hold 7 s", "SET 준비": "SET Ready", "SET 2단": "SET 2nd", "SET 보정": "SET Adjust", "SET 대상 선택": "SET Select", "DST 확인": "DST Check", "DST 전환": "DST Toggle", "DST 로컬": "DST Local", "UTC 준비": "UTC Ready", "CHR 준비": "CHR Ready", "CHR 계측": "CHR Running", "CHR 정지": "CHR Stopped", "CHR 리셋": "CHR Reset", "ALM 준비": "ALM Ready", "ALM 확인": "ALM Check", "ALM 상태": "ALM Status", "ALM 설정": "ALM Set", "LLI 준비": "LLI Ready", "TME · 복귀": "TME · Return", "RESET 완료": "RESET Done", "REF POS 보정": "REF POS Adjust", "AUTO RX 대기": "AUTO RX Standby", "TME 복귀": "TME Return", "2초 운침": "2 s Tick", "충전 필요": "Charge Needed", "롤오버 확인": "Rollover Check"}, "ja": {"7초 유지": "7秒長押し", "SET 준비": "SET 準備", "SET 2단": "SET 2段", "SET 보정": "SET 補正", "SET 대상 선택": "SET 対象選択", "DST 확인": "DST 確認", "DST 전환": "DST 切替", "DST 로컬": "DST ローカル", "UTC 준비": "UTC 準備", "CHR 준비": "CHR 準備", "CHR 계측": "CHR 計測", "CHR 정지": "CHR 停止", "CHR 리셋": "CHR リセット", "ALM 준비": "ALM 準備", "ALM 확인": "ALM 確認", "ALM 상태": "ALM 状態", "ALM 설정": "ALM 設定", "LLI 준비": "LLI 準備", "TME · 복귀": "TME · 復帰", "RESET 완료": "RESET 完了", "REF POS 보정": "REF POS 補正", "AUTO RX 대기": "AUTO RX 待機", "TME 복귀": "TME 復帰", "2초 운침": "2秒運針", "충전 필요": "充電必要", "롤오버 확인": "ロールオーバー確認"}};
    const CITY_EN = {"런던": "London", "파리": "Paris", "아테네": "Athens", "리야드": "Riyadh", "테헤란": "Tehran", "두바이": "Dubai", "카불": "Kabul", "카라치": "Karachi", "델리": "Delhi", "카트만두": "Kathmandu", "다카": "Dhaka", "양곤": "Yangon", "방콕": "Bangkok", "베이징·홍콩": "Beijing · Hong Kong", "평양": "Pyongyang", "유클라": "Eucla", "도쿄(서울)": "Tokyo (Seoul)", "애들레이드": "Adelaide", "시드니": "Sydney", "로드하우섬": "Lord Howe Island", "누메아": "Nouméa", "오클랜드": "Auckland", "채템제도": "Chatham Islands", "누쿠알로파": "Nuku'alofa", "키리티마티": "Kiritimati", "베이커섬": "Baker Island", "미드웨이": "Midway", "호놀룰루": "Honolulu", "마르키즈제도": "Marquesas Islands", "앵커리지": "Anchorage", "로스앤젤레스": "Los Angeles", "덴버": "Denver", "시카고": "Chicago", "뉴욕": "New York", "마나우스": "Manaus", "세인트존스": "St. John's", "리우데자네이루": "Rio de Janeiro", "페르난두지노로냐": "Fernando de Noronha", "아조레스": "Azores", "서울/도쿄": "Seoul/Tokyo", "서울": "Seoul", "도쿄": "Tokyo"};
    const CITY_JA = {"런던": "ロンドン", "파리": "パリ", "아테네": "アテネ", "리야드": "リヤド", "테헤란": "テヘラン", "두바이": "ドバイ", "카불": "カブール", "카라치": "カラチ", "델리": "デリー", "카트만두": "カトマンズ", "다카": "ダッカ", "양곤": "ヤンゴン", "방콕": "バンコク", "베이징·홍콩": "北京・香港", "평양": "平壌", "유클라": "ユークラ", "도쿄(서울)": "東京（ソウル）", "애들레이드": "アデレード", "시드니": "シドニー", "로드하우섬": "ロードハウ島", "누메아": "ヌメア", "오클랜드": "オークランド", "채템제도": "チャタム諸島", "누쿠알로파": "ヌクアロファ", "키리티마티": "キリティマティ", "베이커섬": "ベーカー島", "미드웨이": "ミッドウェー", "호놀룰루": "ホノルル", "마르키즈제도": "マルキーズ諸島", "앵커리지": "アンカレッジ", "로스앤젤레스": "ロサンゼルス", "덴버": "デンバー", "시카고": "シカゴ", "뉴욕": "ニューヨーク", "마나우스": "マナウス", "세인트존스": "セントジョンズ", "리우데자네이루": "リオデジャネイロ", "페르난두지노로냐": "フェルナンド・デ・ノローニャ", "아조레스": "アゾレス", "서울/도쿄": "ソウル/東京", "서울": "ソウル", "도쿄": "東京"};
    function findFeature(id) {
      let found = null;
      Object.values(FEATURES).forEach(arr => { const hit = arr.find(x => x.id === id); if (hit) found = hit; });
      return found;
    }
    function demoTitleText(f) {
      if (!f) return '';
      return fillHomeTokens(`${t('demoWord')}: ${tFeat(f.name)}`);
    }
    function capOf(fid, i) {
      if (i < 0 || !fid) return '';
      const c = CAPS[lang] && CAPS[lang][fid];
      if (c && c[i]) return fillHomeTokens(c[i]);
      const f = findFeature(fid);
      return f && f.steps[i] ? fillHomeTokens(f.steps[i].cap) : '';
    }
    function stepStatus(fid, i) {
      const tok = STEP_ST[fid] && STEP_ST[fid][i];
      if (!tok) return '';
      return (ST_I18N[lang] && ST_I18N[lang][tok]) || ST_I18N.ko[tok] || tok;
    }
    function tMode(m) { if (!m || lang === 'ko') return m || ''; return (MODE_I18N[lang] && MODE_I18N[lang][m]) || m; }
    function tCityName(name) {
      if (!name || lang === 'ko') return name;
      const map = lang === 'en' ? CITY_EN : CITY_JA;
      return map[name] || name;
    }

    /* ── v26: 직접 조작 모드 캡션/로그 3언어 ── */
    const MI = {
      ko: {
        state: (mode, crown, isHome, alm, dst) => `${mode} · 용두 ${crown}단 · ${isHome ? '홈' : '로컬'} · 알람 ${alm ? 'ON' : 'OFF'} · DST ${dst ? 'ON' : 'OFF'}`,
        crown1Title: '용두 1단', crown1Cap: (m) => `초침이 30초에서 멈춥니다. 좌우 버튼으로 모드를 고르세요 — 현재 ${m}.`,
        crown2Title: '용두 2단', crown2Cap: '모드에 따라 도시·DST·알람 시각을 바꿉니다. 다 맞추면 용두를 0단으로 밀어 넣으세요.',
        crown0Title: '용두 0단', crown0Cap: 'A·B를 짧게/길게 눌러 실제 동작을 확인해 보세요. 시계 위 A·용두·B를 직접 눌러도 됩니다.',
        crownDesc0: '0단 · 기본 — A·B로 동작', crownDesc1: '1단 · 모드 선택 — 좌우 회전', crownDesc2: '2단 · 도시·DST·알람 선택',
        logCrownApply: (tg, code) => `용두 0단 → ${tg} ${code} 적용`,
        modeTitle: (m) => `모드 · ${m}`,
        modeDesc: (m) => ({ TME: '기본 시각 표시 (초침은 초, 9시는 요일)', CHR: '스톱워치 — B 시작·정지, A 리셋', ALM: '알람 — A로 ON/OFF, 용두 2단으로 시각', LLI: '빛 발전량 — B로 레벨 확인', SET: '수동 시각·달력 보정', UTC: '6시 듀얼타임을 UTC로 고정' }[m] || ''),
        logMode: (m) => `용두 회전 → 모드 ${m}`,
        crown0LockTitle: '용두 0단', crown0LockCap: '모드나 도시를 바꾸려면 용두를 1단·2단으로 빼야 합니다.',
        cityTitle: (code, name) => `도시 · ${code} ${name}`,
        cityCap: (off, sec, tg) => `${off} · 베젤 ${sec}초 위치. 용두를 0단으로 밀면 ${tg} 도시로 적용됩니다.`,
        logCity: (code, off) => `용두 회전 → ${code} ${off}`,
        alarmTimeTitle: '알람 시각', alarmTimeCap: (hhmm) => `${hhmm} 로 맞췄습니다. (6시 다이얼 24시간계)`,
        setAdjustTitle: '수동 보정', setAdjustCap: (name, info) => `${name} 보정 중 · ${info}`,
        setInfoHM: (hhmm, off) => `${hhmm} · 분침 ${off >= 0 ? '+' : ''}${off}분`, setInfoDate: (d, wd) => `${d} (${wd})`, setInfoYM: (y, m) => `${y}년 ${m}월`, setInfoWd: (wd) => `${wd}요일`,
        f950ResetAllConfirm: '홈·로컬 도시, DST, 알람 설정을 모두 기본값으로 초기화할까요?',
        setTargets: ['시·분', '날짜', '연·월', '요일'],
        chrCrown2Title: '용두 2단', chrCrown2Cap: 'CHR 모드의 용두 2단은 기준 위치 점검 상태입니다.',
        abLockTitle: 'A+B 동시', abLockCap: 'TME(또는 LLI)·용두 0단에서만 홈·로컬을 바꿀 수 있습니다.',
        abModeLockTitle: 'A+B 동시 · 홈·로컬 교체 불가', abModeLockCap: (m) => `${m} 모드에서는 홈·로컬을 바꿀 수 없습니다. TME(또는 LLI)·용두 0단에서만 교체됩니다.`, abModeLockLog: (m) => `A+B 차단 → ${m} 모드에서는 교체 불가`,
        abAllResetTitle: 'A+B 동시 · 전체 초기화', abAllResetCap: 'CHR·용두 2단에서 A+B를 4초 길게 누르는 전체 공장초기화는 가이드의 「전체 공장초기화」 시연에서 확인할 수 있습니다 — 이 연습 화면에서는 실제 초기화를 실행하지 않습니다.',
        setEntryLockTitle: 'SET 보정 잠금', setEntryLockCap: '아직 보정 전입니다. 용두 2단에서 A를 길게 눌러 보정 모드에 들어간 뒤 A 짧게로 대상(시·분→날짜→연·월→요일)을 고르고 용두를 돌리세요.', setEntryLockLog: 'A 길게 전 → SET 보정 잠금 (변경 없음)',
        swapTitle: '홈·로컬 교체', swapCap: (h, l) => `메인 시각과 6시 듀얼타임을 맞바꿨습니다 — 홈 ${h}, 로컬 ${l}.`, logSwap: 'A+B 동시 → 홈·로컬 교체',
        crown1PressTitle: '용두 1단', crown1PressCap: '이 상태에서는 A·B가 동작하지 않습니다. 용두를 돌려 모드를 고르세요.',
        chrPullTitle: 'CHR 정지 · 리셋', chrPullCap: '측정 중에 용두를 뽑으면 즉시 정지하고 누적값이 0으로 돌아갑니다.', chrPullLog: '용두 뽑기 → CHR 정지·리셋',
        chrStopTitle: 'CHR 정지', chrStopLog: (s) => `CHR 정지 ${s}초`, chrStopCap: (s) => `정지 ${s}초. 정지 중에는 9시 바늘이 1/20초를 가리킵니다. A를 누르면 리셋.`,
        chrStartLog: 'CHR 시작', chrStartTitle: 'CHR 계측', chrStartCap: '스톱워치가 돌아갑니다. B로 정지, A로 리셋.',
        chrRunTitle: 'CHR', chrRunCap: '돌아가는 중에는 리셋되지 않습니다. B로 먼저 정지하세요.',
        chrResetLog: 'CHR 리셋', chrResetTitle: 'CHR 리셋', chrResetCap: '모든 크로노 바늘이 0.00으로 돌아갔습니다.',
        almTitle: (on) => `알람 ${on ? 'ON' : 'OFF'}`, almLog: (on) => `알람 ${on ? 'ON' : 'OFF'}`, almCap: (on) => `초침이 ${on ? 'ON 234°(39초)' : 'OFF 216°(36초)'}를 가리킵니다.`,
        almCheckTitle: (on) => `알람 확인 · ${on ? 'ON' : 'OFF'}`, almCheckCap: (on) => `알람은 ${on ? 'ON' : 'OFF'} 그대로입니다. 초침이 ${on ? 'ON 234°(39초)' : 'OFF 216°(36초)'}를 10초간 가리킵니다. 다시 A를 누르면 즉시 끝납니다.`, almCheckLog: (on) => `A 짧게 → 알람 상태 확인 ${on ? 'ON' : 'OFF'} (변경 없음)`,
        almCheckEndTitle: (on) => `알람 확인 종료 · ${on ? 'ON' : 'OFF'}`, almCheckEndCap: (on) => `확인 표시를 끝냈습니다. 알람은 ${on ? 'ON' : 'OFF'} 그대로입니다.`,
        almTimeTitle: '알람 시각', almTimeCap: (hhmm) => `${hhmm} · 6시 다이얼 24시간계. 용두 2단에서 시각을 바꿉니다.`,
        setModeTitle: 'SET 모드', setModeCap: '용두 2단에서 A를 눌러 보정 대상(시·분→날짜→연·월→요일)을 골라 보세요.',
        lliTitle: 'LLI · 빛 발전량 Lv.5', lliCap: '초침이 Lv.5(150° = 5시 방향)를 가리킵니다. Lv.0=12시, Lv.6=180°(6시)까지 30° 간격.', lliLog: 'B 짧게 → LLI Lv.5',
        lliATitle: 'LLI', lliACap: 'A는 LLI 모드에서 동작하지 않습니다. B로 발전량을 확인하세요.',
        rxResTitle: (r) => `수신 결과 · ${r}`,
        rxResCap: (r) => r === 'OK' ? '초침이 직전 수신 결과 OK(17.6° = 12시 바로 오른쪽)를 가리킵니다. 6일이 지나면 NO가 됩니다.' : '초침이 직전 수신 결과 NO(342.1° = 12시 바로 왼쪽)를 가리킵니다. 6일이 지나면 NO가 됩니다.',
        rxResLog: (r) => `A 짧게 → 수신 결과 ${r}`,
        battTitle: '배터리 잔량 Lv.4', battCap: (code, sec) => `9시 바늘이 잔량 Lv.4(10.5° = 완충)를, 초침이 홈 도시 ${code}(${sec}초)를 가리킵니다.`, battLog: 'B 짧게 → 배터리 Lv.4',
        rxTmeLog: 'A 길게 → RX-TME 수신', rxTmeTitle: 'RX-TME 수신 중', rxTmeCap: '초침이 RX-TME(312° = 52초)로 이동해 시간을 수신합니다.',
        rxTmeDoneTitle: '수신 완료 · OK', rxTmeDoneCap: '시간·달력을 수신했습니다. 초침이 OK(17.6°)를 가리킵니다.', rxTmeDoneLog: 'RX-TME 완료 · OK',
        rxGpsLog: 'B 길게 → RX-GPS 수신', rxGpsTitle: 'RX-GPS 수신 중', rxGpsCap: '초침이 RX-GPS(46.5° ≈ 7.8초)로 이동해 위성 4기 이상에서 위치와 시각을 받습니다.',
        rxGpsDoneTitle: (code) => `위치 수신 완료 · ${code}`, rxGpsDoneCap: (name, off, sec) => `수신한 위치의 타임존(${name} ${off} = ${sec}초)을 초침이 가리킵니다. 이어 초 표시로 돌아갑니다.`, rxGpsDoneLog: (code, off) => `RX-GPS 완료 · ${code}(${off})`,
        c2AlmLog: (on) => `ALM ${on ? 'ON' : 'OFF'}`, c2AlmTitle: (on) => `알람 ${on ? 'ON' : 'OFF'}`, c2AlmCap: (on) => on ? '알람을 켰습니다 (ON 234°).' : '알람을 껐습니다 (OFF 216°).',
        targetTitle: '대상 전환', targetCap: (isHome) => `${isHome ? '홈 타임' : '로컬 타임'} 설정으로 바꿨습니다.`,
        refMoveTitle: '기준 위치로 이동', refMoveCap: '모든 바늘이 저장된 기준 위치(0:00:00)로 이동했습니다.', refMoveLog: 'CHR+2단+A 길게 → 기준 위치',
        refCheckTitle: '기준 위치 점검', refCheckCap: 'CHR+용두 2단은 기준 위치 점검 상태입니다. A를 길게 누르면 기준 위치로 이동합니다.',
        setTargetTitle: (name) => `보정 대상 · ${name}`, setTargetCap: (name) => `A를 누를 때마다 시·분 → 날짜 → 연·월 → 요일 순으로 바뀝니다. 지금은 ${name} · 용두로 맞추세요.`, setTargetLog: (name) => `SET 대상 ${name}`,
        dstLog: (tg, on) => `${tg} DST ${on ? 'ON' : 'OFF'}`, dstTitle: (on) => `DST ${on ? 'ON' : 'OFF'}`, dstCap: (on) => `9시 바늘이 ${on ? 'ON(210.5° ≈ 7시)' : 'OFF(147° ≈ 5시)'}를 가리킵니다. ${on ? '시각이 1시간 빨라집니다.' : ''}`,
        dstTargetCap: (isHome, code, off) => `${isHome ? '홈' : '로컬'} 타임의 도시·DST를 바꿉니다. 현재 ${code} ${off}.`,
        manualPill: '수동', manualTitle: '직접 조작 모드', manualCap: '용두를 0→1→2단으로 뽑고 좌우 버튼으로 모드를 바꾼 뒤, A·B를 짧게/길게 눌러 보세요. 시계 위 A·용두·B를 직접 눌러도 됩니다.', manualLog: '직접 조작 시작 · TME · 용두 0단'
      },
      en: {
        state: (mode, crown, isHome, alm, dst) => `${mode} · Crown ${crown} · ${isHome ? 'Home' : 'Local'} · Alarm ${alm ? 'ON' : 'OFF'} · DST ${dst ? 'ON' : 'OFF'}`,
        crown1Title: 'Crown 1', crown1Cap: (m) => `The second hand stops at 30 seconds. Use the left/right buttons to choose a mode — now ${m}.`,
        crown2Title: 'Crown 2', crown2Cap: 'Changes the city, DST or alarm time depending on the mode. Push the crown back to 0 when done.',
        crown0Title: 'Crown 0', crown0Cap: 'Short-press or long-press A·B to try real operations. You can also tap A, Crown and B directly on the watch.',
        crownDesc0: 'Pos 0 · Normal — A·B active', crownDesc1: 'Pos 1 · Mode select — turn L/R', crownDesc2: 'Pos 2 · City · DST · alarm',
        logCrownApply: (tg, code) => `Crown 0 → ${tg} ${code} applied`,
        modeTitle: (m) => `Mode · ${m}`,
        modeDesc: (m) => ({ TME: 'Basic time display (second hand = seconds, 9 o’clock = weekday)', CHR: 'Stopwatch — B start·stop, A reset', ALM: 'Alarm — A toggles ON/OFF, crown 2 sets time', LLI: 'Light generation — check level with B', SET: 'Manual time·calendar adjustment', UTC: '6 o’clock dual time fixed to UTC' }[m] || ''),
        logMode: (m) => `Crown turn → mode ${m}`,
        crown0LockTitle: 'Crown 0', crown0LockCap: 'To change the mode or city, pull the crown to 1 or 2.',
        cityTitle: (code, name) => `City · ${code} ${name}`,
        cityCap: (off, sec, tg) => `${off} · bezel ${sec} s position. Push the crown to 0 to apply as ${tg} city.`,
        logCity: (code, off) => `Crown turn → ${code} ${off}`,
        alarmTimeTitle: 'Alarm time', alarmTimeCap: (hhmm) => `${hhmm} set. (6 o’clock dial, 24-hour)`,
        setAdjustTitle: 'Manual adjust', setAdjustCap: (name, info) => `Adjusting ${name} · ${info}`,
        setInfoHM: (hhmm, off) => `${hhmm} · minute hand ${off >= 0 ? '+' : ''}${off} min`, setInfoDate: (d, wd) => `${d} (${wd})`, setInfoYM: (y, m) => `${m}/${y}`, setInfoWd: (wd) => wd,
        f950ResetAllConfirm: 'Reset home/local city, DST and alarm settings to defaults?',
        setTargets: ['hour·min', 'date', 'year·month', 'weekday'],
        chrCrown2Title: 'Crown 2', chrCrown2Cap: 'In CHR mode, crown position 2 is the home-position check state.',
        abLockTitle: 'A+B together', abLockCap: 'Home and local can be swapped only in TME (or LLI) with the crown at 0.',
        abModeLockTitle: 'A+B · swap not allowed', abModeLockCap: (m) => `Home and local cannot be swapped in ${m} mode. Swap works only in TME (or LLI) with the crown at 0.`, abModeLockLog: (m) => `A+B blocked → swap not allowed in ${m} mode`,
        abAllResetTitle: 'A+B · All reset', abAllResetCap: 'Holding A+B for 4 seconds in CHR with the crown at 2 (All Reset) is shown in the Guide “All Reset” demo — it is not executed in this practice screen.',
        setEntryLockTitle: 'SET adjust locked', setEntryLockCap: 'Not in adjustment yet. With the crown at 2, hold A to enter adjustment, then press A briefly to pick the target (hour·min → date → year·month → weekday) and turn the crown.', setEntryLockLog: 'Before A long → SET adjust locked (no change)',
        swapTitle: 'Home / Local swap', swapCap: (h, l) => `Swapped the main time and the 6 o’clock dual time — home ${h}, local ${l}.`, logSwap: 'A+B together → home/local swap',
        crown1PressTitle: 'Crown 1', crown1PressCap: 'A and B do not work in this state. Turn the crown to choose a mode.',
        chrPullTitle: 'CHR stop · reset', chrPullCap: 'Pulling the crown during a measurement stops it immediately and resets the elapsed time to 0.', chrPullLog: 'Crown pulled → CHR stop·reset',
        chrStopTitle: 'CHR Stop', chrStopLog: (s) => `CHR stop ${s} s`, chrStopCap: (s) => `Stopped at ${s} s. While stopped, the 9 o’clock hand shows 1/20 seconds. Press A to reset.`,
        chrStartLog: 'CHR start', chrStartTitle: 'CHR Running', chrStartCap: 'The stopwatch is running. B to stop, A to reset.',
        chrRunTitle: 'CHR', chrRunCap: 'It cannot be reset while running. Stop it with B first.',
        chrResetLog: 'CHR reset', chrResetTitle: 'CHR Reset', chrResetCap: 'All chrono hands returned to 0.00.',
        almTitle: (on) => `Alarm ${on ? 'ON' : 'OFF'}`, almLog: (on) => `Alarm ${on ? 'ON' : 'OFF'}`, almCap: (on) => `The second hand points to ${on ? 'ON 234° (39 s)' : 'OFF 216° (36 s)'}.`,
        almCheckTitle: (on) => `Alarm check · ${on ? 'ON' : 'OFF'}`, almCheckCap: (on) => `The alarm stays ${on ? 'ON' : 'OFF'}. The second hand shows ${on ? 'ON 234° (39 s)' : 'OFF 216° (36 s)'} for 10 seconds. Press A again to end it now.`, almCheckLog: (on) => `A short → alarm state check ${on ? 'ON' : 'OFF'} (unchanged)`,
        almCheckEndTitle: (on) => `Alarm check ended · ${on ? 'ON' : 'OFF'}`, almCheckEndCap: (on) => `Check display ended. The alarm is still ${on ? 'ON' : 'OFF'}.`,
        almTimeTitle: 'Alarm time', almTimeCap: (hhmm) => `${hhmm} · 6 o’clock dial, 24-hour. Change the time with crown 2.`,
        setModeTitle: 'SET mode', setModeCap: 'With the crown at 2, press A to pick the adjustment target (hour·min → date → year·month → weekday).',
        lliTitle: 'LLI · Light generation Lv.5', lliCap: 'The second hand points to Lv.5 (150° = 5 o’clock). Lv.0 = 12 o’clock to Lv.6 = 180° (6 o’clock) in 30° steps.', lliLog: 'B short → LLI Lv.5',
        lliATitle: 'LLI', lliACap: 'A does not work in LLI mode. Use B to check light generation.',
        rxResTitle: (r) => `RX result · ${r}`,
        rxResCap: (r) => r === 'OK' ? 'The second hand points to the last reception result OK (17.6°, just right of 12). After 6 days it shows NO.' : 'The second hand points to the last reception result NO (342.1°, just left of 12).',
        rxResLog: (r) => `A short → RX result ${r}`,
        battTitle: 'Battery Lv.4', battCap: (code, sec) => `The 9 o’clock hand points to charge Lv.4 (10.5° = full) and the second hand to the home city ${code} (${sec} s).`, battLog: 'B short → Battery Lv.4',
        rxTmeLog: 'A long → RX-TME receive', rxTmeTitle: 'Receiving RX-TME', rxTmeCap: 'The second hand moves to RX-TME (312° = 52 s) and receives the time.',
        rxTmeDoneTitle: 'Received · OK', rxTmeDoneCap: 'Time and date received. The second hand points to OK (17.6°).', rxTmeDoneLog: 'RX-TME complete · OK',
        rxGpsLog: 'B long → RX-GPS receive', rxGpsTitle: 'Receiving RX-GPS', rxGpsCap: 'The second hand moves to RX-GPS (46.5° ≈ 7.8 s) and gets location and time from 4 or more satellites.',
        rxGpsDoneTitle: (code) => `Location received · ${code}`, rxGpsDoneCap: (name, off, sec) => `The second hand points to the received time zone (${name} ${off} = ${sec} s), then returns to showing seconds.`, rxGpsDoneLog: (code, off) => `RX-GPS complete · ${code}(${off})`,
        c2AlmLog: (on) => `ALM ${on ? 'ON' : 'OFF'}`, c2AlmTitle: (on) => `Alarm ${on ? 'ON' : 'OFF'}`, c2AlmCap: (on) => on ? 'Alarm turned on (ON 234°).' : 'Alarm turned off (OFF 216°).',
        targetTitle: 'Target switched', targetCap: (isHome) => `Switched to ${isHome ? 'home time' : 'local time'} setting.`,
        refMoveTitle: 'Move to home position', refMoveCap: 'All hands moved to the stored home position (0:00:00).', refMoveLog: 'CHR + crown 2 + A long → home position',
        refCheckTitle: 'Home-position check', refCheckCap: 'CHR with crown at 2 is the home-position check state. Hold A to move to the home position.',
        setTargetTitle: (name) => `Adjust target · ${name}`, setTargetCap: (name) => `Each press of A cycles hour·min → date → year·month → weekday. Now: ${name} · adjust with the crown.`, setTargetLog: (name) => `SET target ${name}`,
        dstLog: (tg, on) => `${tg} DST ${on ? 'ON' : 'OFF'}`, dstTitle: (on) => `DST ${on ? 'ON' : 'OFF'}`, dstCap: (on) => `The 9 o’clock hand points to ${on ? 'ON (210.5° ≈ 7 o’clock)' : 'OFF (147° ≈ 5 o’clock)'}.${on ? ' Time is 1 hour ahead.' : ''}`,
        dstTargetCap: (isHome, code, off) => `Changing the city and DST of ${isHome ? 'home' : 'local'} time. Now ${code} ${off}.`,
        manualPill: 'MANUAL', manualTitle: 'Manual mode', manualCap: 'Pull the crown to 0→1→2, turn the crown to change modes, then short-press or long-press A·B. You can also tap A, Crown and B directly on the watch.', manualLog: 'Manual mode start · TME · Crown 0'
      },
      ja: {
        state: (mode, crown, isHome, alm, dst) => `${mode}・リューズ${crown}段・${isHome ? 'ホーム' : 'ローカル'}・アラーム ${alm ? 'ON' : 'OFF'}・DST ${dst ? 'ON' : 'OFF'}`,
        crown1Title: 'リューズ1段', crown1Cap: (m) => `秒針が30秒で止まります。左右のボタンでモードを選んでください — 現在 ${m}。`,
        crown2Title: 'リューズ2段', crown2Cap: 'モードに応じて都市・DST・アラーム時刻を変えます。合わせ終わったらリューズを0段に押し戻してください。',
        crown0Title: 'リューズ0段', crown0Cap: 'A・Bを短押し／長押しして実際の動作を確かめてみてください。時計のA・リューズ・Bを直接押しても操作できます。',
        crownDesc0: '0段・基本 — A・Bで操作', crownDesc1: '1段・モード選択 — 左右回転', crownDesc2: '2段・都市・DST・アラーム',
        logCrownApply: (tg, code) => `リューズ0段 → ${tg} ${code} 適用`,
        modeTitle: (m) => `モード・${m}`,
        modeDesc: (m) => ({ TME: '基本時刻表示（秒針＝秒、9時＝曜日）', CHR: 'ストップウォッチ — B 開始・停止、A リセット', ALM: 'アラーム — AでON/OFF、リューズ2段で時刻', LLI: '発電量 — Bでレベル確認', SET: '手動時刻・カレンダー補正', UTC: '6時デュアルタイムをUTCに固定' }[m] || ''),
        logMode: (m) => `リューズ回転 → モード ${m}`,
        crown0LockTitle: 'リューズ0段', crown0LockCap: 'モードや都市を変えるには、リューズを1段・2段に引く必要があります。',
        cityTitle: (code, name) => `都市・${code} ${name}`,
        cityCap: (off, sec, tg) => `${off}・ベゼル ${sec}秒位置。リューズを0段に押し戻すと${tg}都市として適用されます。`,
        logCity: (code, off) => `リューズ回転 → ${code} ${off}`,
        alarmTimeTitle: 'アラーム時刻', alarmTimeCap: (hhmm) => `${hhmm} に合わせました。（6時ダイヤル24時間制）`,
        setAdjustTitle: '手動補正', setAdjustCap: (name, info) => `${name} を補正中・${info}`,
        setInfoHM: (hhmm, off) => `${hhmm}・分針 ${off >= 0 ? '+' : ''}${off}分`, setInfoDate: (d, wd) => `${d}（${wd}）`, setInfoYM: (y, m) => `${y}年${m}月`, setInfoWd: (wd) => `${wd}曜日`,
        f950ResetAllConfirm: 'ホーム・ローカルの都市、DST、アラーム設定をすべて初期値に戻しますか？',
        setTargets: ['時・分', '日付', '年・月', '曜日'],
        chrCrown2Title: 'リューズ2段', chrCrown2Cap: 'CHRモードのリューズ2段は基準位置点検の状態です。',
        abLockTitle: 'A＋B同時', abLockCap: 'TME（またはLLI）・リューズ0段でのみホーム・ローカルを入れ替えられます。',
        abModeLockTitle: 'A＋B同時・入替不可', abModeLockCap: (m) => `${m} モードではホーム・ローカルを入れ替えられません。TME（またはLLI）・リューズ0段でのみ入れ替わります。`, abModeLockLog: (m) => `A＋B ブロック → ${m} モードでは入替不可`,
        abAllResetTitle: 'A＋B同時・オールリセット', abAllResetCap: 'CHR・リューズ2段でA＋Bを4秒長押しする全工場初期化は、ガイドの「全工場初期化」デモで確認できます — この練習画面では実行しません。',
        setEntryLockTitle: 'SET 補正ロック', setEntryLockCap: 'まだ補正前です。リューズ2段でAを長押しして補正モードに入ってから、A短押しで対象（時・分→日付→年・月→曜日）を選び、リューズで合わせてください。', setEntryLockLog: 'A長押し前 → SET 補正ロック（変更なし）',
        swapTitle: 'ホーム・ローカル入替', swapCap: (h, l) => `メイン時刻と6時のデュアルタイムを入れ替えました — ホーム ${h}、ローカル ${l}。`, logSwap: 'A＋B同時 → ホーム・ローカル入替',
        crown1PressTitle: 'リューズ1段', crown1PressCap: 'この状態ではA・Bは動作しません。リューズを回してモードを選んでください。',
        chrPullTitle: 'CHR 停止・リセット', chrPullCap: '計測中にリューズを引くと即座に停止し、積算値が0に戻ります。', chrPullLog: 'リューズを引く → CHR 停止・リセット',
        chrStopTitle: 'CHR 停止', chrStopLog: (s) => `CHR 停止 ${s}秒`, chrStopCap: (s) => `停止 ${s}秒。停止中は9時針が1/20秒を指します。Aを押すとリセット。`,
        chrStartLog: 'CHR 開始', chrStartTitle: 'CHR 計測', chrStartCap: 'ストップウォッチが動いています。Bで停止、Aでリセット。',
        chrRunTitle: 'CHR', chrRunCap: '動作中はリセットできません。先にBで停止してください。',
        chrResetLog: 'CHR リセット', chrResetTitle: 'CHR リセット', chrResetCap: 'すべてのクロノ針が0.00に戻りました。',
        almTitle: (on) => `アラーム ${on ? 'ON' : 'OFF'}`, almLog: (on) => `アラーム ${on ? 'ON' : 'OFF'}`, almCap: (on) => `秒針が ${on ? 'ON 234°(39秒)' : 'OFF 216°(36秒)'} を指します。`,
        almCheckTitle: (on) => `アラーム確認 · ${on ? 'ON' : 'OFF'}`, almCheckCap: (on) => `アラームは ${on ? 'ON' : 'OFF'} のままです。秒針が ${on ? 'ON 234°(39秒)' : 'OFF 216°(36秒)'} を10秒間指します。もう一度Aを押すとすぐに終了します。`, almCheckLog: (on) => `A短押し → アラーム状態確認 ${on ? 'ON' : 'OFF'}（変更なし）`,
        almCheckEndTitle: (on) => `アラーム確認終了 · ${on ? 'ON' : 'OFF'}`, almCheckEndCap: (on) => `確認表示を終了しました。アラームは ${on ? 'ON' : 'OFF'} のままです。`,
        almTimeTitle: 'アラーム時刻', almTimeCap: (hhmm) => `${hhmm}・6時ダイヤル24時間制。リューズ2段で時刻を変えます。`,
        setModeTitle: 'SET モード', setModeCap: 'リューズ2段でAを押し、補正対象（時・分→日付→年・月→曜日）を選んでください。',
        lliTitle: 'LLI・発電量 Lv.5', lliCap: '秒針がLv.5（150°＝5時方向）を指します。Lv.0＝12時、Lv.6＝180°（6時）まで30°間隔。', lliLog: 'B 短押し → LLI Lv.5',
        lliATitle: 'LLI', lliACap: 'LLIモードではAは動作しません。Bで発電量を確認してください。',
        rxResTitle: (r) => `受信結果・${r}`,
        rxResCap: (r) => r === 'OK' ? '秒針が直前の受信結果OK（17.6°＝12時のすぐ右）を指します。6日経つとNOになります。' : '秒針が直前の受信結果NO（342.1°＝12時のすぐ左）を指します。',
        rxResLog: (r) => `A 短押し → 受信結果 ${r}`,
        battTitle: 'バッテリー残量 Lv.4', battCap: (code, sec) => `9時針が残量Lv.4（10.5°＝満充電）を、秒針がホーム都市 ${code}（${sec}秒）を指します。`, battLog: 'B 短押し → バッテリー Lv.4',
        rxTmeLog: 'A 長押し → RX-TME 受信', rxTmeTitle: 'RX-TME 受信中', rxTmeCap: '秒針がRX-TME（312°＝52秒）へ移動し、時刻を受信します。',
        rxTmeDoneTitle: '受信完了・OK', rxTmeDoneCap: '時刻・カレンダーを受信しました。秒針がOK（17.6°）を指します。', rxTmeDoneLog: 'RX-TME 完了・OK',
        rxGpsLog: 'B 長押し → RX-GPS 受信', rxGpsTitle: 'RX-GPS 受信中', rxGpsCap: '秒針がRX-GPS（46.5°≈7.8秒）へ移動し、衛星4機以上から位置と時刻を受信します。',
        rxGpsDoneTitle: (code) => `位置受信完了・${code}`, rxGpsDoneCap: (name, off, sec) => `受信したタイムゾーン（${name} ${off}＝${sec}秒）を秒針が指します。続いて秒表示に戻ります。`, rxGpsDoneLog: (code, off) => `RX-GPS 完了・${code}(${off})`,
        c2AlmLog: (on) => `ALM ${on ? 'ON' : 'OFF'}`, c2AlmTitle: (on) => `アラーム ${on ? 'ON' : 'OFF'}`, c2AlmCap: (on) => on ? 'アラームをオンにしました（ON 234°）。' : 'アラームをオフにしました（OFF 216°）。',
        targetTitle: '対象切替', targetCap: (isHome) => `${isHome ? 'ホームタイム' : 'ローカルタイム'}設定に切り替えました。`,
        refMoveTitle: '基準位置へ移動', refMoveCap: 'すべての針が保存された基準位置（0:00:00）へ移動しました。', refMoveLog: 'CHR＋2段＋A 長押し → 基準位置',
        refCheckTitle: '基準位置点検', refCheckCap: 'CHR＋リューズ2段は基準位置点検の状態です。Aを長押しすると基準位置へ移動します。',
        setTargetTitle: (name) => `補正対象・${name}`, setTargetCap: (name) => `Aを押すたびに時・分 → 日付 → 年・月 → 曜日 の順に変わります。今は ${name}・リューズで合わせてください。`, setTargetLog: (name) => `SET 対象 ${name}`,
        dstLog: (tg, on) => `${tg} DST ${on ? 'ON' : 'OFF'}`, dstTitle: (on) => `DST ${on ? 'ON' : 'OFF'}`, dstCap: (on) => `9時針が ${on ? 'ON(210.5° ≈ 7時)' : 'OFF(147° ≈ 5時)'} を指します。${on ? '時刻が1時間進みます。' : ''}`,
        dstTargetCap: (isHome, code, off) => `${isHome ? 'ホーム' : 'ローカル'}タイムの都市・DSTを変えます。現在 ${code} ${off}。`,
        manualPill: '手動', manualTitle: '直接操作モード', manualCap: 'リューズを0→1→2段に引き、左右ボタンでモードを変えてからA・Bを短押し／長押ししてみてください。時計のA・リューズ・Bを直接押しても操作できます。', manualLog: '直接操作スタート・TME・リューズ0段'
      }
    };
    function mt(k, ...a) { const l = MI[lang] || MI.ko; const f = (l[k] !== undefined ? l[k] : MI.ko[k]); return typeof f === 'function' ? f(...a) : f; }
    /* F950 효과음 — A·B 버튼·용두 단수·회전 짧은 클릭음 + 알람 모니터 톤(삐-삐-) */
    function f950Click(kind) {
      if (!soundOn) return;
      try { if (navigator.vibrate) navigator.vibrate(4); } catch (e) {}
      const ctx = wbAudio(); if (!ctx) return;
      const t0 = ctx.currentTime;
      if (kind === 'alarm') {
        for (let r = 0; r < 2; r++) { wbTone(2800, t0 + r * 0.42, 0.11, 'square', 0.05); wbTone(2800, t0 + r * 0.42 + 0.17, 0.11, 'square', 0.05); }
        return;
      }
      wbTone(2300, t0, 0.022, 'square', 0.045);
    }
    let homeOffset = 9;
    let localOffset = -5;
    let homeName = '서울/도쿄';
    let localName = '뉴욕';
    let crownStep = 0; // 0, 1, 2
    let alarmOn = false;
    let dstOn = false;
    let localDstOn = false;        // 로컬 타임 서머타임
    let localCityKey = 'NYC';      // 39도시 중 현재 로컬 도시 key
    // 직접 조작 모드
    let mCrown = 0, mMode = 'TME', mTarget = 'home';
    let mReadout = null;
    let mChronoRun = false, mChronoAccum = 0, mChronoStart = 0;
    let mAlarmMin = 7 * 60;
    let mCityIdx = 0;
    let mRxResult = 'OK';   // 직전 수신 결과 (v22 누락 보정: mPress A 짧게에서 참조)
    let mSetTarget = 0;
    let mLogLines = [];
    let chgTimer = null;

    /* F950 매뉴얼 p.36~39 「Table of time zones and representative places」 39개 시간대 */
    const CITIES = [
      { off: 0, sec: 0, code: 'LON', name: '런던' },
      { off: 1, sec: 2, code: 'PAR', name: '파리' },
      { off: 2, sec: 4, code: 'ATH', name: '아테네' },
      { off: 3, sec: 6, code: 'RUH', name: '리야드' },
      { off: 3.5, sec: 7, code: '—', name: '테헤란' },
      { off: 4, sec: 8, code: 'DXB', name: '두바이' },
      { off: 4.5, sec: 9, code: '—', name: '카불' },
      { off: 5, sec: 10, code: 'KHI', name: '카라치' },
      { off: 5.5, sec: 12, code: 'DEL', name: '델리' },
      { off: 5.75, sec: 13, code: '—', name: '카트만두' },
      { off: 6, sec: 14, code: 'DAC', name: '다카' },
      { off: 6.5, sec: 15, code: '—', name: '양곤' },
      { off: 7, sec: 16, code: 'BKK', name: '방콕' },
      { off: 8, sec: 18, code: 'BJS', name: '베이징·홍콩' },
      { off: 8.5, sec: 19, code: '—', name: '평양' },
      { off: 8.75, sec: 20, code: '—', name: '유클라' },
      { off: 9, sec: 21, code: 'TYO', name: '도쿄(서울)' },
      { off: 9.5, sec: 23, code: 'ADL', name: '애들레이드' },
      { off: 10, sec: 25, code: 'SYD', name: '시드니' },
      { off: 10.5, sec: 26, code: '—', name: '로드하우섬' },
      { off: 11, sec: 27, code: 'NOU', name: '누메아' },
      { off: 12, sec: 29, code: 'AKL', name: '오클랜드' },
      { off: 12.75, sec: 31, code: '—', name: '채템제도' },
      { off: 13, sec: 32, code: 'TBU', name: '누쿠알로파' },
      { off: 14, sec: 34, code: 'CXI', name: '키리티마티' },
      { off: -12, sec: 36, code: '—', name: '베이커섬' },
      { off: -11, sec: 38, code: 'MDY', name: '미드웨이' },
      { off: -10, sec: 40, code: 'HNL', name: '호놀룰루' },
      { off: -9.5, sec: 41, code: '—', name: '마르키즈제도' },
      { off: -9, sec: 42, code: 'ANC', name: '앵커리지' },
      { off: -8, sec: 44, code: 'LAX', name: '로스앤젤레스' },
      { off: -7, sec: 46, code: 'DEN', name: '덴버' },
      { off: -6, sec: 48, code: 'CHI', name: '시카고' },
      { off: -5, sec: 50, code: 'NYC', name: '뉴욕' },
      { off: -4, sec: 52, code: 'MAO', name: '마나우스' },
      { off: -3.5, sec: 53, code: '—', name: '세인트존스' },
      { off: -3, sec: 54, code: 'RIO', name: '리우데자네이루' },
      { off: -2, sec: 56, code: 'FEN', name: '페르난두지노로냐' },
      { off: -1, sec: 58, code: 'PDL', name: '아조레스' }
    ].map(c => Object.assign({}, c, { key: c.code !== '—' ? c.code : 'z' + String(c.off).replace('.', '_') }));

    const fmtOff = (o) => `UTC${o >= 0 ? '+' : ''}${o}`;
    const BATT_ANG = [108.5, 84, 60, 35.5, 10.5];  // Lv.0 ~ Lv.4

    /* ══════════════════════════════════════════════════════════════════
       v60: 기기(폰) 현재 시간대 자동 감지 — 해외에 있으면 현지 시각·도시명 자동 반영
       · devOff = -getTimezoneOffset()/60 (기기 DST가 이미 포함된 값)
       · dstOn 기본값은 항상 false → DST +1h 중복 가산 방지
       ══════════════════════════════════════════════════════════════════ */
    const TZ_CITY_KO = {
      'Asia/Seoul': '서울', 'Asia/Tokyo': '도쿄', 'Asia/Pyongyang': '평양',
      'Asia/Shanghai': '베이징·홍콩', 'Asia/Hong_Kong': '베이징·홍콩', 'Asia/Taipei': '베이징·홍콩', 'Asia/Macau': '베이징·홍콩', 'Asia/Ulaanbaatar': '베이징·홍콩',
      'Asia/Bangkok': '방콕', 'Asia/Singapore': '방콕', 'Asia/Jakarta': '방콕', 'Asia/Kuala_Lumpur': '방콕', 'Asia/Manila': '방콕', 'Asia/Ho_Chi_Minh': '방콕', 'Asia/Saigon': '방콕', 'Asia/Phnom_Penh': '방콕', 'Asia/Vientiane': '방콕',
      'Asia/Yangon': '양곤', 'Asia/Dhaka': '다카', 'Asia/Kolkata': '델리', 'Asia/Calcutta': '델리', 'Asia/Kathmandu': '카트만두', 'Asia/Karachi': '카라치', 'Asia/Kabul': '카불', 'Asia/Tehran': '테헤란',
      'Asia/Dubai': '두바이', 'Asia/Muscat': '두바이', 'Asia/Riyadh': '리야드', 'Asia/Kuwait': '리야드', 'Asia/Qatar': '리야드', 'Asia/Baghdad': '리야드',
      'Europe/London': '런던', 'Europe/Lisbon': '런던', 'Europe/Dublin': '런던',
      'Europe/Paris': '파리', 'Europe/Berlin': '파리', 'Europe/Madrid': '파리', 'Europe/Rome': '파리', 'Europe/Amsterdam': '파리', 'Europe/Brussels': '파리', 'Europe/Vienna': '파리', 'Europe/Zurich': '파리', 'Europe/Stockholm': '파리', 'Europe/Oslo': '파리', 'Europe/Copenhagen': '파리', 'Europe/Warsaw': '파리', 'Europe/Prague': '파리', 'Europe/Budapest': '파리', 'Europe/Belgrade': '파리',
      'Europe/Athens': '아테네', 'Europe/Helsinki': '아테네', 'Europe/Kyiv': '아테네', 'Europe/Kiev': '아테네', 'Europe/Bucharest': '아테네', 'Europe/Sofia': '아테네', 'Europe/Riga': '아테네', 'Europe/Tallinn': '아테네', 'Europe/Vilnius': '아테네', 'Europe/Istanbul': '아테네', 'Europe/Minsk': '아테네',
      'Europe/Moscow': '리야드', 'Europe/Samara': '두바이',
      'Australia/Sydney': '시드니', 'Australia/Melbourne': '시드니', 'Australia/Brisbane': '시드니', 'Australia/Hobart': '시드니', 'Australia/Adelaide': '애들레이드', 'Australia/Darwin': '애들레이드', 'Australia/Eucla': '유클라', 'Australia/Lord_Howe': '로드하우섬',
      'Pacific/Auckland': '오클랜드', 'Pacific/Chatham': '채템제도', 'Pacific/Tongatapu': '누쿠알로파', 'Pacific/Kiritimati': '키리티마티', 'Pacific/Noumea': '누메아', 'Pacific/Honolulu': '호놀룰루', 'Pacific/Midway': '미드웨이', 'Pacific/Pago_Pago': '미드웨이',
      'America/Anchorage': '앵커리지', 'America/Los_Angeles': '로스앤젤레스', 'America/Vancouver': '로스앤젤레스', 'America/Denver': '덴버', 'America/Phoenix': '덴버', 'America/Chicago': '시카고', 'America/Mexico_City': '시카고', 'America/New_York': '뉴욕', 'America/Toronto': '뉴욕', 'America/Detroit': '뉴욕', 'America/Manaus': '마나우스', 'America/St_Johns': '세인트존스', 'America/Halifax': '세인트존스', 'America/Sao_Paulo': '리우데자네이루', 'America/Argentina/Buenos_Aires': '리우데자네이루', 'America/Montevideo': '리우데자네이루', 'America/Noronha': '페르난두지노로냐', 'Atlantic/Azores': '아조레스'
    };
    function getDeviceDefaultHome() {
      const now = new Date();
      let devOff = -now.getTimezoneOffset() / 60;
      if (!isFinite(devOff)) devOff = 9;
      if (devOff === 0) devOff = 0; /* -0 방지 (런던 UTC+0) */
      let tz = '';
      try { tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
      let name = TZ_CITY_KO[tz] || null;
      if (!name && tz) { /* 매칭 안 되는 IANA 시간대 → IANA 도시명 표시 */
        const seg = tz.split('/').pop().replace(/_/g, ' ');
        if (seg && seg.length <= 20) name = seg;
      }
      if (!name) { /* 그래도 없으면 오프셋 대표 도시, 아니면 UTC+X */
        const hit = CITIES.find(c => c.off === devOff);
        name = hit ? hit.name : ('UTC' + (devOff >= 0 ? '+' : '') + devOff);
      }
      /* 로컬(6시 다이얼) 대표 도시: 기본 뉴욕 — 홈(뉴욕/런던·같은 오프셋)과 겹치면 비충돌 도시로 */
      let lc = CITIES.find(c => c.key === 'NYC') || CITIES[0];
      if (name === '뉴욕' || lc.off === devOff) lc = CITIES.find(c => c.key === 'LON') || lc;
      if (name === '런던' || lc.off === devOff) lc = CITIES.find(c => c.key === 'TYO') || lc;
      if (lc.off === devOff) lc = CITIES.find(c => c.off !== devOff) || lc;
      return { homeOffset: devOff, homeName: name, localOffset: lc.off, localName: lc.name, localCityKey: lc.key, alarmMin: 7 * 60 };
    }
    /* v64 S3: 기기 도시명 매칭(서울/SEL 우선) — UTC+9 라는 이유만으로 '도쿄(서울)' TYO 를 홈으로 덮어쓰지 않는다 */
    function deviceHomeCityIdx(d) {
      const dd = d || getDeviceDefaultHome();
      let i = CITIES.findIndex(c => c.name === dd.homeName);
      if (i < 0) i = CITIES.findIndex(c => c.name.indexOf(dd.homeName) >= 0);
      if (i < 0) i = CITIES.findIndex(c => c.off === dd.homeOffset);
      return i >= 0 ? i : Math.max(0, CITIES.findIndex(c => c.key === 'TYO'));
    }
    /* v66 #12: 도시명은 '서울' 유지 + 실물 베젤 코드 TYO 병기 — 검색은 SEL/TYO/서울/도쿄 모두 같은 행 */
    function mCityName(c) {
      if (!c) return '';
      if (c.name === '도쿄(서울)') return homeName === '도쿄' ? '도쿄' : '서울';
      return c.name;
    }
    function mCityCode(c) {
      if (!c) return '';
      return c.code; /* v66 #12: 실물 베젤 코드(TYO) 그대로 — 임의의 SEL 표기 제거 */
    }
    /* 현재 홈 타임 표시 정보 — 코드/이름/베젤 초/각도 (서울 기기면 베젤 코드 TYO·서울·21초·126°) */
    function homeZoneInfo() {
      const c = CITIES.find(x => x.off === homeOffset) || CITIES[0];
      const nm = homeName || mCityName(c);
      return { code: c.code, name: nm, sec: c.sec, ang: c.sec * 6, off: homeOffset };
    }
    /* v66 #12: 도시 검색 별칭 — 서울/도쿄 공용 행(TYO)은 SEL·TYO·서울·도쿄 어느 입력으로도 검색 */
    const CITY_SEARCH_ALIASES = {
      TYO: ['SEL', 'TYO', '서울', '도쿄', 'seoul', 'tokyo', 'ソウル', '東京']
    };
    /* 안내 문구의 홈 도시 토큰 치환 ({HC}=코드 · {HN}=표시명 · {HS}=초 · {HA}=각도 · {HOFF}=UTC 오프셋) */
    function fillHomeTokens(str) {
      if (typeof str !== 'string' || str.indexOf('{H') < 0) return str;
      const h = homeZoneInfo();
      return str.replace(/\{HC\}/g, h.code).replace(/\{HN\}/g, tCityName(h.name)).replace(/\{HS\}/g, String(h.sec)).replace(/\{HA\}/g, String(h.ang)).replace(/\{HOFF\}/g, fmtOff(h.off));
    }
    /* F950 시각 상태를 항상 기기 기본값(현지 시간대 · DST OFF · 알람 OFF)으로 되돌린다 — 오염된 저장값·시연/조작 잔존 차단 */
    function applyF950DeviceDefaultTime() {
      const d = getDeviceDefaultHome();
      homeOffset = d.homeOffset; homeName = d.homeName;
      localOffset = d.localOffset; localName = d.localName; localCityKey = d.localCityKey;
      dstOn = false; localDstOn = false;
      alarmOn = false; mAlarmMin = d.alarmMin;
      mCrown = 0; mMode = 'TME'; mTarget = 'home'; mReadout = null;
      mSetMinOffset = 0; mSetTarget = 0;
      resetF950SetState();
      mChronoReset();
      mCityIdx = deviceHomeCityIdx(d); /* v64 S3: 기기 도시명 매칭(서울/SIA 별칭 우선) */
      demoSavedState = null;
      const db = document.getElementById('dstBadge');
      if (db) db.hidden = true;
      saveState(); /* 오염된 저장값(dstOn·homeOffset 등)을 깨끗한 {watchId}로 즉시 덮어쓴다 */
    }
    /* 기기 기본 시각 상태 복원 + 화면 반영(손 상태·조작 UI 포함) */
    function restoreF950DeviceState() {
      applyF950DeviceDefaultTime();
      syncLocalUI();
      if (typeof crownStem !== 'undefined' && crownStem && typeof crownStatePill !== 'undefined' && crownStatePill) setCrownVisual(0);
      if (typeof pressHardware === 'function') pressHardware(null);
      if (typeof modeBadge !== 'undefined' && modeBadge) modeBadge.textContent = 'MODE · TME';
      updateLiveClocks();
      if (interactMode === 'manual' && typeof mStateLine === 'function') mStateLine();
    }
    /* 조작(ADJUST)·가이드 시연을 빠져나갈 때(다른 탭·시트·시계·설정 이동) 기기 기본 상태로 자동 복원 */
    function leaveF950Interaction() {
      if (activeWatchId !== 'f950') return;
      if (lumeOn) toggleLume(); /* v64 S4: 시트 닫기·탭 이동·시계 전환·설정 이동 시 야광도 자동 OFF */
      if (interactMode === 'manual') { setInteractMode('auto'); return; } /* auto 전환 → resetToLive()가 기기 기본값으로 복원 */
      if (activeDemoId || demoSavedState || document.body.classList.contains('view-adjust') || document.body.classList.contains('view-guide')) resetToLive();
    }

    /* ── 설정 저장(localStorage) ── */
    const STORE_KEY = 'f950_state_v2';
    function loadState() {
      try {
        const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
        if (typeof s.watchId === 'string' && (s.watchId === 'f950' || s.watchId === 'seiko' || s.watchId === 'dw5600' || (DEV_UNLOCK_ALL && (s.watchId === 'sub' || s.watchId === 'moon' || s.watchId === 'royal' || s.watchId === 'carrera' || s.watchId === 'pepsi' || s.watchId === 'snowflake' || s.watchId === 'nautilus' || s.watchId === 'tankmust' || s.watchId === 'markxx' || s.watchId === 'navitimer' || s.watchId === 'bb58' || s.watchId === 'smp300' || s.watchId === 'overseas' || s.watchId === 'reverso')))) activeWatchId = s.watchId; /* v36: Pro 미리보기(sub)는 저장하지 않는다 */
      } catch (e) {}
      /* v60: 저장된 과거 시각 상태(homeOffset·dstOn·알람 등)는 복원하지 않는다 — 앱을 열면 항상 기기 현재 시간대 기본값(dstOn=false)으로 시작 */
      applyF950DeviceDefaultTime();
    }
    function saveState() {
      try {
        /* v60: 조작·시연 중 바꾼 도시·DST·알람은 영구 저장하지 않는다(착용 시계 watchId만 보관) */
        localStorage.setItem(STORE_KEY, JSON.stringify({ watchId: activeWatchId }));
      } catch (e) {}
    }

    /* ── v34: 가이드 시연 상태 격리 ──
       시연(홈·로컬 교체·DST·알람 등)은 실제 설정(localStorage)을 바꾸지 않는다.
       startDemo 진입 시 실제 상태를 스냅샷(demoSavedState)에 보관 → 시연 중에는 saveState() 금지,
       시연 종료/중지/시트 닫기/시계 전환 시 스냅샷으로 100% 복원한다. */
    let demoSavedState = null;
    function snapshotDemoState() {
      return { homeOffset, localOffset, homeName, localName, alarmOn, alarmMin: mAlarmMin, dstOn, localDstOn, localCityKey };
    }
    function restoreDemoState() {
      if (!demoSavedState) return false;
      const s = demoSavedState;
      homeOffset = s.homeOffset; localOffset = s.localOffset;
      homeName = s.homeName; localName = s.localName;
      alarmOn = s.alarmOn; if (typeof s.alarmMin === 'number') mAlarmMin = s.alarmMin;
      dstOn = s.dstOn; localDstOn = s.localDstOn;
      localCityKey = s.localCityKey;
      demoSavedState = null;
      syncLocalUI();
      updateLiveClocks();
      return true;
    }
    /* v60: 현재 시각 복귀 — 진행 중인 시연·조작을 멈추고 도시·DST·알람까지 기기 현재 시각·기본값으로 한 번에 초기화 */
    function resetF950Defaults() {
      if (activeWatchId !== 'f950') return;
      if (activeDemoId || demoSavedState) resetToLive();
      demoSavedState = null;
      clearTimeout(demoTimer); clearTimeout(demoDoneT); demoGen += 1; clearInterval(chronoTimer); clearInterval(chgTimer);
      handsFrozen = false; overrideHands = false;
      restoreF950DeviceState();
      if (modeBadge) modeBadge.textContent = 'MODE · TME';
      if (interactMode === 'manual') mStateLine();
      toast(t('f950ResetToast'));
    }
    /* v60: 전체 설정 초기화 — 기기 현재 시간대 기본값으로 복원(별도 동작, 확인을 거쳐 호출) */
    function resetF950AllSettings(skipConfirm) {
      if (!skipConfirm && typeof confirm === 'function' && !confirm(t('f950ResetAllConfirm'))) return false;
      resetF950Defaults();
      return true;
    }

    // 시연 엔진 상태
    let activeCat = 'sat';
    let activeDemoId = null;
    let demoSteps = [];
    let demoIndex = -1;
    let demoPaused = false;
    let demoTimer = null;
    let demoDoneT = null;   /* v77 M09: 시연 종료 후 복원 대기 타이머 */
    let demoGen = 0;        /* v77 M09: 시연 세대 토큰 — 새 시연 시작 시 이전 대기 타이머 무효화 */
    let chronoTimer = null;
    let chronoSec = 0;
    let overrideHands = false;

    const mainHourHand = document.getElementById('mainHourHand');
    const mainMinHand = document.getElementById('mainMinHand');
    const mainSecHand = document.getElementById('mainSecHand');
    const sub9Hand = document.getElementById('sub9Hand');
    const sub6HourHand = document.getElementById('sub6HourHand');
    const sub6MinHand = document.getElementById('sub6MinHand');
    const sub3Hand = document.getElementById('sub3Hand');

    function setHand(el, deg, cx, cy) {
      el.setAttribute('transform', `rotate(${deg} ${cx} ${cy})`);
    }

    function setCrownVisual(step) {
      crownStep = step;
      if (step === 0) {
        crownStem.setAttribute('opacity', '0');
        crownStem.setAttribute('width', '14');
        crownStatePill.textContent = t('crown0');
        hotCrown.style.left = '94.8%';
      } else if (step === 1) {
        crownStem.setAttribute('opacity', '0.9');
        crownStem.setAttribute('width', '20');
        crownStatePill.textContent = t('crown1');
        hotCrown.style.left = '96.4%';
      } else {
        crownStem.setAttribute('opacity', '1');
        crownStem.setAttribute('width', '28');
        crownStatePill.textContent = t('crown2');
        hotCrown.style.left = '98.0%';
      }
      if (typeof hwApply === 'function') hwApply(); /* v64 S1: 용두 단수 파생 골드 점등 반영 */
    }

    /* 공식 매뉴얼 도면 실측(시계 방향, 12시=0°):
       요일 Sun 234.2° → Sat 342.1° · OK 17.6° · NO 342.1° · RX-TME 312.1° · RX-GPS 46.5°
       ALM ON 234° / OFF 216° · DST ON 210.5° / OFF 147°
       배터리 Lv.4 10.5° / Lv.3 35.5° / Lv.2 60° / Lv.1 84° / Lv.0 108.5°
       모드 TME 0° · CHR 60° · ALM 122° · LLI 181° · SET 240° · UTC 300° */
    const WEEKDAY_ANGLES = [234.2, 252.9, 270.9, 288.4, 306.2, 325.1, 342.1];
    const TODAY_DAY_ANGLE = WEEKDAY_ANGLES[new Date().getDay()];
    function homeDayAngle() {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const hd = new Date(utc + (homeOffset + (dstOn ? 1 : 0)) * 3600000);
      return WEEKDAY_ANGLES[hd.getDay()];
    }
    const NOW_SEC_ANGLE = new Date().getSeconds() * 6;
    const ANG = {
      OK: 17.6, NO: 342.1, RX_TME: 312.1, RX_GPS: 46.5,
      ALM_ON: 234, ALM_OFF: 216, DST_ON: 210.5, DST_OFF: 147,
      MODE_TME: 0, MODE_CHR: 60, MODE_ALM: 122, MODE_LLI: 181, MODE_SET: 240, MODE_UTC: 300
    };
    const UTC_H_ANG = (function () { const u = new Date(); return ((u.getUTCHours() % 24) + u.getUTCMinutes() / 60) * 15; })();
    const UTC_M_ANG = new Date().getUTCMinutes() * 6;

    /* ── v26 A안: 첫 화면 모델 타이틀·골드 상태 배지 (실제 배터리 %·상태 연동) ── */
    const BATTERY_PCT = 85;
    function heroStatusWord() {
      if (interactMode === 'manual') return mMode === 'TME' ? t('statSync') : mMode;
      if (activeDemoId) {
        const st = demoSteps[demoIndex];
        if (st && (st.freeze || st.unfreeze || st.mode === 'POWER SAVE')) return t('statPowerSave');
      }
      if (handsFrozen) return t('statPowerSave');
      return t('statSync');
    }
    function updateHeroStatus() {
      const el = document.getElementById('heroStatusText');
      if (el) el.innerHTML = `${dstOn === true ? t('dstBadge') + ' · ' : ''}${heroStatusWord()} · ${BATTERY_PCT}% <span class="ex-tag">${t('exTag')}</span>`; /* v55 (#22): GPS·배터리 85%는 연습용 예시값 · v60: DST ON이면 DST +1h */
    }

    function updateLiveClocks() {
      /* v55 (#26): 시계 화면(#tab-demo)이 숨겨진 탭·모달이면 초침 SVG를 갱신하지 않는다 (복귀 시 syncClockRunState가 1회 동기화) */
      if (!clockIsVisible()) return;
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.onSecond(); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.onSecond(); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.onSecond(); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.onSecond(); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.onSecond(); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.onSecond(); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.onSecond(); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.onSecond(); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.onSecond(); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.onSecond(); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.onSecond(); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.onSecond(); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.onSecond(); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.onSecond(); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.onSecond(); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.onSecond(); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.onSecond(); return; }
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const hOff = homeOffset + (dstOn ? 1 : 0);
      const dstBadgeEl = document.getElementById('dstBadge');
      if (dstBadgeEl) { dstBadgeEl.hidden = !(dstOn === true); dstBadgeEl.textContent = t('dstBadge'); } /* v60: DST ON일 때만 표시 · v64 L6: ko 서머타임 +1h / en DST +1h / ja 夏時間 +1h */
      const hDate = new Date(utc + hOff * 3600000);
      const lDate = new Date(utc + (localOffset + (localDstOn ? 1 : 0)) * 3600000);

      hdrLiveTime.textContent = `${pad2(hDate.getHours())}:${pad2(hDate.getMinutes())}:${pad2(hDate.getSeconds())}`;
      digHM.textContent = `${pad2(hDate.getHours())}:${pad2(hDate.getMinutes())}`;
      digZone.textContent = `${t('homeWord')}: ${tCityName(homeName)} (UTC${hOff >= 0 ? '+' + hOff : hOff})`;
      localSummary.textContent = `${tCityName(localName)} ${pad2(lDate.getHours())}:${pad2(lDate.getMinutes())}`;
      almSummary.textContent = alarmOn ? ('ON (' + pad2(Math.floor(mAlarmMin / 60) % 24) + ':' + pad2(mAlarmMin % 60) + ')') : 'OFF';
      dstSummary.textContent = dstOn ? 'ON (+1h)' : 'OFF';

      const dateEl = document.getElementById('dateNum');
      if (dateEl) dateEl.textContent = hDate.getDate();
      updateHeroStatus();

      if (handsFrozen) return;
      if (interactMode === 'manual') { updateManualHands(); return; }
      if (overrideHands) return;

      const hh = hDate.getHours(), mm = hDate.getMinutes(), ss = hDate.getSeconds();
      setHand(mainHourHand, ((hh % 12) + mm / 60) * 30, 485, 678);
      setHand(mainMinHand, mm * 6 + ss * 0.1, 485, 678);
      setHand(mainSecHand, ss * 6, 485, 678);

      // 6시 서브다이얼: 로컬 타임 (485, 876) — 매뉴얼 "Time is in 24-hour format" (0~24시 다이얼, 15°/시간)
      setHand(sub6HourHand, ((lDate.getHours() % 24) + lDate.getMinutes() / 60) * 15, 485, 876);
      setHand(sub6MinHand, lDate.getMinutes() * 6, 485, 876);

      // 9시 서브다이얼 (296, 690): 기본 TME 시 오늘 요일(S·M·T·W·T·F·S, 시계 방향)
      setHand(sub9Hand, WEEKDAY_ANGLES[hDate.getDay()] || 234.2, 296, 690);
      // 3시 서브다이얼 (676, 683): 기본 TME 위치 (12시 방향 0도)
      setHand(sub3Hand, 0, 676, 683);
    }

    setInterval(updateLiveClocks, 1000);
    updateLiveClocks();

    /* ── F950 공식 매뉴얼 117p 전체 기능 카탈로그 (4개 카테고리, 16개 기능)
       시계 방향 각도(12시=0°)는 공식 매뉴얼 도면 실측값:
       요일 Sun 234.2° → Sat 342.1° · OK 17.6° · NO 342.1° · RX-TME 312.1° · RX-GPS 46.5°
       ALM ON 234° / ALM OFF 216° · DST ON 210.5° / OFF 147°
       배터리 Lv.4 10.5° / Lv.3 35.5° / Lv.2 60° / Lv.1 84° / Lv.0 108.5°
       빛 발전량 Lv.0 0° ~ Lv.6 180° (30° 간격)
       모드 바늘 TME 0° · CHR 60° · ALM 122° · LLI 181° · SET 240° · UTC 300° ── */
    const FEATURES = {
      sat: [
        {
          id: 'gps',
          name: 'GPS 위치+시간',
          key: 'B 2초',
          desc: '현재 위치 타임존 + 시각 자동 수신 (30초~2분)',
          steps: [
            { hw: 'B', crown: 0, mode: 'RX-GPS', sec: ANG.RX_GPS, s9day: true, s3: ANG.MODE_TME, dur: 1700,
              cap: '1단계: TME(또는 UTC) 모드·용두 0단에서 B버튼(2시)을 2초 이상 꾹 누르면 초침이 RX-GPS(1~2시, 46.5°=7.75초)로 이동합니다. 손을 떼면 수신이 시작됩니다.' },
            { hw: null, crown: 0, mode: 'SYNCING', sec: ANG.RX_GPS, s9day: true, s3: ANG.MODE_TME, dur: 1900,
              cap: '2단계: GPS 위성 4기 이상에서 위치(경·위도)와 시각을 30초~2분간 수신합니다. 수신 중에는 초침이 RX-GPS에 머뭅니다.' },
            { hw: null, crown: 0, mode: 'TME · {HC}', sec: 126, s9day: true, s3: ANG.MODE_TME, dur: 2000,
              cap: '3단계: 수신이 끝나면 초침이 새로 설정된 타임존({HC} = {HS}초, {HA}°)을 가리킨 뒤 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'rxtime',
          name: '초고속 시간 수신',
          key: 'A 2초',
          desc: '3~30초 만에 시간만 빠르게 동기화',
          steps: [
            { hw: 'A', crown: 0, mode: 'RX-TME', sec: ANG.RX_TME, s9day: true, s3: ANG.MODE_TME, dur: 1500,
              cap: '1단계: TME(또는 UTC)·용두 0단에서 A버튼(4시)을 2초 이상 꾹 누르면 초침이 RX-TME(10~11시, 312°=-48°, 52초)로 이동합니다.' },
            { hw: null, crown: 0, mode: 'TME · OK', sec: ANG.OK, s9day: true, s3: ANG.MODE_TME, dur: 1900,
              cap: '2단계: 약 3~30초 만에 시간·달력을 수신하고 초침이 결과 OK(17.6° = 12시 바로 오른쪽)를 가리킨 뒤 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'leap',
          name: '윤초(Leap Second) 수신',
          key: 'A 7초',
          desc: '윤초 데이터 포함 강제 위성 수신 (36초~13분)',
          steps: [
            { hw: 'A', crown: 0, mode: '7초 유지', sec: ANG.RX_TME, s9day: true, s3: ANG.MODE_TME, dur: 1600,
              cap: '1단계: TME(또는 UTC)·용두 0단에서 A버튼(4시)을 7초 이상 꾹 누릅니다. 초침이 RX-TME(312°)를 가리킨 뒤 한 바퀴 더 회전합니다.' },
            { hw: null, crown: 0, mode: 'RX-TME', sec: ANG.RX_TME, s9day: true, s3: ANG.MODE_TME, dur: 1700,
              cap: '2단계: 초침이 한 바퀴 돌아 다시 RX-TME(312°)를 가리키면 손을 뗍니다. 윤초 수신이 시작됩니다(약 36초~13분).' },
            { hw: null, crown: 0, mode: 'TME · OK', sec: ANG.OK, s9day: true, s3: ANG.MODE_TME, dur: 1700,
              cap: '3단계: 수신이 끝나면 초침이 결과 OK(17.6°)를 가리킨 뒤 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'autorx',
          name: '자동 위성 수신',
          key: '자동',
          desc: '6일 이상 미수신 + 햇빛 20초 → 스스로 시간 수신',
          steps: [
            { hw: null, crown: 0, mode: 'AUTO RX 대기', sec: NOW_SEC_ANGLE, s9day: true, s3: ANG.MODE_TME, dur: 2200,
              cap: '1단계(자동): 다음이 모두 맞으면 손대지 않아도 스스로 수신합니다 — ① 6일 이상 위성 신호를 못 받았고 ② 다이얼에 강한 직사광선이 20초 이상 닿고 ③ 용두 0단·모드 TME(또는 UTC) ④ 홈 타임이 06:00~18:00 ⑤ 초침이 2초 운침이 아닐 때.' },
            { hw: null, crown: 0, mode: 'RX-TME', sec: ANG.RX_TME, s9day: true, s3: ANG.MODE_TME, dur: 2100,
              cap: '2단계(자동): 초침이 RX-TME(312°)로 이동해 시간을 자동 수신합니다. 수신 중에는 초침이 그 자리에 머뭅니다.' },
            { hw: null, crown: 0, mode: 'TME · OK', sec: ANG.OK, s9day: true, s3: ANG.MODE_TME, dur: 2000,
              cap: '3단계(자동): 수신이 끝나면 초침이 OK(17.6°)를 잠깐 가리킨 뒤 초 표시로 돌아갑니다. 자동 수신을 끄려면 모드를 TME·UTC가 아닌 다른 모드로 두면 됩니다.' }
          ]
        },
        {
          id: 'rxres',
          name: '수신 결과 확인',
          key: 'TME+A 1회',
          desc: '초침이 직전 수신 결과 OK(17.6°)/NO(342.1°) 표시',
          steps: [
            { hw: 'A', crown: 0, mode: 'RX RESULT', sec: ANG.OK, s9day: true, s3: ANG.MODE_TME, dur: 1900,
              cap: '1단계: TME(또는 UTC) 모드·용두 0단에서 A버튼(4시)을 1번 누르면 초침이 직전 수신 결과를 가리킵니다. OK = 17.6°(12시 바로 오른쪽), NO = 342.1°(12시 바로 왼쪽).' },
            { hw: null, crown: 0, mode: 'TME', sec: ANG.OK, s9day: true, s3: ANG.MODE_TME, dur: 1500,
              cap: '2단계: 결과는 최근 6일간 저장되며 그 뒤에는 NO를 가리킵니다. A를 다시 누르거나 10초 뒤 자동으로 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'swap',
          name: '홈·로컬 교체',
          key: 'A+B 1회',
          desc: '메인 시계 · 6시 듀얼타임 즉시 스왑',
          steps: [
            { hw: 'AB', crown: 0, mode: 'SWAP', sec: NOW_SEC_ANGLE, s9day: true, s3: ANG.MODE_TME, dur: 1400,
              cap: '1단계: TME(또는 LLI)·용두 0단에서 A·B 버튼을 동시에 짧게 한 번 누릅니다. 확인음과 함께 시각이 바뀝니다.' },
            { hw: null, crown: 0, mode: 'TME', action: 'swap', dur: 2100,
              cap: '2단계: 메인 시·분침과 6시 듀얼타임이 교차 회전하며 홈·로컬 시각이 바뀝니다. 날짜·요일도 새 홈타임 기준으로 바뀝니다.' }
          ]
        }
      ],
      set: [
        {
          id: 'world',
          name: '39도시 수동 변경',
          key: '용두 2단',
          desc: 'TME/LLI 용두 2단 회전으로 타임존 선택 (초침 = 도시 코드)',
          steps: [
            { hw: 'C', crown: 2, mode: 'CITY SET', sec: 126, s9dst: true, s3: ANG.MODE_TME, dur: 1600,
              cap: '1단계: TME(또는 LLI) 모드에서 용두를 2단까지 빼면 초침이 현재 홈 도시 코드({HC}, {HS}초={HA}°)를 가리키고 9시 바늘은 서머타임 설정을 보여줍니다.' },
            { hw: 'BC', crown: 2, mode: 'LON (UTC+0)', sec: 0, s9dst: true, s3: ANG.MODE_TME, dur: 1800,
              cap: '2단계: 용두를 돌려 원하는 도시 코드에 맞춥니다(예: LON = 0초, PAR = 2초, NYC = 50초). B버튼을 누르면 로컬 타임존 설정으로 바뀝니다.' },
            { hw: null, crown: 0, mode: 'TME', sec: NOW_SEC_ANGLE, s9day: true, s3: ANG.MODE_TME, dur: 1500,
              cap: '3단계: 용두를 0단으로 밀어 넣으면 선택한 도시의 시각이 적용되고 초침이 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'setmode',
          name: '수동 시각·달력',
          key: 'SET+용두2단',
          desc: 'A로 시·분 → 날짜 → 연·월 → 요일 선택 후 용두로 조정',
          steps: [
            { hw: 'C', crown: 1, mode: 'SET 준비', s3: ANG.MODE_SET, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼면 초침이 30초에서 멈춥니다. 용두를 돌려 3시 모드 바늘을 SET에 맞춥니다.' },
            { hw: 'C', crown: 2, mode: 'SET 2단', s3: ANG.MODE_SET, sec: 180, s9day: true, dur: 1400,
              cap: '2단계: 용두를 2단까지 빼면 초침이 멈춥니다.' },
            { hw: 'A', crown: 2, mode: 'SET 보정', s3: ANG.MODE_SET, s9day: true, dur: 1700,
              cap: '3단계: A버튼(4시)을 2초 이상 누르고 있으면 분침이 살짝 움직이며 시각·달력 보정 모드가 됩니다.' },
            { hw: 'AC', crown: 2, mode: 'SET 대상 선택', s3: ANG.MODE_SET, s9day: true, dur: 1800,
              cap: '4단계: A버튼을 누를 때마다 대상이 시·분 → 날짜 → 연·월 → 요일 순으로 바뀝니다. 용두를 돌려 맞추고(연·월은 초침으로 표시) 시보에 맞춰 용두를 0단으로 넣습니다.' },
            { hw: null, crown: 0, mode: 'TME', s3: ANG.MODE_TME, sec: NOW_SEC_ANGLE, s9day: true, dur: 1400,
              cap: '5단계: 용두를 1단으로 빼서 3시 모드 바늘을 TME로 돌린 뒤, 용두를 0단으로 넣으면 초침이 초 표시로 돌아오며 완료됩니다.' }
          ]
        },
        {
          id: 'dst',
          name: '서머타임 (DST)',
          key: '용두2단+A',
          desc: '9시 바늘 ON 210.5° / OFF 147° · 시침 ±1시간',
          steps: [
            { hw: 'C', crown: 2, mode: 'DST 확인', sec: 126, s3: ANG.MODE_TME, s9dst: true, dur: 1700,
              cap: '1단계: TME(또는 LLI) 모드에서 용두를 2단 빼면 9시 기능 바늘이 홈 타임의 서머타임(DST) 설정을 보여줍니다. ON = 210.5°(약 7시), OFF = 147°(약 5시).' },
            { hw: 'AC', crown: 2, mode: 'DST 전환', sec: 126, s3: ANG.MODE_TME, s9dst: true, action: 'dstToggle', dur: 1900,
              cap: '2단계: A버튼(4시)을 누를 때마다 DST ON / OFF가 바뀝니다. ON이면 홈 타임 시각이 +1시간 됩니다.' },
            { hw: 'ABC', crown: 2, mode: 'DST 로컬', sec: 126, s3: ANG.MODE_TME, s9dst: true, dur: 1600,
              cap: '3단계: B버튼(2시)을 누르면 대상이 로컬 타임으로 바뀌고(분침이 살짝 움직임), A버튼으로 로컬의 DST를 따로 켜고 끕니다.' },
            { hw: null, crown: 0, mode: 'TME', sec: NOW_SEC_ANGLE, s3: ANG.MODE_TME, s9day: true, dur: 1500,
              cap: '4단계: 용두를 0단으로 넣으면 서머타임 설정이 적용된 시각으로 돌아갑니다.' }
          ]
        },
        {
          id: 'utc',
          name: 'UTC 모드',
          key: '용두 1단 → UTC',
          desc: '6시 듀얼타임이 항상 UTC를 표시',
          steps: [
            { hw: 'C', crown: 1, mode: 'UTC 준비', s3: ANG.MODE_UTC, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼면 초침이 30초에서 멈춥니다. 용두를 돌려 3시 모드 바늘을 UTC에 맞춥니다.' },
            { hw: null, crown: 0, mode: 'UTC', s3: ANG.MODE_UTC, sec: NOW_SEC_ANGLE, s9day: true, s6h: UTC_H_ANG, s6m: UTC_M_ANG, dur: 2000,
              cap: '2단계: 용두를 0단으로 넣으면 6시 듀얼타임이 항상 UTC 시각을 24시간 형식으로 표시합니다. 홈타임·날짜·요일은 그대로입니다.' }
          ]
        },
        {
          id: 'rollover',
          name: '롤오버 번호',
          key: 'SET+B 7초',
          desc: 'GPS 주(週) 번호 세대 확인 · 2026년은 1세대',
          steps: [
            { hw: 'C', crown: 1, mode: 'SET 준비', s3: ANG.MODE_SET, sec: 180, s9day: true, dur: 1600,
              cap: '1단계: 용두를 1단 뽑아 3시 모드 바늘을 SET에 맞춘 뒤, 용두를 2단까지 뽑으면 초침이 멈춥니다.' },
            { hw: 'B', crown: 2, mode: '롤오버 확인', s3: ANG.MODE_SET, s9day: true, dur: 2200,
              cap: '2단계: B버튼(2시)을 2초 이상 누르면 초침·분침이 윤년 설정을, 이어 7초 이상 누르면 초침이 현재 롤오버 번호(0~5)를 가리킵니다. 2026년 지금은 1세대(2019-07-04~2038-11-21)입니다.' },
            { hw: null, crown: 0, mode: 'TME 복귀', sec: NOW_SEC_ANGLE, s3: ANG.MODE_TME, s9day: true, dur: 1700,
              cap: '3단계: 롤오버 번호는 보통 자동으로 갱신되므로 일반 사용에서는 볼 필요가 없습니다. 용두를 1단으로 한 칸 넣어 3시 모드 바늘을 TME로 돌린 뒤, 용두를 0단으로 넣어 마칩니다.' }
          ]
        }
      ],
      measure: [
        {
          id: 'chrono',
          name: '스톱워치 (CHR)',
          key: 'CHR+B/A',
          desc: 'B 시작·정지 · A 리셋 · 9시 1/20초(정지 중) · 6시 24시계',
          steps: [
            { hw: 'C', crown: 1, mode: 'CHR 준비', s3: ANG.MODE_CHR, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼면 초침이 30초에서 멈춥니다. 용두를 돌려 3시 모드 바늘을 CHR에 맞춥니다.' },
            { hw: 'C', crown: 0, mode: 'CHR 0.00', s3: ANG.MODE_CHR, sec: 0, s9: 0, s6h: 0, s6m: 0, dur: 1500,
              cap: '2단계: 용두를 0단으로 넣으면 크로노그래프 바늘이 0.00초를 가리킵니다. (용두를 빼면 측정이 정지·리셋됩니다.)' },
            { hw: 'B', crown: 0, mode: 'CHR 계측', s3: ANG.MODE_CHR, chronoRun: true, dur: 2800,
              cap: '3단계: B버튼(2시)으로 시작/정지! 메인 초침은 크로노 초, 6시 듀얼타임은 크로노 분·시를 표시합니다.' },
            { hw: 'B', crown: 0, mode: 'CHR 정지', s3: ANG.MODE_CHR, chronoStop: true, s9: 126, dur: 1900,
              cap: '4단계: B버튼을 다시 누르면 정지합니다. 정지 중에만 9시 기능 바늘이 1/20초를 표시합니다(예: 0.35초 = 126°).' },
            { hw: 'A', crown: 0, mode: 'CHR 리셋', s3: ANG.MODE_CHR, chronoStop: true, sec: 0, s9: 0, s6h: 0, s6m: 0, dur: 1600,
              cap: '5단계: 정지 후 A버튼(4시)을 누르면 모든 크로노 바늘이 0.00으로 리셋됩니다.' }
          ]
        },
        {
          id: 'alarm',
          name: '알람 확인·설정',
          key: 'ALM+A / 용두2단',
          desc: 'A로 ON 234° / OFF 216° 표시 · 용두2단 시각 설정',
          steps: [
            { hw: 'C', crown: 1, mode: 'ALM 준비', s3: ANG.MODE_ALM, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼면 초침이 30초에서 멈춥니다. 용두를 돌려 3시 모드 바늘을 ALM에 맞춥니다.' },
            { hw: null, crown: 0, mode: 'ALM 확인', s3: ANG.MODE_ALM, sec: NOW_SEC_ANGLE, s9day: true, s6h: 105, s6m: 0, dur: 1700,
              cap: '2단계: 용두를 0단으로 넣으면 6시 다이얼이 현재 알람 시각(07:00)을 24시간 형식으로 보여줍니다.' },
            { hw: 'A', crown: 0, mode: 'ALM 상태', s3: ANG.MODE_ALM, s9day: true, s6h: 105, s6m: 0, secalm: true, dur: 1900,
              cap: '3단계: A버튼(4시)을 누르면 초침이 현재 알람 설정을 가리킵니다. ON = 234°(39초), OFF = 216°(36초). 10초 후 자동으로 초 표시로 돌아갑니다.' },
            { hw: 'AC', crown: 2, mode: 'ALM 설정', s3: ANG.MODE_ALM, sec: 126, s9day: true, s6h: 105, s6m: 0, action: 'almToggle', secalm: true, dur: 2000,
              cap: '4단계: 용두를 2단 빼고 A버튼을 누르면 ALM ON / OFF가 바뀝니다. 용두를 돌려 알람 시각을 맞춘 뒤, 용두를 1단으로 한 칸 넣어 TME 모드로 되돌리고, 다시 용두를 0단으로 넣습니다.' }
          ]
        },
        {
          id: 'almtest',
          name: '알람 소리 테스트',
          key: 'ALM+B 2초',
          desc: '모니터 기능으로 실제 알람 소리 미리 듣기',
          steps: [
            { hw: 'C', crown: 1, mode: 'ALM 준비', s3: ANG.MODE_ALM, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼서 3시 모드 바늘을 ALM에 맞추고, 용두를 0단으로 넣습니다.' },
            { hw: 'B', crown: 0, mode: 'BEEP!', s3: ANG.MODE_ALM, sec: NOW_SEC_ANGLE, s9day: true, s6h: 105, s6m: 0, dur: 2200,
              cap: '2단계: B버튼(2시)을 2초 이상 꾹 누르면 알람 모니터음이 울려 벨소리를 미리 들을 수 있습니다.' },
            { hw: null, crown: 0, mode: 'TME', s3: ANG.MODE_TME, sec: NOW_SEC_ANGLE, s9day: true, dur: 1400,
              cap: '3단계: 용두를 1단 빼서 3시 모드 바늘을 TME로 돌린 뒤 0단으로 넣으면 현재 시각 표시로 복귀합니다.' }
          ]
        },
        {
          id: 'lume',
          name: '야광',
          key: 'Lume',
          desc: '인덱스 12개 · 시·분·초침 · 서브다이얼 바늘 발광',
          steps: [
            { hw: null, crown: 0, lume: true, dur: 2400,
              cap: '1단계: 야광을 켜면 다이얼이 어두워지고 인덱스 12개, 시·분·초침의 야광부, 9시·6시·3시 서브다이얼 바늘의 발광부가 초록빛으로 빛납니다.' },
            { hw: null, crown: 0, lume: false, dur: 1800,
              cap: '2단계: 야광을 끄면 원래 다이얼로 돌아옵니다. 밝은 빛에 충분히 쐬어 두면 어두운 곳에서 빛나고 시간이 지나면 서서히 어두워집니다.' }
          ]
        }
      ],
      status: [
        {
          id: 'battery',
          name: '배터리 잔량 확인',
          key: 'TME+B 1회',
          desc: '9시 바늘 Lv.4 10.5°~Lv.0 108.5° · 초침=홈 도시({HC} {HS}초)',
          steps: [
            { hw: 'B', crown: 0, mode: 'PWR CHECK', s9: 10.5, s3: ANG.MODE_TME, sec: 126, dur: 2200,
              cap: '1단계: TME(또는 UTC)·용두 0단에서 B버튼(2시)을 짧게 1번 누르면 9시 기능 바늘이 잔량 Lv.4(10.5°, 완충)를, 초침은 홈 도시 코드({HC} = {HS}초, {HA}°)를 가리킵니다.' },
            { hw: null, crown: 0, mode: 'PWR CHECK', s9: 10.5, s3: ANG.MODE_TME, sec: 126, dur: 1900,
              cap: '2단계: 잔량 눈금은 Lv.4=10.5° · Lv.3=35.5° · Lv.2=60° · Lv.1=84° · Lv.0=108.5°입니다. B를 다시 누르거나 10초 뒤 자동으로 초 표시로 돌아갑니다.' }
          ]
        },
        {
          id: 'chgwarn',
          name: '충전 경고 (2초 운침)',
          key: '자동',
          desc: '배터리 바닥이면 초침이 2초마다 한 칸씩',
          steps: [
            { hw: null, crown: 0, mode: 'CHARGE WARNING', sec: NOW_SEC_ANGLE, s9: 108.5, s3: ANG.MODE_TME, dur: 1800,
              cap: '1단계(자동): 배터리가 거의 바닥이 되면 초침이 2초에 한 칸씩 움직입니다(2초 운침). 시각·날짜 표시는 그대로 정확합니다.' },
            { hw: null, crown: 0, mode: '2초 운침', action: 'chgTick', s9: 108.5, s3: ANG.MODE_TME, dur: 3600,
              cap: '2단계: 이 상태에서는 위성 수신·위치 취득 같은 기능을 쓸 수 없고, 빛 발전량 확인·세계시 설정·수동 시각 맞추기·올 리셋만 됩니다. 직사광선에 바로 충전하세요.' },
            { hw: null, crown: 0, mode: '충전 필요', sec: NOW_SEC_ANGLE, s9: 108.5, s3: ANG.MODE_TME, dur: 2000,
              cap: '3단계: 충전하지 않고 5일이 지나면 완전히 멈춥니다. 멈춘 뒤 30일이 넘으면 과방전 감지로 충전이 안 되니 빛이 드는 곳에 두세요.' }
          ]
        },
        {
          id: 'powersave',
          name: '파워 세이브',
          key: '자동',
          desc: '오래 어두우면 시·분·초침 자동 정지 (내부 시각 유지)',
          steps: [
            { hw: null, crown: 0, mode: 'POWER SAVE', sec: NOW_SEC_ANGLE, s9day: true, s3: ANG.MODE_TME, dur: 1800,
              cap: '1단계(자동): 다이얼에 오랫동안 빛이 닿지 않으면 시·분·초침이 자동으로 멈춥니다. 내부 회로는 계속 돌아 시각·달력은 정확히 유지되고, 이 상태에서는 알람도 울리지 않습니다.' },
            { hw: null, crown: 0, mode: 'POWER SAVE', freeze: true, s3: ANG.MODE_TME, dur: 2400,
              cap: '2단계: 바늘이 멈춰 있어도 시간은 계속 흐르고 있습니다. 용두를 1·2단으로 빼면 파워 세이브는 작동하지 않습니다.' },
            { hw: null, crown: 0, mode: 'TME 복귀', unfreeze: true, sec: NOW_SEC_ANGLE, s9day: true, s3: ANG.MODE_TME, dur: 1800,
              cap: '3단계: 빛을 받아 발전이 시작되거나 버튼을 누르면 파워 세이브가 풀리고 바늘이 현재 시각으로 즉시 돌아옵니다.' }
          ]
        },
        {
          id: 'lli',
          name: '빛 발전량 (LLI)',
          key: 'LLI+B 1회',
          desc: '초침이 12시~6시(Lv.0~6, 30° 간격) 빛 발전량 표시',
          steps: [
            { hw: 'C', crown: 1, mode: 'LLI 준비', s3: ANG.MODE_LLI, sec: 180, s9day: true, dur: 1400,
              cap: '1단계: 용두를 1단 빼면 초침이 30초에서 멈춥니다. 용두를 돌려 3시 모드 바늘을 LLI에 맞춥니다.' },
            { hw: null, crown: 0, mode: 'LLI', s3: ANG.MODE_LLI, sec: NOW_SEC_ANGLE, s9: 10.5, dur: 1500,
              cap: '2단계: 용두를 0단으로 넣으면 9시 기능 바늘이 현재 충전 잔량(파워 리저브 레벨)을 가리킵니다.' },
            { hw: 'B', crown: 0, mode: 'LLI Lv.5', s3: ANG.MODE_LLI, sec: 150, s9: 10.5, dur: 2100,
              cap: '3단계: B버튼(2시)을 누르면 초침이 빛 발전량 레벨을 가리킵니다. Lv.0=0°(12시)부터 Lv.6=180°(6시)까지 30° 간격, 예: Lv.5 = 150°(5시 방향). 30초 후 자동 복귀.' }
          ]
        },
        {
          id: 'refpos',
          name: '기준 위치 점검·보정',
          key: 'CHR+용두2단+A',
          desc: '모든 바늘 12시(0시)·기능침 0.0 정렬 검증',
          steps: [
            { hw: 'AC', crown: 2, mode: 'REF POS', mh: 0, mm: 0, sec: 0, s9: 0, s6h: 0, s6m: 0, s3: ANG.MODE_CHR, dur: 2300,
              cap: '1단계: CHR 모드에서 용두를 2단 빼면 초침·기능침·듀얼타임이 0 위치로 이동해 멈춥니다. 이어 A버튼(4시)을 길게 누르면 모든 바늘과 날짜가 현재 기준 위치로 이동합니다.' },
            { hw: null, crown: 0, mode: 'TME · 복귀', s3: ANG.MODE_TME, s9day: true, dur: 1600,
              cap: '2단계: 기준 위치가 맞으면 용두를 1단으로 한 칸 넣어 3시 모드 바늘을 TME로 돌린 뒤 용두를 0단으로 넣어 돌아갑니다. 틀리면 A버튼으로 대상(기능침·날짜 → 듀얼타임 → 시·분침 → 초침)을 골라 용두로 보정한 뒤, 같은 순서(1단 → TME → 0단)로 돌아갑니다.' }
          ]
        },
        {
          id: 'allreset',
          name: '전체 공장초기화 (All Reset)',
          key: 'CHR+용두2단+AB 4초',
          desc: '모든 설정 초기화 후 기준 위치 보정 모드로 진입',
          steps: [
            { hw: 'ABC', crown: 2, mode: 'ALL RESET', mh: 0, mm: 0, sec: 0, s9: 0, s6h: 0, s6m: 0, s3: ANG.MODE_CHR, dur: 2200,
              cap: '1단계: CHR 모드에서 용두를 2단 뺀 상태에서 A·B 버튼을 동시에 4초 이상 누른 뒤 뗍니다.' },
            { hw: null, crown: 2, mode: 'RESET 완료', sound: 'alarm', mh: 0, mm: 0, sec: 30, s9: 0, s6h: 0, s6m: 0, s3: ANG.MODE_CHR, dur: 2200,
              cap: '2단계: 떼면 알람음과 함께 기준 위치로 이동·초기화됩니다 — 달력: 윤년 1월(초침 5초=30°), 세계시: LON, 수신 결과: NO, DST: OFF, 알람: OFF·0:00.' },
            { hw: null, crown: 0, mode: 'REF POS 보정', mh: 0, mm: 0, sec: 0, s9: 0, s6h: 0, s6m: 0, s3: ANG.MODE_CHR, dur: 1900,
              cap: '3단계: 초기화 후에는 기준 위치 보정 모드가 됩니다. A버튼으로 대상을 골라 용두로 기준 위치를 보정하고, 이어서 세계시(월드타임)를 다시 설정합니다.' }
          ]
        }
      ]
    };

    function renderFeatGrid() {
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.renderFeatGrid(); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.renderFeatGrid(); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.renderFeatGrid(); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.renderFeatGrid(); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.renderFeatGrid(); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.renderFeatGrid(); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.renderFeatGrid(); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.renderFeatGrid(); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.renderFeatGrid(); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.renderFeatGrid(); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.renderFeatGrid(); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.renderFeatGrid(); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.renderFeatGrid(); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.renderFeatGrid(); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.renderFeatGrid(); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.renderFeatGrid(); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.renderFeatGrid(); return; }
      const list = FEATURES[activeCat] || [];
      const grid = document.getElementById('featGrid');
      const sw = t('stepsWord');
      grid.innerHTML = list.map(f => {
        const fx = FEATX[lang] && FEATX[lang][f.name];
        const n = (f.steps || []).length;
        const isRun = activeDemoId === f.id;
        const cur = isRun ? Math.min(n - 1, Math.max(0, demoIndex)) : -1;
        const dots = (f.steps || []).map((_, i) => `<i class="${isRun && i === cur ? 'on' : ''}"></i>`).join('<b class="sdash"></b>');
        const stxt = isRun ? stepLabel(cur + 1, n, stepStatus(f.id, cur)) : `${n} ${sw}`;
        return `
        <button class="feat-btn ${isRun ? 'running' : ''}" onclick="startDemo('${f.id}')">
          <div class="feat-top">
            <span class="feat-name">${tFeat(f.name)}</span>
            <span class="feat-key">${fillHomeTokens(fx ? fx[0] : f.key)}</span>
          </div>
          <div class="feat-desc">${fillHomeTokens(fx ? fx[1] : f.desc)}</div>
          <div class="feat-stepdots ${isRun ? 'live' : ''}"><span class="sdots">${dots}</span><span class="stxt">${stxt}</span></div>
        </button>
      `; }).join('');
    }
    renderFeatGrid();

    function selectCat(cat, btn) {
      activeCat = cat;
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      if (btn) btn.classList.add('active');
      renderFeatGrid();
    }

    function applyStep(st) {
      overrideHands = true;
      lightHardware(st.hw || null);
      const _prevCrown = crownStep; /* v69: 용두 단수 변화(뽑기/넣기) 감지 — setCrownVisual 전 값 */
      setCrownVisual(st.crown || 0);
      modeBadge.textContent = 'MODE · ' + fillHomeTokens(tMode(st.mode || 'TME'));
      if (typeof st.lume === 'boolean') { if (lumeOn !== st.lume) toggleLume(); } /* v64 M11: F950 야광 카드 */
      /* v69: 자동 시연 단계 전환 소리 기준을 기계식 5종과 100% 통일 —
         버튼(hw)·용두 단수 변화(뽑기/넣기)·조작 액션(swap/dstToggle/almToggle/almOn)·크로노 단계에서 '딸깍' 1회.
         알람 톤 단계(BEEP!/sound==='alarm')는 중복 클릭 없이 '삐-삐-'만 1회.
         소리 OFF(soundOn===false)면 f950Click 내부 가드로 0회. */
      if (st.mode === 'BEEP!' || st.sound === 'alarm') f950Click('alarm'); /* v64 M2: 알람 모니터 톤(삐-삐-) · v66 #11: 초기화 시연 2단계 확인음 */
      else if (st.hw || (typeof st.crown === 'number' && st.crown !== _prevCrown) || st.chronoRun || st.chronoStop || st.action === 'swap' || st.action === 'dstToggle' || st.action === 'almToggle' || st.action === 'almOn') f950Click('click'); /* v69: 일반 시연 단계 전환 클릭음 — 기계식 5종 applyStep clickFeedback 과 동일 기준 */

      if (st.mode && (st.mode.includes('SYNC') || st.mode.includes('RX-'))) hdrDot.classList.add('syncing');
      else hdrDot.classList.remove('syncing');

      if (st.freeze) handsFrozen = true;
      if (st.unfreeze) handsFrozen = false;
      if (st.action === 'chgTick') startChgTick(st.dur || 3600);

      if (st.action === 'swap') {
        const tO = homeOffset; homeOffset = localOffset; localOffset = tO;
        const tN = homeName; homeName = localName; localName = tN;
        const tD = dstOn; dstOn = localDstOn; localDstOn = tD;
        const swapHit = CITIES.find(c => c.off === localOffset);
        if (swapHit) localCityKey = swapHit.key;
        /* v34: 시연 중에는 saveState() 금지 — 종료 시 demoSavedState로 복원 */
        syncLocalUI();
        overrideHands = false;
        updateLiveClocks();
        overrideHands = true;
      } else if (st.action === 'almOn') {
        alarmOn = true;
        updateLiveClocks();
      } else if (st.action === 'almToggle') {
        alarmOn = !alarmOn;
        updateLiveClocks();
      } else if (st.action === 'dstToggle') {
        dstOn = !dstOn;
        overrideHands = false;
        updateLiveClocks();
        overrideHands = true;
      }

      if (typeof st.mh === 'number') setHand(mainHourHand, st.mh, 485, 678);
      if (typeof st.mm === 'number') setHand(mainMinHand, st.mm, 485, 678);
      if (typeof st.sec === 'number') {
        mainSecHand.classList.remove('hand-tick');
        mainSecHand.classList.add('hand-anim');
        setHand(mainSecHand, st.sec, 485, 678);
      }
      if (typeof st.s9 === 'number') setHand(sub9Hand, st.s9, 296, 690);
      if (typeof st.s6h === 'number') setHand(sub6HourHand, st.s6h, 485, 876);
      if (typeof st.s6m === 'number') setHand(sub6MinHand, st.s6m, 485, 876);
      if (typeof st.s3 === 'number') setHand(sub3Hand, st.s3, 676, 683);
      // 상태에 따라 달라지는 바늘(동적): DST ON/OFF · ALARM ON/OFF
      if (st.s9day) setHand(sub9Hand, homeDayAngle(), 296, 690);
      if (st.s9dst) setHand(sub9Hand, dstOn ? ANG.DST_ON : ANG.DST_OFF, 296, 690);
      if (st.secalm) setHand(mainSecHand, alarmOn ? ANG.ALM_ON : ANG.ALM_OFF, 485, 678);

      if (st.chronoRun) {
        clearInterval(chronoTimer);
        chronoSec = 0;
        // 매뉴얼: 1/20초는 크로노그래프 "정지 중에만" 표시 → 주행 중에는 0.0에 둔다
        setHand(sub9Hand, 0, 296, 690);
        chronoTimer = setInterval(() => {
          chronoSec += 1;
          setHand(mainSecHand, (chronoSec % 60) * 6, 485, 678);
          setHand(sub6MinHand, (chronoSec / 60) * 6, 485, 876);
          setHand(sub6HourHand, ((chronoSec / 3600) % 24) * 15, 485, 876);
        }, 120 * speedMul);
      }
      if (st.chronoStop) {
        clearInterval(chronoTimer);
      }
    }

    function scheduleNextStep() {
      clearTimeout(demoTimer); clearTimeout(demoDoneT);
      if (demoPaused || demoIndex < 0 || demoIndex >= demoSteps.length) return;
      const st = demoSteps[demoIndex];
      const myGen = demoGen;
      demoTimer = setTimeout(() => {
        if (myGen !== demoGen) return;
        if (demoIndex + 1 < demoSteps.length) {
          demoIndex += 1;
          showCurrentStep();
          scheduleNextStep();
        } else {
          // 시연 완료 후 1.2초 뒤 실시간 시계 복귀 (v77 M09: 세대 토큰 일치 시에만)
          demoStepPill.dataset.done = '1';
          setDemoPillText(t('doneWord'));
          demoDoneT = setTimeout(() => {
            if (myGen === demoGen && demoIndex === demoSteps.length - 1 && !demoPaused) resetToLive();
          }, 1200 * speedMul);
        }
      }, (st.dur || 1600) * speedMul);
    }

    function showCurrentStep() {
      const st = demoSteps[demoIndex];
      demoStepPill.dataset.done = '';
      setDemoPillText(demoPillWord());
      demoCaption.textContent = capOf(activeDemoId, demoIndex);
      const _lf = findFeature(activeDemoId);
      setLeftNote(stepLabel(demoIndex + 1, demoSteps.length, ''), _lf ? tFeat(_lf.name) : '');
      applyStep(st);
      renderFeatGrid();
    }

    function startDemo(id) {
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.startDemo(id); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.startDemo(id); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.startDemo(id); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.startDemo(id); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.startDemo(id); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.startDemo(id); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.startDemo(id); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.startDemo(id); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.startDemo(id); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.startDemo(id); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.startDemo(id); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.startDemo(id); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.startDemo(id); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.startDemo(id); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.startDemo(id); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.startDemo(id); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.startDemo(id); return; }
      let found = null;
      Object.values(FEATURES).forEach(arr => {
        const hit = arr.find(x => x.id === id);
        if (hit) found = hit;
      });
      if (!found) return;
      if (!demoSavedState) demoSavedState = snapshotDemoState(); /* v34: 시연 진입 시 실제 상태 스냅샷(재시작 시 최초 스냅샷 유지) */

      clearTimeout(demoTimer); clearTimeout(demoDoneT); demoGen += 1;
      clearInterval(chronoTimer);
      activeDemoId = found.id;
      demoSteps = found.steps;
      demoIndex = 0;
      demoPaused = false;
      setPlayIcon(false);
      demoTitle.textContent = demoTitleText(found);
      renderFeatGrid();
      showCurrentStep();
      scheduleNextStep();
    }

    function togglePlayPause() {
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.togglePlayPause(); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.togglePlayPause(); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.togglePlayPause(); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.togglePlayPause(); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.togglePlayPause(); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.togglePlayPause(); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.togglePlayPause(); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.togglePlayPause(); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.togglePlayPause(); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.togglePlayPause(); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.togglePlayPause(); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.togglePlayPause(); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.togglePlayPause(); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.togglePlayPause(); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.togglePlayPause(); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.togglePlayPause(); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.togglePlayPause(); return; }
      if (!activeDemoId) return;
      demoPaused = !demoPaused;
      setPlayIcon(demoPaused);
      if (demoPaused) {
        clearTimeout(demoTimer); clearTimeout(demoDoneT);
        clearInterval(chronoTimer);
      } else {
        scheduleNextStep();
      }
    }

    function stepDemo(delta) {
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.stepDemo(delta); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.stepDemo(delta); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.stepDemo(delta); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.stepDemo(delta); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.stepDemo(delta); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.stepDemo(delta); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.stepDemo(delta); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.stepDemo(delta); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.stepDemo(delta); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.stepDemo(delta); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.stepDemo(delta); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.stepDemo(delta); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.stepDemo(delta); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.stepDemo(delta); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.stepDemo(delta); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.stepDemo(delta); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.stepDemo(delta); return; }
      if (!activeDemoId || !demoSteps.length) return;
      clearTimeout(demoTimer); clearTimeout(demoDoneT); demoGen += 1;
      clearInterval(chronoTimer);
      demoPaused = true;
      setPlayIcon(true);
      demoIndex = Math.max(0, Math.min(demoSteps.length - 1, demoIndex + delta));
      showCurrentStep();
    }

    function setSpeed(mul, btn) {
      speedMul = mul;
      document.querySelectorAll('.sp-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.setSpeed(mul); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.setSpeed(mul); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.setSpeed(mul); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.setSpeed(mul); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.setSpeed(mul); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.setSpeed(mul); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.setSpeed(mul); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.setSpeed(mul); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.setSpeed(mul); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.setSpeed(mul); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.setSpeed(mul); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.setSpeed(mul); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.setSpeed(mul); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.setSpeed(mul); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.setSpeed(mul); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.setSpeed(mul); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.setSpeed(mul); return; }
      if (activeDemoId && !demoPaused) scheduleNextStep();
    }
    /* v32: 속도 1탭 순환 — 보통(1x) → 빠름(1.5x) → 느림(0.6x) → 보통 (드롭다운 팝업 없음) */
    const SPEED_CYCLE = [
      { mul: 1.0, key: 'spNormal' },
      { mul: 0.667, key: 'spFast' },
      { mul: 1.667, key: 'spSlow' }
    ];
    let speedCycleIdx = 0;
    function syncSpeedCycleUI() {
      const s = SPEED_CYCLE[speedCycleIdx] || SPEED_CYCLE[0];
      const tx = document.getElementById('speedCycleTx');
      if (tx) tx.textContent = t(s.key);
      const b = document.getElementById('speedCycleBtn');
      if (b) b.setAttribute('title', t(s.key));
    }
    function cycleSpeed() {
      speedCycleIdx = (speedCycleIdx + 1) % SPEED_CYCLE.length;
      const s = SPEED_CYCLE[speedCycleIdx];
      setSpeed(s.mul);
      syncSpeedCycleUI();
    }

    function resetToLive() {
      if (activeWatchId === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) { SPB.resetLive(); return; }
      if (activeWatchId === 'sub' && typeof SUB !== 'undefined' && SUB.ready) { SUB.resetLive(); return; }
      if (activeWatchId === 'moon' && typeof MOON !== 'undefined' && MOON.ready) { MOON.resetLive(); return; }
      if (activeWatchId === 'royal' && typeof RO !== 'undefined' && RO.ready) { RO.resetLive(); return; }
      if (activeWatchId === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) { CAR.resetLive(); return; }
      if (activeWatchId === 'dw5600' && typeof DW !== 'undefined' && DW.ready) { DW.resetLive(); return; }
      if (activeWatchId === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) { PEPSI.resetLive(); return; }
      if (activeWatchId === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) { SNOW.resetLive(); return; }
      if (activeWatchId === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) { NAUT.resetLive(); return; }
      if (activeWatchId === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) { TANK.resetLive(); return; }
      if (activeWatchId === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) { MARK.resetLive(); return; }
      if (activeWatchId === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) { NAV.resetLive(); return; }
      if (activeWatchId === 'bb58' && typeof BB !== 'undefined' && BB.ready) { BB.resetLive(); return; }
      if (activeWatchId === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) { SMP.resetLive(); return; }
      if (activeWatchId === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) { OVS.resetLive(); return; }
      if (activeWatchId === 'reverso' && typeof REV !== 'undefined' && REV.ready) { REV.resetLive(); return; }
      if (activeWatchId === 'longines' && typeof LNG !== 'undefined' && LNG.ready) { LNG.resetLive(); return; }
      clearTimeout(demoTimer); clearTimeout(demoDoneT); demoGen += 1;
      clearInterval(chronoTimer);
      clearInterval(chgTimer);
      handsFrozen = false;
      if (lumeOn) toggleLume(); /* v64 S4: LIVE 복귀 시 야광 자동 OFF */
      activeDemoId = null;
      demoSteps = [];
      demoIndex = -1;
      demoPaused = false;
      overrideHands = false;
      setPlayIcon(false);
      lightHardware(null);
      setCrownVisual(0);
      hdrDot.classList.remove('syncing');
      mainSecHand.classList.remove('hand-anim');
      mainSecHand.classList.add('hand-tick');
      modeBadge.textContent = 'MODE · TME';
      demoTitle.textContent = t('liveTitle');
      demoStepPill.dataset.done = '';
      setDemoPillText(t('livePill'));
      demoCaption.textContent = t('capIdle');
      setLeftNote(t('livePill'), t('liveTitle'));
      restoreF950DeviceState(); /* v60: 시연·조작을 빠져나오면 기기 현재 시간대 기본값(홈·로컬·DST OFF·알람 OFF)으로 복원 */
      renderFeatGrid();
      updateLiveClocks();
    }
    function hotspotA(long) {
      /* v68 #22: 규칙표(demoOnlyInGuide·hotspotInAdjust) 분기 — 조작/수동에서는 1회 동작, 가이드에서만 자동 시연 */
      if (interactMode === 'manual' || !adjustDemoAllowed('f950')) { runAdjustHotspot('A', long); return; }
      startDemo(long ? 'rxtime' : 'rxres');
    }
    function hotspotB(long) {
      if (interactMode === 'manual' || !adjustDemoAllowed('f950')) { runAdjustHotspot('B', long); return; }
      startDemo(long ? 'gps' : 'battery');
    }
    function hotspotCrown(long) {
      /* v54 (#05) · v68 #22: 조작(ADJUST) 화면에서는 용두 1회 동작, 가이드에서만 시연 — 규칙표가 분기를 결정 */
      if (interactMode === 'manual' || !adjustDemoAllowed('f950')) { runAdjustHotspot('Crown', long); return; }
      startDemo(long ? 'dst' : 'world');
    }
    bindHotspot(hotA, () => hotspotA(false), () => hotspotA(true), 'A');
    bindHotspot(hotB, () => hotspotB(false), () => hotspotB(true), 'B');
    bindHotspot(hotCrown, () => hotspotCrown(false), () => hotspotCrown(true), 'C');

    /* ── 로컬 도시 · 탭 연동 ── */
    function activeCityKey() {
      if (localCityKey && CITIES.some(c => c.key === localCityKey)) return localCityKey;
      const hit = CITIES.find(c => c.off === localOffset);
      return hit ? hit.key : null;
    }
    function syncLocalUI() {
      const key = activeCityKey();
      document.querySelectorAll('#sheetCare .pill-tag').forEach(b => b.classList.toggle('active', b.dataset.city === key));
      document.querySelectorAll('#sheetCare .city-row').forEach(r => r.classList.toggle('active', r.dataset.city === key));
    }
    function setLocalCity(key) {
      const c = CITIES.find(x => x.key === key);
      if (!c) return;
      localName = (c.name === '도쿄(서울)') ? mCityName(c) : c.name; /* v66 #12: 공용 행은 대표 표시명(서울)으로 */
      localOffset = c.off;
      localCityKey = c.key;
      saveState();
      syncLocalUI();
      updateLiveClocks();
      if (interactMode === 'manual') mStateLine();
    }
    function cityDisplayName(c) {
      if (!c) return '';
      const raw = (typeof c === 'string') ? c : c.name;
      const nm = (raw === '도쿄(서울)') ? mCityName({ name: raw }) : raw;
      return lang === 'ko' ? nm : tCityName(nm);
    }
    function renderCityList(filter) {
      const box = document.getElementById('cityList');
      if (!box) return;
      const q = (filter || '').trim().toLowerCase();
      const act = activeCityKey();
      const rows = CITIES.filter(c => {
        if (!q) return true;
        const aliases = (CITY_SEARCH_ALIASES[c.code] || []).join(' ').toLowerCase();
        return c.code.toLowerCase().includes(q)
          || c.name.toLowerCase().includes(q)
          || cityDisplayName(c).toLowerCase().includes(q)
          || aliases.indexOf(q) !== -1
          || fmtOff(c.off).toLowerCase().includes(q)
          || String(c.off).includes(q);
      });
      if (!rows.length) {
        box.innerHTML = '<div class="city-row" style="color:var(--text-dim);cursor:default;">' + t('cityEmpty') + '</div>';
        return;
      }
      box.innerHTML = rows.map(c => `
        <div class="city-row ${c.key === act ? 'active' : ''}" data-city="${c.key}" onclick="setLocalCity('${c.key}')">
          <span class="city-code">${c.code}</span>
          <span class="city-name">${cityDisplayName(c)}</span>
          <span class="city-sec">${fmtOff(c.off)} · ${c.sec}${t('secUnit')}</span>
        </div>`).join('');
    }

    /* ── 관리 체크리스트: 마지막 완료일 · 다음 권장일 ── */
    const CARE_DEFS = [
      { key: 'sun', interval: 15 },
      { key: 'gps', interval: 30 },
      { key: 'clean', interval: 30 },
      { key: 'spb_bezel', interval: 30 },
      { key: 'spb_water', interval: 90 },
      { key: 'spb_overhaul', interval: 730 }, /* v40: HTML에만 있고 정의가 빠져 메타 줄이 비던 오버홀(2~3년) 항목 */
      { key: 'spb_clean', interval: 30 },
      { key: 'bb_bezel', interval: 30 }, /* v110 #09: BB58 CARE 메타 누락분 — 다른 모델과 동일 주기/최근 완료일 표시 */
      { key: 'bb_water', interval: 30 },
      { key: 'bb_overhaul', interval: 1825 },
      { key: 'bb_clean', interval: 30 },
      { key: 'smp_bezel', interval: 30 }, /* v110 #09: SMP300 CARE 메타 누락분 — 전수 점검에서 함께 발견 */
      { key: 'smp_water', interval: 30 },
      { key: 'smp_overhaul', interval: 1825 },
      { key: 'smp_clean', interval: 30 },
      { key: 'nav_crown', interval: 30 }, /* v110 #09: Navitimer CARE 메타 누락분 */
      { key: 'nav_rinse', interval: 30 },
      { key: 'nav_water', interval: 365 },
      { key: 'nav_service', interval: 30 },
      { key: 'sub_crown', interval: 30 },
      { key: 'sub_rinse', interval: 30 },
      { key: 'sub_clean', interval: 30 },
      { key: 'sub_service', interval: 180 },
      { key: 'sub_overhaul', interval: 3650 }, /* v55 (#17): 롤렉스 자가 점검(180일)과 제조사 정기 오버홀(약 10년) 분리 */
      { key: 'moon_water', interval: 365 },
      { key: 'moon_rinse', interval: 30 },
      { key: 'moon_clean', interval: 30 },
      { key: 'moon_service', interval: 1825 },
      { key: 'ro_crown', interval: 30 },
      { key: 'ro_rinse', interval: 30 },
      { key: 'ro_water', interval: 365 },
      { key: 'ro_overhaul', interval: 1825 },
      { key: 'car_crown', interval: 30 },
      { key: 'car_rinse', interval: 30 },
      { key: 'car_water', interval: 730 },
      { key: 'car_service', interval: 1825 },
      { key: 'dw_water', interval: 365 },
      { key: 'dw_rinse', interval: 30 },
      { key: 'dw_battery', interval: 730 },
      { key: 'dw_clean', interval: 30 },
      { key: 'pepsi_crown', interval: 30 },
      { key: 'pepsi_bezel', interval: 30 },
      { key: 'pepsi_rinse', interval: 30 },
      { key: 'pepsi_service', interval: 180 },
      { key: 'pepsi_overhaul', interval: 3650 },
      { key: 'snow_crown', interval: 30 },
      { key: 'snow_rinse', interval: 30 },
      { key: 'snow_magnetic', interval: 90 },
      { key: 'snow_service', interval: 1095 },
      { key: 'naut_crown', interval: 30 },
      { key: 'naut_rinse', interval: 30 },
      { key: 'naut_water', interval: 365 },
      { key: 'naut_service', interval: 1825 },
      { key: 'tank_crown', interval: 30 },
      { key: 'tank_strap', interval: 30 },
      { key: 'tank_wr', interval: 365 },
      { key: 'tank_service', interval: 1095 },
      { key: 'mark_crown', interval: 30 },
      { key: 'mark_rinse', interval: 30 },
      { key: 'mark_wr', interval: 365 },
      { key: 'mark_service', interval: 1825 },
      { key: 'ovs_crown', interval: 30 },
      { key: 'ovs_rinse', interval: 30 },
      { key: 'ovs_strap', interval: 90 },
      { key: 'ovs_service', interval: 1825 },
      { key: 'rev_crown', interval: 30 },
      { key: 'rev_wr', interval: 730 },
      { key: 'rev_strap', interval: 30 },
      { key: 'rev_service', interval: 1825 },
      { key: 'lng_crown', interval: 30 },
      { key: 'lng_bezel', interval: 30 },
      { key: 'lng_rinse', interval: 30 },
      { key: 'lng_service', interval: 1825 }
    ];
    const CARE_STORE = 'f950_care_log_v1';
    function loadCareLog() {
      try { return JSON.parse(localStorage.getItem(CARE_STORE) || '{}'); } catch (e) { return {}; }
    }
    function saveCareLog(o) { try { localStorage.setItem(CARE_STORE, JSON.stringify(o)); } catch (e) {} }
    function todayISO() {
      const d = new Date();
      return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    }
    function addDaysISO(iso, days) {
      const p = iso.split('-').map(Number);
      const dt = new Date(p[0], p[1] - 1, p[2] + days);
      return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
    }
    function fmtShort(iso) {
      const p = String(iso).split('-');
      return `${p[0]}.${Number(p[1])}.${Number(p[2])}`;
    }
    function careCycleLabel(def) { /* v40: 365일 이상은 년 단위(2년 주기 · 2 yr cycle · 2年 周期) */
      if (def.interval >= 365 && def.interval % 365 === 0) return (def.interval / 365) + t('careYearUnit');
      return def.interval + t('careDayUnit');
    }
    function renderCareMeta() {
      const log = loadCareLog();
      CARE_DEFS.forEach(def => {
        const el = document.getElementById('careMeta_' + def.key);
        if (!el) return;
        const rec = log[def.key];
        /* v40: 체크 해제(rec.done === false)면 '최근 완료·다음 권장'을 남기지 않고 주기 문구로 되돌린다 */
        if (rec && rec.last && rec.done !== false) {
          const due = rec.next || addDaysISO(rec.last, def.interval);
          const late = due < todayISO();
          el.innerHTML = `${t('careLastDone')} ${fmtShort(rec.last)} · ${t('careNextDue')} ${fmtShort(due)}`
            + (late ? ` <span style="color:var(--amber);">${t('careOverdue')}</span>` : '');
        } else {
          el.textContent = `${careCycleLabel(def)} ${t('careCycleWord')} · ${t('careNoRecord')}`;
        }
      });
    }
    /* v54 (#03): 완료·완료일을 한 기록(f950_care_log_v1)에서 읽고, 각 행의 고유 data-care-key와 정확히 일치하는 행만 복원한다
       (이전에는 onclick 부분 일치라 'clean'이 'spb_clean'까지 체크했고, 완료 상태가 별도 키에 흩어져 있었다) */
    function toggleCareCheck(el, key) {
      const done = el.classList.toggle('done');
      const log = loadCareLog();
      const def = CARE_DEFS.find(d => d.key === key) || { interval: 30 };
      if (done) {
        const t = todayISO();
        log[key] = { last: t, next: addDaysISO(t, def.interval), done: true };
      } else {
        const prev = log[key] || {};
        log[key] = Object.assign({}, prev, { done: false });
      }
      saveCareLog(log);
      renderCareMeta();
    }
    function restoreCareChecks() {
      const log = loadCareLog();
      document.querySelectorAll('#sheetCare .check-row[data-care-key]').forEach((row) => {
        const key = row.getAttribute('data-care-key');
        const rec = log[key];
        if (rec) {
          row.classList.toggle('done', rec.done !== false && !!rec.last);
          return;
        }
        /* 이전 버전의 개별 키(f950_care_<key>)만 있는 경우 1회 이관 */
        try {
          const v = localStorage.getItem('f950_care_' + key);
          if (v === '1') {
            const t0 = todayISO();
            const def = CARE_DEFS.find(d => d.key === key) || { interval: 30 };
            log[key] = { last: t0, next: addDaysISO(t0, def.interval), done: true };
            row.classList.add('done');
          } else if (v === '0') {
            row.classList.remove('done');
          }
        } catch (e) {}
      });
      saveCareLog(log);
      renderCareMeta();
    }
    restoreCareChecks();

    /* ══════════════════════════════════════════════════════════
       v22 — 직접 조작 모드 · 야광 · 자동 동작 · 저장 복원
       ══════════════════════════════════════════════════════════ */
    const M_MODES = ['TME', 'CHR', 'ALM', 'LLI', 'SET', 'UTC'];
    const M_MODE_ANG = { TME: 0, CHR: 60, ALM: 122, LLI: 181, SET: 240, UTC: 300 };
    const M_MODE_DESC = {
      TME: '기본 시각 표시 (초침은 초, 9시는 요일)',
      CHR: '스톱워치 — B 시작·정지, A 리셋',
      ALM: '알람 — A로 ON/OFF, 용두 2단으로 시각',
      LLI: '빛 발전량 — B로 레벨 확인',
      SET: '수동 시각·달력 보정',
      UTC: '6시 듀얼타임을 UTC로 고정'
    };
    let mSetMinOffset = 0; /* v54: 표시에는 쓰지 않음(하위 호환) — 대상별 상태는 mSetState로 분리 */
    let mSetState = { hourMin: 0, year: 0, month: 0, day: 0, weekday: 0 };
    let mSetActive = false;
    const M_WD_NAMES = { ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ja: ['日', '月', '火', '水', '木', '金', '土'] };
    function resetF950SetState() { mSetState = { hourMin: 0, year: 0, month: 0, day: 0, weekday: 0 }; mSetActive = false; mSetTarget = 0; mSetMinOffset = 0; }
    /* v54 (#06): 대상별(연/월/일/요일/시·분) 상태를 분리한 실제 달력 계산 — 윤년·2월 말·연말 넘김은 Date가 처리 */
    /* v66 #03: 분 보정(hourMin)을 먼저 적용한 시각(withMin)에서 연·월·일·요일을 함께 계산 — 자정/연말/윤년 경계 넘김 */
    function mEffectiveCalendar() {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const base = new Date(utc + (homeOffset + (dstOn ? 1 : 0)) * 3600000);
      const withMin = new Date(base.getTime() + mSetState.hourMin * 60000);
      const y = withMin.getFullYear() + mSetState.year;
      const m0 = withMin.getMonth() + mSetState.month;
      const dim = new Date(y, m0 + 1, 0).getDate();
      const dt = new Date(y, m0, Math.min(withMin.getDate(), dim), withMin.getHours(), withMin.getMinutes(), withMin.getSeconds());
      dt.setDate(dt.getDate() + mSetState.day);
      const wd = (((dt.getDay() + mSetState.weekday) % 7) + 7) % 7;
      return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), hh: dt.getHours(), mm: dt.getMinutes(), ss: dt.getSeconds(), wd };
    }
    /* v66 #04: 연·월 보정 초침 위치 = 월 위치(1~12시, 30° 간격) + 윤년 후 경과 연수 × 6° (2026-12→12°, 2027-01→48°) */
    const F950_LEAP_STEP_DEG = F950_ADJUST_RULES.leapStepDeg; /* v68 #22: 윤년 눈금 간격은 규칙표에서 읽는다 */
    function f950LeapBaseYear(y) {
      let ly = y;
      const isLeap = (n) => (n % 4 === 0 && n % 100 !== 0) || (n % 400 === 0);
      while (ly > 1 && !isLeap(ly)) ly -= 1;
      return ly;
    }
    function f950LeapDeg(y) { return (y - f950LeapBaseYear(y)) * F950_LEAP_STEP_DEG; }
    function f950SetMonthSecAngle(y, m) { return ((m % 12) * 30) + f950LeapDeg(y); }
    function mSetAdjustInfo(target) {
      const c = mEffectiveCalendar();
      const wdName = (M_WD_NAMES[lang] || M_WD_NAMES.ko)[c.wd];
      if (target === 0) return mt('setInfoHM', `${pad2(c.hh)}:${pad2(c.mm)}`, mSetState.hourMin);
      if (target === 1) return mt('setInfoDate', `${c.y}-${pad2(c.m)}-${pad2(c.d)}`, wdName);
      if (target === 2) return mt('setInfoYM', c.y, c.m);
      return mt('setInfoWd', wdName);
    }
    /* v64 S3: mCityIdx 초기 TYO 하드코딩 제거 — applyF950DeviceDefaultTime 의 deviceHomeCityIdx 로 설정 */

    function renderMLog() {
      const el = document.getElementById('mLog');
      if (el) el.innerHTML = mLogLines.map(l => `<div>${l.ts} · ${l.build()}</div>`).join('');
    }
    function mLog(build) {
      const d = new Date();
      mLogLines.unshift({ ts: `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`, build: typeof build === 'function' ? build : () => String(build) }); /* v64 L3: 로그 키·값을 클로저로 저장해 언어 전환 시 재렌더 */
      mLogLines = mLogLines.slice(0, 6);
      renderMLog();
    }
    function mStateLine() {
      const el = document.getElementById('mStateLine');
      const dstNow = mTarget === 'home' ? dstOn : localDstOn;
      if (el) el.textContent = mt('state', mMode, mCrown, mTarget === 'home', alarmOn, dstNow);
      const ml = document.getElementById('mModeLabel');
      if (ml) { ml.textContent = mMode; if (typeof vcApply === 'function') vcApply(ml); }
      modeBadge.textContent = `MODE · ${mMode}`;
      document.querySelectorAll('#crownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.crown) === mCrown));
      const cdesc = document.getElementById('f950CrownDesc');
      if (cdesc) cdesc.textContent = mt('crownDesc' + mCrown); /* v61: 선택한 단수 설명을 세그 아래 1줄로 */
      const cdesc2 = document.getElementById('f950DcCrownDesc');
      if (cdesc2) cdesc2.textContent = mt('crownDesc' + mCrown); /* v64 M1: ADJUST 도 같은 1줄 설명 */
      document.querySelectorAll('#f950DcCrownSeg button').forEach(b => b.classList.toggle('active', Number(b.dataset.dcrown) === mCrown));
      if (typeof hwApply === 'function') hwApply();
    }
    let mCapRebuild = null; /* v64 L2: 현재 동작 캡션을 현재 언어로 다시 만드는 클로저 */
    function mCap(fn) { mCapRebuild = fn; fn(); }
    function mCaption(title, text) {
      demoTitle.textContent = title;
      demoCaption.textContent = text;
      setLeftNote(mt('manualPill'), title); /* v64 L4: MANUAL 고정 → 수동 / MANUAL / 手動 */
      setDemoPillText(mt('manualPill'));
    }
    function mShowReadout(sec, s9, ms, title, text, rebuild) {
      mReadout = { sec, s9, until: Date.now() + ms };
      mCapRebuild = rebuild || null;
      mCaption(title, text);
      updateLiveClocks();
    }
    function mChronoMs() {
      return mChronoAccum + (mChronoRun ? Date.now() - mChronoStart : 0);
    }
    function mChronoReset() {
      mChronoRun = false;
      mChronoAccum = 0;
      mChronoStart = 0;
    }
    function mCity() { return CITIES[mCityIdx] || CITIES[0]; }

    function applyCityToHome(c) {
      const dd = getDeviceDefaultHome();
      homeOffset = c.off;
      /* v64 S3③: 같은 오프셋이면 기기 홈 표시명(서울) 유지 — '도쿄(서울)'로 덮어쓰지 않는다 */
      homeName = (c.off === dd.homeOffset) ? dd.homeName : mCityName(c);
      saveState();
      syncLocalUI();
      updateLiveClocks();
    }
    function applyCityToLocal(c) {
      localOffset = c.off;
      localName = (c.name === '도쿄(서울)') ? mCityName(c) : c.name; /* v66 #12 */
      localCityKey = c.key;
      saveState();
      syncLocalUI();
      updateLiveClocks();
    }

    /* 용두 단수 */
    function mSetCrown(n) {
      if (typeof cancelManualHold === 'function') { cancelManualHold(); cancelManualFlash(); } /* v43: 진행 중 홀드 취소 */
      const prev = mCrown;
      if (n !== prev) f950Click('click'); /* v64 M2: 용두 단수 클릭음 */
      mCrown = n;
      setCrownVisual(n);
      mReadout = null;
      /* v54 (#08): CHR 측정 중 용두를 뽑으면(1·2단) 즉시 정지하고 누적값을 0으로 리셋 */
      if (mMode === 'CHR' && n !== 0 && prev === 0) {
        mChronoReset();
        mLog(() => mt('chrPullLog'));
        mCap(() => mCaption(mt('chrPullTitle'), mt('chrPullCap')));
        mStateLine();
        updateLiveClocks();
        return;
      }
      /* v66 #04: SET 모드에서 용두 2단을 새로 뽑으면 A 길게 진입 전까지 보정 잠금 */
      if (mMode === 'SET' && (n !== 2 || prev !== 2)) { mSetActive = false; mSetTarget = 0; }
      if (prev === 2 && n === 0) {
        if (mMode === 'TME' || mMode === 'LLI' || mMode === 'UTC') {
          if (mTarget === 'home') applyCityToHome(mCity());
          else applyCityToLocal(mCity());
          /* v64 S3: TYO 대신 홈/로컬 표시명(서울 등) 동적 사용 */
          mLog(() => { const isH = mTarget === 'home'; return mt('logCrownApply', t(isH ? 'homeWord' : 'localWord'), tCityName(isH ? homeName : localName)); });
        }
      }
      if (n === 1) {
        mCap(() => mCaption(mt('crown1Title'), mt('crown1Cap', mMode)));
      } else if (n === 2) {
        mCap(() => mCaption(mt('crown2Title'), mt('crown2Cap')));
      } else {
        mCap(() => mCaption(mt('crown0Title'), mt('crown0Cap')));
      }
      mStateLine();
      updateLiveClocks();
    }

    /* 용두 회전 */
    function mRotate(dir) {
      if (typeof cancelManualHold === 'function') { cancelManualHold(); cancelManualFlash(); } /* v43: 진행 중 홀드 취소 */
      f950Click('click'); /* v64 M2: 용두 회전 클릭음 */
      flashHardware('C'); /* v70 #4: 용두 회전 버튼 반시계/시계 — 0.7초 잔광 */
      if (mCrown === 1) {
        const i = M_MODES.indexOf(mMode);
        mMode = M_MODES[(i + dir + M_MODES.length) % M_MODES.length];
        if (mMode !== 'CHR') mChronoReset();
        resetF950SetState();
        mCap(() => mCaption(mt('modeTitle', mMode), mt('modeDesc', mMode)));
        mLog(() => mt('logMode', mMode));
        mStateLine();
        updateLiveClocks();
        return;
      }
      if (mCrown !== 2) {
        mCap(() => mCaption(mt('crown0LockTitle'), mt('crown0LockCap')));
        return;
      }
      if (mMode === 'TME' || mMode === 'LLI' || mMode === 'UTC') {
        mCityIdx = (mCityIdx + dir + CITIES.length) % CITIES.length;
        mCap(() => { const cc = mCity(); const cn = mCityName(cc); mCaption(mt('cityTitle', mCityCode(cc), cityDisplayName({ name: cn })), mt('cityCap', fmtOff(cc.off), cc.sec, t(mTarget === 'home' ? 'homeWord' : 'localWord'))); });
        mLog(() => { const cc = mCity(); return mt('logCity', mCityCode(cc), fmtOff(cc.off)); });
      } else if (mMode === 'ALM') {
        mAlarmMin = (mAlarmMin + dir * 5 + 1440) % 1440;
        saveState(); /* v54 (#07): 알람 시각을 단일 소스(mAlarmMin)로 저장 */
        const hm = `${pad2(Math.floor(mAlarmMin / 60))}:${pad2(mAlarmMin % 60)}`;
        mLog(() => mt('alarmTimeTitle') + ' ' + hm);
        mCap(() => mCaption(mt('alarmTimeTitle'), mt('alarmTimeCap', hm)));
      } else if (mMode === 'SET') {
        /* v66 #04: A 길게로 보정 모드에 들어가기 전에는 회전해도 값이 바뀌지 않는다 */
        if (!mSetActive) {
          mCap(() => mCaption(mt('setEntryLockTitle'), mt('setEntryLockCap')));
          mLog(() => mt('setEntryLockLog'));
          updateLiveClocks();
          return;
        }
        /* v54 (#06): 대상별 상태를 따로 움직인다 — 날짜는 분침이 아니라 실제 날짜가 바뀐다 */
        if (mSetTarget === 0) mSetState.hourMin += dir;
        else if (mSetTarget === 1) mSetState.day += dir;
        else if (mSetTarget === 2) mSetState.month += dir;
        else mSetState.weekday += dir;
        mCap(() => mCaption(mt('setAdjustTitle'), mt('setAdjustCap', mt('setTargets')[mSetTarget], mSetAdjustInfo(mSetTarget))));
      } else {
        mCap(() => mCaption(mt('chrCrown2Title'), mt('chrCrown2Cap')));
      }
      updateLiveClocks();
    }

    /* ── v43: 직접 조작 패널 버튼 — 짧게=1탭 1동작(+0.2s 탭 플래시) · 길게=1.3s 홀드 상태·진행 피드백 후 정확히 1회 실행 ──
       · 이전에 진행 중인 홀드 타이머·플래시가 있으면 항상 먼저 깔끔히 정리(cancel)한 뒤 새 동작만 실행한다
       · 같은 버튼의 고스트(중복) 클릭은 140ms 안에 무시 — 한 번의 탭에서 짧게/길게가 섞이거나 A·B가 함께 실행되지 않는다
       · v45: 패널 버튼 점등(mctrl-press)은 data-hw(A/B)가 아니라 버튼 고유 키(동작:짧게/길게)로 딱 1개만 —
         'A 짧게'/'A 길게', 'B 짧게'/'B 길게'가 어떤 경로로도 동시에 켜지지 않는다(1:1) */
    const M_HOLD_MS = 1300, M_FLASH_MS = 200, M_TAP_DEDUPE_MS = 140;
    let mHoldTimer = null, mHoldBtn = null, mHoldEl = null, mHoldKey = null, mFlashTimer = null, mFlashKey = null;
    let mBtnLit = null;   /* v45: 지금 골드로 켜져 있는 패널 버튼 딱 1개의 키 — 'A:0'(A 짧게) · 'A:1'(A 길게) · 'B:0' · 'B:1' · 'AB:0' */
    const mLastTapAt = {};
    function mBtnKey(el) { return el ? (el.dataset.act + ':' + el.dataset.long) : null; }
    function mBtnApply() {
      document.querySelectorAll('#manualPanel .mbtn[data-hw]').forEach((b) => {
        b.classList.toggle('mctrl-press', mBtnLit !== null && mBtnKey(b) === mBtnLit);
      });
    }
    function cancelManualHold() {
      if (mHoldTimer) { clearTimeout(mHoldTimer); mHoldTimer = null; }
      if (mHoldEl) { mHoldEl.classList.remove('holding'); mHoldEl.style.removeProperty('--hold-ms'); mHoldEl = null; }
      if (mHoldBtn) { mHoldBtn = null; pressHardware(null); }
      document.querySelectorAll('#manualPanel .mbtn.holding').forEach((b) => { b.classList.remove('holding'); b.style.removeProperty('--hold-ms'); });
      if (mHoldKey !== null) {
        if (mBtnLit === mHoldKey) { mBtnLit = null; mBtnApply(); }
        mHoldKey = null;
      }
    }
    function cancelManualFlash() {
      if (mFlashTimer) { clearTimeout(mFlashTimer); mFlashTimer = null; }
      document.querySelectorAll('#manualPanel .mbtn.tapflash').forEach((b) => b.classList.remove('tapflash'));
      if (mFlashKey !== null) {
        if (mBtnLit === mFlashKey) { mBtnLit = null; mBtnApply(); }
        mFlashKey = null;
      }
      if (!mHoldBtn) pressHardware(null);
    }
    function mManualShort(btn, el) {
      cancelManualHold(); cancelManualFlash();
      const key = btn + ':S';
      const now = Date.now();
      if (now - (mLastTapAt[key] || 0) < M_TAP_DEDUPE_MS) return;   /* 고스트 클릭 중복 방지 — 1탭 1동작 */
      mLastTapAt[key] = now;
      const target = el || document.querySelector('#manualPanel .mbtn[data-act="' + btn + '"][data-long="0"]');
      const bkey = mBtnKey(target);
      pressHardware(btn);
      if (target) {
        mBtnLit = bkey; mBtnApply();   /* v45: 이 버튼 1개만 0.2s 골드 점등 */
        target.classList.remove('tapflash'); void target.offsetWidth; target.classList.add('tapflash');
      }
      mFlashKey = bkey;
      mFlashTimer = setTimeout(() => {
        mFlashTimer = null;
        document.querySelectorAll('#manualPanel .mbtn.tapflash').forEach((b) => b.classList.remove('tapflash'));
        if (bkey !== null && mBtnLit === bkey) { mBtnLit = null; mBtnApply(); }
        mFlashKey = null;
        pressHardware(null);
      }, M_FLASH_MS);
      mPress(btn, false);
    }
    function mManualLong(btn, el) {
      cancelManualHold(); cancelManualFlash();
      const key = btn + ':L';
      const now = Date.now();
      if (now - (mLastTapAt[key] || 0) < M_TAP_DEDUPE_MS) return;
      mLastTapAt[key] = now;
      const target = el || document.querySelector('#manualPanel .mbtn[data-act="' + btn + '"][data-long="1"]');
      const bkey = mBtnKey(target);
      pressHardware(btn);
      if (target) {
        target.classList.remove('holding'); void target.offsetWidth;
        target.style.setProperty('--hold-ms', M_HOLD_MS + 'ms');
        target.classList.add('holding');
        mBtnLit = bkey; mBtnApply();   /* v45: 이 길게 버튼 1개만 1.3s 골드 점등 */
      }
      mHoldBtn = btn; mHoldEl = target; mHoldKey = bkey;
      mHoldTimer = setTimeout(() => {
        mHoldTimer = null; mHoldBtn = null; mHoldKey = null;
        if (mHoldEl) { mHoldEl.classList.remove('holding'); mHoldEl.style.removeProperty('--hold-ms'); mHoldEl = null; }
        if (bkey !== null && mBtnLit === bkey) { mBtnLit = null; mBtnApply(); }
        pressHardware(null);
        mPress(btn, true);   /* 길게 동작 — 정확히 1회 */
      }, M_HOLD_MS);
    }
    function mManualTap(el) {
      if (!el) return;
      const btn = el.dataset.act || el.dataset.hw;
      if (el.dataset.long === '1') mManualLong(btn, el); else mManualShort(btn, el);
    }
    function mManualFireLong(btn) {   /* 시계 위 A/B 핫스팟을 600ms 이상 직접 누르고 있을 때 */
      cancelManualHold(); cancelManualFlash();
      const key = btn + ':L';
      const now = Date.now();
      if (now - (mLastTapAt[key] || 0) < M_TAP_DEDUPE_MS) return;
      mLastTapAt[key] = now;
      pressHardware(btn);
      /* v45: 핫스팟 길게 판정(>=600ms) → 패널에서는 '길게' 버튼 딱 1개만 1.3s 홀드 피드백(짧게 버튼 변화 0) */
      const target = document.querySelector('#manualPanel .mbtn[data-act="' + btn + '"][data-long="1"]');
      const bkey = mBtnKey(target);
      if (target) {
        target.classList.remove('holding'); void target.offsetWidth;
        target.style.setProperty('--hold-ms', M_HOLD_MS + 'ms');
        target.classList.add('holding');
        mBtnLit = bkey; mBtnApply();
        mHoldBtn = btn; mHoldEl = target; mHoldKey = bkey;
        mHoldTimer = setTimeout(() => {
          mHoldTimer = null; mHoldBtn = null; mHoldKey = null;
          if (mHoldEl) { mHoldEl.classList.remove('holding'); mHoldEl.style.removeProperty('--hold-ms'); mHoldEl = null; }
          if (bkey !== null && mBtnLit === bkey) { mBtnLit = null; mBtnApply(); }
          pressHardware(null);
        }, M_HOLD_MS);
      }
      mPress(btn, true);
    }
    /* 버튼 — 용두 0단 */
    function mPress(btn, isLong) {
      f950Click('click'); /* v64 M2: A·B 버튼 클릭음 — 용두 2단(mCrown2Press)과 합쳐 단일 입력당 1회 */
      flashHardware(btn === 'AB' ? 'AB' : btn); /* v70 #8: 직접 조작 A·B 버튼 700ms 잔광(기계식 5종과 동일) */
      const prevReadout = mReadout;
      mReadout = null;
      if (btn === 'AB') {
        /* v66 #07: 홈·로컬 교체는 TME·LLI 0단에서만. CHR 2단 A+B(전체 초기화)는 시연 전용 안내 */
        if (mCrown !== 0) {
          if (mCrown === 2 && mMode === 'CHR') { mCap(() => mCaption(mt('abAllResetTitle'), mt('abAllResetCap'))); }
          else { mCap(() => mCaption(mt('abLockTitle'), mt('abLockCap'))); }
          mStateLine(); updateLiveClocks(); return;
        }
        if (F950_ADJUST_RULES.swapModes.indexOf(mMode) === -1) {
          mCap(() => mCaption(mt('abModeLockTitle'), mt('abModeLockCap', mMode)));
          mLog(() => mt('abModeLockLog', mMode));
          mStateLine(); updateLiveClocks(); return;
        }
        const tO = homeOffset; homeOffset = localOffset; localOffset = tO;
        const tN = homeName; homeName = localName; localName = tN;
        const tD = dstOn; dstOn = localDstOn; localDstOn = tD;
        const swapHit2 = CITIES.find(c => c.off === localOffset);
        if (swapHit2) localCityKey = swapHit2.key;
        saveState(); syncLocalUI();
        mCap(() => mCaption(mt('swapTitle'), mt('swapCap', cityDisplayName(homeName), cityDisplayName(localName))));
        mLog(() => mt('logSwap'));
        mStateLine(); updateLiveClocks();
        return;
      }
      if (mCrown === 1) { mCap(() => mCaption(mt('crown1PressTitle'), mt('crown1PressCap'))); return; }
      if (mCrown === 2) { mCrown2Press(btn, isLong); return; }

      if (mMode === 'CHR') {
        if (btn === 'B') {
          if (mChronoRun) {
            mChronoAccum += Date.now() - mChronoStart;
            mChronoRun = false;
            const sSec = (mChronoMs() / 1000).toFixed(2);
            mLog(() => mt('chrStopLog', sSec));
            mCap(() => mCaption(mt('chrStopTitle'), mt('chrStopCap', sSec)));
          } else {
            mChronoStart = Date.now();
            mChronoRun = true;
            mLog(() => mt('chrStartLog'));
            mCap(() => mCaption(mt('chrStartTitle'), mt('chrStartCap')));
          }
        } else {
          if (mChronoRun) { mCap(() => mCaption(mt('chrRunTitle'), mt('chrRunCap'))); }
          else { mChronoReset(); mLog(() => mt('chrResetLog')); mCap(() => mCaption(mt('chrResetTitle'), mt('chrResetCap'))); }
        }
        updateLiveClocks();
        return;
      }
      if (mMode === 'ALM') {
        if (btn === 'A') {
          /* v66 #02: 0단 A 짧게는 알람 상태를 바꾸지 않는 확인 전용(10초 표시 · 재입력 시 종료). ON/OFF는 2단 A에서만 */
          if (prevReadout && prevReadout.kind === 'almCheck' && Date.now() < prevReadout.until) {
            mReadout = null;
            mCap(() => mCaption(mt('almCheckEndTitle', alarmOn), mt('almCheckEndCap', alarmOn)));
            updateLiveClocks();
            return;
          }
          mShowReadout(alarmOn ? ANG.ALM_ON : ANG.ALM_OFF, homeDayAngle(), 10000, mt('almCheckTitle', alarmOn), mt('almCheckCap', alarmOn), () => mCaption(mt('almCheckTitle', alarmOn), mt('almCheckCap', alarmOn)));
          if (mReadout) mReadout.kind = 'almCheck';
          mLog(() => mt('almCheckLog', alarmOn));
          mStateLine();
        } else if (isLong) { 
          f950Click('alarm'); /* v64 M2: 알람 모니터 톤 삐-삐- */
          mCap(() => mCaption(t('alarmMonTitle'), t('alarmMonCap')));
        } else {
          mCap(() => mCaption(mt('almTimeTitle'), mt('almTimeCap', `${pad2(Math.floor(mAlarmMin / 60))}:${pad2(mAlarmMin % 60)}`)));
        }
        updateLiveClocks();
        return;
      }
      if (mMode === 'SET') {
        mCap(() => mCaption(mt('setModeTitle'), mt('setModeCap')));
        return;
      }
      if (mMode === 'LLI') {
        if (btn === 'B') {
          mShowReadout(150, BATT_ANG[5] || 10.5, 8000, mt('lliTitle'), mt('lliCap'), () => mCaption(mt('lliTitle'), mt('lliCap')));
          mLog(() => mt('lliLog'));
        } else {
          mCap(() => mCaption(mt('lliATitle'), mt('lliACap')));
        }
        return;
      }
      /* TME / UTC */
      if (btn === 'A') {
        if (isLong) { mRxTme(); }
        else {
          const ang = mRxResult === 'OK' ? ANG.OK : ANG.NO;
          mShowReadout(ang, homeDayAngle(), 8000, mt('rxResTitle', mRxResult), mt('rxResCap', mRxResult), () => mCaption(mt('rxResTitle', mRxResult), mt('rxResCap', mRxResult)));
          mLog(() => mt('rxResLog', mRxResult));
        }
      } else {
        if (isLong) { mRxGps(); }
        else {
          { const hz = homeZoneInfo(); mShowReadout(hz.ang, BATT_ANG[4], 8000, mt('battTitle'), mt('battCap', hz.code, hz.sec), () => { const h2 = homeZoneInfo(); mCaption(mt('battTitle'), mt('battCap', h2.code, h2.sec)); }); } /* v64 S3/L8: TYO 대신 홈 도시 코드(서울=SEL) 동적 */
          mLog(() => mt('battLog'));
        }
      }
    }

    function mRxTme() {
      mLog(() => mt('rxTmeLog'));
      mReadout = { sec: ANG.RX_TME, until: Date.now() + 2200 };
      mCap(() => mCaption(mt('rxTmeTitle'), mt('rxTmeCap')));
      updateLiveClocks();
      setTimeout(() => {
        if (interactMode !== 'manual') return;
        mRxResult = 'OK';
        mReadout = { sec: ANG.OK, s9: homeDayAngle(), until: Date.now() + 1800 };
        mCap(() => mCaption(mt('rxTmeDoneTitle'), mt('rxTmeDoneCap')));
        mLog(() => mt('rxTmeDoneLog'));
        updateLiveClocks();
      }, 2400);
    }
    function mRxGps() {
      mLog(() => mt('rxGpsLog'));
      mReadout = { sec: ANG.RX_GPS, until: Date.now() + 2600 };
      mCap(() => mCaption(mt('rxGpsTitle'), mt('rxGpsCap')));
      updateLiveClocks();
      setTimeout(() => {
        if (interactMode !== 'manual') return;
        const hz = homeZoneInfo();
        mReadout = { sec: hz.ang, until: Date.now() + 1800 };
        mCap(() => { const h = homeZoneInfo(); mCaption(mt('rxGpsDoneTitle', h.code), mt('rxGpsDoneCap', tCityName(h.name), fmtOff(h.off), h.sec)); });
        mLog(() => { const h = homeZoneInfo(); return mt('rxGpsDoneLog', h.code, fmtOff(h.off)); });
        updateLiveClocks();
      }, 2800);
    }

    /* 버튼 — 용두 2단 */
    function mCrown2Press(btn, isLong) {
      /* v66 #10: 클릭음은 mPress 한 곳에서만 — 여기서 또 울리면 한 입력에 2번 예약된다 */
      if (mMode === 'ALM') {
        if (btn === 'A') {
          /* v68 #22: 알람 ON/OFF 토글은 규칙표 almToggleCrown 단수에서만 — 다른 단수 A는 확인 전용 */
          if (mCrown !== F950_ADJUST_RULES.almToggleCrown) {
            mCap(() => mCaption(mt('almCheckTitle', alarmOn), mt('almCheckCap', alarmOn)));
            mStateLine(); updateLiveClocks(); return;
          }
          alarmOn = !alarmOn;
          saveState();
          mLog(() => mt('c2AlmLog', alarmOn));
          mCap(() => mCaption(mt('c2AlmTitle', alarmOn), mt('c2AlmCap', alarmOn)));
          mStateLine();
        } else {
          mTarget = mTarget === 'home' ? 'local' : 'home';
          mCap(() => mCaption(mt('targetTitle'), mt('targetCap', mTarget === 'home')));
          mStateLine();
        }
        updateLiveClocks();
        return;
      }
      if (mMode === 'CHR') {
        if (btn === 'A' && isLong) {
          mReadout = { sec: 0, s9: 0, until: Date.now() + 3000 };
          mCap(() => mCaption(mt('refMoveTitle'), mt('refMoveCap')));
          mLog(() => mt('refMoveLog'));
        } else {
          mCap(() => mCaption(mt('refCheckTitle'), mt('refCheckCap')));
        }
        updateLiveClocks();
        return;
      }
      if (mMode === 'SET') {
        if (btn === 'A') {
          if (isLong && F950_ADJUST_RULES.setEntryLongA) {
            /* v54 (#06): A 길게 = 보정 진입 (첫 대상 시·분) — v66 #04: 이때만 잠금 해제 · v68 #22: 규칙표 setEntryLongA 가 직접 결정 */
            mSetActive = true; mSetTarget = 0;
            mCap(() => mCaption(mt('setAdjustTitle'), mt('setAdjustCap', mt('setTargets')[0], mSetAdjustInfo(0))));
            mLog(() => mt('setTargetLog', mt('setTargets')[0]));
          } else if (!mSetActive) {
            /* v66 #04: A 길게 진입 전에는 A 짧게로 대상이 바뀌지 않는다 */
            mCap(() => mCaption(mt('setEntryLockTitle'), mt('setEntryLockCap')));
            mLog(() => mt('setEntryLockLog'));
          } else {
            mSetTarget = (mSetTarget + 1) % 4;
            mCap(() => mCaption(mt('setTargetTitle', mt('setTargets')[mSetTarget]), mt('setTargetCap', mt('setTargets')[mSetTarget]) + ' · ' + mSetAdjustInfo(mSetTarget)));
            mLog(() => mt('setTargetLog', mt('setTargets')[mSetTarget]));
          }
        }
        updateLiveClocks();
        return;
      }
      /* TME / LLI / UTC */
      if (btn === 'A') {
        if (mTarget === 'home') dstOn = !dstOn; else localDstOn = !localDstOn;
        const on = mTarget === 'home' ? dstOn : localDstOn;
        saveState();
        mLog(() => mt('dstLog', t(mTarget === 'home' ? 'homeWord' : 'localWord'), on));
        mCap(() => mCaption(mt('dstTitle', on), mt('dstCap', on)));
        mStateLine();
      } else {
        mTarget = mTarget === 'home' ? 'local' : 'home';
        const off = mTarget === 'home' ? homeOffset : localOffset;
        const idx = CITIES.findIndex(c => c.off === off);
        if (idx >= 0) mCityIdx = idx;
        mCap(() => { const cc = mCity(); mCaption(mt('targetTitle'), mt('dstTargetCap', mTarget === 'home', mCityCode(cc), fmtOff(cc.off))); });
        mStateLine();
      }
      updateLiveClocks();
    }

    /* 직접 조작 모드 렌더 */
    function updateManualHands() {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const eff = mEffectiveCalendar();
      const lDate = new Date(utc + (localOffset + (localDstOn ? 1 : 0)) * 3600000);
      const hh = eff.hh, mm = eff.mm, ss = eff.ss;
      const dateElM = document.getElementById('dateNum');
      if (dateElM) dateElM.textContent = eff.d;

      setHand(mainHourHand, ((hh % 12) + mm / 60) * 30, 485, 678);
      setHand(mainMinHand, (mm + ss / 60) * 6, 485, 678);
      setHand(sub3Hand, M_MODE_ANG[mMode] || 0, 676, 683);

      let secAng = ss * 6;
      let s9 = WEEKDAY_ANGLES[eff.wd];
      let s6h = ((lDate.getHours() % 24) + lDate.getMinutes() / 60) * 15;
      let s6m = lDate.getMinutes() * 6;

      if (mMode === 'CHR') {
        const ms = mChronoMs();
        secAng = Math.floor(ms / 1000) % 60 * 6;
        s6m = ((ms / 60000) % 60) * 6;
        s6h = ((ms / 3600000) % 24) * 15;
        /* v54 (#08): 정지 중 9시 바늘은 1/20초(18° 간격, 0~342°) — 0.55초=198°, 0.95초=342° */
        s9 = mChronoRun ? 0 : Math.floor((ms % 1000) / 50) * 18;
      } else if (mMode === 'ALM') {
        s6h = (mAlarmMin / 60) * 15;
        s6m = (mAlarmMin % 60) * 6; /* v54 (#07): 알람 분침도 실제 시각(07:05 → 30°) */
      } else if (mMode === 'LLI') {
        s9 = BATT_ANG[4];
      } else if (mMode === 'UTC') {
        s6h = (now.getUTCHours() + now.getUTCMinutes() / 60) * 15;
        s6m = now.getUTCMinutes() * 6;
      }

      if (mCrown === 1) {
        secAng = 180;
      } else if (mCrown === 2) {
        if (mMode === 'TME' || mMode === 'LLI' || mMode === 'UTC') {
          secAng = mCity().sec * 6;
          s9 = (mTarget === 'home' ? dstOn : localDstOn) ? ANG.DST_ON : ANG.DST_OFF;
        } else if (mMode === 'CHR') {
          secAng = 0; s9 = 0; s6h = 0; s6m = 0;
        } else if (mMode === 'ALM') {
          /* v54 (#07): 2단에서도 초침이 알람 ON(234°) / OFF(216°)를 바로 보여준다 */
          secAng = alarmOn ? ANG.ALM_ON : ANG.ALM_OFF;
          s6h = (mAlarmMin / 60) * 15;
          s6m = (mAlarmMin % 60) * 6;
        } else if (mMode === 'SET') {
          /* v54 (#06): 연·월 대상은 초침이 월(1~12시 방향) + 윤년 경과 보정(v66 #04), 요일은 9시 바늘이 요일 */
          secAng = mSetTarget === 2 ? f950SetMonthSecAngle(eff.y, eff.m) : 180;
          s9 = WEEKDAY_ANGLES[eff.wd];
        } else {
          secAng = 180;
        }
      }

      if (mReadout && Date.now() < mReadout.until) {
        secAng = mReadout.sec;
        if (typeof mReadout.s9 === 'number') s9 = mReadout.s9;
      } else if (mReadout) {
        mReadout = null;
      }

      setHand(mainSecHand, secAng, 485, 678);
      setHand(sub9Hand, s9, 296, 690);
      setHand(sub6HourHand, s6h, 485, 876);
      setHand(sub6MinHand, s6m, 485, 876);
    }

    function setInteractMode(mode) {
      wbConfirmCancelPending(); /* v68 #08: 모드가 바뀌면 대기 중인 날짜 경고 취소 */
      if ((activeWatchId === 'seiko' || activeWatchId === 'sub' || activeWatchId === 'pepsi' || activeWatchId === 'snowflake' || activeWatchId === 'nautilus' || activeWatchId === 'tankmust' || activeWatchId === 'markxx' || activeWatchId === 'bb58' || activeWatchId === 'smp300' || activeWatchId === 'overseas' || activeWatchId === 'reverso') && mode === 'manual') return;
      if ((activeWatchId === 'moon' || activeWatchId === 'royal' || activeWatchId === 'carrera' || activeWatchId === 'dw5600') && typeof liveWatchModule === 'function' && liveWatchModule(activeWatchId)) {
        const MOD = liveWatchModule(activeWatchId);
        interactMode = mode;
        if (typeof cancelManualHold === 'function') { cancelManualHold(); cancelManualFlash(); }
        const gsM2 = document.getElementById('sheetGuide'); if (gsM2) gsM2.classList.toggle('manual-mode', mode === 'manual');
        document.querySelectorAll('.ms-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        const panelM = document.getElementById('manualPanel');
        const gridM = document.getElementById('featGrid');
        const chipsM = document.querySelector('.cat-chips');
        if (mode === 'manual') {
          if (panelM) panelM.hidden = false;
          if (gridM) gridM.style.display = 'none';
          if (chipsM) chipsM.style.display = 'none';
          MOD.manualEnter();
        } else {
          if (panelM) panelM.hidden = true;
          if (gridM) gridM.style.display = '';
          if (chipsM) chipsM.style.display = '';
          MOD.manualLeave();
        }
        return;
      }
      interactMode = mode;
      if (typeof cancelManualHold === 'function') { cancelManualHold(); cancelManualFlash(); } /* v43: 진행 중 홀드·플래시 정리 */
      const gsM = document.getElementById('sheetGuide'); if (gsM) gsM.classList.toggle('manual-mode', mode === 'manual'); /* v42: 고정 컨트롤 스택 + 조작 기록만 스크롤 */
      document.querySelectorAll('.ms-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
      const panel = document.getElementById('manualPanel');
      const grid = document.getElementById('featGrid');
      const chips = document.querySelector('.cat-chips');
      if (mode === 'manual') {
        clearTimeout(demoTimer); clearTimeout(demoDoneT); demoGen += 1;
        clearInterval(chronoTimer);
        clearInterval(chgTimer);
        handsFrozen = false;
        activeDemoId = null;
        demoSteps = [];
        demoIndex = -1;
        demoPaused = false;
        restoreF950DeviceState(); /* v60: 직접 조작 시작 상태는 항상 기기 현재 시간대 기본값 */
        if (panel) panel.hidden = false;
        if (grid) grid.style.display = 'none';
        if (chips) chips.style.display = 'none';
        mCrown = 0; mMode = 'TME'; mTarget = 'home';
        mReadout = null; resetF950SetState();
        mChronoReset();
        setCrownVisual(0);
        lightHardware(null);
        hdrDot.classList.remove('syncing');
        mainSecHand.classList.remove('hand-anim');
        mainSecHand.classList.add('hand-tick');
        modeBadge.textContent = 'MODE · TME';
        mLogLines = [];
        const mlEl = document.getElementById('mLog');
        if (mlEl) mlEl.innerHTML = '';
        mCap(() => mCaption(mt('manualTitle'), mt('manualCap')));
        mStateLine();
        mLog(() => mt('manualLog'));
        updateLiveClocks();
        if (typeof vcApplyAll === 'function') { vcApplyAll(); requestAnimationFrame(vcApplyAll); } /* v42: 박스 글씨 광학 세로 중앙 */
      } else {
        if (panel) panel.hidden = true;
        if (grid) grid.style.display = '';
        if (chips) chips.style.display = '';
        resetToLive();
      }
    }

    /* ── 야광 보기 ── */
    /* v31: hero-watch.webp(1060×1484)에서 12개 시 인덱스의 실제 중심·방향·길이·두께를 픽셀 실측
       - 2·4·8시는 긴 인덱스(길이 ~77), 3·9시는 서브다이얼 옆 짧은 사각 인덱스(길이 ~33), 6시는 서브다이얼 자리라 인덱스 없음
       - 각 인덱스의 실제 중심 (x,y) 와 PCA로 측정한 방향 a(12시=0, 시계방향)로 rect를 그대로 올려 똑같이 발광 */
    const LUME_IDX = [
      { x: 485.0, y: 379.2, a: 0.5,   len: 62,   w: 26 },   /* 12시 */
      { x: 637.0, y: 418.0, a: 29.5,  len: 63,   w: 26 },   /* 1시 */
      { x: 742.5, y: 531.5, a: 58.6,  len: 78,   w: 27 },   /* 2시 */
      { x: 804.9, y: 679.6, a: 88.4,  len: 33,   w: 26 },   /* 3시 (짧은 사각) */
      { x: 742.8, y: 829.4, a: 119.1, len: 77,   w: 27 },   /* 4시 */
      { x: 629.7, y: 930.1, a: 150.6, len: 64,   w: 27 },   /* 5시 */
      null,                                                 /* 6시 — 6시 서브다이얼 자리 */
      { x: 335.3, y: 947.8, a: 210.4, len: 63,   w: 27 },   /* 7시 */
      { x: 228.8, y: 836.3, a: 239.5, len: 77,   w: 27 },   /* 8시 */
      { x: 165.8, y: 688.1, a: 267.8, len: 34.5, w: 26 },   /* 9시 (짧은 사각) */
      { x: 221.9, y: 535.2, a: 299.1, len: 62,   w: 27 },   /* 10시 */
      { x: 332.9, y: 421.9, a: 329.5, len: 61.5, w: 27 }    /* 11시 */
    ];
    function buildLumeIndices() {
      const g = document.getElementById('lumeIdx');
      if (!g || g.childElementCount) return;
      LUME_IDX.forEach(idx => {
        if (!idx) return;
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('x', (idx.x - idx.w / 2).toFixed(1));
        r.setAttribute('y', (idx.y - idx.len / 2).toFixed(1));
        r.setAttribute('width', String(idx.w));
        r.setAttribute('height', String(idx.len));
        r.setAttribute('rx', '3');
        r.setAttribute('transform', 'rotate(' + idx.a + ' ' + idx.x + ' ' + idx.y + ')');
        r.setAttribute('fill', '#b6ffd2');
        g.appendChild(r);
      });
    }
    function toggleLume() {
      lumeOn = !lumeOn;
      const hero = document.querySelector('.hero-section');
      if (hero) hero.classList.toggle('lume', lumeOn);
      const btn = document.getElementById('lumeBtn');
      if (btn) {
        btn.classList.toggle('on', lumeOn);
        const tx = btn.querySelector('.lume-tx');
        if (tx) tx.textContent = lumeOn ? t('lumeOn') : t('lume');
      }
      const hbtn = document.getElementById('heroLumeBtn');
      if (hbtn) hbtn.classList.toggle('on', lumeOn);
      const fab = document.getElementById('lumeFab');
      if (fab) fab.classList.toggle('on', lumeOn); /* v37: 쇼케이스 우측 하단 달/해 아이콘 토글 */
      if (lumeOn) buildLumeIndices();
      if (typeof SPB !== 'undefined' && activeWatchId === 'seiko') SPB.syncLume(lumeOn);
      if (typeof SUB !== 'undefined' && activeWatchId === 'sub') SUB.syncLume(lumeOn);
      if (typeof MOON !== 'undefined' && activeWatchId === 'moon') MOON.syncLume(lumeOn);
      if (typeof RO !== 'undefined' && activeWatchId === 'royal') RO.syncLume(lumeOn);
      if (typeof CAR !== 'undefined' && activeWatchId === 'carrera') CAR.syncLume(lumeOn);
      if (typeof NAV !== 'undefined' && activeWatchId === 'navitimer') NAV.syncLume(lumeOn);
      if (typeof BB !== 'undefined' && activeWatchId === 'bb58') BB.syncLume(lumeOn);
      if (typeof SMP !== 'undefined' && activeWatchId === 'smp300') SMP.syncLume(lumeOn);
      if (typeof OVS !== 'undefined' && activeWatchId === 'overseas') OVS.syncLume(lumeOn);
      if (typeof REV !== 'undefined' && activeWatchId === 'reverso') REV.syncLume(lumeOn);
      if (typeof LNG !== 'undefined' && activeWatchId === 'longines') LNG.syncLume(lumeOn);
      if (typeof DW !== 'undefined' && activeWatchId === 'dw5600') DW.syncLume(lumeOn);
      if (typeof PEPSI !== 'undefined' && activeWatchId === 'pepsi') PEPSI.syncLume(lumeOn);
      if (typeof SNOW !== 'undefined' && activeWatchId === 'snowflake') SNOW.syncLume(lumeOn);
      if (typeof NAUT !== 'undefined' && activeWatchId === 'nautilus') NAUT.syncLume(lumeOn);
      if (typeof TANK !== 'undefined' && activeWatchId === 'tankmust') TANK.syncLume(lumeOn);
      if (typeof MARK !== 'undefined' && activeWatchId === 'markxx') MARK.syncLume(lumeOn);
    }

    /* ── 충전 경고: 2초 운침 시연 ── */
    function startChgTick(dur) {
      clearInterval(chgTimer);
      const t0 = Date.now();
      let k = 0;
      mainSecHand.classList.remove('hand-tick');
      mainSecHand.classList.add('hand-instant');
      const tick = () => {
        if (Date.now() - t0 > dur + 800) {
          clearInterval(chgTimer);
          mainSecHand.classList.remove('hand-instant');
          mainSecHand.classList.add('hand-tick');
          return;
        }
        k = (k + 2) % 60;
        setHand(mainSecHand, k * 6, 485, 678);
      };
      tick();
      chgTimer = setInterval(tick, 2000);
    }

    /* Adjust 시트 직접 조작 버튼 (A·B·용두) — 핫스팟과 같은 짧게/길게 동작 */
    bindHotspot(document.getElementById('dcA'), () => hotspotA(false), () => hotspotA(true), 'A');
    bindHotspot(document.getElementById('dcB'), () => hotspotB(false), () => hotspotB(true), 'B');
