// Watch Box v73 — watches/dw5600.js: CASIO G-SHOCK DW-5600E-1 (Module 3229) 전용 로직·데이터
// 첫 디지털(무료) 시계 — 용두 없음 · 실제 버튼 A(ADJUST)·B(START/STOP)·C(MODE)·D(LIGHT) 4개
// 공식 Operation Guide 3229 1:1 — TIME / ALM / TMR / STW 4모드 · EL 백라이트(청록) · 플래시 알림 · 풀 오토 캘린더

    const DW_I18N = {
      ko: {
        liveTitle: 'G-SHOCK 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '쇼크 레지스트 · 20 BAR', demoWord: '시연', livePill: '실시간', manualPill: '직접 조작', exTag: '예시',
        modeTIME: '시각', modeALM: '알람', modeTMR: '타이머', modeSTW: '스톱워치',
        pillTIME: 'TIME · 기본 시각', pillALM: 'ALM · 알람', pillTMR: 'TMR · 타이머', pillSTW: 'STW · 스톱워치',
        setWord: '설정 중', basicWord: '기본',
        fieldNames: { TIME: ['초', '시', '분', '연', '월', '일'], ALM: ['시', '분', '월', '일'], TMR: ['시', '분', '초'] },
        hintAlmHold: '알람 설정은 A 버튼을 길게(2초) 누르세요', hintTmrHold: '타이머 설정은 A 버튼을 길게(2초) 누르세요',
        toastFlashOn: '플래시 알림 ON', toastFlashOff: '플래시 알림 OFF',
        toastAutoOn: '자동 반복 AUTO ON', toastAutoOff: '자동 반복 AUTO OFF',
        toastAlmNone: '알람 · 시보 모두 OFF', toastAlmBoth: '알람 + 시보 ON', toastAlmOnly: '알람만 ON', toastSigOnly: '시보만 ON',
        toastSecReset: '초 00 · 분 +1 (30~59초)', toastTmrReset: '타이머를 처음 시간으로 되돌렸습니다', toastStwReset: '스톱워치 00\'00"00 리셋',
        manualTitle: '직접 조작 · G-SHOCK DW-5600', manualCap: 'A·B·C·D 버튼을 눌러 실제로 조작해 보세요. 짧게/길게를 구분하고, 모드(C)로 TIME·ALM·TMR·STW를 오갑니다.',
        manualLog: '직접 조작을 시작합니다 — TIME 모드.',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? ' · ' + field + ' 설정' : ''} · 알람 ${almOn ? 'ON' : 'OFF'} · 시보 ${sigOn ? 'ON' : 'OFF'} · 플래시 ${flashOn ? 'ON' : 'OFF'} · ${is24 ? '24시간' : '12시간'}`,
        logMode: (m) => `C 모드 전환 → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? '길게' : '짧게'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} 설정 → ${f} 깜빡임`,
        logSetEnd: (m) => `${m} 설정 완료`,
        logEl: 'D EL 백라이트 ON (2초)',
        logFlash: (on) => `플래시 알림 ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `알람·시보 상태 → ${t}`,
        logTime: (hhmm) => `시각 → ${hhmm}`,
        logD1224: (is24) => `12/24시간 → ${is24 ? '24시간' : '12시간'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: '타이머 시작', logTmrStop: (s) => `타이머 정지 (남은 ${s})`, logTmrReset: '타이머 초기값 리셋',
        logStwStart: '스톱워치 시작', logStwStop: (s) => `스톱워치 정지 (${s})`, logStwSplit: (s) => `스플릿 (${s})`, logStwReset: '스톱워치 리셋',
        logResetNow: '지금 시각으로 복귀',
        featN: {
          dwTime: '기본 화면 — 시각·날짜·요일', dwLight: 'EL 백라이트 — 청록 불빛', dwFlash: '플래시 알림 켜기/끄기', dwSetTime: '시각·달력 맞추기', dw1224: '12/24시간 전환',
          dwMode: '모드 전환 TIME·ALM·TMR·STW', dwAlmTone: '알람·시보 켜고 끄기', dwAlmSet: '알람 시각·날짜 맞추기',
          dwTmrSet: '타이머 시간 설정·자동 반복', dwTmrRun: '카운트다운 시작·정지·리셋', dwStw: '스톱워치 — 1/100초 측정'
        },
        featX: {
          dwTime: ['TIME 모드', '현재 시각(시:분:초)과 요일(SU~SA), 월-일, 12/24시간 표시를 한눈에 보여 줍니다'],
          dwLight: ['D 버튼 · 2초', 'D(오른쪽 아래 LIGHT)를 누르면 액정 전체가 청록색으로 빛나고 약 2초 뒤에 서서히 꺼집니다'],
          dwFlash: ['B 길게(2초)', 'B를 2초 이상 누르면 플래시 알림이 켜지고 LCD에 ✦ 아이콘이 표시됩니다. 알람·타이머 때 화면이 청록색으로 점멸합니다'],
          dwSetTime: ['A → C 이동 · B 변경', 'A를 눌러 설정에 들어가 C로 초→시→분→연→월→일을 옮기고 B로 값을 바꿉니다. 초가 30~59초일 때 B를 누르면 분이 1 올라가고 초는 00이 됩니다'],
          dw1224: ['D 버튼 (설정 중)', 'TIME 설정 중에 D를 누를 때마다 12시간(PM 표시)과 24시간(24H 표시) 형식이 바뀝니다'],
          dwMode: ['C 버튼', 'C(왼쪽 아래 MODE)를 누를 때마다 알람(ALM) → 타이머(TMR) → 스톱워치(STW) → 시각(TIME) 순서로 바뀝니다'],
          dwAlmTone: ['B 버튼 (ALM 모드)', 'B를 누를 때마다 알람+시보 둘 다 ON → 둘 다 OFF → 알람만 ON → 시보만 ON 순서로 바뀝니다'],
          dwAlmSet: ['A 길게(2초) → C 이동 · B 변경', 'ALM 모드에서 A를 길게 눌러 시→분→월→일 순서로 설정합니다. 월·일을 "--"로 두면 매일, 날짜만 "--"면 1개월(매달 같은 날), 월만 정하면 월간 알람입니다'],
          dwTmrSet: ['A 길게 → C 이동 · B 변경 · D AUTO', 'TMR 모드에서 A를 길게 눌러 시→분→초를 맞추고, D로 자동 반복(AUTO)을 켜고 끕니다'],
          dwTmrRun: ['B 시작·정지 · A 리셋', 'B로 시작하고 다시 누르면 멈춥니다. 멈춘 상태에서 A를 누르면 처음 설정한 시간으로 돌아갑니다. 0이 되면 경보음이 울립니다'],
          dwStw: ['B 시작·정지 · A 스플릿/리셋', '1/100초까지 재고 60분이 지나면 시:분:초로 바뀝니다. 작동 중 A는 스플릿(중간 기록), 정지 중 A는 00\'00"00 리셋입니다']
        },
        caps: {
          dwTime: [
            '1단계: TIME 모드 기본 화면입니다. 왼쪽 위에 요일(SU~SA), 오른쪽 위 상자에 월-일(M-DD), 가운데 큰 글씨로 시:분과 작은 초를 표시합니다.',
            '2단계: 화면은 기기의 현재 시각과 날짜를 1초마다 자동으로 갱신합니다. 알람·시보·플래시 아이콘은 켜져 있을 때만 LCD에 나타납니다.'
          ],
          dwLight: [
            '1단계: D 버튼(오른쪽 아래 LIGHT)을 누르면 일렉트로 루미네선트 백라이트가 켜져 액정 전체가 은은한 청록색으로 빛납니다. 어두운 곳에서도 숫자를 읽을 수 있습니다.',
            '2단계: 백라이트는 약 2초 동안 켜졌다가 서서히 꺼집니다. 위쪽 ☾ 야광 버튼을 누르면 원하는 만큼 계속 켜 둘 수도 있습니다.'
          ],
          dwFlash: [
            '1단계: TIME 모드에서 B 버튼을 2초 이상 길게 누르면 플래시 알림이 켜지고 LCD 오른쪽에 ✦ 아이콘이 나타납니다.',
            '2단계: 플래시 알림이 켜진 상태에서 알람·타이머가 울리면 소리와 함께 액정이 청록색으로 점멸합니다(시보는 소리만 울립니다).',
            '3단계: B 버튼을 다시 2초 이상 길게 누르면 플래시 알림이 꺼지고 ✦ 아이콘이 사라집니다.'
          ],
          dwSetTime: [
            '1단계: TIME 모드에서 A 버튼을 누르면 설정에 들어가고 "초"가 깜빡입니다. 이때 초는 멈춥니다.',
            '2단계: 초가 깜빡일 때 B를 누르면 초가 00으로 돌아갑니다. 30~59초 사이였다면 분이 1분 올라갑니다.',
            '3단계: C를 눌러 "시"로 옮기면 시가 깜빡입니다. B를 누를 때마다 1씩 올라갑니다.',
            '4단계: C를 다시 누르면 "분"이 깜빡입니다. B로 분을 올립니다.',
            '5단계: C를 누르면 "연"이 깜빡이고 오른쪽 상자에 연도가 표시됩니다. B로 연도를 바꿉니다.',
            '6단계: C를 누르면 "월"이 깜빡입니다. B로 월을 바꿉니다.',
            '7단계: C를 누르면 "일"이 깜빡입니다. B로 날짜를 바꿉니다. 2000~2099년까지 윤년과 월별 날짜 수는 기기가 자동으로 계산합니다.',
            '8단계: A를 누르면 설정이 끝나고 맞춘 시각부터 바로 다시 흐릅니다.'
          ],
          dw1224: [
            '1단계: TIME 설정 중에 D를 누르면 12시간 형식으로 바뀌고 오후일 때 왼쪽에 PM이 표시됩니다.',
            '2단계: D를 한 번 더 누르면 24시간 형식으로 바뀌고 왼쪽 표시가 24H로 바뀝니다.',
            '3단계: A를 눌러 설정을 마치면 바꾼 형식 그대로 TIME 화면이 이어집니다.'
          ],
          dwMode: [
            '1단계: C 버튼을 누르면 알람 모드(AL)로 바뀌고 알람 시각이 표시됩니다.',
            '2단계: C를 다시 누르면 카운트다운 타이머(TR)로 바뀝니다.',
            '3단계: C를 다시 누르면 스톱워치(ST)로 바뀝니다.',
            '4단계: C를 한 번 더 누르면 기본 시각 화면(TIME)으로 돌아옵니다.'
          ],
          dwAlmTone: [
            '1단계: ALM 모드에서 B를 누르면 경보음(종 아이콘)과 시보(신호 아이콘)가 둘 다 켜집니다.',
            '2단계: B를 다시 누르면 알람과 시보가 모두 꺼집니다 — LCD에서 두 아이콘이 사라집니다.',
            '3단계: B를 한 번 더 누르면 알람만 켜집니다(종 아이콘만 표시).',
            '4단계: B를 다시 누르면 시보만 켜집니다(신호 아이콘만 표시). 매시 정각에 짧게 삐- 소리가 납니다.'
          ],
          dwAlmSet: [
            '1단계: ALM 모드에서 A 버튼을 2초 이상 길게 누르면 설정에 들어가고 "시"가 깜빡입니다.',
            '2단계: B를 눌러 알람 시를 맞춥니다.',
            '3단계: C를 눌러 "분"으로 옮기고 B로 맞춥니다.',
            '4단계: C를 누르면 "월"이 깜빡입니다. B로 1~12월을 고르거나 "--"로 두면 매달 울립니다.',
            '5단계: C를 누르면 "일"이 깜빡입니다. B로 날짜를 정하거나 "--"로 두면 1개월 알람(매달 같은 날)이 됩니다.',
            '6단계: A를 누르면 설정이 끝납니다. 월과 일을 둘 다 정하면 그 날짜에만 울리는 날짜 알람, 월만 정하면 그 달 내내 울리는 월간 알람입니다.'
          ],
          dwTmrSet: [
            '1단계: TMR 모드에서 A를 길게 누르면 설정에 들어가고 "시"가 깜빡입니다.',
            '2단계: C로 "분"·"초"를 옮기고 B로 값을 올립니다. 1초부터 24시간까지 맞출 수 있습니다.',
            '3단계: 설정 중에 D를 누르면 자동 반복(AUTO)이 켜지고 LCD 오른쪽 위에 AUTO가 표시됩니다. 한 번 더 누르면 꺼집니다.',
            '4단계: A를 누르면 설정이 끝나고 맞춘 시간이 표시됩니다.'
          ],
          dwTmrRun: [
            '1단계: TMR 모드에서 B를 누르면 카운트다운이 시작됩니다. 1초마다 줄어드는 숫자를 볼 수 있습니다.',
            '2단계: B를 다시 누르면 멈추고, 다시 누르면 이어서 계속됩니다. 멈춘 상태에서 A를 누르면 처음 설정한 시간으로 되돌아갑니다.',
            '3단계: 0이 되면 전자 경보음이 울립니다. 플래시 알림이 켜져 있으면 액정이 청록색으로 함께 점멸하고, AUTO가 켜져 있으면 처음 시간부터 다시 시작합니다.',
            '4단계: AUTO가 꺼져 있을 때는 0에서 멈춥니다. A를 누르면 초기값으로 돌아가 다시 시작할 수 있습니다.'
          ],
          dwStw: [
            '1단계: STW 모드에서 B를 누르면 스톱워치가 시작되고 1/100초 숫자가 빠르게 올라갑니다. 60분이 지나면 시:분:초 형식으로 바뀝니다.',
            '2단계: 작동 중에 A를 누르면 스플릿 — 화면이 그 순간에 멈추고 오른쪽 위에 SPL이 표시됩니다. 내부 측정은 계속됩니다.',
            '3단계: A를 한 번 더 누르면 스플릿이 풀리고 현재 측정 시간으로 돌아옵니다.',
            '4단계: B를 누르면 스톱워치가 정지합니다.',
            '5단계: 정지 상태에서 A를 누르면 00\'00"00으로 리셋됩니다.'
          ]
        }
      },
      en: {
        liveTitle: 'G-SHOCK running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: 'Shock resistant · 20 BAR', demoWord: 'Demo', livePill: 'LIVE', manualPill: 'MANUAL', exTag: 'Example',
        modeTIME: 'Time', modeALM: 'Alarm', modeTMR: 'Timer', modeSTW: 'Stopwatch',
        pillTIME: 'TIME · Timekeeping', pillALM: 'ALM · Alarm', pillTMR: 'TMR · Timer', pillSTW: 'STW · Stopwatch',
        setWord: 'Setting', basicWord: 'Normal',
        fieldNames: { TIME: ['Seconds', 'Hour', 'Minutes', 'Year', 'Month', 'Day'], ALM: ['Hour', 'Minutes', 'Month', 'Day'], TMR: ['Hour', 'Minutes', 'Seconds'] },
        hintAlmHold: 'Hold A (2 s) to set the alarm', hintTmrHold: 'Hold A (2 s) to set the timer',
        toastFlashOn: 'Flash alert ON', toastFlashOff: 'Flash alert OFF',
        toastAutoOn: 'Auto-repeat AUTO ON', toastAutoOff: 'Auto-repeat AUTO OFF',
        toastAlmNone: 'Alarm · signal both OFF', toastAlmBoth: 'Alarm + signal ON', toastAlmOnly: 'Alarm only ON', toastSigOnly: 'Signal only ON',
        toastSecReset: 'Seconds 00 · +1 minute (30–59 s)', toastTmrReset: 'Timer reset to start time', toastStwReset: 'Stopwatch reset 00\'00"00',
        manualTitle: 'Manual control · G-SHOCK DW-5600', manualCap: 'Press A·B·C·D to operate the watch. Short and long presses differ; C cycles TIME·ALM·TMR·STW.',
        manualLog: 'Manual control started — TIME mode.',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? ' · setting ' + field : ''} · Alarm ${almOn ? 'ON' : 'OFF'} · Signal ${sigOn ? 'ON' : 'OFF'} · Flash ${flashOn ? 'ON' : 'OFF'} · ${is24 ? '24-hour' : '12-hour'}`,
        logMode: (m) => `C mode → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? 'long' : 'short'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} setting → ${f} flashing`,
        logSetEnd: (m) => `${m} setting done`,
        logEl: 'D EL backlight ON (2 s)',
        logFlash: (on) => `Flash alert ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `Alarm · signal → ${t}`,
        logTime: (hhmm) => `Time → ${hhmm}`,
        logD1224: (is24) => `12/24-hour → ${is24 ? '24-hour' : '12-hour'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: 'Timer started', logTmrStop: (s) => `Timer stopped (${s} left)`, logTmrReset: 'Timer reset to start time',
        logStwStart: 'Stopwatch started', logStwStop: (s) => `Stopwatch stopped (${s})`, logStwSplit: (s) => `Split (${s})`, logStwReset: 'Stopwatch reset',
        logResetNow: 'Reset to current time',
        featN: {
          dwTime: 'Main display — time, date, day', dwLight: 'EL backlight — mint glow', dwFlash: 'Flash alert on / off', dwSetTime: 'Set time & calendar', dw1224: '12/24-hour format',
          dwMode: 'Mode switch TIME·ALM·TMR·STW', dwAlmTone: 'Alarm & hourly signal on/off', dwAlmSet: 'Set alarm time & date',
          dwTmrSet: 'Timer setting & auto-repeat', dwTmrRun: 'Countdown start · stop · reset', dwStw: 'Stopwatch — 1/100 sec'
        },
        featX: {
          dwTime: ['TIME mode', 'Shows the current time (H:MM:SS), day of week (SU–SA), month-day box and 12/24-hour indicator at a glance'],
          dwLight: ['D button · 2 s', 'Press D (LIGHT, lower right) and the whole LCD glows mint-cyan, fading out after about 2 seconds'],
          dwFlash: ['B long (2 s)', 'Hold B for 2 s to turn on the flash alert — a ✦ icon appears on the LCD and the display flashes mint for alarms and the timer'],
          dwSetTime: ['A → C moves · B changes', 'Press A to enter setting, C to move seconds→hour→minutes→year→month→day and B to change. Pressing B at 30–59 seconds resets seconds to 00 and adds one minute'],
          dw1224: ['D button (in setting)', 'During TIME setting, each press of D toggles 12-hour (PM shown) and 24-hour (24H shown) formats'],
          dwMode: ['C button', 'Each press of C (MODE, lower left) cycles Alarm (ALM) → Timer (TMR) → Stopwatch (STW) → Time (TIME)'],
          dwAlmTone: ['B button (ALM mode)', 'Each press of B cycles both alarm + signal ON → both OFF → alarm only ON → signal only ON'],
          dwAlmSet: ['A long (2 s) → C moves · B changes', 'In ALM mode hold A to set hour→minutes→month→day. With month/day "--" it is a daily alarm; date "--" gives a 1-month alarm; month only gives a monthly alarm'],
          dwTmrSet: ['A long → C moves · B changes · D AUTO', 'In TMR mode hold A to set hour→minutes→seconds; D turns auto-repeat (AUTO) on and off'],
          dwTmrRun: ['B start/stop · A reset', 'Press B to start and again to pause. While stopped, A resets to the start time. A beeper sounds at zero'],
          dwStw: ['B start/stop · A split/reset', 'Measures to 1/100 sec; after 60 minutes it shows hours:minutes:seconds. While running A takes a split; while stopped A resets to 00\'00"00']
        },
        caps: {
          dwTime: [
            'Step 1: The TIME mode main display. Day of week (SU–SA) at top left, month-day (M-DD) in the top-right box, large hours:minutes with small seconds in the centre.',
            'Step 2: The display updates from the device clock every second. Alarm, hourly signal and flash icons appear only while they are switched on.'
          ],
          dwLight: [
            'Step 1: Press D (LIGHT, lower right) and the electroluminescent backlight turns on — the whole LCD glows a soft mint-cyan so you can read it in the dark.',
            'Step 2: The backlight stays on for about 2 seconds and fades out. You can also press the ☾ Lume pill above to keep it lit as long as you like.'
          ],
          dwFlash: [
            'Step 1: In TIME mode, hold B for 2 seconds to switch the flash alert on — a ✦ icon appears on the right of the LCD.',
            'Step 2: With the flash alert on, the display flashes mint together with the beeper for alarms and the timer (the hourly signal only beeps).',
            'Step 3: Hold B for 2 seconds again to switch the flash alert off — the ✦ icon disappears.'
          ],
          dwSetTime: [
            'Step 1: Press A in TIME mode to enter setting — "seconds" flashes and the seconds stop.',
            'Step 2: Press B while seconds flash to reset them to 00. If they were between 30 and 59, the minutes go up by one.',
            'Step 3: Press C to move to "hour" — it flashes. Each press of B adds one hour.',
            'Step 4: Press C again to move to "minutes". Press B to raise the minutes.',
            'Step 5: Press C to move to "year" — the year appears in the right-hand box. Press B to change the year.',
            'Step 6: Press C to move to "month" — change it with B.',
            'Step 7: Press C to move to "day" — change it with B. Leap years and month lengths from 2000 to 2099 are handled automatically.',
            'Step 8: Press A to finish; the clock starts running from the new time.'
          ],
          dw1224: [
            'Step 1: Press D during TIME setting to switch to 12-hour format — PM appears on the left for afternoon times.',
            'Step 2: Press D once more to switch to 24-hour format — the indicator on the left changes to 24H.',
            'Step 3: Press A to finish setting; the TIME screen continues in the chosen format.'
          ],
          dwMode: [
            'Step 1: Press C to switch to Alarm mode (AL), showing the alarm time.',
            'Step 2: Press C again to switch to the countdown Timer (TR).',
            'Step 3: Press C again to switch to the Stopwatch (ST).',
            'Step 4: Press C once more to return to the main Time screen (TIME).'
          ],
          dwAlmTone: [
            'Step 1: In ALM mode press B to turn both the alarm (bell icon) and the hourly signal (signal icon) on.',
            'Step 2: Press B again to turn both off — both icons disappear from the LCD.',
            'Step 3: Press B again for alarm only (bell icon shown).',
            'Step 4: Press B again for signal only (signal icon shown). It beeps briefly on every hour.'
          ],
          dwAlmSet: [
            'Step 1: In ALM mode hold A for 2 seconds to enter setting — "hour" flashes.',
            'Step 2: Press B to set the alarm hour.',
            'Step 3: Press C to move to "minutes" and set them with B.',
            'Step 4: Press C to reach "month" — choose 1–12 with B or "--" for every month.',
            'Step 5: Press C for "day" — choose a date with B, or "--" for a 1-month alarm (same day every month).',
            'Step 6: Press A to finish. Month and day both set gives a date alarm; month only gives a monthly alarm for that whole month.'
          ],
          dwTmrSet: [
            'Step 1: In TMR mode hold A to enter setting — "hour" flashes.',
            'Step 2: Press C to move to minutes and seconds and B to raise the value (1 second to 24 hours).',
            'Step 3: Press D while setting to switch auto-repeat (AUTO) on — AUTO appears at the top right of the LCD. Press again to switch it off.',
            'Step 4: Press A to finish; the set time is shown.'
          ],
          dwTmrRun: [
            'Step 1: In TMR mode press B to start the countdown — the number counts down every second.',
            'Step 2: Press B again to pause; press again to resume. While stopped, A resets to the start time.',
            'Step 3: At zero the electronic beeper sounds. If the flash alert is on, the LCD flashes mint too; if AUTO is on, the timer restarts from the start time.',
            'Step 4: With AUTO off the timer stops at zero. Press A to reset to the start time and go again.'
          ],
          dwStw: [
            'Step 1: In STW mode press B to start the stopwatch — the hundredths race up. After 60 minutes it switches to hours:minutes:seconds.',
            'Step 2: While running, press A for a split — the display freezes and SPL appears at the top right while timing continues internally.',
            'Step 3: Press A again to release the split and return to the running time.',
            'Step 4: Press B to stop the stopwatch.',
            'Step 5: While stopped, press A to reset to 00\'00"00.'
          ]
        }
      },
      ja: {
        liveTitle: 'G-SHOCK ライブ作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '耐衝撃・20 BAR', demoWord: 'デモ', livePill: 'ライブ', manualPill: 'マニュアル', exTag: '例',
        modeTIME: '時刻', modeALM: 'アラーム', modeTMR: 'タイマー', modeSTW: 'ストップウォッチ',
        pillTIME: 'TIME · 基本時刻', pillALM: 'ALM · アラーム', pillTMR: 'TMR · タイマー', pillSTW: 'STW · ストップウォッチ',
        setWord: '設定中', basicWord: '通常',
        fieldNames: { TIME: ['秒', '時', '分', '年', '月', '日'], ALM: ['時', '分', '月', '日'], TMR: ['時', '分', '秒'] },
        hintAlmHold: 'アラーム設定は A を長押し（2秒）してください', hintTmrHold: 'タイマー設定は A を長押し（2秒）してください',
        toastFlashOn: 'フラッシュアラート ON', toastFlashOff: 'フラッシュアラート OFF',
        toastAutoOn: '自動リピート AUTO ON', toastAutoOff: '自動リピート AUTO OFF',
        toastAlmNone: 'アラーム・時報 ともに OFF', toastAlmBoth: 'アラーム＋時報 ON', toastAlmOnly: 'アラームのみ ON', toastSigOnly: '時報のみ ON',
        toastSecReset: '秒 00・分 +1（30〜59秒）', toastTmrReset: 'タイマーを最初の時間に戻しました', toastStwReset: 'ストップウォッチ 00\'00"00 リセット',
        manualTitle: '直接操作 · G-SHOCK DW-5600', manualCap: 'A・B・C・D ボタンを押して実際に操作してみてください。短押し・長押しを区別し、C で TIME・ALM・TMR・STW を切り替えます。',
        manualLog: '直接操作を開始します — TIME モード。',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? '・' + field + '設定' : ''}・アラーム ${almOn ? 'ON' : 'OFF'}・時報 ${sigOn ? 'ON' : 'OFF'}・フラッシュ ${flashOn ? 'ON' : 'OFF'}・${is24 ? '24時間' : '12時間'}`,
        logMode: (m) => `C モード切替 → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? '長押し' : '短押し'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} 設定 → ${f} 点滅`,
        logSetEnd: (m) => `${m} 設定完了`,
        logEl: 'D EL バックライト ON（2秒）',
        logFlash: (on) => `フラッシュアラート ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `アラーム・時報 → ${t}`,
        logTime: (hhmm) => `時刻 → ${hhmm}`,
        logD1224: (is24) => `12/24時間 → ${is24 ? '24時間' : '12時間'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: 'タイマー開始', logTmrStop: (s) => `タイマー停止（残り ${s}）`, logTmrReset: 'タイマー初期値リセット',
        logStwStart: 'ストップウォッチ開始', logStwStop: (s) => `ストップウォッチ停止（${s}）`, logStwSplit: (s) => `スプリット（${s}）`, logStwReset: 'ストップウォッチリセット',
        logResetNow: '現在時刻に戻す',
        featN: {
          dwTime: '基本画面 — 時刻・日付・曜日', dwLight: 'EL バックライト — 青緑の光', dwFlash: 'フラッシュアラート ON/OFF', dwSetTime: '時刻・カレンダー合わせ', dw1224: '12/24時間表示切替',
          dwMode: 'モード切替 TIME・ALM・TMR・STW', dwAlmTone: 'アラーム・時報の ON/OFF', dwAlmSet: 'アラーム時刻・日付合わせ',
          dwTmrSet: 'タイマー設定・自動リピート', dwTmrRun: 'カウントダウン開始・停止・リセット', dwStw: 'ストップウォッチ — 1/100秒計測'
        },
        featX: {
          dwTime: ['TIME モード', '現在時刻（時:分:秒）と曜日（SU〜SA）、月-日、12/24時間表示をひと目で表示します'],
          dwLight: ['D ボタン・2秒', 'D（右下 LIGHT）を押すと液晶全体が青緑色に光り、約2秒後にゆっくり消えます'],
          dwFlash: ['B 長押し（2秒）', 'B を2秒以上押すとフラッシュアラートがオンになり、LCD に ✦ アイコンが出ます。アラーム・タイマー時に画面が青緑で点滅します'],
          dwSetTime: ['A → C 移動・B 変更', 'A で設定に入り、C で秒→時→分→年→月→日、B で値を変えます。秒が30〜59のとき B を押すと分が1つ上がり秒は00になります'],
          dw1224: ['D ボタン（設定中）', 'TIME 設定中に D を押すたびに12時間（PM表示）と24時間（24H表示）が切り替わります'],
          dwMode: ['C ボタン', 'C（左下 MODE）を押すたびにアラーム（ALM）→タイマー（TMR）→ストップウォッチ（STW）→時刻（TIME）の順に切り替わります'],
          dwAlmTone: ['B ボタン（ALM モード）', 'B を押すたびにアラーム＋時報 両方 ON → 両方 OFF → アラームのみ ON → 時報のみ ON と切り替わります'],
          dwAlmSet: ['A 長押し（2秒）→ C 移動・B 変更', 'ALM モードで A を長押しし、時→分→月→日の順に設定します。月・日を "--" にすると毎日、日付のみ "--" なら1か月（毎月同じ日）、月のみなら月間アラームです'],
          dwTmrSet: ['A 長押し → C 移動・B 変更・D AUTO', 'TMR モードで A を長押しし、時→分→秒を合わせます。D で自動リピート（AUTO）をオン・オフします'],
          dwTmrRun: ['B 開始・停止・A リセット', 'B で開始し、もう一度押すと停止します。停止中に A を押すと最初の時間に戻ります。0 になると電子音が鳴ります'],
          dwStw: ['B 開始・停止・A スプリット/リセット', '1/100秒まで計測し、60分を超えると時:分:秒に変わります。作動中 A はスプリット、停止中 A は 00\'00"00 リセットです']
        },
        caps: {
          dwTime: [
            '1段階：TIME モードの基本画面です。左上に曜日（SU〜SA）、右上の枠に月-日（M-DD）、中央に大きな時:分と小さな秒を表示します。',
            '2段階：画面は端末の現在時刻と日付を1秒ごとに自動で更新します。アラーム・時報・フラッシュのアイコンはオンのときだけ LCD に表示されます。'
          ],
          dwLight: [
            '1段階：D ボタン（右下 LIGHT）を押すとエレクトロルミネセンス バックライトが点灯し、液晶全体が淡い青緑色に光ります。暗い場所でも数字が読めます。',
            '2段階：バックライトは約2秒点灯してからゆっくり消えます。上の ☾ 夜光ボタンを押せば、好きなだけ点灯させておくこともできます。'
          ],
          dwFlash: [
            '1段階：TIME モードで B ボタンを2秒以上長押しするとフラッシュアラートがオンになり、LCD 右側に ✦ アイコンが現れます。',
            '2段階：フラッシュアラートがオンのとき、アラーム・タイマーが鳴ると音とともに液晶が青緑色に点滅します（時報は音のみ）。',
            '3段階：B ボタンをもう一度2秒以上長押しするとフラッシュアラートがオフになり、✦ アイコンが消えます。'
          ],
          dwSetTime: [
            '1段階：TIME モードで A ボタンを押すと設定に入り、「秒」が点滅します。この間、秒は止まります。',
            '2段階：秒が点滅しているとき B を押すと秒が00に戻ります。30〜59秒のときは分が1分上がります。',
            '3段階：C を押して「時」に移ると時が点滅します。B を押すたびに1ずつ上がります。',
            '4段階：C をもう一度押すと「分」が点滅します。B で分を上げます。',
            '5段階：C を押すと「年」が点滅し、右の枠に年が表示されます。B で年を変えます。',
            '6段階：C を押すと「月」が点滅します。B で月を変えます。',
            '7段階：C を押すと「日」が点滅します。B で日付を変えます。2000〜2099年のうるう年と月ごとの日数は自動で計算されます。',
            '8段階：A を押すと設定が終わり、合わせた時刻からすぐに進み始めます。'
          ],
          dw1224: [
            '1段階：TIME 設定中に D を押すと12時間表示になり、午後のときは左に PM と表示されます。',
            '2段階：D をもう一度押すと24時間表示になり、左の表示が 24H に変わります。',
            '3段階：A を押して設定を終えると、選んだ表示形式のまま TIME 画面が続きます。'
          ],
          dwMode: [
            '1段階：C ボタンを押すとアラームモード（AL）に切り替わり、アラーム時刻が表示されます。',
            '2段階：C をもう一度押すとカウントダウンタイマー（TR）に切り替わります。',
            '3段階：C をもう一度押すとストップウォッチ（ST）に切り替わります。',
            '4段階：C をもう一度押すと基本時刻画面（TIME）に戻ります。'
          ],
          dwAlmTone: [
            '1段階：ALM モードで B を押すと、アラーム（ベルアイコン）と時報（信号アイコン）が両方オンになります。',
            '2段階：B をもう一度押すとアラームと時報が両方オフになります — LCD から2つのアイコンが消えます。',
            '3段階：B をもう一度押すとアラームのみオンになります（ベルアイコンのみ表示）。',
            '4段階：B をもう一度押すと時報のみオンになります（信号アイコンのみ表示）。毎正時に短くピッと鳴ります。'
          ],
          dwAlmSet: [
            '1段階：ALM モードで A ボタンを2秒以上長押しすると設定に入り、「時」が点滅します。',
            '2段階：B を押してアラームの時を合わせます。',
            '3段階：C を押して「分」に移り、B で合わせます。',
            '4段階：C を押すと「月」が点滅します。B で1〜12月を選ぶか "--" にすると毎月鳴ります。',
            '5段階：C を押すと「日」が点滅します。B で日付を決めるか "--" にすると1か月アラーム（毎月同じ日）になります。',
            '6段階：A を押すと設定が終わります。月と日を両方決めるとその日付だけに鳴る日付アラーム、月のみならその月の間ずっと鳴る月間アラームです。'
          ],
          dwTmrSet: [
            '1段階：TMR モードで A を長押しすると設定に入り、「時」が点滅します。',
            '2段階：C で「分」・「秒」に移り、B で値を上げます。1秒から24時間まで合わせられます。',
            '3段階：設定中に D を押すと自動リピート（AUTO）がオンになり、LCD 右上に AUTO と表示されます。もう一度押すとオフになります。',
            '4段階：A を押すと設定が終わり、合わせた時間が表示されます。'
          ],
          dwTmrRun: [
            '1段階：TMR モードで B を押すとカウントダウンが始まります。1秒ごとに減る数字が見えます。',
            '2段階：B をもう一度押すと止まり、もう一度押すと続きから再開します。停止中に A を押すと最初の時間に戻ります。',
            '3段階：0 になると電子音が鳴ります。フラッシュアラートがオンなら液晶も青緑色に点滅し、AUTO がオンなら最初の時間から再び始まります。',
            '4段階：AUTO がオフのときは 0 で止まります。A を押すと初期値に戻り、また開始できます。'
          ],
          dwStw: [
            '1段階：STW モードで B を押すとストップウォッチが始まり、1/100秒の数字が速く進みます。60分を超えると時:分:秒表示に変わります。',
            '2段階：作動中に A を押すとスプリット — 画面がその瞬間で止まり、右上に SPL と表示されます。計測は内部で続いています。',
            '3段階：A をもう一度押すとスプリットが解除され、現在の計測時間に戻ります。',
            '4段階：B を押すとストップウォッチが停止します。',
            '5段階：停止中に A を押すと 00\'00"00 にリセットされます。'
          ]
        }
      }
    };

    const DW_FEATURES = {
      sat: [
        { id: 'dwTime', key: 'TIME', steps: [
          { mode: 'TIME', setting: null, dur: 2000 },
          { mode: 'TIME', setting: null, dur: 2000 }
        ] },
        { id: 'dwLight', key: 'D', steps: [
          { mode: 'TIME', setting: null, el: true, dur: 2300 },
          { mode: 'TIME', setting: null, el: false, dur: 1500 }
        ] },
        { id: 'dwFlash', key: 'B 2s', steps: [
          { mode: 'TIME', setting: null, flashOn: true, dur: 1800, hot: 'B' },
          { mode: 'TIME', setting: null, flashOn: true, flashPulse: true, dur: 1800 },
          { mode: 'TIME', setting: null, flashOn: false, dur: 1500, hot: 'B' }
        ] },
        { id: 'dwSetTime', key: 'A · C · B', steps: [
          { mode: 'TIME', setting: 0, dur: 1900, hot: 'A' },
          { mode: 'TIME', setting: 0, inc: 's', dur: 1900, hot: 'B' },
          { mode: 'TIME', setting: 1, dur: 1900, hot: 'C' },
          { mode: 'TIME', setting: 2, dur: 1900, hot: 'C' },
          { mode: 'TIME', setting: 3, dur: 2000, hot: 'C' },
          { mode: 'TIME', setting: 4, dur: 1900, hot: 'C' },
          { mode: 'TIME', setting: 5, dur: 1900, hot: 'C' },
          { mode: 'TIME', setting: null, dur: 1700, hot: 'A' }
        ] },
        { id: 'dw1224', key: 'D', steps: [
          { mode: 'TIME', setting: 0, is24: false, dur: 2200, hot: 'D' },
          { mode: 'TIME', setting: 0, is24: true, dur: 1900, hot: 'D' },
          { mode: 'TIME', setting: null, dur: 1600, hot: 'A' }
        ] }
      ],
      set: [
        { id: 'dwMode', key: 'C', steps: [
          { mode: 'ALM', setting: null, dur: 1700, hot: 'C' },
          { mode: 'TMR', setting: null, dur: 1700, hot: 'C' },
          { mode: 'STW', setting: null, dur: 1700, hot: 'C' },
          { mode: 'TIME', setting: null, dur: 1600, hot: 'C' }
        ] },
        { id: 'dwAlmTone', key: 'B', steps: [
          { mode: 'ALM', setting: null, almOn: true, sigOn: true, dur: 1900, hot: 'B' },
          { mode: 'ALM', setting: null, almOn: false, sigOn: false, dur: 1900, hot: 'B' },
          { mode: 'ALM', setting: null, almOn: true, sigOn: false, dur: 1900, hot: 'B' },
          { mode: 'ALM', setting: null, almOn: false, sigOn: true, dur: 1900, hot: 'B' }
        ] },
        { id: 'dwAlmSet', key: 'A 2s', steps: [
          { mode: 'ALM', setting: 0, dur: 1900, hot: 'A' },
          { mode: 'ALM', setting: 0, inc: 'h', dur: 1900, hot: 'B' },
          { mode: 'ALM', setting: 1, dur: 1800, hot: 'C' },
          { mode: 'ALM', setting: 2, dur: 1900, hot: 'C' },
          { mode: 'ALM', setting: 3, dur: 1900, hot: 'C' },
          { mode: 'ALM', setting: null, dur: 1700, hot: 'A' }
        ] }
      ],
      measure: [
        { id: 'dwTmrSet', key: 'A 2s · D', steps: [
          { mode: 'TMR', setting: 0, dur: 1800, hot: 'A' },
          { mode: 'TMR', setting: 1, dur: 1800, hot: 'C' },
          { mode: 'TMR', setting: 2, tmrAuto: true, dur: 2100, hot: 'D' },
          { mode: 'TMR', setting: null, dur: 1600, hot: 'A' }
        ] },
        { id: 'dwTmrRun', key: 'B · A', steps: [
          { mode: 'TMR', setting: null, tmrRun: true, tmrLeftMs: 5000, dur: 2400, hot: 'B' },
          { mode: 'TMR', setting: null, tmrRun: false, dur: 1900, hot: 'B' },
          { mode: 'TMR', setting: null, tmrZero: true, flashOn: true, sound: 'alarm', dur: 2200 },
          { mode: 'TMR', setting: null, tmrReset: true, dur: 1700, hot: 'A' }
        ] },
        { id: 'dwStw', key: 'B · A', steps: [
          { mode: 'STW', setting: null, stwRun: true, stwFrom: 0, dur: 2000, hot: 'B' },
          { mode: 'STW', setting: null, stwRun: true, stwSplit: true, stwFrom: 12340, dur: 2100, hot: 'A' },
          { mode: 'STW', setting: null, stwRun: true, stwSplit: false, dur: 1900, hot: 'A' },
          { mode: 'STW', setting: null, stwRun: false, dur: 1700, hot: 'B' },
          { mode: 'STW', setting: null, stwReset: true, dur: 1600, hot: 'A' }
        ] }
      ]
    };

    const DW = (function () {
      const WEEK = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
      const INK = '#131b18';
      const st = {
        active: false, mode: 'TIME', setting: null, set: null,
        is24: false, clockOffsetMs: 0,
        flashOn: false, almOn: false, sigOn: false,
        almH: 7, almM: 30, almMonth: 0, almDay: 0,
        tmrH: 0, tmrM: 1, tmrS: 0, tmrAuto: false, tmrInitMs: 60000, tmrLeftMs: 60000, tmrRunning: false, tmrEndAt: 0, tmrZero: false,
        stwRunning: false, stwStartAt: 0, stwAccMs: 0, stwSplit: false, stwSplitMs: 0,
        lume: false, sound: true, hot: null,
        alarmFiredKey: '', sigFiredKey: ''
      };
      let els = {}, raf = 0, lcdBuilt = false;
      let demoT = null, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let hotTimer = 0, elTimer = 0, flashTimer = 0, manualMode = false, mLogLines = [], audioCtx = null;
      let selElsPrev = [];

      function q(id) { return document.getElementById(id); }
      function L() { return DW_I18N[lang] || DW_I18N.ko; }
      function T(k) { const l = L(); return l[k] !== undefined ? l[k] : (DW_I18N.ko[k] || k); }
      function tFeatN(name) { const f = L().featN; return (f && f[name]) || name; }
      function tFeatX(name) { const f = L().featX; return (f && f[name]) || DW_I18N.ko.featX[name]; }
      function capOf(id, i) { const c = L().caps && L().caps[id]; return (c && c[i]) || (DW_I18N.ko.caps[id] && DW_I18N.ko.caps[id][i]) || ''; }
      function findFeat(id) { let hit = null; Object.values(DW_FEATURES).forEach(arr => { const f = arr.find(x => x.id === id); if (f) hit = f; }); return hit; }
      function catOf(id) { for (const k in DW_FEATURES) { if (DW_FEATURES[k].some(x => x.id === id)) return k; } return null; }
      function p2(n) { n = Math.trunc(Number(n) || 0); return String(((n % 100) + 100) % 100).padStart(2, '0'); }
      function pad2(n) { return String(n).padStart(2, '0'); }

      /* ── LCD (SVG 7-segment + 텍스트) ── */
      const SEG_MAP = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgecd', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
      function segPolys(w, h, t) {
        const gap = t * 0.16, x0 = t * 0.75, x1 = w - t * 0.75, y0 = t * 0.75, y1 = h - t * 0.75, my = h / 2, mx = w / 2;
        const f1 = (n) => n.toFixed(1);
        const hz = (cy, xa, xb) => `${f1(xa)},${f1(cy)} ${f1(xa + t * 0.55)},${f1(cy - t / 2)} ${f1(xb - t * 0.55)},${f1(cy - t / 2)} ${f1(xb)},${f1(cy)} ${f1(xb - t * 0.55)},${f1(cy + t / 2)} ${f1(xa + t * 0.55)},${f1(cy + t / 2)}`;
        const vt = (cx, ya, yb) => `${f1(cx)},${f1(ya)} ${f1(cx + t / 2)},${f1(ya + t * 0.55)} ${f1(cx + t / 2)},${f1(yb - t * 0.55)} ${f1(cx)},${f1(yb)} ${f1(cx - t / 2)},${f1(yb - t * 0.55)} ${f1(cx - t / 2)},${f1(ya + t * 0.55)}`;
        return {
          a: hz(t / 2, x0 + gap, x1 - gap), g: hz(my, x0 + gap, x1 - gap), d: hz(h - t / 2, x0 + gap, x1 - gap),
          f: vt(t / 2, y0 + gap, my - gap), b: vt(w - t / 2, y0 + gap, my - gap),
          e: vt(t / 2, my + gap, y1 - gap), c: vt(w - t / 2, my + gap, y1 - gap)
        };
      }
      function mkDigit(svg, x, y, w, h, t) {
        const NS = 'http://www.w3.org/2000/svg';
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'dw-dig');
        g.setAttribute('transform', `translate(${x},${y}) skewX(-7)`);
        const polys = segPolys(w, h, t);
        const segs = {};
        ['a', 'b', 'c', 'd', 'e', 'f', 'g'].forEach((k) => {
          const pg = document.createElementNS(NS, 'polygon');
          pg.setAttribute('points', polys[k]);
          pg.setAttribute('fill', INK);
          pg.setAttribute('opacity', '0.05');
          g.appendChild(pg);
          segs[k] = pg;
        });
        svg.appendChild(g);
        return { g, segs, last: null };
      }
      function setDigit(d, ch) {
        if (!d || d.last === ch) return;
        d.last = ch;
        const on = SEG_MAP[ch] !== undefined ? SEG_MAP[ch] : '';
        for (const k in d.segs) d.segs[k].setAttribute('opacity', on.indexOf(k) !== -1 ? '1' : (ch === ' ' ? '0.02' : '0.05'));
      }
      function mkText(svg, x, y, size, weight, anchor) {
        const NS = 'http://www.w3.org/2000/svg';
        const el = document.createElementNS(NS, 'text');
        el.setAttribute('x', String(x)); el.setAttribute('y', String(y));
        el.setAttribute('font-size', String(size)); el.setAttribute('font-weight', String(weight || 800));
        el.setAttribute('text-anchor', anchor || 'middle'); el.setAttribute('dominant-baseline', 'central');
        el.setAttribute('font-family', "Arial, 'Helvetica Neue', Helvetica, sans-serif");
        el.setAttribute('fill', INK);
        el.setAttribute('letter-spacing', '-1');
        svg.appendChild(el);
        return el;
      }
      function buildLcd() {
        if (lcdBuilt) return;
        const svg = q('dwLcdSvg'); if (!svg) return;
        lcdBuilt = true;
        const NS = 'http://www.w3.org/2000/svg';
        const mk = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); (parent || svg).appendChild(el); return el; };
        els.svg = svg;
        /* 오른쪽 위 날짜 상자 (LCD 사진의 인쇄된 상자 위치와 동일) */
        mk('rect', { x: 182, y: 24, width: 206, height: 80, rx: 10, fill: 'none', stroke: INK, 'stroke-width': 3.6 });
        /* 아이콘: 시보(신호) · 알람(종) · 플래시(✦) */
        const gSig = mk('g', { opacity: '0.06' });
        mk('line', { x1: 44, y1: 44, x2: 44, y2: 64, stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round' }, gSig);
        mk('path', { d: 'M36 46 a 8 8 0 0 1 0 16', fill: 'none', stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, gSig);
        mk('path', { d: 'M30 49 a 4 4 0 0 1 0 10', fill: 'none', stroke: INK, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, gSig);
        mk('path', { d: 'M52 46 a 8 8 0 0 0 0 16', fill: 'none', stroke: INK, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, gSig);
        mk('path', { d: 'M58 49 a 4 4 0 0 0 0 10', fill: 'none', stroke: INK, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, gSig);
        els.icoSig = gSig;
        const gAlm = mk('g', { opacity: '0.06' });
        mk('path', { d: 'M28 104 c 0-16 6-24 16-24 s 16 8 16 24 l 4 4 h -40 z', fill: 'none', stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, gAlm);
        mk('circle', { cx: 44, cy: 112, r: 4.2, fill: INK }, gAlm);
        els.icoAlm = gAlm;
        const gFlash = mk('g', { opacity: '0.06' });
        (function () {
          const cx = 292, cy = 126, r1 = 8, r2 = 21;
          for (let i = 0; i < 8; i++) {
            const a0 = (i * 45 - 15) * Math.PI / 180, a1 = (i * 45 + 15) * Math.PI / 180, am = (i * 45) * Math.PI / 180;
            const pts = [
              (cx + r1 * Math.cos(a0)).toFixed(1) + ',' + (cy + r1 * Math.sin(a0)).toFixed(1),
              (cx + r2 * Math.cos(am)).toFixed(1) + ',' + (cy + r2 * Math.sin(am)).toFixed(1),
              (cx + r1 * Math.cos(a1)).toFixed(1) + ',' + (cy + r1 * Math.sin(a1)).toFixed(1)
            ].join(' ');
            mk('polygon', { points: pts, fill: INK }, gFlash);
          }
          mk('circle', { cx: cx, cy: cy, r: 5.4, fill: '#c2d9d5' }, gFlash);
          mk('circle', { cx: cx, cy: cy, r: 9.4, fill: 'none', stroke: INK, 'stroke-width': 3.2 }, gFlash);
        })();
        els.icoFlash = gFlash;
        /* 요일 / 모드 2글자 라벨 */
        els.wd = mkText(svg, 128, 86, 62, 900, 'middle');
        /* 날짜 상자 텍스트 */
        els.dateM = mkText(svg, 246, 68, 58, 900, 'middle');
        els.dateDash = mkText(svg, 282, 68, 54, 900, 'middle'); els.dateDash.textContent = '-';
        els.dateD = mkText(svg, 326, 68, 58, 900, 'middle');
        els.yearT = mkText(svg, 285, 70, 46, 900, 'middle'); els.yearT.style.display = 'none';
        els.subT = mkText(svg, 285, 70, 40, 900, 'middle'); els.subT.style.display = 'none';
        /* PM / 24H */
        els.pm = mkText(svg, 14, 150, 26, 900, 'start');
        /* 큰 숫자 4자리 (HH:MM) — 초기 크기 */
        const mainX = [48, 100, 168, 220];
        els.main = mainX.map((x) => mkDigit(svg, x, 150, 46, 82, 10.5));
        /* 콜론 */
        const gCol = mk('g', { fill: INK });
        mk('circle', { cx: 156, cy: 181, r: 4.6 }, gCol);
        mk('circle', { cx: 156, cy: 205, r: 4.6 }, gCol);
        /* 작은 숫자 2자리 (초 / 1/100초) */
        els.small = [mkDigit(svg, 298, 168, 40, 64, 9), mkDigit(svg, 346, 168, 40, 64, 9)];
      }

      function setTxt(el, v) { if (!el) return; if (el.textContent !== v) el.textContent = v; }
      function setOp(el, v) { if (el) el.setAttribute('opacity', String(v)); }
      function setDisp(el, on) { if (el) el.style.display = on ? '' : 'none'; }

      function curTimeObj(now) {
        if (st.mode === 'TIME' && st.setting !== null && st.set) {
          const v = st.set, dt = new Date(v.y, v.mo - 1, v.d);
          return { y: v.y, mo: v.mo, d: v.d, h: v.h, mi: v.mi, s: v.s, wd: dt.getDay() };
        }
        const d = new Date(now + st.clockOffsetMs);
        return { y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds(), wd: d.getDay() };
      }
      function tmrLeft(now) { return st.tmrRunning ? Math.max(0, st.tmrEndAt - now) : Math.max(0, st.tmrLeftMs); }
      function stwElapsed(now) { return st.stwSplit ? st.stwSplitMs : (st.stwAccMs + (st.stwRunning ? now - st.stwStartAt : 0)); }
      function fmtStw(ms) {
        const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), c = Math.floor((ms % 1000) / 10);
        return `${p2(m)}'${p2(s)}"${p2(c)}`;
      }

      function applyBlink(key) {
        selElsPrev.forEach((el) => el.classList.remove('dw-sel'));
        selElsPrev = [];
        if (!key) return;
        let list = [];
        if (key === 'sec') list = [els.small[0].g, els.small[1].g];
        else if (key === 'hour') list = [els.main[0].g, els.main[1].g];
        else if (key === 'min') list = [els.main[2].g, els.main[3].g];
        else if (key === 'year') list = [els.yearT];
        else if (key === 'month') list = [els.dateM];
        else if (key === 'day') list = [els.dateD];
        selElsPrev = list;
        list.forEach((el) => el.classList.add('dw-sel'));
      }

      function paint() {
        if (!st.active || !clockIsVisible()) return;
        if (!lcdBuilt) buildLcd();
        if (!els.main) return;
        const now = Date.now();
        const m = st.mode, inSet = st.setting !== null;
        let label = '', box = 'date', sub = '', pm = '', mainStr = '    ', smallStr = '  ', sel = '';
        setOp(els.icoAlm, st.almOn ? 1 : 0.06);
        setOp(els.icoSig, st.sigOn ? 1 : 0.06);
        setOp(els.icoFlash, st.flashOn ? 1 : 0.06);
        let mTxt = '', dTxt = '', yTxt = '';

        if (m === 'TIME') {
          const o = curTimeObj(now);
          label = WEEK[o.wd];
          const hh = st.is24 ? o.h : (o.h % 12 || 12);
          mainStr = pad2(hh) + pad2(o.mi);
          smallStr = pad2(o.s);
          pm = st.is24 ? '24H' : (o.h >= 12 ? 'PM' : '');
          mTxt = String(o.mo); dTxt = pad2(o.d);
          if (inSet) {
            const f = ['sec', 'hour', 'min', 'year', 'month', 'day'][st.setting];
            sel = f;
            if (f === 'year') { box = 'year'; yTxt = String(o.y); }
          }
        } else if (m === 'ALM') {
          label = 'AL';
          let h = st.almH, mi = st.almM, mo = st.almMonth, dy = st.almDay;
          if (inSet && st.set) { h = st.set.h; mi = st.set.mi; mo = st.set.mo; dy = st.set.d; }
          const hh = st.is24 ? h : (h % 12 || 12);
          mainStr = pad2(hh) + pad2(mi);
          smallStr = '  ';
          pm = st.is24 ? '24H' : (h >= 12 ? 'PM' : '');
          if (mo === 0 && dy === 0) { box = 'text'; sub = 'DAY'; }
          else { mTxt = mo ? String(mo) : '--'; dTxt = dy ? pad2(dy) : '--'; }
          if (inSet) sel = ['hour', 'min', 'month', 'day'][st.setting];
        } else if (m === 'TMR') {
          label = 'TR';
          let h = st.tmrH, mi = st.tmrM, s = st.tmrS;
          if (inSet && st.set) { h = st.set.h; mi = st.set.mi; s = st.set.s; }
          else {
            const left = tmrLeft(now);
            const secTot = Math.ceil(left / 1000);
            h = Math.floor(secTot / 3600); mi = Math.floor((secTot % 3600) / 60); s = secTot % 60;
          }
          if (h > 0 || (inSet && st.setting <= 1 && st.tmrH > 0)) { mainStr = pad2(h) + pad2(mi); smallStr = pad2(s); }
          else { mainStr = pad2(mi) + pad2(s); smallStr = '  '; }
          if (inSet) sel = ['hour', 'min', 'sec'][st.setting];
          if (st.tmrAuto) { box = 'text'; sub = 'AUTO'; } else { box = 'text'; sub = ''; }
          if (inSet && st.tmrAuto) sub = 'AUTO';
          pm = '';
        } else if (m === 'STW') {
          label = 'ST';
          const e = stwElapsed(now);
          if (e >= 3600000) {
            const h = Math.floor(e / 3600000), mi = Math.floor((e % 3600000) / 60000), s = Math.floor((e % 60000) / 1000);
            mainStr = pad2(h) + pad2(mi); smallStr = pad2(s);
          } else {
            const mi = Math.floor(e / 60000), s = Math.floor((e % 60000) / 1000), c = Math.floor((e % 1000) / 10);
            mainStr = pad2(mi) + pad2(s); smallStr = pad2(c);
          }
          box = 'text'; sub = st.stwSplit ? 'SPL' : '';
          pm = '';
        }

        setTxt(els.wd, label);
        setDigit(els.main[0], mainStr[0]); setDigit(els.main[1], mainStr[1]);
        setDigit(els.main[2], mainStr[2]); setDigit(els.main[3], mainStr[3]);
        setDigit(els.small[0], smallStr[0]); setDigit(els.small[1], smallStr[1]);
        setTxt(els.pm, pm);
        if (box === 'date') {
          setDisp(els.dateM, true); setDisp(els.dateDash, true); setDisp(els.dateD, true);
          setDisp(els.yearT, false); setDisp(els.subT, false);
          setTxt(els.dateM, mTxt); setTxt(els.dateD, dTxt);
        } else if (box === 'year') {
          setDisp(els.dateM, false); setDisp(els.dateDash, false); setDisp(els.dateD, false);
          setDisp(els.yearT, true); setDisp(els.subT, false);
          setTxt(els.yearT, yTxt);
        } else {
          setDisp(els.dateM, false); setDisp(els.dateDash, false); setDisp(els.dateD, false);
          setDisp(els.yearT, false); setDisp(els.subT, sub !== '');
          setTxt(els.subT, sub);
        }
        applyBlink(sel);
        /* 알람 · 시보 · 타이머 자동 트리거(1초 경계) */
        checkTones(now);
      }

      function checkTones(now) {
        const d = new Date(now + st.clockOffsetMs);
        if (st.mode !== 'ALM' || st.setting === null) {
          if (st.almOn && d.getSeconds() === 0) {
            const mo = d.getMonth() + 1, dy = d.getDate();
            let match = true;
            if (st.almMonth && st.almDay) match = (mo === st.almMonth && dy === st.almDay);
            else if (st.almMonth) match = (mo === st.almMonth);
            else if (st.almDay) match = (dy === st.almDay);
            if (match && d.getHours() === st.almH && d.getMinutes() === st.almM) {
              const key = `${d.getFullYear()}-${mo}-${dy} ${d.getHours()}:${d.getMinutes()}`;
              if (st.alarmFiredKey !== key) { st.alarmFiredKey = key; alarmTone('alarm'); flashLcd(1800); }
            }
          }
        }
        if (st.sigOn && d.getMinutes() === 0 && d.getSeconds() === 0) {
          const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()} ${d.getHours()}`;
          if (st.sigFiredKey !== key) { st.sigFiredKey = key; alarmTone('sig'); }
        }
        if (st.mode === 'TMR' && st.tmrRunning && st.tmrEndAt - now <= 0) {
          st.tmrRunning = false; st.tmrLeftMs = 0; st.tmrZero = true;
          alarmTone('timer'); flashLcd(2000);
          if (st.tmrAuto) { st.tmrLeftMs = st.tmrInitMs; st.tmrRunning = true; st.tmrEndAt = now + st.tmrInitMs; st.tmrZero = false; }
        }
      }

      /* ── 소리 (Web Audio · 전역 wb_sound) ── */
      function clickFeedback() {
        if (!soundOn) return;
        try { if (navigator.vibrate) navigator.vibrate(4); } catch (e) {}
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t0 = audioCtx.currentTime;
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'square'; o.frequency.setValueAtTime(2800, t0);
          g.gain.setValueAtTime(0.045, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.022);
          o.connect(g); g.connect(audioCtx.destination); o.start(t0); o.stop(t0 + 0.03);
        } catch (e) {}
      }
      function toneBurst(freq, at, dur, gain) {
        if (soundOn === false) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t0 = audioCtx.currentTime + at;
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'square'; o.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(gain || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          o.connect(g); g.connect(audioCtx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
        } catch (e) {}
      }
      function alarmTone(kind) {
        if (soundOn === false) return;
        if (kind === 'sig') { toneBurst(3200, 0, 0.06, 0.05); toneBurst(3200, 0.12, 0.06, 0.05); }
        else { for (let i = 0; i < 6; i++) { toneBurst(2400, i * 0.24, 0.12, 0.06); toneBurst(3600, i * 0.24 + 0.12, 0.1, 0.05); } }
      }
      function modeBeep() { if (soundOn === false) return; toneBurst(2600, 0, 0.04, 0.05); toneBurst(3400, 0.06, 0.05, 0.05); }

      function flashLcd(ms) {
        const stg = q('dwStage'), lcd = q('dwLcd');
        if (!stg || !lcd) return;
        clearTimeout(flashTimer);
        if (!st.flashOn) return; /* 플래시 알림 OFF면 LCD 점멸 없음 */
        lcd.classList.add('lcd-flash');
        flashTimer = setTimeout(() => { lcd.classList.remove('lcd-flash'); }, ms || 1800);
      }
      function lightEL(ms) {
        const stg = q('dwStage'); if (!stg) return;
        clearTimeout(elTimer);
        stg.classList.add('el-flash');
        elTimer = setTimeout(() => { stg.classList.remove('el-flash'); }, ms || 2000);
        renderAdjust();
      }

      /* ── 설정 상태 ── */
      function initSetFor(mode) {
        if (mode === 'TIME') {
          const o = curTimeObj(Date.now());
          st.set = { y: o.y, mo: o.mo, d: o.d, h: o.h, mi: o.mi, s: o.s };
        } else if (mode === 'ALM') {
          st.set = { h: st.almH, mi: st.almM, mo: st.almMonth, d: st.almDay };
        } else if (mode === 'TMR') {
          st.set = { h: st.tmrH, mi: st.tmrM, s: st.tmrS };
        }
      }
      function daysInMonth(y, mo) { return new Date(y, mo, 0).getDate(); }
      function enterSetting() {
        st.setting = 0; initSetFor(st.mode);
        if (st.mode === 'TMR' && st.tmrRunning) { st.tmrLeftMs = Math.max(0, st.tmrEndAt - Date.now()); st.tmrRunning = false; }
        renderAdjust(); manualRender();
      }
      function exitSetting() {
        const mode = st.mode;
        if (mode === 'TIME' && st.set) {
          const d = new Date(st.set.y, st.set.mo - 1, st.set.d, st.set.h, st.set.mi, st.set.s, 0);
          st.clockOffsetMs = d.getTime() - Date.now();
        } else if (mode === 'ALM' && st.set) {
          st.almH = st.set.h; st.almM = st.set.mi; st.almMonth = st.set.mo; st.almDay = st.set.d;
        } else if (mode === 'TMR' && st.set) {
          st.tmrH = st.set.h; st.tmrM = st.set.mi; st.tmrS = st.set.s;
          const ms = (st.tmrH * 3600 + st.tmrM * 60 + st.tmrS) * 1000;
          st.tmrInitMs = Math.max(1000, ms); st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false;
        }
        st.setting = null; st.set = null;
      }
      function nextField() {
        const len = st.mode === 'TIME' ? 6 : (st.mode === 'ALM' ? 4 : (st.mode === 'TMR' ? 3 : 0));
        if (!len) return;
        st.setting = (st.setting + 1) % len;
      }
      function incrementField() {
        if (st.setting === null || !st.set) return '';
        const f = st.mode === 'TIME' ? ['s', 'h', 'mi', 'y', 'mo', 'd'][st.setting]
          : (st.mode === 'ALM' ? ['h', 'mi', 'mo', 'd'][st.setting] : ['h', 'mi', 's'][st.setting]);
        const v = st.set;
        if (st.mode === 'TIME') {
          if (f === 's') { const add = v.s >= 30 ? 1 : 0; v.s = 0; if (add) { v.mi += 1; if (v.mi >= 60) { v.mi = 0; v.h = (v.h + 1) % 24; } } return `00${add ? ' (+1분)' : ''}`; }
          if (f === 'h') { v.h = (v.h + 1) % 24; return p2(st.is24 ? v.h : (v.h % 12 || 12)); }
          if (f === 'mi') { v.mi = (v.mi + 1) % 60; return p2(v.mi); }
          if (f === 'y') { v.y = v.y >= 2099 ? 2000 : v.y + 1; if (v.d > daysInMonth(v.y, v.mo)) v.d = daysInMonth(v.y, v.mo); return String(v.y); }
          if (f === 'mo') { v.mo = v.mo >= 12 ? 1 : v.mo + 1; if (v.d > daysInMonth(v.y, v.mo)) v.d = daysInMonth(v.y, v.mo); return String(v.mo); }
          if (f === 'd') { const dim = daysInMonth(v.y, v.mo); v.d = v.d >= dim ? 1 : v.d + 1; return p2(v.d); }
        } else if (st.mode === 'ALM') {
          if (f === 'h') { v.h = (v.h + 1) % 24; return p2(st.is24 ? v.h : (v.h % 12 || 12)); }
          if (f === 'mi') { v.mi = (v.mi + 1) % 60; return p2(v.mi); }
          if (f === 'mo') { v.mo = v.mo >= 12 ? 0 : v.mo + 1; return v.mo ? String(v.mo) : '--'; }
          if (f === 'd') { v.d = v.d >= 31 ? 0 : v.d + 1; return v.d ? p2(v.d) : '--'; }
        } else if (st.mode === 'TMR') {
          if (f === 'h') { v.h = (v.h + 1) % 24; return p2(v.h); }
          if (f === 'mi') { v.mi = (v.mi + 1) % 60; return p2(v.mi); }
          if (f === 's') { v.s = (v.s + 1) % 60; return p2(v.s); }
        }
        return '';
      }

      function nextMode() {
        const order = ['TIME', 'ALM', 'TMR', 'STW'];
        st.setting = null; st.set = null;
        st.mode = order[(order.indexOf(st.mode) + 1) % order.length];
        modeBeep();
        return st.mode;
      }
      function pickMode(mode) {
        if (!st.active || ['TIME', 'ALM', 'TMR', 'STW'].indexOf(mode) === -1) return;
        if (st.mode === mode && st.setting === null) return;
        st.setting = null; st.set = null; st.mode = mode;
        modeBeep();
        if (manualMode) manualLog(() => T('logMode')(st.mode));
        renderAdjust(); paint(); manualRender();
      }

      /* ── 버튼 4개 동작 ── */
      function press(key) {
        if (!st.active) return;
        clickFeedback();
        flashHot(key);
        const inSet = st.setting !== null;
        const m = st.mode;
        if (key === 'A') {
          if (inSet) { const fm = m; exitSetting(); if (manualMode) manualLog(() => T('logSetEnd')(fm)); }
          else if (m === 'TIME') { enterSetting(); if (manualMode) manualLog(() => T('logSetting')(st.mode, L().fieldNames.TIME[st.setting])); }
          else if (m === 'ALM') { toast(T('hintAlmHold')); }
          else if (m === 'TMR') {
            if (!st.tmrRunning) { st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; toast(T('toastTmrReset')); if (manualMode) manualLog(() => T('logTmrReset')); }
          } else if (m === 'STW') {
            if (st.stwRunning) {
              if (!st.stwSplit) { st.stwSplitMs = st.stwAccMs + (Date.now() - st.stwStartAt); st.stwSplit = true; if (manualMode) manualLog(() => T('logStwSplit')(fmtStw(st.stwSplitMs))); }
              else { st.stwSplit = false; if (manualMode) manualLog(() => T('logPress')('A', false, 'SPL 해제')); }
            } else {
              st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; toast(T('toastStwReset'));
              if (manualMode) manualLog(() => T('logStwReset'));
            }
          }
        } else if (key === 'B') {
          if (inSet) { const fld = L().fieldNames[m][st.setting]; const val = incrementField(); if (manualMode) manualLog(() => T('logInc')(fld, val)); }
          else if (m === 'ALM') {
            const seq = [[true, true], [false, false], [true, false], [false, true]];
            let idx = seq.findIndex((s) => s[0] === st.almOn && s[1] === st.sigOn);
            if (idx < 0) idx = 0; else idx = (idx + 1) % seq.length;
            st.almOn = seq[idx][0]; st.sigOn = seq[idx][1];
            const tk = idx === 0 ? 'toastAlmBoth' : (idx === 1 ? 'toastAlmNone' : (idx === 2 ? 'toastAlmOnly' : 'toastSigOnly'));
            toast(T(tk));
            if (manualMode) manualLog(() => T('logAlm')(T(tk)));
            modeBeep();
          } else if (m === 'TMR') {
            if (st.tmrRunning) { st.tmrLeftMs = Math.max(0, st.tmrEndAt - Date.now()); st.tmrRunning = false; if (manualMode) manualLog(() => T('logTmrStop')(fmtStw(st.tmrLeftMs))); }
            else { if (st.tmrLeftMs <= 0) st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; st.tmrEndAt = Date.now() + st.tmrLeftMs; st.tmrRunning = true; if (manualMode) manualLog(() => T('logTmrRun')); }
          } else if (m === 'STW') {
            if (st.stwRunning) { st.stwAccMs += Date.now() - st.stwStartAt; st.stwRunning = false; if (manualMode) manualLog(() => T('logStwStop')(fmtStw(st.stwAccMs))); }
            else { st.stwStartAt = Date.now(); st.stwRunning = true; st.stwSplit = false; if (manualMode) manualLog(() => T('logStwStart')); }
          }
        } else if (key === 'C') {
          if (inSet) { nextField(); if (manualMode) { const fld = L().fieldNames[m][st.setting]; manualLog(() => T('logPress')('C', false, fld + ' ' + T('setWord'))); } }
          else { nextMode(); if (manualMode) manualLog(() => T('logMode')(st.mode)); }
        } else if (key === 'D') {
          if (inSet) {
            if (m === 'TIME' || m === 'ALM') { st.is24 = !st.is24; toast(T('logD1224')(st.is24)); if (manualMode) manualLog(() => T('logD1224')(st.is24)); }
            else if (m === 'TMR') { st.tmrAuto = !st.tmrAuto; toast(st.tmrAuto ? T('toastAutoOn') : T('toastAutoOff')); if (manualMode) manualLog(() => T('logPress')('D', false, 'AUTO ' + (st.tmrAuto ? 'ON' : 'OFF'))); }
            else { lightEL(2000); if (manualMode) manualLog(() => T('logEl')); }
          } else { lightEL(2000); if (manualMode) manualLog(() => T('logEl')); }
        }
        renderAdjust(); paint(); manualRender();
      }
      function pressLong(key) {
        if (!st.active) return;
        clickFeedback();
        flashHot(key);
        const inSet = st.setting !== null;
        const m = st.mode;
        if (key === 'A') {
          if (inSet) { const fm = m; exitSetting(); if (manualMode) manualLog(() => T('logSetEnd')(fm)); }
          else if (m === 'ALM' || m === 'TMR') { enterSetting(); if (manualMode) manualLog(() => T('logSetting')(st.mode, L().fieldNames[st.mode][0])); }
          else if (m === 'TIME') { enterSetting(); if (manualMode) manualLog(() => T('logSetting')(st.mode, L().fieldNames.TIME[0])); }
          else { press('A'); return; }
        } else if (key === 'B') {
          if (inSet) { press('B'); return; }
          if (m === 'TIME') { st.flashOn = !st.flashOn; toast(st.flashOn ? T('toastFlashOn') : T('toastFlashOff')); if (manualMode) manualLog(() => T('logFlash')(st.flashOn)); }
          else if (m === 'ALM') { press('B'); return; }
          else if (m === 'TMR') { press('B'); return; }
          else if (m === 'STW') { press('B'); return; }
        } else if (key === 'C') { press('C'); return; }
        else if (key === 'D') { press('D'); return; }
        renderAdjust(); paint(); manualRender();
      }

      function resetNow() {
        if (!st.active) return;
        st.mode = 'TIME'; st.setting = null; st.set = null; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.almH = 7; st.almM = 30; st.almMonth = 0; st.almDay = 0;
        st.tmrH = 0; st.tmrM = 1; st.tmrS = 0; st.tmrAuto = false; st.tmrInitMs = 60000; st.tmrLeftMs = 60000; st.tmrRunning = false; st.tmrEndAt = 0; st.tmrZero = false;
        st.stwRunning = false; st.stwStartAt = 0; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0;
        st.is24 = false;
        clearTimeout(elTimer); { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
        if (manualMode) manualLog(() => T('logResetNow'));
        renderAdjust(); paint(); manualRender();
      }

      /* ── 핫스팟(시계 위 A·B·C·D) · 시연 진입 ── */
      function setHot(which) {
        ['A', 'B', 'C', 'D'].forEach((k) => { const el = q('dwHot' + k); if (el) el.classList.toggle('lit', which === k); });
        syncHwTagLit();
        st.hot = which || null;
      }
      function flashHot(which, ms) {
        clearTimeout(hotTimer);
        setHot(which);
        hotTimer = setTimeout(() => { if (!demoId) setHot(null); }, ms || 700);
      }
      function startFromHot(id) {
        const c = catOf(id);
        if (c) {
          const btn = document.querySelector('.cat-chip[data-cat="' + c + '"]');
          if (btn && typeof selectCat === 'function') selectCat(c, btn);
        }
        startDemo(id);
      }
      function hotKey(k) {
        return function (long) {
          if (!st.active) return;
          if (manualMode || !adjustDemoAllowed('dw5600')) { runAdjustHotspot(k, long); return; }
          if (k === 'A') startFromHot('dwSetTime');
          else if (k === 'B') startFromHot(long ? 'dwFlash' : 'dwTmrRun');
          else if (k === 'C') startFromHot('dwMode');
          else startFromHot('dwLight');
        };
      }
      function initHotspotBind() {
        ['A', 'B', 'C', 'D'].forEach((k) => {
          const el = q('dwHot' + k); if (!el || el.dataset.bound === '1') return;
          el.dataset.bound = '1';
          const fn = hotKey(k);
          bindHotspot(el, () => fn(false), () => fn(true));
        });
      }

      /* ── 조작 시트 정보 · 상태 표시 ── */
      function fieldNameNow() {
        if (st.setting === null) return '';
        const list = (L().fieldNames && L().fieldNames[st.mode]) || [];
        return list[st.setting] || '';
      }
      function renderAdjust() {
        if (!lcdBuilt) buildLcd();
        if (!els.digHM) cache();
        if (activeWatchId !== 'dw5600') return;
        const now = Date.now();
        const o = curTimeObj(now);
        if (els.digHM) els.digHM.textContent = `${pad2(o.h)}:${pad2(o.mi)}`;
        if (els.modeBadge) els.modeBadge.textContent = 'MODE · ' + st.mode + (st.setting !== null ? ' · SET' : '');
        if (els.crownPill) els.crownPill.textContent = T('pill' + st.mode) + (st.setting !== null ? ' · ' + T('setWord') : '');
        const setV = q('dwAdjSet'); if (setV) setV.textContent = st.setting !== null ? fieldNameNow() : '—';
        const modeV = q('dwAdjMode'); if (modeV) modeV.textContent = st.mode + ' · ' + T('mode' + st.mode);
        const almV = q('dwAdjAlarm'); if (almV) almV.textContent = `ALM ${st.almOn ? 'ON' : 'OFF'} · SIG ${st.sigOn ? 'ON' : 'OFF'}`;
        const litV = q('dwAdjLight'); if (litV) litV.textContent = (st.lume || (q('dwStage') && q('dwStage').classList.contains('el-flash'))) ? 'ON' : 'OFF';
        const dcd = q('dwDcDesc'); if (dcd) dcd.textContent = `${st.mode} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
        const md = q('dwModeDesc'); if (md) md.textContent = `${st.mode} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
        document.querySelectorAll('#dwDcModeSeg button, #dwModeSeg button').forEach((b) => b.classList.toggle('active', b.dataset.dmode === st.mode));
        if (els.heroStatus) els.heroStatus.innerHTML = T('heroStatus');
      }

      /* ── 소리/야광 전역 연동 ── */
      function setSound(v) { st.sound = !!v; renderAdjust(); }
      function toggleSound() { if (typeof toggleSoundUI === 'function') toggleSoundUI(); }
      function syncLume(on) { st.lume = !!on; renderAdjust(); }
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
        renderAdjust();
      }

      /* ── 기능 카드 ── */
      function renderFeatGrid() {
        const grid = document.getElementById('featGrid'); if (!grid) return;
        const list = DW_FEATURES[activeCat] || [];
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
        clearTimeout(demoT);
        if (demoPaused || demoIdx < 0 || demoIdx >= demoSteps.length) return;
        const stp = demoSteps[demoIdx];
        demoT = setTimeout(() => {
          if (demoIdx + 1 < demoSteps.length) { demoIdx += 1; showStep(); schedule(); }
          else {
            demoStepPill.dataset.done = '1'; setDemoPillText(t('doneWord'));
            setTimeout(() => { if (demoIdx === demoSteps.length - 1 && !demoPaused && st.active) resetLive(); }, 1200 * speedMul);
          }
        }, (stp.dur || 1600) * speedMul);
      }
      function applyStep(stp) {
        if (stp.mode && stp.mode !== st.mode) { st.mode = stp.mode; st.setting = null; st.set = null; }
        if (stp.hasOwnProperty('setting')) {
          if (stp.setting === null) { st.setting = null; st.set = null; }
          else { if (st.setting === null || !st.set) { st.setting = stp.setting; initSetFor(st.mode); } else { st.setting = stp.setting; } }
        }
        if (typeof stp.is24 === 'boolean') st.is24 = stp.is24;
        if (typeof stp.flashOn === 'boolean') st.flashOn = stp.flashOn;
        if (typeof stp.almOn === 'boolean') st.almOn = stp.almOn;
        if (typeof stp.sigOn === 'boolean') st.sigOn = stp.sigOn;
        if (typeof stp.tmrAuto === 'boolean') st.tmrAuto = stp.tmrAuto;
        if (stp.inc) incrementField();
        if (stp.tmrRun === true) { st.tmrZero = false; st.tmrLeftMs = (typeof stp.tmrLeftMs === 'number') ? stp.tmrLeftMs : st.tmrInitMs; st.tmrEndAt = Date.now() + st.tmrLeftMs; st.tmrRunning = true; }
        if (stp.tmrRun === false) { if (st.tmrRunning) { st.tmrLeftMs = Math.max(0, st.tmrEndAt - Date.now()); st.tmrRunning = false; } }
        if (stp.tmrZero) { st.tmrRunning = false; st.tmrLeftMs = 0; st.tmrZero = true; }
        if (stp.tmrReset) { st.tmrRunning = false; st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; }
        if (stp.stwRun === true) { st.stwRunning = true; st.stwSplit = false; st.stwAccMs = 0; st.stwStartAt = Date.now() - (stp.stwFrom || 0); }
        if (stp.stwRun === false) { if (st.stwRunning) { st.stwAccMs += Date.now() - st.stwStartAt; st.stwRunning = false; st.stwSplit = false; } }
        if (stp.stwSplit === true) { st.stwSplitMs = (typeof stp.stwFrom === 'number') ? stp.stwFrom : (st.stwAccMs + (Date.now() - st.stwStartAt)); st.stwSplit = true; }
        if (stp.stwSplit === false) st.stwSplit = false;
        if (stp.stwReset) { st.stwRunning = false; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; }
        if (stp.el === true) lightEL(2000);
        if (stp.el === false) { clearTimeout(elTimer); const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        if (stp.flashPulse) { flashLcd(900); }
        setHot(stp.hot || null);
        if (stp.sound === 'alarm') alarmTone('timer');
        else clickFeedback();
        paint(); renderAdjust(); manualRender();
      }
      function startDemo(id) {
        const f = findFeat(id); if (!f) return;
        clearTimeout(demoT);
        demoId = id; demoSteps = f.steps; demoIdx = 0; demoPaused = false;
        setPlayIcon(false);
        showStep(); schedule();
      }
      function togglePlayPause() {
        if (!demoId) return;
        demoPaused = !demoPaused; setPlayIcon(demoPaused);
        if (demoPaused) clearTimeout(demoT); else schedule();
      }
      function stepDemo(delta) {
        if (!demoId || !demoSteps.length) return;
        clearTimeout(demoT);
        demoPaused = true; setPlayIcon(true);
        demoIdx = Math.max(0, Math.min(demoSteps.length - 1, demoIdx + delta));
        showStep();
      }
      function stopDemo() { clearTimeout(demoT); clearTimeout(hotTimer); demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false; setHot(null); }
      function setSpeed() { if (demoId && !demoPaused) schedule(); }

      /* ── 직접 조작(GUIDE 수동 패널) ── */
      function renderManualLog() { const el = q('dwMLog'); if (el) el.innerHTML = mLogLines.map(x => '<div>' + x.build() + '</div>').join(''); }
      function manualLog(build) {
        mLogLines.unshift({ build: typeof build === 'function' ? build : () => String(build) });
        if (mLogLines.length > 30) mLogLines.pop();
        renderManualLog();
      }
      function manualRender() {
        const sl = q('dwMStateLine');
        if (sl) sl.textContent = L().mState(st.mode, st.setting, fieldNameNow(), st.almOn, st.sigOn, st.flashOn, st.is24);
        document.querySelectorAll('#dwModeSeg button').forEach((b) => b.classList.toggle('active', b.dataset.dmode === st.mode));
        const md = q('dwModeDesc'); if (md) md.textContent = `${st.mode} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
      }
      function manualEnter() {
        manualMode = true; mLogLines = [];
        const el = q('dwMLog'); if (el) el.innerHTML = '';
        clearTimeout(demoT); clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        st.mode = 'TIME'; st.setting = null; st.set = null; st.clockOffsetMs = 0;
        st.is24 = false; st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.tmrRunning = false; st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false;
        st.stwRunning = false; st.stwAccMs = 0; st.stwSplit = false;
        setLumeVisual(false);
        demoTitle.textContent = T('manualTitle');
        demoCaption.textContent = T('manualCap');
        setLeftNote(T('manualPill'), T('manualTitle'));
        if (demoStepPill) { demoStepPill.dataset.done = ''; setDemoPillText(T('manualPill')); }
        manualLog(() => T('manualLog'));
        manualRender(); renderAdjust(); paint();
      }
      function manualLeave() { manualMode = false; resetLive(); }
      function manualTap(key, long) {
        if (!st.active) return;
        if (long) pressLong(key); else press(key);
        if (manualMode) { /* press()가 이미 로그를 남긴 동작 외에는 기록 */ }
        manualRender();
      }

      function resetLive() {
        clearTimeout(demoT);
        clearTimeout(hotTimer);
        clearTimeout(elTimer);
        clearTimeout(flashTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        mLogLines = [];
        setPlayIcon(false);
        st.mode = 'TIME'; st.setting = null; st.set = null; st.is24 = false; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.almH = 7; st.almM = 30; st.almMonth = 0; st.almDay = 0;
        st.tmrH = 0; st.tmrM = 1; st.tmrS = 0; st.tmrAuto = false; st.tmrInitMs = 60000; st.tmrLeftMs = 60000; st.tmrRunning = false; st.tmrEndAt = 0; st.tmrZero = false;
        st.stwRunning = false; st.stwStartAt = 0; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0;
        st.alarmFiredKey = ''; st.sigFiredKey = '';
        setLumeVisual(false);
        { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
        setHot(null);
        demoTitle.textContent = T('liveTitle');
        demoStepPill.dataset.done = ''; setDemoPillText(T('livePill'));
        demoCaption.textContent = T('capIdle');
        setLeftNote(T('livePill'), T('liveTitle'));
        renderFeatGrid(); renderAdjust(); paint(); manualRender();
      }

      function onLang() {
        if (!st.active) return;
        if (manualMode) {
          demoTitle.textContent = T('manualTitle');
          demoCaption.textContent = T('manualCap');
          setLeftNote(T('manualPill'), T('manualTitle'));
          if (demoStepPill) setDemoPillText(T('manualPill'));
          renderManualLog(); manualRender(); renderAdjust(); paint();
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

      function loop() {
        if (!st.active) return;
        paint();
        raf = requestAnimationFrame(loop);
      }
      function startLoop() { stopLoop(); raf = requestAnimationFrame(loop); }
      function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

      function activate() {
        if (!lcdBuilt) buildLcd();
        cache();
        st.active = true;
        st.mode = 'TIME'; st.setting = null; st.set = null; st.is24 = false; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.tmrRunning = false; st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false;
        st.stwRunning = false; st.stwAccMs = 0; st.stwSplit = false;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        clearTimeout(hotTimer); clearTimeout(elTimer); clearTimeout(flashTimer);
        setHot(null);
        { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
      }
      function onSecond() { if (!st.active) return; paint(); renderAdjust(); }
      function pause() { if (!st.active) return; stopLoop(); clearTimeout(demoT); clearTimeout(hotTimer); }
      function resume() { if (!st.active) return; paint(); renderAdjust(); startLoop(); if (demoId && !demoPaused && demoIdx >= 0) schedule(); }

      function cache() {
        els = Object.assign(els, {
          digHM: q('digHM'), modeBadge: q('modeBadge'), crownPill: q('crownStatePill'), heroStatus: q('heroStatusText')
        });
      }

      return {
        ready: true,
        activate, deactivate, onSecond, onLang, pause, resume,
        renderFeatGrid, renderAdjust, startDemo, togglePlayPause, stepDemo, stopDemo, setSpeed, resetLive,
        press, pressLong, pickMode, resetNow, toggleSound, setSound, syncLume,
        manualEnter, manualLeave, manualTap, manualRender,
        findFeat, capOf, tFeatN, tFeatX, setHot, flashHot, catOf, hotKey,
        getState: () => Object.assign({}, st)
      };
    })();

    /* v73: G-SHOCK DW-5600 직접 조작(ADJUST 시트 · 가이드 수동 패널) 라우터 */
    function dwCall(fn, a, b) {
      if (typeof DW !== 'undefined' && typeof DW[fn] === 'function') DW[fn](a, b);
    }
