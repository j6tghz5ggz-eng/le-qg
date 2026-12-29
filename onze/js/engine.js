// Onze : moteur de match. Physique du ballon, déplacements, gestes, règles et intelligence des équipes.
// Indépendant de l'affichage : les deux moteurs graphiques (2D et 3D) lisent le même état.
import { clamp, rng, FORMATIONS, ovrAt, LINE } from './data.js';
import { planIncident, startIncident, incidentTick, skipIncident, refReply } from './incident.js';
import { kkSetup, kkTick, kkHuman, kkKeeper } from './kicks.js';

export const P = { L: 105, W: 68, HL: 52.5, HW: 34, GW: 7.32, GH: 2.44, BOXD: 16.5, BOXW: 40.32, SIXD: 5.5, SIXW: 18.32, PEN: 11, BR: 0.11 };
const G = 9.81, DT = 1 / 60, TAU = Math.PI * 2;
const hyp = Math.hypot;
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };

// niveaux de difficulté. Côté IA : réaction, bruit dans les choix, imprécision des frappes, écart de notes,
// pressing, envie de tacler, exigence avant de tirer (shoot), gardien (gk), appels en profondeur (runs),
// marquage (mark) et vitesse pour aller sur les ballons libres (chase).
// Côté humain (débutants) : bonus de notes (hb), réussite des tacles (hTk), précision (hErr), fautes sifflées (hFoul).
export const DIFFS = [
  { n: 'Découverte', react: .78, noise: .62, err: 2.3, boost: -21, press: .18, tackle: .14, shoot: .042, gk: 1.75, runs: .25, mark: .3, chase: .74, hb: 7, hTk: .3, hErr: .6, hFoul: .45, hReach: .26 },
  { n: 'Débutant', react: .66, noise: .53, err: 2.2, boost: -18, press: .32, tackle: .28, shoot: .032, gk: 1.62, runs: .45, mark: .45, chase: .82, hb: 4, hTk: .2, hErr: .75, hFoul: .6, hReach: .22 },
  { n: 'Amateur', react: .54, noise: .42, err: 1.7, boost: -12, press: .4, tackle: .36, shoot: .026, gk: 1.38, runs: .6, mark: .52, chase: .86, hb: 3, hTk: .15, hErr: .84, hFoul: .72, hReach: .16 },
  { n: 'Semi-pro', react: .44, noise: .35, err: 1.5, boost: -8, press: .58, tackle: .53, shoot: .02, gk: 1.22, runs: .72, mark: .66, chase: .92, hb: 1, hTk: .08, hErr: .92, hFoul: .85, hReach: .1 },
  { n: 'Pro', react: .32, noise: .24, err: 1.32, boost: -5, press: .77, tackle: .72, shoot: .008, gk: 1.1, runs: .9, mark: .8, chase: .97, hb: 0, hTk: .03, hErr: .97, hFoul: .95, hReach: .05 },
  { n: 'Classe mondiale', react: .24, noise: .17, err: 1.22, boost: -3, press: .95, tackle: .9, shoot: 0, gk: .97, runs: 1.12, mark: .96, chase: 1.04, hb: 0, hTk: 0, hErr: 1, hFoul: 1, hReach: .02 },
  { n: 'Légende', react: .16, noise: .1, err: 1.0, boost: 4, press: 1.08, tackle: 1.04, shoot: -.006, gk: .88, runs: 1.28, mark: 1.05, chase: 1.07, hb: 0, hTk: 0, hErr: 1, hFoul: 1, hReach: 0 }
];
// coéquipiers IA du joueur humain (et matchs entre deux IA) : niveau pro solide, réglages neutres
const MATE_AI = { n: 'Équipiers', react: .17, noise: .12, err: .92, boost: 0, press: 1, tackle: .95, shoot: 0, gk: 1, runs: 1.2, mark: 1.05, chase: 1.05 };
// effet d'un style de jeu : a si le joueur l'a, b sinon ; la version « + » renforce l'écart de 60 %
const tv = (pl, k, a, b) => pl.tr.has(k) ? (pl.tp && pl.tp.has(k) ? b + (a - b) * 1.6 : a) : b;
const TK_T = .18; // délai entre le début du tacle debout et l'arrivée du pied
// estrade de la cérémonie (coordonnées terrain) : largeur, profondeur, hauteur des deux marches
export const CER = { y: -P.HW + 7, w: 9.5, d: 3.4, h1: .32, h2: .64 };
const ACT_DUR = { dive: .9, slide: .75, tackle: .5, fall: .85, bump: .4 };
const ACT_CODES = ['', 'kick', 'tackle', 'slide', 'dive', 'header', 'fall', 'celeb', 'throw', 'skill', 'hold', 'jockey', 'bump', 'protest', 'argue', 'shove', 'pushed', 'restrain', 'down', 'walkoff', 'rise', 'jump', 'stance', 'wjump', 'hug', 'cheer', 'bow', 'claim', 'gthrow', 'lift'];

// consignes criées depuis le banc : durée d'effet (s de jeu, à l'échelle d'un vrai match)
export const SHOUTS = {
  vite: { t: 'Plus vite !', dur: 6 },
  presse: { t: 'Pressez !', dur: 7 },
  centre: { t: 'Centrez !', dur: 6 },
  frappe: { t: 'Frappez !', dur: 5 },
  calme: { t: 'Calmez le jeu !', dur: 7 },
  monte: { t: 'Remontez !', dur: 7 },
  recule: { t: 'Repliez-vous !', dur: 7 },
  allez: { t: 'Allez, on y croit !', dur: 8 }
};
export const SHOUT_KEYS = Object.keys(SHOUTS);
export class Match {
  constructor(cfg) {
    this.cfg = cfg;
    this.r = rng(cfg.seed ?? ((Math.random() * 2 ** 31) | 0));
    this.halfLen = cfg.halfLen || 180;
    this.wx = weatherParams(cfg.weather || 'clair', cfg.seed != null ? rng(cfg.seed * 7 + 3) : Math.random); // tirage à part : la météo ne change pas le reste du match
    // joueurs humains : de 1 à 4 sur le même écran (chacun contrôle un joueur de son équipe ou son pro)
    const us = cfg.users || (cfg.control?.mode === 'none' ? [] : [{ side: cfg.control?.side ?? 0, mode: cfg.control?.mode || 'team', proId: cfg.control?.proId ?? null }]);
    this.users = us.map((u, i) => ({ id: u.id ?? i, side: u.side ?? 0, mode: u.mode || 'team', proId: u.proId ?? null, name: u.name || 'J' + (i + 1), ctrl: null, inp: { mx: 0, my: 0, held: {}, taps: {} }, prevHeld: {}, charge: null, proSent: false, subbed: false }));
    this.coachSide = cfg.coach?.side ?? null; // manager humain sur le bord du terrain
    this.mode = this.users[0]?.mode || 'none'; // team | pro | none (joueur principal)
    this.hs = this.users[0]?.side ?? this.coachSide ?? 0; // équipe humaine principale
    this.proId = this.users[0]?.proId ?? null;
    this.cu = null; // joueur humain en cours de traitement
    this.diff = DIFFS[clamp(cfg.difficulty ?? 4, 0, DIFFS.length - 1)];
    this.assist = cfg.assist ?? 1; // aide aux passes 0..1
    this.autoSwitch = cfg.autoSwitch ?? true;
    // l'arbitre (il n'intervient pas dans le jeu, il suit l'action et montre les cartons)
    this.refP = { x: 0, y: -9, z: 0, vx: 0, vy: 0, face: Math.PI / 2, spd: 0, act: '', actT: 0, actDur: 0, h: 178, id: 97, card: null, skin: 2, hair: 1 };
    this.inc = null;
    // aide pour aller au ballon : 0 aucune, 1 normale (course auto joystick lâché + légère correction), 2 forte
    this.chase = cfg.chase === false ? 0 : cfg.chase === true || cfg.chase == null ? 1 : +cfg.chase;
    this.refMul = [.5, 1, 1.5][clamp(cfg.referee ?? 1, 0, 2)]; // arbitre permissif, normal ou strict
    this.knockout = !!cfg.knockout;
    this.events = [];
    this.log = [];
    this.time = 0; // temps réel du match en secondes (horloge moteur)
    this.acc = 0;
    this.tick = 0;
    this.half = 1;
    this.ht = 0; // temps écoulé dans la mi-temps
    this.added = 0;
    this.extra = false;
    this.ball = { x: 0, y: 0, z: P.BR, vx: 0, vy: 0, vz: 0, spin: 0, owner: null, last: null, lk: null, off: null, passTo: null, passT: 0, hands: false, rx: 0, ry: 0, inNet: false };
    this.teams = [0, 1].map(i => this._mkTeam(cfg[i ? 'away' : 'home'], i));
    this.players = [...this.teams[0].pl, ...this.teams[1].pl];
    this.pred = new Float32Array(61 * 3);
    this.predT = -1;
    this.ctrl = null;
    this.inp = { mx: 0, my: 0, held: {}, taps: {} };
    this.prevHeld = {};
    this.charge = null; // {b, t}
    this.camYaw = 0;
    this.shoot = null; // tirs au but
    this.replay = { buf: new Float32Array(300 * (3 + 22 * 8)), n: 0, head: 0, on: false, f: 0, frames: 0 };
    this.rv = null;
    this.stopTimer = 0;
    this.goalInfo = null;
    // départ décalé (entrée en jeu en carrière)
    const sm = cfg.startMinute || 0;
    if (cfg.startScore) { this.teams[0].score = cfg.startScore[0]; this.teams[1].score = cfg.startScore[1]; }
    if (sm >= 45) { this.half = 2; this.ht = (sm - 45) / 45 * this.halfLen; this.teams.forEach(t => t.dir *= -1); }
    else this.ht = sm / 45 * this.halfLen;
    this.kickTeam = 0;
    this._setCtrlInitial();
    this.phase = 'pre';
    this.stopTimer = 1.2;
    this._setPiece('kickoff', sm >= 45 ? 1 : 0, 0, 0);
  }

  // ---------- construction ----------
  _mkTeam(c, i) {
    const t = {
      i, name: c.name, short: c.short, kit: c.kit, tac: { ...c.tactics }, dir: i === 0 ? 1 : -1,
      score: 0, subsLeft: 5, bench: (c.bench || []).slice(), human: false,
      st: { sh: 0, sot: 0, xg: 0, poss: 0, pa: 0, pc: 0, fo: 0, co: 0, off: 0, yc: 0, rc: 0, sv: 0, tk: 0 },
      pl: [], ai: null, used: new Set()
    };
    t.nu = this.users.filter(u => u.side === i).length;
    t.human = this.users.some(u => u.side === i && u.mode === 'team');
    t.coach = this.coachSide === i;
    t.hasUser = t.nu > 0 || t.coach;
    const anyHuman = this.users.length > 0 || this.coachSide !== null;
    const isCpu = anyHuman && !t.hasUser;
    t.ai = isCpu ? this.diff : MATE_AI;
    t.boost = isCpu ? this.diff.boost : anyHuman && t.hasUser ? this.diff.hb || 0 : 0;
    this._applyFormation(t);
    c.players.forEach((p, k) => t.pl.push(this._mkPl(p, t, k)));
    return t;
  }
  _applyFormation(t) {
    t.slots = FORMATIONS[t.tac.formation].map(([pos, fx, fy]) => ({ pos, fx, fy }));
  }
  _mkPl(p, t, slot) {
    const A = {};
    for (const k in p.a) A[k] = clamp(p.a[k] + t.boost, 1, 99);
    const tr = new Set(p.traits || []), tp = new Set(p.traits2 || []);
    const s = t.slots[slot] || t.slots[t.slots.length - 1];
    const pl = {
      p, id: p.id, ti: t.i, slot, role: s.pos, num: p.num, name: p.ln, A, tr, tp,
      x: 0, y: 0, z: 0, vx: 0, vy: 0, dvx: 0, dvy: 0, face: t.dir > 0 ? 0 : Math.PI, spd: 0,
      st: clamp((p.fit ?? 100) / 100, .4, 1), maxSpd: 5.8 + A.vit * .04, accel: 3.2 + A.acc * .055,
      act: '', actT: 0, actDur: 0, actDir: 0, actH: 0, cd: 0, stun: 0, sprint: false,
      tx: 0, ty: 0, urg: 0, ai: { next: 0, plan: null, run: 0, rx: 0, ry: 0, mark: null, sup: 0, sx: 0, sy: 0 },
      ctrl: false, sent: false, inj: false, yc: 0, queued: null, jockey: false, evade: 0, hold: 0,
      s: { g: 0, a: 0, sh: 0, sot: 0, pa: 0, pc: 0, kp: 0, tk: 0, ic: 0, sv: 0, fo: 0, drb: 0, yc: 0, rc: 0, gc: 0, xg: 0, on: null, off: null, og: 0 },
      skin: p.skin ?? 1, hair: p.hair ?? 0, h: p.h ?? 182
    };
    if (pl.role === 'G') pl.maxSpd = 5.6 + A.vit * .03;
    return pl;
  }
  _setCtrlInitial() {
    // les joueurs créés d'abord : un utilisateur « équipe » ne doit pas leur prendre leur joueur
    for (const u of [...this.users].sort((a, b) => (a.mode === 'pro' ? 0 : 1) - (b.mode === 'pro' ? 0 : 1))) {
      const t = this.teams[u.side];
      let c = null;
      if (u.mode === 'pro') c = t.pl.find(p => p.id === u.proId && !p.ctrl) || null;
      if (!c && u.mode === 'team') c = t.pl.slice().reverse().find(p => !p.ctrl && p.role !== 'G') || null;
      if (c) { u.ctrl = c; c.ctrl = u; }
    }
    this.ctrl = this.users[0]?.ctrl || null;
  }
  // exécute f avec l'état du joueur humain u (contrôles, joueur contrôlé, frappe en charge)
  _withUser(u, f) {
    if (!u) return f();
    if (this.cu && this.cu !== u) { this.cu.ctrl = this.ctrl; this.cu.charge = this.charge; }
    const sv = [this.hs, this.mode, this.inp, this.prevHeld, this.cu];
    this.ctrl = u.ctrl; this.hs = u.side; this.mode = u.mode; this.inp = u.inp; this.prevHeld = u.prevHeld; this.charge = u.charge; this.cu = u;
    try { return f(); } finally {
      u.ctrl = this.ctrl; u.charge = this.charge;
      [this.hs, this.mode, this.inp, this.prevHeld, this.cu] = sv;
      const u0 = this.cu || this.users[0];
      this.ctrl = u0 ? u0.ctrl : null; this.charge = u0 ? u0.charge : null;
    }
  }
  _readB() { const B = {}; for (const k of ['pass', 'shoot', 'through', 'lob', 'sprint', 'skill', 'switch']) B[k] = this._btn(k); return B; }
  _humans() { for (const u of this.users) if (u.ctrl || u.mode === 'team') this._withUser(u, () => this._human()); }
  userOf(pl) { return pl && typeof pl.ctrl === 'object' ? pl.ctrl : null; }

  // ---------- outils ----------
  N(t, x) { return (x * t.dir + P.HL) / P.L; }
  X(t, n) { return (n * P.L - P.HL) * t.dir; }
  opp(t) { return this.teams[1 - t.i]; }
  minute() {
    const base = this.extra ? (this.half === 3 ? 90 : 105) : (this.half === 1 ? 0 : 45);
    const len = this.extra ? 15 : 45;
    const hl = this.extra ? this.halfLen / 3 : this.halfLen;
    return base + this.ht / hl * len;
  }
  clockText() {
    const m = this.minute();
    const end = this.extra ? (this.half === 3 ? 105 : 120) : (this.half === 1 ? 45 : 90);
    if (m >= end) return end + '+' + Math.max(1, Math.ceil(m - end));
    const mm = Math.floor(m), ss = Math.floor((m - mm) * 60);
    return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }
  emit(type, d = {}) {
    d.type = type; d.min = Math.floor(this.minute()) + 1; this.events.push(d);
    // bruit du stade : couvre la voix du coach juste après un but ou une grosse occasion
    const k = { goal: 1, bigshot: .55, save: .45, card: .35, foul: .2 }[type];
    if (k) this.crowd = Math.max(this.crowd || 0, k);
  }
  // ---------- consignes du coach ----------
  // Les joueurs proches du banc entendent bien, les plus éloignés moins (ou pas du tout quand le stade gronde).
  // Crier sans arrêt use l'effet : les joueurs finissent par ne plus écouter.
  benchPos(ti) { return { x: (this.teams[ti].dir > 0 ? -1 : 1) * 7, y: -P.HW - 3 }; }
  shout(ti, key, by = 'coach', target = null) {
    const S = SHOUTS[key], t = this.teams[ti];
    if (!S || !t || this.phase === 'end' || this.phase === 'shootout') return null;
    t.shoutLog = (t.shoutLog || []).filter(x => x > this.time - 25);
    const wear = Math.max(.3, 1 - t.shoutLog.length * .16);
    t.shoutLog.push(this.time);
    const bp = this.benchPos(ti), crowd = this.crowd || 0;
    const losing = t.score < this.opp(t).score;
    const hl = this.halfLen / 2700; // effets proportionnels à la durée réelle choisie
    const heard = [];
    for (const pl of t.pl) {
      if (pl.sent || (target && pl.id !== target)) continue;
      const d = hyp(pl.x - bp.x, pl.y - bp.y);
      let h = clamp(1.2 - d / 48, 0, 1) * (1 - crowd * .65) * wear * (target ? 1.25 : 1);
      if (pl.role === 'G' && key !== 'allez' && key !== 'calme') h *= .4;
      if (h < .12) { heard.push({ id: pl.id, h: 0 }); continue; }
      const boost = key === 'allez' && losing ? 1.35 : 1;
      pl.ord = { k: key, h: Math.min(1, h * boost), from: this.time + .25 + (1 - h) * 1.3, until: this.time + S.dur * 60 * hl * (.55 + .45 * h) };
      heard.push({ id: pl.id, h });
    }
    const n = heard.filter(x => x.h > 0).length;
    this.emit('shout', { ti, key, txt: S.t, by, heard, n, of: heard.length, target });
    return { n, of: heard.length };
  }
  // force d'une consigne pour un joueur (0 si non entendue ou finie) ; un joueur contrôlé par un humain décide seul
  _oh(pl, key) {
    const o = pl.ord;
    if (!o || o.k !== key || pl.ctrl) return 0;
    if (this.time > o.until) { pl.ord = null; return 0; }
    return this.time < o.from ? 0 : o.h;
  }
  // l'IA du banc adverse (ou de l'équipe d'un joueur créé) donne aussi de la voix
  _aiCoach() {
    for (const t of this.teams) {
      if (t.human || t.coach) continue;
      if (this.time < (t.nextShout || 0)) continue;
      t.nextShout = this.time + (40 + this.r() * 60) * this.halfLen / 2700 * 9;
      const m = this.minute(), diff = t.score - this.opp(t).score;
      let k = null;
      if (diff < 0 && m > 60) k = this.r() < .5 ? 'vite' : this.r() < .5 ? 'allez' : 'centre';
      else if (diff > 0 && m > 75) k = this.r() < .6 ? 'calme' : 'recule';
      else if (diff === 0 && m > 70) k = this.r() < .5 ? 'monte' : 'presse';
      else if (this.r() < .35) k = SHOUT_KEYS[Math.floor(this.r() * SHOUT_KEYS.length)];
      if (k) this.shout(t.i, k, 'ia');
    }
  }
  say(txt, kind = '') { this.log.push({ min: Math.min(Math.floor(this.minute()) + 1, this.extra ? 120 : 90 + 9), txt, kind }); this.emit('say', { txt, kind }); }
  active(t) { return t.pl.filter(p => !p.sent); }
  nearestOpp(pl, x = pl.x, y = pl.y) {
    let best = null, bd = 1e9;
    for (const o of this.opp(this.teams[pl.ti]).pl) { if (o.sent) continue; const d = hyp(o.x - x, o.y - y); if (d < bd) { bd = d; best = o; } }
    return [best, bd];
  }
  setInput(inp, uid = 0) {
    const u = this.users[uid];
    if (u) { u.inp = inp; if (uid === 0 && !this.cu) this.inp = inp; }
    else if (uid === 0) this.inp = inp;
  }

  // ---------- boucle ----------
  step(realDt) {
    Object.assign(WX, this.wx); // plusieurs matchs peuvent coexister (intro, fond du menu)
    this.acc += Math.min(realDt, .1);
    while (this.acc >= DT) { this.acc -= DT; this._tick(); }
  }
  _tick() {
    this.tick++;
    const ph = this.phase;
    if (ph === 'half' || ph === 'end') return;
    if (ph === 'replay') { this._replayTick(); return; }
    this.time += DT;
    if (ph === 'var') { this._varTick(); return; }
    if (ph === 'trophy') { this._trophyTick(); return; }
    if (ph === 'incident') { incidentTick(this); this._move(); this._ballPhysics(); this._record(); return; }
    if (ph === 'goal') { for (const pl of this.players) if (pl.act && !pl.sent) { if (/^(celeb|hug|cheer|bow)$/.test(pl.act)) pl.actT += DT; else this._actTick(pl); } this._celebrate(); this._move(); this._ballPhysics(); this._refTick(); this._record(); this.stopTimer -= DT; if (this.stopTimer <= 0) this._afterGoal(); return; }
    if (ph === 'shootout') { this._shootoutTick(); return; }
    // horloge
    if (ph === 'play' || (ph === 'setpiece' && this.sp && this.sp.t < 1.5)) this._clock();
    if (this.phase !== ph && (this.phase === 'half' || this.phase === 'end' || this.phase === 'shootout')) return;
    if (this.tick % 3 === 0 || this.predT < 0) this._predict();
    for (const t of this.teams) if ((this.tick + t.i) % 4 === 0) this._teamAI(t);
    if (this.phase === 'setpiece' || this.phase === 'pre') this._spTick();
    for (const pl of this.players) if (!pl.sent) this._think(pl);
    if (this.users.length && (this.phase === 'play' || this.phase === 'setpiece')) this._humans();
    if (this.crowd) this.crowd = Math.max(0, this.crowd - DT * .12);
    if (this.phase === 'play' && !this.cfg.noAiCoach && (this.tick % 30) === 0) this._aiCoach();
    this._move();
    this._ballPhysics();
    this._refTick();
    if (this.phase === 'play') { this._contacts(); this._rules(); }
    const o = this.ball.owner;
    if (o) this.teams[o.ti].st.poss++;
    this._record();
  }
  _clock() {
    const hl = this.extra ? this.halfLen / 3 : this.halfLen;
    this.ht += DT;
    for (const pl of this.players) if (!pl.sent) this._fatigue(pl);
    if (this.ht >= hl && !this.added) {
      this.added = this.extra ? 1 : (this.half === 1 ? this.r.int(1, 3) : this.r.int(2, 5));
      this.emit('added', { n: this.added });
      this.say('Le quatrième arbitre annonce ' + this.added + ' minute' + (this.added > 1 ? 's' : '') + ' de temps additionnel.');
    }
    const len = this.extra ? 15 : 45;
    if (this.added && this.ht >= hl * (1 + this.added / len)) {
      // on siffle quand le ballon n'est pas dans une surface dangereuse
      const b = this.ball;
      if (Math.abs(b.x) < P.HL - 20 || this.phase === 'setpiece' || this.ht >= hl * (1 + (this.added + 1) / len)) this._endPeriod();
    }
  }
  _fatigue(pl) {
    const sp = pl.spd / pl.maxSpd;
    let d = 0;
    if (pl.sprint && sp > .7) d = -.011 * (1.45 - pl.A.end / 100) * (tv(pl, 'moteur', .6, 1));
    else if (sp > .55) d = -.0012;
    else d = .0045;
    // effort global sur le match
    if (pl.ord && sp > .4) d -= .0012 * (this._oh(pl, 'vite') + this._oh(pl, 'presse') * .7);
    const decay = .00005 * (1.3 - pl.A.end / 100) * (180 / this.halfLen);
    pl.st = clamp(pl.st + d * DT * (180 / this.halfLen) * 2 - decay, .05, 1);
  }
  _endPeriod() {
    this.whistle(3);
    const t0 = this.teams[0], t1 = this.teams[1];
    if (!this.extra && this.half === 1) {
      this.phase = 'half'; this.emit('halftime'); this.say('Mi-temps. ' + t0.name + ' ' + t0.score + ' - ' + t1.score + ' ' + t1.name + '.', 'big');
      return;
    }
    if (!this.extra && this.half === 2) {
      if (this.knockout && t0.score === t1.score) {
        this.extra = true; this.half = 3; this.phase = 'half'; this.emit('extratime'); this.say('Égalité : prolongation !', 'big'); return;
      }
      this._finish(); return;
    }
    if (this.extra && this.half === 3) { this.phase = 'half'; this.emit('halftime'); return; }
    if (this.extra && this.half === 4) {
      if (t0.score === t1.score) { this._startShootout(); return; }
      this._finish();
    }
  }
  resume() {
    if (this.phase !== 'half') return;
    if (this.half === 1) { this.half = 2; }
    else if (this.half === 2) { this.half = 3; }
    else if (this.half === 3 && this.extra && this.ht > 0) { this.half = 4; }
    this.ht = 0; this.added = 0;
    if (this.half === 3 && this.extra && this._etStarted) this.half = 4;
    if (this.half === 3) this._etStarted = true;
    this.teams.forEach(t => t.dir *= -1);
    const kt = (this.half % 2 === 0) ? 1 : 0;
    this.phase = 'pre'; this.stopTimer = 1;
    this._setPiece('kickoff', kt, 0, 0);
  }
  _finish() {
    this.phase = 'end';
    const t0 = this.teams[0], t1 = this.teams[1];
    this.say('Coup de sifflet final ! ' + t0.name + ' ' + t0.score + ' - ' + t1.score + ' ' + t1.name + '.', 'big');
    this.emit('fulltime');
  }
  whistle(n = 1) { this.emit('whistle', { n }); }

  // ---------- prévision de trajectoire du ballon ----------
  _predict() {
    const b = this.ball, a = this.pred;
    let x = b.x, y = b.y, z = b.z, vx = b.vx, vy = b.vy, vz = b.vz, sp = b.spin, tp = b.top || 0;
    if (b.owner) { const o = b.owner; x = o.x + Math.cos(o.face) * .6; y = o.y + Math.sin(o.face) * .6; vx = o.vx; vy = o.vy; vz = 0; z = P.BR; }
    const h = .05;
    a[0] = x; a[1] = y; a[2] = z;
    for (let i = 1; i <= 60; i++) {
      [x, y, z, vx, vy, vz, sp, tp] = stepBall(x, y, z, vx, vy, vz, sp, h, tp);
      a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z;
    }
    this.predT = this.time;
  }
  // temps pour qu'un joueur atteigne le ballon (point d'interception)
  intercept(pl, maxZ = 2.3) {
    const a = this.pred, react = .12, b = this.ball;
    // ballon long qui m'est destiné : je me place là où il redescend, pour l'amortir au lieu de le dévier de la tête
    // sauf si un défenseur rôde : alors je vais le chercher de la tête avant lui
    if (maxZ === 2.3 && b.passTo === pl && b.lk && b.lk.type === 'lob' && b.z > .3) {
      const [, od] = this.nearestOpp(pl, b.lk.tx ?? pl.x, b.lk.ty ?? pl.y);
      maxZ = od < 4.5 ? 2.3 : .95;
    }
    const reach = pl.role === 'G' ? 1.1 : .7;
    const v = pl.maxSpd * (.82 + .18 * Math.min(1, pl.st / .6)) * (pl.stun > 0 ? .5 : 1);
    for (let i = 0; i <= 60; i++) {
      const t = i * .05, bx = a[i * 3], by = a[i * 3 + 1], bz = a[i * 3 + 2];
      if (bz > maxZ) continue;
      const d = hyp(bx - pl.x, by - pl.y) - reach;
      const ex = Math.max(0, t - react) * v * .92 + Math.min(1, pl.spd / v) * .5 * t;
      if (d <= ex) return { t, x: bx, y: by };
    }
    const bx = a[180], by = a[181];
    return { t: 3 + hyp(bx - pl.x, by - pl.y) / v, x: bx, y: by };
  }

