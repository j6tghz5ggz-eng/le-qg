// Onze : déroulé d'un match à l'écran. Moteur graphique, boucle, tableau de score, pause, tactique,
// remplacements, mi-temps et résumé final. Sert aussi le match de démonstration derrière le menu.
import { crestSvg, crestOf } from './edits.js';
import { Match, P as PITCH, DIFFS, SHOUTS, SHOUT_KEYS } from './engine.js';
import { speak, canListen, createListener, parseShout } from './voice.js';
import { Commentator } from './commentary.js';
import { sayLine, moodOf } from './lips.js';
import { lockerPlan, openLocker, closeLocker } from './lockerroom.js';
import { REPLIES } from './incident.js';
import { effectName } from './kicks.js';
import { Renderer2D } from './render2d.js';
import { Input, USER_COLORS } from './input.js';
import { Audio } from './audio.js';
import { FORMATION_LIST, POS_NAME, bestEleven, hexLum, ovr as ovrOf } from './data.js';
import { S, $, $$, esc, fr1, modal, closeModal, modalOpen, toast, isTouch, autoQuality, seg, saveSettings, confirmBox, setActs, canFullscreen, isFullscreen, toggleFullscreen, isStandalone, chaseLevel } from './ui-kit.js';

export const audio = new Audio();
export const input = new Input();
let R3D = null;
let rend = null, rendKey = '', cvs = null;
let G = null; // match en cours
let attract = null;
let last = 0;
let hudCache = {};

// ---------- moteur graphique ----------
export async function getRenderer(kind = S.gfx) {
  const q = S.quality === 'auto' ? autoQuality() : S.quality;
  const key = kind + '|' + q + '|' + S.amb;
  if (rend && rendKey === key) return rend;
  disposeRenderer();
  const mk = () => { cvs = document.createElement('canvas'); $('#stage').appendChild(cvs); };
  mk();
  if (kind === '3d') {
    try {
      if (!R3D) R3D = await import('./render3d.js');
      rend = new R3D.Renderer3D(cvs, { quality: q, ambiance: S.amb, camera: 'tv', auto: S.quality === 'auto' });
    } catch (e) {
      console.warn('3D indisponible', e);
      toast('La 3D ne démarre pas sur cet appareil : affichage 2D.', 3500);
      cvs.remove(); mk(); rend = new Renderer2D(cvs, { ambiance: S.amb }); kind = '2d';
    }
  } else rend = new Renderer2D(cvs, { ambiance: S.amb });
  rend.kind = kind; rendKey = key;
  rend.resize();
  return rend;
}
export function disposeRenderer() {
  if (!rend) return;
  try { rend.dispose(); if (rend.renderer) rend.renderer.forceContextLoss(); } catch (_) { }
  cvs?.remove(); rend = null; rendKey = ''; cvs = null;
}
const onResize = () => { if (rend) rend.resize(); };
addEventListener('resize', onResize);
window.visualViewport?.addEventListener('resize', onResize);
addEventListener('orientationchange', () => setTimeout(onResize, 250));

function camFor(m) {
  if (S.cam !== 'auto') return S.cam;
  return m.users.length === 1 && m.mode === 'pro' ? 'pro' : 'tv';
}
// équipes où un humain décide (joueurs à la manette ou manager sur le banc)
// météo du match : réglage « Variable » = surtout sec, parfois la pluie, rarement la neige
function pickWeather() {
  const w = S.meteo || 'auto';
  if (w !== 'auto') return w;
  const r = Math.random();
  return r < .2 ? 'pluie' : r < .27 ? 'neige' : 'clair';
}
export function humanSides(m) { return [0, 1].filter(i => m.teams[i].human || m.teams[i].coach); }

// ---------- match de démonstration derrière le menu ----------
export async function startAttract(home, away) {
  if (G) return;
  const r = await getRenderer();
  const m = new Match({ home, away, halfLen: 200, control: { mode: 'none' }, replays: true, seed: (Math.random() * 1e9) | 0 });
  attract = { m, home, away };
  r.setWeather('clair'); r.setMatch(m); r.setCamera(r.kind === '3d' ? 'tv' : 'tv');
}
export function stopAttract() { attract = null; }

// ---------- intro au lancement : sur le stade du menu, en 3D ----------
// renvoie une promesse résolue à la fin (ou quand on passe) ; false si l'intro ne peut pas tourner ici
export async function playIntro() {
  const r = rend;
  if (!attract || G || !r || r.kind !== '3d') return false;
  let IntroScene, STAR;
  try { ({ IntroScene, STAR } = await import('./intro3d.js')); } catch (e) { console.warn('intro indisponible', e); return false; }
  return new Promise(res => {
    const box = $('#intro');
    box.className = ''; box.hidden = false;
    box.innerHTML = `<div class="ib t"></div><div class="ib b"></div>
      <div class="ititle" id="iTitle"><div class="logo">ONZE<i>.</i></div><div class="tag">LE FOOTBALL, À TA FAÇON</div></div>
      <div class="icap" id="iCap" hidden></div>
      ${audio.ctx ? '' : '<div class="isnd" id="iSnd">🔊 Touche l\'écran pour le son</div>'}
      <button class="iskip" id="iSkip">Passer ▶</button>`;
    const title = $('#iTitle'), cap = $('#iCap');
    let ended = false, sc = null;
    const sound = () => { if (audio.ctx) return; audio.init(); audio.setOn(S.sound); audio.ambience(true); $('#iSnd')?.remove(); };
    const end = () => {
      if (ended) return; ended = true;
      removeEventListener('keydown', onKey);
      if (r.cine === sc) r.cine = null;
      sc?.dispose();
      box.classList.add('out');
      setTimeout(() => { box.hidden = true; box.innerHTML = ''; box.className = ''; }, 650);
      audio.ambience(false);
      res(true);
    };
    const onKey = e => { if (['Escape', 'Enter', 'Space', 'NumpadEnter'].includes(e.code)) { e.preventDefault(); end(); } else sound(); };
    addEventListener('keydown', onKey);
    box.onclick = e => { if (e.target.closest('#iSkip')) end(); else sound(); };
    sc = new IntroScene(r, attract.m.teams, {
      onShot: k => { title.classList.toggle('on', k === 0); if (k === 1) box.classList.add('wide'); },
      onCaption: txt => { if (!txt) { cap.hidden = true; return; } cap.textContent = txt; cap.hidden = false; cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in'); clearTimeout(cap._t); cap._t = setTimeout(() => { cap.hidden = true; }, 2600); },
      onTitle: () => { title.classList.add('end', 'on'); },
      onSound: (k, v) => { if (k === 'kick') audio.kick(16 + v * 10); else if (k === 'goal') { audio.roar(1, 4.5); audio.ambience(true); } else if (k === 'siu') audio.roar(1.1, 4); },
      onEnd: end
    });
    r.cine = sc;
    void STAR;
  });
}
export function stageIdle() { return !G && !attract; }

// ---------- boucle ----------
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, Math.max(0, (t - last) / 1000)); last = t;
  if (G) { try { tick(dt); } catch (e) { console.error(e); } }
  else if (attract && rend && rend.cine) rend.render(dt); // l'intro passe sur le stade du menu
  else if (attract && rend) {
    const m = attract.m;
    m.step(dt);
    for (const e of m.events) rend.onEvent(e);
    m.events.length = 0;
    if (m.phase === 'half') m.resume();
    if (m.phase === 'end') { attract.m = new Match({ home: attract.home, away: attract.away, halfLen: 200, control: { mode: 'none' }, replays: true }); rend.setMatch(attract.m); }
    rend.render(dt); m.camYaw = rend.camYaw;
  }
}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.paused && !G.overlay) pauseMenu(); });

