// Onze : coups francs directs et penaltys. Deux systèmes bien distincts, comme dans les grands jeux de foot.
//  · Coup franc direct : on vise un point du but (réticule), on choisit où frapper le ballon (point de contact :
//    côté = effet enroulé, dessus = balle plongeante, dessous = balle qui monte, plein centre = balle flottante),
//    on maintient TIR pour la puissance, puis on peut réappuyer au moment du contact (frappe chronométrée).
//    Un début de trajectoire s'affiche pendant la visée (plus long avec le style « Coups de pied arrêtés »).
//  · Penalty : on vise dans le but, on appuie sur TIR quand l'anneau de sang-froid autour du ballon est le plus
//    petit (précision), on maintient pour la puissance (trop fort = au-dessus). CENTRE : frappe piquée.
//    Le gardien humain peut se décaler sur sa ligne et choisir son plongeon.
// La course d'élan se choisit en carrière. Lois du jeu (loi 14) : feinter pendant la course d'élan est permis,
// feinter une fois la course terminée ne l'est pas ; le style « Petits pas » ne ralentit donc que pendant la course.
import { P, stepBall } from './engine.js';
import { clamp } from './data.js';

const DT = 1 / 60, G = 9.81, hyp = Math.hypot;
const sm = x => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u); };

export const PEN_RUNS = {
  classique: { n: 'Classique', d: 'Course courte en biais, frappe franche.', dist: 3.2, ang: .5, spd: 4.4 },
  elan: { n: 'Grand élan', d: 'Plus de puissance, un peu moins de précision.', dist: 5.6, ang: .35, spd: 5.6, pow: .07, acc: -.05 },
  petitspas: { n: 'Petits pas', d: 'Ralentit pendant la course pour faire partir le gardien (permis tant que la course n\'est pas finie).', dist: 3.8, ang: .45, spd: 3.9, stut: [.48, .5], bait: .16 },
  sautille: { n: 'Sautillé', d: 'Petit saut juste avant la frappe : très posé.', dist: 3, ang: .42, spd: 3.6, hop: 1, acc: .04 },
  marche: { n: 'Décontracté', d: 'Quelques pas en marchant : frappe placée mais moins appuyée.', dist: 2.2, ang: .25, spd: 2.3, acc: .07, pow: -.08 }
};
export const FK_RUNS = {
  classique: { n: 'Classique', d: 'Trois pas en biais.', dist: 3.4, ang: .6, spd: 4 },
  elan: { n: 'Grand élan', d: 'Long élan pour frapper fort.', dist: 6, ang: .42, spd: 5.6, pow: .08, acc: -.03 },
  posture: { n: 'Posture', d: 'Jambes écartées face au but, puis quelques pas.', dist: 2.8, ang: .75, spd: 3.3, stance: 1, acc: .03 },
  arc: { n: 'Course arrondie', d: 'Approche en arc de cercle pour enrouler davantage.', dist: 4.6, ang: 1.05, spd: 4.4, curve: 1, curl: .18 },
  petitspas: { n: 'Petits pas', d: 'Petits pas rapides, frappe sèche.', dist: 3.2, ang: .5, spd: 3.6, stut: [.45, .25], acc: .02 }
};
// style par défaut des joueurs IA : surtout classique, avec un peu de variété selon le joueur
function runKey(pl, table, prop) {
  const own = pl.p?.[prop]; if (own && table[own]) return own;
  const id = Math.abs(pl.id | 0), keys = Object.keys(table);
  return id % 3 === 0 ? keys[(id >> 2) % keys.length] : 'classique';
}
export const fkDirect = (m, sp) => {
  if (sp.type !== 'freekick') return false;
  const gx = m.teams[sp.ti].dir * P.HL, dg = hyp(gx - sp.x, sp.y);
  return dg < 34 && dg > 12 && Math.abs(sp.y) < 24;
};
const tvk = (pl, k, a, b) => pl.tr?.has(k) ? (pl.tp?.has(k) ? b + (a - b) * 1.6 : a) : b;
const composure = pl => clamp(pl.A.fin * .5 + pl.A.vis * .25 + pl.A.ctl * .25 + tvk(pl, 'coupfranc', 8, 0), 20, 99);