  // ---------- intelligence collective ----------
  _teamAI(t) {
    const b = this.ball, o = this.opp(t);
    const own = b.owner;
    let att = own ? own.ti === t.i : (b.last ? b.last.ti === t.i && (b.passTo ? b.passTo.ti === t.i : true) : false);
    if (this.phase === 'setpiece' && this.sp) att = this.sp.ti === t.i;
    t.att = att;
    const bn = this.N(t, b.x);
    const tac = t.tac, lineAdj = (tac.line - 50) / 100, ment = tac.mentality || 0;
    let center, span, widthF, lat;
    if (att) {
      center = clamp(bn * .74 + .15 + ment * .035 + lineAdj * .06, .3, .78);
      span = .86 + ment * .02; widthF = .64 + tac.width / 100 * .4; lat = .16;
    } else {
      center = clamp(bn * .62 + .1 + lineAdj * .16 + ment * .02, .2, .63);
      span = .62 - lineAdj * .05; widthF = .6 + tac.width / 100 * .1; lat = .36;
    }
    // ligne de hors-jeu adverse (dans notre repère)
    const oppN = this.active(o).filter(p => p.role !== 'G').map(p => this.N(t, p.x)).sort((a, c) => c - a);
    const offLine = Math.max(bn, oppN[0] ?? .5, .5);
    const defN = clamp(center + (.2 - .47) * span, .05, att ? .62 : Math.max(.05, bn - .03));
    if (this.phase === 'setpiece' || this.phase === 'pre') return; // on garde le placement du coup de pied arrêté
    for (const pl of t.pl) {
      if (pl.sent) continue;
      const s = t.slots[pl.slot] || t.slots[0];
      if (s.pos === 'G') continue;
      let n = LINE[s.pos] === 1 ? defN + (s.fx - .2) * span * .5 : center + (s.fx - .47) * span;
      if (att && (s.pos === 'DD' || s.pos === 'DG') && ment >= 0 && bn > .45) n += .08 + .04 * ment;
      if (att && LINE[s.pos] >= 2) n = Math.min(n, offLine - .012 + .01 * this._oh(pl, 'monte'));
      if (!att && LINE[s.pos] === 1) n = Math.min(n, Math.max(.04, bn - .02));
      if (pl.ord) n += .095 * this._oh(pl, 'monte') - .08 * this._oh(pl, 'recule') + (att ? 0 : .03 * this._oh(pl, 'presse'));
      n = clamp(n, .03, .97);
      let y = s.fy * t.dir * widthF * P.HW + lat * b.y;
      y = clamp(y, -P.HW + 1.2, P.HW - 1.2);
      pl.tx = this.X(t, n); pl.ty = y; pl.urg = 0;
    }
    if (this.phase !== 'play') return;
    // rôles dynamiques
    const avail = t.pl.filter(p => !p.sent && p.role !== 'G' && !p.ctrl && !(p.act === 'slide' || p.act === 'fall'));
    t.chaser = null; t.press2 = null;
    if (!att || !own) {
      // le plus rapide sur le ballon
      let best = null, bt = 1e9, second = null, st2 = 1e9;
      for (const pl of avail) {
        const it = this.intercept(pl);
        pl.ai.it = it;
        if (it.t < bt) { second = best; st2 = bt; best = pl; bt = it.t; } else if (it.t < st2) { second = pl; st2 = it.t; }
      }
      // passe pour un coéquipier : c'est lui qui va au ballon, sauf si un autre y sera nettement avant (passe mal ajustée)
      if (b.passTo && b.passTo.ti === t.i && !b.passTo.sent && !own) {
        const rc = b.passTo, rit = rc.ai.it && avail.includes(rc) ? rc.ai.it : (rc.ai.it = this.intercept(rc));
        if (!(best && best !== rc && bt < rit.t - .55)) { if (best !== rc) { second = best; st2 = bt; } best = rc; bt = rit.t; }
      }
      t.chaser = best;
      const ownThird = bn < .36;
      const pressing = (tac.pressing / 100) * t.ai.press;
      const ordP = second ? this._oh(second, 'presse') : 0;
      if (own && own.ti !== t.i && second && (t.nu ? t.callPress || ordP > .5 || ownThird || (bn < .5 && st2 < bt + 1.1) : (pressing + ordP * .45 > .62 || ownThird || t.callPress))) t.press2 = second;
    }
    // marquage
    if (!att) {
      const threats = this.active(o).filter(p => p.role !== 'G' && p !== own && this.N(t, p.x) < .55);
      const markers = avail.filter(p => p !== t.chaser && p !== t.press2 && LINE[t.slots[p.slot]?.pos || 'MC'] <= 2);
      const used = new Set();
      threats.sort((a, c) => this.N(t, a.x) - this.N(t, c.x));
      for (const th of threats) {
        let best = null, bd = 1e9;
        for (const m of markers) { if (used.has(m)) continue; const d = hyp(m.tx - th.x, m.ty - th.y); if (d < bd) { bd = d; best = m; } }
        if (best && bd < 22) { used.add(best); best.ai.mark = th; }
      }
      for (const m of markers) if (!used.has(m)) m.ai.mark = null;
    } else for (const pl of t.pl) pl.ai.mark = null;
    if (!att || !own || own.ti !== t.i) for (const pl of t.pl) pl.ai.box = null;
    // soutien et appels
    if (att && own && own.ti === t.i) {
      // ballon sur un côté dans le dernier tiers : on attaque la surface (premier poteau, second poteau, point de penalty, entrée de surface)
      const on0 = this.N(t, own.x), sg = Math.sign(own.y) || 1;
      const wideC = Math.abs(own.y) > 11 && on0 > .64;
      for (const pl of t.pl) if (pl.ai.box && (!wideC || pl.ai.box.sg !== sg || pl === own)) pl.ai.box = null;
      if (wideC) {
        const offN = Math.max(offLine, on0) - .006;
        const spots = [['near', .945, sg * 2.6], ['far', .925, -sg * 4.8], ['spot', .893, -sg * .6], ['edge', .83, sg * 5.5]];
        const cands = avail.filter(p => {
          if (p === own || p.ai.run > this.time) return false;
          const pos = t.slots[p.slot]?.pos || 'MC';
          return LINE[pos] === 3 || pos === 'MOC' || pos === 'MC' || ((pos === 'MG' || pos === 'MD') && Math.sign(p.y) !== sg);
        });
        const used = new Set();
        for (const [k, sn, sy] of spots) {
          const sx = this.X(t, Math.min(sn, offN));
          let bp = null, bd = 1e9;
          for (const p of cands) {
            if (used.has(p)) continue;
            const fw = LINE[t.slots[p.slot]?.pos || 'MC'] === 3;
            const d = hyp(p.x - sx, p.y - sy) + (k === 'edge' ? (fw ? 8 : 0) : (fw ? -6 : 0)) + (p.ai.box && p.ai.box.k === k ? -4 : 0);
            if (d < bd) { bd = d; bp = p; }
          }
          if (bp && bd < 34) { used.add(bp); bp.ai.box = { k, x: sx, y: sy, sg }; }
        }
        for (const p of cands) if (!used.has(p)) p.ai.box = null;
      }
      const near = avail.filter(p => p !== own && !p.ai.box).sort((a, c) => hyp(a.x - own.x, a.y - own.y) - hyp(c.x - own.x, c.y - own.y));
      for (let k = 0; k < near.length; k++) near[k].ai.sup = k < 2 ? 1 : 0;
      for (const pl of avail) {
        if (pl === own || pl.ai.run > this.time) continue;
        const pos = t.slots[pl.slot]?.pos || 'MC';
        const fwd = LINE[pos] === 3 || pos === 'MOC' || ((pos === 'MG' || pos === 'MD') && ment >= 0) || ((pos === 'DD' || pos === 'DG') && ment > 0 && this.r() < .3);
        if (!fwd) continue;
        const pn = this.N(t, pl.x), on = this.N(t, own.x);
        if (on > .3 && pn > on - .05 && pn < offLine + .01 && this.r() < .02 * (t.ai.runs ?? 1) * (own.ctrl ? 1.45 : 1) * (this.time - (t.regainT || -9) < 5 ? 2.2 : 1) * (1 + tac.tempo / 100) * (1 + (tv(pl, 'renard', .5, 0)))) {
          pl.ai.run = this.time + 1.6 + this.r() * .8;
          const tn = clamp(offLine + .06 + this.r() * .06, 0, .95);
          pl.ai.rx = this.X(t, tn); pl.ai.ry = clamp(pl.y * .7 + this.r.gauss() * 6, -P.HW + 4, P.HW - 4);
        }
      }
    }
  }

  // ---------- durée des gestes ----------
  // après un plongeon, le gardien ne se remet pas debout d'un coup : il se relève (appui, genou, debout)
  _actTick(pl) {
    if (!pl.act) return;
    pl.actT += DT;
    if (pl.actT < pl.actDur) return;
    if (pl.act === 'dive') { pl.act = 'rise'; pl.actT = 0; pl.actDur = .75; pl.vx *= .2; pl.vy *= .2; return; }
    if (pl.act === 'slide') pl.stun = Math.max(pl.stun, .35);
    if (pl.act === 'rise') pl.stun = Math.max(pl.stun, .12);
    pl.act = '';
  }

  // ---------- décision individuelle ----------
  _think(pl) {
    const t = this.teams[pl.ti], b = this.ball;
    if (pl.cd > 0) pl.cd -= DT;
    if (pl.stun > 0) pl.stun -= DT;
    if (pl.evade > 0) pl.evade -= DT;
    this._actTick(pl);
    if (pl.ctrl && this.phase !== 'pre' && !(this.phase === 'setpiece' && this.sp && this.sp.taker !== pl && pl.ctrl.mode === 'team')) {
      // le joueur humain décide lui-même, sauf réception automatique
      if (this.phase === 'setpiece' && this.sp?.taker !== pl) { /* placement auto */ } else return;
    }
    if (pl.act === 'slide' || pl.act === 'dive' || pl.act === 'fall' || pl.act === 'celeb' || pl.act === 'wjump' || (pl.act === 'rise' && pl.actT < .4)) return;
    pl.sprint = false;
    if (this.phase === 'setpiece' || this.phase === 'pre') { this._goTo(pl, pl.tx, pl.ty, .75); return; }
    if (pl.role === 'G') { this._gk(pl, t); return; }
    if (b.owner === pl) { this._carrier(pl, t); return; }
    this._offBall(pl, t);
  }
  _goTo(pl, x, y, urgency = .7, faceBall = true) {
    const dx = x - pl.x, dy = y - pl.y, d = hyp(dx, dy);
    if (d < .35) { pl.dvx = 0; pl.dvy = 0; return; }
    let v = Math.min(pl.maxSpd * urgency, d * 1.6 + .4);
    if (urgency > .85 && d > 4) pl.sprint = true;
    pl.dvx = dx / d * v; pl.dvy = dy / d * v;
  }
  _offBall(pl, t) {
    const b = this.ball, own = b.owner;
    // course demandée (appel), sauf si le ballon est pour moi
    if (pl.ai.run > this.time && t.att && !(t.chaser === pl && !own)) {
      this._goTo(pl, pl.ai.rx, pl.ai.ry, 1); return;
    }
    // ballon libre ou passe vers moi
    if (t.chaser === pl && (!own || own.ti !== t.i)) {
      if (!own) {
        const it = pl.ai.it || this.intercept(pl);
        const d = hyp(it.x - pl.x, it.y - pl.y);
        this._goTo(pl, it.x, it.y, (d > 3 ? 1 : .8) * Math.min(1, t.ai.chase ?? 1));
        return;
      }
      // pressing du porteur ; si un coéquipier humain est déjà dessus, on coupe la ligne de passe à côté
      const hum = t.nu ? t.pl.find(p => p.ctrl && !p.sent && hyp(p.x - own.x, p.y - own.y) < hyp(pl.x - own.x, pl.y - own.y) && hyp(p.x - own.x, p.y - own.y) < 6) : null;
      this._press(pl, t, own, !hum); return;
    }
    if (t.press2 === pl && own && own.ti !== t.i) {
      if ((t.ai.mark ?? 1) >= .85) {
        let tg = null, bv = -1e9;
        for (const q of this.opp(t).pl) {
          if (q === own || q.sent || q.role === 'G') continue;
          const d = hyp(q.x - own.x, q.y - own.y); if (d > 28) continue;
          const v = -this.N(t, q.x) * 30 - d * .3; // le plus avancé vers notre but
          if (v > bv) { bv = v; tg = q; }
        }
        if (tg) { const k = .38; this._goTo(pl, own.x + (tg.x - own.x) * k, own.y + (tg.y - own.y) * k, .92); return; }
      }
      this._press(pl, t, own, false); return;
    }
    if (b.passTo === pl && !own) {
      const it = this.intercept(pl);
      this._goTo(pl, it.x, it.y, 1); return;
    }
    if (pl.ai.box && t.att && own && own.ti === t.i) {
      // appel dans la surface : on attaque l'espace, en accélérant quand le centreur arrive près de la ligne
      const bx = pl.ai.box, d = hyp(bx.x - pl.x, bx.y - pl.y), late = this.N(t, own.x) > .84;
      this._goTo(pl, bx.x, bx.y, d > 2.5 ? (late ? 1 : .88) : .45); return;
    }
    let tx = pl.tx, ty = pl.ty, urg = .62;
    if (!t.att && pl.ai.mark && !pl.ai.mark.sent) {
      const m = pl.ai.mark, gx = -t.dir * P.HL;
      const dg = hyp(gx - m.x, -m.y) || 1;
      const mk = t.ai.mark ?? 1;
      const tight = (this.N(t, m.x) < .33 ? 1.4 : 2.6) / Math.max(.5, mk);
      const mx = m.x + (gx - m.x) / dg * tight, my = m.y + (-m.y) / dg * tight;
      const w = clamp((this.N(t, m.x) < .36 ? .85 : .55) * mk, .15, .95);
      tx = tx * (1 - w) + mx * w; ty = ty * (1 - w) + my * w;
      urg = .85;
    } else if (t.att && pl.ai.sup && own && own.ti === t.i) {
      if (this.time > pl.ai.supT || !pl.ai.supT) { this._supportSpot(pl, t, own); pl.ai.supT = this.time + .5 + this.r() * .3; }
      tx = tx * .35 + pl.ai.sx * .65; ty = ty * .35 + pl.ai.sy * .65; urg = .75;
    }
    // repli rapide si le ballon est derrière moi
    if (!t.att && this.N(t, pl.x) > this.N(t, b.x) + .05 && LINE[t.slots[pl.slot]?.pos || 'MC'] <= 2) urg = .95;
    this._goTo(pl, tx, ty, urg);
  }
  _supportSpot(pl, t, own) {
    let best = null, bv = -1e9;
    const base = t.dir > 0 ? 0 : Math.PI;
    for (const a of [0, .6, -.6, 1.2, -1.2, 1.9, -1.9, Math.PI]) {
      for (const d of [9, 14]) {
        const x = own.x + Math.cos(base + a) * d, y = own.y + Math.sin(base + a) * d;
        if (Math.abs(y) > P.HW - 1.5 || Math.abs(x) > P.HL - 2) continue;
        const [, od] = this.nearestOpp(pl, x, y);
        const lane = 1 - this._laneRisk(own, x, y, 14, t);
        const fwd = (this.N(t, x) - this.N(t, own.x)) * 4;
        const home = -hyp(x - pl.tx, y - pl.ty) * .06;
        const v = Math.min(od, 8) * .25 + lane * 1.6 + fwd + home;
        if (v > bv) { bv = v; best = [x, y]; }
      }
    }
    if (best) { pl.ai.sx = best[0]; pl.ai.sy = best[1]; } else { pl.ai.sx = pl.tx; pl.ai.sy = pl.ty; }
  }
  _press(pl, t, own, primary) {
    const gx = -t.dir * P.HL;
    const dg = hyp(gx - own.x, -own.y) || 1;
    const off = primary ? 1.1 : 3.5;
    const tx = own.x + (gx - own.x) / dg * off + own.vx * .25, ty = own.y + (-own.y) / dg * off + own.vy * .25;
    const d = hyp(own.x - pl.x, own.y - pl.y);
    const ai = t.ai;
    this._goTo(pl, tx, ty, d > 5 ? .98 : .7);
    pl.jockey = d < 4;
    if (!primary || pl.cd > 0 || pl.act || this.ball.hands) return;
    // décision de tacle
    if (this.time < pl.ai.next) return;
    pl.ai.next = this.time + ai.react * (1 + this.r() * .8);
    const rel = this._tkRel(pl, own);
    if (d < 1.6) {
      // un défenseur sensé évite de tacler dans le dos : il se replace d'abord
      const chance = .35 * ai.tackle * (pl.A.tac / 80) * ((t.tac.pressing + 50 + 35 * this._oh(pl, 'presse')) / 100) * (rel < 1 ? .25 : 1);
      if (this.r() < chance) this._tackle(pl);
    } else if (d < 3.2 && own.spd > 4 && rel > 1.1 && this.r() < .07 * ai.tackle * (pl.A.tac / 80)) {
      const ang = Math.atan2(own.y + own.vy * .3 - pl.y, own.x + own.vx * .3 - pl.x);
      pl.face = ang; this._slide(pl);
    }
  }

