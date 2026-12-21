// Onze : l'intro au lancement. Le stade de nuit et le nom du jeu, une volée en pleine lucarne, un coup
// franc par-dessus le mur, puis la célébration du numéro 7 : course vers le coin, saut en vrille,
// réception jambes écartées, bras tendus et ouverts le long du corps. Ralentis, flashs dans les tribunes.
// Tout est scripté sur le stade du menu ; on peut passer à tout moment.
import * as THREE from 'three';
import { W, canvas, tex } from './render3d.js';
import { P } from './engine.js';
import { SKINS, HAIRS } from './data.js';

const lerp = (a, b, t) => a + (b - a) * t;
const c01 = t => Math.max(0, Math.min(1, t));
const smooth = t => t * t * (3 - 2 * t);
const wrap = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
export const STAR = { name: 'RONALDO', num: 7 };

// position sur une trajectoire [[t, x, y], …], vitesse lissée aux changements de segment
function along(tr, t) {
  if (t <= tr[0][0]) return [tr[0][1], tr[0][2]];
  for (let i = 1; i < tr.length; i++) {
    const a = tr[i - 1], b = tr[i];
    if (t <= b[0]) { const u = (t - a[0]) / ((b[0] - a[0]) || 1); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  }
  const l = tr[tr.length - 1]; return [l[1], l[2]];
}
// segment de ballon : de a à b entre t0 et t1, avec cloche (arc) et effet latéral (bend)
function seg(t0, t1, a, b, o = {}) { return { t0, t1, a, b, ...o }; }
function ballOn(segs, st, A) {
  let s = segs[0];
  for (const g of segs) if (st >= g.t0) s = g;
  if (s.foot) { const p = A[s.foot]; return [p.x + Math.cos(p.face) * .5, p.y + Math.sin(p.face) * .5, P.BR]; }
  const u0 = c01((st - s.t0) / (s.t1 - s.t0)), u = s.ease ? s.ease(u0) : u0;
  let x = lerp(s.a[0], s.b[0], u), y = lerp(s.a[1], s.b[1], u);
  const z = lerp(s.a[2], s.b[2], u) + 4 * (s.arc || 0) * u * (1 - u);
  if (s.bend) { const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], l = Math.hypot(dx, dy) || 1, k = Math.sin(u * Math.PI) * s.bend; x += -dy / l * k; y += dx / l * k; }
  return [x, y, Math.max(P.BR, z)];
}
const decel = u => 1 - (1 - u) * (1 - u);

