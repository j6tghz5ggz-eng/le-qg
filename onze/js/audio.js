// Onze : sons de stade synthétisés (aucun fichier à charger) : foule, chants, tambour, applaudissements,
// sifflets et huées, frappes, sifflet de l'arbitre, filets. Mélodies originales.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// voyelles chantées : formants F1, F2 (Hz)
const VOW = { a: [760, 1250], o: [520, 900], e: [430, 1900], u: [340, 760] };
// chants : [demi-tons, temps, voyelle] sur une tonique de sol grave ; mélodies écrites pour le jeu
const SONGS = [
  [[0, 1, 'a'], [0, .5, 'o'], [2, .5, 'e'], [4, 1, 'a'], [2, 1, 'o'], [0, .5, 'e'], [-1, .5, 'a'], [0, 2, 'o'],
   [4, 1, 'a'], [4, .5, 'o'], [5, .5, 'e'], [7, 1, 'a'], [5, 1, 'o'], [4, .5, 'a'], [2, .5, 'e'], [0, 2, 'o']],
  [[7, .5, 'o'], [7, .5, 'e'], [7, 1, 'a'], [4, 1, 'o'], [5, .5, 'a'], [4, .5, 'e'], [2, 2, 'o'],
   [5, .5, 'o'], [5, .5, 'e'], [5, 1, 'a'], [2, 1, 'o'], [4, .5, 'a'], [2, .5, 'e'], [0, 2, 'a']],
  [[0, .75, 'o'], [4, .25, 'e'], [7, 1, 'a'], [7, .5, 'a'], [9, .5, 'o'], [7, 1, 'a'], [4, 1, 'e'],
   [5, .75, 'o'], [4, .25, 'e'], [2, 1, 'a'], [2, .5, 'o'], [4, .5, 'e'], [0, 2, 'a']]
];
export class Audio {
  constructor() { this.on = true; this.ctx = null; this.home = 0; this.active = false; this.weather = 'clair'; this.derby = 0; this.wx = null; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { }); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return; }
    const c = this.ctx;
    this.master = c.createGain(); this.master.gain.value = this.on ? .8 : 0; this.master.connect(c.destination);
    // bruit rose-brun réutilisable
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.5 + w * .15; }
    this.noise = buf;
    // bruit blanc court (applaudissements, souffle)
    const wl = c.sampleRate >> 2, wb = c.createBuffer(1, wl, c.sampleRate), wd = wb.getChannelData(0);
    for (let i = 0; i < wl; i++) wd[i] = Math.random() * 2 - 1;
    this.white = wb;
    // la foule passe par un bus avec l'écho du stade
    this.crowdBus = c.createGain(); this.crowdBus.gain.value = 1; this.crowdBus.connect(this.master);
    try {
      const il = Math.floor(c.sampleRate * 1.7), ir = c.createBuffer(2, il, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const x = ir.getChannelData(ch); for (let i = 0; i < il; i++) { const t = i / il; x[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3) * Math.min(1, i / 300); } }
      const cv = c.createConvolver(); cv.buffer = ir;
      const wet = c.createGain(); wet.gain.value = .4; this.crowdBus.connect(cv); cv.connect(wet); wet.connect(this.master);
    } catch (_) { }
    // ambiance : murmure grave, brouhaha de voix, et une montée quand une occasion se prépare
    const layer = (f, q, g0) => {
      const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const g = c.createGain(); g.gain.value = g0;
      src.connect(bp); bp.connect(g); g.connect(this.crowdBus); src.start(0, Math.random() * 1.5);
      return { bp, g };
    };
    this.crowdG = c.createGain(); this.crowdG.gain.value = 0; this.crowdG.connect(this.crowdBus);
    const mur = layer(450, .7, 1), chat = layer(1300, 1.1, .35), swell = layer(560, .9, 0);
    mur.g.disconnect(); mur.g.connect(this.crowdG); chat.g.disconnect(); chat.g.connect(this.crowdG); swell.g.disconnect(); swell.g.connect(this.crowdG);
    this.L = { mur, chat, swell };
    this.crowdBp = mur.bp;
    this.level = .12;
    this.mood = { ten: 0, dan: 0 }; this.nextChant = 12 + Math.random() * 10; this.song = null; this.chatT = 0;
    if (this.weather) this.setWeather(this.weather);
  }
  setOn(v) { this.on = v; if (this.master) this.master.gain.value = v ? .8 : 0; }
  ambience(active) {
    this.active = active;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.crowdG.gain.setTargetAtTime(active ? this.level * (1 + this.derby * .3) : 0, t, .4);
    if (this.wx) this.wx.g.gain.setTargetAtTime(active ? 1 : 0, t, .6);
    if (!active) this._stopSong();
  }
  // derby : public plus bruyant, chants plus fréquents
  setDerby(on) { this.derby = on ? 1 : 0; if (this.ctx && this.active) this.crowdG.gain.setTargetAtTime(this.level * (1 + this.derby * .3), this.ctx.currentTime, .4); }
  // météo : pluie (crépitement aigu et gouttes), vent (souffle grave par rafales) ; la neige étouffe tout
  setWeather(w) {
    this.weather = w;
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    if (this.wx) { const o = this.wx; o.g.gain.setTargetAtTime(0, t, .4); setTimeout(() => o.srcs.forEach(s => { try { s.stop(); } catch (_) { } }), 1500); this.wx = null; }
    const g = c.createGain(); g.gain.value = 0; g.connect(this.master);
    const srcs = [], loop = (buf, type, f, q, vol) => {
      const s = c.createBufferSource(); s.buffer = buf; s.loop = true;
      const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      const gg = c.createGain(); gg.gain.value = vol;
      s.connect(fl); fl.connect(gg); gg.connect(g); s.start(0, Math.random()); srcs.push(s); return { fl, gg };
    };
    const wind = loop(this.noise, 'lowpass', w === 'neige' ? 260 : 380, .6, w === 'pluie' ? .5 : w === 'neige' ? .55 : .16);
    if (w === 'pluie' && !this.white2) { const l = c.sampleRate * 2, b = c.createBuffer(1, l, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < .002 ? 3 : 1); this.white2 = b; }
    const rain = w === 'pluie' ? loop(this.white2, 'highpass', 2600, .5, .07) : null;
    if (rain) loop(this.white2, 'bandpass', 6500, .8, .05);
    this.wx = { g, srcs, wind, rain, gust: 0 };
    if (this.active) g.gain.setTargetAtTime(1, t, .8);
  }
  // rebond du ballon (plus mat sur terrain détrempé)
  bounce(v = 4) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, vol = Math.min(.32, .05 + v * .022);
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(62, t + .09);
    this._env(o, .003, vol, .1); o.start(t); o.stop(t + .16);
    const n = c.createBufferSource(); n.buffer = this.white;
    const f = c.createBiquadFilter(); f.type = this.weather === 'pluie' ? 'highpass' : 'lowpass'; f.frequency.value = this.weather === 'pluie' ? 1800 : 900;
    n.connect(f); this._env(f, .002, vol * (this.weather === 'pluie' ? .9 : .5), this.weather === 'pluie' ? .16 : .05); n.start(t); n.stop(t + .2);
  }
  // un cri sur le terrain : une voix rauque, une syllabe par mot, sans paroles
  yell(txt = '') {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, n = Math.min(3, Math.max(1, txt.split(/\s+/).filter(Boolean).length));
    for (let i = 0; i < n; i++) {
      const t = c.currentTime + i * .2, o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(190 + Math.random() * 30, t); o.frequency.linearRampToValueAtTime(150, t + .17);
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = i === n - 1 ? 750 : 520; f.Q.value = 3;
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .18);
      o.connect(f); f.connect(g); g.connect(this.master); o.start(t); o.stop(t + .2);
    }
  }
  // le ballon dans les filets
  net() {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t = c.currentTime, n = c.createBufferSource(); n.buffer = this.noise; n.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(1900, t); f.frequency.exponentialRampToValueAtTime(600, t + .5);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .6);
    n.connect(f); f.connect(g); g.connect(this.master); n.start(t); n.stop(t + .7);
    for (let i = 0; i < 4; i++) { const o = c.createOscillator(); o.type = 'square'; o.frequency.value = 180 + i * 47; const tt = t + .05 + i * .06; const gg = c.createGain(); gg.gain.setValueAtTime(0, tt); gg.gain.linearRampToValueAtTime(.025, tt + .005); gg.gain.exponentialRampToValueAtTime(.0005, tt + .05); o.connect(gg); gg.connect(this.master); o.start(tt); o.stop(tt + .07); }
  }
  _env(node, a, peak, dec, dest) {
    const g = this.ctx.createGain(), t = this.ctx.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec);
    node.connect(g); g.connect(dest || this.master); return g;
  }
  // ---------- foule ----------
  // chaque image : tension (on attaque près du but adverse), danger (l'adversaire approche de notre but)
  tick(dt, m) {
    if (!this.ctx || !this.on || !this.active || !m) return;
    try { this._tick(dt, m); } catch (_) { } // le son ne doit jamais bloquer le match
  }
  _tick(dt, m) {
    const c = this.ctx, t = c.currentTime, b = m.ball, home = m.teams[this.home];
    let ten = 0, dan = 0;
    if (m.phase === 'play' && b) {
      const n = clamp((home.dir * b.x + 52.5) / 105, 0, 1), own = b.owner;
      ten = clamp((n - .68) / .24, 0, 1) * (!own || own.ti === this.home ? 1 : .45);
      dan = clamp((.32 - n) / .24, 0, 1) * (!own || own.ti !== this.home ? 1 : .45);
    }
    if (!isFinite(ten) || !isFinite(dan)) ten = dan = 0;
    const M = this.mood, k = 1 - Math.exp(-dt * 2.2);
    M.ten += (ten - M.ten) * k; M.dan += (dan - M.dan) * k;
    const L = this.L;
    // le score : on gagne, ça pousse ; on perd, le stade se tait (et siffle si c'est lourd en fin de match)
    const away = m.teams[1 - this.home], diff = Math.max(-3, Math.min(3, (home.score || 0) - (away.score || 0))), min = m.minute ? m.minute() : 0, late = min > 75 ? 1 : 0;
    const sk = 1 + (diff > 0 ? diff * .08 + late * .1 : diff * .1 - (diff <= -2 ? late * .15 : 0)) + this.derby * .25;
    M.sk = sk; M.diff = diff;
    L.mur.g.gain.setTargetAtTime((1 + M.ten * .4 + M.dan * .25) * sk, t, .3);
    if (diff <= -2 && late && m.phase === 'play') { this.jeerT = (this.jeerT ?? 12) - dt; if (this.jeerT <= 0) { this.jeerT = 16 + Math.random() * 14; this.whistles(1.3, .45); } }
    // vent : rafales lentes
    if (this.wx) { const W = this.wx; W.gust -= dt; if (W.gust <= 0) { W.gust = 1.5 + Math.random() * 4; W.wind.gg.gain.setTargetAtTime((this.weather === 'clair' ? .1 : .35) + Math.random() * (this.weather === 'clair' ? .12 : .45), t, 1.2); W.wind.fl.frequency.setTargetAtTime(260 + Math.random() * 260, t, 1.5); } }
    L.mur.bp.frequency.setTargetAtTime(450 + M.dan * 120, t, .5);
    L.swell.g.gain.setTargetAtTime(Math.pow(M.ten, 1.4) * 1.6, t, .25);
    L.swell.bp.frequency.setTargetAtTime(520 + M.ten * 520, t, .4);
    // le brouhaha fluctue (des voix qui montent et retombent)
    this.chatT -= dt;
    if (this.chatT <= 0) { this.chatT = .3 + Math.random() * .6; L.chat.g.gain.setTargetAtTime(.22 + Math.random() * .28, t, .25); }
    // chants et rythmes quand le jeu est calme
    if (!this.song) {
      this.nextChant -= dt * (m.phase === 'play' ? 1 : .5);
      this.nextChant -= dt * ((M.diff > 0 ? M.diff * .35 : M.diff * .2) + this.derby * .6) * (m.phase === 'play' ? 1 : .5);
      if (this.nextChant <= 0 && M.ten < .4 && M.dan < .4) { this.nextChant = 30 + Math.random() * 35; Math.random() < .6 ? this.chant() : this.clapChant(); }
    } else if (t > this.song.end) this.song = null;
  }
  _stopSong() {
    if (!this.song || !this.ctx) return;
    const t = this.ctx.currentTime;
    try { this.song.g.gain.cancelScheduledValues(t); this.song.g.gain.setTargetAtTime(0, t, .25); } catch (_) { }
    for (const o of this.song.osc) try { o.stop(t + 1.2); } catch (_) { }
    this.song = null;
  }
  // tambour de tribune
  drum(t0, vol = .5) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(92, t0); o.frequency.exponentialRampToValueAtTime(48, t0 + .25);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .006); g.gain.exponentialRampToValueAtTime(.0001, t0 + .45);
    o.connect(g); g.connect(this.crowdBus); o.start(t0); o.stop(t0 + .5);
    const n = c.createBufferSource(); n.buffer = this.white; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const gn = c.createGain(); gn.gain.setValueAtTime(vol * .35, t0); gn.gain.exponentialRampToValueAtTime(.0001, t0 + .06);
    n.connect(f); f.connect(gn); gn.connect(this.crowdBus); n.start(t0); n.stop(t0 + .08);
  }
  // un « clap » de milliers de mains : quelques salves étalées de quelques millisecondes
  clap(t0, vol = .3, spread = .035) {
    const c = this.ctx;
    for (let i = 0; i < 4; i++) {
      const ts = t0 + Math.random() * spread, n = c.createBufferSource(); n.buffer = this.white;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100 + Math.random() * 1200; f.Q.value = .8;
      const g = c.createGain(); g.gain.setValueAtTime(0, ts); g.gain.linearRampToValueAtTime(vol * (.6 + Math.random() * .4), ts + .003); g.gain.exponentialRampToValueAtTime(.0001, ts + .07 + Math.random() * .04);
      n.connect(f); f.connect(g); g.connect(this.crowdBus); n.start(ts, Math.random() * .2); n.stop(ts + .13);
    }
  }
  applause(len = 2.5, vol = .22) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, N = Math.round(len * 26);
    for (let i = 0; i < N; i++) { const u = Math.random(); this.clap(t + u * u * len, vol * (1 - u * .7), .01); }
  }
  // chant de supporters : plusieurs voix légèrement désaccordées, voyelles, écho du stade, tambour sur les temps
  chant(which) {
    if (!this.ctx || !this.on || this.song) return;
    const c = this.ctx, mel = SONGS[which ?? Math.floor(Math.random() * SONGS.length)];
    const bpm = 118 + Math.random() * 18, beat = 60 / bpm, base = 185 + Math.random() * 25, reps = 2;
    const t0 = c.currentTime + .15;
    const out = c.createGain(); out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(.26, t0 + beat * 2);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; lp.connect(out); out.connect(this.crowdBus);
    const f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), f3 = c.createBiquadFilter();
    f1.type = f2.type = f3.type = 'bandpass'; f1.Q.value = 4; f2.Q.value = 6; f3.Q.value = 7; f3.frequency.value = 2500;
    const g2 = c.createGain(); g2.gain.value = .55; const g3 = c.createGain(); g3.gain.value = .18;
    const mix = c.createGain(); mix.gain.value = 1;
    mix.connect(f1); mix.connect(f2); mix.connect(f3); f1.connect(lp); f2.connect(g2); g2.connect(lp); f3.connect(g3); g3.connect(lp);
    const amp = c.createGain(); amp.gain.value = 0; amp.connect(mix);
    const osc = [];
    const V = 9;
    const notes = []; let tt = t0;
    for (let r = 0; r < reps; r++) for (const [st, d, v] of mel) { notes.push({ t: tt, st, d: d * beat, v }); tt += d * beat; }
    const end = tt;
    for (let i = 0; i < V; i++) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      const oct = i < 2 ? .5 : 1, det = (Math.random() - .5) * .03, lag = Math.random() * .05;
      for (const n of notes) { const f = base * Math.pow(2, n.st / 12) * oct * (1 + det); o.frequency.setTargetAtTime(f, n.t + lag, .03); }
      const vg = c.createGain(); vg.gain.value = (i < 2 ? .7 : 1) / V;
      o.connect(vg); vg.connect(amp); o.start(t0); o.stop(end + .6); osc.push(o);
    }
    // souffle des voix
    const br = c.createBufferSource(); br.buffer = this.noise; br.loop = true; const bf = c.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 1400; bf.Q.value = .7;
    const bg = c.createGain(); bg.gain.value = .5; br.connect(bf); bf.connect(bg); bg.connect(amp); br.start(t0); br.stop(end + .6); osc.push(br);
    // syllabes : l'amplitude retombe un instant entre deux notes, les formants suivent la voyelle
    for (const n of notes) {
      const [F1, F2] = VOW[n.v];
      amp.gain.setTargetAtTime(.25, n.t, .012); amp.gain.setTargetAtTime(1, n.t + .03, .03); amp.gain.setTargetAtTime(.75, n.t + n.d * .7, .08);
      f1.frequency.setTargetAtTime(F1, n.t, .03); f2.frequency.setTargetAtTime(F2, n.t, .03);
    }
    amp.gain.setTargetAtTime(0, end, .12);
    out.gain.setTargetAtTime(0, end, .2);
    // tambour sur les temps
    for (let x = t0; x < end - .01; x += beat) this.drum(x, .42);
    this.song = { g: out, osc, end: end + .4 };
  }
  // rythme frappé dans les mains, accompagné au tambour, qui accélère un peu
  clapChant() {
    if (!this.ctx || !this.on || this.song) return;
    const c = this.ctx, t0 = c.currentTime + .1, pat = [0, 1, 2, 2.5, 3];
    let beat = 60 / (100 + Math.random() * 14), t = t0;
    const g = c.createGain(); g.gain.value = 1; g.connect(this.crowdBus);
    for (let r = 0; r < 7; r++) {
      for (const p of pat) { this.clap(t + p * beat, .24 + r * .015); if (p === 0 || p === 2) this.drum(t + p * beat, .45); }
      t += 4 * beat; beat *= .975;
    }
    this.song = { g, osc: [], end: t + .3 };
  }
  // sifflets de la foule (mécontentement) et huées
  whistles(len = 1.6, vol = 1) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, t0 = c.currentTime;
    for (let i = 0; i < 12; i++) {
      const ts = t0 + Math.random() * .35, d = .5 + Math.random() * len * .8;
      const o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = 2100 + Math.random() * 1500; l.frequency.value = 4 + Math.random() * 6; lg.gain.value = 25 + Math.random() * 60;
      l.connect(lg); lg.connect(o.frequency);
      g.gain.setValueAtTime(0, ts); g.gain.linearRampToValueAtTime(.018 * vol, ts + .05); g.gain.setTargetAtTime(0, ts + d, .12);
      o.connect(g); g.connect(this.crowdBus); o.start(ts); l.start(ts); o.stop(ts + d + .6); l.stop(ts + d + .6);
    }
  }
  _voices(f0, f1End, len, vow, vol) {
    const c = this.ctx, t0 = c.currentTime, [F1, F2] = VOW[vow];
    const out = c.createGain(); out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(vol, t0 + .25); out.gain.setTargetAtTime(0, t0 + len * .6, len * .25);
    const a = c.createBiquadFilter(), b2 = c.createBiquadFilter(); a.type = b2.type = 'bandpass'; a.frequency.value = F1; b2.frequency.value = F2; a.Q.value = 4; b2.Q.value = 5;
    const gb = c.createGain(); gb.gain.value = .45;
    a.connect(out); b2.connect(gb); gb.connect(out); out.connect(this.crowdBus);
    for (let i = 0; i < 7; i++) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      const k = 1 + (Math.random() - .5) * .06, ts = t0 + Math.random() * .12;
      o.frequency.setValueAtTime(f0 * k, ts); o.frequency.linearRampToValueAtTime(f1End * k, ts + len);
      const g = c.createGain(); g.gain.value = 1 / 7; o.connect(g); g.connect(a); g.connect(b2);
      o.start(ts); o.stop(ts + len * 1.6);
    }
  }
  boo(len = 1.8) { if (this.ctx && this.on) this._voices(150, 128, len, 'u', .5); }
  groan(len = 1.6) { if (this.ctx && this.on) this._voices(240, 150, len, 'o', .42); }
  cheer(len = 1.2) { if (this.ctx && this.on) { this._voices(260, 300, len, 'e', .35); this.roar(.45, len); } }
  // ---------- jeu ----------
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
    n.connect(f); f.connect(g); g.connect(this.crowdBus || this.master); n.start(); n.stop(t + len * 2);
  }
  ooh() {
    if (!this.ctx) return;
    const c = this.ctx, n = c.createBufferSource(); n.buffer = this.noise; n.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(500, c.currentTime); f.frequency.linearRampToValueAtTime(320, c.currentTime + 1.2);
    const g = c.createGain(), t = c.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .2); g.gain.linearRampToValueAtTime(0, t + 1.4);
    n.connect(f); f.connect(g); g.connect(this.crowdBus || this.master); n.start(); n.stop(t + 1.5);
    if (this.on && this.crowdBus) this._voices(300, 200, 1.2, 'o', .22);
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
    if (!this.ctx) return;
    const H = this.home, crowd = this.crowdBus && this.active;
    switch (e.type) {
      case 'kick': this.kick(e.pow || 10); break;
      case 'whistle': this.whistle(e.n || 1);
        if (crowd && e.n === 3) {
          // fin du match : ovation, applaudissements polis ou sifflets selon le résultat
          const d = this.mood?.diff || 0;
          if (d > 0) { this.applause(5, .26); this.roar(.8, 3); } else if (d === 0) this.applause(3, .17); else { this.boo(2.2); this.whistles(2, .7); }
        }
        break;
      case 'bounce': if (e.v > 2.2) this.bounce(e.v); break;
      case 'yell': this.yell(e.txt); break;
      case 'trophy':
        if (!crowd) break;
        if (e.st === 'start') this.applause(5, .22);
        else if (e.st === 'ready') this.ooh();
        else if (e.st === 'lift') { this._stopSong(); this.roar(1.3, 6); this.applause(8, .3); setTimeout(() => this.chant(), 2600); }
        break;
      case 'var':
        if (!crowd) break;
        if (e.st === 'check') { this._stopSong(); this.ooh(); break; }
        // but refusé : le camp lésé siffle, l'autre exulte ; but validé : on refait la fête
        if (e.kind === 'off') { const mine = e.ti === H; if (e.res === 'no') { if (mine) { this.groan(2); this.whistles(2.2, .8); } else { this.roar(1, 3); this.applause(2.5, .2); } } else if (mine) this.roar(1.1, 4); else this.groan(1.4); }
        else if (e.changed) { if (e.ti === H) (e.res === 'pen' ? this.roar(1, 3) : this.whistles(1.8, .7)); else (e.res === 'pen' ? this.whistles(1.8, .7) : this.applause(2, .18)); }
        break;
      case 'goal':
        this.net();
        if (e.so) { this.roar(.8, 2); break; }
        this._stopSong();
        if (e.ti === H || e.ti === undefined) {
          this.roar(1.3, 5.5);
          if (crowd) { setTimeout(() => this.applause(3, .25), 1800); this.nextChant = 0; setTimeout(() => { if (this.active) this.chant(0); }, 5200); }
        } else { if (crowd) { this.groan(2); setTimeout(() => this.roar(.35, 2.5), 400); } else this.roar(.6, 3); }
        break;
      case 'save': this.ooh(); if (crowd && Math.random() < .6) setTimeout(() => this.applause(1.6, .15), 700); break;
      case 'post': this.post(); break;
      case 'shot': if (crowd && !e.on && e.xg > .12) setTimeout(() => (e.ti === H ? this.groan(1.3) : this.applause(1, .1)), 450); break;
      case 'card': if (!crowd) { this.ooh(); break; } if (e.ti === H) { this.whistles(2); this.boo(2); } else this.cheer(1.2); break;
      case 'foul': if (crowd && e.ti !== undefined) { if (e.ti !== H) { this.whistles(1.4, .8); if (Math.random() < .5) this.boo(1.4); } else if (Math.random() < .4) this.whistles(.8, .5); } break;
      case 'offside': if (crowd) (e.ti === H ? this.whistles(.9, .6) : this.applause(1, .12)); break;
      case 'setpiece': if (crowd && e.kind === 'kickoff') this.applause(2, .16); if (crowd && e.kind === 'corner' && e.ti === H) this.roar(.3, 1.5); break;
    }
  }
}
