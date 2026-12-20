// Tutoriel guidé : une étape par fonctionnalité, validée automatiquement quand le joueur la réussit.
import * as THREE from 'three';
import { DOCK, dockLocal, onDock } from './config.js';
import { input, G } from './input.js';

const kbd = (k) => `<kbd>${k}</kbd>`;
const RISE_SPOT = { x: DOCK.x + DOCK.ux * (DOCK.len + 13) + DOCK.uz * 4, z: DOCK.z + DOCK.uz * (DOCK.len + 13) - DOCK.ux * 4 };
const DOCK_END = new THREE.Vector3(DOCK.x + DOCK.ux * (DOCK.len - 1.5), DOCK.top + 0.9, DOCK.z + DOCK.uz * (DOCK.len - 1.5));

// d = texte clavier-souris, p = texte manette (sinon d), t = texte tactile (sinon d).
// G('rod') affiche le bouton de la commande pour l'appareil utilisé (F au clavier, Y à la manette…).
const STEPS = [
  {
    id: 'intro', info: true, title: 'Bienvenue au lac !',
    d: `Ce tutoriel t'apprend tout le jeu, une étape à la fois : se déplacer, lancer, ferrer, combattre un poisson, puis tout le reste. Chaque étape se valide toute seule quand tu la réussis.<br>Appuie sur ${G('next')} pour continuer. ${G('skip')} passe une étape.`,
    t: 'Ce tutoriel t\'apprend tout le jeu, une étape à la fois. Chaque étape se valide toute seule quand tu la réussis.<br><b>Réduire</b> range ce panneau, <b>Passer</b> saute une étape.'
  },
  {
    id: 'look', title: 'Regarder autour de toi',
    d: 'Bouge la souris pour tourner la tête. Fais un tour d\'horizon !',
    p: `Pousse le stick droit ${G('look')} pour tourner la tête. Fais un tour d'horizon !`,
    t: 'Fais glisser ton doigt sur la moitié droite de l\'écran pour tourner la tête.',
    enter: (T) => { T.s.l0 = T.player.lookAmount; },
    check: (T) => T.player.lookAmount - T.s.l0 > (T.isTouch ? 1.5 : 2.2)
  },
  {
    id: 'walk', title: 'Marcher',
    d: `Marche avec ${G('move')} (ou les flèches) : avancer, reculer, aller sur les côtés.`,
    p: `Pousse le stick gauche ${G('move')} pour marcher.`,
    t: 'Pose ton pouce dans le cercle en bas à gauche, puis fais-le glisser vers où tu veux aller.',
    enter: (T) => { T.s.m0 = T.player.moved; },
    check: (T) => T.player.moved - T.s.m0 > 8
  },
  {
    id: 'run', title: 'Courir',
    d: `Maintiens ${G('run')} en avançant pour courir.`,
    p: `Pousse le stick gauche à fond et clique dessus ${G('run')} pour courir.`,
    t: 'Pousse ton pouce jusqu\'au bord du cercle, ou active le bouton <b>Courir</b>.',
    enter: (T) => { T.s.r0 = T.player.ranTime; },
    check: (T) => T.player.ranTime - T.s.r0 > 1.5
  },
  {
    id: 'jump', title: 'Sauter',
    d: `Appuie sur ${G('jump')} pour sauter. Pratique pour grimper sur les rochers.`,
    t: 'Touche le bouton <b>Sauter</b>.',
    on: { jump: () => true }
  },
  {
    id: 'dock', title: 'Va au bout du ponton',
    d: `Le ponton en bois avance dans le lac : au bout, l\'eau est plus profonde et les poissons plus nombreux. Suis le repère orange, ou appuie sur ${G('go')} pour y aller directement.`,
    t: 'Au bout du ponton, l\'eau est plus profonde. Suis le repère orange, ou touche <b>M\'y emmener</b>.',
    go: true,
    marker: () => ({ pos: DOCK_END, label: 'Bout du ponton' }),
    check: (T) => onDock(T.player.pos.x, T.player.pos.z) && dockLocal(T.player.pos.x, T.player.pos.z).a > DOCK.len - 4
  },
  {
    id: 'rod', title: 'Sortir la canne',
    d: `Appuie sur ${G('rod')} pour sortir ta canne. Le bouchon rouge pend au bout du fil.`,
    t: 'Touche le bouton <b>Canne</b>.',
    enter: (T) => { if (T.fishing.state !== 'off') T.done(); },
    on: { rod: (v) => v }
  },
  {
    id: 'cast', title: 'Lancer',
    d: `Tourne-toi vers le large. Maintiens ${G('action')} (ou ${kbd('E')}) pour <b>lancer</b> : la jauge monte et descend. Relâche quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,
    p: `Tourne-toi vers le large. Maintiens ${G('action')} pour <b>lancer</b> : la jauge monte et descend. Relâche quand elle est en haut pour lancer loin. Regarder un peu vers le haut fait aussi porter le lancer.`,
    t: 'Tourne-toi vers le large. Maintiens le gros bouton <b>Lancer</b> : la jauge monte et descend. Relâche quand elle est en haut.',
    enter: (T) => {
      const g = T.fishing.gear;
      if (T.fishing.rig.mode !== 'flotteur' || T.fishing.baitId !== 'ver' || (g.balance && g.balance.state === 'coule') || g.overload) T.fishing.useStarterRig();
      T.fishing.tuto = { forcedBite: { sp: 'perche', kg: 0.42, nibbles: 2, window: 2.8, delay: 3.2 }, fightOpts: { forgiving: true, minStam: 0.4, noLand: true } };
      if (T.fishing.state === 'waiting') T.done();
    },
    on: { cast: (c, T) => { if (!c.ok) T.extra('Ton bouchon doit tomber dans l\'eau assez profonde : vise plus loin.'); return c.ok; } }
  },
  {
    id: 'wait', title: 'Attendre la touche',
    d: 'Regarde ton bouchon. Quand il tremble un peu, c\'est un poisson qui goûte l\'appât : <b>ne fais rien encore</b> !',
    on: { nibble: () => true, early: (d, T) => { T.extra('Trop tôt ! Attends que le bouchon s\'enfonce complètement.'); } },
    retreat: 'cast'
  },
  {
    id: 'strike', title: 'Ferrer',
    d: `Quand le bouchon <b>s'enfonce sous l'eau</b>, appuie tout de suite sur ${G('action')} pour <b>ferrer</b> : ça plante l'hameçon.`,
    t: 'Quand le bouchon <b>s\'enfonce sous l\'eau</b>, touche tout de suite <b>Ferrer</b> : ça plante l\'hameçon.',
    on: {
      hook: () => true,
      early: (d, T) => T.extra('Trop tôt : le bouchon n\'avait pas coulé. Le poisson revient, attends le bon moment.'),
      late: (d, T) => T.extra('Un peu trop tard ! Pas grave, il va revenir. Sois prêt.')
    },
    retreat: 'cast'
  },
  {
    id: 'reel', title: 'Mouliner',
    d: `Le poisson est accroché ! Maintiens ${G('action')} pour <b>mouliner</b> et le rapprocher.`,
    t: 'Le poisson est accroché ! Maintiens <b>Mouliner</b>.',
    highlight: '#fightbox',
    check: (T) => T.fishing.stats.reelGain > 4
  },
  {
    id: 'tension', title: 'Surveiller la tension',
    d: `Le poisson démarre ! Si la jauge de tension passe <b>dans le rouge</b>, relâche ${G('action')}, sinon la ligne casse. Le frein du moulinet lui laisse prendre du fil. Reprends quand la jauge redescend.`,
    t: 'Le poisson démarre ! Si la jauge passe <b>dans le rouge</b>, relâche <b>Mouliner</b>, sinon la ligne casse. Reprends quand elle redescend.',
    highlight: '#fightbox',
    enter: (T) => { T.fishing.stats.high = false; T.fishing.stats.relaxed = false; T.s.rush = 0; T.s.t = 0; },
    tick: (T, dt) => {
      const f = T.fishing.fight;
      if (!f) return;
      T.s.t += dt;
      T.s.rush -= dt;
      if (!T.fishing.stats.high && T.s.rush <= 0) { f.forceRush(); T.s.rush = 3.5; }
    },
    check: (T) => (T.fishing.stats.high && T.fishing.stats.relaxed) || T.s.t > 11
  },
  {
    id: 'counter', title: 'Contrer le poisson',
    d: `La flèche orange montre de quel côté le poisson tire. Penche ta canne <b>du côté opposé</b> avec ${G('lean')} (ou la souris). Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,
    p: `La flèche orange montre de quel côté le poisson tire. Penche ta canne <b>du côté opposé</b> avec le stick gauche ${G('lean')}. Le cadre devient vert quand c'est bon : le poisson se fatigue plus vite.`,
    t: 'La flèche orange montre de quel côté le poisson tire. Pose ton pouce à gauche de l\'écran (le joystick) et pousse-le <b>du côté opposé</b> pour pencher la canne. Le cadre devient vert quand c\'est bon.',
    highlight: '#fightbox',
    enter: (T) => { T.fishing.stats.counterT = 0; T.s.side = 0; },
    tick: (T, dt) => {
      const f = T.fishing.fight;
      if (!f) return;
      T.s.side -= dt;
      if (T.s.side <= 0) { f.sideTarget = f.sideTarget > 0 ? -1 : 1; f.sideT = 99; T.s.side = 4; }
    },
    check: (T) => T.fishing.stats.counterT > 2,
    exit: (T) => { const f = T.fishing.fight; if (f) { f.opts.minStam = 0; f.opts.noLand = false; f.sideT = 2; } }
  },
  {
    id: 'land', title: 'Sortir le poisson',
    d: 'Continue : mouline quand la tension est verte, relâche dans le rouge, contre ses départs. Quand il est fatigué, ramène-le jusqu\'au ponton !',
    t: 'Continue : mouline quand la tension est verte, relâche dans le rouge, contre ses départs. Ramène-le jusqu\'à toi !',
    highlight: '#fightbox',
    enter: (T) => { const f = T.fishing.fight; if (f) { f.opts.minStam = 0; f.opts.noLand = false; } },
    on: { landed: () => true }
  },
  {
    id: 'decide', title: 'Garder ou relâcher',
    d: `Bravo, ta première prise ! Regarde sa fiche : espèce, poids, taille. Appuie sur ${G('keep')} pour la garder ou ${G('release')} pour la relâcher. Relâcher rapporte plus d'expérience.`,
    t: 'Bravo, ta première prise ! Touche <b>Garder</b> ou <b>Relâcher</b>. Relâcher rapporte plus d\'expérience.',
    on: { decided: () => true },
    exit: (T) => { T.fishing.tuto = null; }
  },
  {
    id: 'journal', title: 'Ton carnet de pêche',
    d: `Appuie sur ${G('journal')} pour ouvrir ton carnet : espèces trouvées, records, niveau et défis. Appuie à nouveau sur ${G('journal')} pour le fermer.`,
    p: `Appuie sur ${G('journal')} pour ouvrir ton carnet : espèces trouvées, records, niveau et défis. Referme-le avec ${G('close')}.`,
    t: 'Touche le <b>carnet</b> (l\'icône livre, en haut), regarde tes prises, puis ferme-le.',
    highlight: '#journalBtn',
    enter: (T) => { T.s.opened = false; },
    on: { journal: (open, T) => { if (open) T.s.opened = true; return !open && T.s.opened; } }
  },
  {
    id: 'bait', title: 'L\'atelier de montage',
    d: `Ici, tu montes ta canne toi-même : moulinet, fil, flotteur, plombs, hameçon, appât, frein… Appuie sur ${G('bag')} pour ouvrir l'<b>atelier de montage</b>, puis sur <b>Guide de montage</b> : il t'apprend à monter ta canne pièce par pièce. Si ta ligne est à l'eau, ramène-la d'abord avec ${G('reel')}.`,
    t: 'Ici, tu montes ta canne toi-même. Touche l\'<b>hameçon</b> en haut pour ouvrir l\'atelier de montage, puis sur <b>Guide</b> : il t\'apprend à monter ta canne pièce par pièce. Ramène d\'abord ta ligne si elle est à l\'eau.',
    highlight: '#bagBtn',
    // la cuillère est offerte dès maintenant : son montage tout prêt sera déjà dans l'atelier
    enter: (T) => { if (!T.progress.d.gift) { T.progress.d.gift = true; T.progress.save(); } },
    on: { guide: () => true, bag: (open, T) => open && T.progress.d.guideDone }
  },
  {
    id: 'lure', title: 'Pêcher au leurre',
    d: `Cadeau : une <b>cuillère tournante</b> ! Ouvre l'atelier (${G('bag')}), puis <b>Montages tout prêts</b> et <b>Cuillère</b> (ou la touche ${kbd('3')}). Lance-la, puis <b>maintiens ${G('action')} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si ça tape, relâche et appuie à nouveau pour ferrer.`,
    p: `Cadeau : une <b>cuillère tournante</b> ! Ouvre l'atelier (${G('bag')}), puis <b>Montages tout prêts</b> et <b>Cuillère</b>. Lance-la, puis <b>maintiens ${G('action')} pour mouliner doucement</b> : un leurre doit bouger pour attirer les carnassiers. Si ça tape, relâche et appuie à nouveau pour ferrer.`,
    t: 'Cadeau : une <b>cuillère tournante</b> ! Dans l\'atelier (l\'hameçon en haut), touche <b>Tout prêts</b> puis <b>Cuillère</b>. Lance-la, puis <b>maintiens Mouliner pour la ramener doucement</b>. Si ça tape, relâche et touche <b>Ferrer</b>.',
    enter: (T) => {
      if (!T.progress.d.gift) { T.progress.d.gift = true; T.progress.save(); }
      T.toast('Cadeau : une cuillère tournante !');
      T.s.l0 = T.fishing.stats.lureT;
    },
    check: (T) => T.fishing.baitId === 'cuillere' && T.fishing.stats.lureT - T.s.l0 > 4,
    progress: (T) => Math.min(1, (T.fishing.stats.lureT - T.s.l0) / 4)
  },
  {
    id: 'hour', title: 'L\'heure de la pêche',
    d: `Les poissons mordent mieux à l'aube et au crépuscule, et la truite dorée ne sort qu'à l'heure dorée. Change l'heure avec ${G('hour')} ou avec le curseur <b>Heure</b> en haut.`,
    p: `Les poissons mordent mieux à l'aube et au crépuscule, et certains ne sortent que la nuit. Change l'heure avec la croix ${G('hour')}.`,
    t: 'Les poissons mordent mieux à l\'aube et au crépuscule. Touche l\'<b>heure</b> en haut, puis fais glisser le curseur.',
    highlight: '.time',
    enter: (T) => { T.s.h0 = T.getHour(); },
    check: (T) => Math.abs(T.getHour() - T.s.h0) >= 0.5
  },
  {
    id: 'rise', title: 'Les gobages',
    d: `Tu vois des ronds dans l'eau ? Un poisson mange en surface : c'est un <b>gobage</b>. Lance près de ces ronds (suis le repère) pour avoir plus de touches. ${G('reel')} ramène ta ligne si elle est à l'eau.`,
    t: 'Tu vois des ronds dans l\'eau ? Un poisson mange en surface : c\'est un <b>gobage</b>. Lance près de ces ronds (suis le repère). <b>Ramener</b> récupère ta ligne.',
    marker: () => ({ pos: new THREE.Vector3(RISE_SPOT.x, 0.4, RISE_SPOT.z), label: 'Gobages' }),
    enter: (T) => { T.fishing.tuto = { riseAt: RISE_SPOT }; T.fishing.riseClock = 0.5; },
    on: {
      cast: (c, T) => {
        if (!c.ok) return false;
        const d = Math.hypot(c.pos.x - RISE_SPOT.x, c.pos.z - RISE_SPOT.z);
        if (d > 9) T.extra(`Presque ! Tu es tombé à ${Math.round(d)} m des ronds. Vise le repère.`);
        return d <= 9;
      }
    },
    exit: (T) => { T.fishing.tuto = null; }
  },
  {
    id: 'photo', title: 'Mode photo',
    d: `Appuie sur ${G('photo')} pour cacher l'interface et profiter du paysage. Appuie encore sur ${G('photo')} pour la retrouver.`,
    t: 'Touche l\'<b>appareil photo</b> en haut pour cacher l\'interface, puis le bouton <b>×</b> pour la retrouver.',
    enter: (T) => { T.s.on = false; },
    on: { photo: (on, T) => { if (on) T.s.on = true; return !on && T.s.on; } }
  },
  {
    id: 'end', info: true, title: 'Tu es prêt !',
    d: `Bravo, tu connais tout le jeu. Tes objectifs : les 12 espèces du lac, tes records, les défis du carnet… et les deux légendes : la <b>truite dorée</b>, à l'heure dorée au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe géante qui sort la nuit. À partir du niveau 3, essaie la pêche au fond !<br>Ton <b>chalet</b> est près du départ : vêtements chauds et matériel dans le coffre, établi pour tes cannes, lit pour passer au matin (${G('use')} pour ouvrir).<br>${G('menu')} menu · ${G('sound')} son · ${G('journal')} carnet · ${G('bag')} atelier de montage. Bonne pêche !`,
    p: `Bravo, tu connais tout le jeu. Tes objectifs : les 12 espèces du lac, tes records, les défis du carnet… et les deux légendes : la <b>truite dorée</b>, à l'heure dorée au-dessus des eaux profondes, et <b>la Reine du lac</b>, une carpe géante qui sort la nuit. À partir du niveau 3, essaie la pêche au fond !<br>Ton <b>chalet</b> est près du départ : vêtements chauds et matériel dans le coffre, établi pour tes cannes, lit pour passer au matin (${G('use')} pour ouvrir).<br>${G('menu')} menu · ${G('journal')} carnet · ${G('bag')} atelier de montage. Bonne pêche !`,
    t: 'Bravo, tu connais tout le jeu. Objectifs : les 12 espèces du lac, tes records, les défis du carnet… et les deux légendes : la <b>truite dorée</b> à l\'heure dorée, et <b>la Reine du lac</b>, une carpe géante qui sort la nuit. Ton <b>chalet</b> est près du départ : coffre à vêtements, établi, lit. Bonne pêche !',
    button: 'Terminer'
  }
];

