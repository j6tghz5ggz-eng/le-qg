// Modèles détaillés des cannes et des moulinets vus à la première personne.
// Canne : talon, poignée liège ou EVA, porte-moulinet et ses bagues, blank (bambou, fibre
// métallisée, carbone tressé, feeder à scion fluo), ligatures vernies, inscriptions, anneaux
// (cadre métal + insert céramique). Moulinet à tambour fixe : corps, rotor, pick-up qui s'ouvre
// au lancer, galet, bobine garnie de fil qui va et vient, frein avant, manivelle et poignée.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { patchCommon } from '../materials.js';

export const RADIAL = 14;
const TW = 128, TH = 2048;           // texture de la canne : tour × longueur (plus de texels près de la poignée)
export const vOf = (s) => Math.sqrt(Math.max(0, s));

// ---------- bruit ----------
function hash2(x, y) {
  let h = (Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---------- matières (couleurs sRGB, rugosité, métal, vernis) ----------
const MAT = {
  cork: { proc: 'cork' },
  eva: { proc: 'eva', c: '#1c1d1d' },
  evaGrey: { proc: 'eva', c: '#3b3d3c' },
  rubber: { proc: 'eva', c: '#121212' },
  composite: { proc: 'composite' },
  brass: { c: '#b8913f', r: 0.3, m: 1 },
  gold: { c: '#caa24c', r: 0.26, m: 1 },
  gun: { c: '#55595e', r: 0.3, m: 1 },
  silver: { c: '#c8cacc', r: 0.2, m: 1 },
  blue: { c: '#2d62b0', r: 0.28, m: 1 },
  green: { c: '#2f6b4a', r: 0.3, m: 1 },
  graphite: { proc: 'graphite', c: '#141516' }
};

const Z = (s0, s1, mat, r0, r1 = r0, o = {}) => ({ s0, s1, mat, r0, r1, ...o });

// Les quatre cannes. L : longueur affichée (m), reelS : position du moulinet (fraction), b0 : début du blank.
export const ROD_LOOK = {
  bambou: {
    L: 2.6, reelS: 0.085, b0: 0.165, butt: 0.0098, tipR: 0.0027,
    zones: [
      Z(0, 0.006, 'brass', 0.004, 0.0136, { round: 1 }),
      Z(0.006, 0.058, 'cork', 0.0136, 0.0138, { bulge: 0.0005 }),
      Z(0.058, 0.064, 'brass', 0.0143, 0.0143, { chamfer: 1 }),
      Z(0.064, 0.106, 'cork', 0.0137, 0.0135),
      Z(0.106, 0.112, 'brass', 0.0141, 0.0141, { chamfer: 1 }),
      Z(0.112, 0.155, 'cork', 0.0134, 0.0121, { bulge: 0.0008 }),
      Z(0.155, 0.165, 'brass', 0.0111, 0.0101)
    ],
    blank: 'bambou', wrap: '#8e1d14', trim: '#d9b45a', ferrules: [0.5], nodes: 0.24,
    guides: { n: 7, R0: 0.0085, R1: 0.0026, frame: '#cfd1d3', fm: 1, fr: 0.16, insert: '#6e4524', ir: 0.08, im: 0 },
    label: { text: 'BAMBOU REFENDU', sub: '3 m · 2-12 g', color: '#e9cf8a', metal: 1 }
  },
  lancer: {
    L: 2.2, reelS: 0.105, b0: 0.17, butt: 0.0082, tipR: 0.0022,
    zones: [
      Z(0, 0.008, 'rubber', 0.004, 0.0128, { round: 1 }),
      Z(0.008, 0.075, 'eva', 0.0128, 0.0116, { bulge: 0.0006 }),
      Z(0.075, 0.08, 'blue', 0.0119, 0.0119, { chamfer: 1 }),
      Z(0.08, 0.092, 'blue', 0.0123, 0.0121, { chamfer: 1 }),
      Z(0.092, 0.118, 'graphite', 0.0104),
      Z(0.118, 0.131, 'blue', 0.0124, 0.0124, { knurl: 5 }),
      Z(0.131, 0.165, 'eva', 0.0118, 0.0097),
      Z(0.165, 0.17, 'blue', 0.0097, 0.0086)
    ],
    blank: 'bleu', wrap: '#eef0f0', trim: '#101418',
    guides: { n: 7, R0: 0.0095, R1: 0.0024, frame: '#1b1d20', fm: 0.8, fr: 0.28, insert: '#45484d', ir: 0.12, im: 0.3 },
    label: { text: 'LANCER', sub: '2,4 m · 5-25 g', color: '#f2f4f5', metal: 0 }
  },
  carbone: {
    L: 2.9, reelS: 0.112, b0: 0.18, butt: 0.0086, tipR: 0.0021,
    zones: [
      Z(0, 0.007, 'rubber', 0.004, 0.0138, { round: 1 }),
      Z(0.007, 0.014, 'composite', 0.0138, 0.0138),
      Z(0.014, 0.08, 'cork', 0.0138, 0.0125, { bulge: 0.0006 }),
      Z(0.08, 0.085, 'composite', 0.0123),
      Z(0.085, 0.095, 'gun', 0.0125, 0.0124, { chamfer: 1 }),
      Z(0.095, 0.111, 'gun', 0.0108),
      Z(0.111, 0.113, 'gold', 0.0111),
      Z(0.113, 0.128, 'gun', 0.0108),
      Z(0.128, 0.141, 'gun', 0.0127, 0.0127, { knurl: 6 }),
      Z(0.141, 0.144, 'gold', 0.0118),
      Z(0.144, 0.175, 'cork', 0.0118, 0.0095),
      Z(0.175, 0.18, 'gold', 0.0095, 0.0088)
    ],
    blank: 'carbone', wrap: '#121314', trim: '#d4ac4e', trimMetal: 0.8, deco: true,
    guides: { n: 8, R0: 0.0115, R1: 0.0024, frame: '#5b5f64', fm: 1, fr: 0.24, insert: '#2e3034', ir: 0.1, im: 0.35 },
    label: { text: 'CARBONE HM', sub: '3,6 m · 10-40 g', color: '#e2bd62', metal: 1 }
  },
  feeder: {
    L: 2.9, reelS: 0.125, b0: 0.19, butt: 0.0088, tipR: 0.0028, quiver: 0.86, quiverR: 0.0017,
    zones: [
      Z(0, 0.007, 'rubber', 0.004, 0.0126, { round: 1 }),
      Z(0.007, 0.1, 'evaGrey', 0.0126, 0.0122, { bulge: 0.0004 }),
      Z(0.1, 0.11, 'silver', 0.0124, 0.0123, { chamfer: 1 }),
      Z(0.11, 0.142, 'graphite', 0.0106),
      Z(0.142, 0.153, 'silver', 0.0125, 0.0125, { knurl: 5 }),
      Z(0.153, 0.185, 'evaGrey', 0.0117, 0.0096),
      Z(0.185, 0.19, 'silver', 0.0096, 0.009)
    ],
    blank: 'feeder', wrap: '#173a28', trim: '#c9cbcd', trimMetal: 0.7,
    guides: { n: 11, R0: 0.0105, R1: 0.0022, frame: '#cfd1d3', fm: 1, fr: 0.16, insert: '#aeb2b5', ir: 0.12, im: 0 },
    label: { text: 'FEEDER', sub: '3,6 m · 15-60 g', color: '#d8dadc', metal: 1 }
  }
};

// ---------- géométrie d'une canne ----------
function blankR(d, s) {
  const x = clamp((s - d.b0) / (1 - d.b0), 0, 1);
  let r = d.tipR + (d.butt - d.tipR) * Math.pow(1 - x, 0.85);
  if (d.quiver && s > d.quiver) {
    const k = clamp((s - d.quiver) / 0.012, 0, 1);
    r = r * (1 - k) + (d.quiverR + (r - d.quiverR) * 0.25) * k;
  }
  return r;
}

export function buildRodDesign(id) {
  const d = ROD_LOOK[id];
  const L = d.L;
  // anneaux : positions resserrées vers le scion, diamètre décroissant
  const g = d.guides;
  const guides = [];
  for (let i = 1; i <= g.n; i++) {
    const t = i / (g.n + 1);
    const s = d.b0 + (1 - d.b0) * (1 - Math.pow(1 - t, d.quiver ? 1.25 : 1.5));
    const R = g.R0 * Math.pow(g.R1 / g.R0, (i - 1) / Math.max(1, g.n - 1));
    guides.push({ s, R });
  }
  // ligatures (pattes des anneaux), virole, nœuds du bambou, décor
  const wraps = guides.map((gd) => ({ s0: gd.s - 2.4 * gd.R / L, s1: gd.s + 2.4 * gd.R / L }));
  wraps.push({ s0: 0.994, s1: 1 });                                  // ligature de l'anneau de tête
  if (d.deco) wraps.push({ s0: d.b0 + 0.004, s1: d.b0 + 0.013, deco: true });
  wraps.push({ s0: d.b0 + 0.085, s1: d.b0 + 0.089 });               // porte-hameçon
  const ferr = (d.ferrules || []).map((s) => ({ s0: s - 0.018 / L * 2, s1: s }));
  const nodes = [];
  if (d.nodes) for (let m = d.b0 * L + 0.13; m < L - 0.08; m += d.nodes * (0.85 + 0.3 * hash2(Math.round(m * 1000), 7))) nodes.push(m / L);

  const zoneAt = (s) => d.zones.find((z) => s >= z.s0 && s < z.s1);
  const inWrap = (s) => wraps.find((w) => s >= w.s0 && s <= w.s1);
  const inFerr = (s) => ferr.find((f) => s >= f.s0 && s <= f.s1);
  const nodeDist = (s) => nodes.reduce((m, n) => Math.min(m, Math.abs(s - n) * L), 9);

  function radiusAt(s) {
    if (s >= 1) return 0;
    const z = zoneAt(s);
    if (z) {
      const t = (s - z.s0) / (z.s1 - z.s0);
      let r = z.r0 + (z.r1 - z.r0) * t;
      if (z.round) r = z.r0 + (z.r1 - z.r0) * Math.sqrt(1 - Math.pow(1 - t, 2));
      if (z.bulge) r += z.bulge * Math.sin(Math.PI * t);
      if (z.chamfer) r -= 0.0006 * Math.max(0, 1 - Math.min(t, 1 - t) * 8);
      if (z.knurl) r -= 0.00045 * (0.5 + 0.5 * Math.cos(t * Math.PI * 2 * z.knurl));
      return r;
    }
    let r = blankR(d, s);
    if (inFerr(s)) r += 0.0011;
    else if (inWrap(s)) r += 0.00032;
    if (d.nodes) { const nd = nodeDist(s); if (nd < 0.006) r *= 1 + 0.045 * (1 - nd / 0.006); }
    return r;
  }

  // échantillons le long de la canne (plus serrés là où la forme change)
  const S = new Set();
  for (let s = 0; s < d.b0; s += 0.0035) S.add(+s.toFixed(5));
  for (let s = d.b0; s < 1; s += 0.0075) S.add(+s.toFixed(5));
  const eps = 0.00012;
  const key = (s) => { S.add(+Math.max(0, s - eps).toFixed(6)); S.add(+Math.min(1, s + eps).toFixed(6)); };
  for (const z of d.zones) {
    key(z.s0); key(z.s1);
    const n = z.knurl ? z.knurl * 4 : z.chamfer ? 6 : 0;
    for (let k = 1; k < n; k++) S.add(+(z.s0 + (z.s1 - z.s0) * k / n).toFixed(6));
  }
  for (const w of wraps) { key(w.s0); key(w.s1); }
  for (const f of ferr) { key(f.s0); key(f.s1); }
  for (const n of nodes) for (const o of [-0.006, -0.003, 0, 0.003, 0.006]) S.add(+(n + o / L).toFixed(6));
  for (const gd of guides) S.add(+gd.s.toFixed(6));
  if (d.quiver) for (let k = 0; k <= 4; k++) S.add(+(d.quiver + 0.003 * k).toFixed(6));
  S.add(0); S.add(0.9985); S.add(1);
  const ss = [...S].filter((s) => s >= 0 && s <= 1).sort((a, b) => a - b);
  const rings = ss.map((s) => ({ s, r: radiusAt(s) }));
  rings[0].r = 0;
  rings[rings.length - 1].r = 0.0001;
  // pente du rayon (pour des normales justes sur les cônes et les bagues)
  for (let i = 0; i < rings.length; i++) {
    const a = rings[Math.max(0, i - 1)], b = rings[Math.min(rings.length - 1, i + 1)];
    rings[i].k = clamp((b.r - a.r) / Math.max(1e-5, (b.s - a.s) * L), -3, 3);
  }
  for (const gd of guides) gd.ri = rings.findIndex((r) => Math.abs(r.s - gd.s) < 1e-6);
  const tip = { s: 1, R: 0.0021, ri: rings.length - 1 };

  // ce qu'on peint à la position s
  function featureAt(s) {
    const z = zoneAt(s);
    if (z) return { kind: 'zone', mat: MAT[z.mat], s0: z.s0 };
    if (s >= 0.9985) return { kind: 'metal', mat: MAT.silver };
    const f = inFerr(s);
    if (f) return { kind: 'metal', mat: d.ferrules ? MAT.brass : MAT.silver };
    const w = inWrap(s);
    if (w) {
      const edge = 0.0016 / L;
      const trim = (s - w.s0 < edge || w.s1 - s < edge) || (w.deco && Math.abs(s - (w.s0 + w.s1) / 2) < edge * 0.6);
      return { kind: 'wrap', col: trim ? d.trim : d.wrap, metal: trim ? (d.trimMetal || 0) : 0 };
    }
    return { kind: 'blank', node: d.nodes ? nodeDist(s) : 9 };
  }

  return { id, d, L, rings, guides, tip, radiusAt, featureAt };
}

// ---------- peinture de la canne (couleur + vernis/rugosité/métal) ----------
function shade(d, f, s, m, a, o) {
  let c, rough = 0.5, metal = 0, cc = 0;
  if (f.kind === 'zone' || f.kind === 'metal') {
    const M = f.mat;
    if (M.proc === 'cork') {
      const n1 = vnoise(m * 260, a * 260), n2 = vnoise(m * 900 + 13, a * 900 + 5), n3 = vnoise(m * 50 + 7, a * 50);
      let k = 0.78 + 0.22 * n1 + 0.18 * (n3 - 0.5);
      const ring = (((m - f.s0 * d.L) / 0.0127) % 1 + 1) % 1;
      if (ring < 0.04 || ring > 0.97) k *= 0.86;
      c = [198 * k, 152 * k, 99 * k];
      if (n2 > 0.7) { const t = Math.min(1, (n2 - 0.7) * 3); c = c.map((x, i) => x * (1 - t) + [86, 58, 34][i] * t); }
      rough = 0.8;
    } else if (M.proc === 'eva') {
      const b = hex(M.c), k = 0.88 + 0.24 * vnoise(m * 1400, a * 1400);
      c = b.map((x) => x * k); rough = 0.9;
    } else if (M.proc === 'composite') {
      const n = vnoise(m * 650, a * 650);
      c = n > 0.62 ? [150, 112, 72] : [24, 22, 20]; rough = 0.85;
    } else if (M.proc === 'graphite') {
      const k = 0.9 + 0.2 * vnoise(m * 2500, a * 300);
      c = hex(M.c).map((x) => x * k); rough = 0.42; cc = 0.7; metal = 0.1;
    } else {
      const b = hex(M.c), k = 0.93 + 0.1 * vnoise(m * 40, a * 2600);
      c = b.map((x) => x * k); rough = M.r + 0.06 * (vnoise(m * 300, a * 900) - 0.5); metal = M.m;
    }
  } else if (f.kind === 'wrap') {
    const b = hex(f.col), k = 0.9 + 0.14 * vnoise(m * 3200, a * 150);
    c = b.map((x) => x * k); rough = 0.38; cc = 1; metal = f.metal;
  } else {
    // blank
    if (d.blank === 'bambou') {
      let k = 0.86 + 0.16 * vnoise(m * 8, a * 1500) + 0.1 * (vnoise(m * 35, a * 380) - 0.5);
      c = [204 * k, 162 * k, 92 * k];
      const mott = vnoise(m * 5 + 3, a * 55);
      if (mott > 0.6) { const t = Math.min(0.8, (mott - 0.6) * 2.2); c = c.map((x, i) => x * (1 - t) + [112, 72, 34][i] * t); }
      if (f.node < 0.0035) c = c.map((x, i) => x * 0.35 + [70, 44, 22][i] * 0.65);
      else if (f.node < 0.012) c = c.map((x) => x * (0.82 + 0.18 * f.node / 0.012));
      rough = 0.45; cc = 0.85;
    } else if (d.blank === 'bleu') {
      const fl = vnoise(m * 9000, a * 9000);
      const k = 0.8 + 0.35 * fl;
      c = [30 * k, 74 * k, 146 * k]; metal = 0.55; rough = 0.22 + 0.2 * fl; cc = 1;
    } else if (d.blank === 'carbone') {
      const p = 0.0062, i = Math.floor(m / p), j = Math.floor(a / p);
      const fm = m / p - i, fa = a / p - j;
      const along = ((i + j) & 3) < 2;
      const tow = along ? Math.sin(Math.PI * fa) : Math.sin(Math.PI * fm);
      const fib = vnoise(along ? m * 60 : m * 5000, along ? a * 5000 : a * 60);
      const k = (along ? 26 : 15) * (0.55 + 0.45 * tow) * (0.85 + 0.3 * fib);
      c = [10 + k, 11 + k, 13 + k * 1.08]; metal = 0.25; rough = along ? 0.3 : 0.42; cc = 1;
    } else {
      // feeder : vert profond, scion blanc à bout fluo
      if (d.quiver && s > d.quiver) {
        if (s > 0.965) { const band = Math.floor((s - 0.965) * d.L / 0.012) % 2; c = band ? [255, 214, 40] : [255, 76, 18]; rough = 0.3; cc = 1; }
        else if (s < d.quiver + 0.006) { c = [20, 20, 20]; rough = 0.4; cc = 1; }
        else { c = [236, 236, 228]; rough = 0.35; cc = 1; }
      } else {
        const fl = vnoise(m * 8000, a * 8000), k = 0.85 + 0.25 * fl;
        c = [26 * k, 62 * k, 42 * k]; metal = 0.35; rough = 0.24 + 0.14 * fl; cc = 1;
      }
    }
  }
  o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; o[3] = cc; o[4] = rough; o[5] = metal;
}

const texCache = new Map();
export function rodTextures(design) {
  if (texCache.has(design.id)) return texCache.get(design.id);
  const d = design.d;
  const mk = () => { const c = document.createElement('canvas'); c.width = TW; c.height = TH; return c; };
  const cv = mk(), ov = mk();
  const cx = cv.getContext('2d'), ox = ov.getContext('2d');
  const ci = cx.createImageData(TW, TH), oi = ox.createImageData(TW, TH);
  const C = ci.data, O = oi.data, o = [0, 0, 0, 0, 0, 0];
  for (let py = 0; py < TH; py++) {
    const s = Math.pow((py + 0.5) / TH, 2), m = s * d.L;
    const rad = Math.max(0.0025, design.radiusAt(Math.min(s, 0.998)));
    const f = design.featureAt(s);
    for (let px = 0; px < TW; px++) {
      const a = (px + 0.5) / TW * Math.PI * 2 * rad;
      shade(d, f, s, m, a, o);
      const i = (py * TW + px) * 4;
      C[i] = clamp(o[0], 0, 255); C[i + 1] = clamp(o[1], 0, 255); C[i + 2] = clamp(o[2], 0, 255); C[i + 3] = 255;
      O[i] = o[3] * 255; O[i + 1] = clamp(o[4], 0.03, 1) * 255; O[i + 2] = o[5] * 255; O[i + 3] = 255;
    }
  }
  cx.putImageData(ci, 0, 0); ox.putImageData(oi, 0, 0);

  // inscriptions le long du blank, côté visible (en haut à gauche), lisibles du talon vers le scion
  const lb = d.label;
  if (lb) {
    const s0 = d.b0 + 0.02, sc = s0 + 0.04;
    const ky = TH * 0.5 / (Math.sqrt(sc) * d.L) / 10000;            // px par 0,1 mm le long
    const kx = TW / (2 * Math.PI * design.radiusAt(sc)) / 10000;      // px par 0,1 mm autour
    const draw = (ctx, fill) => {
      ctx.save();
      ctx.translate(0.625 * TW, Math.sqrt(s0) * TH);
      ctx.rotate(Math.PI / 2);
      ctx.scale(ky, kx);
      ctx.fillStyle = fill;
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 44px Arial, Helvetica, sans-serif';
      ctx.fillText(lb.text, 0, 0);
      const w = ctx.measureText(lb.text).width;
      ctx.font = '32px Arial, Helvetica, sans-serif';
      ctx.fillText(lb.sub, w + 60, 2);
      ctx.restore();
    };
    draw(cx, lb.color);
    draw(ox, lb.metal ? 'rgb(255,60,255)' : 'rgb(255,90,0)');
  }
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  const orm = new THREE.CanvasTexture(ov);
  for (const t of [map, orm]) { t.flipY = false; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; }
  const res = { map, orm };
  texCache.set(design.id, res);
  return res;
}

// ---------- anneau (unité : rayon extérieur = 1, centre à 2 sous l'axe de la canne) ----------
function between(a, b, r, seg = 6) {
  const dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1, false);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}
export function guideGeometries() {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const frame = new THREE.TorusGeometry(0.88, 0.13, 8, 28);
  frame.translate(0, -2, 0);
  const parts = [frame,
    between(V(0, -1.08, 0), V(0, -0.75, 0), 0.12),
    between(V(0, -0.78, 0), V(0, -0.05, 1.25), 0.1),
    between(V(0, -0.78, 0), V(0, -0.05, -1.25), 0.1),
    between(V(0, -0.02, 1.2), V(0, -0.02, 2.1), 0.14, 5),
    between(V(0, -0.02, -1.2), V(0, -0.02, -2.1), 0.14, 5)];
  const frameGeo = mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }));
  const insert = new THREE.TorusGeometry(0.66, 0.12, 8, 28);
  insert.deleteAttribute('uv');
  insert.translate(0, -2, 0);
  return { frame: frameGeo, insert };
}

