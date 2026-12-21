// Onze : commandes. Clavier (positions physiques, AZERTY et QWERTY), manette et écran tactile.
const KEYMAP = {
  KeyS: 'pass', KeyD: 'shoot', KeyW: 'through', KeyA: 'lob', KeyE: 'sprint', ShiftLeft: 'sprint', ShiftRight: 'sprint',
  KeyF: 'skill', KeyR: 'skill', KeyQ: 'switch', Space: 'shoot', KeyX: 'pass', KeyC: 'skill'
};
const PADMAP = { 0: 'pass', 1: 'shoot', 2: 'lob', 3: 'through', 7: 'sprint', 6: 'skill', 5: 'skill', 4: 'switch' };

export class Input {
  constructor() {
    this.state = { mx: 0, my: 0, held: {}, taps: {} };
    this.keys = new Set();
    this.touchStick = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    this.touchBtns = {};
    this.padHeld = {};
    this.onPause = null;
    this.mode = 'auto';
    this._kd = e => {
      if (e.repeat) return;
      if (e.code === 'Escape' || e.code === 'KeyP') { this.onPause && this.onPause(); return; }
      const b = KEYMAP[e.code];
      if (b || e.code.startsWith('Arrow')) e.preventDefault();
      this.keys.add(e.code);
      if (b) { this.state.taps[b] = (this.state.taps[b] || 0) + 1; }
    };
    this._ku = e => { this.keys.delete(e.code); };
    this._blur = () => { this.keys.clear(); };
    addEventListener('keydown', this._kd);
    addEventListener('keyup', this._ku);
    addEventListener('blur', this._blur);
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
        this.touchBtns[b] = true; this.state.taps[b] = (this.state.taps[b] || 0) + 1; el.classList.add('on');
        if (navigator.vibrate) try { navigator.vibrate(8); } catch (_) { }
      });
      const up = e => { e.preventDefault(); this.touchBtns[b] = false; el.classList.remove('on'); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
      el.addEventListener('contextmenu', e => e.preventDefault());
    }
  }
  poll() {
    const s = this.state;
    let mx = 0, my = 0;
    const k = this.keys;
    if (k.has('ArrowLeft')) mx -= 1; if (k.has('ArrowRight')) mx += 1; if (k.has('ArrowUp')) my -= 1; if (k.has('ArrowDown')) my += 1;
    if (mx && my) { mx *= .7071; my *= .7071; }
    // manette
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad = null; for (const p of pads) if (p && p.connected) { pad = p; break; }
    this.hasPad = !!pad;
    const held = {};
    if (pad) {
      const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;
      if (Math.hypot(ax, ay) > .18) { mx = ax; my = ay; }
      if (pad.buttons[14]?.pressed) mx = -1; if (pad.buttons[15]?.pressed) mx = 1; if (pad.buttons[12]?.pressed) my = -1; if (pad.buttons[13]?.pressed) my = 1;
      for (const i in PADMAP) {
        const on = !!pad.buttons[i]?.pressed || (pad.buttons[i]?.value || 0) > .4;
        const b = PADMAP[i];
        if (on && !this.padHeld[i]) s.taps[b] = (s.taps[b] || 0) + 1;
        this.padHeld[i] = on; if (on) held[b] = true;
      }
      const startOn = !!pad.buttons[9]?.pressed;
      if (startOn && !this.padStart) this.onPause && this.onPause();
      this.padStart = startOn;
    }
    if (this.stickVec && (this.stickVec[0] || this.stickVec[1])) { mx = this.stickVec[0]; my = this.stickVec[1]; }
    for (const code of k) { const b = KEYMAP[code]; if (b) held[b] = true; }
    for (const b in this.touchBtns) if (this.touchBtns[b]) held[b] = true;
    s.mx = mx; s.my = my; s.held = held;
    return s;
  }
  clear() { this.state.taps = {}; this.state.held = {}; }
  dispose() { removeEventListener('keydown', this._kd); removeEventListener('keyup', this._ku); removeEventListener('blur', this._blur); }
}