export const TUTO_COUNT = STEPS.length;
const FIGHT = ['reel', 'tension', 'counter', 'land'];

export class Tutorial {
  constructor({ fishing, player, progress, camera, isTouch, audio, getHour, toast, travel }) {
    Object.assign(this, { fishing, player, progress, camera, isTouch, audio, getHour, toast, travel });
    const $ = (id) => document.getElementById(id);
    this.el = {
      box: $('tuto'), num: $('tutoNum'), title: $('tutoTitle'), text: $('tutoText'), extra: $('tutoExtra'),
      bar: $('tutoBar'), next: $('tutoNext'), skip: $('tutoSkip'), quit: $('tutoQuit'), marker: $('marker'),
      mlabel: $('mLabel'), mdist: $('mDist'), pill: $('tutoPill'), pnum: $('tutoPillNum'), ptitle: $('tutoPillTitle'),
      min: $('tutoMin'), go: $('tutoGo')
    };
    this.mini = false;       // panneau réduit en pastille (par le joueur ou automatiquement)
    this.autoMinT = 0;
    this.i = -1;
    this.s = {};
    this.active = false;
    this.doneT = 0;
    this.hl = null;
    this.el.next.addEventListener('click', () => this.info());
    this.el.skip.addEventListener('click', () => this.skip());
    this.el.quit.addEventListener('click', () => this.quit());
    this.el.min.addEventListener('click', () => { this.mini = true; this.autoMinT = 0; });
    this.el.pill.addEventListener('click', () => { this.mini = false; this.autoMinT = 0; });
    this.el.go.addEventListener('click', () => { if (this.travel) this.travel(); });
    this.el.row = this.el.box.querySelector('.trow');
    this.el.go.innerHTML = `M'y emmener ${G('go')}`;
    this.el.skip.innerHTML = `Passer l'étape ${G('skip')}`;
    // tactile : en-tête sur une ligne, « Passer » remonte dans l'en-tête pour raccourcir le panneau
    if (isTouch) {
      this.el.box.querySelector('.thead').prepend(this.el.skip);
      this.el.skip.innerHTML = `Passer ${G('skip')}`;
      this.el.quit.textContent = 'Quitter';
    }
    this._p = new THREE.Vector3();
  }

