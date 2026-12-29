// Onze : le commentateur du match. Des phrases originales qui suivent l'action, avec une voix différente de celle du coach.
// La voix du navigateur (rapide) si elle parle français, sinon la voix de l'hôte. Rien n'est dit si le son est coupé.

import { host } from './host.js';

// ---------- la voix ----------
let commVoice = null;
function pickVoice() {
  const vs = (window.speechSynthesis?.getVoices?.() || []).filter(v => /^fr/i.test(v.lang));
  // une voix française différente de celle du coach (qui prend la première voix d'homme)
  const coach = vs.find(v => /^fr[-_]FR/i.test(v.lang) && /male|homme|thomas|paul|henri/i.test(v.name)) || vs[0];
  commVoice = vs.find(v => v !== coach && /^fr[-_]FR/i.test(v.lang)) || vs.find(v => v !== coach) || coach || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }

let hostOff = false;
const mine = new Set(); // phrases du commentateur en cours (pour ne couper que les siennes)

// ---------- les phrases ----------
// {n} joueur, {t} équipe, {o} équipe adverse, {s} score, {g} gardien, {k} vitesse
const L = {
  kickoff: ['Coup d\'envoi ! {t} contre {o}, c\'est parti.', 'Le ballon roule, on y va entre {t} et {o} !', 'C\'est parti ! Belle ambiance pour ce {t} contre {o}.'],
  kickoffD: ['Coup d\'envoi de ce derby ! {t} contre {o}, toute la ville retient son souffle.', 'Le tifo est magnifique, les tribunes tremblent : le derby est lancé !', 'C\'est LE match de l\'année ici : {t} contre {o}, c\'est parti !'],
  trophyStart: ['C\'est l\'heure de la remise du trophée. Quelle soirée pour {t} !', 'Les joueurs de {t} montent sur le podium, le stade est debout.'],
  trophyLift: ['{n} soulève {c} ! {t} entre dans l\'histoire !', 'Le capitaine {n} brandit {c} vers le ciel ! Les confettis pleuvent sur {t} !', 'Et voilà ! {c} est à {t} ! Quelle image !'],
  varCheck: ['Attention, la VAR regarde l\'action de près…', 'On attend la vidéo : il y a peut-être un hors-jeu.', 'L\'arbitre a la main sur l\'oreillette, vérification en cours.'],
  varPen: ['La VAR vérifie l\'endroit exact de la faute.', 'Dedans ou dehors ? La vidéo va trancher.'],
  varNo: ['Et le but est refusé ! Hors-jeu de {n}, une histoire de centimètres.', 'Coup de théâtre : la VAR annule le but pour un hors-jeu de {n} !'],
  varOk: ['Le but est validé ! {n} était bien en jeu.', 'Ouf ! La VAR confirme, le but compte.'],
  varFix: ['La VAR corrige la décision de l\'arbitre !', 'Décision changée après vérification vidéo.'],
  varSame: ['La décision est confirmée par la vidéo.'],
  kickoff2: ['Reprise de la seconde période.', 'C\'est reparti pour quarante-cinq minutes !', 'Le ballon est remis en jeu pour la deuxième mi-temps.'],
  goal: ['BUT ! {n} ! {s}', 'Et c\'est au fond ! {n} trouve le chemin des filets ! {s}', 'BUUUT ! Quelle réalisation de {n} ! {s}', '{n} ne tremble pas, et c\'est le but ! {s}', 'Le stade explose ! {n} ! {s}'],
  goalHead: ['Coup de tête de {n}, et but ! {s}', 'Une tête imparable de {n} ! {s}', '{n} s\'élève plus haut que tout le monde, but ! {s}'],
  goalAst: ['Et quel service de {a} !', 'Superbe passe décisive de {a}.', '{a} avait tout vu.'],
  ownGoal: ['Oh non ! Contre son camp... {s}', 'Le ballon est dévié dans son propre but ! {s}'],
  pen: ['Penalty transformé ! {s}', 'Il ne laisse aucune chance au gardien ! {s}'],
  shot: ['{n} tente sa chance !', 'Frappe de {n} !', '{n} déclenche !', '{n} arme sa frappe...'],
  shotFar: ['{n} essaie de loin !', 'Tentative lointaine de {n}.', '{n} tente sa chance de loin !'],
  bigshot: ['Quelle frappe ! {k} kilomètres heure !', 'Une véritable mine de {n} !', 'Le ballon part comme une fusée !'],
  header: ['Tête de {n} !', '{n} reprend de la tête !', '{n} s\'élève !'],
  miss: ['C\'est à côté.', 'Ça passe juste à côté !', 'Pas cadré.', 'Au-dessus !', 'Il manque le cadre.'],
  save: ['Arrêt de {g}.', '{g} est sur la trajectoire.', 'Bien capté par {g}.', '{g} s\'interpose.'],
  bigsave: ['Quel arrêt de {g} !', 'Superbe parade de {g} !', '{g} sort le grand jeu !', 'Réflexe incroyable de {g} !'],
  post: ['Le poteau ! C\'était tout près !', 'Sur le montant ! Oh là là !', 'La barre ! Il n\'est pas passé loin !'],
  cross: ['Centre de {n}...', '{n} centre !', 'Le ballon est dans la surface !', '{n} envoie dans la boîte...'],
  cutback: ['Remise en retrait de {n} !', '{n} cherche un partenaire en retrait...'],
  danger: ['{n} entre dans la surface !', 'Attention, {n} s\'approche du but !', '{n} accélère, danger !', '{t} se fait pressant !'],
  counter: ['Contre-attaque de {t} !', '{t} part en contre, vite !', 'Récupération et contre rapide de {t} !'],
  tackle: ['Beau tacle de {n}.', '{n} récupère le ballon.', 'Bien joué par {n}, proprement.', '{n} gagne son duel.'],
  slide: ['Tacle glissé de {n}, impeccable !', '{n} se jette et récupère !'],
  skill: ['Joli geste de {n} !', '{n} fait parler sa technique !', 'Belle feinte de {n} !', 'Quel crochet de {n} !'],
  foul: ['Faute de {n}.', 'L\'arbitre siffle une faute de {n}.', '{n} est sanctionné d\'un coup franc.'],
  yellow: ['Carton jaune pour {n}.', '{n} est averti.', 'Jaune pour {n}, l\'arbitre ne laisse rien passer.'],
  second: ['Deuxième jaune pour {n}... il est expulsé !', '{n} prend un second avertissement, c\'est le rouge !'],
  red: ['Rouge direct pour {n} !', 'Carton rouge ! {n} doit quitter le terrain !'],
  offside: ['Hors-jeu, le drapeau se lève.', 'L\'assistant signale un hors-jeu.', 'Parti trop tôt, hors-jeu.'],
  corner: ['Corner pour {t}.', '{t} obtient un corner.', 'Ce sera un corner pour {t}.'],
  freekick: ['Coup franc intéressant pour {t}.', 'Coup franc bien placé pour {t}...'],
  penalty: ['Penalty ! L\'arbitre désigne le point de penalty !', 'Il y a penalty pour {t} !'],
  injury: ['{n} reste au sol, il semble touché.', 'Inquiétude pour {n}, qui se tient la jambe.'],
  sub: ['Changement pour {t}.', '{t} procède à un remplacement.'],
  replay: ['Revoyons l\'action.', 'Regardez bien ce ralenti.', 'Ralenti sur cette action.'],
  halftime: ['C\'est la mi-temps. {sf}', 'L\'arbitre renvoie les joueurs aux vestiaires. {sf}', 'Pause. {sf}'],
  fulltime: ['Coup de sifflet final ! {sf}', 'C\'est terminé ! {sf}', 'L\'arbitre siffle la fin du match. {sf}'],
  extratime: ['On part en prolongation !', 'Égalité, il faudra jouer les prolongations.'],
  shootout: ['Place à la séance de tirs au but !', 'Tout va se jouer aux tirs au but !'],
  carry: ['{n}.', '{n} avec le ballon.', 'Ballon pour {n}.', '{n} contrôle.', '{n}, qui lève la tête...', '{n} remonte le terrain.', 'C\'est {n} qui récupère.'],
  pass: ['{n} pour {m}.', '{n} trouve {m}.', 'Passe de {n} vers {m}.', '{n} décale {m}.'],
  through: ['Ballon en profondeur pour {m} !', 'Superbe ouverture de {n} !', '{n} lance {m} dans le dos de la défense !', 'Passe en profondeur de {n}...'],
  longball: ['Long ballon de {n}.', '{n} renverse le jeu.', 'Transversale de {n} vers {m}.', '{n} cherche {m} sur une longue passe.'],
  calm: ['{t} fait tourner le ballon.', '{t} a la possession pour le moment.', 'Le jeu se construit patiemment chez {t}.', 'Petit temps faible dans ce match.', '{t} cherche la faille.'],
  statPoss: ['{t} domine la possession, {p} pour cent.', '{t} a le ballon, {p} pour cent de possession.'],
  statShots: ['Déjà {sh} tirs pour {t}.', '{t} multiplie les tentatives, {sh} tirs.'],
  statScore: ['Rappel du score : {sf}', 'Au tableau d\'affichage : {sf}'],
  soGoal: ['Tir au but réussi !', 'Il marque son tir au but !', 'Transformé, le gardien est pris à contre-pied !']
};

