// Espèces du lac, appâts, niveaux et défis. Le matériel (cannes, moulinets, fils…) est dans tackle.js.

export const BAITS = {
  ver: {
    id: 'ver', name: 'Ver de terre', short: 'Ver', level: 1, float: true,
    desc: 'Sous un bouchon. Presque tous les poissons en veulent, surtout les gardons et les perches.',
    tip: 'Lance, puis attends sans mouliner : surveille le bouchon.'
  },
  cuillere: {
    id: 'cuillere', name: 'Cuillère tournante', short: 'Cuillère', level: 2, lure: true,
    desc: 'Leurre en métal qui brille en tournant. Les carnassiers (brochet, perche, truite) l\'attaquent.',
    tip: 'Lance, puis mouline doucement : le leurre doit bouger pour attirer les poissons.'
  },
  mouche: {
    id: 'mouche', name: 'Mouche sèche', short: 'Mouche', level: 3, fly: true,
    desc: 'Flotte à la surface. Idéale pour les truites qui gobent, à l\'aube et au crépuscule.',
    tip: 'Pose-la près des ronds dans l\'eau et ferre dès que l\'eau éclate.'
  },
  alevin: {
    id: 'alevin', name: 'Alevin (vif)', short: 'Vif', level: 2, float: true, live: true,
    desc: 'Un petit poisson vivant sous un gros flotteur : l\'appât des brochets et des grosses perches.',
    tip: 'Quand le flotteur part sur le côté, attends qu\'il plonge pour ferrer : le brochet doit avaler le vif.'
  },
  asticot: {
    id: 'asticot', name: 'Asticots', short: 'Asticots', level: 2, float: true,
    desc: 'Petites larves blanches très appréciées des gardons, chevesnes et truites.',
    tip: 'Deux ou trois sur un petit hameçon, au flotteur ou au fond.'
  },
  mais: {
    id: 'mais', name: 'Maïs doux', short: 'Maïs', level: 3, float: true,
    desc: 'Grains jaunes et sucrés : carpes, tanches et gros gardons en raffolent.',
    tip: 'Deux grains sur un hameçon moyen, posés près du fond.'
  },
  bouillette: {
    id: 'bouillette', name: 'Bouillette', short: 'Bouillette', level: 5,
    desc: 'Boule de farine et d\'œufs cuite, trop grosse pour les petits poissons : l\'appât des grosses carpes.',
    tip: 'Au fond, avec un fil solide. Les carpes mordent surtout le soir et la nuit.'
  }
};

