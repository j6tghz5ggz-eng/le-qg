// Onze : l'éditeur. Noms, couleurs, maillots et blasons choisis par le joueur, appliqués partout
// (match rapide, nouvelles carrières et carrières sauvegardées). Rangés à part, dans le navigateur.
import { LEAGUES, CUPS, hexLum } from './data.js';

const KEY = 'onze.edits';
const ORIG = { leagues: LEAGUES.map(l => ({ id: l.id, name: l.name, d2: l.d2 })), cups: { ...CUPS } };
const blank = () => ({ v: 1, leagues: {}, cups: {}, clubs: {} });
export const E = (() => {
  try { const e = JSON.parse(localStorage.getItem(KEY) || 'null'); if (e && e.clubs) return { ...blank(), ...e }; } catch (_) { }
  return blank();
})();
export function saveEdits() {
  try { localStorage.setItem(KEY, JSON.stringify(E)); return true; } catch (_) { return false; }
}
export const editsSize = () => { try { return (localStorage.getItem(KEY) || '').length; } catch (_) { return 0; } };
export const origLeague = id => ORIG.leagues.find(l => l.id === id);
export const origCup = id => ORIG.cups[id];

// champs d'un club que l'éditeur peut changer
export const CLUB_FIELDS = ['name', 'short', 'stadium', 'c1', 'c2', 'a1', 'a2', 'kp'];

// noms des ligues et des coupes (constantes partagées par tout le jeu)
export function applyGlobal() {
  for (const L of LEAGUES) {
    const o = origLeague(L.id), e = E.leagues[L.id] || {};
    L.name = e.name || o.name; L.d2 = e.d2 || o.d2;
  }
  for (const k in ORIG.cups) CUPS[k] = E.cups[k] || ORIG.cups[k];
}
applyGlobal();

// applique les retouches à un monde (garde les valeurs d'origine dans cl.orig pour pouvoir revenir en arrière)
export function applyWorld(w) {
  if (!w) return w;
  for (const L of w.leagues || []) {
    const g = LEAGUES.find(l => l.id === L.id);
    if (g) { L.name = g.name; L.d2 = g.d2; }
  }
  for (const id in w.clubs) {
    const cl = w.clubs[id], e = E.clubs[id];
    if (cl.orig) { Object.assign(cl, cl.orig); if (!('kp' in cl.orig)) delete cl.kp; }
    if (!e) { delete cl.orig; continue; }
    if (!cl.orig) { cl.orig = {}; for (const f of CLUB_FIELDS) if (f in cl) cl.orig[f] = cl[f]; }
    for (const f of CLUB_FIELDS) if (e[f] !== undefined && e[f] !== '') cl[f] = e[f];
  }
  return w;
}
// pour une carrière : le monde et les noms des coupes en cours
export function applyCareer(c) {
  if (!c || !c.world) return c;
  applyWorld(c.world);
  for (const k in c.cups || {}) if (CUPS[k]) c.cups[k].name = CUPS[k];
  return c;
}

// ---------- blasons ----------
export const SHAPES = [['ecu', 'Écu'], ['rond', 'Rond'], ['carre', 'Carré'], ['blason', 'Blason'], ['losange', 'Losange']];
export const FONDS = [['diag', 'Diagonale'], ['uni', 'Uni'], ['moities', 'Moitiés'], ['rayures', 'Rayures'], ['bandes', 'Bandes'], ['chevron', 'Chevron'], ['croix', 'Croix'], ['quartiers', 'Quartiers']];
export const SYMBOLS = [['', 'Aucun'], ['etoile', 'Étoile'], ['ballon', 'Ballon'], ['couronne', 'Couronne'], ['eclair', 'Éclair'], ['tour', 'Tour'], ['vague', 'Vague'], ['flamme', 'Flamme'], ['arbre', 'Arbre'], ['ancre', 'Ancre']];
export const KIT_PATS = [[0, 'Uni'], [1, 'Rayures'], [2, 'Cerceaux'], [3, 'Écharpe'], [4, 'Moitiés']];