  // ---------- porteur du ballon (IA) ----------
  _carrier(pl, t) {
    const b = this.ball, ai = t.ai;
    if (b.hands) { this._gkHolding(pl, t); return; }
    pl.hold += DT;
    const gx = t.dir * P.HL;
    // tir/passe immédiats demandés (une touche) par le joueur IA ? non, uniquement humain
    if (this.time >= pl.ai.next) {
      pl.ai.next = this.time + ai.react * (.7 + this.r() * .7) * (1.45 - t.tac.tempo / 100) * (pl.ord ? 1 - .2 * this._oh(pl, 'vite') + .3 * this._oh(pl, 'calme') : 1);
      this._decide(pl, t);
      if (b.owner !== pl) return;
    }
    const plan = pl.ai.plan;
    if (plan && plan.kind === 'dribble') {
      this._goTo(pl, plan.x, plan.y, plan.sprint ? 1 : .78, false);
      if (plan.sprint) pl.sprint = true;
    } else this._goTo(pl, pl.x + (gx - pl.x) * .05, pl.y, .4, false);
  }
  _decide(pl, t) {
    const ai = t.ai, o = this.opp(t);
    const gx = t.dir * P.HL;
    const n = this.N(t, pl.x);
    const [no, nd] = this.nearestOpp(pl);
    const pressure = clamp((4.5 - nd) / 4, 0, 1);
    const oA = this._oh(pl, 'allez'), oF = this._oh(pl, 'frappe'), oC = this._oh(pl, 'centre'), oK = this._oh(pl, 'calme'), oV = this._oh(pl, 'vite');
    const noise = () => this.r.gauss() * ai.noise * .35 * (1 - .3 * oA);
    const ment = t.tac.mentality || 0;
    const loss = (1.15 - n) * .45;
    const V0 = this._posVal(t, pl.x, pl.y);
    const held = pl.hold || 0;
    const req = this.pendingReq && this.pendingReq.t > this.time - 1.4 && this.pendingReq.pl.ti === t.i ? this.pendingReq : null;
    // tir : règle claire, comme un vrai joueur
    const xg = this._xg(t, pl.x, pl.y, true);
    let thr = .062 - ment * .012 - pressure * .025 - (n > .88 ? .02 : 0) + (pl.A.fin < 55 ? .02 : 0) - (pl.A.fin + pl.A.pui > 150 ? .015 : 0);
    if (n > .8 && Math.abs(pl.y) < 16) thr -= .016 + (pressure < .35 ? .008 : 0); // à moins de 21 m, face au but : on ose frapper
    if (pl.role === 'G' || LINE[pl.role] === 1) thr += .04;
    thr -= .024 * oF - .01 * oK;
    thr += ai.shoot || 0;
    let best = { kind: 'hold', u: V0 * .9 - .05 };
    let shootU = -9;
    if (xg >= clamp(thr, .025, .14)) shootU = .6 + xg * 4 + .2 * oF + noise();
    // dribble
    let ddx = gx - pl.x, ddy = (Math.abs(pl.y) > 18 && n > .72 ? -pl.y * .7 : -pl.y * .12);
    if (Math.abs(pl.y) > 13 && n > .5 && pl.role !== 'G') {
      // sur l'aile : déborder jusqu'à la ligne pour centrer, ou repiquer dans l'axe (décidé une fois par prise de balle)
      if (!pl.ai.wing || this.time - pl.ai.wing.t > held + .25) {
        const wideRole = /^(MG|MD|AG|AD|DG|DD)$/.test(t.slots[pl.slot]?.pos || '');
        pl.ai.wing = { t: this.time, by: this.r() < (wideRole ? .6 : .28) + tv(pl, 'centreur', .2, 0) + (t.tac.width - 55) / 160 + .3 * oC - .15 * oF };
      }
      if (pl.ai.wing.by && n < .97) ddy = (Math.sign(pl.y) * (P.HW - 4) - pl.y) * .15;
    }
    const dl = hyp(ddx, ddy) || 1; ddx /= dl; ddy /= dl;
    let ax = 0, ay = 0;
    for (const op of o.pl) {
      if (op.sent) continue;
      const rx = pl.x - op.x, ry = pl.y - op.y, d = hyp(rx, ry);
      if (d < 7 && d > .01) { const front = (op.x - pl.x) * ddx + (op.y - pl.y) * ddy; if (front > -1) { ax += rx / d * (7 - d) / 7; ay += ry / d * (7 - d) / 7; } }
    }
    let mx = ddx + ax * 1.3, my = ddy + ay * 1.3; const ml = hyp(mx, my) || 1; mx /= ml; my /= ml;
    const ahead = this._spaceAhead(pl, mx, my);
    const dri = (pl.A.dri + pl.A.ctl) / 2 + (tv(pl, 'technique', 6, 0));
    const keep = clamp(1 - pressure * (1.08 - dri / 110) * .6 - (1 - ahead) * .4 * (1.12 - dri / 110), .15, .97);
    const ax2 = clamp(pl.x + mx * 6, -P.HL + 1, P.HL - 1), ay2 = clamp(pl.y + my * 6, -P.HW + 1.5, P.HW - 1.5);
    const dribU = keep * this._posVal(t, ax2, ay2) - (1 - keep) * loss * (1 + .6 * oK) - .03 - .06 * oK - Math.max(0, held - 2.2) * .08 + noise();
    if (dribU > best.u) best = { kind: 'dribble', u: dribU, x: ax2, y: ay2, sprint: ahead > .7 && pressure < .6 };
    // passes
    const tempo = (t.tac.tempo - 50) / 500 + .035 * oV - .045 * oK;
    const counter = this.time - (t.regainT || -9) < 5.5 && n < .7 ? 1 : 0; // on vient de récupérer : on joue vite vers l'avant
    const aw = this._aware(t);
    for (const tm of t.pl) {
      if (tm === pl || tm.sent) continue;
      const d = hyp(tm.x - pl.x, tm.y - pl.y);
      if (d < 5 || d > 50) continue;
      const lead = .3 + d / 30;
      const tx = clamp(tm.x + tm.vx * lead, -P.HL + 1, P.HL - 1), ty = clamp(tm.y + tm.vy * lead, -P.HW + 1, P.HW - 1);
      const lob = d > 30 || (this._laneRisk(pl, tx, ty, 13, t) > .55 && d > 18);
      const risk = this._laneRisk(pl, tx, ty, lob ? 16 : 13, t, lob);
      // le receveur doit arriver le premier sur le ballon (ballon long surtout)
      const rr = this._raceRisk(this._race(t, tx, ty, tm)) * (lob ? 1 : d > 22 ? .7 : .4) * aw;
      const succ = clamp((1 - risk) * (1 - rr) * (1 - pressure * .1) * (.84 + pl.A.pas / 600) * (lob ? .9 : 1), 0, .99);
      const [, od] = this.nearestOpp(tm, tx, ty);
      const space = Math.min(od, 8) / 8;
      let val = this._posVal(t, tx, ty) * (.8 + space * .3) + tempo + (t.tac.direct / 100) * Math.max(0, this.N(t, tx) - n) * .4;
      if (tm.role === 'G') val -= .15;
      if (counter) val += Math.max(0, this.N(t, tx) - n) * .5;
      if (tm.ctrl && space > .45 && this.N(t, tx) > n - .08) val += .06; // le joueur humain démarqué
      if (tm === pl.lastPasser && this.N(t, tx) <= n) val -= .05;
      val += Math.max(0, held - 1.5) * .05;
      let u = succ * val - (1 - succ) * loss * (1 + .8 * oK) + noise();
      if (req && req.pl === tm && !req.through) u += .25;
      if (u > best.u) best = { kind: lob ? 'lob' : 'pass', u, tm, tx, ty, d };
      // passe en profondeur pour un joueur lancé
      if ((tm.ai.run > this.time || (req && req.pl === tm && req.through)) && this.N(t, tm.x) > n - .05) {
        const dirx = tm.ai.run > this.time ? tm.ai.rx - tm.x : t.dir * 10, diry = tm.ai.run > this.time ? tm.ai.ry - tm.y : 0;
        const dl2 = hyp(dirx, diry) || 1;
        // on cherche la bonne distance devant l'appel : assez loin pour le lancer, assez près pour qu'il gagne la course
        const nz = noise();
        for (const ld of [3.5, 6, 6 + pl.A.vis / 18]) {
          const sx = clamp(tm.x + dirx / dl2 * ld, -P.HL + 2, P.HL - 2), sy = clamp(tm.y + diry / dl2 * ld, -P.HW + 2, P.HW - 2);
          const rk = this._laneRisk(pl, sx, sy, 15, t, false, .2);
          const rr = this._raceRisk(this._race(t, sx, sy, tm)) * aw;
          const s2 = clamp((1 - rk) * (1 - rr) * (.74 + pl.A.vis / 330) * (tv(pl, 'visionnaire', 1.1, 1)), 0, .95);
          let u2 = s2 * this._posVal(t, sx, sy) * 1.05 - (1 - s2) * loss + nz;
          if (req && req.pl === tm && req.through) u2 += .3;
          if (counter) u2 += .05;
          if (u2 > best.u) best = { kind: 'through', u: u2, tm, tx: sx, ty: sy };
        }
      }
    }
    // centre
    const co = this._crossOpt(pl, t, pressure, loss, oC);
    if (co) { const u = co.u + noise(); if (u > best.u) best = { kind: 'cross', u, co }; }
    // angle fermé près de la ligne : le centre vaut mieux qu'un tir impossible
    const crossBest = best.kind === 'cross' && xg < .1;
    if (shootU > best.u * (crossBest ? 1.15 : n > .8 ? .8 : .9) || (shootU > 0 && n > .88 && !crossBest)) best = { kind: 'shoot', u: shootU };
    // dégagement sous pression dans sa surface
    if (n < .2 && pressure > .55 && best.u < .1 && best.kind !== 'pass') best = { kind: 'clear', u: 1 };
    this.pendingReq = req ? this.pendingReq : null;
    switch (best.kind) {
      case 'shoot': this._aiShoot(pl, t); break;
      case 'pass': this._passTo(pl, best.tm, best.tx, best.ty, .45 + this.r() * .3, 'pass'); break;
      case 'lob': this._lobTo(pl, best.tx, best.ty, best.tm, .7); break;
      case 'through': this._passTo(pl, best.tm, best.tx, best.ty, .6, 'through'); break;
      case 'cross': this._crossTo(pl, best.co.tm, best.co.tx, best.co.ty, best.co.kind); break;
      case 'clear': this._lobTo(pl, this.X(t, .62), clamp(pl.y * 1.3, -P.HW + 3, P.HW - 3), null, 1, true); break;
      case 'hold': pl.ai.plan = { kind: 'dribble', x: pl.x + mx * 2, y: pl.y + my * 2, sprint: false }; break;
      default:
        pl.ai.plan = best;
        // geste technique si un défenseur barre la route
        if (no && nd < 2.2 && !pl.act && pl.p.sm >= 2) {
          const front = (no.x - pl.x) * mx + (no.y - pl.y) * my;
          if (front > 0 && this.r() < .06 + pl.p.sm * .035) {
            const side = ((no.x - pl.x) * -my + (no.y - pl.y) * mx) > 0 ? -1 : 1;
            this._skill(pl, this.r() < .7 ? 'cut' : 'roulette', side);
          }
        }
    }
  }
  _spaceAhead(pl, dx, dy) {
    let s = 1;
    for (const op of this.opp(this.teams[pl.ti]).pl) {
      if (op.sent) continue;
      const rx = op.x - pl.x, ry = op.y - pl.y;
      const f = rx * dx + ry * dy;
      if (f < 0 || f > 12) continue;
      const lat = Math.abs(rx * -dy + ry * dx);
      if (lat < 2.5 + f * .3) s = Math.min(s, f / 12);
    }
    return s;
  }
  _posVal(t, x, y) {
    const n = clamp(this.N(t, x), 0, 1);
    const c = n > .68 ? (1 - Math.abs(y) / P.HW) * .18 * (n - .68) / .32 : 0;
    // près de la ligne de but sur un côté : on ne peut plus que centrer, la position vaut moins
    const deep = clamp((n - .84) / .14, 0, 1) * clamp((Math.abs(y) - 9) / 14, 0, 1) * .22;
    return Math.pow(n, 1.6) + c - deep + this._xg(t, x, y, false) * .8;
  }
  _xg(t, x, y, block) {
    const gx = t.dir * P.HL;
    const fx = Math.abs(gx - x);
    const d = hyp(fx, y);
    if (d > 38) return 0;
    const a1 = Math.atan2(P.GW / 2 - y, fx), a2 = Math.atan2(-P.GW / 2 - y, fx);
    const ang = Math.abs(a1 - a2);
    let v = Math.min(.85, ang * .9 * Math.exp(-d / 18));
    if (block) {
      const lo = Math.min(a1, a2), hi = Math.max(a1, a2);
      for (const op of this.opp(t).pl) {
        if (op.sent) continue;
        const ofx = (op.x - x) * t.dir;
        const opd = hyp(op.x - x, op.y - y);
        if (opd > d || ofx < 0) continue;
        const oa = Math.atan2(op.y - y, ofx);
        const margin = Math.atan2(.55, Math.max(opd, 1));
        if (oa > lo - margin && oa < hi + margin) v *= op.role === 'G' ? (opd < 4 ? .6 : .85) : (opd < 2.5 ? .45 : .7);
      }
    }
    return v;
  }
  _laneRisk(from, tx, ty, v, t, lob = false, endK = .32) {
    const d = hyp(tx - from.x, ty - from.y);
    const ux = (tx - from.x) / (d || 1), uy = (ty - from.y) / (d || 1);
    const aw = this._aware(t);
    let risk = 0;
    for (const op of this.opp(t).pl) {
      if (op.sent) continue;
      // adversaire collé au passeur et dans l'axe : il contre la passe au départ (même un ballon levé)
      if (hyp(op.x - from.x, op.y - from.y) < 2.6) {
        for (const s0 of [.7, 1.4, 2.1]) {
          if (s0 > d) break;
          const od = hyp(op.x - (from.x + ux * s0), op.y - (from.y + uy * s0));
          const reach = (lob ? .7 : 1.0) + (op.stun > 0 ? -.4 : 0);
          if (od < reach) risk = Math.max(risk, Math.min(1, .55 + (reach - od) / reach * .45) * aw);
        }
      }
      const osp = op.maxSpd * .8;
      for (const s of lob ? [.94, 1] : [.15, .3, .45, .6, .75, .9, 1]) {
        const qx = from.x + (tx - from.x) * s, qy = from.y + (ty - from.y) * s;
        const tt = s * d / v;
        const reach = s >= 1 ? 1.1 + osp * tt * endK : (op.role === 'G' ? 1.3 : .75) + osp * Math.max(0, tt - .25) * .7;
        const od = hyp(op.x - qx, op.y - qy);
        if (od < reach) risk = Math.max(risk, Math.min(1, (reach - od) / reach * .8 + .2));
      }
    }
    return risk;
  }
  // course vers le point de chute : avance (en s) du receveur sur l'adversaire le plus rapide, gardien compris.
  // Positive : le receveur y sera avant ; négative : le ballon est pour l'adversaire.
  _race(t, tx, ty, recv) {
    let oppT = 1e9;
    const goalX = t.dir * P.HL; // le but visé : son gardien couvre sa surface
    for (const op of this.opp(t).pl) {
      if (op.sent) continue;
      const gk = op.role === 'G';
      if (gk && (Math.abs(tx - goalX) > P.BOXD + 1 || Math.abs(ty) > P.BOXW / 2 + 1)) continue;
      const v = op.maxSpd * .86 * (op.stun > 0 ? .5 : 1);
      const reach = gk ? 1.8 : .9;
      const tt = .22 + Math.max(0, hyp(op.x - tx, op.y - ty) - reach) / v;
      if (tt < oppT) oppT = tt;
    }
    const recvT = recv ? Math.max(0, hyp(recv.x - tx, recv.y - ty) - .8) / (recv.maxSpd * .9) : 9;
    return oppT - recvT;
  }
  _raceRisk(margin) { return clamp(.5 - margin * .85, 0, 1); }
  // lucidité de l'IA dans ses choix de passe : faible aux niveaux faciles (elle tente des passes risquées), entière en haut
  _aware(t) { return t && t.ai ? clamp(1.15 - (t.ai.noise ?? .2) * 1.5, .2, 1) : 1; }
  _aiShoot(pl, t) {
    const gk = this.opp(t).pl.find(p => p.role === 'G' && !p.sent);
    const gy = gk ? gk.y : 0;
    const side = gy > pl.y * .15 ? -1 : 1;
    const place = clamp(1.05 - t.ai.noise * .8, .5, 1); // les IA faibles tirent plus près du gardien
    const aimY = side * (P.GW / 2 - .45 - this.r() * .8) * place;
    const d = hyp(t.dir * P.HL - pl.x, pl.y);
    const fin = d > 18 && pl.A.fin > 70 && this.r() < (tv(pl, 'finesse', .6, .3));
    const aimZ = fin ? .5 + this.r() * 1.3 : .2 + this.r() * 1.6;
    const power = fin ? .7 : clamp(.55 + d / 50 + this.r() * .2, .5, .98);
    // ballon de la tête si en l'air
    this._shoot(pl, aimY, aimZ, power, fin, false);
  }
  _aiCross(pl, t) {
    const co = this._crossOpt(pl, t, 0, 0, 1, true);
    if (co) this._crossTo(pl, co.tm, co.tx, co.ty, co.kind);
    else this._crossTo(pl, null, this.X(t, .9), 0, 'high');
  }
  // meilleur centre possible : vers qui, où, et comment (haut au second poteau, tendu au premier, en retrait au sol)
  _crossOpt(pl, t, pressure, loss, oC = 0, force = false) {
    const n = this.N(t, pl.x), ay = Math.abs(pl.y);
    if (!force && (n < .68 || ay < 9 || (n < .8 && ay < 14))) return null;
    const gx = t.dir * P.HL, o = this.opp(t);
    const skill = (pl.A.vis + pl.A.pas) / 2 + tv(pl, 'centreur', 10, 0);
    const aw = this._aware(t);
    // des coéquipiers qui attaquent la surface : c'est le moment de centrer
    const runners = t.pl.filter(p => p !== pl && p.ai.box && p.ai.box.k !== 'edge').length;
    const tact = (runners >= 2 ? .1 + runners * .04 : 0) * (n > .72 ? 1 : .4);
    let best = null;
    for (const tm of t.pl) {
      if (tm === pl || tm.sent || tm.role === 'G') continue;
      const bx = tm.ai.box;
      const px = bx ? bx.x : tm.x + tm.vx * .8, py = bx ? bx.y : tm.y + tm.vy * .8;
      const pn = this.N(t, px);
      if (pn < .78 || Math.abs(py) > 13) continue;
      const d = hyp(px - pl.x, py - pl.y);
      if (d < 6) continue;
      const back = n > .9 && pn < n - .035 && Math.abs(py) > 2;
      const kind = back ? 'cut' : (bx && bx.k === 'near' && d < 24) || (pn > .93 && d < 14) ? 'low' : 'high';
      const T = kind === 'high' ? clamp(.62 + d / 27, .85, 1.75) : kind === 'low' ? clamp(d / 21, .45, 1.1) : d / 15;
      const late = Math.max(0, hyp(px - tm.x, py - tm.y) / (tm.maxSpd * .92) - T);
      // les défenseurs : qui peut arriver avant lui ?
      let od = 9;
      for (const op of o.pl) {
        if (op.sent) continue;
        const gkAir = op.role === 'G' && kind !== 'cut' && this._inOwnBox(op, px, py);
        const dd = hyp(op.x - px, op.y - py) - (gkAir ? (kind === 'high' ? 2.4 : 1.2) : 0) - T * (op.role === 'G' ? 3 : 2.2);
        if (dd < od) od = dd;
      }
      const fd = Math.abs(gx - px);
      let win = clamp(.5 + (od - late * 4 + .4) * .2, .04, .92);
      if (kind === 'high' && fd < 5.5 && Math.abs(py) < 5) win *= .45; // dans les six mètres : ballon du gardien
      win = 1 - (1 - win) * aw; // les IA faibles surestiment leurs chances
      const acc = clamp(.5 + skill / 230 - pressure * .25 - d / (kind === 'high' ? 110 : 80), .18, .93);
      const xg = this._xg(t, px, py, false);
      const fin = kind === 'high' ? (.4 + (tm.A.tet + tv(tm, 'tete', 10, 0)) / 210) : (.7 + tm.A.fin / 320);
      const gain = this._posVal(t, px, py) * .55 + xg * fin * 1.7;
      const p = acc * win;
      const u = p * gain * 1.45 - (1 - p) * loss * .5 + tact + .26 * oC + (pl.ai.wing && pl.ai.wing.by && n > .82 ? .12 : 0) + clamp((n - .78) * 1.3, 0, .26);
      if (!best || u > best.u) best = { u, tm, tx: px, ty: py, kind };
    }
    return best;
  }
  // trajectoire qui arrive à la hauteur voulue au point visé
  _solveFlight(d, T, hEnd, z0 = .2) {
    let vh = d / T, vz = (hEnd - z0 + G * T * T / 2) / T;
    const h = 1 / 30;
    for (let it = 0; it < 4; it++) {
      let x = 0, y = 0, z = z0, vx = vh, vy = 0, vzz = vz, sp = 0, tt = 0;
      while (x < d && tt < 4) { [x, y, z, vx, vy, vzz, sp] = stepBall(x, y, z, vx, vy, vzz, sp, h); tt += h; }
      vh *= 1 + (tt - T) / T * .9;
      vz += (hEnd - z) / T * .9;
    }
    return [vh, vz];
  }
  _crossTo(pl, recv, tx, ty, kind = 'high') {
    const b = this.ball;
    const skill = (pl.A.vis + pl.A.pas) / 2 + tv(pl, 'centreur', 10, 0);
    let d = hyp(tx - pl.x, ty - pl.y) || 1, a = Math.atan2(ty - pl.y, tx - pl.x);
    if (kind === 'cut') {
      this._passTo(pl, recv, tx, ty, .65, 'pass');
      b.lk.type = 'cross'; b.lk.kind = 'cut'; return;
    }
    const sig = (.016 + (1 - skill / 100) * .07) * this._errMul(pl) * this._wf(pl, a) * (pl.oneTouch ? 1.3 : 1);
    a += this.r.gauss() * sig;
    d *= 1 + this.r.gauss() * sig * .9;
    const T = kind === 'low' ? clamp(d / 21, .45, 1.1) : clamp(.62 + d / 27, .85, 1.75);
    const [vh, vz] = this._solveFlight(d, T, kind === 'low' ? .6 : 1.85);
    b.vx = Math.cos(a) * vh; b.vy = Math.sin(a) * vh; b.vz = vz; b.spin = 0;
    b.x = pl.x + Math.cos(a) * .4; b.y = pl.y + Math.sin(a) * .4; b.z = .2;
    pl.face = a;
    b.passTo = recv; b.passT = this.time;
    b.lk = { pl, type: 'cross', kind, t: this.time, recv };
    pl.s.pa++; this.teams[pl.ti].st.pa++;
    this.emit('cross', { name: pl.name, ti: pl.ti, to: recv?.name, kind });
    this._release(pl, 'lob');
  }

  // ---------- gardien ----------
  _gk(pl, t) {
    const b = this.ball, gx = -t.dir * P.HL;
    if (b.owner === pl) { this._carrier(pl, t); return; }
    // arrêt en cours
    const sv = this.save;
    if (sv && sv.gk === pl) {
      const dt = this.time - sv.t0;
      if (dt >= sv.react && !pl.act) {
        const ly = (sv.diveY ?? sv.iy) - pl.y, lz = sv.diveZ ?? sv.iz;
        if (Math.abs(ly) > 1.1 || lz > 1.9) {
          pl.act = 'dive'; pl.actT = 0; pl.actDur = .9; pl.actDir = Math.sign(ly) || 1; pl.actH = clamp(lz / 2.4, 0, 1);
          const reach = sv.will || sv.pen ? Math.abs(ly) : Math.abs(ly) * (.55 + this.r() * .25);
          const tt = Math.max(.15, sv.tHit - dt);
          pl.dvy = 0; pl.dvx = 0;
          pl.diveV = { x: (sv.ix - pl.x) / tt * .4, y: Math.sign(ly) * Math.min(reach, 3.3) / Math.max(.2, tt) };
        }
      }
      if (pl.act !== 'dive') this._goTo(pl, sv.ix, sv.pen ? (sv.diveY ?? sv.iy) : sv.iy, 1);
      return;
    }
    // sortie aérienne : un centre adverse qui retombe dans sa zone ; il crie « À moi ! » et va le chercher au plus haut
    if (!b.owner && b.z > .8 && b.lk && b.lk.pl && b.lk.pl.ti !== t.i && (b.lk.type === 'cross' || b.lk.type === 'lob') && this.phase === 'play' && (!pl.act || pl.act === 'claim')) {
      if (!pl.claimP || this.time - pl.claimP.at > .2) { pl.claimP = this._gkClaim(pl, t, gx); pl.claimP.at = this.time; }
      const c = pl.claimP;
      if (c.ok) {
        if (pl.claimCall !== b.lk.t) { pl.claimCall = b.lk.t; this._yell(pl, c.contest ? 'Gardien !' : 'À moi !'); }
        this._goTo(pl, c.x, c.y, 1); pl.sprint = true;
        if (c.t - this.time < .3 && !pl.act) { pl.act = 'claim'; pl.actT = 0; pl.actDur = .8; }
        return;
      }
    }
    const bn = this.N(t, b.x);
    const dGoal = hyp(b.x - gx, b.y);
    // sortie : ballon libre dans la surface ou face-à-face
    const inBox = Math.abs(b.x - gx) < P.BOXD && Math.abs(b.y) < P.BOXW / 2;
    const own = b.owner;
    if (!own && inBox && (t.chaser === pl || this.intercept(pl).t < 1.1)) {
      const it = this.intercept(pl, 2.7);
      if (Math.abs(it.x - gx) < P.BOXD + 1) { this._goTo(pl, it.x, it.y, 1); pl.sprint = true; return; }
    }
    if (own && own.ti !== t.i && dGoal < 18) {
      // fermer l'angle, sortir si personne entre lui et le but
      const defs = t.pl.filter(p => p !== pl && !p.sent && hyp(p.x - gx, p.y) < dGoal - 1 && Math.abs(Math.atan2(p.y - own.y, p.x - own.x) - Math.atan2(-own.y, gx - own.x)) < .4);
      const k = defs.length ? .22 : clamp(.55 - dGoal / 60, .2, .5);
      const tx = gx + (own.x - gx) * k, ty = own.y * k;
      this._goTo(pl, tx, ty, defs.length ? .7 : 1);
      if (!defs.length && hyp(own.x - pl.x, own.y - pl.y) < 1.8 && this.r() < .06 && !pl.act && pl.cd <= 0) this._gkSmother(pl, own);
      return;
    }
    // positionnement sur l'arc
    let depth = bn < .5 ? clamp(1 + (dGoal - 6) * .07, .8, 4) : clamp(8 + (bn - .5) * 18, 6, 15) * ((t.tac.line + 30) / 80);
    const ang = Math.atan2(b.y, (b.x - gx) * t.dir);
    const tx = gx + Math.cos(ang) * depth * t.dir, ty = clamp(Math.sin(ang) * depth, -P.GW / 2 - .5, P.GW / 2 + .5);
    this._goTo(pl, tx, ty, .7);
  }
  // où il peut cueillir le ballon : premier point de la trajectoire à hauteur de saut dans sa zone, atteint à temps
  _gkClaim(pl, t, gx) {
    const b = this.ball, h = 1 / 30, v = (pl.maxSpd || 7) * .9, bold = .85 + (pl.A.gb - 60) / 200;
    let x = b.x, y = b.y, z = b.z, vx = b.vx, vy = b.vy, vz = b.vz, sp = b.spin || 0, tp = b.top || 0;
    for (let k = 1; k <= 54; k++) {
      [x, y, z, vx, vy, vz, sp, tp] = stepBall(x, y, z, vx, vy, vz, sp, h, tp);
      if (Math.abs(x) > P.HL + .5 || z < .3) break;
      if (Math.abs(x - gx) > 7.5 * bold || Math.abs(y) > 9.5 * bold || z < 1.3 || z > 2.75) continue;
      const tt = k * h, arrive = Math.max(0, hyp(x - pl.x, y - pl.y) - 1.2) / v + .15;
      if (arrive > tt) continue;
      let contest = false;
      for (const op of this.opp(t).pl) if (!op.sent && Math.max(0, hyp(op.x - x, op.y - y) - .9) / ((op.maxSpd || 7) * .85) + .25 <= tt + .05) { contest = true; break; }
      return { ok: true, x, y, z, t: this.time + tt, contest };
    }
    return { ok: false };
  }
  // un cri sur le terrain (le visage s'anime, une bulle s'affiche)
  _yell(pl, txt) { pl.yellT = this.time + 1; pl.yellTxt = txt; this.emit('yell', { txt, name: pl.name, ti: pl.ti, role: pl.role }); }
  _gkSmother(pl, own) {
    const ok = this.r() < .45 + (pl.A.gb - own.A.dri) / 150;
    pl.act = 'dive'; pl.actT = 0; pl.actDur = .8; pl.actDir = (own.y > pl.y ? 1 : -1); pl.actH = 0;
    pl.diveV = { x: (own.x - pl.x) * 2, y: (own.y - pl.y) * 2 };
    if (ok) { this._gainBall(pl, true); pl.s.sv++; this.teams[pl.ti].st.sv++; this.say(pl.name + ' sort dans les pieds et capte le ballon !'); this.emit('save'); }
  }
  _gkHolding(pl, t) {
    pl.dvx = 0; pl.dvy = 0;
    if (pl.act === 'dive' || pl.act === 'rise' || pl.act === 'claim') { pl.hold = Math.min(pl.hold, .5); return; }
    pl.hold += DT;
    if (pl.ctrl && pl.ctrl.mode === 'team') return;
    // lancer à la main en cours : il arme, le ballon part au moment où le bras passe
    if (pl.act === 'gthrow' && pl.thr) {
      if (pl.actT < .3) return;
      const { m, roll } = pl.thr; pl.thr = null;
      this.ball.hands = false;
      const d = hyp(m.x - pl.x, m.y - pl.y), lead = Math.min(1, d / 25);
      this._passTo(pl, m, m.x + m.vx * lead * .6, m.y + m.vy * lead * .6, roll ? .35 : .75, 'pass');
      if (!roll) { this.ball.z = 1.9; this.ball.vz = 1.2; }
      pl.act = 'gthrow'; pl.actT = .3; pl.actDur = .7;
      return;
    }
    // relance rapide : l'adversaire est resté haut, un coéquipier est libre devant
    const opp = this.opp(t), high = opp.pl.filter(o => !o.sent && this.N(t, o.x) > .45).length;
    const quick = high >= 5 && pl.hold > .45;
    if (pl.hold < 1.4 + this.r() * .02 && !quick) return;
    // relance
    const mates = t.pl.filter(p => p !== pl && !p.sent);
    let best = null, bu = -1;
    for (const m of mates) {
      const d = hyp(m.x - pl.x, m.y - pl.y);
      const risk = this._laneRisk(pl, m.x, m.y, d > 30 ? 18 : 16, t, d > 30);
      const u = (1 - risk) * (1 - risk) + (d > 30 ? this.N(t, m.x) * .4 * (t.tac.direct / 60) : 0) + (tv(pl, 'relanceur', .1, 0)) + (quick ? this.N(t, m.x) * .5 : 0);
      if (d > 8 && d < 65 && u > bu) { bu = u; best = m; }
    }
    if (quick && (!best || bu < .55 || hyp(best.x - pl.x, best.y - pl.y) > 38)) { if (pl.hold < 1.4) return; }
    // à la main jusqu'à 38 m : roulé à terre si c'est court, à bras levé sinon ; au-delà, dégagement au pied
    if (best && hyp(best.x - pl.x, best.y - pl.y) < 38) {
      const d = hyp(best.x - pl.x, best.y - pl.y);
      pl.face = Math.atan2(best.y - pl.y, best.x - pl.x);
      pl.thr = { m: best, roll: d < 22 }; pl.thrRoll = d < 22; pl.act = 'gthrow'; pl.actT = 0; pl.actDur = .7;
      if (quick) this._yell(pl, 'Va ! Va !');
      return;
    }
    this.ball.hands = false;
    if (best) this._lobTo(pl, clamp(best.x + t.dir * 3, -P.HL + 2, P.HL - 2), best.y, best, .9, false); // dégagement au pied vers un coéquipier : il vient l'amortir
    else this._lobTo(pl, this.X(t, .6), 0, null, 1, true);
  }