  start(i = 0) {
    this.active = true;
    this.progress.d.tutoDone = false;
    // une étape du combat ne peut pas reprendre après un rechargement : on revient à "sortir la canne"
    if (i >= 7 && i <= 14) i = 6;
    this.go(i);
  }

  go(i) {
    const prev = STEPS[this.i];
    if (prev && prev.exit && this.i !== i) prev.exit(this);
    this.i = i;
    if (i >= STEPS.length) { this.finish(); return; }
    this.progress.d.tuto = i;
    this.progress.save();
    this.s = {};
    this.doneT = 0;
    const st = STEPS[i];
    const e = this.el;
    e.box.hidden = false;
    e.box.classList.remove('ok');
    e.num.textContent = this.isTouch ? `Étape ${i + 1}/${STEPS.length}` : `Tutoriel · étape ${i + 1} / ${STEPS.length}`;
    e.title.textContent = st.title;
    e.text.innerHTML = this.textFor(st);
    e.extra.textContent = '';
    e.bar.style.transform = `scaleX(${(i / (STEPS.length - 1)).toFixed(3)})`;
    e.next.hidden = !st.info;
    e.next.innerHTML = `${st.button || 'Continuer'} ${G('next')}`;
    input.refresh(e.box);
    e.skip.hidden = !!st.info;
    e.go.hidden = !st.go;
    e.row.hidden = this.isTouch && e.next.hidden && e.go.hidden;
    e.pnum.textContent = `${i + 1}/${STEPS.length}`;
    e.ptitle.textContent = st.title;
    document.body.classList.add('tuto-on');
    // sur un écran bas (téléphone à l'horizontale), le panneau se range tout seul après lecture
    this.mini = false;
    const len = e.text.textContent.length;
    this.autoMinT = this.isTouch && !st.info && this.shortScreen() ? Math.min(12, Math.max(7, 4 + len / 20)) : 0;
    this.setHighlight(st.highlight || null);
    if (st.enter) st.enter(this);
  }