// ---------- démarrage d'un match ----------
// ctx : { kind: 'quick' | 'career', title, onEnd(result, match), onQuit(match), userTi }
export async function startMatch(cfg, ctx) {
  attract = null;
  audio.init(); audio.setOn(S.sound); audio.home = 0; // le public soutient l'équipe qui reçoit
  fpsMeter(0, true);
  closeModal();
  const scr = $('#screen'); scr.innerHTML = ''; scr.hidden = true; scr.className = '';
  $('#boot').hidden = false; $('#boot').querySelector('p').textContent = 'Entrée des joueurs…';
  cfg.halfLen = cfg.halfLen || S.half * 60;
  cfg.difficulty = cfg.difficulty ?? S.diff;
  cfg.assist = cfg.assist ?? S.assist;
  cfg.autoSwitch = cfg.autoSwitch ?? S.autoSwitch;
  cfg.referee = cfg.referee ?? S.ref ?? 1;
  cfg.chase = cfg.chase ?? chaseLevel(S.chase);
  cfg.scenes = cfg.scenes ?? S.scenes !== false;
  cfg.brawls = cfg.brawls ?? S.brawls ?? 1;
  input.padSwap = !!S.padSwap;
  cfg.replays = cfg.replays ?? S.replays;
  cfg.var = cfg.var ?? S.var !== false;
  cfg.weather = cfg.weather || pickWeather(); // le moteur en a besoin : la météo change le jeu
  const m = new Match(cfg);
  { const w = m.wx, v = Math.hypot(w.wx, w.wy) * 3.6;
    const msg = w.kind === 'pluie' ? '🌧 Pelouse détrempée : le ballon fuse, glisse des gants, et on peut glisser dans les virages.' : w.kind === 'neige' ? '❄ Neige : ballon orange, la pelouse freine les passes et les courses.' : '';
    const wind = v >= 18 ? ` Vent ${Math.round(v)} km/h : les ballons aériens dérivent.` : '';
    if (msg || wind) setTimeout(() => toast((msg + wind).trim(), 4200), 2600); }
  input.setPlayers(cfg.devs || m.users.map((_, i) => i === 0 ? 'auto' : ['kbR', 'pad1', 'pad2', 'pad3'][i - 1]));
  const r = await getRenderer();
  const wx = cfg.weather;
  r.setWeather(wx); audio.setWeather(wx); audio.setDerby(!!cfg.derby); r.setMatch(m); r.setCamera(camFor(m));
  $('#boot').hidden = true;
  G = { m, r, ctx, cfg, paused: false, overlay: false, subT: 0, sayT: 0, t: 0, ended: false };
  G.comm = new Commentator(m, { on: S.comm !== false, subtitle: $('#comm') }); G.comm.mute = !S.sound;
  window.__onzeMatch = true;
  input.clear();
  input.onPause = () => { if (!G) return; if (G.paused) resumeGame(); else if (!G.overlay) pauseMenu(); };
  if (!input.bound) { input.bindTouch($('#touch')); input.bound = true; }
  $('#hud').hidden = false;
  document.body.classList.add('inmatch');
  $('#vok').onclick = () => document.body.classList.add('vok');
  $('#touch').hidden = !(isTouch() && input.usesTouch() && m.users.length);
  buildTags(m);
  buildShout(m);
  input.onKey = shoutKey;
  const t0 = m.teams[0], t1 = m.teams[1];
  $('#hN').textContent = t0.short; $('#aN').textContent = t1.short;
  $('#hC').style.background = t0.kit.s; $('#aC').style.background = t1.kit.s;
  const hb = (t, k) => t.kit.crest ? crestSvg(t.kit.crest, crestOf(t.kit.crest), 18, 'hud' + k) : '';
  $('#hB').innerHTML = hb(t0, 0); $('#aB').innerHTML = hb(t1, 1);
  hudCache = {};
  audio.ambience(true);
  // un clic ou une touche sur l'image passe la cérémonie
  if (!$('#stage').dataset.tapb) { $('#stage').dataset.tapb = 1; $('#stage').addEventListener('pointerdown', () => { if (G && G.m.phase === 'trophy') G.stageTap = true; }); }
  if (cfg.ceremony) { m.startCeremony(cfg.ceremony.ti ?? 0, { ...cfg.ceremony, fresh: true }); G.cerDone = true; $('#hud').classList.add('cer'); }
  else $('#hud').classList.remove('cer');
  if (cfg.ceremony) {} else if (!isTouch() && !S.seen) { showHint('Flèches : bouger · S passe · D tir · W profondeur · A centre · E sprint · F geste · Q changer · Échap pause', 7000); S.seen = true; saveSettings(); }
  else if (isTouch() && !S.seen) { showHint('Joystick à gauche, actions à droite. Maintiens pour doser la puissance.', 6000); S.seen = true; saveSettings(); }
}
// ---------- consignes du coach : boutons, touches 1 à 8, micro (touche H) ----------
let listener = null;
// côté qui crie : le manager humain sur le banc, sinon un joueur qui dirige toute l'équipe
function shoutSide(m) {
  if (m.coachSide != null) return m.coachSide;
  const u = m.users.find(x => x.mode === 'team');
  return u ? u.side : -1;
}
function buildShout(m) {
  const box = $('#shout'), side = shoutSide(m);
  G.shSide = S.shouts === 'off' ? -1 : side;
  if (G.shSide < 0) { box.hidden = true; return; }
  const coach = m.coachSide === side;
  const voice = S.shouts === 'voice' && canListen();
  box.hidden = false;
  box.classList.toggle('open', coach);
  box.innerHTML = `<button class="shb" data-sh="toggle" aria-label="Consignes du coach">📣</button>${voice ? `<button class="shb mic${listener?.on ? ' on' : ''}" data-sh="mic" aria-label="Micro du coach">🎤</button>` : ''}<div class="shl">${SHOUT_KEYS.map((k, i) => `<button data-sh="${k}">${isTouch() ? '' : `<span class="k">${i + 1}</span>`}${esc(SHOUTS[k].t)}</button>`).join('')}</div>`;
  box.onclick = e => {
    const b = e.target.closest('[data-sh]'); if (!b) return;
    const k = b.dataset.sh;
    if (k === 'toggle') box.classList.toggle('open');
    else if (k === 'mic') toggleMic();
    else { doShout(k); if (isTouch() && !coach) box.classList.remove('open'); }
  };
}
function doShout(key, target = null, voiced = false) {
  if (!G || G.shSide < 0 || G.paused || G.overlay) return;
  const r = G.m.shout(G.shSide, key, 'coach', target);
  if (r && !voiced && S.coachVoice) speak(SHOUTS[key].t, { rate: 1.12, pitch: .85 });
}
function shoutKey(e) {
  if (!G || G.shSide < 0) return false;
  if (/^Digit[1-8]$/.test(e.code)) { doShout(SHOUT_KEYS[+e.code.slice(5) - 1]); return true; }
  if (e.code === 'KeyH' && S.shouts === 'voice' && canListen()) { toggleMic(); return true; }
  return false;
}
function toggleMic() {
  if (!listener) listener = createListener({
    onText: onVoice,
    onState: (st, msg) => { $('#shout [data-sh=mic]')?.classList.toggle('on', st === 'on'); if (st === 'error' && msg) toast(msg, 3500); }
  });
  if (listener.on) listener.stop(); else listener.start();
}
function onVoice(text) {
  if (!G || G.shSide < 0 || !text) return;
  const t = G.m.teams[G.shSide];
  const { keys, target } = parseShout(text, t.pl.filter(p => !p.sent).map(p => ({ id: p.id, name: p.name, fn: p.p?.fn })));
  if (!keys.length) { say(`🎤 « ${text.trim()} » : consigne pas comprise`, ''); return; }
  keys.forEach(k => doShout(k, target, true));
}
// petits « ! » au-dessus des joueurs qui ont entendu, plus pâles pour ceux qui ont mal entendu
function markHeard(e) {
  $$('.hm').forEach(el => el.remove());
  const m = G.m, box = $('#tags');
  const list = e.heard.filter(h => h.h > 0).map(h => ({ pl: m.players.find(p => p.id === h.id && p.ti === e.ti), h: h.h })).filter(x => x.pl);
  G.heard = { until: G.t + 2, list: list.map(x => { const el = document.createElement('div'); el.className = 'hm'; el.textContent = '!'; el.hidden = true; box.appendChild(el); return { ...x, el }; }) };
}
function drawHeard() {
  const H = G.heard; if (!H) return;
  const on = G.t < H.until && G.m.phase !== 'replay';
  if (!on) { H.list.forEach(x => x.el.remove()); G.heard = null; return; }
  const fade = Math.min(1, (H.until - G.t) / .5);
  for (const x of H.list) {
    const p = x.pl;
    const pr = p.sent ? { on: false } : G.r.project(p.x, p.y, G.r.kind === '3d' ? 2.9 : 0);
    if (!pr.on) { x.el.hidden = true; continue; }
    x.el.hidden = false;
    x.el.style.transform = `translate(${Math.round(pr.x)}px, ${Math.round(pr.y - (G.r.kind === '3d' ? 0 : 30))}px) translate(-50%, -100%)`;
    x.el.style.opacity = ((.3 + .7 * x.h) * fade).toFixed(2);
  }
}
function buildTags(m) {
  const box = $('#tags'); box.innerHTML = '';
  $('#tag').hidden = true;
  G.tags = m.users.map((u, i) => {
    const el = document.createElement('div'); el.className = 'tagp'; el.hidden = true;
    if (m.users.length > 1) { el.style.borderBottom = '3px solid ' + USER_COLORS[i]; }
    el.innerHTML = (m.users.length > 1 ? `<b style="color:${USER_COLORS[i]}">${esc(u.name)}</b> ` : '') + '<span class="n"></span><div class="st"><i></i></div><div class="ch" hidden><i></i></div>';
    box.appendChild(el);
    return { el, n: el.querySelector('.n'), st: el.querySelector('.st i'), cw: el.querySelector('.ch'), c: el.querySelector('.ch i'), last: '' };
  });
}
function showHint(txt, ms) { const h = $('#hint'); h.textContent = txt; h.hidden = false; clearTimeout(h._t); h._t = setTimeout(() => { h.hidden = true; }, ms); }

