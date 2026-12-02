/* Playground — gravity balls that play a pentatonic scale */

import { t, getLang } from "./i18n.js";

const SCALE = [
  { note: "A3", f: 220.0 },
  { note: "C4", f: 261.63 },
  { note: "D4", f: 293.66 },
  { note: "E4", f: 329.63 },
  { note: "G4", f: 392.0 },
  { note: "A4", f: 440.0 },
  { note: "C5", f: 523.25 },
  { note: "D5", f: 587.33 },
  { note: "E5", f: 659.25 },
  { note: "G5", f: 783.99 }
];

const HUES = [190, 12, 74, 44, 205];

function rand(a, b) {
  return a + Math.random() * (b - a);
}

export class Playground {
  constructor() {
    this.stage = document.getElementById("playStage");
    this.canvas = document.getElementById("playCanvas");
    if (!this.stage || !this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.balls = [];
    this.sparks = [];
    this.gravity = true;
    this.sound = true;
    this.sprites = new Map();
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.last = 0;
    this.raf = 0;
    this.visible = true;
    this.pointerDown = false;
    this.lastSpawn = 0;
    this.audio = null;
    this.recent = [];
    this.seq = 0;
    this.frame = this.frame.bind(this);
    this.resize = this.resize.bind(this);
  }

  start() {
    this.resize();
    this.bind();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  bind() {
    this.ro = new ResizeObserver(this.resize);
    this.ro.observe(this.stage);
    this.canvas.addEventListener("pointerdown", (e) => this.onDown(e));
    window.addEventListener("pointermove", (e) => this.onMove(e), { passive: true });
    window.addEventListener("pointerup", () => {
      this.pointerDown = false;
    });

    const clear = document.getElementById("btnClear");
    if (clear) clear.addEventListener("click", () => this.clear());
    const grav = document.getElementById("btnGravity");
    if (grav) {
      grav.addEventListener("click", () => this.toggleGravity());
      this.syncGravity();
    }
    const burst = document.getElementById("btnBurst");
    if (burst) burst.addEventListener("click", () => this.burst());
    const snd = document.getElementById("btnSound");
    if (snd) {
      snd.setAttribute("aria-pressed", "true");
      snd.addEventListener("click", () => this.toggleSound());
    }

    if ("IntersectionObserver" in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            this.visible = e.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      this.io.observe(this.stage);
    }
  }

  resize() {
    const rect = this.stage.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.sprites.clear();
    for (const b of this.balls) {
      b.x = Math.min(Math.max(b.r, b.x), this.w - b.r);
      b.y = Math.min(Math.max(b.r, b.y), this.h - b.r);
    }
  }

  local(e) {
    const rect = this.canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  onDown(e) {
    if (e.button !== undefined && e.button > 0) return;
    const p = this.local(e);
    this.pointerDown = true;
    this.ensureAudio();
    const now = performance.now();
    if (now - this.lastSpawn > 80) {
      this.lastSpawn = now;
      this.drop(p.x, p.y, true);
    }
    const hint = document.getElementById("playHint");
    if (hint) hint.classList.add("is-hidden");
  }

  onMove(e) {
    if (!this.pointerDown) return;
    const now = performance.now();
    if (now - this.lastSpawn < 110) return;
    this.lastSpawn = now;
    const p = this.local(e);
    if (p.x < 0 || p.y < 0 || p.x > this.w || p.y > this.h) return;
    this.drop(p.x, p.y, false);
  }

  drop(x, y, strong) {
    const r = rand(9, 20);
    const idx = Math.max(
      0,
      Math.min(SCALE.length - 1, Math.round((1 - Math.min(1, Math.max(0, y / this.h))) * (SCALE.length - 1)))
    );
    const ball = {
      x: Math.min(Math.max(r + 2, x), this.w - r - 2),
      y: Math.min(Math.max(r + 2, y), this.h - r - 2),
      vx: rand(-160, 160) * (strong ? 1 : 0.7),
      vy: strong ? rand(-260, -40) : rand(-90, 40),
      r,
      idx,
      hue: HUES[this.seq % HUES.length],
      lastNote: 0,
      born: performance.now()
    };
    this.seq += 1;
    this.balls.push(ball);
    if (this.balls.length > 26) this.balls.shift();
    this.updateHud();
    if (strong) this.playNote(ball, 0.32, 0.55);
    return ball;
  }

  burst() {
    this.ensureAudio();
    const cx = this.w / 2;
    const cy = this.h * 0.45;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.2;
      const r = rand(9, 15);
      const sp = rand(180, 520);
      const ball = {
        x: cx + Math.cos(a) * (this.w * 0.12),
        y: cy + Math.sin(a) * (this.h * 0.12),
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 120,
        r,
        idx: i % SCALE.length,
        hue: HUES[i % HUES.length],
        lastNote: 0,
        born: performance.now()
      };
      this.balls.push(ball);
      window.setTimeout(() => this.playNote(ball, 0.26, 0.5), i * 32);
    }
    while (this.balls.length > 30) this.balls.shift();
    this.updateHud();
    const hint = document.getElementById("playHint");
    if (hint) hint.classList.add("is-hidden");
  }

  clear() {
    this.balls = [];
    this.sparks = [];
    this.updateHud();
  }

  toggleGravity() {
    this.gravity = !this.gravity;
    this.syncGravity();
  }

  syncGravity() {
    const btn = document.getElementById("btnGravity");
    if (!btn) return;
    btn.classList.toggle("is-on", this.gravity);
    btn.setAttribute("aria-pressed", this.gravity ? "true" : "false");
    btn.textContent = this.gravity ? t("play.gravity") : t("play.gravityOff");
  }

  toggleSound() {
    this.sound = !this.sound;
    const btn = document.getElementById("btnSound");
    if (btn) {
      btn.setAttribute("aria-pressed", this.sound ? "true" : "false");
      btn.setAttribute("aria-label", t(this.sound ? "play.soundOn" : "play.soundOff"));
    }
    if (this.sound) this.ensureAudio();
  }

  updateHud() {
    const c = document.getElementById("playCount");
    if (!c) return;
    const n = this.balls.length;
    const tpl = t("play.units");
    c.innerHTML = tpl.replace("{n}", `<b>${n}</b>`);
  }

  ensureAudio() {
    if (this.audio) {
      if (this.audio.state === "suspended") this.audio.resume();
      return;
    }
    if (!this.sound) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = 0.5;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 10;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.3;
    master.connect(comp);
    comp.connect(ctx.destination);
    this.audio = ctx;
    this.master = master;
  }

  playNote(ball, gainScale, pluck) {
    if (!this.sound) return;
    if (!this.audio) return;
    const now = performance.now();
    if (now - ball.lastNote < 110) return;
    if (now - (this.lastGlobal || 0) < 55) return;
    this.lastGlobal = now;
    ball.lastNote = now;

    const s = SCALE[ball.idx];
    const ctx = this.audio;
    const time = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(gainScale, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + (pluck ? 0.5 : 0.9));

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = s.f;
    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = s.f * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.28;

    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.master);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + 1.0);
    osc2.stop(time + 1.0);

    const readout = document.getElementById("noteReadout");
    if (readout) readout.textContent = `${s.note} —`;
  }