// ---------- mise en place ----------
export function kkSetup(m, sp) {
  const pen = sp.type === 'penalty';
  if (!pen && !fkDirect(m, sp)) return;
  const tk = sp.taker; if (!tk) return;
  const t = m.teams[sp.ti], gx = t.dir * P.HL;
  const R = pen ? PEN_RUNS : FK_RUNS, key = runKey(tk, R, pen ? 'penRun' : 'fkRun'), run = R[key];
  // départ de la course : en arrière et sur le côté du pied d'appui
  const dx = gx - sp.x, dy = -sp.y, dl = hyp(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
  const foot = tk.p?.foot === 'G' ? -1 : 1, a = -foot * run.ang;
  const bx = -ux, by = -uy, ca = Math.cos(a), sa = Math.sin(a);
  const sx = sp.x + (bx * ca - by * sa) * run.dist, sy = sp.y + (bx * sa + by * ca) * run.dist;
  tk.tx = sx; tk.ty = sy; tk.x = sx; tk.y = sy; tk.vx = tk.vy = 0;
  tk.face = Math.atan2(sp.y - sy, sp.x - sx);
  const side = Math.sign(sp.y) || 1;
  sp.kk = {
    kind: pen ? 'pen' : 'fk', st: 'aim', t: 0, key, run, gx, start: [sx, sy], foot,
    ay: pen ? 0 : -side * (P.GW / 2 - .9), az: pen ? .7 : 1.75, cx: pen ? 0 : side * .3, cy: pen ? 0 : .2,
    pow: 0, ring: 1, acc: .5, timed: null, chip: false, u: 0, prev: null, prevT: 0,
    w: 2 + (1 - composure(tk) / 100) * 4.2, gkDive: null, gkT: 0, fb: ''
  };
  // personne entre la caméra et le ballon : on écarte ceux qui se trouvent juste derrière le tireur
  for (const p of m.players) {
    if (p === tk || p.sent || p.role === 'G') continue;
    const rx = (p.tx ?? p.x) - sp.x, ry = (p.ty ?? p.y) - sp.y, along = -(rx * ux + ry * uy), lat = rx * -uy + ry * ux;
    if (along > -1 && along < 9 && Math.abs(lat) < 3) { const sd = lat >= 0 ? 1 : -1; p.tx = (p.tx ?? p.x) + -uy * sd * (3.5 - Math.abs(lat)); p.ty = (p.ty ?? p.y) + ux * sd * (3.5 - Math.abs(lat)); }
  }
  if (pen) {
    // le gardien sur sa ligne, au milieu
    const gk = m.opp(t).pl.find(p => p.role === 'G' && !p.sent);
    if (gk) { gk.tx = gx; gk.ty = 0; gk.x = gx - t.dir * .12; gk.y = 0; gk.vx = gk.vy = 0; gk.act = ''; gk.face = t.dir > 0 ? Math.PI : 0; sp.kk.gk = gk; sp.kk.gkPos = [gx - t.dir * .12, 0]; }
  } else {
    // coup franc : le mur ferme le premier poteau, le gardien se place un peu vers le second
    const gk = m.opp(t).pl.find(p => p.role === 'G' && !p.sent);
    if (gk) { gk.tx = gx - t.dir * .5; gk.ty = Math.abs(sp.y) > 3 ? -side * .8 : 0; sp.kk.gk = gk; sp.kk.gkPos = [gk.tx, gk.ty]; }
    if (sp.wall?.length && Math.abs(sp.y) > 3) {
      const py = side * (P.GW / 2 - .3), wdx = gx - sp.x, wdy = py - sp.y, wl = hyp(wdx, wdy) || 1, n = sp.wall.length;
      sp.wall.forEach((p, i) => {
        const wx = sp.x + wdx / wl * 9.2, wy = sp.y + wdy / wl * 9.2, off = (i - (n - 1) / 2 - side * .35) * .62;
        p.tx = wx + (-wdy / wl) * off; p.ty = wy + (wdx / wl) * off;
      });
    }
  }
}

// ---------- physique de la frappe ----------
// trajectoire sans erreur qui passe par la cible (le côté et la hauteur se corrigent par itérations)
function simCross(x, y, z, vx, vy, vz, spin, top, tx) {
  const dir = Math.sign(tx - x) || 1;
  let t = 0;
  for (let i = 0; i < 240; i++) {
    const px = x, py = y, pz = z;
    [x, y, z, vx, vy, vz, spin, top] = stepBall(x, y, z, vx, vy, vz, spin, DT, top);
    t += DT;
    if ((x - tx) * dir >= 0) { const f = (tx - px) / ((x - px) || 1e-6); return { y: py + (y - py) * f, z: pz + (z - pz) * f, t: t - DT + DT * f }; }
    if (Math.abs(vx) < .5) return null;
  }
  return null;
}
export function aimSolve(x0, y0, z0, tx, ty, tz, v0, spin, top) {
  const d = hyp(tx - x0, ty - y0) || 1, dir = Math.sign(tx - x0) || 1;
  let a = Math.atan2(ty - y0, tx - x0), T = d / v0, vz = (tz - z0) / T + .5 * G * T;
  for (let it = 0; it < 9; it++) {
    const r = simCross(x0, y0, z0, Math.cos(a) * v0, Math.sin(a) * v0, vz, spin, top, tx);
    if (!r) { vz += 1; continue; }
    const ey = ty - r.y, ez = tz - r.z;
    a += dir * ey / d * .95; vz += ez / Math.max(.3, r.t) * .95;
    if (Math.abs(ey) < .015 && Math.abs(ez) < .015) break;
  }
  return [Math.cos(a) * v0, Math.sin(a) * v0, vz];
}
// paramètres de la frappe de coup franc selon le point de contact et la puissance
function fkParams(pl, kk) {
  const run = kk.run || {};
  const pw = clamp(kk.pow + (run.pow || 0), .05, 1);
  const v0 = 16 + pw * (9 + pl.A.pui * .1) * tvk(pl, 'missile', 1.06, 1);
  const curlK = 6.2 + (run.curl || 0) * 6 + tvk(pl, 'finesse', 1.2, 0) + pl.A.pas * .012;
  const spin = kk.cx * curlK;
  const top = kk.cy > 0 ? kk.cy * 4.6 : kk.cy * 2.4;
  const knuckle = Math.abs(kk.cx) < .2 && Math.abs(kk.cy) < .22 && pw > .62 ? (pw - .55) * 3.2 : 0;
  return { pw, v0, spin, top, knuckle };
}
export function fkPreview(m, sp) {
  const kk = sp.kk, b = m.ball, tk = sp.taker; if (!kk || !tk) return null;
  const { v0, spin, top } = fkParams(tk, { ...kk, pow: kk.st === 'charge' ? kk.pow : Math.max(kk.pow, .6) });
  const [vx, vy, vz] = aimSolve(b.x, b.y, b.z, kk.gx, kk.ay, kk.az, v0, spin, top);
  const len = tvk(tk, 'coupfranc', .62, .34), n = 16, out = new Float32Array(n * 3);
  let x = b.x, y = b.y, z = b.z, ux = vx, uy = vy, uz = vz, s = spin, tp = top;
  const steps = Math.round(len / DT / n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < steps; j++)[x, y, z, ux, uy, uz, s, tp] = stepBall(x, y, z, ux, uy, uz, s, DT, tp);
    out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z;
  }
  return out;
}
function fkSkill(pl) { return pl.A.fin * .35 + pl.A.pas * .35 + pl.A.vis * .15 + pl.A.ctl * .15; }
function errMulOf(m, pl) { const t = m.teams[pl.ti]; return t.hasUser ? m.diff?.hErr ?? 1 : t.ai?.err ?? 1; }

