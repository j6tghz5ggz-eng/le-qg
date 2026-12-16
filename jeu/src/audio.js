// Ambiance sonore générée en direct (aucun fichier audio) : vent, clapotis, oiseaux, pas.
export class Ambience {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.day = 1;
    this.nextBird = 0;
  }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);
    this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, ctx.currentTime, 1.5);

    const len = ctx.sampleRate * 4;
    const brown = ctx.createBuffer(1, len, ctx.sampleRate);
    const white = ctx.createBuffer(1, len, ctx.sampleRate);
    const b = brown.getChannelData(0), w = white.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const r = Math.random() * 2 - 1;
      w[i] = r;
      last = (last + 0.02 * r) / 1.02;
      b[i] = last * 3.5;
    }
    this.white = white;
    const loop = (buf) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(); return s; };

    // vent
    const wind = loop(brown);
    this.windLP = ctx.createBiquadFilter(); this.windLP.type = 'lowpass'; this.windLP.frequency.value = 380;
    this.windG = ctx.createGain(); this.windG.gain.value = 0.22;
    wind.connect(this.windLP).connect(this.windG).connect(this.master);
    // feuillage
    const leaves = loop(white);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2800; bp.Q.value = 0.5;
    this.leavesG = ctx.createGain(); this.leavesG.gain.value = 0.012;
    leaves.connect(bp).connect(this.leavesG).connect(this.master);
    // clapotis
    const water = loop(brown);
    const wb = ctx.createBiquadFilter(); wb.type = 'bandpass'; wb.frequency.value = 650; wb.Q.value = 1.4;
    this.waterG = ctx.createGain(); this.waterG.gain.value = 0;
    water.connect(wb).connect(this.waterG).connect(this.master);
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.3);
  }

  update(t, gust, nearWater) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this.windLP.frequency.setTargetAtTime(260 + gust * 520, now, 0.4);
    this.windG.gain.setTargetAtTime(0.12 + gust * 0.22, now, 0.5);
    this.leavesG.gain.setTargetAtTime(0.004 + gust * 0.02, now, 0.5);
    this.waterG.gain.setTargetAtTime(nearWater * (0.05 + 0.03 * Math.sin(t * 0.9)), now, 0.4);
    if (t > this.nextBird) {
      this.nextBird = t + 2.5 + Math.random() * 7 / Math.max(this.day, 0.15);
      if (Math.random() < this.day) this.bird();
    }
  }

  bird() {
    const ctx = this.ctx;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const g = ctx.createGain(); g.gain.value = 0;
    if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; g.connect(pan).connect(this.master); } else g.connect(this.master);
    const vol = 0.015 + Math.random() * 0.03;
    const base = 2600 + Math.random() * 2400;
    const notes = 2 + Math.floor(Math.random() * 5);
    let t = ctx.currentTime + 0.05;
    const kind = Math.random();
    for (let i = 0; i < notes; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      const f0 = base * (0.9 + Math.random() * 0.25), dur = 0.05 + Math.random() * 0.09;
      o.frequency.setValueAtTime(f0, t);
      if (kind < 0.5) o.frequency.exponentialRampToValueAtTime(f0 * 1.45, t + dur);
      else o.frequency.exponentialRampToValueAtTime(f0 * 0.7, t + dur);
      const og = ctx.createGain(); og.gain.value = 0;
      og.gain.setValueAtTime(0, t);
      og.gain.linearRampToValueAtTime(vol, t + 0.012);
      og.gain.exponentialRampToValueAtTime(0.0005, t + dur);
      o.connect(og).connect(g);
      o.start(t); o.stop(t + dur + 0.02);
      t += dur + 0.04 + Math.random() * 0.12;
    }
    g.gain.value = 1;
  }

  step(run, wet) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const s = ctx.createBufferSource();
    s.buffer = this.white;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = wet ? 700 : 1500 + Math.random() * 900;
    f.Q.value = wet ? 1.2 : 0.8;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    const v = (run ? 0.09 : 0.055) * (wet ? 1.6 : 1);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0005, t + (wet ? 0.25 : 0.14));
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random() * 3, 0.3);
  }
}
