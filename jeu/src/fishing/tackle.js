// Matériel et montage de la ligne : canne, moulinet, fil, flotteur, plombée, bas de ligne,
// hameçon, appât, profondeur et frein. analyze() calcule ce que le montage change à la pêche
// (distance, solidité, discrétion, sensibilité du flotteur…) et explique ce qui va ou ne va pas.

export const RODS = {
  bambou: { id: 'bambou', name: 'Canne bambou 3 m', short: 'Bambou 3 m', cw: [2, 12], cast: 24, maxDrag: 2, level: 1, color: [0.42, 0.33, 0.17],
    desc: 'Souple et légère, parfaite au flotteur. Puissance 2 à 12 g.' },
  lancer: { id: 'lancer', name: 'Canne lancer 2,4 m', short: 'Lancer 2,4 m', cw: [5, 25], cast: 30, maxDrag: 4, level: 2, color: [0.14, 0.2, 0.32],
    desc: 'Nerveuse, faite pour les leurres et la bombette. Puissance 5 à 25 g.' },
  carbone: { id: 'carbone', name: 'Canne carbone 3,6 m', short: 'Carbone 3,6 m', cw: [10, 40], cast: 34, maxDrag: 7, level: 4, color: [0.05, 0.07, 0.06],
    desc: 'Longue et puissante : gros flotteurs, vifs, brochets. Puissance 10 à 40 g.' },
  feeder: { id: 'feeder', name: 'Canne feeder 3,6 m', short: 'Feeder 3,6 m', cw: [15, 60], cast: 38, maxDrag: 6, level: 3, color: [0.1, 0.23, 0.16],
    desc: 'Faite pour pêcher au fond : son scion fin et fluo plie à la moindre touche. Puissance 15 à 60 g.' }
};
// sensibilité du scion : de combien il plie quand un poisson touche l'appât posé au fond
export const TIP_SENS = { bambou: 1, lancer: 0.65, carbone: 0.6, feeder: 1.8 };

// k : capacité de la bobine (mètres de fil = k / diamètre²)
export const REELS = {
  r1000: { id: 'r1000', name: 'Moulinet 1000', short: '1000', speed: 2.1, maxDrag: 3, k: 3.2, level: 3, desc: 'Petit et léger, pour les fils fins.' },
  r2500: { id: 'r2500', name: 'Moulinet 2500', short: '2500', speed: 2.5, maxDrag: 5, k: 6, level: 1, desc: 'Le moulinet à tout faire.' },
  r4000: { id: 'r4000', name: 'Moulinet 4000', short: '4000', speed: 3.0, maxDrag: 9, k: 12.5, level: 4, desc: 'Beaucoup de fil, frein puissant, ramène vite.' },
  r6000: { id: 'r6000', name: 'Moulinet carpe 6000', short: '6000', speed: 3.2, maxDrag: 12, k: 24, level: 5, desc: 'Énorme bobine et frein très puissant : pour les carpes et les poissons géants.' }
};

