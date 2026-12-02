/* The Deck — four synthesized channels, mixed live with Web Audio */

import { t, getLang } from "./i18n.js";

const CHANNELS = ["rain", "synth", "beat", "vinyl"];

function makeNoise(ctx, seconds, brown) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    } else {
      data[i] = white;
    }
  }
  return buf;
}

function makeVinylBuffer(ctx) {
  const seconds = 6;
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  // quiet surface hiss
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.035;
  }
  // dust and pops
  const pops = 90;
  for (let p = 0; p < pops; p++) {
    const start = Math.floor(Math.random() * (len - 4000));
    const amp = 0.25 + Math.random() * 0.75;
    const dur = 30 + Math.floor(Math.random() * 320);
    for (let i = 0; i < dur; i++) {
      const env = Math.pow(1 - i / dur, 2.6);
      data[start + i] += (Math.random() * 2 - 1) * amp * env;
    }
  }
  // a few low thumps
  for (let p = 0; p < 6; p++) {
    const start = Math.floor(Math.random() * (len - 6000));
    for (let i = 0; i < 1800; i++) {
      data[start + i] += Math.sin((i / 1800) * Math.PI * 2 * 55) * 0.12 * Math.pow(1 - i / 1800, 3);
    }
  }
  return buf;
}

export class Deck {
  constructor() {
    this.ctx = null;
    this.channels = {};
    this.power = false;
    this.masterValue = 0.7;
    this.volumes = { rain: 0, synth: 0, beat: 0, vinyl: 0 };
    this.on = { rain: false, synth: false, beat: false, vinyl: false };
    this.raf = 0;
    this.visible = true;
    this.step = 0;
    this.nextNote = 0;
    this.timer = 0;
    this.ready = false;
  }