  shortScreen() { return innerHeight < 560 && innerWidth > innerHeight; }

  // texte de l'étape pour l'appareil utilisé (clavier, manette ou écran tactile)
  textFor(st) {
    const dev = input.device;
    if (dev === 'touch' && st.t) return st.t;
    if (dev === 'pad' && st.p) return st.p;
    return st.d;
  }
  // on a changé d'appareil : nouveau texte et nouveaux boutons
  refresh() {
    if (!this.active || !STEPS[this.i]) return;
    if (this.doneT <= 0) this.el.text.innerHTML = this.textFor(STEPS[this.i]);
    input.refresh(this.el.box);
  }
  isInfo() { return !!(STEPS[this.i] && STEPS[this.i].info); }
  canGo() { return !!(STEPS[this.i] && STEPS[this.i].go && this.travel && this.doneT <= 0); }

  setHighlight(sel) {
    if (this.hl) this.hl.forEach((el) => el.classList.remove('tuto-hl'));
    this.hl = sel ? [...document.querySelectorAll(sel)] : null;
    if (this.hl) this.hl.forEach((el) => el.classList.add('tuto-hl'));
  }

  extra(text) { this.el.extra.textContent = text; }

  // étape réussie : petite animation puis étape suivante
  done() {
    if (this.doneT > 0 || !this.active) return;
    this.doneT = 0.9;
    this.el.box.classList.add('ok');
    this.el.extra.textContent = 'Réussi !';
    this.el.ptitle.textContent = 'Réussi !';
    this.audio.chime('step');
  }

