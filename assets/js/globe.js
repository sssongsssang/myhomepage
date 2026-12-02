/* Interactive dot-matrix globe — drag to spin, tap a city */

import { CITIES, SEOUL, toRad, distanceKm } from "./cities.js";
import { t, getLang } from "./i18n.js";
import { isLand } from "./landmask.js";

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const TAU = Math.PI * 2;

function normDeg(d) {
  let v = ((d + 180) % 360 + 360) % 360 - 180;
  return v;
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function shortAngle(from, to) {
  let diff = (to - from) % TAU;
  if (diff > Math.PI) diff -= TAU;
  if (diff < -Math.PI) diff += TAU;
  return from + diff;
}

export class Globe {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onSelect = opts.onSelect || function () {};
    this.w = 0;
    this.h = 0;
    this.dpr = 1;
    this.rotY = -2.35;
    this.rotX = 0.34;
    this.vel = 0;
    this.dragging = false;
    this.moved = 0;
    this.lastX = 0;
    this.lastY = 0;
    this.lastInteract = 0;
    this.selected = "seoul";
    this.pins = [];
    this.dots = [];
    this.anim = null;
    this.hover = null;
    this.last = 0;
    this.raf = 0;
    this.visible = true;
    this.lang = getLang();
    this.glow = null;
    this.frame = this.frame.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);
    this.onResize = this.onResize.bind(this);
  }

  start() {
    this.resize();
    this.bind();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  bind() {
    const c = this.canvas;
    c.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
    window.addEventListener("resize", this.onResize);
    if ("IntersectionObserver" in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            this.visible = e.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      this.io.observe(c);
    }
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
    this.R = Math.min(this.w, this.h) * 0.42;
    this.cx = this.w / 2;
    this.cy = this.h / 2;

    const n = window.innerWidth < 720 ? 2800 : 4400;
    this.dots = this.buildDots();

    this.glow = this.ctx.createRadialGradient(
      this.cx,
      this.cy,
      this.R * 0.2,
      this.cx,
      this.cy,
      this.R * 1.55
    );
    this.glow.addColorStop(0, "rgba(139,233,255,0.13)");
    this.glow.addColorStop(0.55, "rgba(139,233,255,0.05)");
    this.glow.addColorStop(1, "rgba(139,233,255,0)");

    // pre-baked dot colours (avoids building thousands of strings per frame)
    this.styles = [];
    for (let i = 0; i < 12; i++) {
      const k = i / 11;
      this.styles.push(`rgba(230,249,255,${(0.12 + k * 0.86).toFixed(3)})`);
      this.styles.push(`rgba(150,202,226,${(0.06 + k * 0.62).toFixed(3)})`);
    }

    // the atmosphere is drawn once per size, then blitted
    this.glowSprite = document.createElement("canvas");
    this.glowSprite.width = Math.max(1, Math.floor(this.w));
    this.glowSprite.height = Math.max(1, Math.floor(this.h));
    const gctx = this.glowSprite.getContext("2d");
    const grad = gctx.createRadialGradient(this.cx, this.cy, this.R * 0.2, this.cx, this.cy, this.R * 1.55);
    grad.addColorStop(0, "rgba(139,233,255,0.14)");
    grad.addColorStop(0.55, "rgba(139,233,255,0.05)");
    grad.addColorStop(1, "rgba(139,233,255,0)");
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, this.w, this.h);
  }

  buildDots() {
    const out = [];
    const step = 1.4;
    for (let lat = -89; lat <= 89.001; lat += step) {
      const la = lat * D2R;
      const lonStep = step / Math.max(0.18, Math.cos(la));
      const n = Math.max(12, Math.round(360 / lonStep));
      for (let k = 0; k < n; k++) {
        const lon = -180 + (k + 0.5) * (360 / n);
        if (!isLand(lat, lon)) continue;
        const lo = lon * D2R;
        out.push({
          x: Math.cos(la) * Math.cos(lo),
          y: Math.sin(la),
          z: Math.cos(la) * Math.sin(lo)
        });
      }
    }
    return out;
  }

  project(lat, lon) {
    const la = lat * D2R;
    const lo = lon * D2R;
    const x = Math.cos(la) * Math.cos(lo);
    const y = Math.sin(la);
    const z = Math.cos(la) * Math.sin(lo);
    return this.rotate(x, y, z);
  }

  rotate(x, y, z) {
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const xr = x * cosY + z * sinY;
    const zr = -x * sinY + z * cosY;
    const yr = y * cosX - zr * sinX;
    const zr2 = y * sinX + zr * cosX;
    return { sx: this.cx + xr * this.R, sy: this.cy - yr * this.R, z: zr2 };
  }

  onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    this.dragging = true;
    this.moved = 0;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.vel = 0;
    this.anim = null;
    this.lastInteract = performance.now();
    this.canvas.classList.add("is-dragging");
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* not all browsers allow capture on canvas */
    }
  }

  onPointerMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const local = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    this.lastPoint = local;

    if (this.dragging) {
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      this.rotY += dx * 0.0062;
      this.rotX = Math.max(-1.1, Math.min(1.1, this.rotX - dy * 0.0055));
      this.vel = dx * 0.0062;
      this.lastInteract = performance.now();
      this.hideHint();
      return;
    }

    if (local.x >= 0 && local.y >= 0 && local.x <= this.w && local.y <= this.h) {
      this.hover = this.pick(local.x, local.y);
      this.canvas.style.cursor = this.hover ? "pointer" : "grab";
    } else {
      this.hover = null;
    }
  }

  onPointerUp(e) {
    if (!this.dragging) return;
    this.dragging = false;
    this.canvas.classList.remove("is-dragging");
    this.lastInteract = performance.now();
    if (this.moved < 10) {
      const rect = this.canvas.getBoundingClientRect();
      const x = typeof e.clientX === "number" ? e.clientX - rect.left : this.lastPoint ? this.lastPoint.x : -1;
      const y = typeof e.clientY === "number" ? e.clientY - rect.top : this.lastPoint ? this.lastPoint.y : -1;
      const hit = this.pick(x, y);
      if (hit) this.select(hit.id, true);
    }
    if (Math.abs(this.vel) > 0.0004) this.anim = null;
  }

  pick(x, y) {
    let best = null;
    let bestD = 26;
    for (const p of this.pins) {
      if (!p.visible) continue;
      const d = Math.hypot(p.sx - x, p.sy - y);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  }

  hideHint() {
    const hint = document.getElementById("globeHint");
    if (hint && !hint.classList.contains("is-hidden")) hint.classList.add("is-hidden");
  }

  select(id, fromUser) {
    const city = CITIES.find((c) => c.id === id);
    if (!city) return;
    this.selected = id;
    this.lang = getLang();
    const targetY = shortAngle(this.rotY, toRad(city.lon) - Math.PI / 2);
    this.anim = {
      fromY: this.rotY,
      toY: targetY,
      fromX: this.rotX,
      toX: Math.max(-1.1, Math.min(1.1, toRad(city.lat))),
      start: performance.now(),
      dur: 900
    };
    this.vel = 0;
    this.lastInteract = performance.now();
    if (fromUser) this.hideHint();
    this.onSelect(city);
    this.updatePanel();
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.city === id);
    });
  }

  setLang(lang) {
    this.lang = lang;
    this.updatePanel();
  }

  updatePanel() {
    const city = CITIES.find((c) => c.id === this.selected) || SEOUL;
    const $ = (id) => document.getElementById(id);
    const name = $("cityName");
    const code = $("cityCode");
    const line = $("cityLine");
    const coord = $("cityCoord");
    const dist = $("cityDist");
    if (name) name.textContent = city.name[this.lang] || city.name.en;
    if (code) code.textContent = city.code;
    if (line) line.textContent = city.line[this.lang] || city.line.en;
    if (coord) {
      const latTxt = `${Math.abs(city.lat).toFixed(2)}°${city.lat >= 0 ? "N" : "S"}`;
      const lonTxt = `${Math.abs(city.lon).toFixed(2)}°${city.lon >= 0 ? "E" : "W"}`;
      coord.textContent = `${latTxt} ${lonTxt}`;
    }
    if (dist) {
      const km = distanceKm(SEOUL, city);
      if (km === 0) dist.textContent = this.lang === "ko" ? "여기" : "HOME BASE";
      else dist.textContent = t("earth.distance", this.lang).replace("{km}", km.toLocaleString(this.lang === "ko" ? "ko-KR" : "en-US"));
    }
    this.tickTime(true);
  }

  tickTime(force) {
    const city = CITIES.find((c) => c.id === this.selected) || SEOUL;
    const el = document.getElementById("cityTime");
    if (!el) return;
    let text = "--:--:--";
    try {
      text = new Intl.DateTimeFormat("en-GB", {
        timeZone: city.tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      }).format(new Date());
    } catch (err) {
      text = "--:--:--";
    }
    if (force || el.textContent !== text) el.textContent = text;
  }

  frame(now) {
    this.raf = requestAnimationFrame(this.frame);
    if (!this.visible || document.hidden) {
      this.last = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;

    if (this.anim) {
      const k = Math.min(1, (now - this.anim.start) / this.anim.dur);
      const e = easeOutCubic(k);
      this.rotY = this.anim.fromY + (this.anim.toY - this.anim.fromY) * e;
      this.rotX = this.anim.fromX + (this.anim.toX - this.anim.fromX) * e;
      if (k >= 1) this.anim = null;
    } else if (!this.dragging) {
      if (Math.abs(this.vel) > 0.0002) {
        this.rotY += this.vel * dt * 60;
        this.vel *= 0.945;
      } else if (now - this.lastInteract > 3200) {
        this.rotY += 0.0026 * dt * 60;
      }
    }

    this.draw(now);
    this.tickTime();
  }

  draw(now) {
    const ctx = this.ctx;
    const { cx, cy, R } = this;
    ctx.clearRect(0, 0, this.w, this.h);

    // atmosphere (cached bitmap)
    if (this.glowSprite) ctx.drawImage(this.glowSprite, 0, 0, this.w, this.h);

    // outer rings
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.005, 0, TAU);
    ctx.stroke();

    ctx.strokeStyle = "rgba(139,233,255,0.06)";
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.11, 0, TAU);
    ctx.stroke();

    // dots, bucketed by shade so the canvas changes state only a few times
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const buckets = this.buckets || (this.buckets = Array.from({ length: 24 }, () => []));
    for (let i = 0; i < buckets.length; i++) buckets[i].length = 0;
    for (let i = 0; i < this.dots.length; i++) {
      const d = this.dots[i];
      const xr = d.x * cosY + d.z * sinY;
      const zr = -d.x * sinY + d.z * cosY;
      const yr = d.y * cosX - zr * sinX;
      const zr2 = d.y * sinX + zr * cosX;
      if (zr2 < -0.08) continue;
      const sx = cx + xr * R;
      const sy = cy - yr * R;
      const depth = (zr2 + 0.08) / 1.08;
      const lambert = xr * -0.46 + yr * 0.58 + zr2 * 0.67;
      const light = 0.5 + Math.max(0, lambert) * 0.8;
      const k = Math.max(0, Math.min(11, Math.round(depth * light * 11)));
      const b = buckets[k * 2 + (depth > 0.5 ? 0 : 1)];
      const size = 0.75 + depth * 0.85;
      b.push(sx - size / 2, sy - size / 2, size);
    }
    for (let i = 0; i < buckets.length; i++) {
      const b = buckets[i];
      if (!b.length) continue;
      ctx.fillStyle = this.styles[i];
      for (let j = 0; j < b.length; j += 3) {
        ctx.fillRect(b[j], b[j + 1], b[j + 2], b[j + 2]);
      }
    }

    // city pins
    this.pins = [];
    const visibleCities = [];
    for (const city of CITIES) {
      const p = this.project(city.lat, city.lon);
      const visible = p.z > 0.02;
      this.pins.push({ id: city.id, sx: p.sx, sy: p.sy, z: p.z, visible });
      if (visible) visibleCities.push({ city, ...p });
    }
    visibleCities.sort((a, b) => b.z - a.z);

    const placed = [];
    ctx.textBaseline = "middle";
    for (const v of visibleCities) {
      const active = v.city.id === this.selected;
      const hover = this.hover && this.hover.id === v.city.id;
      const alpha = active ? 1 : Math.min(0.85, 0.28 + v.z * 0.6);
      const r = active ? 3.4 : 2.2;

      if (active) {
        const pulse = (Math.sin(now / 420) + 1) * 0.5;
        ctx.strokeStyle = `rgba(255,92,61,${0.45 - pulse * 0.3})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(v.sx, v.sy, 6 + pulse * 9, 0, TAU);
        ctx.stroke();
      }

      ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.5})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(v.sx, v.sy - r);
      ctx.lineTo(v.sx, v.sy - r - 7);
      ctx.stroke();

      ctx.fillStyle = active ? "#ff5c3d" : hover ? "#d9ff5b" : `rgba(139,233,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(v.sx, v.sy, r, 0, TAU);
      ctx.fill();

      ctx.fillStyle = active ? "#ffffff" : `rgba(225,235,242,${alpha * 0.9})`;
      ctx.font = `${active ? "500" : "400"} 9px "JetBrains Mono", ui-monospace, monospace`;
      const label = v.city.name[this.lang] || v.city.name.en;
      const tw = ctx.measureText(label).width;
      let lx = v.sx + 8;
      if (lx + tw > this.w - 4) lx = v.sx - 8 - tw;
      const ly = v.sy - r - 12;
      const box = { x: lx - 2, y: ly - 7, w: tw + 4, h: 14 };
      const overlaps = placed.some(
        (b) =>
          box.x < b.x + b.w && box.x + box.w > b.x && box.y < b.y + b.h && box.y + box.h > b.y
      );
      if (!overlaps || active) {
        placed.push(box);
        ctx.fillText(label, lx, ly);
      }
    }

    // HUD
    const lonEl = document.getElementById("globeLon");
    const latEl = document.getElementById("globeLat");
    if (lonEl) lonEl.textContent = `LON ${normDeg(this.rotY * R2D + 90).toFixed(2)}°`;
    if (latEl) latEl.textContent = `LAT ${(this.rotX * R2D).toFixed(2)}°`;
  }
}
