// Progression du pêcheur, gardée dans le navigateur : carnet, records, XP, niveaux, défis,
// montage de la canne, seau à vifs et tutoriel.
import { SPECIES, SPECIES_BY_ID, LEVELS, levelOf, CHALLENGES } from './fishing/species.js';
import { DEFAULT_RIG, PARTS, presetRig, sanitize, unlocked, unlockNames, requiredParts } from './fishing/tackle.js';

const KEY = 'lac-peche-v1';
const VIF_MAX = 12;
export const RACK = 3;          // cannes sur le porte-cannes
const emptySetup = () => ({ rig: { ...DEFAULT_RIG }, off: [...PARTS] });

function fresh() {
  return {
    xp: 0, journal: {}, kept: 0, released: 0, catches: 0,
    rig: { ...DEFAULT_RIG }, vifs: 0, vifGift: false, guideDone: false,
    // porte-cannes : chaque canne garde son montage ; off = emplacements vides
    setups: [{ rig: { ...DEFAULT_RIG }, off: [] }, emptySetup(), emptySetup()], active: 0,
    gift: false, challenges: {},
    tuto: 0, tutoDone: false, log: []
  };
}

export class Progress {
  constructor() {
    this.d = fresh();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const old = JSON.parse(raw);
        Object.assign(this.d, old);
        // anciennes sauvegardes : appât et canne choisis dans l'ancien sac → montage équivalent
        if (!old.rig) {
          const preset = old.bait === 'cuillere' ? 'cuillere' : old.bait === 'mouche' ? 'mouche' : 'perche';
          this.d.rig = presetRig(preset, this.level, this.d.gift) || { ...DEFAULT_RIG };
          if (old.rod === 'carbone' && this.level >= 4) this.d.rig.rod = 'carbone';
        }
        // sauvegardes d'avant le porte-cannes : le montage devient la canne 1
        if (!Array.isArray(old.setups)) this.d.setups = null;
      }
    } catch (e) { /* stockage indisponible : la partie n'est pas sauvegardée */ }
    this._setups();
    this._vifGift();
  }

  // Anciennes sauvegardes : le montage devient la canne 1, les deux autres emplacements sont vides.
  _setups() {
    const d = this.d;
    if (!Array.isArray(d.setups) || !d.setups.length) d.setups = [{ rig: d.rig, off: [] }];
    while (d.setups.length < RACK) d.setups.push(emptySetup());
    d.setups.length = RACK;
    d.setups = d.setups.map((s) => ({
      rig: sanitize(s && s.rig, this.level, d.gift),
      off: (s && Array.isArray(s.off) ? s.off : []).filter((p, i, a) => PARTS.includes(p) && a.indexOf(p) === i)
    }));
    d.active = Math.max(0, Math.min(RACK - 1, d.active | 0));
    d.rig = d.setups[d.active].rig;
  }

  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* ignore */ }
  }

  get level() { return levelOf(this.d.xp); }
  get xpLevelStart() { return LEVELS[this.level - 1]; }
  get xpNext() { return LEVELS[this.level] ?? null; }

  has(kind, v) { return unlocked(kind, v, this.level, this.d.gift); }

  // Les alevins arrivent avec un seau de 6 vifs offerts.
  _vifGift() {
    if (!this.d.vifGift && this.has('bait', 'alevin')) { this.d.vifGift = true; this.d.vifs = Math.max(this.d.vifs, 6); return true; }
    return false;
  }

  useVif() {
    if (this.d.vifs <= 0) return false;
    this.d.vifs--;
    this.save();
    return true;
  }

  setRig(rig, save = true) {
    this.d.rig = sanitize(rig, this.level, this.d.gift);
    this.setup.rig = this.d.rig;
    if (save) this.save();
    return this.d.rig;
  }

  // ---------- porte-cannes ----------
  get setup() { return this.d.setups[this.d.active]; }
  // pièces obligatoires qui manquent sur la canne en main
  missing(i = this.d.active) {
    const s = this.d.setups[i];
    return requiredParts(s.rig.mode).filter((p) => s.off.includes(p));
  }
  setOff(off, save = true) {
    this.setup.off = PARTS.filter((p) => off.includes(p));
    if (save) this.save();
  }
  selectSetup(i) {
    this.d.active = Math.max(0, Math.min(RACK - 1, i | 0));
    this.d.rig = this.setup.rig;
    this.save();
    return this.d.rig;
  }

  // Enregistre une prise. Renvoie le détail affiché sur la fiche.
  addCatch(fish, kept, ctx) {
    const d = this.d, sp = fish.sp;
    const before = new Set(unlockNames(this.level, d.gift)), lvlBefore = this.level;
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

    // un petit poisson gardé finit dans le seau à vifs
    let vif = false;
    if (kept && (sp.id === 'gardon' || sp.id === 'perche') && fish.kg <= 0.2 && this.has('bait', 'alevin') && d.vifs < VIF_MAX) {
      d.vifs++; vif = true;
    }

    // défis
    const done = [];
    const win = (id) => { if (!d.challenges[id]) { d.challenges[id] = true; const c = CHALLENGES.find((cc) => cc.id === id); d.xp += c.xp; done.push(c); } };
    win('first');
    if (fish.kg >= 1) win('kilo');
    if (sp.id === 'brochet' && ctx.bait === 'cuillere') win('pike_spoon');
    if (sp.id === 'brochet' && ctx.bait === 'alevin') win('pike_live');
    if ((sp.id === 'truite' || sp.id === 'doree') && ctx.bait === 'mouche') win('trout_fly');
    if (ctx.sunY < -0.01) win('dusk');
    if (d.released >= 5) win('release5');
    if (['gardon', 'perche', 'truite', 'brochet', 'omble'].every((id) => d.journal[id])) win('all');
    if (sp.id === 'doree') win('legend');
    if ((sp.id === 'carpe' || sp.id === 'tanche' || sp.id === 'reine') && ctx.mode === 'fond') win('fond');
    if (fish.kg >= 5) win('heavy');
    if (sp.id === 'lotte') win('night');
    if (sp.id === 'cristivomer') win('deep');
    if (SPECIES.filter((x) => !x.legendary).every((x) => d.journal[x.id])) win('all2');
    if (sp.id === 'reine') win('queen');

    d.log.unshift({ id: sp.id, kg: +fish.kg.toFixed(3), cm: Math.round(fish.cm), kept });
    d.log.length = Math.min(d.log.length, 12);
    const unlocked = unlockNames(this.level, d.gift).filter((x) => !before.has(x));
    const vifGift = this._vifGift();
    this.save();
    return { xp, newSpecies, record, done, levelUp: this.level > lvlBefore ? this.level : 0, unlocked, vif, vifGift, vifs: d.vifs };
  }

  // Défi « Monteur » : guide de l'atelier terminé.
  finishGuide() {
    const d = this.d;
    const first = !d.guideDone;
    const before = new Set(unlockNames(this.level, d.gift)), lvlBefore = this.level;
    d.guideDone = true;
    let c = null;
    if (!d.challenges.rig) { d.challenges.rig = true; c = CHALLENGES.find((cc) => cc.id === 'rig'); d.xp += c.xp; }
    const unlocked = unlockNames(this.level, d.gift).filter((x) => !before.has(x));
    const vifGift = this._vifGift();
    this.save();
    return { first, challenge: c, levelUp: this.level > lvlBefore ? this.level : 0, unlocked, vifGift };
  }

  speciesList() {
    return SPECIES.map((sp) => ({ sp, j: this.d.journal[sp.id] || null }));
  }

  reset() { this.d = fresh(); this.save(); }
}

export { SPECIES_BY_ID };
