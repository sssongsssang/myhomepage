/* Bootstrap — nav, language, clocks, reveals, pointer polish */

import { applyLang, setLang, getLang, t } from "./i18n.js";
import { CITIES } from "./cities.js";
import { FlowField, initCardCanvases } from "./flow.js";
import { Globe } from "./globe.js";
import { Deck } from "./audio.js";
import { initPlayground } from "./play.js";

const lang = getLang();
applyLang(lang);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- boot ---------- */
const boot = document.getElementById("boot");
const bootPct = document.getElementById("bootPct");
let pct = 0;
let loaded = false;
let painted = false;

function bootTick() {
  if (!boot || !bootPct) return;
  const target = loaded ? 100 : painted ? 74 : 34;
  pct += Math.max(0.6, (target - pct) * 0.12);
  if (pct > target) pct = target;
  bootPct.textContent = String(Math.floor(pct)).padStart(2, "0");
  if (pct >= 99.5) finishBoot();
  else requestAnimationFrame(() => setTimeout(bootTick, 40));
}

function finishBoot() {
  if (!boot || boot.classList.contains("is-done")) return;
  bootPct.textContent = "100";
  boot.classList.add("is-done");
  document.body.classList.add("is-ready");
}

if (boot) {
  bootTick();
  window.addEventListener("load", () => {
    loaded = true;
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      loaded = true;
    });
  }
  // never let the curtain hang
  window.setTimeout(() => {
    loaded = true;
    if (pct > 88) finishBoot();
  }, 2600);
}

/* ---------- hero flow field ---------- */
const heroCanvas = document.getElementById("flowCanvas");
const flow = heroCanvas ? new FlowField(heroCanvas) : null;
if (flow) flow.start();
initCardCanvases();

/* live stats in the hero corner */
(function stats() {
  let frames = 0;
  let mark = performance.now();
  function tick(t) {
    frames += 1;
    if (t - mark >= 600) {
      const fps = document.getElementById("fpsLabel");
      const signals = document.getElementById("particleLabel");
      if (fps) fps.textContent = String(Math.round((frames * 1000) / (t - mark)));
      if (signals && flow) signals.textContent = String(flow.particles.length);
      frames = 0;
      mark = t;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ---------- globe ---------- */
const globeCanvas = document.getElementById("globeCanvas");
const chips = document.getElementById("cityChips");
let globe = null;

function buildChips(current) {
  if (!chips) return;
  chips.innerHTML = "";
  CITIES.forEach((city) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.dataset.city = city.id;
    b.textContent = city.name[current] || city.name.en;
    b.setAttribute("aria-pressed", city.id === "seoul" ? "true" : "false");
    b.addEventListener("click", () => {
      if (globe) globe.select(city.id, true);
    });
    chips.appendChild(b);
  });
}

if (globeCanvas) {
  globe = new Globe(globeCanvas, {
    onSelect: () => {
      const id = globe.selected;
      document.querySelectorAll(".chip").forEach((c) => {
        const active = c.dataset.city === id;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }
  });
  globe.start();
  buildChips(lang);
  globe.select("seoul", false);
}

/* ---------- deck ---------- */
const deck = new Deck();
deck.bind();

/* ---------- playground ---------- */
const play = initPlayground();

/* ---------- language ---------- */
const langToggle = document.getElementById("langToggle");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    const next = getLang() === "en" ? "ko" : "en";
    setLang(next);
    if (globe) globe.setLang(next);
    if (deck) deck.updateLabels();
    if (play) play.setLang();
    buildChips(next);
    if (globe) {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-active", c.dataset.city === globe.selected);
      });
    }
    fitType();
  });
}

/* ---------- clocks ---------- */
function seoulParts() {
  const now = new Date();
  let time = "--:--:--";
  try {
    time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now);
  } catch (err) {
    /* keep placeholder */
  }
  return { now, time };
}