// Solidité d'un nylon selon son diamètre (kg, valeurs typiques)
const KG = { 0.12: 1.7, 0.14: 2.3, 0.16: 2.9, 0.18: 3.6, 0.2: 4.4, 0.22: 5.3, 0.26: 7.3, 0.28: 8.5, 0.33: 11.6, 0.35: 12.9 };
export const lineKg = (d) => KG[Math.round(d * 100) / 100] ?? 95 * Math.pow(d, 1.9);
export const LINES = [
  { d: 0.14, level: 1 }, { d: 0.18, level: 1 }, { d: 0.22, level: 1 }, { d: 0.28, level: 3 }, { d: 0.35, level: 4 }
];
export const FLOATS = [{ g: 1, level: 1 }, { g: 2, level: 1 }, { g: 4, level: 1 }, { g: 8, level: 4 }];
// size : 1 = petit … 4 = gros (plus le numéro est grand, plus l'hameçon est petit)
export const HOOKS = [{ n: 16, size: 1, level: 1 }, { n: 12, size: 2, level: 1 }, { n: 8, size: 3, level: 1 }, { n: 4, size: 4, level: 2 }];
export const LEADERS = {
  aucun: { id: 'aucun', name: 'Aucun', level: 1 },
  fluoro: { id: 'fluoro', name: 'Fluoro fin', level: 1 },
  acier: { id: 'acier', name: 'Acier', level: 2, kg: 9 }
};
export const SPOONS = [{ n: 1, g: 3, level: 2 }, { n: 2, g: 6, level: 2 }, { n: 3, g: 10, level: 3 }];
export const BOMBETTES = [{ g: 6, level: 3 }, { g: 12, level: 3 }];
// plombs de pêche au fond (en poire, coulissants)
export const PLOMBS = [{ g: 10, level: 3 }, { g: 20, level: 3 }, { g: 40, level: 5 }];
export const MODES = {
  flotteur: { id: 'flotteur', name: 'Flotteur', level: 1 },
  leurre: { id: 'leurre', name: 'Cuillère', level: 2 },
  bombette: { id: 'bombette', name: 'Bombette + mouche', level: 3 },
  fond: { id: 'fond', name: 'Au fond', level: 3 }
};
export const BAIT_W = { ver: 0.5, asticot: 0.3, mais: 0.4, bouillette: 2.5, alevin: 3 };
// appâts possibles selon la technique, et leur niveau
export const MODE_BAITS = { flotteur: ['ver', 'asticot', 'mais', 'alevin'], fond: ['ver', 'asticot', 'mais', 'bouillette'] };
export const BAIT_LEVEL = { ver: 1, asticot: 2, alevin: 2, mais: 3, bouillette: 5 };
export const BAIT_NAME = { ver: 'Ver', asticot: 'Asticots', mais: 'Maïs', bouillette: 'Bouillette', alevin: 'Vif' };

export const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
export const fmtMm = (d) => d.toFixed(2).replace('.', ',') + ' mm';
export const fmtG = (g) => (g >= 10 ? Math.round(g) : f1(g)) + ' g';
export const fmtKgS = (kg) => f1(kg) + ' kg';

// ---------- ce qui est débloqué ----------
// La cuillère n°1 est offerte par le tutoriel ; le reste vient avec les niveaux.
export function unlocked(kind, v, level, gift) {
  switch (kind) {
    case 'rod': return level >= RODS[v].level;
    case 'reel': return level >= REELS[v].level;
    case 'line': return level >= (LINES.find((l) => l.d === v) || { level: 99 }).level;
    case 'float': return level >= (FLOATS.find((f) => f.g === v) || { level: 99 }).level;
    case 'hook': return level >= (HOOKS.find((h) => h.n === v) || { level: 99 }).level;
    case 'leader': return level >= LEADERS[v].level;
    case 'mode': return v === 'flotteur' || (v === 'leurre' && (gift || level >= 2)) || (v === 'bombette' && level >= 3) || (v === 'fond' && level >= 3);
    case 'spoon': return (v === 1 && gift) || level >= (SPOONS.find((s) => s.n === v) || { level: 99 }).level;
    case 'bombette': return level >= 3;
    case 'plomb': return level >= (PLOMBS.find((p) => p.g === v) || { level: 99 }).level;
    case 'bait': return level >= (BAIT_LEVEL[v] ?? 99);
    default: return false;
  }
}

// Liste lisible de tout le matériel débloqué (pour annoncer les nouveautés)
export function unlockNames(level, gift) {
  const out = [];
  for (const r of Object.values(RODS)) if (unlocked('rod', r.id, level, gift)) out.push(r.name);
  for (const r of Object.values(REELS)) if (unlocked('reel', r.id, level, gift)) out.push(r.name);
  for (const l of LINES) if (unlocked('line', l.d, level, gift)) out.push('Fil ' + fmtMm(l.d));
  for (const f of FLOATS) if (unlocked('float', f.g, level, gift)) out.push('Flotteur ' + f.g + ' g');
  for (const h of HOOKS) if (unlocked('hook', h.n, level, gift)) out.push('Hameçon n°' + h.n);
  if (unlocked('leader', 'acier', level, gift)) out.push('Bas de ligne acier');
  for (const s of SPOONS) if (unlocked('spoon', s.n, level, gift)) out.push('Cuillère n°' + s.n);
  if (unlocked('mode', 'bombette', level, gift)) out.push('Bombette et mouche');
  if (unlocked('mode', 'fond', level, gift)) out.push('Pêche au fond');
  for (const p of PLOMBS) if (unlocked('plomb', p.g, level, gift)) out.push('Plomb de fond ' + p.g + ' g');
  if (unlocked('bait', 'alevin', level, gift)) out.push('Alevins (vifs)');
  if (unlocked('bait', 'asticot', level, gift)) out.push('Asticots');
  if (unlocked('bait', 'mais', level, gift)) out.push('Maïs');
  if (unlocked('bait', 'bouillette', level, gift)) out.push('Bouillettes');
  return out;
}

