// Onze : point d'entrée. Menu principal, réglages, match rapide, création et chargement des carrières.
import { LEAGUES, NAT, POS, POS_NAME, bestEleven, buildWorld, ovr, R } from './data.js';
import { DIFFS } from './engine.js';
import * as K from './career.js';
import { S, $, esc, modal, closeModal, toast, badge, stars, seg, saveSettings, quickWorld, setActs, confirmBox, isTouch, autoQuality, UI_SIZES, applyUiScale, canFullscreen, isFullscreen, toggleFullscreen, isIOS, isStandalone, chaseLevel } from './ui-kit.js';
import { startAttract, stopAttract, startMatch, getRenderer, disposeRenderer, helpModal, audio, input, playIntro } from './match-ui.js';
import { USER_COLORS } from './input.js';
import { canListen as canListenNow } from './voice.js';
import { openCareer, proForm } from './career-ui.js';
import { openEditor } from './editor-ui.js';
import { applyWorld } from './edits.js';

const scr = $('#screen');
function show(html, acts, cls = 'solid') {
  scr.hidden = false; scr.className = cls; scr.innerHTML = html; scr.scrollTop = 0;
  setActs('screen', acts);
}
function topBar(title, back = 'home') { return `<div class="top"><button class="back" data-act="${back}" aria-label="Retour">←</button><h1>${esc(title)}</h1></div>`; }

// ---------- équipes pour un match rapide ----------
export function teamFor(world, cid, away = false) {
  const cl = world.clubs[cid];
  const ps = cl.players.map(id => world.players[id]).filter(Boolean);
  const ids = bestEleven(ps, cl.tac.formation);
  const xi = ids.map(id => world.players[id]);
  const bench = ps.filter(p => !ids.includes(p.id)).sort((a, b) => ovr(b) - ovr(a)).slice(0, 9);
  return { name: cl.name, short: cl.short, kit: K.kitFor(cl, away), tactics: { ...cl.tac }, players: xi, bench };
}
export function pairFor(world, hid, aid) {
  const h = teamFor(world, hid), a = teamFor(world, aid);
  const [kh, ka] = K.kitsFor(world.clubs[hid], world.clubs[aid]);
  h.kit = kh; a.kit = ka;
  return [h, a];
}

// ---------- menu principal ----------
let attractOn = false;
async function runAttract() {
  if (attractOn) return;
  const w = quickWorld();
  const big = Object.values(w.clubs).filter(c => c.div === 1 && c.rep >= 4);
  const a = big[Math.floor(Math.random() * big.length)];
  let b = big[Math.floor(Math.random() * big.length)]; if (b === a) b = big[(big.indexOf(a) + 1) % big.length];
  const [h, aw] = pairFor(w, a.id, b.id);
  attractOn = true;
  try { await startAttract(h, aw); } catch (e) { console.warn(e); }
}
export function home() {
  closeModal();
  const saves = K.listSaves().filter(s => !s.empty).sort((a, b) => b.at - a.at);
  const last = saves[0];
  const fs = canFullscreen() && !isStandalone() ? `<button class="fsbtn" data-act="fs" aria-label="Plein écran">${isFullscreen() ? '⤡ Quitter le plein écran' : '⤢ Plein écran'}</button>` : '';
  show(`<div class="title">${fs}
    <div><div class="logo">ONZE<i>.</i></div><div class="tag">LE FOOTBALL, À TA FAÇON</div></div>
    <nav class="menu" aria-label="Menu principal">
      ${last ? `<button class="mi big" data-act="cont"><b>Continuer</b><span>${esc(last.name)} · ${esc(last.club || '')} · saison ${last.season}-${String(last.season + 1).slice(2)}</span></button>` : ''}
      <button class="mi ${last ? '' : 'big'}" data-act="quick"><b>Match rapide</b><span>Choisis deux clubs et joue.</span></button>
      <button class="mi" data-act="newPlayer"><b>Carrière joueur</b><span>Crée ton joueur, de 17 ans à la légende.</span></button>
      <button class="mi" data-act="newManager"><b>Carrière manager</b><span>Effectif, tactique, mercato, formation.</span></button>
      <div class="menu2">
        <button class="mi s" data-act="saves"><b>Sauvegardes</b><span>${saves.length} carrière${saves.length > 1 ? 's' : ''} en cours</span></button>
        <button class="mi s" data-act="editor"><b>Éditeur</b><span>Noms, couleurs, blasons.</span></button>
        <button class="mi s" data-act="settings"><b>Réglages</b><span>Graphismes, son, difficulté.</span></button>
        <button class="mi s" data-act="help"><b>Commandes</b><span>Tactile, clavier, manette.</span></button>
      </div>
    </nav></div>`, {
    cont: () => loadSlot(last.slot),
    quick: quickSetup,
    newPlayer: () => pickSlot('player'),
    newManager: () => pickSlot('manager'),
    saves: savesScreen,
    editor: () => openEditor(home),
    settings: settingsScreen,
    help: () => helpModal(),
    fs: async () => { await toggleFullscreen(); setTimeout(home, 300); }
  }, 'over');
  runAttract();
}

