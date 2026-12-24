// Onze : commandes. Jusqu'à 4 joueurs sur le même écran : écran tactile, clavier (solo ou partagé en deux), manettes.
// Les touches suivent leur position physique : même placement sur AZERTY et QWERTY.
const SOLO = {
  move: { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] },
  btn: { KeyS: 'pass', KeyD: 'shoot', KeyW: 'through', KeyA: 'lob', KeyE: 'sprint', ShiftLeft: 'sprint', ShiftRight: 'sprint', KeyF: 'skill', KeyR: 'skill', KeyQ: 'switch', Space: 'shoot', KeyX: 'pass', KeyC: 'skill' }
};
// clavier partagé : joueur de gauche (ZQSD / WASD) et joueur de droite (flèches)
const LEFT = {
  move: { KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] },
  btn: { KeyC: 'pass', KeyV: 'shoot', KeyF: 'through', KeyR: 'lob', ShiftLeft: 'sprint', KeyE: 'skill', KeyQ: 'switch', KeyG: 'skill', KeyB: 'shoot' }
};
const RIGHT = {
  move: { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] },
  btn: {
    KeyK: 'pass', KeyL: 'shoot', KeyO: 'through', KeyI: 'lob', ShiftRight: 'sprint', KeyJ: 'skill', KeyU: 'switch', Semicolon: 'shoot', KeyM: 'shoot',
    Numpad1: 'pass', Numpad2: 'shoot', Numpad5: 'through', Numpad4: 'lob', Numpad0: 'sprint', Numpad3: 'skill', Numpad6: 'switch'
  }
};
export const LAYOUTS = { kb: SOLO, auto: SOLO, kbL: LEFT, kbR: RIGHT };
// disposition « classique » par position : bas passe, droite tir / tacle debout, gauche centre / tacle glissé, haut profondeur
const PADMAP = { 0: 'pass', 1: 'shoot', 2: 'lob', 3: 'through', 7: 'sprint', 6: 'skill', 5: 'skill', 4: 'switch' };
// certaines manettes Nintendo sont lues par étiquette (A en bas) : on peut inverser A/B et X/Y
const PADSWAP = { 0: 1, 1: 0, 2: 3, 3: 2 };
export const USER_COLORS = ['#3da5ff', '#ff4d5e', '#ffd23d', '#45e08a'];
const blank = () => ({ mx: 0, my: 0, rx: 0, ry: 0, held: {}, taps: {} });