  // ---------- contrôles humains ----------
  stickWorld() {
    const { mx, my } = this.inp;
    const m = Math.min(1, hyp(mx, my));
    if (m < .15) return [0, 0, 0];
    const c = Math.cos(this.camYaw), s = Math.sin(this.camYaw);
    const x = mx, y = -my;
    const wx = x * c - y * s, wy = x * s + y * c;
    const l = hyp(wx, wy);
    return [wx / l, wy / l, m];
  }
  _btn(b) {
    const held = !!this.inp.held[b];
    const tap = (this.inp.taps[b] || 0) > 0;
    if (tap) this.inp.taps[b] = 0;
    const was = !!this.prevHeld[b];
    this.prevHeld[b] = held;
    return { held, down: (held && !was) || (tap && !was), up: (!held && was) || (tap && !held) };
  }
  _setCtrl(pl) {
    if (!this.cu) { const u0 = this.users[0]; return u0 ? this._withUser(u0, () => this._setCtrl(pl)) : null; }
    if (!pl || pl === this.ctrl) return this.ctrl;
    if (pl.ctrl && pl.ctrl !== this.cu) return this.ctrl; // déjà contrôlé par un autre joueur humain
    if (this.ctrl) this.ctrl.ctrl = false;
    this.ctrl = pl; pl.ctrl = this.cu;
    return pl;
  }
  _bestSwitch(dx, dy) {
    const t = this.teams[this.hs], b = this.ball;
    let best = null, bv = 1e9;
    for (const pl of t.pl) {
      if (pl.sent || pl.ctrl || pl.role === 'G') continue;
      const it = this.intercept(pl);
      let v = it.t + hyp(pl.x - b.x, pl.y - b.y) * .02;
      if (dx || dy) { const a = Math.atan2(pl.y - this.ctrl.y, pl.x - this.ctrl.x); v += Math.abs(angDiff(Math.atan2(dy, dx), a)) * .6; }
      if (v < bv) { bv = v; best = pl; }
    }
    return best;
  }
  _human() {
    const t = this.teams[this.hs], b = this.ball;
    const B = {}; for (const k of ['pass', 'shoot', 'through', 'lob', 'sprint', 'skill', 'switch']) B[k] = this._btn(k);
    let c = this.ctrl;
    if (!c || c.sent) { if (this.mode === 'team') c = this._setCtrl(this.active(t).find(p => p.role !== 'G' && !p.ctrl)); if (!c) return; }
    const own = b.owner;
    // changement de joueur automatique
    if (this.mode === 'team') {
      if (own && own.ti === this.hs && own !== c) c = this._setCtrl(own);
      else if (b.passTo && b.passTo.ti === this.hs && b.passTo !== c && !own) c = this._setCtrl(b.passTo);
      else if (this.phase === 'setpiece' && this.sp && this.sp.ti === this.hs && this.sp.taker && this.sp.taker !== c) c = this._setCtrl(this.sp.taker);
      else if (this.autoSwitch && (!own || own.ti !== this.hs) && this.phase === 'play' && !this.charge && this.tick % 4 === 0) {
        // changement automatique : le joueur le mieux placé pour récupérer le ballon, sans voler la main pendant une course utile
        const u = this.cu, since = this.time - (u?.swT || 0);
        const s = since > .45 ? this._bestSwitch(0, 0) : null;
        if (s) {
          const busy = c.act === 'slide' || c.act === 'fall' || c.act === 'dive' || c.stun > 0;
          const tc = this.intercept(c).t + (busy ? 1.5 : 0), ts = this.intercept(s).t;
          const mv = Math.min(1, hyp(this.inp.mx, this.inp.my));
          // le joueur pousse le joystick vers le ballon : on lui laisse plus de marge
          const toward = mv > .2 && (() => { const [sx2, sy2] = this.stickWorld(); return sx2 * (b.x - c.x) + sy2 * (b.y - c.y) > 0; })();
          const margin = busy ? 0 : toward ? .85 : mv > .2 ? .45 : .22;
          const far = hyp(c.x - b.x, c.y - b.y) > 24;
          if (ts < tc - margin || (far && ts < tc - .1)) { c = this._setCtrl(s); if (u) u.swT = this.time; }
        }
      }
    }
    if (this.mode === 'team' && this.phase === 'setpiece' && this.sp?.kk?.kind === 'pen' && this.sp.ti !== this.hs) {
      const gk = t.pl.find(p => p.role === 'G' && !p.sent);
      if (gk) { if (c !== gk) c = this._setCtrl(gk); kkKeeper(this, gk, B, this.inp, this.sp.kk); return; }
    }
    let [sx, sy, sm] = this.stickWorld();
    const hasBall = own === c;
    const spTaker = this.phase === 'setpiece' && this.sp && this.sp.taker === c && this.sp.ti === this.hs;
    if (this.phase === 'setpiece' && !spTaker) { if (c.tx !== undefined) this._goTo(c, c.tx, c.ty, .8); return; }
    if (spTaker) { this._humanSetPiece(c, B, sx, sy, sm); return; }
    const att = hasBall || (own && own.ti === this.hs) || (!own && (b.passTo === c || (b.last && b.last.ti === this.hs && hyp(c.x - b.x, c.y - b.y) < 6)));
    // déplacement
    c.sprint = B.sprint.held && sm > 0;
    c.jockey = !att && B.skill.held;
    const autoRecv = !hasBall && b.passTo === c && !own && sm < .2;
    const free = c.act !== 'slide' && c.act !== 'fall' && c.act !== 'dive';
    // aide à la course : joystick lâché, le joueur reste prêt et part sur le ballon
    let chased = false;
    if (!autoRecv && this.chase && free && sm < .2 && !hasBall && this.phase === 'play' && !b.hands) {
      const pro = this.mode === 'pro';
      if (!own && !(b.passTo && b.passTo.ti === c.ti && b.passTo !== c)) {
        const it = this.intercept(c);
        // en carrière joueur, on n'y va que si on est (presque) le plus rapide de l'équipe sur le ballon
        let mine = !pro || it.t < (this.chase > 1 ? 2.5 : 1.5);
        if (!mine) { let best = 1e9; for (const p of this.teams[c.ti].pl) if (p !== c && !p.sent && p.role !== 'G') best = Math.min(best, this.intercept(p).t); mine = it.t <= best + (this.chase > 1 ? .6 : .3); }
        if (mine) { const d = hyp(it.x - c.x, it.y - c.y); this._goTo(c, it.x, it.y, d > 6 ? 1 : .85); chased = true; }
      } else if (own && own.ti !== c.ti) {
        const d = hyp(own.x - c.x, own.y - c.y);
        if (!pro || d < 12) {
          // on se place entre le porteur et notre but, puis on le contient
          const gx = -this.teams[c.ti].dir * P.HL, dg = hyp(gx - own.x, -own.y) || 1;
          const tx = own.x + (gx - own.x) / dg * 1.3 + own.vx * .25, ty = own.y + (-own.y) / dg * 1.3 + own.vy * .25;
          this._goTo(c, tx, ty, d > 5 ? .95 : .7);
          if (d < 4) { c.jockey = true; c.faceTo = Math.atan2(own.y - c.y, own.x - c.x); }
          chased = true;
        }
      }
    }
    // joystick poussé vers un ballon libre : on corrige la trajectoire vers le point où on peut le prendre
    if (!autoRecv && !chased && this.chase && free && sm >= .2 && !hasBall && !own && this.phase === 'play' && !b.hands && !(b.passTo && b.passTo.ti === c.ti && b.passTo !== c)) {
      const it = this.intercept(c), dx = it.x - c.x, dy = it.y - c.y, d = hyp(dx, dy);
      if (d > .3) {
        const cos = (sx * dx + sy * dy) / d, strong = this.chase > 1;
        // forte : il suffit de pousser à peu près vers le ballon ; normale : dans un cône plus étroit
        const cmin = strong ? .05 : .42, k = strong ? 1 : .85;
        const w = k * clamp((cos - cmin) / .25, 0, 1);
        if (w > 0) {
          const nx = sx * (1 - w) + dx / d * w, ny = sy * (1 - w) + dy / d * w, nl = hyp(nx, ny) || 1;
          sx = nx / nl; sy = ny / nl; sm = Math.max(sm, w * .9);
          // on accélère tout seul si un adversaire peut arriver avant nous
          if (d > (strong ? 2 : 4) && w > .5 && !c.sprint) {
            let ot = 1e9; for (const p of this.teams[1 - c.ti].pl) if (!p.sent) ot = Math.min(ot, this.intercept(p).t);
            if (ot < it.t + (strong ? 1.2 : .35)) c.sprint = true;
          }
        }
      }
    }
    // joystick poussé vers le porteur adverse : on vise le côté de notre but pour le contenir
    if (!autoRecv && !chased && this.chase && free && sm >= .2 && !hasBall && own && own.ti !== c.ti && this.phase === 'play' && !b.hands) {
      const gx = -this.teams[c.ti].dir * P.HL, dg = hyp(gx - own.x, -own.y) || 1, d0 = hyp(own.x - c.x, own.y - c.y);
      const off = d0 > 3 ? 1.3 : .6, tx = own.x + (gx - own.x) / dg * off + own.vx * .3, ty = own.y + (-own.y) / dg * off + own.vy * .3;
      const dx = tx - c.x, dy = ty - c.y, d = hyp(dx, dy);
      if (d > .3 && d0 < 25) {
        const strong = this.chase > 1, cos = (sx * dx + sy * dy) / d;
        const w = (strong ? .85 : .6) * clamp((cos - (strong ? .35 : .6)) / .25, 0, 1);
        if (w > 0) { const nx = sx * (1 - w) + dx / d * w, ny = sy * (1 - w) + dy / d * w, nl = hyp(nx, ny) || 1; sx = nx / nl; sy = ny / nl; }
      }
    }
    if (autoRecv) { const it = this.intercept(c); this._goTo(c, it.x, it.y, 1); }
    else if (chased) { /* déplacement déjà réglé par l'aide à la course */ }
    else if (free) {
      let v = c.sprint ? c.maxSpd : c.maxSpd * (c.jockey ? .5 : .72);
      c.dvx = sx * v * sm; c.dvy = sy * v * sm;
      if (c.jockey && own) c.faceTo = Math.atan2(own.y - c.y, own.x - c.x);
    }
    if (own && own.ti !== this.hs && this.mode === 'team') {
      // défense
      if (B.pass.down || B.switch.down) { this._setCtrl(this._bestSwitch(sx, sy)); return; }
      if (B.shoot.down && !c.act && c.cd <= 0) this._tackle(c);
      if (B.lob.down && !c.act && c.cd <= 0) { if (sm) c.face = Math.atan2(sy, sx); this._slide(c); }
      t.callPress = B.through.held;
      return;
    }
    if (own && own.ti !== this.hs && this.mode === 'pro') {
      if (B.shoot.down && !c.act && c.cd <= 0) this._tackle(c);
      if (B.lob.down && !c.act && c.cd <= 0) { if (sm) c.face = Math.atan2(sy, sx); this._slide(c); }
      return;
    }
    if (own && own.ti === this.hs && own !== c) {
      // mode joueur : demander le ballon
      if (B.pass.down) { this.pendingReq = { pl: c, t: this.time, through: false }; this.emit('call'); }
      if (B.through.down) { this.pendingReq = { pl: c, t: this.time, through: true }; this.emit('call'); }
      return;
    }
    if (!own && !att && this.mode === 'team' && (B.pass.down || B.switch.down)) { this._setCtrl(this._bestSwitch(sx, sy)); return; }
    // ballon disputé : tir = tacle debout (on pique le ballon), centre = tacle glissé
    if (!own && !att && !c.act && c.cd <= 0) {
      const db = hyp(c.x - b.x, c.y - b.y);
      if (B.shoot.down && db < 2.5) { this._tackle(c); return; }
      if (B.lob.down && db < 3.5) { c.face = sm ? Math.atan2(sy, sx) : Math.atan2(b.y - c.y, b.x - c.x); this._slide(c); return; }
    }
    // attaque : charge puis frappe
    if (hasBall && B.skill.down && sm > 0 && !B.shoot.held) {
      const rel = angDiff(c.face, Math.atan2(sy, sx));
      if (Math.abs(rel) < .6) this._skill(c, 'knock', 0);
      else if (Math.abs(rel) > 2.3) this._skill(c, 'dragback', 0);
      else this._skill(c, 'cut', Math.sign(rel));
    } else if (hasBall && B.skill.down && sm === 0) this._skill(c, 'roulette', 1);
    for (const k of ['shoot', 'pass', 'through', 'lob']) {
      if (B[k].down && !this.charge) this.charge = { b: k, t: 0, fin: false };
    }
    if (this.charge) {
      const ch = this.charge;
      ch.t += DT;
      if (ch.b === 'shoot' && B.skill.held) ch.fin = true;
      if (ch.b === 'lob' && B.skill.held) ch.chip = true;
      const full = ch.b === 'shoot' ? 1.05 : .9;
      const power = clamp(ch.t / full, .08, 1);
      if (B[ch.b].up || ch.t > 1.6) {
        this.charge = null;
        const dir = sm ? [sx, sy] : [Math.cos(c.face), Math.sin(c.face)];
        if (hasBall || b.owner === c) this._humanKick(c, ch.b, power, dir, ch.fin, ch.chip, sm > 0);
        else c.queued = { b: ch.b, power, dir, fin: ch.fin, chip: ch.chip, stick: sm > 0, t: this.time };
      }
    }
  }
  _humanKick(c, b, power, dir, fin, chip, stick) {
    const ku = this.userOf(c);
    if (ku && ku !== this.cu) return this._withUser(ku, () => this._humanKick(c, b, power, dir, fin, chip, stick));
    const t = this.teams[c.ti];
    if (b === 'shoot') {
      const gx = t.dir * P.HL;
      let aimY;
      const toGoal = (gx - c.x) * dir[0] * t.dir > 0 || !stick;
      if (stick && Math.abs(dir[0]) > .2 && toGoal) {
        const k = (gx - c.x) / dir[0];
        aimY = c.y + dir[1] * k;
      } else if (stick) aimY = Math.sign(dir[1] * t.dir) * 3 * t.dir;
      else { const gk = this.opp(t).pl.find(p => p.role === 'G'); aimY = (gk && gk.y > c.y * .1 ? -1 : 1) * 2.6; }
      aimY = clamp(aimY, -P.GW / 2 + .3, P.GW / 2 - .3);
      if (Math.abs(aimY) < 1.2 && stick) aimY = aimY * .5;
      const aimZ = clamp(.25 + power * 1.7, .2, 2.6);
      this._shoot(c, aimY, aimZ, power, fin, chip);
    } else if (b === 'pass' || b === 'through') {
      let recv = this._pickReceiver(c, dir, power, b === 'through');
      if (!recv && !stick) recv = this._pickReceiver(c, dir, power, b === 'through', false, Math.PI);
      if (recv) {
        let tx, ty;
        if (b === 'through') {
          let rx = recv.vx, ry = recv.vy; const rl = hyp(rx, ry);
          if (rl < 2 || (rx * t.dir) < 0) { rx = t.dir * 1 + dir[0] * .4; ry = dir[1] * .4; } else { rx /= rl; ry /= rl; rx = rx * .5 + dir[0] * .5; ry = ry * .5 + dir[1] * .5; }
          const l2 = hyp(rx, ry) || 1;
          const ld = 4 + power * 13 * (tv(c, 'visionnaire', 1.15, 1));
          tx = recv.x + rx / l2 * ld; ty = recv.y + ry / l2 * ld;
          recv.ai.run = this.time + 1.8; recv.ai.rx = tx; recv.ai.ry = ty;
        } else {
          const d = hyp(recv.x - c.x, recv.y - c.y), lead = .3 + d / 30;
          tx = recv.x + recv.vx * lead; ty = recv.y + recv.vy * lead;
        }
        tx = clamp(tx, -P.HL + 1, P.HL - 1); ty = clamp(ty, -P.HW + 1, P.HW - 1);
        this._passTo(c, recv, tx, ty, power, b);
        if (this.mode === 'team') this._setCtrl(recv);
      } else {
        const d = 8 + power * 30;
        this._passTo(c, null, clamp(c.x + dir[0] * d, -P.HL + 1, P.HL - 1), clamp(c.y + dir[1] * d, -P.HW + 1, P.HW - 1), power, b);
      }
    } else if (b === 'lob') {
      const n = this.N(t, c.x);
      if (chip && n > .7) { this._shoot(c, 0, 2, power, false, true); return; }
      if (n > .7 && Math.abs(c.y) > 12) {
        // centre : vise le meilleur coéquipier dans la surface, près ou loin selon la puissance
        const near = -Math.sign(c.y);
        const tgts = t.pl.filter(p => !p.sent && p !== c && this.N(t, p.x) > .78 && Math.abs(p.y) < 16);
        let tg = null, bv = 1e9;
        const wantY = c.y * (.35 - power * .6);
        for (const p of tgts) { const v = Math.abs(p.y - wantY) + Math.abs(this.N(t, p.x) - .9) * 30; if (v < bv) { bv = v; tg = p; } }
        const bx = tg && tg.ai.box;
        const tx = bx ? bx.x : tg ? tg.x + tg.vx * .8 : this.X(t, .9), ty = bx ? bx.y : tg ? tg.y + tg.vy * .8 : wantY + near;
        this._crossTo(c, tg, tx, ty, power < .25 && hyp(tx - c.x, ty - c.y) < 24 ? 'low' : 'high');
        if (tg && this.mode === 'team') this._setCtrl(tg);
        return;
      }
      const recv = this._pickReceiver(c, dir, power, false, true);
      if (recv) { this._lobTo(c, recv.x + recv.vx * 1.1, recv.y + recv.vy * 1.1, recv, power); if (this.mode === 'team') this._setCtrl(recv); }
      else { const d = 15 + power * 35; this._lobTo(c, clamp(c.x + dir[0] * d, -P.HL + 1, P.HL - 1), clamp(c.y + dir[1] * d, -P.HW + 1, P.HW - 1), null, power); }
    }
  }
  _pickReceiver(c, dir, power, through, lob = false, coneOverride = null) {
    const t = this.teams[c.ti];
    const want = (lob ? 20 : 8) + power * (lob ? 40 : 30);
    let best = null, bv = 1e9;
    const da = Math.atan2(dir[1], dir[0]);
    const cone = coneOverride ?? (.35 + this.assist * .45);
    for (const m of t.pl) {
      if (m === c || m.sent) continue;
      const d = hyp(m.x - c.x, m.y - c.y);
      if (d < 3) continue;
      const a = Math.abs(angDiff(da, Math.atan2(m.y - c.y, m.x - c.x)));
      if (a > cone) continue;
      const v = a * 18 + Math.abs(d - want) * .25 * (1 - this.assist * .5) + (through && m.ai.run > this.time ? -3 : 0);
      if (v < bv) { bv = v; best = m; }
    }
    return best;
  }
  _humanSetPiece(c, B, sx, sy, sm) {
    const sp = this.sp, t = this.teams[c.ti];
    c.dvx = 0; c.dvy = 0;
    if (sp.kk && sp.ready && kkHuman(this, c, B, this.inp)) return;
    if (!sp.ready) { for (const k of ['shoot', 'pass', 'through', 'lob']) if (B[k].down) sp.pre = { b: k, t0: this.time }; return; }
    const gx = t.dir * P.HL;
    sp.aimX = sp.aimX ?? 0; sp.aimY = sp.aimY ?? 0;
    if (sm) { sp.aimX = clamp(sp.aimX + sx * DT * 1.4, -1, 1); sp.aimY = clamp(sp.aimY + sy * DT * 1.4, -1, 1); }
    if (sp.pre && !this.charge) { this.charge = { b: sp.pre.b, t: Math.min(.9, this.time - sp.pre.t0) }; sp.pre = null; }
    for (const k of ['shoot', 'pass', 'through', 'lob']) if (B[k].down && !this.charge) this.charge = { b: k, t: 0 };
    if (!this.charge) return;
    const ch = this.charge; ch.t += DT;
    if (B.skill.held) ch.fin = true;
    const power = clamp(ch.t / (ch.b === 'shoot' ? 1.05 : .9), .08, 1);
    if (!(B[ch.b].up || !B[ch.b].held || ch.t > 1.6)) return;
    this.charge = null;
    sp.done = true; this.phase = 'play';
    let dir = sm ? [sx, sy] : [Math.cos(c.face), Math.sin(c.face)];
    if (!sm && sp.type === 'kickoff') {
      const mate = this.active(t).filter(p => p !== c && p.role !== 'G').sort((a, q) => hyp(a.x - c.x, a.y - c.y) - hyp(q.x - c.x, q.y - c.y))[0];
      if (mate) { const l = hyp(mate.x - c.x, mate.y - c.y) || 1; dir = [(mate.x - c.x) / l, (mate.y - c.y) / l]; }
    }
    if (sp.type === 'penalty') {
      const aimY = clamp(-sp.aimY * t.dir * 3.3, -3.4, 3.4) || (sm ? sy * 3 : 0);
      const ay = sm ? clamp(sy * t.dir * 3.3, -3.4, 3.4) : aimY;
      this._shoot(c, ay, clamp(.3 + power * 1.9, .2, 2.7), power, false, false, true);
      return;
    }
    if (sp.type === 'corner' && ch.b === 'lob') {
      const tx = gx - t.dir * (8 + (1 - power) * 4 - sp.aimX * 4 * t.dir), ty = sp.aimY * 9 - Math.sign(sp.y) * 2;
      this._crossTo(c, null, tx, ty, 'high'); return;
    }
    if (sp.type === 'freekick' && ch.b === 'shoot') {
      const aimY = clamp(dir[1] * 3.3 * Math.sign(t.dir) * (sm ? 1 : 0) + sp.aimY * 3 * t.dir, -3.4, 3.4);
      this._shoot(c, aimY, clamp(1 + power * 1.3, .4, 2.6), power, ch.fin || true, false, true); return;
    }
    if (sp.type === 'goalkick' && ch.b === 'lob') { const d = 30 + power * 35; this._lobTo(c, c.x + dir[0] * d, clamp(c.y + dir[1] * d, -P.HW + 2, P.HW - 2), this._pickReceiver(c, dir, power, false, true), 1, true); return; }
    this._humanKick(c, ch.b === 'shoot' ? 'pass' : ch.b, power, dir, false, false, sm > 0);
  }