// look : silhouette (h = hauteur, w = largeur, hump = bosse, ped = pédoncule) et couleurs (sRGB).
export const SPECIES = [
  {
    id: 'gardon', name: 'Gardon', latin: 'Rutilus rutilus', min: 0.06, max: 0.75, K: 1.35,
    depth: [0.4, 5], baits: { ver: 1, cuillere: 0.06, mouche: 0.35, alevin: 0, asticot: 1.3, mais: 0.7, bouillette: 0 }, layer: 0.8, hook: [1, 2], shy: 0.8, freq: 1, fight: 0.35, jump: 0,
    nibbles: [2, 4], window: 0.95, xp: 8,
    desc: 'Petit poisson argenté aux nageoires rouges. Il grignote plusieurs fois avant de mordre.',
    look: { h: 0.27, w: 0.1, hump: 0.38, ped: 0.08, back: '#3d4a44', side: '#c9ccc4', belly: '#f1efe6', fin: '#c4442c', pattern: 0, metal: 0.55 }
  },
  {
    id: 'perche', name: 'Perche', latin: 'Perca fluviatilis', min: 0.1, max: 1.7, K: 1.45,
    depth: [0.8, 7], baits: { ver: 0.75, cuillere: 1, mouche: 0.12, alevin: 0.55, asticot: 0.55, mais: 0.05, bouillette: 0 }, layer: 0.6, hook: [2, 3], shy: 0.4, freq: 0.85, fight: 0.55, jump: 0.05,
    nibbles: [1, 3], window: 1.05, xp: 14,
    desc: 'Rayée de noir, nageoires orange. Elle chasse en bande et attaque volontiers la cuillère.',
    look: { h: 0.29, w: 0.12, hump: 0.33, ped: 0.08, back: '#3b4a1f', side: '#9aa449', belly: '#e9e2c0', fin: '#e0662a', pattern: 1, metal: 0.15, spiny: 1 }
  },
  {
    id: 'truite', name: 'Truite fario', latin: 'Salmo trutta fario', min: 0.25, max: 3.2, K: 1.1,
    depth: [0.8, 8], baits: { ver: 0.35, cuillere: 0.75, mouche: 1.3, alevin: 0.3, asticot: 0.6, mais: 0.1, bouillette: 0 }, layer: 0.3, hook: [2, 3], shy: 1, freq: 0.55, fight: 0.8, jump: 0.45,
    nibbles: [0, 1], window: 0.8, xp: 26, golden: 1.9, rise: 2.6,
    desc: 'Robe dorée ponctuée de rouge et de noir. Vive et sauteuse, elle gobe en surface au coucher du soleil.',
    look: { h: 0.22, w: 0.11, hump: 0.4, ped: 0.1, back: '#4b4a28', side: '#b39a55', belly: '#efe2bd', fin: '#8a7444', pattern: 2, metal: 0.2, adipose: 1 }
  },
  {
    id: 'brochet', name: 'Brochet', latin: 'Esox lucius', min: 1, max: 10, K: 0.68,
    depth: [1.5, 10], baits: { ver: 0.03, cuillere: 0.95, mouche: 0, alevin: 1.8, asticot: 0, mais: 0, bouillette: 0 }, layer: 0.5, hook: [3, 4], shy: 0.2, freq: 0.32, fight: 1, jump: 0.25,
    nibbles: [0, 0], window: 1.15, xp: 44,
    desc: 'Le grand prédateur du lac. Il frappe les leurres avec violence : une ligne solide aide beaucoup.',
    look: { h: 0.15, w: 0.1, hump: 0.5, ped: 0.11, back: '#2f3a1c', side: '#6e7a3a', belly: '#e6e0c4', fin: '#8b6a34', pattern: 3, metal: 0.1, pike: 1 }
  },
  {
    id: 'omble', name: 'Omble chevalier', latin: 'Salvelinus alpinus', min: 0.3, max: 3.5, K: 1.0,
    depth: [5, 14], baits: { ver: 0.5, cuillere: 0.7, mouche: 0.1, alevin: 0.35, asticot: 0.3, mais: 0.05, bouillette: 0 }, layer: 0.9, hook: [2, 3], shy: 0.9, freq: 0.22, fight: 0.75, jump: 0.1,
    nibbles: [0, 2], window: 0.9, xp: 60,
    desc: 'Poisson des lacs d\'altitude au ventre rouge vif. Il vit en profondeur : lance loin, là où c\'est profond.',
    look: { h: 0.22, w: 0.11, hump: 0.4, ped: 0.1, back: '#2c3a3c', side: '#6f7c74', belly: '#d9512a', fin: '#c94a26', pattern: 4, metal: 0.2, adipose: 1 }
  },
  {
    id: 'doree', name: 'Truite dorée', latin: 'Légende du lac', min: 1.8, max: 4.6, K: 1.12,
    depth: [3.5, 14], baits: { ver: 0.2, cuillere: 0.6, mouche: 1, alevin: 0.25, asticot: 0.2, mais: 0, bouillette: 0 }, layer: 0.45, hook: [2, 3], shy: 1, freq: 0.05, fight: 1, jump: 0.55,
    nibbles: [0, 0], window: 0.75, xp: 250, onlyGolden: true, legendary: true,
    desc: 'On raconte qu\'elle ne mord qu\'à l\'heure dorée, quand le soleil frôle les crêtes, au-dessus des eaux profondes.',
    look: { h: 0.23, w: 0.11, hump: 0.4, ped: 0.1, back: '#8a6a1c', side: '#f0c040', belly: '#fff1c4', fin: '#e8a030', pattern: 5, metal: 0.65, adipose: 1 }
  },
  {
    id: 'chevesne', name: 'Chevesne', latin: 'Squalius cephalus', min: 0.15, max: 2.8, K: 1.15,
    depth: [0.4, 6], baits: { ver: 0.4, cuillere: 0.3, mouche: 0.8, alevin: 0.05, asticot: 1.4, mais: 0.35, bouillette: 0 }, layer: 0.2, hook: [1, 3], shy: 1, freq: 0.5, fight: 0.6, jump: 0.08,
    nibbles: [0, 2], window: 0.85, xp: 22,
    desc: 'Grosse tête et écailles bordées de noir. Très méfiant, il croise juste sous la surface : fil fin et asticots.',
    look: { h: 0.23, w: 0.12, hump: 0.4, ped: 0.1, back: '#353d36', side: '#bfc2b6', belly: '#efece0', fin: '#a3462c', pattern: 6, metal: 0.5 }
  },
  {
    id: 'tanche', name: 'Tanche', latin: 'Tinca tinca', min: 0.25, max: 3.2, K: 1.55,
    depth: [0.6, 4.5], baits: { ver: 1, cuillere: 0, mouche: 0, alevin: 0, asticot: 0.55, mais: 0.9, bouillette: 0.25 }, layer: 1, hook: [2, 3], shy: 0.6, freq: 0.45, fight: 0.65, jump: 0,
    nibbles: [2, 4], window: 1.05, xp: 30, golden: 1.5,
    desc: 'Robe vert olive et yeux rouges. Elle fouille la vase près du bord, surtout à l\'aube : appât posé au fond.',
    look: { h: 0.27, w: 0.13, hump: 0.42, ped: 0.15, back: '#26301a', side: '#5d6a2c', belly: '#b9a95a', fin: '#333a1d', pattern: 7, metal: 0.15, round: 1 }
  },
  {
    id: 'carpe', name: 'Carpe commune', latin: 'Cyprinus carpio', min: 1, max: 15, K: 1.75,
    depth: [1, 7], baits: { ver: 0.25, cuillere: 0, mouche: 0, alevin: 0, asticot: 0.3, mais: 1.2, bouillette: 1.5 }, layer: 1, hook: [2, 4], shy: 0.7, freq: 0.32, fight: 0.95, jump: 0,
    nibbles: [1, 3], window: 1.3, xp: 50, night: 1.8,
    desc: 'Grosses écailles dorées et quatre barbillons. Très puissante, elle part loin : fil solide, frein bien réglé.',
    look: { h: 0.3, w: 0.14, hump: 0.38, ped: 0.11, back: '#3a3420', side: '#a17d39', belly: '#e3cf98', fin: '#6b4b2a', pattern: 6, metal: 0.35, barbel: 1 }
  },
  {
    id: 'cristivomer', name: 'Cristivomer', latin: 'Salvelinus namaycush', min: 1, max: 11, K: 0.95,
    depth: [6.5, 14], baits: { ver: 0.15, cuillere: 0.8, mouche: 0, alevin: 1.1, asticot: 0, mais: 0, bouillette: 0 }, layer: 0.95, hook: [3, 4], shy: 0.5, freq: 0.1, fight: 0.95, jump: 0.05,
    nibbles: [0, 1], window: 1, xp: 90,
    desc: 'Le grand omble des lacs profonds, gris constellé de taches pâles. Il ne quitte presque jamais le fond du lac.',
    look: { h: 0.2, w: 0.11, hump: 0.4, ped: 0.1, back: '#353b35', side: '#79827a', belly: '#e6e2d6', fin: '#6a675a', pattern: 8, metal: 0.2, adipose: 1 }
  },
  {
    id: 'lotte', name: 'Lotte', latin: 'Lota lota', min: 0.3, max: 3, K: 0.62,
    depth: [3, 14], baits: { ver: 1, cuillere: 0.05, mouche: 0, alevin: 0.7, asticot: 0.3, mais: 0, bouillette: 0.05 }, layer: 1, hook: [2, 4], shy: 0.3, freq: 0.35, fight: 0.3, jump: 0,
    nibbles: [1, 3], window: 1.1, xp: 45, onlyNight: true,
    desc: 'Seule morue d\'eau douce, marbrée comme une pierre. Elle ne sort que la nuit, au ras du fond.',
    look: { h: 0.12, w: 0.1, hump: 0.33, ped: 0.06, back: '#3d3721', side: '#7b6c39', belly: '#d9cfa6', fin: '#4a4128', pattern: 9, metal: 0.05, lota: 1, round: 1, barbel: 1 }
  },
  {
    id: 'reine', name: 'La Reine du lac', latin: 'Carpe miroir · Légende du lac', min: 16, max: 24, K: 1.9,
    depth: [2, 9], baits: { ver: 0, cuillere: 0, mouche: 0, alevin: 0, asticot: 0, mais: 0.15, bouillette: 1 }, layer: 1, hook: [3, 4], shy: 0.8, freq: 0.025, fight: 1, jump: 0,
    nibbles: [1, 2], window: 1.4, xp: 400, onlyNight: true, legendary: true,
    desc: 'Une carpe miroir gigantesque. Les anciens disent qu\'elle ne sort que la nuit, et ne regarde que les bouillettes.',
    look: { h: 0.31, w: 0.15, hump: 0.38, ped: 0.11, back: '#4a3a18', side: '#c99a32', belly: '#f2dca4', fin: '#7c5427', pattern: 10, metal: 0.55, barbel: 1 }
  }
];