export function fkStrike(m, pl, kk) {
  const b = m.ball, t = m.teams[pl.ti];
  const { pw, v0, spin, top, knuckle } = fkParams(pl, kk);
  let [vx, vy, vz] = aimSolve(b.x, b.y, b.z, kk.gx, kk.ay, kk.az, v0, spin, top);
  const d = hyp(kk.gx - b.x, kk.ay - b.y);
  let sig = (.009 + (1 - fkSkill(pl) / 100) * .05) * errMulOf(m, pl);
  sig *= tvk(pl, 'coupfranc', .62, 1) * (1 - (kk.run?.acc || 0) * 2);
  sig *= 1 + Math.max(0, pw - .8) * 2.2 + Math.max(0, hyp(kk.cx, kk.cy) - .7) * .8;
  sig *= kk.timed === 'parfait' ? .5 : kk.timed === 'bien' ? .82 : kk.timed === 'raté' ? 1.45 : 1;
  sig *= 1 + d / 60;
  const a = Math.atan2(vy, vx) + m.r.gauss() * sig, hv = hyp(vx, vy) * (1 + m.r.gauss() * sig * .4);
  vx = Math.cos(a) * hv; vy = Math.sin(a) * hv; vz += m.r.gauss() * sig * v0 * .55 + Math.max(0, pw - .85) * m.r() * 2.2;
  b.vx = vx; b.vy = vy; b.vz = vz; b.spin = spin * (1 + m.r.gauss() * sig * 2);
  b.passTo = null;
  pl.face = Math.atan2(vy, vx);
  const xg = clamp(.075 - (d - 18) * .0025, .02, .1) * (kk.timed === 'parfait' ? 1.2 : 1);
  b.lk = { pl, type: 'shot', t: m.time, xg, shot: true, fk: true };
  pl.s.sh++; pl.s.xg += xg; t.st.sh++; t.st.xg += xg;
  // le mur saute au moment de la frappe
  for (const w of m.sp?.wall || []) if (!w.sent && hyp(w.x - w.tx, w.y - w.ty) < 1.2 && m.r() < .85) { w.act = 'wjump'; w.actT = -m.r() * .04; w.actDur = .62; w.inWall = m.time + 1.6; }
  m._release(pl, 'shot');
  b.top = top; b.kn = knuckle; b.knT = 0; b.knPh = m.r() * 6.28;
  m._planSave(pl);
  // ballon qui passe au-dessus du mur : le gardien le voit partir plus tard
  if (m.save) m.save.react += .06;
  m.emit('shot', { name: pl.name, ti: pl.ti, header: false, xg, d: Math.round(d), on: !!m.save?.onTarget, setPiece: true, fk: true });
  if (pw > .8) m.emit('bigshot', { kmh: Math.round(v0 * 3.6) });
}

