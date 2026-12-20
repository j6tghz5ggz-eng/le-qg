// Équipement du pêcheur : ce qu'il a aux pieds, ses vêtements, ce qu'il emporte (épuisette,
// bourriche) et les boîtes rangées dans son gilet. Tout le reste attend dans le coffre du chalet.
// Ici aussi : la température de l'air selon l'heure et le froid que ressent le pêcheur.
import { BAIT_LEVEL } from './fishing/tackle.js';

// depth : profondeur d'eau maximale où l'on peut marcher (m)
export const FEET = {
  chaussures: { id: 'chaussures', name: 'Chaussures de marche', short: 'Chaussures', depth: 0.06,
    desc: 'Légères pour marcher, mais pas question de mettre un pied dans l\'eau.' },
  bottes: { id: 'bottes', name: 'Bottes en caoutchouc', short: 'Bottes', depth: 0.25,
    desc: 'Tu marches dans 20 cm d\'eau sans te mouiller les pieds.' },
  waders: { id: 'waders', name: 'Waders', short: 'Waders', depth: 1.0, warm: 1,
    desc: 'Salopette étanche jusqu\'à la poitrine : entre dans l\'eau jusqu\'à la taille pour lancer plus loin. Avance doucement, le fond descend vite par endroits.' }
};

// warm : degrés gagnés sur la température de confort
export const CLOTHES = {
  veste: { id: 'veste', name: 'Veste de pluie', warm: 3, desc: 'Coupe le vent froid qui descend des montagnes, et la pluie.' },
  polaire: { id: 'polaire', name: 'Polaire', warm: 6, desc: 'Garde la chaleur quand le soleil se couche ou avant l\'aube.' },
  gants: { id: 'gants', name: 'Mitaines', warm: 1, desc: 'Les doigts restent souples : la canne tremble deux fois moins quand il fait froid.' },
  frontale: { id: 'frontale', name: 'Lampe frontale', warm: 0, desc: 'S\'allume toute seule à la nuit tombée : tu vois ton fil, ton bouchon et où tu marches.' }
};

export const NET_KG = 1.5;           // au-delà, sortir le poisson à la main devient risqué
export const KEEPNET_MAX = 10;
export const CARRY = {
  epuisette: { id: 'epuisette', name: 'Épuisette', desc: `Sort les poissons de plus de ${String(NET_KG).replace('.', ',')} kg sans casser le fil au dernier moment.` },
  bourriche: { id: 'bourriche', name: 'Bourriche', desc: `Filet qui garde tes prises vivantes dans l'eau (${KEEPNET_MAX} poissons). Relâche-les toutes à la fin : chacune rapporte son bonus de relâche.` }
};

// Boîtes du gilet : une place chacune. mode = bout de ligne, bait = appât.
export const VEST_SLOTS = 6;
export const BOXES = {
  flotteurs: { id: 'flotteurs', name: 'Flotteurs et plombs fins', short: 'Flotteurs', mode: 'flotteur', level: 1 },
  hamecons: { id: 'hamecons', name: 'Hameçons et bas de ligne', short: 'Hameçons', level: 1 },
  vers: { id: 'vers', name: 'Boîte de vers', short: 'Vers', bait: 'ver', level: 1 },
  cuilleres: { id: 'cuilleres', name: 'Cuillères', short: 'Cuillères', mode: 'leurre', level: 1 },
  asticots: { id: 'asticots', name: 'Asticots', short: 'Asticots', bait: 'asticot', level: BAIT_LEVEL.asticot },
  mouches: { id: 'mouches', name: 'Bombettes et mouches', short: 'Mouches', mode: 'bombette', level: 3 },
  plombs: { id: 'plombs', name: 'Plombs de fond', short: 'Plombs', mode: 'fond', level: 3 },
  mais: { id: 'mais', name: 'Maïs', short: 'Maïs', bait: 'mais', level: BAIT_LEVEL.mais },
  bouillettes: { id: 'bouillettes', name: 'Bouillettes', short: 'Bouillettes', bait: 'bouillette', level: BAIT_LEVEL.bouillette }
};
const MODE_BOX = { flotteur: 'flotteurs', leurre: 'cuilleres', bombette: 'mouches', fond: 'plombs' };
const BAIT_BOX = { ver: 'vers', asticot: 'asticots', mais: 'mais', bouillette: 'bouillettes' };

