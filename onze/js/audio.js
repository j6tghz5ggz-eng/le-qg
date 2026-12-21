// Onze : sons de stade synthétisés (aucun fichier à charger) : foule, frappes, sifflet, filets.
export class Audio {
  constructor() { this.on = true; this.ctx = null; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { }); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return; }
    const c = this.ctx;
    this.master = c.createGain(); this.master.gain.value = this.on ? .8 : 0; this.master.connect(c.destination);
    // bruit blanc réutilisable
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.5 + w * .15; }
    this.noise = buf;
    // ambiance de foule
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = .6;
    this.crowdG = c.createGain(); this.crowdG.gain.value = 0;
    src.connect(bp); bp.connect(this.crowdG); this.crowdG.connect(this.master); src.start();
    this.crowdBp = bp;
    this.level = .12;
  }
  setOn(v) { this.on = v; if (this.master) this.master.gain.value = v ? .8 : 0; }
  ambience(active) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.crowdG.gain.setTargetAtTime(active ? this.level : 0, t, .4);
  }
  _env(node, a, peak, dec) {
    const g = this.ctx.createGain(), t = this.ctx.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec);
    node.connect(g); g.connect(this.master); return g;
  }
  kick(pow = 10) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator();
    o.type = 'sine'; o.frequency.setValueAtTime(140 + pow * 3, c.currentTime); o.frequency.exponentialRampToValueAtTime(50, c.currentTime + .12);
    this._env(o, .003, Math.min(.5, .12 + pow * .012), .14); o.start(); o.stop(c.currentTime + .2);
    const n = c.createBufferSource(); n.buffer = this.noise; const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1800;
    n.connect(f); this._env(f, .001, .08 + pow * .004, .05); n.start(0, Math.random()); n.stop(c.currentTime + .08);
  }
  whistle(n = 1) {
    if (!this.ctx) return;
    const c = this.ctx;
    for (let i = 0; i < n; i++) {
      const t0 = c.currentTime + i * (n === 3 ? .45 : .3);
      const o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain();
      o.type = 'square'; o.frequency.value = 2650; lfo.frequency.value = 38; lg.gain.value = 90;
      lfo.connect(lg); lg.connect(o.frequency);
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2700; f.Q.value = 3;
      const g = c.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.18, t0 + .02);
      const len = n === 3 && i === 2 ? .7 : .28;
      g.gain.setValueAtTime(.18, t0 + len); g.gain.linearRampToValueAtTime(0, t0 + len + .05);
      o.connect(f); f.connect(g); g.connect(this.master);
      o.start(t0); lfo.start(t0); o.stop(t0 + len + .1); lfo.stop(t0 + len + .1);
    }
  }
  roar(level = 1, len = 3) {
    if (!this.ctx) return;
    const c = this.ctx, n = c.createBufferSource(); n.buffer = this.noise; n.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = .5;
    const g = c.createGain(), t = c.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55 * level, t + .25); g.gain.setTargetAtTime(0, t + len * .5, len * .3);
    n.connect(f); f.connect(g); g.connect(this.master); n.start(); n.stop(t + len * 2);
  }
  ooh() {
    if (!this.ctx) return;
    const c = this.ctx, n = c.createBufferSource(); n.buffer = this.noise; n.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(500, c.currentTime); f.frequency.linearRampToValueAtTime(320, c.currentTime + 1.2);
    const g = c.createGain(), t = c.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .2); g.gain.linearRampToValueAtTime(0, t + 1.4);
    n.connect(f); f.connect(g); g.connect(this.master); n.start(); n.stop(t + 1.5);
  }
  post() {
    if (!this.ctx) return;
    const c = this.ctx;
    for (const fr of [880, 1320, 2100]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = fr; this._env(o, .002, .09, .5); o.start(); o.stop(c.currentTime + .6); }
    this.ooh();
  }
  click() {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = 660; this._env(o, .002, .06, .06); o.start(); o.stop(c.currentTime + .1);
  }
  event(e) {
    switch (e.type) {
      case 'kick': this.kick(e.pow || 10); break;
      case 'whistle': this.whistle(e.n || 1); break;
      case 'goal': this.roar(e.so ? .8 : 1.2, e.so ? 2 : 5); break;
      case 'save': this.ooh(); break;
      case 'post': this.post(); break;
      case 'bigshot': break;
      case 'card': this.ooh(); break;
    }
  }
}