  step(dt) {
    const w = this.w;
    const h = this.h;
    const g = this.gravity ? 1550 : 0;
    const balls = this.balls;

    for (const b of balls) {
      b.vy += g * dt;
      b.vx *= 1 - 0.06 * dt;
      b.vy *= 1 - 0.02 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * 0.86;
        this.impact(b);
      } else if (b.x + b.r > w) {
        b.x = w - b.r;
        b.vx = -Math.abs(b.vx) * 0.86;
        this.impact(b);
      }
      if (b.y + b.r > h) {
        b.y = h - b.r;
        b.vy = -Math.abs(b.vy) * 0.88;
        this.impact(b);
      } else if (b.y - b.r < 0) {
        b.y = b.r;
        b.vy = Math.abs(b.vy) * 0.8;
        this.impact(b);
      }
    }

    // pairwise collisions
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i];
        const b = balls[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        const min = a.r + b.r;
        if (d === 0) {
          dx = 0.01;
          d = 0.01;
        }
        if (d < min) {
          const nx = dx / d;
          const ny = dy / d;
          const overlap = min - d;
          a.x -= nx * overlap * 0.5;
          a.y -= ny * overlap * 0.5;
          b.x += nx * overlap * 0.5;
          b.y += ny * overlap * 0.5;

          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const sep = rvx * nx + rvy * ny;
          if (sep < 0) {
            const e = 0.9;
            const imp = (-(1 + e) * sep) / 2;
            a.vx -= imp * nx;
            a.vy -= imp * ny;
            b.vx += imp * nx;
            b.vy += imp * ny;
            const speed = Math.abs(sep);
            if (speed > 45) {
              this.spark((a.x + b.x) / 2, (a.y + b.y) / 2, (a.hue + b.hue) / 2, speed);
            }
            const louder = speed > 260 ? a : b;
            this.playNote(louder, Math.min(0.4, 0.1 + speed / 1600), false);
          }
        }
      }
    }

    // sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 420 * dt;
      s.life -= dt * 1.9;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }
  }

  impact(b) {
    const speed = Math.hypot(b.vx, b.vy);
    if (speed > 70) {
      this.playNote(b, Math.min(0.34, 0.07 + speed / 2200), true);
      if (speed > 340) this.spark(b.x, b.y, b.hue, speed * 0.6);
    }
  }

  spark(x, y, hue, speed) {
    const n = 3 + Math.min(5, (speed / 200) | 0);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(40, 240);
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: rand(0.3, 0.7),
        hue
      });
    }
  }

  sprite(hue) {
    const key = Math.round(hue);
    if (this.sprites.has(key)) return this.sprites.get(key);
    const size = 128;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.22, `hsla(${hue}, 100%, 82%, 0.98)`);
    grad.addColorStop(0.55, `hsla(${hue}, 100%, 62%, 0.42)`);
    grad.addColorStop(1, `hsla(${hue}, 100%, 55%, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    this.sprites.set(key, c);
    return c;
  }

  frame(now) {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.033, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (!this.visible || document.hidden) return;

    // two substeps for steadier stacking
    this.stepSmall(dt / 2);
    this.stepSmall(dt / 2);
    this.draw();
  }

  stepSmall(dt) {
    this.step(dt);
  }

  draw() {
    const ctx = this.ctx;
    const { w, h } = this;
    ctx.clearRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";

    for (const b of this.balls) {
      const sprite = this.sprite(b.hue);
      const size = b.r * 4.2;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(sprite, b.x - size / 2, b.y - size / 2, size, size);
      ctx.globalAlpha = 1;
      // solid core
      ctx.beginPath();
      ctx.fillStyle = `hsla(${b.hue}, 100%, 88%, 0.95)`;
      ctx.arc(b.x, b.y, b.r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const s of this.sparks) {
      ctx.globalAlpha = Math.max(0, Math.min(1, s.life * 1.4));
      ctx.fillStyle = `hsla(${s.hue}, 100%, 78%, 0.9)`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  setLang() {
    this.syncGravity();
    this.updateHud();
  }
}

export function initPlayground() {
  const pg = new Playground();
  pg.start();
  pg.updateHud();
  return pg;
}