export function endMatchView() {
  closeLocker();
  G?.comm?.stop();
  if (rend) rend.cine = null;
  G = null; window.__onzeMatch = false;
  document.body.classList.remove('inmatch', 'vok');
  if (listener?.on) listener.stop();
  input.onKey = null;
  $('#shout').hidden = true;
  $$('.hm').forEach(el => el.remove());
  $('#hud').hidden = true; $('#touch').hidden = true;
  audio.ambience(false);
  input.onPause = null;
  const scr = $('#screen'); scr.hidden = false;
}

// ---------- une image ----------
const PLAY_PH = new Set(['play', 'setpiece', 'shootout', 'pre']);
// téléphone à la verticale : le match attend que l'écran soit tourné (sauf choix « jouer à la verticale »)
const portraitMQ = matchMedia('(orientation: portrait) and (pointer: coarse)');
const waitRotate = () => portraitMQ.matches && !document.body.classList.contains('vok');
// compteur d'images : moyenne sur une demi-seconde, qualité 3D en cours et netteté (rapport de pixels)
const FPS = { n: 0, t: 0, el: null };
function fpsMeter(dt, reset) {
  const el = FPS.el || (FPS.el = $('#fpsm'));
  if (!el) return;
  if (!S.fps || reset) { el.hidden = !S.fps; FPS.n = 0; FPS.t = 0; if (!S.fps) return; }
  FPS.n++; FPS.t += dt;
  if (FPS.t < .5) return;
  const f = Math.round(FPS.n / FPS.t), r = G && G.r, info = r && r.perfInfo ? r.perfInfo() : null;
  el.textContent = f + ' i/s' + (info ? ' · ' + info : '');
  el.classList.toggle('slow', f < 40);
  el.hidden = false; FPS.n = 0; FPS.t = 0;
}
// le jeu rame (surtout sur téléphone) : on le dit une fois et on propose d'alléger
const PW = { n: 0, t: 0, low: 0, asked: false };
function perfWatch(dt, m) {
  if (PW.asked || !G.r || m.phase !== 'play' || dt > .25) return;
  PW.n++; PW.t += dt;
  if (PW.t < 6) return;
  const f = PW.n / PW.t, lim = isTouch() ? 25 : 28; PW.n = 0; PW.t = 0;
  PW.low = f < lim ? PW.low + 1 : 0;
  if (PW.low < 2) return;
  if (!G.r || !('autoQ' in G.r)) return; // vue 2D : rien à alléger
  const r = G.r, q = S.quality === 'auto' ? autoQuality() : S.quality, el = $('#perfTip');
  if (!el) return;
  let msg, yes, label;
  if (r.autoQ === false) { msg = `Ça rame un peu (${Math.round(f)} images/s). Laisser le jeu ajuster la qualité tout seul ?`; label = 'Ajuster'; yes = () => { r.autoQ = true; S.quality = 'auto'; saveSettings(); toast('Qualité automatique : le jeu s\'allège dans quelques secondes.', 2600); }; }
  else if (q !== 'bas') { msg = `Ça rame encore (${Math.round(f)} images/s). Passer en qualité Basse pour les prochains matchs ?`; label = 'Qualité basse'; yes = () => { S.quality = 'bas'; saveSettings(); toast('Qualité basse dès le prochain match.', 2600); }; }
  else if (S.gfx === '3d') { msg = `Ton appareil peine en 3D (${Math.round(f)} images/s). Passer en vue 2D, très légère, au prochain match ?`; label = 'Vue 2D'; yes = () => { S.gfx = '2d'; saveSettings(); toast('Vue 2D dès le prochain match.', 2600); }; }
  else return;
  PW.asked = true;
  el.innerHTML = `<span>${esc(msg)}</span><button class="btn sm pri" data-pt="y">${label}</button><button class="btn sm ghost" data-pt="n">Non merci</button>`;
  el.hidden = false;
  el.onclick = e => { const b = e.target.closest('[data-pt]'); if (!b) return; if (b.dataset.pt === 'y') yes(); el.hidden = true; };
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 12000);
}
function tick(dt) {
  const m = G.m;
  fpsMeter(dt);
  perfWatch(dt, m);
  const running = !G.paused && !G.overlay && !waitRotate();
  if (running) {
    const sts = input.pollAll();
    if (m.phase === 'replay') { if (input.anyTap()) m.skipReplay(); input.clearTaps(); }
    else if (m.phase === 'trophy') { if ((input.anyTap() || G.stageTap) && m.cer.t > 1.5) m.endCeremony(); input.clearTaps(); G.stageTap = false; }
    else if (m.phase === 'incident') { refCheck(m); if (!G.overlay && input.anyTap() && m.inc && !m.inc.quick) m.skipIncident(); input.clearTaps(); }
    else if (!PLAY_PH.has(m.phase)) input.clearTaps();
    sts.forEach((st, k) => m.setInput(st, k));
    m.step(dt);
    G.t += dt;
    G.comm?.tick(dt);
    audio.tick(dt, m);
    G.subT += dt; if (G.subT > 4) { G.subT = 0; m.aiSubs(); benchEntries(m); }
    for (const e of m.events) onEvent(e);
    m.events.length = 0;
    // finale gagnée : le capitaine monte sur le podium avant le bilan
    if (m.phase === 'end' && !G.overlay && G.cfg.trophy && !G.cerDone) {
      G.cerDone = true; const w = m.result().winner, tr = G.cfg.trophy;
      if (w >= 0 && (!tr.sides || tr.sides.includes(w))) m.startCeremony(w, tr);
    }
    if (m.phase === 'half' && !G.overlay) halfTime();
    else if (m.phase === 'end' && !G.overlay) { if (G.ctx.kind === 'ceremony') { const ctx = G.ctx; G.overlay = true; setTimeout(() => { endMatchView(); ctx.onEnd?.(); }, 0); } else fullTime(); }
  }
  G.r.render(running || G.cine ? dt : 0);
  m.camYaw = G.r.camYaw;
  hud(dt);
}

// joueurs créés remplaçants (carrière) : le coach IA les fait entrer à la minute prévue, sur un arrêt de jeu si possible
function benchEntries(m) {
  const list = G.ctx.bench; if (!list?.length || m.phase === 'end' || m.phase === 'shootout') return;
  const min = m.minute();
  for (const b of list) {
    if (b.done || min < b.min) continue;
    if (m.phase === 'play' && min < b.min + 2) continue;
    if (m.enterFromBench(b.side, b.pid)) b.done = true;
    else if ((b.min += 3) > 88) b.done = true;
  }
}
// ---------- cartons : bandeau télé ----------
let cardHide = 0;
function showCard(e) {
  const el = $('#cardfx'); if (!el || !G) return;
  el.className = 'cardfx ' + (e.c === 'yellow' ? 'y' : e.c === 'second' ? 's' : 'r');
  $('#cardT').textContent = e.c === 'yellow' ? 'CARTON JAUNE' : e.c === 'second' ? '2e JAUNE = ROUGE' : e.why === 'violent' ? 'ROUGE · GESTE VIOLENT' : 'CARTON ROUGE';
  $('#cardN').textContent = e.name + ' · ' + G.m.teams[e.ti].short + (e.c !== 'yellow' ? ' · expulsé' : '');
  el.hidden = false; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  clearTimeout(cardHide); cardHide = setTimeout(() => { el.hidden = true; }, e.c === 'second' ? 3400 : 2800);
}