// ---------- montages ----------
export const DEFAULT_RIG = {
  rod: 'bambou', reel: 'r2500', line: 0.18, mode: 'flotteur', float: 2, lead: 1.8, depth: 3,
  leader: 'fluoro', hook: 12, bait: 'ver', spoon: 1, bombette: 12, plomb: 20, drag: 0.9
};

// Montages tout prêts. pick() choisit le meilleur matériel débloqué.
export const PRESETS = [
  { id: 'gardon', name: 'Gardon au ver', desc: 'Flotteur léger, fil fin, petit hameçon, appât près du fond.' },
  { id: 'perche', name: 'Perche au ver', desc: 'Le montage du débutant : flotteur 2 g bien plombé, hameçon n°12.' },
  { id: 'cuillere', name: 'Cuillère', desc: 'Leurre à lancer et à ramener : perches, truites, brochets.' },
  { id: 'vif', name: 'Brochet au vif', desc: 'Alevin vivant sous un gros flotteur, bas de ligne acier.' },
  { id: 'mouche', name: 'Truite à la mouche', desc: 'Bombette pour le poids, mouche au bout d\'un long bas de ligne.' },
  { id: 'carpe', name: 'Carpe au fond', desc: 'Plomb posé au fond, maïs ou bouillette, fil solide : surveille le scion, la nuit surtout.' },
  { id: 'chevesne', name: 'Chevesne à l\'asticot', desc: 'Flotteur léger, fil fin, asticots juste sous la surface.' }
];

export function presetRig(id, level, gift) {
  const has = (k, v) => unlocked(k, v, level, gift);
  const bestRod = (pref) => pref.find((r) => has('rod', r)) || 'bambou';
  const bestReel = (pref) => pref.find((r) => has('reel', r)) || 'r2500';
  const bestLine = (pref, reel) => pref.find((d) => has('line', d) && (!reel || REELS[reel].k / (d * d) >= 100)) || 0.18;
  const r = { ...DEFAULT_RIG };
  if (id === 'gardon') Object.assign(r, { rod: 'bambou', reel: bestReel(['r1000', 'r2500']), line: 0.14, mode: 'flotteur', float: 1, lead: 0.9, depth: 4, leader: 'fluoro', hook: 16, bait: 'ver' });
  else if (id === 'perche') Object.assign(r, { rod: 'bambou', reel: 'r2500', line: 0.18, mode: 'flotteur', float: 2, lead: 1.8, depth: 3, leader: 'fluoro', hook: 12, bait: 'ver' });
  else if (id === 'cuillere') {
    if (!has('mode', 'leurre')) return null;
    const rod = bestRod(['lancer', 'bambou']);
    Object.assign(r, { rod, reel: 'r2500', line: 0.18, mode: 'leurre', spoon: has('spoon', 2) && rod === 'lancer' ? 2 : 1, leader: has('leader', 'acier') ? 'acier' : 'aucun' });
  } else if (id === 'vif') {
    if (!has('bait', 'alevin')) return null;
    const rod = bestRod(['carbone', 'lancer', 'bambou']);
    const fl = has('float', 8) && rod === 'carbone' ? 8 : 4;
    const reel = bestReel(['r4000', 'r2500']);
    Object.assign(r, { rod, reel, line: bestLine([0.28, 0.22], reel), mode: 'flotteur', float: fl, lead: fl * 0.9, depth: 2.5, leader: 'acier', hook: 4, bait: 'alevin' });
  } else if (id === 'mouche') {
    if (!has('mode', 'bombette')) return null;
    Object.assign(r, { rod: bestRod(['lancer', 'bambou']), reel: 'r2500', line: 0.18, mode: 'bombette', bombette: 12, leader: 'fluoro' });
  } else if (id === 'carpe') {
    if (!has('mode', 'fond')) return null;
    const rod = bestRod(['feeder', 'carbone', 'lancer']);
    const reel = bestReel(['r6000', 'r4000', 'r2500']);
    Object.assign(r, { rod, reel, line: bestLine([0.35, 0.28, 0.22], reel), mode: 'fond', plomb: has('plomb', 40) && rod !== 'lancer' ? 40 : 20,
      leader: 'fluoro', hook: 8, bait: has('bait', 'bouillette') ? 'bouillette' : 'mais' });
    if (r.bait === 'bouillette' && has('hook', 4)) r.hook = 4;
  } else if (id === 'chevesne') {
    if (!has('bait', 'asticot')) return null;
    Object.assign(r, { rod: 'bambou', reel: bestReel(['r1000', 'r2500']), line: 0.14, mode: 'flotteur', float: 1, lead: 0.9, depth: 0.8, leader: 'fluoro', hook: 16, bait: 'asticot' });
  } else return null;
  if (r.rod === 'bambou' && r.mode === 'bombette') r.bombette = 6;
  const a = analyze(r);
  r.drag = Math.round(a.strength * 0.32 * 10) / 10;
  return r;
}