  // ---------- gestes ----------
  _errMul(pl) {
    const t = this.teams[pl.ti];
    const [, nd] = this.nearestOpp(pl);
    const pres = nd < 1.2 ? 1.6 : nd < 2.5 ? 1.25 : 1;
    const fat = 1 + (1 - pl.st) * .6;
    return pres * fat * (t.hasUser ? this.diff.hErr ?? 1 : t.ai.err);
  }
  // mauvais pied : un ballon pris du côté faible part moins juste (5 étoiles = aucune différence)
  _wf(pl, a) {
    const wf = pl.p.wf || 3; if (wf >= 5) return 1;
    const side = Math.sin(a - pl.face); // > 0 : à gauche du joueur
    const weak = pl.p.foot === 'G' ? side < -.25 : side > .25;
    return weak && this.r() < .75 ? 1 + (5 - wf) * .12 : 1;
  }
  _release(pl, type) {
    const b = this.ball;
    if (b.owner) b.owner.hold = 0;
    b.owner = null; b.hands = false; b.inNet = false; b.top = 0; b.kn = 0;
    b.last = pl; pl.cd = .32;
    pl.act = 'kick'; pl.actT = 0; pl.actDur = .32;
    if (type === 'header') { pl.act = 'header'; pl.actDur = .5; }
    // hors-jeu : position des coéquipiers au moment de la passe
    const t = this.teams[pl.ti], o = this.opp(t);
    const defs = this.active(o).map(p => [this.N(t, p.x), p]).sort((a, c) => c[0] - a[0]);
    const second = defs[1]?.[0] ?? 1, secP = defs[1]?.[1] || null;
    const bn = this.N(t, b.x);
    b.off = new Set(); b.offV = null;
    if (this.sp?.type !== 'throw' && this.sp?.type !== 'corner' && this.sp?.type !== 'goalkick') {
      for (const m of t.pl) if (m !== pl && !m.sent) {
        const mn = this.N(t, m.x);
        if (mn > .5 && mn > bn + .002 && mn > second + .004) b.off.add(m);
        // l'assistant laisse jouer les positions très serrées (moins de 40 cm) : la VAR pourra revoir
        else if (mn > .5 && mn > bn + .002 && mn > second - .0095) (b.offV || (b.offV = [])).push({ pl: m, margin: (mn - second) * P.L, attX: m.x, attY: m.y, defX: secP ? secP.x : m.x, defY: secP ? secP.y : 0, ai: this.players.indexOf(m), di: secP ? this.players.indexOf(secP) : -1, head: this.replay.head, tick: this.tick });
      }
    }
    this.sp_pen = this.sp?.type === 'penalty';
    this.sp = null;
    this.emit('kick', { pow: hyp(b.vx, b.vy, b.vz) });
  }
  _passTo(pl, recv, tx, ty, power, kind) {
    const b = this.ball;
    const d = hyp(tx - pl.x, ty - pl.y) || 1;
    let arrive = kind === 'through' ? 6 + power * 5 : 7.5 + power * 6.5;
    let v0 = Math.sqrt(arrive * arrive + 2 * 3.2 * WX.roll * d);
    v0 = Math.min(v0, 15 + pl.A.pas * .13);
    let a = Math.atan2(ty - pl.y, tx - pl.x);
    const body = Math.abs(angDiff(pl.face, a)) > 1.8 ? 1.5 : 1;
    const skill = kind === 'through' ? pl.A.vis : pl.A.pas;
    let sig = (.012 + (1 - skill / 100) * .07) * this._errMul(pl) * body * (kind === 'pass' ? tv(pl, 'chirurgien', .55, 1) : 1) * (1 + Math.max(0, d - 25) / 40) * this._wf(pl, a);
    if (pl.oneTouch) sig *= 1.35;
    a += this.r.gauss() * sig;
    v0 *= 1 + this.r.gauss() * sig * .6;
    b.vx = Math.cos(a) * v0; b.vy = Math.sin(a) * v0; b.vz = v0 > 20 ? .6 : 0; b.spin = 0;
    b.x = pl.x + Math.cos(a) * .5; b.y = pl.y + Math.sin(a) * .5; b.z = P.BR;
    pl.face = a;
    b.passTo = recv; b.passT = this.time;
    b.lk = { pl, type: kind, t: this.time, recv };
    pl.s.pa++; this.teams[pl.ti].st.pa++;
    this._release(pl, 'pass');
    // une-deux : après une passe courte dans le camp adverse, le passeur IA file vers l'avant pour se proposer
    const tm = this.teams[pl.ti];
    if (!pl.ctrl && recv && kind === 'pass' && d < 20 && this.N(tm, pl.x) > .42 && pl.role !== 'G' && this.phase === 'play' && this.r() < .22 * (tm.ai.runs ?? 1)) {
      const lane = clamp(pl.y + (recv.y - pl.y) * -.3, -P.HW + 4, P.HW - 4);
      pl.ai.run = this.time + 1.5 + this.r() * .6; pl.ai.rx = clamp(pl.x + tm.dir * (10 + this.r() * 5), -P.HL + 3, P.HL - 3); pl.ai.ry = lane;
    }
  }
  _lobTo(pl, tx, ty, recv, power, clear = false, cross = false) {
    const b = this.ball;
    if (recv && !clear && recv.ti === pl.ti) {
      // ballon long : on le pose du côté du receveur où le défenseur ne peut pas couper (derrière ou à côté de lui)
      const [op, od] = this.nearestOpp(recv, tx, ty);
      if (op && od < 4) {
        const k = Math.min(2, (4 - od) * .55) / (od || 1);
        tx = clamp(tx + (tx - op.x) * k, -P.HL + 1, P.HL - 1); ty = clamp(ty + (ty - op.y) * k, -P.HW + 1, P.HW - 1);
      }
    }
    let d = hyp(tx - pl.x, ty - pl.y) || 1;
    const T = clamp(.75 + d / 24 + (clear ? .5 : 0), .8, 3.4);
    let a = Math.atan2(ty - pl.y, tx - pl.x);
    const skill = cross ? (pl.A.vis + pl.A.pas) / 2 + (tv(pl, 'centreur', 10, 0)) : pl.A.vis;
    const sig = (.018 + (1 - skill / 100) * .08) * this._errMul(pl) * (clear ? 1.6 : 1) * (clear ? 1 : this._wf(pl, a));
    a += this.r.gauss() * sig;
    d *= 1 + this.r.gauss() * sig * .8;
    if (!clear) {
      // trajectoire calculée : le ballon redescend à hauteur de poitrine pile sur le receveur
      const [vh, vz] = this._solveFlight(d, T, .45);
      b.vx = Math.cos(a) * vh; b.vy = Math.sin(a) * vh; b.vz = vz;
    } else {
      const vh = d / T * (1 + .0055 * d / T * T * .5);
      b.vx = Math.cos(a) * vh; b.vy = Math.sin(a) * vh; b.vz = G * T / 2 * .93;
    }
    b.spin = cross ? -Math.sign(pl.y) * Math.sign(b.vx) * 1.2 * this.teams[pl.ti].dir * 0 : 0;
    b.x = pl.x + Math.cos(a) * .4; b.y = pl.y + Math.sin(a) * .4; b.z = .2;
    pl.face = a;
    b.passTo = recv; b.passT = this.time;
    b.lk = { pl, type: cross ? 'cross' : clear ? 'clear' : 'lob', t: this.time, recv, tx, ty };
    if (!clear) { pl.s.pa++; this.teams[pl.ti].st.pa++; }
    this._release(pl, 'lob');
  }
  _shoot(pl, aimY, aimZ, power, finesse, chip, setPiece = false) {
    const b = this.ball, t = this.teams[pl.ti];
    const gx = t.dir * P.HL;
    const header = b.z > 1.2;
    const d = hyp(gx - pl.x, aimY - pl.y);
    let v;
    if (header) v = 9 + pl.A.tet * .09 + power * 4;
    else if (chip) v = 10 + d * .25;
    else v = 14 + power * (10 + pl.A.pui * .12) * (tv(pl, 'missile', 1.1, 1)) * (finesse ? .78 : 1);
    const skill = header ? pl.A.tet + (tv(pl, 'tete', 8, 0)) : pl.A.fin;
    const inBox = Math.abs(gx - pl.x) < P.BOXD && Math.abs(pl.y) < P.BOXW / 2;
    let sig = (.012 + (1 - skill / 100) * .07) * this._errMul(pl);
    sig *= 1 + Math.max(0, power - .78) * 1.8;
    sig *= 1 + d / 45; // de loin, on cadre beaucoup moins
    if (finesse) sig *= tv(pl, 'finesse', .62, .82);
    if (inBox) sig *= tv(pl, 'renard', .78, 1);
    if (setPiece) sig *= tv(pl, 'coupfranc', .7, 1);
    if (pl.oneTouch) sig *= 1.25;
    const body = Math.abs(angDiff(pl.face, Math.atan2(aimY - pl.y, gx - pl.x))) > 1.6 ? 1.6 : 1;
    sig *= body;
    if (!header) sig *= this._wf(pl, Math.atan2(aimY - pl.y, gx - pl.x));
    let a = Math.atan2(aimY - pl.y, gx - pl.x) + this.r.gauss() * sig;
    const T = d / v;
    let tz = aimZ + this.r.gauss() * sig * d * .5 + Math.max(0, power - .85) * this.r() * 3;
    let vz;
    if (chip) { const Tc = clamp(d / 14, .8, 2.2); v = d / Tc; vz = G * Tc / 2 + (tz - b.z) / Tc * .3; }
    else vz = (tz - b.z) / T + .5 * G * T * .96;
    let spin = 0;
    if (finesse && !header) {
      const side = Math.sign(aimY - pl.y * .3) || 1;
      const sa = .22 * side * -t.dir;
      spin = -sa * v * 1.25 / Math.max(.4, T);
      a += sa * .55;
    }
    b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = vz; b.spin = spin;
    b.passTo = null;
    pl.face = Math.atan2(aimY - pl.y, gx - pl.x);
    const xg = this._xg(t, pl.x, pl.y, true) * (header ? .7 : 1);
    b.lk = { pl, type: header ? 'header' : 'shot', t: this.time, xg, shot: true };
    pl.s.sh++; pl.s.xg += xg; t.st.sh++; t.st.xg += xg;
    this._release(pl, header ? 'header' : 'shot');
    this._planSave(pl);
    this.emit('shot', { name: pl.name, ti: pl.ti, header, xg, d: Math.round(d), on: !!this.save?.onTarget, setPiece });
    const kmh = Math.round(v * 3.6);
    if (power > .8 && !header) this.emit('bigshot', { kmh });
  }
  _planSave(shooter) {
    const t = this.opp(this.teams[shooter.ti]);
    const gk = t.pl.find(p => p.role === 'G' && !p.sent);
    this.save = null;
    if (!gk) return;
    this._predict();
    const a = this.pred, gx = -t.dir * P.HL;
    // instant où le ballon arrive au niveau du gardien (ou sur la ligne)
    let hit = -1;
    for (let i = 1; i <= 60; i++) {
      const x = a[i * 3];
      if ((x - gk.x) * t.dir <= .3 || Math.abs(x) >= P.HL) { hit = i; break; }
    }
    if (hit < 0) return;
    const ix = a[hit * 3], iy = a[hit * 3 + 1], iz = a[hit * 3 + 2];
    // cadré ?
    let k = hit; while (k < 60 && Math.abs(a[k * 3]) < P.HL) k++;
    const ly = a[k * 3 + 1], lz = a[k * 3 + 2];
    const onTarget = Math.abs(ly) < P.GW / 2 && lz < P.GH;
    if (onTarget) { shooter.s.sot++; this.teams[shooter.ti].st.sot++; }
    const tHit = hit * .05;
    const react = clamp(.24 - gk.A.gb * .0012, .09, .25) * (this.teams[gk.ti].hasUser ? 1 : this.teams[gk.ti].ai.gk ?? this.teams[gk.ti].ai.err);
    // un vrai plongeon couvre 3 m environ en 0,7 s : un tir bien placé dans un coin bat le gardien.
    // À ras de terre loin du corps, il faut descendre : c'est plus long qu'un ballon à hauteur des mains
    const lat = Math.abs(iy - gk.y), low = iz < .45 && lat > 1.4 ? .35 : 0;
    const dist = hyp(lat, Math.max(0, iz - 1.2) * .8) + low;
    const dive = 3.05 + gk.A.gb * .03 + (tv(gk, 'chat', .5, 0));
    const reach = .9 + dive * Math.max(0, tHit - react);
    const speed = hyp(this.ball.vx, this.ball.vy);
    let p = 0;
    if (onTarget || Math.abs(ly) < P.GW / 2 + .8) {
      // marge du gardien : de loin il a le temps d'arriver, de près le moindre écart suffit
      const spare = reach - dist;
      if (spare >= 0) p = clamp((1 - Math.exp(-spare / .45)) * .98 - Math.max(0, speed - 22) * .012 + (gk.A.gb - 70) * .005, 0, .97);
      else p = 0;
    }
    const will = this.r() < p;
    this.save = { gk, t0: this.time, react, ix, iy, iz, tHit, will, onTarget, done: false, shooter };
  }
  // tacle debout (comme dans les grands jeux de foot) : le défenseur vise le ballon là où il sera au moment du contact,
  // se fend dessus et le pied arrive pile à ce moment (_standHit). Un bon défenseur va chercher plus loin.
  _tackle(pl) {
    const b = this.ball, own = b.owner && b.owner.ti !== pl.ti && !b.hands ? b.owner : null;
    pl.act = 'tackle'; pl.actT = 0; pl.actDur = .5; pl.cd = .5; pl.tkDone = false; pl.tkStart = this.time; pl.tkRes = ''; pl.lunge = null;
    const vx = own ? own.vx : b.vx, vy = own ? own.vy : b.vy;
    const px = b.x + vx * TK_T, py = b.y + vy * TK_T, tx = px - pl.x, ty = py - pl.y, d = hyp(tx, ty);
    if (d < 4.4 && (own || b.z < 1)) {
      pl.face = Math.atan2(ty, tx);
      const maxL = 1.45 + (pl.A.tac - 60) / 110 + tv(pl, 'mur', .3, 0) + (pl.ctrl ? .4 : 0);
      const need = clamp(d - .62, 0, maxL), ux = tx / (d || 1), uy = ty / (d || 1);
      let lx = ux * need / TK_T, ly = uy * need / TK_T;
      const ll = hyp(lx, ly); if (ll > 10.5) { lx = lx / ll * 10.5; ly = ly / ll * 10.5; }
      pl.lunge = { x: lx, y: ly };
    }
  }
  // position du défenseur par rapport au porteur : 0 = dans son dos, π = face à face
  _tkRel(pl, own) {
    const dirO = own.spd > 1.5 ? Math.atan2(own.vy, own.vx) : own.face;
    return Math.abs(angDiff(dirO, Math.atan2(own.y - pl.y, own.x - pl.x)));
  }
  _standHit(pl) {
    const b = this.ball, own = b.owner, hum = !!pl.ctrl, R = this.refMul * (hum ? this.diff.hFoul ?? 1 : 1);
    const reach = .95 + tv(pl, 'mur', .15, 0) + (pl.A.tac - 60) / 400 + (hum ? .12 : 0);
    const leg = pl.lunge ? .78 : .55; // en fente, la jambe va plus loin (et contourne le porteur)
    const fx = pl.x + Math.cos(pl.face) * leg, fy = pl.y + Math.sin(pl.face) * leg; // pied tendu
    const db = hyp(b.x - fx, b.y - fy);
    const clean = 1.25 - pl.A.tac / 200; // un bon défenseur fait moins de fautes
    const miss = () => { pl.tkRes = 'miss'; pl.stun = (.4 - pl.A.tac / 400) * (hum ? .7 : 1); };
    if (!own) {
      if (b.hands) return;
      // ballon libre : on le touche du bout du pied
      if (db < reach && b.z < .7) {
        const bs = hyp(b.vx, b.vy);
        if (bs < 7.5 && this.r() < .58 + pl.A.ctl / 250 + (hum ? .1 : 0)) { if (b.lk && b.lk.pl.ti !== pl.ti) pl.s.ic++; this._gainBall(pl); pl.tkRes = 'win'; }
        else {
          const a = pl.face + this.r.gauss() * .5;
          b.vx = Math.cos(a) * 4; b.vy = Math.sin(a) * 4; b.vz = .3; b.last = pl; b.passTo = null;
          if (b.lk && b.lk.pl.ti !== pl.ti) pl.s.ic++;
          b.lk = null; pl.tkRes = 'poke';
        }
        return;
      }
      // tacle en retard : le ballon était déjà parti quand le défenseur s'est lancé
      const lk = b.lk, ex = lk && lk.pl;
      if (ex && ex.ti !== pl.ti && !ex.sent && lk.t < pl.tkStart - .05 && this.time - lk.t < .4 && hyp(ex.x - fx, ex.y - fy) < .7 && this.r() < .3 * clean * R) this._foul(pl, ex, false, 'retard');
      else miss();
      return;
    }
    if (own.ti === pl.ti || b.hands) return;
    const rel = this._tkRel(pl, own);
    const behind = rel < 1, front = rel > 1.9, side = !behind && !front;
    // le porteur protège le ballon : son corps est entre le défenseur et le ballon
    const shield = hyp(b.x - pl.x, b.y - pl.y) > hyp(own.x - pl.x, own.y - pl.y) + .2;
    const dp = hyp(own.x - fx, own.y - fy);
    pl.face = Math.atan2(b.y - pl.y, b.x - pl.x);
    if (db <= reach) {
      // de face on gagne souvent le duel, de côté un peu moins, dans le dos rarement
      const base = hum ? (front ? .74 : side ? .65 : .42) : (front ? .62 : side ? .56 : .38);
      const p = base + (pl.A.tac - own.A.dri) / 110 + tv(pl, 'mur', .12, 0) + (pl.jockey ? .06 : 0)
        - (own.evade > 0 ? .25 + own.p.sm * .03 : 0) - tv(own, 'technique', .06, 0)
        - (shield ? .12 : 0) + (hum ? this.diff.hTk || 0 : 0);
      if (this.r() < p) {
        pl.s.tk++; this.teams[pl.ti].st.tk++;
        const keep = (.42 + pl.A.ctl / 300) * (front ? 1 : side ? .85 : .6) + (hum ? .12 : 0), u = this.r();
        if (u < keep) { this._gainBall(pl); pl.tkRes = 'win'; }
        else if (u < keep + (1 - keep) * .62) {
          // ballon piqué : il part devant le défenseur, vers un partenaire s'il y en a un dans l'axe
          let a = pl.face + this.r.gauss() * .45, mate = null, bd = 13;
          for (const q of this.teams[pl.ti].pl) {
            if (q === pl || q.sent || q.role === 'G') continue;
            const dq = hyp(q.x - b.x, q.y - b.y), aq = Math.atan2(q.y - b.y, q.x - b.x);
            if (dq > 3 && dq < bd && Math.abs(angDiff(pl.face, aq)) < .9) { bd = dq; mate = q; a = aq + this.r.gauss() * .12; }
          }
          const sp = mate ? clamp(bd * .9, 5, 9) : 5.5;
          b.owner = null; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.vz = .2; b.last = pl; b.passTo = mate; b.passT = this.time; b.lk = null; own.cd = .45;
          pl.tkRes = 'poke';
        } else {
          // contre : le ballon reste entre les deux, à qui réagit le plus vite
          const a = this.r() * Math.PI * 2;
          b.owner = null; b.vx = Math.cos(a) * 2.4; b.vy = Math.sin(a) * 2.4; b.vz = .35; b.last = pl; b.passTo = null; b.lk = null;
          own.cd = .35; pl.cd = .2; pl.tkRes = 'block';
        }
        // le porteur perd l'équilibre ; lancé à pleine vitesse face à un tacle franc, il tombe
        if (front && own.spd > 4.5 && this.r() < .28) { own.act = 'fall'; own.actT = 0; own.actDur = .85; own.cd = .6; }
        else { own.stun = .3; own.vx *= .45; own.vy *= .45; if (!own.act) { own.act = 'bump'; own.actT = 0; own.actDur = .4; } }
        this.emit('tackle', { name: pl.name, ti: pl.ti, vic: own.name });
        return;
      }
      // tacle raté : la faute n'arrive que si le défenseur était mal placé
      if (dp < .9 && this.r() < (behind ? .2 : shield ? .1 : .015) * clean * R) { this._foul(pl, own, false, behind ? 'dos' : shield ? 'masque' : ''); return; }
      miss(); own.s.drb++;
    } else if (dp < .85) {
      // la jambe arrive sur l'homme et pas sur le ballon
      if (this.r() < (behind ? .3 : shield ? .2 : side ? .08 : .035) * clean * R) { this._foul(pl, own, false, behind ? 'dos' : shield ? 'masque' : 'homme'); return; }
      miss(); own.vx *= .8; own.vy *= .8;
      if (!own.act) { own.act = 'bump'; own.actT = 0; own.actDur = .3; }
    } else miss(); // dans le vide
  }
  _slide(pl) {
    pl.act = 'slide'; pl.actT = 0; pl.actDur = .75; pl.cd = .9; pl.tkStart = this.time;
    const v = Math.max(pl.spd, 6.5) * (tv(pl, 'glissade', 1.15, 1));
    // visée : le ballon là où il sera quand le pied arrive, s'il est à peu près dans la direction choisie
    const b = this.ball, own = b.owner && b.owner.ti !== pl.ti ? b.owner : null;
    if (!b.hands && (own || (!b.owner && b.z < 1))) {
      const vx = own ? own.vx : b.vx, vy = own ? own.vy : b.vy;
      // distance parcourue en glissant : v·(t − t²/(2·durée)) ; premier instant où le pied peut croiser le ballon
      let t = -1;
      for (let k = 0; k <= 31; k++) { const tt = k * .02; if (v * (tt - tt * tt / 1.5) + .75 >= hyp(b.x + vx * tt - pl.x, b.y + vy * tt - pl.y)) { t = tt; break; } }
      if (t >= 0) {
        const a = Math.atan2(b.y + vy * t - pl.y, b.x + vx * t - pl.x);
        if (Math.abs(angDiff(pl.face, a)) < (pl.ctrl ? (this.chase > 1 ? 1.1 : .75) : .5)) pl.face = a;
      }
    }
    pl.slideV = { x: Math.cos(pl.face) * v, y: Math.sin(pl.face) * v };
    pl.slideHit = false;
  }
  _skill(pl, kind, side) {
    if (pl.act || this.ball.owner !== pl) return;
    const sm = pl.p.sm;
    pl.act = 'skill'; pl.actT = 0; pl.actDir = side; pl.skillKind = kind;
    const q = clamp((pl.A.dri + sm * 8) / 120 + (tv(pl, 'technique', .1, 0)), .3, 1);
    if (kind === 'cut') {
      pl.actDur = .4; pl.evade = .45 * q;
      const a = pl.face + side * 1.2;
      pl.vx = Math.cos(a) * pl.maxSpd * .8; pl.vy = Math.sin(a) * pl.maxSpd * .8; pl.face = pl.face + side * .9;
    } else if (kind === 'roulette') {
      pl.actDur = .55; pl.evade = .55 * q; pl.vx *= .6; pl.vy *= .6;
    } else if (kind === 'dragback') {
      pl.actDur = .45; pl.evade = .35 * q; pl.face += Math.PI; pl.vx *= -.3; pl.vy *= -.3;
    } else if (kind === 'knock') {
      // grand pont : on pousse loin devant et on sprinte
      const b = this.ball, a = pl.face, v = 9 + pl.A.vit * .03;
      b.owner = null; b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 0; b.last = pl; b.passTo = pl; b.passT = this.time; b.lk = { pl, type: 'knock', t: this.time };
      b.off = null; pl.cd = .25; pl.actDur = .3;
    }
    if (this.r() > q + .15 && kind !== 'knock') { pl.evade = 0; pl.stun = .3; }
    this.emit('skill', { name: pl.name, ti: pl.ti, kind });
  }

