/* =================================================================
   땅후니 & 기유미 — main.js
   테마 · 오늘의 카드 · 기분 추천 · 스토리 · 룰렛 · 밸런스 · 방명록
   ================================================================= */
(function () {
  "use strict";

  /* ---------------- helpers ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    }
  };

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var toastEl = $("#toast");
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }

  var confettiEl = $("#confetti");
  function confetti(count) {
    if (!confettiEl || reduceMotion) return;
    var colors = ["#e2703a", "#f0a678", "#c8697d", "#e9b06a", "#b8574d", "#f6d2a8"];
    var n = count || 34;
    for (var i = 0; i < n; i++) {
      var bit = document.createElement("i");
      bit.style.left = Math.random() * 100 + "vw";
      bit.style.background = colors[i % colors.length];
      bit.style.setProperty("--dx", (Math.random() * 120 - 60).toFixed(1) + "px");
      bit.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      bit.style.setProperty("--dur", (1.2 + Math.random() * 0.9).toFixed(2) + "s");
      bit.style.setProperty("--delay", (Math.random() * 0.3).toFixed(2) + "s");
      if (i % 3 === 0) bit.style.borderRadius = "50%";
      confettiEl.appendChild(bit);
    }
    window.setTimeout(function () {
      while (confettiEl.firstChild) confettiEl.removeChild(confettiEl.firstChild);
    }, 2800);
  }

  /* ---------------- theme, header, nav ---------------- */
  var root = document.documentElement;
  var themeBtn = $("#themeBtn");

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      themeBtn.setAttribute("aria-label", theme === "dark" ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기");
    }
    if (persist) store.set("thgi.theme", theme);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
    applyTheme(root.dataset.theme === "dark" ? "dark" : "light", false);
  }

  var header = $("#siteHeader");
  var progress = $("#progress");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-stuck", y > 24);
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      if (progress) progress.style.transform = "scaleX(" + ratio + ")";
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile drawer */
  var navToggle = $("#navToggle");
  var navDrawer = $("#navDrawer");

  function setDrawer(open) {
    if (!navDrawer) return;
    navDrawer.classList.toggle("is-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setDrawer(!navDrawer.classList.contains("is-open"));
    });
  }
  if (navDrawer) {
    $$("a", navDrawer).forEach(function (a) { a.addEventListener("click", function () { setDrawer(false); }); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });
  document.addEventListener("click", function (e) {
    if (!navDrawer || !navDrawer.classList.contains("is-open")) return;
    if (navDrawer.contains(e.target) || (navToggle && navToggle.contains(e.target))) return;
    setDrawer(false);
  });

  /* active nav link */
  var navLinks = $$(".nav__link");
  var sections = ["special", "story", "play", "guestbook"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* scroll reveal */
  var revealEls = $$(".reveal");
  var revealObserver = null;

  function watchReveal(el) {
    if (!el) return;
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("in");
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- clock & greeting ---------------- */
  var clockEl = $("#clock");
  var todayEl = $("#todayLabel");
  var greetingEl = $("#greeting");
  var WEEKDAYS = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  function greetingFor(hour) {
    if (hour < 5) return "새벽이에요, 아직 깨어 있네요 🌙";
    if (hour < 9) return "좋은 아침이에요, 오늘도 천천히 ☀️";
    if (hour < 12) return "오전이 반짝하고 있어요 ☕";
    if (hour < 14) return "점심시간이에요, 맛있는 거 드세요 🍚";
    if (hour < 18) return "오후가 길어요, 한 번 쉬어 가요 🍃";
    if (hour < 21) return "저녁이에요, 오늘 하루 수고했어요 🌆";
    return "늦은 밤이에요, 오늘 하루도 수고했어요 🌙";
  }

  function renderClock() {
    var now = new Date();
    if (clockEl) clockEl.textContent = pad(now.getHours()) + ":" + pad(now.getMinutes());
    if (todayEl) {
      todayEl.textContent = now.getFullYear() + "년 " + (now.getMonth() + 1) + "월 " + now.getDate() + "일 " + WEEKDAYS[now.getDay()];
    }
    if (greetingEl) greetingEl.textContent = greetingFor(now.getHours());
  }
  renderClock();
  window.setInterval(renderClock, 15000);

  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- today's card ---------------- */
  var flip = $("#fortuneCard");
  var fortuneTitle = $("#fortuneTitle");
  var fortuneLine = $("#fortuneLine");
  var fortuneQuote = $("#fortuneQuote");
  var fortuneAuthor = $("#fortuneAuthor");
  var fortuneLabel = $("#fortuneLabel");
  var luckyColor = $("#luckyColor");
  var luckyItem = $("#luckyItem");
  var luckyTime = $("#luckyTime");
  var fortuneNote = $("#fortuneNote");
  var redrawBtn = $("#redrawBtn");

  function dayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  var fortunes = (window.SITE_DATA && SITE_DATA.fortunes) || [];
  var todayFortuneIndex = fortunes.length ? hashString(dayKey()) % fortunes.length : 0;

  function paintFortune(index) {
    var f = fortunes[index];
    if (!f) return;
    fortuneLabel.textContent = f.label;
    fortuneTitle.textContent = f.title;
    fortuneLine.textContent = f.line;
    fortuneQuote.textContent = "“" + f.quote + "”";
    fortuneAuthor.textContent = "— " + f.author;
    luckyColor.textContent = f.color;
    luckyItem.textContent = f.item;
    luckyTime.textContent = f.time;
  }

  if (flip && fortunes.length) {
    paintFortune(todayFortuneIndex);

    var toggleFlip = function () {
      var opened = flip.classList.toggle("is-open");
      flip.setAttribute("aria-expanded", opened ? "true" : "false");
      if (opened && !reduceMotion) confetti(16);
    };

    flip.setAttribute("aria-expanded", "false");
    flip.addEventListener("click", toggleFlip);
    flip.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  }

  if (redrawBtn && fortunes.length > 1) {
    redrawBtn.addEventListener("click", function () {
      var next = todayFortuneIndex;
      while (next === todayFortuneIndex) {
        next = Math.floor(Math.random() * fortunes.length);
      }
      if (flip) flip.classList.remove("is-open");
      window.setTimeout(function () {
        paintFortune(next);
        if (flip) {
          flip.classList.add("is-open");
          flip.setAttribute("aria-expanded", "true");
        }
        if (fortuneNote) fortuneNote.textContent = "지금은 연습 삼아 섞은 카드예요. 오늘의 카드는 자정에 다시 돌아옵니다.";
      }, reduceMotion ? 30 : 320);
    });
  }

  /* ---------------- mood picker ---------------- */
  var moodChips = $("#moodChips");
  var moodCoffee = $("#moodCoffee");
  var moodMusic = $("#moodMusic");
  var moodSmall = $("#moodSmall");
  var moodResult = $("#moodResult");
  var moods = (window.SITE_DATA && SITE_DATA.moods) || [];
  var currentMood = null;

  function renderMood(mood, animate) {
    if (!mood) return;
    var paint = function () {
      moodCoffee.textContent = mood.coffee;
      moodSmall.textContent = mood.small;
      moodMusic.textContent = "";
      var link = document.createElement("a");
      link.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(mood.query || mood.music);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = mood.music + " ↗";
      moodMusic.appendChild(link);
      var sub = document.createElement("small");
      sub.textContent = "새 탭에서 검색 결과가 열려요";
      moodMusic.appendChild(sub);
      moodResult.classList.remove("is-swapping");
    };
    if (animate && !reduceMotion) {
      moodResult.classList.add("is-swapping");
      window.setTimeout(paint, 180);
    } else {
      paint();
    }
  }

  if (moodChips && moods.length) {
    moods.forEach(function (mood) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.setAttribute("data-key", mood.key);
      chip.setAttribute("aria-pressed", "false");
      var emoji = document.createElement("span");
      emoji.className = "chip__emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = mood.emoji;
      chip.appendChild(emoji);
      chip.appendChild(document.createTextNode(mood.label));
      chip.addEventListener("click", function () {
        if (currentMood === mood.key) return;
        currentMood = mood.key;
        $$(".chip", moodChips).forEach(function (c) {
          var on = c.getAttribute("data-key") === mood.key;
          c.classList.toggle("is-on", on);
          c.setAttribute("aria-pressed", on ? "true" : "false");
        });
        renderMood(mood, true);
      });
      moodChips.appendChild(chip);
    });
  }

  /* ---------------- story: chemistry, wishes, timeline ---------------- */
  var chemGrid = $("#chemGrid");
  if (chemGrid && window.SITE_DATA) {
    SITE_DATA.chem.forEach(function (item, i) {
      var card = document.createElement("article");
      card.className = "chem-card reveal";
      card.style.setProperty("--d", (i * 0.06).toFixed(2) + "s");
      var num = document.createElement("span");
      num.className = "chem-card__num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = pad(i + 1);
      var vs = document.createElement("h4");
      vs.className = "chem-card__vs";
      vs.appendChild(document.createTextNode(item.vs[0]));
      var mid = document.createElement("i");
      mid.textContent = "vs";
      vs.appendChild(mid);
      vs.appendChild(document.createTextNode(item.vs[1]));
      var verdict = document.createElement("p");
      verdict.className = "chem-card__verdict";
      verdict.innerHTML = item.verdict;
      card.appendChild(num);
      card.appendChild(vs);
      card.appendChild(verdict);
      chemGrid.appendChild(card);
      watchReveal(card);
    });
  }

  var wishGrid = $("#wishGrid");
  var wishBar = $("#wishBar");
  var wishCount = $("#wishCount");
  var wishState = store.get("thgi.wishes.v1", []);

  function saveWishes() { store.set("thgi.wishes.v1", wishState); }

  function updateWishProgress(celebrate) {
    if (!wishGrid) return;
    var total = wishGrid.children.length;
    var done = $$(".wish-item.is-done", wishGrid).length;
    if (wishBar) wishBar.style.width = (total ? (done / total) * 100 : 0) + "%";
    if (wishCount) wishCount.textContent = done + " / " + total;
    if (celebrate && total && done === total) {
      confetti(60);
      toast("전부 지웠어요! 이제 새 목록을 만들어야겠네요 🎉");
    }
  }

  if (wishGrid && window.SITE_DATA) {
    SITE_DATA.wishes.forEach(function (item, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wish-item";
      var done = !!wishState[i];
      if (done) btn.classList.add("is-done");
      btn.setAttribute("aria-pressed", done ? "true" : "false");

      var box = document.createElement("span");
      box.className = "wish-item__box";
      box.setAttribute("aria-hidden", "true");
      box.textContent = "✓";

      var emoji = document.createElement("span");
      emoji.className = "wish-item__emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = item.emoji;

      var body = document.createElement("span");
      var title = document.createElement("span");
      title.className = "wish-item__t";
      title.textContent = item.title;
      var desc = document.createElement("span");
      desc.className = "wish-item__d";
      desc.textContent = item.desc;
      body.appendChild(title);
      body.appendChild(desc);

      btn.appendChild(box);
      btn.appendChild(emoji);
      btn.appendChild(body);

      btn.addEventListener("click", function () {
        var next = !btn.classList.contains("is-done");
        btn.classList.toggle("is-done", next);
        btn.setAttribute("aria-pressed", next ? "true" : "false");
        wishState[i] = next;
        saveWishes();
        updateWishProgress(next);
      });

      wishGrid.appendChild(btn);
    });
    updateWishProgress(false);
  }

  var timelineEl = $("#timeline");
  if (timelineEl && window.SITE_DATA) {
    SITE_DATA.timeline.forEach(function (item) {
      var li = document.createElement("li");
      var when = document.createElement("p");
      when.className = "timeline__when";
      when.textContent = item.when;
      var what = document.createElement("p");
      what.className = "timeline__what";
      what.textContent = item.what;
      var memo = document.createElement("p");
      memo.className = "timeline__memo";
      memo.textContent = item.memo;
      li.appendChild(when);
      li.appendChild(what);
      li.appendChild(memo);
      timelineEl.appendChild(li);
    });
  }

  /* ---------------- wheel of dinner ---------------- */
  var canvas = $("#wheelCanvas");
  var wheelResult = $("#wheelResult");
  var spinBtn = $("#spinBtn");
  var resetWheelBtn = $("#resetWheel");
  var rouletteTags = $("#rouletteTags");
  var rouletteForm = $("#rouletteForm");
  var rouletteInput = $("#rouletteInput");

  var WHEEL_COLORS = ["#e2703a", "#f0a678", "#c8697d", "#e9b06a", "#b8574d", "#f3c39c", "#a96a8f", "#dc8a52"];
  var wheelItems = [];
  var wheelRot = 0;
  var wheelSpinning = false;
  var ctx = canvas ? canvas.getContext("2d") : null;

  function loadWheelItems() {
    var saved = store.get("thgi.roulette.v1", null);
    if (Array.isArray(saved) && saved.length >= 2) {
      return saved.filter(function (it) { return it && typeof it.label === "string" && it.label; });
    }
    return SITE_DATA.rouletteDefaults.map(function (it) { return { emoji: it.emoji, label: it.label }; });
  }

  function saveWheelItems() { store.set("thgi.roulette.v1", wheelItems); }

  function drawWheel() {
    if (!ctx || !canvas) return;
    var rect = canvas.getBoundingClientRect();
    var size = Math.max(220, Math.round(rect.width || 320));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var n = wheelItems.length;
    if (!n) return;
    var c = size / 2;
    var r = c - 3;
    var seg = (Math.PI * 2) / n;

    ctx.clearRect(0, 0, size, size);
    for (var i = 0; i < n; i++) {
      var start = -Math.PI / 2 + i * seg;
      ctx.beginPath();
      ctx.moveTo(c, c);
      ctx.arc(c, c, r, start, start + seg);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 252, 246, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    var fontSize = Math.min(size * 0.042, seg * r * 0.4);
    if (n > 10) fontSize = Math.max(9, fontSize * (10 / n));
    fontSize = Math.max(9, fontSize);

    ctx.font = "600 " + fontSize.toFixed(1) + "px 'Noto Sans KR', system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fffaf3";
    ctx.shadowColor = "rgba(90, 40, 20, 0.4)";
    ctx.shadowBlur = 4;

    for (var j = 0; j < n; j++) {
      var mid = -Math.PI / 2 + j * seg + seg / 2;
      var label = wheelItems[j].emoji + " " + wheelItems[j].label;
      if (label.length > 11) label = label.slice(0, 10) + "…";
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(mid);
      ctx.fillText(label, r - 13, 0);
      ctx.restore();
    }
    ctx.shadowBlur = 0;
  }

  function renderTags() {
    if (!rouletteTags) return;
    rouletteTags.textContent = "";
    wheelItems.forEach(function (item, index) {
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.appendChild(document.createTextNode(item.emoji + " " + item.label));
      var del = document.createElement("button");
      del.type = "button";
      del.setAttribute("aria-label", item.label + " 항목 빼기");
      del.textContent = "×";
      del.addEventListener("click", function () {
        if (wheelItems.length <= 2) {
          toast("룰렛을 돌리려면 항목이 두 개는 있어야 해요.");
          return;
        }
        wheelItems.splice(index, 1);
        saveWheelItems();
        renderTags();
        redrawWheel();
      });
      tag.appendChild(del);
      rouletteTags.appendChild(tag);
    });
  }

  function redrawWheel() {
    if (!canvas) return;
    canvas.style.transition = "none";
    wheelRot = ((wheelRot % 360) + 360) % 360;
    canvas.style.transform = "rotate(" + wheelRot + "deg)";
    drawWheel();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (canvas) canvas.style.transition = "";
      });
    });
  }

  function spinWheel() {
    if (!canvas || wheelSpinning || wheelItems.length < 2) return;
    wheelSpinning = true;
    if (spinBtn) spinBtn.disabled = true;
    if (wheelResult) {
      wheelResult.classList.remove("is-hit");
      wheelResult.textContent = "두구두구…";
    }

    var n = wheelItems.length;
    var idx = Math.floor(Math.random() * n);
    var seg = 360 / n;
    var target = (360 - (idx * seg + seg / 2)) % 360;
    var current = ((wheelRot % 360) + 360) % 360;
    var delta = (target - current + 360) % 360;
    wheelRot += 360 * 6 + delta;
    canvas.style.transform = "rotate(" + wheelRot + "deg)";

    window.setTimeout(function () {
      wheelSpinning = false;
      if (spinBtn) spinBtn.disabled = false;
      var item = wheelItems[idx];
      if (wheelResult) {
        wheelResult.textContent = "";
        wheelResult.appendChild(document.createTextNode(item.emoji + " " + item.label + "!"));
        wheelResult.appendChild(document.createElement("br"));
        var small = document.createElement("small");
        small.textContent = "오늘은 이걸로 하세요. 이견은 룰렛에게.";
        wheelResult.appendChild(small);
        wheelResult.classList.add("is-hit");
      }
      confetti(42);
    }, reduceMotion ? 60 : 4700);
  }

  if (canvas) {
    wheelItems = loadWheelItems();
    renderTags();
    drawWheel();

    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(function () { drawWheel(); });
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", function () { drawWheel(); });
    }
    window.addEventListener("load", function () { drawWheel(); });

    if (spinBtn) spinBtn.addEventListener("click", spinWheel);

    if (resetWheelBtn) {
      resetWheelBtn.addEventListener("click", function () {
        wheelItems = SITE_DATA.rouletteDefaults.map(function (it) { return { emoji: it.emoji, label: it.label }; });
        saveWheelItems();
        renderTags();
        redrawWheel();
        if (wheelResult) {
          wheelResult.classList.remove("is-hit");
          wheelResult.textContent = "기본 항목으로 되돌렸어요";
        }
        toast("룰렛을 처음 상태로 되돌렸어요.");
      });
    }

    if (rouletteForm) {
      rouletteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var value = (rouletteInput.value || "").trim();
        if (!value) return;
        if (wheelItems.length >= 12) {
          toast("항목은 12개까지 넣을 수 있어요.");
          return;
        }
        var dup = wheelItems.some(function (it) { return it.label === value; });
        if (dup) {
          toast("이미 룰렛에 있는 메뉴예요.");
          return;
        }
        wheelItems.push({ emoji: "🍴", label: value.slice(0, 14) });
        saveWheelItems();
        renderTags();
        redrawWheel();
        rouletteInput.value = "";
        rouletteInput.focus();
        toast("'" + value + "' 항목을 추가했어요.");
      });
    }
  }

  /* ---------------- balance game ---------------- */
  var balanceQ = $("#balanceQ");
  var balanceIdx = $("#balanceIdx");
  var optA = $("#optA");
  var optB = $("#optB");
  var optAEmoji = $("#optAEmoji");
  var optBEmoji = $("#optBEmoji");
  var optAText = $("#optAText");
  var optBText = $("#optBText");
  var optPctA = $("#optAPct");
  var optPctB = $("#optBPct");
  var balanceComment = $("#balanceComment");
  var balanceScore = $("#balanceScore");
  var nextBalanceBtn = $("#nextBalance");
  var balances = (window.SITE_DATA && SITE_DATA.balance) || [];
  var balanceVotes = store.get("thgi.balance.v1", {}) || {};
  var balanceIndex = 0;

  function barOf(opt) {
    var bar = opt ? opt.firstElementChild : null;
    return bar && bar.classList.contains("opt__bar") ? bar : null;
  }

  function updateBalanceScore() {
    if (!balanceScore) return;
    var keys = Object.keys(balanceVotes);
    var a = 0, b = 0;
    keys.forEach(function (k) { if (balanceVotes[k] === "a") a++; else if (balanceVotes[k] === "b") b++; });
    if (!keys.length) {
      balanceScore.textContent = "아직 고른 적 없음 · 0문제 참여";
    } else {
      balanceScore.textContent = keys.length + "문제 참여 · A " + a + " · B " + b + " (이 브라우저 기준)";
    }
  }

  function showBalance(index) {
    if (!balanceQ || !balances.length) return;
    balanceIndex = ((index % balances.length) + balances.length) % balances.length;
    var q = balances[balanceIndex];

    balanceQ.textContent = q.q;
    if (balanceIdx) balanceIdx.textContent = "ROUND " + pad(balanceIndex + 1) + " / " + pad(balances.length);
    if (optAEmoji) optAEmoji.textContent = q.a.emoji;
    if (optBEmoji) optBEmoji.textContent = q.b.emoji;
    if (optAText) optAText.textContent = q.a.text;
    if (optBText) optBText.textContent = q.b.text;
    if (optPctA) optPctA.textContent = q.aPct + "%";
    if (optPctB) optPctB.textContent = (100 - q.aPct) + "%";

    [optA, optB].forEach(function (opt) {
      if (!opt) return;
      opt.classList.remove("is-revealed", "is-picked", "is-locked");
      opt.setAttribute("aria-pressed", "false");
      var bar = barOf(opt);
      if (bar) bar.style.width = "0%";
    });
    if (balanceComment) {
      balanceComment.classList.remove("show");
      balanceComment.textContent = "";
    }
    updateBalanceScore();

    var prior = balanceVotes[balanceIndex];
    if (prior) revealBalance(prior, false);
  }

  function revealBalance(choice, save) {
    var q = balances[balanceIndex];
    if (!q) return;
    var barA = barOf(optA);
    var barB = barOf(optB);
    if (barA) barA.style.width = q.aPct + "%";
    if (barB) barB.style.width = (100 - q.aPct) + "%";
    [optA, optB].forEach(function (opt) {
      if (!opt) return;
      opt.classList.add("is-revealed", "is-locked");
      opt.removeAttribute("disabled");
    });
    var picked = choice === "a" ? optA : optB;
    if (picked) {
      picked.classList.add("is-picked");
      picked.setAttribute("aria-pressed", "true");
    }
    if (balanceComment) {
      balanceComment.textContent = "";
      var prefix = choice === "a" ? "당신은 " + q.a.text + ". " : "당신은 " + q.b.text + ". ";
      balanceComment.appendChild(document.createTextNode("“" + prefix + "” "));
      var b = document.createElement("b");
      b.textContent = choice === "a" ? q.commentA : q.commentB;
      balanceComment.appendChild(b);
      balanceComment.classList.add("show");
    }
    if (save) {
      balanceVotes[balanceIndex] = choice;
      store.set("thgi.balance.v1", balanceVotes);
      updateBalanceScore();
    }
  }

  if (balances.length && optA && optB) {
    optA.addEventListener("click", function () {
      if (optA.classList.contains("is-revealed")) return;
      revealBalance("a", true);
    });
    optB.addEventListener("click", function () {
      if (optB.classList.contains("is-revealed")) return;
      revealBalance("b", true);
    });
    if (nextBalanceBtn) {
      nextBalanceBtn.addEventListener("click", function () {
        showBalance(balanceIndex + 1);
      });
    }
    showBalance(0);
  }

  /* ---------------- guestbook ---------------- */
  var guestForm = $("#guestForm");
  var guestName = $("#guestName");
  var guestMsg = $("#guestMsg");
  var guestList = $("#guestList");
  var guestCountChars = $("#guestCountChars");
  var NOTES_KEY = "thgi.guestbook.v1";
  var myNotes = store.get(NOTES_KEY, []);
  if (!Array.isArray(myNotes)) myNotes = [];

  function timeAgo(ts) {
    var diff = Date.now() - ts;
    if (diff < 60000) return "방금 전";
    if (diff < 3600000) return Math.floor(diff / 60000) + "분 전";
    if (diff < 86400000) return Math.floor(diff / 3600000) + "시간 전";
    if (diff < 604800000) return Math.floor(diff / 86400000) + "일 전";
    var d = new Date(ts);
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일";
  }

  function buildNote(name, msg, when, options) {
    var opts = options || {};
    var note = document.createElement("article");
    note.className = "note" + (opts.seed ? " note--seed" : "");

    var top = document.createElement("div");
    top.className = "note__top";
    var who = document.createElement("span");
    who.className = "note__who";
    who.textContent = name;
    var time = document.createElement("span");
    time.className = "note__when";
    time.textContent = when;
    top.appendChild(who);
    top.appendChild(time);

    var body = document.createElement("p");
    body.className = "note__msg";
    body.textContent = msg;

    note.appendChild(top);
    note.appendChild(body);

    if (!opts.seed && opts.id) {
      var del = document.createElement("button");
      del.type = "button";
      del.className = "note__del";
      del.textContent = "지우기";
      del.addEventListener("click", function () {
        if (del.dataset.step !== "2") {
          del.dataset.step = "2";
          del.textContent = "정말 지울까요?";
          window.setTimeout(function () {
            if (!del.isConnected) return;
            del.dataset.step = "1";
            del.textContent = "지우기";
          }, 3000);
          return;
        }
        myNotes = myNotes.filter(function (n) { return n.id !== opts.id; });
        store.set(NOTES_KEY, myNotes);
        renderGuestbook();
        toast("메모를 지웠어요.");
      });
      note.appendChild(del);
    }
    return note;
  }

  function renderGuestbook() {
    if (!guestList) return;
    guestList.textContent = "";

    myNotes.forEach(function (n) {
      guestList.appendChild(buildNote(n.name, n.msg, timeAgo(n.ts), { id: n.id }));
    });

    if (!myNotes.length) {
      var hint = document.createElement("p");
      hint.className = "guest__empty";
      hint.textContent = "아직 남긴 메모가 없어요. 첫 번째 한 줄의 주인공이 되어 주세요.";
      guestList.appendChild(hint);
    }

    ((window.SITE_DATA && SITE_DATA.guestbookSeeds) || []).forEach(function (seed) {
      guestList.appendChild(buildNote(seed.name, seed.msg, seed.ago, { seed: true }));
    });
  }

  if (guestForm) {
    renderGuestbook();

    if (guestMsg && guestCountChars) {
      guestMsg.addEventListener("input", function () {
        guestCountChars.textContent = String(guestMsg.value.length);
      });
    }

    guestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = (guestMsg.value || "").trim();
      if (!msg) {
        toast("한 줄이라도 적어 주세요 :)");
        guestMsg.focus();
        return;
      }
      var name = (guestName.value || "").trim() || "익명의 방문자";
      myNotes.unshift({
        id: "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: name.slice(0, 12),
        msg: msg.slice(0, 140),
        ts: Date.now()
      });
      myNotes = myNotes.slice(0, 60);
      var ok = store.set(NOTES_KEY, myNotes);
      guestMsg.value = "";
      if (guestCountChars) guestCountChars.textContent = "0";
      renderGuestbook();
      if (ok) {
        toast("메모를 남겼어요. 고맙습니다 💫");
        confetti(30);
      } else {
        toast("이 브라우저에서는 저장이 막혀 있어요. 시크릿 모드인지 확인해 주세요.");
      }
    });
  }
})();