  info() { if (this.active && STEPS[this.i] && STEPS[this.i].info) this.go(this.i + 1); }
  skip() { if (this.active && !STEPS[this.i].info) this.go(this.i + 1); }

  quit() {
    if (STEPS[this.i] && STEPS[this.i].exit) STEPS[this.i].exit(this);
    this.fishing.tuto = null;
    if (!this.progress.d.gift) this.progress.d.gift = true;
    this.finish();
  }

  finish() {
    this.active = false;
    this.progress.d.tutoDone = true;
    this.progress.d.tuto = 0;
    this.progress.save();
    this.el.box.hidden = true;
    this.el.box.classList.remove('mini');
    document.body.classList.remove('tuto-on');
    this.el.marker.hidden = true;
    this.setHighlight(null);
    this.fishing.tuto = null;
  }

  event(name, data) {
    if (!this.active || this.doneT > 0) return;
    const st = STEPS[this.i];
    if (!st) return;
    // ligne ramenée pendant l'attente : on revient au lancer
    if (st.retreat && (name === 'retrieved' || name === 'state' && data === 'ready')) {
      this.go(STEPS.findIndex((x) => x.id === st.retreat));
      return;
    }
    // pendant les étapes du combat : poisson sorti plus tôt que prévu, ou poisson perdu
    if (FIGHT.includes(st.id)) {
      if (name === 'landed' && st.id !== 'land') { this.go(STEPS.findIndex((x) => x.id === 'decide')); return; }
      if (name === 'lost' || (name === 'state' && (data === 'ready' || data === 'off'))) {
        this.go(STEPS.findIndex((x) => x.id === 'cast'));
        this.extra('Le poisson s\'est échappé. Relance, il va revenir !');
        return;
      }
    }
    if (st.on && st.on[name]) {
      if (st.on[name](data, this)) this.done();
    }
  }

