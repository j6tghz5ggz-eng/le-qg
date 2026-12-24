// Onze : style vestimentaire des joueurs (crampons, maillot, chaussettes).
// Marques de crampons inventées. Règlement (Loi 4 des Lois du jeu) :
// - les protège-tibias doivent être entièrement couverts par les chaussettes, quelle que soit leur hauteur ;
// - un ruban adhésif posé sur les chaussettes doit être de la même couleur que la partie qu'il recouvre ;
// - rentrer le maillot n'est pas exigé par les Lois : c'est l'affaire du règlement de chaque compétition.

export const BOOT_MODELS = {
  eclair: { n: 'Volta Éclair', d: 'Ultra-légère, faite pour la vitesse.', sole: '#f2f2f2', collar: false },
  glace: { n: 'Nordik Glace', d: 'Col chaussette, toucher de balle précis.', sole: '#1b1d22', collar: true },
  plume: { n: 'Aér Plume', d: 'Tige tissée très fine, semelle assortie.', sole: null, collar: false },
  cuir: { n: 'Crampon+ Cuir', d: 'Cuir à l\'ancienne, semelle claire.', sole: '#e9e4d8', collar: false },
  haute: { n: 'Solara Haute', d: 'Montante à col, appui solide.', sole: '#2a2a2a', collar: true }
};
export const BOOT_COLORS = [
  ['Noir', '#151515'], ['Blanc', '#f4f4f4'], ['Orange fluo', '#ff5a1f'], ['Cyan', '#1fc8ff'], ['Jaune', '#ffd31a'],
  ['Vert acide', '#b6ff2e'], ['Rose', '#ff2e8a'], ['Bleu roi', '#2a3cff'], ['Rouge', '#e3202c'], ['Or', '#d4a72c']
];
export const TUCKS = {
  libre: { n: 'Sorti', d: 'Le maillot tombe par-dessus le short.' },
  rentre: { n: 'Rentré', d: 'Le maillot est rentré dans le short.' }
};
export const FITS = {
  moulant: { n: 'Moulant', d: 'Collé à la peau.', x: .95, z: .92, sl: .88, sly: .96 },
  normal: { n: 'Classique', d: 'Coupe standard.', x: 1, z: 1, sl: 1, sly: 1 },
  ample: { n: 'Ample', d: 'Plus large, manches plus longues.', x: 1.05, z: 1.1, sl: 1.13, sly: 1.1 }
};
export const SOCKS = {
  haut: { n: 'Hautes', d: 'Remontées au-dessus du genou.' },
  moyen: { n: 'Classiques', d: 'Juste sous le genou.' },
  bas: { n: 'Basses', d: 'Baissées à mi-mollet, sur de petits protège-tibias toujours couverts.' }
};
export const SOCK_RULE = 'Loi 4 : les chaussettes doivent toujours couvrir les protège-tibias, et un ruban adhésif sur les chaussettes doit être de la même couleur qu\'elles.';
export const TUCK_RULE = 'Les Lois du jeu n\'obligent pas à rentrer le maillot : certaines compétitions le demandent, l\'arbitre veille surtout à une tenue correcte.';

const BOOT_KEYS = Object.keys(BOOT_MODELS);
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

// style par défaut d'un joueur : varié selon le joueur, surtout classique
export function defaultStyle(key) {
  const h = hash('s' + key), r = k => (h >>> k) % 100;
  return {
    boot: BOOT_KEYS[h % BOOT_KEYS.length], bc: (h >>> 4) % BOOT_COLORS.length, ba: (h >>> 9) % BOOT_COLORS.length,
    tuck: r(13) < 32 ? 'rentre' : 'libre',
    fit: r(17) < 30 ? 'moulant' : r(17) < 88 ? 'normal' : 'ample',
    socks: r(21) < 10 ? 'haut' : r(21) < 26 ? 'bas' : 'moyen'
  };
}
// style d'un joueur du match (le sien en carrière, sinon le style par défaut)
export function styleOf(pl) {
  if (pl._st) return pl._st;
  const own = pl.p?.style || pl.style, base = defaultStyle(pl.id ?? pl.num ?? pl.name);
  const st = own ? { ...base, ...own } : base;
  if (!BOOT_MODELS[st.boot]) st.boot = base.boot;
  if (!TUCKS[st.tuck]) st.tuck = base.tuck;
  if (!FITS[st.fit]) st.fit = base.fit;
  if (!SOCKS[st.socks]) st.socks = base.socks;
  st.bc = (st.bc | 0) % BOOT_COLORS.length; st.ba = (st.ba | 0) % BOOT_COLORS.length;
  try { Object.defineProperty(pl, '_st', { value: st, configurable: true, writable: true, enumerable: false }); } catch { }
  return st;
}
export function bootLook(st) {
  const m = BOOT_MODELS[st.boot], c = BOOT_COLORS[st.bc][1], a = BOOT_COLORS[st.ba][1];
  return { c, a, sole: m.sole || c, collar: m.collar };
}
