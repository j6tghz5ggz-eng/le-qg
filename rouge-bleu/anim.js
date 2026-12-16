/* Rouge & Bleu — mini vidéos des mouvements : personnages en bâton animés en SVG.
   Chaque animation = accessoires fixes + une fonction pose(p) + une timeline de phases p.
   Les bras et les jambes sont calculés par cinématique inverse : les membres gardent leur longueur. */
(function () {
'use strict';
const G = 130, TH = 28, SH = 28, TO = 38, UA = 21, FA = 19, NK = 5, HR = 7.5, FT = 10, SY = 71;
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const D = d => [Math.sin(rad(d)), -Math.cos(rad(d))];
const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const len = v => Math.hypot(v[0], v[1]);
const lerp = (a, b, p) => a + (b - a) * p;
const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
const pol = (P, ang, r) => [P[0] + r * Math.cos(rad(ang)), P[1] + r * Math.sin(rad(ang))];
const tAng = (from, to) => deg(Math.atan2(to[0] - from[0], -(to[1] - from[1])));
const dv = (x, d) => (x == null ? d : x);
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
function circ(P1, r1, P2, r2, low) {
  const v = sub(P2, P1), d = len(v) || 0.001, a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const m = add(P1, v, a / d), n = [-v[1] / d, v[0] / d], s1 = add(m, n, h), s2 = add(m, n, -h);
  return (s1[1] < s2[1]) !== !!low ? s1 : s2;
}
function bisect(f, lo, hi) { const flo = f(lo) > 0; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((f(m) > 0) === flo) lo = m; else hi = m; } return (lo + hi) / 2; }
function ik(P, T, a, b, s) {
  const v = sub(T, P), d0 = len(v) || 0.001, d = cl(d0, Math.abs(a - b) + 0.01, a + b - 0.01);
  const th = Math.atan2(v[1], v[0]), al = Math.acos(cl((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  return [[P[0] + a * Math.cos(th + s * al), P[1] + a * Math.sin(th + s * al)], [P[0] + v[0] / d0 * d, P[1] + v[1] / d0 * d]];
}

/* pose -> points */
function solve(q) {
  const h = q.h, t = q.t || 0, pr = [Math.cos(rad(t)), Math.sin(rad(t))], S = add(h, D(t), dv(q.tl, TO));
  const sw = q.sw || 0, hw = q.hw || 0, S1 = add(S, pr, sw), S2 = add(S, pr, -sw), H1 = add(h, pr, hw), H2 = add(h, pr, -hw);
  const hdv = D(t + (q.hd || 0)), neck = add(S, hdv, NK), head = add(S, hdv, NK + HR);
  const A = q.A || add(S1, [3, 39.5]), B = q.B || (sw ? add(S2, [-3, 39.5]) : A);
  const F = q.F || [h[0] + 2, 127], Gf = q.G || (hw ? add(F, [-2 * hw, 0]) : F);
  const [e1, a1] = q.EA ? [q.EA, A] : ik(S1, A, UA, FA, dv(q.ea, 1));
  const [e2, a2] = q.EB ? [q.EB, B] : (q.EA && !q.B && !sw) ? [e1, a1] : ik(S2, B, UA, FA, dv(q.eb, dv(q.ea, 1)));
  const [k1, f1] = q.KA ? [q.KA, F] : ik(H1, F, TH, SH, dv(q.ka, -1));
  const [k2, f2] = q.KB ? [q.KB, Gf] : (q.KA && !q.G && !hw) ? [k1, f1] : ik(H2, Gf, TH, SH, dv(q.kb, dv(q.ka, -1)));
  return { h, S, S1, S2, H1, H2, neck, head, e1, a1, e2, a2, k1, f1, k2, f2, t1: pol(f1, dv(q.fa, 0), FT), t2: pol(f2, dv(q.fb, dv(q.fa, 0)), FT) };
}

/* interpolation de poses (images clés) */
function mix(a, b, p) {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, p);
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((x, i) => mix(x, b[i], p));
  return p < 0.5 ? a : b;
}
function mixPose(A, B, p) { const o = {}; for (const k in Object.assign({}, A, B)) o[k] = mix(A[k] === undefined ? B[k] : A[k], B[k] === undefined ? A[k] : B[k], p); return o; }
const KF = fr => p => { const n = fr.length - 1, x = cl(p, 0, n), i = Math.min(n - 1, Math.floor(x)); return n ? mixPose(fr[i], fr[i + 1], x - i) : fr[0]; };

/* timelines : [[p0], [p, ms, texte], ...] */
const T = {
  rep: (dn = 900, up = 800, pb = 0, pt = 400, lab = []) => { const s = [[0], [1, dn, lab[0] || '']]; if (pb) s.push([1, pb, lab[1] || `Pause ${pb / 1000} s`]); s.push([0, up, lab[2] || '']); if (pt) s.push([0, pt, lab[3] || '']); return s; },
  tempo: (dn, pb = 0, up = 700, words = ['Descente', 'Montée']) => T.rep(dn, up, pb, 500, [`${words[0]} ${dn / 1000} s`, `Pause ${pb / 1000} s`, words[1]]),
  hold: (lab = 'Tiens la position', amp = 0.12, ms = 1600) => [[0], [amp, ms, lab], [0, ms, lab]],
  alt: (ms = 900, pause = 450, labs = ['', '']) => [[0], [1, ms, labs[0]], [1, pause, labs[0]], [0, ms], [-1, ms, labs[1]], [-1, pause, labs[1]], [0, ms]]
};
function phase(tl, ms) {
  let tot = 0; for (let i = 1; i < tl.length; i++) tot += tl[i][1];
  let t = tot ? ms % tot : 0, p0 = tl[0][0];
  for (let i = 1; i < tl.length; i++) {
    const s = tl[i];
    if (t < s[1]) { const x = t / s[1], e = s[3] ? x : x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; return { p: lerp(p0, s[0], e), lab: s[2] || '' }; }
    t -= s[1]; p0 = s[0];
  }
  return { p: p0, lab: '' };
}
const total = tl => tl.slice(1).reduce((t, s) => t + s[1], 0);

/* accessoires */
const PR = {
  floor: () => `<line class="fl" x1="6" y1="${G + 1.5}" x2="234" y2="${G + 1.5}"/>`,
  mat: (x1 = 26, x2 = 214) => `<rect class="mt" x="${x1}" y="${G - 1}" width="${x2 - x1}" height="4" rx="2"/>`,
  wall: x => `<rect class="pp" x="${x}" y="6" width="7" height="${G - 6}"/>`,
  chair: (x, back = 1) => { const bx = back > 0 ? x : x + 30; return `<path class="pl" d="M${x + 3} 104V${G}M${x + 27} 104V${G}M${bx + 1.5} 100V60"/><rect class="pp" x="${x}" y="99" width="30" height="5" rx="1.5"/>`; },
  table: (x1, x2, y = 82) => `<path class="pl" d="M${x1 + 6} ${y + 4}V${G}M${x2 - 6} ${y + 4}V${G}"/><rect class="pp" x="${x1}" y="${y}" width="${x2 - x1}" height="5" rx="1.5"/>`,
  couch: (x1, x2, h = 30) => `<rect class="pp" x="${x1}" y="${G - h}" width="${x2 - x1}" height="${h}" rx="5"/>`,
  step: (x, w = 34, h = 11) => `<rect class="pp" x="${x}" y="${G - h}" width="${w}" height="${h}" rx="2"/>`,
  door: x => `<rect class="pp" x="${x}" y="4" width="6" height="${G - 4}"/><circle class="pd" cx="${x - 2}" cy="66" r="3"/>`,
  block: (x, y, w, h) => `<rect class="pp" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`,
  cap: s => `<text class="cp" x="234" y="14" text-anchor="end">${s}</text>`,
  rug: () => `<rect class="mt" x="40" y="18" width="160" height="112" rx="10" opacity=".6"/>`
};
const base = (...xs) => PR.floor() + PR.mat() + xs.join('');

/* ---------- familles de mouvements ---------- */
const hang = S => add(S, [3, 39.5]);
function stand(x, o = {}) { const h = [x, SY], S = add(h, D(0), TO); return Object.assign({ h, t: 0, A: hang(S), F: [x + 3, 127], G: [x - 3, 127] }, o); }

/* squat (p<0 = saut) */
function squat(o = {}) {
  const x0 = 120;
  return p => {
    if (p < 0) { const r = -p, up = 26 * r, h = [x0, SY - up], S = add(h, D(0), TO); return { h, t: 0, A: L2(hang(S), add(S, [12, -37]), r), F: [x0 + 3, 127 - up], G: [x0 - 3, 127 - up], fa: 55 * r }; }
    const dx = o.chair ? 27 : 24, dy = o.chair ? 27 : 32, h = [x0 - dx * p, SY + dy * p], t = 40 * p, S = add(h, D(t), TO);
    return { h, t, hd: -12 * p, A: L2(hang(S), add(S, [39, 5]), p), F: [x0 + 3, 127], G: [x0 - 3, 127] };
  };
}

/* pompes vues de profil (tête à droite) */
function push(o = {}) {
  const hY = G - (o.inc || 0) - 1, knees = !!o.knees, Lb = knees ? 66 : 94, lean = o.lean || 0;
  const P = [0, knees ? G - 3 : G - (o.dec || 0) - 4], syB = hY - 13;
  P[0] = 152 - Math.sqrt(Lb * Lb - (P[1] - syB) ** 2);
  const Sof = sy => [P[0] + Math.sqrt(Math.max(0, Lb * Lb - (P[1] - sy) ** 2)), sy];
  const H = [150 - lean, hY];
  const syT = o.plank ? syB - 26 : bisect(sy => len(sub(Sof(sy), H)) - 39.5, hY - 40, syB);
  return p => {
    let sy, Hh = H;
    if (p < 0) { const r = -p; sy = syT - 12 * r; Hh = [H[0] + 2 * r, hY - 13 * r]; } else sy = lerp(syT, syB, p);
    const S = Sof(sy), u = sub(S, P), h = add(P, u, (Lb - TO) / Lb);
    const q = { h, t: tAng(h, S), hd: 8, A: Hh, ea: 1 };
    if (knees) Object.assign(q, { KA: P, KB: P, F: add(P, [-26, -9]), fa: 185 });
    else Object.assign(q, { F: P, fa: 72 });
    return q;
  };
}
/* pompes vues de face (largeur des mains, archer, un bras) */
function front(o = {}) {
  const cx = 120, w = dv(o.w, 14), hY = G - 1, sw = 12, n = [cx + w, hY], f = [cx - w, hY];
  const yOf = dx => hY - Math.sqrt(Math.max(0, 39.5 * 39.5 - dx * dx));
  return p => {
    let C;
    if (o.archer) { const s = o.archer * p; C = [cx + s, yOf(w - sw + Math.abs(s))]; }
    else C = [cx, lerp(yOf(Math.abs(w - sw)) - (o.one ? 2 : 0), hY - 15, p)];
    const q = { h: [C[0], C[1] + 1], t: 0, tl: 1, sw, noLegs: 1, both: 1, A: o.one ? [cx + 3, hY] : n, B: f, ea: -1, eb: 1 };
    if (o.one) { q.EB = add(C, [-24, 6]); q.B = add(C, [-8, 9]); }
    return q;
  };
}
/* pompes piquées / V inversé */
function pike(o = {}) {
  const H = [150, G - (o.inc || 0) - 1], F = [o.inc ? 72 : 84, G - (o.dec || 0) - 4], a0 = dv(o.a0, -62), a1 = dv(o.a1, -55);
  return p => {
    const hip = pol(F, lerp(a0, a1, p), 55.5), arm = lerp(39.5, 24, p), S = circ(hip, TO, H, arm);
    return { h: hip, t: tAng(hip, S), hd: lerp(8, 38, p), A: H, F, fa: o.dec ? 10 : 72, ea: 1 };
  };
}
/* poirier face au mur (échelle réduite) */
function hstand(o = {}) {
  const H = [150, G - 1];
  return p => {
    const S = [150 + 2, lerp(H[1] - 39.5, H[1] - 39.5 + (o.full ? 21 : 10), p)], t = 190, h = add(S, D(t), -TO);
    const F = add(h, D(t), -55);
    return { h, t, hd: 0, A: H, F, fa: -80, ea: 1 };
  };
}
/* tirage sous table (tête à droite, sous le plateau) */
function row(o = {}) {
  const Hn = [131, 88], knees = !!o.knees, P = knees ? [60, 127] : [36, G - (o.dec || 0) - 4];
  if (knees) return KF([
    { h: [88, 121], t: 88, hd: -4, A: Hn, F: P, ka: 1, ea: -1, fa: -60 },
    { h: [90, 108], t: 74, hd: -4, A: Hn, F: P, ka: 1, ea: -1, fa: -60 }]);
  const Lb = 94, Sof = sy => [P[0] + Math.sqrt(Math.max(0, Lb * Lb - (P[1] - sy) ** 2)), sy];
  const syB = o.dec ? 114 : 121, syT = Hn[1] + 13;
  return p => { const S = Sof(lerp(syB, syT, p)), h = add(P, sub(S, P), (Lb - TO) / Lb); return { h, t: tAng(h, S), hd: -6, A: Hn, F: P, fa: o.dec ? -40 : -70, ea: -1 }; };
}
/* tirage serviette à la porte (porte à droite) */
function doorRow(o = {}) {
  const K = [170, 66], P = [o.far ? 140 : 150, 127], Lb = 94;
  return p => {
    const ang = lerp(o.far ? -26 : -19, o.far ? -12 : -8, p), S = add(P, D(ang), Lb), h = add(P, D(ang), Lb - TO);
    const Hd = add(S, sub(K, S), lerp(39, 15, p) / len(sub(K, S)));
    const q = { h, t: ang, hd: 6, A: Hd, ea: 1, F: P, G: add(P, [-4, 0]), tw: ['a1', K], fa: 0 };
    if (o.one) { q.B = add(h, [4, -4]); q.EB = add(S, [-14, 14]); }
    return q;
  };
}
/* dips sur chaise (chaise derrière, à gauche) */
function dips(o = {}) {
  const Hn = [95, 100], bent = !!o.bent, ef = !!o.ef;
  const Fp = bent ? [150, 127] : ef ? [158, 97] : [156, 127];
  return KF([
    { h: [105, 100], t: 3, hd: 6, A: Hn, F: Fp, ea: 1, fa: bent ? 0 : -55 },
    { h: [101, 119], t: 8, hd: 6, A: Hn, F: Fp, ea: 1, fa: bent ? 0 : -55 }]);
}
/* gainage sur les avant-bras (planche) */
function plank(o = {}) {
  const E = [o.long ? 158 : 142, 127], S = o.long ? [146, 108] : [142, 106], knees = !!o.knees, Lb = knees ? 66 : 94;
  const P = [S[0] - Math.sqrt(Lb * Lb - (127 - S[1]) ** 2), 127];
  return p => {
    const Sp = [S[0], S[1] - 3 * p], u = sub(Sp, P), h = add(P, u, (Lb - TO) / Lb);
    const q = { h, t: tAng(h, Sp), hd: 6, EA: E, A: add(E, [18, 0]), EB: E, B: add(E, [18, 0]) };
    if (knees) Object.assign(q, { KA: P, KB: P, F: add(P, [-26, -9]), fa: 185 });
    else Object.assign(q, { F: [P[0], 127], fa: 72 });
    if (o.leg && p !== 0) { const lift = Math.abs(p); if (p > 0) { q.F = add(add(h, sub(h, Sp), 56 / TO), [0, -14 * lift]); q.fa = 30; } else { q.G = add(add(h, sub(h, Sp), 56 / TO), [0, -14 * lift]); q.fb = 30; } }
    return q;
  };
}
/* planche latérale (vue de face) */
function side(o = {}) {
  const E = [148, 127], S0 = [148, 106], knees = !!o.knees, Lb = knees ? 66 : 94;
  const P = [S0[0] - Math.sqrt(Lb * Lb - (127 - S0[1]) ** 2), 127];
  return p => {
    const dip = o.dip ? cl(p, -1, 1) : 0, S = [S0[0], S0[1] - (o.dip ? 0 : 2 * p)];
    let h = add(P, sub(S, P), (Lb - TO) / Lb); h = add(h, [0, 9 * dip]);
    const q = { h, t: tAng(h, S), hd: -4, EA: E, A: [E[0] + 4, 126], B: o.armUp ? add(S, [-2, -39]) : add(h, [6, -3]), EB: o.armUp ? null : add(S, [-10, 16]) };
    if (knees) Object.assign(q, { KA: P, KB: P, F: add(P, [-25, -6]), fa: 190 });
    else Object.assign(q, { F: P, fa: 0 });
    if (o.leg) { const L = Math.max(0, p); const dir = sub(h, S), u = [dir[0] / len(dir), dir[1] / len(dir)]; q.F = pol(h, deg(Math.atan2(u[1], u[0])) + 28 * L, 55.5); q.KA = null; q.fa = 0; }
    if (o.cop) { q.F = [64, 96]; q.KA = o.cop === 'knee' ? [70, 98] : null; q.G = [86, 127]; q.fb = 0; }
    return q;
  };
}

/* ---------- catalogue ---------- */
const A = {};
const def = (k, props, P, tl, o = {}) => { A[k] = Object.assign({ props, P, tl }, o); };
const FRONT = PR.cap('vue de face'), TOP = PR.cap('vu de dessus');

/* poussée */
def('wallpush', base(PR.wall(178)), p => {
  const P = [118, 127], ang = lerp(26, 34, p), S = add(P, D(ang), 94), h = add(P, D(ang), 56);
  return { h, t: ang, hd: 6, A: [177, 40], F: P, fa: 0, ea: 1 };
}, T.rep());
def('push', base(), push(), T.rep());
def('push_inc', base(PR.chair(140, -1)), push({ inc: 28 }), T.rep());
def('push_knees', base(), push({ knees: 1 }), T.rep());
def('push_neg', base(), push(), [[0], [1, 4000, 'Descente 4 s'], [1, 400, 'Genoux au sol'], [0, 900, 'Remonte comme tu peux'], [0, 400]]);
def('push_tempo', base(), push(), T.tempo(3000, 1000, 500, ['Descente', 'Montée explosive']));
def('push_dec', PR.floor() + PR.mat(100, 214) + PR.chair(24), push({ dec: 28 }), T.rep());
def('push_dec_pause', PR.floor() + PR.mat(100, 214) + PR.chair(24), push({ dec: 28 }), T.rep(1100, 800, 2000));
def('push_expl', base(), push(), [[0], [1, 800], [-1, 380, 'Pousse fort !'], [0, 350, 'Réception souple'], [0, 500]]);
def('pseudo', base(), push({ lean: 24 }), T.rep(1200, 900));
def('front_wide', base(FRONT), front({ w: 28 }), T.rep(1100, 800));
def('front_wide_pause', base(FRONT), front({ w: 28 }), T.rep(1100, 800, 2000));
def('front_wide_14', base(FRONT), front({ w: 28 }), [[0], [1, 1100], [0.6, 500, '¼ de remontée'], [1, 500], [0, 900], [0, 400]]);
def('front_diamond', base(FRONT), front({ w: 4 }), T.rep());
def('front_diamond_tempo', base(FRONT), front({ w: 4 }), T.tempo(3000, 0, 500, ['Descente', 'Montée explosive']));
def('archer_ass', base(FRONT), front({ w: 24, archer: 14 }), T.alt(1100, 300));
def('archer', base(FRONT), front({ w: 30, archer: 18 }), T.alt(1100, 300));
def('archer_slow', base(FRONT), front({ w: 30, archer: 18 }), [[0], [1, 3000, 'Descente 3 s'], [0, 900], [-1, 3000, 'Descente 3 s'], [0, 900]]);
def('onearm_neg', base(FRONT), front({ w: 4, one: 1 }), [[0], [1, 3500, 'Descente 3–4 s sur un bras'], [1, 300], [0, 900, 'Remonte sur deux bras'], [0, 400]]);
def('dips_bent', base(PR.chair(66)), dips({ bent: 1 }), T.rep());
def('dips', base(PR.chair(66)), dips(), T.rep());
def('dips_pause', base(PR.chair(66)), dips(), T.rep(900, 800, 1000));
def('dips_ef', base(PR.chair(66), PR.chair(150, -1)), dips({ ef: 1 }), T.rep());
def('dips_ef_tempo', base(PR.chair(66), PR.chair(150, -1)), dips({ ef: 1 }), T.tempo(4000));
def('pike_hold', base(), pike(), T.hold('Fesses hautes, pousse le sol', 0.15));
def('pike', base(), pike(), T.rep());
def('pike_tempo', base(), pike(), T.tempo(3000));
def('pike_inc', base(PR.chair(140, -1)), pike({ inc: 28, a0: -50, a1: -44 }), T.rep());
def('pike_dec', PR.floor() + PR.mat(100, 214) + PR.chair(62), pike({ dec: 28, a0: -38, a1: -30 }), T.rep());
def('hstand', base(PR.wall(178)), hstand(), T.hold('Bras tendus, gainé', 0.2), { sc: 0.8 });
def('hspu_part', base(PR.wall(178)), hstand(), T.rep(1000, 900), { sc: 0.8 });
def('hspu', base(PR.wall(178)), hstand({ full: 1 }), T.rep(1500, 1100), { sc: 0.8 });
def('wall_tri', base(PR.wall(176)), p => {
  const P = [116, 127], ang = lerp(12, 19.5, p), S = add(P, D(ang), 94), h = add(P, D(ang), 56);
  return { h, t: ang, hd: 4, A: [174, 20], F: P, ea: -1 };
}, T.rep(1000, 900));
function sphinx(o = {}) {
  const H = [161, 127], knees = !!o.knees, Lb = knees ? 66 : 94, S0 = [142, 106];
  const P = [S0[0] - Math.sqrt(Lb * Lb - (127 - S0[1]) ** 2), 127];
  const Sof = sy => [P[0] + Math.sqrt(Math.max(0, Lb * Lb - (P[1] - sy) ** 2)), sy];
  const syT = bisect(sy => len(sub(Sof(sy), H)) - 39.5, 70, 106);
  return p => {
    const S = Sof(lerp(106, syT, p)), h = add(P, sub(S, P), (Lb - TO) / Lb), q = { h, t: tAng(h, S), hd: 8, A: H, ea: 1 };
    if (knees) Object.assign(q, { KA: P, KB: P, F: add(P, [-26, -9]), fa: 185 }); else Object.assign(q, { F: P, fa: 72 });
    return q;
  };
}
const SPH = [[0], [0, 400], [1, 900, 'Pousse jusqu’aux mains'], [1, 300], [0, 1000, 'Retour sur les avant-bras']];
def('sphinx_knees', base(), sphinx({ knees: 1 }), SPH);
def('sphinx', base(), sphinx(), SPH);


/* ---------- tirage, dos ---------- */
const TAB = PR.table(124, 228);
def('row_knees', base(TAB), row({ knees: 1 }), T.rep(900, 900, 0, 400, ['Tire la poitrine vers la table']));
def('row', base(TAB), row(), T.rep(900, 900, 0, 400, ['Tire la poitrine vers la table']));
def('row_pause', base(TAB), row(), [[0], [1, 900, 'Tire'], [1, 2000, 'Pause 2 s'], [0, 3000, 'Descente 3 s'], [0, 400]]);
def('row_dec', PR.floor() + PR.mat(60, 214) + TAB + PR.chair(18), row({ dec: 28 }), T.rep(900, 900, 0, 400, ['Corps horizontal']));
def('door', base(PR.door(172)), doorRow(), T.rep(900, 1000, 0, 400, ['Coudes vers les hanches']));
def('door_far', base(PR.door(172)), doorRow({ far: 1 }), T.rep(900, 1000, 0, 400, ['Pieds plus loin = plus dur']));
def('door_pause', base(PR.door(172)), doorRow(), [[0], [1, 900], [1, 2000, 'Pause 2 s'], [0, 1000], [0, 400]]);
def('door_one', base(PR.door(172)), doorRow({ one: 1 }), T.rep(900, 1000, 0, 400, ['Une main']));
function widow(o = {}) {
  const h = [100, 123], E = [137, 127];
  return p => { const t = lerp(91, 70, p), q = { h, t, hd: lerp(0, -8, p), EA: E, A: [139, 107], EB: E, B: [139, 107] };
    if (o.straight) Object.assign(q, { F: [44, 125], fa: -80 }); else Object.assign(q, { F: [70, 127], ka: 1, fa: 180 });
    return q; };
}
def('widow', base(), widow(), T.rep(800, 900, 0, 400, ['Pousse avec les coudes']));
def('widow_pause', base(), widow(), [[0], [1, 800, 'Pousse avec les coudes'], [1, 3000, 'Pause 3 s'], [0, 900], [0, 400]]);
def('widow_straight', base(), widow({ straight: 1 }), [[0], [1, 800, 'Jambes tendues'], [1, 2000, 'Pause 2 s'], [0, 900], [0, 400]]);
function prone(o = {}) {
  const h = [94, 124];
  return p => {
    const r = o.alt ? 1 : p, t = lerp(90, o.small ? 86 : 79, r), S = add(h, D(t), TO), q = { h, t, hd: lerp(0, -6, r), F: pol(h, lerp(181, o.legs ? 168 : 181, r), 55.5), fa: 180 };
    if (o.small) { const y = 125 - 7 * p; q.EA = [S[0] - 13, y]; q.A = [S[0] + 5, y - 2]; q.EB = q.EA; q.B = q.A; }
    else if (o.swim) { const a = pol(S, -10, 39.5), b = pol(S, 178, 39.5); q.A = L2(a, b, p); q.A[1] = Math.min(q.A[1], S[1] - 3); }
    else if (o.pull) { q.A = L2(pol(S, -14, 39.5), add(S, [4, -16]), p); q.ea = -1; }
    else q.A = pol(S, lerp(-2, -12, r), 39.5);
    return q;
  };
}
def('scap', base(), prone({ small: 1 }), T.rep(700, 700, 2000, 400, ['Serre les omoplates', 'Tiens 2 s']));
def('superman', base(), prone({ legs: 1 }), T.rep(700, 800, 2000, 500, ['Décolle bras et jambes', 'Tiens 2 s']));
def('superman_pause', base(), prone({ legs: 1 }), T.rep(700, 800, 5000, 500, ['Décolle bras et jambes', 'Tiens 5 s']));
def('swim', base(), prone({ legs: 1, swim: 1, alt: 1 }), [[0], [1, 1300, 'Les bras passent derrière'], [0, 1300, 'Et reviennent devant']]);
def('lat_prone', base(), prone({ pull: 1, alt: 1 }), T.rep(800, 900, 3000, 400, ['Tire la serviette vers la nuque', 'Serre 3 s']));
def('lat_prone5', base(), prone({ pull: 1, alt: 1 }), T.rep(800, 900, 5000, 400, ['Tire vers la nuque', 'Serre 5 s']));
def('lat_prone_sup', base(), prone({ pull: 1, alt: 1, legs: 1 }), T.rep(800, 900, 5000, 400, ['Bras + jambes décollés', 'Serre 5 s']));
def('lat_seat', base(FRONT, `<path class="pl" d="M102 104V${G}M138 104V${G}"/><rect class="pp" x="99" y="99" width="42" height="6" rx="2"/>`), p => {
  const h = [120, 99], S1 = [132, 61], S2 = [108, 61];
  return { h, t: 0, sw: 12, hw: 6, both: 1, KA: [128, 103], F: [128, 127], KB: [112, 103], G: [112, 127], fa: 0, fb: 180,
    A: L2(add(S1, [9, -38]), add(S1, [13, -6]), p), B: L2(add(S2, [-9, -38]), add(S2, [-13, -6]), p), ea: 1, eb: -1, tw: ['a2', 'a1'] };
}, T.rep(900, 1000, 1000, 400, ['Écarte et tire vers la poitrine', 'Serre']));

/* ---------- bras ---------- */
def('curl', base(), p => {
  const q = stand(116), S = [116, 33], E = [119, 54], A = pol(E, lerp(86, -62, p), 19);
  return Object.assign(q, { EA: E, A, B: add(A, [3, -3]), eb: 1 });
}, T.rep(3000, 3000, 0, 300, ['Monte en 3 s, l’autre main résiste', '', 'Descends en 3 s en résistant']));
function tcurl(slow) {
  return p => {
    const h = [86, 95], S = add(h, D(4), TO), E = add(S, [5, 20]), A = pol(E, lerp(70, -48, p), 19), F = [A[0] + 6, A[1] + 26];
    return { h, t: 4, hd: 4, EA: E, A, B: [106, 94], F, fa: 0, G: [118, 127], tw: ['a1', 'f1'] };
  };
}
def('tcurl', base(PR.chair(60)), tcurl(), T.rep(3000, 3000, 0, 300, ['Tire 3 s, la jambe résiste', '', 'Descends 3 s']));
def('tcurl5', base(PR.chair(60)), tcurl(), T.rep(2000, 5000, 0, 300, ['Tire', '', 'Descente 5 s, la jambe pousse']));
def('wring', base(FRONT), p => {
  const q = { h: [120, SY], t: 0, sw: 12, hw: 6, both: 1, F: [126, 127], G: [114, 127], A: [128, 58], B: [112, 58], ea: -1, eb: 1 };
  const k = p, y = 58, w = x => y + 3.2 * Math.sin((x - 112) / 16 * Math.PI * 2 + k * Math.PI);
  let d1 = '', d2 = ''; for (let x = 110; x <= 130; x += 2) { d1 += (x === 110 ? 'M' : 'L') + x + ' ' + w(x).toFixed(1); d2 += (x === 110 ? 'M' : 'L') + x + ' ' + (2 * y - w(x)).toFixed(1); }
  q.X = `<path class="tw" d="${d1}"/><path class="tw" d="${d2}" opacity=".6"/>`;
  return q;
}, [[0], [1, 900, 'Tords dans un sens', 1], [1, 250], [-1, 1800, 'Puis dans l’autre', 1], [-1, 250], [0, 900, '', 1]]);
function quad(o = {}) {
  return KF([
    { h: [98, 99], t: 72, hd: 10, A: [146, 128], ea: 1, KA: [100, 127], KB: [100, 127], F: [72, 127], fa: 180 },
    { h: [107, 99], t: 78, hd: 10, A: [146, 128], ea: 1, KA: [102, 127], KB: [102, 127], F: [74, 127], fa: 180 }]);
}
def('quad_rock', base(), quad(), T.rep(1100, 1100, 300, 300, ['Bascule doucement vers l’avant', 'Étire', 'Recule']));
def('hand_plank', base(), push(), T.hold('Bras tendus, sur le bout des doigts', 0.04));
def('hand_plank_knees', base(), push({ knees: 1 }), T.hold('Genoux au sol, bout des doigts', 0.04));
def('scap_push', base(), push(), [[0], [0.08, 800, 'Bras tendus : rapproche les omoplates'], [0.08, 200], [-0.05, 800, 'Puis écarte-les'], [0, 400]]);

/* ---------- jambes ---------- */
def('squat', base(), squat(), T.rep(1000, 900, 0, 400));
def('squat_chair', base(PR.chair(66)), squat({ chair: 1 }), T.rep(1100, 900, 300, 400, ['Touche juste la chaise', 'Touche']));
def('squat_tempo', base(), squat(), T.tempo(3000, 1000, 700, ['Descente', 'Montée dynamique']));
def('squat_14', base(), squat(), [[0], [1, 1100], [0.72, 500, '¼ de remontée'], [1, 500], [0, 900], [0, 400]]);
def('squat_pause', base(), squat(), T.rep(1100, 900, 3000, 400));
def('squat_slow', base(), squat(), T.rep(2000, 1500, 1000, 400, ['Lentement, amplitude complète']));
def('squat_jump', base(), squat(), [[0], [1, 700], [-1, 330, 'Saute haut !'], [0, 300], [1, 450, 'Réception souple'], [0, 600], [0, 300]]);
def('squat_jump_slow', base(), squat(), [[0], [1, 700], [-1, 330, 'Saute'], [0, 300], [1, 3000, 'Descente lente 3 s'], [0, 600], [0, 200]]);
function split(o = {}) {
  const Fp = [o.bul ? 146 : 148, 127], Gp = o.bul ? [62, 95] : [92, 124];
  return KF([
    { h: o.bul ? [114, 79] : [120, 79], t: o.bul ? 6 : 2, A: [128, 82], ea: 1, F: Fp, G: Gp, fa: 0, fb: o.bul ? 175 : 28, hd: 0 },
    { h: o.bul ? [106, 103] : [116, 103], t: o.bul ? 14 : 6, A: [124, 106], ea: 1, F: Fp, G: Gp, fa: 0, fb: o.bul ? 175 : 28, hd: 0 }]);
}
def('lunge_rev', base(), KF([
  { h: [122, SY], t: 0, A: [126, 112], ea: 1, F: [126, 127], G: [119, 127], fa: 0, fb: 0 },
  { h: [110, 101], t: 6, A: [118, 140], ea: 1, F: [130, 127], G: [74, 124], fa: 0, fb: 28 }]), T.rep(1100, 1000, 300, 400, ['Recule un pied, genou vers le sol', '', 'Pousse sur le talon avant']));
def('lunge_rev_wall', base(PR.wall(180)), p => Object.assign(A.lunge_rev.P(p), { A: [178, 62], ea: 1 }), T.rep(1100, 1000, 300, 400, ['Une main au mur, recule', '', 'Pousse sur le talon avant']));
def('split', base(), split(), T.rep(2000, 1000, 0, 400, ['Descente 2 s']));
def('split_tempo', base(), split(), T.tempo(4000, 0, 900));
def('bulgarian', base(PR.chair(40)), split({ bul: 1 }), T.rep(1200, 1000, 0, 400));
def('bulgarian_tempo', base(PR.chair(40)), split({ bul: 1 }), T.tempo(3000, 0, 600, ['Descente', 'Montée explosive']));
def('bulgarian_14', base(PR.chair(40)), split({ bul: 1 }), [[0], [1, 1200], [0.7, 500, '¼ de remontée'], [1, 500], [0, 1000], [0, 400]]);
def('bulgarian_pause', base(PR.chair(40)), split({ bul: 1 }), T.rep(1200, 1000, 3000, 400));
function pistol(o = {}) {
  return p => {
    const h = o.chair ? [lerp(118, 96, p), lerp(71, 96, p)] : [lerp(118, 102, p), lerp(71, 110, p)], t = lerp(0, o.chair ? 30 : 42, p), S = add(h, D(t), TO);
    const q = { h, t, hd: -10 * p, F: [121, 127], fa: 0, G: pol(h, lerp(72, 4, p), 55.5), fb: -60 * p, A: L2(hang(S), add(S, [39, 4]), p) };
    if (o.door) { q.A = [174, lerp(58, 82, p)]; q.B = q.A; }
    return q;
  };
}
def('pistol_chair', base(PR.chair(64)), pistol({ chair: 1 }), T.rep(2000, 1200, 300, 400, ['Descente lente sur une jambe', 'Touche']));
def('pistol_door', base(PR.door(178)), pistol({ door: 1 }), T.rep(1600, 1200, 0, 400, ['Tiens la porte, aide-toi peu']));
def('pistol', base(), pistol(), T.rep(1500, 1200, 0, 400));
def('pistol_tempo', base(), pistol(), T.tempo(3000, 0, 1100));
const shrimpKF = KF([
  { h: [119, 72], t: 4, hd: 0, A: [150, 64], ea: 1, F: [121, 127], fa: 0, KB: [114, 99], G: [104, 74], fb: 180, B: [104, 74] },
  { h: [104, 104], t: 40, hd: -10, A: [164, 70], ea: 1, F: [121, 127], fa: 0, KB: [104, 126], G: [86, 106], fb: 180, B: [86, 106] }]);
def('shrimp_wall', base(PR.wall(180)), p => Object.assign(shrimpKF(p), { A: [178, lerp(60, 80, p)] }), T.rep(1600, 1200, 0, 400, ['Genou arrière vers le sol']));
def('shrimp', base(), shrimpKF, T.rep(1600, 1200, 0, 400, ['Genou arrière vers le sol']));
function kneelLean(o = {}) {
  const K = [o.nordic ? 98 : 120, 127];
  return p => {
    const g = o.nordic ? lerp(0, 72, p) : lerp(0, -(o.full ? 34 : 18), p), h = add(K, D(g), TH), S = add(K, D(g), TH + TO);
    const q = { h, t: g, hd: o.nordic ? 10 : -6, KA: K, KB: K, F: add(K, [-27, -3]), fa: 180 };
    if (o.nordic) q.A = L2(add(S, [8, 18]), [K[0] + 76, 127], cl((p - 0.55) / 0.45, 0, 1));
    else q.A = add(S, [37, 10]);
    return q;
  };
}
def('revnordic', base(), kneelLean(), T.rep(1500, 1200, 0, 400, ['Penche-toi en arrière, corps droit']));
def('revnordic_full', base(), kneelLean({ full: 1 }), T.rep(2000, 1500, 0, 400, ['Le plus loin possible, hanches tendues']));
const NORD = PR.block(40, 108, 46, 14);
def('nordic_neg', base(NORD), kneelLean({ nordic: 1 }), [[0], [1, 5000, 'Descends le plus lentement possible'], [1, 400, 'Rattrape-toi'], [0, 900, 'Repousse avec les mains'], [0, 500]]);
def('nordic', base(NORD), kneelLean({ nordic: 1 }), [[0], [0.85, 4000, 'Descente contrôlée'], [0, 3000, 'Remonte avec les ischios'], [0, 500]]);
function sissy(o = {}) {
  return KF([
    { h: [118, 69], t: -2, hd: 0, F: [121, 124], fa: 42, A: o.door ? [174, 52] : [146, 64], ea: 1 },
    { h: [128, 87], t: -38, hd: 10, KA: [146, 108], KB: [146, 108], F: [121, 124], fa: 42, A: o.door ? [174, 66] : [140, 68], ea: 1 }]);
}
def('sissy_door', base(PR.door(178)), sissy({ door: 1 }), T.rep(1800, 1300, 0, 400, ['Genoux vers l’avant, corps droit']));
def('sissy', base(), sissy(), T.rep(1800, 1300, 0, 400, ['Genoux vers l’avant, corps droit']));
function wallsit(o = {}) {
  return p => {
    const h = [80, o.high ? 86 : 99], q = { h, t: 0, hd: 0, A: [104, o.high ? 86 : 96], ea: 1, F: [110, o.heels ? 121 : 127], fa: o.heels ? 45 : 0, dy: -1.5 * p };
    if (o.one) { q.F = [135.5, h[1] - 4]; q.fa = -80; q.G = [110, 127]; q.fb = 0; }
    return q;
  };
}
const WALLL = PR.wall(66);
def('wallsit', base(WALLL), wallsit(), T.hold('Cuisses parallèles, respire'));
def('wallsit_heels', base(WALLL), wallsit({ heels: 1 }), T.hold('Sur la pointe des pieds'));
def('wallsit_one', base(WALLL), wallsit({ one: 1 }), T.hold('Une jambe tendue devant'));
def('wallsit_high', base(WALLL), wallsit({ high: 1 }), T.hold('Genoux à 45°, sans douleur'));
function bridge(o = {}) {
  const S = [160, 124];
  return p => {
    const b = lerp(0, o.top || 30, p), h = [S[0] - TO * Math.cos(rad(b)), S[1] - TO * Math.sin(rad(b))], t = tAng(h, S);
    const q = { h, t, hd: -6, A: add(S, [-38, 3]), ea: 1, F: o.chair ? [74, 96] : [o.far ? 84 : o.frog ? 108 : 98, 127], fa: o.chair ? -80 : 180, ka: 1 };
    if (o.one) { const a = 196 + b; q.G = pol(h, a, 55.5); q.fb = a - 80; q.kb = 1; }
    if (o.chair && o.one) { q.G = pol(h, -110, 55.5); q.fb = -110; }
    return q;
  };
}
def('bridge', base(), bridge(), T.rep(800, 900, 1000, 300, ['Pousse sur les talons', 'Serre les fessiers']));
def('bridge_far', base(), bridge({ far: 1 }), T.rep(800, 900, 1000, 300, ['Pieds loin, talons enfoncés', 'Serre']));
def('bridge_frog', base(), bridge({ frog: 1 }), T.rep(700, 700, 600, 200, ['Plantes de pieds collées, genoux ouverts', 'Serre fort']));
def('bridge_pause', base(), bridge(), T.rep(800, 900, 2000, 300, ['Monte', 'Pause 2 s']));
def('bridge_one', base(), bridge({ one: 1 }), T.rep(800, 900, 1000, 300, ['Une jambe en l’air, bassin droit']));
def('bridge_one_pause', base(), bridge({ one: 1 }), T.rep(800, 900, 2000, 300, ['Une jambe', 'Pause 2 s']));
def('bridge_chair', base(PR.chair(52)), bridge({ chair: 1, one: 1, top: 36 }), T.rep(800, 900, 800, 300, ['Talon sur la chaise']));
function thrust(o = {}) {
  const S = [158, 94];
  return p => {
    const h = L2([124, 116], [120, 95], p), q = { h, t: tAng(h, S), hd: lerp(0, -14, p), tl: len(sub(S, h)), A: [150, 98], ea: 1, F: [94, 127], fa: 180, ka: 1 };
    if (o.one) { q.G = pol(h, lerp(200, 182, p), 55.5); q.fb = lerp(200, 182, p); }
    return q;
  };
}
const COUCH = PR.couch(152, 228, 34);
def('thrust', base(COUCH), thrust(), T.rep(900, 900, 1000, 300, ['Monte les hanches', 'Serre']));
def('thrust_one', base(COUCH), thrust({ one: 1 }), T.rep(900, 900, 1000, 300, ['Une jambe en l’air', 'Serre']));
def('thrust_one_pause', base(COUCH), thrust({ one: 1 }), T.rep(900, 2000, 3000, 300, ['Une jambe', 'Pause 3 s', 'Descente lente']));
function curlTowel(o = {}) {
  const S = [160, 124];
  return p => {
    const b = lerp(16, 30, p), h = [S[0] - TO * Math.cos(rad(b)), S[1] - TO * Math.sin(rad(b))], F = [lerp(74, 104, p), 127];
    const q = { h, t: tAng(h, S), hd: -6, A: add(S, [-38, 3]), ea: 1, F, fa: -75, ka: 1, tw: [[F[0] - 6, 130], [F[0] + 8, 130]] };
    if (o.one) { q.G = pol(h, -105, 55.5); q.fb = -105; }
    return q;
  };
}
def('legcurl', base(), curlTowel(), T.rep(1000, 1200, 0, 300, ['Bassin levé, ramène les talons', '', 'Repousse lentement']));
def('legcurl_one', base(), curlTowel({ one: 1 }), T.rep(1000, 1200, 0, 300, ['Une jambe, bassin levé', '', 'Repousse lentement']));
function sideLie(o = {}) {
  const h = [98, 121];
  return p => {
    const t = 90, S = add(h, D(t), TO), a = lerp(181, o.add ? 196 : 222, p), q = { h, t, hd: -16, EA: [S[0] - 2, 108], A: [S[0] + 14, 104], EB: [S[0] + 4, 127], B: [S[0] + 18, 127], F: pol(h, a, 55.5), fa: a + 90, G: [42.5, 125], fb: 270 };
    if (o.add) { q.KB = [86, 99]; q.G = [100, 125]; q.fb = 0; }
    return q;
  };
}
def('abduct', base(FRONT), sideLie(), T.rep(900, 2000, 0, 300, ['Monte à 45°', '', 'Descends en 2 s']));
def('abduct_pause', base(FRONT), sideLie(), T.rep(900, 1500, 2000, 300, ['Monte à 45°', 'Pause 2 s']));
def('adduct', base(FRONT), sideLie({ add: 1 }), T.rep(800, 1200, 1000, 300, ['Monte la jambe du dessous', 'Tiens 1 s']));
def('side_abd', base(FRONT), side({ knees: 1, leg: 1 }), T.rep(800, 1000, 300, 300, ['Bassin haut, monte la jambe']));
function cop(foot) {
  const S = [148, 106], E = [148, 127], P = foot ? [58, 97] : [70, 98];
  return p => {
    const Sp = [S[0], S[1] - 2 * p], u = sub(Sp, P), L = len(u), h = add(P, u, (foot ? 56 : 28) / L);
    const q = { h, t: tAng(h, Sp), tl: len(sub(Sp, h)), hd: -4, EA: E, A: [152, 126], B: add(h, [6, -3]), EB: add(Sp, [-10, 16]), F: P, fa: 180, G: [86, 127], fb: 0 };
    if (!foot) { q.KA = P; q.F = add(P, [-24, 2]); }
    return q;
  };
}
def('cop_short', base(FRONT, PR.chair(44)), cop(0), T.hold('Genou sur la chaise, bassin haut'));
def('cop_long', base(FRONT, PR.chair(30)), cop(1), T.hold('Pied sur la chaise, bassin haut'));
function calf(o = {}) {
  return p => {
    const step = !!o.step, a = step ? lerp(-28, 48, p) : lerp(0, 55, p), toe = step ? [131, 116] : [131, 127];
    const ank = add(toe, [Math.cos(rad(a)), Math.sin(rad(a))], -FT), lift = 127 - ank[1], x = ank[0] - 2;
    const q = { h: [x, SY - lift], t: 0, F: ank, fa: a, G: o.one ? [x - 16, 108 - lift] : [ank[0] - 3, ank[1]], fb: o.one ? 150 : a, kb: -1, A: [176, 62 - lift * 0.6], ea: 1 };
    return q;
  };
}
const WR = PR.wall(180);
def('calf', base(WR), calf(), T.rep(700, 2000, 1000, 200, ['Monte le plus haut possible', 'Tiens 1 s', 'Descends en 2 s']));
def('calf_step', base(WR, PR.step(118, 38)), calf({ step: 1 }), T.rep(900, 1500, 1000, 1000, ['Monte au max', 'Tiens', 'Descends en étirement', 'Étire']));
def('calf_one', base(WR), calf({ one: 1 }), T.rep(800, 1500, 600, 300, ['Sur une jambe']));
def('calf_one_step', base(WR, PR.step(118, 38)), calf({ step: 1, one: 1 }), T.rep(900, 1200, 1000, 1000, ['Une jambe', 'Tiens', '', 'Étire 1 s']));
def('calf_one_pause', base(WR), calf({ one: 1 }), T.rep(800, 1200, 2000, 2000, ['Une jambe', 'Pause 2 s en haut', '', '2 s en bas']));
def('calf_one_tempo', base(WR), calf({ one: 1 }), T.tempo(4000, 600, 800, ['Montée', 'Descente']).map((s, i) => (i === 1 ? [1, 800, 'Montée'] : i === 3 ? [0, 4000, 'Descente 4 s'] : s)));
def('tib', base(WALLL), p => {
  const P = [106, 127], ang = -15, h = add(P, D(ang), 56);
  return { h, t: ang, hd: 0, F: P, fa: lerp(0, -38, p), A: add(h, [5, 4]), ea: 1 };
}, T.rep(600, 800, 300, 300, ['Lève les pointes vers les tibias']));
def('tib_one', base(WALLL), p => {
  const P = [106, 127], ang = -15, h = add(P, D(ang), 56);
  return { h, t: ang, hd: 0, F: P, fa: lerp(0, -38, p), G: add(h, [10, 40]), fb: 0, A: add(h, [5, 4]), ea: 1 };
}, T.rep(600, 800, 300, 300, ['Une jambe']));
def('pogo', base(), p => {
  const up = 12 * p, x = 118, q = stand(x, { F: [x + 3, 127 - up], G: [x - 3, 127 - up], fa: 50 * p + 10, dy: 0 });
  q.h = [x, SY - up]; q.A = add([x, SY - up - TO], [6, 38]); return q;
}, [[0], [1, 200, 'Rebondis sur les pointes'], [0, 200, 'Rebondis sur les pointes']]);
def('pogo_one', base(), p => {
  const up = 10 * p, x = 118, q = stand(x, { F: [x + 3, 127 - up], G: [x - 14, 106 - up], fa: 50 * p + 10, fb: 150 });
  q.h = [x, SY - up]; q.A = add([x, SY - up - TO], [6, 38]); return q;
}, [[0], [1, 220, 'Sur une jambe'], [0, 220, 'Sur une jambe']]);

/* ---------- gainage, abdos ---------- */
def('plank_knees', base(), plank({ knees: 1 }), T.hold('Genoux au sol, bassin aligné', 0.6));
def('plank', base(), plank(), T.hold('Corps droit, serre tout', 0.6));
def('plank_rkc', base(), plank(), [[0], [0.5, 140, 'Contracte TOUT au max'], [-0.3, 140, 'Contracte TOUT au max'], [0.4, 140, 'Contracte TOUT au max'], [0, 140, 'Contracte TOUT au max']]);
def('plank_long', base(), plank({ long: 1 }), T.hold('Coudes loin devant', 0.6));
def('plank_leg', base(), plank({ leg: 1 }), [[0], [1, 700, 'Une jambe levée'], [1, 1600, 'Une jambe levée'], [0, 600], [-1, 700, 'Change de jambe'], [-1, 1600, 'Change de jambe'], [0, 600]]);
def('side_knees', base(FRONT), side({ knees: 1 }), T.hold('Bassin haut, corps aligné'));
def('side', base(FRONT), side(), T.hold('Bassin haut, corps aligné'));
def('side_dips', base(FRONT), side({ dip: 1 }), [[0], [1, 900, 'Descends le bassin'], [-0.6, 1100, 'Remonte plus haut'], [0, 400]]);
def('side_leg', base(FRONT), side({ leg: 1 }), T.hold('Jambe du dessus levée', 1));
function supine(o = {}) {
  const h = [108, 123];
  return p => {
    const t = 90, S = add(h, D(t), TO), q = { h, t, hd: 0 };
    if (o.dead) {
      const r = Math.abs(p), arm = (s) => pol(s, lerp(-90, -10, r), 39.5);
      const kneeUp = pol(h, -90, TH), legOut = a => [pol(h, a, TH), pol(pol(h, a, TH), lerp(180, a, r), SH)];
      const a = lerp(-90, -172, r), [kx, fx] = legOut(a);
      const rest = [kneeUp, pol(kneeUp, 180, SH)];
      Object.assign(q, { A: p > 0 ? arm(S) : pol(S, -90, 39.5), B: p < 0 ? arm(S) : pol(S, -90, 39.5), KA: p < 0 ? kx : rest[0], F: p < 0 ? fx : rest[1], KB: p > 0 ? kx : rest[0], G: p > 0 ? fx : rest[1], fa: 180, fb: 180 });
    }
    return q;
  };
}
def('deadbug', base(), supine({ dead: 1 }), T.alt(1200, 400, ['Bras et jambe opposés', 'De l’autre côté']));
function hollow(o = {}) {
  const h = [112, 122];
  return p => {
    const t = 80, S = add(h, D(t), TO), q = { h, t, hd: 6, ar: -3, A: pol(S, -10, 39.5), ea: 1 };
    if (o.tuck) { const K = pol(h, -62, TH); Object.assign(q, { KA: K, KB: K, F: add(K, [-SH, 2]), fa: 200, A: pol(S, 184, 39.5), EA: pol(S, 184, UA) }); }
    else Object.assign(q, { F: pol(h, 190, 55.5), fa: 190 });
    if (o.rock) { q.rot = 9 * p; q.rc = [h[0] + 6, 126]; }
    else q.dy = 0;
    return q;
  };
}
def('hollow_tuck', base(), hollow({ tuck: 1 }), T.hold('Bas du dos plaqué au sol', 0));
def('hollow', base(), hollow(), T.hold('Forme de banane, bas du dos collé', 0));
def('hollow_rock', base(), hollow({ rock: 1 }), [[0], [1, 450, 'Balance-toi sans perdre la forme'], [-1, 900, 'Balance-toi sans perdre la forme'], [0, 450]]);
def('vup', base(), p => {
  const h = [112, 124], t = lerp(84, 34, p), S = add(h, D(t), TO), la = lerp(186, 236, p), F = pol(h, la, 55.5);
  return { h, t, hd: 0, F, fa: la, A: p < 0.5 ? pol(S, lerp(-8, -60, p * 2), 39.5) : L2(pol(S, -60, 39.5), add(S, sub(F, S), 39.5 / len(sub(F, S))), (p - 0.5) * 2), ea: 1 };
}, T.rep(800, 1100, 200, 300, ['Monte bras et jambes ensemble', 'Touche les pieds', 'Redescends contrôlé']));
def('crunch', base(), p => {
  const h = [106, 123], t = lerp(90, 64, p), S = add(h, D(t), TO), head = add(S, D(t), NK + HR);
  return { h, t, hd: lerp(0, -8, p), F: [78, 127], fa: 180, ka: 1, A: add(head, [-4, 6]), ea: -1 };
}, T.rep(800, 900, 400, 300, ['Enroule le haut du dos en soufflant']));
def('revcrunch', base(), p => {
  const S = [148, 123], h = L2([110, 123], [113, 108], p), t = tAng(h, S), ta = lerp(-90, -50, p), K = pol(h, ta, TH);
  return { h, t, tl: len(sub(S, h)), hd: 0, EA: add(S, [-19, 2]), A: add(S, [-38, 3]), KA: K, KB: K, F: pol(K, lerp(180, 205, p), SH), fa: 180 };
}, T.rep(900, 1500, 200, 300, ['Décolle les fesses, genoux vers la poitrine', '', 'Descente lente']));
function legRaise(o = {}) {
  return p => {
    const S = [150, 123], r = Math.max(0, p - 1), h = [110 + 3 * r, 123 - 13 * r], a = lerp(184, 268, Math.min(1, p)) + 2 * r;
    return { h, t: tAng(h, S), tl: len(sub(S, h)), hd: 0, EA: [131, 126], A: [112, 126.5], F: pol(h, a, 55.5), fa: a - 90 };
  };
}
def('legraise', base(), legRaise(), T.rep(1000, 1300, 0, 300, ['Jambes tendues jusqu’à la verticale', '', 'Sans toucher le sol']));
def('legraise_slow', base(), legRaise(), T.rep(1000, 4000, 0, 300, ['Monte', '', 'Descente 4 s, dos collé']));
def('legraise_hip', base(), legRaise(), [[0], [1, 1000, 'Monte les jambes'], [2, 600, 'Décolle le bassin'], [1, 700], [0, 1300], [0, 300]]);
def('dragon', base(PR.couch(186, 236, 26)), p => {
  const S = [164, 124], g = lerp(14, 78, p), u = [-Math.sin(rad(g)), -Math.cos(rad(g))], h = add(S, u, TO), F = add(S, u, 94);
  const t = tAng(h, S);
  return { h, t, hd: 90 - t, A: [190, 112], ea: -1, F, fa: deg(Math.atan2(u[1], u[0])) };
}, [[0], [1, 4000, 'Descends en 4 s, corps droit'], [1, 300], [0, 1200, 'Remonte (genoux pliés si besoin)'], [0, 500]]);
def('birddog', base(), p => {
  const h = [98, 99], t = 73, S = add(h, D(t), TO), r = Math.abs(p);
  const kneel = [[100, 127], [72, 127]], out = b => { const K = pol(h, lerp(90, 178, b), TH); return [K, pol(K, 180, SH)]; };
  const [k1, f1] = p < 0 ? out(r) : kneel, [k2, f2] = p > 0 ? out(r) : kneel, arm = b => pol(S, lerp(90, -4, b), 39.5);
  return { h, t, hd: 6, A: p > 0 ? arm(r) : [S[0] + 2, 128], B: p < 0 ? arm(r) : [S[0] + 2, 128], KA: k1, F: f1, KB: k2, G: f2, fa: 180, fb: 180 };
}, T.alt(1000, 2000, ['Bras et jambe opposés, 2 s', 'De l’autre côté']));
def('revhyper', base(PR.couch(118, 230, 30)), p => {
  const h = [122, 96], t = 90, S = add(h, D(t), TO), a = lerp(146, 180, p);
  return { h, t, hd: 20, A: [S[0] + 26, 100], ea: 1, F: pol(h, a, 55.5), fa: a + 90 };
}, T.rep(900, 1100, 300, 300, ['Monte les jambes jusqu’à l’horizontale, pas plus']));
def('neck', base(), KF([
  Object.assign(stand(118), { A: [128, 20], ea: -1 }),
  Object.assign(stand(118), { A: [108, 20], ea: 1 })]), [[0], [0, 2200, 'Front contre la main, sans bouger'], [1, 500], [1, 2200, 'Puis l’arrière de la tête'], [0, 500]]);

/* ---------- épaules ---------- */
def('lat_iso', base(FRONT, PR.wall(150)), p => ({ h: [118, SY], t: 0, sw: 12, hw: 6, both: 1, F: [124, 127], G: [112, 127], A: [147, lerp(66, 64, p)], ea: -1, eb: 1, B: [104, 72] }), T.hold('Pousse le mur sur le côté', 1));
def('lat_raise', base(FRONT), p => {
  const S1 = [132, 33], A = pol(S1, lerp(84, 2, p), 39.5);
  return { h: [120, SY], t: 0, sw: 12, hw: 6, both: 1, F: [126, 127], G: [114, 127], A, ea: -1, B: add(A, [-3, -2]), eb: 1 };
}, T.rep(3000, 3000, 0, 300, ['Monte en 3 s, l’autre main résiste', '', 'Descends en 3 s']));
function sidePush() {
  const h = [96, 122];
  return p => {
    const t = lerp(92, 66, p), S = add(h, D(t), TO);
    return { h, t, hd: -6, B: [122, 127], eb: 1, A: add(L2(S, h, 0.45), [0, -4]), ea: 1, F: [40.5, 124], fa: 270 };
  };
}
def('sidepush', base(FRONT), sidePush(), T.rep(900, 900, 0, 300, ['Pousse avec la main du dessus']));
def('sidepush_slow', base(FRONT), sidePush(), T.rep(3000, 3000, 0, 300, ['Montée 3 s', '', 'Descente 3 s']));
function ytw(o = {}) {
  const S1 = [132, 33], S2 = [108, 33], down = [pol(S1, 84, 39.5), pol(S2, 96, 39.5)];
  const Y = [pol(S1, -62, 39.5), pol(S2, -118, 39.5)], Tt = [pol(S1, 0, 39.5), pol(S2, 180, 39.5)], W = [add(S1, [20, -3]), add(S2, [-20, -3])];
  const fr = o.angel ? [down, Tt, [pol(S1, -80, 39.5), pol(S2, -100, 39.5)], Tt] : [down, Y, Tt, W];
  return p => {
    const i = Math.min(fr.length - 2, Math.floor(p)), f = p - i, a = fr[i], b = fr[i + 1];
    return { h: [120, SY], t: 0, sw: 12, hw: 5, both: 1, F: [125, 127], G: [115, 127], fa: 90, fb: 90, A: L2(a[0], b[0], f), B: L2(a[1], b[1], f), ea: 1, eb: -1, rot: 90, rc: [120, 76], dy: 4, dx: 4 };
  };
}
const TOPV = TOP + `<rect class="mt" x="36" y="44" width="186" height="72" rx="10"/>`;
def('ytw', TOPV, ytw(), [[0], [1, 700, 'Y'], [1, 500, 'Y'], [2, 600, 'T'], [2, 500, 'T'], [3, 600, 'W'], [3, 500, 'W'], [0, 800]]);
def('ytw2', TOPV, ytw(), [[0], [1, 700, 'Y'], [1, 2000, 'Y · tiens 2 s'], [2, 600, 'T'], [2, 2000, 'T · tiens 2 s'], [3, 600, 'W'], [3, 2000, 'W · tiens 2 s'], [0, 800]]);
def('ytw5', TOPV, ytw(), [[0], [1, 700, 'Y'], [1, 5000, 'Y · tiens 5 s'], [2, 600, 'T'], [2, 5000, 'T · tiens 5 s'], [3, 600, 'W'], [3, 5000, 'W · tiens 5 s'], [0, 800]]);
def('angels', TOPV, ytw({ angel: 1 }), [[0], [1, 1100, 'Les bras glissent en arc'], [2, 1100, 'jusqu’au-dessus de la tête'], [1, 1100], [0, 1100]]);

/* ---------- échauffement, retour au calme ---------- */
def('jacks', base(FRONT), p => {
  const S1 = [132, 33 + 2 * p], S2 = [108, 33 + 2 * p];
  return { h: [120, SY + 2 * p], t: 0, sw: 12, hw: 5, both: 1, F: [125 + 14 * p, 127], G: [115 - 14 * p, 127], A: pol(S1, lerp(82, -62, p), 39.5), B: pol(S2, lerp(98, -118, p), 39.5), ea: -1, eb: 1, fa: 0, fb: 180 };
}, [[0], [1, 380, 'Rythme tranquille puis modéré'], [0, 380, 'Rythme tranquille puis modéré']]);
def('march', base(), p => {
  const h = [118, SY], S = [118, 33], r = Math.abs(p), knee = b => [h[0] + lerp(8, 30, b), lerp(126, 104, b)];
  return { h, t: 2, hd: 0, F: p > 0 ? knee(r) : [121, 127], G: p < 0 ? knee(r) : [115, 127], A: pol(S, 90 - 38 * p, 39.5), B: pol(S, 90 + 38 * p, 39.5), ea: 1, fa: 0 };
}, [[0], [1, 300, 'Genoux hauts, bras actifs'], [0, 300, 'Genoux hauts, bras actifs'], [-1, 300, 'Genoux hauts, bras actifs'], [0, 300, 'Genoux hauts, bras actifs']]);
def('circles', base(), p => { const q = stand(118); const S = [118, 33]; q.A = pol(S, 90 - 360 * p, 39.5); q.B = pol(S, 270 - 360 * p, 39.5); q.ea = -1; return q; }, [[0], [1, 1600, 'Grands cercles de bras', 1]]);
def('catcow', base(), KF([
  { h: [98, 97], t: 73, hd: 30, ar: -7, A: [140, 128], ea: 1, KA: [100, 127], KB: [100, 127], F: [72, 127], fa: 180 },
  { h: [98, 101], t: 73, hd: -28, ar: 6, A: [140, 128], ea: 1, KA: [100, 127], KB: [100, 127], F: [72, 127], fa: 180 }]), [[0], [0, 600, 'Dos rond'], [1, 1400, 'Dos creusé'], [1, 600, 'Dos creusé'], [0, 1400, 'Dos rond']]);
def('lunge_twist', base(), p => {
  const h = [108, 103], t = 32, S = add(h, D(t), TO);
  return { h, t, hd: 0, F: [146, 127], fa: 0, G: [70, 124], fb: 28, A: [150, 127], ea: 1, B: pol(S, lerp(80, -86, p), 39.5), eb: 1 };
}, [[0], [1, 1100, 'Ouvre le bras vers le plafond'], [1, 600], [0, 1000]]);
def('legswing', base(PR.wall(180)), p => { const q = stand(118, { A: [178, 60] }); const a = 90 - 42 * p; q.F = pol(q.h, a, 55.5); q.fa = a - 90; q.G = [116, 127]; return q; }, [[0], [1, 550, 'Avant-arrière, jambe souple'], [-1, 1100, 'Avant-arrière, jambe souple'], [0, 550]]);
def('child', base(), p => {
  const h = [88, 106 + p], t = 102 - 2 * p;
  return { h, t, hd: 10, KA: [110, 127], F: [83, 127], fa: 180, A: [168, 126], ea: -1 };
}, [[0], [1, 3000, 'Respire, laisse le dos s’étirer'], [0, 3000, 'Respire, laisse le dos s’étirer']]);
def('stretch_pec', base(PR.wall(152)), p => Object.assign(stand(116, { t: 6 + 4 * p }), { EA: [150, 34], A: [150, 14] }), T.hold('Avance doucement le buste', 1, 2000));
def('stretch_tri', base(FRONT), p => ({ h: [120, SY], t: 0, sw: 12, hw: 5, both: 1, F: [125, 127], G: [115, 127], fa: 0, fb: 180, EA: [135, 12.5 + p], A: [121, 26 + p], B: [133, 14 + p], eb: 1 }), T.hold('Coude vers le plafond', 0, 2000));
def('stretch_fore', base(), p => { const q = stand(118), A = [157.5, 34 + 2 * p]; return Object.assign(q, { A, B: add(A, [-1, -5]) }); }, T.hold('Tire les doigts vers toi', 1, 2000));
def('stretch_quad', base(PR.wall(180)), p => Object.assign(stand(118, { B: [178, 52] }), { KA: [121, 99], F: [110, 74], fa: 180, A: [110, 74], ea: 1 }), T.hold('Talon vers les fesses, genoux serrés', 0, 2000));
def('stretch_ham', base(), p => {
  const h = [90, 122], t = lerp(30, 62, p), S = add(h, D(t), TO);
  return { h, t, hd: 10, F: [146, 124], fa: -80, A: L2(add(S, [20, 30]), [140, 118], p), ea: 1 };
}, [[0], [1, 2500, 'Penche-toi dos droit vers le pied'], [1, 2000, 'Tiens'], [0, 1500]]);
def('stretch_fig4', base(), p => {
  const h = [110, 123], S = add(h, D(90), TO), K2 = [112, 96 - 3 * p];
  return { h, t: 90, hd: 0, KB: K2, G: [90, 98 - 3 * p], fb: 180, KA: [96, 108], F: [116, 97 - 3 * p], fa: 0, A: K2, ea: 1 };
}, T.hold('Cheville sur le genou, tire la cuisse', 1, 2000));
def('stretch_calf', base(PR.wall(180)), p => ({ h: [112, 82], t: 38, hd: 4, A: [178, 50], ea: 1, F: [140, 127], fa: 0, G: [70, 127], fb: 0, dx: 2 * p }), T.hold('Jambe arrière tendue, talon au sol', 1, 2000));
def('breath', base(), p => ({ h: [100, 123], t: 90, hd: 0, ar: -3 * p, F: [44.5, 125], fa: -80, EA: [125, 126], A: [108, 126.5] }), [[0], [1, 4000, 'Inspire 4 s par le ventre'], [0, 6000, 'Expire 6 s']]);


def('extrot', base(FRONT, PR.door(157)), p => ({ h: [120, SY], t: 0, sw: 12, hw: 5, both: 1, F: [125, 127], G: [115, 127], fa: 0, fb: 180, EA: [133, 54], A: [151 + p, 55], ea: -1, eb: 1 }), [[0], [1, 300, 'Coude collé, pousse vers l’extérieur'], [1, 2400, 'Coude collé, pousse vers l’extérieur'], [0, 300], [0, 1000, 'Relâche']]);


/* ---------- rendu ---------- */
const f1 = n => Math.round(n * 10) / 10, pt = p => f1(p[0]) + ' ' + f1(p[1]);
function rotP(P, c, a) { const s = Math.sin(rad(a)), co = Math.cos(rad(a)), x = P[0] - c[0], y = P[1] - c[1]; return [c[0] + x * co - y * s, c[1] + x * s + y * co]; }
function shapes(q) {
  const s = solve(q), c = add(L2(s.h, s.S, 0.5), [Math.cos(rad(q.t || 0)), Math.sin(rad(q.t || 0))], q.ar || 0);
  s.c = c;
  if (q.rot) { const ctr = q.rc || q.h; for (const k in s) s[k] = rotP(s[k], ctr, q.rot); }
  if (q.dy || q.dx) for (const k in s) s[k] = [s[k][0] + (q.dx || 0), s[k][1] + (q.dy || 0)];
  const leg = (H, K, F, Tt) => q.noLegs ? '' : `M${pt(H)}L${pt(K)}L${pt(F)}L${pt(Tt)}`;
  const arm = (Sx, E, Ah) => `M${pt(Sx)}L${pt(E)}L${pt(Ah)}`;
  let tr = `M${pt(s.h)}Q${pt(s.c)} ${pt(s.S)}L${pt(s.neck)}`;
  if (q.sw) tr += `M${pt(s.S2)}L${pt(s.S1)}`;
  if (q.hw && !q.noLegs) tr += `M${pt(s.H2)}L${pt(s.H1)}`;
  const ref = r => (typeof r === 'string' ? s[r] : r);
  const tw = q.tw ? `M${q.tw.map(r => pt(ref(r))).join('L')}` : '';
  return { l2: leg(s.H2, s.k2, s.f2, s.t2), a2: arm(s.S2, s.e2, s.a2), tr, l1: leg(s.H1, s.k1, s.f1, s.t1), a1: arm(s.S1, s.e1, s.a1), head: s.head, tw, X: q.X || '' };
}
const scaleT = a => (a.sc ? `translate(120 ${G}) scale(${a.sc}) translate(-120 ${-G})` : '');
function svgFor(a, sh, lab, both) {
  return `<svg viewBox="0 0 240 150" class="fig${both ? ' both' : ''}" role="img" aria-label="Animation du mouvement" focusable="false"><g transform="${scaleT(a)}">${a.props}<path class="b b2 l2" d="${sh.l2}"/><path class="b b2 a2" d="${sh.a2}"/><path class="b tr" d="${sh.tr}"/><circle class="hd" r="${HR}" cx="${f1(sh.head[0])}" cy="${f1(sh.head[1])}"/><path class="b l1" d="${sh.l1}"/><path class="b a1" d="${sh.a1}"/><path class="tw" d="${sh.tw}"/><g class="xx">${sh.X}</g></g><text class="lab" x="8" y="146">${lab}</text><g class="pz"><circle cx="226" cy="138" r="9"/><path d="M223 133v10M229 133v10"/></g></svg>`;
}
function frameAt(key, ms) { const a = A[key]; if (!a) return ''; const ph = phase(a.tl, ms), q = a.P(ph.p); return svgFor(a, shapes(q), ph.lab, q.both); }

const LIVE = new Set();
let raf = 0, last = 0;
const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { for (const e of es) { e.target.__vis = e.isIntersecting; } kick(); }) : null;
function draw(i, now) {
  const ph = phase(i.a.tl, (i.paused ? i.pt : now) - i.t0), q = i.a.P(ph.p), sh = shapes(q), E = i.el;
  E.l2.setAttribute('d', sh.l2); E.a2.setAttribute('d', sh.a2); E.tr.setAttribute('d', sh.tr); E.l1.setAttribute('d', sh.l1); E.a1.setAttribute('d', sh.a1);
  E.hd.setAttribute('cx', f1(sh.head[0])); E.hd.setAttribute('cy', f1(sh.head[1])); E.tw.setAttribute('d', sh.tw);
  if (E.xx.__x !== sh.X) { E.xx.innerHTML = sh.X; E.xx.__x = sh.X; }
  if (E.lab.__t !== ph.lab) { E.lab.textContent = ph.lab; E.lab.__t = ph.lab; }
}
function loop(now) {
  raf = 0;
  if (now - last >= 30) {
    last = now;
    for (const i of LIVE) {
      if (!i.svg.isConnected) { LIVE.delete(i); if (io) io.unobserve(i.svg); continue; }
      if (i.svg.__vis !== false && !i.paused && !document.hidden) draw(i, now);
    }
  }
  if (LIVE.size) raf = requestAnimationFrame(loop);
}
function kick() { if (!raf && LIVE.size) raf = requestAnimationFrame(loop); }
/* horloge par mouvement : un nouvel affichage (l'écran se redessine) reprend là où en était l'animation, pause comprise */
const CLK = {};
function mount(box, key) {
  const a = A[key]; if (!a || !box) return false;
  const c = CLK[key] || (CLK[key] = { t0: performance.now(), pt: 0, paused: false });
  const q0 = a.P(a.tl[0][0]);
  box.innerHTML = svgFor(a, shapes(q0), '', q0.both);
  const svg = box.firstElementChild, g = s => svg.querySelector(s);
  svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', 'Animation du mouvement : touche pour mettre en pause');
  const i = { a, svg, c, get t0() { return c.t0; }, get paused() { return c.paused; }, get pt() { return c.pt; }, el: { l2: g('.l2'), a2: g('.a2'), tr: g('.tr'), l1: g('.l1'), a1: g('.a1'), hd: g('.hd'), tw: g('.tw'), xx: g('.xx'), lab: g('.lab') } };
  const toggle = e => { e.stopPropagation(); e.preventDefault(); const now = performance.now(); if (c.paused) { c.t0 += now - c.pt; c.paused = false; } else { c.paused = true; c.pt = now; } svg.classList.toggle('paused', c.paused); draw(i, now); kick(); };
  svg.addEventListener('click', toggle);
  svg.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') toggle(e); });
  svg.classList.toggle('paused', c.paused);
  LIVE.add(i); if (io) io.observe(svg);
  draw(i, performance.now()); kick();
  return true;
}
function scan(root) {
  (root || document).querySelectorAll('[data-anim]').forEach(el => { if (el.__k === el.dataset.anim && el.firstElementChild) return; el.__k = el.dataset.anim; if (!mount(el, el.dataset.anim)) el.hidden = true; });
}
document.addEventListener('visibilitychange', kick);


/* ---------- correspondance exercices -> animation ---------- */
const LV = {
  pompes: ['wallpush', 'push_inc', 'push_knees', 'push_neg', 'push', 'push_tempo', 'push_dec', 'push_dec_pause', 'archer_ass', 'archer', 'pseudo', 'onearm_neg'],
  pecs2: ['front_wide', 'front_wide', 'front_wide_pause', 'front_wide_14', 'push_dec', 'push_expl', 'archer_slow'],
  dips: ['dips_bent', 'dips', 'dips_pause', 'dips_ef', 'dips_ef_tempo'],
  triceps: ['wall_tri', 'push_knees', 'push_knees', 'front_diamond', 'sphinx_knees', 'sphinx', 'front_diamond_tempo', 'push_dec'],
  pike: ['pike_hold', 'pike_inc', 'pike', 'pike_tempo', 'pike_dec', 'hstand', 'hspu_part', 'hspu'],
  delt_lat: ['lat_iso', 'lat_raise', 'sidepush', 'sidepush_slow'],
  ytw: ['ytw', 'ytw2', 'angels', 'ytw5'],
  row_table: ['row_knees', 'row', 'row_pause', 'row_dec', 'row'],
  row_porte: ['door', 'door_far', 'door_pause', 'door_one'],
  dos_sol: ['scap', 'widow', 'widow_pause', 'swim', 'widow_straight'],
  lats: ['lat_seat', 'lat_prone', 'lat_prone5', 'lat_prone_sup'],
  biceps: ['curl', 'tcurl', 'tcurl5', 'row', 'row_pause'],
  avbras: ['wring', 'wring', 'wring', 'wring'],
  doigts: ['hand_plank_knees', 'hand_plank', 'push_knees', 'push'],
  poignets: ['quad_rock', 'push_knees', 'push', 'quad_rock'],
  squat: ['squat_chair', 'squat', 'squat_tempo', 'squat_14', 'squat_pause', 'squat_jump', 'squat_jump_slow'],
  fente: ['lunge_rev_wall', 'lunge_rev', 'split', 'split_tempo', 'bulgarian', 'bulgarian_tempo', 'bulgarian_14', 'bulgarian_pause'],
  pistol: ['pistol_chair', 'shrimp_wall', 'shrimp', 'pistol_door', 'pistol', 'pistol_tempo'],
  sissy: ['revnordic', 'revnordic_full', 'sissy_door', 'sissy'],
  chaise_mur: ['wallsit', 'wallsit_heels', 'wallsit_one'],
  ischios: ['bridge', 'bridge_far', 'bridge_one', 'bridge_chair', 'legcurl', 'legcurl_one', 'nordic_neg', 'nordic'],
  fessiers: ['bridge_frog', 'bridge_pause', 'thrust', 'bridge_one_pause', 'thrust_one', 'thrust_one_pause'],
  abducteurs: ['abduct', 'abduct_pause', 'side_abd'],
  adducteurs: ['adduct', 'cop_short', 'cop_long'],
  mollets: ['calf', 'calf_step', 'calf_one', 'calf_one_step', 'calf_one_pause', 'calf_one_tempo'],
  tibias: ['tib', 'tib_one'],
  pogo: ['pogo', 'pogo_one'],
  gainage: ['plank_knees', 'plank', 'plank_rkc', 'plank_long', 'plank_leg'],
  hollow: ['deadbug', 'hollow_tuck', 'hollow', 'hollow_rock', 'vup'],
  abdos: ['crunch', 'revcrunch', 'legraise', 'legraise_slow', 'legraise_hip', 'dragon'],
  obliques: ['side_knees', 'side', 'side_dips', 'side_leg'],
  lombaires: ['birddog', 'superman', 'superman_pause', 'revhyper'],
  cou: ['neck', 'neck']
};
const WK = {
  'Rotations articulaires': 'circles', 'Chat-vache': 'catcow', 'Fente + rotation': 'lunge_twist', 'Cercles de bras': 'circles',
  'Pompes scapulaires': 'scap_push', 'Préparation des poignets': 'quad_rock', 'Y-T-W légers': 'ytw', 'Balancements de jambes': 'legswing',
  'Squats lents en amplitude': 'squat_slow', 'Pont fessier d’activation': 'bridge_pause', 'Mollets et chevilles': 'calf',
  'Poignets en douceur': 'quad_rock', 'Rotations externes au mur': 'extrot', 'Genoux : réveil progressif': 'wallsit_high', 'Bird dog': 'birddog',
  'Pectoraux au mur': 'stretch_pec', 'Posture de l’enfant': 'child', 'Triceps derrière la tête': 'stretch_tri', 'Avant-bras': 'stretch_fore',
  'Quadriceps debout': 'stretch_quad', 'Ischios assis': 'stretch_ham', 'Fessiers en 4': 'stretch_fig4', 'Mollets au mur': 'stretch_calf', 'Respiration': 'breath'
};
const key = (lid, l) => { const r = LV[lid]; if (!r || !r.length) return null; const k = r[cl(l | 0, 0, r.length - 1)]; return A[k] ? k : null; };
const warmKey = (name, tag) => { if (name === 'Mise en température') return tag === 'nojump' ? 'march' : 'jacks'; const k = WK[name]; return k && A[k] ? k : null; };


window.RB_ANIM = { scan, mount, key, warmKey, has: k => !!A[k], keys: () => Object.keys(A), frameAt, total: k => (A[k] ? total(A[k].tl) : 0), tl: k => A[k] && A[k].tl };
})();