// La boîte qu'il faut avoir dans le gilet pour monter cette pièce (null : rien à emporter).
export function boxFor(k, v) {
  if (k === 'term') return MODE_BOX[String(v).split(':')[0]] || null;
  if (k === 'mode') return MODE_BOX[v] || null;
  if (k === 'hook') return 'hamecons';
  if (k === 'leader') return v === 'aucun' ? null : 'hamecons';
  if (k === 'bait') return BAIT_BOX[v] || null;
  return null;
}

export const DEFAULT_KIT = {
  feet: 'bottes', wear: ['polaire'], carry: ['epuisette'],
  boxes: ['flotteurs', 'hamecons', 'vers', 'cuilleres', 'asticots']
};

export function sanitizeKit(k) {
  const src = k && typeof k === 'object' ? k : {};
  const pick = (a, ok) => (Array.isArray(a) ? a : []).filter((x, i, arr) => ok[x] && arr.indexOf(x) === i);
  return {
    feet: FEET[src.feet] ? src.feet : DEFAULT_KIT.feet,
    wear: pick(src.wear ?? DEFAULT_KIT.wear, CLOTHES),
    carry: pick(src.carry ?? DEFAULT_KIT.carry, CARRY),
    boxes: pick(src.boxes ?? DEFAULT_KIT.boxes, BOXES).slice(0, VEST_SLOTS)
  };
}

// ---------- température ----------
// Lac d'altitude en été : frais à l'aube, doux l'après-midi, ça se rafraîchit vite le soir.
const TEMP = [[5.8, 5], [8, 8], [11, 14], [15, 18], [18, 15], [19.5, 11], [20.6, 8]];
export function airTemp(h) {
  if (h <= TEMP[0][0]) return TEMP[0][1];
  for (let i = 1; i < TEMP.length; i++) {
    const [h1, t1] = TEMP[i];
    if (h <= h1) {
      const [h0, t0] = TEMP[i - 1];
      const u = (h - h0) / (h1 - h0);
      return t0 + (t1 - t0) * (u * u * (3 - 2 * u));
    }
  }
  return TEMP[TEMP.length - 1][1];
}

// Température en dessous de laquelle on commence à avoir froid, avec cette tenue.
export function comfortOf(kit) {
  let c = 15;
  for (const w of kit.wear) c -= CLOTHES[w].warm;
  c -= FEET[kit.feet].warm || 0;
  return c;
}

export const fmtT = (t) => `${Math.round(t)} °C`;

// Le froid ressenti (0 = bien, 1 = grelotte) monte doucement quand la tenue ne suffit pas,
// redescend à l'abri, très vite près du feu.
export class Warmth {
  constructor() {
    this.cold = 0;
    this.warned = 0;      // 1 : « tu as froid » déjà dit, 2 : « tu grelottes » déjà dit
  }

  // ctx : { temp, comfort, inside, fire (0..1, proximité du feu), wade (profondeur d'eau), waders }
  update(dt, ctx) {
    let deficit = ctx.comfort - ctx.temp;
    if (ctx.inside) deficit -= 5;
    if (ctx.wade > 0.3) deficit += ctx.waders ? ctx.wade * 2 : 4;
    let rate = deficit > 0 ? deficit * 0.0008 : -0.006;
    if (ctx.fire > 0) rate = Math.min(rate, -0.06 * ctx.fire);
    this.cold = Math.max(0, Math.min(1, this.cold + rate * dt));
    let msg = null;
    if (this.cold > 0.35 && this.warned < 1) { this.warned = 1; msg = 'cold'; }
    if (this.cold > 0.75 && this.warned < 2) { this.warned = 2; msg = 'freeze'; }
    if (this.cold < 0.15) this.warned = 0;
    return msg;
  }

  // tremblement de la canne (0..1) : les mitaines le divisent par deux
  tremble(kit) {
    const t = Math.max(0, Math.min(1, (this.cold - 0.3) / 0.6));
    return t * t * (3 - 2 * t) * (kit.wear.includes('gants') ? 0.45 : 1);
  }
}