export function penStrike(m, pl, kk) {
  const b = m.ball, t = m.teams[pl.ti];
  const run = kk.run || {};
  const pw = clamp(kk.pow + (run.pow || 0), .05, 1);
  let tx = kk.gx, ty = kk.ay, tz = kk.az;
  let sig = (.011 + (1 - pl.A.fin / 100) * .05) * errMulOf(m, pl) * tvk(pl, 'coupfranc', .7, 1);
  sig *= (.45 + 1.45 * kk.acc) * (1 - (run.acc || 0) * 2.5);
  sig *= 1 + Math.max(0, pw - .82) * 2.5;
  let vx, vy, vz;
  if (kk.chip) {
    // frappe piquée : lente et haute, elle trompe un gardien qui plonge
    const d = hyp(tx - b.x, ty - b.y), Tc = 1.05;
    const a = Math.atan2(ty - b.y, tx - b.x) + m.r.gauss() * sig;
    const v = d / Tc; vx = Math.cos(a) * v; vy = Math.sin(a) * v; vz = (Math.min(2.2, tz + .4) - b.z) / Tc + .5 * G * Tc;
  } else {
    const v0 = 15 + pw * (11 + pl.A.pui * .09);
    [vx, vy, vz] = aimSolve(b.x, b.y, b.z, tx, ty, tz, v0, 0, 0);
    const a = Math.atan2(vy, vx) + m.r.gauss() * sig;
    const hv = hyp(vx, vy);
    vx = Math.cos(a) * hv; vy = Math.sin(a) * hv;
    vz += m.r.gauss() * sig * 13 + Math.max(0, pw - .84) * (1 + m.r() * 3.2);
  }
  b.vx = vx; b.vy = vy; b.vz = vz; b.spin = 0; b.top = 0; b.kn = 0; b.passTo = null;
  pl.face = Math.atan2(vy, vx);
  const xg = .76;
  b.lk = { pl, type: 'shot', t: m.time, xg, shot: true, pen: true };
  pl.s.sh++; pl.s.xg += xg; t.st.sh++; t.st.xg += xg;
  m._release(pl, 'shot');
  penKeeper(m, pl, kk, pw);
  m.emit('shot', { name: pl.name, ti: pl.ti, header: false, xg, d: 11, on: !!m.save?.onTarget, setPiece: true, pen: true });
}
// gardien face au penalty : il part au moment de la frappe, sur le côté qu'il a choisi (IA) ou que le joueur a choisi
function penKeeper(m, tk, kk, pw) {
  m._planSave(tk);
  const sv = m.save; if (!sv) return;
  const gk = sv.gk, gb = gk.A.gb;
  // côté choisi : -1 / 0 / 1 en coordonnée y du terrain, et hauteur (0 bas, 1 haut)
  let g = kk.gkDive, early = false;
  // gardien humain sans bouton : le joystick penché au moment de la frappe décide, sinon il reste au centre
  if (!g && kk.gkHuman) { const st = kk.gkStick || [0, 0]; g = Math.abs(st[0]) > .35 ? { y: -Math.sign(st[0]) * (Math.sign(kk.gx) || 1), hi: st[1] < -.35 } : { y: 0, hi: st[1] < -.35 }; }
  if (!g) {
    const r = m.r();
    g = { y: r < .07 ? 0 : (r < .535 ? -1 : 1), hi: m.r() < .3 };
    // le tireur aux petits pas fait souvent partir le gardien trop tôt
    if (kk.run?.bait && m.r() < kk.run.bait * 2.2) early = true;
  } else early = !!g.early;
  const ly = sv.iy, lz = sv.iz, side = Math.abs(ly) < .75 ? 0 : Math.sign(ly);
  let p = 0;
  if (!sv.onTarget) p = 0;
  else if (kk.chip) p = g.y === 0 ? .92 : .05;
  else if (g.y === side && side !== 0) {
    // bon côté : tout dépend du placement (près du poteau et haut = presque imparable)
    const far = clamp((Math.abs(ly) - 1.2) / 2.2, 0, 1), high = lz > 1.5 ? (g.hi ? .15 : .45) : (g.hi ? .3 : 0);
    p = clamp(.95 - far * .55 - high + (gb - 70) * .006 - Math.max(0, pw - .5) * .3, .05, .92);
    if (early) p *= .55;
  } else if (g.y === 0) p = side === 0 ? .85 : Math.abs(ly) < 1.3 ? .35 : 0;
  else p = Math.abs(ly) < .6 && lz < 1 ? .3 : .01;
  sv.will = m.r() < p;
  sv.react = early ? .02 : clamp(.12 - gb * .0008, .03, .12);
  // où il plonge : sur le ballon s'il l'arrête, sinon sur le côté choisi
  if (g.y === 0) { sv.diveY = 0; sv.diveZ = lz > 1.9 && sv.will ? lz : 1; }
  else if (sv.will) { sv.diveY = ly; sv.diveZ = lz; }
  else { sv.diveY = g.y * (g.y === side ? Math.max(1.3, Math.abs(ly) - 1.2) : 2.3); sv.diveZ = g.hi ? 1.9 : .5; }
  sv.pen = true;
}