// ---------- les plans ----------
// chaque plan : acteurs (équipe, numéro, trajectoire, gestes), ballon, ralentis [st, vitesse], caméras [st, f], événements
function volleyShot() {
  const V = [43.9, 2.45, .74], T = [52.55, -2.7, 2.05];
  return {
    end: 5.4, label: 'volley',
    ts: [[0, 1], [1.95, 1], [2.25, .22], [2.95, .22], [3.3, .6], [3.9, 1]],
    actors: {
      wing: { ti: 0, num: 11, skin: 3, hair: 1, tr: [[0, 25, -21.5], [1.1, 34.5, -26.5], [2.6, 37, -24.5], [5.4, 40, -20]], acts: [[.9, 'kick', .45]] },
      st: { ti: 0, num: 9, skin: 1, hair: 2, tr: [[0, 32.5, 9.5], [1.6, 39.6, 5.6], [2.2, 43.1, 2.9], [2.7, 43.7, 2.7], [3.5, 44.6, 2], [5.4, 47.5, -9]], acts: [[2.17, 'volley', .55], [3.6, 'celeb', 2]] },
      am: { ti: 0, num: 10, skin: 2, hair: 0, tr: [[0, 29, 1], [2.4, 39.5, -3.5], [3.6, 41, -4], [5.4, 45, -8]] },
      cm: { ti: 0, num: 8, skin: 0, hair: 3, tr: [[0, 18, 4], [5.4, 32, 0]] },
      gk: { ti: 1, num: 1, role: 'G', skin: 1, hair: 0, tr: [[0, 51.2, -2], [2.0, 51.3, 1], [2.45, 51.25, 1.3], [2.62, 51.3, 1.1], [2.98, 51.6, -1.4], [3.8, 51.8, -1.8]], acts: [[2.58, 'dive', 1.4, -1]], look: [40, 0], zFn: st => st > 2.6 && st < 3.2 ? Math.sin((st - 2.6) / .6 * Math.PI) * .35 : 0 },
      d1: { ti: 1, num: 4, skin: 4, hair: 1, tr: [[0, 37.5, 11], [2.3, 42.4, 4.9], [3.4, 43.3, 4.2], [5.4, 44, 3]] },
      d2: { ti: 1, num: 5, skin: 0, hair: 2, tr: [[0, 40.5, 7.5], [2.4, 45.6, 5.4], [5.4, 46.5, 4.5]] },
      d3: { ti: 1, num: 2, skin: 2, hair: 0, tr: [[0, 27.5, -18.5], [1.2, 33, -23.6], [2.6, 35.2, -22.8], [5.4, 37, -20]] },
      d4: { ti: 1, num: 3, skin: 1, hair: 3, tr: [[0, 46.5, 8.5], [2.6, 47, 5], [5.4, 47.5, 4]] },
      d5: { ti: 1, num: 6, skin: 3, hair: 1, tr: [[0, 31, 3], [5.4, 38, 1]] }
    },
    ball: [
      seg(0, 1.12, null, null, { foot: 'wing' }),
      seg(1.12, 2.47, [34.94, -26.73, .15], V, { arc: 5.2, ease: u => u }),
      seg(2.47, 2.96, V, T, { arc: .35, bend: -.6 }),
      seg(2.96, 3.3, T, [53.7, -2.85, 1.55], { ease: decel }),
      seg(3.3, 4.0, [53.7, -2.85, 1.55], [53.85, -2.8, P.BR], { ease: u => u * u })
    ],
    ev: [[1.12, 'kick', .7], [2.47, 'kick', 1], [2.96, 'goal', 0], [3.1, 'caption', 'LA VOLÉE']],
    cams: [
      [0, S => ({ p: [S.ball[0] * .85 - 3, -P.HW - 15, 9.5], l: [S.ball[0] + 5, S.ball[1] * .55, 0], fov: 32 })],
      [1.12, S => { const a = S.A.st; return { p: [a.x - 6.5, a.y + 4.6, 1.5], l: [lerp(a.x, S.ball[0], .5) + 3, lerp(a.y, S.ball[1], .5) - 1, 1.6], fov: 44 }; }],
      [2.1, S => { const a = S.A.st, u = c01((S.st - 2.1) / .9); return { p: [44.6 - u * .6, -2.9, .85 + u * .3], l: [lerp(a.x, S.ball[0], .25 + u * .55), lerp(a.y, S.ball[1], .25 + u * .55), lerp(.95, S.ball[2], .5)], fov: 40 }; }],
      [3.0, S => { const a = S.A.st; return { p: [58.5, -5.2, 2.3], l: [lerp(52, a.x, .5), lerp(-2.5, a.y, .45), 1.25], fov: 46 }; }]
    ]
  };
}
function freeKickShot() {
  const F = [30.5, 7.5, P.BR], G = [52.55, 2.7, 2.08];
  const dx = 52.5 - F[0], dy = 0 - F[1], dl = Math.hypot(dx, dy), d = [dx / dl, dy / dl], n = [-d[1], d[0]];
  const wc = [F[0] + d[0] * 9.15, F[1] + d[1] * 9.15];
  const face = Math.atan2(d[1], d[0]);
  const R0 = [F[0] - d[0] * 4.6 - n[0] * .9, F[1] - d[1] * 4.6 - n[1] * .9];
  const K = [F[0] - d[0] * .45 - n[0] * .32, F[1] - d[1] * .45 - n[1] * .32];
  // course de célébration vers le coin, puis saut en vrille
  const J = [41.5, -19.5], run = Math.atan2(J[1] - K[1], J[0] - K[0]);
  const L = [J[0] + Math.cos(run) * 1.3, J[1] + Math.sin(run) * 1.3];
  const wall = i => ({ ti: 1, num: [4, 5, 8, 14][i], skin: [0, 3, 1, 4][i], hair: i % 4, tr: [[0, wc[0] + n[0] * (i - 1.5) * .62, wc[1] + n[1] * (i - 1.5) * .62]], look: F, acts: [[2.12, 'header', .62]] });
  // les coéquipiers arrivent ensuite derrière lui (au fond de l'image), sans masquer la caméra
  const cr = Math.cos(run), sr = Math.sin(run), side3 = (a, l) => [L[0] + cr * a - sr * l, L[1] + sr * a + cr * l];
  const mate = (num, skin, hair, from, t0, side) => {
    const to = side3(2, side), via = side3(-1, Math.sign(side) * 7);
    return { ti: 0, num, skin, hair, tr: [[0, ...from], [t0, ...from], [t0 + 2.2, ...via], [t0 + 3.4, ...to]], acts: [[t0 + 3.4, 'celeb', 6]], look: L };
  };
  return {
    end: 10.2, label: 'freekick', F, G, J, L, run,
    ts: [[0, 1], [1.55, 1], [1.85, .3], [2.95, .3], [3.25, 1], [6.05, 1], [6.3, .34], [7.9, .34], [8.3, .6], [10.2, .6]],
    actors: {
      star: {
        ti: 0, num: STAR.num, star: true, skin: 1, hair: 1, h: 187,
        tr: [[0, ...R0], [1.0, ...R0], [2.0, ...K], [2.5, K[0] + d[0] * .9, K[1] + d[1] * .9], [3.1, K[0] + d[0] * 1.6, K[1] + d[1] * 1.3], [6.3, ...J], [7.15, ...L]],
        acts: [[0, 'stance', 1.02], [1.74, 'kick', .46], [6.3, 'jump', .88], [7.18, 'siu', 9]],
        look: [52.5, 0],
        // la vrille : un demi-tour complet pendant le saut, il retombe face à la caméra
        faceFn: (st, a) => st < 1.0 ? face : st < 6.3 ? null : run + Math.PI * smooth(c01((st - 6.42) / .62))
      },
      gk: { ti: 1, num: 1, role: 'G', skin: 2, hair: 1, tr: [[0, 51.4, -.4], [1.9, 51.5, .5], [2.68, 51.45, .9], [3.05, 51.7, 2.6], [3.8, 51.9, 2.9]], acts: [[2.66, 'dive', 1.4, 1]], look: F, zFn: st => st > 2.66 && st < 3.25 ? Math.sin((st - 2.66) / .59 * Math.PI) * .55 : 0 },
      w0: wall(0), w1: wall(1), w2: wall(2), w3: wall(3),
      d5: { ti: 1, num: 6, skin: 1, hair: 2, tr: [[0, 46.5, -5.5], [3, 47, -5.5], [10, 47, -5]], look: F },
      d6: { ti: 1, num: 2, skin: 3, hair: 0, tr: [[0, 45, 9], [10, 45.5, 8]], look: F },
      m1: mate(9, 1, 2, [46, -2], 5.7, 1.7),
      m2: mate(10, 2, 0, [41, 8], 5.9, -1.8),
      m3: mate(11, 3, 1, [31, -6], 6.1, -.6)
    },
    ball: [
      seg(0, 2.02, F, F),
      seg(2.02, 2.96, F, G, { arc: 1.65, bend: 1.15 }),
      seg(2.96, 3.3, G, [53.65, 2.85, 1.6], { ease: decel }),
      seg(3.3, 4.0, [53.65, 2.85, 1.6], [53.8, 2.6, P.BR], { ease: u => u * u })
    ],
    ev: [[0, 'caption', STAR.num + ' · ' + STAR.name], [1.5, 'caption', null], [2.02, 'kick', 1], [2.96, 'goal', 0], [7.18, 'siu', 0], [8.3, 'title', 0]],
    cams: [
      // dans son dos : le nom et le numéro, le mur, le but
      [0, S => { const a = S.A.star, u = smooth(c01(S.st / 1.6)); return { p: [a.x - d[0] * (3.4 - u * .9) + n[0] * .55, a.y - d[1] * (3.4 - u * .9) + n[1] * .55, 1.72 - u * .1], l: [wc[0], wc[1], 1.25], fov: 40 }; }],
      [1.62, S => ({ p: [F[0] - n[0] * 3.3 - d[0] * .6, F[1] - n[1] * 3.3 - d[1] * .6, .55], l: [F[0] + d[0] * 1.4, F[1] + d[1] * 1.4, .55], fov: 42 })],
      [2.2, S => ({ p: [59, 10.5, 3.8], l: [S.ball[0], S.ball[1], S.ball[2] * .8], fov: 42 })],
      // la course : caméra derrière lui, épaules et nom dans le dos
      [3.2, S => { const a = S.A.star; return { p: [a.x - Math.cos(run) * 4.6, a.y - Math.sin(run) * 4.6, 1.95], l: [a.x + Math.cos(run) * 4, a.y + Math.sin(run) * 4, 1.25], fov: 44 }; }],
      // le saut : la caméra s'arrête, il retombe face à elle ; puis lent travelling, contre-plongée
      [6.2, S => { const u = smooth(c01((S.st - 7.1) / 3.4)), ang = run + Math.PI + (u - .5) * .45, dist = 6.4 - u * 2.6; return { p: [L[0] + Math.cos(ang) * dist, L[1] + Math.sin(ang) * dist, 1.5 - u * .7], l: [L[0], L[1], 1.15 + u * .15], fov: 44 - u * 8 }; }]
    ]
  };
}

