// Onze : déroulé d'un match à l'écran. Moteur graphique, boucle, tableau de score, pause, tactique,
// remplacements, mi-temps et résumé final. Sert aussi le match de démonstration derrière le menu.
import { Match, P as PITCH, DIFFS } from './engine.js';
import { Renderer2D } from './render2d.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { FORMATION_LIST, POS_NAME, bestEleven, hexLum, ovr as ovrOf } from './data.js';
import { S, $, $$, esc, fr1, modal, closeModal, modalOpen, toast, isTouch, autoQuality, seg, saveSettings, confirmBox, setActs } from './ui-kit.js';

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
  return m.mode === 'pro' ? 'pro' : 'tv';
}

// ---------- match de démonstration derrière le menu ----------
export async function startAttract(home, away) {
  if (G) return;
  const r = await getRenderer();
  const m = new Match({ home, away, halfLen: 200, control: { mode: 'none' }, replays: true, seed: (Math.random() * 1e9) | 0 });
  attract = { m, home, away };
  r.setMatch(m); r.setCamera(r.kind === '3d' ? 'tv' : 'tv');
}
export function stopAttract() { attract = null; }
export function stageIdle() { return !G && !attract; }

// ---------- boucle ----------
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, Math.max(0, (t - last) / 1000)); last = t;
  if (G) { try { tick(dt); } catch (e) { console.error(e); } }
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
  audio.init(); audio.setOn(S.sound);
  closeModal();
  const scr = $('#screen'); scr.innerHTML = ''; scr.hidden = true; scr.className = '';
  $('#boot').hidden = false; $('#boot').querySelector('p').textContent = 'Entrée des joueurs…';
  cfg.halfLen = cfg.halfLen || S.half * 60;
  cfg.difficulty = cfg.difficulty ?? S.diff;
  cfg.assist = cfg.assist ?? S.assist;
  cfg.autoSwitch = cfg.autoSwitch ?? S.autoSwitch;
  cfg.replays = cfg.replays ?? S.replays;
  const m = new Match(cfg);
  const r = await getRenderer();
  r.setMatch(m); r.setCamera(camFor(m));
  $('#boot').hidden = true;
  G = { m, r, ctx, cfg, paused: false, overlay: false, subT: 0, sayT: 0, t: 0, ended: false };
  window.__onzeMatch = true;
  input.clear();
  input.onPause = () => { if (!G) return; if (G.paused) resumeGame(); else if (!G.overlay) pauseMenu(); };
  if (!input.bound) { input.bindTouch($('#touch')); input.bound = true; }
  $('#hud').hidden = false;
  $('#touch').hidden = !isTouch();
  const t0 = m.teams[0], t1 = m.teams[1];
  $('#hN').textContent = t0.short; $('#aN').textContent = t1.short;
  $('#hC').style.background = t0.kit.s; $('#aC').style.background = t1.kit.s;
  hudCache = {};
  audio.ambience(true);
  if (!isTouch() && !S.seen) { showHint('Flèches : bouger · S passe · D tir · W profondeur · A centre · E sprint · F geste · Q changer · Échap pause', 7000); S.seen = true; saveSettings(); }
  else if (isTouch() && !S.seen) { showHint('Joystick à gauche, actions à droite. Maintiens pour doser la puissance.', 6000); S.seen = true; saveSettings(); }
}
function showHint(txt, ms) { const h = $('#hint'); h.textContent = txt; h.hidden = false; clearTimeout(h._t); h._t = setTimeout(() => { h.hidden = true; }, ms); }

export function endMatchView() {
  G = null; window.__onzeMatch = false;
  $('#hud').hidden = true; $('#touch').hidden = true;
  audio.ambience(false);
  input.onPause = null;
  const scr = $('#screen'); scr.hidden = false;
}