  key(code, isP) {
    if (!this.active) return false;
    if (code === 'Enter' || code === 'NumpadEnter') {
      if (this.isInfo()) { this.info(); return true; }
      if (this.canGo()) { this.travel(); return true; }
    }
    if (isP) { this.skip(); return true; }
    return false;
  }

  update(dt) {
    if (!this.active) return;
    const st = STEPS[this.i];
    if (this.autoMinT > 0) { this.autoMinT -= dt; if (this.autoMinT <= 0) this.mini = true; }
    // pendant la prise, le panneau se range pour laisser voir le poisson et sa fiche
    const caught = this.fishing.state === 'landing' || this.fishing.state === 'caught';
    this.el.box.classList.toggle('mini', this.mini || caught);
    if (this.doneT > 0) {
      this.doneT -= dt;
      if (this.doneT <= 0) this.go(this.i + 1);
    } else if (st) {
      if (st.tick) st.tick(this, dt);
      if (st.check && st.check(this)) this.done();
    }
    // repère à l'écran
    const mk = st && st.marker && this.doneT <= 0 ? st.marker(this) : null;
    const m = this.el.marker;
    if (!mk) { m.hidden = true; return; }
    m.hidden = false;
    const p = this._p.copy(mk.pos).project(this.camera);
    const behind = p.z > 1;
    let x = p.x, y = p.y;
    if (behind) { x = -x; y = -y; }
    const off = behind || Math.abs(x) > 0.9 || Math.abs(y) > 0.72;
    if (off) {
      const k = Math.max(Math.abs(x) / 0.86, Math.abs(y) / 0.68);
      x /= k; y /= k;
    }
    const W = innerWidth, H = innerHeight;
    let px = (x * 0.5 + 0.5) * W, py = (-y * 0.5 + 0.5) * H;
    // hors écran, le repère ne doit pas se poser sur le panneau du tuto
    if (off && !this.el.box.hidden) {
      const r = this.el.box.getBoundingClientRect();
      if (px > r.left - 70 && px < r.right + 70 && py > r.top - 10 && py < r.bottom + 70) {
        if (r.bottom + 80 < H - 20) py = r.bottom + 80; else px = r.right + 80;
      }
    }
    px = THREE.MathUtils.clamp(px, 64, W - 64);
    py = THREE.MathUtils.clamp(py, 70, H - 12);
    m.style.transform = `translate(${px.toFixed(0)}px, ${py.toFixed(0)}px)`;
    m.classList.toggle('off', off);
    const d = Math.hypot(mk.pos.x - this.player.pos.x, mk.pos.z - this.player.pos.z);
    this.el.mlabel.textContent = off ? (x < 0 ? '◀ ' : '') + mk.label + (x < 0 ? '' : ' ▶') : mk.label;
    this.el.mdist.textContent = Math.round(d) + ' m';
  }
}