const SHAPE_PATH = {
  ecu: 'M4 3h32v18c0 11-7 18-16 22C11 39 4 32 4 21z',
  rond: 'M20 3.5a19 19 0 1 1 0 38a19 19 0 1 1 0-38z',
  carre: 'M8 4h24a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z',
  blason: 'M3 3l6 3 5.5-3 5.5 3 5.5-3 5.5 3 6-3v17c0 13-9 19-17 23C12 39 3 33 3 20z',
  losange: 'M20 2l18 20.5L20 43 2 22.5z'
};
function starPts(cx, cy, R, r = R * .42) {
  const p = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r : R; p.push((cx + Math.cos(a) * d).toFixed(2) + ',' + (cy + Math.sin(a) * d).toFixed(2)); }
  return p.join(' ');
}
function fondSvg(f, c2) {
  switch (f) {
    case 'uni': return '';
    case 'moities': return `<rect x="20" width="20" height="45" fill="${c2}"/>`;
    case 'rayures': return [6, 16, 26, 36].map(x => `<rect x="${x - 2.5}" width="5" height="45" fill="${c2}"/>`).join('');
    case 'bandes': return [9, 21, 33].map(y => `<rect y="${y - 2.8}" width="40" height="5.6" fill="${c2}"/>`).join('');
    case 'chevron': return `<path d="M0 22L20 34L40 22V31L20 43L0 31z" fill="${c2}"/>`;
    case 'croix': return `<rect x="16.5" width="7" height="45" fill="${c2}"/><rect y="17" width="40" height="7" fill="${c2}"/>`;
    case 'quartiers': return `<rect x="20" width="20" height="22" fill="${c2}"/><rect y="22" width="20" height="23" fill="${c2}"/>`;
    default: return `<path d="M0 30L40 14V45H0z" fill="${c2}" opacity=".9"/>`;
  }
}
function symbolSvg(s, cx, cy, k, col, bg) {
  const T = `transform="translate(${cx} ${cy}) scale(${k})"`;
  switch (s) {
    case 'etoile': return `<polygon points="${starPts(cx, cy, 7.5 * k)}" fill="${col}"/>`;
    case 'ballon': return `<g ${T}><circle r="7" fill="${col}"/><polygon points="${starPts(0, 0, 3.2, 3.2 * .81).split(' ').filter((_, i) => i % 2 === 0).join(' ')}" fill="${bg}"/><path d="M0-3.2V-7M3 -1L6.6 -2.2M1.9 2.6L4.1 5.7M-1.9 2.6L-4.1 5.7M-3 -1L-6.6 -2.2" stroke="${bg}" stroke-width="1.1"/></g>`;
    case 'couronne': return `<g ${T}><path d="M-7.5 5V-4L-3.8 0L0-6.5L3.8 0L7.5-4V5z" fill="${col}"/><rect x="-7.5" y="5.6" width="15" height="2" fill="${col}"/></g>`;
    case 'eclair': return `<g ${T}><path d="M2 -8L-5.5 1.2H-.6L-2.4 8L5.5-1.4H.6z" fill="${col}"/></g>`;
    case 'tour': return `<g ${T}><path d="M-6 7.5V-3.5H-6.5V-7.5H-3.9V-5H-1.3V-7.5H1.3V-5H3.9V-7.5H6.5V-3.5H6V7.5H2V3A2 2 0 0 0-2 3V7.5z" fill="${col}"/></g>`;
    case 'vague': return `<g ${T} fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"><path d="M-7.5-2.5q1.9-2.6 3.75 0t3.75 0t3.75 0t3.75 0"/><path d="M-7.5 2.8q1.9-2.6 3.75 0t3.75 0t3.75 0t3.75 0"/></g>`;
    case 'flamme': return `<g ${T}><path d="M0-8C4.5-3 6.5 .5 4.6 4.8C3.4 7.4-3.4 7.4-4.6 4.8C-6.2 1.2-3.5-1.4-2 .2C-2.6-3.2-1.6-5.6 0-8z" fill="${col}"/></g>`;
    case 'arbre': return `<g ${T}><path d="M0-8L5.5-1.5H2.8L6.8 3.8H1.2V7.5H-1.2V3.8H-6.8L-2.8-1.5H-5.5z" fill="${col}"/></g>`;
    case 'ancre': return `<g ${T} fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round"><circle cy="-6" r="1.6"/><path d="M0-4.4V7M-3.6-2H3.6M-6.5 2.2C-6 5.5-3 7 0 7S6 5.5 6.5 2.2"/></g>`;
    default: return '';
  }
}
// dessin d'un blason : cl = club (couleurs), cr = réglages du blason
export function crestSvg(cl, cr, size, uid) {
  const c1 = cl.c1 || '#888', c2 = cl.c2 || '#222';
  const h = Math.round(size * 1.12), dim = `xmlns="http://www.w3.org/2000/svg" width="${size}" height="${h}" style="width:${size}px;height:${h}px"`;
  if (cr && cr.img) {
    return `<svg class="badge" ${dim} viewBox="0 0 40 45" aria-hidden="true"><image href="${cr.img}" x="0" y="0" width="40" height="45" preserveAspectRatio="xMidYMid meet"/></svg>`;
  }
  cr = cr || {};
  const shape = SHAPE_PATH[cr.shape] || SHAPE_PATH.ecu;
  const accent = cr.c3 || (hexLum(c1) > .55 ? '#111' : '#fff');
  const short = cr.text === 'none' ? '' : String(cl.short || '');
  const sym = cr.sym || '';
  const id = 'b' + uid;
  let inner = '';
  if (sym) {
    inner += symbolSvg(sym, 20, short ? 18 : 22.5, short ? 1 : 1.35, accent, c1);
    if (short) inner += `<text x="20" y="34.5" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="8.5" fill="${accent}">${escX(short)}</text>`;
  } else if (short) {
    inner += `<text x="20" y="${cr.shape === 'rond' || cr.shape === 'losange' ? 26.5 : 22}" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="12" fill="${accent}">${escX(short)}</text>`;
  }
  const n = Math.max(0, Math.min(3, +cr.stars || 0));
  let stars = '';
  if (n) {
    const xs = n === 1 ? [20] : n === 2 ? [16.5, 23.5] : [13, 20, 27];
    stars = xs.map(x => `<polygon points="${starPts(x, 1.8, 2.1)}" fill="${cr.c3 || '#ffd23f'}"/>`).join('');
  }
  const top = n ? 2.2 : 0;
  return `<svg class="badge" ${dim} viewBox="0 ${-top} 40 ${45 + top}" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>${stars}<g clip-path="url(#${id})"><rect y="-2" width="40" height="48" fill="${c1}"/>${fondSvg(cr.fond, c2)}</g><path d="${shape}" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/>${inner}</svg>`;
}
const ESCX = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escX = s => String(s).replace(/[&<>"']/g, c => ESCX[c]);
export const crestOf = cl => cl && E.clubs[cl.id] ? E.clubs[cl.id].crest || null : null;

// image importée : réduite à 120 × 135 px pour tenir dans le navigateur
export async function importImage(file) {
  if (!file || !/^image\//.test(file.type)) throw new Error('type');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const W = 120, H = 135, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const k = Math.min(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * k, h = img.naturalHeight * k;
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    let out = cv.toDataURL('image/webp', .86);
    if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/png');
    return out;
  } finally { URL.revokeObjectURL(url); }
}