// ---------- réglages ----------
function settingsScreen() {
  const q = S.quality === 'auto' ? 'auto' : S.quality;
  show(`<div class="page">${topBar('Réglages')}
   <div class="grid">
    <div class="card"><h3>Graphismes</h3>
      <div class="col">
       <div><div class="mut sm">Moteur graphique</div>${seg('gfx', [['3d', '3D stade complet'], ['2d', '2D vue du dessus']], S.gfx)}</div>
       <div><div class="mut sm">Qualité 3D</div>${seg('quality', [['auto', 'Auto (' + ({ bas: 'basse', moyen: 'moyenne', eleve: 'haute' }[autoQuality()]) + ')'], ['bas', 'Basse'], ['moyen', 'Moyenne'], ['eleve', 'Haute']], q)}
         <p class="xs mut">Basse : idéale pour les vieux téléphones. Haute : ombres fines, public dense, anticrénelage.</p></div>
       <div><div class="mut sm">Ambiance</div>${seg('amb', [['nuit', 'Nuit, projecteurs'], ['soir', 'Coucher de soleil'], ['jour', 'Plein jour']], S.amb)}</div>
       <div><div class="mut sm">Météo des matchs</div>${seg('meteo', [['auto', 'Variable'], ['clair', 'Toujours sec'], ['pluie', 'Pluie'], ['neige', 'Neige']], S.meteo || 'auto')}
         <p class="xs mut">Variable : parfois de la pluie, plus rarement de la neige.</p></div>
       <div><div class="mut sm">Caméra</div>${seg('cam', [['auto', 'Auto'], ['tv', 'Télé'], ['proche', 'Proche'], ['large', 'Large'], ['derriere', 'Derrière'], ['pro', 'Joueur']], S.cam)}</div>
      </div></div>
    <div class="card"><h3>Match</h3>
      <div class="col">
       <div><div class="mut sm">Difficulté</div>${seg('diff', DIFFS.map((d, i) => [i, d.n]), S.diff)}
         <p class="xs mut">Découverte, Débutant, Amateur : l'adversaire est lent et maladroit, et ton équipe reçoit un coup de pouce (tacles, précision, fautes). Pro : un vrai match. Classe mondiale et Légende : l'IA presse, coupe les passes, fait des une-deux et punit chaque erreur.</p></div>
       <div><div class="mut sm">Durée d'une mi-temps</div>${seg('half', HALVES, S.half)}</div>
       <div><div class="mut sm">Aide aux passes</div>${seg('assist', [[0, 'Manuelle'], [.5, 'Semi'], [1, 'Assistée']], S.assist)}</div>
       <div><div class="mut sm">Changement de joueur auto</div>${seg('autoSwitch', [['1', 'Oui'], ['0', 'Non']], S.autoSwitch ? '1' : '0')}</div>
       <div><div class="mut sm">Aide pour aller au ballon</div>${seg('chase', [['0', 'Aucune'], ['1', 'Normale'], ['2', 'Forte']], String(chaseLevel(S.chase)))}
         <p class="xs mut">Forte (conseillée) : joystick lâché, ton joueur part seul sur le ballon libre ; dès que tu pousses à peu près vers le ballon, sa course est dirigée dessus, il accélère tout seul si un adversaire arrive et il contrôle plus facilement. En défense, il se place entre le porteur et ton but. Normale : la même aide, plus discrète.</p></div>
       <div><div class="mut sm">Boutons de la manette</div>${seg('padSwap', [['0', 'Classique (par position)'], ['1', 'A/B et X/Y inversés']], S.padSwap ? '1' : '0')}</div>
       <div><div class="mut sm">Arbitre</div>${seg('ref', [[0, 'Permissif'], [1, 'Normal'], [2, 'Strict']], S.ref ?? 1)}</div>
       <div><div class="mut sm">Scènes de cartons (l'arbitre, les contestations)</div>${seg('scenes', [['1', 'Oui'], ['0', 'Non']], S.scenes !== false ? '1' : '0')}</div>
       <div><div class="mut sm">Échauffourées après les fautes</div>${seg('brawls', [[0, 'Jamais'], [1, 'Parfois'], [2, 'Souvent']], S.brawls ?? 1)}</div>
       <div><div class="mut sm">Répondre à l'arbitre quand ton joueur est sanctionné</div>${seg('refTalk', [['1', 'Oui'], ['0', 'Non']], S.refTalk !== false ? '1' : '0')}</div>
       <div><div class="mut sm">Ralentis après les buts</div>${seg('replays', [['1', 'Oui'], ['0', 'Non']], S.replays ? '1' : '0')}</div>
       <div><div class="mut sm">VAR (hors-jeu serrés, fautes au bord de la surface)</div>${seg('var', [['1', 'Oui'], ['0', 'Non']], S.var !== false ? '1' : '0')}</div>
      </div></div>
    <div class="card"><h3>Mi-temps</h3>
      <div class="col">
       <div><div class="mut sm">Passage au vestiaire</div>${seg('locker', [['always', 'Toujours'], ['career', 'En carrière seulement'], ['off', 'Non, écran simple']], S.locker)}
         <p class="xs mut">Cinématique jusqu'au vestiaire, puis la causerie. En manager, tu parles au groupe et à chaque joueur : phrases à l'écran, écrites ou au micro. Ils répondent selon leur match et leur caractère.</p></div>
       <div><div class="mut sm">Durée de la causerie</div>${seg('htTalk', [[0, 'Libre'], [60, '1 min'], [180, '3 min'], [300, '5 min'], [900, '15 min (réel)']], S.htTalk)}
         <p class="xs mut">Avec une durée, la deuxième mi-temps repart toute seule à la fin du compte à rebours. Tu peux toujours y retourner avant.</p></div>
      </div></div>
    <div class="card"><h3>Affichage</h3>
      <div class="col">
       <div><div class="mut sm">Taille de l'interface</div>${seg('ui', UI_SIZES, S.ui)}
         <p class="xs mut">Auto : plus grande sur un grand écran ou une télé, normale sur PC portable et téléphone. Le terrain remplit toujours tout l'écran, quel que soit son format.</p></div>
       ${canFullscreen() ? `<div><button class="btn" data-act="fs">${isFullscreen() ? 'Quitter le plein écran' : 'Passer en plein écran'}</button></div>` : ''}
       <div><div class="mut sm">Compteur d'images par seconde</div>${seg('fps', [['1', 'Afficher'], ['0', 'Masquer']], S.fps ? '1' : '0')}
         <p class="xs mut">Pendant le match, en haut à droite : images par seconde, qualité 3D et netteté. En qualité Auto, le jeu baisse tout seul la netteté puis les effets si ça rame, et remonte quand ça va mieux.</p></div>
       <div><div class="mut sm">Intro au lancement</div><div class="row w" style="gap:8px;align-items:center">${seg('intro', [['1', 'Oui'], ['0', 'Non']], S.intro ? '1' : '0')}${S.gfx === '3d' ? '<button class="btn sm" data-act="replayIntro">Revoir l\'intro</button>' : ''}</div></div>
       ${isIOS() && !isStandalone() ? '<p class="xs mut">Sur iPhone : touche Partager puis « Sur l\'écran d\'accueil ». Le jeu s\'ouvre alors en plein écran, sans les barres de Safari.</p>' : ''}
       <p class="xs mut">Sur une télé : ouvre le jeu sur l'appareil branché à la télé (PC, console, télé connectée) et joue avec des manettes. En recopie d'écran depuis un téléphone, la télé affiche exactement l'écran du téléphone, avec ses proportions.</p>
      </div></div>
    <div class="card"><h3>Commandes et son</h3>
      <div class="col">
       <div><div class="mut sm">Commandes tactiles</div>${seg('touch', [['auto', 'Auto'], ['on', 'Toujours'], ['off', 'Jamais']], S.touch)}</div>
       <div><div class="mut sm">Son</div>${seg('sound', [['1', 'Activé'], ['0', 'Coupé']], S.sound ? '1' : '0')}</div>
       <div><div class="mut sm">Consignes du coach pendant le match</div>${seg('shouts', [['on', 'Boutons et touches 1-8'], ['voice', 'Aussi au micro'], ['off', 'Désactivées']], S.shouts)}
         <p class="xs mut">Au micro, crie « Allez, plus vite ! », « Centrez ! » ou « Ryan, remonte ! ». Les joueurs loin du banc entendent moins bien.${canListenNow() ? '' : ' La reconnaissance vocale n\'est pas disponible sur ce navigateur : essaie Chrome, Edge ou Safari.'}</p></div>
       <div><div class="mut sm">Voix du coach (consignes et vestiaire)</div>${seg('coachVoice', [['1', 'Oui'], ['0', 'Non']], S.coachVoice ? '1' : '0')}</div>
       <div><div class="mut sm">Commentaire du match</div>${seg('comm', [['1', 'Oui'], ['0', 'Non']], S.comm !== false ? '1' : '0')}
         <p class="xs mut">Un commentateur suit l'action à voix haute, avec des sous-titres. Son coupé : sous-titres seulement.</p></div>
      </div></div>
   </div></div>`, {
    home,
    gfx: v => setS('gfx', v), quality: v => setS('quality', v), amb: v => setS('amb', v), meteo: v => setS('meteo', v), cam: v => setS('cam', v),
    diff: v => setS('diff', +v), half: v => setS('half', +v), assist: v => setS('assist', +v),
    autoSwitch: v => setS('autoSwitch', v === '1'), ref: v => setS('ref', +v), scenes: v => setS('scenes', v === '1'), brawls: v => setS('brawls', +v), refTalk: v => setS('refTalk', v === '1'), padSwap: v => setS('padSwap', v === '1'), chase: v => setS('chase', +v), replays: v => setS('replays', v === '1'), var: v => setS('var', v === '1'),
    touch: v => setS('touch', v), sound: v => { setS('sound', v === '1'); audio.setOn(S.sound); },
    shouts: v => setS('shouts', v), coachVoice: v => setS('coachVoice', v === '1'), comm: v => setS('comm', v === '1'),
    locker: v => setS('locker', v), htTalk: v => setS('htTalk', +v),
    intro: v => setS('intro', v === '1'), fps: v => setS('fps', v === '1'),
    replayIntro: () => introThen(settingsScreen),
    ui: v => { S.ui = v; saveSettings(); applyUiScale(); settingsScreen(); },
    fs: async () => { await toggleFullscreen(); setTimeout(settingsScreen, 300); }
  });
}
function setS(k, v) {
  S[k] = v; saveSettings();
  if (['gfx', 'quality', 'amb'].includes(k)) { attractOn = false; stopAttract(); disposeRenderer(); }
  settingsScreen();
}