export class Input {
  constructor() {
    this.players = [{ dev: 'auto' }];
    this.states = [blank()];
    this.state = this.states[0];
    this.keys = new Set();
    this.touchStick = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.touchBtns = {};
    this.padHeld = {}; this.padStart = {};
    this.onPause = null;
    this.onKey = null; // touches hors jeu (cris du manager…)
    this._kd = e => {
      if (e.repeat) return;
      const tgt = e.target;
      if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;
      if (e.code === 'Escape' || e.code === 'KeyP') { this.onPause && this.onPause(); return; }
      let used = false;
      this.players.forEach((p, i) => {
        const L = LAYOUTS[p.dev]; if (!L) return;
        if (L.move[e.code]) used = true;
        const b = L.btn[e.code];
        if (b) { used = true; const s = this.states[i]; s.taps[b] = (s.taps[b] || 0) + 1; }
      });
      if (!used && this.onKey && this.onKey(e)) used = true;
      if (used || e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      this.keys.add(e.code);
    };
    this._ku = e => { this.keys.delete(e.code); };
    this._blur = () => { this.keys.clear(); };
    addEventListener('keydown', this._kd);
    addEventListener('keyup', this._ku);
    addEventListener('blur', this._blur);
  }
  // devs : liste d'appareils, un par joueur ('auto', 'touch', 'kb', 'kbL', 'kbR', 'pad0'…'pad3')
  setPlayers(devs) {
    this.players = (devs && devs.length ? devs : ['auto']).map(dev => ({ dev }));
    this.states = this.players.map(() => blank());
    this.state = this.states[0];
    this.padHeld = {}; this.padStart = {};
  }
  usesTouch() { return this.players.some(p => p.dev === 'touch' || p.dev === 'auto'); }
  touchIndex() { const i = this.players.findIndex(p => p.dev === 'touch'); return i >= 0 ? i : this.players.findIndex(p => p.dev === 'auto'); }
  pads() { const a = []; try { for (const p of (navigator.getGamepads ? navigator.getGamepads() : [])) if (p && p.connected) a.push(p); } catch (_) { } return a; }
  // appareils disponibles pour l'écran de choix des joueurs
  devices(touch) {
    const d = [];
    if (touch) d.push(['touch', 'Écran tactile']);
    d.push(['kb', 'Clavier (seul)'], ['kbL', 'Clavier gauche'], ['kbR', 'Clavier droite']);
    const n = Math.max(this.pads().length, 2);
    for (let i = 0; i < Math.min(4, n + 2); i++) d.push(['pad' + i, 'Manette ' + (i + 1)]);
    return d;
  }
  bindTouch(root) {
    this.root = root;
    const zone = root.querySelector('#stickZone'), knob = root.querySelector('#stickKnob'), base = root.querySelector('#stickBase');
    const R = 58;
    const st = this.touchStick;
    const show = (on) => { base.style.opacity = on ? 1 : .35; };
    const place = () => {
      base.style.transform = `translate(${st.ox - 60}px, ${st.oy - 60}px)`;
      let dx = st.x - st.ox, dy = st.y - st.oy; const d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      knob.style.transform = `translate(${st.ox + dx - 28}px, ${st.oy + dy - 28}px)`;
      this.stickVec = [dx / R, dy / R];
    };
    this.stickVec = [0, 0];
    const rect = () => zone.getBoundingClientRect();
    zone.addEventListener('pointerdown', e => {
      if (st.id !== null) return;
      e.preventDefault(); zone.setPointerCapture(e.pointerId);
      const r = rect(); st.id = e.pointerId; st.ox = e.clientX - r.left; st.oy = e.clientY - r.top; st.x = st.ox; st.y = st.oy; place(); show(true);
    });
    zone.addEventListener('pointermove', e => { if (e.pointerId !== st.id) return; const r = rect(); st.x = e.clientX - r.left; st.y = e.clientY - r.top; place(); });
    const end = e => { if (e.pointerId !== st.id) return; st.id = null; this.stickVec = [0, 0]; st.x = st.ox; st.y = st.oy; place(); show(false); };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    const r0 = rect(); st.ox = 90; st.oy = r0.height - 90; st.x = st.ox; st.y = st.oy; requestAnimationFrame(() => { const r1 = rect(); st.ox = Math.min(110, r1.width / 3); st.oy = r1.height - 100; st.x = st.ox; st.y = st.oy; place(); show(false); });
    for (const el of root.querySelectorAll('[data-btn]')) {
      const b = el.dataset.btn;
      el.addEventListener('pointerdown', e => {
        e.preventDefault(); el.setPointerCapture(e.pointerId);
        this.touchBtns[b] = true;
        const ti = this.touchIndex(); if (ti >= 0) { const s = this.states[ti]; s.taps[b] = (s.taps[b] || 0) + 1; }
        el.classList.add('on');
        if (navigator.vibrate) try { navigator.vibrate(8); } catch (_) { }
      });
      const up = e => { e.preventDefault(); this.touchBtns[b] = false; el.classList.remove('on'); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
      el.addEventListener('contextmenu', e => e.preventDefault());
    }
  }
  // type de la première manette branchée, pour afficher les bons noms de boutons
  padKind() {
    const p = this.pads()[0]; if (!p) return null;
    const id = (p.id || '').toLowerCase();
    if (/045e|xbox|xinput/.test(id)) return 'xbox';
    return /057e|nintendo|pro controller|joy-con/.test(id) ? 'nin' : /054c|playstation|dualsense|dualshock|wireless controller/.test(id) ? 'ps' : 'xbox';
  }
  _pad(pad, key, s, held) {
    let mx = 0, my = 0;
    const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;
    if (Math.hypot(ax, ay) > .18) { mx = ax; my = ay; }
    if (pad.buttons[14]?.pressed) mx = -1; if (pad.buttons[15]?.pressed) mx = 1; if (pad.buttons[12]?.pressed) my = -1; if (pad.buttons[13]?.pressed) my = 1;
    const ph = this.padHeld[key] || (this.padHeld[key] = {});
    for (const i in PADMAP) {
      const on = !!pad.buttons[i]?.pressed || (pad.buttons[i]?.value || 0) > .4;
      const b = PADMAP[this.padSwap && PADSWAP[i] !== undefined ? PADSWAP[i] : i];
      if (on && !ph[i]) s.taps[b] = (s.taps[b] || 0) + 1;
      ph[i] = on; if (on) held[b] = true;
    }
    // stick droit : point de contact du ballon sur coup franc
    const rx = pad.axes[2] || 0, ry = pad.axes[3] || 0;
    s.rx = Math.hypot(rx, ry) > .25 ? rx : 0; s.ry = Math.hypot(rx, ry) > .25 ? ry : 0;
    const startOn = !!pad.buttons[9]?.pressed;
    if (startOn && !this.padStart[key]) this.onPause && this.onPause();
    this.padStart[key] = startOn;
    return [mx, my];
  }
  // renvoie l'état de chaque joueur ; le premier reste aussi dans this.state
  pollAll() {
    const pads = this.pads();
    const claimed = new Set(this.players.map(p => p.dev).filter(d => d.startsWith('pad')).map(d => +d.slice(3)));
    this.hasPad = pads.length > 0;
    this.players.forEach((p, i) => {
      const s = this.states[i], held = {};
      let mx = 0, my = 0;
      const L = LAYOUTS[p.dev];
      if (L) {
        for (const code of this.keys) { const v = L.move[code]; if (v) { mx += v[0]; my += v[1]; } const b = L.btn[code]; if (b) held[b] = true; }
        mx = Math.max(-1, Math.min(1, mx)); my = Math.max(-1, Math.min(1, my));
        if (mx && my) { mx *= .7071; my *= .7071; }
      }
      let pad = null, key = p.dev;
      s.rx = 0; s.ry = 0;
      if (p.dev.startsWith('pad')) pad = pads[+p.dev.slice(3)] || null;
      else if (p.dev === 'auto') { const k = pads.findIndex((_, j) => !claimed.has(j)); if (k >= 0) { pad = pads[k]; key = 'auto' + k; } }
      if (pad) { const [px, py] = this._pad(pad, key, s, held); if (px || py) { mx = px; my = py; } }
      if ((p.dev === 'touch' || p.dev === 'auto') && i === this.touchIndex()) {
        if (this.stickVec && (this.stickVec[0] || this.stickVec[1])) { mx = this.stickVec[0]; my = this.stickVec[1]; }
        for (const b in this.touchBtns) if (this.touchBtns[b]) held[b] = true;
      }
      s.mx = mx; s.my = my; s.held = held;
    });
    return this.states;
  }
  poll() { return this.pollAll()[0]; }
  anyTap() { return this.states.some(s => Object.values(s.taps).some(Boolean)); }
  clearTaps() { for (const s of this.states) s.taps = {}; }
  clear() { for (const s of this.states) { s.taps = {}; s.held = {}; } }
  dispose() { removeEventListener('keydown', this._kd); removeEventListener('keyup', this._ku); removeEventListener('blur', this._blur); }
}