  bind() {
    const powerBtn = document.getElementById("powerBtn");
    if (powerBtn) powerBtn.addEventListener("click", () => this.togglePower(!this.power));

    document.querySelectorAll("[data-ch-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-ch-toggle");
        this.toggleChannel(name, !this.on[name]);
      });
    });

    document.querySelectorAll("[data-ch-slider]").forEach((slider) => {
      const name = slider.getAttribute("data-ch-slider");
      this.volumes[name] = Number(slider.value) / 100;
      this.paintSlider(slider);
      slider.addEventListener("input", () => {
        this.volumes[name] = Number(slider.value) / 100;
        this.paintSlider(slider);
        const label = document.querySelector(`[data-ch-val="${name}"]`);
        if (label) label.textContent = String(Math.round(this.volumes[name] * 100));
        if (this.channels[name]) {
          this.applyChannel(name);
        }
      });
    });

    const master = document.getElementById("masterSlider");
    if (master) {
      master.addEventListener("input", () => {
        this.masterValue = Number(master.value) / 100;
        const label = document.getElementById("masterVal");
        if (label) label.textContent = String(Math.round(this.masterValue * 100));
        this.paintSlider(master);
        this.paintKnob();
        this.applyMaster();
      });
      this.paintSlider(master);
      this.paintKnob();
    }

    const scope = document.getElementById("scopeCanvas");
    if (scope && "IntersectionObserver" in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            this.visible = e.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      this.io.observe(scope);
    }
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  paintSlider(slider) {
    const min = Number(slider.min || 0);
    const max = Number(slider.max || 100);
    const v = Number(slider.value);
    const pct = ((v - min) / (max - min)) * 100;
    slider.style.setProperty("--fill", `${pct}%`);
  }

  paintKnob() {
    const dial = document.getElementById("knobDial");
    if (!dial) return;
    const deg = -135 + this.masterValue * 270;
    dial.style.transform = `translateX(-50%) rotate(${deg}deg)`;
  }

  ensure() {
    if (this.ctx) return this.ctx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    this.ctx = ctx;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0;

    this.powerGain = ctx.createGain();
    this.powerGain.gain.value = 0;

    this.limiter = ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -10;
    this.limiter.knee.value = 8;
    this.limiter.ratio.value = 8;
    this.limiter.attack.value = 0.004;
    this.limiter.release.value = 0.25;

    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.82;

    this.masterGain.connect(this.powerGain);
    this.powerGain.connect(this.limiter);
    this.limiter.connect(this.analyser);
    this.analyser.connect(ctx.destination);

    this.buildRain();
    this.buildSynth();
    this.buildBeat();
    this.buildVinyl();

    this.ready = true;
    this.applyMaster();

    const sr = document.getElementById("sampleRateLabel");
    if (sr) sr.textContent = `${Math.round(ctx.sampleRate / 1000)} kHz`;
    return ctx;
  }

  channelBus(name, max) {
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.connect(this.masterGain);
    this.channels[name] = { gain: g, max };
    return g;
  }

  buildRain() {
    const ctx = this.ctx;
    const bus = this.channelBus("rain", 0.85);

    const src = ctx.createBufferSource();
    src.buffer = makeNoise(ctx, 4, false);
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1250;
    bp.Q.value = 0.45;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 320;

    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = makeNoise(ctx, 5, true);
    bodySrc.loop = true;
    const bodyLp = ctx.createBiquadFilter();
    bodyLp.type = "lowpass";
    bodyLp.frequency.value = 480;
    const bodyGain = ctx.createGain();
    bodyGain.gain.value = 0.5;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 380;
    lfo.connect(lfoGain);
    lfoGain.connect(bp.frequency);

    const out = ctx.createGain();
    out.gain.value = 0.5;

    src.connect(hp);
    hp.connect(bp);
    bp.connect(out);
    bodySrc.connect(bodyLp);
    bodyLp.connect(bodyGain);
    bodyGain.connect(out);
    out.connect(bus);

    src.start();
    bodySrc.start();
    lfo.start();
  }

  buildSynth() {
    const ctx = this.ctx;
    const bus = this.channelBus("synth", 0.75);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 620;
    lp.Q.value = 1.4;

    const trem = ctx.createGain();
    trem.gain.value = 0.86;

    const tremLfo = ctx.createOscillator();
    tremLfo.frequency.value = 0.06;
    const tremDepth = ctx.createGain();
    tremDepth.gain.value = 0.14;
    tremLfo.connect(tremDepth);
    tremDepth.connect(trem.gain);

    const cutoffLfo = ctx.createOscillator();
    cutoffLfo.frequency.value = 0.035;
    const cutoffDepth = ctx.createGain();
    cutoffDepth.gain.value = 240;
    cutoffLfo.connect(cutoffDepth);
    cutoffDepth.connect(lp.frequency);

    const notes = [
      { f: 55.0, type: "sine", g: 0.55 },
      { f: 110.0, type: "triangle", g: 0.34 },
      { f: 164.81, type: "sine", g: 0.22 },
      { f: 261.63, type: "triangle", g: 0.1 }
    ];

    notes.forEach((n) => {
      const g = ctx.createGain();
      g.gain.value = n.g;
      const osc = ctx.createOscillator();
      osc.type = n.type;
      osc.frequency.value = n.f;
      const osc2 = ctx.createOscillator();
      osc2.type = n.type;
      osc2.frequency.value = n.f;
      osc2.detune.value = 6;
      const detuneGain = ctx.createGain();
      detuneGain.gain.value = 0.6;
      osc.connect(g);
      osc2.connect(detuneGain);
      detuneGain.connect(g);
      g.connect(lp);
      osc.start();
      osc2.start();
    });

    lp.connect(trem);
    trem.connect(bus);

    tremLfo.start();
    cutoffLfo.start();
  }

  buildBeat() {
    const ctx = this.ctx;
    const bus = this.channelBus("beat", 0.9);

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    comp.connect(bus);

    this.beatBus = ctx.createGain();
    this.beatBus.gain.value = 0.9;
    this.beatBus.connect(comp);

    this.noiseBuf = makeNoise(ctx, 2, false);
    this.bpm = 72;
  }

  buildVinyl() {
    const ctx = this.ctx;
    const bus = this.channelBus("vinyl", 0.6);
    const src = ctx.createBufferSource();
    src.buffer = makeVinylBuffer(ctx);
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 380;

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 6200;

    const g = ctx.createGain();
    g.gain.value = 0.8;

    src.connect(hp);
    hp.connect(lp);
    lp.connect(g);
    g.connect(bus);
    src.start();
  }

  kick(time) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(132, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.95, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.4);
    osc.connect(g);
    g.connect(this.beatBus);
    osc.start(time);
    osc.stop(time + 0.45);
  }

  snare(time) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1900;
    bp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.32, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.beatBus);
    src.start(time);
    src.stop(time + 0.3);
  }

  hat(time, vel) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = 1.4;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.14 * vel, time + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.beatBus);
    src.start(time);
    src.stop(time + 0.08);
  }

  schedule() {
    const ctx = this.ctx;
    if (!ctx) return;
    const eighth = 60 / this.bpm / 2;
    while (this.nextNote < ctx.currentTime + 0.18) {
      const s = this.step % 8;
      const swing = s % 2 === 1 ? 0.035 : 0;
      const time = this.nextNote + swing;
      if (s === 0 || s === 3) this.kick(time);
      if (s === 4) this.snare(time);
      if (s === 6 && Math.random() > 0.55) this.snare(time + 0.02);
      this.hat(time, s % 2 === 0 ? 1 : 0.55);
      this.step += 1;
      this.nextNote += eighth;
    }
  }

  startBeat() {
    if (!this.ctx || this.timer) return;
    this.nextNote = this.ctx.currentTime + 0.1;
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  stopBeat() {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = 0;
    }
  }

  applyChannel(name) {
    const ch = this.channels[name];
    if (!ch) return;
    const v = this.on[name] ? Math.pow(this.volumes[name], 1.35) * ch.max : 0;
    const now = this.ctx.currentTime;
    ch.gain.gain.cancelScheduledValues(now);
    ch.gain.gain.setTargetAtTime(v, now, 0.06);
    if (name === "beat") {
      if (this.on.beat && v > 0) this.startBeat();
      else this.stopBeat();
    }
  }

  applyMaster() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.power ? this.masterValue : 0, now, 0.08);
  }

  togglePower(next) {
    const ctx = this.ensure();
    if (!ctx) return;
    this.power = next;
    if (ctx.state === "suspended") ctx.resume();
    this.powerGain.gain.cancelScheduledValues(ctx.currentTime);
    this.powerGain.gain.setTargetAtTime(this.power ? 1 : 0, ctx.currentTime, 0.05);
    this.applyMaster();

    const btn = document.getElementById("powerBtn");
    if (btn) btn.setAttribute("aria-pressed", this.power ? "true" : "false");
    const led = document.getElementById("powerLed");
    if (led) led.classList.toggle("is-on", this.power);
    const onair = document.getElementById("onairLabel");
    if (onair) {
      onair.classList.toggle("is-live", this.power);
      onair.textContent = t(this.power ? "deck.live" : "deck.standby");
    }

    if (!this.power) {
      Object.keys(this.on).forEach((k) => {
        this.on[k] = false;
        const ch = this.channels[k];
        if (ch && this.ctx) {
          ch.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
        }
        document.querySelectorAll(`[data-ch="${k}"]`).forEach((el) => el.classList.remove("is-on"));
        const pad = document.querySelector(`[data-ch-toggle="${k}"]`);
        if (pad) pad.setAttribute("aria-pressed", "false");
      });
      this.stopBeat();
    }
  }

  toggleChannel(name, next) {
    const ctx = this.ensure();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    if (!this.power && next) this.togglePower(true);

    this.on[name] = next;
    const el = document.querySelector(`[data-ch="${name}"]`);
    if (el) el.classList.toggle("is-on", next);
    const pad = document.querySelector(`[data-ch-toggle="${name}"]`);
    if (pad) pad.setAttribute("aria-pressed", next ? "true" : "false");

    // if the fader is at zero, give the channel a sensible level so it can be heard
    if (next && this.volumes[name] < 0.08) {
      this.volumes[name] = 0.62;
      const slider = document.querySelector(`[data-ch-slider="${name}"]`);
      if (slider) {
        slider.value = "62";
        this.paintSlider(slider);
      }
      const label = document.querySelector(`[data-ch-val="${name}"]`);
      if (label) label.textContent = "62";
    }
    this.applyChannel(name);
  }

  updateLabels() {
    const onair = document.getElementById("onairLabel");
    if (onair) onair.textContent = t(this.power ? "deck.live" : "deck.standby");
  }

  loop() {
    this.raf = requestAnimationFrame(this.loop);
    if (!this.visible || document.hidden) return;
    this.drawScope();
  }

  drawScope() {
    const canvas = document.getElementById("scopeCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const mid = h / 2;
    if (!this.analyser || !this.power) {
      ctx.strokeStyle = "rgba(139,233,255,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, mid);
      ctx.lineTo(w, mid);
      ctx.stroke();
      return;
    }
    const data = new Uint8Array(this.analyser.fftSize);
    this.analyser.getByteTimeDomainData(data);

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(139,233,255,0.9)");
    grad.addColorStop(0.55, "rgba(217,255,91,0.9)");
    grad.addColorStop(1, "rgba(255,92,61,0.9)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i < data.length; i++) {
      const x = (i / (data.length - 1)) * w;
      const y = mid + ((data[i] - 128) / 128) * (h * 0.42);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // soft glow copy
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