// ---------- une image ----------
const PLAY_PH = new Set(['play', 'setpiece', 'shootout', 'pre']);
function tick(dt) {
  const m = G.m;
  const running = !G.paused && !G.overlay;
  if (running) {
    const inp = input.poll();
    if (m.phase === 'replay') { for (const k in inp.taps) if (inp.taps[k]) { m.skipReplay(); break; } inp.taps = input.state.taps = {}; }
    else if (!PLAY_PH.has(m.phase)) inp.taps = input.state.taps = {};
    m.setInput(inp);
    m.step(dt);
    G.t += dt;
    G.subT += dt; if (G.subT > 4) { G.subT = 0; m.aiSubs(); }
    for (const e of m.events) onEvent(e);
    m.events.length = 0;
    if (m.phase === 'half' && !G.overlay) halfTime();
    else if (m.phase === 'end' && !G.overlay) fullTime();
  }
  G.r.render(running ? dt : 0);
  m.camYaw = G.r.camYaw;
  hud(dt);
}

function onEvent(e) {
  audio.event(e); G.r.onEvent(e);
  const m = G.m;
  switch (e.type) {
    case 'say': say(e.txt, e.kind); break;
    case 'goal': if (!e.so) { const fx = $('#goalfx'); fx.classList.remove('on'); void fx.offsetWidth; fx.classList.add('on'); } break;
    case 'injury': if (m.mode === 'team' && e.ti === m.hs) toast(`${e.name} est blessé. Fais un changement depuis la pause.`, 3500); break;
    case 'call': say('Tu demandes le ballon !', ''); break;
    case 'whistle': if (e.n === 3) audio.roar(.5, 2); break;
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
  so: { shoot: 'TIR', pass: '·', through: '·', lob: '·', sprint: '·', skill: '·' }
};
const BTN_IDS = { shoot: 'bShoot', pass: 'bPass', through: 'bThrough', lob: 'bLob', sprint: 'bSprint', skill: 'bSkill' };
function setText(id, v) { if (hudCache[id] !== v) { hudCache[id] = v; $('#' + id).textContent = v; } }
function hud(dt) {
  const m = G.m, t0 = m.teams[0], t1 = m.teams[1];
  setText('hS', t0.score + ' - ' + t1.score);
  setText('hT', m.shoot ? 'TAB ' + m.shoot.sc[0] + '-' + m.shoot.sc[1] : m.clockText());
  const rep = m.phase === 'replay';
  if (hudCache.rep !== rep) { hudCache.rep = rep; $('#rep').hidden = !rep; $('#rep').textContent = isTouch() ? 'RALENTI · touche pour passer' : 'RALENTI · une touche pour passer'; }
  // repère du joueur contrôlé
  const c = m.ctrl, tag = $('#tag');
  const showTag = c && !c.sent && !rep && (m.phase === 'play' || m.phase === 'setpiece' || m.phase === 'pre');
  if (showTag) {
    const p = G.r.project(c.x, c.y, G.r.kind === '3d' ? 2.35 : 0);
    const yOff = G.r.kind === '3d' ? 0 : -18;
    if (p.on) {
      tag.hidden = false;
      tag.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y + yOff)}px) translate(-50%, -100%)`;
      setText('tagN', c.num + ' ' + c.name);
      $('#tagS').style.width = Math.round(c.st * 100) + '%';
      const ch = m.charge;
      const cw = $('#tagCW');
      if (ch) { cw.hidden = false; $('#tagC').style.width = Math.round(Math.min(1, ch.t / (ch.b === 'shoot' ? 1.05 : .9)) * 100) + '%'; }
      else if (!cw.hidden) cw.hidden = true;
    } else tag.hidden = true;
  } else if (!tag.hidden) tag.hidden = true;
  // indications de coups de pied arrêtés
  let hint = '';
  if (m.phase === 'setpiece' && m.sp && m.sp.taker && m.sp.taker === m.ctrl && m.sp.ready) {
    const T = isTouch();
    hint = {
      kickoff: T ? 'Coup d\'envoi : PASSE' : 'Coup d\'envoi : S (passe)',
      corner: T ? 'Corner : vise avec le joystick, CENTRE pour envoyer' : 'Corner : vise avec les flèches, A pour centrer',
      freekick: T ? 'Coup franc : TIR pour frapper, PASSE pour jouer court' : 'Coup franc : D pour frapper, S pour jouer court',
      penalty: T ? 'Penalty : oriente le joystick, maintiens TIR pour doser' : 'Penalty : oriente avec les flèches, maintiens D pour doser',
      throw: T ? 'Touche : PASSE' : 'Touche : S',
      goalkick: T ? 'Six mètres : PASSE courte ou CENTRE long' : 'Six mètres : S court ou A long'
    }[m.sp.type] || '';
  } else if (m.phase === 'shootout' && m.shoot && m.shoot.state === 'aim') {
    const humanShoot = (m.mode === 'team' && m.shoot.ti === m.hs) || (m.mode === 'pro' && m.shoot.tk === m.ctrl);
    if (humanShoot) hint = 'Tir au but : oriente puis maintiens TIR pour doser';
    else if (m.mode === 'team') hint = 'Gardien : penche le joystick du côté où tu veux plonger';
  }
  if (hudCache.hint !== hint) { hudCache.hint = hint; const h = $('#hint'); if (hint) { clearTimeout(h._t); h.textContent = hint; h.hidden = false; } else if (!h._t || h.textContent.length < 90) h.hidden = true; }
  // libellés des boutons tactiles selon la situation
  if (isTouch()) {
    const own = m.ball.owner, hs = m.hs;
    let set;
    if (m.phase === 'shootout') set = 'so';
    else if (m.mode === 'pro') set = own && own.ti !== hs ? 'proDef' : own && own !== m.ctrl ? 'proMate' : 'att';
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
    g.beginPath(); g.arc(X(p.x), Y(p.y), p.ctrl ? 8 : 6, 0, Math.PI * 2); g.fill();
    g.lineWidth = p.ctrl ? 3 : 1.5; g.strokeStyle = p.ctrl ? '#ffe14d' : (hexLum(t.kit.s) > .6 ? '#222' : '#fff'); g.stroke();
  }
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 2;
  g.beginPath(); g.arc(X(V.ball.x), Y(V.ball.y), 5, 0, Math.PI * 2); g.fill(); g.stroke();
}

// ---------- pause ----------
function pauseMenu() {
  if (!G || G.ended) return;
  G.paused = true;
  audio.ambience(false);
  const m = G.m, team = m.mode === 'team';
  modal(`<h2>Pause</h2>
    <p class="mut num">${esc(m.teams[0].name)} ${m.teams[0].score} - ${m.teams[1].score} ${esc(m.teams[1].name)} · ${esc(m.clockText())}</p>
    <div class="col" style="margin-top:12px">
      <button class="btn pri" data-act="resume" autofocus>Reprendre</button>
      ${team ? `<div class="row"><button class="btn sp" data-act="tac">Tactique</button><button class="btn sp" data-act="subs">Remplacements (${m.teams[m.hs].subsLeft})</button></div>` : ''}
      <div class="card"><h3>Caméra</h3>${seg('cam', [['auto', 'Auto'], ['tv', 'Télé'], ['proche', 'Proche'], ['large', 'Large'], ['derriere', 'Derrière'], ['pro', 'Joueur']], S.cam)}
        <div class="row w" style="margin-top:10px"><span class="mut sm">Son</span>${seg('snd', [['1', 'Activé'], ['0', 'Coupé']], S.sound ? '1' : '0')}</div></div>
      <button class="btn" data-act="help">Commandes</button>
      <button class="btn ghost" data-act="quit">${G.ctx.kind === 'career' ? 'Abandonner (le reste du match est simulé)' : 'Quitter le match'}</button>
    </div>`, {
    dismiss: false,
    acts: {
      resume: resumeGame,
      tac: () => tacticsModal(m.teams[m.hs].tac, tac => { m.setTactics(m.hs, tac); G.ctx.onTactics?.(tac); }, pauseMenu),
      subs: () => subsModal(pauseMenu),
      cam: v => { S.cam = v; saveSettings(); G.r.setCamera(camFor(m)); pauseMenu(); },
      snd: v => { S.sound = v === '1'; saveSettings(); audio.setOn(S.sound); pauseMenu(); },
      help: () => helpModal(pauseMenu),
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

export function helpModal(back) {
  modal(`<h2>Commandes</h2>
  <div class="grid">
   <div class="card"><h3>Écran tactile</h3><p class="sm">Joystick à gauche (il apparaît où tu poses le pouce). Boutons à droite : leur rôle change selon que ton équipe a le ballon ou défend. Maintiens un bouton pour doser la puissance d'une passe ou d'un tir, relâche pour frapper.</p></div>
   <div class="card"><h3>Clavier</h3><table class="sm"><tbody>
    <tr><td><span class="kbd">← ↑ → ↓</span></td><td>Bouger</td></tr>
    <tr><td><span class="kbd">S</span> / <span class="kbd">X</span></td><td>Passe · en défense : changer de joueur</td></tr>
    <tr><td><span class="kbd">D</span> / <span class="kbd">Espace</span></td><td>Tir · en défense : tacle</td></tr>
    <tr><td><span class="kbd">W</span></td><td>Passe en profondeur · en défense : pressing</td></tr>
    <tr><td><span class="kbd">A</span></td><td>Centre / lob · en défense : tacle glissé</td></tr>
    <tr><td><span class="kbd">E</span> / <span class="kbd">Maj</span></td><td>Sprint</td></tr>
    <tr><td><span class="kbd">F</span> / <span class="kbd">C</span></td><td>Geste technique (avec une direction) · en défense : contenir</td></tr>
    <tr><td><span class="kbd">Q</span></td><td>Changer de joueur</td></tr>
    <tr><td><span class="kbd">Échap</span> / <span class="kbd">P</span></td><td>Pause</td></tr></tbody></table>
    <p class="xs mut">Les touches suivent leur position physique : même placement sur AZERTY et QWERTY (Z, Q, A selon ton clavier).</p></div>
   <div class="card"><h3>Manette</h3><p class="sm">A passe · B tir · X centre · Y profondeur · RT sprint · LT/RB geste · LB changer · Start pause.</p></div>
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
function subsModal(back) {
  const m = G.m, t = m.teams[m.hs];
  let out = -1, inn = -1;
  const draw = () => {
    modal(`<h2>Remplacements</h2><p class="mut sm">${t.subsLeft} changement${t.subsLeft > 1 ? 's' : ''} restant${t.subsLeft > 1 ? 's' : ''}. Touche un joueur sur le terrain puis un remplaçant.</p>
     <div class="grid" style="margin-top:8px">
      <div><h3 style="margin-bottom:6px">Sur le terrain</h3><div class="list">${t.pl.map((p, i) => p.sent ? '' : `<button class="li${out === i ? ' sel' : ''}" data-act="out" data-arg="${i}"><span class="pos">${esc(p.role)}</span><span class="sp">${esc(p.num + ' ' + p.name)}${p.inj ? ' <span class="chip bad">Blessé</span>' : ''}${p.yc ? ' <span class="chip y">Averti</span>' : ''}</span><span style="width:70px">${miniBar(p.st * 100)}</span></button>`).join('')}</div></div>
      <div><h3 style="margin-bottom:6px">Banc</h3><div class="list">${t.bench.length ? t.bench.map((p, i) => `<button class="li${inn === i ? ' sel' : ''}" data-act="inn" data-arg="${i}"><span class="pos">${esc(p.pos)}</span><span class="sp">${esc((p.num || '') + ' ' + p.ln)}</span><b class="ovr" style="font-size:18px">${ovrOf(p)}</b></button>`).join('') : '<p class="mut">Plus personne sur le banc.</p>'}</div></div>
     </div>
     <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn ghost" data-act="back">Retour</button><button class="btn pri" data-act="ok" ${out < 0 || inn < 0 || t.subsLeft <= 0 ? 'disabled' : ''}>Faire entrer</button></div>`,
      { wide: true, dismiss: false, acts: { out: v => { out = +v; draw(); }, inn: v => { inn = +v; draw(); }, back, ok: () => { if (m.substitute(m.hs, out, inn)) { out = inn = -1; } draw(); } } });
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
  const r = m.result(), team = m.mode === 'team';
  const title = m.extra ? (m.half === 3 && m.ht > 0 ? 'Mi-temps de la prolongation' : 'Prolongation') : 'Mi-temps';
  const draw = () => modal(`<h2>${title}</h2>${scoreHead(m, r)}${statsHTML(m, r)}
    <div class="row w" style="margin-top:14px">${team ? `<button class="btn" data-act="tac">Tactique</button><button class="btn" data-act="subs">Remplacements (${m.teams[m.hs].subsLeft})</button>` : ''}<span class="sp"></span><button class="btn pri" data-act="go" autofocus>Reprendre</button></div>`,
    { dismiss: false, acts: { go: () => { closeModal(); m.resume(); G.overlay = false; input.clear(); audio.ambience(true); }, tac: () => tacticsModal(m.teams[m.hs].tac, tac => { m.setTactics(m.hs, tac); G.ctx.onTactics?.(tac); }, draw), subs: () => subsModal(draw) } });
  draw();
}

// ---------- fin du match ----------
function fullTime() {
  const m = G.m; G.overlay = true; G.ended = true; audio.ambience(false);
  const r = m.result();
  const motm = r.players.find(p => p.id === r.motm);
  const best = ti => r.players.filter(p => p.ti === ti && p.min > 0).sort((a, b) => b.r - a.r);
  const list = ti => best(ti).map(p => `<tr${p.id === G.ctx.meId ? ' class="me"' : ''}><td><span class="pos">${esc(p.pos)}</span></td><td>${esc(p.name)}${p.g ? ' ' + '⚽'.repeat(Math.min(p.g, 4)) : ''}${p.a ? ` <span class="xs mut">${p.a} p.d.</span>` : ''}</td><td class="num" style="text-align:right"><b style="color:${p.r >= 8 ? 'var(--acc2)' : p.r >= 7 ? 'var(--ok)' : p.r < 6 ? 'var(--bad)' : 'inherit'}">${fr1(p.r)}</b></td></tr>`).join('');
  modal(`<h2>Fin du match</h2>${scoreHead(m, r)}
   ${motm ? `<p class="c"><span class="chip acc">Homme du match</span> <b>${esc(motm.name)}</b> <span class="mut">(${fr1(motm.r)})</span></p>` : ''}
   <div class="grid" style="margin-top:10px"><div class="card">${statsHTML(m, r)}</div>
   <div class="card"><div class="grid" style="grid-template-columns:1fr 1fr;gap:8px"><div><h3 style="font-size:17px">${esc(m.teams[0].short)}</h3><table><tbody>${list(0)}</tbody></table></div><div><h3 style="font-size:17px">${esc(m.teams[1].short)}</h3><table><tbody>${list(1)}</tbody></table></div></div></div></div>
   <div class="row" style="margin-top:14px;justify-content:flex-end">${G.ctx.kind === 'quick' ? '<button class="btn" data-act="again">Rejouer</button>' : ''}<button class="btn pri" data-act="go" autofocus>Continuer</button></div>`,
    { wide: true, dismiss: false, acts: { go: () => { const ctx = G.ctx; closeModal(); endMatchView(); ctx.onEnd?.(r, m); }, again: () => { const cfg = G.cfg, ctx = G.ctx; closeModal(); endMatchView(); startMatch({ ...cfg, seed: undefined }, ctx); } } });
}

export function matchRunning() { return !!G; }
window.__onzeDebug = () => G;
export { DIFFS, bestEleven, POS_NAME, setActs, $$ };