  // ---------- déplacements ----------
  _move() {
    const b = this.ball;
    for (const pl of this.players) {
      if (pl.sent || pl.kRun) continue;
      let max = pl.maxSpd * (.82 + .18 * Math.min(1, pl.st / .6)) * (pl.inj ? .55 : 1) * WX.run;
      if (pl.ord) max *= 1 + .07 * this._oh(pl, 'vite') + .03 * this._oh(pl, 'allez');
      if (!pl.sprint) max *= .78;
      if (b.owner === pl) {
        // avec le ballon on va moins vite que sans : un défenseur qui sprinte peut revenir
        max *= .74 + pl.A.dri * .0013;
        // un adversaire juste devant lui le gêne
        if (!b.hands && pl.spd > 2) {
          const mv = Math.atan2(pl.vy, pl.vx);
          for (const op of this.teams[1 - pl.ti].pl) if (!op.sent && op.act !== 'fall' && hyp(op.x - pl.x, op.y - pl.y) < 1.5 && Math.abs(angDiff(mv, Math.atan2(op.y - pl.y, op.x - pl.x))) < 1.2) { max *= .86; break; }
        }
      }
      if (pl.stun > 0) max *= .45;
      if (pl.jockey) max *= .62;
      if (pl.act === 'rise') max *= .5;
      if (pl.act === 'tackle' && pl.lunge && pl.actT < TK_T) { pl.vx = pl.lunge.x; pl.vy = pl.lunge.y; }
      else if (pl.act === 'slide') {
        const k = 1 - pl.actT / pl.actDur;
        pl.vx = pl.slideV.x * k; pl.vy = pl.slideV.y * k;
      } else if (pl.act === 'dive' && pl.diveV) {
        const k = pl.actT < .45 ? 1 : 0;
        pl.vx = pl.diveV.x * k; pl.vy = pl.diveV.y * k;
        pl.z = pl.actT < .45 ? Math.sin(pl.actT / .45 * Math.PI) * pl.actH * 1.1 : 0;
      } else if (pl.act === 'fall' || pl.act === 'down' || (pl.act === 'rise' && pl.actT < .4)) { pl.vx *= .85; pl.vy *= .85; }
      else if (pl.act === 'skill' && pl.skillKind === 'cut' && pl.actT < .2) { /* impulsion conservée */ }
      else {
        let dvx = pl.dvx, dvy = pl.dvy;
        const dl = hyp(dvx, dvy);
        if (dl > max) { dvx = dvx / dl * max; dvy = dvy / dl * max; }
        // pelouse détrempée : un virage sec en pleine course et il peut glisser
        if (WX.slip && pl.spd > 6.2 && !pl.act && pl.role !== 'G' && this.phase === 'play' && dvx * pl.vx + dvy * pl.vy < -.2 * dl * pl.spd && this.r() < .0013 * WX.slip * (1.3 - pl.A.ctl / 200)) {
          pl.act = 'fall'; pl.actT = 0; pl.actDur = .85; pl.cd = .6;
          const b = this.ball; if (b.owner === pl) { b.owner = null; b.vx = pl.vx * .8; b.vy = pl.vy * .8; b.vz = .2; b.last = pl; b.passTo = null; }
          this.say(pl.name + ' glisse sur la pelouse détrempée !');
          return;
        }
        let ax = dvx - pl.vx, ay = dvy - pl.vy;
        const al = hyp(ax, ay);
        const boost = pl.sprint && pl.spd < 5 ? tv(pl, 'eclair', 1.35, 1) : 1;
        const lim = (al > 0 && (dvx * pl.vx + dvy * pl.vy) < 0 ? pl.accel * (1.7 - WX.slip * .3) : pl.accel * boost) * DT;
        if (al > lim) { ax = ax / al * lim; ay = ay / al * lim; }
        pl.vx += ax; pl.vy += ay;
      }
      if (pl.act === 'claim') pl.z = pl.actT > .08 && pl.actT < .58 ? Math.sin((pl.actT - .08) / .5 * Math.PI) * .5 : 0;
      else if (pl.act !== 'dive') pl.z = 0;
      pl.x += pl.vx * DT; pl.y += pl.vy * DT;
      pl.spd = hyp(pl.vx, pl.vy);
      // orientation
      let want = pl.face;
      if (pl.jockey && pl.faceTo !== undefined) want = pl.faceTo;
      else if (pl.look && (pl.look[2] || pl.spd <= .6)) want = Math.atan2(pl.look[1] - pl.y, pl.look[0] - pl.x); // scène d'arbitrage
      else if (this.phase === 'goal' && pl === this.celebBy && pl.spd <= .6) want = -Math.PI / 2; // il se tourne vers la caméra
      else if (pl.spd > .6 && pl.act !== 'slide' && pl.act !== 'dive') want = Math.atan2(pl.vy, pl.vx);
      else if (!b.owner || b.owner !== pl) want = Math.atan2(b.y - pl.y, b.x - pl.x);
      if (this.phase === 'setpiece' && this.sp && this.sp.taker === pl) want = pl.face;
      const turn = (b.owner === pl ? 6 + pl.A.dri * .05 : 9) * DT;
      if (pl.act !== 'slide' && pl.act !== 'dive' && pl.act !== 'skill' && !(pl.act === 'tackle' && pl.actT < .32)) pl.face += clamp(angDiff(pl.face, want), -turn, turn);
      pl.faceTo = undefined; pl.jockey = pl.jockey && pl.ctrl ? pl.jockey : false;
      pl.x = clamp(pl.x, -P.HL - 4, P.HL + 4); pl.y = clamp(pl.y, -P.HW - 3, P.HW + 3);
    }
    // séparation douce
    const ps = this.players;
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i]; if (a.sent) continue;
      for (let j = i + 1; j < ps.length; j++) {
        const c = ps[j]; if (c.sent) continue;
        const dx = c.x - a.x, dy = c.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 < .49 && d2 > 1e-6) {
          const d = Math.sqrt(d2), push = (.7 - d) * .5;
          const ux = dx / d, uy = dy / d;
          const wa = a.act === 'slide' || a.act === 'dive' ? .2 : .5, wc = 1 - wa;
          a.x -= ux * push * wa * 2; a.y -= uy * push * wa * 2; c.x += ux * push * wc * 2; c.y += uy * push * wc * 2;
        }
      }
    }
  }

  // ---------- ballon ----------
  _ballPhysics() {
    const b = this.ball;
    if (b.owner) {
      const o = b.owner;
      if (b.hands) {
        let fx = Math.cos(o.face) * .35, fy = Math.sin(o.face) * .35, z = 1.1;
        if (o.act === 'dive' || o.act === 'rise') {
          // serré contre la poitrine, au sol à côté de lui, puis remonté quand il se relève
          const sm = x => { const u = clamp(x, 0, 1); return u * u * (3 - 2 * u); };
          const up = o.act === 'rise' ? sm((o.actT / (o.actDur || .75) - .3) / .65) : 0;
          const e = o.act === 'dive' ? sm((o.actT - .04) / .22) : 1, low = o.act === 'dive' ? sm((o.actT - .42) / .2) : 1;
          const lat = (o.actDir || 1) * (.35 + .85 * e) * (1 - up);
          fx = fx * up; fy = fy * up + lat;
          z = (1 - up) * ((o.z || 0) + (1 - low) * (1.1 - .6 * e) + low * .3) + up * 1.1;
        }
        if (o.act === 'claim') { const dn = clamp((o.actT - .5) / .2, 0, 1); z = (o.z || 0) + 2.05 * (1 - dn) + 1.1 * dn; fx *= 1 - .6 * (1 - dn); fy *= 1 - .6 * (1 - dn); }
        else if (o.act === 'gthrow') { const k = clamp(o.actT / .3, 0, 1); z = o.thrRoll ? 1.1 - .7 * k : 1.1 + .9 * k; fx = Math.cos(o.face) * (.35 - .6 * k * (o.thrRoll ? 0 : 1)); fy = Math.sin(o.face) * (.35 - .6 * k * (o.thrRoll ? 0 : 1)); }
        b.x = o.x + fx; b.y = o.y + fy; b.z = z; b.vx = o.vx; b.vy = o.vy; b.vz = 0;
        return;
      }
      const spf = clamp(o.spd / o.maxSpd, 0, 1);
      o.dribPh = (o.dribPh || 0) + DT * (4 + o.spd * 1.1);
      const tight = tv(o, 'technique', .75, 1);
      let dd = .5 + spf * (.55 - o.A.dri * .0035) * tight + Math.max(0, Math.sin(o.dribPh)) * spf * .35 * tight;
      if (o.act === 'skill' && o.skillKind === 'roulette') dd = .35;
      const fx = o.x + Math.cos(o.face) * dd, fy = o.y + Math.sin(o.face) * dd;
      const k = o.act === 'skill' ? .45 : .32;
      const nx = b.x + (fx - b.x) * k, ny = b.y + (fy - b.y) * k;
      b.vx = (nx - b.x) / DT; b.vy = (ny - b.y) / DT; b.vz = 0;
      b.x = nx; b.y = ny; b.z = P.BR;
      b.rx += b.vx * DT / P.BR; b.ry += b.vy * DT / P.BR;
      // touche trop longue au sprint
      if (o.sprint && spf > .85 && this.phase === 'play' && this.r() < DT * .12 * (1 - o.A.ctl / 110) * (this.teams[o.ti].nu ? .5 : 1)) {
        b.owner = null; b.vx = o.vx * 1.45; b.vy = o.vy * 1.45; b.last = o; o.cd = .2; b.passTo = null;
      }
      return;
    }
    const px = b.x, py = b.y, vz0 = b.vz;
    const air0 = b.z > P.BR + .002 || b.vz > .01;
    [b.x, b.y, b.z, b.vx, b.vy, b.vz, b.spin, b.top] = stepBall(b.x, b.y, b.z, b.vx, b.vy, b.vz, b.spin, DT, b.top || 0);
    if (vz0 < -2.2 && b.vz > 0 && b.z < P.BR + .05 && this.phase !== 'replay') this.emit('bounce', { v: -vz0 }); // rebond (pour le son)
    // balle flottante (frappée plein centre, sans rotation) : elle tremble en l'air, imprévisible pour le gardien
    if (b.kn > .01 && air0) {
      b.knT = (b.knT || 0) + DT;
      const hs = hyp(b.vx, b.vy) || 1, w = Math.sin(b.knT * 8.5 + (b.knPh || 0)) * b.kn;
      b.vx += -b.vy / hs * w * DT; b.vy += b.vx / hs * w * DT; b.vz += Math.cos(b.knT * 6.3 + (b.knPh || 0)) * b.kn * .45 * DT;
      b.kn *= 1 - .5 * DT;
    } else if (b.kn && !air0) b.kn = 0;
    b.rx += b.vx * DT / P.BR; b.ry += b.vy * DT / P.BR;
    // poteaux et barre
    for (const sx of [-1, 1]) {
      const gx = sx * P.HL;
      if (Math.abs(b.x - gx) > 1) continue;
      for (const sy of [-1, 1]) {
        const py2 = sy * P.GW / 2;
        if (b.z < P.GH) {
          const dx = b.x - gx, dy = b.y - py2, d = hyp(dx, dy);
          if (d < .17 && d > 0) {
            const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny;
            if (vn < 0) { b.vx -= 1.7 * vn * nx; b.vy -= 1.7 * vn * ny; b.x = gx + nx * .17; b.y = py2 + ny * .17; this.emit('post'); this.say('Sur le poteau !'); if (this.save) this.save.will = false; }
          }
        }
      }
      if (Math.abs(b.y) < P.GW / 2) {
        const dx = b.x - gx, dz = b.z - P.GH, d = hyp(dx, dz);
        if (d < .17 && d > 0) {
          const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz;
          if (vn < 0) { b.vx -= 1.6 * vn * nx; b.vz -= 1.6 * vn * nz; this.emit('post'); this.say('Sur la barre !'); }
        }
      }
    }
    // filet : le ballon reste dans la cage
    if (b.inNet) {
      if (Math.abs(b.x) > P.HL + 1.9) { b.x = Math.sign(b.x) * (P.HL + 1.9); b.vx *= -.15; b.vy *= .4; }
      if (Math.abs(b.y) > P.GW / 2 - .1) { b.y = Math.sign(b.y) * (P.GW / 2 - .1); b.vy *= -.2; }
      if (b.z > P.GH - .1) { b.z = P.GH - .1; b.vz = -Math.abs(b.vz) * .2; }
    }
    void px; void py;
  }
  _gainBall(pl, hands = false) {
    const b = this.ball;
    if (this.varPend && pl.ti !== this.varPend.ti) this.varPend = null;
    const lk = b.lk;
    // statistiques de passe
    if (lk && lk.pl && lk.pl !== pl && (lk.type === 'pass' || lk.type === 'through' || lk.type === 'lob' || lk.type === 'cross')) {
      if (lk.pl.ti === pl.ti) { lk.pl.s.pc++; this.teams[pl.ti].st.pc++; pl.lastPasser = lk.pl; }
      else { pl.s.ic++; }
    } else if (lk && lk.pl && lk.pl.ti !== pl.ti && !lk.shot) pl.s.ic++;
    if (!lk || lk.pl?.ti !== pl.ti) pl.lastPasser = null;
    if (!b.last || b.last.ti !== pl.ti) this.teams[pl.ti].regainT = this.time;
    b.owner = pl; b.hands = hands; b.passTo = null; b.spin = 0; b.top = 0; b.kn = 0; b.vz = 0; b.lk = null; b.last = pl;
    pl.hold = 0; pl.ai.plan = null;
    { const [, nd] = this.nearestOpp(pl); pl.ai.next = this.time + (nd < 2.2 ? .12 + this.r() * .15 : .35 + this.r() * .55) * (1.3 - this.teams[pl.ti].tac.tempo / 200); }
    this.pendingReq = this.pendingReq && this.pendingReq.pl.ti === pl.ti ? this.pendingReq : null;
    if (this.save && this.save.gk !== pl) this.save = null;
  }
  _contacts() {
    const b = this.ball;
    // tacle debout : la jambe arrive au milieu du geste
    for (const pl of this.players) {
      if (pl.sent || pl.act !== 'tackle' || pl.tkDone || pl.actT < TK_T) continue;
      pl.tkDone = true;
      this._standHit(pl);
      if (this.phase !== 'play') return;
    }
    // tacle glissé : contact
    for (const pl of this.players) {
      if (pl.sent || pl.act !== 'slide' || pl.slideHit || pl.actT > .64) continue;
      const fx = pl.x + Math.cos(pl.face) * .7, fy = pl.y + Math.sin(pl.face) * .7;
      const own = b.owner;
      const db = hyp(b.x - fx, b.y - fy);
      if (own && own.ti !== pl.ti && !b.hands) {
        const dp = hyp(own.x - fx, own.y - fy);
        if (db < 1 || dp < .8) {
          pl.slideHit = true;
          const rel = this._tkRel(pl, own), behind = rel < 1, side = !behind && rel < 1.9;
          const ballFirst = db < 1 && db < dp + .25;
          const hum = !!pl.ctrl, clean = (1.25 - pl.A.tac / 200) * tv(pl, 'glissade', .7, 1) * this.refMul * (hum ? this.diff.hFoul ?? 1 : 1);
          if (ballFirst) {
            // le pied touche d'abord le ballon : tacle propre, même si le porteur tombe
            const ok = this.r() < .74 + (pl.A.tac - own.A.dri) / 120 + tv(pl, 'glissade', .12, 0) - (own.evade > 0 ? .3 : 0) - (behind ? .15 : 0) + (hum ? this.diff.hTk || 0 : 0);
            if (ok) {
              const a = pl.face + this.r.gauss() * .5;
              b.owner = null; b.vx = Math.cos(a) * 7; b.vy = Math.sin(a) * 7; b.vz = .8; b.last = pl; b.passTo = null; b.lk = null;
              own.act = 'fall'; own.actT = 0; own.actDur = .85; own.cd = .6;
              pl.s.tk++; this.teams[pl.ti].st.tk++; this.emit('tackle', { name: pl.name, ti: pl.ti, vic: own.name, slide: true });
            } else if (dp < .7 && this.r() < (behind ? .35 : .08) * clean) { this._foul(pl, own, true, behind ? 'dos' : ''); return; }
            else own.s.drb++;
          } else if (dp < .8) {
            // le porteur saute par-dessus la jambe
            if (own.evade > 0 || this.r() < .1 + own.A.dri / 500) { own.s.drb++; continue; }
            if (this.r() < (behind ? .75 : side ? .4 : .25) * clean) { this._foul(pl, own, true, behind ? 'dos' : 'homme'); return; }
            // contact léger : il trébuche mais garde le ballon
            own.vx *= .6; own.vy *= .6;
            if (!own.act) { own.act = 'bump'; own.actT = 0; own.actDur = .35; }
          }
        }
      } else if (!own && db < .9 && b.z < .6 && pl.cd <= .5) {
        pl.slideHit = true;
        const a = pl.face + this.r.gauss() * .3;
        const sp = Math.max(6, hyp(b.vx, b.vy) * .5);
        b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.vz = .4; b.last = pl; b.passTo = null;
        if (b.lk && b.lk.pl.ti !== pl.ti) pl.s.ic++;
        b.lk = null;
      } else if (!own && !pl.slideHit && b.lk && b.lk.pl.ti !== pl.ti && b.lk.t < pl.tkStart - .05 && this.time - b.lk.t < .5) {
        // glissé en retard sur le joueur qui vient de passer ou tirer
        const ex = b.lk.pl;
        if (!ex.sent && hyp(ex.x - fx, ex.y - fy) < .75) {
          pl.slideHit = true;
          if (this.r() < .55 * (1.25 - pl.A.tac / 200) * tv(pl, 'glissade', .7, 1) * this.refMul) { this._foul(pl, ex, true, 'retard'); return; }
        }
      }
    }
    if (b.owner) {
      // duel d'épaule
      const own = b.owner;
      if (b.hands) return;
      for (const op of this.opp(this.teams[own.ti]).pl) {
        if (op.sent || op.act || op.cd > 0 || op.role === 'G') continue;
        const d = hyp(op.x - b.x, op.y - b.y);
        if (d < .75 && this.r() < DT * 1.6 * clamp((op.A.for - own.A.for + 40) / 80 + (op.A.tac - own.A.dri) / 150, .1, 1) * (own.evade > 0 ? .2 : 1) * (op.ctrl ? 1.2 : 1)) {
          this._gainBall(op); op.s.tk++; this.teams[op.ti].st.tk++; own.stun = .3; this.emit('tackle', { name: op.name, ti: op.ti, vic: own.name });
          return;
        }
      }
      return;
    }
    // arrêt du gardien
    const sv = this.save;
    if (sv && !sv.done) {
      const gk = sv.gk;
      const hx = gk.x + (gk.act === 'dive' ? 0 : 0), hy = gk.y + (gk.act === 'dive' ? gk.actDir * .8 : 0), hz = gk.act === 'dive' ? .6 + gk.actH * 1.5 : 1.2;
      const d = hyp(b.x - hx, b.y - hy, (b.z - hz) * .6);
      const passed = (b.x - gk.x) * this.teams[gk.ti].dir < -.6;
      if (sv.will && (d < 1.35 || (passed && d < 2.2))) {
        sv.done = true; b.top = 0; b.kn = 0;
        const speed = hyp(b.vx, b.vy, b.vz);
        const catchIt = speed < 16 + gk.A.gb * .1 - WX.gk * 25 && d < 1 && this.r() < .4 + gk.A.gb / 250 - WX.gk;
        gk.s.sv++; this.teams[gk.ti].st.sv++;
        if (catchIt) { this._gainBall(gk, true); this.say(gk.name + ' s\'interpose et capte le ballon.'); }
        else {
          const t = this.teams[gk.ti];
          if (this.r() < .34) {
            // claquée au-dessus de la barre ou derrière : corner
            b.vx = -t.dir * (5.5 + this.r() * 2); b.vy = (b.y >= 0 ? 1 : -1) * (1 + this.r() * 3); b.vz = 7.5 + this.r() * 1.5;
            b.last = gk; b.lk = { pl: gk, type: 'save', t: this.time };
            this.say(pick(this.r, [gk.name + ' claque le ballon au-dessus de la barre !', 'Quel réflexe de ' + gk.name + ' ! Corner.', gk.name + ' détourne en corner !']));
            this.emit('save', { big: true }); this.save = null; return;
          }
          // sous la pluie, le ballon glisse des gants et reste devant le but
          const spill = WX.gk && this.r() < WX.gk * 1.1;
          const out = !spill && this.r() < .45;
          const vx = t.dir * (spill ? 1 + this.r() * 2 : 3 + this.r() * 6);
          const vy = (b.y >= 0 ? 1 : -1) * (out ? 6 + this.r() * 6 : 2 + this.r() * 5);
          b.vx = vx; b.vy = vy; b.vz = 1.5 + this.r() * 3; b.last = gk; b.lk = { pl: gk, type: 'save', t: this.time };
          this.say(spill ? pick(this.r, ['Le ballon glisse des gants de ' + gk.name + ' !', gk.name + ' relâche le ballon sur la pelouse trempée !']) : pick(this.r, ['Parade de ' + gk.name + ' !', 'Superbe arrêt de ' + gk.name + ' !', gk.name + ' repousse du bout des gants !']));
        }
        this.emit('save', { big: speed > 22 });
        this.save = null;
        return;
      }
      if (passed && !sv.will) { sv.done = true; }
      if (this.time - sv.t0 > 3) this.save = null;
    }
    // ballon libre : qui le contrôle ?
    let best = null, bd = 1e9;
    const ownShot = b.lk && b.lk.shot && b.lk.pl && this.time - b.lk.t < 1.5 && hyp(b.vx, b.vy) > 9;
    const lofted = b.lk && b.lk.pl && (b.lk.type === 'lob' || (b.lk.type === 'cross' && b.lk.kind !== 'cut')) && this.time - b.lk.t < .16 && b.vz > 2;
    for (const pl of this.players) {
      if (pl.sent || pl.cd > 0 || pl.act === 'dive' && pl !== sv?.gk || pl.act === 'fall' || (pl.act === 'rise' && pl.actT < .3)) continue;
      // tir qui bat le gardien : il ne le touche pas (sauf s'il n'y avait aucun arrêt à faire)
      if (sv && sv.gk === pl && !sv.will && !sv.done && sv.onTarget) continue;
      // un coéquipier s'écarte d'une frappe qui part au but (il ne la coupe pas)
      if (ownShot && pl.ti === b.lk.pl.ti) continue;
      // un ballon levé passe au-dessus du joueur qui presse (sauf s'il est collé, pied tendu)
      if (lofted && pl.ti !== b.lk.pl.ti && hyp(pl.x - b.x, pl.y - b.y) > .55) continue;
      const d = hyp(pl.x - b.x, pl.y - b.y);
      const isGk = pl.role === 'G' && this._inOwnBox(pl, b.x, b.y);
      let maxZ = isGk ? 2.7 + (pl.act === 'claim' ? pl.z || 0 : 0) : 2.4;
      if (pl.inWall > this.time) maxZ = pl.act === 'wjump' ? 1.95 + .4 * Math.sin(clamp((pl.actT - .08) / .42, 0, 1) * Math.PI) : 1.9;
      let reach = isGk && b.z > .5 ? (pl.act === 'claim' ? 1.4 : 1.2) : .75 + (pl.ctrl && this.chase ? (this.diff.hReach ?? .1) * (this.chase > 1 ? 1 : .55) : 0);
      // une frappe puissante ne se contre qu'avec le corps ou la jambe dans sa trajectoire
      if (!isGk && ownShot && pl.ti !== b.lk.pl.ti) reach = Math.min(reach, .5);
      if (d < reach && b.z < maxZ && d < bd) { bd = d; best = pl; }
    }
    if (!best) return;
    const pl = best;
    b.top = 0; b.kn = 0;
    const isGk = pl.role === 'G' && this._inOwnBox(pl, b.x, b.y);
    const backpass = b.lk && b.lk.pl && b.lk.pl.ti === pl.ti && (b.lk.type === 'pass' || b.lk.type === 'through') && b.lk.pl !== pl;
    // un ballon qui tombe s'amortit : la vitesse verticale compte moins que la vitesse à plat
    const rel = hyp(b.vx - pl.vx, b.vy - pl.vy) + Math.abs(b.vz) * (b.vz < 0 ? .3 : .6);
    // une touche demandée par le joueur humain
    if (pl.queued && this.time - pl.queued.t < .9) {
      const q = pl.queued; pl.queued = null;
      this._checkOffside(pl); if (this.phase !== 'play') return;
      pl.oneTouch = true;
      b.owner = pl; this._gainBall(pl); b.owner = pl;
      this._humanKick(pl, q.b, q.power, q.dir, q.fin, q.chip, q.stick);
      pl.oneTouch = false;
      return;
    }
    // tête offensive ou défensive automatique
    if (b.z > 1.3 && !isGk) {
      this._checkOffside(pl); if (this.phase !== 'play') return;
      const t = this.teams[pl.ti];
      // duel aérien
      let rival = null;
      for (const op of this.opp(t).pl) { if (!op.sent && hyp(op.x - b.x, op.y - b.y) < 1.3) { rival = op; break; } }
      // le receveur visé par un ballon long vient au duel même un peu plus loin
      if (!rival && b.lk && b.lk.type === 'lob' && b.passTo && b.passTo.ti !== pl.ti && !b.passTo.sent && hyp(b.passTo.x - b.x, b.passTo.y - b.y) < 1.9) rival = b.passTo;
      let win = pl;
      if (rival && this.r() < .5 + (rival.A.tet - pl.A.tet) / 100 + (tv(rival, 'tete', .1, 0)) - (tv(pl, 'tete', .1, 0)) + (rival === b.passTo ? .08 : 0)) win = rival;
      win.z = .5;
      // ballon long gagné par celui à qui il était destiné : amorti de la tête, il le garde
      if (win === b.passTo && b.lk && b.lk.type === 'lob' && !win.ctrl && this.r() < .35 + win.A.ctl / 180 + win.A.tet / 400) {
        win.act = 'header'; win.actT = 0; win.actDur = .4;
        this._gainBall(win); return;
      }
      this._header(win);
      return;
    }
    // reprise en première intention dans la surface (centre, remise en retrait)
    if (!pl.ctrl && !isGk && b.z <= 1.3 && b.lk && b.lk.pl && b.lk.pl.ti === pl.ti && b.lk.pl !== pl && (b.lk.type === 'cross' || (b.lk.type === 'pass' && this.time - b.lk.t < 2.5))) {
      const t = this.teams[pl.ti];
      if (this.N(t, pl.x) > .8 && Math.abs(pl.y) < 13) {
        const xg = this._xg(t, pl.x, pl.y, true);
        if (xg > .075 && this.r() < .43 + pl.A.fin / 250 + (b.lk.type === 'cross' ? .2 : 0) - (b.z > .9 ? .15 : 0)) {
          this._checkOffside(pl); if (this.phase !== 'play') return;
          pl.oneTouch = true; b.owner = pl; this._gainBall(pl); b.owner = pl;
          this._aiShoot(pl, t);
          pl.oneTouch = false;
          return;
        }
      }
    }
    if (b.z > .9 && b.z <= 1.3 && !isGk) {
      // amorti de la poitrine
      if (this.r() < .3 + pl.A.ctl / 140) { this._checkOffside(pl); if (this.phase !== 'play') return; this._gainBall(pl); return; }
      b.vx = b.vx * .2 + Math.cos(pl.face) * 2; b.vy = b.vy * .2 + Math.sin(pl.face) * 2; b.vz = -1; b.last = pl; pl.cd = .2; return;
    }
    if (isGk && !backpass && b.z > 1.2 && b.lk && b.lk.pl && b.lk.pl.ti !== pl.ti && (b.lk.type === 'cross' || b.lk.type === 'lob')) {
      // sortie aérienne : il capte, ou il boxe s'il est gêné par un attaquant
      let rival = null;
      for (const op of this.opp(this.teams[pl.ti]).pl) if (!op.sent && hyp(op.x - b.x, op.y - b.y) < 1.4) { rival = op; break; }
      if (pl.act !== 'claim') { pl.act = 'claim'; pl.actT = .3; pl.actDur = .8; }
      if (this.r() < (rival ? .36 : .88) + (pl.A.gb - 70) / 250) { this._gainBall(pl, true); this.say(pl.name + (rival ? ' s\'impose dans les airs et capte !' : ' sort et capte le ballon.')); return; }
      const t = this.teams[pl.ti], side = Math.sign(b.y) || (this.r() < .5 ? 1 : -1), a = Math.atan2(side * (.5 + this.r() * .7), t.dir), v = 12 + this.r() * 6;
      b.owner = null; b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 5 + this.r() * 2.5; b.last = pl; b.lk = { pl, type: 'save', t: this.time }; b.passTo = null; pl.cd = .4;
      this.say(pl.name + ' boxe le ballon !'); this.emit('kick', { pow: 12 });
      return;
    }
    if (isGk && !backpass && b.z < 2.7) {
      const speed = rel;
      if (speed < 14 - WX.gk * 30 || this.r() < .5 + pl.A.gb / 200 - WX.gk) { this._gainBall(pl, true); pl.act = 'hold'; pl.actT = 0; pl.actDur = .3; return; }
      b.vx = -b.vx * .3 + this.teams[pl.ti].dir * 3; b.vy = b.vy * .3 + (this.r() - .5) * 6; b.vz = 2; b.last = pl; pl.cd = .3; this.emit('save'); return;
    }
    // contrôle au sol
    const ctl = pl.A.ctl + (tv(pl, 'aimant', 12, 0));
    const diff = rel * (1 + WX.slip * .1) / (8 + ctl * .13);
    if (diff > 1 && this.r() < (diff - 1) * .7) {
      const a = Math.atan2(b.vy, b.vx) + this.r.gauss() * .8;
      const s = rel * .35;
      b.vx = Math.cos(a) * s; b.vy = Math.sin(a) * s; b.vz = .4; b.last = pl; pl.cd = .25; b.passTo = null;
      return;
    }
    this._checkOffside(pl); if (this.phase !== 'play') return;
    this._gainBall(pl);
  }
  _header(pl) {
    const b = this.ball, t = this.teams[pl.ti];
    const gx = t.dir * P.HL;
    const n = this.N(t, pl.x);
    pl.act = 'header'; pl.actT = 0; pl.actDur = .5;
    const q = pl.queued; pl.queued = null;
    b.owner = null;
    if (q && q.b === 'shoot' || (!q && n > .84 && Math.abs(pl.y) < 12 && !pl.ctrl)) {
      const gk = this.opp(t).pl.find(p => p.role === 'G');
      const aimY = (gk && gk.y > 0 ? -1 : 1) * (2 + this.r() * 1.2);
      this._shoot(pl, aimY, .3 + this.r() * 1.2, .8, false, false);
      return;
    }
    if (!q && n >= .3) {
      // remise de la tête vers un coéquipier démarqué (sinon dégagement vers l'avant)
      let best = null, bu = -1e9;
      for (const tm of t.pl) {
        if (tm === pl || tm.sent || tm.role === 'G') continue;
        const d = hyp(tm.x - pl.x, tm.y - pl.y); if (d < 3 || d > 18) continue;
        const [, od] = this.nearestOpp(tm);
        const u = Math.min(od, 6) * .25 + (this.N(t, tm.x) - n) * 4 - d * .03 - this._laneRisk(pl, tm.x, tm.y, 10, t) * 2;
        if (u > bu) { bu = u; best = tm; }
      }
      if (best && bu > .2) {
        const d = hyp(best.x - pl.x, best.y - pl.y), a = Math.atan2(best.y + best.vy * .4 - pl.y, best.x + best.vx * .4 - pl.x) + this.r.gauss() * (.06 + (1 - pl.A.tet / 100) * .2);
        const v = Math.min(13, 4.5 + d * .5);
        b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 1.6 + d * .05; b.last = pl; b.lk = { pl, type: 'pass', t: this.time, recv: best }; b.passTo = best; pl.cd = .35; pl.s.pa++; t.st.pa++;
        this.emit('kick', { pow: 8 });
        return;
      }
    }
    if (n < .3 || !q) {
      // dégagement de la tête
      const a = Math.atan2(-pl.y * .3, t.dir * 10) + this.r.gauss() * .5;
      const v = 9 + pl.A.tet * .06;
      b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 4 + this.r() * 2; b.last = pl; b.lk = { pl, type: 'header', t: this.time }; b.passTo = null; pl.cd = .35;
      this.emit('kick', { pow: 10 });
      return;
    }
    const dir = q.dir;
    const recv = this._pickReceiver(pl, dir, q.power, false);
    const tx = recv ? recv.x : pl.x + dir[0] * 12, ty = recv ? recv.y : pl.y + dir[1] * 12;
    const d = hyp(tx - pl.x, ty - pl.y), a = Math.atan2(ty - pl.y, tx - pl.x) + this.r.gauss() * .12;
    const v = Math.min(14, 5 + d * .45);
    b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; b.vz = 2.5; b.last = pl; b.lk = { pl, type: 'pass', t: this.time, recv }; b.passTo = recv; pl.cd = .35; pl.s.pa++;
    this.emit('kick', { pow: 8 });
  }
  _inOwnBox(pl, x, y) {
    const t = this.teams[pl.ti], gx = -t.dir * P.HL;
    return Math.abs(x - gx) < P.BOXD && Math.abs(y) < P.BOXW / 2 && Math.sign(x) === Math.sign(gx);
  }
  _checkOffside(pl) {
    const b = this.ball;
    if (b.off && b.last && b.last.ti === pl.ti && b.last !== pl && b.off.has(pl)) {
      const t = this.teams[pl.ti];
      t.st.off++;
      this.whistle();
      this.emit('offside', { ti: pl.ti }); this.say('Hors-jeu de ' + pl.name + '.');
      b.off = null;
      this._stop('freekick', 1 - pl.ti, pl.x, pl.y);
      return true;
    }
    if (b.offV && b.last && b.last.ti === pl.ti && b.last !== pl) {
      const e = b.offV.find(x => x.pl === pl);
      if (e) this.varPend = { ...e, ti: pl.ti, t: this.time, name: pl.name, pid: pl.id };
    }
    if (b.last && b.last.ti !== pl.ti) b.off = null;
    if (b.last === pl) {} else if (b.off && b.last && b.last.ti === pl.ti) b.off = null;
    if (!b.off) b.offV = null;
    return false;
  }

  // ---------- règles ----------
  _rules() {
    const b = this.ball;
    if (b.owner) return;
    // but ?
    if (Math.abs(b.x) > P.HL && !b.inNet) {
      const side = Math.sign(b.x);
      if (Math.abs(b.y) < P.GW / 2 - P.BR && b.z < P.GH - P.BR) {
        b.inNet = true;
        const scorers = this.teams.find(t => t.dir === side);
        this._goal(scorers);
        return;
      }
      // sortie de but
      const defT = this.teams.find(t => t.dir === -side);
      const lastT = b.last ? b.last.ti : defT.i;
      if (this.save) this.save = null;
      if (lastT === defT.i) { this.teams[1 - defT.i].st.co++; this._stop('corner', 1 - defT.i, side * (P.HL - .4), Math.sign(b.y || 1) * (P.HW - .4)); }
      else this._stop('goalkick', defT.i, side * (P.HL - P.SIXD), Math.sign(b.y || 1) * 4);
      return;
    }
    if (Math.abs(b.y) > P.HW + P.BR) {
      const lastT = b.last ? b.last.ti : 0;
      this._stop('throw', 1 - lastT, clamp(b.x, -P.HL + 1, P.HL - 1), Math.sign(b.y) * P.HW);
    }
  }
  _stop(type, ti, x, y) {
    if (this.phase !== 'play') return;
    const b = this.ball;
    b.vx = b.vy = b.vz = 0; b.spin = 0;
    this.phase = 'setpiece';
    this._setPiece(type, ti, x, y);
  }
  _foul(off, vic, slide, why = '') {
    const b = this.ball;
    const t = this.teams[off.ti];
    off.s.fo++; t.st.fo++;
    this.whistle();
    vic.act = 'fall'; vic.actT = 0; vic.actDur = 1.1;
    const fx = b.x, fy = b.y;
    const vt = this.teams[vic.ti];
    const realIn = Math.abs(fx - t.dir * -P.HL) < P.BOXD && Math.abs(fy) < P.BOXW / 2 && Math.sign(fx) === -t.dir;
    let inBox = realIn;
    // faute au ras de la ligne de surface : l'arbitre peut se tromper, la VAR revoit (la scène d'arbitrage est remplacée par la vérification)
    let vpen = null;
    if (this.cfg.var !== false && this.phase === 'play' && Math.sign(fx) === -t.dir) {
      const depth = Math.min(P.BOXD - Math.abs(fx - t.dir * -P.HL), P.BOXW / 2 - Math.abs(fy)); // > 0 dans la surface
      if (Math.abs(depth) < 1.2) {
        const err = this.r() < .35;
        if (err || (realIn && this.r() < .5)) { if (err) inBox = !realIn; vpen = { kind: 'pen', inside: realIn, fx, fy, vti: vic.ti, ti: vic.ti, name: vic.name, depth, given: inBox ? 'penalty' : 'freekick', snap: this._snap(this.replay.head, 26) }; }
      }
    }
    // carton ?
    const gx = vt.dir * P.HL;
    const dGoal = hyp(gx - vic.x, vic.y);
    const lastMan = this.active(t).filter(p => p.role !== 'G' && this.N(vt, p.x) > this.N(vt, vic.x)).length === 0;
    let card = null;
    const behind = why === 'dos' || Math.abs(angDiff(vic.face, off.face)) < 1;
    const R = this.refMul;
    // occasion nette annulée : dernier défenseur, attaquant lancé vers le but
    const dogso = lastMan && dGoal < 30 && Math.cos(Math.atan2(-vic.y, gx - vic.x) - vic.face) > .3;
    const cr = off.refCredit ?? 1; // un joueur qui s'est excusé auprès de l'arbitre est un peu plus épargné
    if (dogso && this.r() < (slide ? .55 : .3) * Math.min(1, R)) card = 'red';
    else if (dogso || this.r() < Math.min(.9, (slide ? (behind ? .45 : why === 'retard' ? .3 : .14) : (behind ? .18 : why === 'retard' ? .15 : .03)) * R * cr)) card = 'yellow';
    else if (slide && behind && this.r() < .03 * R) card = 'red';
    this.emit('foul', { off: off.name, ti: off.ti });
    this.say(why === 'dos' ? off.name + ' arrive dans le dos de ' + vic.name + ' : faute.'
      : why === 'retard' ? off.name + ' arrive en retard sur ' + vic.name + ' : faute.'
      : why === 'masque' ? off.name + ' passe à travers ' + vic.name + ' pour chercher le ballon : faute.'
      : why === 'homme' ? off.name + ' prend l\'homme sans toucher le ballon : faute.'
      : 'Faute de ' + off.name + ' sur ' + vic.name + '.');
    // scène d'arbitrage (cartons montrés par l'arbitre, contestations, échauffourées) ou sanction immédiate
    const plan = this.phase === 'play' && !vpen ? planIncident(this, off, vic, card, slide && behind) : null;
    if (!plan && card) { const res = this._applyCard(off, card); if (res !== 'yellow') this._sendOff(off); }
    // blessure
    if (this.r() < (slide ? (behind ? .04 : .015) : .005)) {
      vic.inj = true; vic.injW = this.r.int(1, 5);
      this.say(vic.name + ' se tient la cheville, il semble touché.', 'inj');
      this.emit('injury', { name: vic.name, ti: vic.ti, id: vic.id });
    }
    this.phase = 'play';
    const after = inBox ? { type: 'penalty', ti: vic.ti, x: -t.dir * (P.HL - P.PEN), y: 0 } : { type: 'freekick', ti: vic.ti, x: clamp(fx, -P.HL + 1, P.HL - 1), y: clamp(fy, -P.HW + 1, P.HW - 1) };
    if (inBox) this.say('Penalty !', 'big');
    if (vpen) { b.vx = b.vy = b.vz = 0; this._startVar(vpen); }
    else if (plan) { b.vx *= .3; b.vy *= .3; startIncident(this, off, vic, plan, after); }
    else this._stop(after.type, after.ti, after.x, after.y);
  }
  // un carton : jaune, deuxième jaune (donc rouge), rouge direct ou rouge pour geste violent
  _applyCard(pl, c) {
    const t = this.teams[pl.ti];
    if (c === 'yellow') {
      pl.yc++; pl.s.yc++; t.st.yc++;
      if (pl.yc < 2) { this.say('Carton jaune pour ' + pl.name + '.', 'card'); this.emit('card', { c: 'yellow', name: pl.name, ti: pl.ti, id: pl.id }); return 'yellow'; }
      pl.s.rc++; t.st.rc++; pl.s.redK = 'second';
      this.say('Deuxième carton jaune pour ' + pl.name + ' : c\'est rouge, il est expulsé !', 'card');
      this.emit('card', { c: 'second', name: pl.name, ti: pl.ti, id: pl.id });
      return 'second';
    }
    pl.s.rc++; t.st.rc++; pl.s.redK = c === 'violent' ? 'violent' : c === 'dissent' ? 'dissent' : 'direct';
    this.say(c === 'violent' ? 'Rouge direct pour ' + pl.name + ' après son geste violent !' : c === 'dissent' ? 'Rouge direct pour ' + pl.name + ' : on ne parle pas comme ça à l\'arbitre !' : 'Carton rouge direct ! ' + pl.name + ' est exclu.', 'card');
    this.emit('card', { c: 'red', name: pl.name, ti: pl.ti, id: pl.id, why: c });
    return 'red';
  }
  skipIncident() { return this.phase === 'incident' && skipIncident(this); }
  refReply(pl, text, tone) { return this.phase === 'incident' ? refReply(this, pl, text, tone) : null; }
  // déplacement de l'arbitre : il suit l'action en diagonale, sans gêner le jeu
  _refTick() {
    const b = this.ball;
    let tx = b.x * .82, ty = clamp(b.y * .5 + (b.y >= 0 ? -10 : 10), -P.HW + 3, P.HW - 3);
    if (this.phase === 'setpiece' && this.sp) { tx = clamp(b.x * .85 + (b.x > 0 ? -6 : 6), -P.HL + 8, P.HL - 8); }
    const f = this.refP;
    this._refMove(tx, ty, hyp(tx - f.x, ty - f.y) > 9 ? .9 : .5, b.x, b.y);
  }
  _refMove(tx, ty, u, lx, ly) {
    const f = this.refP, dx = tx - f.x, dy = ty - f.y, d = hyp(dx, dy);
    const v = d < .3 ? 0 : Math.min(7.4 * u, d * 1.5 + .3);
    const dvx = d > 0 ? dx / d * v : 0, dvy = d > 0 ? dy / d * v : 0;
    let ax = dvx - f.vx, ay = dvy - f.vy;
    const al = hyp(ax, ay), lim = 7 * DT;
    if (al > lim) { ax *= lim / al; ay *= lim / al; }
    f.vx += ax; f.vy += ay; f.x += f.vx * DT; f.y += f.vy * DT; f.spd = hyp(f.vx, f.vy);
    f.x = clamp(f.x, -P.HL - 2, P.HL + 2); f.y = clamp(f.y, -P.HW - 2, P.HW + 2);
    const want = f.spd > .9 ? Math.atan2(f.vy, f.vx) : Math.atan2(ly - f.y, lx - f.x);
    f.face += clamp(angDiff(f.face, want), -7 * DT, 7 * DT);
    if (f.act) { f.actT += DT; if (f.actT >= f.actDur) { f.act = ''; } }
  }
  _sendOff(pl) {
    pl.sent = true;
    pl.s.off = Math.floor(this.minute());
    if (this.ball.owner === pl) this.ball.owner = null;
    const su = this.userOf(pl);
    if (su) {
      pl.ctrl = false; su.ctrl = null;
      if (su.mode === 'pro') { su.proSent = true; if (su === this.users[0]) this.proSent = true; }
      else this._withUser(su, () => { this.ctrl = null; this._setCtrl(this.active(this.teams[su.side]).find(p => p.role !== 'G' && !p.ctrl && p !== pl)); });
      this.ctrl = this.users[0]?.ctrl || null;
    }
    pl.x = 0; pl.y = -P.HW - 6;
    if (pl.role === 'G') {
      // un joueur de champ passe dans les cages
      const t = this.teams[pl.ti];
      const rep = this.active(t).sort((a, c) => a.A.gb - c.A.gb).pop();
      if (rep) { rep.role = 'G'; const gs = t.slots.findIndex(s => s.pos === 'G'); rep.slot = gs; }
    }
  }

  // ---------- coups de pied arrêtés ----------
  _setPiece(type, ti, x, y) {
    const t = this.teams[ti], o = this.opp(t), b = this.ball;
    this.varPend = null; // le jeu a été arrêté : l'action d'avant ne sera plus revue
    b.owner = null; b.hands = false; b.passTo = null; b.inNet = false; b.off = null; b.lk = null; b.top = 0; b.kn = 0; b.spin = 0;
    b.x = x; b.y = y; b.z = P.BR; b.vx = b.vy = b.vz = 0;
    this.save = null;
    this.charge = null; for (const u of this.users) u.charge = null;
    const sp = { type, ti, x, y, t: 0, ready: false, done: false, taker: null, auto: 1.2 + this.r() * 1.2 };
    this.sp = sp;
    const gx = t.dir * P.HL;
    const act = this.active(t).filter(p => p.role !== 'G' || type === 'goalkick');
    let taker;
    const best = (arr, f) => arr.slice().sort((a, c) => f(c) - f(a))[0];
    if (type === 'kickoff') taker = best(act.filter(p => p.role !== 'G'), p => -Math.abs(p.slot - 10) + (LINE[p.role] === 3 ? 5 : 0));
    else if (type === 'goalkick') taker = t.pl.find(p => p.role === 'G' && !p.sent) || act[0];
    else if (type === 'penalty') taker = best(act, p => p.A.fin + (tv(p, 'coupfranc', 12, 0)));
    else if (type === 'corner' || (type === 'freekick' && hyp(gx - x, y) < 32)) taker = best(act, p => p.A.vis + p.A.pas + (tv(p, 'coupfranc', 20, 0)) + (tv(p, 'centreur', 8, 0)));
    else taker = best(act.filter(p => p.role !== 'G'), p => -hyp(p.x - x, p.y - y));
    for (const u of this.users) {
      // en mode joueur, on frappe nos propres coups de pied arrêtés si on est le tireur désigné ou le plus proche
      const c = u.ctrl;
      if (u.mode !== 'pro' || !c || c.sent || c.ti !== ti || type === 'goalkick' || type === 'kickoff') continue;
      if (type === 'throw' && hyp(c.x - x, c.y - y) < 12 && !this.userOf(taker)) taker = c;
      if ((type === 'freekick' || type === 'penalty' || type === 'corner') && c.p.isPro && c.p.setPieces) taker = c;
    }
    sp.taker = taker;
    // placement
    const dx = gx - x, dy = -y, dl = hyp(dx, dy) || 1;
    for (const pl of this.players) {
      if (pl.sent) continue;
      pl.ai.run = 0; pl.queued = null; pl.stun = 0; pl.kRun = false; pl.z = 0;
      // un gardien au sol finit son plongeon et se relève normalement (sauf au coup d'envoi, où tout le monde est replacé)
      if (type === 'kickoff' || (pl.act !== 'dive' && pl.act !== 'rise')) pl.act = '';
      const mine = pl.ti === ti;
      const tt = this.teams[pl.ti];
      const s = tt.slots[pl.slot] || tt.slots[0];
      let px, py;
      if (type === 'kickoff') {
        const n = Math.min(s.fx * .9, .47);
        px = this.X(tt, n); py = s.fy * tt.dir * P.HW * .75;
        if (pl.role === 'G') px = this.X(tt, .03);
      } else {
        const bn = this.N(tt, x);
        const c = clamp(bn * .7 + (mine ? .15 : .05), .2, .75);
        px = this.X(tt, clamp(c + (s.fx - .47) * .7, .04, .95)); py = s.fy * tt.dir * P.HW * .8 + y * .25;
        if (pl.role === 'G') { px = this.X(tt, .03); py = 0; }
      }
      if (type === 'corner' || (type === 'freekick' && hyp(gx - x, y) < 35)) {
        const inbox = LINE[s.pos] >= 1 && pl.role !== 'G';
        if (mine && inbox && (LINE[s.pos] >= 2 || pl.A.tet > 70) && !(LINE[s.pos] === 1 && pl.A.tet < 70 && s.fy > 0)) {
          px = gx - t.dir * (5 + this.r() * 9); py = (this.r() - .5) * 16;
        }
        if (!mine && pl.role !== 'G' && LINE[s.pos] <= 2) {
          px = gx - t.dir * (3 + this.r() * 9); py = (this.r() - .5) * 14;
        }
      }
      if (type === 'penalty') {
        if (pl.role === 'G' && !mine) { px = gx; py = 0; }
        else if (pl !== taker) { px = gx - t.dir * (P.BOXD + 2 + this.r() * 6); py = (this.r() - .5) * 30; }
      }
      if (pl === taker) {
        const back = type === 'throw' ? 0 : 1.2;
        px = x - dx / dl * back; py = y - dy / dl * back;
        if (type === 'throw') { px = x; py = y + Math.sign(y) * .4; }
        if (type === 'kickoff') { px = x - t.dir * .6; py = y; }
        pl.face = Math.atan2(dy, dx);
        if (type === 'throw') pl.face = Math.atan2(-Math.sign(y), 0);
        if (type === 'kickoff') pl.face = t.dir > 0 ? Math.PI : 0;
      }
      // distance réglementaire
      if (!mine && type !== 'kickoff') {
        const d = hyp(px - x, py - y);
        if (d < 9.15) { const a = Math.atan2(py - y, px - x); px = x + Math.cos(a) * 9.4; py = y + Math.sin(a) * 9.4; }
      }
      if (type === 'kickoff' && !mine) { if ((px * tt.dir) > -0.5) px = -tt.dir * .5; if (hyp(px, py) < 9.3) { const a = Math.atan2(py, px); px = Math.cos(a) * 9.4; py = Math.sin(a) * 9.4; } }
      pl.tx = clamp(px, -P.HL - 1, P.HL + 1); pl.ty = clamp(py, -P.HW - 1, P.HW + 1);
    }
    // mur
    sp.wall = [];
    if (type === 'freekick' && hyp(gx - x, y) < 32) {
      const n = hyp(gx - x, y) < 22 ? 4 : 3;
      const defs = this.active(o).filter(p => p.role !== 'G').sort((a, c) => hyp(a.x - x, a.y - y) - hyp(c.x - x, c.y - y)).slice(0, n);
      defs.forEach((p, i) => {
        const wx = x + dx / dl * 9.2, wy = y + dy / dl * 9.2;
        const off = (i - (n - 1) / 2) * .65;
        p.tx = wx + (-dy / dl) * off; p.ty = wy + (dx / dl) * off; sp.wall.push(p);
      });
    }
    // placement immédiat pour le coup d'envoi
    if (type === 'kickoff') for (const pl of this.players) if (!pl.sent) { pl.x = pl.tx; pl.y = pl.ty; pl.vx = pl.vy = 0; pl.face = pl.ti === 0 ? (this.teams[0].dir > 0 ? 0 : Math.PI) : (this.teams[1].dir > 0 ? 0 : Math.PI); if (pl === taker) pl.face = this.teams[pl.ti].dir > 0 ? Math.PI * .75 : -Math.PI * .25; }
    if ((type === 'penalty' || type === 'corner' || type === 'goalkick') && taker.act !== 'dive' && taker.act !== 'rise') { taker.x = taker.tx; taker.y = taker.ty; }
    // penalty et coup franc direct : visée, effet, puissance et course d'élan (voir kicks.js)
    if (type === 'penalty' || type === 'freekick') kkSetup(this, sp);
    const names = { throw: 'Touche', corner: 'Corner', goalkick: 'Six mètres', freekick: 'Coup franc', penalty: 'Penalty', kickoff: 'Coup d\'envoi' };
    this.emit('setpiece', { kind: type, label: names[type], ti });
    if (type === 'corner') this.say('Corner pour ' + t.name + '.');
  }
  _kkHuman(sp) {
    const tk = sp.taker, u = this.userOf(tk);
    if (u) return true;
    return this.users.some(v => v.mode === 'team' && v.side === sp.ti);
  }
  _spTick() {
    const sp = this.sp;
    if (this.phase === 'pre') { this.stopTimer -= DT; if (this.stopTimer <= 0) { this.phase = 'setpiece'; this.whistle(); } return; }
    if (!sp) return;
    sp.t += DT;
    const tk = sp.taker;
    if (!tk || tk.sent) { sp.taker = this.active(this.teams[sp.ti])[0]; delete sp.kk; return; }
    if (sp.kk && sp.kk.st !== 'aim') { kkTick(this, sp, { human: this._kkHuman(sp) }); return; }
    const d = hyp(tk.x - tk.tx, tk.y - tk.ty);
    if (d > .5 && sp.t < 2.5) { this._goTo(tk, tk.tx, tk.ty, .9); return; }
    if (sp.t > 2.5 && d > .5) { tk.x = tk.tx; tk.y = tk.ty; }
    tk.vx = tk.vy = 0;
    if (!sp.ready && sp.t > .9) { sp.ready = true; if (sp.type !== 'kickoff') this.whistle(); }
    if (!sp.ready) return;
    if (sp.kk) { if (kkTick(this, sp, { human: this._kkHuman(sp) }) !== 'pass') return; sp.noShot = true; }
    const human = this.teams[sp.ti].human || this.userOf(tk)?.mode === 'pro';
    if (human && sp.t < 14) return;
    if (sp.t < sp.auto) return;
    this.phase = 'play';
    const t = this.teams[sp.ti];
    const gx = t.dir * P.HL;
    switch (sp.type) {
      case 'kickoff': {
        const mate = this.active(t).filter(p => p !== tk && p.role !== 'G').sort((a, c) => hyp(a.x, a.y) - hyp(c.x, c.y))[0];
        this._passTo(tk, mate, mate.x, mate.y, .4, 'pass'); break;
      }
      case 'penalty': {
        const side = this.r() < .5 ? -1 : 1;
        this._shoot(tk, side * (1.5 + this.r() * 1.9), .3 + this.r() * 1.4, .75 + this.r() * .2, false, false, true); break;
      }
      case 'corner': {
        const tgt = this.active(t).filter(p => p !== tk && Math.abs(p.x - gx) < 16).sort((a, c) => (c.A.tet + this.r() * 30) - (a.A.tet + this.r() * 30))[0];
        this._crossTo(tk, tgt, tgt ? tgt.x + tgt.vx * .6 : gx - t.dir * 9, tgt ? tgt.y + tgt.vy * .6 : 0, 'high'); break;
      }
      case 'freekick': {
        const dg = hyp(gx - sp.x, sp.y);
        if (!sp.noShot && dg < 30 && Math.abs(sp.y) < 22 && this.r() < .7) {
          const side = this.r() < .5 ? -1 : 1;
          this._shoot(tk, side * (2.2 + this.r() * 1.2), 1.2 + this.r() * 1, .8, true, false, true);
        } else this._decide(tk, t);
        break;
      }
      default: this._decide(tk, t);
    }
    if (this.phase === 'play' && this.ball.owner === tk) { /* reste en jeu */ }
  }

  // ---------- buts ----------
  _goal(t) {
    const b = this.ball;
    const lk = b.lk;
    let scorer = lk && lk.pl ? lk.pl : b.last;
    const og = scorer && scorer.ti !== t.i;
    t.score++;
    this.phase = 'goal';
    this.stopTimer = 4.2;
    this.save = null;
    const info = { ti: t.i, min: Math.floor(this.minute()) + 1, og, pen: this.sp_pen };
    if (scorer) {
      if (og) { scorer.s.og++; info.id = scorer.id; info.name = scorer.name + ' (c.s.c.)'; }
      else {
        scorer.s.g++; info.id = scorer.id; info.name = scorer.name;
        const ast = scorer.lastPasser;
        if (ast && ast.ti === t.i && ast !== scorer) { ast.s.a++; info.ast = ast.id; info.astName = ast.name; }
      }
    }
    for (const p of this.opp(t).pl) if (!p.sent) p.s.gc++;
    this.goalInfo = info;
    this.goals = this.goals || []; this.goals.push(info);
    // la VAR revoit le but si l'action est partie d'une position de hors-jeu très serrée
    const vp = this.varPend; this.varPend = null; this.varCheck = null;
    if (this.cfg.var !== false && vp && vp.ti === t.i && !og && !this.shoot && this.time - vp.t < 9 && (this.tick - vp.tick) / 2 < 280)
      this.varCheck = { kind: 'off', ...vp, info, snap: this._snap((vp.head + 1) % 300, 26) };
    this.whistle(1);
    this.emit('goal', info);
    const tx = t.dir * (P.HL - 3), ty = Math.sign(scorer?.y || 1) * (P.HW - 3);
    this.celebSpot = [tx, ty];
    this.celebBy = null;
    if (scorer && !og) {
      scorer.act = 'celeb'; scorer.actT = 0; scorer.actDur = 4;
      // il court quelques mètres vers le poteau de corner puis fait sa célébration ; les coéquipiers viennent l'entourer
      const dx = tx - scorer.x, dy = ty - scorer.y, dd = hyp(dx, dy) || 1, run = Math.min(dd, 8);
      this.celebSpot = [scorer.x + dx / dd * run, scorer.y + dy / dd * run];
      this.celebBy = scorer;
    }
    // célébration collective : accolade autour du buteur, salut en ligne vers la tribune, ou saut groupé
    const cr = this.r();
    this.celebGroup = cr < .6 ? 'hug' : cr < .82 ? 'bow' : 'jump'; this.celebT = 0; this.celebOrder = null;
    this.say(og ? 'But contre son camp de ' + scorer.name + ' !' : 'BUUUT ! ' + (scorer ? scorer.name : t.name) + (info.astName ? ' sur une offrande de ' + info.astName : '') + ' ! ' + this.teams[0].score + ' - ' + this.teams[1].score, 'goal');
    this.replay.mark = this.replay.n; this.replay.gHead = this.replay.head;
  }
  _celebrate() {
    const gi = this.goalInfo, [cx, cy] = this.celebSpot || [0, 0];
    this.celebT = (this.celebT || 0) + DT;
    const sc = this.celebBy, grp = sc && this.celebT > 1.9 ? this.celebGroup : null;
    // ordre d'arrivée : les plus proches du buteur font l'accolade, les autres sautent autour
    let mates = null;
    if (grp) mates = this.celebOrder || (this.celebOrder = this.teams[gi.ti].pl.filter(p => !p.sent && p.role !== 'G' && p !== sc).sort((a, b) => hyp(a.x - cx, a.y - cy) - hyp(b.x - cx, b.y - cy)));
    for (const pl of this.players) {
      if (pl.sent) continue;
      if (pl.ti === gi.ti && pl.role !== 'G') {
        // le buteur s'arrête sur place pour sa célébration ; les autres forment un cercle autour de lui
        const me = pl === sc;
        let gx2, gy2, ring = me ? 0 : 3.4, ang = pl.slot * 2.39, act = '', faceTo = null;
        if (grp) {
          const k = mates.indexOf(pl);
          if (grp === 'bow') {
            // en ligne face à la tribune la plus proche, épaule contre épaule
            const sy = Math.sign(cy) || 1, slot = me ? 0 : (k % 2 ? -1 : 1) * Math.ceil((k + 1) / 2);
            gx2 = clamp(cx + slot * .85, -P.HL + 1, P.HL - 1); gy2 = cy - sy * .4; faceTo = [gx2, sy * 40]; act = 'bow';
          } else {
            const inner = grp === 'hug' && k < 3, n = grp === 'hug' ? (inner ? 3 : Math.max(1, mates.length - 3)) : mates.length;
            ring = me ? 0 : grp === 'hug' ? (inner ? .72 : 1.55) : 1.15; ang = (inner || grp === 'jump' ? k : k - 3) / Math.max(1, n) * Math.PI * 2 + (inner ? 0 : .4);
            gx2 = cx + Math.cos(ang) * ring; gy2 = cy + Math.sin(ang) * ring; faceTo = me ? null : [cx, cy];
            act = me ? (grp === 'hug' ? 'hug' : 'cheer') : grp === 'hug' ? (inner ? 'hug' : 'cheer') : 'cheer';
          }
        } else { gx2 = cx + Math.cos(ang) * ring; gy2 = cy + Math.sin(ang) * ring; }
        const d = hyp(gx2 - pl.x, gy2 - pl.y), near = d < (me || grp ? .45 : 1.2);
        if (!near) { const v = pl.maxSpd * (me ? .9 : .8) * Math.min(1, d / 2.5); pl.dvx = (gx2 - pl.x) / d * v; pl.dvy = (gy2 - pl.y) / d * v; pl.sprint = d > 3; } else { pl.dvx = pl.dvy = 0; }
        if (grp && (near || d < 1.1)) {
          if (faceTo) pl.face = Math.atan2(faceTo[1] - pl.y, faceTo[0] - pl.x);
          if (pl.act !== act && (!me || this.celebT > 2.4)) { pl.act = act; pl.actT = grp === 'hug' ? 0 : this.celebT - 1.9; pl.actDur = 9; }
        }
      }
      else { pl.dvx *= .9; pl.dvy *= .9; pl.dvx = (pl.tx - pl.x) * .2; pl.dvy = (pl.ty - pl.y) * .2; }
    }
  }
  _afterGoal() {
    if (this.varCheck) { const v = this.varCheck; this.varCheck = null; this._startVar(v); return; }
    if (this.cfg.replays !== false && this.replay.n > 120) { this._startReplay(); return; }
    this._kickoffAfterGoal();
  }
  _kickoffAfterGoal() {
    const gi = this.goalInfo;
    this.phase = 'pre'; this.stopTimer = .8;
    for (const pl of this.players) if (/^(celeb|hug|cheer|bow)$/.test(pl.act)) pl.act = '';
    this._setPiece('kickoff', 1 - gi.ti, 0, 0);
  }

  // ---------- ralenti ----------
  _record() {
    if (this.tick % 2) return;
    const R = this.replay, S = 3 + 22 * 8, o = R.head * S, a = R.buf, b = this.ball;
    a[o] = b.x; a[o + 1] = b.y; a[o + 2] = b.z;
    for (let i = 0; i < 22; i++) {
      const pl = this.players[i], k = o + 3 + i * 8;
      a[k] = pl.x; a[k + 1] = pl.y; a[k + 2] = pl.z; a[k + 3] = pl.face; a[k + 4] = pl.spd; a[k + 5] = ACT_CODES.indexOf(pl.act); a[k + 6] = pl.actT; a[k + 7] = pl.actDir + (pl.actH || 0) * 10;
    }
    R.head = (R.head + 1) % 300; R.n = Math.min(R.n + 1, 300);
  }
  _startReplay() {
    const R = this.replay;
    // trois angles : plan large de toute l'action, derrière le but au ralenti, puis gros plan sur le buteur
    const since = R.gHead != null ? (R.head - R.gHead + 300) % 300 : 0, pre = Math.max(30, Math.min(150, R.n - since - 2)), post = Math.min(since, 40);
    R.frames = pre + post; R.start = (R.head - since - pre + 300) % 300;
    R.segs = [{ from: 0, to: pre + Math.min(post, 18), speed: .6, cam: 'wide' }, { from: Math.max(0, pre - 54), to: pre + Math.min(post, 22), speed: .27, cam: 'goal' }];
    if (this.goalInfo && this.goalInfo.id != null && !this.goalInfo.og) R.segs.push({ from: Math.max(0, pre - 30), to: pre + post, speed: .2, cam: 'close' });
    R.seg = 0; R.f = 0; R.speed = R.segs[0].speed; R.cam = R.segs[0].cam; R.cut = (R.cut || 0) + 1;
    R.on = true;
    this.phase = 'replay';
    this.rv = this._makeRv();
    this.emit('replay');
  }
  skipReplay() { if (this.phase === 'replay') this._endReplay(); }
  _makeRv() {
    return { ball: { x: 0, y: 0, z: 0, vx: 0, vy: 0, rx: 0, ry: 0 }, players: this.players.map(p => ({ id: p.id, p: p.p, ti: p.ti, num: p.num, role: p.role, skin: p.skin, hair: p.hair, h: p.h, sent: p.sent, name: p.name, x: 0, y: 0, z: 0, face: 0, spd: 0, act: '', actT: 0, actDir: 0, actH: 0, ctrl: false })) };
  }
  // copie de n images du ralenti finissant juste avant l'image « end » (pour revoir une action même après la célébration)
  _snap(end, n) {
    const R = this.replay, S = 3 + 22 * 8, out = new Float32Array(n * S);
    n = Math.min(n, R.n);
    for (let i = 0; i < n; i++) { const o = ((end - n + i + 600) % 300) * S; out.set(R.buf.subarray(o, o + S), i * S); }
    return { a: out, n };
  }
  // interpolation entre deux images d'un tampon (ralenti, VAR)
  _applyFrame(a, o0, o1, fr) {
    const L = (k) => a[o0 + k] + (a[o1 + k] - a[o0 + k]) * fr;
    const v = this.rv;
    const ox = v.ball.x, oy = v.ball.y;
    v.ball.x = L(0); v.ball.y = L(1); v.ball.z = L(2);
    v.ball.vx = (v.ball.x - ox) * 30; v.ball.vy = (v.ball.y - oy) * 30;
    v.ball.rx += (v.ball.x - ox) / P.BR; v.ball.ry += (v.ball.y - oy) / P.BR;
    for (let i = 0; i < 22; i++) {
      const p = v.players[i], k = 3 + i * 8;
      p.x = L(k); p.y = L(k + 1); p.z = L(k + 2);
      p.face = a[o0 + k + 3] + angDiff(a[o0 + k + 3], a[o1 + k + 3]) * fr;
      p.spd = L(k + 4); p.act = ACT_CODES[a[o0 + k + 5] | 0] || ''; p.actT = a[o0 + k + 6];
      const ad = a[o0 + k + 7]; p.actH = Math.floor((ad + 1.5) / 10) / 1; p.actDir = Math.round(ad - p.actH * 10); p.actH = clamp(p.actH / 10 * 10, 0, 1);
      p.actDur = ACT_DUR[p.act] || .4;
    }
  }
  // ---------- VAR : on rembobine jusqu'à l'instant clé, image figée, lignes tracées, décision ----------
  _startVar(vc) {
    this.phase = 'var'; this.varT = 0; this.var = vc; vc.res = null;
    this.rv = this._makeRv();
    this.replay.cut = (this.replay.cut || 0) + 1;
    this._applyFrame(vc.snap.a, 0, 0, 0);
    this.emit('var', { st: 'check', kind: vc.kind, name: vc.name });
    this.say(vc.kind === 'off' ? 'Vérification VAR : possible hors-jeu de ' + vc.name + '…' : 'Vérification VAR : la faute est-elle dans la surface ?', 'big');
  }
  _varTick() {
    const vc = this.var, sn = vc.snap, S = 3 + 22 * 8;
    this.varT += DT;
    // 1,4 s de rembobinage au ralenti jusqu'à la passe (ou la faute), puis arrêt sur image
    const last = sn.n - 1, f = Math.min(last, this.varT / 1.4 * last), i0 = Math.floor(f), i1 = Math.min(last, i0 + 1);
    this._applyFrame(sn.a, i0 * S, i1 * S, f - i0);
    // image figée : attaquant et défenseur exactement à leur place au moment de la passe
    if (vc.kind === 'off' && f >= last) { const ra = this.rv.players[vc.ai], rd = this.rv.players[vc.di]; if (ra) { ra.x = vc.attX; ra.y = vc.attY; } if (rd) { rd.x = vc.defX; rd.y = vc.defY; } }
    if (!vc.res && this.varT > 5.2) {
      vc.res = vc.kind === 'off' ? (vc.margin > 0 ? 'no' : 'ok') : vc.inside ? 'pen' : 'fk';
      const cm = Math.max(1, Math.round(Math.abs(vc.margin || 0) * 100));
      vc.cm = cm; vc.changed = vc.kind === 'pen' ? vc.given !== (vc.inside ? 'penalty' : 'freekick') : vc.res === 'no';
      if (vc.kind === 'off') {
        if (vc.res === 'no') { this._annulGoal(vc.info); this.say('BUT REFUSÉ ! La VAR signale un hors-jeu de ' + vc.name + ' (' + cm + ' cm).', 'big'); }
        else this.say('BUT VALIDÉ ! ' + vc.name + ' était en jeu (' + cm + ' cm).', 'big');
      } else this.say(vc.changed ? (vc.inside ? 'La VAR corrige : la faute était dans la surface. Penalty !' : 'La VAR corrige : la faute était hors de la surface. Coup franc.') : (vc.inside ? 'Penalty confirmé par la VAR.' : 'Coup franc confirmé par la VAR.'), 'big');
      this.emit('var', { st: 'res', kind: vc.kind, res: vc.res, cm, changed: vc.changed, name: vc.name, ti: vc.ti });
    }
    if (this.varT > 7.8) this._endVar();
  }
  _endVar() {
    const vc = this.var;
    this.var = null; this.rv = null; this.replay.cut++;
    if (vc.kind === 'off') {
      if (vc.res === 'no') {
        for (const pl of this.players) if (/^(celeb|hug|cheer|bow)$/.test(pl.act)) pl.act = '';
        this.celebGroup = null; this.celebBy = null;
        this.phase = 'setpiece'; this._setPiece('freekick', 1 - vc.ti, clamp(vc.attX, -P.HL + 1, P.HL - 1), clamp(vc.attY, -P.HW + 1, P.HW - 1));
      } else if (this.cfg.replays !== false && this.replay.n > 120) this._startReplay();
      else this._kickoffAfterGoal();
      return;
    }
    const vt = this.teams[vc.vti], pen = vc.inside;
    this.phase = 'setpiece';
    this._setPiece(pen ? 'penalty' : 'freekick', vc.vti, pen ? vt.dir * (P.HL - P.PEN) : clamp(vc.fx, -P.HL + 1, P.HL - 1), pen ? 0 : clamp(vc.fy, -P.HW + 1, P.HW - 1));
  }
  // ---------- cérémonie du trophée : les vainqueurs montent sur le podium, le capitaine soulève la coupe ----------
  // estrade devant la tribune principale (côté caméra) : marche avant à 35 cm, marche arrière à 70 cm
  startCeremony(ti, spec = {}) {
    const t = this.teams[ti], o = this.opp(t), b = this.ball;
    const win = t.pl.filter(p => !p.sent);
    const cap = (spec.capId != null && win.find(p => p.id === spec.capId)) || win.slice().sort((a, c) => ((c.p?.age || 25) + (c.role === 'G' ? -4 : 0)) - ((a.p?.age || 25) + (a.role === 'G' ? -4 : 0)) || c.id - a.id)[0];
    if (spec.fresh) {
      // cérémonie seule (titre de champion) : les joueurs partent du rond central, les adversaires du jour n'assistent pas
      win.forEach((p, k) => { const an = k / win.length * Math.PI * 2; p.x = Math.cos(an) * (3 + (k % 3)); p.y = Math.sin(an) * (3 + (k % 3)) - 4; p.vx = p.vy = 0; p.face = an + Math.PI; });
      for (const p of o.pl) { p.sent = true; p.x = 0; p.y = 80; }
      if (this.refP) { this.refP.x = -40; this.refP.y = 60; }
    }
    const PY = CER.y, rest = win.filter(p => p !== cap).sort((a, c) => a.slot - c.slot), spots = new Map();
    spots.set(cap, [0, PY - .55, CER.h1]);
    const back = rest.slice(0, Math.min(6, rest.length)), front = rest.slice(back.length);
    back.forEach((p, k) => spots.set(p, [(k - (back.length - 1) / 2) * 1.02, PY + .85, CER.h2]));
    front.forEach((p, k) => { const side = k % 2 ? 1 : -1, n = Math.floor(k / 2) + 1; spots.set(p, [side * (.55 + n * .78), PY - .45, CER.h1]); });
    o.pl.forEach((p, k) => { if (!p.sent) spots.set(p, [(k - 5) * 1.6 + (k % 2) * .4, PY + 11 + (k % 2) * 1.2, 0]); });
    this.cer = { ti, t: 0, name: spec.name || 'le trophée', kind: spec.kind || 'cup', cap, spots, ready: 0, lift: 0, done: false };
    this.phase = 'trophy'; this.celebGroup = 'jump';
    b.owner = null; b.hands = false; b.x = 0; b.y = 0; b.z = P.BR; b.vx = b.vy = b.vz = 0;
    for (const p of this.players) { p.act = ''; p.actT = 0; p.stun = 0; p.sprint = false; p.cf = null; p.cz = 0; }
    this.emit('trophy', { st: 'start', ti, name: this.cer.name, team: t.name, cap: cap?.name });
    this.say('Place à la cérémonie : ' + t.name + ' va recevoir ' + this.cer.name + ' !', 'big');
  }
  _trophyTick() {
    const c = this.cer; c.t += DT;
    let allIn = true;
    for (const pl of this.players) {
      if (pl.sent) continue;
      const sp = c.spots.get(pl);
      if (!sp) { pl.dvx = pl.dvy = 0; continue; }
      const d = hyp(sp[0] - pl.x, sp[1] - pl.y), win = pl.ti === c.ti;
      if (d > .12) {
        const v = Math.min(pl.maxSpd * (win ? (d > 9 ? .95 : .62) : .32), d * 1.6 + .3);
        pl.dvx = (sp[0] - pl.x) / d * v; pl.dvy = (sp[1] - pl.y) / d * v; pl.sprint = win && d > 9;
        if (win && d > .6) allIn = false;
        if (!win && pl.act !== 'walkoff') { pl.act = 'walkoff'; pl.actT = 0; pl.actDur = 99; }
      } else { pl.dvx = pl.dvy = 0; pl.vx *= .7; pl.vy *= .7; }
      if (pl.act) pl.actT += DT;
    }
    this._move();
    // on monte sur les marches ; tout le monde regarde la tribune (les battus regardent le podium)
    for (const pl of this.players) {
      if (pl.sent) continue;
      const sp = c.spots.get(pl); if (!sp) continue;
      const onStage = Math.abs(pl.x) < CER.w / 2 && pl.y > CER.y - CER.d / 2 && pl.y < CER.y + CER.d / 2;
      const zt = onStage ? (pl.y > CER.y + .3 ? CER.h2 : CER.h1) : 0;
      pl.cz = (pl.cz || 0) + (zt - (pl.cz || 0)) * .25; pl.z = pl.cz; // _move remet z à 0 : on garde notre hauteur à part
      // _move oriente les joueurs à sa façon : on garde notre propre angle, lissé
      if (pl.cf == null) pl.cf = pl.face;
      if (hyp(sp[0] - pl.x, sp[1] - pl.y) < .6) { const fy = pl.ti === c.ti ? -40 : CER.y; pl.cf += angDiff(pl.cf, Math.atan2(fy - pl.y, (pl.ti === c.ti ? pl.x * .2 : 0) - pl.x)) * .12; pl.face = pl.cf; }
      else pl.cf = pl.face;
    }
    if (!c.ready && (allIn || c.t > 9)) {
      c.ready = c.t;
      // la caméra change de plan à cet instant : les retardataires prennent leur place sans qu'on le voie
      for (const pl of this.teams[c.ti].pl) { const sp = c.spots.get(pl); if (pl.sent || !sp || hyp(sp[0] - pl.x, sp[1] - pl.y) < .6) continue; pl.x = sp[0]; pl.y = sp[1]; pl.vx = pl.vy = 0; pl.cz = pl.z = sp[2]; pl.face = pl.cf = -Math.PI / 2; }
      this.emit('trophy', { st: 'ready' });
    }
    // trois secondes de silence, puis la coupe s'envole au-dessus des têtes
    if (c.ready && !c.lift && c.t > c.ready + 2.6) {
      c.lift = c.t;
      for (const pl of this.teams[c.ti].pl) if (!pl.sent) { pl.act = pl === c.cap ? 'lift' : 'cheer'; pl.actT = 0; pl.actDur = 99; }
      this.emit('trophy', { st: 'lift', ti: c.ti, name: c.name, cap: c.cap?.name, team: this.teams[c.ti].name });
      this.say(c.cap.name + ' soulève ' + c.name + ' ! ' + this.teams[c.ti].name + ' est sur le toit !', 'big');
    }
    if (c.lift && c.t > c.lift + 10) this.endCeremony();
  }
  endCeremony() {
    if (this.phase !== 'trophy') return;
    this.cer.done = true; this.phase = 'end'; this.celebGroup = null;
    this.emit('trophy', { st: 'end' });
  }
  _annulGoal(gi) {
    const t = this.teams[gi.ti];
    t.score = Math.max(0, t.score - 1);
    const k = (this.goals || []).lastIndexOf(gi); if (k >= 0) this.goals.splice(k, 1);
    const sc = gi.id != null && this.players.find(p => p.id === gi.id && p.ti === gi.ti); if (sc) sc.s.g = Math.max(0, sc.s.g - 1);
    const as = gi.ast != null && this.players.find(p => p.id === gi.ast && p.ti === gi.ti); if (as) as.s.a = Math.max(0, as.s.a - 1);
    for (const p of this.opp(t).pl) if (!p.sent && p.s.gc > 0) p.s.gc--;
    gi.annulled = true;
  }
  _endReplay() { this.replay.on = false; this.rv = null; this._kickoffAfterGoal(); }
  _replayTick() {
    const R = this.replay;
    R.f += R.speed;
    const sg = R.segs && R.segs[R.seg];
    if (sg && R.f >= Math.min(sg.to, R.frames) - 1) {
      R.seg++; const nx = R.segs[R.seg];
      if (!nx) { this._endReplay(); return; }
      R.f = nx.from; R.speed = nx.speed; R.cam = nx.cam; R.cut++;
    } else if (R.f >= R.frames - 1) { this._endReplay(); return; }
    const S = 3 + 22 * 8;
    const i0 = Math.floor(R.f), fr = R.f - i0;
    this._applyFrame(R.buf, ((R.start + i0) % 300) * S, ((R.start + i0 + 1) % 300) * S, fr);
  }
  viewState() {
    if ((this.phase === 'replay' || this.phase === 'var') && this.rv) return { ball: this.rv.ball, players: this.rv.players, replay: true, var: this.phase === 'var' };
    return { ball: this.ball, players: this.players, replay: false };
  }

  // ---------- tirs au but ----------
  _startShootout() {
    this.phase = 'shootout';
    this.shoot = { k: 0, sc: [0, 0], kicks: [[], []], state: 'setup', t: 0, order: [0, 1].map(i => this.active(this.teams[i]).filter(p => p.role !== 'G').sort((a, c) => c.A.fin - a.A.fin)) };
    this.emit('shootout'); this.say('Séance de tirs au but !', 'big');
    this._soSetup();
  }
  _soSetup() {
    const S = this.shoot, ti = S.k % 2, t = this.teams[ti], o = this.opp(t);
    const round = Math.floor(S.k / 2);
    const list = S.order[ti];
    const tk = list[round % list.length];
    // tout le monde au rond central
    for (const pl of this.players) { if (pl.sent) continue; pl.x = (pl.ti - .5) * 4 + (this.r() - .5) * 3; pl.y = (this.r() - .5) * 6; pl.vx = pl.vy = 0; pl.act = ''; }
    const gx = 1 * P.HL; // tous les tirs du même côté
    t.dir = 1; o.dir = -1;
    const gk = o.pl.find(p => p.role === 'G' && !p.sent) || this.active(o)[0];
    gk.x = gx; gk.y = 0; gk.face = Math.PI;
    tk.x = gx - P.PEN - 1.3; tk.y = 0; tk.face = 0;
    S.tk = tk; S.gk = gk; S.state = 'aim'; S.t = 0; S.ti = ti;
    const b = this.ball; b.owner = null; b.x = gx - P.PEN; b.y = 0; b.z = P.BR; b.vx = b.vy = b.vz = 0; b.inNet = false; b.lk = null;
    this.sp = { type: 'penalty', ti, x: b.x, y: 0, t: 0, ready: true, taker: tk, auto: 1.5 + this.r() };
    kkSetup(this, this.sp);
    for (const u of this.users) if (u.mode === 'team') this._withUser(u, () => this._setCtrl(u.side === ti ? tk : gk));
    this.charge = null; for (const u of this.users) u.charge = null;
  }
  _shootoutTick() {
    const S = this.shoot, b = this.ball;
    S.t += DT;
    if (this.tick % 3 === 0) this._predict();
    if (S.state === 'aim') {
      // même système que le penalty en match : visée, anneau de sang-froid, puissance, course d'élan ; le gardien humain choisit son plongeon
      const sp = this.sp, kk = sp?.kk;
      const su = this.userOf(S.tk), gu = this.userOf(S.gk);
      if (kk) {
        if (su && S.t < 25) this._withUser(su, () => kkHuman(this, S.tk, this._readB(), this.inp));
        if (gu) this._withUser(gu, () => kkKeeper(this, S.gk, this._readB(), this.inp, kk));
        const r = kkTick(this, sp, { human: !!su && S.t < 25, auto: 1.6 });
        if (r === 'struck' || !this.sp) { S.state = 'flight'; S.t = 0; }
      } else {
        this.phase = 'play'; this._shoot(S.tk, (this.r() < .5 ? -1 : 1) * (1.5 + this.r() * 1.9), .3 + this.r() * 1.5, .8, false, false, true); this.phase = 'shootout';
        S.state = 'flight'; S.t = 0;
      }
      return;
    }
    if (S.state === 'flight') {
      for (const pl of [S.gk, S.tk]) this._think(pl);
      this._move(); this._ballPhysics();
      // arrêt
      const sv = this.save;
      if (sv && !sv.done && sv.will) {
        const gk = sv.gk; const d = hyp(b.x - gk.x, b.y - (gk.y + (gk.act === 'dive' ? gk.actDir * .8 : 0)));
        if (d < 1.4) { sv.done = true; b.vx = -b.vx * .3; b.vy = b.vy * .5 + (this.r() - .5) * 8; b.vz = 2; this.emit('save', { big: true }); S.res = 'save'; }
      }
      let res = S.res;
      if (!res && Math.abs(b.x) > P.HL) { res = (Math.abs(b.y) < P.GW / 2 && b.z < P.GH) ? 'goal' : 'miss'; if (res === 'goal') { b.inNet = true; } }
      if (!res && S.t > 2.5) res = 'miss';
      if (res) {
        S.res = null;
        S.kicks[S.ti].push(res === 'goal');
        if (res === 'goal') { S.sc[S.ti]++; this.emit('goal', { so: true }); this.say('Tir au but réussi par ' + S.tk.name + '.', 'goal'); }
        else this.say(res === 'save' ? 'Arrêté ! ' + S.gk.name + ' devine le bon côté.' : S.tk.name + ' manque le cadre !', 'big');
        S.state = 'wait'; S.t = 0; this.save = null;
      }
      return;
    }
    if (S.state === 'wait') {
      this._ballPhysics();
      if (S.t < 2) return;
      S.k++;
      const [a, c] = S.kicks.map(k => k.length), [sa, sc] = S.sc;
      let done = false;
      if (S.k <= 10) {
        const remA = 5 - a, remC = 5 - c;
        if (sa + remA < sc || sc + remC < sa) done = true;
        if (S.k === 10 && sa !== sc) done = true;
      } else if (a === c && sa !== sc) done = true;
      if (done) {
        const w = sa > sc ? 0 : 1;
        this.shootWinner = w;
        this.say(this.teams[w].name + ' remporte la séance ' + Math.max(sa, sc) + ' à ' + Math.min(sa, sc) + ' !', 'big');
        this._finish(); return;
      }
      this._soSetup();
    }
  }

  // ---------- changements et tactique ----------
  substitute(ti, outIdx, benchIdx) {
    const t = this.teams[ti];
    if (t.subsLeft <= 0) return false;
    const out = t.pl[outIdx], inP = t.bench[benchIdx];
    if (!out || !inP || out.sent) return false;
    const npl = this._mkPl(inP, t, out.slot);
    npl.x = 0; npl.y = -P.HW - .5; npl.face = Math.PI / 2;
    npl.s.on = Math.floor(this.minute());
    out.s.off = Math.floor(this.minute());
    t.pl[outIdx] = npl;
    const gi = this.players.indexOf(out);
    this.players[gi] = npl;
    t.bench.splice(benchIdx, 1);
    t.used.add(out.id);
    this.subsOut = this.subsOut || []; this.subsOut.push(out);
    t.subsLeft--;
    if (this.ball.owner === out) this.ball.owner = null;
    const ou = this.userOf(out);
    if (ou) {
      out.ctrl = false; ou.ctrl = null;
      if (ou.mode === 'team') this._withUser(ou, () => { this.ctrl = null; this._setCtrl(npl); });
      else ou.subbed = true;
      this.ctrl = this.users[0]?.ctrl || null;
    }
    // un joueur humain (mode joueur) qui attendait sur le banc entre en jeu
    const wu = this.users.find(u => u.mode === 'pro' && u.proId === npl.id && !u.ctrl && !u.subbed);
    if (wu) { wu.ctrl = npl; npl.ctrl = wu; wu.entered = Math.floor(this.minute()); this.emit('userIn', { name: wu.name, pl: npl.name }); if (wu === this.users[0]) this.ctrl = npl; }
    this.say('Changement pour ' + t.name + ' : ' + inP.ln + ' remplace ' + out.name + '.');
    this.emit('sub', { ti });
    return true;
  }
  // fait entrer un joueur du banc à la place du joueur le plus fatigué ou le plus faible de son secteur
  enterFromBench(ti, pid) {
    const t = this.teams[ti];
    const bi = t.bench.findIndex(p => p.id === pid);
    if (bi < 0 || t.subsLeft <= 0) return false;
    const inP = t.bench[bi], gk = inP.pos === 'G', ln = LINE[inP.pos] ?? 2;
    let oi = -1, worst = 1e9;
    t.pl.forEach((pl, i) => {
      if (pl.sent || pl.ctrl || (pl.role === 'G') !== gk) return;
      const a = pl.A, lvl = (a.vit + a.pas + a.dri + a.tac + a.fin) / 5;
      const v = lvl * .6 + pl.st * 30 + ((LINE[pl.role] ?? 2) === ln ? -25 : 0) + (pl.role === inP.pos ? -10 : 0);
      if (v < worst) { worst = v; oi = i; }
    });
    return oi >= 0 && this.substitute(ti, oi, bi);
  }
  setTactics(ti, tac) {
    const t = this.teams[ti];
    const fChanged = tac.formation && tac.formation !== t.tac.formation;
    Object.assign(t.tac, tac);
    if (fChanged) { this._applyFormation(t); for (const pl of t.pl) { const s = t.slots[pl.slot]; if (s && pl.role !== 'G' && s.pos !== 'G') pl.role = s.pos; } }
  }
  // remplacements automatiques de l'IA
  aiSubs() {
    for (const t of this.teams) {
      if (t.human || t.coach) continue;
      if (t.subsLeft <= 0 || !t.bench.length) continue;
      const m = this.minute();
      for (let i = 0; i < t.pl.length; i++) {
        const pl = t.pl[i];
        if (pl.sent || pl.ctrl) continue;
        const tired = pl.st < .45 && m > 55, hurt = pl.inj;
        if (!tired && !hurt) continue;
        const want = pl.role;
        let bi = t.bench.findIndex(p => p.pos === want && !p.inj);
        if (bi < 0) bi = t.bench.findIndex(p => (p.pos === 'G') === (want === 'G') && !p.inj);
        if (bi < 0) continue;
        this.substitute(t.i, i, bi);
        if (t.subsLeft <= 0) break;
      }
    }
  }

  // ---------- résultat ----------
  result() {
    const t0 = this.teams[0], t1 = this.teams[1];
    const all = [...this.players, ...(this.subsOut || [])];
    const end = Math.floor(Math.min(this.minute(), this.extra ? 120 : 90));
    const start = this.cfg.startMinute || 0;
    const players = all.map(pl => {
      const t = this.teams[pl.ti];
      const on = pl.s.on ?? start, off = pl.s.off ?? end;
      const min = Math.max(0, off - on);
      const won = t.score > this.opp(t).score, lost = t.score < this.opp(t).score;
      const s = pl.s;
      let r = 6 + s.g * (pl.role === 'BU' ? .9 : 1.1) + s.a * .65 + s.kp * .15 + s.sot * .12 + (s.sh - s.sot) * -.04 + s.pc * .018 - (s.pa - s.pc) * .05 + s.tk * .13 + s.ic * .1 + s.sv * .35 + s.drb * .04 - s.fo * .06 - s.yc * .3 - s.rc * 1.6 - s.og * .8;
      if (pl.role === 'G' || LINE[pl.role] === 1) r += (s.gc === 0 && min > 60 ? .6 : 0) - s.gc * .25;
      r += won ? .25 : lost ? -.2 : 0;
      r += (min < 20 ? -(r - 6) * .5 : 0);
      r = clamp(Math.round(r * 10) / 10, 3, 10);
      return { id: pl.id, ti: pl.ti, name: pl.name, pos: pl.role, min, g: s.g, a: s.a, sh: s.sh, sot: s.sot, pa: s.pa, pc: s.pc, tk: s.tk, ic: s.ic, sv: s.sv, yc: s.yc, rc: s.rc, gc: s.gc, xg: Math.round(s.xg * 10) / 10, kp: s.kp, drb: s.drb, fo: s.fo, redK: s.redK ? (s.report && s.redK !== 'violent' ? 'dissent' : s.redK) : null, r, inj: pl.inj ? (pl.injW || 1) : 0, st: pl.st };
    });
    const motm = players.filter(p => p.min > 0).sort((a, c) => c.r - a.r)[0];
    const pt = t0.st.poss + t1.st.poss || 1;
    return {
      score: [t0.score, t1.score], goals: this.goals || [], players, motm: motm?.id,
      stats: [t0, t1].map(t => ({ ...t.st, poss: t0.st.poss + t1.st.poss ? Math.round(t.st.poss / pt * 100) : 50, xg: Math.round(t.st.xg * 10) / 10 })),
      shoot: this.shoot ? this.shoot.sc.slice() : null, winner: this.shoot ? this.shootWinner : (t0.score > t1.score ? 0 : t1.score > t0.score ? 1 : -1),
      log: this.log
    };
  }
}

