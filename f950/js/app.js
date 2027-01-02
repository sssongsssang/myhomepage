// Watch Box v77 — app.js: 초기화(initV22 · initV37) · 탭 라우팅 · 시계 전환(applyWatchUI · setActiveWatch · Pro 미리보기) 엔트리

    /* v37: 하단 5탭 인덱스 — 브랜드(0) · 검색(1) · 쇼케이스(2) · 보관함(3) · 설정(모달, 4) */
    const TAB_NAV_IDX = { brands: 0, search: 1, demo: 2, vault: 3 };
    function setNavActive(idx) {
      document.querySelectorAll('.bottom-nav .nav-item').forEach((b, i) => b.classList.toggle('active', i === idx));
    }
    function syncNavToPane() {
      const p = document.querySelector('.tab-pane.active');
      const id = p ? p.id.replace('tab-', '') : 'brands';
      const i = TAB_NAV_IDX[id];
      setNavActive(i !== undefined ? i : 0);
    }
    /* v37: 탭 전환 — 'demo'=쇼케이스(카본) · brands/search/vault=목록(매트) */
    function switchTab(id, opts) {
      opts = opts || {};
      if (!document.getElementById('tab-' + id)) return;
      if (typeof ptrReset === 'function') ptrReset(); /* v38: 탭 전환 시 당김 새로고침 상태 초기화 */
      cancelSheetMotion(); /* 시트 열림/닫힘/드래그 애니메이션 상태 정리 */
      if (id !== 'demo' && typeof subPreview !== 'undefined' && subPreview) endSubPreview(true);
      document.body.classList.add('tab-switching');
      clearTimeout(window.__tabAnimT);
      window.__tabAnimT = setTimeout(() => document.body.classList.remove('tab-switching'), 40);
      leaveActiveWatchInteraction(); /* v63: 다른 탭(브랜드·검색·보관함·쇼케이스) 이동 시 6종 LIVE 전부 시연·조작 상태를 기기 기본값으로 자동 복원 */
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const pane = document.getElementById('tab-' + id);
      pane.classList.add('active');
      document.body.classList.remove('tab-aux');
      if (id === 'demo') {
        setView('hero');
        setNavActive(TAB_NAV_IDX.demo);
        updateShowHeaderText();
        syncFavBtn();
        renderQuickSwitch();
      } else {
        setView('list');
        currentListTab = id;
        if (id === 'search' || id === 'vault') brandScrollMem = null; /* v40: 브랜드 홈 경유 기억은 다른 목록 탭으로 가면 해제 */
        setNavActive(TAB_NAV_IDX[id] !== undefined ? TAB_NAV_IDX[id] : 0);
        updateListHeader(id);
        if (id === 'brands') {
          if (!opts.keepBrand) { brandOpen = null; brandHl = null; brandCat = 'all'; brandScrollMem = null; }
          renderBrandHome();
        } else if (id === 'search') {
          const si = document.getElementById('srchInput'); if (si) si.value = srchQuery;
          renderSearch();
        } else if (id === 'vault') {
          renderVault();
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      pane.scrollTop = 0;
      pane.scrollLeft = 0;
      /* v55 (#26): 시계 화면이 보이면 rAF 루프 재개·1회 동기화, 숨겨지면 중지 */
      if (typeof syncClockRunState === 'function') syncClockRunState();
      /* v55 (#27): 새 버전 대기 중이면 쇼케이스로 돌아왔을 때 반영 */
      if (id === 'demo' && typeof swFlushPendingUpdate === 'function') swFlushPendingUpdate();
    }

    /* ── 시계 컬렉션 슬롯 ── */
    function renderWatchSlots() {
      const box = document.getElementById('watchCollection');
      if (!box) return;
      box.innerHTML = WATCHES.map(w => {
        const nm = w.id === 'rolex' ? t('watchRolex') : (w.id === 'add' ? t('watchAdd') : w.short);
        return `
        <div class="wc-slot ${w.id === activeWatchId ? 'active' : ''} ${w.ready ? '' : 'locked'}" onclick="selectWatch('${w.id}')">
          <span class="wc-dot"></span>${nm}
        </div>`;
      }).join('');
    }
    function selectWatch(id) {
      const w = WATCHES.find(x => x.id === id);
      const note = document.getElementById('wcNote');
      if (!w || !w.ready) {
        const key = w && w.id === 'add' ? 'wcNoteAdd' : 'wcNoteEmpty';
        if (note) { note.dataset.note = key; note.textContent = t(key); }
        return;
      }
      if (w.id === 'sub') { startSubPreview(); return; } /* v36: 서브마리너는 5초 실동작 미리보기 → Pro 잠금 */
      if (w.id === 'moon') { if (DEV_UNLOCK_ALL) { setActiveWatch('moon'); if (note) { note.dataset.note = 'wcNoteF950'; note.textContent = t('wcNoteF950'); } } else { startProPreview('moon'); } return; }
      setActiveWatch(w.id);
      if (note) { note.dataset.note = 'wcNoteF950'; note.textContent = t('wcNoteF950'); }
    }

    /* ── 초기화: 저장값 복원 + UI ── */
    (function initV22() {
      loadState();
      if (typeof localCityKey !== 'string' || !CITIES.some(c => c.key === localCityKey)) {
        const hit = CITIES.find(c => c.off === localOffset);
        localCityKey = hit ? hit.key : 'NYC';
      }
      renderWatchSlots();
      renderCityList('');
      renderCareMeta();
      syncLocalUI();
      document.querySelectorAll('.ms-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === 'auto'));
      setLeftNote(t('livePill'), t('liveTitle'));
      if (lnBody) lnBody.textContent = t('capIdle');
      updateLiveClocks();
      if (typeof applyWatchUI === 'function') applyWatchUI();
      syncSoundEngines(); applySoundUI(); /* v64 M2: 저장된 wb_sound 를 6종 엔진·버튼·설정 스위치에 반영 */
    })();

    /* 컬렉션 바 6종: 무료 F950·세이코 SPB143(준비 중) / Pro 4종(5초 미리보기 후 잠금 모달) */
    const PRO_WATCHES = {
      sub: '서브마리너',
      moon: '문워치',
      royal: '로열 오크',
      carrera: '까레라',
      pepsi: 'GMT-Master II 펩시',
      snowflake: '스노우플레이크 SBGA211',
      nautilus: '노틸러스 5711/1A-010',
      tankmust: '탱크 머스트 라지 WSTA0041',
      markxx: '파일럿 워치 마크 XX IW328201',
      navitimer: '브라이틀링 내비타이머 B01',
      bb58: '튜더 블랙 베이 58',
      smp300: '오메가 씨마스터 다이버 300M',
      overseas: '바쉐론 콘스탄틴 오버시즈 4500V',
      reverso: '예거 르쿨트르 리베르소 트리뷰트',
      longines: '롱진 스피릿 줄루 타임'
    };
    function tapCollection(id) {
      if (id === 'sub') { startSubPreview(); return; } /* v36: 서브마리너 = 5초 실동작 미리보기 → Pro 잠금 */
      if (id === 'moon') { if (DEV_UNLOCK_ALL) openShowcaseModel('moon'); else startProPreview('moon'); return; }
      if (id === 'royal') { if (DEV_UNLOCK_ALL) openShowcaseModel('royal'); else startProPreview('royal'); return; }
      if (id === 'carrera') { if (DEV_UNLOCK_ALL) openShowcaseModel('carrera'); else startProPreview('carrera'); return; }
      if (id === 'pepsi') { if (DEV_UNLOCK_ALL) openShowcaseModel('pepsi'); else startProPreview('pepsi'); return; }
      if (id === 'snowflake') { if (DEV_UNLOCK_ALL) openShowcaseModel('snowflake'); else startProPreview('snowflake'); return; }
      if (id === 'nautilus') { if (DEV_UNLOCK_ALL) openShowcaseModel('nautilus'); else startProPreview('nautilus'); return; }
      if (id === 'tankmust') { if (DEV_UNLOCK_ALL) openShowcaseModel('tankmust'); else startProPreview('tankmust'); return; }
      if (id === 'markxx') { if (DEV_UNLOCK_ALL) openShowcaseModel('markxx'); else startProPreview('markxx'); return; }
      if (id === 'navitimer') { if (DEV_UNLOCK_ALL) openShowcaseModel('navitimer'); else startProPreview('navitimer'); return; }
      if (id === 'bb58') { if (DEV_UNLOCK_ALL) openShowcaseModel('bb58'); else startProPreview('bb58'); return; }
      if (id === 'smp300') { if (DEV_UNLOCK_ALL) openShowcaseModel('smp300'); else startProPreview('smp300'); return; }
      if (id === 'overseas') { if (DEV_UNLOCK_ALL) openShowcaseModel('overseas'); else startProPreview('overseas'); return; }
      if (id === 'reverso') { if (DEV_UNLOCK_ALL) openShowcaseModel('reverso'); else startProPreview('reverso'); return; }
      if (id === 'longines') { if (DEV_UNLOCK_ALL) openShowcaseModel('longines'); else startProPreview('longines'); return; }
      if (id === 'f950' || id === 'seiko' || id === 'dw5600') {
        if (activeWatchId === id) { toast(t(id === 'seiko' ? 'toastSeiko' : (id === 'dw5600' ? 'toastDw' : 'toastF950'))); return; }
        setActiveWatch(id);
        return;
      }
      if (PRO_WATCHES[id]) startProPreview(id);
    }
    /* v30: 시계 전환 — F950 상태(16기능·48단계·설정)는 그대로 보존하고 화면만 바꾼다 */
    function setActiveWatch(id) {
      if (id !== 'f950' && id !== 'seiko' && id !== 'sub' && id !== 'moon' && id !== 'royal' && id !== 'carrera' && id !== 'dw5600' && id !== 'pepsi' && id !== 'snowflake' && id !== 'nautilus' && id !== 'tankmust' && id !== 'markxx' && id !== 'navitimer' && id !== 'bb58' && id !== 'smp300' && id !== 'overseas' && id !== 'reverso' && id !== 'longines') return;
      wbConfirmCancelPending(); /* v68 #08: 시계가 바뀌면 대기 중인 날짜 경고 취소 */
      resetToast(); /* v110 #07: 이전 시계의 토스트 텍스트·타이머·aria-live 즉시 초기화 */
      /* v36: 다른 시계로 전환하면 진행 중인 실동작 미리보기는 정리 */
      if (id !== 'sub' && typeof subPreview !== 'undefined' && subPreview) {
        clearInterval(subPreview.timer); subPreview = null;
        if (typeof showSubPreviewBadge === 'function') showSubPreviewBadge(null);
      }
      /* v63: 시연·조작 중 다른 시계로 바꾸면 6종 LIVE 전부 먼저 기기 기본 상태로 복원 */
      leaveActiveWatchInteraction();
      clearTimeout(demoTimer); clearInterval(chronoTimer); clearInterval(chgTimer);
      if (typeof SPB !== 'undefined') SPB.stopDemo();
      if (typeof SUB !== 'undefined') SUB.stopDemo();
      if (typeof MOON !== 'undefined') MOON.stopDemo();
      if (typeof RO !== 'undefined') RO.stopDemo();
      if (typeof CAR !== 'undefined') CAR.stopDemo();
      if (typeof DW !== 'undefined') DW.stopDemo();
      if (typeof PEPSI !== 'undefined') PEPSI.stopDemo();
      if (typeof SNOW !== 'undefined') SNOW.stopDemo();
      if (typeof NAUT !== 'undefined') NAUT.stopDemo();
      if (typeof TANK !== 'undefined') TANK.stopDemo();
      if (typeof MARK !== 'undefined') MARK.stopDemo();
      if (typeof NAV !== 'undefined') NAV.stopDemo();
      if (typeof BB !== 'undefined') BB.stopDemo();
      if (typeof SMP !== 'undefined') SMP.stopDemo();
      if (typeof OVS !== 'undefined') OVS.stopDemo();
      if (typeof REV !== 'undefined') REV.stopDemo();
      if (typeof LNG !== 'undefined') LNG.stopDemo();
      cancelSheetMotion(); isClosing = false;
      VIEW_CLASSES.forEach(c => document.body.classList.remove(c));
      document.body.classList.remove('tab-aux');
      document.body.classList.add('view-hero');
      activeWatchId = id;
      activeCat = 'sat'; /* v59: 시계를 바꾸면 GUIDE 첫 탭부터 (탭 수가 다른 로얄 오크 등) */
      if ((id !== 'sub' && id !== 'moon' && id !== 'royal' && id !== 'carrera' && id !== 'pepsi' && id !== 'snowflake' && id !== 'nautilus' && id !== 'tankmust' && id !== 'markxx' && id !== 'navitimer' && id !== 'bb58' && id !== 'smp300' && id !== 'overseas' && id !== 'reverso' && id !== 'longines') || DEV_UNLOCK_ALL) { saveState(); if (typeof logWatchEvent === 'function') logWatchEvent(id, 'wear'); } /* v36: Pro 미리보기(sub)는 저장 안 함 · v37 DEV_UNLOCK_ALL이면 서브마리너도 착용 시계로 저장 */
      applyWatchUI();
    }
    function applyWatchUI() {
      if (typeof SPB === 'undefined' || !SPB.ready) return;
      const spb = activeWatchId === 'seiko';
      const sub = activeWatchId === 'sub';
      const moon = activeWatchId === 'moon';
      const ro = activeWatchId === 'royal';
      const car = activeWatchId === 'carrera';
      const dw = activeWatchId === 'dw5600';
      const pepsi = activeWatchId === 'pepsi';
      const snow = activeWatchId === 'snowflake';
      const naut = activeWatchId === 'nautilus';
      const tank = activeWatchId === 'tankmust';
      const mark = activeWatchId === 'markxx';
      const nav = activeWatchId === 'navitimer';
      const bb = activeWatchId === 'bb58';
      const smp = activeWatchId === 'smp300';
      const ovs = activeWatchId === 'overseas';
      const rev = activeWatchId === 'reverso';
      const lng = activeWatchId === 'longines';
      document.body.classList.toggle('watch-pepsi', pepsi);
      document.body.classList.toggle('watch-nautilus', naut);
      document.body.classList.toggle('watch-tankmust', tank);
      document.body.classList.toggle('watch-markxx', mark);
      document.body.classList.toggle('watch-nav', nav);
      document.body.classList.toggle('watch-bb', bb);
      document.body.classList.toggle('watch-smp', smp);
      document.body.classList.toggle('watch-ovs', ovs);
      document.body.classList.toggle('watch-rev', rev);
      document.body.classList.toggle('watch-lng', lng);
      document.body.classList.toggle('watch-snow', snow);
      document.body.classList.toggle('watch-spb', spb);
      document.body.classList.toggle('watch-sub', sub);
      document.body.classList.toggle('watch-moon', moon);
      document.body.classList.toggle('watch-ro', ro);
      document.body.classList.toggle('watch-car', car);
      document.body.classList.toggle('watch-dw', dw);
      document.body.classList.toggle('watch-f950', !spb && !sub && !moon && !ro && !car && !dw && !pepsi && !snow && !naut && !tank && !mark && !nav && !bb && !smp && !ovs && !rev && !lng);
      document.querySelectorAll('.col-item').forEach(el => el.classList.toggle('active', el.dataset.id === activeWatchId));
      const w = WATCHES.find(x => x.id === activeWatchId) || WATCHES[0];
      const b1 = document.querySelector('.hdr-brand .b1'), b2 = document.querySelector('.hdr-brand .b2');
      if (b1) b1.textContent = w.brand;
      if (b2) b2.textContent = w.model;
      const hsT1 = document.querySelector('.hdr-sheet .t1');
      if (hsT1) hsT1.textContent = ({ seiko: 'Seiko Prospex SPB143', sub: 'Rolex Submariner Date', moon: 'Omega Speedmaster', royal: 'Audemars Piguet', carrera: 'TAG Heuer Carrera', dw5600: 'G-SHOCK DW-5600', pepsi: 'Rolex GMT-Master II', snowflake: 'Grand Seiko Snowflake', nautilus: 'Patek Philippe Nautilus', tankmust: 'Cartier Tank Must', navitimer: 'Breitling Navitimer', bb58: 'Tudor Black Bay 58', smp300: 'Omega Seamaster Diver 300M', overseas: 'Vacheron Constantin Overseas 4500V', reverso: 'Jaeger-LeCoultre Reverso Tribute', markxx: 'IWC Mark XX', longines: 'Longines Spirit Zulu Time' }[activeWatchId] || 'Citizen Attesa F950');
      const hm = document.getElementById('heroModel');
      if (hm) hm.textContent = w.hero || w.short;
      /* v77: hero 상태 알약 아이콘 — F950(전파·GPS)만 위성 아이콘, 기계식·디지털 시계는 중립 시계 아이콘 */
      const hsSvg = document.querySelector('#heroStatus svg');
      if (hsSvg) hsSvg.innerHTML = (!spb && !sub && !moon && !ro && !car && !dw && !pepsi && !snow && !naut && !tank && !mark && !nav && !bb && !smp && !ovs && !rev && !lng)
        ? '<circle cx="12" cy="12" r="2.2"/><path d="M12 6.4a5.6 5.6 0 0 1 5.6 5.6M12 3.4a8.6 8.6 0 0 1 8.6 8.6"/><path d="M5.5 13.5 10.2 18.2M8.1 10.9l7.4-7.4M4.2 14.8l5 5"/>'
        : '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.2V12l3.4 2"/>';
      try { document.title = ({ seiko: 'Watch Box — SEIKO PROSPEX SPB143', sub: 'Watch Box — ROLEX SUBMARINER 126610LN', moon: 'Watch Box — OMEGA SPEEDMASTER MOONWATCH', royal: 'Watch Box — AUDEMARS PIGUET ROYAL OAK 15510ST', carrera: 'Watch Box — TAG HEUER CARRERA CHRONOGRAPH CBS2210', dw5600: 'Watch Box — CASIO G-SHOCK DW-5600E-1', pepsi: 'Watch Box — ROLEX GMT-MASTER II 126710BLRO', snowflake: 'Watch Box — GRAND SEIKO SNOWFLAKE SBGA211', nautilus: 'Watch Box — PATEK PHILIPPE NAUTILUS 5711/1A-010', tankmust: 'Watch Box — CARTIER TANK MUST LARGE WSTA0041', navitimer: 'Watch Box — BREITLING NAVITIMER B01 CHRONOGRAPH 43', bb58: 'Watch Box — TUDOR BLACK BAY FIFTY-EIGHT M79030N-0001', smp300: 'Watch Box — OMEGA SEAMASTER DIVER 300M 210.30.42.20.01.001', overseas: 'Watch Box — VACHERON CONSTANTIN OVERSEAS 4500V/110A-B128', reverso: 'Watch Box — JAEGER-LECOULTRE REVERSO TRIBUTE SMALL SECONDS Q3978480', longines: 'Watch Box — LONGINES SPIRIT ZULU TIME 42 L3.812.4.63.6', markxx: 'Watch Box — IWC PILOT’S WATCH MARK XX IW328201' }[activeWatchId] || 'Watch Box — CITIZEN ATTESA F950'); } catch (e) {}
      const catKeys = ({ seiko: ['spbCatBezel', 'spbCatTime', 'spbCatLume'], sub: ['subCatBezel', 'subCatTime', 'subCatLume'], moon: ['moonCatChrono', 'moonCatSet', 'moonCatLume'], royal: ['roCatCrown', 'roCatLume'], carrera: ['carCatChrono', 'carCatCrown', 'carCatLume'], dw5600: ['catDwTime', 'catDwAlarm', 'catDwTimer'], pepsi: ['pepsiCatBezel', 'pepsiCatSet', 'pepsiCatLume'], snowflake: ['snowCatCrown', 'snowCatPower', 'snowCatLume'], nautilus: ['nautCatCrown', 'nautCatPower', 'nautCatLume'], tankmust: ['tankCatTime', 'tankCatMove', 'tankCatLume'], navitimer: ['navCatChrono', 'navCatCrown', 'navCatLume'], bb58: ['bbCatBezel', 'bbCatTime', 'bbCatLume'], smp300: ['smpCatBezel', 'smpCatTime', 'smpCatLume'], overseas: ['ovsCatCrown', 'ovsCatSet', 'ovsCatLume'], reverso: ['revCatTime', 'revCatCase', 'revCatLume'], longines: ['lngCatBezel', 'lngCatSet', 'lngCatLume'], markxx: ['markCatCrown', 'markCatPower', 'markCatLume'] }[activeWatchId] || ['catSat', 'catSet', 'catMeasure', 'catStatus']);
      document.querySelectorAll('.cat-chip').forEach((c, i) => {
        const sp = c.querySelector('span');
        if (i < catKeys.length) {
          c.hidden = false; c.style.display = '';
          if (sp) { sp.dataset.i18n = catKeys[i]; sp.textContent = t(catKeys[i]); }
        } else {
          c.hidden = true; c.style.display = 'none';
        }
      });
      /* v59: 시계별 탭 수가 달라져도 없는 카테고리(status 등)가 남지 않게 첫 탭으로 보정 */
      let availCats = (['seiko','sub','moon','carrera','dw5600','pepsi','snowflake','nautilus','tankmust','markxx','navitimer','bb58','smp300','overseas','reverso','longines'].indexOf(activeWatchId) !== -1) ? ['sat', 'set', 'measure'] : (activeWatchId === 'royal' ? ['sat', 'set'] : ['sat', 'set', 'measure', 'status']);
      if (availCats.indexOf(activeCat) === -1) activeCat = 'sat';
      document.querySelectorAll('.cat-chip').forEach((c, i) => c.classList.toggle('active', i < catKeys.length && c.dataset.cat === activeCat));
      const msHintEl = document.querySelector('.ms-hint');
      if (msHintEl) { const mk = ({ carrera: 'msHintCar', royal: 'msHintRoyal', moon: 'msHintMoon', dw5600: 'msHintDw', pepsi: 'msHintPepsi', snowflake: 'msHintSnow', nautilus: 'msHintNaut', tankmust: 'msHintTank', navitimer: 'msHintNav', bb58: 'msHintBb', smp300: 'msHintSmp', overseas: 'msHintOvs', reverso: 'msHintRev', longines: 'msHintLng', markxx: 'msHintMark' }[activeWatchId] || 'msHint'); msHintEl.dataset.i18n = mk; msHintEl.textContent = t(mk); }
      document.querySelectorAll('.sheet-tabs .st-btn').forEach(b => {
        if (!/tabCare/.test(b.dataset.i18n || '')) return;
        b.dataset.i18n = 'tabCareGuide';
        b.textContent = t('tabCareGuide');
      });
      if (spb || sub || moon || ro || car || dw || pepsi || snow || naut || tank || mark || nav || bb || smp || ovs || rev || lng) {
        handsFrozen = false; overrideHands = false;
        lightHardware(null);
        if (interactMode === 'manual') setInteractMode('auto');
        if (typeof SPB !== 'undefined' && SPB.deactivate && !spb) SPB.deactivate();
        if (typeof SUB !== 'undefined' && SUB.deactivate && !sub) SUB.deactivate();
        if (typeof MOON !== 'undefined' && MOON.deactivate && !moon) MOON.deactivate();
        if (typeof RO !== 'undefined' && RO.deactivate && !ro) RO.deactivate();
        if (typeof CAR !== 'undefined' && CAR.deactivate && !car) CAR.deactivate();
        if (typeof DW !== 'undefined' && DW.deactivate && !dw) DW.deactivate();
        if (typeof PEPSI !== 'undefined' && PEPSI.deactivate && !pepsi) PEPSI.deactivate();
        if (typeof SNOW !== 'undefined' && SNOW.deactivate && !snow) SNOW.deactivate();
        if (typeof NAUT !== 'undefined' && NAUT.deactivate && !naut) NAUT.deactivate();
        if (typeof TANK !== 'undefined' && TANK.deactivate && !tank) TANK.deactivate();
        if (typeof MARK !== 'undefined' && MARK.deactivate && !mark) MARK.deactivate();
        if (typeof NAV !== 'undefined' && NAV.deactivate && !nav) NAV.deactivate();
        if (typeof BB !== 'undefined' && BB.deactivate && !bb) BB.deactivate();
        if (typeof SMP !== 'undefined' && SMP.deactivate && !smp) SMP.deactivate();
        if (typeof OVS !== 'undefined' && OVS.deactivate && !ovs) OVS.deactivate();
        if (typeof REV !== 'undefined' && REV.deactivate && !rev) REV.deactivate();
        if (typeof LNG !== 'undefined' && LNG.deactivate && !lng) LNG.deactivate();
        if (spb) { SPB.activate(); }
        else if (sub) { if (typeof SUB !== 'undefined') SUB.activate(); }
        else if (moon) { if (typeof MOON !== 'undefined') MOON.activate(); }
        else if (ro) { if (typeof RO !== 'undefined') RO.activate(); }
        else if (car) { if (typeof CAR !== 'undefined') CAR.activate(); }
        else if (pepsi) { if (typeof PEPSI !== 'undefined') PEPSI.activate(); }
        else if (snow) { if (typeof SNOW !== 'undefined') SNOW.activate(); }
        else if (naut) { if (typeof NAUT !== 'undefined') NAUT.activate(); }
        else if (tank) { if (typeof TANK !== 'undefined') TANK.activate(); }
        else if (mark) { if (typeof MARK !== 'undefined') MARK.activate(); }
        else if (nav) { if (typeof NAV !== 'undefined') NAV.activate(); }
        else if (bb) { if (typeof BB !== 'undefined') BB.activate(); }
        else if (smp) { if (typeof SMP !== 'undefined') SMP.activate(); }
        else if (ovs) { if (typeof OVS !== 'undefined') OVS.activate(); }
        else if (rev) { if (typeof REV !== 'undefined') REV.activate(); }
        else if (lng) { if (typeof LNG !== 'undefined') LNG.activate(); }
        else { if (typeof DW !== 'undefined') DW.activate(); }
        renderWatchSlots();
      } else {
        SPB.deactivate();
        if (typeof SUB !== 'undefined') SUB.deactivate();
        if (typeof MOON !== 'undefined') MOON.deactivate();
        if (typeof RO !== 'undefined') RO.deactivate();
        if (typeof CAR !== 'undefined') CAR.deactivate();
        if (typeof DW !== 'undefined') DW.deactivate();
        if (typeof PEPSI !== 'undefined') PEPSI.deactivate();
        if (typeof SNOW !== 'undefined') SNOW.deactivate();
        if (typeof NAUT !== 'undefined') NAUT.deactivate();
        if (typeof TANK !== 'undefined') TANK.deactivate();
        if (typeof MARK !== 'undefined') MARK.deactivate();
        if (typeof NAV !== 'undefined') NAV.deactivate();
        if (typeof BB !== 'undefined') BB.deactivate();
        if (typeof SMP !== 'undefined') SMP.deactivate();
        if (typeof OVS !== 'undefined') OVS.deactivate();
        if (typeof REV !== 'undefined') REV.deactivate();
        if (typeof LNG !== 'undefined') LNG.deactivate();
        if (interactMode === 'manual') setInteractMode('auto');
        document.querySelectorAll('.cat-chip span').forEach((sp, i) => { if (catKeys[i]) { sp.dataset.i18n = catKeys[i]; sp.textContent = t(catKeys[i]); } });
        resetToLive();
        setCrownVisual(0);
        renderWatchSlots();
      }
      /* v37: 쇼케이스 헤더·찜 별·빠른 전환 칩 갱신 (v37 블록 초기화 후에만) */
      if (window.__v37Ready) { updateShowHeaderText(); syncFavBtn(); renderQuickSwitch(); }
      if (typeof applyZoomTransform === 'function' && typeof watchZoomWrap !== 'undefined' && watchZoomWrap) applyZoomTransform(); /* v54 (#30): 시계별 기본 배율 즉시 적용 */
      if (typeof fitHwTags === 'function') fitHwTags(); /* v56: 라벨-핫스팟 겹침 0 보정 */
      if (typeof syncClockRunState === 'function') syncClockRunState(true); /* v55 (#26): 활성 엔진이 숨겨진 탭이면 바로 정지 */
    }
    /* v36: 서브마리너 Pro 실동작 미리보기 — 5초 동안 실제로 조작 가능한 서브마리너를 보여준 뒤 Pro 잠금 모달 */
    let subPreview = null;
    function showSubPreviewBadge(n) {
      const el = document.getElementById('subPrevBadge'); if (!el) return;
      if (n === null) { el.classList.remove('show'); el.textContent = ''; return; }
      const dict = SUB_I18N[lang] || SUB_I18N.ko;
      el.textContent = dict.previewBadge(n);
      el.classList.add('show');
    }
    function startSubPreview() {
      if (typeof SUB === 'undefined' || !SUB.ready) return;
      if (DEV_UNLOCK_ALL) { openShowcaseModel('sub'); return; } /* v37: DEV_UNLOCK_ALL — 5초 미리보기/잠금 없이 자유 실동작 */
      let prev = activeWatchId;
      if (prev === 'sub') prev = (subPreview && subPreview.prev) || 'f950';
      if (subPreview) { clearInterval(subPreview.timer); subPreview = null; }
      if (typeof logWatchEvent === 'function') logWatchEvent('sub', 'view'); /* v35: 통계용 확인 기록 */
      subPreview = { prev: prev, left: 5, timer: 0, locked: false };
      setActiveWatch('sub');
      switchTab('demo');
      showSubPreviewBadge(5);
      subPreview.timer = setInterval(() => {
        if (!subPreview) return;
        subPreview.left -= 1;
        if (subPreview.left > 0) { showSubPreviewBadge(subPreview.left); return; }
        clearInterval(subPreview.timer); subPreview.timer = 0; subPreview.locked = true;
        showSubPreviewBadge(null);
        openProLockModal('sub');
      }, 1000);
    }
    function endSubPreview(revert) {
      if (!subPreview) return;
      clearInterval(subPreview.timer);
      const prev = subPreview.prev || 'f950';
      subPreview = null;
      showSubPreviewBadge(null);
      const pm = document.getElementById('proModal'); if (pm) pm.classList.remove('open'); /* 잠금 모달이 열려 있으면 함께 닫는다 */
      if (!revert) return;
      if (document.body.classList.contains('view-adjust') || document.body.classList.contains('view-guide') || document.body.classList.contains('view-care')) {
        cancelSheetMotion(); isClosing = false;
        document.body.classList.remove('tab-aux');
        setView('hero');
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        const td = document.getElementById('tab-demo'); if (td) td.classList.add('active');
        if (typeof setNavActive === 'function') setNavActive(2);
      }
      if (activeWatchId === 'sub') setActiveWatch(prev);
      if (typeof syncNavToPane === 'function') syncNavToPane();
    }
    let proTimer = null;
    /* v36: 잠금 상태 모달을 바로 띄운다(서브마리너 실동작 미리보기 종료 시 사용) */
    function openProLockModal(id) {
      const name = PRO_WATCHES[id] || 'Pro 시계';
      const modal = document.getElementById('proModal');
      const ring = document.getElementById('pmRing');
      const cnt = document.getElementById('pmCount');
      const title = document.getElementById('pmTitle');
      const text = document.getElementById('pmText');
      const eyebrow = document.getElementById('pmEyebrow');
      const btn = document.getElementById('pmClose');
      if (!modal) return;
      clearInterval(proTimer); proTimer = null;
      modal.classList.add('open');
      ring.classList.add('lock');
      ring.style.setProperty('--p', '100%');
      cnt.innerHTML = '<svg class="ico20" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9.5" rx="2.2"/><path d="M8.2 11V8a3.8 3.8 0 0 1 7.6 0v3"/></svg>';
      eyebrow.textContent = t('proLockEyebrow');
      title.textContent = tProName(id, name) + ' — ' + t('proLockTitle');
      text.textContent = t('proLockText');
      btn.textContent = t('close');
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function startProPreview(id) {
      const name = PRO_WATCHES[id] || 'Pro 시계';
      const modal = document.getElementById('proModal');
      const ring = document.getElementById('pmRing');
      const cnt = document.getElementById('pmCount');
      const title = document.getElementById('pmTitle');
      const text = document.getElementById('pmText');
      const eyebrow = document.getElementById('pmEyebrow');
      const btn = document.getElementById('pmClose');
      if (!modal) return;
      if (typeof logWatchEvent === 'function') logWatchEvent(id, 'view'); /* v35: 통계용 확인 기록 */
      clearInterval(proTimer);
      let left = 5;
      modal.classList.add('open');
      ring.classList.remove('lock');
      eyebrow.textContent = t('proPrevEyebrow');
      title.textContent = tProName(id, name) + ' ' + t('proPrevTitle');
      text.textContent = t('proPrevText');
      btn.textContent = t('cancel');
      const paint = () => {
        cnt.textContent = String(left);
        ring.style.setProperty('--p', Math.round(((5 - left) / 5) * 100) + '%');
      };
      paint();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
      proTimer = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          clearInterval(proTimer);
          proTimer = null;
          openProLockModal(id);
          return;
        }
        paint();
      }, 1000);
    }
    function closeProModal() {
      clearInterval(proTimer);
      proTimer = null;
      const modal = document.getElementById('proModal');
      if (modal) modal.classList.remove('open');
      /* v36: 서브마리너 실동작 미리보기의 잠금 안내를 닫으면 원래 시계로 복귀 */
      if (typeof subPreview !== 'undefined' && subPreview) { endSubPreview(true); }
      /* Pro 모달 종료 후 일시정지 아이콘 aria 상태 정상화 */
      updatePlayAria();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }

    function refreshV37I18N() {
      const inp = document.getElementById('srchInput'); if (inp) inp.placeholder = t('searchPh');
      updateListHeader(currentListTab);
      updateShowHeaderText();
      renderBrandHome();
      renderQuickSwitch();
      renderSearch();
      renderVault();
      if (catalogOpenId) renderCatalogSheet();
      syncFavBtn();
      if (typeof stepbarRenderAll === 'function') stepbarRenderAll();
      if (typeof renderBrandPicker === 'function') { const bp = document.getElementById('brandPicker'); if (bp && bp.classList.contains('open')) { renderBrandPicker(); if (typeof positionBrandPicker === 'function') positionBrandPicker(); } }
    }
    /* 초기 언어 적용 */
    document.addEventListener('click', (e) => { const pop = document.getElementById('langPop'); if (pop && pop.classList.contains('open') && !e.target.closest('#langPop') && !e.target.closest('.icon-btn')) { pop.classList.remove('open'); if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */ } });
    window.__v37Ready = true;
    (function initV37(){
      let st = null;
      try {
        try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {} /* v41: 리로드 뒤 브라우저 스크롤 복원 끔 */
        initAppHeightSync(); /* v41: 셸 높이를 지금 보이는 화면에 고정 */
        initBarSize();
        initCardSize();
        initStepBarsV38();
        initPullToRefreshV38();
        st = ptrTakeRestore(); /* v40: PTR 새로고침 직후에만 저장된 화면·상태 복원 (최초 실행·새 탭은 null) */
        if (st) ptrApplyRestoreVars(st);
        logWatchEvent(activeWatchId, 'wear');
        if (st) switchTab(st.tab, st.tab === 'brands' ? { keepBrand: true } : undefined);
        else switchTab('brands'); /* 앱 최초 진입 = 브랜드 홈 (전체 접힌 기본 상태) */
        applyLang();
        if (st) ptrApplyRestoreAfter(st);
      } catch (e) { console.error(e); }
      finally {
        try { document.documentElement.classList.remove('wb-ptr-restoring'); } catch (e) {}
        if (st) settleRestoredShell(); /* v41: 복원 끝난 뒤 셸 높이·scrollY 0을 한 번 더 맞춘다 */
      }
    })();