// ---------- répondre à l'arbitre (seul le joueur sanctionné, s'il est contrôlé par un humain) ----------
function refCheck(m) {
  const inc = m.inc;
  if (!inc || inc.asked || inc.t < .7 || S.refTalk === false) return;
  inc.asked = true;
  const off = inc.off;
  const ui = m.users.findIndex(u => u.ctrl === off || (u.mode === 'pro' && u.proId === off.id));
  if (ui >= 0 && !off.sent && !inc.walk.includes(off)) askRef(m, off, ui);
}
const PADN = { pass: ['A', 'B', '✕'], shoot: ['B', 'A', '○'], lob: ['X', 'Y', '□'], through: ['Y', 'X', '△'], switch: ['LB', 'L', 'L1'] };
function askRef(m, pl, ui) {
  G.overlay = true; input.clear();
  const multi = m.users.length > 1, col = multi ? USER_COLORS[ui] : '';
  const dev = input.players[ui]?.dev || 'auto', pad = dev.startsWith('pad') || (dev === 'auto' && input.pads().length > 0), kb = !pad && dev !== 'touch' && !isTouch();
  const pk = input.padKind();
  const hint = (r, i) => pad ? PADN[r.k][pk === 'nin' ? 1 : pk === 'ps' ? 2 : 0] : kb ? String(i + 1) : '';
  const k = m.inc.kind;
  const head = k === 'red' ? 'l\'arbitre arrive, la main sur la poche' : k ? 'l\'arbitre vient vers toi' : 'l\'arbitre te parle';
  const el = document.createElement('div'); el.className = 'refask'; el.id = 'refask';
  el.innerHTML = `<div class="rq"><b${col ? ` style="color:${col}"` : ''}>${multi ? 'J' + (ui + 1) + ' · ' : ''}${esc(pl.name)} : ${head}</b><span>Que lui réponds-tu ?</span></div>
   <div class="ra">${REPLIES.map((r, i) => `<button data-r="${i}"${r.tone === 'silence' ? ' class="sil"' : ''}>${hint(r, i) ? `<span class="kbd">${hint(r, i)}</span>` : ''}${esc(r.txt)}</button>`).join('')}</div>
   <div class="rin"><input id="refIn" maxlength="140" placeholder="Ou écris ta propre réponse…" autocomplete="off" enterkeyhint="send" aria-label="Ta réponse à l'arbitre"><button data-r="send" class="pri">Dire</button>${canListen() ? '<button data-r="mic" aria-label="Répondre au micro">🎤</button>' : ''}</div>`;
  document.body.appendChild(el);
  const R = { open: true, done: false, listener: null };
  const close = () => { if (!R.open) return; R.open = false; R.listener?.stop(); removeEventListener('keydown', onKey, true); el.remove(); if (G) { G.overlay = false; input.clear(); } };
  const answer = (text, tone) => {
    if (!R.open || R.done) return; R.done = true;
    R.listener?.stop();
    const res = m.refReply(pl, text, tone) || { ans: '', out: 'rien' };
    if (!res.ans) { close(); return; }
    const out = res.out === 'jaune' ? '<div class="out y">CARTON JAUNE POUR CONTESTATION</div>' : res.out === 'rouge' ? '<div class="out r">IL SORT LE ROUGE</div>' : res.out === 'gracie' ? '<div class="out g">PAS DE CARTON : SIMPLE AVERTISSEMENT</div>' : res.out === 'rapport' ? '<div class="out r">INSCRIT AU RAPPORT : SUSPENSION ALOURDIE</div>' : '';
    el.innerHTML = `<div class="rx"><div class="rb"><i>${esc(pl.name.toUpperCase())}</i>« ${esc(text)} »</div><div class="rb ref"><i>L'ARBITRE</i>« ${esc(res.ans)} »</div>${out}</div>`;
    if (S.coachVoice !== false) speak(res.ans, { pitch: .8, rate: 1.05, volume: .85 });
    // lèvres : le joueur dit sa phrase, puis l'arbitre répond (même sans voix)
    const pd = sayLine(pl, text, tone === 'calme' ? 'sad' : tone === 'argue' || tone === 'conteste' ? 'angry' : moodOf(text));
    const rd = sayLine(m.refP, res.ans, res.out === 'rouge' ? 'angry' : res.out === 'gracie' ? 'calm' : 'stern', pd + .3);
    setTimeout(close, Math.min(6500, Math.max(2700, (pd + rd + .9) * 1000)));
  };
  const sendTyped = () => { const v = $('#refIn')?.value.trim(); if (v) answer(v); };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    const k2 = b.dataset.r;
    if (k2 === 'send') sendTyped();
    else if (k2 === 'mic') {
      if (!R.listener) R.listener = createListener({
        onText: t => { if (t && t.trim()) answer(t.trim()); },
        onPartial: t => { const i = $('#refIn'); if (i) i.value = t; },
        onState: (st, msg) => { el.querySelector('[data-r=mic]')?.classList.toggle('on', st === 'on'); if (st === 'error' && msg) toast(msg, 3000); }
      });
      if (R.listener.on) R.listener.stop(); else R.listener.start();
    } else { const r = REPLIES[+k2]; if (r) answer(r.txt, r.tone); }
  });
  $('#refIn').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); sendTyped(); } });
  const onKey = e => {
    if (e.target && e.target.tagName === 'INPUT') return;
    const n = +e.key;
    if (n >= 1 && n <= REPLIES.length) { e.preventDefault(); e.stopPropagation(); const r = REPLIES[n - 1]; answer(r.txt, r.tone); }
  };
  addEventListener('keydown', onKey, true);
  // à la manette : les boutons de jeu choisissent la réponse
  const loop = () => {
    if (!R.open) return;
    if (pad && !R.done && document.activeElement?.id !== 'refIn') {
      const st = input.pollAll()[ui];
      if (st) for (const r of REPLIES) if (st.taps[r.k]) { answer(r.txt, r.tone); break; }
      input.clearTaps();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
function onEvent(e) {
  audio.event(e); G.r.onEvent(e); G.comm?.event(e);
  const m = G.m;
  switch (e.type) {
    case 'say': say(e.txt, e.kind); break;
    case 'card': showCard(e); break;
    case 'goal': if (!e.so) { const fx = $('#goalfx'); fx.classList.remove('on'); void fx.offsetWidth; fx.classList.add('on'); } break;
    case 'injury': if (m.teams[e.ti].human || m.teams[e.ti].coach) toast(`${e.name} est blessé. Fais un changement depuis la pause.`, 3500); break;
    case 'call': say('Tu demandes le ballon !', ''); break;
    case 'userIn': toast(`${e.name} entre en jeu !`, 3000); break;
    case 'shout': {
      const t = m.teams[e.ti];
      if (e.by === 'coach') {
        const tg = e.target ? m.players.find(p => p.id === e.target && p.ti === e.ti) : null;
        say(`📣 ${tg ? tg.name + ', ' : ''}${e.txt}${tg ? '' : ` · ${e.n}/${e.of} joueurs ont entendu`}`, 'shout');
        markHeard(e);
      } else if (t.hasUser && !t.human && !t.coach) {
        say(`Ton coach : « ${e.txt} »`, '');
        if (S.coachVoice) speak(e.txt, { volume: .6, pitch: .75, interrupt: false });
      }
      break;
    }
    case 'whistle': if (e.n === 3) audio.roar(.5, 2); break;
    case 'yell': {
      // le gardien crie : petite bulle discrète en haut de l'écran
      const f = $('#yell'); if (!f) break;
      f.textContent = `🧤 ${e.name} : « ${e.txt} »`; f.hidden = false; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
      clearTimeout(f._t); f._t = setTimeout(() => { f.hidden = true; }, 1400);
      break;
    }
    case 'trophy': {
      const el = $('#trophyBox'); if (!el) break;
      if (e.st === 'lift') {
        el.innerHTML = `<div class="tr-cup">🏆</div><div class="tr-t">${G.m.cer?.kind === 'league' ? 'CHAMPIONS !' : 'VAINQUEURS !'}</div><div class="tr-s">${esc(e.team || '')} · ${esc(e.name || '')}</div><div class="tr-h">${isTouch() ? 'Touche pour continuer' : 'Une touche pour continuer'}</div>`;
        el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
      } else if (e.st === 'end') el.hidden = true;
      break;
    }
    case 'var': {
      const el = $('#varBox'); if (!el) break;
      if (e.st === 'check') {
        el.className = 'varbox';
        el.innerHTML = `<b class="vtag">VAR</b><div><div class="vt">Vérification en cours</div><div class="vs">${e.kind === 'off' ? 'Possible hors-jeu de ' + esc(e.name || '') : 'Faute dans la surface ?'}<span class="vdots"><i>.</i><i>.</i><i>.</i></span></div></div>`;
      } else {
        const good = e.kind === 'off' ? e.res === 'ok' : !e.changed;
        el.className = 'varbox ' + (e.kind === 'off' ? (e.res === 'no' ? 'no' : 'ok') : 'ok');
        const t = e.kind === 'off' ? (e.res === 'no' ? 'BUT REFUSÉ' : 'BUT VALIDÉ') : e.res === 'pen' ? 'PENALTY' : 'COUP FRANC';
        const sub = e.kind === 'off' ? (e.res === 'no' ? `Hors-jeu de ${esc(e.name || '')} · ${e.cm} cm` : `En jeu · ${e.cm} cm`) : (e.changed ? 'Décision corrigée' : 'Décision confirmée');
        el.innerHTML = `<b class="vtag">VAR</b><div><div class="vt">${t}</div><div class="vs">${sub}</div></div>`;
        void good;
      }
      el.hidden = false;
      break;
    }
    case 'kickfb': {
      // frappe chronométrée : retour immédiat
      const f = $('#kflash'); f.textContent = e.txt; f.className = 'kflash ' + (e.q === 'parfait' ? 'g' : e.q === 'bien' ? 'y' : 'r'); f.hidden = false;
      clearTimeout(f._t); f._t = setTimeout(() => { f.hidden = true; }, 1300);
      break;
    }
  }
}
function say(txt, kind) {
  const el = $('#say');
  el.textContent = txt; el.className = 'say on' + (kind === 'goal' ? ' goal' : '');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), kind === 'goal' ? 3500 : kind === 'big' ? 3000 : 2200);
}