export const SPECIES_BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));

// Moment de la journée → appétit. sunY = hauteur du soleil (composante y de sa direction).
export function timeFactor(sunY) {
  if (sunY < -0.03) return 0.75;                  // nuit
  if (sunY < 0.22) return 1.6;                    // heure dorée (aube, crépuscule)
  if (sunY > 0.6) return 0.6;                     // plein midi
  return 1.0;
}
export const isGolden = (sunY) => sunY > -0.02 && sunY < 0.2;

function depthFit(sp, d) {
  if (d < sp.depth[0]) return Math.exp(-(sp.depth[0] - d) * 1.6);
  if (d > sp.depth[1]) return Math.exp(-(d - sp.depth[1]) * 0.8);
  return 1;
}

// Poids relatif de chaque espèce selon l'endroit, l'heure, l'appât et le montage (mod : espèce → multiplicateur).
export function speciesWeights(bait, depth, sunY, nearRise, mod) {
  return SPECIES.map((sp) => {
    let w = sp.freq * (sp.baits[bait] || 0) * depthFit(sp, depth);
    if (mod) w *= mod(sp);
    if (isGolden(sunY) && sp.golden) w *= sp.golden;
    if (sp.onlyGolden && !isGolden(sunY)) w = 0;
    if (sp.onlyNight && sunY > -0.03) w = 0;
    if (sp.night && sunY < -0.03) w *= sp.night;
    if (nearRise) w *= sp.rise || 1.2;
    return w;
  });
}