// ---------- match rapide ----------
const QS = { lg: 'FR', home: null, away: null, ko: false, pick: 'home', players: [{ dev: 'auto', side: 0 }] };
export const HALVES = [[2, '2 min'], [3, '3 min'], [4, '4 min'], [6, '6 min'], [8, '8 min'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [45, '45 min (réel)']];
const DEV_NEXT = ['auto', 'kbR', 'pad1', 'pad2'];
function quickSetup() {
  const w = quickWorld();
  if (!QS.home) { const d1 = w.leagues[0].div1; QS.home = d1[0]; QS.away = d1[1]; }
  const H = w.clubs[QS.home], A = w.clubs[QS.away];
  const L = w.leagues.find(l => l.id === QS.lg);
  const clubs = [...L.div1, ...L.div2].map(id => w.clubs[id]);
  const card = (cl, k) => `<button class="li${QS.pick === k ? ' sel' : ''}" data-act="pick" data-arg="${k}" style="padding:12px">${badge(cl, 44)}<span class="sp"><span class="xs mut">${k === 'home' ? 'Domicile' : 'Extérieur'}</span><br><b style="font:800 22px var(--fc)">${esc(cl.name)}</b><br><span class="sm">${stars(cl.strength)} <span class="mut">${cl.strength}</span></span></span></button>`;
  show(`<div class="page">${topBar('Match rapide')}
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))">${card(H, 'home')}${card(A, 'away')}</div>
    <div class="row w" style="margin:12px 0"><button class="btn sm" data-act="swap">⇄ Inverser</button><button class="btn sm" data-act="rand">Tirage au sort</button><button class="btn sm" data-act="derby">🔥 Derby</button>${K.isDerby(QS.home, QS.away) ? `<span class="chip" style="background:rgba(255,80,50,.25)">${esc(K.derbyName({ world: w }, QS.home, QS.away))} : tifo et tribunes en feu</span>` : ''}</div>
    <div class="card" style="margin-bottom:12px"><h3>Choisir ${QS.pick === 'home' ? 'l\'équipe à domicile' : 'l\'équipe à l\'extérieur'}</h3>
      <div class="tabs" style="margin:0 0 10px">${LEAGUES.map(l => `<button data-act="lg" data-arg="${l.id}" aria-current="${l.id === QS.lg}">${esc(l.name)}</button>`).join('')}</div>
      <div class="list" style="max-height:300px;overflow:auto">${clubs.map(cl => `<button class="li${cl.id === (QS.pick === 'home' ? QS.home : QS.away) ? ' sel' : ''}" data-act="club" data-arg="${cl.id}">${badge(cl, 28)}<span class="sp">${esc(cl.name)} <span class="xs mut">${cl.div === 2 ? 'D2' : ''}</span></span><span class="sm">${stars(cl.strength)}</span></button>`).join('')}</div></div>
    <div class="grid">
     <div class="card"><h3>Joueurs (${QS.players.length}/4)</h3>${playersRows(H, A)}
       <div class="row w" style="margin-top:4px">${QS.players.length < 4 ? '<button class="btn sm" data-act="padd">+ Ajouter un joueur</button>' : ''}${QS.players.length ? '<button class="btn sm ghost" data-act="pnone">Regarder l\'IA jouer</button>' : ''}</div>
       <p class="xs mut" style="margin:8px 0 0">À plusieurs dans la même équipe, chacun contrôle son joueur ; le changement automatique ne prend jamais celui d'un coéquipier humain. Au clavier à deux : ZQSD + C/V/F/R à gauche, flèches + K/L/O/I à droite.</p>
       <div style="margin-top:10px">${seg('ko', [['0', 'Match amical'], ['1', 'Élimination directe']], QS.ko ? '1' : '0')}</div></div>
     <div class="card"><h3>Réglages du match</h3><div class="col">
       <div>${seg('diff', DIFFS.map((d, i) => [i, d.n]), S.diff)}</div>
       <div><div class="xs mut" style="margin-bottom:4px">Durée d'une mi-temps</div>${seg('half', HALVES, S.half)}</div>
       <div>${seg('gfx', [['3d', '3D'], ['2d', '2D']], S.gfx)} </div></div></div>
    </div>
    <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn pri" data-act="go" style="min-width:200px;font-size:18px">Coup d'envoi</button></div></div>`, {
    home,
    pick: v => { QS.pick = v; quickSetup(); },
    lg: v => { QS.lg = v; quickSetup(); },
    club: v => { if (QS.pick === 'home') { if (v === QS.away) QS.away = QS.home; QS.home = v; QS.pick = 'away'; } else { if (v === QS.home) QS.home = QS.away; QS.away = v; } quickSetup(); },
    swap: () => { [QS.home, QS.away] = [QS.away, QS.home]; quickSetup(); },
    rand: () => { const all = Object.values(w.clubs).filter(c => c.div === 1); QS.home = all[Math.floor(Math.random() * all.length)].id; do { QS.away = all[Math.floor(Math.random() * all.length)].id; } while (QS.away === QS.home); quickSetup(); },
    ...[0, 1, 2, 3].reduce((o, i) => (o['ps' + i] = v => { QS.players[i].side = +v; quickSetup(); }, o), {}),
    dev: (i, el) => { QS.players[+i].dev = el.value; },
    padd: () => { const n = QS.players.length; QS.players.push({ dev: DEV_NEXT[n] || 'pad' + n, side: n % 2 }); quickSetup(); },
    prem: v => { QS.players.splice(+v, 1); quickSetup(); },
    pnone: () => { QS.players = []; quickSetup(); },
    ko: v => { QS.ko = v === '1'; quickSetup(); },
    derby: () => { const r = K.rivalOf(QS.home); if (r && w.clubs[r]) { QS.away = r; quickSetup(); } else toast('Ce club n\'a pas de rival.'); },
    diff: v => { S.diff = +v; saveSettings(); quickSetup(); },
    half: v => { S.half = +v; saveSettings(); quickSetup(); },
    gfx: v => { S.gfx = v; saveSettings(); attractOn = false; stopAttract(); disposeRenderer(); quickSetup(); },
    go: () => playQuick()
  });
}
function playersRows(H, A) {
  if (!QS.players.length) return '<p class="sm mut">Personne aux commandes : l\'IA joue les deux équipes.</p>';
  const devs = [['auto', 'Auto (clavier, tactile ou manette)'], ...input.devices(isTouch())];
  return QS.players.map((p, i) => `<div class="row w" style="gap:8px;align-items:center;margin-bottom:8px">
    <b style="color:${USER_COLORS[i]};min-width:28px;font:800 18px var(--fc)">J${i + 1}</b>
    <select data-in="dev" data-arg="${i}" aria-label="Commande du joueur ${i + 1}" style="max-width:190px">${devs.map(([v, n]) => `<option value="${v}"${p.dev === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
    ${seg('ps' + i, [[0, H.short], [1, A.short]], p.side)}
    ${i || QS.players.length > 1 ? `<button class="btn sm ghost" data-act="prem" data-arg="${i}" aria-label="Retirer le joueur ${i + 1}">✕</button>` : ''}</div>`).join('');
}
function playQuick() {
  const w = quickWorld();
  const [h, a] = pairFor(w, QS.home, QS.away);
  attractOn = false;
  const users = QS.players.map((p, i) => ({ side: p.side, mode: 'team', name: 'J' + (i + 1) }));
  const derby = K.isDerby(QS.home, QS.away) ? { derby: true, derbyName: K.derbyName({ world: w }, QS.home, QS.away) } : {};
  startMatch({ home: h, away: a, users, control: users.length ? undefined : { mode: 'none' }, devs: QS.players.map(p => p.dev), knockout: QS.ko, ...derby },
    { kind: 'quick', onEnd: () => quickSetup(), onQuit: () => quickSetup() });
}

// ---------- sauvegardes ----------
function savesScreen() {
  const saves = K.listSaves();
  show(`<div class="page">${topBar('Sauvegardes')}
   <div class="list">${saves.map(s => s.empty ? `<div class="li"><span class="pos">${s.slot}</span><span class="sp mut">Emplacement libre</span><button class="btn sm" data-act="np" data-arg="${s.slot}">Joueur</button><button class="btn sm" data-act="nm" data-arg="${s.slot}">Manager</button></div>`
    : `<div class="li"><span class="pos">${s.slot}</span><span class="sp"><b>${esc(s.name)}</b> <span class="chip">${s.kind === 'manager' ? 'Manager' : 'Joueur'}</span><br><span class="sm mut">${esc(s.club || '')} · saison ${s.season}-${String(s.season + 1).slice(2)} · ${new Date(s.at).toLocaleDateString('fr-FR')}</span></span><button class="btn sm pri" data-act="load" data-arg="${s.slot}">Charger</button><button class="btn sm ghost" data-act="del" data-arg="${s.slot}" aria-label="Supprimer">✕</button></div>`).join('')}</div>
   <p class="xs mut" style="margin-top:12px">Les carrières sont enregistrées dans ce navigateur, sur cet appareil.</p></div>`, {
    home,
    load: v => loadSlot(+v),
    np: v => newPlayer(+v), nm: v => newManager(+v),
    del: async v => { if (await confirmBox('Supprimer la carrière ?', 'Elle sera effacée de cet appareil.', 'Supprimer')) { K.deleteSave(+v); } savesScreen(); }
  });
}
async function pickSlot(kind) {
  const saves = K.listSaves();
  const free = saves.find(s => s.empty);
  if (free) return kind === 'player' ? newPlayer(free.slot) : newManager(free.slot);
  toast('Les 3 emplacements sont pris : supprime une carrière pour en créer une.');
  savesScreen();
}
async function loadSlot(slot) {
  $('#boot').hidden = false; $('#boot').querySelector('p').textContent = 'Chargement de la carrière…';
  const c = await K.loadCareer(slot);
  $('#boot').hidden = true;
  if (!c) { toast('Sauvegarde illisible.'); return home(); }
  attractOn = false; stopAttract();
  openCareer(c, home);
}

// ---------- nouvelle carrière manager ----------
function newManager(slot) {
  const seed = (Math.random() * 1e9) | 0;
  const st = { slot, seed, name: '', lg: 'FR', div: 1, club: null };
  const w = applyWorld(buildWorld(seed));
  const draw = () => {
    const L = w.leagues.find(l => l.id === st.lg);
    const clubs = L['div' + st.div].map(id => w.clubs[id]).sort((a, b) => b.rep - a.rep || b.strength - a.strength);
    const sel = st.club ? w.clubs[st.club] : null;
    show(`<div class="page">${topBar('Carrière manager')}
     <div class="grid">
      <div class="card"><h3>Ton nom</h3><input type="text" maxlength="24" placeholder="Nom du coach" value="${esc(st.name)}" data-in="name" aria-label="Nom du coach" style="width:100%"></div>
      <div class="card"><h3>Ton club</h3><p class="sm mut">Grands clubs : pression maximale. Petits clubs ou deuxième division : tout à construire.</p></div>
     </div>
     <div class="tabs" style="margin-top:12px">${LEAGUES.map(l => `<button data-act="lg" data-arg="${l.id}" aria-current="${l.id === st.lg}">${esc(l.name)}</button>`).join('')}</div>
     ${seg('div', [[1, 'Première division'], [2, 'Deuxième division']], st.div)}
     <div class="list" style="margin-top:10px">${clubs.map(cl => `<button class="li${st.club === cl.id ? ' sel' : ''}" data-act="club" data-arg="${cl.id}">${badge(cl, 34)}<span class="sp"><b>${esc(cl.name)}</b><br><span class="xs mut">${esc(cl.stadium)} · ${cl.cap.toLocaleString('fr-FR')} places</span></span><span class="sm" style="text-align:right">${stars(cl.strength)}<br><span class="mut">${(Math.round(cl.budget * 10) / 10).toLocaleString('fr-FR')} M€</span></span></button>`).join('')}</div>
     <div style="position:sticky;bottom:0;padding:12px 0;background:linear-gradient(transparent,var(--bg) 30%)"><button class="btn pri" style="width:100%" data-act="go" ${sel ? '' : 'disabled'}>${sel ? 'Prendre les commandes de ' + esc(sel.name) : 'Choisis un club'}</button></div></div>`, {
      home, name: (_, el) => { st.name = el.value; },
      lg: v => { st.lg = v; st.club = null; draw(); }, div: v => { st.div = +v; st.club = null; draw(); },
      club: v => { st.club = v; draw(); },
      go: async () => {
        const name = (st.name || '').trim() || 'Coach';
        $('#boot').hidden = false; $('#boot').querySelector('p').textContent = 'Création du monde du football…';
        await new Promise(r => setTimeout(r, 30));
        const c = K.newManagerCareer({ slot, name, club: st.club, seed });
        await K.saveCareer(c);
        $('#boot').hidden = true;
        attractOn = false; stopAttract();
        openCareer(c, home);
      }
    });
  };
  draw();
}

// ---------- nouvelle carrière joueur ----------
function newPlayer(slot) {
  proForm({
    title: 'Carrière joueur',
    intro: 'Tu commences à 17 ans. Trois clubs te proposeront un premier contrat pro. Plus tard, depuis le menu de la carrière, tu pourras créer jusqu\'à deux autres joueurs (pour tes frères ou tes potes) : chacun a sa carrière, et vous jouez vos matchs sur le même écran.',
    cta: 'Recevoir les offres',
    onBack: home,
    onCreate: async o => {
      $('#boot').hidden = false; $('#boot').querySelector('p').textContent = 'Création du monde du football…';
      await new Promise(r => setTimeout(r, 30));
      const c = K.newPlayerCareer({ slot, ...o });
      $('#boot').hidden = true;
      attractOn = false; stopAttract();
      openCareer(c, home);
    }
  });
}

// ---------- démarrage ----------
window.addEventListener('error', e => { console.error(e.error || e.message); });
// l'intro (3D seulement), puis le menu
async function introThen(next) {
  if (S.gfx === '3d') {
    try {
      await runAttract();
      $('#boot').hidden = true;
      scr.hidden = true;
      await playIntro();
    } catch (e) { console.warn(e); }
  }
  next();
}
(async () => {
  try {
    if (S.intro) await introThen(home); else home();
    $('#boot').hidden = true;
  } catch (e) {
    console.error(e);
    $('#boot').querySelector('p').textContent = 'Erreur au démarrage : ' + e.message;
  }
})();
export { show, topBar };