// ---------- moulinet ----------
export const REEL_LOOK = {
  r1000: { sc: 0.84, body: '#cfc7b3', bm: 0.9, br: 0.28, rotor: '#1d1e20', accent: '#1d1e20', spool: '#d8d6cf', knob: '#1a1a1a', knobR: 0.8 },
  r2500: { sc: 1, body: '#2b2e33', bm: 0.85, br: 0.3, rotor: '#2b2e33', accent: '#b3261e', spool: '#bdbdb8', knob: '#5b3a20', knobR: 0.55 },
  r4000: { sc: 1.14, body: '#121315', bm: 0.6, br: 0.32, rotor: '#121315', accent: '#c9a14a', spool: '#c9a14a', knob: '#151515', knobR: 0.85 },
  r6000: { sc: 1.3, body: '#1b2a21', bm: 0.7, br: 0.3, rotor: '#141816', accent: '#9aa0a6', spool: '#2a2f2c', knob: '#151515', knobR: 0.85 }
};

function lathe(prof, seg = 36) {
  const g = new THREE.LatheGeometry(prof.map(([r, f]) => new THREE.Vector2(r, f)), seg);
  g.rotateX(-Math.PI / 2);         // axe du tour → -Z (vers le scion)
  return g;
}
function pmat(key, o) {
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...o });
  m.onBeforeCompile = (sh) => patchCommon(sh);
  m.customProgramCacheKey = () => key;
  return m;
}
function lineTexture() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 128;
  const x = c.getContext('2d');
  for (let y = 0; y < 128; y++) { const k = 200 + 40 * Math.sin(y * 2.1) + 15 * Math.random(); x.fillStyle = `rgb(${k},${k},${k})`; x.fillRect(0, y, 8, 1); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1);
  return t;
}