// Remplace ce qui n'est pas (ou plus) débloqué par du matériel de base.
export function sanitize(rig, level, gift) {
  const r = { ...DEFAULT_RIG, ...(rig || {}) };
  const has = (k, v) => unlocked(k, v, level, gift);
  if (!RODS[r.rod] || !has('rod', r.rod)) r.rod = 'bambou';
  if (!REELS[r.reel] || !has('reel', r.reel)) r.reel = 'r2500';
  if (!has('line', r.line)) r.line = 0.18;
  if (!MODES[r.mode] || !has('mode', r.mode)) r.mode = 'flotteur';
  if (!has('float', r.float)) r.float = 2;
  if (!has('hook', r.hook)) r.hook = 12;
  if (!LEADERS[r.leader] || !has('leader', r.leader)) r.leader = 'fluoro';
  if (!has('spoon', r.spoon)) r.spoon = 1;
  if (!has('bombette', r.bombette) || !BOMBETTES.some((b) => b.g === r.bombette)) r.bombette = 12;
  if (!PLOMBS.some((p) => p.g === r.plomb) || !has('plomb', r.plomb)) r.plomb = 20;
  if (!has('bait', r.bait)) r.bait = 'ver';
  // un appât qui ne va pas avec la technique : on prend le plus proche
  if (r.mode === 'fond' && !MODE_BAITS.fond.includes(r.bait)) r.bait = 'ver';
  if (r.mode === 'flotteur' && !MODE_BAITS.flotteur.includes(r.bait)) r.bait = has('bait', 'mais') ? 'mais' : 'ver';
  r.lead = Math.max(0, Math.min(12, +r.lead || 0));
  r.depth = Math.max(0.3, Math.min(8, +r.depth || 3));
  r.drag = Math.max(0.2, Math.min(REELS[r.reel].maxDrag, +r.drag || 1));
  return r;
}

// ---------- emplacements de la canne ----------
// Chaque pièce se monte sur un emplacement. « term » est le bout de ligne : flotteur, plomb de fond,
// cuillère ou bombette (c'est lui qui donne la technique). Une pièce se monte après celle dont elle dépend.
export const PARTS = ['rod', 'reel', 'line', 'term', 'hook', 'bait'];
export const NEEDS = { rod: null, reel: 'rod', line: 'reel', term: 'line', leader: 'line', hook: 'term', bait: 'hook', lead: 'term', depth: 'term', drag: 'reel' };
export const naturalBait = (mode) => mode === 'flotteur' || mode === 'fond';
export const requiredParts = (mode) => (naturalBait(mode) ? PARTS : PARTS.slice(0, 4));
const TERM_NAME = { flotteur: 'le flotteur', fond: 'le plomb', leurre: 'la cuillère', bombette: 'la bombette' };
const PART_NAME = { rod: 'la canne', reel: 'le moulinet', line: 'le fil', leader: 'le bas de ligne', hook: 'l\'hameçon', bait: 'l\'appât', lead: 'la plombée', depth: 'la profondeur', drag: 'le frein' };
export const partName = (p, mode) => (p === 'term' ? TERM_NAME[mode] || 'le bout de ligne' : PART_NAME[p]);
export const listFr = (a) => (a.length < 2 ? a[0] || '' : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1]);

