// Watch Box v77 — core.js: 공통 엔진(언어·사운드·토스트·모달·자동 복원·줌/팬·ADJUST 규칙·시트·PTR·SW·공통 유틸)

    /* ══ Step 1.5 i18n: 한국어 / English / 日本語 ══ */
    const I18N = {
      ko: {
        soonAlarm:'알림은 준비 중입니다', soonSearch:'검색은 준비 중입니다', soonStats:'통계는 준비 중입니다', soonSettings:'설정은 준비 중입니다',
        infoToast:'Watch Box #07 · 매트 카본 & 건메탈 티타늄',
        lume:'야광', lumeOn:'야광 켜짐', adjust:'조작', guide:'가이드', colActive:'착용 중', colMine:'브랜드',
        dcShortLong:'짧게·길게', dcCrownPull:'용두 뽑기', adjHome:'홈 타임', adjLocal:'로컬 (6시 다이얼)', adjAlarm:'알람 · DST', adjBattery:'배터리',
        dcTitle:'직접 조작', f950Reset:'현재 시각 복귀', f950ResetToast:'기기 현재 시각·기본 설정으로 복귀했습니다', adjNote:'A·B는 짧게 누르면 짧게, 길게 누르면 길게 동작합니다. 용두는 위 0~2단 버튼으로 단수를 고르고, 용두 반시계·시계 버튼으로 돌립니다. 시계 위 B·용두·A를 직접 눌러도 되고, 시계 위 용두를 길게 누르면 시계 방향으로 회전합니다.',
        spSlow:'느림', spNormal:'보통', spFast:'빠름', modeAuto:'자동 시연', modeManual:'직접 조작', msHint:'A·B 짧게 / 길게',
        catSat:'위성·시간', catSet:'시계·설정', catMeasure:'계측·알림', catStatus:'상태·점검',
        tabDemo:'기능 시연', tabCare:'관리 가이드', navHome:'브랜드', navSearch:'검색', navCollection:'쇼케이스', navStats:'보관함', navSettings:'설정',
        crown0:'용두 0단 · 기본', crown1:'용두 1단 · 모드 선택', crown2:'용두 2단 · 도시',
        liveTitle:'실시간 시계 작동 중', livePill:'실시간', liveCaption:'아래 카테고리에서 기능을 고르거나 시계 오른쪽 A·용두·B를 직접 눌러 보세요.',
        capIdle:'위 기능 카드를 누르면 단계별 조작 설명이 이곳에 표시됩니다.',
        cityEmpty:'검색 결과가 없습니다', homeWord:'홈',
        proPrevEyebrow:'PRO 컬렉션 미리보기', proPrevTitle:'미리보기', proPrevText:'5초 뒤 Pro 잠금 안내가 표시됩니다.', cancel:'취소',
        proLockTitle:'Pro 전용', proLockEyebrow:'PRO 전용 컬렉션', proLockText:'Pro로 업그레이드하면 열리는 컬렉션입니다. 무료 컬렉션은 F950과 세이코 SPB143입니다.', close:'닫기',
        toastF950:'지금 착용 중인 F950입니다', toastSeiko:'지금 착용 중인 세이코 SPB143입니다', alarmMonTitle:'알람 모니터', alarmMonCap:'알람음이 울립니다 — 실제 벨소리 미리 듣기.', stepsWord:'단계',
       
        ariaLang:'언어 선택', ariaAlarm:'알림', ariaBack:'뒤로 가기', ariaInfo:'정보',
        ariaHotB:'B 버튼 (2시): 짧게=배터리, 길게=GPS 수신', ariaHotCrown:'용두 (3시): 탭=단수 변경', ariaHotA:'A 버튼 (4시): 짧게=수신 결과, 길게=초고속 수신',
        ariaHotBezel:'베젤 (2시 방향): 짧게=경과시간 측정, 길게=12시 핍 정렬', ariaHotCrownSpb:'용두 (3시): 짧게=1단 날짜 조정, 길게=2단 시각 조정',
        ariaLume:'야광', ariaZoom:'시계 배율', zoom1Title:'기본 크기 (1배)', zoom125Title:'1.25배 (다시 누르면 1x)', zoom15Title:'1.5배 (다시 누르면 1x)',
        ariaSheetAdjust:'조작 시트', ariaSheetGuide:'가이드 시트', handleTitle:'위아래로 끌어 높이 조절',
        ariaPlay:'재생', ariaPause:'일시정지', ariaPrev:'이전', ariaNext:'다음', ariaReset:'실시간으로 복귀', ariaSpeed:'시연 속도',
        demoWord:'시연', doneWord:'완료', localWord:'로컬', homeDefault:'서울/도쿄', secUnit:'초', statSync:'GPS 동기화', statPowerSave:'파워 세이브',
        citySearchPh:'도시 코드·이름·UTC로 검색 (TYO, 뉴욕, +9)',
        careWarnTitle:'온천·사우나 입욕 시 착용 금지', careWarnBody:'10기압 방수지만 유황 성분과 뜨거운 김은 방수 패킹을 상하게 합니다. 입욕 전엔 꼭 풀어 두세요.',
        careColTitle:'보관함', wcNote:'시계를 바꾸면 헤더·시연이 그 시계 기준으로 바뀝니다.', watchRolex:'Rolex (예정)', watchAdd:'+ 시계 추가',
        wcNoteAdd:'시계 추가 슬롯입니다. 새 시계를 등록하면 이 자리에 들어갑니다.', wcNoteEmpty:'이 슬롯은 아직 비어 있습니다. 시계를 추가할 때 여기에 붙입니다(데이터 구조만 준비됨).', wcNoteF950:'지금은 F950 한 개가 등록되어 있습니다. 추가 슬롯은 다음 시계를 위해 비워 두었습니다.',
        careLocalTitle:'6시 로컬 타임 도시', careLocalHint:'시연에도 반영됨',
        careCityTitle:'39도시 베젤 코드', careCityHint:'초침 위치 = 초', careCityMeta:'매뉴얼 p.36~39의 39개 시간대 표 기준입니다. 코드가 없는 시간대는 대표 도시명으로 표시했습니다.',
        careChkTitle:'관리 체크리스트', careChkHint:'자동 저장', exTag:'예시', demoPill:'시연', swUpdateReady:'새 버전 준비됨 — 돌아가면 적용돼요', swUpdateNow:'지금 적용',
        chk1T:'이달의 햇빛 일광욕 완충 (월 2회)', chk1D:'창가 직사광선 5~6시간', chk2T:'GPS 위성 시간·위치 정합', chk2D:'GPS 위성 수신으로 현지 시간·위치 자동 정합', chk3T:'티타늄 밴드 미온수 세척', chk3D:'땀/먼지 헹구고 마른 천 건조',
        careLastDone:'최근 완료', careNextDue:'다음 권장', careOverdue:'(지났어요)', careCycleWord:'주기', careDayUnit:'일', careYearUnit:'년', careNoRecord:'기록 없음 (체크하면 오늘 날짜가 찍힙니다)',
        specTitle:'CC4000-59E (Cal. F950) 스펙', specMoveL:'무브먼트', specMoveV:'Cal. F950 (비수신 시 월 ±5초)', specRunL:'구동 시간', specRunV:'완충 1.5년 (절전 모드 5년)', specMatL:'소재 / 유리', specMatV:'수퍼 티타늄 / 사파이어', specCaseL:'케이스', specCaseV:'44.0mm · 두께 15.1mm', specWRL:'방수 / 무게', specWRV:'10기압 (100m) / 약 109g', specWRLGlass:'방수 · 유리', specWRLMag:'방수 · 항자성', spbSpecWRL:'방수 / 야광', adjPersistNote:'창을 닫거나 새로고침하면 연습값은 초기화되고, 관리 체크·소리 설정 등만 저장됩니다.', carePersistNote:'연습값(날짜·시각·용두·잔량)은 창을 닫거나 새로고침하면 초기화되고, 관리 체크·소리 설정 등만 저장됩니다.', dateWarnContinue:'계속 변경', dateWarnCancel:'중단', dateWarnCancelled:'변경을 중단했습니다.', dateDangerTitle:'날짜 변경 금지 시간대',
        localPills:['뉴욕 UTC-5','런던 UTC+0','파리 UTC+1','방콕 UTC+7','로스앤젤레스 UTC-8','하와이 UTC-10'],
        mCrownLabel:'용두', mCrownRot:'용두 회전 · 모드', crownSeg0:'0단', crownSeg1:'1단', crownSeg2:'2단', crownSeg3:'3단', mRotateCCW:'용두 반시계 회전', mRotateCW:'용두 시계 회전',
        mAShort:'A 짧게', mBShort:'B 짧게', mALong:'A 길게', mBLong:'B 길게', mAB:'A + B 동시 (홈·로컬 교체)', mCurLabel:'현재', mLogTitle:'조작 기록', mLogEmpty:'아직 조작이 없습니다. 용두를 뽑고 A·B를 눌러 보세요.', spbAdjBezel:'회전 베젤', spbAdjDate:'날짜', spbAdjCrown:'용두', spbAdjWater:'방수', spbAdjWaterV:'200m 다이버', spbBezelTurn:'베젤 1클릭', spbCrownPull:'용두 뽑기', spbCrownCCW:'용두 반시계', spbCrownCW:'용두 시계', spbReset:'현재 시각 복귀', spbCrownCCWShort:'용두 반시계', spbCrownCWShort:'용두 시계', spbResetShort:'현재 시각 복귀', spbSoundOn:'소리 켜짐', spbSoundOff:'소리 꺼짐', setSound:'소리', crownSegAria:'용두 단수', dstBadge:'서머타임 +1h', spbAdjNote:'베젤은 반시계 방향으로만 도는 단방향 120클릭입니다(1클릭 = 3°, 1분 = 2클릭). 12시 야광 핍(마크)을 분침에 맞추면 분침이 가리키는 베젤 눈금이 경과 시간입니다. 용두는 위 0~2단 버튼으로 단수를 고르고(0단을 다시 누르면 잠금 ↔ 나사 풀림), 1·2단에서 회전 버튼으로 날짜·시각을 조정합니다. 0단 수동 감기·잠금은 시계 방향, 날짜 조정은 반시계이며, 날짜는 밤 9시~새벽 1시(21:00~01:00)에 바꾸지 마세요.', spbCatBezel:'베젤·측정', spbCatTime:'용두·날짜·시각', spbCatLume:'야광', spbCatSpec:'스펙·관리', ariaHotMoonA:'A 푸셔 (2시): 크로노그래프 시작·정지', ariaHotMoonB:'B 푸셔 (4시): 크로노그래프 리셋 (정지 상태에서만)', ariaHotMoonCrown:'용두 (3시): 0단 수동 와인딩 · 1단 시각 설정', moonCatChrono:'크로노그래프', moonCatSet:'용두·설정', moonCatLume:'야광', moonCatSpec:'스펙·관리', moonAdjChrono:'크로노그래프', moonAdjPower:'파워리저브', moonAdjCrownL:'용두', moonAdjCrown:'0단(위치1) · 수동 와인딩', moonAdjWaterV:'5 bar (50m) · 헤잘라이트', moonAdjWRL:'방수 / 유리', moonDCA:'시작/정지', moonDCB:'리셋', moonDCCrown:'용두 0/1단(위치1/2)', moonAdjNote:'A(2시) 푸셔는 누를 때마다 크로노그래프를 시작·정지합니다. B(4시) 푸셔는 정지 상태에서만 0으로 리셋됩니다(작동 중에는 누르지 마세요). 용두는 0단(위치1)에서 시계 방향으로 수동 와인딩, 1단(위치2)에서 시각 조정이며 1단에서는 스몰 세컨즈가 멈춥니다.', moonWarnTitle:'푸셔·용두는 물속에서 조작 금지 (5 bar · 50m)', moonWarnBody:'방수 5 bar(50m)는 용두가 0단에 완전히 눌린 상태에서만 보장됩니다. 용두와 크로노그래프 푸셔는 물속에서 절대 조작하지 마세요. 바닷물에 닿은 뒤에는 민물로 헹구고, 금속 브레이슬릿은 비눗물과 부드러운 칫솔로 닦은 뒤 마른 천으로 닦으세요. 온천·사우나의 뜨거운 김, 유황, 화학용품은 피하고, 1년에 한 번 오메가 공식 서비스센터에서 방수 점검을 받으세요.', moonChk1T:'방수 점검 (연 1회 공식 서비스센터)', moonChk1D:'용두가 0단에 눌려 있는지 확인 · 개스킷 노후·충격 점검', moonChk2T:'바닷물 헹굼 (민물)', moonChk2D:'바닷물·수영 후 민물로 헹구고 마른 천으로 닦기', moonChk3T:'브레이슬릿 세척 (비눗물 · 칫솔)', moonChk3D:'비눗물과 부드러운 칫솔로 케이스·브레이슬릿을 닦고 마른 천으로 건조', moonChk4T:'정기 서비스 (오버홀 5~8년)', moonChk4D:'공식 서비스센터에서 정기 점검 — 사용 환경에 따라 5~8년마다', moonSpecTitle:'Speedmaster Moonwatch Professional (3861) 스펙', moonSpecMoveV:'Cal. 3861 수동 와인딩 · 코-액시얼 마스터 크로노미터', moonSpecPRL:'파워리저브', moonSpecPRV:'최대 50시간', moonSpecAccV:'METAS 마스터 크로노미터 0/+5초/일 · 항자성 15,000가우스', moonSpecMatV:'스틸 42mm · 두께 13.54mm · 헤잘라이트 크리스털 · 134g', moonSpecWRV:'5 bar (50m) · 크로노그래프 · 스몰 세컨즈 · 타키미터', moonSpecBraceL:'브레이슬릿', moonSpecBraceV:'스틸 5열 아치형 링크 · 편안한 조절식 폴딩 클래스프 · 러그 20mm', smpCatBezel:'베젤·측정', smpCatTime:'용두·시각', smpCatLume:'야광·스펙·관리', msHintSmp:'베젤 · 용두', ariaHotSmpBezel:'베젤 (2시 방향): 짧게=경과시간 측정, 길게=12시 핍 정렬', ariaHotSmpCrown:'용두 (3시): 짧게=시각 조정, 길게=반시계 회전', smpAdjBezel:'회전 베젤', smpAdjDate:'날짜', smpAdjCrown:'용두', smpAdjWater:'방수', smpAdjWaterV:'300m (1000ft) 다이버', smpBezelTurn:'베젤 1클릭', smpCrownCCW:'용두 반시계', smpCrownCW:'용두 시계', smpReset:'현재 시각 복귀', smpCrownCCWShort:'용두 반시계', smpCrownCWShort:'용두 시계', smpResetShort:'현재 시각 복귀', smpAdjNote:'베젤은 반시계 방향으로만 60클릭 회전합니다(1클릭 = 6°, 1분 = 1클릭). 12시 삼각형 안의 야광 핍을 분침에 맞추면 그 뒤로 분침이 지난 만큼이 경과 시간입니다. 용두는 스크류다운 방식으로 0단(잠금/수동 감기) · 1단(날짜) · 2단(시각) 세 단수입니다 — 0단을 다시 누르면 잠금 ↔ 나사 풀림이 바뀌고, 0단에서 시계 방향으로 돌리면 수동 태엽 감기, 1단에서 반시계로 날짜, 2단에서 회전 버튼으로 시각(초침 정지)을 조정합니다. 10시 방향의 원뿔형 헬륨 배출 밸브는 수동식(스크루인)이라 일반 잠수·수영 시에는 항상 잠가 두고, 포화잠수 감압(감압실) 과정에서만 풉니다.', smpWarnTitle:'용두를 0단까지 꼭 잠그세요', smpWarnBody:'300m(1000ft) 다이버 방수는 스크류다운 용두가 0단으로 잠겼을 때만 유지됩니다. 용두 잠금은 반시계로 풀고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 천천히 잠급니다(힘으로 밀지 마세요). 젖은 상태·물속에서는 용두를 조작하지 마세요. 바닷물·수영 후에는 민물로 헹구고 극세사 천으로 닦으며, 10시 방향의 원뿔형 헬륨 배출 밸브는 수동식(스크루인)이라 일반 잠수·수영 시에는 항상 잠가 두고, 포화잠수 감압(감압실) 과정에서만 풉니다(풀면 빨간 표시가 보이며, 풀린 상태에서도 5 bar(50m) 방수는 유지되지만 잠근 채 입수하기를 권합니다). 온천·사우나의 뜨거운 김과 화학용품, 강한 자기장은 피하세요. 오메가 공식 안내서 기준: 사용 후 반드시 용두를 잠그고, 정기 점검은 오메가 공식 서비스센터에서 받습니다.', smpChk1T:'용두 잠금 확인 (스크류다운)', smpChk1D:'세척·입수 전에 용두가 0단으로 잠겨 있는지 확인', smpChk2T:'민물 헹굼 (바닷물·수영 후)', smpChk2D:'민물로 헹궈 베젤의 소금·모래를 씻어내고 극세사 천으로 닦기', smpChk3T:'수동 헬륨 배출 밸브 확인 (10시)', smpChk3D:'원뿔형 수동식(스크루인) — 일반 잠수·수영 시 잠금 유지, 포화잠수 감압 과정에서만 풀기. 다이빙 후 베젤·케이스를 민물로 헹궈 염분 제거', smpChk4T:'정기 점검 (오메가 공식 서비스센터)', smpChk4D:'오메가 공식 서비스센터에서 방수·무브먼트 점검 받기', smpSpecTitle:'Seamaster Diver 300M (210.30.42.20.01.001 · Cal. 8800) 스펙', smpSpecMoveV:'오메가 칼리버 8800 오토매틱 · 코-액시얼 · 마스터 크로노미터(METAS) · 약 55시간', smpSpecAccL:'정확도', smpSpecAccV:'마스터 크로노미터 인증 (METAS 0/+5초/일) · 15,000가우스 항자성', smpSpecMatV:'스테인리스 스틸 42mm · 두께 13.56mm · 돔형 사파이어 크리스털 · 블랙 세라믹 다이얼/베젤', smpSpecWRL:'방수 / 야광', smpSpecWRV:'300m (1000ft) · 2색 Super-LumiNova(시침·인덱스·초침 블루 / 분침·베젤 핍 그린)', smpSpecVibL:'진동수 · 보석', smpSpecVibV:'25,200회/시 (3.5 Hz) · 35석 · 실리콘 밸런스 스프링', smpSpecEtcL:'기타', smpSpecEtcV:'스크류인 용두 · 단방향 60클릭 세라믹 베젤(화이트 에나멜 눈금) · 10시 수동(원뿔형) 헬륨 배출 밸브 · 6시 날짜창 · 스틸 브레이슬릿 · 러그 20mm · 194g', moonMctlCrown:'용두', moonBtn0:'0단', moonBtn1:'1단', moonCrownRot:'용두 회전', moonMA:'A · 시작/정지', moonMB:'B · 리셋', msHintMoon:'A·B 푸셔 · 용두', moonSpecWRL:'방수 · 기능', tabCareShort:'내 시계 관리', spbWarnTitle:'용두를 0단까지 꼭 잠그세요', spbWarnBody:'200m 다이버 방수는 용두가 잠겨 있을 때만 유지됩니다. 용두 잠금은 반시계로 풀고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 천천히 잠급니다(힘으로 밀지 마세요). 젖은 상태·물속에서는 용두를 조작하지 마세요. 온천·사우나의 유황과 뜨거운 김, 비누는 패킹을 상하게 하니 입욕 전에는 꼭 벗으세요. 바닷물·수영 후에는 그릇에 받은 민물에 담갔다가 베젤 홈의 소금·모래를 털고 마른 천으로 닦으세요(흐르는 수돗물을 세게 대지 말 것). 스마트폰·스피커 등 자석 제품과는 5cm 이상 거리를 두세요.', spbChk1T:'베젤 회전 세척 (민물 헹굼)', spbChk1D:'소금·모래·먼지 제거 후 베젤을 돌려 물기 제거', spbChk2T:'패킹·방수 점검 (용두 잠금 확인)', spbChk2D:'용두 나사·개스킷 상태 확인, 필요 시 오버홀', spbChk3T:'브레이슬릿 미온수 세척', spbChk3D:'땀·소금기 헹구고 마른 천으로 건조', spbChk4T:'오버홀 점검 (2~3년 주기)', spbChk4D:'분해 청소·급유·조정, 개스킷과 방수 성능 확인', spbSpecTitle:'SPB143 (6R35) 스펙', spbSpecMoveV:'Cal. 6R35 오토매틱(수동 감기 겸용) · 약 70시간', spbSpecAccL:'정확도', spbSpecAccV:'일오차 +25 ~ −15초 (5~35°C, 착용 시)', spbSpecMatV:'스테인리스 40.5×13.2mm / 커브드 사파이어(내면 무반사)', spbSpecWRV:'200m 다이버(공기 잠수용) / LumiBrite 인덱스·바늘·베젤', spbSpecVibL:'진동수 · 보석', spbSpecVibV:'21,600회/시 (6진동/초) · 24석', spbSpecEtcL:'기타', spbSpecEtcV:'스크류다운 용두 · 스크류 케이스백 · 180g · 러그 20mm', subAdjWaterV:'300m · 트리플록', subAdjNote:'베젤은 반시계 방향으로만 도는 단방향 60분 눈금입니다(1클릭 = 3°). 12시 삼각형의 야광 캡슐을 분침에 맞추면 분침이 지나간 만큼이 경과 시간입니다. 용두는 위 0~3단 버튼으로 단수를 고르고, 1·2·3단에서 회전 버튼으로 조작합니다.', subCatBezel:'베젤·측정', subCatTime:'용두·날짜·시각', subCatLume:'야광', subCatSpec:'용두·관리', subWarnTitle:'용두를 0단까지 꼭 잠그세요', subWarnBody:'300m(1,000ft) 방수는 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 풀지 마세요. 바닷물에 닿은 뒤에는 반드시 민물로 헹궈 소금·모래를 씻어내고, 청소 전에는 용두가 잠겨 있는지 먼저 확인합니다.', subChk1T:'용두 잠금 확인 (트리플록)', subChk1D:'세척·입수 전에 용두가 0단으로 잠겨 있는지 확인', subChk2T:'바닷물 헹굼 (민물)', subChk2D:'바닷물에 닿은 뒤 민물로 헹궈 소금·모래 제거', subChk3T:'비눗물·부드러운 브러시 세척', subChk3D:'케이스·브레이슬릿을 비눗물과 부드러운 솔로 가끔 청소, 극세사 천으로 닦기', subChk4T:'자가 점검 (권장 6개월)', subChk4D:'방수·용두 잠금·브레이슬릿 세척 상태 스스로 확인 (권장 6개월)', subChk5T:'제조사 정기 오버홀 (약 10년)', subChk5D:'롤렉스 FAQ 안내: 모델·사용량에 따라 약 10년 — 공식 리테일러·서비스센터 점검', subSpecTitle:'Submariner Date (126610LN) 스펙', subSpecMoveV:'Cal. 3235 오토매틱 (양방향 퍼페추얼 로터) · 약 70시간', subSpecAccV:'슈퍼레이티브 크로노미터 −2/+2초/일 (케이싱 후)', subSpecMatV:'오이스터스틸 41mm / 사파이어 + 사이클롭스 렌즈', subSpecWRL:'방수 / 야광', subSpecWRV:'300m(1,000ft) / 크로마라이트 (푸른빛)', subSpecBezelL:'베젤 · 용두', subSpecBezelV:'세라크롬 60분 단방향 베젤(백금 코팅 눈금) · 트리플록 스크류다운 용두', subSpecBraceL:'브레이슬릿', subSpecBraceV:'오이스터 3피스 솔리드 링크 · 오이스터록 안전 클래스프 + 글라이드록(약 2mm 단위, 최대 약 20mm)', ariaHotCrownSub:'용두 (3시): 짧게=2단 날짜 조정, 길게=3단 시각 조정', toastSeikoActive:'지금 착용 중인 세이코 SPB143입니다', setEyebrow:'WATCH BOX', setTitle:'화면 설정', setIconSize:'버튼·글씨 크기', sizeSm:'작게', sizeMd:'보통', sizeLg:'크게', setLang:'언어',
        roCatCrown:'용두·날짜·시각', roCatSet:'날짜·시각', roCatLume:'야광', roCatSpec:'스펙·관리', msHintRoyal:'용두 0·1·2·3단', ariaHotCrownRoyal:'용두 (3시): 짧게=다음 단, 길게=3단 시각 조정', roAdjPowerL:'파워리저브', roAdjWaterV:'5 bar (50m) · 사파이어', roDCCrown:'용두 0/1/2/3단', roAdjNote:'공식 안내서 순서: 용두 나사를 풀어 1단에서 시계 방향으로 30번 감습니다 → 3단까지 뽑아 초침을 멈추고, 시계 방향으로 날짜가 바뀌는 순간(자정)을 찾아 시각을 맞춥니다 → 2단으로 밀어 넣고 시계 방향으로 날짜를 맞춥니다(밤 6시~새벽 1시, 18:00~01:00에는 날짜를 바꾸지 마세요) → 0단으로 누르며 시계 방향으로 잠급니다.', roMctlCrown:'용두', roBtn0:'0단', roBtn1:'1단', roBtn2:'2단', roBtn3:'3단', roCrownRot:'용두 회전', roWarnTitle:'나사 잠금식 크라운을 0단까지 꼭 잠그세요 (50m)', roWarnBody:'50m 방수는 나사 잠금식 용두가 0단으로 완전히 잠겼을 때만 보장됩니다. 젖은 상태나 물속에서는 용두를 풀거나 조작하지 마세요. 땀·바닷물·먼지는 민물에 적신 부드러운 천이나 솔로 씻고 마른 천으로 닦으며, 온천·사우나의 뜨거운 김·유황·화학용품은 피합니다. 자성(스마트폰·스피커 등)과 강한 충격도 피하고, 정기 점검은 오드마피게 공식 서비스센터에서 받으세요.', roChk1T:'나사 잠금식 용두 0단 잠금 확인 (50m)', roChk1D:'입수·세척 전에 용두를 케이스 쪽으로 누르며 시계 방향으로 끝까지 잠갔는지 확인', roChk2T:'사용 후 헹굼 · 세척 (민물)', roChk2D:'땀·먼지·바닷물을 민물에 적신 부드러운 천으로 닦고, 브레이슬릿은 부드러운 솔로 세척 후 마른 천으로 건조', roChk3T:'방수 점검 (연 1회 · 공식 서비스센터)', roChk3D:'개스킷·용두 나사·케이스백 상태 점검 — 오드마피게 공식 서비스센터', roChk4T:'오버홀 · 정기 서비스 (5~7년 주기)', roChk4D:'무브먼트 분해 청소·급유·조정, 케이스 연마·방수 성능 확인 — 사용 환경에 따라 주기 단축', roSpecWRL:'방수 / 유리', roSpecTitle:'Royal Oak Selfwinding 41mm (15510ST · Cal. 4302) 스펙', roSpecMoveV:'Cal. 4302 오토매틱(셀프와인딩) · 시·분·센터 세컨즈·날짜', roSpecPRL:'파워리저브', roSpecPRV:'최대 70시간', roSpecVibL:'진동수 · 보석', roSpecVibV:'28,800회/시 (4 Hz) · 32석 · 부품수 257', roSpecDiaL:'무브먼트 크기', roSpecDiaV:'지름 32mm · 두께 4.9mm', roSpecMatL:'케이스', roSpecMatV:'스테인리스 스틸 41mm · 두께 10.5mm · 반사 방지 사파이어 크리스털 & 케이스백 · 나사 잠금식 크라운', roSpecWRV:'50m (5 bar) / 사파이어 크리스털(앞·뒤, 반사 방지 코팅)', roSpecDialL:'다이얼', roSpecDialV:'“그랑드 타피스리(Grande Tapisserie)” 블루 뉘, 뉘아주 50 · 화이트 골드 아워 마커 & 로열 오크 핸드(발광 코팅)', roSpecBraceL:'브레이슬릿', roSpecBraceV:'스테인리스 스틸 로열 오크 브레이슬릿 · AP 접이식 클래스프 · 보증 2년',
        carCatChrono:'크로노그래프', carCatCrown:'용두·날짜·시각', carCatLume:'야광', carCatSpec:'스펙·관리', msHintCar:'A·B 푸셔 · 용두', ariaHotCarA:'A 푸셔 (2시): 크로노그래프 시작·정지', ariaHotCarB:'B 푸셔 (4시): 크로노그래프 리셋', ariaHotCarCrown:'용두 (3시): 0단 와인딩 · 1단 날짜 · 2단 시각', carAdjWaterV:'10 bar (100m) · 사파이어', carDCA:'시작/정지', carDCB:'리셋', carDCCrown:'용두 0/1/2단', navCatChrono:'크로노·베젤', navCatCrown:'용두·날짜·시각', navCatLume:'야광·스펙·관리', msHintNav:'A·B 푸셔 · 용두 · 베젤', ariaHotNavA:'A 푸셔 (2시): 크로노그래프 시작·정지', ariaHotNavB:'B 푸셔 (4시): 크로노그래프 리셋', ariaHotNavCrown:'용두 (3시): 0단 와인딩 · 1단 날짜 · 2단 시각', navAdjWaterV:'3 bar (30m) · 돔형 사파이어 · 43mm', navDCA:'시작/정지', navDCB:'리셋', navBezelL:'베젤', navBezelCCWShort:'베젤 ◀ (반시계)', navBezelCWShort:'베젤 ▶ (시계)', navAdjNote:'브라이틀링 공식 안내서(Cal. B01 · Navitimer B01 46/43/41) 순서: 0단에서 용두를 시계 방향으로 약 40회 감습니다(수동 와인딩) → 1단으로 뽑아 시계 방향으로 돌려 날짜를 맞춥니다 → 2단으로 뽑아 앞으로 돌려 자정에 날짜가 넘어가는 것을 기준으로 시각을 맞춥니다 → 용두를 0단까지 꼭 눌러 넣습니다. A(2시) 푸셔는 시작·정지, B(4시) 푸셔는 정지 상태에서만 리셋입니다. 검정 슬라이드 룰 베젤은 양방향으로 돌아갑니다(◀ ▶ 버튼 또는 베젤 직접 끌기).', navMctlCrown:'용두', navBtn0:'0단', navBtn1:'1단', navBtn2:'2단', navCrownRot:'용두 회전', navMA:'A · 시작/정지', navMB:'B · 리셋', navWarnTitle:'3 bar(30m) 생활 방수 · 물기 있을 때 조작 금지', navWarnBody:'브라이틀링 공식 안내서 기준 3 bar(30m) 방수는 수영에 적합하지 않습니다. 용두·푸셔·회전 베젤은 물기 있거나 물속에서 조작하지 말고, 사용 후에는 용두를 0단에 완전히 눌러 두세요. 용두는 나사 잠금 방식이 아닙니다. 바닷물에 닿은 뒤에는 민물로 헹구고 마른 천으로 닦으며, 온천·사우나의 뜨거운 김과 화학용품, 강한 자기장(스마트폰·스피커 등)과 큰 충격을 피하세요. 개스킷은 2년마다 교체하고 방수 점검은 연 1회, 서비스는 브라이틀링 공식 서비스센터에서 받으세요. 작동 온도는 0~50°C입니다.', navChk1T:'물기 있을 때 용두·푸셔·베젤 조작 금지 (3 bar · 30m)', navChk1D:'30m 생활 방수 — 수영·샤워 부적합. 젖은 손이나 물속에서는 용두·푸셔·베젤을 조작하지 않기', navChk2T:'사용 후 용두 0단 완전히 누름 확인 (비나사식)', navChk2D:'브라이틀링 내비타이머 용두는 나사 잠금이 아님 — 사용 후 0단까지 끝까지 눌러 두기', navChk3T:'개스킷 교체 2년 · 방수 점검 연 1회', navChk3D:'브라이틀링 공식 안내서: 개스킷은 2년마다 교체, 방수 점검은 연 1회 (공식 서비스센터)', navChk4T:'스틸 브레이슬릿 관리 (땀·먼지)', navChk4D:'주기적으로 민물로 헹구고 부드러운 솔로 씻어 말리기 — 온천·사우나의 김과 화학용품은 피하기', navSpecTitle:'Navitimer B01 Chronograph 43 (AB0138241C1A1 · Cal. B01) 스펙', navAdjSpecL:'방수 · 사양', navSpecWRL:'방수 / 유리', navSpecPRL:'파워리저브', navSpecVibL:'진동수 · 보석', navSpecCaseL:'케이스', navSpecDialL:'다이얼', navSpecStrapL:'스트랩', navSpecFuncL:'기능', nautSpecBraceL:'브레이슬릿', specPRL:'파워리저브', navSpecMoveV:'브라이틀링 Cal. B01 오토매틱 인하우스 크로노그래프 · 컬럼 휠 + 버티컬 클러치 · 양방향 로터 · COSC 인증', navSpecPRV:'약 70시간', navSpecVibV:'28,800회/시 (4 Hz) · 47석 · 크로노그래프 1/4초', navSpecCaseV:'스테인리스 스틸 43mm · 두께 13.69mm · 러그 간격 22mm(스트랩 18mm) · 나사식 사파이어 케이스백', navSpecWRV:'30m (3 bar) / 볼록 돔형 사파이어 크리스털(양면 반사 방지 코팅)', navSpecDialV:'아이스 블루 선레이 다이얼 · 검정 슬라이드 룰 베젤(양방향 회전) · 3 카운터(3시 30분·6시 12시간·9시 초) · 6시 서브다이얼 날짜창 · Super-LumiNova', navSpecStrapV:'스테인리스 스틸 브레이슬릿 (7열 링크) · 더블 폴딩(버터플라이) 클래스프', navSpecFuncV:'시·분·스몰 세컨드(9시) · 날짜(6시) · 크로노그래프(중앙 초·30분 카운터 3시·12시간 카운터 6시) · 슬라이드 룰 회전 베젤', navDCCrown:'용두 0/1/2단', bbCatBezel:'베젤·측정', bbCatTime:'용두·시각', bbCatLume:'야광·스펙·관리', msHintBb:'베젤 · 용두', ariaHotBbBezel:'베젤 (2시 방향): 짧게=경과시간 측정, 길게=12시 핍 정렬', ariaHotBbCrown:'용두 (3시): 짧게=시각 조정, 길게=반시계 회전', bbAdjBezel:'회전 베젤', bbAdjCrown:'용두', bbAdjWater:'방수', bbAdjWaterV:'200m (660ft) 다이버', bbBezelTurn:'베젤 1클릭', bbCrownCCW:'용두 반시계', bbCrownCW:'용두 시계', bbReset:'현재 시각 복귀', bbCrownCCWShort:'용두 반시계', bbCrownCWShort:'용두 시계', bbResetShort:'현재 시각 복귀', bbAdjNote:'베젤은 반시계 방향으로만 60클릭 회전합니다(1클릭 = 6°, 1분 = 1클릭). 12시 삼각형 안의 야광 핍을 분침에 맞추면 그 뒤로 분침이 지난 만큼이 경과 시간입니다. 용두는 0단(잠금/수동 감기)과 1단(시각) 두 단수입니다 — 0단을 다시 누르면 잠금 ↔ 나사 풀림이 바뀌고, 0단에서 시계 방향으로 돌리면 수동 태엽 감기, 1단에서 회전 버튼으로 시각(초침 정지·해킹)을 조정합니다. 날짜 창이 없는 노데이트 모델이라 날짜 조정 단수는 없습니다.', bbWarnTitle:'용두를 0단까지 꼭 잠그세요', bbWarnBody:'200m(660ft) 다이버 방수는 스크류다운 용두가 0단으로 잠겼을 때만 유지됩니다. 용두 잠금은 반시계로 풀고, 케이스 쪽으로 가볍게 누르며 시계 방향으로 천천히 잠급니다(힘으로 밀지 마세요). 젖은 상태·물속에서는 용두를 조작하지 마세요. 바닷물·수영 후에는 민물로 헹구고 극세사 천으로 닦으며, 금속 브레이슬릿은 비눗물과 부드러운 솔로 가끔 세척하세요. 온천·사우나의 뜨거운 김과 화학용품, 자석 제품은 피하세요. 튜더 공식 안내서 기준: 사용 후 반드시 용두를 잠그고, 정기 점검은 공식 리테일러·서비스센터에서 받습니다.', bbChk1T:'용두 잠금 확인 (스크류다운)', bbChk1D:'세척·입수 전에 용두가 0단으로 잠겨 있는지 확인', bbChk2T:'민물 헹굼 (바닷물·수영 후)', bbChk2D:'민물로 헹궈 베젤 홈의 소금·모래를 씻어내고 극세사 천으로 닦기', bbChk3T:'비눗물·부드러운 솔 세척 (금속 브레이슬릿)', bbChk3D:'튜더 안내서: 금속 브레이슬릿은 비눗물과 부드러운 솔로 가끔 세척한 뒤 극세사 천으로 닦기', bbChk4T:'정기 점검 (공식 리테일러·서비스센터)', bbChk4D:'튜더 공식 리테일러 또는 튜더 서비스센터에서 점검 받기', bbSpecTitle:'Black Bay Fifty-Eight (M79030N-0001 · Cal. MT5402) 스펙', bbSpecMoveV:'튜더 매뉴팩처 Cal. MT5402 오토매틱 · COSC 크로노미터 인증 · 약 70시간', bbSpecAccL:'정확도', bbSpecAccV:'COSC 인증 크로노미터 (−4/+6초/일)', bbSpecMatV:'스테인리스 스틸 39mm · 두께 약 11.9mm · 돔형 사파이어 크리스털', bbSpecWRL:'방수 / 야광', bbSpecWRV:'200m (660ft) · 스노우플레이크 시침·인덱스·베젤 핍 야광', bbSpecVibL:'진동수 · 보석', bbSpecVibV:'28,800회/시 (4 Hz) · 27석 · 실리콘 밸런스 스프링', bbSpecEtcL:'기타', bbSpecEtcV:'스크류다운 용두(튜더 로즈) · 단방향 60분 베젤(블랙 알루미늄 인서트) · 리벳 스틸 브레이슬릿 · 러그 20mm', carAdjNote:'공식 안내서(Cal. TH20-00) 순서: 0단에서 시계 방향으로 여러 번 돌려 태엽을 감습니다 → 1단으로 뽑아 시계 방향으로 돌려 날짜를 맞춥니다 → 2단으로 뽑아 원하는 방향으로 시각을 맞춥니다 → 용두를 0단까지 꼭 눌러 넣습니다. A(2시) 푸셔는 시작·정지, B(4시) 푸셔는 정지 상태에서만 리셋입니다.', carMctlCrown:'용두', carBtn0:'0단', carBtn1:'1단', carBtn2:'2단', carCrownRot:'용두 회전', carMA:'A · 시작/정지', carMB:'B · 리셋', carWarnTitle:'푸셔·용두는 물속에서 조작 금지 (10 bar · 100m)', carWarnBody:'방수 10 bar(100m)는 용두가 0단에 완전히 눌린 상태에서만 보장됩니다. 크로노그래프 푸셔와 용두는 물속에서 조작하지 말고, 젖은 상태나 물속에서는 용두를 뽑지 마세요. 바닷물·염소 물에 닿은 뒤에는 민물로 헹구고 마른 천으로 닦으며, 가죽 스트랩은 물·화장품·땀에 약하니 젖으면 통풍시켜 말리고 열로 건조하지 마세요. 온천·사우나의 뜨거운 김과 화학용품, 강한 자기장(스마트폰·스피커 등)과 큰 충격을 피하고, 오버홀은 5~6년마다, 방수 점검은 2년마다 타그호이어 공식 서비스센터에서 받으세요.', carChk1T:'용두 0단 완전히 눌림 확인 (100m)', carChk1D:'입수·세척 전에 용두가 케이스에 완전히 눌려 0단인지 확인 — 방수는 눌린 상태에서만 유효', carChk2T:'가죽 스트랩 관리 (물·땀·화장품)', carChk2D:'퍼포레이티드 송아지 가죽 — 젖으면 통풍시켜 말리고 열·직사광선 금지, 수영·사우나는 착용 해제', carChk3T:'방수 점검 (2년마다 · 공식 서비스센터)', carChk3D:'개스킷은 노후·부식 — 물에 쓰는 시계는 2년마다 방수 점검 (공식 안내서)', carChk4T:'오버홀 · 정기 서비스 (5~6년 주기)', carChk4D:'분해 청소·급유·조정, 방수 개스킷 교체 — 정확도 저하·이상이 느껴지면 즉시 점검', carSpecTitle:'Carrera Chronograph 39mm (CBS2210.FC6534 · Cal. TH20-00) 스펙', carSpecMoveV:'Cal. TH20-00 오토매틱 인하우스 크로노그래프 · 컬럼 휠 + 버티컬 클러치 · 양방향 로터', carSpecPRL:'파워리저브', carSpecPRV:'80시간', carSpecVibL:'진동수 · 보석', carSpecVibV:'28,800회/시 (4 Hz) · 33석 · 크로노그래프 1/4초', carSpecCaseL:'케이스', carSpecCaseV:'스테인리스 스틸 39mm · 두께 13.9mm · 러그 간격 20.7mm · 스크루다운 사파이어 케이스백', carSpecWRL:'방수 / 유리', carSpecWRV:'100m (10 bar) / 돔형 사파이어 크리스털(이중 반사 방지 코팅) · 베젤 없는 글래스박스', carSpecDialL:'다이얼', carSpecDialV:'블랙 서큘러 브러시드 · 블랙 플랜지(60초·분 눈금 + 타키미터) · 실버 아주라주 3 카운터 · 베이지 Super-LumiNova', carSpecStrapL:'스트랩', carSpecStrapV:'블랙 퍼포레이티드 송아지 가죽 · 폴리시드 스틸 폴딩 클래스프(더블 푸시)', carSpecFuncL:'기능', carSpecFuncV:'시·분·스몰 세컨즈(6시) · 날짜(12시) · 크로노그래프(중앙 초·30분 카운터 3시·12시간 카운터 9시) · 국제보증 2년 + My TAG Heuer 등록 시 3년 연장(총 5년)',
        colTitle:'브랜드', colCountFmt:'{n}종', colAll:'전체', colFree:'무료', colWearing:'착용 중',
        toastDw:'지금 착용 중인 G-SHOCK DW-5600E-1입니다', msHintDw:'A·B·C·D 버튼', catDwTime:'시각·조명', catDwAlarm:'알람·정각 알림', catDwTimer:'타이머·스톱워치',
        ariaHotDwA:'A 버튼 (왼쪽 위 · 조절): 짧게=설정 시작·종료, 길게=알람·타이머 설정', ariaHotDwB:'B 버튼 (오른쪽 위 · 시작/정지): 짧게=시작·정지·값 올리기, 길게=알람 시 화면 깜빡이기', ariaHotDwBAlm:'B 버튼 (오른쪽 위 · 알람 모드): 짧게·길게=알람·매시 정각 알림 ON/OFF 전환', ariaHotDwBTmr:'B 버튼 (오른쪽 위 · 타이머 모드): 짧게·길게=시작·정지', ariaHotDwBStw:'B 버튼 (오른쪽 위 · 스톱워치 모드): 짧게·길게=시작·정지', ariaHotDwBSet:'B 버튼 (오른쪽 위 · 설정 중): 짧게=값 올리기, 길게=빠르게 올리기', ariaHotDwC:'C 버튼 (왼쪽 아래 · 모드): 짧게=모드 전환·설정 항목 이동', ariaHotDwD:'D 버튼 (오른쪽 아래 · 라이트): 짧게=화면 조명(EL 백라이트), 설정 중에는 12/24시간 전환',
        dwAdjModeL:'모드', dwAdjSetL:'설정 항목', dwAdjAlarmL:'알람 · 정각 알림', dwAdjLightL:'화면 조명', dwDcModeL:'모드 (C)', dwDcModeAria:'모드 선택',
        dwBtnA:'조절·설정', dwBtnB:'시작·증가', dwBtnC:'모드·이동', dwBtnD:'화면 조명', dwBtnALong:'길게 · 설정', dwBtnBLong:'길게 · 화면 깜빡임', dwBtnBLongAlm:'길게 · 알람·정각 알림', dwBtnBLongTmr:'길게 · 시작/정지', dwBtnBLongStw:'길게 · 시작/정지', dwBtnBLongSet:'길게 · 값 올리기', dwReset:'현재 시각 복귀',
        dwAdjNote:'G-SHOCK에는 용두가 없습니다. 왼쪽 위 ADJUST(A)로 설정을 시작·종료하고, 왼쪽 아래 MODE(C)로 모드를 바꾸거나 설정 항목을 옮깁니다. 오른쪽 위 START/STOP(B)은 시작·정지·값 올리기(2초 길게=알람 시 화면도 깜빡이기), 오른쪽 아래 LIGHT(D)는 화면 조명(EL 백라이트)(2초)이며 시각 설정 중에는 12/24시간을 바꿉니다.',
        dwMctlMode:'모드', dwMBtnA:'A · 조절/설정', dwMBtnB:'B · 시작/정지/증가', dwMBtnC:'C · 모드/이동', dwMBtnD:'D · 화면 조명', dwMBtnALong:'A 길게 · 알람 설정/타이머 리셋', dwMBtnBLong:'B 길게 · 화면 깜빡임', dwMBtnBLongAlm:'B 길게 · 알람·정각 알림 전환', dwMBtnBLongTmr:'B 길게 · 시작/정지', dwMBtnBLongStw:'B 길게 · 시작/정지', dwMBtnBLongSet:'B 길게 · 값 올리기',
        dwWarnTitle:'충격 방지 구조(쇼크 레지스트) · 20기압(200m) 방수', dwWarnBody:'20기압(200m) 방수는 버튼이 눌러 넣어진 상태에서 보장됩니다. 물속에서 버튼을 누르지 마세요. 온천·사우나의 뜨거운 김과 유황, 화학 제품은 수지 밴드와 패킹을 상하게 하니 입욕 전에는 꼭 벗으세요. 바닷물·수영 후에는 민물로 헹구고 마른 천으로 닦으며, 오래 착용하면 밴드 틈을 주기적으로 씻어 주세요.',
        dwChk1T:'20기압 방수 점검 (연 1회)', dwChk1D:'입수 전 버튼 4개가 눌러 넣어진 상태인지 확인 — 강한 충격 후에는 방수 점검 권장',
        dwChk2T:'민물 헹굼 · 레진 밴드 세척', dwChk2D:'바닷물·땀·먼지는 민물로 헹구고 부드러운 천으로 닦기 — 세제·유기용제는 금지',
        dwChk3T:'배터리 점검 (CR2016 · 약 2년)', dwChk3D:'LCD가 흐리거나 백라이트가 약해지면 배터리 교체 — 패킹은 공식 서비스에서 함께 교체',
        dwChk4T:'미네랄 글라스 · 수지 케이스 관리', dwChk4D:'강한 충격·고온·직사광선을 피하고, 오래 착용하면 밴드 통풍과 세척',
        dwSpecTitle:'DW-5600E-1 (Module 3229) 스펙', dwSpecShockL:'내충격', dwSpecShockV:'충격 방지 구조(쇼크 레지스트)', dwSpecWrL:'방수', dwSpecWrV:'20기압 (200m)', dwSpecGlassL:'유리', dwSpecGlassV:'미네랄 글라스', dwSpecCaseL:'케이스 / 밴드', dwSpecCaseV:'레진 · 48.9 × 42.8 × 13.4mm · 53g', dwSpecAccL:'정확도', dwSpecAccV:'월 ±15초 (20~25°C 기준)', dwSpecBatL:'배터리', dwSpecBatV:'CR2016 · 약 2년', dwSpecCalL:'달력', dwSpecCalV:'풀 오토 캘린더 (2000~2099)',
        searchPh:'모델·브랜드·레퍼런스·칼리버 검색', searchEmpty:'검색 결과가 없습니다',
        statsNow:'현재 착용 중', statsRecent:'최근 착용·확인', statWear:'착용', statView:'열람', statsToday:'오늘', statsWears:'착용 횟수', statsEmpty:'아직 기록이 없습니다. 시계를 착용하거나 컬렉션에서 미리보기를 열어 보세요.',
        navBrands:'브랜드', navShowcase:'쇼케이스', navVault:'보관함', careBtn:'관리', tabCareGuide:'관리 가이드', ariaSheetCare:'관리 시트', ariaFav:'찜하기', ariaUnfav:'찜 해제',
        hdrBrandsSub:'브랜드 컬렉션', hdrSearchSub:'검색', hdrVaultSub:'보관함 · 찜 · 최근 · 통계',
        bhomeTitle:'브랜드', bhomeCount:'{b} 브랜드 · {m} 모델', bhomeLead:'대표 브랜드를 한눈에. 브랜드를 누르면 라인별 전체 모델이 펼쳐지고, 실동작 모델은 바로 쇼케이스로 열립니다.',
        catAll:'전체', catDiver:'다이버', catGmt:'GMT·여행', catChrono:'크로노그래프', catDress:'드레스·클래식', catGps:'GPS·솔라', catSport:'스포츠', catPilot:'파일럿·아비에이션',
        modelsUnit:'{n} 모델', moreBtn:'더 보기', lessBtn:'접기', liveTag:'실동작', liveFree:'무료', catalogTag:'정보', catPending:'자료 준비 중', catSourceLabel:'출처', catSourceLive:'앱 내 실동작 쇼케이스(실물 사진·공식 매뉴얼 기준)', catSourceCatalog:'공개된 제조사 레퍼런스·칼리버 사양 요약(사진·현지어 이름은 준비 중)',
        favAdd:'찜하기', favAdded:'찜함', vaultFavTitle:'찜한 시계', vaultRecentTitle:'최근 본 시계', vaultFavEmpty:'아직 찜한 시계가 없습니다. 쇼케이스나 도감에서 ☆를 눌러 보관하세요.', vaultRecentEmpty:'최근 본 시계가 없습니다.', vaultCount:'찜 {f} · 최근 {r}',
        statsModels:'도감 모델', statsLive:'실동작', statsFav:'찜',
        toastFavAdd:'찜한 시계에 담았습니다', toastFavDel:'찜에서 뺐습니다', statView:'열람', statsEmpty:'아직 기록이 없습니다. 쇼케이스에서 시계를 열어 보세요.',
        catSheetNote:'이 모델은 아직 실동작 쇼케이스가 준비되지 않았습니다. 공식 레퍼런스·칼리버 정보를 도감으로 제공합니다.', catSheetLive:'쇼케이스에서 열기', catSheetAria:'도감 상세',
        specBrandL:'브랜드', specRefL:'레퍼런스', specCalL:'칼리버', specLineL:'라인', specCatL:'분류', specFuncL:'구동·수신', specWrOnly:'방수', specCaseL:'케이스', setBarSize:'하단바 크기', setCardSize:'브랜드 박스 크기', sizeL1:'매우 작게', sizeL2:'작게', sizeL3:'보통', sizeL4:'크게', sizeL5:'매우 크게', ptrPull:'당겨서 새로고침', ptrRelease:'놓으면 새로고침', ptrRefresh:'새로고침 중…'
      },
      en: {
        soonAlarm:'Notifications coming soon', soonSearch:'Search coming soon', soonStats:'Stats coming soon', soonSettings:'Settings coming soon',
        infoToast:'Watch Box #07 · Matte Carbon & Gunmetal Titanium',
        lume:'Lume', lumeOn:'Lume ON', adjust:'Adjust', guide:'Guide', colActive:'ACTIVE', colMine:'BRANDS',
        dcShortLong:'Short / Long', dcCrownPull:'Crown Pull', adjHome:'Home', adjLocal:'Local (6 o’clock dial)', adjAlarm:'Alarm · DST', adjBattery:'Battery',
        dcTitle:'DIRECT CONTROL', f950Reset:'Reset to Now', f950ResetToast:'Returned to device time and default settings', adjNote:'Press A·B briefly for a short press, hold for a long press. Pick the crown position with the 0–2 buttons above, then turn it with the crown CCW · CW buttons. You can also tap B, Crown and A on the watch directly; holding the crown on the watch turns it clockwise.',
        spSlow:'Slow', spNormal:'Normal', spFast:'Fast', modeAuto:'Auto Demo', modeManual:'Manual', msHint:'A·B short / long',
        catSat:'Satellite', catSet:'Settings', catMeasure:'Timer', catStatus:'Status',
        tabDemo:'Demo Guide', tabCare:'Care guide', navHome:'Brands', navSearch:'Search', navCollection:'Showcase', navStats:'Vault', navSettings:'Settings',
        crown0:'Crown 0 · Default', crown1:'Crown 1 · Mode', crown2:'Crown 2 · City',
        liveTitle:'Live watch running', livePill:'LIVE', liveCaption:'Pick a feature below, or tap A · Crown · B on the right side of the watch.',
        capIdle:'Tap a feature card above to see the step-by-step instructions here.',
        cityEmpty:'No matching cities', homeWord:'Home',
        proPrevEyebrow:'PRO COLLECTION PREVIEW', proPrevTitle:'preview', proPrevText:'Pro lock notice appears after 5 seconds.', cancel:'Cancel',
        proLockTitle:'Pro only', proLockEyebrow:'PRO COLLECTION', proLockText:'Upgrade to Pro to unlock this collection. Free collection: F950 and Seiko SPB143.', close:'Close',
        toastF950:'F950 is the watch on your wrist now', toastSeiko:'SPB143 is the watch on your wrist now', alarmMonTitle:'Alarm Monitor', alarmMonCap:'The alarm sounds — preview the actual chime.', stepsWord:'steps',
       
        ariaLang:'Language', ariaAlarm:'Notifications', ariaBack:'Back', ariaInfo:'Info',
        ariaHotB:'B button (2 o’clock): short = battery, long = GPS sync', ariaHotCrown:'Crown (3 o’clock): tap = change position', ariaHotA:'A button (4 o’clock): short = RX result, long = rapid time sync',
        ariaHotBezel:'Bezel (2 o’clock side): short = elapsed-time measurement, long = align the 12 o’clock pip', ariaHotCrownSpb:'Crown (3 o’clock): short = position 1 date setting, long = position 2 time setting',
        ariaLume:'Lume', ariaZoom:'Watch zoom', zoom1Title:'Default size (1×)', zoom125Title:'1.25× (tap again for 1×)', zoom15Title:'1.5× (tap again for 1×)',
        ariaSheetAdjust:'Adjust sheet', ariaSheetGuide:'Guide sheet', handleTitle:'Drag up or down to resize',
        ariaPlay:'Play', ariaPause:'Pause', ariaPrev:'Previous', ariaNext:'Next', ariaReset:'Back to live', ariaSpeed:'Demo speed',
        demoWord:'Demo', doneWord:'Done', localWord:'Local', homeDefault:'Seoul/Tokyo', secUnit:'s', statSync:'GPS SYNC', statPowerSave:'POWER SAVE',
        citySearchPh:'Search city code, name, UTC (TYO, New York, +9)',
        careWarnTitle:'Do not wear in hot springs or saunas', careWarnBody:'Water-resistant to 10 bar, but sulfur and hot steam degrade the gaskets. Be sure to take the watch off before bathing.',
        careColTitle:'Vault', wcNote:'Switching the watch updates the header and demo for that watch.', watchRolex:'Rolex (soon)', watchAdd:'+ Add watch',
        wcNoteAdd:'This is an add-watch slot. A new watch will appear here once registered.', wcNoteEmpty:'This slot is still empty. It will be used when adding a watch (data structure only).', wcNoteF950:'F950 is currently registered. Extra slots are reserved for the next watch.',
        careLocalTitle:'6 o’clock local-time city', careLocalHint:'Applies to demo',
        careCityTitle:'39-city bezel codes', careCityHint:'Second-hand position = seconds', careCityMeta:'Based on the 39 time-zone table on manual p.36–39. Zones without a code are shown by representative city.',
        careChkTitle:'Care checklist', careChkHint:'Auto-saved', exTag:'Example', demoPill:'DEMO', swUpdateReady:'New version ready — applies when you return', swUpdateNow:'Apply now',
        chk1T:'Monthly sunlight charge (twice a month)', chk1D:'5–6 hours of direct sunlight by a window', chk2T:'GPS satellite time & position sync', chk2D:'Auto-sync local time and position from the GPS satellite signal', chk3T:'Warm-water rinse of titanium band', chk3D:'Rinse off sweat and dust, dry with a soft cloth',
        careLastDone:'Last done', careNextDue:'Next due', careOverdue:'(overdue)', careCycleWord:'cycle', careDayUnit:'d', careYearUnit:'yr', careNoRecord:'No record (checking stamps today’s date)',
        specTitle:'CC4000-59E (Cal. F950) specs', specMoveL:'Movement', specMoveV:'Cal. F950 (±5 s/month without sync)', specRunL:'Power reserve', specRunV:'1.5 years on full charge (5 years in power save)', specMatL:'Material / Glass', specMatV:'Super Titanium / Sapphire', specCaseL:'Case', specCaseV:'44.0 mm · 15.1 mm thick', specWRL:'Water resistance / Weight', specWRV:'10 bar (100 m) / approx. 109 g', specWRLGlass:'Water resistance / Glass', specWRLMag:'Water resistance · Anti-magnetic', spbSpecWRL:'Water resistance / Lume', adjPersistNote:'Practice values reset when you close this sheet or reload. Only care checks, sound and other settings are saved.', carePersistNote:'Practice values (date, time, crown, power) reset when the sheet closes or the app reloads. Only care checks, sound and settings are saved.', dateWarnContinue:'Change anyway', dateWarnCancel:'Cancel', dateWarnCancelled:'Date change cancelled.', dateDangerTitle:'Date-change danger window',
        localPills:['New York UTC-5','London UTC+0','Paris UTC+1','Bangkok UTC+7','Los Angeles UTC-8','Hawaii UTC-10'],
        mCrownLabel:'Crown', mCrownRot:'Crown turn · Mode', crownSeg0:'Pos 0', crownSeg1:'Pos 1', crownSeg2:'Pos 2', crownSeg3:'Pos 3', mRotateCCW:'Turn crown counter-clockwise', mRotateCW:'Turn crown clockwise',
        mAShort:'A short', mBShort:'B short', mALong:'A long', mBLong:'B long', mAB:'A + B together (swap home/local)', mCurLabel:'Now', mLogTitle:'Action log', mLogEmpty:'No actions yet. Pull the crown and press A·B.', spbAdjBezel:'Rotating bezel', spbAdjDate:'Date', spbAdjCrown:'Crown', spbAdjWater:'Water resistance', spbAdjWaterV:'200 m diver', spbBezelTurn:'Bezel 1 click', spbCrownPull:'Pull crown', spbCrownCCW:'Crown CCW', spbCrownCW:'Crown CW', spbReset:'Reset to Now', spbCrownCCWShort:'Crown CCW', spbCrownCWShort:'Crown CW', spbResetShort:'Reset to Now', spbSoundOn:'Sound ON', spbSoundOff:'Sound OFF', setSound:'Sound', crownSegAria:'Crown position', dstBadge:'DST +1h', spbAdjNote:'The bezel is unidirectional, 120 clicks counter-clockwise only (1 click = 3°, 1 minute = 2 clicks). Align the 12 o’clock luminous pip (mark) with the minute hand — the bezel graduation the minute hand points to is the elapsed time. Pick a position with the 0–2 buttons above (tap 0 again to unscrew ↔ lock), then use the turn buttons at 1 and 2 to set the date and time. Wind and lock clockwise at position 0; set the date counter-clockwise. Do not change the date between 9:00 p.m. and 1:00 a.m.', spbCatBezel:'Bezel · Timing', spbCatTime:'Crown · Date · Time', spbCatLume:'Lume', spbCatSpec:'Specs · Care', ariaHotMoonA:'A pusher (2 o’clock): start · stop the chronograph', ariaHotMoonB:'B pusher (4 o’clock): reset the chronograph (only when stopped)', ariaHotMoonCrown:'Crown (3 o’clock): position 0 manual winding · position 1 time setting', moonCatChrono:'Chronograph', moonCatSet:'Crown · Setting', moonCatLume:'Lume', moonCatSpec:'Specs · Care', moonAdjChrono:'Chronograph', moonAdjPower:'Power reserve', moonAdjCrownL:'Crown', moonAdjCrown:'0 (pos. 1) · Manual winding', moonAdjWaterV:'5 bar (50m) · Hesalite', moonAdjWRL:'Water resistance / Crystal', moonDCA:'Start/Stop', moonDCB:'Reset', moonDCCrown:'Crown 0/1 (pos. 1/2)', moonAdjNote:'The A pusher (2 o’clock) starts and stops the chronograph each time it is pressed. The B pusher (4 o’clock) resets it to zero only while stopped (never press it while running). At position 0 (pos. 1) turn the crown forward to wind manually; pull to position 1 (pos. 2) to set the time — the small seconds hand stops.', moonWarnTitle:'Never use the pushers or crown in water (5 bar · 50m)', moonWarnBody:'5 bar (50 m) water resistance is guaranteed only with the crown pushed fully home at position 0. Never operate the crown or chronograph pushers under water. Rinse in fresh water after the sea; clean the metal bracelet with soapy water and a soft toothbrush, then dry with a soft cloth. Avoid hot steam, sulfur and chemicals, and have water resistance tested once a year by an authorised OMEGA service centre.', moonChk1T:'Water-resistance check (yearly, OMEGA service centre)', moonChk1D:'Check the crown is at position 0 · inspect gaskets for ageing and shock', moonChk2T:'Fresh-water rinse (after the sea)', moonChk2D:'Rinse in fresh water after sea water or swimming and wipe with a soft cloth', moonChk3T:'Bracelet cleaning (soapy water · toothbrush)', moonChk3D:'Clean case and bracelet with soapy water and a soft toothbrush, then dry with a soft cloth', moonChk4T:'Regular service (overhaul every 5–8 years)', moonChk4D:'At an authorised OMEGA service centre — every 5 to 8 years depending on use', moonSpecTitle:'Speedmaster Moonwatch Professional (3861) specs', moonSpecMoveV:'Cal. 3861 manual-winding · Co-Axial Master Chronometer', moonSpecPRL:'Power reserve', moonSpecPRV:'Up to 50 hours', moonSpecAccV:'METAS Master Chronometer 0/+5 s per day · 15,000 gauss anti-magnetic', moonSpecMatV:'Steel 42 mm · 13.54 mm thick · Hesalite crystal · 134 g', moonSpecWRV:'5 bar (50m) · Chronograph · Small seconds · Tachymeter', moonSpecBraceL:'Bracelet', moonSpecBraceV:'Steel five-arched-link bracelet · folding clasp with comfort setting · 20 mm lugs', smpCatBezel:'Bezel · Timing', smpCatTime:'Crown · Time', smpCatLume:'Lume · Specs · Care', msHintSmp:'Bezel · crown', ariaHotSmpBezel:'Bezel (2 o’clock): short = elapsed time, long = align the 12 o’clock pip', ariaHotSmpCrown:'Crown (3 o’clock): short = set the time, long = turn counter-clockwise', smpAdjBezel:'Rotating bezel', smpAdjDate:'Date', smpAdjCrown:'Crown', smpAdjWater:'Water resistance', smpAdjWaterV:'300 m (1000 ft) diver', smpBezelTurn:'Bezel 1 click', smpCrownCCW:'Crown CCW', smpCrownCW:'Crown CW', smpReset:'Reset to Now', smpCrownCCWShort:'Crown CCW', smpCrownCWShort:'Crown CW', smpResetShort:'Reset to Now', smpAdjNote:'The bezel is unidirectional, 60 clicks counter-clockwise only (1 click = 6°, 1 minute = 1 click). Align the luminous pip inside the 12 o’clock triangle with the minute hand — the bezel graduation the minute hand points to is the elapsed time. The screw-down crown has three positions: 0 (locked / manual winding), 1 (date) and 2 (time). Tap 0 again to change between locked and unscrewed; at position 0 turn clockwise to wind, at position 1 turn counter-clockwise to set the date, at position 2 use the turn buttons to set the time (the seconds hand stops). The conical helium escape valve at 10 o’clock is manual (screw-in): keep it screwed in for ordinary diving and swimming and unscrew it only during the decompression phase in a hyperbaric chamber.', smpWarnTitle:'Always screw the crown fully to position 0', smpWarnBody:'300 m (1000 ft) diver’s water resistance holds only while the screw-down crown is locked at position 0. Unlock counter-clockwise; to lock, press gently toward the case and turn clockwise slowly (never push hard). Do not operate the crown while wet or underwater. After sea water or swimming, rinse in fresh water and wipe with a microfibre cloth; the conical helium escape valve at 10 o’clock is manual (screw-in): keep it screwed in for ordinary diving and swimming and unscrew it only during the decompression phase in a hyperbaric chamber (a red indicator shows when it is unscrewed; even unscrewed it stays watertight to 5 bar / 50 m, but always dive with it screwed in). Avoid hot steam from hot springs and saunas, chemicals and strong magnetic fields. OMEGA operating instructions: always screw the crown down after use and have the watch serviced by an OMEGA service centre.', smpChk1T:'Crown lock check (screw-down)', smpChk1D:'Before cleaning or entering water, check the crown is locked at position 0', smpChk2T:'Fresh-water rinse (after sea water or swimming)', smpChk2D:'Rinse in fresh water to clear salt and sand from the bezel, then wipe with a microfibre cloth', smpChk3T:'Manual helium escape valve check (10 o’clock)', smpChk3D:'Conical manual (screw-in) valve — keep it screwed in for diving and swimming; unscrew only during saturation-dive decompression. Rinse the bezel and case in fresh water after diving', smpChk4T:'Regular service (OMEGA service centre)', smpChk4D:'Have water resistance and the movement checked at an OMEGA service centre', smpSpecTitle:'Seamaster Diver 300M (210.30.42.20.01.001 · Cal. 8800) specs', smpSpecMoveV:'OMEGA Calibre 8800 automatic · Co-Axial · Master Chronometer (METAS) · approx. 55 h', smpSpecAccL:'Accuracy', smpSpecAccV:'Master Chronometer certified (METAS 0/+5 s per day) · 15,000 gauss anti-magnetic', smpSpecMatV:'Stainless steel 42 mm · 13.56 mm thick · domed sapphire crystal · black ceramic dial and bezel', smpSpecWRL:'Water resistance · Lume', smpSpecWRV:'300 m (1000 ft) · two-tone Super-LumiNova (hour hand, indices and seconds hand blue / minute hand and bezel pip green)', smpSpecVibL:'Frequency · Jewels', smpSpecVibV:'25,200 vph (3.5 Hz) · 35 jewels · silicon balance spring', smpSpecEtcL:'Other', smpSpecEtcV:'Screw-in crown · unidirectional 60-click ceramic bezel (white enamel scale) · manual (conical) helium escape valve at 10 o’clock · date at 6 o’clock · steel bracelet · 20 mm lugs · 194 g', moonMctlCrown:'Crown', moonBtn0:'Pos 0', moonBtn1:'Pos 1', moonCrownRot:'Rotate crown', moonMA:'A · Start/Stop', moonMB:'B · Reset', msHintMoon:'A·B pushers · crown', moonSpecWRL:'Water resistance · Functions', tabCareShort:'My Watch', spbWarnTitle:'Always screw the crown fully to position 0', spbWarnBody:'200 m diver’s water resistance holds only while the crown is locked. Unlock counter-clockwise; to lock, press gently toward the case and turn clockwise slowly (never push hard). Do not operate the crown while wet or underwater. Hot spring sulfur, sauna steam and soap degrade the gaskets — take the watch off before bathing. After sea water or swimming, soak in fresh water in a bowl, clear salt and sand from the bezel, and wipe dry with a soft cloth (avoid a hard stream from the tap). Keep at least 5 cm away from magnets such as phones and speakers.', spbChk1T:'Rinse the rotating bezel (fresh water)', spbChk1D:'Remove salt, sand and dust, then turn the bezel to clear water', spbChk2T:'Gasket & water-resistance check', spbChk2D:'Check the crown thread and gaskets; service when needed', spbChk3T:'Warm-water rinse of the bracelet', spbChk3D:'Rinse off sweat and salt, dry with a soft cloth', spbChk4T:'Overhaul service (every 2–3 years)', spbChk4D:'Disassembly cleaning, lubrication, adjustment, gasket and water-resistance check', spbSpecTitle:'SPB143 (6R35) specs', spbSpecMoveV:'Cal. 6R35 automatic with manual winding · approx. 70 h', spbSpecAccL:'Accuracy', spbSpecAccV:'+25 to −15 s/day (at 5–35°C, on wrist)', spbSpecMatV:'Hard-coated stainless steel 40.5×13.2 mm / curved sapphire (inner AR)', spbSpecWRV:'200 m diver’s (air diving) / LumiBrite on indices, hands & bezel', spbSpecVibL:'Vibrations · Jewels', spbSpecVibV:'21,600 vph (6 beats/s) · 24 jewels', spbSpecEtcL:'Other', spbSpecEtcV:'Screw-down crown · screw case back · 180 g · 20 mm lugs', subAdjWaterV:'300 m · Triplock', subAdjNote:'The bezel is unidirectional with a 60-minute scale, turning counter-clockwise only (1 click = 3°). Align the luminous capsule in the 12 o’clock triangle with the minute hand — the graduations the minute hand passes are the elapsed time. Pick a position with the 0–3 buttons above; use the turn buttons at positions 1, 2 and 3.', subCatBezel:'Bezel · Timing', subCatTime:'Crown · Date · Time', subCatLume:'Lume', subCatSpec:'Crown · Care', subWarnTitle:'Always screw the crown fully to position 0', subWarnBody:'300 m (1,000 ft) water resistance is guaranteed only with the crown fully screwed down at position 0. Never unscrew the crown while wet or underwater. After contact with sea water, rinse with fresh water to remove salt and sand, and check the crown is screwed down before cleaning.', subChk1T:'Crown lock check (Triplock)', subChk1D:'Before cleaning or entering water, check the crown is screwed down to position 0', subChk2T:'Rinse after sea water (fresh water)', subChk2D:'After sea water, rinse with fresh water to remove salt and sand', subChk3T:'Soapy water & soft brush cleaning', subChk3D:'Clean case and bracelet occasionally with soapy water and a soft brush; wipe with a microfibre cloth', subChk4T:'Self-check (every 6 months recommended)', subChk4D:'Check water resistance, crown seal and bracelet condition yourself (6-month recommendation)', subChk5T:'Manufacturer overhaul (about 10 years)', subChk5D:'Rolex FAQ: about every 10 years depending on model and use — Official Rolex Retailer / Service Centre', subSpecTitle:'Submariner Date (126610LN) specs', subSpecMoveV:'Cal. 3235 automatic (bidirectional Perpetual rotor) · approx. 70 h', subSpecAccV:'Superlative Chronometer −2/+2 s/day (after casing)', subSpecMatV:'Oystersteel 41 mm / sapphire with Cyclops lens', subSpecWRL:'Water resistance · Lume', subSpecWRV:'300 m (1,000 ft) / Chromalight (blue glow)', subSpecBezelL:'Bezel · Crown', subSpecBezelV:'Unidirectional 60-minute Cerachrom bezel (platinum-coated graduations) · screw-down Triplock crown', subSpecBraceL:'Bracelet', subSpecBraceV:'Oyster three-piece solid links · Oysterlock safety clasp + Rolex Glidelock (approx. 2 mm steps, up to approx. 20 mm)', ariaHotCrownSub:'Crown (3 o’clock): short = position 2 date setting, long = position 3 time setting', toastSeikoActive:'SPB143 is the watch on your wrist now', setEyebrow:'WATCH BOX', setTitle:'Display settings', setIconSize:'Buttons & text', sizeSm:'Small', sizeMd:'Medium', sizeLg:'Large', setLang:'Language',
        roCatCrown:'Crown · Date · Time', roCatSet:'Date · Time', roCatLume:'Lume', roCatSpec:'Specs · Care', msHintRoyal:'Crown 0·1·2·3', ariaHotCrownRoyal:'Crown (3 o’clock): short = next position, long = position 3 time setting', roAdjPowerL:'Power reserve', roAdjWaterV:'5 bar (50m) · sapphire', roDCCrown:'Crown 0/1/2/3', roAdjNote:'Official guide order: unscrew the crown to position 1 and turn it clockwise 30 times to wind → pull to position 3, where the seconds hand stops; turn clockwise to find midnight (the date jumps) and set the time → push back to position 2 and turn clockwise to set the date (never change the date between 6 p.m. and 1 a.m., 18:00–01:00) → press and screw the crown back to position 0.', roMctlCrown:'Crown', roBtn0:'Pos 0', roBtn1:'Pos 1', roBtn2:'Pos 2', roBtn3:'Pos 3', roCrownRot:'Rotate crown', roWarnTitle:'Always screw the crown fully to position 0 (50m)', roWarnBody:'50 m water resistance is guaranteed only with the screw-locked crown fully screwed down at position 0. Never unscrew or operate the crown while wet or underwater. Wipe sweat, sea water and dust with a soft cloth or brush moistened with fresh water and dry with a soft cloth; avoid hot steam from spas and saunas, sulphur and chemicals. Avoid magnets (phones, speakers) and strong shocks, and have the watch serviced by an authorised Audemars Piguet service centre.', roChk1T:'Screw-locked crown fully locked at 0 (50m)', roChk1D:'Before entering water or cleaning, check the crown is pressed in and screwed clockwise fully home', roChk2T:'Rinse & clean after wear (fresh water)', roChk2D:'Wipe sweat, dust and sea water with a soft cloth moistened with fresh water; clean the bracelet with a soft brush and dry with a soft cloth', roChk3T:'Water-resistance check (yearly · authorised service centre)', roChk3D:'Gaskets, crown thread and case back — Audemars Piguet service centre', roChk4T:'Overhaul · regular service (every 5–7 years)', roChk4D:'Movement cleaning, lubrication, adjustment, case polishing and water-resistance check — more often depending on use', roSpecWRL:'Water resistance / Glass', roSpecTitle:'Royal Oak Selfwinding 41mm (15510ST · Cal. 4302) specs', roSpecMoveV:'Cal. 4302 selfwinding automatic · hours, minutes, centre seconds, date', roSpecPRL:'Power reserve', roSpecPRV:'Up to 70 hours', roSpecVibL:'Frequency · Jewels', roSpecVibV:'28,800 vph (4 Hz) · 32 jewels · 257 parts', roSpecDiaL:'Movement size', roSpecDiaV:'32 mm diameter · 4.9 mm thick', roSpecMatL:'Case', roSpecMatV:'Stainless steel 41 mm · 10.5 mm thick · glareproofed sapphire crystal & case back · screw-locked crown', roSpecWRV:'50 m (5 bar) / sapphire crystal (front & back, anti-reflective coating)', roSpecDialL:'Dial', roSpecDialV:'“Grande Tapisserie” “Bleu Nuit, Nuage 50” · 18k white gold applied hour markers & Royal Oak hands with luminescent coating', roSpecBraceL:'Bracelet', roSpecBraceV:'Stainless steel Royal Oak bracelet · AP folding clasp · 2-year guarantee',
        carCatChrono:'Chronograph', carCatCrown:'Crown · Date · Time', carCatLume:'Lume', carCatSpec:'Specs · Care', msHintCar:'A·B pushers · crown', ariaHotCarA:'A pusher (2 o’clock): start · stop the chronograph', ariaHotCarB:'B pusher (4 o’clock): reset the chronograph', ariaHotCarCrown:'Crown (3 o’clock): position 0 winding · 1 date · 2 time', carAdjWaterV:'10 bar (100m) · sapphire', carDCA:'Start/Stop', carDCB:'Reset', carDCCrown:'Crown 0/1/2', navCatChrono:'Chronograph · bezel', navCatCrown:'Crown · date · time', navCatLume:'Lume · specs · care', msHintNav:'A·B pushers · crown · bezel', ariaHotNavA:'A pusher (2 o’clock): start/stop the chronograph', ariaHotNavB:'B pusher (4 o’clock): reset the chronograph', ariaHotNavCrown:'Crown (3 o’clock): position 0 winding · 1 date · 2 time', navAdjWaterV:'3 bar (30 m) · domed sapphire · 43 mm', navDCA:'Start/Stop', navDCB:'Reset', navBezelL:'Bezel', navBezelCCWShort:'Bezel ◀ (CCW)', navBezelCWShort:'Bezel ▶ (CW)', navAdjNote:'Breitling manual (Cal. B01 · Navitimer B01 46/43/41): at position 0 turn the crown clockwise about 40 times to wind → pull to position 1 and turn clockwise to set the date → pull to position 2 and turn forward through midnight to set the time → push the crown fully home. The 2 o’clock pusher (A) starts and stops the chronograph; the 4 o’clock pusher (B) resets it only when stopped. The black slide-rule bezel turns both ways (drag it or use the ◀ ▶ bezel buttons).', navMctlCrown:'Crown', navBtn0:'Pos 0', navBtn1:'Pos 1', navBtn2:'Pos 2', navCrownRot:'Turn crown', navMA:'A · Start/Stop', navMB:'B · Reset', navWarnTitle:'3 bar (30 m) everyday water resistance · do not operate while wet', navWarnBody:'Breitling rates this 3 bar (30 m) watch as not suitable for swimming. Never operate the crown, pushers or rotating bezel in water or while wet, and push the crown fully home to position 0 after use — it is not a screw-down crown. After contact with salt water rinse in fresh water and dry with a soft cloth; avoid hot steam from hot springs and saunas, chemicals, strong magnetic fields (phones, speakers) and hard shocks. Replace the gaskets every 2 years, test water resistance once a year and have service done at a Breitling service centre. Operating temperature 0–50 °C.', navChk1T:'No crown/pusher/bezel use while wet (3 bar · 30 m)', navChk1D:'30 m everyday resistance — not for swimming or showering. Do not operate the crown, pushers or bezel when wet', navChk2T:'Push the crown fully home to position 0 after use (not screw-down)', navChk2D:'The Navitimer crown is not a screw-down crown — push it all the way in to position 0 after use', navChk3T:'Gaskets every 2 years · water-resistance test yearly', navChk3D:'Breitling manual: replace the gaskets every 2 years and have water resistance tested yearly (service centre)', navChk4T:'Steel bracelet care (sweat · dust)', navChk4D:'Rinse in fresh water and brush gently now and then; avoid hot spa steam and chemicals', navSpecTitle:'Navitimer B01 Chronograph 43 (AB0138241C1A1 · Cal. B01) specs', navAdjSpecL:'WR · Case', navSpecWRL:'Water resistance / crystal', navSpecPRL:'Power reserve', navSpecVibL:'Frequency · jewels', navSpecCaseL:'Case', navSpecDialL:'Dial', navSpecStrapL:'Strap', navSpecFuncL:'Functions', nautSpecBraceL:'Bracelet', specPRL:'Power reserve', navSpecMoveV:'Breitling Cal. B01 in-house automatic chronograph · column wheel + vertical clutch · bidirectional rotor · COSC certified', navSpecPRV:'about 70 hours', navSpecVibV:'28,800 vph (4 Hz) · 47 jewels · 1/4-second chronograph', navSpecCaseV:'Stainless steel 43 mm · 13.69 mm thick · 22 mm lugs (18 mm strap) · screwed sapphire case back', navSpecWRV:'30 m (3 bar) / domed sapphire crystal with double AR coating', navSpecDialV:'Ice blue sunray dial · black slide-rule bezel (bidirectional) · 3 counters (30-min at 3, 12-hour at 6, seconds at 9) · date window in the 6 o’clock counter · Super-LumiNova', navSpecStrapV:'Stainless steel 7-row (seven-row) bracelet · double folding (butterfly) clasp', navSpecFuncV:'Hours, minutes, small seconds (9) · date (6) · chronograph (centre seconds, 30-min at 3, 12-hour at 6) · slide-rule rotating bezel', navDCCrown:'Crown 0/1/2', bbCatBezel:'Bezel · Timing', bbCatTime:'Crown · Time', bbCatLume:'Lume · Specs · Care', msHintBb:'Bezel · crown', ariaHotBbBezel:'Bezel (2 o’clock): short = elapsed time, long = align the 12 o’clock pip', ariaHotBbCrown:'Crown (3 o’clock): short = time setting, long = turn counter-clockwise', bbAdjBezel:'Rotating bezel', bbAdjCrown:'Crown', bbAdjWater:'Water resistance', bbAdjWaterV:'200 m (660 ft) diver', bbBezelTurn:'Bezel 1 click', bbCrownCCW:'Crown CCW', bbCrownCW:'Crown CW', bbReset:'Reset to Now', bbCrownCCWShort:'Crown CCW', bbCrownCWShort:'Crown CW', bbResetShort:'Reset to Now', bbAdjNote:'The bezel is unidirectional, 60 clicks counter-clockwise only (1 click = 6°, 1 minute = 1 click). Align the luminous pip inside the 12 o’clock triangle with the minute hand — the bezel graduation the minute hand points to is the elapsed time. The crown has two positions: 0 (locked / manual winding) and 1 (time). Tap 0 again to change between locked and unscrewed; at position 0 turn clockwise to wind, at position 1 use the turn buttons to set the time (the seconds hand hacks). The Black Bay 58 has no date window, so there is no date-setting position.', bbWarnTitle:'Always screw the crown fully to position 0', bbWarnBody:'200 m (660 ft) diver’s water resistance holds only while the screw-down crown is locked at position 0. Unlock counter-clockwise; to lock, press gently toward the case and turn clockwise slowly (never push hard). Do not operate the crown while wet or underwater. After sea water or swimming, rinse in fresh water and wipe with a microfibre cloth; clean the metal bracelet now and then with soapy water and a soft brush. Avoid hot steam from hot springs and saunas, chemicals and magnets. Tudor manual: always screw the crown down after use and have the watch serviced by an official retailer or Tudor service centre.', bbChk1T:'Crown lock check (screw-down)', bbChk1D:'Before cleaning or entering water, check the crown is locked at position 0', bbChk2T:'Fresh-water rinse (after sea water or swimming)', bbChk2D:'Rinse in fresh water to clear salt and sand from the bezel, then wipe with a microfibre cloth', bbChk3T:'Soapy water & soft brush (metal bracelet)', bbChk3D:'Tudor guide: clean the metal bracelet occasionally with soapy water and a soft brush, then wipe with a microfibre cloth', bbChk4T:'Regular service (official retailer / service centre)', bbChk4D:'Have the watch checked by an official Tudor retailer or a Tudor service centre', bbSpecTitle:'Black Bay Fifty-Eight (M79030N-0001 · Cal. MT5402) specs', bbSpecMoveV:'Tudor Manufacture Cal. MT5402 automatic · COSC-certified chronometer · approx. 70 h', bbSpecAccL:'Accuracy', bbSpecAccV:'COSC-certified chronometer (−4/+6 s per day)', bbSpecMatV:'Stainless steel 39 mm · approx. 11.9 mm thick · domed sapphire crystal', bbSpecWRL:'Water resistance · Lume', bbSpecWRV:'200 m (660 ft) · lume on snowflake hour hand, indices and bezel pip', bbSpecVibL:'Frequency · Jewels', bbSpecVibV:'28,800 vph (4 Hz) · 27 jewels · silicon balance spring', bbSpecEtcL:'Other', bbSpecEtcV:'Screw-down crown (Tudor rose) · unidirectional 60-minute bezel (black aluminium insert) · riveted steel bracelet · 20 mm lugs', carAdjNote:'Official guide order (Cal. TH20-00): at position 0 turn the crown clockwise several times to wind → pull to position 1 and turn clockwise to set the date → pull to position 2 and turn either way to set the time → push the crown fully home to position 0. A (2 o’clock) starts · stops, B (4 o’clock) resets only while stopped.', carMctlCrown:'Crown', carBtn0:'Pos 0', carBtn1:'Pos 1', carBtn2:'Pos 2', carCrownRot:'Rotate crown', carMA:'A · Start/Stop', carMB:'B · Reset', carWarnTitle:'Never use the pushers or crown in water (10 bar · 100 m)', carWarnBody:'100 m (10 bar) water resistance is guaranteed only with the crown pushed fully home at position 0. Never operate the chronograph pushers or the crown under water or while wet. After salt or chlorinated water, rinse in fresh water and dry with a soft cloth. The perforated calfskin strap dislikes water, cosmetics and sweat — let it air-dry and never dry it with heat. Avoid hot steam from spas and saunas, chemicals, strong magnetic fields (phones, speakers) and hard shocks. Have an overhaul every 5–6 years and a water-resistance test every 2 years at a TAG Heuer service centre.', carChk1T:'Crown pushed fully home to position 0 (100 m)', carChk1D:'Before water use or cleaning, confirm the crown is pushed fully in at position 0 — water resistance only holds when it is', carChk2T:'Leather strap care (water · sweat · cosmetics)', carChk2D:'Perforated calfskin — air-dry if wet, never heat or direct sun; take it off for swimming and saunas', carChk3T:'Water-resistance test (every 2 years · service centre)', carChk3D:'Gaskets age and corrode — have watches used in water tested every 2 years (official guide)', carChk4T:'Overhaul · regular service (every 5–6 years)', carChk4D:'Disassembly, cleaning, lubrication, adjustment, gasket replacement — service promptly if accuracy or behaviour changes', carSpecTitle:'Carrera Chronograph 39mm (CBS2210.FC6534 · Cal. TH20-00) specs', carSpecMoveV:'Cal. TH20-00 automatic in-house chronograph · column wheel + vertical clutch · bidirectional rotor', carSpecPRL:'Power reserve', carSpecPRV:'80 hours', carSpecVibL:'Frequency · jewels', carSpecVibV:'28,800 vph (4 Hz) · 33 jewels · 1/4-second chronograph', carSpecCaseL:'Case', carSpecCaseV:'Stainless steel 39mm · 13.9mm thick · 20.7mm lug width · screw-down sapphire case back', carSpecWRL:'Water resistance / crystal', carSpecWRV:'100m (10 bar) / domed sapphire crystal (double AR coating) · bezel-less glassbox', carSpecDialL:'Dial', carSpecDialV:'Black circular-brushed · black flange (60-sec/min track + tachymeter) · silver azurage 3 counters · beige Super-LumiNova', carSpecStrapL:'Strap', carSpecStrapV:'Black perforated calfskin · polished steel folding clasp (double safety push buttons)', carSpecFuncL:'Functions', carSpecFuncV:'Hours, minutes, small seconds (6) · date (12) · chronograph (centre seconds, 30-min counter at 3, 12-hour counter at 9) · international warranty 2 years + 3-year extension when registered with My TAG Heuer (5 years total)',
        colTitle:'Brands', colCountFmt:'{n} watches', colAll:'All', colFree:'Free', colWearing:'Wearing',
        toastDw:'DW-5600E-1 is the watch on your wrist now', msHintDw:'A·B·C·D buttons', catDwTime:'Time · Light', catDwAlarm:'Alarm · Signal', catDwTimer:'Timer · Stopwatch',
        ariaHotDwA:'A button (upper left · adjust): short = start/end setting, long = alarm & timer setting', ariaHotDwB:'B button (upper right · start/stop): short = start·stop·increment, long = flash alert', ariaHotDwBAlm:'B button (upper right · alarm mode): short·long = alarm·signal ON/OFF toggle', ariaHotDwBTmr:'B button (upper right · timer mode): short·long = start·stop', ariaHotDwBStw:'B button (upper right · stopwatch mode): short·long = start·stop', ariaHotDwBSet:'B button (upper right · setting): short = increment, long = fast increment', ariaHotDwC:'C button (lower left · mode): short = change mode·move setting item', ariaHotDwD:'D button (lower right · light): short = EL backlight, in setting toggles 12/24-hour',
        dwAdjModeL:'Mode', dwAdjSetL:'Setting item', dwAdjAlarmL:'Alarm · signal', dwAdjLightL:'EL backlight', dwDcModeL:'Mode (C)', dwDcModeAria:'Select mode',
        dwBtnA:'Adjust·Set', dwBtnB:'Start·+', dwBtnC:'Mode·Move', dwBtnD:'Light', dwBtnALong:'Long · Set', dwBtnBLong:'Long · Flash', dwBtnBLongAlm:'Long · Alarm·Signal', dwBtnBLongTmr:'Long · Start/Stop', dwBtnBLongStw:'Long · Start/Stop', dwBtnBLongSet:'Long · Increment', dwReset:'Reset to now',
        dwAdjNote:'The G-SHOCK has no crown. ADJUST (A, upper left) starts and ends setting; MODE (C, lower left) changes mode or moves the setting item. START/STOP (B, upper right) starts, stops and raises values (hold 2 s = flash alert); LIGHT (D, lower right) turns on the EL backlight for 2 s and toggles 12/24-hour during TIME setting.',
        dwMctlMode:'Mode', dwMBtnA:'A · Adjust/Set', dwMBtnB:'B · Start/Stop/+', dwMBtnC:'C · Mode/Move', dwMBtnD:'D · Light', dwMBtnALong:'A long · Alarm set/Timer reset', dwMBtnBLong:'B long · Flash', dwMBtnBLongAlm:'B long · Alarm·Signal', dwMBtnBLongTmr:'B long · Start/Stop', dwMBtnBLongStw:'B long · Start/Stop', dwMBtnBLongSet:'B long · Increment',
        dwWarnTitle:'Shock resistant · 20 bar (200m) water resistant', dwWarnBody:'20 bar (200 m) water resistance holds while all four buttons are pressed in — never press buttons underwater. Hot steam, sulfur and chemicals from spas, saunas and detergents damage the resin band and gaskets, so take the watch off before bathing. After sea water or swimming rinse in fresh water and dry with a soft cloth; clean the band gaps regularly.',
        dwChk1T:'20 bar water-resistance check (yearly)', dwChk1D:'Before entering water check all four buttons are pressed in — test water resistance after a hard shock',
        dwChk2T:'Fresh-water rinse · resin band wash', dwChk2D:'Rinse off sea water, sweat and dust in fresh water and wipe dry — no detergents or solvents',
        dwChk3T:'Battery check (CR2016 · about 2 years)', dwChk3D:'Replace the battery if the LCD dims or the backlight weakens — have the gasket replaced at a service centre',
        dwChk4T:'Mineral glass · resin case care', dwChk4D:'Avoid strong shocks, heat and direct sunlight; let the band breathe and wash it after long wear',
        dwSpecTitle:'DW-5600E-1 (Module 3229) specs', dwSpecShockL:'Shock resistance', dwSpecShockV:'Shock resistant (G-SHOCK structure)', dwSpecWrL:'Water resistance', dwSpecWrV:'20 bar (200 m)', dwSpecGlassL:'Glass', dwSpecGlassV:'Mineral glass', dwSpecCaseL:'Case / band', dwSpecCaseV:'Resin · 48.9 × 42.8 × 13.4 mm · 53 g', dwSpecAccL:'Accuracy', dwSpecAccV:'±15 s per month (20–25 °C)', dwSpecBatL:'Battery', dwSpecBatV:'CR2016 · approx. 2 years', dwSpecCalL:'Calendar', dwSpecCalV:'Full auto calendar (2000–2099)',
        searchPh:'Search model, brand, reference, caliber', searchEmpty:'No results found',
        statsNow:'Wearing now', statsRecent:'Recent wear & preview', statWear:'Worn', statView:'Preview', statsToday:'Today', statsWears:'Wears', statsEmpty:'No history yet. Wear a watch or open a preview from the collection.',
        navBrands:'Brands', navShowcase:'Showcase', navVault:'Vault', careBtn:'Care', tabCareGuide:'Care guide', ariaSheetCare:'Care sheet', ariaFav:'Add to favorites', ariaUnfav:'Remove from favorites',
        hdrBrandsSub:'BRAND COLLECTION', hdrSearchSub:'SEARCH', hdrVaultSub:'VAULT · FAVORITES · RECENT · STATS',
        bhomeTitle:'Brands', bhomeCount:'{b} brands · {m} models', bhomeLead:'Every major brand at a glance. Tap a brand to unfold all its models by line — live watches open straight in the showcase.',
        catAll:'All', catDiver:'Diver', catGmt:'GMT · Travel', catChrono:'Chronograph', catDress:'Dress · Classic', catGps:'GPS · Solar', catSport:'Sport', catPilot:'Pilot · Aviation',
        modelsUnit:'{n} models', moreBtn:'Show more', lessBtn:'Show less', liveTag:'LIVE', liveFree:'FREE', catalogTag:'INFO', catPending:'Info pending', catSourceLabel:'Source', catSourceLive:'In-app live showcase (model photos · official manual)', catSourceCatalog:'Public maker reference and caliber summary (photos and localized names pending)',
        favAdd:'Save', favAdded:'Saved', vaultFavTitle:'Favorites', vaultRecentTitle:'Recently viewed', vaultFavEmpty:'No favorites yet. Tap ☆ on a showcase or a catalog sheet to keep it here.', vaultRecentEmpty:'Nothing viewed yet.', vaultCount:'{f} saved · {r} recent',
        statsModels:'Models', statsLive:'Live', statsFav:'Saved',
        toastFavAdd:'Saved to favorites', toastFavDel:'Removed from favorites', statView:'Viewed', statsEmpty:'No history yet. Open a watch from the showcase.',
        catSheetNote:'A live showcase for this model is not ready yet. Its official reference and caliber are listed in the catalog.', catSheetLive:'Open in showcase', catSheetAria:'Catalog details',
        specBrandL:'Brand', specRefL:'Reference', specCalL:'Caliber', specLineL:'Collection', specCatL:'Category', specFuncL:'Movement · Signal', specWrOnly:'Water resistance', specCaseL:'Case', setBarSize:'Tab bar size', setCardSize:'Brand box size', sizeL1:'Very small', sizeL2:'Small', sizeL3:'Medium', sizeL4:'Large', sizeL5:'Very large', ptrPull:'Pull to refresh', ptrRelease:'Release to refresh', ptrRefresh:'Refreshing…'
      },
      ja: {
        soonAlarm:'通知は準備中です', soonSearch:'検索は準備中です', soonStats:'統計は準備中です', soonSettings:'設定は準備中です',
        infoToast:'Watch Box #07 · マットカーボン & ガンメタルチタン',
        lume:'夜光', lumeOn:'夜光 オン', adjust:'操作', guide:'ガイド', colActive:'着用中', colMine:'ブランド',
        dcShortLong:'短押し・長押し', dcCrownPull:'リューズを引く', adjHome:'ホームタイム', adjLocal:'ローカル (6時ダイヤル)', adjAlarm:'アラーム · DST', adjBattery:'バッテリー',
        dcTitle:'直接操作', f950Reset:'現在時刻に戻す', f950ResetToast:'端末の現在時刻・基本設定に戻しました', adjNote:'A・Bは短く押すと短押し、長く押すと長押しとして動作します。リューズは上の0〜2段ボタンで段数を選び、リューズ反時計回り・時計回りのボタンで回します。時計のB・リューズ・Aを直接押しても操作でき、時計のリューズを長押しすると時計回りに回転します。',
        spSlow:'遅い', spNormal:'普通', spFast:'速い', modeAuto:'自動デモ', modeManual:'直接操作', msHint:'A·B 短押し / 長押し',
        catSat:'衛星・時刻', catSet:'時計・設定', catMeasure:'計測・アラーム', catStatus:'状態・点検',
        tabDemo:'機能デモ', tabCare:'お手入れガイド', navHome:'ブランド', navSearch:'検索', navCollection:'ショーケース', navStats:'マイリスト', navSettings:'設定',
        crown0:'リューズ0段・基本', crown1:'リューズ1段・モード', crown2:'リューズ2段・都市',
        liveTitle:'リアルタイム時計作動中', livePill:'ライブ', liveCaption:'下のカテゴリから機能を選ぶか、時計右側のA・リューズ・Bを直接押してください。',
        capIdle:'上の機能カードを押すと、手順の説明がここに表示されます。',
        cityEmpty:'検索結果がありません', homeWord:'ホーム',
        proPrevEyebrow:'PRO コレクション プレビュー', proPrevTitle:'プレビュー', proPrevText:'5秒後にProロック案内が表示されます。', cancel:'キャンセル',
        proLockTitle:'Pro専用', proLockEyebrow:'PRO 専用コレクション', proLockText:'Proにアップグレードすると解放されるコレクションです。無料コレクションはF950とセイコー SPB143です。', close:'閉じる',
        toastF950:'現在着用中のF950です', toastSeiko:'現在着用中のセイコー SPB143です', alarmMonTitle:'アラームモニター', alarmMonCap:'アラームが鳴ります — 実際の音をプレビュー。', stepsWord:'ステップ',
       
        ariaLang:'言語を選択', ariaAlarm:'通知', ariaBack:'戻る', ariaInfo:'情報',
        ariaHotB:'Bボタン（2時）：短押し＝バッテリー、長押し＝GPS受信', ariaHotCrown:'リューズ（3時）：タップ＝段数切替', ariaHotA:'Aボタン（4時）：短押し＝受信結果、長押し＝高速時刻受信',
        ariaHotBezel:'ベゼル（2時方向）：短押し＝経過時間計測、長押し＝12時ピップ合わせ', ariaHotCrownSpb:'リューズ（3時）：短押し＝1段 日付合わせ、長押し＝2段 時刻合わせ',
        ariaLume:'夜光', ariaZoom:'時計の倍率', zoom1Title:'標準サイズ（1倍）', zoom125Title:'1.25倍（再タップで1×）', zoom15Title:'1.5倍（再タップで1×）',
        ariaSheetAdjust:'操作シート', ariaSheetGuide:'ガイドシート', handleTitle:'上下にドラッグして高さ調整',
        ariaPlay:'再生', ariaPause:'一時停止', ariaPrev:'前へ', ariaNext:'次へ', ariaReset:'ライブに戻る', ariaSpeed:'デモ速度',
        demoWord:'デモ', doneWord:'完了', localWord:'ローカル', homeDefault:'ソウル/東京', secUnit:'秒', statSync:'GPS 同期', statPowerSave:'パワーセーブ',
        citySearchPh:'都市コード・名前・UTCで検索 (TYO, ニューヨーク, +9)',
        careWarnTitle:'温泉・サウナ入浴時は着用禁止', careWarnBody:'10気圧防水ですが、硫黄成分と熱い蒸気は防水パッキンを劣化させます。入浴前には必ず外してください。',
        careColTitle:'マイリスト', wcNote:'時計を切り替えるとヘッダー・デモがその時計基準に変わります。', watchRolex:'ロレックス (予定)', watchAdd:'+ 時計を追加',
        wcNoteAdd:'時計追加スロットです。新しい時計を登録するとこの位置に入ります。', wcNoteEmpty:'このスロットはまだ空いています。時計を追加するときにここへ入ります（データ構造のみ準備済み）。', wcNoteF950:'現在はF950が1つ登録されています。追加スロットは次の時計用に空けてあります。',
        careLocalTitle:'6時ローカルタイム都市', careLocalHint:'デモにも反映',
        careCityTitle:'39都市ベゼルコード', careCityHint:'秒針位置＝秒', careCityMeta:'マニュアル p.36〜39の39タイムゾーン表に基づきます。コードのない地域は代表都市名で表示しています。',
        careChkTitle:'メンテナンスチェックリスト', careChkHint:'自動保存', exTag:'例', demoPill:'デモ', swUpdateReady:'新バージョン準備完了 — 戻ると適用されます', swUpdateNow:'今すぐ適用',
        chk1T:'毎月の日光充電（月2回）', chk1D:'窓辺で直射日光5〜6時間', chk2T:'GPS衛星の時刻・位置整合', chk2D:'GPS衛星受信で現地の時刻・位置を自動整合', chk3T:'チタンバンドのぬるま湯洗浄', chk3D:'汗・汚れを洗い流し、乾いた布で拭く',
        careLastDone:'前回完了', careNextDue:'次回目安', careOverdue:'(期限切れ)', careCycleWord:'周期', careDayUnit:'日', careYearUnit:'年', careNoRecord:'記録なし（チェックすると今日の日付が入ります）',
        specTitle:'CC4000-59E (Cal. F950) 仕様', specMoveL:'ムーブメント', specMoveV:'Cal. F950（未受信時 月差±5秒）', specRunL:'駆動時間', specRunV:'満充電で1.5年（パワーセーブ時5年）', specMatL:'素材・ガラス', specMatV:'スーパーチタン / サファイア', specCaseL:'ケース', specCaseV:'44.0mm・厚さ15.1mm', specWRL:'防水・重量', specWRV:'10気圧 (100m) / 約109g', specWRLGlass:'防水・ガラス', specWRLMag:'防水・耐磁', spbSpecWRL:'防水・夜光', adjPersistNote:'シートを閉じるか再読み込みすると練習値は初期化され、お手入れチェック・音設定などだけが保存されます。', carePersistNote:'練習値（日付・時刻・リューズ・残量）はシートを閉じるか再読み込みすると初期化され、お手入れチェック・音設定などだけが保存されます。', dateWarnContinue:'このまま変更', dateWarnCancel:'中止', dateWarnCancelled:'日付の変更を中止しました。', dateDangerTitle:'日付変更禁止時間帯',
        localPills:['ニューヨーク UTC-5','ロンドン UTC+0','パリ UTC+1','バンコク UTC+7','ロサンゼルス UTC-8','ハワイ UTC-10'],
        mCrownLabel:'リューズ', mCrownRot:'リューズ回転・モード', crownSeg0:'0段', crownSeg1:'1段', crownSeg2:'2段', crownSeg3:'3段', mRotateCCW:'リューズを反時計回りに回す', mRotateCW:'リューズを時計回りに回す',
        mAShort:'A 短押し', mBShort:'B 短押し', mALong:'A 長押し', mBLong:'B 長押し', mAB:'A＋B同時（ホーム・ローカル入替）', mCurLabel:'現在', mLogTitle:'操作ログ', mLogEmpty:'まだ操作はありません。リューズを引いてA・Bを押してみてください。', spbAdjBezel:'回転ベゼル', spbAdjDate:'日付', spbAdjCrown:'リューズ', spbAdjWater:'防水', spbAdjWaterV:'200m ダイバー', spbBezelTurn:'ベゼル1クリック', spbCrownPull:'リューズを引く', spbCrownCCW:'リューズ反時計回り', spbCrownCW:'リューズ時計回り', spbReset:'現在時刻に戻す', spbCrownCCWShort:'反時計回り', spbCrownCWShort:'時計回り', spbResetShort:'時刻復帰', spbSoundOn:'サウンド オン', spbSoundOff:'サウンド オフ', setSound:'サウンド', crownSegAria:'リューズの段', dstBadge:'夏時間 +1h', spbAdjNote:'ベゼルは反時計回りにのみ回る一方向120クリックです（1クリック＝3°、1分＝2クリック）。12時の夜光ピップ（マーク）を分針に合わせると、分針が指すベゼルの目盛りが経過時間です。リューズは上の0〜2段ボタンで段を選び（0段をもう一度押すとロック ↔ ねじ解除）、1・2段で回転ボタンを使って日付・時刻を調整します。0段の手巻き・ロックは時計回り、日付調整は反時計回りで、日付は午後9時〜午前1時（21:00〜01:00）に変えないでください。', spbCatBezel:'ベゼル・計測', spbCatTime:'リューズ・日付・時刻', spbCatLume:'夜光', spbCatSpec:'仕様・管理', ariaHotMoonA:'A プッシャー（2時）：クロノグラフ開始・停止', ariaHotMoonB:'B プッシャー（4時）：クロノグラフ リセット（停止中のみ）', ariaHotMoonCrown:'リューズ（3時）：0段 手巻き · 1段 時刻合わせ', moonCatChrono:'クロノグラフ', moonCatSet:'リューズ・設定', moonCatLume:'夜光', moonCatSpec:'仕様・管理', moonAdjChrono:'クロノグラフ', moonAdjPower:'パワーリザーブ', moonAdjCrownL:'リューズ', moonAdjCrown:'0段（位置1）・手巻き', moonAdjWaterV:'5 bar (50m)・ヘサライト', moonAdjWRL:'防水・風防', moonDCA:'開始/停止', moonDCB:'リセット', moonDCCrown:'リューズ 0/1段（位置1/2）', moonAdjNote:'A プッシャー（2時）は押すたびにクロノグラフを開始・停止します。B プッシャー（4時）は停止中のみゼロにリセットします（作動中は押さないでください）。リューズは0段（位置1）で時計回りに手巻き、1段（位置2）に引くとスモールセコンドが止まり時刻を合わせられます。', moonWarnTitle:'プッシャー・リューズは水中で操作しない（5 bar・50m）', moonWarnBody:'5 bar（50m）防水はリューズが0段まで完全に押し込まれているときだけ保証されます。水中ではリューズとクロノグラフ プッシャーを絶対に操作しないでください。海水に触れた後は真水ですすぎ、金属ブレスレットは石けん水と柔らかい歯ブラシで洗って乾いた布で拭きます。熱い蒸気・硫黄・化学薬品を避け、年1回はオメガ正規サービスセンターで防水点検を受けてください。', moonChk1T:'防水点検（年1回・正規サービスセンター）', moonChk1D:'リューズが0段に収まっているか確認・パッキンの劣化や衝撃を点検', moonChk2T:'真水ですすぐ（海水の後）', moonChk2D:'海水・水泳の後は真水ですすぎ、乾いた布で拭く', moonChk3T:'ブレスレット洗浄（石けん水・歯ブラシ）', moonChk3D:'石けん水と柔らかい歯ブラシでケース・ブレスレットを洗い、乾いた布で乾燥', moonChk4T:'定期サービス（オーバーホール5〜8年）', moonChk4D:'オメガ正規サービスセンターで定期点検 — 使用環境により5〜8年ごと', moonSpecTitle:'Speedmaster Moonwatch Professional (3861) 仕様', moonSpecMoveV:'Cal. 3861 手巻き · コーアクシャル マスタークロノメーター', moonSpecPRL:'パワーリザーブ', moonSpecPRV:'最大50時間', moonSpecAccV:'METAS マスタークロノメーター 0/+5秒/日 · 耐磁性 15,000ガウス', moonSpecMatV:'スチール 42mm · 厚さ13.54mm · ヘサライトクリスタル · 134g', moonSpecWRV:'5 bar (50m) · クロノグラフ · スモールセコンド · タキメーター', moonSpecBraceL:'ブレスレット', moonSpecBraceV:'スチール 5列アーチ型リンク · コンフォート調整式フォールディングクラスプ · ラグ幅20mm', smpCatBezel:'ベゼル・計測', smpCatTime:'リューズ・時刻', smpCatLume:'夜光・仕様・管理', msHintSmp:'ベゼル・リューズ', ariaHotSmpBezel:'ベゼル（2時方向）：短押し＝経過時間、長押し＝12時ピップ合わせ', ariaHotSmpCrown:'リューズ（3時）：短押し＝時刻合わせ、長押し＝反時計回り回転', smpAdjBezel:'回転ベゼル', smpAdjDate:'日付', smpAdjCrown:'リューズ', smpAdjWater:'防水', smpAdjWaterV:'300m (1000ft) ダイバー', smpBezelTurn:'ベゼル1クリック', smpCrownCCW:'リューズ反時計回り', smpCrownCW:'リューズ時計回り', smpReset:'現在時刻に戻す', smpCrownCCWShort:'反時計回り', smpCrownCWShort:'時計回り', smpResetShort:'時刻復帰', smpAdjNote:'ベゼルは反時計回りにのみ回る一方向60クリックです（1クリック＝6°、1分＝1クリック）。12時の三角形の中の夜光ピップを分針に合わせると、分針が指すベゼルの目盛りが経過時間です。リューズはスクリューダウン式で0段（ロック／手巻き）・1段（日付）・2段（時刻）の3段です — 0段をもう一度押すとロック ↔ ねじ解除が切り替わり、0段で時計回りに回すと手巻き、1段で反時計回りに回すと日付、2段で回転ボタンを使って時刻（秒針停止）を調整します。10時位置の円錐形ヘリウム排出バルブは手動式（スクリューイン）で、通常のダイビングや水泳では常に締めたままにし、飽和ダイビングの減圧室での減圧過程でのみ緩めます。', smpWarnTitle:'リューズは必ず0段まで締めてください', smpWarnBody:'300m（1000ft）ダイバー防水はスクリューダウン リューズが0段まで締まっているときだけ保たれます。ロック解除は反時計回り、ロックはケース側へ軽く押しながら時計回りにゆっくり締めます（力で押し込まないでください）。濡れた状態や水中ではリューズを操作しないでください。海水・水泳の後は真水ですすぎ、マイクロファイバー布で拭き、10時位置の円錐形ヘリウム排出バルブは手動式（スクリューイン）で、通常のダイビングや水泳では常に締めたままにし、飽和ダイビングの減圧室での減圧過程でのみ緩めます（緩めると赤い表示が見え、緩めた状態でも5 bar（50m）の防水は保たれますが、締めた状態で入水することをおすすめします）。温泉・サウナの熱い蒸気、化学薬品、強い磁場は避けます。オメガ公式説明書：使用後は必ずリューズを締め、定期点検はオメガ正規サービスセンターで受けます。', smpChk1T:'リューズのロック確認（スクリューダウン）', smpChk1D:'洗浄・入水の前にリューズが0段まで締まっているか確認', smpChk2T:'真水ですすぐ（海水・水泳の後）', smpChk2D:'真水ですすいでベゼルの塩・砂を落とし、マイクロファイバー布で拭く', smpChk3T:'手動ヘリウム排出バルブの確認（10時位置）', smpChk3D:'円錐形の手動式（スクリューイン）— 通常のダイビング・水泳では締めたまま、飽和ダイビングの減圧過程でのみ緩める。ダイビング後はベゼルとケースを真水ですすぐ', smpChk4T:'定期点検（オメガ正規サービスセンター）', smpChk4D:'オメガ正規サービスセンターで防水・ムーブメント点検を受ける', smpSpecTitle:'シーマスター ダイバー300M（210.30.42.20.01.001・Cal. 8800）仕様', smpSpecMoveV:'オメガ キャリバー8800 自動巻き・コーアクシャル・マスター クロノメーター（METAS）・約55時間', smpSpecAccL:'精度', smpSpecAccV:'マスター クロノメーター認定（METAS 0/+5秒/日）・15,000ガウス耐磁', smpSpecMatV:'ステンレススティール 42mm・厚さ13.56mm・ドーム型サファイアクリスタル・ブラックセラミック文字盤/ベゼル', smpSpecWRL:'防水・夜光', smpSpecWRV:'300m（1000ft）・2色スーパールミノバ（時針・インデックス・秒針ブルー／分針・ベゼルピップグリーン）', smpSpecVibL:'振動数・石数', smpSpecVibV:'25,200回/時（3.5 Hz）・35石・シリコン バランススプリング', smpSpecEtcL:'その他', smpSpecEtcV:'スクリューイン リューズ・一方向60クリック セラミックベゼル（ホワイトエナメル目盛）・10時位置 手動（円錐形）ヘリウム排出バルブ・6時位置 日付窓・スチールブレスレット・ラグ幅20mm・194g', moonMctlCrown:'リューズ', moonBtn0:'0段', moonBtn1:'1段', moonCrownRot:'リューズ回転', moonMA:'A・開始/停止', moonMB:'B・リセット', msHintMoon:'A・B プッシャー・リューズ', moonSpecWRL:'防水・機能', tabCareShort:'マイウォッチ', spbWarnTitle:'リューズは必ず0段まで締めてください', spbWarnBody:'200mダイバー防水はリューズが締まっているときだけ保たれます。ロック解除は反時計回り、ロックはケース側へ軽く押しながら時計回りにゆっくり締めます（力で押し込まないでください）。濡れた状態や水中ではリューズを操作しないでください。温泉・サウナの硫黄や熱い蒸気、石けんはパッキンを劣化させるため、入浴前には必ず外してください。海水や水泳の後は器に受けた真水に浸し、ベゼルの溝の塩・砂を落として乾いた布で拭いてください（水道水を強く当てないでください）。スマートフォンやスピーカーなど磁気製品からは5cm以上離してください。', spbChk1T:'回転ベゼルの洗浄（真水ですすぐ）', spbChk1D:'塩・砂・汚れを落とし、ベゼルを回して水分を切る', spbChk2T:'パッキン・防水点検', spbChk2D:'リューズねじ・ガスケットを確認し、必要ならオーバーホール', spbChk3T:'ブレスレットのぬるま湯洗浄', spbChk3D:'汗・塩分を洗い流し、乾いた布で拭く', spbChk4T:'オーバーホール点検（2〜3年ごと）', spbChk4D:'分解洗浄・給油・調整、ガスケットと防水性能の確認', spbSpecTitle:'SPB143 (6R35) 仕様', spbSpecMoveV:'Cal. 6R35 自動巻き（手巻き併用）・約70時間', spbSpecAccL:'精度', spbSpecAccV:'日差 +25〜−15秒（5〜35℃、装着時）', spbSpecMatV:'ステンレス 40.5×13.2mm / 曲面サファイア（内面無反射）', spbSpecWRV:'200m ダイバー（空気潜水用）/ ルミブライト インデックス・針・ベゼル', spbSpecVibL:'振動数・石数', spbSpecVibV:'21,600回/時（6振動/秒）・24石', spbSpecEtcL:'その他', spbSpecEtcV:'スクリューダウンリューズ・スクリューケースバック・180g・ラグ幅20mm', subAdjWaterV:'300m・トライロック', subAdjNote:'ベゼルは反時計回りにのみ回る一方向・60分目盛りです（1クリック＝3°）。12時の三角形の中の夜光カプセルを分針に合わせると、分針が進んだ分が経過時間です。リューズは上の0〜3段ボタンで段を選び、1・2・3段で回転ボタンを使って操作します。', subCatBezel:'ベゼル・計測', subCatTime:'リューズ・日付・時刻', subCatLume:'夜光', subCatSpec:'リューズ・管理', subWarnTitle:'リューズは必ず0段まで締めてください', subWarnBody:'300m（1,000ft）防水はリューズが0段に完全に締まっているときだけ保証されます。濡れているときや水中ではリューズを緩めないでください。海水に触れた後は必ず真水ですすいで塩・砂を洗い流し、洗浄の前にもリューズが締まっているか確認します。', subChk1T:'リューズのロック確認（トライロック）', subChk1D:'洗浄・入水の前にリューズが0段まで締まっているか確認', subChk2T:'海水後のすすぐ（真水）', subChk2D:'海水に触れた後は真水ですすいで塩・砂を落とす', subChk3T:'石けん水・やわらかいブラシで洗浄', subChk3D:'ケース・ブレスレットを石けん水とやわらかいブラシで時々洗い、マイクロファイバー布で拭く', subChk4T:'自己点検（6か月ごと推奨）', subChk4D:'防水・リューズの締まり・ブレスレットの状態を自分で確認（6か月ごと推奨）', subChk5T:'メーカー定期オーバーホール（約10年）', subChk5D:'ロレックスのFAQ案内：モデル・使用状況により約10年 — 正規販売店・サービスセンター点検', subSpecTitle:'サブマリーナー デイト（126610LN）仕様', subSpecMoveV:'Cal. 3235 自動巻き（両方向回転パーペチュアルローター）・約70時間', subSpecAccV:'スーパーレイティブ クロノメーター −2/+2秒/日（ケーシング後）', subSpecMatV:'オイスタースチール 41mm / サファイア＋サイクロップレンズ', subSpecWRL:'防水・夜光', subSpecWRV:'300m（1,000ft）/ クロマライト（青い夜光）', subSpecBezelL:'ベゼル・リューズ', subSpecBezelV:'セラクロム 60分一方向ベゼル（プラチナコーティング目盛り）・トライロック スクリューダウン リューズ', subSpecBraceL:'ブレスレット', subSpecBraceV:'オイスター 3分割ソリッドリンク・オイスターロック セーフティクラスプ＋ロレックス グライドロック（約2mm刻み・最大約20mm）', ariaHotCrownSub:'リューズ（3時）：短押し＝2段 日付合わせ、長押し＝3段 時刻合わせ', toastSeikoActive:'現在着用中のセイコー SPB143です', setEyebrow:'WATCH BOX', setTitle:'画面設定', setIconSize:'ボタン・文字サイズ', sizeSm:'小さめ', sizeMd:'普通', sizeLg:'大きめ', setLang:'言語',
        roCatCrown:'リューズ・日付・時刻', roCatSet:'日付・時刻', roCatLume:'夜光', roCatSpec:'仕様・管理', msHintRoyal:'リューズ 0・1・2・3段', ariaHotCrownRoyal:'リューズ（3時）：短押し＝次の段、長押し＝3段 時刻合わせ', roAdjPowerL:'パワーリザーブ', roAdjWaterV:'5 bar (50m)・サファイア', roDCCrown:'リューズ 0/1/2/3段', roAdjNote:'公式ガイドの順序：リューズを1段まで緩めて時計回りに30回巻く → 3段まで引き、秒針を止めて時計回りに日付が変わる瞬間（午前0時）を探して時刻を合わせる → 2段に戻し、時計回りに日付を合わせる（午後6時〜午前1時、18:00〜01:00 は日付を変えない） → 0段に押し込んで時計回りに締める。', roMctlCrown:'リューズ', roBtn0:'0段', roBtn1:'1段', roBtn2:'2段', roBtn3:'3段', roCrownRot:'リューズ回転', roWarnTitle:'ねじ込み式リューズは必ず0段まで締める（50m）', roWarnBody:'50m防水はねじ込み式リューズが0段まで完全に締まっているときだけ保証されます。濡れた状態や水中ではリューズを緩めたり操作しないでください。汗・海水・汚れは真水に濡らした柔らかい布やブラシで拭き、乾いた布で乾かします。温泉・サウナの熱い蒸気・硫黄・化学薬品を避け、磁気（スマートフォン・スピーカーなど）や強い衝撃も避けてください。定期点検はオーデマ ピゲ正規サービスセンターで。', roChk1T:'ねじ込み式リューズの0段ロック確認（50m）', roChk1D:'入水・洗浄の前にリューズをケース側へ押し込み、時計回りに最後まで締まっているか確認', roChk2T:'使用後のすすぎ・洗浄（真水）', roChk2D:'汗・汚れ・海水は真水に濡らした柔らかい布で拭き、ブレスレットは柔らかいブラシで洗って乾いた布で乾燥', roChk3T:'防水点検（年1回・正規サービスセンター）', roChk3D:'パッキン・リューズねじ・ケースバックの状態を点検 — オーデマ ピゲ正規サービスセンター', roChk4T:'オーバーホール・定期点検（5〜7年ごと）', roChk4D:'ムーブメントの分解洗浄・給油・調整、ケースの研磨・防水性能の確認 — 使用環境により短縮', roSpecWRL:'防水・ガラス', roSpecTitle:'ロイヤル オーク セルフワインディング 41mm（15510ST・Cal. 4302）仕様', roSpecMoveV:'Cal. 4302 自動巻き（セルフワインディング）・時・分・センターセコンド・日付', roSpecPRL:'パワーリザーブ', roSpecPRV:'最大70時間', roSpecVibL:'振動数・石数', roSpecVibV:'28,800回/時（4 Hz）・32石・部品数257', roSpecDiaL:'ムーブメントサイズ', roSpecDiaV:'直径32mm・厚さ4.9mm', roSpecMatL:'ケース', roSpecMatV:'ステンレススティール 41mm・厚さ10.5mm・反射防止サファイアクリスタル＆ケースバック・ねじ込み式リューズ', roSpecWRV:'50m（5 bar）/ サファイアクリスタル（表・裏、反射防止コーティング）', roSpecDialL:'文字盤', roSpecDialV:'「グランドタピスリー」ブルー ニュイ、ニュアージュ50・ホワイトゴールドのアワーマーカー＆ロイヤル オーク針（夜光塗装）', roSpecBraceL:'ブレスレット', roSpecBraceV:'ステンレススティール ロイヤル オーク ブレスレット・AP フォールディングクラスプ・保証2年',
        carCatChrono:'クロノグラフ', carCatCrown:'リューズ・日付・時刻', carCatLume:'夜光', carCatSpec:'仕様・管理', msHintCar:'A・B プッシャー・リューズ', ariaHotCarA:'Aプッシャー（2時）：クロノグラフ 開始・停止', ariaHotCarB:'Bプッシャー（4時）：クロノグラフ リセット', ariaHotCarCrown:'リューズ（3時）：0段 巻き上げ・1段 日付・2段 時刻', carAdjWaterV:'10 bar（100m）・サファイア', carDCA:'開始/停止', carDCB:'リセット', carDCCrown:'リューズ 0/1/2段', navCatChrono:'クロノ・ベゼル', navCatCrown:'リューズ・日付・時刻', navCatLume:'夜光・仕様・管理', msHintNav:'A・B プッシャー・リューズ・ベゼル', ariaHotNavA:'Aプッシャー（2時）：クロノグラフ 開始・停止', ariaHotNavB:'Bプッシャー（4時）：クロノグラフ リセット', ariaHotNavCrown:'リューズ（3時）：0段 巻き上げ・1段 日付・2段 時刻', navAdjWaterV:'3 bar（30m）・ドーム状サファイア・43mm', navDCA:'開始/停止', navDCB:'リセット', navBezelL:'ベゼル', navBezelCCWShort:'ベゼル ◀（反時計）', navBezelCWShort:'ベゼル ▶（時計）', navAdjNote:'ブライトリング公式説明書（Cal. B01・ナビタイマー B01 46/43/41）の順序：0段でリューズを時計回りに約40回巻きます（手巻き）→ 1段に引いて時計回りで日付合わせ → 2段に引いて、真夜零時に日付が送られる位置を基準に時刻合わせ → リューズを0段まで確実に押し込みます。A（2時）は開始・停止、B（4時）は停止状態でのみリセット。黒いスライドルール ベゼルは両方向に回ります（◀ ▶ ボタンまたはベゼルを直接ドラッグ）。', navMctlCrown:'リューズ', navBtn0:'0段', navBtn1:'1段', navBtn2:'2段', navCrownRot:'リューズ回転', navMA:'A・開始/停止', navMB:'B・リセット', navWarnTitle:'3 bar（30m）生活防水・濡れているときは操作しない', navWarnBody:'ブライトリング公式説明書では3 bar（30m）防水は水泳に適さないとされています。リューズ・プッシャー・回転ベゼルは水に濡れた状態・水中で操作せず、使用後はリューズを0段に完全に押し込んでください（ネジ込み式ではありません）。海水に触れた後は真水ですすぎ柔らかい布で拭き、温泉・サウナの熱い蒸気、化学薬品、強い磁場（スマホ・スピーカー）、強い衝撃を避けます。パッキンは2年ごとに交換、防水点検は年1回、サービスはブライトリング正規サービスセンターで受けます。作動温度は0〜50°Cです。', navChk1T:'濡れているときはリューズ・プッシャー・ベゼル操作禁止（3 bar・30m）', navChk1D:'30m生活防水 — 水泳・シャワー不可。濡れた手や水中でリューズ・プッシャー・ベゼルを操作しない', navChk2T:'使用後はリューズを0段まで完全に押し込む（ネジ込み式ではない）', navChk2D:'ナビタイマーのリューズはネジ込み式ではありません — 使用後は0段までしっかり押し込む', navChk3T:'パッキン交換2年・防水点検 年1回', navChk3D:'ブライトリング公式説明書：パッキンは2年ごとに交換、防水点検は年1回（正規サービスセンター）', navChk4T:'スチールブレスレットのケア（汗・ほこり）', navChk4D:'ときどき真水ですすぎ柔らかいブラシで洗って乾かす — 温泉の蒸気や化学薬品は避ける', navSpecTitle:'ナビタイマー B01 クロノグラフ 43（AB0138241C1A1・Cal. B01）仕様', navAdjSpecL:'防水・仕様', navSpecWRL:'防水 / 風防', navSpecPRL:'パワーリザーブ', navSpecVibL:'振動数・石数', navSpecCaseL:'ケース', navSpecDialL:'文字盤', navSpecStrapL:'ストラップ', navSpecFuncL:'機能', nautSpecBraceL:'ブレスレット', specPRL:'パワーリザーブ', navSpecMoveV:'ブライトリング Cal. B01 自社製自動巻きクロノグラフ・コラムホイール＋バーティカルクラッチ・両方向ローター・COSC認定', navSpecPRV:'約70時間', navSpecVibV:'28,800回/時（4 Hz）・47石・クロノグラフ 1/4秒', navSpecCaseV:'ステンレススティール 43mm・厚さ13.69mm・ラグ幅22mm（ストラップ18mm）・スクリューバック サファイアケースバック', navSpecWRV:'30m（3 bar）／ドーム型サファイアクリスタル（両面反射防止コーティング）', navSpecDialV:'アイスブルー サンレイ文字盤・黒スライドルール ベゼル（両方向回転）・3カウンター（3時30分・6時12時間・9時秒）・6時カウンター内の日付窓・スーパールミノバ', navSpecStrapV:'ステンレススチール 7連ブレスレット・ダブルフォールディング（バタフライ）クラスプ', navSpecFuncV:'時・分・スモールセコンド（9時）・日付（6時）・クロノグラフ（中央秒・30分カウンター3時・12時間カウンター6時）・スライドルール回転ベゼル', navDCCrown:'リューズ 0/1/2段', bbCatBezel:'ベゼル・計測', bbCatTime:'リューズ・時刻', bbCatLume:'夜光・仕様・管理', msHintBb:'ベゼル・リューズ', ariaHotBbBezel:'ベゼル（2時方向）：短押し＝経過時間、長押し＝12時ピップ合わせ', ariaHotBbCrown:'リューズ（3時）：短押し＝時刻合わせ、長押し＝反時計回り回転', bbAdjBezel:'回転ベゼル', bbAdjCrown:'リューズ', bbAdjWater:'防水', bbAdjWaterV:'200m (660ft) ダイバー', bbBezelTurn:'ベゼル1クリック', bbCrownCCW:'リューズ反時計回り', bbCrownCW:'リューズ時計回り', bbReset:'現在時刻に戻す', bbCrownCCWShort:'反時計回り', bbCrownCWShort:'時計回り', bbResetShort:'時刻復帰', bbAdjNote:'ベゼルは反時計回りにのみ回る一方向60クリックです（1クリック＝6°、1分＝1クリック）。12時の三角形の中の夜光ピップを分針に合わせると、分針が指すベゼルの目盛りが経過時間です。リューズは0段（ロック／手巻き）と1段（時刻）の2段です — 0段をもう一度押すとロック ↔ ねじ解除が切り替わり、0段で時計回りに回すと手巻き、1段で回転ボタンを使って時刻（秒針停止・ハック）を調整します。日付窓のないノーデイトモデルなので、日付合わせの段はありません。', bbWarnTitle:'リューズは必ず0段まで締めてください', bbWarnBody:'200m（660ft）ダイバー防水はスクリューダウン リューズが0段まで締まっているときだけ保たれます。ロック解除は反時計回り、ロックはケース側へ軽く押しながら時計回りにゆっくり締めます（力で押し込まないでください）。濡れた状態や水中ではリューズを操作しないでください。海水・水泳の後は真水ですすぎ、マイクロファイバー布で拭き、金属ブレスレットは石けん水と柔らかいブラシでときどき洗ってください。温泉・サウナの熱い蒸気、化学薬品、磁気製品は避けます。チューダー公式説明書：使用後は必ずリューズを締め、定期点検は正規販売店・サービスセンターで受けます。', bbChk1T:'リューズのロック確認（スクリューダウン）', bbChk1D:'洗浄・入水の前にリューズが0段まで締まっているか確認', bbChk2T:'真水ですすぐ（海水・水泳の後）', bbChk2D:'真水ですすいでベゼルの溝の塩・砂を落とし、マイクロファイバー布で拭く', bbChk3T:'石けん水・柔らかいブラシで洗浄（金属ブレスレット）', bbChk3D:'チューダーの案内：金属ブレスレットは石けん水と柔らかいブラシでときどき洗い、マイクロファイバー布で拭く', bbChk4T:'定期点検（正規販売店・サービスセンター）', bbChk4D:'チューダー正規販売店またはチューダー サービスセンターで点検を受ける', bbSpecTitle:'ブラックベイ 58（M79030N-0001・Cal. MT5402）仕様', bbSpecMoveV:'チューダー マニュファクチュール Cal. MT5402 自動巻き・COSC クロノメーター認定・約70時間', bbSpecAccL:'精度', bbSpecAccV:'COSC 認定クロノメーター（−4/+6秒/日）', bbSpecMatV:'ステンレススティール 39mm・厚さ約11.9mm・ドーム型サファイアクリスタル', bbSpecWRL:'防水・夜光', bbSpecWRV:'200m（660ft）・スノーフレーク時針・インデックス・ベゼルピップ夜光', bbSpecVibL:'振動数・石数', bbSpecVibV:'28,800回/時（4 Hz）・27石・シリコン バランススプリング', bbSpecEtcL:'その他', bbSpecEtcV:'スクリューダウン リューズ（チューダー ローズ）・一方向60分ベゼル（ブラック アルミニウム インサート）・リベット スチール ブレスレット・ラグ幅20mm', carAdjNote:'公式説明書（Cal. TH20-00）の順序：0段でリューズを時計回りに数回回してぜんまいを巻く → 1段に引いて時計回りで日付合わせ → 2段に引いて左右どちらかに回して時刻合わせ → リューズを0段まで確実に押し込む。A（2時）は開始・停止、B（4時）は停止状態でのみリセット。', carMctlCrown:'リューズ', carBtn0:'0段', carBtn1:'1段', carBtn2:'2段', carCrownRot:'リューズ回転', carMA:'A・開始/停止', carMB:'B・リセット', carWarnTitle:'水中ではプッシャー・リューズを操作しない（10 bar・100m）', carWarnBody:'100m（10 bar）防水はリューズが0段に完全に押し込まれているときのみ保証されます。水中・濡れた状態でクロノグラフ プッシャーやリューズを操作しないでください。海水・塩素水に触れた後は真水ですすぎ、柔らかい布で拭きます。穴あきカーフレザーストラップは水・化粧品・汗に弱いため、濡れたら風通しの良い場所で自然乾燥させ、熱や直射日光は避けます。温泉・サウナの蒸気、化学薬品、強い磁場（スマホ・スピーカー）、衝撃を避け、オーバーホールは5〜6年ごと、防水点検は2年ごとにタグ・ホイヤー正規サービスセンターで受けます。', carChk1T:'リューズ0段 完全に押し込まれているか確認（100m）', carChk1D:'入水・洗浄の前に、リューズがケースに完全に押し込まれ0段であることを確認 — 防水はその状態でのみ有効', carChk2T:'レザーストラップのケア（水・汗・化粧品）', carChk2D:'穴あきカーフレザー — 濡れたら風通し良く自然乾燥、熱・直射日光は禁止。水泳・サウナでは外す', carChk3T:'防水点検（2年ごと・正規サービスセンター）', carChk3D:'パッキンは経年劣化・腐食する — 水を使う時計は2年ごとに防水点検（公式説明書）', carChk4T:'オーバーホール・定期整備（5〜6年周期）', carChk4D:'分解洗浄・給油・調整、防水パッキン交換 — 精度低下や異常を感じたら早めに点検', carSpecTitle:'カレラ クロノグラフ 39mm（CBS2210.FC6534・Cal. TH20-00）仕様', carSpecMoveV:'Cal. TH20-00 自動巻き自社製クロノグラフ・コラムホイール＋バーティカルクラッチ・両方向ローター', carSpecPRL:'パワーリザーブ', carSpecPRV:'80時間', carSpecVibL:'振動数・石数', carSpecVibV:'28,800回/時（4 Hz）・33石・クロノグラフ 1/4秒', carSpecCaseL:'ケース', carSpecCaseV:'ステンレススティール 39mm・厚さ13.9mm・ラグ幅20.7mm・スクリューバック サファイアケースバック', carSpecWRL:'防水 / 風防', carSpecWRV:'100m（10 bar）／ドーム型サファイアクリスタル（両面反射防止コーティング）・ベゼルなしのグラスボックス', carSpecDialL:'文字盤', carSpecDialV:'ブラック サーキュラーブラッシュ・ブラック フランジ（60秒・分目盛＋タキメーター）・シルバー アジュラージュ 3カウンター・ベージュ Super-LumiNova', carSpecStrapL:'ストラップ', carSpecStrapV:'ブラック パンチング カーフレザー・ポリッシュ スチール フォールディングクラスプ（ダブルプッシュ）', carSpecFuncL:'機能', carSpecFuncV:'時・分・スモールセコンド（6時）・日付（12時）・クロノグラフ（中央秒・30分カウンター3時・12時間カウンター9時）・国際保証2年＋My TAG Heuer登録で3年延長（計5年）',
        colTitle:'ブランド', colCountFmt:'{n}本', colAll:'すべて', colFree:'無料', colWearing:'着用中',
        toastDw:'現在着用中のG-SHOCK DW-5600E-1です', msHintDw:'A・B・C・D ボタン', catDwTime:'時刻・ライト', catDwAlarm:'アラーム・時報', catDwTimer:'タイマー・ストップウォッチ',
        ariaHotDwA:'A ボタン（左上・調整）：短押し＝設定の開始・終了、長押し＝アラーム・タイマー設定', ariaHotDwB:'B ボタン（右上・スタート/ストップ）：短押し＝開始・停止・値上げ、長押し＝フラッシュアラート', ariaHotDwBAlm:'B ボタン（右上・アラームモード）：短押し・長押し＝アラーム・時報 ON/OFF 切替', ariaHotDwBTmr:'B ボタン（右上・タイマーモード）：短押し・長押し＝開始・停止', ariaHotDwBStw:'B ボタン（右上・ストップウォッチモード）：短押し・長押し＝開始・停止', ariaHotDwBSet:'B ボタン（右上・設定中）：短押し＝値上げ、長押し＝高速値上げ', ariaHotDwC:'C ボタン（左下・モード）：短押し＝モード切替・設定項目の移動', ariaHotDwD:'D ボタン（右下・ライト）：短押し＝ELバックライト、設定中は12/24時間切替',
        dwAdjModeL:'モード', dwAdjSetL:'設定項目', dwAdjAlarmL:'アラーム・時報', dwAdjLightL:'ELバックライト', dwDcModeL:'モード (C)', dwDcModeAria:'モード選択',
        dwBtnA:'調整・設定', dwBtnB:'開始・増加', dwBtnC:'モード・移動', dwBtnD:'ライト', dwBtnALong:'長押し・設定', dwBtnBLong:'長押し・フラッシュ', dwBtnBLongAlm:'長押し・アラーム・時報切替', dwBtnBLongTmr:'長押し・開始/停止', dwBtnBLongStw:'長押し・開始/停止', dwBtnBLongSet:'長押し・値上げ', dwReset:'現在時刻に戻す',
        dwAdjNote:'G-SHOCK にリューズはありません。左上 ADJUST（A）で設定の開始・終了、左下 MODE（C）でモード切替や設定項目の移動をします。右上 START/STOP（B）は開始・停止・値上げ（2秒長押し＝フラッシュアラート）、右下 LIGHT（D）はELバックライト（2秒）で、TIME 設定中は12/24時間を切り替えます。',
        dwMctlMode:'モード', dwMBtnA:'A・調整/設定', dwMBtnB:'B・開始/停止/増加', dwMBtnC:'C・モード/移動', dwMBtnD:'D・ライト', dwMBtnALong:'A 長押し・アラーム設定/タイマーリセット', dwMBtnBLong:'B 長押し・フラッシュ', dwMBtnBLongAlm:'B 長押し・アラーム・時報切替', dwMBtnBLongTmr:'B 長押し・開始/停止', dwMBtnBLongStw:'B 長押し・開始/停止', dwMBtnBLongSet:'B 長押し・値上げ',
        dwWarnTitle:'耐衝撃・20気圧（200m）防水', dwWarnBody:'20気圧（200m）防水は4つのボタンが押し込まれている状態で保証されます。水中でボタンを押さないでください。温泉・サウナの熱い蒸気や硫黄、化学製品は樹脂バンドとパッキンを傷めるため、入浴前には必ず外してください。海水・水泳の後は真水ですすいで乾いた布で拭き、長く着用するときはバンドのすき間も定期的に洗ってください。',
        dwChk1T:'20気圧防水点検（年1回）', dwChk1D:'入水前に4つのボタンが押し込まれているか確認 — 強い衝撃の後は防水点検を推奨',
        dwChk2T:'真水ですすぐ・樹脂バンド洗浄', dwChk2D:'海水・汗・汚れは真水で流し乾いた布で拭く — 洗剤・有機溶剤は不可',
        dwChk3T:'電池点検（CR2016・約2年）', dwChk3D:'LCD が薄い・バックライトが暗いときは電池交換 — パッキンは正規サービスで同時交換',
        dwChk4T:'ミネラルガラス・樹脂ケースの手入れ', dwChk4D:'強い衝撃・高温・直射日光を避け、長く着用するときはバンドの通気と洗浄を',
        dwSpecTitle:'DW-5600E-1（Module 3229）仕様', dwSpecShockL:'耐衝撃', dwSpecShockV:'ショックレジスト（G-SHOCK 構造）', dwSpecWrL:'防水', dwSpecWrV:'20気圧（200m）', dwSpecGlassL:'ガラス', dwSpecGlassV:'ミネラルガラス', dwSpecCaseL:'ケース / バンド', dwSpecCaseV:'樹脂・48.9 × 42.8 × 13.4mm・53g', dwSpecAccL:'精度', dwSpecAccV:'月差 ±15秒（20〜25℃）', dwSpecBatL:'電池', dwSpecBatV:'CR2016・約2年', dwSpecCalL:'カレンダー', dwSpecCalV:'フルオートカレンダー（2000〜2099）',
        searchPh:'モデル・ブランド・型番・キャリバーで検索', searchEmpty:'検索結果がありません',
        statsNow:'現在着用中', statsRecent:'最近の着用・確認', statWear:'着用', statView:'プレビュー', statsToday:'今日', statsWears:'着用回数', statsEmpty:'まだ記録がありません。時計を着用するか、コレクションでプレビューを開いてみてください。',
        navBrands:'ブランド', navShowcase:'ショーケース', navVault:'マイリスト', careBtn:'管理', tabCareGuide:'お手入れガイド', ariaSheetCare:'管理シート', ariaFav:'お気に入りに追加', ariaUnfav:'お気に入りから削除',
        hdrBrandsSub:'ブランド コレクション', hdrSearchSub:'検索', hdrVaultSub:'保管庫 · お気に入り · 最近 · 統計',
        bhomeTitle:'ブランド', bhomeCount:'{b} ブランド · {m} モデル', bhomeLead:'主要ブランドを一覧で。ブランドを押すとライン別の全モデルが開き、実動作モデルはそのままショーケースで開きます。',
        catAll:'すべて', catDiver:'ダイバー', catGmt:'GMT・トラベル', catChrono:'クロノグラフ', catDress:'ドレス・クラシック', catGps:'GPS・ソーラー', catSport:'スポーツ', catPilot:'パイロット・アビエーション',
        modelsUnit:'{n} モデル', moreBtn:'もっと見る', lessBtn:'閉じる', liveTag:'実動作', liveFree:'無料', catalogTag:'詳細', catPending:'資料準備中', catSourceLabel:'出典', catSourceLive:'アプリ内の実動作ショーケース（実物写真・公式マニュアル準拠）', catSourceCatalog:'公開されたメーカー型番・キャリバー仕様の要約（写真・現地語名は準備中）',
        favAdd:'お気に入り', favAdded:'追加済み', vaultFavTitle:'お気に入り', vaultRecentTitle:'最近見た時計', vaultFavEmpty:'お気に入りはまだありません。ショーケースや図鑑の☆を押して保存してください。', vaultRecentEmpty:'最近見た時計はありません。', vaultCount:'お気に入り {f} · 最近 {r}',
        statsModels:'図鑑モデル', statsLive:'実動作', statsFav:'お気に入り',
        toastFavAdd:'お気に入りに追加しました', toastFavDel:'お気に入りから削除しました', statView:'閲覧', statsEmpty:'まだ記録がありません。ショーケースから時計を開いてみてください。',
        catSheetNote:'このモデルは実動作ショーケースを準備中です。公式の型番・キャリバー情報を図鑑として表示しています。', catSheetLive:'ショーケースで開く', catSheetAria:'図鑑の詳細',
        specBrandL:'ブランド', specRefL:'型番', specCalL:'キャリバー', specLineL:'ライン', specCatL:'カテゴリー', specFuncL:'駆動・受信', specWrOnly:'防水', specCaseL:'ケース', setBarSize:'タブバーのサイズ', setCardSize:'ブランドボックスのサイズ', sizeL1:'とても小さい', sizeL2:'小さい', sizeL3:'ふつう', sizeL4:'大きい', sizeL5:'とても大きい', ptrPull:'引いて更新', ptrRelease:'離して更新', ptrRefresh:'更新中…'
      }
    };
    const COL_NAMES = {
      ko: { f950:'F950', seiko:'SPB143', sub:'서브마리너', moon:'문워치', royal:'로열 오크', carrera:'까레라', dw5600:'G-SHOCK', pepsi:'GMT 펩시', snowflake:'스노우플레이크', nautilus:'노틸러스', tankmust:'탱크 머스트', markxx:'마크 XX', navitimer:'내비타이머', bb58:'BB58', smp300:'SMP300', overseas:'Overseas', reverso:'Reverso', longines:'줄루 타임' },
      en: { f950:'F950', seiko:'SPB143', sub:'Submariner', moon:'Moonwatch', royal:'Royal Oak', carrera:'Carrera', dw5600:'G-SHOCK', pepsi:'GMT Pepsi', snowflake:'Snowflake', nautilus:'Nautilus', tankmust:'Tank Must', markxx:'Mark XX', navitimer:'Navitimer', bb58:'BB58', smp300:'SMP300', overseas:'Overseas', reverso:'Reverso', longines:'Zulu Time' },
      ja: { f950:'F950', seiko:'SPB143', sub:'サブマリーナー', moon:'ムーンウォッチ', royal:'ロイヤル オーク', carrera:'カレラ', dw5600:'G-SHOCK', pepsi:'GMT ペプシ', snowflake:'スノーフレーク', nautilus:'ノーチラス', tankmust:'タンク マスト', markxx:'マーク XX', navitimer:'ナビタイマー', bb58:'BB58', smp300:'SMP300', overseas:'Overseas', reverso:'Reverso', longines:'ズールー タイム' }
    };
    const PRO_NAME = { ko:{sub:'서브마리너',moon:'문워치',royal:'로열 오크 15510ST',carrera:'까레라',pepsi:'GMT-Master II 펩시',snowflake:'스노우플레이크 SBGA211',nautilus:'노틸러스 5711/1A-010',tankmust:'탱크 머스트 라지 WSTA0041',markxx:'파일럿 워치 마크 XX IW328201',navitimer:'내비타이머 B01 크로노그래프 43'}, en:{sub:'Submariner 126610LN',moon:'Speedmaster Moonwatch',royal:'Royal Oak 15510ST',carrera:'Carrera Chronograph',pepsi:'GMT-Master II Pepsi',snowflake:'Snowflake SBGA211',nautilus:'Nautilus 5711/1A-010',tankmust:'Tank Must Large WSTA0041',markxx:'Pilot’s Watch Mark XX IW328201',navitimer:'Navitimer B01 Chronograph 43'}, ja:{sub:'サブマリーナー 126610LN',moon:'スピードマスター ムーンウォッチ',royal:'ロイヤル オーク 15510ST',carrera:'カレラ クロノグラフ',pepsi:'GMTマスターII ペプシ',snowflake:'スノーフレーク SBGA211',nautilus:'ノーチラス 5711/1A-010',tankmust:'タンク マスト ラージ WSTA0041',markxx:'パイロット・ウォッチ マーク XX IW328201',navitimer:'ナビタイマー B01 クロノグラフ 43'} };
    const STEP_FMT = {
      ko: (i, n, s) => `${i}/${n} 단계${s ? ' · ' + s : ''}`,
      en: (i, n, s) => `Step ${i}/${n}${s ? ' · ' + s : ''}`,
      ja: (i, n, s) => `ステップ ${i}/${n}${s ? ' · ' + s : ''}`
    };
    function stepLabel(i, n, s) { return (STEP_FMT[lang] || STEP_FMT.ko)(i, n, s || ''); }
    let lang = 'ko';
    try { const sv = localStorage.getItem('wb_lang'); if (sv && I18N[sv]) lang = sv; } catch (e) {}
    /* ══ v64 M2: 6종 공통 단일 소리 설정(wb_sound) — 야광 옆 1번 슬림 스피커 + 설정 스위치 + 기존 소리 버튼 100% 동기화 ══ */
    let soundOn = true;
    try { const svs = localStorage.getItem('wb_sound'); if (svs === '0' || svs === 'off') soundOn = false; } catch (e) {}
    let wbAudioCtx = null;
    function wbAudio() {
      try {
        if (!wbAudioCtx) wbAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (wbAudioCtx.state === 'suspended') wbAudioCtx.resume();
        return wbAudioCtx;
      } catch (e) { return null; }
    }
    function wbTone(freq, start, dur, type, gain) {
      const ctx = wbAudio(); if (!ctx) return;
      try {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || 'square'; o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(gain || 0.045, start); g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        o.connect(g); g.connect(ctx.destination); o.start(start); o.stop(start + dur + 0.02);
      } catch (e) {}
    }
    function syncSoundEngines() {
      if (typeof SPB !== 'undefined' && SPB && typeof SPB.setSound === 'function') SPB.setSound(soundOn);
      if (typeof SUB !== 'undefined' && SUB && typeof SUB.setSound === 'function') SUB.setSound(soundOn);
      if (typeof MOON !== 'undefined' && MOON && typeof MOON.setSound === 'function') MOON.setSound(soundOn);
      if (typeof RO !== 'undefined' && RO && typeof RO.setSound === 'function') RO.setSound(soundOn);
      if (typeof CAR !== 'undefined' && CAR && typeof CAR.setSound === 'function') CAR.setSound(soundOn);
      if (typeof NAV !== 'undefined' && NAV && typeof NAV.setSound === 'function') NAV.setSound(soundOn);
      if (typeof BB !== 'undefined' && BB && typeof BB.setSound === 'function') BB.setSound(soundOn);
      if (typeof SMP !== 'undefined' && SMP && typeof SMP.setSound === 'function') SMP.setSound(soundOn);
      if (typeof OVS !== 'undefined' && OVS && typeof OVS.setSound === 'function') OVS.setSound(soundOn);
      if (typeof REV !== 'undefined' && REV && typeof REV.setSound === 'function') REV.setSound(soundOn);
      if (typeof LNG !== 'undefined' && LNG && typeof LNG.setSound === 'function') LNG.setSound(soundOn);
      if (typeof DW !== 'undefined' && DW && typeof DW.setSound === 'function') DW.setSound(soundOn);
      if (typeof PEPSI !== 'undefined' && PEPSI && typeof PEPSI.setSound === 'function') PEPSI.setSound(soundOn);
      if (typeof SNOW !== 'undefined' && SNOW && typeof SNOW.setSound === 'function') SNOW.setSound(soundOn);
      if (typeof NAUT !== 'undefined' && NAUT && typeof NAUT.setSound === 'function') NAUT.setSound(soundOn);
      if (typeof TANK !== 'undefined' && TANK && typeof TANK.setSound === 'function') TANK.setSound(soundOn);
      if (typeof MARK !== 'undefined' && MARK && typeof MARK.setSound === 'function') MARK.setSound(soundOn);
    }
    function applySoundUI() {
      const sb = document.getElementById('soundBtn');
      if (sb) { sb.classList.toggle('on', soundOn); sb.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); }
      const sw = document.getElementById('setSoundSw');
      if (sw) { sw.classList.toggle('on', soundOn); sw.setAttribute('aria-checked', soundOn ? 'true' : 'false'); }
      /* v66 #20: SPB/Sub(v65)에 이어 Royal Oak 중복 소리 버튼(#roDcSound)도 제거 — 상단 1번 슬림 스피커·설정 스위치로 단일 통일 */
    }
    function setSoundOn(v, silent) {
      soundOn = !!v;
      try { localStorage.setItem('wb_sound', soundOn ? '1' : '0'); } catch (e) {}
      syncSoundEngines();
      applySoundUI();
      if (!silent && soundOn) f950Click('click');
    }
    function toggleSoundUI() { setSoundOn(!soundOn); }
    function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.ko[k] || k; }
    function tFeat(name) { return (lang !== 'ko' && FEATN[lang] && FEATN[lang][name]) || name; }
    function tProName(id, ko) { return (PRO_NAME[lang] && PRO_NAME[lang][id]) || ko; }
    function setLang(l) {
      if (!I18N[l]) return;
      lang = l;
      try { localStorage.setItem('wb_lang', l); } catch (e) {}
      const pop = document.getElementById('langPop'); if (pop) pop.classList.remove('open');
      applyLang();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function toggleLangPop() { const pop = document.getElementById('langPop'); if (pop) pop.classList.toggle('open'); if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */ }
    function applyLang() {
      try { document.documentElement.lang = lang; } catch (e) {} /* v40: :lang/스크린리더용 — 언어 전환 시 html lang 동기화 */
      document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
      document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
      document.querySelectorAll('[data-i18n-title]').forEach(el => { el.setAttribute('title', t(el.dataset.i18nTitle)); });
      const ph = document.getElementById('citySearch'); if (ph) ph.placeholder = t('citySearchPh');
      document.querySelectorAll('.lang-pop button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
      document.querySelectorAll('#uiLangSeg [data-lang-opt]').forEach(b => b.classList.toggle('active', b.dataset.langOpt === lang));
      if (typeof syncSpeedCycleUI === 'function') syncSpeedCycleUI();
      document.querySelectorAll('.col-item').forEach(el => { const n = el.querySelector('.col-name'); const id = el.dataset.id; if (n && COL_NAMES[lang] && COL_NAMES[lang][id]) n.textContent = COL_NAMES[lang][id]; });
      const csp = document.getElementById('crownStatePill'); if (csp) csp.textContent = t('crown' + crownStep);
      const ltx = document.querySelector('#lumeBtn .lume-tx'); if (ltx) ltx.textContent = lumeOn ? t('lumeOn') : t('lume');
      const pills = (I18N[lang] && I18N[lang].localPills) || I18N.ko.localPills;
      document.querySelectorAll('#cityPills .pill-tag').forEach((b, i) => { if (pills[i]) b.textContent = pills[i]; });
      const title = document.getElementById('demoTitle');
      const cap = demoCaption;
      if (activeDemoId) {
        const f = findFeature(activeDemoId);
        if (f && title) title.textContent = demoTitleText(f);
        if (cap) cap.textContent = capOf(activeDemoId, demoIndex);
        setLeftNote(stepLabel(demoIndex + 1, demoSteps.length, ''), f ? tFeat(f.name) : '');
        const st = demoSteps[demoIndex];
        if (st) modeBadge.textContent = 'MODE · ' + tMode(st.mode || 'TME');
        if (demoStepPill) setDemoPillText(demoStepPill.dataset.done === '1' ? t('doneWord') : demoPillWord());
      } else {
        if (title) title.textContent = t('liveTitle');
        if (cap) cap.textContent = t('capIdle');
        setLeftNote(t('livePill'), t('liveTitle'));
        if (demoStepPill) { demoStepPill.dataset.done = ''; setDemoPillText(t('livePill')); }
        if (interactMode !== 'manual') modeBadge.textContent = 'MODE · TME';
      }
      const badge = document.getElementById('hdrBadge'); if (badge) badge.textContent = document.body.classList.contains('view-guide') ? 'GUIDE' : (document.body.classList.contains('view-care') ? 'CARE' : 'ADJUST');
      updatePlayAria();
      if (typeof renderFeatGrid === 'function') renderFeatGrid();
      if (typeof renderCityList === 'function') renderCityList(document.getElementById('citySearch') ? document.getElementById('citySearch').value : '');
      if (typeof renderWatchSlots === 'function') renderWatchSlots();
      if (typeof renderCareMeta === 'function') renderCareMeta();
      if (typeof syncLocalUI === 'function') syncLocalUI();
      const wn = document.getElementById('wcNote'); if (wn) wn.textContent = t(wn.dataset.note || 'wcNote');
      if (interactMode === 'manual') {
        mStateLine();
        if (mCapRebuild) mCapRebuild(); else mCap(() => mCaption(mt('manualTitle'), mt('manualCap'))); /* v64 L2: 현재 동작 캡션 유지 */
        if (mLogLines.length) renderMLog(); else { const ml = document.getElementById('mLog'); if (ml) ml.textContent = t('mLogEmpty'); } /* v64 L3: 로그 줄 현재 언어로 재렌더 */
      }
      if (typeof applySoundUI === 'function') applySoundUI(); /* v64 M2: 소리 버튼 글씨 언어 반영 */
      if (typeof updateLiveClocks === 'function') updateLiveClocks();
      if (typeof refreshV37I18N === 'function') refreshV37I18N();
      if (typeof SPB !== 'undefined' && activeWatchId === 'seiko') SPB.onLang();
      if (typeof SUB !== 'undefined' && activeWatchId === 'sub') SUB.onLang();
      if (typeof MOON !== 'undefined' && activeWatchId === 'moon') MOON.onLang();
      if (typeof RO !== 'undefined' && activeWatchId === 'royal') RO.onLang();
      if (typeof CAR !== 'undefined' && activeWatchId === 'carrera') CAR.onLang();
      if (typeof NAV !== 'undefined' && activeWatchId === 'navitimer') NAV.onLang();
      if (typeof BB !== 'undefined' && activeWatchId === 'bb58') BB.onLang();
      if (typeof SMP !== 'undefined' && activeWatchId === 'smp300') SMP.onLang();
      if (typeof OVS !== 'undefined' && activeWatchId === 'overseas') OVS.onLang();
      if (typeof REV !== 'undefined' && activeWatchId === 'reverso') REV.onLang();
      if (typeof LNG !== 'undefined' && activeWatchId === 'longines') LNG.onLang();
      if (typeof DW !== 'undefined' && activeWatchId === 'dw5600') DW.onLang();
      if (typeof PEPSI !== 'undefined' && activeWatchId === 'pepsi') PEPSI.onLang();
      if (typeof SNOW !== 'undefined' && activeWatchId === 'snowflake') SNOW.onLang();
      if (typeof NAUT !== 'undefined' && activeWatchId === 'nautilus') NAUT.onLang();
      if (typeof TANK !== 'undefined' && activeWatchId === 'tankmust') TANK.onLang();
      if (typeof MARK !== 'undefined' && activeWatchId === 'markxx') MARK.onLang();
      if (typeof vcApplyAll === 'function') vcApplyAll(); /* v42: 언어가 바뀐 박스 글씨 세로 정중앙 재보정 */
    }
    /* 재생/일시정지 아이콘·aria 상태 (언어 반영) */
    function updatePlayAria() {
      const b = document.getElementById('playPauseBtn');
      if (!b) return;
      const paused = b.classList.contains('paused');
      const label = t(paused ? 'ariaPlay' : 'ariaPause');
      b.setAttribute('aria-label', label);
      b.setAttribute('title', label);
      b.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }
    function setPlayIcon(paused) {
      const b = document.getElementById('playPauseBtn');
      if (b) { b.classList.toggle('paused', !!paused); updatePlayAria(); }
    }
    /* v37: 테스트 기간 Pro 잠금 전부 해제 — 이 한 줄을 false로 바꾸면 Pro 과금 모드(서브마리너 5초 미리보기→잠금)로 복귀 */
    const DEV_UNLOCK_ALL = true;

    /* ── 상태 변수 ── */
    let speedMul = 1.0; // 1.6 느림, 1.0 보통, 0.5 빠름

    /* ── v22 추가 상태 ── */
    let interactMode = 'auto';     // 'auto' | 'manual'
    let handsFrozen = false;       // 파워 세이브 시연용
    let lumeOn = false;            // 야광 보기
    let activeWatchId = 'f950';    // 다중 시계 컬렉션

    /* ══════════════════════════════════════════════════════════════
       v66 #22 · v68 #22: 6종 ADJUST(조작) 공통 규칙표 — 선언이 아니라 실제 실행 분기가 읽는 단일 기준
       · hotspotInAdjust(kind, long, adjustOpen): 조작/수동 화면에서 사진 위 핫스팟을 눌렀을 때 실행할 1회 동작(시연 금지)
       · demoOnlyInGuide: true 이면 ADJUST 화면에서 자동 시연(startDemo) 금지 → 규칙표의 hotspotInAdjust 로 분기
       · dateDanger: 날짜 변경 금지 시간대 [시작시, 종료시) — 회전 전 경고 + 중단/계속 선택 (crownBy 가 직접 읽음)
       · swapModes: F950 A+B 홈·로컬 교체 허용 모드(0단 고정) (mPress 가 직접 읽음)
       · almToggleCrown: F950 알람 ON/OFF는 이 용두 단수에서만 (mCrown2Press ALM 이 직접 읽음 · 0단 A는 확인 전용)
       · setEntryLongA: F950 SET 보정 진입은 A 길게에서만 (mCrown2Press 가 직접 읽음)
       · leapStepDeg: F950 연·월 보정 윤년 눈금 간격(°·년) (F950_LEAP_STEP_DEG 가 직접 읽음)
       ══════════════════════════════════════════════════════════════ */
    const ADJUST_RULES = {
      f950:    { hotspotInAdjust: (kind, long) => { if (kind === 'A') { if (long) mManualFireLong('A'); else mManualShort('A'); } else if (kind === 'B') { if (long) mManualFireLong('B'); else mManualShort('B'); } else if (kind === 'Crown') { if (long) mRotate(1); else mSetCrown((mCrown + 1) % 3); } }, demoOnlyInGuide: true, swapModes: ['TME', 'LLI'], almToggleCrown: 2, setEntryLongA: true, leapStepDeg: 6 },
      seiko:   { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') SPB.bezelBy(1); else if (kind === 'crown') { if (long) SPB.crownBy(-1); else SPB.crownNext(); } }, demoOnlyInGuide: true, dateDanger: [21, 1] },
      sub:     { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') SUB.bezelBy(1); else if (kind === 'crown') { if (long) SUB.crownBy(-1); else SUB.crownNext(); } }, demoOnlyInGuide: true, dateDanger: [21, 1] },
      moon:    { hotspotInAdjust: (kind, long, adjustOpen) => { if (kind === 'A') MOON.manualTap('A'); else if (kind === 'B') MOON.manualTap('B'); else if (kind === 'Crown') { if (long && adjustOpen) MOON.manualRot(-1); else MOON.manualSetCrown(MOON.getState().crownPos === 0 ? 1 : 0); } }, demoOnlyInGuide: true },
      royal:   { hotspotInAdjust: (kind, long) => { if (long) RO.manualRot(1); else RO.manualSetCrown((RO.getState().crownPos + 1) % 4); }, demoOnlyInGuide: true, dateDanger: [18, 1] },
      carrera: { hotspotInAdjust: (kind, long, adjustOpen) => { if (kind === 'A') CAR.manualTap('A'); else if (kind === 'B') CAR.manualTap('B'); else if (kind === 'Crown') { if (long && adjustOpen) CAR.manualRot(1); else CAR.manualSetCrown((CAR.getState().crownPos + 1) % 3); } }, demoOnlyInGuide: true, dateDanger: [21, 3] },
      dw5600:  { hotspotInAdjust: (kind, long) => { if (long) DW.pressLong(kind); else DW.press(kind); }, demoOnlyInGuide: true },
      pepsi:   { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') PEPSI.bezelBy(long ? -1 : 1); else { if (long) PEPSI.crownBy(-1); else PEPSI.crownNext(); } }, demoOnlyInGuide: true },
      snowflake: { hotspotInAdjust: (kind, long) => { if (long) SNOW.crownBy(-1); else SNOW.crownNext(); }, demoOnlyInGuide: true, dateDanger: [21, 1] },
      nautilus: { hotspotInAdjust: (kind, long) => { if (long) NAUT.crownBy(-1); else NAUT.crownNext(); }, demoOnlyInGuide: true, dateDanger: [21, 0.5] },
      tankmust: { hotspotInAdjust: (kind, long) => { if (long) TANK.crownBy(1); else TANK.crownNext(); }, demoOnlyInGuide: true },
      markxx:   { hotspotInAdjust: (kind, long) => { if (long) MARK.crownBy(-1); else MARK.crownNext(); }, demoOnlyInGuide: true, dateDanger: [21, 3] },
      smp300:   { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') SMP.bezelBy(1); else if (kind === 'crown') { if (long) SMP.crownBy(-1); else SMP.crownNext(); } }, demoOnlyInGuide: true, dateDanger: [20, 2] },
      overseas: { hotspotInAdjust: (kind, long) => { if (long) OVS.crownBy(-1); else OVS.crownNext(); }, demoOnlyInGuide: true, dateDanger: [20, 2] },
      reverso:  { hotspotInAdjust: (kind, long) => { if (long) REV.crownBy(1); else REV.crownNext(); }, demoOnlyInGuide: true },
      longines: { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') LNG.bezelBy(long ? -1 : 1); else if (kind === 'crown') { if (long) LNG.crownBy(-1); else LNG.crownNext(); } }, demoOnlyInGuide: true },
      bb58:     { hotspotInAdjust: (kind, long) => { if (kind === 'bezel') BB.bezelBy(1); else if (kind === 'crown') { if (long) BB.crownBy(-1); else BB.crownNext(); } }, demoOnlyInGuide: true },
      navitimer: { hotspotInAdjust: (kind, long, adjustOpen) => { if (kind === 'A') NAV.manualTap('A'); else if (kind === 'B') NAV.manualTap('B'); else if (kind === 'Crown') { if (long && adjustOpen) NAV.manualRot(1); else NAV.manualSetCrown((NAV.getState().crownPos + 1) % 3); } }, demoOnlyInGuide: true, dateDanger: [21, 3] }
    };
    const F950_ADJUST_RULES = ADJUST_RULES.f950;
    function isAdjustSheetOpen() { return document.body.classList.contains('view-adjust'); }
    /* v68 #22: 규칙표 실행 헬퍼 — 6종 사진 위 핫스팟 분기는 이 헬퍼를 통해서만 규칙표를 읽는다 */
    function adjustRuleFor(watchId) { return ADJUST_RULES[watchId || activeWatchId] || null; }
    function adjustDemoAllowed(watchId) { const r = adjustRuleFor(watchId); return !(r && r.demoOnlyInGuide && isAdjustSheetOpen()); }
    function runAdjustHotspot(kind, long) {
      const r = adjustRuleFor();
      if (r && typeof r.hotspotInAdjust === 'function') r.hotspotInAdjust(kind, long, isAdjustSheetOpen());
    }
    function dateHourInDanger(hour, range) {
      if (!range) return false;
      return range[0] < range[1] ? (hour >= range[0] && hour < range[1]) : (hour >= range[0] || hour < range[1]);
    }
    /* v70 #1·#2 → v102: 날짜 변경 금지 시간대 공통 헴퍼 — 날짜 퀵셋이 있는 9종(SPB143·Submariner·Royal Oak·Carrera·Snowflake·Nautilus·Mark XX·Navitimer·Seamaster 300M) 모두
       규칙표(ADJUST_RULES[watchId].dateDanger)를 읽어 wbConfirm(계속 변경 / 중단) 모달로 통일한다.
       · 금지 시간대면 wbConfirm 을 띄우고 false 반환(호출한 쪽은 즉시 종료)
       · 안전한 시간대면 true 반환(호출한 쪽이 기존 경로로 날짜를 바꾼다)
       · '계속 변경'을 누르면 applyDate 실행 · #08 inert·Tab 트랩·Esc=중단·초점 복원은 wbConfirm 그대로 재사용 */
    function dateChangeGuard(watchId, hour, body, applyDate, onCancel) {
      const rule = ADJUST_RULES[watchId];
      if (rule && dateHourInDanger(hour, rule.dateDanger)) {
        wbConfirm(t('dateDangerTitle'), body, applyDate, () => { toast(t('dateWarnCancelled')); if (typeof onCancel === 'function') onCancel(); });
        return false;
      }
      return true;
    }

    /* ══════════════════════════════════════════════════════════════
       v63: 6종 LIVE 시계 전체 자동 복원 — 공통 이탈 함수
       · 시트 닫기 / 다른 시트로 이동 / 하단 탭 이동 / 설정 이동 / 다른 시계 전환 / 새로고침 때만 호출한다.
         (시트 안에 머물러 조작하는 동안에는 절대 호출하지 않는다 — 조작값 유지)
       · f950은 v60 leaveF950Interaction 그대로, 나머지 5종은 각 엔진의 resetLive / manualLeave로
         용두 0단(잠금)·베젤 0°·시각/날짜 오프셋 0·크로노 정지·리셋·야광 OFF·시연/수동 모드 종료를 복원한다.
       ══════════════════════════════════════════════════════════════ */
    function liveWatchModule(id) {
      if (id === 'seiko' && typeof SPB !== 'undefined' && SPB.ready) return SPB;
      if (id === 'sub' && typeof SUB !== 'undefined' && SUB.ready) return SUB;
      if (id === 'moon' && typeof MOON !== 'undefined' && MOON.ready) return MOON;
      if (id === 'royal' && typeof RO !== 'undefined' && RO.ready) return RO;
      if (id === 'carrera' && typeof CAR !== 'undefined' && CAR.ready) return CAR;
      if (id === 'dw5600' && typeof DW !== 'undefined' && DW.ready) return DW;
      if (id === 'pepsi' && typeof PEPSI !== 'undefined' && PEPSI.ready) return PEPSI;
      if (id === 'snowflake' && typeof SNOW !== 'undefined' && SNOW.ready) return SNOW;
      if (id === 'nautilus' && typeof NAUT !== 'undefined' && NAUT.ready) return NAUT;
      if (id === 'tankmust' && typeof TANK !== 'undefined' && TANK.ready) return TANK;
      if (id === 'markxx' && typeof MARK !== 'undefined' && MARK.ready) return MARK;
      if (id === 'navitimer' && typeof NAV !== 'undefined' && NAV.ready) return NAV;
      if (id === 'bb58' && typeof BB !== 'undefined' && BB.ready) return BB;
      if (id === 'smp300' && typeof SMP !== 'undefined' && SMP.ready) return SMP;
      if (id === 'overseas' && typeof OVS !== 'undefined' && OVS.ready) return OVS;
      if (id === 'reverso' && typeof REV !== 'undefined' && REV.ready) return REV;
      if (id === 'longines' && typeof LNG !== 'undefined' && LNG.ready) return LNG;
      return null;
    }
    function resetWatchToLive(watchId) {
      const id = watchId || activeWatchId;
      if (id === activeWatchId) wbConfirmCancelPending(); /* v68 #08: 시트 닫기·탭 이동·시계 전환 시 대기 중인 날짜 경고 취소 */
      if (id === 'f950') { leaveF950Interaction(); return; }
      const mod = liveWatchModule(id);
      if (!mod) return;
      /* 직접 조작(수동) 모드였으면 자동 모드로 되돌린다 — setInteractMode('auto')가 manualLeave()→resetLive()까지 수행 */
      if (id === activeWatchId && interactMode === 'manual') { setInteractMode('auto'); return; }
      /* 수동 모드 잔재(manualMode)까지 정리하고 각 엔진 기본값으로 복원 */
      if (typeof mod.manualLeave === 'function') mod.manualLeave(); else mod.resetLive();
    }
    /* 6종 LIVE 공통 이탈·복원 진입점 — 모든 이탈 경로(closeSheet·switchTab·openSettings·openSheet·setActiveWatch)가 이 함수 하나만 부른다 */
    function leaveActiveWatchInteraction() { resetWatchToLive(activeWatchId); }

    /* 다중 시계 컬렉션 (앞으로 추가할 시계 자리) */
    const WATCHES = [
      { id: 'f950', short: 'Attesa F950', brand: 'CITIZEN ATTESA', model: 'Cal. F950 · CC4000-59E', hero: 'ATTESA F950 · CC4000-59E', ready: true },
      { id: 'seiko', short: 'Seiko SPB143', brand: 'SEIKO PROSPEX', model: 'SPB143 · 6R35 Diver 200m', hero: 'PROSPEX SPB143 · 6R35', ready: true },
      { id: 'sub', short: 'Submariner 126610LN', brand: 'ROLEX', model: 'Submariner Date · 126610LN · 3235', hero: 'SUBMARINER 126610LN · 3235', ready: true },
      { id: 'moon', short: 'Speedmaster Moonwatch', brand: 'OMEGA', model: 'Speedmaster Moonwatch Professional · 310.30.42.50.01.001 · 3861', hero: 'SPEEDMASTER MOONWATCH · 3861', ready: true },
      { id: 'royal', short: 'Royal Oak 15510ST', brand: 'AUDEMARS PIGUET', model: 'Royal Oak Selfwinding 41mm · 15510ST.OO.1320ST.01 · 4302', hero: 'ROYAL OAK 15510ST · CAL. 4302', ready: true },
      { id: 'carrera', short: 'Carrera CBS2210', brand: 'TAG HEUER', model: 'Carrera Chronograph 39mm · CBS2210.FC6534 · TH20-00', hero: 'CARRERA GLASSBOX · TH20-00', ready: true },
      { id: 'dw5600', short: 'G-SHOCK DW-5600', brand: 'CASIO G-SHOCK', model: 'DW-5600E-1 · Module 3229 · Digital', hero: 'G-SHOCK DW-5600E-1 · 3229', ready: true },
      { id: 'pepsi', short: 'GMT-Master II 펩시', brand: 'ROLEX', model: 'GMT-Master II · 126710BLRO · 3285', hero: 'GMT-MASTER II 126710BLRO · 3285', ready: true },
      { id: 'snowflake', short: 'Snowflake SBGA211', brand: 'GRAND SEIKO', model: 'Heritage Snowflake · SBGA211 · 9R65 Spring Drive', hero: 'SNOWFLAKE SBGA211 · 9R65', ready: true },
      { id: 'nautilus', short: 'Nautilus 5711/1A-010', brand: 'PATEK PHILIPPE', model: 'Nautilus · 5711/1A-010 · Cal. 26-330 S C', hero: 'NAUTILUS 5711/1A-010 · 26-330 S C', ready: true },
      { id: 'tankmust', short: 'Tank Must Large', brand: 'CARTIER', model: 'Tank Must Large · WSTA0041 · High-autonomy quartz', hero: 'TANK MUST LARGE · WSTA0041', ready: true },
      { id: 'markxx', short: 'Pilot’s Watch Mark XX', brand: 'IWC SCHAFFHAUSEN', model: 'Pilot’s Watch Mark XX · IW328201 · Cal. 32111', hero: 'MARK XX IW328201 · CAL. 32111', ready: true },
      { id: 'navitimer', short: 'Navitimer B01 43', brand: 'BREITLING', model: 'Navitimer B01 Chronograph 43 · AB0138241C1A1 · Cal. B01', hero: 'NAVITIMER B01 43 · AB0138241C1A1', ready: true },
      { id: 'bb58', short: 'Black Bay 58', brand: 'TUDOR', model: 'Black Bay Fifty-Eight · M79030N-0001 · Cal. MT5402', hero: 'BLACK BAY FIFTY-EIGHT · M79030N-0001', ready: true },
      { id: 'smp300', short: 'Seamaster 300M', brand: 'OMEGA', model: 'Seamaster Diver 300M · 210.30.42.20.01.001 · Cal. 8800', hero: 'SEAMASTER DIVER 300M · 210.30.42.20.01.001', ready: true },
      { id: 'overseas', short: 'Overseas 4500V', brand: 'VACHERON CONSTANTIN', model: 'Overseas · 4500V/110A-B128 · Cal. 5100', hero: 'OVERSEAS 4500V/110A-B128 · CAL. 5100', ready: true },
      { id: 'reverso', short: 'Reverso Tribute', brand: 'JAEGER-LECOULTRE', model: 'Reverso Tribute Small Seconds · Q3978480 · Cal. 822/2', hero: 'REVERSO TRIBUTE SMALL SECONDS · Q3978480', ready: true },
      { id: 'longines', short: 'Spirit Zulu Time', brand: 'LONGINES', model: 'Spirit Zulu Time 42 · L3.812.4.63.6 · Cal. L844.4', hero: 'SPIRIT ZULU TIME 42 · L3.812.4.63.6', ready: true },
      { id: 'add', short: '+ 시계 추가', brand: '', model: '', ready: false }
    ];

    const hotA = document.getElementById('hotA');
    const hotCrown = document.getElementById('hotCrown');
    const hotB = document.getElementById('hotB');
    const hwGlowA = document.getElementById('hwGlowA');
    const hwGlowCrown = document.getElementById('hwGlowCrown');
    const hwGlowB = document.getElementById('hwGlowB');
    const crownStem = document.getElementById('crownStem');

    const hdrDot = document.getElementById('hdrDot');
    const hdrLiveTime = document.getElementById('hdrLiveTime');
    const digHM = document.getElementById('digHM');
    const digZone = document.getElementById('digZone');
    const localSummary = document.getElementById('localSummary');
    const almSummary = document.getElementById('almSummary');
    const dstSummary = document.getElementById('dstSummary');
    const modeBadge = document.getElementById('modeBadge');
    const crownStatePill = document.getElementById('crownStatePill');
    const demoTitle = document.getElementById('demoTitle');
    const demoStepPill = document.getElementById('demoStepPill');
    const lnStep = document.getElementById('lnStep');
    const lnTitle = document.getElementById('lnTitle');
    const lnBody = document.getElementById('lnBody');
    const demoCaption = {
      set textContent(v) { if (lnBody) lnBody.textContent = v; },
      get textContent() { return lnBody ? lnBody.textContent : ''; }
    };
    function setLeftNote(stepTxt, titleTxt) {
      if (lnStep) lnStep.textContent = stepTxt || '';
      if (lnTitle) lnTitle.textContent = titleTxt || '';
    }
    const playPauseBtn = document.getElementById('playPauseBtn');

    function pad2(n) { return String(n).padStart(2, '0'); }

    /* v41: 버튼 발광은 '데모 스텝 발광(hwLit)'과 '손가락 눌림(hwPress)'의 합집합 — 둘이 겹쳐도 서로 지우지 않는다.
       시계 위 핫스팟(A·B·용두) · SVG 글로우 링 · 라벨 배지(B/A) · 시트의 직접 조작 버튼(dcA/dcB/dcCrown) · 수동 패널 버튼이
       전부 같은 상태를 본다(직접 조작 시트에서 눌러도 시계 위 버튼이 함께 울린다). */
    let hwLit = null, hwPress = null;
    /* v56: 알약 라벨(.hw-tag[data-hot])은 짝 핫스팟(.hw-btn.lit)과 1:1로 같이 점등된다 */
    function syncHwTagLit() {
      document.querySelectorAll('.hw-tag[data-hot]').forEach((tag) => {
        const h = document.getElementById(tag.dataset.hot);
        tag.classList.toggle('lit', !!(h && h.classList.contains('lit')));
      });
    }
    function hwApply() {
      const on = { A: false, B: false, C: false };
      [hwLit, hwPress].forEach((w) => {
        if (!w) return;
        for (const ch of String(w)) if (on[ch] !== undefined) on[ch] = true;
      });
      /* v64 S1: F950 직접 조작에서 용두 1·2단이면 Crown 파생 상시 골드 ON (0단 복귀 시 해제) */
      if (activeWatchId === 'f950' && interactMode === 'manual' && mCrown > 0) on.C = true;
      if (hotA) hotA.classList.toggle('lit', on.A);
      if (hotB) hotB.classList.toggle('lit', on.B);
      if (hotCrown) hotCrown.classList.toggle('lit', on.C);
      if (hwGlowA) hwGlowA.classList.toggle('on', on.A);
      if (hwGlowB) hwGlowB.classList.toggle('on', on.B);
      if (hwGlowCrown) hwGlowCrown.classList.toggle('on', on.C);
      syncHwTagLit(); /* v56: F950 A·B·Crown 알약도 같은 점등 상태를 따른다 */
      const dA = document.getElementById('dcA'), dB = document.getElementById('dcB');
      if (dA) dA.classList.toggle('lit', on.A);
      if (dB) dB.classList.toggle('lit', on.B);
      /* v64 M1: F950 용두 세그 활성 버튼도 같은 골드 점등(용두 1·2단 상시 ON) */
      document.querySelectorAll('#f950DcCrownSeg button').forEach((b) => b.classList.toggle('lit', on.C && Number(b.dataset.dcrown) === mCrown && activeWatchId === 'f950' && interactMode === 'manual'));
      /* v45: 직접 조작 패널의 'A 짧게/A 길게'·'B 짧게/B 길게' 동시 점등 버그 제거 —
         패널 버튼(mctrl-press)은 여기서 data-hw(A/B)로 묶어 켜지 않는다. 누른 그 버튼 1개만 mBtnApply()가 1:1로 칠한다. */
    }
    let hwFlashTimer = null;
    function lightHardware(which) { if (hwFlashTimer) { clearTimeout(hwFlashTimer); hwFlashTimer = null; } hwLit = which || null; hwApply(); }
    function pressHardware(which) { hwPress = which || null; hwApply(); }
    /* v70 #4·#8: 기계식 5종 flashHot(700ms)와 같은 잔광 — 직접 조작 후 핫스팟이 700ms 뒤 꺼진다.
       · mPress(A·B) → 'A'/'B' · mRotate(용두 회전) → 'C' · 다음 시연 단계(lightHardware)나 복귀가 오면 대기 중인 잔광은 즉시 취소된다 */
    function flashHardware(which, ms) {
      if (hwFlashTimer) { clearTimeout(hwFlashTimer); hwFlashTimer = null; }
      hwLit = which || null; hwApply();
      hwFlashTimer = setTimeout(() => { hwFlashTimer = null; lightHardware(null); }, ms || 700);
    }

    /* ── v55 (#26): 시계가 보이는 화면(#tab-demo 활성 · 설정 모달 닫힘)일 때만 바늘을 그린다 ──
       브랜드/검색/보관함 탭·설정 모달에서는 rAF 루프·1초 타이머·시연 타이머를 멈춰
       숨은 초침 SVG transform 갱신이 0건이 되게 하고, 돌아오면 현재 시각 기준으로 1회 즉시 동기화한다. */
    function clockIsVisible() {
      try {
        if (typeof document !== 'undefined' && document.hidden) return false;
        const td = document.getElementById('tab-demo');
        if (!td || !td.classList.contains('active')) return false;
        const sm = document.getElementById('settingsModal');
        if (sm && sm.classList.contains('open')) return false;
        return true;
      } catch (e) { return true; }
    }
    let clockPausedHidden = false;
    function syncClockRunState(force) {
      const vis = clockIsVisible();
      if (!force && vis === !clockPausedHidden) return;
      clockPausedHidden = !vis;
      const engines = [SPB, SUB, MOON, RO, CAR, DW, PEPSI, SNOW, NAUT, TANK, MARK, NAV, BB, SMP, OVS, REV, LNG];
      if (!vis) {
        engines.forEach((e) => { if (e && typeof e.pause === 'function') e.pause(); });
        return;
      }
      engines.forEach((e) => { if (e && typeof e.resume === 'function') e.resume(); });
      updateLiveClocks();   /* 복귀 시 현재 시각 기준 1회 즉시 동기화 */
    }
    document.addEventListener('visibilitychange', () => { if (typeof syncClockRunState === 'function') syncClockRunState(); });
    /* v76(사용자 피드백) · v77 M10: 길게 누를 때 Android/iOS 컨텍스트 메뉴·복사 팝업은 조작 컨트롤에서만 차단,
       입력 필드·일반 설명·레퍼런스·스펙 표는 복사 가능하게 허용 */
    const WB_COPY_ALLOW_SEL = 'input, textarea, [contenteditable="true"], [data-selectable], .feat-desc, .ln-title, .ln-body, .cs-spec, .cs-note, .cs-name, .cs-line, .spec-table, .demo-caption, .left-note, .adj-note, .warn-box, .care-meta';
    document.addEventListener('contextmenu', (e) => {
      const t = e.target;
      if (t && t.closest && t.closest(WB_COPY_ALLOW_SEL)) return;
      e.preventDefault();
    }, { passive: false });

    /* 직접 시계 위 B(2시) / 용두(3시) / A(4시) — 짧게/길게 구분 */
    function bindHotspot(el, onShort, onLong, hw, onRepeat) {
      if (!el) return;
      let timer = null, longFired = false, pressed = false, repTimer = null, activePointerId = null;
      const stopRepeat = () => { if (repTimer) { clearInterval(repTimer); repTimer = null; } };
      const down = (e) => {
        /* v81 M80-04: 멀티터치 — 다른 포인터가 이미 눌린 상태면 두 번째 pointerdown 무시(타이머·반복 참조 덮어쓰기·중복 실행 방지) */
        if (activePointerId !== null) return;
        activePointerId = e.pointerId;
        e.preventDefault();
        pressed = true;
        longFired = false;
        el.classList.add('lit');
        if (hw) pressHardware(hw); /* v41: 시계 위 핫스팟·시트 버튼 어느 쪽을 눌러도 같은 버튼이 함께 울린다 */
        syncHwTagLit(); /* v56: 누른 핫스팟의 알약 라벨도 함께 점등 */
        timer = setTimeout(() => {
          longFired = true; onLong();
          /* v80 M78-04: 길게 누르는 동안 반복 동작(카시오 3229 'B를 누르고 있으면 숫자가 빠르게 증가') — onRepeat가 있는 버튼만 */
          if (typeof onRepeat === 'function') { stopRepeat(); repTimer = setInterval(() => { if (pressed) onRepeat(); }, 140); }
        }, 600);
      };
      const up = (e) => {
        /* v81 M80-04: 활성 포인터에서 온 pointerup 만 처리 */
        if (activePointerId === null || e.pointerId !== activePointerId) return;
        activePointerId = null;
        if (!pressed) return;
        pressed = false;
        el.classList.remove('lit');
        if (hw) pressHardware(null);
        syncHwTagLit();
        clearTimeout(timer); stopRepeat();
        if (!longFired) onShort();
      };
      const cancel = (e) => {
        /* v81 M80-04: 활성 포인터의 cancel/leave 만 정리 */
        if (activePointerId === null || (e && e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
        activePointerId = null;
        pressed = false;
        el.classList.remove('lit');
        if (hw) pressHardware(null);
        syncHwTagLit();
        clearTimeout(timer); stopRepeat();
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', cancel);
      el.addEventListener('pointerleave', cancel);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
      /* v66 #13: 키보드 Enter/Space의 기본 button click(detail===0)을 짧은 입력으로 — 포인터 입력과 중복 실행 금지 */
      el.addEventListener('click', (e) => {
        if (e.detail !== 0) return; /* 마우스·터치 클릭은 pointerdown/up 경로가 이미 처리 */
        e.preventDefault();
        el.classList.add('lit');
        setTimeout(() => el.classList.remove('lit'), 140);
        onShort();
      });
    }

    /* 시계 배율 및 팬(드래그) — 1x · 1.25x · 1.5x (기본 1x) */
    let watchZoom = 1, panX = 0, panY = 0;
    const ZOOM_STEPS = [1, 1.25, 1.5];
    const watchZoomWrap = document.getElementById('watchZoomWrap');
    const heroSection = document.querySelector('.hero-section');
    /* v54 (#30): 투명 누끼 여백 편차 보정 후 실제 케이스 지름 기준으로 기본 배율을 맞춘다
       - 쇼케이스(view-hero): 실물 케이스 mm 비율 그대로 (F950 44.0mm = 1.000, 문워치 42.0 = 0.955, 로얄오크·서브 41.0 = 0.932, SPB143 40.5 = 0.920, 까레라 39.0 = 0.886)
       - GUIDE · ADJUST: 6종 모두 같은 작업 크기(케이스 지름 1.0 통일) — 작은 시계도 1.25x 없이 큼직하게 조작·감상
       기준(이미지 좌표계, 1060px 캔버스) 실측 케이스 지름: F950 956 · SPB143 846 · Submariner 668 · Moonwatch 674 · Royal Oak 882 · Carrera 716 */
    const WATCH_CASE_D = { f950: 956, seiko: 846, sub: 668, moon: 674, royal: 882, carrera: 716, dw5600: 828, pepsi: 652, snowflake: 770, nautilus: 900, tankmust: 527, markxx: 810, navitimer: 700, bb58: 670, smp300: 842, overseas: 800, reverso: 603, longines: 830 };
    const WATCH_CASE_MM = { f950: 44.0, seiko: 40.5, sub: 41.0, moon: 42.0, royal: 41.0, carrera: 39.0, dw5600: 42.8, pepsi: 40.0, snowflake: 41.0, nautilus: 40.0, tankmust: 25.5, markxx: 40.0, navitimer: 43.0, bb58: 39.0, smp300: 42.0, overseas: 41.0, reverso: 27.4, longines: 42.0 };
    const WORK_CASE_TARGET = 850; /* GUIDE·ADJUST 공통 작업 크기(케이스 지름, 이미지 좌표계) */
    const WATCH_HERO_SCALE = {};
    const WATCH_WORK_SCALE = {};
    Object.keys(WATCH_CASE_D).forEach((k) => {
      WATCH_HERO_SCALE[k] = (WATCH_CASE_D.f950 * (WATCH_CASE_MM[k] / WATCH_CASE_MM.f950)) / WATCH_CASE_D[k];
      WATCH_WORK_SCALE[k] = WORK_CASE_TARGET / WATCH_CASE_D[k];
    });
    /* v90: 탱크 머스트는 GUIDE에서 왼쪽 설명(.left-note)과 왼쪽 브랑카르 사이 여유 간격 16px 이상을 확보한다.
       GUIDE 화면에서만 기본 배율 10% 축소 + 오른쪽 8px 미세 이동(히어로·ADJUST의 크기·위치는 그대로). */
    const TANK_GUIDE_SHRINK = 0.90;
    const TANK_GUIDE_SHIFT_X = 8;
    /* v99: 블랙 베이 58도 GUIDE에서 왼쪽 설명 ↔ 시계 외곽 16px 이상 확보 — 오른쪽 8px 미세 이동(배율은 그대로) */
    const BB58_GUIDE_SHIFT_X = 8;
    function watchGuideScale(id) {
      return id === 'tankmust' ? WATCH_WORK_SCALE.tankmust * TANK_GUIDE_SHRINK : 0;
    }
    function watchGuideShiftX(id) {
      if (id === 'bb58') return BB58_GUIDE_SHIFT_X;
      return id === 'tankmust' ? TANK_GUIDE_SHIFT_X : 0;
    }
    function watchBaseScale() {
      const guideView = document.body.classList.contains('view-guide');
      const workView = guideView || document.body.classList.contains('view-adjust');
      if (guideView) {
        const gs = watchGuideScale(activeWatchId);
        if (gs) return gs; /* v90 */
      }
      const tbl = workView ? WATCH_WORK_SCALE : WATCH_HERO_SCALE;
      return tbl[activeWatchId] || 1;
    }
    function applyZoomTransform() {
      const k = watchZoom * watchBaseScale();
      const gx = document.body.classList.contains('view-guide') ? watchGuideShiftX(activeWatchId) : 0; /* v90 */
      watchZoomWrap.style.transform = `translate(${panX + gx}px, ${panY}px) scale(${k})`;
      /* v56: 모델별 배율(k)을 라벨 알약에 역배율로 보정 → 6종 모두 화면 px 기준 동일 크기 */
      watchZoomWrap.style.setProperty('--tag-inv-scale', (1 / k).toFixed(5));
      watchZoomWrap.classList.toggle('zoomed', watchZoom > 1);
      if (heroSection) heroSection.classList.toggle('is-zoomed', watchZoom > 1);
    }
    /* v56: 알약 라벨(.hw-tag[data-hot])이 짝 핫스팟 원(.hw-btn)과 절대 겹치지 않도록 실측 후 오른쪽으로 밀어 맞춘다.
       기준 left%(data-base-left)는 390·360에서 8px 여백으로 튜닝되어 있고, 더 좁은 화면(320 등)에서
       원이 상대적으로 커져도 자동으로 여백을 확보한다. */
    function fitHwTags() {
      const wrap = watchZoomWrap;
      if (!wrap || !(document.body.classList.contains('view-guide') || document.body.classList.contains('view-adjust'))) return;
      const wr = wrap.getBoundingClientRect();
      if (!wr.width) return;
      document.querySelectorAll('.hw-tag[data-hot]').forEach((tag) => {
        if (tag.dataset.baseLeft === undefined) tag.dataset.baseLeft = String(parseFloat(tag.style.left) || 0);
        const baseLeft = parseFloat(tag.dataset.baseLeft);
        if (getComputedStyle(tag).display === 'none') return;
        const hot = document.getElementById(tag.dataset.hot);
        if (!hot) return;
        const hr = hot.getBoundingClientRect();
        const tr = tag.getBoundingClientRect();
        if (!hr.width || !tr.width) return;
        const baseCenter = wr.left + (baseLeft / 100) * wr.width;
        /* v76: 라벨-핫스팟 사이 간격을 15px로 통일 — 지시선(작대기)이 F950처럼 또렷하게 보이도록 */
        const TGAP = 15;
        if (tag.dataset.side === 'left') {
          /* v73: 왼쪽 버튼(A·C — G-SHOCK DW-5600) 라벨은 바깥 왼쪽에 붙인다 */
          const c = Math.max(6 + tr.width / 2, Math.min(baseCenter, hr.left - TGAP - tr.width / 2));
          tag.style.left = (((c - wr.left) / wr.width) * 100).toFixed(2) + '%';
          return;
        }
        const needShift = (hr.right + TGAP) - (baseCenter - tr.width / 2);
        const maxShift = Math.max(0, (window.innerWidth - 6) - (baseCenter + tr.width / 2));
        const shift = Math.min(Math.max(0, needShift), maxShift);
        tag.style.left = (shift > 0.05 ? baseLeft + (shift / wr.width) * 100 : baseLeft).toFixed(2) + '%';
      });
      if (typeof layoutHwLeaders === 'function') layoutHwLeaders();
    }

    /* ── v76: 하드웨어 지시선(작대기) 동적 배치 — 핫스팟 원 가장자리 → 라벨 배지 가장자리.
       모든 시계(F950 포함 12종)의 <line class="hw-leader" data-hot data-tag>를 실제 DOM 위치로 계산해
       화면 폭(390/360/320)과 라벨 자동 이동(fitHwTags) 뒤에도 각도·끝점이 정확히 붙는다. */
    function layoutHwLeaders() {
      if (!(document.body.classList.contains('view-adjust') || document.body.classList.contains('view-guide'))) return;
      const lines = document.querySelectorAll('line.hw-leader[data-hot][data-tag]');
      lines.forEach((ln) => {
        const svg = ln.ownerSVGElement; if (!svg || !svg.getScreenCTM) return;
        const stage = ln.closest('.watch-stage');
        if (stage && getComputedStyle(stage).display === 'none') return;
        const hot = document.getElementById(ln.dataset.hot);
        const tag = document.getElementById(ln.dataset.tag);
        if (!hot || !tag || getComputedStyle(tag).display === 'none') return;
        const hr = hot.getBoundingClientRect(), tr = tag.getBoundingClientRect();
        if (!hr.width || !tr.width) return;
        const ctm = svg.getScreenCTM(); if (!ctm) return;
        const inv = ctm.inverse();
        const toSvg = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(inv); };
        const hc = toSvg(hr.left + hr.width / 2, hr.top + hr.height / 2);
        const tc = toSvg(tr.left + tr.width / 2, tr.top + tr.height / 2);
        const dx = tc.x - hc.x, dy = tc.y - hc.y; const dist = Math.hypot(dx, dy); if (dist < 1) return;
        const ux = dx / dist, uy = dy / dist;
        const s = ctm.a || 1; /* 화면 CSS px / SVG 단위 */
        const rHot = (hr.width / 2) / s;            /* 핫스팟 원 반지름(SVG 단위) */
        const rx = (tr.width / 2) / s, ry = (tr.height / 2) / s; /* 배지 알약 반폭·반높이 */
        const tEdge = 1 / Math.sqrt((ux / rx) * (ux / rx) + (uy / ry) * (uy / ry));
        const gapStart = -0.10 * rHot;               /* 원 가장자리에서 살짝 안쪽(발광 위)부터 */
        const gapEnd = -0.06 * ry;                   /* 배지 가장자리에 살짝 걸치게 */
        const x1 = hc.x + ux * (rHot + gapStart), y1 = hc.y + uy * (rHot + gapStart);
        const x2 = tc.x - ux * (tEdge + gapEnd), y2 = tc.y - uy * (tEdge + gapEnd);
        if (Math.hypot(x2 - x1, y2 - y1) < 2) { ln.setAttribute('opacity', '0'); return; }
        ln.removeAttribute('opacity');
        ln.setAttribute('x1', x1.toFixed(1)); ln.setAttribute('y1', y1.toFixed(1));
        ln.setAttribute('x2', x2.toFixed(1)); ln.setAttribute('y2', y2.toFixed(1));
      });
    }
    /* 배율 구간에 맞춘 팬 한도: 1.25x ±39/±51px → 1.5x ±78/±103px */
    const ZOOM_MAX_PAN_X = 155, ZOOM_MAX_PAN_Y = 205;
    function clampPanToZoom() {
      if (watchZoom <= 1) { panX = 0; panY = 0; return; }
      const maxPanX = ZOOM_MAX_PAN_X * (watchZoom - 1);
      const maxPanY = ZOOM_MAX_PAN_Y * (watchZoom - 1);
      panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
      panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
    }
    function setWatchZoom(scale) {
      // 켜져 있는 배율(1.25x·1.5x)을 한 번 더 누르면 1x(기본 크기)로 복귀
      const next = (scale > 1 && watchZoom === scale) ? 1 : Math.max(1, scale);
      watchZoom = next;
      if (watchZoom <= 1) { panX = 0; panY = 0; }
      clampPanToZoom();
      document.querySelectorAll('.zoom-pill button').forEach(b => {
        b.classList.toggle('active', Number(b.dataset.zoom) === watchZoom);
      });
      applyZoomTransform();
    }
    (function initZoomPan() {
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
      const start = (e) => {
        if (watchZoom <= 1) return;
        if (typeof e.button === 'number' && e.button !== 0) return;
        /* v66 #18: 투명 입력막(.watch-hotspots) 전체를 막지 않고 실제 버튼(.hw-btn)과 베젤 링만 제외 → 확대 중 다이얼 어디서나 드래그 팬 */
        if (e.target && e.target.closest && e.target.closest('.hw-btn, #spbBezelG, #subBezelG, #pepsiBezelG, #bbBezelG, #smpBezelG')) return;
        dragging = true;
        sx = e.clientX; sy = e.clientY;
        ox = panX; oy = panY;
        watchZoomWrap.style.transition = 'none';
        watchZoomWrap.style.cursor = 'grabbing';
        try { watchZoomWrap.setPointerCapture(e.pointerId); } catch (err) {}
      };
      const move = (e) => {
        if (!dragging) return;
        if (e.cancelable) e.preventDefault(); /* v66 #18: 확대 드래그 중 스크롤·제스처 취소(pointercancel) 방지 */
        const maxPanX = ZOOM_MAX_PAN_X * (watchZoom - 1);
        const maxPanY = ZOOM_MAX_PAN_Y * (watchZoom - 1);
        panX = Math.max(-maxPanX, Math.min(maxPanX, ox + (e.clientX - sx)));
        panY = Math.max(-maxPanY, Math.min(maxPanY, oy + (e.clientY - sy)));
        applyZoomTransform();
      };
      const end = () => {
        if (!dragging) return;
        dragging = false;
        watchZoomWrap.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)';
        watchZoomWrap.style.cursor = '';
      };
      /* Pointer Events 하나로 터치·마우스(PC) 모두 확대 팬 지원 */
      watchZoomWrap.addEventListener('pointerdown', start);
      watchZoomWrap.addEventListener('pointermove', move);
      watchZoomWrap.addEventListener('pointerup', end);
      watchZoomWrap.addEventListener('pointercancel', end);
      watchZoomWrap.addEventListener('pointerleave', end);
    })();

    /* ── v38: 설정 모달 — 5단계 스텝 바 (아이콘 크기 · 하단바 크기 · 브랜드 박스 크기 1~5) ── */
    const UI_SIZE_KEY = 'wb_ui_size_v1';
    const BAR_SIZE_KEY = 'wb_bar_size_v1';
    const CARD_SIZE_KEY = 'wb_card_size_v1';
    const SIZE_MAX = 5;
    function normSizeLevel(v, fallback) {
      if (v === 'sm') return 2; if (v === 'md') return 3; if (v === 'lg') return 4; /* v37 3단계 저장값 마이그레이션 */
      const n = parseInt(v, 10);
      return (n >= 1 && n <= SIZE_MAX) ? n : fallback;
    }
    function applyUISize(v) {
      const lv = normSizeLevel(v, 3);
      document.documentElement.setAttribute('data-ui-size', String(lv));
      try { localStorage.setItem(UI_SIZE_KEY, String(lv)); } catch (e) {}
      return lv;
    }
    function setUISize(v) { const lv = applyUISize(v); if (typeof stepbarRender === 'function') stepbarRender('ui'); return lv; }
    function initUISize() {
      let v = 3;
      try { v = normSizeLevel(localStorage.getItem(UI_SIZE_KEY), 3); } catch (e) {}
      applyUISize(v);
    }
    function openSettings() {
      leaveActiveWatchInteraction(); /* v63: 설정으로 이동하면 6종 LIVE 전부 조작·시연 상태 자동 복원 */
      const m = document.getElementById('settingsModal');
      if (!m) return;
      document.querySelectorAll('#uiLangSeg [data-lang-opt]').forEach(b => b.classList.toggle('active', b.dataset.langOpt === lang));
      if (typeof stepbarRenderAll === 'function') stepbarRenderAll();
      m.classList.add('open');
      if (typeof vcApplyAll === 'function') vcApplyAll();
      if (typeof setNavActive === 'function') setNavActive(4); /* v35: 설정 모달을 여는 동안 하단 설정 탭(5번째) 골드 강조 */
      if (typeof syncClockRunState === 'function') syncClockRunState(); /* v55 (#26): 설정 모달 동안 초침 드로잉 정지 */
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84: 설정 모달도 히스토리 1단계 */
    }
    function closeSettings() {
      const m = document.getElementById('settingsModal');
      if (m) m.classList.remove('open');
      if (typeof syncNavToPane === 'function') syncNavToPane();
      if (typeof syncClockRunState === 'function') syncClockRunState(); /* v55 (#26): 복귀 시 1회 동기화 */
      if (typeof swFlushPendingUpdate === 'function') swFlushPendingUpdate();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    /* v51: ESC로 설정창(또는 열려 있는 브랜드 선택 시트) 닫기 */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' && e.key !== 'Esc') return;
      const sm = document.getElementById('settingsModal');
      if (sm && sm.classList.contains('open')) { closeSettings(); return; }
      const bp = document.getElementById('brandPicker');
      if (bp && bp.classList.contains('open') && typeof closeBrandPicker === 'function') closeBrandPicker();
    });
    initUISize();

    /* ══════════════════════════════════════════════════════════
       #07 3뷰 (히어로 / Adjust / Guide) · 컬렉션 바 · Pro 미리보기
       ══════════════════════════════════════════════════════════ */
    let toastTimer = null;
    function toast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
    }
    /* v110 #07: 모델 전환 시 이전 시계의 토스트가 화면·접근성 상태 영역에 남지 않도록
       텍스트·표시 클래스·타이머를 즉시 비우고 aria-live 를 초기 상태로 되돌린다 */
    function resetToast() {
      clearTimeout(toastTimer); toastTimer = null;
      const t = document.getElementById('toast');
      if (!t) return;
      t.setAttribute('aria-live', 'off');
      t.textContent = '';
      t.classList.remove('show');
      void t.offsetWidth;              /* 라이브 영역 갱신 강제 — 지운 텍스트가 안내되지 않도록 */
      t.setAttribute('aria-live', 'polite');
      t.setAttribute('aria-atomic', 'true');
    }
    /* v66 #08 · v68 #08: 날짜 변경 금지 시간대 사전 경고 모달 — 회전 전에 먼저 묻고 중단/계속을 고른다
       v68 #08: 열리면 '중단(취소)' 버튼으로 초점 이동 + 뒤쪽 화면(header/main/시트/기타 모달) inert 잠금
       · 모달 안에서 Tab/Shift+Tab 순환(포커스 트랩) · Esc = 중단 · 닫을 때 호출 버튼으로 초점 복원
       · 모달이 열린 동안 시계·모드·단수가 바뀌면 wbConfirmCancelPending() 이 대기 중인 날짜 변경을 취소 */
    let wbConfirmState = null;
    let wbConfirmInertNodes = [];
    function wbConfirmBackground() {
      return Array.from(document.body.children).filter(el => el.id !== 'wbConfirm' && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE' && el.tagName !== 'LINK');
    }
    function wbConfirmSetBackgroundLock(lock) {
      if (lock) {
        wbConfirmInertNodes = wbConfirmBackground().filter(el => !el.inert);
        wbConfirmInertNodes.forEach(el => { el.inert = true; });
      } else {
        wbConfirmInertNodes.forEach(el => { el.inert = false; });
        wbConfirmInertNodes = [];
      }
    }
    function wbConfirmFocusables() {
      const m = document.getElementById('wbConfirm');
      if (!m) return [];
      return Array.from(m.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
        .filter(el => !el.disabled && !el.hidden && el.getClientRects().length > 0);
    }
    function wbConfirmKeydown(e) {
      if (!wbConfirmState) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault(); e.stopPropagation();
        wbConfirmClose(false);
        return;
      }
      if (e.key === 'Tab') {
        const f = wbConfirmFocusables();
        if (!f.length) { e.preventDefault(); return; }
        const first = f[0], last = f[f.length - 1];
        const active = document.activeElement;
        const inside = !!active && f.indexOf(active) !== -1;
        if (!inside) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return; }
        if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      }
    }
    function wbConfirm(title, body, onOk, onCancel) {
      const m = document.getElementById('wbConfirm');
      if (!m) { if (onCancel) onCancel(); return; }
      if (wbConfirmState && wbConfirmState.onCancel) { try { wbConfirmState.onCancel(); } catch (e) {} }
      const ae = document.activeElement;
      const trigger = (ae && ae !== document.body && ae !== document.documentElement && !m.contains(ae)) ? ae : null;
      wbConfirmState = { onOk: onOk || null, onCancel: onCancel || null, trigger: trigger };
      const tt = document.getElementById('wbConfirmTitle'), bd = document.getElementById('wbConfirmBody');
      const ok = document.getElementById('wbConfirmOk'), cc = document.getElementById('wbConfirmCancel');
      if (tt) tt.textContent = title || '';
      if (bd) bd.textContent = body || '';
      if (ok) ok.textContent = t('dateWarnContinue');
      if (cc) cc.textContent = t('dateWarnCancel');
      m.classList.add('open');
      wbConfirmSetBackgroundLock(true);
      document.addEventListener('keydown', wbConfirmKeydown, true);
      /* v68 #08: 열리면 '중단(취소)' 버튼에 초점 이동 */
      if (cc) { try { cc.focus({ preventScroll: true }); } catch (e) { try { cc.focus(); } catch (e2) {} } }
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function wbConfirmClose(ok) {
      const m = document.getElementById('wbConfirm');
      if (m) m.classList.remove('open');
      document.removeEventListener('keydown', wbConfirmKeydown, true);
      wbConfirmSetBackgroundLock(false);
      const st = wbConfirmState; wbConfirmState = null;
      if (!st) return;
      /* v68 #08: 닫을 때 호출 버튼으로 초점 복원 (문맥 변경 취소 시에는 trigger = null 이라 복원하지 않음) */
      if (st.trigger && document.contains(st.trigger) && !st.trigger.inert) {
        try { st.trigger.focus({ preventScroll: true }); } catch (e) { try { st.trigger.focus(); } catch (e2) {} }
      }
      if (ok) { if (st.onOk) st.onOk(); } else if (st.onCancel) st.onCancel();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    /* v68 #08: 모달이 열린 동안 시계·모드·단수가 바뀌면 대기 중인 날짜 변경을 취소 */
    function wbConfirmCancelPending() {
      if (!wbConfirmState) return false;
      wbConfirmState.trigger = null;
      wbConfirmClose(false);
      return true;
    }

    const VIEW_CLASSES = ['view-hero', 'view-adjust', 'view-guide', 'view-care', 'view-list'];
    function resetWatchZoomToDefault() {
      watchZoom = 1; panX = 0; panY = 0;
      if (typeof watchZoomWrap !== 'undefined' && watchZoomWrap) watchZoomWrap.style.transition = '';
      document.querySelectorAll('.zoom-pill button').forEach(b => b.classList.toggle('active', Number(b.dataset.zoom) === 1));
      applyZoomTransform();
    }
    function setView(v) {
      VIEW_CLASSES.forEach(c => document.body.classList.remove(c));
      document.body.classList.add('view-' + v);
      /* v37: 앱 셸은 항상 100dvh 고정·루트 스크롤 0 (목록 탭만 내부 스크롤). 당겨서 새로고침/주소창 이동으로 하단바가 밀리지 않는다 */
      try {
        const de = document.documentElement;
        de.style.overscrollBehaviorY = 'none';
        de.style.overflowY = 'hidden';
        de.style.height = '';
        de.style.minHeight = '';
      } catch (e) {}
      /* v30: 홈(hero)에는 배율 컨트롤이 없으므로 hero로 돌아올 때는 항상 1x·팬 0으로 되돌린다 */
      if (v === 'hero') resetWatchZoomToDefault(); else applyZoomTransform(); /* v54 (#30): GUIDE·ADJUST 작업 크기로 즉시 반영 */
      if (v === 'guide' || v === 'adjust') fitHwTags(); /* v56: 라벨-핫스팟 겹침 0 보정 */
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84: 화면 전환 → 히스토리 상태 연동 */
    }

    /* ══ v84: 뒤로가기(안드로이드 제스처·브라우저 뒤로가기) → 홈(hero) 복귀 히스토리 연동 ══
       · 홈(hero·열린 오버레이 없음) = 기본 히스토리 엔트리 { wbView: 'hero' }
       · 홈이 아닌 화면(목록 탭·adjust/guide/care 시트·설정/도감/브랜드/Pro 모달·팝오버)은
         항상 홈 위 "1단계" 엔트리 하나만 유지한다: 이미 홈이 아니면 pushState 대신 replaceState 로 이름만 교체
         → 어느 화면에서든 뒤로가기 한 번이면 항상 홈(hero)으로 돌아온다(스택 중복 누적 없음).
       · UI 버튼으로 홈에 돌아오면(pop 없이) 쌓인 1단계 엔트리를 history.back() 으로 조용히 치운다
         → 홈에서 뒤로가기를 한 번 더 누르면 막지 않고 그대로 앱이 닫히거나 이전 페이지로 나간다.
       · popstate 가 홈 엔트리에 닿으면 앱을 닫지 않고 hero 화면으로 복귀(열린 오버레이·시트 닫기 포함). */
    const WB_HIST_OVERLAYS = [['settingsModal', 'settings'], ['proModal', 'pro'], ['brandPicker', 'brandPicker'], ['catalogSheet', 'catalog'], ['wbConfirm', 'confirm'], ['langPop', 'lang']];
    let wbHistHold = false;      /* popstate 처리 중 내부 전환의 재기록 방지 */
    let wbHistPendingBack = 0;   /* UI 복귀용으로 이미 건 history.back() 대기 수 */
    function wbHistoryOverlayName() {
      for (let i = 0; i < WB_HIST_OVERLAYS.length; i++) {
        const el = document.getElementById(WB_HIST_OVERLAYS[i][0]);
        if (el && el.classList.contains('open')) return WB_HIST_OVERLAYS[i][1];
      }
      return null;
    }
    function wbHistoryViewName() {
      const ov = wbHistoryOverlayName();
      if (ov) return ov;
      if (document.body.classList.contains('view-adjust')) return 'adjust';
      if (document.body.classList.contains('view-guide')) return 'guide';
      if (document.body.classList.contains('view-care')) return 'care';
      if (document.body.classList.contains('view-list')) {
        const p = document.querySelector('.tab-pane.active');
        return (p && p.id) ? p.id.replace(/^tab-/, '') : 'list';
      }
      return 'hero';
    }
    function wbHistoryIsHome() {
      return document.body.classList.contains('view-hero') && !wbHistoryOverlayName();
    }
    function wbHistoryStateView() {
      try {
        const st = history.state;
        return (st && typeof st === 'object' && typeof st.wbView === 'string') ? st.wbView : null;
      } catch (e) { return null; }
    }
    function wbHistorySync() {
      if (wbHistHold) return;
      try {
        const cur = wbHistoryStateView();
        if (wbHistoryIsHome()) {
          if (cur && cur !== 'hero') {
            if (!wbHistPendingBack) { wbHistPendingBack = 1; history.back(); }
          } else if (cur !== 'hero') {
            history.replaceState({ wbView: 'hero' }, '', location.href);
          }
          return;
        }
        const name = wbHistoryViewName();
        if (!cur) {
          /* 최초 진입: 홈 엔트리를 바닥에 깔고 현재 화면 1단계만 위에 쌓는다 (query/hash 그대로 보존) */
          history.replaceState({ wbView: 'hero' }, '', location.href);
          history.pushState({ wbView: name }, '', location.href);
        } else if (cur === 'hero') {
          history.pushState({ wbView: name }, '', location.href);
        } else if (cur !== name) {
          history.replaceState({ wbView: name }, '', location.href);
        }
      } catch (e) {}
    }
    /* 뒤로가기로 홈 엔트리에 도달했을 때: 앱을 닫지 않고 hero 복귀 + 열린 오버레이·시트 정리 */
    function wbHistoryGoHome() {
      wbHistHold = true;
      try {
        const lp = document.getElementById('langPop'); if (lp) lp.classList.remove('open');
        const sm = document.getElementById('settingsModal'); if (sm && sm.classList.contains('open') && typeof closeSettings === 'function') closeSettings();
        const bp = document.getElementById('brandPicker'); if (bp && bp.classList.contains('open') && typeof closeBrandPicker === 'function') closeBrandPicker();
        const pm = document.getElementById('proModal'); if (pm && pm.classList.contains('open') && typeof closeProModal === 'function') closeProModal();
        const cs = document.getElementById('catalogSheet'); if (cs && cs.classList.contains('open') && typeof closeCatalogSheet === 'function') closeCatalogSheet();
        if (typeof wbConfirmCancelPending === 'function') wbConfirmCancelPending();
        if (!wbHistoryIsHome()) {
          if (typeof cancelSheetMotion === 'function') cancelSheetMotion();
          isClosing = false;
          if (typeof switchTab === 'function') switchTab('demo'); /* setView('hero') + 하단 쇼케이스 탭 active + 줌 초기화 */
        }
      } finally { wbHistHold = false; }
      try { if (wbHistoryStateView() !== 'hero') history.replaceState({ wbView: 'hero' }, '', location.href); } catch (e) {}
    }
    window.addEventListener('popstate', (e) => {
      if (wbHistPendingBack) {           /* 우리가 건 history.back() 도착 — 현재 UI 기준으로 히스토리만 정합 */
        wbHistPendingBack = 0;
        wbHistorySync();
        return;
      }
      const st = e && e.state;
      const view = (st && typeof st === 'object' && typeof st.wbView === 'string') ? st.wbView : 'hero';
      if (view !== 'hero') return;       /* 앞으로가기 등 비-홈 엔트리 도달은 건드리지 않는다 */
      wbHistoryGoHome();
    });

    /* ── v31: 시계 위치·크기 부드러운 전환(FLIP) — 시트 열기 0.42s / 닫기 0.34s 와 같은 곡선으로 시계가 미끄러지듯 이동 ── */
    let watchMorphTimer = 0;
    let closingWatchRect = null;
    let closingWatchDur = 340;
    function captureWatchRect() {
      const w = document.getElementById('watchZoomWrap');
      return w ? w.getBoundingClientRect() : null;
    }
    function runWatchMorph(fromRect, dur, easing) {
      const w = document.getElementById('watchZoomWrap');
      const hs = document.querySelector('.hero-section');
      if (!w || !hs || !fromRect || !fromRect.width || !fromRect.height) return;
      const to = w.getBoundingClientRect();
      if (!to.width || !to.height) return;
      /* v54 (#30): 기본 배율(베이스 스케일)이 시계·화면마다 달라도 FLIP 이음새 없이 전환: 시작 = 이전 시각 폭 / 박스 폭, 끝 = 새 기본 배율 */
      const boxW = w.offsetWidth || to.width;
      const s1 = (typeof watchBaseScale === 'function' ? watchBaseScale() : 1) * watchZoom;
      const s0 = fromRect.width / boxW;
      const dx = (fromRect.left + fromRect.width / 2) - (to.left + to.width / 2);
      const dy = (fromRect.top + fromRect.height / 2) - (to.top + to.height / 2);
      if (Math.abs(s0 - s1) < 0.002 && Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      clearTimeout(watchMorphTimer);
      hs.classList.add('watch-morph');
      w.classList.add('is-morphing');
      w.style.transition = 'none';
      w.style.transformOrigin = '50% 50%';
      w.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0) scale(' + s0.toFixed(4) + ')';
      void w.offsetWidth;
      w.style.transition = 'transform ' + (dur / 1000).toFixed(3) + 's ' + (easing || 'cubic-bezier(0.22, 1, 0.36, 1)');
      w.style.transform = 'translate3d(0,0,0) scale(' + s1.toFixed(4) + ')';
      watchMorphTimer = setTimeout(() => {
        w.style.transition = '';
        w.style.transformOrigin = '';
        w.style.transform = '';
        w.classList.remove('is-morphing');
        hs.classList.remove('watch-morph');
        if (typeof applyZoomTransform === 'function') applyZoomTransform();
        if (typeof fitHwTags === 'function') fitHwTags(); /* v56 */
      }, dur + 70);
    }

    /* v28: 시트 열기/닫기 애니메이션 상태
       - sheetAnimToken: 열기/닫기/드래그가 겹쳐도 이전 rAF·transitionend 콜백이 무시되게 하는 토큰
       - isClosing: 내려가는 동안의 중복 닫기/열기 가드 */
    let sheetAnimToken = 0;
    let isClosing = false;
    let openingRaf = 0;
    let closingTimer = 0;
    const SHEET_CLOSE_MS = 340;

    function currentSheetName() {
      if (document.body.classList.contains('view-adjust')) return 'adjust';
      if (document.body.classList.contains('view-guide')) return 'guide';
      if (document.body.classList.contains('view-care')) return 'care';
      return null;
    }
    function sheetEl(name) {
      return document.getElementById(name === 'adjust' ? 'sheetAdjust' : (name === 'guide' ? 'sheetGuide' : (name === 'care' ? 'sheetCare' : '')));
    }

    /* 대기 중인 rAF·타이머·클래스·인라인 스타일을 모두 초기화 */
    function resetSheetMotion() {
      if (openingRaf) { cancelAnimationFrame(openingRaf); openingRaf = 0; }
      if (closingTimer) { clearTimeout(closingTimer); closingTimer = 0; }
      document.querySelectorAll('.sheet').forEach(el => {
        el.classList.remove('sheet-open', 'sheet-closing', 'dragging');
        el.style.transition = '';
        el.style.transform = '';
        el.style.animation = '';
      });
    }
    /* 탭 전환 등으로 시트를 애니메이션 없이 떠날 때 */
    function cancelSheetMotion() {
      sheetAnimToken += 1;
      isClosing = false;
      closingWatchRect = null;
      closingWatchDur = 340;
      resetSheetMotion();
    }

    function openSheet(name) {
      if (name !== 'adjust' && name !== 'guide' && name !== 'care') return;
      const sheet = sheetEl(name);
      if (!sheet) return;
      /* 이미 같은 시트가 열려 있으면 다시 올리지 않고 상태만 갱신 */
      const alreadyOpen = !isClosing && document.body.classList.contains('view-' + name) && sheet.classList.contains('sheet-open');
      /* v60: 조작 시트는 직접 조작 모드로 진입(용두·A·B가 실제 동작) — v63: 6종 공통 이탈로 통합 */
      const prevSheet = currentSheetName();
      /* v63: 시트를 옮길 때(조작↔가이드/관리) 6종 LIVE 전부 조작·시연 상태를 기기 기본값으로 자동 복원.
         이미 같은 시트가 열려 있으면(조작 중 재호출) 건드리지 않는다 — 조작값 유지 */
      if (!alreadyOpen && prevSheet && prevSheet !== name) leaveActiveWatchInteraction();
      if (activeWatchId === 'f950' && name === 'adjust') {
        if (activeDemoId || demoSavedState) resetToLive();
        if (interactMode !== 'manual') setInteractMode('manual');
      }
      /* v66 #15: 기계식 3종(문워치·로열 오크·까레라)은 조작 화면을 열 때 일부 감긴 잔량으로 시작 */
      if (!alreadyOpen && name === 'adjust') {
        const pm = liveWatchModule(activeWatchId);
        if (pm && typeof pm.practiceStart === 'function') pm.practiceStart();
      }
      if (!alreadyOpen) {
        const token = ++sheetAnimToken;
        isClosing = false;
        resetSheetMotion();
        const fromRect = captureWatchRect(); /* v31: hero의 시계 위치·크기를 먼저 기억 */
        setView(name);
        runWatchMorph(fromRect, 420, 'cubic-bezier(0.22, 1, 0.36, 1)'); /* 시트 상승과 동일한 타이밍·곡선 */
        /* 시작 프레임(translate3d(0,100%,0))을 먼저 페인트한 뒤 다음 프레임에 .sheet-open → 끊김 없는 상승 */
        void sheet.offsetWidth;
        openingRaf = requestAnimationFrame(() => {
          if (token !== sheetAnimToken || isClosing) return;
          openingRaf = requestAnimationFrame(() => {
            openingRaf = 0;
            if (token !== sheetAnimToken || isClosing) return;
            sheet.classList.add('sheet-open');
          });
        });
      }
      const badge = document.getElementById('hdrBadge');
      if (badge) {
        badge.textContent = name === 'adjust' ? 'ADJUST' : (name === 'guide' ? 'GUIDE' : 'CARE');
        badge.classList.toggle('guide', name !== 'adjust');
      }
      /* v37: 관리 시트 진입 시 39도시(로컬 타임)·체크리스트 최신 상태로 갱신 */
      if (name === 'care') {
        renderCityList(document.getElementById('citySearch') ? document.getElementById('citySearch').value : '');
        syncLocalUI(); renderCareMeta();
      }
      /* 기능 시연/가이드/관리 화면으로 복귀 시 공통 탭/하단 바 유지 */
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const td = document.getElementById('tab-demo'); if (td) td.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    /* 닫힘 애니메이션 완료 → 히어로로 전환하고 시트 상태 정리 */
    function finishSheetClose() {
      resetSheetMotion();
      isClosing = false;
      /* v63: 시트를 닫으면 6종 LIVE 전부 시연·조작을 정지하고 기기 현재 시간대 기본값으로 복원 */
      leaveActiveWatchInteraction();
      const fromRect = closingWatchRect;
      const dur = closingWatchDur;
      closingWatchRect = null;
      closingWatchDur = 340;
      setView('hero');
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const td = document.getElementById('tab-demo'); if (td) td.classList.add('active');
      if (typeof setNavActive === 'function') setNavActive(2); /* v37: 시트 닫힘 → 쇼케이스 탭 활성 */
      if (typeof swFlushPendingUpdate === 'function') swFlushPendingUpdate(); /* v55 (#27): 조작을 마치고 돌아오면 대기 중 새 버전 반영 */
      if (typeof syncClockRunState === 'function') syncClockRunState();
      if (fromRect) runWatchMorph(fromRect, dur, 'cubic-bezier(0.32, 0, 0.67, 0)'); /* 시트 닫힘과 같은 곡선으로 hero로 복귀 */
    }

    /* 시트를 아래(100%)로 부드럽게 내려 닫는다.
       - 버튼(←) 등에서 호출: 시트 위 0 → 100% (0.34s)
       - 드래그 후 호출(opts.fromDrag): 손가락이 놓은 위치에서 이어서 100%까지(opts.dur초) */
    function dismissSheet(sheet, opts) {
      opts = opts || {};
      if (!sheet || isClosing) return;
      const token = ++sheetAnimToken;
      isClosing = true;
      if (closingTimer) { clearTimeout(closingTimer); closingTimer = 0; }
      closingWatchRect = captureWatchRect(); /* v31: 닫힘 시작 시점의 시계 위치를 기억 → 닫힘이 끝나면 hero로 부드럽게 FLIP */
      const wasOpen = sheet.classList.contains('sheet-open');
      const dur = typeof opts.dur === 'number' ? Math.max(0.14, Math.min(0.5, opts.dur)) : SHEET_CLOSE_MS / 1000;
      closingWatchDur = Math.round(dur * 1000);
      sheet.classList.remove('dragging');
      sheet.classList.remove('sheet-open');
      sheet.classList.add('sheet-closing');
      if (typeof opts.dur === 'number') {
        sheet.style.transition = 'transform ' + dur.toFixed(2) + 's cubic-bezier(0.32, 0, 0.67, 0)';
      } else {
        sheet.style.transition = '';
      }
      sheet.style.transform = ''; /* .sheet-closing의 translate3d(0,100%,0)로 이동 */
      if (!wasOpen && !opts.fromDrag) { finishSheetClose(); return; } /* 아직 올라오기 전에 닫히면 즉시 정리 */
      const done = () => {
        if (token !== sheetAnimToken) return;
        if (closingTimer) { clearTimeout(closingTimer); closingTimer = 0; }
        sheet.removeEventListener('transitionend', onEnd);
        finishSheetClose();
      };
      const onEnd = (ev) => {
        if (ev.target !== sheet || ev.propertyName !== 'transform') return;
        done();
      };
      sheet.addEventListener('transitionend', onEnd);
      closingTimer = setTimeout(done, Math.round(dur * 1000) + 150);
    }

    function closeSheet() {
      const name = currentSheetName();
      if (!name) { finishSheetClose(); return; } /* 시트가 아닌 화면(예: care)에서 호출 시 기존처럼 즉시 히어로 */
      if (isClosing) return;
      dismissSheet(sheetEl(name));
    }
    /* v64 M1: #dcCrown 버튼 제거 → F950 용두 세그(#f950DcCrownSeg)가 mSetCrown 직접 호출 */
    /* v41: 가이드 '직접 조작' 패널의 A·B·용두 버튼도 누르는 동안 시계 위 해당 버튼이 함께 발광 */
    document.querySelectorAll('[data-hw]').forEach((b) => {
      const w = b.dataset.hw;
      const on = (e) => { if (e.pointerType === 'mouse' && e.button !== 0) return; pressHardware(w); };
      const off = () => { pressHardware(null); };
      b.addEventListener('pointerdown', on);
      b.addEventListener('pointerup', off);
      b.addEventListener('pointercancel', off);
      b.addEventListener('pointerleave', off);
    });

    /* v28: 반화면 시트 끌어 내려 닫기 — 핸들(및 시트 상단 여백) + 본문 최상단(scrollTop<=0)에서 아래로 당기면
       손가락을 1:1로 따라 내려오고, 임계치/속도 초과 시 이어서 부드럽게 닫힘 · 미달 시 제자리 복귀.
       위로 올리는 제스처는 일반 스크롤에 맡기고, 가로 스와이프(.cat-chips)·탭 클릭은
       방향 판정(|dy|>|dx|)과 잠금 최소 이동량(8px)으로 보호한다. */
    (function initSheetDrag() {
      const EDGE = 8;             /* 본문 드래그 잠금 최소 이동량(px) */
      const CLOSE_DIST = 110;     /* 이만큼 당기면 놓았을 때 닫힘 */
      const FLICK_VEL = 0.6;      /* px/ms — 빠르게 튕길 때 */
      const FLICK_MIN = 80;       /* 튕김 닫힘 최소 이동량(짧은 60px 당김은 항상 복귀) */

      const findScroll = (target, sheet) => {
        const out = [];
        let el = target;
        while (el && el !== sheet && el.nodeType === 1) {
          const cs = getComputedStyle(el);
          const oy = cs.overflowY;
          if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && el.scrollHeight > el.clientHeight + 1) out.push(el);
          el = el.parentElement;
        }
        return out;
      };
      const allAtTop = (els) => { for (let i = 0; i < els.length; i++) if (els[i].scrollTop > 0) return false; return true; };

      const setup = (sheet) => {
        if (!sheet) return;
        let active = false, dragging = false, fromHandle = false;
        let startX = 0, startY = 0, lastY = 0, lastT = 0, vel = 0, curDy = 0;
        let scrollEls = [];
        let dragToken = 0;
        let endTimer = 0;
        let springEnd = null;

        const clearInline = () => { sheet.style.transition = ''; sheet.style.transform = ''; sheet.style.animation = ''; };

        const begin = (x, y, isHandle, target) => {
          if (isClosing || !sheet.classList.contains('sheet-open')) return false;
          if (endTimer) { clearTimeout(endTimer); endTimer = 0; }
          if (springEnd) { sheet.removeEventListener('transitionend', springEnd); springEnd = null; }
          fromHandle = isHandle;
          if (!isHandle) {
            scrollEls = findScroll(target, sheet);
            if (!allAtTop(scrollEls)) return false;
          } else {
            scrollEls = [];
          }
          active = true; dragging = false;
          startX = x; startY = y; lastY = y; lastT = performance.now(); vel = 0; curDy = 0;
          dragToken = sheetAnimToken;
          return true;
        };

        /* 반환 true면 이번 터치무브는 시트 드래그가 소비(기본 스크롤·바운스 막기) */
        const move = (x, y) => {
          if (!active) return false;
          if (dragToken !== sheetAnimToken || isClosing) {
            active = false; dragging = false;
            sheet.classList.remove('dragging'); clearInline();
            return false;
          }
          const dy = y - startY, dx = x - startX;
          if (!dragging) {
            if (dy <= 0) {
              /* 위로 미는 제스처 → 일반 스크롤에 맡김 */
              if (dy < -EDGE || Math.abs(dx) > EDGE) active = false;
              return false;
            }
            if (!fromHandle) {
              if (dy < EDGE) return false;
              if (Math.abs(dx) > Math.abs(dy) * 0.9) { active = false; return false; } /* 가로 스와이프(.cat-chips) 보호 */
              if (!allAtTop(scrollEls)) { active = false; return false; }
            } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) { active = false; return false; }
            dragging = true;
            dragToken = sheetAnimToken;
            sheet.classList.add('dragging');
            sheet.style.transition = 'none';
            sheet.style.animation = 'none';
            lastY = y; lastT = performance.now(); vel = 0;
          }
          const now = performance.now();
          const dt = now - lastT;
          if (dt > 0) {
            const inst = (y - lastY) / dt;
            vel = vel * 0.35 + inst * 0.65;
            lastY = y; lastT = now;
          }
          curDy = Math.max(0, y - startY);
          sheet.style.transform = 'translate3d(0,' + curDy.toFixed(1) + 'px,0)';
          return true;
        };

        const springBack = () => {
          dragging = false;
          sheet.classList.remove('dragging');
          sheet.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
          sheet.style.transform = 'translate3d(0,0,0)';
          const after = () => {
            if (springEnd) { sheet.removeEventListener('transitionend', springEnd); springEnd = null; }
            if (endTimer) { clearTimeout(endTimer); endTimer = 0; }
            if (!dragging && !active) clearInline();
          };
          springEnd = (ev) => { if (ev.target === sheet && ev.propertyName === 'transform') after(); };
          sheet.addEventListener('transitionend', springEnd);
          endTimer = setTimeout(after, 470);
        };

        const finish = (cancelled) => {
          if (!active && !dragging) return;
          active = false;
          if (!dragging) return;
          dragging = false;
          if (dragToken !== sheetAnimToken || isClosing) { sheet.classList.remove('dragging'); clearInline(); return; }
          if (performance.now() - lastT > 90) vel = 0; /* 손을 멈춘 채 들면 속도 0 */
          const shouldClose = !cancelled && (curDy > CLOSE_DIST || (vel > FLICK_VEL && curDy > FLICK_MIN));
          if (!shouldClose) { springBack(); return; }
          /* 놓은 속도·남은 거리에 맞춰 내려가는 시간을 정한다 */
          const h = sheet.getBoundingClientRect().height || 480;
          const remain = Math.max(40, h + 60 - curDy);
          const speed = Math.max(0.5, Math.min(2.4, Math.abs(vel) || 0.9));
          const dur = Math.max(0.18, Math.min(0.34, remain / (speed * 1000)));
          dismissSheet(sheet, { fromDrag: true, dur: dur });
        };

        /* ── 터치: 핸들·시트 상단 여백·본문 최상단 모두 처리 ── */
        sheet.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) { active = false; return; }
          const target = e.target;
          if (!target || !target.closest) return;
          const body = target.closest('.sheet-body');
          const handle = target.closest('.sheet-handle');
          if (body && !sheet.contains(body)) return;
          if (handle && !sheet.contains(handle)) return;
          if (!body && !handle && target !== sheet) return; /* 핸들·본문 외(시트 상단 테두리 여백은 target===sheet) */
          const isHandle = !!handle || !body;
          const t = e.touches[0];
          begin(t.clientX, t.clientY, isHandle, target);
        }, { passive: true });

        sheet.addEventListener('touchmove', (e) => {
          if (!active) return;
          if (e.touches.length !== 1) { finish(true); return; }
          const t = e.touches[0];
          if (move(t.clientX, t.clientY)) {
            if (e.cancelable) e.preventDefault(); /* 배경·본문 스크롤 바운스와 겹치지 않게 */
          }
        }, { passive: false });

        sheet.addEventListener('touchend', () => { finish(false); }, { passive: true });
        sheet.addEventListener('touchcancel', () => { finish(true); }, { passive: true });

        /* ── 마우스(데스크톱): 핸들 드래그 ── */
        const handleEl = sheet.querySelector('.sheet-handle');
        if (handleEl) {
          handleEl.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'touch') return; /* 터치는 touch 이벤트로 일원화 */
            if (!begin(e.clientX, e.clientY, true, handleEl)) return;
            e.preventDefault();
            try { handleEl.setPointerCapture(e.pointerId); } catch (err) {}
            const onMove = (ev) => { if (move(ev.clientX, ev.clientY) && ev.cancelable) ev.preventDefault(); };
            const onUp = () => {
              handleEl.removeEventListener('pointermove', onMove);
              handleEl.removeEventListener('pointerup', onUp);
              handleEl.removeEventListener('pointercancel', onUp);
              finish(false);
            };
            handleEl.addEventListener('pointermove', onMove);
            handleEl.addEventListener('pointerup', onUp);
            handleEl.addEventListener('pointercancel', onUp);
          });
        }
      };
      setup(document.getElementById('sheetAdjust'));
      setup(document.getElementById('sheetGuide'));
      setup(document.getElementById('sheetCare'));
    })();

    /* v31: 커스텀 당겨서 새로고침(initPullToRefresh) 제거 — view-hero는 크롬/안드로이드 기본 네이티브 PTR 사용,
       시트 뷰(view-adjust/guide/care)는 CSS overscroll-behavior-y:none 으로 차단 */
    /* v31: SW 하이브리드 — HTML은 Network-First(배포 직후 한 번에 최신), 이미지·아이콘은 Cache-First(SWR, 깜빡임 0)
       v55 (#27): 새 SW가 제어권을 가져와도 GUIDE/ADJUST 직접 조작 중에는 바로 새로고침하지 않는다
       — 조용한 배너로만 알리고, 히어로(쇼케이스)로 돌아오거나 시트를 닫으면 그때 반영한다. */
    let swUpdatePending = false;
    let swReloading = false;
    function swIsBusyInteracting() {
      const has = (c) => document.body.classList.contains(c);
      if (has('view-guide') || has('view-adjust') || has('view-care')) return true; /* 가이드 시연·직접 조작 / 조작·관리 시트 */
      const ids = ['brandPicker', 'catalogSheet', 'settingsModal'];
      for (let i = 0; i < ids.length; i++) { const el = document.getElementById(ids[i]); if (el && el.classList.contains('open')) return true; }
      return false;
    }
    function swApplyUpdate() {
      if (swReloading) return;
      swReloading = true;
      try { window.location.reload(); } catch (e) {}
    }
    function showSwUpdateBar() {
      let bar = document.getElementById('swUpdateBar');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'swUpdateBar';
        bar.className = 'sw-update-bar';
        bar.setAttribute('role', 'status');
        bar.innerHTML = '<span class="swu-tx"></span><button type="button" class="swu-btn"></button>';
        bar.querySelector('.swu-btn').addEventListener('click', swApplyUpdate);
        document.body.appendChild(bar);
      }
      bar.querySelector('.swu-tx').textContent = t('swUpdateReady');
      bar.querySelector('.swu-btn').textContent = t('swUpdateNow');
      bar.classList.add('show');
    }
    function hideSwUpdateBar() { const bar = document.getElementById('swUpdateBar'); if (bar) bar.classList.remove('show'); }
    function swFlushPendingUpdate() {
      if (!swUpdatePending || swReloading) return;
      if (swIsBusyInteracting()) return;
      swUpdatePending = false;
      hideSwUpdateBar();
      setTimeout(swApplyUpdate, 140);
    }
    if ('serviceWorker' in navigator) {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || swReloading) return;
        if (swIsBusyInteracting()) { swUpdatePending = true; showSwUpdateBar(); return; } /* 조작 중 강제 리로드 방지 */
        swApplyUpdate();
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => { window.__wbSWReg = reg; }).catch(() => {});
    }

    /* ── 하단바 크기 (sm/md/lg · localStorage wb_bar_size_v1) ── */
    /* ── v38: 하단바 · 브랜드 박스 크기 5단계 (1~5 · 3=기본) · localStorage ── */
    function applyBarSize(v) {
      const lv = normSizeLevel(v, 3);
      document.documentElement.setAttribute('data-bar-size', String(lv));
      try { localStorage.setItem(BAR_SIZE_KEY, String(lv)); } catch (e) {}
      return lv;
    }
    function setBarSize(v) { const lv = applyBarSize(v); if (typeof stepbarRender === 'function') stepbarRender('bar'); return lv; }
    function initBarSize() {
      let v = 3;
      try { v = normSizeLevel(localStorage.getItem(BAR_SIZE_KEY), 3); } catch (e) {}
      applyBarSize(v);
    }
    function applyCardSize(v) {
      const lv = normSizeLevel(v, 3);
      document.documentElement.setAttribute('data-card-size', String(lv));
      try { localStorage.setItem(CARD_SIZE_KEY, String(lv)); } catch (e) {}
      if (typeof fitBrandWords === 'function') fitBrandWords();
      return lv;
    }
    function setCardSize(v) { const lv = applyCardSize(v); if (typeof stepbarRender === 'function') stepbarRender('card'); return lv; }
    function initCardSize() {
      let v = 3;
      try { v = normSizeLevel(localStorage.getItem(CARD_SIZE_KEY), 3); } catch (e) {}
      applyCardSize(v);
    }
    /* 브랜드 배너 워드마크 자동 맞춤 — 4·5단계에서 긴 브랜드명이 잘리지 않도록 넘칠 때만 폭에 맞춰 축소 */
    function fitBrandWords() {
      const list = document.getElementById('brandList');
      if (!list || !list.offsetParent) return;
      const lvl = parseInt(document.documentElement.getAttribute('data-card-size') || '3', 10) || 3;
      list.querySelectorAll('.bc-word').forEach((w) => {
        w.classList.remove('wrap');
        w.style.fontSize = 'calc(' + (w.dataset.bfs || 12) + 'px * var(--wbc-fs, 1))';
        const sp = w.querySelector('span'); if (!sp) return;
        const chev = w.querySelector('.bc-chev');
        const avail = w.clientWidth - (chev ? chev.getBoundingClientRect().width : 0) - 7;
        if (avail <= 0) return;
        let need = sp.getBoundingClientRect().width;
        if (need <= avail) return;
        if (lvl >= 4) {
          /* 4·5단계: 긴 브랜드명은 글자를 줄이지 않고 두 줄로 나눠 크게 유지(3줄이 되면 축소) */
          w.classList.add('wrap');
          const fsNow = parseFloat(getComputedStyle(w).fontSize) || 12;
          const hNow = sp.getBoundingClientRect().height;
          if (hNow <= fsNow * 1.12 * 2.4) return;
          w.classList.remove('wrap');
        }
        const cur = parseFloat(getComputedStyle(w).fontSize) || 12;
        let fs = cur * (avail / need) * 0.985;
        w.style.fontSize = fs.toFixed(2) + 'px';
        need = sp.getBoundingClientRect().width;
        if (need > avail) { fs = fs * (avail / need) * 0.985; w.style.fontSize = fs.toFixed(2) + 'px'; }
      });
    }

    /* ── v38 설정 5단계 스텝 바 → v39 점·채움·노브 동기화 → v40: 드래그 중 손가락 1:1 밀착 추종(감쇠 1.0 · 데드존 0px) + 손을 떼면 0.15s 자석 스냅 ── */
    const STEP_LABELS = { ui: 'uiSizeVal', bar: 'barSizeVal', card: 'cardSizeVal' };
    const STEP_ATTR = { ui: 'data-ui-size', bar: 'data-bar-size', card: 'data-card-size' };
    const STEP_MS = 150;                 /* v40: 자석 스냅 정착 transition(.15s)과 같은 시간 */
    function sizeLevelOf(name) { return normSizeLevel(document.documentElement.getAttribute(STEP_ATTR[name]), 3); }
    /* v39: 눈금 점은 "지금 노브 중심이 실제로 있는 위치"에서만 켠다 — 점·채움·노브가 같은 순간 같은 속도로 움직인다 */
    function stepbarSetTicksAt(bar, pc) {
      bar.querySelectorAll('.sb-tick').forEach((b) => {
        const pt = (+b.dataset.v - 1) / (SIZE_MAX - 1);
        b.classList.toggle('on', pt <= pc + 0.004);
        b.classList.toggle('cur', Math.abs(pt - pc) <= 0.035);
      });
    }
    function stepbarSyncTicks(bar) {
      const area = bar.querySelector('.sb-area'), knob = bar.querySelector('.sb-knob');
      if (!area || !knob) return;
      const ar = area.getBoundingClientRect();
      if (ar.width <= 0) return;
      const kr = knob.getBoundingClientRect();
      const pc = Math.max(0, Math.min(1, ((kr.left + kr.width / 2) - ar.left) / ar.width));
      stepbarSetTicksAt(bar, pc);
    }
    /* 노브 left transition(.18s) 동안 매 프레임 실제 노브 중심을 읽어 눈금 점을 1:1 로 따라붙인다 */
    function stepbarRunSync(bar, ms) {
      cancelAnimationFrame(bar.__raf || 0);
      const t0 = performance.now();
      const step = () => {
        stepbarSyncTicks(bar);
        if (performance.now() - t0 < ms) bar.__raf = requestAnimationFrame(step);
        else { bar.__raf = 0; stepbarSyncTicks(bar); }
      };
      bar.__raf = requestAnimationFrame(step);
    }
    function stepbarRender(name) {
      const bar = document.querySelector('.stepbar[data-stepbar="' + name + '"]'); if (!bar) return;
      const val = sizeLevelOf(name);
      const p = (val - 1) / (SIZE_MAX - 1);
      bar.style.setProperty('--p', p.toFixed(4));   /* v39: 스냅 중에도 --p를 바로 갱신해야 노브·채움이 함께 움직인다 */
      bar.setAttribute('aria-valuenow', String(val));
      bar.setAttribute('aria-valuetext', val + ' ' + t('sizeL' + val));
      const vel = document.getElementById(STEP_LABELS[name]);
      if (vel) { vel.innerHTML = '<b>' + val + '</b><span>' + t('sizeL' + val) + '</span>'; if (typeof vcApplyAll === 'function') vcApplyAll(vel); }
      if (!bar.offsetParent) { stepbarSetTicksAt(bar, p); return; }   /* 모달 닫힘(비표시) 상태 = 최종 상태만 */
      stepbarRunSync(bar, STEP_MS + 40);                              /* 표시 중 = 노브가 도착할 때 점이 켜진다 */
    }
    function stepbarRenderAll() { ['ui', 'bar', 'card'].forEach(stepbarRender); }
    function applySizeLevel(name, v) {
      v = Math.max(1, Math.min(SIZE_MAX, Math.round(v) || 1));
      if (name === 'ui') applyUISize(v);
      else if (name === 'bar') applyBarSize(v);
      else if (name === 'card') applyCardSize(v);
      stepbarRender(name);
      return v;
    }
    function hapticTap() { try { if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(10); } catch (e) {} }
    function initStepBarsV38() {
      document.querySelectorAll('.stepbar[data-stepbar]').forEach((bar) => {
        const name = bar.dataset.stepbar;
        const area = bar.querySelector('.sb-area');
        if (!area) return;
        let drag = null;
        const pOfVal = (v) => ((v - 1) / (SIZE_MAX - 1));
        /* v40: 손가락 X → 트랙 위 비율(0~1). 노브 중심이 손가락 X에 그대로 붙는다(감쇠 1.0 · 데드존 0px) */
        const pAtX = (x) => {
          const r = area.getBoundingClientRect();
          if (r.width <= 0) return null;
          return Math.max(0, Math.min(1, (x - r.left) / r.width));
        };
        const pulse = () => { try { if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(10); } catch (err) {} };
        bar.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          e.preventDefault();
          try { bar.setPointerCapture(e.pointerId); } catch (err) {}
          drag = { id: e.pointerId, x0: e.clientX, moved: false, p: null, step: sizeLevelOf(name), pulsed: sizeLevelOf(name) };
          cancelAnimationFrame(bar.__raf || 0); bar.__raf = 0; /* 직전 스냅 동기화 루프 중지 */
          bar.classList.add('dragging');
          bar.classList.remove('snapping');
        });
        bar.addEventListener('pointermove', (e) => {
          if (!drag || e.pointerId !== drag.id) return;
          if (!drag.moved && Math.abs(e.clientX - drag.x0) > 6) drag.moved = true; /* 6px 이하는 탭(노브 누르기·눈금 누르기)으로 본다 */
          /* v40: 드래그 중에는 감쇠 1.0 · 데드존 0px — 노브 중심이 손가락 X에 1:1 밀착.
             채움(--p)과 눈금 점 활성도 같은 값으로 즉시 따라온다(transition: none). */
          const p = pAtX(e.clientX); if (p === null) return;
          drag.p = p;
          bar.style.setProperty('--p', p.toFixed(4));
          stepbarSetTicksAt(bar, p);
          /* v41: 드래그로 단계를 지날 때마다 짧은 진동 — 같은 단계 안에서 흔들릴 때는 울리지 않는다 */
          const stepNow = Math.max(1, Math.min(SIZE_MAX, Math.round(p * (SIZE_MAX - 1)) + 1));
          if (stepNow !== drag.step) {
            drag.step = stepNow;
            if (stepNow !== drag.pulsed) { drag.pulsed = stepNow; pulse(); }
          }
        });
        const finish = (e) => {
          if (!drag || e.pointerId !== drag.id) return;
          const d = drag; drag = null;
          try { bar.releasePointerCapture(e.pointerId); } catch (err) {}
          bar.classList.remove('dragging', 'snapping');
          const cur = sizeLevelOf(name);
          bar.style.removeProperty('--p');
          if (!d.moved) {
            /* 탭: 노브를 누르면 1단계(5→1 순환) · 눈금 포인트를 누르면 그 눈금으로 부드럽게 이동 · 트랙 빈 곳 탭은 무시 */
            stepbarRender(name);
            if (e.type === 'pointerup') {
              const r = area.getBoundingClientRect(); const x = e.clientX;
              const knobX = r.left + pOfVal(cur) * r.width;
              const tickV = Math.max(1, Math.min(SIZE_MAX, Math.round(((x - r.left) / r.width) * (SIZE_MAX - 1)) + 1));
              const tickX = r.left + pOfVal(tickV) * r.width;
              if (Math.abs(x - knobX) <= 20) { applySizeLevel(name, cur >= SIZE_MAX ? 1 : cur + 1); pulse(); }
              else if (Math.abs(x - tickX) <= 14) { applySizeLevel(name, tickV); pulse(); }
            }
            return;
          }
          /* v40: 손을 떼는 순간 가장 가까운 1~5 단계로 0.15s cubic-bezier(0.25,0.46,0.45,0.94) 자석 스냅 + 짧은 진동 */
          const pNow = d.p === null ? pOfVal(cur) : d.p;
          const snapV = Math.max(1, Math.min(SIZE_MAX, Math.round(pNow * (SIZE_MAX - 1)) + 1));
          if (snapV !== cur) applySizeLevel(name, snapV); else stepbarRender(name);
          if (snapV !== d.pulsed) pulse(); /* v41: 방금 지난 단계에서 이미 울렸으면 손 뗄 때 중복 진동하지 않는다 */
        };
        bar.addEventListener('pointerup', finish);
        bar.addEventListener('pointercancel', finish);
        bar.addEventListener('keydown', (e) => {
          const cur = sizeLevelOf(name); let v = cur;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') v = Math.min(SIZE_MAX, cur + 1);
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') v = Math.max(1, cur - 1);
          else if (e.key === 'Home') v = 1;
          else if (e.key === 'End') v = SIZE_MAX;
          else return;
          e.preventDefault();
          if (v !== cur) { applySizeLevel(name, v); pulse(); }
        });
      });
      stepbarRenderAll();
    }

    /* ── v41: 상태 배지 글자의 '보이는 잉크 박스'를 세로 중앙에 맞춘다 ──
       flex 중앙 정렬은 줄 상자(폰트 ascent+descent)를 맞추므로, 받침·아래 여백이 없는 영문 대문자(LIVE)는 잉크가 위로 뜨고,
       한글/일본어(완료·完了)는 폴백 폰트(Android Noto Sans CJK = Roboto보다 큰 ascent/descent) 줄 상자가 더 커서 기준선이 달라진다.
       → 같은 글자라도 언어·상태마다 '위로 올라가 보이거나' '가운데로 보이는' 차이가 났다.
       글자마다 실제 잉크 메트릭(actualBoundingBoxAscent/Descent)과 폰트 메트릭(fontBoundingBoxAscent/Descent)의 차이를 계산해
       그 절반만큼 translateY로 보정한다(모든 언어·폰트에서 잉크 중심 = 상자 중심). */
    function opticalCenterText(el) {
      if (!el) return;
      const txt = (el.textContent || '').trim();
      if (!txt) { el.style.transform = ''; return; }
      try {
        const cs = getComputedStyle(el);
        const ctx = opticalCenterText._c || (opticalCenterText._c = document.createElement('canvas').getContext('2d'));
        ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        try { ctx.letterSpacing = (cs.letterSpacing && cs.letterSpacing !== 'normal') ? cs.letterSpacing : '0px'; } catch (e) {}
        const m = ctx.measureText(txt);
        const fA = m.fontBoundingBoxAscent, fD = m.fontBoundingBoxDescent;
        const aA = m.actualBoundingBoxAscent, aD = m.actualBoundingBoxDescent;
        if (!(fA > 0) || !(aA > 0)) { el.style.transform = ''; return; }
        let dy = ((aA - aD) - (fA - fD)) / 2;   /* + = 잉크가 상자 중심보다 위 → 아래로 내릴 px */
        if (Math.abs(dy) > 2.5) dy = 0;         /* 이모지 등 비정상 메트릭은 건드리지 않는다 */
        el.style.transform = Math.abs(dy) < 0.05 ? '' : 'translateY(' + dy.toFixed(2) + 'px)';
      } catch (e) { el.style.transform = ''; }
    }
    function demoPillWord() { return t('demoPill'); } /* v55 (#22): 자동 시연 중 알약 — 시연 / DEMO / デモ */
    function setDemoPillText(txt) {
      if (!demoStepPill) return;
      let sp = demoStepPill.querySelector('.lp-tx');
      if (!sp) { while (demoStepPill.firstChild) demoStepPill.removeChild(demoStepPill.firstChild); sp = document.createElement('span'); sp.className = 'lp-tx'; demoStepPill.appendChild(sp); }
      sp.textContent = txt == null ? '' : txt;
      opticalCenterText(sp);
    }

    /* ── v42: 박스·버튼·배지 안 글씨를 항상 세로 정중앙으로 — 글자를 .vc-tx로 감싸 opticalCenterText로 광학 보정 ── */
    const VC_SEL = '#settingsModal .settings-card .modal-eyebrow, #settingsModal .settings-card .modal-title, #settingsModal .settings-card .set-label, #settingsModal .settings-card .set-val > b, #settingsModal .settings-card .set-val > span, #settingsModal .settings-card .seg button, #settingsModal .settings-card .modal-btn, #sheetGuide .ms-btn > span, #sheetGuide #crownSeg button, #sheetGuide #crownRotSeg button, #sheetGuide #mModeLabel, #manualPanel .mbtn, #sheetGuide .sheet-tabs .st-btn';
    function vcApply(el) {
      if (!el) return;
      let tx = null;
      try { tx = el.querySelector(':scope > .vc-tx'); } catch (e) { tx = null; }
      if (!tx) {
        if (el.children && el.children.length > 0) return;   /* 아이콘(svg)만 있는 버튼은 글자 없음 */
        const txt = (el.textContent || '').trim();
        if (!txt) return;
        tx = document.createElement('span');
        tx.className = 'vc-tx';
        while (el.firstChild) tx.appendChild(el.firstChild);
        el.appendChild(tx);
      }
      opticalCenterText(tx);
    }
    function vcApplyAll(root) {
      try {
        const scope = root || document;
        if (scope !== document && scope.querySelectorAll) scope.querySelectorAll('.vc-tx').forEach((el) => opticalCenterText(el));
        document.querySelectorAll(VC_SEL).forEach((el) => vcApply(el));
      } catch (e) {}
    }
    /* ── v43: GUIDE 배너(MANUAL/LIVE) 오른쪽 텍스트 광학 세로 중앙 — 텍스트가 바뀔 때마다 잉크 중심을 배너 중심에 맞춘다 ── */
    (function initDemoTitleCenter() {
      const dt = document.getElementById('demoTitle'); if (!dt) return;
      const recenter = () => { try { if (typeof opticalCenterText === 'function') opticalCenterText(dt); } catch (e) {} };
      recenter();
      try { new MutationObserver(recenter).observe(dt, { childList: true, characterData: true, subtree: true }); } catch (e) {}
      window.addEventListener('resize', recenter);
      try { if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(recenter); } catch (e) {}
    })();
    /* ── v41: 앱 셸 높이(—app-h) = 지금 보이는 화면 높이(innerHeight·visualViewport) ──
       PTR 새로고침 직후 브라우저 상단바·주소창이 다시 나타나 보이는 높이가 줄면, 100dvh가 잠시 큰 값으로 남아
       셸(본문)이 화면보다 길어지고 하단 5탭(fixed bottom:0)이 그 위로 올라와 아래 시계 칩 줄을 نصف 덮었다.
       셸과 fixed 하단바가 같은 기준(innerHeight)을 쓰도록 JS로 맞춘다. */
    function syncAppHeight() {
      try {
        const de = document.documentElement;
        let h = window.innerHeight || 0;
        const vv = window.visualViewport;
        if (vv && vv.height) h = h ? Math.min(h, vv.height) : vv.height;
        if (!(h > 200)) return;
        h = Math.round(h);
        if (window.__appH === h) return;
        window.__appH = h;
        de.style.setProperty('--app-h', h + 'px');
      } catch (e) {}
    }
    function initAppHeightSync() {
      syncAppHeight();
      const ev = () => { syncAppHeight(); };
      window.addEventListener('resize', ev, { passive: true });
      window.addEventListener('orientationchange', ev, { passive: true });
      window.addEventListener('pageshow', ev);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) ev(); });
      if (window.visualViewport) { window.visualViewport.addEventListener('resize', ev); window.visualViewport.addEventListener('scroll', ev); }
      [60, 240, 600, 1200].forEach((ms) => setTimeout(ev, ms));
    }
    /* PTR 복원 직후: 늦게 도착하는 브라우저 스크롤 복원·주소창 변화까지 셸 높이와 scrollY 0을 다시 맞춘다 */
    function settleRestoredShell() {
      const fix = () => {
        syncAppHeight();
        try { if (window.scrollY !== 0) window.scrollTo(0, 0); } catch (e) {}
        const p = document.querySelector('.tab-pane.active');
        if (p && p.scrollTop !== 0 && p.id === 'tab-demo') p.scrollTop = 0;
      };
      fix();
      requestAnimationFrame(fix);
      [80, 240, 600, 1200, 2000].forEach((ms) => setTimeout(fix, ms));
    }
    /* ── v38: 당겨서 새로고침 — 브랜드·검색·보관함 내부 스크롤 scrollTop===0 전용 → v39: 쇼케이스(#tab-demo · view-hero)도 동일하게 허용 ── */
    const PTR_PANES = ['tab-brands', 'tab-search', 'tab-vault', 'tab-demo'];
    const PTR_TRIGGER = 85;
    let ptrState = null, ptrBusy = false;
    let ptrScrollStart = 0; /* v40: 손짓을 시작한 목록 스크롤 위치 — 맨 위까지 끌어올려 PTR로 이어진 경우 '당기기 전 화면' 스크롤로 복귀 */
    function ptrIndEl() { return document.getElementById('ptrInd'); }
    function ptrSetText(txt) { const el = ptrIndEl(); const tx = el && el.querySelector('.ptr-text'); if (tx) tx.textContent = txt; }
    function ptrReset() {
      if (ptrBusy) return;
      ptrState = null;
      const el = ptrIndEl(); if (!el) return;
      el.classList.remove('show', 'pulling', 'armed', 'refreshing');
      el.style.removeProperty('--ptr'); el.style.opacity = ''; el.style.transform = '';
    }
    function ptrStart(el, e) {
      if (ptrBusy) return;
      if (!el.classList.contains('active')) return;
      if (el.id === 'tab-demo') {
        /* v39: 쇼케이스는 히어로(view-hero) 상태에서만 — 조작·가이드·관리 시트 열림이나 1.25x/1.5x 확대 팬 중에는 끈다 */
        if (!document.body.classList.contains('view-hero')) return;
        if (typeof watchZoom !== 'undefined' && watchZoom > 1) return;
      } else if (!document.body.classList.contains('view-list')) return;
      if (!e.touches || e.touches.length !== 1) return;
      const tg = e.target;
      /* v39: 하단 모델 칩 가로 스크롤(.qsbar) · 3버튼(.hero-actions) · 야광 토글 · 시트 위에서 시작한 손짓은 당김으로 오인하지 않는다 */
      if (tg && tg.closest && tg.closest('input, textarea, select, .qsbar, .hero-actions, .lume-fab, .sheet, #brandPicker, #catalogSheet')) return;
      ptrScrollStart = 0;
      const tc = e.touches[0];
      /* v40: 목록이 스크롤된 상태에서 시작해도 손가락이 맨 위(scrollTop 0)까지 끌어올린 뒤 계속 당기면 그대로 당김 새로고침으로 이어진다(크롬 기본 PTR과 동일).
         스크롤이 남아 있는 동안에는 기존처럼 그냥 스크롤된다. 이때 복원할 스크롤은 '손짓을 시작한 위치' — 새로고침 뒤 당기기 전 화면 그대로 돌아온다. */
      const pending = el.scrollTop > 0;
      if (pending) ptrScrollStart = el.scrollTop;
      ptrState = { el: el, x0: tc.clientX, y0: tc.clientY, dy: 0, pulling: false, armed: false, pending: pending, scrollStart: el.scrollTop };
    }
    function ptrMove(e) {
      const st = ptrState; if (!st || ptrBusy) return;
      const tc = e.touches && e.touches[0]; if (!tc) return;
      if (st.pending) {
        /* v40: 아직 맨 위가 아니면 손대지 않고 스크롤에 맡긴다. 가로 손짓·여러 손가락이면 후보 해제 */
        if (st.el.scrollTop > 0) {
          if (e.touches.length !== 1 || Math.abs(tc.clientX - st.x0) > Math.abs(tc.clientY - st.y0) * 1.1) ptrState = null;
          return;
        }
        st.pending = false; st.y0 = tc.clientY; st.x0 = tc.clientX; /* 맨 위 도달 → 이 순간부터 당김 거리 측정 */
      }
      const dy = tc.clientY - st.y0, dx = tc.clientX - st.x0;
      if (!st.pulling) {
        if (dy < 8) { if (dy < -6) ptrState = null; return; }
        if (Math.abs(dx) > Math.abs(dy) * 1.1 || st.el.scrollTop > 0 || !st.el.classList.contains('active')) { ptrState = null; return; }
        st.pulling = true;
        const el = ptrIndEl();
        if (el) { el.classList.remove('refreshing', 'armed'); el.classList.add('show', 'pulling'); }
        ptrSetText(t('ptrPull'));
      }
      if (e.cancelable) e.preventDefault(); /* 내부 스크롤·네이티브 당김 차단 */
      if (st.el.scrollTop > 0) { ptrState = null; ptrReset(); return; }
      st.dy = Math.max(0, dy);
      const el = ptrIndEl(); if (!el) return;
      const p = Math.min(1, st.dy / PTR_TRIGGER);
      el.style.setProperty('--ptr', p.toFixed(3));
      el.style.opacity = String((0.35 + 0.65 * p).toFixed(3));
      el.style.transform = 'translate(-50%, ' + (-16 + 16 * p).toFixed(1) + 'px) scale(' + (0.96 + 0.04 * p).toFixed(3) + ')';
      const armed = st.dy >= PTR_TRIGGER;
      if (armed !== st.armed) {
        st.armed = armed;
        el.classList.toggle('armed', armed);
        ptrSetText(t(armed ? 'ptrRelease' : 'ptrPull'));
        if (armed) hapticTap();
      }
    }
    function ptrEnd() {
      const st = ptrState; if (!st) return;
      ptrState = null;
      const el = ptrIndEl();
      if (st.pulling && st.dy >= PTR_TRIGGER) {
        ptrBusy = true;
        ptrScrollStart = st.scrollStart || 0;
        if (el) { el.style.removeProperty('--ptr'); el.style.opacity = ''; el.style.transform = ''; el.classList.remove('pulling', 'armed'); el.classList.add('show', 'refreshing'); }
        ptrSetText(t('ptrRefresh')); /* 골드 원형 스피너 + "새로고침 중…" */
        ptrDoRefresh();
        return;
      }
      if (!el) return;
      el.style.removeProperty('--ptr'); el.style.opacity = ''; el.style.transform = '';
      el.classList.remove('show', 'pulling', 'armed');
    }
    async function ptrDoRefresh() {
      const started = performance.now();
      try {
        let reg = window.__wbSWReg;
        if (!reg && 'serviceWorker' in navigator) reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.update === 'function') await Promise.race([reg.update().catch(() => {}), new Promise(r => setTimeout(r, 800))]);
      } catch (err) {}
      const wait = Math.max(0, 750 - (performance.now() - started));
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
      ptrSaveRestore(); /* v40: 리로드 직전 현재 화면·상태를 sessionStorage에 저장 → 로드 직후 1프레임 깜빡임 없이 복원 */
      window.location.reload();
    }
    function initPullToRefreshV38() {
      PTR_PANES.forEach((id) => {
        const el = document.getElementById(id); if (!el) return;
        el.addEventListener('touchstart', (e) => ptrStart(el, e), { passive: true });
        el.addEventListener('touchmove', ptrMove, { passive: false });
        el.addEventListener('touchend', ptrEnd, { passive: true });
        el.addEventListener('touchcancel', ptrEnd, { passive: true });
      });
    }

    /* ── v40: PTR 새로고침 직후 '그 화면 그대로' 복원 ──
       ptrDoRefresh가 리로드 직전에 sessionStorage(wb_ptr_restore_v1)에 저장 → initV37이 읽고 즉시 삭제.
       새 탭·최초 실행·일반 새로고침에는 키가 없으므로 기존처럼 '브랜드' 홈으로 시작한다. */
    const PTR_RESTORE_KEY = 'wb_ptr_restore_v1';
    const PTR_TABS = ['brands', 'search', 'demo', 'vault'];
    function ptrCaptureState() {
      const pane = document.querySelector('.tab-pane.active');
      let tab = pane ? pane.id.replace('tab-', '') : 'brands';
      if (PTR_TABS.indexOf(tab) === -1) tab = 'brands';
      const st = { v: 1, t: Date.now(), tab: tab,
        watch: activeWatchId, qsBrand: qsBrand || null, lastHomeBrand: lastHomeBrand || null,
        lume: false, scrollTop: 0 }; /* v63: 새로고침 후에는 6종 LIVE 모두 기본 상태(야광 OFF)로 시작 — 야광 잔재 복원 제거 */
      if (tab === 'brands') {
        const sc = document.getElementById('tab-brands');
        st.brandOpen = brandOpen || null; st.brandCat = brandCat || 'all'; st.brandHl = brandHl || null;
        st.brandShowAll = Object.keys(brandShowAll).filter(k => brandShowAll[k]);
        st.scrollTop = Math.max(sc ? Math.round(sc.scrollTop) : 0, ptrScrollStart || 0); /* v40: 맨 위까지 끌어올려 PTR로 이어졌으면 손짓 시작 스크롤 위치 */
      } else if (tab === 'search') {
        const sc = document.getElementById('tab-search');
        st.query = srchQuery || '';
        st.scrollTop = Math.max(sc ? Math.round(sc.scrollTop) : 0, ptrScrollStart || 0); /* v40: 맨 위까지 끌어올려 PTR로 이어졌으면 손짓 시작 스크롤 위치 */
      } else if (tab === 'vault') {
        const sc = document.getElementById('tab-vault');
        st.scrollTop = Math.max(sc ? Math.round(sc.scrollTop) : 0, ptrScrollStart || 0); /* v40: 맨 위까지 끌어올려 PTR로 이어졌으면 손짓 시작 스크롤 위치 */
      } else if (tab === 'demo') {
        const mm = document.getElementById('qsModels');
        st.qsScroll = mm ? Math.round(mm.scrollLeft) : 0;
        st.brandScrollMem = brandScrollMem ? { brand: brandScrollMem.brand, top: Math.round(brandScrollMem.top) } : null;
      }
      return st;
    }
    function ptrSaveRestore() {
      try { sessionStorage.setItem(PTR_RESTORE_KEY, JSON.stringify(ptrCaptureState())); } catch (e) {}
    }
    function ptrTakeRestore() { /* 읽는 즉시 삭제 — 한 번만 복원한다 */
      try {
        const raw = sessionStorage.getItem(PTR_RESTORE_KEY);
        if (!raw) return null;
        sessionStorage.removeItem(PTR_RESTORE_KEY);
        const st = JSON.parse(raw);
        if (!st || st.v !== 1 || PTR_TABS.indexOf(st.tab) === -1) return null;
        return st;
      } catch (e) { return null; }
    }
    function ptrApplyRestoreVars(st) {
      if (st.watch && (st.watch === 'f950' || st.watch === 'seiko' || st.watch === 'sub' || st.watch === 'moon' || st.watch === 'royal' || st.watch === 'carrera' || st.watch === 'dw5600' || st.watch === 'pepsi' || st.watch === 'snowflake' || st.watch === 'nautilus' || st.watch === 'tankmust' || st.watch === 'markxx' || st.watch === 'navitimer' || st.watch === 'bb58' || st.watch === 'smp300' || st.watch === 'overseas' || st.watch === 'reverso' || st.watch === 'longines') && st.watch !== activeWatchId) {
        activeWatchId = st.watch;
        if (typeof applyWatchUI === 'function') applyWatchUI();
      }
      if (st.qsBrand && catBrandByKey(st.qsBrand)) qsBrand = st.qsBrand;
      if (st.lastHomeBrand && catBrandByKey(st.lastHomeBrand)) lastHomeBrand = st.lastHomeBrand;
      if (st.brandScrollMem && st.brandScrollMem.brand && catBrandByKey(st.brandScrollMem.brand)) {
        brandScrollMem = { brand: st.brandScrollMem.brand, top: Number(st.brandScrollMem.top) || 0 };
      }
      if (st.tab === 'brands') {
        brandOpen = (st.brandOpen && catBrandByKey(st.brandOpen)) ? st.brandOpen : null;
        brandCat = st.brandCat || 'all';
        brandHl = st.brandHl || null;
        brandShowAll = {};
        (st.brandShowAll || []).forEach(k => { brandShowAll[k] = true; });
      } else if (st.tab === 'search') {
        srchQuery = typeof st.query === 'string' ? st.query : '';
      }
    }
    function ptrApplyRestoreAfter(st) {
      /* v41: 복원 직후 문서 스크롤은 항상 0 — 브라우저가 리로드 전 스크롤 오프셋을 되돌려도 화면이 밀리지 않게 */
      try { window.scrollTo(0, 0); } catch (e) {}
      const pane = document.getElementById('tab-' + st.tab);
      if (pane && st.scrollTop > 0) pane.scrollTop = st.scrollTop;
      if (st.tab === 'demo') {
        const mm = document.getElementById('qsModels');
        if (mm && st.qsScroll > 0) mm.scrollLeft = st.qsScroll;
      }
      if (st.lume && !lumeOn && typeof toggleLume === 'function') toggleLume();
    }