// ---------- tableau de score, repère, radar, boutons ----------
const LBL = {
  att: { shoot: 'TIR', pass: 'PASSE', through: 'PROF.', lob: 'CENTRE', sprint: 'SPRINT', skill: 'GESTE' },
  def: { shoot: 'TACLE', pass: 'CHANGER', through: 'PRESSING', lob: 'GLISSÉ', sprint: 'SPRINT', skill: 'CONTENIR' },
  proMate: { shoot: 'TIR', pass: 'DEMANDE', through: 'APPEL', lob: 'CENTRE', sprint: 'SPRINT', skill: 'GESTE' },
  proDef: { shoot: 'TACLE', pass: '·', through: '·', lob: 'GLISSÉ', sprint: 'SPRINT', skill: 'CONTENIR' },
  so: { shoot: 'TIR', pass: '·', through: '·', lob: 'PIQUÉ', sprint: '·', skill: '·' },
  fk: { shoot: 'TIR', pass: 'COURT', through: 'PROF.', lob: 'CENTRE', sprint: '·', skill: 'EFFET' },
  pen: { shoot: 'TIR', pass: '·', through: '·', lob: 'PIQUÉ', sprint: '·', skill: '·' },
  gk: { shoot: 'PLONGER', pass: 'PLONGER', through: 'PLONGER', lob: 'PLONGER', sprint: '·', skill: '·' }
};
const BTN_IDS = { shoot: 'bShoot', pass: 'bPass', through: 'bThrough', lob: 'bLob', sprint: 'bSprint', skill: 'bSkill' };
function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $('#' + id).textContent = v; } }
// panneau des coups francs directs et des penaltys : effet, puissance, sang-froid
// vent ressenti par le tireur : flèche relative à la direction du but (↑ dans le dos, ↓ de face, ← → de côté)
function windTxt(m, aim) {
  const w = m.wx; if (!w) return '';
  const v = Math.hypot(w.wx, w.wy); if (v < 1.5) return '';
  let rel = Math.atan2(w.wy, w.wx) - aim; rel = ((rel % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  return ' · vent ' + '↑↖←↙↓↘→↗'[Math.round(rel / (Math.PI / 4)) % 8] + ' ' + Math.round(v * 3.6) + ' km/h';
}
function kickPanel(m) {
  const el = $('#kickp'), sp = m.sp, kk = sp?.kk;
  const on = kk && (m.phase === 'setpiece' || m.phase === 'shootout') && m.userOf(sp.taker) && kk.st !== 'done' && !(m.phase === 'setpiece' && !sp.ready);
  // le mini-terrain cacherait l'anneau autour du ballon
  const hideRadar = m.phase === 'var' || m.phase === 'trophy' || !!(kk && kk.st !== 'done' && (m.phase === 'setpiece' || m.phase === 'shootout'));
  if (hudCache.kRad !== hideRadar) { hudCache.kRad = hideRadar; $('#radar').style.visibility = hideRadar ? 'hidden' : ''; }
  if (!on) { if (!el.hidden) el.hidden = true; return; }
  el.hidden = false;
  const fk = kk.kind === 'fk';
  const title = (fk ? 'Coup franc · ' + Math.round(Math.hypot(kk.gx - sp.x, sp.y)) + ' m' : 'Penalty') + (fk ? windTxt(m, Math.atan2(-sp.y, kk.gx - sp.x)) : '');
  if (el._t !== title) { el._t = title; $('#kT').textContent = title; }
  $('#kBall').hidden = !fk;
  if (fk) { const R = $('#kBall').clientWidth * .36; $('#kDot').style.transform = `translate(${(kk.cx * R).toFixed(1)}px, ${(-kk.cy * R).toFixed(1)}px)`; }
  const et = fk ? effectName(kk) : kk.chip ? 'Frappe piquée' : '';
  if (el._e !== et) { el._e = et; $('#kE').textContent = et; }
  $('#kPow').style.width = Math.round((kk.st === 'aim' ? 0 : kk.pow) * 100) + '%';
  let fb = '', cls = '';
  if (!fk) {
    if (kk.st === 'aim') { const v = kk.ring; fb = v < .15 ? 'Sang-froid : MAINTENANT' : 'Sang-froid'; cls = v < .15 ? 'g' : v < .4 ? 'y' : ''; }
    else { fb = 'Sang-froid : ' + (kk.fb || 'moyen'); cls = kk.fb === 'parfait' ? 'g' : kk.fb === 'bien' ? 'y' : 'r'; }
  } else if (kk.st === 'run') { fb = 'TIR au contact !'; cls = 'y'; }
  const k2 = fb + cls;
  if (el._f !== k2) { el._f = k2; const f = $('#kFb'); f.textContent = fb; f.className = 'kfb ' + cls; }
}
function hud(dt) {
  const m = G.m, t0 = m.teams[0], t1 = m.teams[1];
  drawHeard();
  setText('hS', t0.score + ' - ' + t1.score);
  setText('hT', m.shoot ? 'TAB ' + m.shoot.sc[0] + '-' + m.shoot.sc[1] : m.clockText());
  const rep = m.phase === 'replay';
  const incS = m.phase === 'incident' && m.inc && !m.inc.quick && m.inc.t > .8 && !G.overlay;
  const repK = rep ? 'r' : incS ? 'i' : '';
  if (hudCache.rep !== repK) { hudCache.rep = repK; $('#rep').hidden = !repK; $('#rep').textContent = (rep ? 'RALENTI' : 'ARBITRAGE') + (isTouch() ? ' · touche pour passer' : ' · une touche pour passer'); }
  // repères des joueurs humains
  const multi = m.users.length > 1;
  m.users.forEach((u, i) => {
    const tg = G.tags[i]; if (!tg) return;
    const c = u.ctrl;
    const show = c && !c.sent && !rep && (m.phase === 'play' || m.phase === 'setpiece' || m.phase === 'pre');
    if (!show) { if (!tg.el.hidden) tg.el.hidden = true; return; }
    const p = G.r.project(c.x, c.y, G.r.kind === '3d' ? 2.35 : 0);
    if (!p.on) { tg.el.hidden = true; return; }
    tg.el.hidden = false;
    tg.el.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y + (G.r.kind === '3d' ? 0 : -18))}px) translate(-50%, -100%)`;
    const txt = c.num + ' ' + c.name;
    if (tg.last !== txt) { tg.last = txt; tg.n.textContent = txt; }
    tg.st.style.width = Math.round(c.st * 100) + '%';
    const ch = u.charge;
    if (ch) { tg.cw.hidden = false; tg.c.style.width = Math.round(Math.min(1, ch.t / (ch.b === 'shoot' ? 1.05 : .9)) * 100) + '%'; }
    else if (!tg.cw.hidden) tg.cw.hidden = true;
  });
  kickPanel(m);
  { const vb = $('#varBox'); if (vb && !vb.hidden && m.phase !== 'var') vb.hidden = true; }
  // indications de coups de pied arrêtés
  let hint = '';
  const tku = m.phase === 'setpiece' && m.sp && m.sp.ready ? m.userOf(m.sp.taker) : null;
  if (tku) {
    const dev = input.players[m.users.indexOf(tku)]?.dev || 'auto';
    const T = isTouch() && (dev === 'touch' || dev === 'auto') || (dev !== 'auto' && dev !== 'kb');
    hint = {
      kickoff: T ? 'Coup d\'envoi : PASSE' : 'Coup d\'envoi : S (passe)',
      corner: T ? 'Corner : vise avec le joystick, CENTRE pour envoyer' : 'Corner : vise avec les flèches, A pour centrer',
      freekick: m.sp.kk ? (T ? 'Joystick : viser · GESTE + joystick : effet · maintiens TIR : puissance, puis TIR au contact · PASSE : jouer court' : 'Flèches : viser · F + flèches : effet · maintiens D : puissance, puis D au contact · S : jouer court')
        : (T ? 'Coup franc : TIR pour frapper, PASSE pour jouer court' : 'Coup franc : D pour frapper, S pour jouer court'),
      penalty: T ? 'Penalty : vise avec le joystick, appuie sur TIR quand l\'anneau est petit, maintiens pour la puissance · CENTRE : piqué' : 'Penalty : vise avec les flèches, appuie sur D quand l\'anneau est petit, maintiens pour la puissance · A : piqué',
      throw: T ? 'Touche : PASSE' : 'Touche : S',
      goalkick: T ? 'Six mètres : PASSE courte ou CENTRE long' : 'Six mètres : S court ou A long'
    }[m.sp.type] || '';
    if (multi && hint) hint = tku.name + ' · ' + hint;
  } else if (m.phase === 'shootout' && m.shoot && m.shoot.state === 'aim') {
    const su = m.userOf(m.shoot.tk), gu = m.userOf(m.shoot.gk);
    if (su) hint = (multi ? su.name + ' · ' : '') + 'Tir au but : vise, appuie sur TIR quand l\'anneau est petit, maintiens pour la puissance';
    else if (gu) hint = (multi ? gu.name + ' · ' : '') + 'Gardien : décale-toi avec le joystick, penche-le et appuie sur un bouton pour plonger (pas trop tôt !)';
  } else if (m.phase === 'setpiece' && m.sp?.kk?.kind === 'pen' && m.users.some(u => u.mode === 'team' && u.side !== m.sp.ti)) {
    hint = 'Penalty adverse : décale-toi avec le joystick, penche-le et appuie sur un bouton pour plonger (pas trop tôt !)';
  }
  if (hudCache.hint !== hint) { hudCache.hint = hint; const h = $('#hint'); if (hint) { clearTimeout(h._t); h.textContent = hint; h.hidden = false; } else if (!h._t || h.textContent.length < 90) h.hidden = true; }
  // libellés des boutons tactiles selon la situation
  const tu = m.users[input.touchIndex()];
  if (isTouch() && tu) {
    const own = m.ball.owner, hs = tu.side;
    let set;
    const kk = (m.phase === 'setpiece' || m.phase === 'shootout') && m.sp?.kk;
    if (kk && m.userOf(m.sp.taker) === tu) set = kk.kind === 'fk' ? 'fk' : 'pen';
    else if (kk && kk.kind === 'pen' && kk.gk && m.userOf(kk.gk) === tu) set = 'gk';
    else if (m.phase === 'shootout') set = 'so';
    else if (tu.mode === 'pro') set = own && own.ti !== hs ? 'proDef' : own && own !== tu.ctrl ? 'proMate' : 'att';
    else set = (own ? own.ti === hs : (m.ball.last ? m.ball.last.ti === hs : true)) || m.phase === 'setpiece' ? 'att' : 'def';
    if (hudCache.btn !== set) { hudCache.btn = set; for (const k in BTN_IDS) $('#' + BTN_IDS[k]).textContent = LBL[set][k]; }
  }
  // radar
  G.radarT = (G.radarT || 0) + 1;
  if (G.radarT % 2 === 0) radar();
}
function radar() {
  const cv = $('#radar'), g = cv.getContext('2d'), W = cv.width, H = cv.height, m = G.m;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2;
  g.strokeRect(3, 3, W - 6, H - 6);
  g.beginPath(); g.moveTo(W / 2, 3); g.lineTo(W / 2, H - 3); g.stroke();
  g.beginPath(); g.arc(W / 2, H / 2, H * .13, 0, Math.PI * 2); g.stroke();
  const bw = W * .16, bh = H * .59;
  g.strokeRect(3, (H - bh) / 2, bw, bh); g.strokeRect(W - 3 - bw, (H - bh) / 2, bw, bh);
  const V = m.viewState();
  const X = x => (x + PITCH.HL) / PITCH.L * (W - 6) + 3, Y = y => (PITCH.HW - y) / PITCH.W * (H - 6) + 3;
  for (const p of V.players) {
    if (p.sent) continue;
    const t = m.teams[p.ti];
    g.fillStyle = t.kit.s;
    const ui = p.ctrl ? m.users.findIndex(u => u.ctrl && u.ctrl.id === p.id && u.side === p.ti) : -1;
    g.beginPath(); g.arc(X(p.x), Y(p.y), ui >= 0 ? 8 : 6, 0, Math.PI * 2); g.fill();
    g.lineWidth = ui >= 0 ? 3 : 1.5; g.strokeStyle = ui >= 0 ? (m.users.length > 1 ? USER_COLORS[ui] : '#ffe14d') : (hexLum(t.kit.s) > .6 ? '#222' : '#fff'); g.stroke();
  }
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2;
  g.beginPath(); g.arc(X(V.ball.x), Y(V.ball.y), 5, 0, Math.PI * 2); g.fill(); g.stroke();
}

// ---------- pause ----------
function pauseMenu() {
  if (!G || G.ended) return;
  G.paused = true;
  audio.ambience(false);
  G.comm?.stop();
  const m = G.m, sides = humanSides(m);
  modal(`<h2>Pause</h2>
    <p class="mut num">${esc(m.teams[0].name)} ${m.teams[0].score} - ${m.teams[1].score} ${esc(m.teams[1].name)} · ${esc(m.clockText())}</p>
    <div class="col" style="margin-top:12px">
      <button class="btn pri" data-act="resume" autofocus>Reprendre</button>
      ${sides.map(i => `<div class="row"><button class="btn sp" data-act="tac" data-arg="${i}">Tactique${sides.length > 1 ? ' ' + esc(m.teams[i].short) : ''}</button><button class="btn sp" data-act="subs" data-arg="${i}">Remplacements${sides.length > 1 ? ' ' + esc(m.teams[i].short) : ''} (${m.teams[i].subsLeft})</button></div>`).join('')}
      <div class="card"><h3>Caméra</h3>${seg('cam', [['auto', 'Auto'], ['tv', 'Télé'], ['proche', 'Proche'], ['large', 'Large'], ['derriere', 'Derrière'], ['pro', 'Joueur']], S.cam)}
        <div class="row w" style="margin-top:10px"><span class="mut sm">Son</span>${seg('snd', [['1', 'Activé'], ['0', 'Coupé']], S.sound ? '1' : '0')}</div>
        <div class="row w" style="margin-top:10px"><span class="mut sm">Images/s</span>${seg('fps', [['1', 'Afficher'], ['0', 'Masquer']], S.fps ? '1' : '0')}</div>
        <div class="row w" style="margin-top:10px"><span class="mut sm">Commentaire</span>${seg('comm', [['1', 'Oui'], ['0', 'Non']], S.comm !== false ? '1' : '0')}</div>
        <div class="row w" style="margin-top:10px"><span class="mut sm">Aide pour aller au ballon</span>${seg('chase', [['0', 'Aucune'], ['1', 'Normale'], ['2', 'Forte']], String(m.chase))}</div></div>
      <div class="row"><button class="btn sp" data-act="help">Commandes</button>${canFullscreen() && !isStandalone() ? `<button class="btn sp" data-act="fs">${isFullscreen() ? 'Quitter le plein écran' : 'Plein écran'}</button>` : ''}</div>
      <button class="btn ghost" data-act="quit">${G.ctx.kind === 'career' ? 'Abandonner (le reste du match est simulé)' : 'Quitter le match'}</button>
    </div>`, {
    dismiss: false,
    acts: {
      resume: resumeGame,
      tac: v => { const i = +v; tacticsModal(m.teams[i].tac, tac => { m.setTactics(i, tac); if (i === m.hs) G.ctx.onTactics?.(tac); }, pauseMenu); },
      subs: v => subsModal(pauseMenu, +v),
      cam: v => { S.cam = v; saveSettings(); G.r.setCamera(camFor(m)); pauseMenu(); },
      snd: v => { S.sound = v === '1'; saveSettings(); audio.setOn(S.sound); if (G.comm) G.comm.mute = !S.sound; pauseMenu(); },
      comm: v => { S.comm = v === '1'; saveSettings(); G.comm?.setOn(S.comm); pauseMenu(); },
      chase: v => { S.chase = +v; saveSettings(); m.chase = +v; pauseMenu(); },
      fps: v => { S.fps = v === '1'; saveSettings(); fpsMeter(0, true); pauseMenu(); },
      help: () => helpModal(pauseMenu),
      fs: async () => { await toggleFullscreen(); setTimeout(pauseMenu, 300); },
      quit: async () => {
        const ok = await confirmBox('Quitter le match ?', G.ctx.kind === 'career' ? 'La fin du match sera simulée à partir du score actuel.' : 'Le match sera perdu.', 'Quitter');
        if (!ok) { pauseMenu(); return; }
        const gm = G.m, ctx = G.ctx;
        endMatchView();
        ctx.onQuit?.(gm);
      }
    }
  });
}
function resumeGame() {
  if (!G) return;
  closeModal(); G.paused = false; input.clear(); audio.ambience(true);
}
$('#pauseBtn').addEventListener('click', () => { if (G && !G.paused && !G.overlay) pauseMenu(); });

// noms des boutons selon la manette : Xbox, Switch, PlayStation
const PAD_ROWS = [
  ['A', 'B', '✕', 'Passe', 'Changer de joueur'],
  ['B', 'A', '○', 'Tir', 'Tacle debout : il se fend sur le ballon (jusqu\'à 2-3 m). De face c\'est le plus sûr, dans le dos ça peut siffler'],
  ['X', 'Y', '□', 'Centre / lob', 'Tacle glissé : il vise tout seul le ballon devant lui, plus loin mais plus risqué'],
  ['Y', 'X', '△', 'Passe en profondeur', 'Pressing d\'un coéquipier'],
  ['RT', 'ZR', 'R2', 'Sprint', 'Sprint'],
  ['LT · RB', 'ZL · R', 'L2 · R1', 'Geste technique', 'Contenir (rester face au porteur)'],
  ['LB', 'L', 'L1', 'Changer de joueur', 'Changer de joueur'],
  ['Start', '+', 'Options', 'Pause', 'Pause']
];
function padTable() {
  const k = input.padKind();
  const col = (i, n) => `<th${k === ['xbox', 'nin', 'ps'][i] ? ' class="on"' : ''}>${n}</th>`;
  return `<table class="sm pad"><thead><tr>${col(0, 'Xbox')}${col(1, 'Switch')}${col(2, 'PS')}<th>Attaque</th><th>Défense</th></tr></thead><tbody>
    ${PAD_ROWS.map(r => `<tr><td><span class="kbd">${r[0]}</span></td><td><span class="kbd">${r[1]}</span></td><td><span class="kbd">${r[2]}</span></td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table>`;
}
export function helpModal(back) {
  modal(`<h2>Commandes</h2>
  <div class="grid">
   <div class="card"><h3>Écran tactile</h3><p class="sm">Joystick à gauche (il apparaît où tu poses le pouce). Boutons à droite : leur rôle change selon que ton équipe a le ballon ou défend. Maintiens un bouton pour doser la puissance d'une passe ou d'un tir, relâche pour frapper.</p></div>
   <div class="card"><h3>Clavier</h3><table class="sm"><tbody>
    <tr><td><span class="kbd">← ↑ → ↓</span></td><td>Bouger</td></tr>
    <tr><td><span class="kbd">S</span> / <span class="kbd">X</span></td><td>Passe · en défense : changer de joueur</td></tr>
    <tr><td><span class="kbd">D</span> / <span class="kbd">Espace</span></td><td>Tir · en défense : tacle debout</td></tr>
    <tr><td><span class="kbd">W</span></td><td>Passe en profondeur · en défense : pressing</td></tr>
    <tr><td><span class="kbd">A</span></td><td>Centre / lob · en défense : tacle glissé</td></tr>
    <tr><td><span class="kbd">E</span> / <span class="kbd">Maj</span></td><td>Sprint</td></tr>
    <tr><td><span class="kbd">F</span> / <span class="kbd">C</span></td><td>Geste technique (avec une direction) · en défense : contenir</td></tr>
    <tr><td><span class="kbd">Q</span></td><td>Changer de joueur</td></tr>
    <tr><td><span class="kbd">Échap</span> / <span class="kbd">P</span></td><td>Pause</td></tr></tbody></table>
    <p class="xs mut">Les touches suivent leur position physique : même placement sur AZERTY et QWERTY (Z, Q, A selon ton clavier).</p></div>
   <div class="card"><h3>Manette (disposition classique)</h3>${padTable()}
    <p class="xs mut">Une manette par joueur, jusqu'à 4. Si A et B sont inversés sur ta manette, change « Boutons de la manette » dans les réglages.</p></div>
   <div class="card"><h3>Clavier à deux</h3><table class="sm"><tbody>
    <tr><td>Joueur de gauche</td><td><span class="kbd">Z Q S D</span> bouger · <span class="kbd">C</span> passe · <span class="kbd">V</span> tir · <span class="kbd">F</span> profondeur · <span class="kbd">R</span> centre · <span class="kbd">Maj</span> sprint · <span class="kbd">E</span> geste · <span class="kbd">A</span> changer</td></tr>
    <tr><td>Joueur de droite</td><td><span class="kbd">Flèches</span> bouger · <span class="kbd">K</span> passe · <span class="kbd">L</span> tir · <span class="kbd">O</span> profondeur · <span class="kbd">I</span> centre · <span class="kbd">Maj droite</span> sprint · <span class="kbd">J</span> geste · <span class="kbd">U</span> changer (ou pavé numérique)</td></tr></tbody></table></div>
   <div class="card"><h3>Arbitre et cartons</h3><p class="sm">Mêmes règles que dans le vrai foot : un jaune, puis un deuxième jaune dans le même match = rouge et expulsion. Rouge direct pour un tacle très dangereux ou une occasion nette annulée par une faute. Après une faute, il peut y avoir des contestations, des face-à-face ou une échauffourée, avec d'autres cartons à la clé. Une touche passe la scène.</p>
    <p class="sm">Si c'est ton joueur qui est sanctionné, tu peux répondre à l'arbitre : une réponse toute prête (touches 1 à 5, ou les boutons de la manette), ta propre phrase écrite, ou au micro. Des excuses peuvent l'adoucir ; contester peut te coûter un jaune, l'insulter un rouge.</p>
    <p class="xs mut">En carrière : 5 jaunes = 1 match de suspension ; rouge après deux jaunes = 1 match ; rouge direct = 1 ou 2 ; propos envers l'arbitre = 2 ; geste violent = 3. Tout se règle dans Réglages.</p></div>
   <div class="card"><h3>Consignes du coach</h3><p class="sm">Quand tu diriges l'équipe ou que tu es coach sur le banc : bouton 📣 ou touches 1 à 8 (Plus vite, Pressez, Centrez, Frappez, Calmez le jeu, Remontez, Repliez-vous, Allez). Avec le micro activé dans les réglages : touche H ou bouton 🎤, puis crie ta consigne (« Allez, plus vite ! », « Ryan, remonte ! »). Les joueurs loin du banc entendent moins bien, surtout quand le stade gronde, et si tu cries sans arrêt ils écoutent de moins en moins.</p></div>
   <div class="card"><h3>Astuces</h3><p class="sm">Tir + geste pendant la charge : frappe enroulée. Centre + geste : lob piqué. Geste vers l'avant : crochet long. Geste vers l'arrière : retrait. Geste sur le côté : crochet. Geste sans direction : roulette.</p></div>
  </div>
  <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn pri" data-act="ok">OK</button></div>`, { wide: true, acts: { ok: () => back ? back() : closeModal() }, onClose: () => { } });
}

// ---------- tactique (partagée avec la carrière) ----------
const MENT = [['-2', 'Bus garé'], ['-1', 'Défensif'], ['0', 'Équilibré'], ['1', 'Offensif'], ['2', 'Tout pour l\'attaque']];
const SLIDERS = [['pressing', 'Pressing', 'Attentiste', 'Étouffant'], ['line', 'Ligne défensive', 'Basse', 'Haute'], ['width', 'Largeur', 'Resserré', 'Large'], ['tempo', 'Rythme', 'Patient', 'Rapide'], ['direct', 'Style de passe', 'Court', 'Direct']];
export function tacticsHTML(tac) {
  return `<div class="col">
   <div><div class="mut sm" style="margin-bottom:6px">Formation</div>${seg('form', FORMATION_LIST.map(f => [f, f]), tac.formation)}</div>
   <div><div class="mut sm" style="margin-bottom:6px">Mentalité</div>${seg('ment', MENT, String(tac.mentality || 0))}</div>
   ${SLIDERS.map(([k, n, lo, hi]) => `<label class="f">${n} <input type="range" min="0" max="100" step="5" value="${tac[k] ?? 50}" data-in="sl" data-arg="${k}" aria-label="${n}"><span class="row xs"><span>${lo}</span><span class="sp"></span><span>${hi}</span></span></label>`).join('')}
  </div>`;
}
export function tacticsActs(tac, rerender, onChange) {
  return {
    form: v => { tac.formation = v; onChange(tac); rerender(); },
    ment: v => { tac.mentality = +v; onChange(tac); rerender(); },
    sl: (k, el) => { tac[k] = +el.value; onChange(tac); }
  };
}
function tacticsModal(cur, apply, back) {
  const tac = { ...cur };
  const draw = () => modal(`<h2>Tactique</h2>${tacticsHTML(tac)}<div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok">Valider</button></div>`,
    { dismiss: false, acts: { ...tacticsActs(tac, draw, () => { }), ok: () => { apply(tac); back(); } } });
  draw();
}

// ---------- remplacements pendant le match ----------
function subsModal(back, side) {
  const m = G.m, si = side ?? m.hs, t = m.teams[si];
  let out = -1, inn = -1;
  const draw = () => {
    modal(`<h2>Remplacements</h2><p class="mut sm">${t.subsLeft} changement${t.subsLeft > 1 ? 's' : ''} restant${t.subsLeft > 1 ? 's' : ''}. Touche un joueur sur le terrain puis un remplaçant.</p>
     <div class="grid" style="margin-top:8px">
      <div><h3 style="margin-bottom:6px">Sur le terrain</h3><div class="list">${t.pl.map((p, i) => p.sent ? '' : `<button class="li${out === i ? ' sel' : ''}" data-act="out" data-arg="${i}"><span class="pos">${esc(p.role)}</span><span class="sp">${esc(p.num + ' ' + p.name)}${p.inj ? ' <span class="chip bad">Blessé</span>' : ''}${p.yc ? ' <span class="chip y">Averti</span>' : ''}</span><span style="width:70px">${miniBar(p.st * 100)}</span></button>`).join('')}</div></div>
      <div><h3 style="margin-bottom:6px">Banc</h3><div class="list">${t.bench.length ? t.bench.map((p, i) => `<button class="li${inn === i ? ' sel' : ''}" data-act="inn" data-arg="${i}"><span class="pos">${esc(p.pos)}</span><span class="sp">${esc((p.num || '') + ' ' + p.ln)}</span><b class="ovr" style="font-size:18px">${ovrOf(p)}</b></button>`).join('') : '<p class="mut">Plus personne sur le banc.</p>'}</div></div>
     </div>
     <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn ghost" data-act="back">Retour</button><button class="btn pri" data-act="ok" ${out < 0 || inn < 0 || t.subsLeft <= 0 ? 'disabled' : ''}>Faire entrer</button></div>`,
      { wide: true, dismiss: false, acts: { out: v => { out = +v; draw(); }, inn: v => { inn = +v; draw(); }, back, ok: () => { if (m.substitute(si, out, inn)) { out = inn = -1; } draw(); } } });
  };
  draw();
}
const miniBar = v => `<div class="bar ${v < 35 ? 'r' : v < 65 ? 'y' : ''}"><i style="width:${Math.max(0, Math.min(100, v))}%"></i></div>`;

// ---------- mi-temps ----------
function statsHTML(m, r) {
  const s0 = r.stats[0], s1 = r.stats[1];
  const row = (n, a, b, fa = a, fb = b) => { const tot = (+a + +b) || 1; return `<div class="stat"><b class="num">${fa}</b><div><div class="xs mut c">${n}</div><div class="l"><i style="width:${a / tot * 100}%;background:${m.teams[0].kit.s}"></i><i style="width:${b / tot * 100}%;background:${m.teams[1].kit.s}"></i></div></div><b class="num" style="text-align:right">${fb}</b></div>`; };
  return `<div class="stats2">${row('Possession', s0.poss, s1.poss, s0.poss + ' %', s1.poss + ' %')}${row('Tirs', s0.sh, s1.sh)}${row('Tirs cadrés', s0.sot, s1.sot)}${row('Buts attendus (xG)', s0.xg, s1.xg, fr1(s0.xg), fr1(s1.xg))}${row('Passes réussies', s0.pc, s1.pc)}${row('Fautes', s0.fo, s1.fo)}${row('Corners', s0.co, s1.co)}</div>`;
}
function scoreHead(m, r) {
  const t0 = m.teams[0], t1 = m.teams[1];
  const sc = g => g.map(x => `${esc(x.name || '?')} ${x.min}'${x.pen ? ' (pen.)' : ''}`).join(', ');
  return `<div class="vs" style="margin:6px 0 12px"><div><b>${esc(t0.name)}</b><div class="xs mut">${sc(r.goals.filter(g => g.ti === 0))}</div></div><div class="x num">${r.score[0]} - ${r.score[1]}${r.shoot ? `<div class="xs mut">TAB ${r.shoot[0]}-${r.shoot[1]}</div>` : ''}</div><div><b>${esc(t1.name)}</b><div class="xs mut">${sc(r.goals.filter(g => g.ti === 1))}</div></div></div>`;
}
function halfTime() {
  const m = G.m; G.overlay = true; audio.ambience(false);
  const plan = lockerPlan(m, G.ctx);
  if (plan) return lockerRoom(plan);
  const r = m.result(), sides = humanSides(m);
  const title = m.extra ? (m.half === 3 && m.ht > 0 ? 'Mi-temps de la prolongation' : 'Prolongation') : 'Mi-temps';
  const draw = () => modal(`<h2>${title}</h2>${scoreHead(m, r)}${statsHTML(m, r)}
    <div class="row w" style="margin-top:14px">${sides.map(i => `<button class="btn" data-act="tac" data-arg="${i}">Tactique${sides.length > 1 ? ' ' + esc(m.teams[i].short) : ''}</button><button class="btn" data-act="subs" data-arg="${i}">Remplacements${sides.length > 1 ? ' ' + esc(m.teams[i].short) : ''} (${m.teams[i].subsLeft})</button>`).join('')}<span class="sp"></span><button class="btn pri" data-act="go" autofocus>Reprendre</button></div>`,
    { dismiss: false, acts: { go: () => { closeModal(); m.resume(); G.overlay = false; input.clear(); audio.ambience(true); }, tac: v => { const i = +v; tacticsModal(m.teams[i].tac, tac => { m.setTactics(i, tac); if (i === m.hs) G.ctx.onTactics?.(tac); }, draw); }, subs: v => subsModal(draw, +v) } });
  draw();
}

// vestiaire : causerie, tactique et changements, puis retour sur le terrain
function lockerRoom(plan) {
  const g = G, m = g.m, side = plan.side;
  g.cine = true;
  openLocker({
    m, r: g.r, ctx: g.ctx, plan,
    openTac: back => tacticsModal(m.teams[side].tac, tac => { m.setTactics(side, tac); if (side === m.hs) g.ctx.onTactics?.(tac); }, () => { closeModal(); back(); }),
    openSubs: back => subsModal(() => { closeModal(); back(); }, side),
    openStats: back => { const r = m.result(); modal(`<h2>Première mi-temps</h2>${scoreHead(m, r)}${statsHTML(m, r)}<div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok" autofocus>OK</button></div>`, { dismiss: false, acts: { ok: () => { closeModal(); back(); } } }); },
    onDone: () => {
      if (G !== g) return;
      closeModal();
      g.cine = false;
      $('#hud').hidden = false;
      $('#touch').hidden = !(isTouch() && input.usesTouch() && m.users.length);
      m.resume(); g.overlay = false; input.clear(); audio.ambience(true);
    }
  });
}

// ---------- fin du match ----------
function fullTime() {
  const m = G.m; G.overlay = true; G.ended = true; audio.ambience(false);
  const r = m.result();
  const motm = r.players.find(p => p.id === r.motm);
  const best = ti => r.players.filter(p => p.ti === ti && p.min > 0).sort((a, b) => b.r - a.r);
  const meIds = G.ctx.meIds || [G.ctx.meId];
  const list = ti => best(ti).map(p => `<tr${meIds.includes(p.id) ? ' class="me"' : ''}><td><span class="pos">${esc(p.pos)}</span></td><td>${esc(p.name)}${p.g ? ' ' + '⚽'.repeat(Math.min(p.g, 4)) : ''}${p.a ? ` <span class="xs mut">${p.a} p.d.</span>` : ''}</td><td class="num" style="text-align:right"><b style="color:${p.r >= 8 ? 'var(--acc2)' : p.r >= 7 ? 'var(--ok)' : p.r < 6 ? 'var(--bad)' : 'inherit'}">${fr1(p.r)}</b></td></tr>`).join('');
  modal(`<h2>Fin du match</h2>${scoreHead(m, r)}
   ${motm ? `<p class="c"><span class="chip acc">Homme du match</span> <b>${esc(motm.name)}</b> <span class="mut">(${fr1(motm.r)})</span></p>` : ''}
   <div class="grid" style="margin-top:10px"><div class="card">${statsHTML(m, r)}</div>
   <div class="card"><div class="grid" style="grid-template-columns:1fr 1fr;gap:8px"><div><h3 style="font-size:17px">${esc(m.teams[0].short)}</h3><table><tbody>${list(0)}</tbody></table></div><div><h3 style="font-size:17px">${esc(m.teams[1].short)}</h3><table><tbody>${list(1)}</tbody></table></div></div></div></div>
   <div class="row" style="margin-top:14px;justify-content:flex-end">${G.ctx.kind === 'quick' ? '<button class="btn" data-act="again">Rejouer</button>' : ''}<button class="btn pri" data-act="go" autofocus>Continuer</button></div>`,
    { wide: true, dismiss: false, acts: { go: () => { const ctx = G.ctx; closeModal(); endMatchView(); ctx.onEnd?.(r, m); }, again: () => { const cfg = G.cfg, ctx = G.ctx; closeModal(); endMatchView(); startMatch({ ...cfg, seed: undefined }, ctx); } } });
}

export function matchRunning() { return !!G; }
window.__onzeDebug = () => G;
window.__onzeRend = () => rend;
export { DIFFS, bestEleven, POS_NAME, setActs, $$ };