export function baitOf(rig) {
  return rig.mode === 'leurre' ? 'cuillere' : rig.mode === 'bombette' ? 'mouche' : rig.bait;
}

export function summary(rig) {
  if (rig.mode === 'leurre') return `Cuillère n°${rig.spoon} · ${fmtMm(rig.line)}`;
  if (rig.mode === 'bombette') return `Bombette ${rig.bombette} g · mouche · ${fmtMm(rig.line)}`;
  if (rig.mode === 'fond') return `Fond ${rig.plomb} g · ${BAIT_NAME[rig.bait].toLowerCase()} · ${fmtMm(rig.line)}`;
  return `Flotteur ${rig.float} g · ${BAIT_NAME[rig.bait].toLowerCase()} · ${fmtMm(rig.line)}`;
}

// ---------- analyse du montage ----------
export function analyze(rig, ctx = {}) {
  const rod = RODS[rig.rod], reel = REELS[rig.reel];
  const mode = rig.mode;
  const bait = baitOf(rig);
  const float = mode === 'flotteur';
  const fond = mode === 'fond';
  const tipSens = TIP_SENS[rig.rod] ?? 1;
  const mainKg = lineKg(rig.line);
  const leaderD = rig.leader === 'fluoro' ? Math.max(0.12, Math.round((rig.line - 0.02) * 100) / 100) : rig.line;
  const leaderKg = rig.leader === 'acier' ? LEADERS.acier.kg : lineKg(leaderD);
  const strength = Math.min(mainKg, leaderKg);
  const weakest = leaderKg < mainKg ? 'leader' : 'line';

  // poids à lancer et distance
  let castW;
  if (float) castW = rig.float + rig.lead + BAIT_W[rig.bait];
  else if (fond) castW = rig.plomb + BAIT_W[rig.bait];
  else if (mode === 'leurre') castW = SPOONS.find((s) => s.n === rig.spoon).g;
  else castW = rig.bombette + 0.2;
  const [c0, c1] = rod.cw;
  let castFactor = 1;
  if (castW < c0) castFactor = 0.4 + 0.6 * castW / c0;
  else if (castW > c1) castFactor = Math.max(0.55, 1 - (castW / c1 - 1) * 0.9);
  const overload = castW > c1 * 1.2;
  const lineFactor = 1.12 - (rig.line - 0.14) * 1.4;
  const wFactor = 0.85 + 0.25 * Math.min(1, Math.max(0, (castW - c0) / (c1 - c0)));
  const castDist = rod.cast * castFactor * lineFactor * wFactor;

  // flotteur et plombée
  let balance = null;
  if (float) {
    const ratio = rig.lead / rig.float;
    const state = ratio > 1.04 ? 'coule' : ratio >= 0.85 ? 'parfait' : ratio >= 0.6 ? 'moyen' : 'sous';
    balance = {
      ratio, state,
      sens: { parfait: 1, moyen: 0.6, sous: 0.3, coule: 0 }[state],
      window: { parfait: 1.15, moyen: 0.9, sous: 0.65, coule: 0.5 }[state],
      nibble: { parfait: 1.25, moyen: 0.7, sous: 0.3, coule: 0 }[state]
    };
  }

  // frein : glisse à partir de « slip » sur la jauge de tension (1 = rupture)
  const dragRatio = rig.drag / strength;
  const slip = Math.max(0.35, Math.min(1.3, 0.3 + 1.45 * dragRatio));
  const capacity = Math.round(reel.k / (rig.line * rig.line));

  // discrétion (fil fin, bas de ligne) : compte surtout pour les poissons méfiants
  let discretion = 1.18 - (rig.line - 0.14) * 1.6;
  if (rig.leader === 'fluoro') discretion += 0.08;
  if (rig.leader === 'acier') discretion -= 0.3;
  if (float && rig.float > 2) discretion -= 0.03 * (rig.float - 2);
  const hookSize = float || fond ? HOOKS.find((h) => h.n === rig.hook).size : null;
  const steel = rig.leader === 'acier';

  const a = {
    rig, rod, reel, mode, bait, float, fond, tipSens, mainKg, leaderD, leaderKg, strength, weakest,
    castW, castFactor, castDist, overload, balance, dragRatio, slip, capacity,
    discretion, hookSize, steel, checks: []
  };
  a.scores = {
    dist: Math.min(1, (castDist + 4) / 44),
    solid: Math.min(1, strength / 13),
    discret: Math.max(0, Math.min(1, (discretion - 0.6) / 0.7)),
    sens: float ? balance.sens : fond ? Math.min(1, tipSens / 1.8) : null
  };
  a.checks = advise(a, ctx);
  a.ok = !a.checks.some((c) => c.lvl === 'bad');
  return a;
}

