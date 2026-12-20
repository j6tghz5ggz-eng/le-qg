// Entrées du joueur : clavier-souris, tactile et manette.
// - sait quel appareil le joueur utilise en ce moment, pour afficher les bons boutons ;
// - lit la manette (API Gamepad, disposition « standard » : Xbox, PlayStation, la plupart des manettes PC) ;
// - dessine le bouton d'une commande pour l'appareil courant (glyphe) ;
// - fait vibrer la manette ;
// - permet de parcourir les menus à la manette (croix directionnelle ou stick gauche, A pour valider).

// Indices des boutons de la disposition standard.
const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, VIEW: 8, MENU: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };

// Commandes du jeu : une seule table, facile à changer.
// key = touche affichée au clavier (codes physiques KeyX : affichés selon la disposition du clavier)
// pad = boutons de la manette (le premier est celui qu'on affiche)
export const BINDINGS = {
  action: { key: ['clic'], pad: ['RT', 'A'] },       // lancer, ferrer, mouliner
  rod: { key: ['F'], pad: ['Y'] },                    // sortir / ranger la canne
  reel: { key: ['R'], pad: ['B'] },                   // ramener la ligne
  keep: { key: ['G'], pad: ['X'] },                   // garder le poisson
  release: { key: ['R'], pad: ['B'] },                // relâcher le poisson
  jump: { key: ['Espace'], pad: ['A'] },
  use: { key: ['E'], pad: ['A'] },                    // ouvrir la porte, le coffre, dormir…
  run: { key: ['Maj'], pad: ['L3'] },
  bag: { key: ['B'], pad: ['LB'] },                   // atelier de montage
  journal: { key: ['J'], pad: ['RB'] },               // carnet
  photo: { key: ['H'], pad: ['VIEW'] },
  menu: { key: ['Échap'], pad: ['MENU'] },
  sound: { key: ['M'], pad: [] },
  hour: { key: ['T', 'Y'], pad: ['DPAD_H'] },         // avancer / reculer l'heure
  next: { key: ['Entrée'], pad: ['A'] },              // tuto : continuer
  go: { key: ['Entrée'], pad: ['X'] },                // tuto : m'y emmener
  skip: { key: ['P'], pad: ['UP'] },                  // tuto : passer l'étape
  close: { key: ['Échap'], pad: ['B'] },
  closeJournal: { key: ['J'], pad: ['B'] },
  closeBag: { key: ['B'], pad: ['B'] },
  presets: { key: ['1–7'], pad: [] },
  move: { key: ['KeyW', 'KeyA', 'KeyS', 'KeyD'], pad: ['LS'] },
  look: { key: ['souris'], pad: ['RS'] },
  lean: { key: ['KeyA', 'KeyD'], pad: ['LS_H'] }      // pencher la canne pendant un combat
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Petits dessins des boutons de manette
const XBOX = { A: ['A', 'xa'], B: ['B', 'xb'], X: ['X', 'xx'], Y: ['Y', 'xy'] };
const PS = { A: ['✕', 'pa'], B: ['○', 'pb'], X: ['□', 'px'], Y: ['△', 'py'] };
const SHOULDER = { xbox: { LB: 'LB', RB: 'RB', LT: 'LT', RT: 'RT', L3: 'L3', R3: 'R3', VIEW: 'View', MENU: 'Menu' },
  ps: { LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2', L3: 'L3', R3: 'R3', VIEW: 'Create', MENU: 'Options' } };
function dpadSvg(dir) {
  const arm = (d, x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="${dir.includes(d) ? 'currentColor' : 'rgba(255,255,255,.35)'}"/>`;
  return `<svg viewBox="0 0 18 18" aria-hidden="true">${arm('u', 6.5, 0.5, 5, 6.5)}${arm('d', 6.5, 11, 5, 6.5)}${arm('l', 0.5, 6.5, 6.5, 5)}${arm('r', 11, 6.5, 6.5, 5)}<rect x="6.5" y="6.5" width="5" height="5" fill="rgba(255,255,255,.35)"/></svg>`;
}
const MOUSE = '<svg viewBox="0 0 14 20" aria-hidden="true"><rect x="1" y="1" width="12" height="18" rx="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 1v7M1.5 8h11" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 7.5V6.5a5.2 5.2 0 0 1 5.2-5.2v6.2z" fill="currentColor"/></svg>';

export class Input {
  constructor() {
    this.touchCapable = typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);
    this.device = this.touchCapable ? 'touch' : 'kbm';
    this.padKind = 'xbox';
    this.padIndex = -1;
    this.listeners = [];
    this.layout = {};            // code physique → caractère (appris en tapant, ou donné par le navigateur)
    this.cur = new Array(17).fill(false);
    this.prev = new Array(17).fill(false);
    this.ls = { x: 0, y: 0 };
    this.rs = { x: 0, y: 0 };
    this.rt = 0;
    this.lt = 0;
    this.connected = false;
    this.rumbleOn = true;
    this._rumbleT = 0;
    this.repeat = { dir: null, t: 0 };
    this.nav = { key: null, x: 0, y: 0, el: null };
    if (typeof window === 'undefined') return;
    this._guessLayout();
    const kbm = () => this._setDevice('kbm');
    window.addEventListener('keydown', (e) => {
      if (/^Key[A-Z]$/.test(e.code) && e.key && e.key.length === 1) this.layout[e.code] = e.key.toUpperCase();
      kbm();
    }, true);
    window.addEventListener('mousemove', (e) => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 3) kbm(); }, true);
    window.addEventListener('pointerdown', (e) => this._setDevice(e.pointerType === 'touch' ? 'touch' : 'kbm'), true);
    window.addEventListener('gamepadconnected', (e) => { this.connected = true; if (e.gamepad) this._kind(e.gamepad); });
    window.addEventListener('gamepaddisconnected', (e) => {
      if (e.gamepad.index !== this.padIndex) return;
      this.padIndex = -1;
      this.connected = false;
      this.cur.fill(false); this.prev.fill(false);
      this.ls.x = this.ls.y = this.rs.x = this.rs.y = 0;
      this._emit('disconnect');
      if (this.device === 'pad') this._setDevice(this.touchCapable ? 'touch' : 'kbm');
    });
  }

  on(fn) { this.listeners.push(fn); }
  _emit(name, data) { for (const f of this.listeners) f(name, data); }

  _setDevice(d) {
    if (d === this.device) return;
    this.device = d;
    if (typeof document !== 'undefined') {
      document.body.classList.remove('dev-kbm', 'dev-touch', 'dev-pad');
      document.body.classList.add('dev-' + d);
      this.refresh(document);
    }
    this._emit('device', d);
  }
  applyBodyClass() { document.body.classList.add('dev-' + this.device); }

  _kind(gp) {
    const id = (gp && gp.id || '').toLowerCase();
    this.padKind = /054c|playstation|dualsense|dualshock/.test(id) ? 'ps' : 'xbox';
  }

  // Disposition du clavier : le navigateur la donne parfois ; sinon on devine par la langue, puis on apprend en tapant.
  async _guessLayout() {
    const lang = (navigator.language || '').toLowerCase();
    if (/^fr(-fr|-be)?$/.test(lang)) Object.assign(this.layout, { KeyQ: 'A', KeyA: 'Q', KeyW: 'Z', KeyZ: 'W', KeyM: ',', Semicolon: 'M' });
    if (/^de|^fr-ch/.test(lang)) Object.assign(this.layout, { KeyY: 'Z', KeyZ: 'Y' });
    try {
      if (navigator.keyboard && navigator.keyboard.getLayoutMap) {
        const map = await navigator.keyboard.getLayoutMap();
        for (const c of ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyZ']) if (map.get(c)) this.layout[c] = map.get(c).toUpperCase();
        if (typeof document !== 'undefined') this.refresh(document);
      }
    } catch (e) { /* pas d'accès à la disposition */ }
  }
  keyName(code) {
    if (!/^Key[A-Z]$/.test(code)) return code;
    return this.layout[code] || code.slice(3);
  }

  // ---------- glyphes ----------
  // Un glyphe dans un texte : <span class="gl" data-a="rod">…</span>, redessiné quand on change d'appareil.
  tag(a) { return `<span class="gl" data-a="${a}">${this.glyph(a)}</span>`; }

  glyph(a, dev = this.device) {
    const b = BINDINGS[a];
    if (!b) return '';
    if (dev === 'pad') return b.pad.length ? this.padGlyph(b.pad[0]) : '';
    if (dev === 'touch') return '';
    if (a === 'move') return ['KeyW', 'KeyA', 'KeyS', 'KeyD'].map((c) => this.keyName(c)).join('');
    const k = b.key;
    if (a === 'lean') return `<kbd>${esc(this.keyName(k[0]))}</kbd><kbd>${esc(this.keyName(k[1]))}</kbd>`;
    if (k[0] === 'clic') return `<kbd class="ms">${MOUSE}Clic</kbd>`;
    if (k[0] === 'souris') return `<kbd class="ms">${MOUSE}Souris</kbd>`;
    return k.map((x) => `<kbd>${esc(this.keyName(x))}</kbd>`).join(a === 'hour' ? ' / ' : '');
  }

  padGlyph(name) {
    const ps = this.padKind === 'ps';
    if (XBOX[name]) {
      const [t, c] = (ps ? PS : XBOX)[name];
      return `<span class="pg face ${c}">${t}</span>`;
    }
    if (SHOULDER.xbox[name]) return `<span class="pg sh">${SHOULDER[this.padKind][name]}</span>`;
    if (name === 'DPAD_H') return `<span class="pg dp">${dpadSvg('lr')}</span>`;
    if (['UP', 'DOWN', 'LEFT', 'RIGHT'].includes(name)) return `<span class="pg dp">${dpadSvg(name[0].toLowerCase())}</span>`;
    if (name === 'LS' || name === 'RS') return `<span class="pg st">${name[0]}</span>`;
    if (name === 'LS_H') return `<span class="pg st">L</span><span class="pg ar">◀ ▶</span>`;
    return `<span class="pg sh">${esc(name)}</span>`;
  }

  refresh(root) {
    for (const el of root.querySelectorAll('.gl[data-a]')) el.innerHTML = this.glyph(el.dataset.a);
  }

  // ---------- manette ----------
  poll(dt) {
    this.prev = this.cur.slice();
    const pads = (typeof navigator !== 'undefined' && navigator.getGamepads) ? navigator.getGamepads() : [];
    let gp = this.padIndex >= 0 ? pads[this.padIndex] : null;
    // la manette active : celle sur laquelle on vient d'appuyer
    for (const p of pads) {
      if (!p || !p.connected || (gp && p.index === gp.index)) continue;
      if (p.buttons.some((b) => b.pressed) || p.axes.some((v) => Math.abs(v) > 0.6)) { gp = p; break; }
    }
    if (!gp || !gp.connected) { this.cur.fill(false); this.ls.x = this.ls.y = this.rs.x = this.rs.y = 0; this.rt = this.lt = 0; return false; }
    if (gp.index !== this.padIndex) { this.padIndex = gp.index; this._kind(gp); this.connected = true; }
    const B = gp.buttons;
    for (let i = 0; i < 17; i++) {
      const b = B[i];
      if (!b) { this.cur[i] = false; continue; }
      // gâchettes : un peu d'hystérésis pour ne pas clignoter à mi-course
      if (i === BTN.LT || i === BTN.RT) this.cur[i] = b.value > (this.prev[i] ? 0.25 : 0.45) || (b.pressed && b.value === 0);
      else this.cur[i] = b.pressed;
    }
    this.lt = B[BTN.LT] ? B[BTN.LT].value : 0;
    this.rt = B[BTN.RT] ? B[BTN.RT].value : 0;
    const dz = (x, y) => {
      const l = Math.hypot(x, y);
      if (l < 0.16) return [0, 0];
      const k = Math.min(1, (l - 0.16) / 0.8) / l;
      return [x * k, y * k];
    };
    [this.ls.x, this.ls.y] = dz(gp.axes[0] || 0, gp.axes[1] || 0);
    [this.rs.x, this.rs.y] = dz(gp.axes[2] || 0, gp.axes[3] || 0);
    const active = this.cur.some((v, i) => v && !this.prev[i]) || Math.hypot(this.ls.x, this.ls.y) > 0.5 || Math.hypot(this.rs.x, this.rs.y) > 0.5;
    if (active) this._setDevice('pad');
    this._gp = gp;
    this._rumbleT = Math.max(0, this._rumbleT - dt);
    return true;
  }

  down(n) { return this.cur[BTN[n]]; }
  pressed(n) { return this.cur[BTN[n]] && !this.prev[BTN[n]]; }
  released(n) { return !this.cur[BTN[n]] && this.prev[BTN[n]]; }

  // Direction de navigation (croix ou stick gauche), avec répétition quand on la maintient.
  navDir(dt) {
    let d = null;
    if (this.down('UP') || this.ls.y < -0.6) d = 'up';
    else if (this.down('DOWN') || this.ls.y > 0.6) d = 'down';
    else if (this.down('LEFT') || this.ls.x < -0.6) d = 'left';
    else if (this.down('RIGHT') || this.ls.x > 0.6) d = 'right';
    const r = this.repeat;
    if (d !== r.dir) { r.dir = d; r.t = 0.4; return d; }
    if (!d) return null;
    r.t -= dt;
    if (r.t <= 0) { r.t = 0.12; return d; }
    return null;
  }

  rumble(strong, weak, ms) {
    if (!this.rumbleOn || this.device !== 'pad' || !this._gp) return;
    const va = this._gp.vibrationActuator;
    if (!va || !va.playEffect) return;
    try { va.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: Math.min(1, strong), weakMagnitude: Math.min(1, weak) }); } catch (e) { /* manette sans vibreur */ }
  }
  // vibration continue (tension du fil) : renouvelée par petits bouts
  hum(strong, weak) {
    if (this._rumbleT > 0) return;
    this._rumbleT = 0.11;
    if (strong > 0.02 || weak > 0.02) this.rumble(strong, weak, 140);
  }

  // ---------- menus à la manette ----------
  // root : l'élément à parcourir (menu, atelier, carnet). Renvoie true si une touche a été utilisée.
  navigate(root, dt, onBack) {
    if (root !== this.navRoot) { this._clearFocus(); this.navRoot = root; this._enterT = 0.05; }
    if (!root) return false;
    const cands = this._cands(root);
    // en ouvrant un menu à la manette, on se place tout de suite sur un bouton
    if (this._enterT > 0) {
      this._enterT -= dt;
      if (this._enterT <= 0 && this.device === 'pad' && !cands.includes(document.activeElement)) {
        const first = root.querySelector('#play:not([disabled])') || cands.find((c) => c.classList.contains('primary')) || cands[0];
        if (first) this._focus(first);
      }
    }
    let cur = document.activeElement;
    if (!cands.includes(cur)) {
      cur = null;
      // l'atelier se redessine après un clic : on retrouve le bouton à la même place
      if (this.nav.key) cur = cands.find((c) => navKey(c) === this.nav.key) || null;
      if (!cur && this.nav.el && this.device === 'pad') cur = nearest(cands, this.nav.x, this.nav.y);
      if (cur && this.device === 'pad') this._focus(cur);
    }
    const dir = this.navDir(dt);
    if (dir) {
      const next = cur ? step(cands, cur, dir) : (root.querySelector('#play:not([disabled])') || cands.find((c) => c.classList.contains('primary')) || cands[0]);
      if (next) this._focus(next);
      return true;
    }
    if (this.pressed('A') && cur) {
      this._remember(cur);
      cur.click();
      return true;
    }
    if (this.pressed('B') && onBack) { onBack(); return true; }
    // stick droit : faire défiler la fenêtre
    if (Math.abs(this.rs.y) > 0.1) {
      const sc = scroller(cur || root) || scroller(root.querySelector('.mcard') || root);
      if (sc) sc.scrollTop += this.rs.y * 900 * dt;
    }
    return false;
  }

  _cands(root) {
    return [...root.querySelectorAll('button, [data-nav]')].filter((el) => !el.disabled && el.getClientRects().length > 0 && !el.closest('[hidden], [inert]') && getComputedStyle(el).visibility !== 'hidden');
  }
  // mettre la manette sur un bouton précis (après un redessin de l'atelier, par exemple)
  focusEl(el) { if (el) this._focus(el); }
  _focus(el) {
    if (this.nav.el && this.nav.el !== el) this.nav.el.classList.remove('padfocus');
    el.classList.add('padfocus');
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    this._remember(el);
  }
  _remember(el) {
    const r = el.getBoundingClientRect();
    this.nav = { key: navKey(el), x: r.left + r.width / 2, y: r.top + r.height / 2, el };
  }
  _clearFocus() {
    if (this.nav.el) this.nav.el.classList.remove('padfocus');
    this.nav = { key: null, x: 0, y: 0, el: null };
  }
}

function navKey(el) {
  if (el.id) return '#' + el.id;
  const ds = Object.entries(el.dataset).map(([k, v]) => k + '=' + v).join('|');
  return el.tagName + '|' + (ds || el.textContent.trim().slice(0, 40));
}
function center(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; }
function nearest(cands, x, y) {
  let best = null, bd = Infinity;
  for (const c of cands) { const p = center(c), d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = c; } }
  return best;
}
// Le bouton suivant dans une direction : le plus proche, en pénalisant le décalage de côté.
function step(cands, cur, dir) {
  const a = center(cur);
  let best = null, bs = Infinity;
  for (const c of cands) {
    if (c === cur) continue;
    const b = center(c);
    const dx = b.x - a.x, dy = b.y - a.y;
    let main, side, overlap;
    if (dir === 'up' || dir === 'down') {
      main = dir === 'down' ? dy : -dy;
      overlap = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 0;
      side = overlap ? Math.abs(dx) * 0.3 : Math.abs(dx) * 2;
    } else {
      main = dir === 'right' ? dx : -dx;
      overlap = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 0;
      side = overlap ? Math.abs(dy) * 0.3 : Math.abs(dy) * 3;
    }
    if (main < 4) continue;
    const s = main + side;
    if (s < bs) { bs = s; best = c; }
  }
  return best;
}
function scroller(el) {
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    const st = getComputedStyle(e);
    if (/(auto|scroll)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 2) return e;
  }
  return null;
}

export const input = new Input();
export const G = (a) => input.tag(a);
