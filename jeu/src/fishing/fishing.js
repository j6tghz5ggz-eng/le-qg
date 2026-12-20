// Partie de pêche : états de la ligne, lancer, touches, ferrage, combat, prise et gobages.
//
// États : off (canne rangée) → ready (canne en main) → charging (on arme) → flying (le bouchon vole)
//         → waiting (ligne à l'eau) → fight (poisson ferré) → landing → caught (fiche) → ready
//         retrieve : on ramène la ligne sans poisson.
import * as THREE from 'three';
import { G } from '../input.js';
import { BAITS, speciesWeights, pickSpecies, rollFish, timeFactor, SPECIES_BY_ID } from './species.js';
import { RODS, DEFAULT_RIG, analyze, baitOf, speciesMod, unhookRisk, f1, partName, listFr } from './tackle.js';
import { Fight } from './fight.js';
import { Tackle } from './rod.js';
import { makeFish } from './fishmesh.js';
import { WaterFX } from './effects.js';
import { NET_KG } from '../gear.js';

const HANG = 0.55;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Fishing {
  constructor({ scene, camera, player, field, audio, progress, sky }) {
    Object.assign(this, { scene, camera, player, field, audio, progress, sky });
    this.tackle = new Tackle(camera, scene);
    this.fx = new WaterFX(scene);
    this.state = 'off';
    this.listeners = [];
    this.term = new THREE.Vector3();
    this.termVel = new THREE.Vector3();
    this.termPrev = new THREE.Vector3();
    this.flight = null;
    this.plan = null;
    this.scare = 0;
    this.fight = null;
    this.fish = null;
    this.fishMesh = null;
    this.rises = [];
    this.riseClock = 3;
    this.leanMouse = 0;
    this.leanKeys = 0;
    this.lean = 0;
    this.holding = false;
    this.chargeT = 0;
    this.power = 0;
    this.reelT = 0;           // temps de moulinage continu (leurre)
    this.stateT = 0;
    this.time = 0;
    this.exposure = 1;
    this.tuto = null;         // réglages imposés par le tutoriel
    this.lastCast = null;
    this.result = null;
    this.zoom = 0;
    this.stats = { reelGain: 0, counterT: 0, high: false, relaxed: false, lureT: 0 };
    this.sinkT = 0;           // flotteur trop plombé : il coule
    this.tremble = 0;         // le pêcheur a froid : la canne tremble, les lancers partent de travers
    this.noRodHere = null;    // () => texte si on ne peut pas sortir la canne ici (dans le chalet)
    this.setRig(progress.d.rig, false);
    player.lookHook = (dx) => this._lookHook(dx);
    this._v = new THREE.Vector3();
  }

  on(fn) { this.listeners.push(fn); }
  emit(name, data) { for (const f of this.listeners) f(name, data); }

  get rod() { return RODS[this.rodId]; }
  get bait() { return BAITS[this.baitId]; }
  get busy() { return !['off', 'ready'].includes(this.state); }

  // Monte la ligne : canne, moulinet, fil, flotteur, plombée… (voir tackle.js).
  setRig(rig, save = true, force = false) {
    if (this.busy && this.gear && !force) return false;
    const r = this.progress.setRig(rig, save);
    const prevBait = this.baitId;
    this.rig = r;
    this.gear = analyze(r, { vifs: this.progress.d.vifs });
    this.rodId = r.rod;
    this.baitId = baitOf(r);
    this.tackle.setBait(this.baitId);
    this.tackle.setRig(r);
    if (prevBait !== undefined && prevBait !== this.baitId) this.emit('bait', this.baitId);
    this.emit('gear');
    return true;
  }

  // Montage de départ (tutoriel, nouvelle partie) : flotteur 2 g, ver, hameçon n°12.
  useStarterRig() {
    if (this.busy) return false;
    this.progress.setOff([], false);
    return this.setRig({ ...DEFAULT_RIG, rod: this.progress.has('rod', this.rig.rod) ? this.rig.rod : 'bambou' });
  }

  // Porte-cannes : prendre en main une autre canne (ligne ramenée seulement).
  selectSetup(i) {
    if (this.busy) return false;
    const r = this.progress.selectSetup(i);
    if (this.state === 'ready' && this.progress.setup.off.includes('rod')) { this._set('off'); this.emit('rod', false); }
    this.setRig(r, true);
    return true;
  }

  // Ce qui manque pour pêcher avec la canne en main (null si elle est prête).
  notReady() {
    const miss = this.progress.missing();
    if (!miss.length) return null;
    if (miss.includes('rod')) return { text: 'Ce porte-canne est vide : monte une canne dans l\'atelier', html: `Ce porte-canne est vide : monte une canne dans l'atelier ${G('bag')}` };
    const what = listFr(miss.map((p) => partName(p, this.rig.mode)));
    return { text: `Canne pas prête : il manque ${what}`, html: `Canne pas prête : il manque ${what}. Finis le montage dans l'atelier ${G('bag')}` };
  }

  refreshGear() { this.gear = analyze(this.rig, { vifs: this.progress.d.vifs }); }

  _set(state) {
    this.state = state;
    this.stateT = 0;
    this.player.frozen = !['off', 'ready'].includes(state);
    this.player.leftIsAction = state !== 'off';
    this.emit('state', state);
  }

  _lookHook(dx) {
    if (this.state !== 'fight') return false;
    this.leanMouse = THREE.MathUtils.clamp(this.leanMouse + dx * 0.0045, -1, 1);
    return true;
  }

  // ---------- commandes ----------
  toggleRod() {
    if (this.state === 'off') {
      if (this.progress.setup.off.includes('rod')) { this.emit('toast', { ...this.notReady(), kind: 'warn', dur: 3.5 }); return; }
      const no = this.noRodHere && this.noRodHere();
      if (no) { this.emit('toast', { text: no, kind: 'info', dur: 3 }); return; }
      this.tackle.setVisible(true);
      this.tackle.pose.lift = 1;
      this.term.copy(this.tackle.tip);
      this.termPrev.copy(this.term);
      this._set('ready');
      this.emit('rod', true);
      return;
    }
    if (this.state === 'ready') {
      this._set('off');
      this.emit('rod', false);
      return;
    }
    this.emit('toast', { text: 'Ramène d\'abord ta ligne', html: `Ramène d'abord ta ligne ${G('reel')}`, kind: 'info' });
  }

  press() {
    this.holding = true;
    const s = this.state;
    if (s === 'off') { this.emit('toast', { text: 'Sors d\'abord ta canne', html: `Sors d'abord ta canne ${G('rod')}`, kind: 'info' }); return; }
    if (s === 'ready') {
      const nr = this.notReady();
      if (nr) { this.emit('toast', { ...nr, kind: 'warn', dur: 4 }); return; }
      if (this.baitId === 'alevin' && this.progress.d.vifs <= 0) {
        this.emit('toast', { text: 'Ton seau à vifs est vide ! Garde de petits gardons ou de petites perches, ou change de montage dans l\'atelier.', kind: 'warn', dur: 4 });
        return;
      }
      this.chargeT = 0; this.power = 0;
      this._set('charging');
      this.emit('charge');
      return;
    }
    if (s === 'waiting') {
      if (this.plan && this.plan.phase === 'take') { this._hook(); return; }
      if (this.plan && this.plan.phase === 'run') { this._early('Trop tôt ! Le brochet n\'avait pas encore avalé le vif. Attends que le flotteur plonge.'); return; }
      if (this.plan) { this._early(); return; }
      if (this.baitId !== 'cuillere' && this.stateT < 0.5) return;
      // ferrage dans le vide : petit coup de canne
      this.tackle.target.pitch = 1.05; this.tackle.target.fast = true;
      setTimeout(() => { this.tackle.target.fast = false; }, 120);
    }
  }

  release() {
    this.holding = false;
    if (this.state === 'charging') this._cast();
  }

  reelIn() {
    if (this.state === 'caught') { this.decide(false); return; }
    if (this.state === 'waiting') { this.plan = null; this._set('retrieve'); }
  }

  // ---------- lancer ----------
  _cast() {
    const p = this.power;
    if (p < 0.06 || this.chargeT < 0.18) { this._set('ready'); return; }
    const yaw = this.player.yaw, pitch = this.player.pitch;
    const g0 = this.gear;
    // montage trop lourd pour la canne : un lancer appuyé le fait casser
    if (g0.overload && p > 0.8 && !this.tuto) {
      this.audio.whoosh(p);
      this.audio.snap();
      if (this.baitId === 'alevin') this.progress.useVif();
      this.tackle.target.pitch = 0.2; this.tackle.target.fast = true;
      setTimeout(() => { this.tackle.target.fast = false; }, 200);
      this._set('ready');
      this.emit('snapoff');
      this.emit('toast', { text: `Crac ! ${f1(g0.castW)} g, c'est trop lourd pour ta canne (${g0.rod.cw[0]} à ${g0.rod.cw[1]} g) : le montage est parti. Allège-le dans l'atelier, ou lance plus doucement.`, kind: 'warn', dur: 5 });
      return;
    }
    const maxD = g0.castDist;
    let dist = (4 + p * maxD) * THREE.MathUtils.clamp(1 + pitch * 0.7, 0.55, 1.25);
    // mains glacées : le lancer part de travers et moins loin
    const tr = this.tuto ? 0 : this.tremble;
    dist *= 1 - tr * 0.18 * Math.random();
    const side = (Math.random() - 0.5) * (0.06 + 0.32 * tr) * dist;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    const to = new THREE.Vector3(
      this.player.pos.x + fx * dist + fz * side, 0,
      this.player.pos.z + fz * dist - fx * side);
    const g = this.field.sample(to.x, to.z);
    to.y = Math.max(0, g);
    const from = this.tackle.tip.clone();
    this.flight = { from, to, t: 0, T: 0.55 + dist * 0.028, H: 1.2 + dist * 0.16, power: p, dist };
    this.tackle.target.pitch = 0.2; this.tackle.target.fast = true;
    this.audio.whoosh(p);
    this._set('flying');
  }

  _land() {
    const f = this.flight;
    this.term.copy(f.to);
    const depth = -this.field.sample(f.to.x, f.to.z);
    const nearRise = this._nearRise(f.to);
    const info = { ok: depth >= 0.35, dist: f.dist, depth, nearRise, pos: f.to.clone(), power: f.power };
    this.lastCast = info;
    if (depth < 0) {
      info.reason = 'land';
      this.emit('toast', { text: 'Raté : ton lancer a fini sur la berge. Vise l\'eau !', kind: 'warn' });
      this._set('retrieve');
    } else if (depth < 0.35) {
      info.reason = 'shallow';
      this.audio.plop(0.15, f.dist);
      this.fx.ring(f.to.x, f.to.z, 0.25);
      this.emit('toast', { text: 'Pas assez d\'eau ici : lance plus loin, là où c\'est profond.', kind: 'warn' });
      this._set('retrieve');
    } else {
      this.audio.plop(this.gear.fond ? 0.45 : this.baitId === 'cuillere' ? 0.35 : this.baitId === 'mouche' ? 0.05 : 0.22, f.dist);
      this.fx.ring(f.to.x, f.to.z, this.baitId === 'mouche' ? 0.15 : 0.32);
      if (this.baitId !== 'mouche') this.fx.splash(f.to.x, f.to.z, 6, 0.4);
      this.plan = null;
      this.reelT = 0;
      this.sinkT = 0;
      this._set('waiting');
      this.tackle.target.fast = false;
      if (this.gear.fond) {
        // le plomb file au fond : la ligne se tend, on surveille le scion
        this.term.y = -depth + 0.04;
        if (!this.tuto) this.emit('toast', { text: `Sonde : ${f1(depth)} m d'eau · plomb posé au fond. Surveille le scion !`, kind: 'info', dur: 3.2 });
      }
      // la sonde : profondeur du fond et de l'appât
      if (this.gear.float && !this.tuto) {
        const r = this.rig, bottom = r.depth >= depth - 0.05;
        const lying = this.gear.balance.state === 'sous' ? ' · flotteur couché : ajoute du plomb' : '';
        this.emit('toast', { text: `Sonde : ${f1(depth)} m d'eau · appât à ${f1(Math.min(r.depth, depth))} m${bottom ? ', posé sur le fond' : ''}${lying}`, kind: lying ? 'warn' : 'info', dur: lying ? 4.2 : 3.2 });
      }
    }
    this.emit('cast', info);
  }

  // ---------- touches ----------
  _nearRise(p, maxAge = 25) {
    const now = this.time;
    return this.rises.some((r) => now - r.t < maxAge && Math.hypot(r.x - p.x, r.z - p.z) < 7);
  }

  _plan(forced) {
    const depth = Math.max(0, -this.field.sample(this.term.x, this.term.z));
    let sp, fish;
    if (forced) {
      sp = SPECIES_BY_ID[forced.sp];
      fish = { sp, kg: forced.kg, cm: Math.cbrt(100 * forced.kg * 1000 / sp.K) };
    } else {
      const w = speciesWeights(this.baitId, depth, this.sky.dir.y, this._nearRise(this.term), this._mod(depth));
      sp = pickSpecies(w, Math.random());
      if (!sp) return null;
      // un vif attire les gros poissons
      const r1 = this.baitId === 'alevin' ? Math.pow(Math.random(), 0.6) : Math.random();
      fish = { sp, ...rollFish(sp, r1, Math.random()) };
    }
    const natural = (this.gear.float || this.gear.fond) && this.baitId !== 'alevin';
    const nb = natural ? (forced ? forced.nibbles : sp.nibbles[0] + Math.floor(Math.random() * (sp.nibbles[1] - sp.nibbles[0] + 1))) : 0;
    const bal = this.gear.balance;
    let win = sp.window * (this.baitId === 'mouche' ? 0.85 : 1) * (bal ? bal.window : 1);
    if (this.gear.fond) win = sp.window * (0.85 + 0.25 * this.gear.tipSens);
    if (this.baitId === 'alevin') win = 2.4;
    return {
      fish, nibbles: nb, phase: 'gap', t: forced ? forced.delay : 0.3 + Math.random() * 0.6,
      window: forced ? forced.window : win, forced: !!forced
    };
  }

  // effet du montage sur chaque espèce (discrétion, hameçon, couche d'eau…)
  _mod(depth) {
    const g = this.gear;
    return (sp) => speciesMod(g, sp, depth);
  }

  _biteRate() {
    const b = this.baitId;
    const depth = Math.max(0, -this.field.sample(this.term.x, this.term.z));
    const near = this._nearRise(this.term);
    if (this.gear.balance && this.gear.balance.state === 'coule') return 0;
    const w = speciesWeights(b, depth, this.sky.dir.y, near, this._mod(depth)).reduce((a, c) => a + c, 0);
    const base = { ver: 1 / 11, asticot: 1 / 10, mais: 1 / 12, bouillette: 1 / 15, cuillere: 1 / 8, alevin: 1 / 10 }[b] || 1 / 13;
    let rate = base * timeFactor(this.sky.dir.y) * THREE.MathUtils.clamp(w, 0.15, 1.4);
    if (near) rate *= b === 'mouche' ? 2.6 : 1.7;
    if (this.scare > 0) rate *= 0.12;
    return rate;
  }

  _early(msg) {
    this.plan = null;
    this.scare = 5;
    this.audio.chime('fail');
    this.emit('early');
    this.emit('toast', { text: msg || 'Trop tôt ! Le poisson a eu peur. Attends que le bouchon s\'enfonce.', kind: 'warn', dur: msg ? 3.6 : 2.6 });
  }

  _hook() {
    const fish = this.plan.fish;
    const forced = this.plan.forced;
    this.plan = null;
    const dist = Math.max(4, Math.hypot(this.term.x - this.player.pos.x, this.term.z - this.player.pos.z));
    const g = this.gear;
    let opts;
    if (forced && this.tuto) opts = this.tuto.fightOpts || {};
    else {
      // brochet sans bas de ligne acier : ses dents peuvent couper le fil
      const cutP = fish.sp.id === 'brochet' && !g.steel ? Math.max(0.35, 0.75 - (g.rig.line - 0.14) * 1.5) : 0;
      opts = { cut: Math.random() < cutP, unhookRisk: unhookRisk(g, fish.sp) };
    }
    const gear = { line: g.strength * 0.75, reel: g.reel.speed, spool: Math.max(30, g.capacity * 0.55), slip: g.slip };
    this.fight = new Fight(fish, gear, dist, Math.random, opts);
    this.fish = fish;
    this.fishBaseYaw = Math.atan2(this.term.x - this.player.pos.x, this.term.z - this.player.pos.z);
    this.fishPos = this.term.clone();
    this.fishPos.y = -0.4;
    this.fishHeading = this.fishBaseYaw;
    if (this.fishMesh) this._dropFish();
    this.fishMesh = makeFish(fish.sp);
    this.fishMesh.scale.setScalar(fish.cm / 100);
    this.scene.add(this.fishMesh);
    this.leanMouse = 0;
    this.stats = { reelGain: 0, counterT: 0, high: false, relaxed: false, lureT: this.stats.lureT };
    this.tackle.target.pitch = 1.25; this.tackle.target.fast = true;
    setTimeout(() => { this.tackle.target.fast = false; }, 150);
    this.fx.splash(this.term.x, this.term.z, 10, 0.6);
    this.fx.ring(this.term.x, this.term.z, 0.5);
    this.audio.plop(0.5, dist);
    this._set('fight');
    this.emit('hook', fish);
    this.netUsed = false;
    if (!this.tuto && fish.kg >= NET_KG && !this.progress.carries('epuisette')) {
      clearTimeout(this._netWarn);
      this._netWarn = setTimeout(() => {
        if (this.state === 'fight' && this.fish === fish) this.emit('toast', { text: 'Gros poisson ! Sans épuisette, il faudra le sortir à la main : ça peut casser au dernier moment.', kind: 'info', dur: 4 });
      }, 1600);
    }
  }

  _dropFish() {
    if (!this.fishMesh) return;
    this.fishMesh.parent && this.fishMesh.parent.remove(this.fishMesh);
    this.fishMesh.material.dispose();
    this.fishMesh = null;
  }

  // ---------- après la prise ----------
  decide(keep) {
    if (this.state !== 'caught' || this.decided) return;
    this.decided = true;
    const res = this.progress.addCatch(this.fish, keep, { bait: this.baitId, mode: this.rig.mode, sunY: this.sky.dir.y, keepnet: this.progress.carries('bourriche') });
    this.refreshGear();
    this.result = { keep, ...res };
    this.audio.chime(res.levelUp ? 'level' : 'step');
    this.emit('decided', { fish: this.fish, ...this.result });
    this.releaseAnim = { t: 0, keep };
  }

  preview(fish) {
    const j = this.progress.d.journal[fish.sp.id];
    return { newSpecies: !j || j.n === 0, record: !!j && j.n > 0 && fish.kg > j.kg, keepnet: this.progress.carries('bourriche') && !this.progress.keepnetFull };
  }

  // ---------- gobages ----------
  _updateRises(dt) {
    const now = this.time;
    this.rises = this.rises.filter((r) => now - r.t < 30);
    this.riseClock -= dt;
    const t = this.tuto && this.tuto.riseAt;
    if (this.riseClock > 0) return;
    if (t) {
      this._rise(t.x + (Math.random() - 0.5) * 1.5, t.z + (Math.random() - 0.5) * 1.5);
      this.riseClock = 3.5 + Math.random() * 1.5;
      return;
    }
    const tf = timeFactor(this.sky.dir.y);
    this.riseClock = (5 + Math.random() * 10) / tf;
    const a = this.player.yaw + (Math.random() - 0.5) * 2.4;
    const d = 9 + Math.random() * 32;
    const x = this.player.pos.x - Math.sin(a) * d, z = this.player.pos.z - Math.cos(a) * d;
    if (this.field.sample(x, z) > -1) return;
    this._rise(x, z);
  }

  _rise(x, z) {
    this.rises.push({ x, z, t: this.time });
    this.fx.ring(x, z, 0.38);
    this.fx.ring(x, z, 0.22, 0.25);
    this.fx.splash(x, z, 4, 0.3);
    const d = Math.hypot(x - this.player.pos.x, z - this.player.pos.z);
    if (d < 45) this.audio.plop(0.12, d);
    this.emit('rise', { x, z });
  }

  // ---------- image par image ----------
  update(dt) {
    this.time += dt;
    this.stateT += dt;
    this.scare = Math.max(0, this.scare - dt);
    this._updateRises(dt);
    this.fx.update(dt);

    const tk = this.tackle, P = this.player;
    const s = this.state;
    const tgt = tk.target;
    const keysLean = this.leanKeys;
    this.leanMouse *= Math.exp(-dt * 0.5);
    this.lean = THREE.MathUtils.clamp(this.leanMouse + keysLean, -1, 1);

    // pose de la canne selon l'état
    tgt.lift = s === 'off' ? 1 : s === 'caught' ? 0.55 : 0;
    tgt.roll = -0.12;
    tgt.yaw = 0.02;
    let reeling = false;
    if (s === 'ready') { tgt.pitch = 0.5 + Math.sin(this.time * 1.3) * 0.015; tk.bendTarget = 0.04; }
    if (s === 'charging') {
      this.chargeT += dt;
      const ph = (this.chargeT / 0.85) % 2;
      this.power = ph < 1 ? ph : 2 - ph;
      tgt.pitch = 1.45 + this.power * 0.2; tk.bendTarget = 0.05;
    }
    if (s === 'flying' || s === 'retrieve') { if (this.stateT > 0.25) tgt.pitch = 0.45; tk.bendTarget = s === 'retrieve' ? 0.12 : 0.02; }
    if (s === 'waiting') {
      if (this.gear.fond) { tgt.pitch = this.holding ? 0.22 : 0.3; tgt.yaw = 0.05; tk.bendTarget = 0.1; }
      else {
        tgt.pitch = this.holding && this.baitId === 'cuillere' ? 0.35 : 0.48;
        tk.bendTarget = this.plan && this.plan.phase === 'take' ? 0.35 : 0.05;
      }
    }
    // pêche au fond : le scion tremble au vent, tape quand le poisson goûte, plonge quand il prend
    let nod = 0;
    if (s === 'waiting' && this.gear.fond && !this.holding) {
      const sens = this.gear.tipSens, pl = this.plan;
      nod = 0.012 * sens * Math.sin(this.time * 1.7) * (0.6 + 0.4 * Math.sin(this.time * 0.37));
      if (pl && pl.phase === 'nibble') nod += 0.1 * sens * Math.sin((0.35 - pl.t) / 0.35 * Math.PI);
      if (pl && pl.phase === 'take') nod += 0.3 * sens * Math.min(1, (pl.window - pl.t) / 0.3) * (0.85 + 0.15 * Math.sin(this.time * 14));
    }
    tk.tipNod += (nod - tk.tipNod) * (1 - Math.exp(-dt * 18));
    if (s === 'fight') {
      const f = this.fight;
      tgt.pitch = 0.62; tgt.yaw = -0.02 + this.lean * 0.5; tgt.roll = -0.12 + this.lean * 0.25;
      tk.bendTarget = 0.12 + f.tension * 1.2;
      tk.shake = Math.max(0, f.tension - 0.82) * 0.8 + (f.slipping ? 0.15 : 0) + this.tremble * 0.25;
    } else tk.shake = this.tremble * (s === 'charging' ? 0.6 : 0.35);
    if (s === 'landing') { tgt.pitch = 1.0; tk.bendTarget = 0.5; }
    tk.bailOpen = s === 'charging' || (s === 'flying' && this.stateT < this.flight.T - 0.05);
    if (s === 'off' && tk.pose.lift > 0.97 && tk.visible) tk.setVisible(false);

    // ----- états
    if (s === 'flying') {
      const f = this.flight;
      f.t += dt;
      const u = Math.min(1, f.t / f.T);
      this.term.lerpVectors(f.from, f.to, u);
      this.term.y += f.H * 4 * u * (1 - u);
      if (u >= 1) this._land();
    } else if (s === 'waiting') {
      this._updateWaiting(dt);
      reeling = this.holding && !this.plan;
    } else if (s === 'retrieve') {
      const dx = P.pos.x - this.term.x, dz = P.pos.z - this.term.z, d = Math.hypot(dx, dz);
      const sp = 7 * dt;
      this.term.x += dx / d * Math.min(sp, d); this.term.z += dz / d * Math.min(sp, d);
      this.term.y = Math.max(0, this.field.sample(this.term.x, this.term.z)) + 0.01;
      reeling = true;
      if (d < 2.6) { this.termPrev.copy(this.term); this._set('ready'); this.emit('retrieved'); }
    } else if (s === 'fight') {
      reeling = this._updateFight(dt);
    } else if (s === 'landing') {
      this._updateLanding(dt);
    } else if (s === 'caught') {
      this._updateCaught(dt);
    }
    // la nuit, la frontale éclaire le poisson qu'on sort de l'eau
    const lampU = (s === 'landing' || s === 'caught') && this.fishMesh ? this.fishMesh.userData.anim.uLamp : null;
    if (this._lampU && this._lampU !== lampU) this._lampU.value = 0;
    if (lampU) lampU.value = 0.4 * THREE.MathUtils.smoothstep(-this.sky.dir.y, -0.03, 0.1);
    this._lampU = lampU;

    this.audio.reel(reeling ? (s === 'retrieve' ? 1 : 0.6) : 0);
    this.audio.drag(s === 'fight' && this.fight && this.fight.slipping, 1);

    // canne + fil
    P.camera.updateMatrixWorld(true);
    const tip = tk.updateRod(dt, reeling);
    if (['off', 'ready', 'charging'].includes(this.state)) this._hang(dt, tip);
    this._drawLine();
    this._placeTerminal(dt);

    const zoomT = ['waiting', 'fight', 'charging', 'flying'].includes(this.state) ? 1 : 0;
    this.zoom += (zoomT - this.zoom) * (1 - Math.exp(-dt * 2));
  }

  _hang(dt, tip) {
    // pendule (intégration de Verlet) : le bouchon pend au bout du scion et se balance
    const p = this.term, prev = this.termPrev;
    const vx = (p.x - prev.x) * 0.98, vy = (p.y - prev.y) * 0.98, vz = (p.z - prev.z) * 0.98;
    prev.copy(p);
    p.x += vx; p.y += vy - 9.8 * dt * dt; p.z += vz;
    const d = this._v.subVectors(p, tip);
    const l = d.length();
    if (l > 3) { p.copy(tip); p.y -= HANG; prev.copy(p); }
    else if (l > HANG) p.copy(tip).addScaledVector(d, HANG / l);
    this.termVel.subVectors(p, prev).divideScalar(Math.max(dt, 1e-3));
  }

  _updateWaiting(dt) {
    const P = this.player, b = this.baitId;
    const depth = -this.field.sample(this.term.x, this.term.z);
    const plan = this.plan;
    const moving = this.holding && !plan;
    // flotteur trop plombé : il coule, aucune touche possible
    const bal = this.gear.balance;
    if (bal && bal.state === 'coule' && !moving) {
      const t0 = this.sinkT;
      this.sinkT += dt;
      if (t0 < 1.6 && this.sinkT >= 1.6) {
        this.emit('toast', { text: 'Ton flotteur a coulé : trop de plomb pour lui ! Ramène ta ligne et allège la plombée dans l\'atelier de montage.', kind: 'warn', dur: 5 });
        this.emit('sunk');
      }
    }
    // vif : l'alevin bouge sous le flotteur
    if (b === 'alevin' && !moving && (!plan || plan.phase === 'gap')) {
      this.term.x += Math.sin(this.time * 0.7) * Math.sin(this.time * 1.9) * dt * 0.12;
      this.term.z += Math.cos(this.time * 0.53) * Math.sin(this.time * 1.3) * dt * 0.12;
    }
    if (moving) {
      const dx = P.pos.x - this.term.x, dz = P.pos.z - this.term.z, d = Math.hypot(dx, dz);
      const sp = (b === 'cuillere' ? 1.2 : 1.5) * dt;
      this.term.x += dx / d * sp; this.term.z += dz / d * sp;
      this.reelT += dt;
      if (b === 'cuillere') this.stats.lureT += dt;
      if (d < 2.6 || depth < 0.2) { this.termPrev.copy(this.term); this._set('ready'); this.emit('retrieved'); return; }
    } else this.reelT = 0;

    // profondeur du leurre / position du bouchon
    if (this.gear.fond) this.term.y = -Math.max(0, depth) + 0.04;
    if (b === 'cuillere') {
      const deep = -Math.min(Math.max(0.3, depth - 0.3), 2.5);
      const ty = moving ? -0.45 : deep;
      this.term.y += (ty - this.term.y) * (1 - Math.exp(-dt * (moving ? 1.5 : 0.45)));
    }

    // déclenche une touche
    const forced = this.tuto && this.tuto.forcedBite;
    if (!plan) {
      const allowed = b === 'cuillere' ? this.reelT > 0.6 : !moving && this.stateT > (this.gear.fond ? 1.6 : 1.2);
      if (forced && this.stateT > 0.5 && !moving) this.plan = this._plan(forced);
      else if (!forced && allowed && Math.random() < this._biteRate() * dt) this.plan = this._plan(null);
      return;
    }
    plan.t -= dt;
    if (plan.phase === 'gap' && plan.t <= 0 && b === 'alevin' && !plan.ran) {
      // le brochet saisit le vif en travers et part avec : on attend qu'il l'avale
      plan.ran = true;
      plan.phase = 'run'; plan.t = 1.8 + Math.random() * 1.2;
      const a = Math.random() * Math.PI * 2;
      plan.dir = { x: Math.cos(a), z: Math.sin(a) };
      this.progress.useVif();
      this.refreshGear();
      this.audio.tick();
      this.fx.ring(this.term.x, this.term.z, 0.3);
      this.emit('run');
      this.emit('toast', { text: 'Le flotteur part sur le côté… Un carnassier a pris le vif. Attends qu\'il plonge !', kind: 'info', dur: plan.t });
      return;
    }
    if (plan.phase === 'run') {
      this.term.x += plan.dir.x * dt * 0.5; this.term.z += plan.dir.z * dt * 0.5;
      if (plan.t > 0) return;
      plan.t = 0; plan.phase = 'gap';
    }
    if (plan.phase === 'gap' && plan.t <= 0) {
      if (plan.nibbles > 0) {
        plan.phase = 'nibble'; plan.t = 0.35; plan.nibbles--;
        if (this.gear.fond) this.audio.bell(0.35);
        else { this.audio.tick(); this.fx.ring(this.term.x, this.term.z, 0.12); }
        this.emit('nibble');
      } else {
        plan.phase = 'take'; plan.t = plan.window;
        this.audio.chime('bite');
        if (b === 'mouche') { this.fx.ring(this.term.x, this.term.z, 0.4); this.fx.splash(this.term.x, this.term.z, 8, 0.45); this.audio.plop(0.3, 12); }
        else if (this.gear.float) { this.fx.ring(this.term.x, this.term.z, 0.3); this.audio.plop(0.15, 12); }
        else if (this.gear.fond) { this.audio.bell(1); if (plan.fish.sp.fight > 0.9) this.audio.tick(); }
        else this.audio.tick();
        this.emit('bite', plan.fish);
        const big = this.gear.fond && (plan.fish.sp.id === 'carpe' || plan.fish.sp.id === 'reine');
        const txt = b === 'cuillere' ? 'Ça tape ! Ferre !' : big ? 'Départ ! Le scion plonge : ferre !' : this.gear.fond ? 'Le scion plonge ! Ferre !' : 'Touche ! Ferre !';
        this.emit('toast', { text: txt, kind: 'bite', dur: plan.window });
      }
    } else if (plan.phase === 'nibble' && plan.t <= 0) {
      plan.phase = 'gap'; plan.t = 0.7 + Math.random() * 1.1;
    } else if (plan.phase === 'take' && plan.t <= 0) {
      this.plan = null;
      this.scare = 2;
      this.emit('late');
      this.emit('toast', { text: 'Trop tard : il a recraché l\'appât. Ferre dès que ça mord !', kind: 'warn' });
    }
  }

  _updateFight(dt) {
    const f = this.fight, P = this.player;
    const reel = this.holding;
    const D0 = f.D;
    f.step(dt, { reel, lean: this.lean });
    if (reel && f.D < D0) this.stats.reelGain += D0 - f.D;
    if (f.counter > 0.4) this.stats.counterT += dt;
    if (f.tension > 0.82) this.stats.high = true;
    if (this.stats.high && f.tension < 0.6) this.stats.relaxed = true;
    for (const e of f.events) {
      if (e === 'jump') { this.fx.splash(this.fishPos.x, this.fishPos.z, 14, 0.9); this.fx.ring(this.fishPos.x, this.fishPos.z, 0.6); this.audio.plop(0.7, f.D); this.emit('jump'); }
      if (e === 'splash') { this.fx.splash(this.fishPos.x, this.fishPos.z, 16, 1); this.fx.ring(this.fishPos.x, this.fishPos.z, 0.7); this.audio.plop(0.9, f.D); }
      if (e === 'nearbreak' || e === 'nearslack' || e === 'nearsnag') this.emit('near', e);
    }

    // position et nage du poisson
    const ang = this.fishBaseYaw + f.side * 0.55 * Math.min(1, 10 / Math.max(f.D, 4));
    const nx = P.pos.x + Math.sin(ang) * f.D, nz = P.pos.z + Math.cos(ang) * f.D;
    let ny;
    if (f.jumpT > 0) {
      const u = 1 - f.jumpT;
      ny = Math.sin(Math.PI * u) * (0.45 + 0.25 * Math.cbrt(f.kg));
    } else {
      ny = -THREE.MathUtils.lerp(0.25, 1.3, f.stam) * THREE.MathUtils.smoothstep(f.D, 3, 9) - 0.15;
      ny = Math.max(ny, Math.min(-0.15, this.field.sample(nx, nz) + 0.3));
    }
    const vx = (nx - this.fishPos.x) / Math.max(dt, 1e-3), vz = (nz - this.fishPos.z) / Math.max(dt, 1e-3);
    if (Math.hypot(vx, vz) > 0.25) this.fishHeading += wrap(Math.atan2(vx, vz) - this.fishHeading) * (1 - Math.exp(-dt * 4));
    this.fishPos.set(nx, ny, nz);
    const m = this.fishMesh, a = m.userData.anim;
    m.position.copy(this.fishPos);
    m.rotation.set(f.jumpT > 0 ? -Math.cos(Math.PI * (1 - f.jumpT)) * 0.9 : 0, this.fishHeading, f.jumpT > 0 ? 0.5 : 0, 'YXZ');
    a.uSwim.value += dt * (f.mode === 'rush' ? 16 : f.jumpT > 0 ? 20 : 8);
    a.uAmp.value = f.mode === 'rush' || f.jumpT > 0 ? 1 : 0.55;
    a.uBend.value = f.jumpT > 0 ? Math.sin(this.time * 18) * 0.6 : 0;

    // la caméra suit le poisson
    const want = Math.atan2(-(nx - P.pos.x), -(nz - P.pos.z));
    P.yaw += wrap(want - P.yaw) * (1 - Math.exp(-dt * 1.4));
    const wantPitch = Math.max(-0.32, -Math.atan2(P.camera.position.y - 0.2, Math.max(f.D, 2)) + 0.04);
    P.pitch += (wantPitch - P.pitch) * (1 - Math.exp(-dt * 0.8));

    if (f.result) {
      // sortir un gros poisson sans épuisette : le fil peut casser ou l'hameçon lâcher au dernier moment
      if (f.result === 'landed' && !this.tuto && this.fish.kg >= NET_KG) {
        if (this.progress.carries('epuisette')) this.netUsed = true;
        else {
          const high = this.player.pos.y > 0.6 && this.field.sample(this.player.pos.x, this.player.pos.z) < 0.6;  // ponton : il faut le soulever
          const p = Math.min(0.8, 0.35 + (this.fish.kg - NET_KG) * 0.12 + (high ? 0.1 : 0));
          if (Math.random() < p) {
            f.result = 'nonet';
            f.reason = `Trop lourd pour le sortir à la main (${f1(this.fish.kg)} kg) : il s'est décroché au dernier moment. Avec l'épuisette, il était à toi !`;
          } else this.emit('toast', { text: 'Ouf, sorti à la main ! Pour les gros poissons, emporte l\'épuisette (coffre du chalet).', kind: 'info', dur: 3.5 });
        }
      }
      if (f.result === 'landed') {
        this._set('landing');
        this.landT = 0;
        this.landFrom = this.camera.worldToLocal(m.position.clone());
        this.camera.add(m);
        m.position.copy(this.landFrom);
        this.fx.splash(nx, nz, 18, 1); this.fx.ring(nx, nz, 0.6);
        this.audio.plop(0.8, 4);
      } else {
        const lost = this.fish;
        if (f.result === 'nonet') this.audio.plop(0.7, 3); else this.audio.snap();
        this.audio.chime('fail');
        this.emit('toast', { text: f.reason, kind: 'warn', dur: 4.5 });
        this.emit('lost', { result: f.result, fish: lost });
        this._dropFish();
        this.fight = null;
        if (f.result === 'unhook' || f.result === 'nonet') {
          this.term.set(nx, 0, nz);
          this._set('retrieve');
        } else {
          this._set('ready');
          this.term.copy(this.tackle.tip);
          this.termPrev.copy(this.term);
        }
      }
    }
    return reel && !f.slack;
  }

  // Où tenir le poisson devant la caméra : à côté de la fiche (à droite sur ordinateur,
  // en bas sur téléphone), assez loin pour qu'il tienne entier à l'écran.
  _holdPos() {
    const out = this._hold || (this._hold = new THREE.Vector3());
    const W = window.innerWidth || 960, H = window.innerHeight || 540;
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2), tanH = tanV * W / H;
    const L = this.fish ? this.fish.cm / 100 : 0.3;
    const bottomCard = W <= 700 && H > W;                    // téléphone en portrait : fiche en bas
    const shortLand = W > H && H < 560 && document.body.classList.contains('touch'); // téléphone à l'horizontale : fiche compacte
    const cardW = bottomCard ? 0 : shortLand ? Math.min(300, W * 0.42) + 24 : Math.min(360, W * 0.45);
    const cardH = bottomCard ? Math.min(360, H * 0.45) : 0;
    const freeW = (W - cardW) / W, freeH = (H - cardH) / H;
    const d = Math.max(0.55, L / (2 * 0.78 * tanH * freeW), L * 0.3 / (2 * 0.7 * tanV * freeH));
    const cx = (W - cardW) / 2 / W * 2 - 1;          // centre de la zone libre, en coordonnées écran (-1..1)
    const cy = 1 - (H - cardH) / 2 / H * 2;
    out.set(cx * d * tanH, cy * d * tanV - 0.06, -d);
    return out;
  }

  _updateLanding(dt) {
    this.landT += dt / 1.1;
    const u = Math.min(1, this.landT), m = this.fishMesh;
    const e = u * u * (3 - 2 * u);
    m.position.lerpVectors(this.landFrom, this._holdPos(), e);
    m.position.y += Math.sin(Math.PI * u) * 0.5;
    m.rotation.set(0, Math.PI / 2, 0.2 * (1 - e));
    const a = m.userData.anim;
    a.uSwim.value += dt * 18; a.uAmp.value = 1;
    if (u >= 1) {
      this.fight = null;
      this.decided = false;
      this.result = null;
      this._set('caught');
      this.audio.chime('catch');
      this.emit('landed', { fish: this.fish, ...this.preview(this.fish) });
    }
  }

  _updateCaught(dt) {
    const m = this.fishMesh;
    // on relève doucement la tête pour admirer la prise
    this.player.pitch += (-0.06 - this.player.pitch) * (1 - Math.exp(-dt * 2));
    if (!m) return;
    const a = m.userData.anim;
    const flap = Math.max(0, Math.sin(this.time * 0.9)) ** 8;
    a.uSwim.value += dt * (6 + flap * 20);
    a.uAmp.value = 0.15 + flap * 0.9;
    a.uBend.value = Math.sin(this.time * 0.7) * 0.15;
    if (!this.releaseAnim) {
      const h = this._holdPos();
      m.position.set(h.x, h.y + Math.sin(this.time * 1.4) * 0.01, h.z);
      m.rotation.set(0.05, Math.PI / 2 + Math.sin(this.time * 0.6) * 0.15, 0.08);
      return;
    }
    const r = this.releaseAnim;
    r.t += dt;
    if (r.keep) {
      m.position.y -= dt * 1.4;
      m.rotation.z += dt * 1.5;
    } else {
      m.position.z -= dt * 1.6; m.position.y -= dt * 1.1;
      a.uAmp.value = 1;
    }
    if (r.t > 0.7) {
      if (!r.keep) {
        const w = this.camera.localToWorld(m.position.clone());
        const fwd = this._v.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw));
        const x = this.player.pos.x + fwd.x * 2.5, z = this.player.pos.z + fwd.z * 2.5;
        this.fx.splash(x, z, 12, 0.7); this.fx.ring(x, z, 0.5);
        this.audio.plop(0.5, 3);
        void w;
      }
      this._dropFish();
      this.releaseAnim = null;
      this.fish = null;
      this._set('ready');
      this.term.copy(this.tackle.tip);
      this.termPrev.copy(this.term);
    }
  }

  _drawLine() {
    const tk = this.tackle, s = this.state, p = this.term;
    const tip = tk.tip;
    if (s === 'fight' || s === 'landing') {
      const fp = s === 'fight' ? this.fishPos : this.fishMesh.getWorldPosition(this._v);
      const f = this.fight;
      const slack = f ? f.slack : 0;
      if (fp.y < 0 && s === 'fight') {
        const d = Math.hypot(fp.x - tip.x, fp.z - tip.z);
        const k = Math.min(0.35, -fp.y * 0.9 / Math.max(d, 1));
        const entry = new THREE.Vector3(fp.x + (tip.x - fp.x) * k, 0.004, fp.z + (tip.z - fp.z) * k);
        tk.updateLine(fp, slack > 0 ? Math.min(2.2, 0.3 + slack * 0.8) : 0.02, entry);
      } else tk.updateLine(fp, 0, null);
      return;
    }
    if ((s === 'waiting' || s === 'retrieve') && (this.baitId === 'cuillere' || this.gear.fond) && p.y < -0.05) {
      const d = Math.hypot(p.x - tip.x, p.z - tip.z);
      const k = Math.min(0.5, -p.y * 1.2 / Math.max(d, 1));
      const entry = new THREE.Vector3(p.x + (tip.x - p.x) * k, 0.004, p.z + (tip.z - p.z) * k);
      tk.updateLine(p, this.gear.fond ? 0.01 : 0.05, entry);
      return;
    }
    let sag = 0;
    if (s === 'waiting') sag = Math.hypot(p.x - tip.x, p.z - tip.z) * (this.holding ? 0.02 : 0.09);
    if (s === 'flying') sag = 0.3;
    tk.updateLine(this.state === 'caught' ? tip : p, sag, null);
  }

  _placeTerminal(dt) {
    const tk = this.tackle, s = this.state, p = this.term;
    const hide = s === 'fight' || s === 'landing' || s === 'caught' || s === 'off';
    tk.float.visible = tk.lure.visible = tk.fly.visible = tk.bomb.visible = false;
    if (hide || !tk.visible) return;
    const obj = tk.terminal;
    if (!obj) return;                               // pêche au fond : le plomb est sous l'eau
    obj.visible = true;
    obj.position.copy(p);
    obj.rotation.set(0, 0, 0);
    // au loin, le bouchon et la mouche grossissent un peu pour rester lisibles à l'écran
    const camD = this.camera.position.distanceTo(p);
    const boost = Math.min(3.6, 1 + Math.max(0, camD - 4) * 0.1);
    if (obj === tk.float) {
      let y = p.y;
      const sz = tk.floatSize;                      // gros flotteur = plus gros à l'écran
      obj.scale.setScalar(1.5 * boost * sz);
      if (s === 'waiting') {
        const k0 = boost * sz;
        const bal = this.gear.balance || { state: 'moyen', nibble: 0.7 };
        // bien plombé : seule l'antenne dépasse · pas assez : il se couche · trop : il coule
        const sit = { parfait: -0.042, moyen: -0.006, sous: 0.004, coule: 0 }[bal.state];
        y = (0.008 * Math.sin(this.time * 1.7) + sit) * k0;
        let lay = bal.state === 'sous' ? 1.3 : 0;
        const plan = this.plan;
        if (plan && plan.phase === 'nibble') y -= 0.035 * k0 * bal.nibble * Math.sin((0.35 - plan.t) / 0.35 * Math.PI);
        if (plan && plan.phase === 'run') {
          y -= 0.03 * k0;
          lay = Math.max(lay * 0.5, 0.35 + Math.sin(this.time * 9) * 0.08);
        }
        if (plan && plan.phase === 'take') {
          const k = Math.min(1, (plan.window - plan.t) / (bal.state === 'sous' ? 0.6 : 0.25));
          y -= 0.22 * k0 * k;
          lay *= 1 - k;
          p.x += Math.sin(this.time * 3) * dt * 0.15;
        }
        if (bal.state === 'coule') y = -Math.min(0.6, this.sinkT * 0.22) * k0 - 0.04 * k0;
        obj.rotation.z = Math.sin(this.time * 1.1) * 0.06 + lay;
        obj.position.y = y;
      } else if (s !== 'flying') {
        obj.rotation.z = THREE.MathUtils.clamp((this.termVel.x) * 0.2, -0.6, 0.6);
      }
      tk.floatBase.value = obj.position.y;
      obj.material.emissiveIntensity = 0.55 / Math.max(this.exposure, 0.2);
    } else if (obj === tk.lure) {
      tk.blade.rotation.z += dt * (s === 'waiting' && this.holding ? 30 : s === 'flying' ? 20 : 2);
      obj.rotation.y = this.player.yaw;
    } else if (obj === tk.fly) {
      obj.scale.setScalar(1.7 * boost);
      if (s === 'waiting') {
        obj.position.y = this.plan && this.plan.phase === 'take' ? -0.08 : 0.004;
      }
      obj.children[1].material.emissiveIntensity = 0.3 / Math.max(this.exposure, 0.2);
      // la bombette flotte 1,5 m avant la mouche, côté pêcheur
      const bm = tk.bomb;
      bm.visible = true;
      const P = this.player.pos, dx = P.x - p.x, dz = P.z - p.z, d = Math.max(0.01, Math.hypot(dx, dz));
      const off = s === 'flying' ? 0.25 : Math.min(1.5, d * 0.4);
      bm.position.set(p.x + dx / d * off, s === 'flying' ? p.y + 0.05 : 0.002, p.z + dz / d * off);
      bm.scale.setScalar(boost * tk.bombSize);
    }
  }
}