// Effet du montage sur l'attrait pour une espèce (multiplie ses chances de mordre).
// waterDepth : profondeur du fond là où est l'appât.
export function speciesMod(a, sp, waterDepth) {
  let m = 1;
  // méfiance : fil gros ou acier visibles
  m *= Math.max(0.25, Math.min(1.4, 1 + (a.discretion - 1) * (sp.shy ?? 0.5) * 1.6));
  if (a.float || a.fond) {
    // hameçon trop gros pour sa bouche
    const [h0, h1] = sp.hook || [1, 4];
    if (a.hookSize > h1) m *= Math.pow(0.3, a.hookSize - h1);
    // un vif sur un petit hameçon tient mal ; une bouillette sur un petit hameçon aussi
    if ((a.bait === 'alevin' || a.bait === 'bouillette') && a.hookSize < 3) m *= 0.5;
    // couche d'eau où pêche l'appât (0 surface … 1 fond)
    const wd = Math.max(0.3, waterDepth);
    const rel = a.fond ? 1 : Math.min(a.rig.depth, wd) / wd;
    const c = sp.layer ?? 0.5;
    m *= Math.max(0.12, Math.exp(-Math.pow((rel - c) / 0.38, 2)));
    if (a.float && a.balance.state === 'sous') m *= 0.8;          // le poisson sent la résistance du flotteur
  } else if (a.mode === 'leurre') {
    // grosse cuillère : moins de petits poissons, plus de brochets
    const f = { brochet: [0.6, 1, 1.5], perche: [1.2, 1, 0.75], truite: [1.1, 1, 0.8], gardon: [1.3, 1, 0.5] }[sp.id];
    if (f) m *= f[a.rig.spoon - 1];
  }
  return m;
}

// Risque de décrochage en combat si l'hameçon est trop petit pour le poisson (par seconde, en rush).
export function unhookRisk(a, sp) {
  if (!a.float && !a.fond) return 0;
  const h0 = (sp.hook || [1, 4])[0];
  return a.hookSize < h0 ? 0.07 * (h0 - a.hookSize) : 0;
}