// ---------- déroulé : visée, course d'élan, frappe ----------
function aiDecide(m, sp) {
  const kk = sp.kk, tk = sp.taker, t = m.teams[sp.ti];
  if (kk.kind === 'pen') {
    const r = m.r();
    if (r < .03) { kk.chip = true; kk.ay = (m.r() - .5) * .8; kk.az = 1.6; }
    else if (r < .09) { kk.ay = (m.r() - .5) * .9; kk.az = .5 + m.r() * 1.3; }
    else { kk.ay = (m.r() < .5 ? -1 : 1) * (1.7 + m.r() * 1.6); kk.az = .25 + m.r() * m.r() * 1.9; }
    kk.pow = .55 + m.r() * .3;
    const c = composure(tk);
    kk.acc = clamp(.12 + m.r() * .75 - (c - 60) / 160, 0, 1);
    return true;
  }
  // coup franc : frappe enroulée par-dessus le mur ou petit jeu
  const gx = kk.gx, dg = hyp(gx - sp.x, sp.y);
  if (!(dg < 31 && Math.abs(sp.y) < 21 && m.r() < .72)) return false;
  const side = Math.sign(sp.y) || 1, far = m.r() < .62;
  kk.ay = far ? -side * (P.GW / 2 - .5 - m.r() * .5) : side * (P.GW / 2 - .55 - m.r() * .4);
  kk.az = 1.45 + m.r() * .7;
  // effet qui ramène le ballon vers la cible : il part vers l'extérieur et revient (vers la gauche si la cible est à gauche)
  const dx = gx - sp.x, dy = -sp.y, toLeft = (dx * (kk.ay - sp.y) - dy * (gx - sp.x)) > 0;
  kk.cx = (toLeft ? 1 : -1) * (.3 + m.r() * .4);
  kk.cy = .1 + m.r() * .35;
  kk.pow = .5 + m.r() * .28;
  return true;
}
// appelé à chaque image pendant le coup de pied arrêté (IA et déroulé de la course)
export function kkTick(m, sp, opts = {}) {
  const kk = sp.kk, tk = sp.taker;
  if (!kk || !tk) return;
  kk.t += DT;
  // le gardien : sur sa ligne au penalty (il peut se décaler latéralement), à son poste sur coup franc
  const gk = kk.gk;
  if (gk && !gk.sent && kk.st !== 'done') {
    if (kk.kind === 'pen') {
      if (!kk.gkHuman) gk.ty = Math.sin(kk.t * 1.7) * .18;
      const oy = gk.y; gk.tx = gk.x = kk.gkPos[0]; gk.y += clamp((gk.ty || 0) - gk.y, -1.1 * DT, 1.1 * DT);
      gk.vx = 0; gk.vy = (gk.y - oy) / DT; gk.spd = Math.abs(gk.vy); gk.face = Math.atan2(m.ball.y - gk.y, m.ball.x - gk.x);
    } else { gk.tx = kk.gkPos[0]; gk.ty = kk.gkPos[1]; }
  }
  if (kk.kind === 'pen') kk.ring = kk.st === 'aim' ? .5 + .5 * Math.cos(kk.t * kk.w) : kk.ring;
  const human = opts.human ?? (m.userOf(tk) && (m.teams[sp.ti].human || m.userOf(tk)?.mode === 'pro'));
  if (kk.st === 'aim') {
    tk.vx = tk.vy = 0; tk.x = kk.start[0]; tk.y = kk.start[1];
    tk.face = Math.atan2(sp.y - tk.y, sp.x - tk.x);
    if (kk.run.stance && kk.kind === 'fk') { tk.act = 'stance'; tk.actT = 0; tk.actDur = 99; }
    if (human && kk.t < 25) return;
    if (!human && kk.t < (opts.auto ?? sp.auto ?? 1.6) + .4) return;
    if (!aiDecide(m, sp)) { delete sp.kk; if (tk.act === 'stance') tk.act = ''; return 'pass'; }
    kk.st = 'run'; kk.u = 0;
  }
  if (kk.st === 'charge') return;
  if (kk.st === 'run') return runTick(m, sp);
}
function runTick(m, sp) {
  const kk = sp.kk, tk = sp.taker, run = kk.run, b = m.ball;
  if (tk.act === 'stance') tk.act = '';
  // point d'appui : juste derrière et à côté du ballon
  const gx = kk.gx, dx = kk.gx - b.x, dy = kk.ay - b.y, dl = hyp(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
  const ex = b.x - ux * .42 + uy * kk.foot * .18, ey = b.y - uy * .42 - ux * kk.foot * .18;
  const [sx, sy] = kk.start;
  const len = hyp(ex - sx, ey - sy) * (run.curve ? 1.2 : 1);
  // vitesse : départ progressif, ralentissement pendant les petits pas (avant la fin de la course seulement)
  let v = run.spd * (.55 + .45 * sm(kk.u * 4));
  if (run.stut && kk.u > run.stut[0] && kk.u < run.stut[0] + .2) { kk.stT = (kk.stT || 0) + DT; if (kk.stT < run.stut[1]) v *= .18; }
  kk.u = Math.min(1, kk.u + v * DT / Math.max(.5, len));
  const u = kk.u;
  // trajectoire : droite ou en arc
  let px = sx + (ex - sx) * u, py = sy + (ey - sy) * u;
  if (run.curve) { const bend = Math.sin(u * Math.PI) * len * .22 * kk.foot; px += -(ey - sy) / len * bend; py += (ex - sx) / len * bend; }
  const ox = tk.x, oy = tk.y;
  tk.x = px; tk.y = py; tk.vx = (px - ox) / DT; tk.vy = (py - oy) / DT; tk.spd = hyp(tk.vx, tk.vy); tk.kRun = true;
  const fa = u > .85 ? Math.atan2(uy, ux) : Math.atan2(tk.vy, tk.vx);
  tk.face = isFinite(fa) ? fa : tk.face;
  // petit saut avant la frappe
  tk.z = run.hop && u > .7 && u < .92 ? Math.sin((u - .7) / .22 * Math.PI) * .14 : 0;
  kk.toContact = (1 - u) * len / Math.max(.5, v);
  if (u < 1) return;
  // contact
  tk.kRun = false; tk.z = 0;
  if (kk.press != null && kk.kind === 'fk' && !kk.timed) {
    const e = Math.abs(kk.press);
    kk.timed = e < .07 ? 'parfait' : e < .16 ? 'bien' : 'raté';
  }
  if (kk.timed) m.emit('kickfb', { txt: { parfait: 'Frappe parfaite', bien: 'Bonne frappe', 'raté': 'Frappe mal synchronisée' }[kk.timed], q: kk.timed });
  const so = m.phase === 'shootout';
  m.phase = 'play';
  if (kk.kind === 'fk') fkStrike(m, tk, kk); else penStrike(m, tk, kk);
  if (so) m.phase = 'shootout';
  kk.st = 'done';
  return 'struck';
}

// ---------- commandes du tireur humain ----------
// stick : visée ; GESTE maintenu + stick (ou stick droit de la manette) : point de contact du ballon ;
// TIR : appuyer (penalty : moment de l'anneau) puis maintenir pour la puissance, relâcher pour lancer la course ;
// TIR pendant la course (coup franc) : frappe chronométrée ; CENTRE au penalty : frappe piquée.
export function kkHuman(m, c, B, inp) {
  const sp = m.sp, kk = sp?.kk; if (!kk) return false;
  const s = Math.sign(kk.gx) || 1, mx = inp.mx || 0, my = inp.my || 0, rx = inp.rx || 0, ry = inp.ry || 0;
  if (kk.st === 'aim' || kk.st === 'charge') {
    const effect = kk.kind === 'fk' && (B.skill.held || Math.hypot(rx, ry) > .25);
    if (effect) {
      const ex = Math.hypot(rx, ry) > .25 ? rx : mx, ey = Math.hypot(rx, ry) > .25 ? ry : my;
      kk.cx = clamp(kk.cx + ex * DT * 1.9, -1, 1); kk.cy = clamp(kk.cy - ey * DT * 1.9, -1, 1);
      const l = Math.hypot(kk.cx, kk.cy); if (l > 1) { kk.cx /= l; kk.cy /= l; }
    }
    if (!effect || Math.hypot(rx, ry) > .25) {
      if (Math.abs(mx) > .12) kk.ay = clamp(kk.ay - mx * s * DT * (kk.kind === 'pen' ? 2.6 : 3), -P.GW / 2 - 1.3, P.GW / 2 + 1.3);
      if (Math.abs(my) > .12) kk.az = clamp(kk.az - my * DT * 1.6, .12, P.GH + .9);
    }
  }
  if (kk.kind === 'fk' && (kk.st === 'aim' || kk.st === 'charge') && m.tick % 3 === 0) kk.prev = fkPreview(m, sp);
  if (kk.st === 'aim') {
    // petit jeu au lieu de frapper
    if (kk.kind === 'fk' && (B.pass.down || B.through.down || B.lob.down)) { delete sp.kk; if (c.act === 'stance') c.act = ''; return false; }
    if (kk.kind === 'pen' && B.lob.down) { kk.chip = true; kk.acc = kk.ring; kk.pow = .4; kk.st = 'run'; kk.u = 0; kk.prev = null; return true; }
    if (B.shoot.down) { kk.st = 'charge'; kk.pow = 0; if (kk.kind === 'pen') kk.acc = kk.ring; kk.fb = kk.kind === 'pen' ? (kk.acc < .15 ? 'parfait' : kk.acc < .4 ? 'bien' : 'moyen') : ''; }
    return true;
  }
  if (kk.st === 'charge') {
    kk.pow = Math.min(1, kk.pow + DT / 1.05);
    if (!B.shoot.held || B.shoot.up || kk.pow >= 1 && kk.t > 30) { kk.st = 'run'; kk.u = 0; kk.prev = null; kk.press = null; kk.runT0 = m.time; }
    return true;
  }
  if (kk.st === 'run' && kk.kind === 'fk' && B.shoot.down && kk.press == null) kk.press = -(kk.toContact ?? 1);
  return true;
}
// commandes du gardien humain face à un penalty : se décaler sur sa ligne (stick), plonger (n'importe quel bouton d'action)
export function kkKeeper(m, gk, B, inp, kk) {
  if (!kk || kk.kind !== 'pen') return;
  kk.gkHuman = true;
  if (kk.gkDive) return;
  const s = Math.sign(kk.gx) || 1, mx = inp.mx || 0, my = inp.my || 0;
  kk.gkStick = [mx, my];
  if (Math.abs(mx) > .2) gk.ty = clamp((gk.ty || 0) - mx * s * DT * 1.1, -.7, .7);
  gk.tx = kk.gx;
  const press = B.shoot.down || B.pass.down || B.lob.down || B.through.down;
  if (press) {
    const y = Math.abs(mx) < .3 ? 0 : -Math.sign(mx) * s;
    // trop tôt (avant que le tireur arrive au ballon) : il risque d'être lu
    kk.gkDive = { y, hi: my < -.35, early: kk.st !== 'run' || (kk.toContact ?? 1) > .35 };
    if (kk.gkDive.early && kk.st === 'run' && m.r() < .55 && !m.userOf(m.sp?.taker)) {
      // le tireur IA voit le gardien partir et change de côté
      if (y !== 0) kk.ay = -y * Math.max(1.6, Math.abs(kk.ay));
    }
  }
}
export function effectName(kk) {
  if (!kk) return '';
  const { cx, cy } = kk;
  if (Math.abs(cx) < .2 && Math.abs(cy) < .22) return kk.pow > .62 || kk.st === 'aim' ? 'Flottante' : 'Pleine balle';
  const parts = [];
  if (cx > .2) parts.push('enroulée vers la gauche'); else if (cx < -.2) parts.push('enroulée vers la droite');
  if (cy > .25) parts.push('plongeante'); else if (cy < -.25) parts.push('qui monte');
  const t = parts.join(', ');
  return t.charAt(0).toUpperCase() + t.slice(1);
}
