// Watch Box v73 — watches/dw5600.js: CASIO G-SHOCK DW-5600E-1 (Module 3229) 전용 로직·데이터
// 첫 디지털(무료) 시계 — 용두 없음 · 실제 버튼 A(ADJUST)·B(START/STOP)·C(MODE)·D(LIGHT) 4개
// 공식 Operation Guide 3229 1:1 — TIME / ALM / TMR / STW 4모드 · EL 백라이트(청록) · 플래시 알림 · 풀 오토 캘린더

    const DW_I18N = {
      ko: {
        liveTitle: 'G-SHOCK 실시간 작동 중', capIdle: '위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        heroStatus: '충격 방지 구조 · 20 BAR', demoWord: '시연', livePill: '실시간', manualPill: '직접 조작', exTag: '예시',
        modeTIME: '시각', modeALM: '알람', modeTMR: '타이머', modeSTW: '스톱워치', sigWord: '매시 정각 알림', sigShort: '정각 알림',
        pillTIME: '시각 · 기본', pillALM: '알람 · 기본', pillTMR: '타이머 · 기본', pillSTW: '스톱워치 · 기본',
        setWord: '설정 중', basicWord: '기본',
        fieldNames: { TIME: ['초', '시', '분', '연', '월', '일'], ALM: ['시', '분', '월', '일'], TMR: ['시', '분', '초'] },
        hintAlmHold: '알람 설정은 A 버튼을 길게(2초) 누르세요', hintTmrHold: '타이머 리셋은 정지 중에 A 버튼을 길게(2초) 누르세요',
        toastFlashOn: '알람 시 화면 깜빡이기 ON', toastFlashOff: '알람 시 화면 깜빡이기 OFF',
        toastAutoOn: '자동 반복 ON', toastAutoOff: '자동 반복 OFF',
        toastAlmNone: '알람 · 매시 정각 알림(시보) 모두 OFF', toastAlmBoth: '알람 + 매시 정각 알림(시보) ON', toastAlmOnly: '알람만 ON', toastSigOnly: '매시 정각 알림(시보)만 ON',
        toastSecReset: '초 00 · 분 +1 (30~59초)', toastTmrReset: '타이머를 처음 시간으로 되돌렸습니다', toastStwReset: '스톱워치 00\'00"00 리셋',
        toastStwMax: '스톱워치 최대 23:59:59에 도달해 멈췄습니다',
        plusOneMin: ' (+1분)', autoWord: '자동 반복',
        logStwMax: '스톱워치 최대 23:59:59 상한 — 멈춤', logSplitOff: '중간 기록(스플릿) 해제 — 최종 기록 표시',
        modeBadge: (m, setting, field) => setting ? `${m} 설정 중${field ? ' · ' + field : ''}` : m,
        manualTitle: '직접 조작 · G-SHOCK DW-5600', manualCap: 'A·B·C·D 버튼을 눌러 실제로 조작해 보세요. 짧게/길게를 구분하고, 모드(C)로 시각·알람·타이머·스톱워치를 오갑니다.',
        manualLog: '직접 조작을 시작합니다 — 시각 모드.',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? ' · ' + field + ' 설정 중' : ''} · 알람 ${almOn ? 'ON' : 'OFF'} · 매시 정각 알림(시보) ${sigOn ? 'ON' : 'OFF'} · 화면 깜빡임 ${flashOn ? 'ON' : 'OFF'} · ${is24 ? '24시간' : '12시간'}`,
        logMode: (m) => `C 모드 전환 → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? '길게' : '짧게'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} 설정 → ${f} 깜빡임`,
        logSetEnd: (m) => `${m} 설정 완료`,
        logEl: 'D 화면 조명(EL 백라이트) ON (2초)',
        logFlash: (on) => `알람 시 화면 깜빡이기 ${on ? 'ON' : 'OFF'}`,
        logAuto: (on) => `자동 반복 ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `알람·매시 정각 알림 상태 → ${t}`,
        logTime: (hhmm) => `시각 → ${hhmm}`,
        logD1224: (is24) => `12/24시간 → ${is24 ? '24시간' : '12시간'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: '타이머 시작', logTmrStop: (s) => `타이머 정지 (남은 ${s})`, logTmrReset: '타이머 초기값 리셋',
        logStwStart: '스톱워치 시작', logStwStop: (s) => `스톱워치 정지 (${s})`, logStwSplit: (s) => `중간 기록(스플릿) (${s})`, logStwReset: '스톱워치 리셋',
        logResetNow: '현재 시각 복귀',
        featN: {
          dwTime: '기본 화면 — 시각·날짜·요일', dwLight: '화면 조명 — 청록 불빛', dwFlash: '알람 시 화면 깜빡이기 켜기/끄기', dwSetTime: '시각·달력 맞추기', dw1224: '12/24시간 전환',
          dwMode: '모드 전환 시각·알람·타이머·스톱워치', dwAlmTone: '알람·매시 정각 알림 켜고 끄기', dwAlmSet: '알람 시각·날짜 맞추기',
          dwTmrSet: '타이머 시간 설정·자동 반복', dwTmrRun: '카운트다운 시작·정지·리셋', dwStw: '스톱워치 — 1/100초 측정'
        },
        featX: {
          dwTime: ['시각 모드', '현재 시각(시:분:초)과 요일(SU~SA), 월-일, 12/24시간 표시를 한눈에 보여 줍니다'],
          dwLight: ['D 버튼 · 2초', 'D(오른쪽 아래 LIGHT)를 누르면 화면 조명(EL 백라이트)이 켜져 액정 전체가 청록색으로 빛나고 약 2초 뒤에 서서히 꺼집니다'],
          dwFlash: ['B 길게(2초)', 'B를 2초 이상 누르면 알람 시 화면도 깜빡이기(플래시 알림 · 백라이트 기능)가 켜지고 LCD에 ✦ 아이콘이 표시됩니다. 알람·타이머·매시 정각 알림(시보)이 울릴 때 화면이 청록색으로 점멸합니다. 꺼져 있으면 소리만 울리고, D 버튼 화면 조명은 언제든 작동합니다'],
          dwSetTime: ['A → C 이동 · B 변경', 'A를 눌러 설정에 들어가 C로 초→시→분→연→월→일을 옮기고 B로 값을 바꿉니다. 초가 30~59초일 때 B를 누르면 분이 1 올라가고 초는 00이 되며, 자정을 넘으면 날짜도 다음 날로 넘어갑니다'],
          dw1224: ['D 버튼 (설정 중)', '시각 설정 중에 D를 누를 때마다 12시간(PM 표시)과 24시간(24H 표시) 형식이 바뀝니다'],
          dwMode: ['C 버튼', 'C(왼쪽 아래 MODE)를 누를 때마다 알람(ALM) → 타이머(TMR) → 스톱워치(STW) → 시각(TIME) 순서로 바뀝니다'],
          dwAlmTone: ['B 버튼 (알람 모드)', 'B를 누를 때마다 알람+매시 정각 알림(시보) 둘 다 ON → 둘 다 OFF → 알람만 ON → 매시 정각 알림(시보)만 ON 순서로 바뀝니다'],
          dwAlmSet: ['A 길게(2초) → C 이동 · B 변경', '알람 모드에서 A를 길게 눌러 시→분→월→일 순서로 설정합니다. 월·일 조합으로 4가지가 됩니다: 매일(월 -- · 일 --), 특정일(월·일 지정), 1개월(월만 지정 · 일 --: 그 달 동안 매일), 매월(월 -- · 일만 지정: 매달 그 날)'],
          dwTmrSet: ['A → C 이동 · B 변경 · D 자동 반복', '타이머 모드에서 A를 짧게 눌러 시→분→초를 맞추고, D로 자동 반복을 켜고 끕니다. 0:00:00으로 맞추면 24시간 타이머가 됩니다'],
          dwTmrRun: ['B 시작·정지 · A 길게(2초) 리셋', 'B로 시작하고 다시 누르면 멈춥니다. 멈춘 상태에서 A를 2초 이상 길게 누르면 처음 설정한 시간으로 돌아갑니다. 0이 되면 어느 모드에 있든 경보음이 최대 10초 울리고 아무 버튼이나 누르면 멈춥니다'],
          dwStw: ['B 시작·정지 · A 중간 기록(스플릿)/리셋', '1/100초까지 재고 60분이 지나면 시:분:초로 바뀝니다. 작동 중 A는 중간 기록(스플릿), 정지 중 A는 00\'00"00 리셋입니다. 최대 23:59:59까지 잽니다']
        },
        caps: {
          dwTime: [
            '1단계: 시각 모드 기본 화면입니다. 왼쪽 위에 요일(SU~SA), 오른쪽 위 상자에 월-일(M-DD), 가운데 큰 글씨로 시:분과 작은 초를 표시합니다.',
            '2단계: 화면은 기기의 현재 시각과 날짜를 1초마다 자동으로 갱신합니다. 알람·매시 정각 알림·화면 깜빡임 아이콘은 켜져 있을 때만 LCD에 나타납니다.'
          ],
          dwLight: [
            '1단계: D 버튼(오른쪽 아래 LIGHT)을 누르면 화면 조명(EL 백라이트)이 켜져 액정 전체가 은은한 청록색으로 빛납니다. 어두운 곳에서도 숫자를 읽을 수 있습니다.',
            '2단계: 화면 조명(EL 백라이트)은 약 2초 동안 켜졌다가 서서히 꺼집니다. 위쪽 ☾ 야광 버튼을 누르면 원하는 만큼 계속 켜 둘 수도 있습니다.'
          ],
          dwFlash: [
            '1단계: 시각 모드에서 B 버튼을 2초 이상 길게 누르면 알람 시 화면도 깜빡이기(플래시 알림)가 켜지고 LCD 오른쪽에 ✦ 아이콘이 나타납니다.',
            '2단계: 알람 시 화면도 깜빡이기(플래시 알림 · 백라이트 기능)가 켜진 상태에서 알람·타이머·매시 정각 알림(시보)이 울리면 소리와 함께 액정이 청록색으로 점멸합니다. 꺼져 있으면 점멸하지 않고 소리만 울리며, D 버튼 화면 조명은 언제나 작동합니다.',
            '3단계: B 버튼을 다시 2초 이상 길게 누르면 알람 시 화면도 깜빡이기(플래시 알림)가 꺼지고 ✦ 아이콘이 사라집니다.'
          ],
          dwSetTime: [
            '1단계: 시각 모드에서 A 버튼을 짧게 누르면 설정에 들어가고 "초"가 깜빡입니다. 이때 초는 멈춥니다.',
            '2단계: 초가 깜빡일 때 B를 누르면 초가 00으로 돌아갑니다. 30~59초 사이였다면 분이 1분 올라가고, 자정을 넘으면 날짜도 다음 날로 넘어갑니다.',
            '3단계: C를 눌러 "시"로 옮기면 시가 깜빡입니다. B를 누를 때마다 1씩 올라갑니다.',
            '4단계: C를 다시 누르면 "분"이 깜빡입니다. B로 분을 올립니다.',
            '5단계: C를 누르면 "연"이 깜빡이고 오른쪽 상자에 연도가 표시됩니다. B로 연도를 바꿉니다.',
            '6단계: C를 누르면 "월"이 깜빡입니다. B로 월을 바꿉니다.',
            '7단계: C를 누르면 "일"이 깜빡입니다. B로 날짜를 바꿉니다. 2000~2099년까지 윤년과 월별 날짜 수는 기기가 자동으로 계산합니다.',
            '8단계: A를 누르면 설정이 끝나고 맞춘 시각부터 바로 다시 흐릅니다.'
          ],
          dw1224: [
            '1단계: 시각 설정 중에 D를 누르면 12시간 형식으로 바뀌고 오후일 때 왼쪽에 PM이 표시됩니다.',
            '2단계: D를 한 번 더 누르면 24시간 형식으로 바뀌고 왼쪽 표시가 24H로 바뀝니다.',
            '3단계: A를 눌러 설정을 마치면 바꾼 형식 그대로 시각 화면이 이어집니다.'
          ],
          dwMode: [
            '1단계: C 버튼을 누르면 알람 모드(AL)로 바뀌고 알람 시각이 표시됩니다.',
            '2단계: C를 다시 누르면 카운트다운 타이머(TR)로 바뀝니다.',
            '3단계: C를 다시 누르면 스톱워치(ST)로 바뀝니다.',
            '4단계: C를 한 번 더 누르면 기본 시각 화면(TIME)으로 돌아옵니다.'
          ],
          dwAlmTone: [
            '1단계: 알람 모드에서 B를 누르면 경보음(종 아이콘)과 매시 정각 알림(시보)(신호 아이콘)이 둘 다 켜집니다.',
            '2단계: B를 다시 누르면 알람과 매시 정각 알림(시보)이 모두 꺼집니다 — LCD에서 두 아이콘이 사라집니다.',
            '3단계: B를 한 번 더 누르면 알람만 켜집니다(종 아이콘만 표시).',
            '4단계: B를 다시 누르면 매시 정각 알림(시보)만 켜집니다(신호 아이콘만 표시). 매시 정각에 짧게 삐- 소리가 납니다.'
          ],
          dwAlmSet: [
            '1단계: 알람 모드에서 A 버튼을 2초 이상 길게 누르면 설정에 들어가고 "시"가 깜빡입니다. 알람도 자동으로 켜집니다.',
            '2단계: B를 눌러 알람 시를 맞춥니다.',
            '3단계: C를 눌러 "분"으로 옮기고 B로 맞춥니다.',
            '4단계: C를 누르면 "월"이 깜빡입니다. B로 1~12월을 고르거나 "--"로 둡니다. 월을 정하고 일을 "--"로 두면 1개월 알람이 됩니다.',
            '5단계: C를 누르면 "일"이 깜빡입니다. B로 1~31일을 고르거나 "--"로 둡니다. 월을 "--"로 두고 일만 정하면 매월 알람이 됩니다.',
            '6단계: A를 누르면 설정이 끝납니다. ① 매일(월 -- · 일 --) ② 특정일(월·일 지정) ③ 1개월(월만 지정 · 일 --: 그 달 동안 매일) ④ 매월(월 -- · 일만 지정: 매달 같은 날) 4가지로 알람이 울립니다. 알람은 최대 20초 울리고 아무 버튼이나 누르면 멈춥니다.'
          ],
          dwTmrSet: [
            '1단계: 타이머 모드에서 A를 짧게 누르면 설정에 들어가고 "시"가 깜빡입니다.',
            '2단계: C로 "분"·"초"를 옮기고 B로 값을 올립니다. 1초부터 24시간까지 맞출 수 있고, 시·분·초를 모두 0:00:00으로 두면 24시간 타이머가 됩니다.',
            '3단계: 설정 중에 D를 누르면 자동 반복이 켜지고 LCD 오른쪽 위에 AUTO가 표시됩니다. 한 번 더 누르면 꺼집니다.',
            '4단계: A를 누르면 설정이 끝나고 맞춘 시간이 표시됩니다.'
          ],
          dwTmrRun: [
            '1단계: 타이머 모드에서 B를 누르면 카운트다운이 시작됩니다. 1초마다 줄어드는 숫자를 볼 수 있습니다.',
            '2단계: B를 다시 누르면 멈추고, 다시 누르면 이어서 계속됩니다. 멈춘 상태에서 A를 길게(2초) 누르면 처음 설정한 시간으로 되돌아갑니다.',
            '3단계: 0이 되면 어느 모드에 있든 전자 경보음이 최대 10초 울립니다. 아무 버튼이나 누르면 멈춥니다. 알람 시 화면도 깜빡이기가 켜져 있으면 액정이 청록색으로 함께 점멸하고, 자동 반복이 켜져 있으면 예정된 종료 시각 기준으로 처음 시간부터 다시 시작합니다.',
            '4단계: 자동 반복이 꺼져 있을 때는 0에서 멈춥니다. A를 길게(2초) 누르면 초기값으로 돌아가 다시 시작할 수 있습니다.'
          ],
          dwStw: [
            '1단계: 스톱워치 모드에서 B를 누르면 스톱워치가 시작되고 1/100초 숫자가 빠르게 올라갑니다. 60분이 지나면 시:분:초 형식으로 바뀝니다.',
            '2단계: 작동 중에 A를 누르면 중간 기록(스플릿) — 화면이 그 순간에 멈추고 오른쪽 위에 SPL이 표시됩니다. 내부 측정은 계속됩니다.',
            '3단계: A를 한 번 더 누르면 중간 기록(스플릿)이 풀리고 현재 측정 시간으로 돌아옵니다.',
            '4단계: B를 누르면 스톱워치가 정지합니다.',
            '5단계: 정지 상태에서 A를 누르면 00\'00"00으로 리셋됩니다. 중간 기록이 표시된 채로 정지했다면 A를 한 번 누를 때 먼저 중간 기록이 풀려 최종 기록이 보이고, 한 번 더 누르면 리셋됩니다. 최대 23:59:59에서 멈춥니다.'
          ]
        }
      },
      en: {
        liveTitle: 'G-SHOCK running live', capIdle: 'Tap a feature card above to see the step-by-step instructions here.',
        heroStatus: 'Shock resistant · 20 BAR', demoWord: 'Demo', livePill: 'LIVE', manualPill: 'MANUAL', exTag: 'Example',
        modeTIME: 'Time', modeALM: 'Alarm', modeTMR: 'Timer', modeSTW: 'Stopwatch', sigWord: 'Signal', sigShort: 'Signal',
        pillTIME: 'Time · Normal', pillALM: 'Alarm · Normal', pillTMR: 'Timer · Normal', pillSTW: 'Stopwatch · Normal',
        setWord: 'Setting', basicWord: 'Normal',
        fieldNames: { TIME: ['Seconds', 'Hour', 'Minutes', 'Year', 'Month', 'Day'], ALM: ['Hour', 'Minutes', 'Month', 'Day'], TMR: ['Hour', 'Minutes', 'Seconds'] },
        hintAlmHold: 'Hold A (2 s) to set the alarm', hintTmrHold: 'To reset the timer, hold A (2 s) while it is stopped',
        toastFlashOn: 'Flash alert ON', toastFlashOff: 'Flash alert OFF',
        toastAutoOn: 'Auto-repeat ON', toastAutoOff: 'Auto-repeat OFF',
        toastAlmNone: 'Alarm · signal both OFF', toastAlmBoth: 'Alarm + signal ON', toastAlmOnly: 'Alarm only ON', toastSigOnly: 'Signal only ON',
        toastSecReset: 'Seconds 00 · +1 minute (30–59 s)', toastTmrReset: 'Timer reset to start time', toastStwReset: 'Stopwatch reset 00\'00"00',
        toastStwMax: 'Stopwatch reached 23:59:59 and stopped',
        plusOneMin: ' (+1 min)', autoWord: 'Auto-repeat',
        logStwMax: 'Stopwatch 23:59:59 limit — stopped', logSplitOff: 'Split released (final time)',
        modeBadge: (m, setting, field) => setting ? `Setting ${m}${field ? ' · ' + field : ''}` : m,
        manualTitle: 'Manual control · G-SHOCK DW-5600', manualCap: 'Press A·B·C·D to operate the watch. Short and long presses differ; C cycles Time·Alarm·Timer·Stopwatch.',
        manualLog: 'Manual control started — Time mode.',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? ' · setting ' + field : ''} · Alarm ${almOn ? 'ON' : 'OFF'} · Signal ${sigOn ? 'ON' : 'OFF'} · Flash ${flashOn ? 'ON' : 'OFF'} · ${is24 ? '24-hour' : '12-hour'}`,
        logMode: (m) => `C mode → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? 'long' : 'short'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} setting → ${f} flashing`,
        logSetEnd: (m) => `${m} setting done`,
        logEl: 'D EL backlight ON (2 s)',
        logFlash: (on) => `Flash alert ${on ? 'ON' : 'OFF'}`,
        logAuto: (on) => `Auto-repeat ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `Alarm · signal → ${t}`,
        logTime: (hhmm) => `Time → ${hhmm}`,
        logD1224: (is24) => `12/24-hour → ${is24 ? '24-hour' : '12-hour'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: 'Timer started', logTmrStop: (s) => `Timer stopped (${s} left)`, logTmrReset: 'Timer reset to start time',
        logStwStart: 'Stopwatch started', logStwStop: (s) => `Stopwatch stopped (${s})`, logStwSplit: (s) => `Split (${s})`, logStwReset: 'Stopwatch reset',
        logResetNow: 'Reset to current time',
        featN: {
          dwTime: 'Main display — time, date, day', dwLight: 'EL backlight — mint glow', dwFlash: 'Flash alert on / off', dwSetTime: 'Set time & calendar', dw1224: '12/24-hour format',
          dwMode: 'Mode switch Time·Alarm·Timer·Stopwatch', dwAlmTone: 'Alarm & hourly signal on/off', dwAlmSet: 'Set alarm time & date',
          dwTmrSet: 'Timer setting & auto-repeat', dwTmrRun: 'Countdown start · stop · reset', dwStw: 'Stopwatch — 1/100 sec'
        },
        featX: {
          dwTime: ['Time mode', 'Shows the current time (H:MM:SS), day of week (SU–SA), month-day box and 12/24-hour indicator at a glance'],
          dwLight: ['D button · 2 s', 'Press D (LIGHT, lower right) and the whole LCD glows mint-cyan, fading out after about 2 seconds'],
          dwFlash: ['B long (2 s)', 'Hold B for 2 s to turn on the backlight feature (flash alert) — a ✦ icon appears on the LCD and the display flashes mint for the alarm, the countdown timer and the hourly time signal. When off, only the beeper sounds — the D button light works at any time'],
          dwSetTime: ['A → C moves · B changes', 'Press A to enter setting, C to move seconds→hour→minutes→year→month→day and B to change. Pressing B at 30–59 seconds resets seconds to 00 and adds one minute; crossing midnight rolls the date forward too'],
          dw1224: ['D button (in setting)', 'During time setting, each press of D toggles 12-hour (PM shown) and 24-hour (24H shown) formats'],
          dwMode: ['C button', 'Each press of C (MODE, lower left) cycles Alarm (ALM) → Timer (TMR) → Stopwatch (STW) → Time (TIME)'],
          dwAlmTone: ['B button (Alarm mode)', 'Each press of B cycles both alarm + signal ON → both OFF → alarm only ON → signal only ON'],
          dwAlmSet: ['A long (2 s) → C moves · B changes', 'In alarm mode hold A to set hour→minutes→month→day. The month/day combination gives four alarm types: daily (month --, day --), date (month+day set), 1-month (month set, day --: every day during that month), monthly (month --, day set: that day every month)'],
          dwTmrSet: ['A → C moves · B changes · D auto-repeat', 'In timer mode press A briefly to set hour→minutes→seconds; D turns auto-repeat on and off. Setting 0:00:00 gives a 24-hour timer'],
          dwTmrRun: ['B start/stop · A long (2 s) reset', 'Press B to start and again to pause. While stopped, hold A for 2 seconds to reset to the start time. When it reaches zero the beeper sounds in any mode for up to 10 seconds; press any button to stop it'],
          dwStw: ['B start/stop · A split/reset', 'Measures to 1/100 sec; after 60 minutes it shows hours:minutes:seconds. While running A takes a split; while stopped A resets to 00\'00"00. Maximum 23:59:59']
        },
        caps: {
          dwTime: [
            'Step 1: The time mode main display. Day of week (SU–SA) at top left, month-day (M-DD) in the top-right box, large hours:minutes with small seconds in the centre.',
            'Step 2: The display updates from the device clock every second. Alarm, hourly signal and flash icons appear only while they are switched on.'
          ],
          dwLight: [
            'Step 1: Press D (LIGHT, lower right) and the electroluminescent backlight turns on — the whole LCD glows a soft mint-cyan so you can read it in the dark.',
            'Step 2: The backlight stays on for about 2 seconds and fades out. You can also press the ☾ Lume pill above to keep it lit as long as you like.'
          ],
          dwFlash: [
            'Step 1: In time mode, hold B for 2 seconds to switch the flash alert on — a ✦ icon appears on the right of the LCD.',
            'Step 2: With the backlight feature (flash alert) on, the display flashes mint together with the beeper for the alarm, the countdown timer and the hourly time signal. When it is off, only the sound plays; the D button EL light always works.',
            'Step 3: Hold B for 2 seconds again to switch the flash alert off — the ✦ icon disappears.'
          ],
          dwSetTime: [
            'Step 1: Press A briefly in time mode to enter setting — "seconds" flashes and the seconds stop.',
            'Step 2: Press B while seconds flash to reset them to 00. If they were between 30 and 59, the minutes go up by one; crossing midnight also rolls the date forward.',
            'Step 3: Press C to move to "hour" — it flashes. Each press of B adds one hour.',
            'Step 4: Press C again to move to "minutes". Press B to raise the minutes.',
            'Step 5: Press C to move to "year" — the year appears in the right-hand box. Press B to change the year.',
            'Step 6: Press C to move to "month" — change it with B.',
            'Step 7: Press C to move to "day" — change it with B. Leap years and month lengths from 2000 to 2099 are handled automatically.',
            'Step 8: Press A to finish; the clock starts running from the new time.'
          ],
          dw1224: [
            'Step 1: Press D during time setting to switch to 12-hour format — PM appears on the left for afternoon times.',
            'Step 2: Press D once more to switch to 24-hour format — the indicator on the left changes to 24H.',
            'Step 3: Press A to finish setting; the time screen continues in the chosen format.'
          ],
          dwMode: [
            'Step 1: Press C to switch to Alarm mode (AL), showing the alarm time.',
            'Step 2: Press C again to switch to the countdown Timer (TR).',
            'Step 3: Press C again to switch to the Stopwatch (ST).',
            'Step 4: Press C once more to return to the main Time screen (TIME).'
          ],
          dwAlmTone: [
            'Step 1: In alarm mode press B to turn both the alarm (bell icon) and the hourly signal (signal icon) on.',
            'Step 2: Press B again to turn both off — both icons disappear from the LCD.',
            'Step 3: Press B again for alarm only (bell icon shown).',
            'Step 4: Press B again for signal only (signal icon shown). It beeps briefly on every hour.'
          ],
          dwAlmSet: [
            'Step 1: In alarm mode hold A for 2 seconds to enter setting — "hour" flashes. The alarm also switches on automatically.',
            'Step 2: Press B to set the alarm hour.',
            'Step 3: Press C to move to "minutes" and set them with B.',
            'Step 4: Press C to reach "month" — choose 1–12 with B or "--". Month set with day "--" gives the 1-month alarm.',
            'Step 5: Press C for "day" — choose 1–31 with B or "--". Month "--" with a day set gives the monthly alarm.',
            'Step 6: Press A to finish. The four alarm types are: daily (month --, day --), date (month+day set), 1-month (month set, day --: every day during that month) and monthly (month --, day set: that day every month). The alarm sounds for up to 20 seconds; press any button to stop it.'
          ],
          dwTmrSet: [
            'Step 1: In timer mode press A briefly to enter setting — "hour" flashes.',
            'Step 2: Press C to move to minutes and seconds and B to raise the value (1 second to 24 hours). Setting hour, minutes and seconds all to 0:00:00 gives a 24-hour timer.',
            'Step 3: Press D while setting to switch auto-repeat on — AUTO appears at the top right of the LCD. Press again to switch it off.',
            'Step 4: Press A to finish; the set time is shown.'
          ],
          dwTmrRun: [
            'Step 1: In timer mode press B to start the countdown — the number counts down every second.',
            'Step 2: Press B again to pause; press again to resume. While stopped, hold A for 2 seconds to reset to the start time.',
            'Step 3: At zero the electronic beeper sounds in any mode for up to 10 seconds — press any button to stop it. If the flash alert is on, the LCD flashes mint too; if auto-repeat is on, the timer restarts from the start time based on the scheduled end time.',
            'Step 4: With auto-repeat off the timer stops at zero. Hold A for 2 seconds to reset to the start time and go again.'
          ],
          dwStw: [
            'Step 1: In stopwatch mode press B to start — the hundredths race up. After 60 minutes it switches to hours:minutes:seconds.',
            'Step 2: While running, press A for a split — the display freezes and SPL appears at the top right while timing continues internally.',
            'Step 3: Press A again to release the split and return to the running time.',
            'Step 4: Press B to stop the stopwatch.',
            'Step 5: While stopped, press A to reset to 00\'00"00. If a split is shown when stopped, the first A releases it to show the final time and the next A resets. The maximum is 23:59:59.'
          ]
        }
      },
      ja: {
        liveTitle: 'G-SHOCK ライブ作動中', capIdle: '上の機能カードを押すと、手順の説明がここに表示されます。',
        heroStatus: '耐衝撃・20 BAR', demoWord: 'デモ', livePill: 'ライブ', manualPill: 'マニュアル', exTag: '例',
        modeTIME: '時刻', modeALM: 'アラーム', modeTMR: 'タイマー', modeSTW: 'ストップウォッチ', sigWord: '時報', sigShort: '時報',
        pillTIME: '時刻 · 通常', pillALM: 'アラーム · 通常', pillTMR: 'タイマー · 通常', pillSTW: 'ストップウォッチ · 通常',
        setWord: '設定中', basicWord: '通常',
        fieldNames: { TIME: ['秒', '時', '分', '年', '月', '日'], ALM: ['時', '分', '月', '日'], TMR: ['時', '分', '秒'] },
        hintAlmHold: 'アラーム設定は A を長押し（2秒）してください', hintTmrHold: 'タイマーのリセットは停止中に A を長押し（2秒）してください',
        toastFlashOn: 'フラッシュアラート ON', toastFlashOff: 'フラッシュアラート OFF',
        toastAutoOn: '自動リピート ON', toastAutoOff: '自動リピート OFF',
        toastAlmNone: 'アラーム・時報 ともに OFF', toastAlmBoth: 'アラーム＋時報 ON', toastAlmOnly: 'アラームのみ ON', toastSigOnly: '時報のみ ON',
        toastSecReset: '秒 00・分 +1（30〜59秒）', toastTmrReset: 'タイマーを最初の時間に戻しました', toastStwReset: 'ストップウォッチ 00\'00"00 リセット',
        toastStwMax: 'ストップウォッチが最大 23:59:59 に達して停止しました',
        plusOneMin: ' (+1分)', autoWord: '自動リピート',
        logStwMax: 'ストップウォッチ最大 23:59:59 上限 — 停止', logSplitOff: 'スプリット解除 — 最終記録を表示',
        modeBadge: (m, setting, field) => setting ? `${m}設定中${field ? '・' + field : ''}` : m,
        manualTitle: '直接操作 · G-SHOCK DW-5600', manualCap: 'A・B・C・D ボタンを押して実際に操作してみてください。短押し・長押しを区別し、C で 時刻・アラーム・タイマー・ストップウォッチを切り替えます。',
        manualLog: '直接操作を開始します — 時刻モード。',
        mState: (m, setting, field, almOn, sigOn, flashOn, is24) => `${m}${setting !== null ? '・' + field + '設定中' : ''}・アラーム ${almOn ? 'ON' : 'OFF'}・時報 ${sigOn ? 'ON' : 'OFF'}・フラッシュ ${flashOn ? 'ON' : 'OFF'}・${is24 ? '24時間' : '12時間'}`,
        logMode: (m) => `C モード切替 → ${m}`,
        logPress: (k, long, d) => `${k} ${long ? '長押し' : '短押し'}${d ? ' → ' + d : ''}`,
        logSetting: (m, f) => `${m} 設定 → ${f} 点滅`,
        logSetEnd: (m) => `${m} 設定完了`,
        logEl: 'D EL バックライト ON（2秒）',
        logFlash: (on) => `フラッシュアラート ${on ? 'ON' : 'OFF'}`,
        logAuto: (on) => `自動リピート ${on ? 'ON' : 'OFF'}`,
        logAlm: (t) => `アラーム・時報 → ${t}`,
        logTime: (hhmm) => `時刻 → ${hhmm}`,
        logD1224: (is24) => `12/24時間 → ${is24 ? '24時間' : '12時間'}`,
        logInc: (f, v) => `${f} → ${v}`,
        logTmrRun: 'タイマー開始', logTmrStop: (s) => `タイマー停止（残り ${s}）`, logTmrReset: 'タイマー初期値リセット',
        logStwStart: 'ストップウォッチ開始', logStwStop: (s) => `ストップウォッチ停止（${s}）`, logStwSplit: (s) => `スプリット（${s}）`, logStwReset: 'ストップウォッチリセット',
        logResetNow: '現在時刻に戻す',
        featN: {
          dwTime: '基本画面 — 時刻・日付・曜日', dwLight: 'EL バックライト — 青緑の光', dwFlash: 'フラッシュアラート ON/OFF', dwSetTime: '時刻・カレンダー合わせ', dw1224: '12/24時間表示切替',
          dwMode: 'モード切替', dwAlmTone: 'アラーム・時報の ON/OFF', dwAlmSet: 'アラーム時刻・日付合わせ',
          dwTmrSet: 'タイマー設定・自動リピート', dwTmrRun: 'カウントダウン開始・停止・リセット', dwStw: 'ストップウォッチ — 1/100秒計測'
        },
        featX: {
          dwTime: ['時刻モード', '現在時刻（時:分:秒）と曜日（SU〜SA）、月-日、12/24時間表示をひと目で表示します'],
          dwLight: ['D ボタン・2秒', 'D（右下 LIGHT）を押すと液晶全体が青緑色に光り、約2秒後にゆっくり消えます'],
          dwFlash: ['B 長押し（2秒）', 'B を2秒以上押すとバックライト機能（フラッシュアラート）がオンになり、LCD に ✦ アイコンが出ます。アラーム・タイマー・時報が鳴るときに画面が青緑で点滅します。オフなら音のみで、D ボタンのライトはいつでも点灯します'],
          dwSetTime: ['A → C 移動・B 変更', 'A で設定に入り、C で秒→時→分→年→月→日、B で値を変えます。秒が30〜59のとき B を押すと分が1つ上がり秒は00になります。日付が変わるときは日付も繰り上がります'],
          dw1224: ['D ボタン（設定中）', '時刻設定中に D を押すたびに12時間（PM表示）と24時間（24H表示）が切り替わります'],
          dwMode: ['C ボタン', 'C（左下 MODE）を押すたびにアラーム（ALM）→タイマー（TMR）→ストップウォッチ（STW）→時刻（TIME）の順に切り替わります'],
          dwAlmTone: ['B ボタン（アラームモード）', 'B を押すたびにアラーム＋時報 両方 ON → 両方 OFF → アラームのみ ON → 時報のみ ON と切り替わります'],
          dwAlmSet: ['A 長押し（2秒）→ C 移動・B 変更', 'アラームモードで A を長押しし、時→分→月→日の順に設定します。月・日の組み合わせで4種類になります：毎日（月 --・日 --）、日付指定（月・日）、1か月（月のみ・日 --：その月の間毎日）、毎月（月 --・日のみ：毎月その日）'],
          dwTmrSet: ['A → C 移動・B 変更・D 自動リピート', 'タイマーモードで A を短く押して時→分→秒を合わせます。D で自動リピートをオン・オフします。0:00:00 にすると24時間タイマーになります'],
          dwTmrRun: ['B 開始・停止・A 長押し（2秒）リセット', 'B で開始し、もう一度押すと停止します。停止中に A を2秒以上長押しすると最初の時間に戻ります。0 になるとどのモードでも電子音が最大10秒鳴り、どのボタンを押しても止まります'],
          dwStw: ['B 開始・停止・A スプリット/リセット', '1/100秒まで計測し、60分を超えると時:分:秒に変わります。作動中 A はスプリット、停止中 A は 00\'00"00 リセットです。最大 23:59:59 まで計測できます']
        },
        caps: {
          dwTime: [
            '1段階：時刻モードの基本画面です。左上に曜日（SU〜SA）、右上の枠に月-日（M-DD）、中央に大きな時:分と小さな秒を表示します。',
            '2段階：画面は端末の現在時刻と日付を1秒ごとに自動で更新します。アラーム・時報・フラッシュのアイコンはオンのときだけ LCD に表示されます。'
          ],
          dwLight: [
            '1段階：D ボタン（右下 LIGHT）を押すとエレクトロルミネセンス バックライトが点灯し、液晶全体が淡い青緑色に光ります。暗い場所でも数字が読めます。',
            '2段階：バックライトは約2秒点灯してからゆっくり消えます。上の ☾ 夜光ボタンを押せば、好きなだけ点灯させておくこともできます。'
          ],
          dwFlash: [
            '1段階：時刻モードで B ボタンを2秒以上長押しするとフラッシュアラートがオンになり、LCD 右側に ✦ アイコンが現れます。',
            '2段階：バックライト機能（フラッシュアラート）がオンのとき、アラーム・タイマー・時報が鳴ると音とともに液晶が青緑色で点滅します。オフなら点滅せず音のみで、D ボタンのライトはいつでも点灯します。',
            '3段階：B ボタンをもう一度2秒以上長押しするとフラッシュアラートがオフになり、✦ アイコンが消えます。'
          ],
          dwSetTime: [
            '1段階：時刻モードで A ボタンを短く押すと設定に入り、「秒」が点滅します。この間、秒は止まります。',
            '2段階：秒が点滅しているとき B を押すと秒が00に戻ります。30〜59秒のときは分が1分上がり、日付が変わるときは日付も繰り上がります。',
            '3段階：C を押して「時」に移ると時が点滅します。B を押すたびに1ずつ上がります。',
            '4段階：C をもう一度押すと「分」が点滅します。B で分を上げます。',
            '5段階：C を押すと「年」が点滅し、右の枠に年が表示されます。B で年を変えます。',
            '6段階：C を押すと「月」が点滅します。B で月を変えます。',
            '7段階：C を押すと「日」が点滅します。B で日付を変えます。2000〜2099年のうるう年と月ごとの日数は自動で計算されます。',
            '8段階：A を押すと設定が終わり、合わせた時刻からすぐに進み始めます。'
          ],
          dw1224: [
            '1段階：時刻設定中に D を押すと12時間表示になり、午後のときは左に PM と表示されます。',
            '2段階：D をもう一度押すと24時間表示になり、左の表示が 24H に変わります。',
            '3段階：A を押して設定を終えると、選んだ表示形式のまま時刻画面が続きます。'
          ],
          dwMode: [
            '1段階：C ボタンを押すとアラームモード（AL）に切り替わり、アラーム時刻が表示されます。',
            '2段階：C をもう一度押すとカウントダウンタイマー（TR）に切り替わります。',
            '3段階：C をもう一度押すとストップウォッチ（ST）に切り替わります。',
            '4段階：C をもう一度押すと基本時刻画面（TIME）に戻ります。'
          ],
          dwAlmTone: [
            '1段階：アラームモードで B を押すと、アラーム（ベルアイコン）と時報（信号アイコン）が両方オンになります。',
            '2段階：B をもう一度押すとアラームと時報が両方オフになります — LCD から2つのアイコンが消えます。',
            '3段階：B をもう一度押すとアラームのみオンになります（ベルアイコンのみ表示）。',
            '4段階：B をもう一度押すと時報のみオンになります（信号アイコンのみ表示）。毎正時に短くピッと鳴ります。'
          ],
          dwAlmSet: [
            '1段階：アラームモードで A ボタンを2秒以上長押しすると設定に入り、「時」が点滅します。アラームも自動でオンになります。',
            '2段階：B を押してアラームの時を合わせます。',
            '3段階：C を押して「分」に移り、B で合わせます。',
            '4段階：C を押すと「月」が点滅します。B で1〜12月を選ぶか "--" にします。月を決めて日を "--" にすると1か月アラームです。',
            '5段階：C を押すと「日」が点滅します。B で1〜31日を選ぶか "--" にします。月を "--" にして日だけ決めると毎月アラームです。',
            '6段階：A を押すと設定が終わります。① 毎日（月 --・日 --）② 日付指定（月・日）③ 1か月（月のみ・日 --：その月の間毎日）④ 毎月（月 --・日のみ：毎月同じ日）の4種類で鳴ります。アラームは最大20秒鳴り、どのボタンを押しても止まります。'
          ],
          dwTmrSet: [
            '1段階：タイマーモードで A を短く押すと設定に入り、「時」が点滅します。',
            '2段階：C で「分」・「秒」に移り、B で値を上げます。1秒から24時間まで合わせられ、時・分・秒をすべて 0:00:00 にすると24時間タイマーになります。',
            '3段階：設定中に D を押すと自動リピートがオンになり、LCD 右上に AUTO と表示されます。もう一度押すとオフになります。',
            '4段階：A を押すと設定が終わり、合わせた時間が表示されます。'
          ],
          dwTmrRun: [
            '1段階：タイマーモードで B を押すとカウントダウンが始まります。1秒ごとに減る数字が見えます。',
            '2段階：B をもう一度押すと止まり、もう一度押すと続きから再開します。停止中に A を2秒以上長押しすると最初の時間に戻ります。',
            '3段階：0 になるとどのモードでも電子音が最大10秒鳴ります。どのボタンを押しても止まります。フラッシュアラートがオンなら液晶も青緑色に点滅し、自動リピートがオンなら予定された終了時刻を基準に最初の時間から再び始まります。',
            '4段階：自動リピートがオフのときは 0 で止まります。A を長押し（2秒）すると初期値に戻り、また開始できます。'
          ],
          dwStw: [
            '1段階：ストップウォッチモードで B を押すとストップウォッチが始まり、1/100秒の数字が速く進みます。60分を超えると時:分:秒表示に変わります。',
            '2段階：作動中に A を押すとスプリット — 画面がその瞬間で止まり、右上に SPL と表示されます。計測は内部で続いています。',
            '3段階：A をもう一度押すとスプリットが解除され、現在の計測時間に戻ります。',
            '4段階：B を押すとストップウォッチが停止します。',
            '5段階：停止中に A を押すと 00\'00"00 にリセットされます。スプリット表示のまま停止したときは、1回目の A でスプリットが解除されて最終記録が表示され、もう一度押すとリセットされます。最大 23:59:59 で停止します。'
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
      const STW_MAX_MS = 86399000;   /* v74 M07: 카시오 3229 스톱워치 측정 범위 23:59:59 */
      const TMR_MAX_MS = 86400000;   /* v74 H02: 0:00'00 = 24시간 타이머 */
      const st = {
        active: false, mode: 'TIME', setting: null, set: null,
        is24: false, clockOffsetMs: 0,
        flashOn: false, almOn: false, sigOn: false,
        almH: 7, almM: 30, almMonth: 0, almDay: 0,
        tmrH: 0, tmrM: 1, tmrS: 0, tmrAuto: false, tmrInitMs: 60000, tmrLeftMs: 60000, tmrRunning: false, tmrEndAt: 0, tmrZero: false,
        stwRunning: false, stwStartAt: 0, stwAccMs: 0, stwSplit: false, stwSplitMs: 0, stwMax: false,
        lume: false, sound: true, hot: null,
        alarmFiredKey: '', sigFiredKey: '', lastToneCheckMs: null,
        alarmSounding: false, alarmStopAt: 0, alarmKind: '', tmrRestore: false, tmrEndSoundAt: 0
      };
      let els = {}, raf = 0, lcdBuilt = false;
      let demoT = null, demoDoneT = null, demoGen = 0, demoId = null, demoSteps = [], demoIdx = -1, demoPaused = false;
      let hotTimer = 0, elTimer = 0, flashTimer = 0, manualMode = false, mLogLines = [], audioCtx = null;
      let alarmTimers = [], alarmNodes = [], alarmCycleTimer = 0, tmrRestoreTimer = 0;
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
      /* v77 H01: 실제 경과 시간(상한 판정·스플릿 기록용)과 LCD 표시 시간(스플릿 중 고정)을 분리 */
      function stwActualElapsed(now) { return st.stwAccMs + (st.stwRunning ? now - st.stwStartAt : 0); }
      function stwRawElapsed(now) { return st.stwSplit ? st.stwSplitMs : stwActualElapsed(now); }
      function stwElapsed(now) { return Math.min(STW_MAX_MS, stwRawElapsed(now)); }
      function rollSetDate(v) {
        /* v74 H01: 초 리셋이 분·시를 넘겨 자정을 넘길 때 날짜(월말·연말·윤년)까지 이월 */
        const dim = daysInMonth(v.y, v.mo);
        v.d += 1;
        if (v.d > dim) { v.d = 1; v.mo += 1; if (v.mo > 12) { v.mo = 1; v.y = v.y >= 2099 ? 2000 : v.y + 1; } }
      }
      function fmtStw(ms) {
        const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), c = Math.floor((ms % 1000) / 10);
        return `${p2(m)}'${p2(s)}"${p2(c)}`;
      }
      /* v77 M03: 60분 이상은 실제 LCD 표시처럼 시:분:초(HH:MM:SS) — 타이머는 HH:MM:SS / MM:SS, 스톱워치는 HH:MM:SS / MM'SS"CC */
      function fmtHms(ms) {
        const tot = Math.floor(ms / 1000), h = Math.floor(tot / 3600), mi = Math.floor((tot % 3600) / 60), s = tot % 60;
        return `${pad2(h)}:${pad2(mi)}:${pad2(s)}`;
      }
      function fmtTmrLog(ms) { return ms >= 3600000 ? fmtHms(ms) : `${pad2(Math.floor(ms / 60000))}:${pad2(Math.floor((ms % 60000) / 1000))}`; }
      function fmtStwLog(ms) { return ms >= 3600000 ? fmtHms(ms) : fmtStw(ms); }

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
          /* v74 M05: 매일 알람(-- --)도 DAY 대신 -- -- 로 표시해 월·일 설정 중 점멸이 보이게 한다 */
          mTxt = mo ? String(mo) : '--'; dTxt = dy ? pad2(dy) : '--'; box = 'date';
          if (inSet) sel = ['hour', 'min', 'month', 'day'][st.setting];
        } else if (m === 'TMR') {
          label = 'TR';
          if (inSet && st.set) {
            /* v74 M04: 설정 중에는 항상 HH:MM:SS — 고치는 자리(시/분/초)만 정확히 점멸 */
            mainStr = pad2(st.set.h) + pad2(st.set.mi); smallStr = pad2(st.set.s);
            sel = ['hour', 'min', 'sec'][st.setting];
          } else {
            const left = tmrLeft(now);
            const secTot = Math.ceil(left / 1000);
            const h = Math.floor(secTot / 3600), mi = Math.floor((secTot % 3600) / 60), s = secTot % 60;
            if (h > 0) { mainStr = pad2(h) + pad2(mi); smallStr = pad2(s); }
            else { mainStr = pad2(mi) + pad2(s); smallStr = '  '; }
          }
          box = 'text'; sub = st.tmrAuto ? 'AUTO' : '';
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
          box = 'text'; sub = st.stwSplit ? 'SPL' : (st.stwMax ? 'MAX' : '');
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

      /* v77 H02: 정확히 0초 순간에만 발동하던 알람·시보를 '이전 검사 시각 < 대상 시각 <= 현재 시각' 구간 검사로 바꿔
         절전·백그라운드 등으로 paint가 건너뛰어도 누락되지 않게 한다. 같은 분/시 key로 중복 발동 방지. */
      function checkTones(now) {
        const off = st.clockOffsetMs;
        const prevRaw = st.lastToneCheckMs;
        st.lastToneCheckMs = now;
        let prev = (typeof prevRaw === 'number' && now > prevRaw && now - prevRaw <= 86400000) ? prevRaw : now - 1000;
        const appPrev = prev + off, appNow = now + off;
        let t = Math.floor(appPrev / 60000) * 60000;
        if (t <= appPrev) t += 60000;
        let alarmHit = '', sigHit = '', guard = 0;
        while (t <= appNow && guard < 1500) {
          guard += 1;
          const d = new Date(t);
          if ((st.mode !== 'ALM' || st.setting === null) && st.almOn) {
            const mo = d.getMonth() + 1, dy = d.getDate();
            let match = true;
            if (st.almMonth && st.almDay) match = (mo === st.almMonth && dy === st.almDay);
            else if (st.almMonth) match = (mo === st.almMonth);
            else if (st.almDay) match = (dy === st.almDay);
            if (match && d.getHours() === st.almH && d.getMinutes() === st.almM) {
              const key = `${d.getFullYear()}-${mo}-${dy} ${d.getHours()}:${d.getMinutes()}`;
              if (st.alarmFiredKey !== key) alarmHit = key;
            }
          }
          if (st.sigOn && d.getMinutes() === 0) {
            const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()} ${d.getHours()}`;
            if (st.sigFiredKey !== key) sigHit = key;
          }
          t += 60000;
        }
        if (alarmHit) { st.alarmFiredKey = alarmHit; alarmTone('alarm'); flashLcd(1800); }
        if (sigHit) { st.sigFiredKey = sigHit; alarmTone('sig'); flashLcd(2000); }   /* v77 I-6: 공식 qw3229 — 플래시 알림 ON이면 시보(매시 정각 알림)에도 백라이트 점멸 */
        /* v74 M06 · v77 M04: 타이머는 어느 모드에 있든 0초가 되면 알림 — 자동 반복은 실제 검사 시각이 아니라 예정된 종료 시각 기준으로 다음 주기 계산 */
        if (st.tmrRunning && st.tmrEndAt - now <= 0) {
          const endedAt = st.tmrEndAt;
          st.tmrRunning = false; st.tmrLeftMs = 0; st.tmrZero = true;
          if (!st.tmrAuto) {
            /* v80 M78-02 · v81 M80-03 · v83 M82-01: 자동 반복 OFF — 알림 종료 후 초기 설정값 자동 복원 예약.
               상위 알람이 울리는 중이라 타이머 경보가 양보하더라도 10초 복원은 이 타이머가 독립적으로 수행한다.
               tmrRestoreTimer 만료는 force 복원 — 상위 알람 자연 종료(가드 적용)가 아니라 이 타이머의 10초가 끝난 것 */
            st.tmrRestore = true;
            st.tmrEndSoundAt = now + 10000;
            clearTimeout(tmrRestoreTimer);
            tmrRestoreTimer = setTimeout(() => { finishTimerRestore(true); if (st.active) { paint(); renderAdjust(); } }, 10000);
          }
          alarmTone('timer'); flashLcd(2000);
          if (st.tmrAuto && st.tmrInitMs > 0) {
            let next = endedAt + st.tmrInitMs, cycles = 0;
            while (next <= now && cycles < 100000) { next += st.tmrInitMs; cycles += 1; }
            st.tmrEndAt = next; st.tmrLeftMs = Math.max(0, next - now); st.tmrRunning = true; st.tmrZero = false;
          } else if (!st.alarmSounding && st.tmrRestore) {
            /* v80 M78-02 · v83 M82-01: 소리 OFF 등으로 알림이 시작되지 않았으면 이 시점에 바로 초기 설정값으로 복원(시간 가드 무시) */
            finishTimerRestore(true);
          }
        }
        /* v74 M07 · v77 H01: 스톱워치는 LCD에 표시 중인 스플릿 값이 아니라 실제 경과 시간으로 23:59:59 상한 판정 */
        if (st.stwRunning && stwActualElapsed(now) >= STW_MAX_MS) {
          st.stwAccMs = STW_MAX_MS; st.stwRunning = false; st.stwMax = true; st.stwSplit = false; st.stwSplitMs = 0;
          toast(T('toastStwMax'));
          if (manualMode) manualLog(() => T('logStwMax'));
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
      function toneBurst(freq, at, dur, gain, track) {
        if (soundOn === false) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t0 = audioCtx.currentTime + at;
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = 'square'; o.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(gain || 0.05, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          o.connect(g); g.connect(audioCtx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
          if (track) alarmNodes.push({ o, g });
        } catch (e) {}
      }
      /* v81 M80-01 · v83 M82-01: 타이머 초기값 복원은 알림이 '실제로 끝나는' 시점(10초 경과 · 아무 버튼 · 소리 OFF)에만 수행.
         alarmTone() 내부 정리(stopAlarmSound({ restoreTimer: false }))에서는 절대 복원하지 않는다.
         v83 M82-01: force 가 아니면 시간 가드 — 상위 알람이 자연 종료돼 stopAlarmSound() 가 불려도
         타이머의 독립 복원 시각(st.tmrEndSoundAt) 전이면 절대 조기 복원하지 않는다.
         사용자가 아무 버튼으로 중단 · 소리 OFF 음소거 · tmrRestoreTimer 10초 만료 · 리셋/deactivate 는 force=true 로 즉시 복원 */
      function finishTimerRestore(force) {
        if (!force && st.tmrEndSoundAt > 0 && Date.now() < st.tmrEndSoundAt) return;
        clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0;
        st.tmrEndSoundAt = 0;
        if (st.tmrRestore) {
          if (st.tmrZero && !st.tmrRunning && !st.tmrAuto && st.tmrInitMs > 0) { st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; }
          st.tmrRestore = false;
        }
      }
      /* v74 M03: 예약된 알람 타이머와 오디오 노드를 모두 취소·정지 — 스피커 OFF 순간 즉시 무음 */
      function stopAlarmSound(opts) {
        st.alarmSounding = false; st.alarmStopAt = 0; st.alarmKind = '';
        clearTimeout(alarmCycleTimer); alarmCycleTimer = 0;
        if (alarmTimers.length) { alarmTimers.forEach((id) => clearTimeout(id)); alarmTimers = []; }
        if (alarmNodes.length) {
          alarmNodes.forEach((n) => { try { n.o.stop(0); } catch (e) {} try { n.o.disconnect(); n.g.disconnect(); } catch (e) {} });
          alarmNodes = [];
        }
        /* v80 M78-02 · v81 M80-01 · v83 M82-01: 카시오 3229 — 알림이 끝나면(10초 경과 또는 아무 버튼) 초기 설정값 자동 복원.
           단, 알림 내부 정리 호출(restoreTimer:false)은 복원하지 않고, 자연 종료(force 없음)는 시간 가드에 막힌다.
           사용자 버튼·소리 OFF·리셋은 forceTimerRestore:true 로 즉시 복원한다 */
        if (!(opts && opts.restoreTimer === false)) finishTimerRestore(!!(opts && opts.forceTimerRestore));
      }
      function alarmTone(kind) {
        if (soundOn === false) return;
        /* v80 H78-03 · v81 M80-02: 알람·타이머·시보 우선순위(알람 > 타이머 > 시보) — 상위 알림이 울리는 중이면 하위 알림은 끊지 않고 양보,
           같은 우선순위(이미 같은 kind 가 울리는 중)면 중복 호출을 무시해 기존 알림을 재시작하지 않는다 */
        const tonePrio = { sig: 1, timer: 2, alarm: 3 };
        if (st.alarmSounding && (tonePrio[kind] || 0) <= (tonePrio[st.alarmKind] || 0)) return;
        stopAlarmSound({ restoreTimer: false });
        /* v77 MAN-07: 공식 3229 매뉴얼 — 알람은 최대 20초, 타이머 경보는 최대 10초, 아무 버튼이나 누르면 중단 */
        const maxMs = kind === 'timer' ? 10000 : (kind === 'sig' ? 2000 : 20000);
        const bursts = [];
        if (kind === 'sig') { bursts.push([0, 3200, 0.06, 0.05], [0.12, 3200, 0.06, 0.05]); }
        else { for (let i = 0; i < 6; i++) { bursts.push([i * 0.24, 2400, 0.12, 0.06], [i * 0.24 + 0.12, 3600, 0.1, 0.05]); } }
        const cycleMs = kind === 'sig' ? 300 : 1440;
        const startAt = Date.now();   /* v80 M78-01: 최초 알람 시작 시각 — 모든 반복음을 이 시각 기준 절대 오프셋으로 예약 */
        st.alarmSounding = true; st.alarmKind = kind; st.alarmStopAt = startAt + maxMs;
        let cycle = 0;
        const runCycle = () => {
          if (!st.alarmSounding) return;
          const elapsed = Date.now() - startAt;
          if (elapsed >= maxMs) { stopAlarmSound(); return; }
          const base = cycle * cycleMs;
          bursts.forEach(([at, f, d, g]) => {
            const offAt = base + at * 1000;
            if (offAt >= maxMs) return;
            const dt = offAt - elapsed;   /* v80 M78-01: 지연 누적 예약 수정 — 시작 시각 기준 남은 시간만 예약 */
            if (dt <= 0) { if (dt > -40) toneBurst(f, 0, d, g, true); return; }
            const tid = setTimeout(() => {
              alarmTimers = alarmTimers.filter((id) => id !== tid);
              if (soundOn === false || !st.alarmSounding) return;
              if (Date.now() >= st.alarmStopAt) { stopAlarmSound(); return; }
              toneBurst(f, 0, d, g, true);
            }, dt);
            alarmTimers.push(tid);
          });
          cycle += 1;
          const nextAt = cycle * cycleMs;
          if (nextAt < maxMs) {
            alarmCycleTimer = setTimeout(runCycle, Math.max(0, nextAt - (Date.now() - startAt)));
            alarmTimers.push(alarmCycleTimer);
          }
        };
        runCycle();
        const endTid = setTimeout(() => { if (st.alarmSounding) stopAlarmSound(); }, maxMs);
        alarmTimers.push(endTid);
      }

      function flashLcd(ms) {
        const stg = q('dwStage'), lcd = q('dwLcd');
        if (!stg || !lcd) return;
        clearTimeout(flashTimer);
        if (!st.flashOn) return; /* v77 MAN-05: 플래시 알림 OFF면 LCD 점멸 없음 — D 버튼 EL 조명(lightEL)은 별개로 항상 작동 */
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
        /* 카시오 3229 매뉴얼: 알람 설정에 들어가면 알람이 자동으로 켜진다 */
        if (st.mode === 'ALM') st.almOn = true;
        renderAdjust(); manualRender();
      }
      /* v74 H04: 설정값을 실제 시계 상태에 반영하는 공통 커밋 — 수동 종료(A)와 자동 시연 마지막 단계가 같이 쓴다 */
      function commitSetting() {
        if (st.setting === null || !st.set) return;
        const mode = st.mode;
        if (mode === 'TIME') {
          const d = new Date(st.set.y, st.set.mo - 1, st.set.d, st.set.h, st.set.mi, st.set.s, 0);
          st.clockOffsetMs = d.getTime() - Date.now();
        } else if (mode === 'ALM') {
          st.almH = st.set.h; st.almM = st.set.mi; st.almMonth = st.set.mo; st.almDay = st.set.d;
        } else if (mode === 'TMR') {
          st.tmrH = st.set.h; st.tmrM = st.set.mi; st.tmrS = st.set.s;
          const total = st.tmrH * 3600 + st.tmrM * 60 + st.tmrS;
          /* v74 H02: 카시오 3229 매뉴얼 — 0:00'00 은 1초가 아니라 24시간 타이머 */
          const ms = total === 0 ? TMR_MAX_MS : total * 1000;
          st.tmrInitMs = ms; st.tmrLeftMs = ms; st.tmrZero = false;
        }
      }
      function exitSetting() {
        commitSetting();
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
          if (f === 's') { const add = v.s >= 30 ? 1 : 0; v.s = 0;
            if (add) {
              v.mi += 1;
              if (v.mi >= 60) {
                v.mi = 0; v.h += 1;
                if (v.h >= 24) { v.h = 0; rollSetDate(v); }   /* v74 H01: 자정 넘으면 날짜·요일·연도 이월 */
              }
            }
            return `00${add ? T('plusOneMin') : ''}`;
          }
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
        return st.mode;
      }
      function pickMode(mode) {
        if (!st.active || ['TIME', 'ALM', 'TMR', 'STW'].indexOf(mode) === -1) return;
        if (st.alarmSounding) stopAlarmSound({ forceTimerRestore: true });   /* v77 MAN-07 · v83 M82-01: 버튼으로 중단하면 즉시 복원 */
        if (st.mode === mode && st.setting === null) return;
        st.setting = null; st.set = null; st.mode = mode;
        clickFeedback();   /* v74 M01: 모드 버튼도 클릭음 1회만 */
        if (manualMode) { const nm = mode; manualLog(() => T('logMode')(T('mode' + nm))); }
        renderAdjust(); paint(); manualRender();
      }

      /* ── 버튼 4개 동작 ── */
      function press(key, opts) {
        if (!st.active) return;
        if (st.alarmSounding) stopAlarmSound({ forceTimerRestore: true });   /* v77 MAN-07: 경보 중 아무 버튼이나 누르면 중단 (v83 M82-01: 즉시 복원) */
        const silent = !!(opts && opts.silent);   /* v74 M02: pressLong 내부 호출은 효과음 중복 금지 */
        if (!silent) clickFeedback();
        flashHot(key);
        const inSet = st.setting !== null;
        const m = st.mode;
        if (key === 'A') {
          if (inSet) { const fm = m; exitSetting(); if (manualMode) manualLog(() => T('logSetEnd')(T('mode' + fm))); }
          else if (m === 'TIME') { enterSetting(); if (manualMode) { const fm = st.mode, fi = st.setting; manualLog(() => T('logSetting')(T('mode' + fm), L().fieldNames[fm][fi])); } }
          else if (m === 'ALM') { toast(T('hintAlmHold')); }
          else if (m === 'TMR') {
            /* v77 MAN-10: 공식 3229 매뉴얼 — 타이머 설정은 A 짧게 누르기 (정지 중 긴 누름은 초기값 리셋) */
            enterSetting(); if (manualMode) { const fm = st.mode, fi = st.setting; manualLog(() => T('logSetting')(T('mode' + fm), L().fieldNames[fm][fi])); }
          } else if (m === 'STW') {
            if (st.stwRunning) {
              if (!st.stwSplit) { st.stwSplitMs = stwActualElapsed(Date.now()); st.stwSplit = true; if (manualMode) { const sm = st.stwSplitMs; manualLog(() => T('logStwSplit')(fmtStwLog(sm))); } }
              else { st.stwSplit = false; if (manualMode) manualLog(() => T('logSplitOff')); }
            } else if (st.stwSplit) {
              /* v74 M09: 중간 기록(스플릿)을 보여 준 채 정지한 뒤 첫 A — 해제만 하고 최종 기록 표시 */
              st.stwSplit = false; st.stwSplitMs = 0;
              if (manualMode) manualLog(() => T('logSplitOff'));
            } else {
              st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; st.stwMax = false; toast(T('toastStwReset'));
              if (manualMode) manualLog(() => T('logStwReset'));
            }
          }
        } else if (key === 'B') {
          if (inSet) { const fi = st.setting, fm = m; const val = incrementField(); if (manualMode) manualLog(() => T('logInc')(L().fieldNames[fm][fi], val)); }
          else if (m === 'ALM') {
            const seq = [[true, true], [false, false], [true, false], [false, true]];
            let idx = seq.findIndex((s) => s[0] === st.almOn && s[1] === st.sigOn);
            if (idx < 0) idx = 0; else idx = (idx + 1) % seq.length;
            st.almOn = seq[idx][0]; st.sigOn = seq[idx][1];
            const tk = idx === 0 ? 'toastAlmBoth' : (idx === 1 ? 'toastAlmNone' : (idx === 2 ? 'toastAlmOnly' : 'toastSigOnly'));
            toast(T(tk));
            if (manualMode) manualLog(() => T('logAlm')(T(tk)));
          } else if (m === 'TMR') {
            if (st.tmrRunning) { st.tmrLeftMs = Math.max(0, st.tmrEndAt - Date.now()); st.tmrRunning = false; if (manualMode) { const tx = fmtTmrLog(st.tmrLeftMs); manualLog(() => T('logTmrStop')(tx)); } }
            else { if (st.tmrLeftMs <= 0) st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; st.tmrEndAt = Date.now() + st.tmrLeftMs; st.tmrRunning = true; if (manualMode) manualLog(() => T('logTmrRun')); }
          } else if (m === 'STW') {
            if (st.stwRunning) { st.stwAccMs = Math.min(STW_MAX_MS, stwActualElapsed(Date.now())); st.stwRunning = false; if (manualMode) { const tx = fmtStwLog(st.stwAccMs); manualLog(() => T('logStwStop')(tx)); } }
            else if (st.stwMax) { toast(T('toastStwMax')); }
            else { st.stwStartAt = Date.now(); st.stwRunning = true; st.stwSplit = false; if (manualMode) manualLog(() => T('logStwStart')); }
          }
        } else if (key === 'C') {
          if (inSet) { nextField(); if (manualMode) { const fm = m, fi = st.setting; manualLog(() => T('logPress')('C', false, L().fieldNames[fm][fi] + ' ' + T('setWord'))); } }
          else { nextMode(); if (manualMode) { const nm = st.mode; manualLog(() => T('logMode')(T('mode' + nm))); } }
        } else if (key === 'D') {
          if (inSet) {
            if (m === 'TIME') { st.is24 = !st.is24; toast(T('logD1224')(st.is24)); if (manualMode) { const v24 = st.is24; manualLog(() => T('logD1224')(v24)); } }
            /* v77 M06/MAN-06: 공식 3229 — ALM 설정 중 D는 12/24를 바꾸지 않는다(조명만). 12/24는 TIME 설정만 따르고 알람 표시 형식도 그것을 따른다 */
            else if (m === 'ALM') { lightEL(2000); if (manualMode) manualLog(() => T('logEl')); }
            else if (m === 'TMR') { st.tmrAuto = !st.tmrAuto; toast(st.tmrAuto ? T('toastAutoOn') : T('toastAutoOff')); if (manualMode) { const on = st.tmrAuto; manualLog(() => T('logAuto')(on)); } }
            else { lightEL(2000); if (manualMode) manualLog(() => T('logEl')); }
          } else { lightEL(2000); if (manualMode) manualLog(() => T('logEl')); }
        }
        renderAdjust(); paint(); manualRender();
      }
      function pressLong(key) {
        if (!st.active) return;
        if (st.alarmSounding) stopAlarmSound({ forceTimerRestore: true });   /* v77 MAN-07: 경보 중 아무 버튼이나 누르면 중단 (v83 M82-01: 즉시 복원) */
        clickFeedback();
        flashHot(key);
        const inSet = st.setting !== null;
        const m = st.mode;
        if (key === 'A') {
          if (inSet) { const fm = m; exitSetting(); if (manualMode) manualLog(() => T('logSetEnd')(T('mode' + fm))); }
          else if (m === 'ALM' || m === 'TIME') { enterSetting(); if (manualMode) { const fm = st.mode, fi = st.setting; manualLog(() => T('logSetting')(T('mode' + fm), L().fieldNames[fm][fi])); } }
          else if (m === 'TMR') {
            /* v77 MAN-10: 정지 중 A 길게(2초) = 처음 설정한 시간으로 리셋 (3229 매뉴얼 'press A until reset') */
            if (!st.tmrRunning) { st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; toast(T('toastTmrReset')); if (manualMode) manualLog(() => T('logTmrReset')); }
            else { toast(T('hintTmrHold')); }
          }
          else { press('A', { silent: true }); return; }
        } else if (key === 'B') {
          if (inSet) { press('B', { silent: true }); return; }
          if (m === 'TIME') { st.flashOn = !st.flashOn; toast(st.flashOn ? T('toastFlashOn') : T('toastFlashOff')); if (manualMode) { const on = st.flashOn; manualLog(() => T('logFlash')(on)); } }
          else if (m === 'ALM') { press('B', { silent: true }); return; }
          else if (m === 'TMR') { press('B', { silent: true }); return; }
          else if (m === 'STW') { press('B', { silent: true }); return; }
        } else if (key === 'C') { press('C', { silent: true }); return; }
        else if (key === 'D') { press('D', { silent: true }); return; }
        renderAdjust(); paint(); manualRender();
      }

      function resetNow() {
        if (!st.active) return;
        stopAlarmSound({ forceTimerRestore: true });   /* v83 M82-01: 리셋 경로는 즉시 복원 */
        st.mode = 'TIME'; st.setting = null; st.set = null; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.almH = 7; st.almM = 30; st.almMonth = 0; st.almDay = 0;
        st.tmrH = 0; st.tmrM = 1; st.tmrS = 0; st.tmrAuto = false; st.tmrInitMs = 60000; st.tmrLeftMs = 60000; st.tmrRunning = false; st.tmrEndAt = 0; st.tmrZero = false; st.tmrRestore = false; st.tmrEndSoundAt = 0; clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0;
        st.stwRunning = false; st.stwStartAt = 0; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; st.stwMax = false;
        st.is24 = false; st.alarmFiredKey = ''; st.sigFiredKey = ''; st.lastToneCheckMs = null;
        clearTimeout(elTimer); clearTimeout(flashTimer);
        { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
        /* v74 M08: 일시 조명(D)과 지속 야광(☾ EL) 모두 끄고 기본 화면으로 복귀 */
        setLumeVisual(false);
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
          /* v80 M78-04: 설정 중 B를 길게 누르면 0.6초 뒤부터 140ms 간격으로 계속 증가 — 공식 3229 'Holding down B changes the number at high speed' */
          const rep = k === 'B' ? () => { if (st.active && st.setting !== null) { press('B', { silent: true }); if (manualMode) manualRender(); } } : null;
          bindHotspot(el, () => fn(false), () => fn(true), null, rep);
        });
      }

      /* ── 조작 시트 정보 · 상태 표시 ── */
      function fieldNameNow() {
        if (st.setting === null) return '';
        const list = (L().fieldNames && L().fieldNames[st.mode]) || [];
        return list[st.setting] || '';
      }
      /* v110 #06: B 길게 버튼 안내를 현재 모드·설정 상태에 맞춘다
         · TIME = 알람 시 화면 깜빡이기(플래시 알림) · ALM = 알람·시보 ON/OFF 전환
         · TMR/STW = 시작·정지 · 설정 중 = 값 올리기(길게 누르면 빠른 증가) */
      function bLongSuffix() {
        if (st.setting !== null) return 'Set';
        if (st.mode === 'ALM') return 'Alm';
        if (st.mode === 'TMR') return 'Tmr';
        if (st.mode === 'STW') return 'Stw';
        return '';
      }
      function syncBLongLabels() {
        const suf = bLongSuffix();
        const dc = q('dwDcBLongTx');
        if (dc) { const k = 'dwBtnBLong' + suf; dc.dataset.i18n = k; dc.textContent = t(k); }
        const mb = q('dwManualBLong');
        if (mb) { const k = 'dwMBtnBLong' + suf; mb.dataset.i18n = k; mb.textContent = t(k); }
        const hb = q('dwHotB');
        if (hb) { const k = 'ariaHotDwB' + suf; hb.dataset.i18nAria = k; hb.setAttribute('aria-label', t(k)); hb.setAttribute('title', t('ariaHotDwB' + suf)); }
      }
      function renderAdjust() {
        if (!lcdBuilt) buildLcd();
        if (!els.digHM) cache();
        if (activeWatchId !== 'dw5600') return;
        const now = Date.now();
        const o = curTimeObj(now);
        if (els.digHM) els.digHM.textContent = `${pad2(o.h)}:${pad2(o.mi)}`;
        /* v74 L10: 영문 코드 상태 표기 대신 현재 상태를 쉬운 말로 — 예: 시각 설정 중 · 초 */
        const modeLbl = T('mode' + st.mode);
        if (els.modeBadge) els.modeBadge.textContent = L().modeBadge(modeLbl, st.setting, fieldNameNow());
        if (els.crownPill) els.crownPill.textContent = modeLbl + ' · ' + (st.setting !== null ? T('setWord') : T('basicWord'));
        const setV = q('dwAdjSet'); if (setV) setV.textContent = st.setting !== null ? fieldNameNow() : '—';
        const modeV = q('dwAdjMode'); if (modeV) modeV.textContent = modeLbl + (st.setting !== null ? ' · ' + T('setWord') : '');
        const almV = q('dwAdjAlarm'); if (almV) almV.textContent = `${T('modeALM')} ${st.almOn ? 'ON' : 'OFF'} · ${T('sigShort')} ${st.sigOn ? 'ON' : 'OFF'}`;
        const litV = q('dwAdjLight'); if (litV) litV.textContent = (st.lume || (q('dwStage') && q('dwStage').classList.contains('el-flash'))) ? 'ON' : 'OFF';
        const dcd = q('dwDcDesc'); if (dcd) dcd.textContent = `${modeLbl} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
        const md = q('dwModeDesc'); if (md) md.textContent = `${modeLbl} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
        document.querySelectorAll('#dwDcModeSeg button, #dwModeSeg button').forEach((b) => b.classList.toggle('active', b.dataset.dmode === st.mode));
        if (els.heroStatus) els.heroStatus.innerHTML = T('heroStatus');
        syncBLongLabels();
      }

      /* ── 소리/야광 전역 연동 ── */
      function setSound(v) { st.sound = !!v; if (!v) stopAlarmSound({ forceTimerRestore: true }); renderAdjust(); }   /* v83 M82-01: 소리 OFF 음소거는 즉시 복원 */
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
        clearTimeout(demoT); clearTimeout(demoDoneT);
        if (demoPaused || demoIdx < 0 || demoIdx >= demoSteps.length) return;
        const stp = demoSteps[demoIdx];
        const myGen = demoGen;
        demoT = setTimeout(() => {
          if (myGen !== demoGen) return;
          if (demoIdx + 1 < demoSteps.length) { demoIdx += 1; showStep(); schedule(); }
          else {
            demoStepPill.dataset.done = '1'; setDemoPillText(t('doneWord'));
            /* v74 H04: 시연이 끝나도 방금 설정한 값을 지우지 않는다 — 실제 시계 화면에 그대로 유지
               v77 M09: 복원 대기 타이머를 세대 토큰으로 관리 — 새 시연이 시작되면 이전 타이머는 무시 */
            demoDoneT = setTimeout(() => { if (myGen === demoGen && demoIdx === demoSteps.length - 1 && !demoPaused && st.active) setHot(null); }, 1200 * speedMul);
          }
        }, (stp.dur || 1600) * speedMul);
      }
      function applyStep(stp) {
        if (stp.mode && stp.mode !== st.mode) { st.setting = null; st.set = null; st.mode = stp.mode; }
        if (stp.hasOwnProperty('setting')) {
          if (stp.setting === null) {
            if (st.setting !== null && st.set) commitSetting();   /* v74 H04: 시연 마지막 단계 설정값 반영 */
            st.setting = null; st.set = null;
          }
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
        if (stp.stwRun === true) { st.stwMax = false; st.stwRunning = true; st.stwSplit = false; st.stwAccMs = 0; st.stwStartAt = Date.now() - (stp.stwFrom || 0); }
        if (stp.stwRun === false) { if (st.stwRunning) { st.stwAccMs = Math.min(STW_MAX_MS, stwActualElapsed(Date.now())); st.stwRunning = false; st.stwSplit = false; } }
        if (stp.stwSplit === true) { st.stwSplitMs = (typeof stp.stwFrom === 'number') ? stp.stwFrom : stwActualElapsed(Date.now()); st.stwSplit = true; }
        if (stp.stwSplit === false) st.stwSplit = false;
        if (stp.stwReset) { st.stwRunning = false; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; st.stwMax = false; }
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
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1;
        stopAlarmSound({ forceTimerRestore: true });   /* v83 M82-01: 새 시연은 즉시 정리·복원 */
        resetStateCore();   /* v74 M10: 새 시연은 깨끗한 초기 상태에서 독립 실행 */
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

      /* ── 직접 조작(GUIDE 수동 패널) ── */
      function renderManualLog() { const el = q('dwMLog'); if (el) el.innerHTML = mLogLines.map(x => '<div>' + x.build() + '</div>').join(''); }
      function manualLog(build) {
        mLogLines.unshift({ build: typeof build === 'function' ? build : () => String(build) });
        if (mLogLines.length > 30) mLogLines.pop();
        renderManualLog();
      }
      function manualRender() {
        const sl = q('dwMStateLine');
        if (sl) sl.textContent = L().mState(T('mode' + st.mode), st.setting, fieldNameNow(), st.almOn, st.sigOn, st.flashOn, st.is24);
        document.querySelectorAll('#dwModeSeg button').forEach((b) => b.classList.toggle('active', b.dataset.dmode === st.mode));
        const md = q('dwModeDesc'); if (md) md.textContent = `${T('mode' + st.mode)} · ${st.setting !== null ? fieldNameNow() + ' ' + T('setWord') : T('basicWord')}`;
        syncBLongLabels();
      }
      function manualEnter() {
        manualMode = true; mLogLines = [];
        const el = q('dwMLog'); if (el) el.innerHTML = '';
        clearTimeout(demoT); clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        resetStateCore();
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

      /* v74 M10: 시연·수동 진입 전에 이전 설정/임시 상태를 깨끗한 기본값으로 리셋 */
      function resetStateCore() {
        stopAlarmSound({ forceTimerRestore: true });   /* v83 M82-01: 리셋 경로는 즉시 복원 */
        clearTimeout(demoDoneT); demoGen += 1;
        clearTimeout(elTimer); clearTimeout(flashTimer); clearTimeout(hotTimer);
        st.mode = 'TIME'; st.setting = null; st.set = null; st.is24 = false; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.almH = 7; st.almM = 30; st.almMonth = 0; st.almDay = 0;
        st.tmrH = 0; st.tmrM = 1; st.tmrS = 0; st.tmrAuto = false; st.tmrInitMs = 60000; st.tmrLeftMs = 60000; st.tmrRunning = false; st.tmrEndAt = 0; st.tmrZero = false; st.tmrRestore = false; st.tmrEndSoundAt = 0; clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0;
        st.stwRunning = false; st.stwStartAt = 0; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; st.stwMax = false;
        st.alarmFiredKey = ''; st.sigFiredKey = ''; st.lastToneCheckMs = null;
        { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
        setLumeVisual(false);
        setHot(null);
      }
      function resetLive() {
        clearTimeout(demoT); clearTimeout(demoDoneT); demoGen += 1; clearTimeout(elTimer); clearTimeout(flashTimer); clearTimeout(hotTimer);
        demoId = null; demoSteps = []; demoIdx = -1; demoPaused = false;
        mLogLines = [];
        setPlayIcon(false);
        stopAlarmSound({ forceTimerRestore: true });   /* v83 M82-01: 리셋 경로는 즉시 복원 */
        st.mode = 'TIME'; st.setting = null; st.set = null; st.is24 = false; st.clockOffsetMs = 0;
        st.flashOn = false; st.almOn = false; st.sigOn = false;
        st.almH = 7; st.almM = 30; st.almMonth = 0; st.almDay = 0;
        st.tmrH = 0; st.tmrM = 1; st.tmrS = 0; st.tmrAuto = false; st.tmrInitMs = 60000; st.tmrLeftMs = 60000; st.tmrRunning = false; st.tmrEndAt = 0; st.tmrZero = false; st.tmrRestore = false; st.tmrEndSoundAt = 0; clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0;
        st.stwRunning = false; st.stwStartAt = 0; st.stwAccMs = 0; st.stwSplit = false; st.stwSplitMs = 0; st.stwMax = false;
        st.alarmFiredKey = ''; st.sigFiredKey = ''; st.lastToneCheckMs = null;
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
        st.tmrRunning = false; st.tmrLeftMs = st.tmrInitMs; st.tmrZero = false; st.tmrRestore = false; st.tmrEndSoundAt = 0; clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0;
        st.stwRunning = false; st.stwAccMs = 0; st.stwSplit = false;
        initHotspotBind();
        startLoop();
        resetLive();
      }
      function deactivate() {
        st.active = false; stopLoop(); stopDemo();
        stopAlarmSound({ forceTimerRestore: true });   /* v83 M82-01: deactivate 경로는 즉시 복원 */
        clearTimeout(tmrRestoreTimer); tmrRestoreTimer = 0; st.tmrEndSoundAt = 0;
        clearTimeout(hotTimer); clearTimeout(elTimer); clearTimeout(flashTimer);
        setHot(null);
        { const stg = q('dwStage'); if (stg) stg.classList.remove('el-flash'); }
        { const lcd = q('dwLcd'); if (lcd) lcd.classList.remove('lcd-flash'); }
      }
      function onSecond() { if (!st.active) return; paint(); renderAdjust(); }
      function pause() { if (!st.active) return; stopLoop(); clearTimeout(demoT); clearTimeout(demoDoneT); clearTimeout(hotTimer); }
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