export class IntroScene {
  // teams : les deux équipes du match du menu (maillots déjà prêts dans le moteur 3D)
  constructor(R, teams, cb = {}) {
    this.R = R; this.teams = teams; this.cb = cb;
    this.cam = new THREE.PerspectiveCamera(40, R.cam.aspect, .1, 1500);
    this.real = 0; this.st = 0; this.k = -1; this.excite = .2;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    this.shots = [null, volleyShot(), freeKickShot()];
    this.titleLen = 4.2;
    this.anim0 = R.anim; R.anim = [];
    R.rings.forEach(r => { r.visible = false; }); R.aim.visible = false;
    this.ballQ = new THREE.Quaternion();
    this._name(); this._flashes();
    this.fill = new THREE.DirectionalLight('#fff1dc', R.q.std ? 1.5 : 1.1);
    R.scene.add(this.fill); R.scene.add(this.fill.target);
    this._enter(0);
  }
  dispose() {
    const R = this.R;
    R.anim = this.anim0 || [];
    R.ballM.visible = true; // passée pendant le plan titre, l'intro laissait le ballon caché pour tous les matchs
    for (const o of [this.nameM, this.flash]) { R.scene.remove(o); o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    for (const nk of R.netKick) { nk.amp = 0; nk.dirty = true; }
    R.scene.remove(this.fill); R.scene.remove(this.fill.target); this.fill.dispose?.();
  }
  // nom au-dessus du numéro, dans le dos de la star
  _name() {
    const [c, g] = canvas(512, 96);
    const kit = this.teams[0].kit, light = hexLight(kit.s);
    g.clearRect(0, 0, 512, 96);
    g.font = '900 64px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 7; g.strokeStyle = light ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.45)'; g.strokeText(STAR.name, 256, 52);
    g.fillStyle = light ? '#121212' : '#ffffff'; g.fillText(STAR.name, 256, 52);
    const geo = new THREE.PlaneGeometry(.36, .068); geo.rotateY(Math.PI);
    this.nameM = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: .3 }));
    this.nameM.matrixAutoUpdate = false; this.nameM.visible = false;
    this.nameOff = new THREE.Matrix4().makeTranslation(0, .175, -.004);
    this.R.scene.add(this.nameM);
  }
  // flashs des photographes et des téléphones dans les tribunes
  _flashes() {
    const n = 260, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const near = i % 3 !== 0, row = Math.random();
      const y = near ? -(P.HW + 7 + row * 14) : (P.HW + 7 + row * 14);
      const p = W((Math.random() - .5) * 104, y, 1.6 + row * 6.4);
      pos.set([p.x, p.y, p.z], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.flash = new THREE.Points(geo, new THREE.PointsMaterial({ size: .55, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    this.flash.frustumCulled = false;
    this.R.scene.add(this.flash);
  }
  _enter(k) {
    this.k = k; this.st = 0; this.camK = -1; this.evI = 0;
    const sh = this.shots[k];
    this.cb.onShot?.(k, sh?.label || 'title');
    if (!sh) return;
    this.A = {};
    for (const key in sh.actors) {
      const o = sh.actors[key];
      this.A[key] = { role: o.role || (o.star ? 'BU' : 'MC'), h: o.h || 182, x: 0, y: 0, z: 0, face: 0, spd: 0, act: '', actT: 0, actDur: 0, actDir: 0, ...o, faceS: null };
    }
    this.R.anim = [];
  }
  get done() { return this.k >= this.shots.length; }
  skipToEnd() { this.k = this.shots.length; this.cb.onEnd?.(); }
  _ts(sh) {
    const K = sh.ts; let v = K[0][1];
    for (let i = 1; i < K.length; i++) { if (this.st <= K[i][0]) { const a = K[i - 1], b = K[i]; return lerp(a[1], b[1], smooth(c01((this.st - a[0]) / (b[0] - a[0] || 1)))); } v = K[i][1]; }
    return v;
  }
  _place(sdt) {
    for (const key in this.A) {
      const a = this.A[key];
      const [x, y] = along(a.tr, this.st), [x2, y2] = along(a.tr, this.st + .05);
      const vx = (x2 - x) / .05, vy = (y2 - y) / .05, sp = Math.hypot(vx, vy);
      a.x = x; a.y = y; a.spd = sp;
      let want = a.faceFn ? a.faceFn(this.st, a) : null;
      if (want == null) want = sp > .5 ? Math.atan2(vy, vx) : a.look ? Math.atan2(a.look[1] - y, a.look[0] - x) : a.face;
      if (a.faceFn && want != null && this.st >= 6.3) a.face = want; // la vrille suit exactement le script
      else a.face += wrap(want - a.face) * (a.faceS === null ? 1 : Math.min(1, sdt * 9));
      a.faceS = 1;
      a.z = a.zFn ? a.zFn(this.st) : 0;
      a.act = ''; a.actT = 0; a.actDur = 0;
      for (const [t0, act, dur, dir] of a.acts || []) if (this.st >= t0 && this.st < t0 + dur) { a.act = act; a.actT = this.st - t0; a.actDur = dur; a.actDir = dir || 0; }
    }
  }
  _event(e) {
    const [, kind, v] = e, R = this.R;
    if (kind === 'kick') this.cb.onSound?.('kick', v);
    else if (kind === 'goal') {
      const b = this.ball, gi = R.goalNets.findIndex(g => g.s > 0);
      const nk = R.netKick[gi]; if (nk) { nk.amp = .6; nk.y = -b[1]; nk.z = b[2] - P.GH / 2; nk.dirty = true; }
      this.excite = 1; this.cb.onSound?.('goal');
    } else if (kind === 'siu') { this.excite = 1; this.cb.onSound?.('siu'); }
    else if (kind === 'caption') this.cb.onCaption?.(v);
    else if (kind === 'title') this.cb.onTitle?.();
  }
  render(dt) {
    const R = this.R;
    this.real += dt;
    let pose = false;
    if (this.k === 0) {
      // ouverture : le stade vide, la caméra plane au-dessus de la tribune et descend vers la pelouse
      this.st += dt;
      const u = smooth(c01(this.st / this.titleLen));
      const a = -2.2 + u * .9;
      this._cam(dt, [Math.cos(a) * (95 - u * 30), Math.sin(a) * (95 - u * 30), 42 - u * 26], [0, 0, 2 + u * 2], 44, this.camK !== 0);
      this.camK = 0;
      if (this.st >= this.titleLen) this._enter(1);
    }
    if (this.k > 0 && this.k < this.shots.length) {
      const sh = this.shots[this.k];
      const sdt = dt * this._ts(sh);
      this.st += sdt;
      this._place(sdt);
      this.ball = ballOn(sh.ball, this.st, this.A);
      while (this.evI < sh.ev.length && sh.ev[this.evI][0] <= this.st) this._event(sh.ev[this.evI++]);
      // caméra : on coupe quand le plan change, on suit en douceur à l'intérieur
      let ci = 0; for (let i = 0; i < sh.cams.length; i++) if (this.st >= sh.cams[i][0]) ci = i;
      const c = sh.cams[ci][1]({ st: this.st, A: this.A, ball: this.ball });
      this._cam(dt, c.p, c.l, c.fov, ci !== this.camK);
      this.camK = ci;
      pose = true;
      R._netUpdate(sdt);
      if (this.st >= sh.end) this._enter(this.k + 1);
      if (this.done) { this.cb.onEnd?.(); }
    }
    this._draw(pose ? dt : 0, pose);
  }
  _cam(dt, p, l, fov, cut) {
    const P3 = W(p[0], p[1], p[2]), L3 = W(l[0], l[1], l[2]);
    if (cut) { this.camPos.copy(P3); this.camLook.copy(L3); this.cam.fov = fov; }
    else { const k = 1 - Math.exp(-dt * 7); this.camPos.lerp(P3, k); this.camLook.lerp(L3, Math.min(1, k * 1.4)); this.cam.fov += (fov - this.cam.fov) * k; }
    this.cam.position.copy(this.camPos); this.cam.lookAt(this.camLook);
    this.cam.aspect = this.R.cam.aspect; this.cam.updateProjectionMatrix();
    this.fill.position.set(this.camPos.x, this.camPos.y + 3, this.camPos.z); this.fill.target.position.copy(this.camLook);
  }
  _draw(dt, withPlayers) {
    const R = this.R, P_ = R.parts, r = R.rig;
    // public, panneaux, drapeaux
    this.excite = Math.max(.15, this.excite - dt * .1);
    if (R.crowdU) { R.crowdU.uTime.value = R.t; R.crowdU.uAmp.value = .04 + this.excite * .38; }
    if (R.adTex) R.adTex.offset.x = (R.t * .02) % 1;
    for (const f of R.flags) f.rotation.y = Math.sin(R.t * 3 + f.position.x) * .3;
    const fc = this.flash.geometry.attributes.color;
    const rate = .002 + this.excite * .03;
    for (let i = 0; i < fc.count; i++) { const on = Math.random() < rate ? 1 : fc.array[i * 3] * .55; fc.array[i * 3] = fc.array[i * 3 + 1] = fc.array[i * 3 + 2] = on < .04 ? 0 : on; }
    fc.needsUpdate = true;
    const cnt = {}; for (const k in P_) cnt[k] = 0;
    const col = R._col || (R._col = new THREE.Color());
    const put = (key, obj, c) => { const im = P_[key]; const i = cnt[key]++; im.setMatrixAt(i, obj.matrixWorld); if (c) { col.set(c); im.setColorAt(i, col); } return i; };
    const nums = [P_.num0.geometry.attributes.aNum, P_.num1.geometry.attributes.aNum];
    const blobM = R._bm || (R._bm = new THREE.Matrix4());
    let bi = 0;
    this.nameM.visible = false;
    if (withPlayers) {
      Object.values(this.A).forEach((pl, i) => {
        R._pose(pl, i, dt);
        const kit = this.teams[pl.ti].kit, gk = pl.role === 'G';
        const shirt = gk ? kit.gk : kit.s, shortsC = gk ? kit.gk2 || '#222' : kit.sh, socks = gk ? kit.gk : kit.so || kit.s;
        const skin = SKINS[pl.skin] || SKINS[1];
        if (gk) put('torsoG', r.torso, shirt); else { put('torso' + pl.ti, r.torso); const ni = put('num' + pl.ti, r.num); nums[pl.ti].array[ni] = pl.num % 100; }
        put('shorts', r.shorts, shortsC);
        put('thigh', r.hipL, skin); put('thigh', r.hipR, skin);
        put('shin', r.knL, socks); put('shin', r.knR, socks);
        put('boot', r.anL, pl.ti ? '#f2f2f2' : '#151515'); put('boot', r.anR, pl.ti ? '#f2f2f2' : '#151515');
        put('uarm', r.shL, shirt); put('uarm', r.shR, shirt);
        put('farm', r.elL, gk ? shirt : skin); put('farm', r.elR, gk ? shirt : skin);
        put('head', r.head, skin); put('hair', r.head, HAIRS[pl.hair] || HAIRS[0]); put('neck', r.neck, skin);
        if (pl.star) { this.nameM.matrix.copy(r.num.matrixWorld).multiply(this.nameOff); this.nameM.matrixWorldNeedsUpdate = true; this.nameM.visible = true; }
        const sc = R.q.shadows ? .9 : 1.3;
        blobM.makeScale(sc, 1, sc); blobM.setPosition(pl.x, .015, -pl.y); R.blobs.setMatrixAt(bi++, blobM);
      });
      // ballon
      const b = this.ball;
      R.ballM.visible = true;
      R.ballM.position.copy(W(b[0], b[1], Math.max(P.BR * 1.15, b[2])));
      const pb = this.pb || b; const mv = Math.hypot(b[0] - pb[0], b[1] - pb[1]);
      if (mv > 1e-4) { const ax = new THREE.Vector3(-(b[1] - pb[1]), 0, -(b[0] - pb[0])).normalize(); this.ballQ.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, -mv / P.BR)); }
      this.pb = b.slice();
      R.ballM.quaternion.copy(this.ballQ);
      blobM.makeScale(.55, 1, .55); blobM.setPosition(b[0], .02, -b[1]); R.blobs.setMatrixAt(bi++, blobM);
    } else R.ballM.visible = false;
    for (const k in P_) { P_[k].count = cnt[k]; P_[k].instanceMatrix.needsUpdate = true; if (P_[k].instanceColor) P_[k].instanceColor.needsUpdate = true; }
    nums[0].needsUpdate = nums[1].needsUpdate = true;
    R.blobs.count = bi; R.blobs.instanceMatrix.needsUpdate = true;
    if (R.q.shadows) { const s = R.sun, c = this.camLook; s.target.position.copy(c); s.position.set(c.x + R.amb.sunPos[0] * .8, R.amb.sunPos[1] * .8, c.z + R.amb.sunPos[2] * .8); }
    R.renderer.render(R.scene, this.cam);
  }
}
function hexLight(h) {
  const v = parseInt(String(h).slice(1), 16);
  return (.299 * (v >> 16 & 255) + .587 * (v >> 8 & 255) + .114 * (v & 255)) / 255 > .55;
}