export function pickSpecies(weights, r) {
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return null;
  let x = r * total;
  for (let i = 0; i < weights.length; i++) { x -= weights[i]; if (x <= 0) return SPECIES[i]; }
  return SPECIES[weights.length - 1];
}

// Poids (kg) tiré au hasard, les gros sont rares ; longueur (cm) d'après le coefficient de condition.
export function rollFish(sp, r1, r2) {
  let t = Math.pow(r1, 2.3);
  if (r2 > 0.97) t = 0.75 + 0.25 * r1; // spécimen exceptionnel
  const kg = sp.min + (sp.max - sp.min) * t;
  const cm = Math.cbrt(100 * kg * 1000 / sp.K);
  return { kg, cm };
}

export const fmtKg = (kg) => (kg < 1 ? Math.round(kg * 1000) + ' g' : kg.toFixed(2).replace('.', ',') + ' kg');
export const fmtCm = (cm) => Math.round(cm) + ' cm';

// Niveaux : XP cumulée nécessaire pour chaque niveau (index = niveau - 1).
export const LEVELS = [0, 50, 130, 250, 420, 650, 950, 1350, 1900, 2600, 3500, 4600, 6000, 7700, 9800];
export function levelOf(xp) {
  let l = 1;
  while (l < LEVELS.length && xp >= LEVELS[l]) l++;
  return l;
}

export const CHALLENGES = [
  { id: 'first', name: 'Premier poisson', desc: 'Attrape ton premier poisson.', xp: 20 },
  { id: 'kilo', name: 'Belle prise', desc: 'Un poisson de plus d\'1 kg.', xp: 40 },
  { id: 'pike_spoon', name: 'Mâchoires', desc: 'Un brochet à la cuillère.', xp: 60 },
  { id: 'trout_fly', name: 'Gobage réussi', desc: 'Une truite à la mouche.', xp: 60 },
  { id: 'pike_live', name: 'Au vif', desc: 'Un brochet pêché au vif.', xp: 60 },
  { id: 'rig', name: 'Monteur', desc: 'Monte ta canne avec le guide de l\'atelier.', xp: 30 },
  { id: 'dusk', name: 'Crépuscule', desc: 'Un poisson quand le soleil est couché.', xp: 40 },
  { id: 'release5', name: 'Pêcheur responsable', desc: 'Relâche 5 poissons.', xp: 50 },
  { id: 'all', name: 'Collection', desc: 'Gardon, perche, truite, brochet et omble.', xp: 150 },
  { id: 'fond', name: 'Le nez dans la vase', desc: 'Une tanche ou une carpe pêchée au fond.', xp: 50 },
  { id: 'heavy', name: 'Poids lourd', desc: 'Un poisson de plus de 5 kg.', xp: 120 },
  { id: 'night', name: 'Oiseau de nuit', desc: 'Une lotte, la nuit.', xp: 70 },
  { id: 'deep', name: 'Les abysses', desc: 'Un cristivomer.', xp: 120 },
  { id: 'all2', name: 'Grand collectionneur', desc: 'Toutes les espèces du lac (sans les légendes).', xp: 300 },
  { id: 'legend', name: 'La légende', desc: 'La truite dorée.', xp: 300 },
  { id: 'queen', name: 'La Reine', desc: 'La carpe miroir géante, une nuit.', xp: 500 }
];