export function buildReel(id) {
  const k = REEL_LOOK[id] || REEL_LOOK.r2500;
  const body = pmat('reel-b', { color: k.body, metalness: k.bm, roughness: k.br });
  const rotorM = pmat('reel-r', { color: k.rotor, metalness: 0.7, roughness: 0.34 });
  const accent = pmat('reel-a', { color: k.accent, metalness: 1, roughness: 0.25 });
  const spoolM = pmat('reel-s', { color: k.spool, metalness: 1, roughness: 0.22 });
  const chrome = pmat('reel-c', { color: '#d9dbdd', metalness: 1, roughness: 0.12 });
  const knobM = pmat('reel-k', { color: k.knob, metalness: 0, roughness: k.knobR });
  const lineM = pmat('reel-l', { color: '#8aa092', metalness: 0, roughness: 0.42, map: lineTexture() });
  const g = new THREE.Group();
  const add = (geo, mat, parent = g) => { const m = new THREE.Mesh(geo, mat); parent.add(m); return m; };
  const yb = -0.052;                       // axe du corps et de la bobine, sous la canne

  // pied et jambe
  const foot = new THREE.BoxGeometry(0.0075, 0.0025, 0.05); foot.translate(0, -0.0006, 0.004);
  add(foot, body);
  const leg = new THREE.CylinderGeometry(0.0033, 0.0052, 0.036, 14); leg.scale(0.55, 1, 1);
  leg.rotateX(-0.28); leg.translate(0, -0.019, 0.007);
  add(leg, body);
  // corps (aplati sur les côtés)
  const bodyG = lathe([[0, -0.037], [0.008, -0.036], [0.015, -0.032], [0.019, -0.025], [0.021, -0.015], [0.0212, -0.003], [0.0198, 0.006], [0.017, 0.0095], [0.006, 0.0105], [0, 0.0105]]);
  bodyG.scale(0.8, 1, 1); bodyG.translate(0, yb, 0);
  add(bodyG, body);
  const ringG = new THREE.TorusGeometry(0.0205, 0.0009, 6, 40); ringG.scale(0.8, 1, 1); ringG.translate(0, yb, -0.004);
  add(ringG, accent);
  // bossage de manivelle et bouchon de l'autre côté
  const boss = new THREE.CylinderGeometry(0.0064, 0.0072, 0.006, 24); boss.rotateZ(Math.PI / 2); boss.translate(-0.0185, yb, 0.012);
  add(boss, body);
  const cap = new THREE.CylinderGeometry(0.0058, 0.0062, 0.005, 24); cap.rotateZ(Math.PI / 2); cap.translate(0.0185, yb, 0.012);
  add(cap, accent);

  // rotor (tourne autour de l'axe de la bobine)
  const rotor = new THREE.Group(); rotor.position.set(0, yb, -0.0105); g.add(rotor);
  add(lathe([[0.0055, 0], [0.012, 0.0006], [0.0192, 0.003], [0.0213, 0.008], [0.0219, 0.0158], [0.0206, 0.0166], [0.0196, 0.009], [0.012, 0.006], [0.0055, 0.006]]), rotorM, rotor);
  const rimG = new THREE.TorusGeometry(0.0216, 0.0007, 6, 40); rimG.translate(0, 0, -0.0156);
  add(rimG, accent, rotor);
  for (const sd of [-1, 1]) {
    const arm = new THREE.BoxGeometry(0.0034, 0.0075, 0.021);
    arm.rotateY(sd * 0.36); arm.translate(sd * 0.0252, 0, -0.019);
    add(arm, rotorM, rotor);
  }
  // pick-up (anse) : s'ouvre au lancer
  const bail = new THREE.Group(); bail.position.set(0, 0, -0.0285); rotor.add(bail);
  add(new THREE.TorusGeometry(0.0292, 0.0011, 6, 36, Math.PI), chrome, bail);
  const roller = new THREE.CylinderGeometry(0.0024, 0.0024, 0.0056, 16); roller.rotateZ(Math.PI / 2); roller.translate(0.0292, 0, 0);
  add(roller, chrome, bail);
  for (const sd of [-1, 1]) {
    const piv = new THREE.CylinderGeometry(0.0028, 0.0028, 0.003, 14); piv.rotateZ(Math.PI / 2); piv.translate(sd * 0.0285, 0, 0);
    add(piv, rotorM, bail);
  }
  // bobine (va et vient), fil enroulé, frein avant moleté
  const spool = new THREE.Group(); spool.position.set(0, yb, -0.0105); g.add(spool);
  add(lathe([[0.011, 0.009], [0.0245, 0.0095], [0.025, 0.012], [0.0245, 0.019], [0.0188, 0.0196], [0.0188, 0.036], [0.025, 0.0362], [0.0257, 0.0378], [0.0243, 0.0392], [0.012, 0.0394]], 48), spoolM, spool);
  const lineG = new THREE.CylinderGeometry(0.0226, 0.0226, 0.0162, 40, 1, true); lineG.rotateX(Math.PI / 2); lineG.translate(0, 0, -0.0279);
  const lineMesh = add(lineG, lineM, spool);
  const knob = new THREE.CylinderGeometry(0.0102, 0.0112, 0.0105, 48, 1); knob.rotateX(Math.PI / 2);
  const kp = knob.attributes.position;
  for (let i = 0; i < kp.count; i++) {
    const x = kp.getX(i), y = kp.getY(i), r = Math.hypot(x, y);
    if (r > 0.009) { const a = Math.atan2(y, x), f = 1 - 0.07 * (Math.floor(a / (Math.PI * 2) * 48 + 48.5) % 2); kp.setXY(i, x * f, y * f); }
  }
  knob.computeVertexNormals(); knob.translate(0, 0, -0.0447);
  add(knob, rotorM, spool);
  const kc = new THREE.CylinderGeometry(0.0068, 0.0068, 0.0012, 32); kc.rotateX(Math.PI / 2); kc.translate(0, 0, -0.0502);
  add(kc, accent, spool);

  // manivelle (tourne autour de l'axe X), côté gauche : on mouline de la main gauche
  const crank = new THREE.Group(); crank.position.set(-0.022, yb, 0.012); g.add(crank);
  const shaft = new THREE.CylinderGeometry(0.0026, 0.0026, 0.008, 12); shaft.rotateZ(Math.PI / 2); shaft.translate(-0.002, 0, 0);
  add(shaft, rotorM, crank);
  const armG = new THREE.BoxGeometry(0.0036, 0.05, 0.0068); armG.translate(-0.006, -0.023, 0);
  add(armG, rotorM, crank);
  const hinge = new THREE.CylinderGeometry(0.0042, 0.0042, 0.006, 16); hinge.rotateZ(Math.PI / 2); hinge.translate(-0.006, 0, 0);
  add(hinge, accent, crank);
  const post = new THREE.CylinderGeometry(0.0018, 0.0018, 0.006, 10); post.rotateZ(Math.PI / 2); post.translate(-0.0095, -0.046, 0);
  add(post, chrome, crank);
  const knobG = new THREE.LatheGeometry([[0, 0], [0.0045, 0.0008], [0.0072, 0.006], [0.0076, 0.012], [0.0064, 0.018], [0.003, 0.0205], [0, 0.0208]].map(([r, f]) => new THREE.Vector2(r, f)), 28);
  knobG.rotateZ(Math.PI / 2); knobG.translate(-0.0118, -0.046, 0);
  add(knobG, knobM, crank);

  g.scale.setScalar(k.sc);
  g.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
  return { group: g, rotor, bail, spool, crank, lineMesh, rollerLocal: new THREE.Vector3(0.0292, 0, 0), sc: k.sc };
}
