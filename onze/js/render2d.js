// Onze : moteur graphique 2D vu du dessus. Très léger, pour les téléphones modestes.
import { P } from './engine.js';
import { USER_COLORS } from './input.js';
import { SKINS, HAIRS, hexLum } from './data.js';

export class Renderer2D {
  constructor(cv, opts = {}) {
    this.cv = cv; this.g = cv.getContext('2d');
    this.camYaw = 0; this.cx = 0; this.cy = 0; this.zoom = 1; this.t = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.night = opts.ambiance === 'nuit';
    this._bake();
  }
  _bake() {
    const s = 12, mx = 10, my = 8;
    const w = (P.L + mx * 2) * s, h = (P.W + my * 2) * s;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    const X = x => (x + P.HL + mx) * s, Y = y => (P.HW + my - y) * s;
    g.fillStyle = this.night ? '#245e26' : '#2f7a2c'; g.fillRect(0, 0, w, h);
    const n = 20, sw = (P.L + mx * 2) / n;
    for (let i = 0; i < n; i++) if (i % 2) { g.fillStyle = this.night ? '#2b6b2c' : '#378a33'; g.fillRect(i * sw * s, 0, sw * s + 1, h); }
    const id = g.getImageData(0, 0, w, h), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const k = (Math.random() - .5) * 12; d[i + 1] += k; d[i] += k * .4; }
    g.putImageData(id, 0, 0);
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .14 * s;
    const R = (x0, y0, x1, y1) => g.strokeRect(X(x0), Y(y1), (x1 - x0) * s, (y1 - y0) * s);
    R(-P.HL, -P.HW, P.HL, P.HW);
    g.beginPath(); g.moveTo(X(0), Y(P.HW)); g.lineTo(X(0), Y(-P.HW)); g.stroke();
    g.beginPath(); g.arc(X(0), Y(0), 9.15 * s, 0, Math.PI * 2); g.stroke();
    for (const sd of [-1, 1]) {
      const gx = sd * P.HL;
      R(Math.min(gx, gx - sd * P.BOXD), -P.BOXW / 2, Math.max(gx, gx - sd * P.BOXD), P.BOXW / 2);
      R(Math.min(gx, gx - sd * P.SIXD), -P.SIXW / 2, Math.max(gx, gx - sd * P.SIXD), P.SIXW / 2);
      const a0 = Math.acos((P.BOXD - P.PEN) / 9.15);
      g.beginPath(); if (sd > 0) g.arc(X(gx - P.PEN), Y(0), 9.15 * s, Math.PI - a0, Math.PI + a0); else g.arc(X(gx + P.PEN), Y(0), 9.15 * s, -a0, a0); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X(gx - sd * P.PEN), Y(0), .25 * s, 0, Math.PI * 2); g.fill();
      // but
      g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(sd > 0 ? X(gx) : X(gx - 2), Y(P.GW / 2), 2 * s, P.GW * s);
      g.strokeStyle = '#fff'; g.lineWidth = .2 * s; g.strokeRect(sd > 0 ? X(gx) : X(gx - 2), Y(P.GW / 2), 2 * s, P.GW * s);
      g.lineWidth = .14 * s; g.strokeStyle = 'rgba(255,255,255,.9)';
    }
    this.pitch = c; this.ps = s; this.pm = [mx, my];
  }
  setMatch(m) { this.m = m; }
  setWeather() {}
  setCamera() {}
  onEvent(e) { if (e.type === 'goal') this.flash = 1; }
  resize() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight;
    this.cv.width = Math.round(w * this.dpr); this.cv.height = Math.round(h * this.dpr);
  }
  project(x, y) {
    const s = this.scale;
    return { x: (x - this.cx) * s + this.cv.clientWidth / 2, y: (this.cy - y) * s + this.cv.clientHeight / 2, on: true };
  }
  render(dt) {
    const m = this.m; if (!m) return;
    this.t += dt;
    const V = m.viewState(), g = this.g, w = this.cv.clientWidth, h = this.cv.clientHeight;
    const b = V.ball;
    // zoom selon le ballon : plus serré près des surfaces
    const att = Math.max(0, Math.min(1, (Math.abs(b.x) - 22) / 18));
    const view = (w < h ? 40 : 58) * (1.06 - att * .14);
    let want = Math.max(w, h) / view * (V.replay ? 1.4 : 1);
    // centre et cadrage : le ballon et tous les joueurs humains restent à l'écran
    let tx = b.x, ty = b.y;
    const us = V.replay ? [] : (m.users || []).map(u => u.ctrl).filter(c => c && !c.sent);
    if (us.length) {
      let minx = b.x, maxx = b.x, miny = b.y, maxy = b.y, sx = b.x * 1.4, sy = b.y * 1.4;
      for (const c of us) { minx = Math.min(minx, c.x); maxx = Math.max(maxx, c.x); miny = Math.min(miny, c.y); maxy = Math.max(maxy, c.y); sx += c.x; sy += c.y; }
      const n = us.length + 1.4;
      tx = (minx + maxx) * .3 + sx / n * .7; ty = (miny + maxy) * .3 + sy / n * .7;
      const ex = Math.max(maxx - tx, tx - minx) + 3, ey = Math.max(maxy - ty, ty - miny) + 3;
      want = Math.min(want, (w / 2 - 30) / ex, (h / 2 - 40) / ey);
    }
    want = Math.max(want, Math.min(w / (P.HL * 2 + 16), h / (P.HW * 2 + 12)) * .9);
    this._sc = this._sc || want;
    this._sc += (want - this._sc) * (1 - Math.pow(want < this._sc ? .05 : .5, dt));
    const scale = this.scale = this._sc;
    const k = 1 - Math.pow(.01, dt);
    this.cx += (tx - this.cx) * k; this.cy += (ty - this.cy) * k;
    const hw = w / 2 / scale, hh = h / 2 / scale;
    this.cx = hw >= P.HL + 8 ? 0 : Math.max(-P.HL - 8 + hw, Math.min(P.HL + 8 - hw, this.cx));
    this.cy = hh >= P.HW + 6 ? 0 : Math.max(-P.HW - 6 + hh, Math.min(P.HW + 6 - hh, this.cy));
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.fillStyle = '#1b3d1c'; g.fillRect(0, 0, w, h);
    const ps = this.ps, [mx, my] = this.pm;
    const sx = (x) => (x - this.cx) * scale + w / 2, sy = (y) => (this.cy - y) * scale + h / 2;
    g.drawImage(this.pitch, sx(-P.HL - mx), sy(P.HW + my), this.pitch.width / ps * scale, this.pitch.height / ps * scale);
    // ombres puis joueurs
    const pls = V.players.filter(p => !p.sent);
    g.fillStyle = 'rgba(0,0,0,.28)';
    for (const p of pls) { g.beginPath(); g.ellipse(sx(p.x) + .25 * scale, sy(p.y) + .3 * scale, .55 * scale, .42 * scale, 0, 0, Math.PI * 2); g.fill(); }
    const ctrl = !V.replay ? m.ctrl : null, multi = (m.users?.length || 0) > 1;
    for (const p of pls) {
      const t = m.teams[p.ti], gk = p.role === 'G';
      const col = gk ? t.kit.gk : t.kit.s, col2 = gk ? '#222' : t.kit.sh;
      const x = sx(p.x), y = sy(p.y), r = .48 * scale;
      if (!V.replay && (p === ctrl || p.ctrl)) {
        const uc = multi && p.ctrl && typeof p.ctrl === 'object' ? USER_COLORS[m.users.indexOf(p.ctrl)] || '#ffe14d' : '#ffe14d';
        g.strokeStyle = uc; g.lineWidth = Math.max(2, .12 * scale);
        g.beginPath(); g.arc(x, y, r * 1.7, 0, Math.PI * 2); g.stroke();
        const a = -p.face;
        g.fillStyle = uc; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 2.3, y + Math.sin(a) * r * 2.3); g.lineTo(x + Math.cos(a + .35) * r * 1.75, y + Math.sin(a + .35) * r * 1.75); g.lineTo(x + Math.cos(a - .35) * r * 1.75, y + Math.sin(a - .35) * r * 1.75); g.fill();
      }
      const a = -p.face;
      let lie = p.act === 'slide' || p.act === 'dive' || p.act === 'fall' || p.act === 'down';
      g.save(); g.translate(x, y); g.rotate(a);
      if (lie) g.scale(1.5, .8);
      // épaules
      g.fillStyle = col; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = Math.max(1, .06 * scale);
      g.beginPath(); g.ellipse(0, 0, r * .72, r * 1.05, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = col2; g.beginPath(); g.ellipse(-r * .15, 0, r * .3, r * .8, 0, 0, Math.PI * 2); g.fill();
      // tête
      g.fillStyle = HAIRS[p.hair] || '#222'; g.beginPath(); g.arc(r * .05, 0, r * .42, 0, Math.PI * 2); g.fill();
      g.fillStyle = SKINS[p.skin] || '#e0b08a'; g.beginPath(); g.arc(r * .2, 0, r * .3, 0, Math.PI * 2); g.fill();
      g.restore();
      if (scale > 9) {
        g.font = '800 ' + Math.round(.62 * scale) + 'px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillStyle = hexLum(col) > .55 ? '#111' : '#fff';
        g.fillText(p.num, x, y - r * 1.9);
      }
    }
    // VAR : lignes de hors-jeu ou point de la faute
    const vc = m.phase === 'var' && m.varT > 1.6 ? m.var : null;
    if (vc) {
      g.lineWidth = Math.max(2, .12 * scale);
      if (vc.kind === 'off') for (const [x, c] of [[vc.defX, '#3ab6ff'], [vc.attX, '#ff3a3a']]) { g.strokeStyle = c; g.beginPath(); g.moveTo(sx(x), sy(P.HW)); g.lineTo(sx(x), sy(-P.HW)); g.stroke(); }
      else { g.strokeStyle = '#ff3a3a'; g.beginPath(); g.arc(sx(vc.fx), sy(vc.fy), .6 * scale, 0, Math.PI * 2); g.stroke(); }
    }
    // l'arbitre (en noir) et son carton
    const rf = m.refP;
    if (rf && !V.replay) {
      const x = sx(rf.x), y = sy(rf.y), r = .42 * scale;
      g.fillStyle = '#16181c'; g.strokeStyle = '#ffd21f'; g.lineWidth = Math.max(1, .07 * scale);
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
      if (rf.card) { g.fillStyle = rf.card === 'red' ? '#e3262b' : '#ffd21f'; g.fillRect(x - r * .6, y - r * 3.6, r * 1.2, r * 1.7); g.strokeStyle = '#000'; g.strokeRect(x - r * .6, y - r * 3.6, r * 1.2, r * 1.7); }
    }
    // ballon
    const bz = b.z || 0;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(sx(b.x) + bz * .25 * scale, sy(b.y) + bz * .3 * scale, .22 * scale, .16 * scale, 0, 0, Math.PI * 2); g.fill();
    const br = (.2 + bz * .04) * scale;
    const bx = sx(b.x), by = sy(b.y) - bz * .35 * scale;
    const gr = g.createRadialGradient(bx - br * .3, by - br * .3, br * .1, bx, by, br);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#b9bcc4');
    g.fillStyle = gr; g.beginPath(); g.arc(bx, by, br, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#20232b'; const rot = (b.rx || 0) * .3; g.beginPath(); g.arc(bx + Math.cos(rot) * br * .35, by + Math.sin(rot) * br * .35, br * .3, 0, Math.PI * 2); g.fill();
    if (this.night) { g.fillStyle = 'rgba(10,20,50,.12)'; g.fillRect(0, 0, w, h); }
    if (this.flash > 0) { g.fillStyle = 'rgba(255,255,255,' + (this.flash * .25) + ')'; g.fillRect(0, 0, w, h); this.flash -= dt * 1.5; }
  }
  dispose() {}
}
