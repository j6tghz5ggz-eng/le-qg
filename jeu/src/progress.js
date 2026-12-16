// Progression du pêcheur, gardée dans le navigateur : carnet, records, XP, niveaux, défis, tutoriel.
import { SPECIES, SPECIES_BY_ID, BAITS, RODS, LEVELS, levelOf, CHALLENGES } from './fishing/species.js';

const KEY = 'lac-peche-v1';

function fresh() {
  return {
    xp: 0, journal: {}, kept: 0, released: 0, catches: 0,
    bait: 'ver', rod: 'bambou', gift: false, challenges: {},
    tuto: 0, tutoDone: false, log: []
  };
}

export class Progress {
  constructor() {
    this.d = fresh();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) Object.assign(this.d, JSON.parse(raw));
    } catch (e) { /* stockage indisponible : la partie n'est pas sauvegardée */ }
  }

  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* ignore */ }
  }

  get level() { return levelOf(this.d.xp); }
  get xpLevelStart() { return LEVELS[this.level - 1]; }
  get xpNext() { return LEVELS[this.level] ?? null; }

  hasBait(id) { return id === 'ver' || (id === 'cuillere' && (this.d.gift || this.level >= BAITS.cuillere.level)) || (id === 'mouche' && this.level >= BAITS.mouche.level); }
  hasRod(id) { return this.level >= RODS[id].level; }

  unlockedSet() {
    return new Set([...Object.keys(BAITS).filter((b) => this.hasBait(b)), ...Object.keys(RODS).filter((r) => this.hasRod(r))]);
  }

  // Enregistre une prise. Renvoie le détail affiché sur la fiche.
  addCatch(fish, kept, ctx) {
    const d = this.d, sp = fish.sp;
    const before = this.unlockedSet(), lvlBefore = this.level;
    const j = d.journal[sp.id] || (d.journal[sp.id] = { n: 0, kg: 0, cm: 0 });
    const newSpecies = j.n === 0;
    const record = !newSpecies && fish.kg > j.kg;
    j.n++;
    if (fish.kg > j.kg) { j.kg = fish.kg; j.cm = fish.cm; }
    d.catches++;
    if (kept) d.kept++; else d.released++;
    let xp = sp.xp * (0.6 + 0.8 * (fish.kg - sp.min) / (sp.max - sp.min));
    if (newSpecies) xp *= 1.5;
    if (record) xp *= 1.3;
    if (!kept) xp *= 1.25;
    xp = Math.max(1, Math.round(xp));
    d.xp += xp;

    // défis
    const done = [];
    const win = (id) => { if (!d.challenges[id]) { d.challenges[id] = true; const c = CHALLENGES.find((cc) => cc.id === id); d.xp += c.xp; done.push(c); } };
    win('first');
    if (fish.kg >= 1) win('kilo');
    if (sp.id === 'brochet' && ctx.bait === 'cuillere') win('pike_spoon');
    if ((sp.id === 'truite' || sp.id === 'doree') && ctx.bait === 'mouche') win('trout_fly');
    if (ctx.sunY < -0.01) win('dusk');
    if (d.released >= 5) win('release5');
    if (['gardon', 'perche', 'truite', 'brochet', 'omble'].every((id) => d.journal[id])) win('all');
    if (sp.id === 'doree') win('legend');

    d.log.unshift({ id: sp.id, kg: +fish.kg.toFixed(3), cm: Math.round(fish.cm), kept });
    d.log.length = Math.min(d.log.length, 12);
    const after = this.unlockedSet();
    const unlocked = [...after].filter((x) => !before.has(x)).map((x) => (BAITS[x] || RODS[x]).name);
    this.save();
    return { xp, newSpecies, record, done, levelUp: this.level > lvlBefore ? this.level : 0, unlocked };
  }

  speciesList() {
    return SPECIES.map((sp) => ({ sp, j: this.d.journal[sp.id] || null }));
  }

  reset() { this.d = fresh(); this.save(); }
}

export { SPECIES_BY_ID };