// ---------- conseils ----------
function advise(a, ctx) {
  const out = [];
  const r = a.rig, rod = a.rod;
  const add = (lvl, title, text, key) => out.push({ lvl, title, text, key });
  const range = `${rod.cw[0]} à ${rod.cw[1]} g`;

  // poids à lancer
  if (a.castW < rod.cw[0]) add('warn', 'Trop léger pour la canne', `Ton montage pèse ${fmtG(a.castW)} et ta canne lance de ${range} : elle ne se charge pas, tu lanceras court. Prends plus lourd, ou une canne plus légère.`, 'rod');
  else if (a.overload) add('bad', 'Trop lourd pour la canne', `${fmtG(a.castW)} pour une canne de ${range} : au lancer, le montage risque de casser et de partir. Allège-le ou prends une canne plus puissante.`, 'rod');
  else if (a.castW > rod.cw[1]) add('warn', 'Un peu lourd pour la canne', `${fmtG(a.castW)} pour une canne de ${range} : ça passe, mais tu lances moins bien.`, 'rod');
  else add('ok', 'Poids à lancer', `${fmtG(a.castW)}, dans la puissance de ta canne (${range}) : elle se plie bien et lance loin.`, 'rod');

  // flotteur
  if (a.float) {
    const b = a.balance, lo = f1(r.float * 0.85), hi = f1(r.float);
    if (b.state === 'parfait') add('ok', 'Flotteur bien équilibré', `${fmtG(r.lead)} de plomb pour un flotteur de ${r.float} g : seule l'antenne dépasse. Le poisson ne sent rien et la moindre touche se voit.`, 'lead');
    else if (b.state === 'moyen') add('warn', 'Flotteur un peu léger', `Il dépasse trop de l'eau : ajoute du plomb. Vise 85 à 100 % de sa portance, soit ${lo} à ${hi} g.`, 'lead');
    else if (b.state === 'sous') add('warn', 'Pas assez plombé', `Avec ${fmtG(r.lead)}, le flotteur se couche : les touches se voient mal et le poisson sent la résistance. Vise ${lo} à ${hi} g.`, 'lead');
    else add('bad', 'Trop plombé : il coule !', `${fmtG(r.lead)} de plomb pour un flotteur de ${r.float} g : il va couler. Enlève du plomb, vise ${lo} à ${hi} g.`, 'lead');
    if (r.bait === 'alevin' && r.float < 4) add('bad', 'Flotteur trop petit pour un vif', 'Un alevin vivant tire sur le flotteur et l\'entraîne sous l\'eau. Il faut au moins 4 g.', 'float');
  }

  // frein
  const pct = Math.round(a.dragRatio * 100);
  const ideal = f1(a.strength / 3);
  const weak = a.weakest === 'leader' ? `ton bas de ligne (${fmtKgS(a.strength)}), le maillon le plus faible` : `ton fil (${fmtKgS(a.strength)})`;
  if (a.dragRatio > 0.45) add(a.dragRatio > 0.6 ? 'bad' : 'warn', 'Frein trop serré', `Frein à ${fmtKgS(r.drag)}, ${pct} % de ${weak} : sur un départ, le fil cassera avant que le frein glisse. Règle-le vers ${ideal} kg (un tiers).`, 'drag');
  else if (a.dragRatio < 0.18) add('warn', 'Frein trop desserré', `Frein à ${fmtKgS(r.drag)} seulement : le poisson prendra du fil sans arrêt et tu ne le ramèneras pas. Règle-le vers ${ideal} kg (un tiers de ${weak}).`, 'drag');
  else add('ok', 'Frein bien réglé', `${fmtKgS(r.drag)}, environ un tiers de ${weak} : le fil glisse avant de casser.`, 'drag');
  if (r.drag > rod.maxDrag + 0.05) add('warn', 'Frein trop fort pour la canne', `Ta canne supporte environ ${fmtKgS(rod.maxDrag)} de frein : au-delà, elle peut casser sur un gros poisson.`, 'drag');

  // bobine
  if (a.capacity < 100) add('warn', 'Peu de fil sur la bobine', `Ton ${a.reel.name.toLowerCase()} ne contient que ${a.capacity} m de ${fmtMm(r.line)} : un gros poisson peut vider la bobine. Prends un moulinet plus gros ou un fil plus fin.`, 'reel');
  else add('ok', 'Fil sur la bobine', `Ton ${a.reel.name.toLowerCase()} contient environ ${a.capacity} m de ${fmtMm(r.line)} : assez pour les longs départs.`, 'reel');

  // bas de ligne
  const predator = a.bait === 'alevin' || a.mode === 'leurre';
  if (r.leader === 'acier') {
    if (predator) add('ok', 'Bas de ligne acier', 'Les dents du brochet ne peuvent pas le couper. Les poissons méfiants le voient un peu, mais pour les carnassiers c\'est le bon choix.', 'leader');
    else add('warn', 'Acier inutile ici', 'Le bas de ligne acier sert contre les dents du brochet. Avec un ver ou une mouche, les poissons méfiants le voient et mordent moins.', 'leader');
  } else {
    if (predator) add('warn', 'Pas de bas de ligne acier', 'Si un brochet attaque, il peut couper ton fil avec ses dents. Un bas de ligne acier règle le problème.', 'leader');
    if (r.leader === 'fluoro') add('ok', 'Bas de ligne fin', `Un fluoro de ${fmtMm(a.leaderD)}, plus fin que le corps de ligne : plus discret, et si tu accroches au fond tu ne perds que lui.`, 'leader');
    else if (!predator) add('warn', 'Sans bas de ligne', 'Ça marche, mais un bas de ligne un peu plus fin que le corps de ligne rend ton montage plus discret et protège ton fil.', 'leader');
  }

  // hameçon et appât
  if (a.float || a.fond) {
    const n = r.hook, hs = a.hookSize;
    if (r.bait === 'ver') {
      if (hs >= 4) add('warn', 'Hameçon trop gros pour un ver', `Le n°${n} est fait pour les vifs : gardons et perches n'arriveront pas à le prendre. Un n°12 ou n°16 ira mieux.`, 'hook');
      else add('ok', 'Hameçon', `N°${n} avec un ver : ${n >= 16 ? 'idéal pour les gardons' : n >= 12 ? 'parfait pour perches et gardons' : 'pour les belles perches, truites et tanches'}. Plus le numéro est grand, plus l'hameçon est petit.`, 'hook');
    } else if (r.bait === 'asticot') {
      if (hs >= 3) add('warn', 'Hameçon trop gros pour des asticots', `Les asticots sont petits : sur un n°${n}, ils meurent et les poissons voient le fer. Prends un n°16 ou un n°12.`, 'hook');
      else add('ok', 'Hameçon', `N°${n} avec deux ou trois asticots piqués par la tête : gardons, chevesnes et truites adorent.`, 'hook');
    } else if (r.bait === 'mais') {
      if (hs <= 1) add('warn', 'Hameçon trop petit pour le maïs', 'Un grain de maïs cache la pointe d\'un n°16 : le poisson se pique mal. Prends un n°12 ou un n°8.', 'hook');
      else add('ok', 'Hameçon', `N°${n} avec deux grains de maïs : carpes, tanches et gros gardons en raffolent.`, 'hook');
    } else if (r.bait === 'bouillette') {
      if (hs < 3) add('warn', 'Hameçon trop petit pour une bouillette', 'Une bouillette, c\'est gros : il faut un n°8 ou un n°4 pour bien piquer une carpe.', 'hook');
      else add('ok', 'Hameçon', `N°${n} avec la bouillette montée sur un « cheveu » : l'hameçon reste libre et se plante tout seul quand la carpe part.`, 'hook');
      if (r.line < 0.26) add('warn', 'Fil fin pour la carpe', 'Une carpe peut dépasser 10 kg et partir très loin : prends au moins du 0,28 mm et un gros moulinet.', 'line');
    } else {
      if (hs < 3) add('warn', 'Hameçon trop petit pour un vif', `Le n°${n} tient mal l'alevin et pique mal un brochet. Prends un n°4.`, 'hook');
      else add('ok', 'Hameçon', `N°${n} pour un vif : il tient l'alevin et pique bien dans la gueule d'un brochet.`, 'hook');
      if (ctx.vifs !== undefined && ctx.vifs <= 0) add('bad', 'Seau à vifs vide', 'Garde des petits gardons ou de petites perches (moins de 200 g) : ils deviennent des alevins pour pêcher au vif.', 'bait');
      if (r.line < 0.22) add('warn', 'Fil fin pour le brochet', 'Pour le brochet, prends au moins du 0,22 mm.', 'line');
    }
    if (a.float) add('info', 'Profondeur', `Ton appât pêche à ${f1(r.depth)} m sous le flotteur. Au bout du ponton, le fond est vers 4 à 7 m. Après chaque lancer, la profondeur du fond s'affiche : règle-toi dessus.`, 'depth');
    else {
      add('info', 'Pêche au fond', `Le plomb de ${r.plomb} g pose l'appât sur le fond. Après le lancer, la ligne se tend : surveille le scion, le bout de la canne. De petites tapes : le poisson goûte. S'il se plie franchement : ferre !`, 'plomb');
      if (a.tipSens < 1) add('warn', 'Scion peu sensible', 'Ta canne est raide : les touches se verront à peine sur le scion. La canne feeder a un scion fin et fluo fait pour ça.', 'rod');
      else if (a.tipSens >= 1.5) add('ok', 'Scion sensible', 'Le scion fluo de la feeder plie à la moindre touche : tu verras même les poissons méfiants.', 'rod');
    }
  } else if (a.mode === 'leurre') {
    add('info', 'Cuillère', 'Lance, puis mouline doucement : la palette tourne et brille. Plus tu moulines lentement, plus elle descend.', 'spoon');
  } else {
    add('info', 'Bombette', 'La bombette est une petite bulle remplie d\'eau : elle donne le poids pour lancer la mouche, qui reste légère et flotte au bout du bas de ligne.', 'bombette');
  }
  return out;
}
