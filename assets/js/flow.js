/* Hero flow field + decorative card canvases (no images, all drawn) */

import { isLand } from "./landmask.js";

const PALETTE = [
  { h: 194, s: 100, l: 78 }, // ice
  { h: 194, s: 100, l: 78 },
  { h: 194, s: 100, l: 78 },
  { h: 74, s: 100, l: 68 }, // acid
  { h: 12, s: 100, l: 62 } // coral
];

function fieldAngle(x, y, t) {
  return (
    Math.sin(x * 0.0016 + t * 0.16) * 1.7 +
    Math.cos(y * 0.0021 - t * 0.11) * 1.6 +
    Math.sin((x + y) * 0.0011 + t * 0.06) * 1.2
  );
}

export class FlowField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.particles = [];
    this.pointer = { x: -9999, y: -9999, active: false };
    this.time = 0;
    this.last = 0;
    this.raf = 0;
    this.running = false;
    this.visible = true;
    this.frame = this.frame.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onPointer = this.onPointer.bind(this);
    this.onLeave = this.onLeave.bind(this);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    window.addEventListener("resize", this.onResize);
    const hero = this.canvas.parentElement;
    hero.addEventListener("pointermove", this.onPointer, { passive: true });
    hero.addEventListener("pointerleave", this.onLeave, { passive: true });
    window.addEventListener("blur", this.onLeave);
    if ("IntersectionObserver" in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            this.visible = e.isIntersecting;
          });
        },
        { threshold: 0.02 }
      );
      this.io.observe(this.canvas);
    }
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  onResize() {
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.clearRect(0, 0, this.w, this.h);
    this.build();
  }

  build() {
    const area = this.w * this.h;
    const target = Math.round(Math.min(1100, Math.max(180, area / 7600)));
    const count = window.innerWidth < 720 ? Math.round(target * 0.5) : target;
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push(this.spawn(true));
    }
  }

  spawn(anywhere) {
    const p = PALETTE[(Math.random() * PALETTE.length) | 0];
    return {
      x: Math.random() * this.w,
      y: anywhere ? Math.random() * this.h : Math.random() * this.h,
      speed: 0.5 + Math.random() * 1.35,
      life: 0,
      max: 220 + Math.random() * 420,
      size: 0.5 + Math.random() * 0.95,
      alpha: 0.12 + Math.random() * 0.42,
      hue: p.h + (Math.random() * 16 - 8),
      sat: p.s,
      lig: p.l
    };
  }

  onPointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX - rect.left;
    this.pointer.y = e.clientY - rect.top;
    this.pointer.active = true;
  }

  onLeave() {
    this.pointer.active = false;
  }

  frame(now) {
    this.raf = requestAnimationFrame(this.frame);
    if (!this.running) return;
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (!this.visible || document.hidden) return;
    this.time += dt;
    this.step(dt);
  }

  step(dt) {
    const ctx = this.ctx;
    const { w, h } = this;
    const t = this.time;

    // fade previous trails without touching the CSS background
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.075)";
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";
    const stepScale = dt * 60;
    const px = this.pointer.x;
    const py = this.pointer.y;
    const R = Math.min(300, Math.max(150, Math.min(w, h) * 0.38));

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      let a = fieldAngle(p.x, p.y, t);

      if (this.pointer.active) {
        const dx = p.x - px;
        const dy = p.y - py;
        const d = Math.hypot(dx, dy);
        if (d < R && d > 0.5) {
          const push = 1 - d / R;
          // swirl around the pointer, pulled slightly inward
          const tangent = Math.atan2(dy, dx) + Math.PI * 0.5;
          a = a * (1 - push) + (tangent + Math.PI * 0.18) * push;
          p.x += (dx / d) * push * 0.9 * stepScale;
          p.y += (dy / d) * push * 0.9 * stepScale;
        }
      }

      const nx = p.x + Math.cos(a) * p.speed * stepScale;
      const ny = p.y + Math.sin(a) * p.speed * stepScale;

      ctx.beginPath();
      ctx.strokeStyle = `hsla(${p.hue},${p.sat}%,${p.lig}%,${p.alpha})`;
      ctx.lineWidth = p.size;
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      p.x = nx;
      p.y = ny;
      p.life += stepScale;

      const out = p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20;
      if (out || p.life > p.max) {
        this.particles[i] = this.spawn(false);
        this.particles[i].life = 0;
      }
    }

    ctx.globalCompositeOperation = "source-over";
  }
}

/* ---------- small decorative canvases inside the bento cards ---------- */

function fit(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: rect.width, h: rect.height };
}

function drawFlowStill(canvas) {
  const { ctx, w, h } = fit(canvas);
  if (!w || !h) return;
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  const count = Math.round(Math.min(620, Math.max(160, (w * h) / 1100)));
  const t = 1.4;
  for (let i = 0; i < count; i++) {
    let x = Math.random() * w;
    let y = Math.random() * h;
    const p = PALETTE[(Math.random() * PALETTE.length) | 0];
    const alpha = 0.1 + Math.random() * 0.45;
    ctx.strokeStyle = `hsla(${p.h},${p.s}%,${p.l}%,${alpha})`;
    ctx.lineWidth = 0.6 + Math.random() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const steps = 12 + ((Math.random() * 28) | 0);
    for (let s = 0; s < steps; s++) {
      const a = fieldAngle(x, y, t);
      x += Math.cos(a) * 1.7;
      y += Math.sin(a) * 1.7;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
}

function drawGlobeStill(canvas) {
  const { ctx, w, h } = fit(canvas);
  if (!w || !h) return;
  ctx.clearRect(0, 0, w, h);
  const cx = w * 0.72;
  const cy = h * 0.42;
  const R = Math.min(w, h) * 0.46;
  const n = 1400;
  const rotY = 2.1;
  const rotX = 0.32;
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  for (let i = 0; i < n; i++) {
    const y0 = 1 - 2 * ((i + 0.5) / n);
    const r = Math.sqrt(Math.max(0, 1 - y0 * y0));
    const phi = i * 2.399963229728653;
    const x0 = Math.cos(phi) * r;
    const z0 = Math.sin(phi) * r;
    const lat = (Math.asin(y0) * 180) / Math.PI;
    const lon = ((i * 137.50776405003785) % 360) - 180;
    const land = isLand(lat, lon);
    const xr = x0 * cosY + z0 * sinY;
    const zr = -x0 * sinY + z0 * cosY;
    const yr = y0 * cosX - zr * sinX;
    const zr2 = y0 * sinX + zr * cosX;
    if (zr2 < 0) continue;
    const sx = cx + xr * R;
    const sy = cy - yr * R;
    const depth = zr2;
    if (land) {
      const a = 0.1 + depth * 0.6;
      ctx.fillStyle = depth > 0.8 ? `rgba(210,245,255,${a})` : `rgba(180,225,245,${a * 0.7})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.55 + depth * 1.15, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = `rgba(139,233,255,${0.03 + depth * 0.05})`;
      ctx.fillRect(sx, sy, 0.8, 0.8);
    }
  }
}

export function initCardCanvases() {
  const flow = document.querySelector('[data-mini="flow"]');
  const globe = document.querySelector('[data-mini="earth"]');
  const draw = () => {
    if (flow) drawFlowStill(flow);
    if (globe) drawGlobeStill(globe);
  };
  draw();
  let timer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(draw, 180);
  });
}
