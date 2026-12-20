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

    // cliquetis du moulinet : train de clics en boucle (vitesse = playbackRate)
    const clk = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const cd = clk.getChannelData(0);
    const per = Math.floor(ctx.sampleRate / 16);
    for (let i = 0; i < cd.length; i++) {
      const k = i % per;
      cd[i] = k < 240 ? (Math.random() * 2 - 1) * Math.exp(-k / 35) : 0;
    }
    const mk = (freq, q) => {
      const src = loop(clk);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(f).connect(g).connect(this.master);
      return { src, g };
    };
    this.reelSnd = mk(3200, 1.2);
    this.dragSnd = mk(5200, 0.9);
    this.dragSnd.src.playbackRate.value = 4.2;
  }

  _ok() { return this.ctx && this.ctx.state === 'running'; }

  // moulinet : vitesse 0 (arrêt) à 1 ; frein : le poisson prend du fil
  reel(speed) {
    if (!this._ok()) return;
    const now = this.ctx.currentTime;
    this.reelSnd.g.gain.setTargetAtTime(speed > 0 ? 0.13 : 0, now, 0.03);
    if (speed > 0) this.reelSnd.src.playbackRate.setTargetAtTime(0.7 + speed * 0.8, now, 0.05);
  }
  drag(on, amount = 1) {
    if (!this._ok()) return;
    this.dragSnd.g.gain.setTargetAtTime(on ? 0.1 * amount : 0, this.ctx.currentTime, 0.04);
  }

  _noise(t, dur, type, freq, q, vol, attack = 0.005) {
    const ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = this.white;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random() * 3, dur + 0.05);
    return f;
  }
  _tone(t, f0, f1, dur, vol, type = 'sine') {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  // sifflement de la canne au lancer
  whoosh(power) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    const f = this._noise(t, 0.35, 'bandpass', 900, 1.5, 0.06 + power * 0.08, 0.06);
    f.frequency.setValueAtTime(600, t);
    f.frequency.exponentialRampToValueAtTime(2400, t + 0.25);
  }
  // plouf (taille 0..1, distance en mètres)
  plop(size = 0.3, dist = 10) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime + Math.min(dist / 340, 0.15);
    const v = Math.min(1, 6 / (dist + 3));
    this._tone(t, 700 - size * 300, 180, 0.12 + size * 0.1, 0.09 * v * (0.6 + size));
    this._noise(t, 0.15 + size * 0.35, 'lowpass', 1200 + size * 1500, 0.7, 0.08 * v * (0.4 + size));
  }
  tick() {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    this._tone(t, 1300, 900, 0.06, 0.03);
  }
  // grelot accroché au scion (pêche au fond) : un tintement léger, plusieurs quand ça part
  bell(vol = 1) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    const ring = (d, v) => { this._tone(t + d, 2480, 2465, 0.55, 0.03 * v, 'sine'); this._tone(t + d, 3720, 3700, 0.32, 0.016 * v, 'sine'); };
    ring(0, vol);
    if (vol > 0.6) { ring(0.12, vol * 0.9); ring(0.25, vol * 0.75); ring(0.4, vol * 0.6); }
  }
  snap() {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    this._noise(t, 0.12, 'highpass', 2500, 0.7, 0.25, 0.002);
    this._tone(t, 2400, 300, 0.25, 0.05, 'triangle');
  }
  // porte en bois qui grince (ouverture) ou claque doucement (fermeture)
  door(open) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    if (open) {
      const f = this._noise(t, 0.55, 'bandpass', 520, 9, 0.05, 0.08);
      f.frequency.setValueAtTime(420, t);
      f.frequency.linearRampToValueAtTime(760, t + 0.3);
      f.frequency.linearRampToValueAtTime(560, t + 0.5);
      this._tone(t + 0.02, 310, 360, 0.4, 0.012, 'sawtooth');
    } else {
      this._noise(t + 0.25, 0.18, 'lowpass', 380, 0.8, 0.2, 0.003);
      this._tone(t + 0.25, 140, 70, 0.16, 0.06, 'sine');
    }
  }
  // couvercle du coffre, froissement de vêtements
  thud(vol = 1) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    this._noise(t, 0.14, 'lowpass', 500, 0.7, 0.12 * vol, 0.004);
    this._tone(t, 180, 90, 0.12, 0.04 * vol);
  }
  rustle() {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    this._noise(t, 0.22, 'highpass', 1800, 0.6, 0.035, 0.03);
  }

  // petites mélodies d'interface : 'step' (tuto), 'catch', 'level', 'bite', 'fail'
  chime(kind) {
    if (!this._ok()) return;
    const t = this.ctx.currentTime;
    const seq = {
      step: [[880, 0], [1320, 0.09]],
      catch: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.32]],
      level: [[392, 0], [523, 0.12], [659, 0.24], [784, 0.36], [1047, 0.5]],
      bite: [[740, 0], [740, 0.12]],
      fail: [[392, 0], [311, 0.16]]
    }[kind] || [];
    for (const [f, d] of seq) this._tone(t + d, f, f * 0.998, kind === 'level' ? 0.5 : 0.3, kind === 'bite' ? 0.05 : 0.06, 'triangle');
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

  step(run, wet, wood) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    if (wood) {
      // pas sur les planches : choc sourd + résonance
      const t = ctx.currentTime;
      this._tone(t, 160 + Math.random() * 40, 90, 0.12, run ? 0.12 : 0.08);
      this._noise(t, 0.08, 'bandpass', 900, 1.5, run ? 0.06 : 0.04, 0.003);
      return;
    }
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