function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }

// intégration du ballon libre (partagée par la prévision et la simulation)
// top : effet vertical (> 0 balle brossée sur le dessus qui plonge, < 0 balle qui flotte et monte)
// météo du match en cours : roulement (pluie : le ballon fuse, neige : il freine), rebond, vent (m/s)
export const WX = { roll: 1, bx: .78, bz: .5, wx: 0, wy: 0, slip: 0, gk: 0, run: 1 };
export function weatherParams(w, r = Math.random) {
  const a = r() * Math.PI * 2;
  if (w === 'pluie') { const v = 3 + r() * 5; return { kind: w, roll: .76, bx: .88, bz: .4, wx: Math.cos(a) * v, wy: Math.sin(a) * v, slip: 1, gk: .14, run: 1 }; }
  if (w === 'neige') { const v = 1 + r() * 3; return { kind: w, roll: 1.45, bx: .62, bz: .34, wx: Math.cos(a) * v, wy: Math.sin(a) * v, slip: .5, gk: .06, run: .965 }; }
  const v = r() * 3; return { kind: 'clair', roll: 1, bx: .78, bz: .5, wx: Math.cos(a) * v, wy: Math.sin(a) * v, slip: 0, gk: 0, run: 1 };
}
export function stepBall(x, y, z, vx, vy, vz, spin, h, top = 0) {
  if (z > P.BR + .002 || vz > .01) {
    vz -= G * h;
    // le vent pousse le ballon en l'air (plus fort quand il monte haut)
    if (WX.wx || WX.wy) { const kw = .07 * Math.min(1.6, .6 + z * .2); vx += (WX.wx - vx * .02) * kw * h; vy += (WX.wy - vy * .02) * kw * h; }
    if (top) { vz -= top * h; top *= 1 - .25 * h; }
    const sp = Math.hypot(vx, vy, vz);
    const k = 1 - .0055 * sp * h;
    vx *= k; vy *= k; vz *= k;
    if (spin) {
      const hs = Math.hypot(vx, vy) || 1;
      vx += -vy / hs * spin * h; vy += vx / hs * spin * h;
      spin *= 1 - .4 * h;
    }
    x += vx * h; y += vy * h; z += vz * h;
    if (z < P.BR) {
      z = P.BR;
      if (vz < -1.6) { vz = -vz * WX.bz; vx *= WX.bx; vy *= WX.bx; spin *= .5; }
      else vz = 0;
      top = 0;
    }
  } else {
    z = P.BR; vz = 0;
    const sp = Math.hypot(vx, vy);
    if (sp > 0) {
      const ns = Math.max(0, sp - (2.4 + .03 * sp) * WX.roll * h);
      vx *= ns / sp; vy *= ns / sp;
      if (spin) { vx += -vy / (sp || 1) * spin * h * .3; vy += vx / (sp || 1) * spin * h * .3; spin *= 1 - 2 * h; }
    }
    x += vx * h; y += vy * h;
    top = 0;
  }
  return [x, y, z, vx, vy, vz, spin, top];
}