// ---------- le commentateur ----------
export class Commentator {
  constructor(m, opts = {}) {
    this.m = m;
    this.on = opts.on !== false;
    this.sub = opts.subtitle || null; // élément pour le sous-titre
    this.last = {}; // dernière phrase par catégorie
    this.busyUntil = 0; this.curPri = 0; this.t = 0; this.quietT = 0;
    this.cool = {}; // délais par catégorie
    this.prevOwnerTi = -1; this.kickHalf = 0; this.mute = false; this.lk = null; this.prevOwner = null; this.carryT = 0; this.regainT = -9; this.dangerT = -99; this.lastShot = null;
  }
  setOn(v) { this.on = v; if (!v) this.stop(); }
  stop() {
    try { if (mine.size) { window.speechSynthesis?.cancel(); mine.clear(); } host.tts?.stop?.(); } catch (_) { }
    this.busyUntil = 0; this.curPri = 0;
    if (this.sub) this.sub.classList.remove('on');
  }
  // pri : 3 but, 2 grosse occasion, 1 action, 0 ambiance
  line(cat, vars = {}, pri = 1, cd = 0) {
    if (!this.on) return;
    if (cd && (this.cool[cat] || 0) > this.t) return;
    const arr = L[cat]; if (!arr) return;
    let i = Math.floor(Math.random() * arr.length);
    if (arr.length > 1 && i === this.last[cat]) i = (i + 1) % arr.length;
    this.last[cat] = i;
    let txt = arr[i].replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
    txt = txt.replace(/\s+/g, ' ').trim();
    if (cd) this.cool[cat] = this.t + cd;
    this.say(txt, pri);
  }
  say(txt, pri) {
    const now = this.t;
    const ss = window.speechSynthesis;
    // la voix du coach passe avant le commentaire
    const coachTalking = ss && ss.speaking && !mine.size;
    if (now < this.busyUntil || coachTalking) {
      if (pri <= this.curPri || pri < 2 || (coachTalking && pri < 3)) return;
      this.stop();
    }
    this.curPri = pri; this.quietT = 0;
    this.busyUntil = now + .6 + txt.length * .062;
    if (this.sub) {
      const el = this.sub; el.textContent = txt; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
      clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1800 + txt.length * 55);
    }
    if (this.mute) return;
    const excited = pri >= 3;
    if (ss && commVoice) {
      try {
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = 'fr-FR'; u.voice = commVoice;
        u.rate = excited ? 1.22 : 1.12; u.pitch = excited ? 1.18 : 1.04; u.volume = excited ? 1 : .9;
        mine.add(u);
        u.onend = u.onerror = () => { mine.delete(u); if (!mine.size) this.curPri = 0; };
        ss.speak(u);
      } catch (_) { }
    } else if (host.tts && !hostOff) {
      host.tts.speak(txt, { voice: 'glassy', language: 'fr', rate: excited ? 1.2 : 1.1 }).catch(e => { if (e?.code === 'not_granted') hostOff = true; });
    }
  }
  _vars(ti) {
    const m = this.m, t = m.teams[ti] || m.teams[0], o = m.teams[1 - (ti ?? 0)] || m.teams[1];
    return { t: t.name, o: o.name };
  }
  _score() {
    const [a, b] = this.m.teams;
    if (a.score === b.score) return a.score ? `${a.score} partout.` : 'Toujours zéro à zéro.';
    const [w, l] = a.score > b.score ? [a, b] : [b, a];
    return `${w.name} mène ${w.score} à ${l.score}.`;
  }
  _final() {
    const [a, b] = this.m.teams;
    if (a.score === b.score) return `${a.name} et ${b.name} se séparent sur un nul, ${a.score} partout.`;
    const [w, l] = a.score > b.score ? [a, b] : [b, a];
    return `${w.name} l'emporte ${w.score} à ${l.score} face à ${l.name}.`;
  }
  _gk(ti) { const g = this.m.teams[ti]?.pl.find(p => p.role === 'G' && !p.sent); return g ? g.name : 'le gardien'; }

  event(e) {
    if (!this.on) return;
    const m = this.m;
    switch (e.type) {
      case 'goal': {
        if (e.so) { this.line('soGoal', {}, 2); break; }
        const v = { n: e.name || 'le buteur', s: this._score() };
        if (e.og) this.line('ownGoal', v, 3);
        else if (e.pen) this.line('pen', v, 3);
        else if (this.lastShot && this.lastShot.header && m.time - this.lastShot.t < 3) this.line('goalHead', v, 3);
        else this.line('goal', v, 3);
        if (e.astName && !e.og) setTimeout(() => this.line('goalAst', { a: e.astName }, 1), 2600);
        this.lastShot = null;
        break;
      }
      case 'trophy': {
        if (e.st === 'start') this.line('trophyStart', { t: e.team || '' }, 3);
        else if (e.st === 'lift') this.line('trophyLift', { n: e.cap || 'le capitaine', c: e.name || 'le trophée', t: e.team || '' }, 3);
        break;
      }
      case 'var': {
        if (e.st === 'check') this.line(e.kind === 'off' ? 'varCheck' : 'varPen', {}, 3);
        else if (e.kind === 'off') this.line(e.res === 'no' ? 'varNo' : 'varOk', { n: e.name || 'l\'attaquant' }, 3);
        else this.line(e.changed ? 'varFix' : 'varSame', {}, 3);
        break;
      }
      case 'shot': {
        this.lastShot = { t: m.time, header: e.header, name: e.name, ti: e.ti, on: e.on, d: e.d };
        if (e.setPiece && e.d < 13) break; // penalty : on attend le résultat
        if (e.header) this.line('header', { n: e.name }, 2);
        else if (e.d > 24) this.line('shotFar', { n: e.name }, 1);
        else this.line('shot', { n: e.name }, 2);
        // résultat si c'est à côté
        if (!e.on) { const ls = this.lastShot; setTimeout(() => { if (this.lastShot === ls && this.m.phase !== 'goal') this.line('miss', {}, 1); }, 900); }
        break;
      }
      case 'bigshot': if (this.lastShot && !this.lastShot.header) this.line('bigshot', { n: this.lastShot.name, k: e.kmh }, 2, 20); break;
      case 'save': {
        const ti = this.lastShot ? 1 - this.lastShot.ti : 0;
        this.line(e.big ? 'bigsave' : 'save', { g: this._gk(ti) }, e.big ? 2 : 1);
        break;
      }
      case 'post': this.line('post', {}, 2); break;
      case 'cross': if (e.kind === 'cut') this.line('cutback', { n: e.name }, 1, 6); else this.line('cross', { n: e.name }, 1, 5); break;
      case 'tackle': if (e.name && Math.random() < .45) this.line(e.slide ? 'slide' : 'tackle', { n: e.name }, 0, 9); break;
      case 'skill': if (e.name) this.line('skill', { n: e.name }, 1, 14); break;
      case 'foul': if (e.off && Math.random() < .6) this.line('foul', { n: e.off }, 1, 6); break;
      case 'card': this.line(e.c === 'yellow' ? 'yellow' : e.c === 'second' ? 'second' : 'red', { n: e.name }, 2); break;
      case 'offside': this.line('offside', {}, 1, 4); break;
      case 'setpiece': {
        const v = this._vars(e.ti);
        if (e.kind === 'kickoff') { if (this.kickHalf !== m.half) { this.kickHalf = m.half; this.line(m.half > 1 ? 'kickoff2' : m.cfg?.derby ? 'kickoffD' : 'kickoff', this._vars(0), 2); } }
        else if (e.kind === 'corner') this.line('corner', v, 1, 4);
        else if (e.kind === 'penalty') this.line('penalty', v, 2);
        else if (e.kind === 'freekick') {
          const t = m.teams[e.ti], sp = m.sp; const gx = t ? t.dir * 52.5 : 0;
          if (sp && Math.hypot(gx - sp.x, sp.y) < 32) this.line('freekick', v, 1);
        }
        break;
      }
      case 'injury': this.line('injury', { n: e.name }, 1); break;
      case 'sub': this.line('sub', this._vars(e.ti), 0, 10); break;
      case 'replay': if (Math.random() < .5) setTimeout(() => this.line('replay', {}, 0), 1200); break;
      case 'halftime': this.line('halftime', { sf: this._score() }, 3); break;
      case 'fulltime': this.line('fulltime', { sf: this._final() }, 3); break;
      case 'extratime': this.line('extratime', {}, 2); break;
      case 'shootout': this.line('shootout', {}, 2); break;
    }
  }
  tick(dt) {
    this.t += dt;
    if (!this.on) return;
    const m = this.m, b = m.ball;
    if (m.phase !== 'play') return;
    this.quietT += dt;
    const own = b.owner;
    // passes : ouverture, long ballon, et de temps en temps le fil du jeu
    if (b.lk && b.lk !== this.lk) {
      const lk = this.lk = b.lk;
      if (lk.pl && lk.recv && lk.recv.ti === lk.pl.ti) {
        if (lk.type === 'through') this.line('through', { n: lk.pl.name, m: lk.recv.name }, 1, 6);
        else if (lk.type === 'lob') this.line('longball', { n: lk.pl.name, m: lk.recv.name }, 1, 9);
        else if (lk.type === 'pass' && this.quietT > 4 && Math.random() < .3) this.line('pass', { n: lk.pl.name, m: lk.recv.name }, 0, 5);
      }
    }
    if (own && own !== this.prevOwner) {
      this.prevOwner = own;
      if (this.quietT > 5.5 && Math.random() < .4) this.line('carry', { n: own.name }, 0, 4);
    }
    if (own) {
      const t = m.teams[own.ti];
      if (this.prevOwnerTi !== own.ti) { this.prevOwnerTi = own.ti; this.regainT = m.time; this.regainN = m.N(t, own.x); }
      const n = m.N(t, own.x);
      // contre-attaque : on récupère dans son camp et on file
      if (m.time - this.regainT < 3 && this.regainN < .45 && n > this.regainN + .2 && own.spd > 5.5) this.line('counter', this._vars(own.ti), 1, 25);
      // danger : le porteur arrive dans la surface
      if (n > .84 && Math.abs(own.y) < 18 && m.time - this.dangerT > 9) { this.dangerT = m.time; this.line('danger', { n: own.name, ...this._vars(own.ti) }, 1); }
      // ambiance quand rien ne se passe
      if (this.quietT > 22 && this.t > this.busyUntil + 2) {
        if (Math.random() < .35) {
          const st = m.teams[own.ti].st, tot = m.teams[0].st.poss + m.teams[1].st.poss;
          const p = tot ? Math.round(st.poss / tot * 100) : 50;
          const r = Math.random();
          if (p > 56 && m.time > 120 && r < .4) this.line('statPoss', { t: t.name, p }, 0);
          else if (st.sh >= 6 && r < .6) this.line('statShots', { t: t.name, sh: st.sh }, 0);
          else if (m.time > 600 && r < .75) this.line('statScore', { sf: this._score() }, 0);
          else this.line('calm', this._vars(own.ti), 0);
        } else this.quietT = 12;
      }
    }
  }
}