function tickClocks() {
  const { now, time } = seoulParts();
  const nav = document.getElementById("navClock");
  if (nav) nav.textContent = `SEOUL ${time}`;
  const out = document.getElementById("outroClock");
  if (out) out.textContent = time;
  const date = document.getElementById("outroDate");
  if (date) {
    const ko = document.documentElement.lang === "ko";
    try {
      if (ko) {
        date.textContent = new Intl.DateTimeFormat("ko-KR", {
          timeZone: "Asia/Seoul",
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "long"
        }).format(now);
      } else {
        const text = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Seoul",
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric"
        }).format(now);
        date.textContent = text.replace(/,/g, " ·").toUpperCase();
      }
    } catch (err) {
      date.textContent = "";
    }
  }
}
tickClocks();
window.setInterval(tickClocks, 1000);

/* ---------- nav state ---------- */
const nav = document.getElementById("nav");
function onScroll() {
  if (!nav) return;
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- reveals ---------- */
const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          window.setTimeout(() => el.classList.add("is-in"), delay);
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
  // stagger within the same block
  document.querySelectorAll(".hero .reveal").forEach((el, i) => {
    el.dataset.delay = String(120 + i * 90);
  });
  document.querySelectorAll(".bento .reveal").forEach((el, i) => {
    el.dataset.delay = String((i % 3) * 90);
  });
}

/* ---------- cursor + magnetic ---------- */
const cursor = document.getElementById("cursor");
if (cursor && finePointer) {
  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;
  let ty = cy;
  let on = false;

  window.addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!on) {
      on = true;
      cursor.classList.add("is-on");
      cx = tx;
      cy = ty;
    }
    const el = e.target;
    const interactive = el && el.closest ? el.closest("a, button, .chip, input, canvas") : null;
    cursor.classList.toggle("is-hover", Boolean(interactive));
  });

  window.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-on");
    on = false;
  });

  (function loop() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  })();
}

if (finePointer && !reduceMotion) {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${mx * 0.12}px, ${my * 0.18}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- display type fit (keeps headlines from clipping) ---------- */
const heroTitle = document.querySelector(".hero__title");

function fitHeroTitle() {
  if (!heroTitle) return;
  heroTitle.style.fontSize = "";
  const base = parseFloat(getComputedStyle(heroTitle).fontSize) || 0;
  const avail = heroTitle.clientWidth;
  const lines = Array.from(heroTitle.querySelectorAll(".line > span"));
  if (!base || !avail || !lines.length) return;
  const widest = lines.reduce((m, el) => Math.max(m, el.getBoundingClientRect().width), 0);
  if (widest > avail * 1.005) {
    heroTitle.style.fontSize = Math.max(26, Math.floor(base * (avail / widest))) + "px";
  }
}

function fitBlocks() {
  document.querySelectorAll(".h2, .outro__title").forEach((el) => {
    el.style.fontSize = "";
    const base = parseFloat(getComputedStyle(el).fontSize) || 0;
    const avail = el.clientWidth;
    if (!base || !avail) return;
    const widest = el.scrollWidth;
    if (widest > avail * 1.005) {
      el.style.fontSize = Math.max(22, Math.floor(base * (avail / widest))) + "px";
    }
  });
}

function fitType() {
  fitHeroTitle();
  fitBlocks();
}

let fitTimer = 0;
function scheduleFit() {
  clearTimeout(fitTimer);
  fitTimer = window.setTimeout(fitType, 120);
}
fitType();
window.addEventListener("resize", scheduleFit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitType());
window.addEventListener("load", () => fitType());

/* ---------- misc links ---------- */
document.querySelectorAll("[data-go-deck]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById("deck");
    if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => {
      const power = document.getElementById("powerBtn");
      if (power) power.focus({ preventScroll: true });
    }, 700);
  });
});

const topBtn = document.getElementById("topBtn");
if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

/* ---------- card canvases redraw after lang/font settle ---------- */
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => initCardCanvases());
}

/* small helper: mark the body ready once first paint is done */
requestAnimationFrame(() => {
  painted = true;
});

/* read-only handle for debugging the room from the console */
window.TK = { globe, deck, play, flow };
