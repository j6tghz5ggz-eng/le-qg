// Onze : la mi-temps au vestiaire. Notre joueur (ou le coach) rentre par le couloir, puis la causerie :
// en carrière joueur, le coach IA parle au groupe et à quelques joueurs, et on lui répond ; en manager,
// c'est toi qui parles, au groupe ou à chacun, en choisissant à l'écran, en écrivant ou au micro.
// Les joueurs répondent selon leur match, leur caractère et ce qu'on leur dit. Les effets restent mesurés.
import { S, $, esc, fr1, toast, saveSettings } from './ui-kit.js';
import { ovr as ovrOf, POS_NAME } from './data.js';
import {
  TEAM_TALKS, PLAYER_TALKS, TACTIC, PERSONAS, judge, judgeTeam, parseTalk, replyFor, mood, claudeReady, askPlayer, askTeam,
  teamReaction, aiTeamTalk, aiPlayerLine, PRO_REPLIES, proReplyEffect, perfOf, persona, tacticFits
} from './talk.js';
import { say as voiceSay, stopVoices, canListen, createListener } from './voice.js';
import { moodOf } from './lips.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PER_TAG = { jeune: 'Jeune', leader: 'Leader', fier: 'Fier', bosseur: 'Bosseur', calme: 'Calme' };
// ce que dit le coach quand on choisit une phrase toute faite pour un joueur
const CHIP_LINES = {
  bravo: ['{fn}, c\'était bien. Continue comme ça.', '{fn}, très bonne mi-temps. Bravo.'],
  encourage: ['{fn}, je crois en toi. Lâche-toi.', '{fn}, courage, ça va venir.'],
  rassure: ['{fn}, t\'inquiète pas. C\'est pas grave, joue ton jeu.', '{fn}, oublie ce qui s\'est passé. Respire.'],
  exige: ['{fn}, j\'attends beaucoup plus de toi.', '{fn}, réveille-toi, il faut élever ton niveau.'],
  critique: ['{fn}, c\'était pas au niveau. Pas du tout.', '{fn}, franchement, je suis déçu.'],
  t_monte: ['{fn}, monte plus haut, soutiens l\'attaque.'],
  t_recule: ['{fn}, reste derrière, ne monte pas.'],
  t_frappe: ['{fn}, tente ta chance dès que tu peux.'],
  t_simple: ['{fn}, joue simple, une ou deux touches.'],
  t_presse: ['{fn}, presse plus haut, va les chercher.']
};
const pick = (a, s) => a[Math.abs(s) % a.length];
const firstName = p => p.fn || p.name;

// le vestiaire s'ouvre-t-il ? réglage, mi-temps du temps réglementaire, et un seul camp humain à suivre
export function lockerPlan(m, ctx) {
  if (m.extra || S.locker === 'off') return null;
  if (S.locker === 'career' && ctx.kind !== 'career') return null;
  let side;
  if (m.coachSide != null) side = m.coachSide;
  else {
    const sides = [...new Set(m.users.map(u => u.side))];
    if (sides.length !== 1) return null; // humains des deux côtés : écran de mi-temps classique
    side = sides[0];
  }
  const manager = m.coachSide === side || m.users.some(u => u.side === side && u.mode === 'team');
  return { side, manager };
}

let L = null;
export const lockerOpen = () => !!L;

// o : { m, r, ctx, plan, openTac(back), openSubs(back), openStats(back), onDone() }
export async function openLocker(o) {
  const { m, r, plan } = o, t = m.teams[plan.side], opp = m.opp(t);
  const me = L = {
    o, m, t, opp, side: plan.side, manager: plan.manager, us: t.score, them: opp.score, diff: t.score - opp.score,
    teamD: new Map(), indD: new Map(), tac: new Map(), memo: new Map(), trust: new Map(),
    talked: false, sel: 'team', busy: false, ask: null, flowDone: false, log: [], amb: '', seed: (Math.random() * 1000) | 0,
    voice: S.coachVoice && S.sound, t0: performance.now(), ended: false, scene: null, LS: null, listener: null,
    coachName: o.ctx.coachName || 'Coach'
  };
  me.people = buildPeople(me);
  document.body.classList.add('inlocker');
  $('#hud').hidden = true; $('#touch').hidden = true;
  const box = $('#locker');
  box.innerHTML = '';
  box.dataset.club = t.short;
  if (r.kind === '3d') {
    try {
      const { LockerScene } = await import('./locker3d.js');
      me.LS = LockerScene;
      const focus = me.manager ? 'coach' : (me.people.find(p => p.human)?.id ?? null);
      me.scene = new LockerScene(r, spec(me, focus));
      r.cine = me.scene;
    } catch (e) { console.warn('vestiaire 3D indisponible', e); me.scene = null; r.cine = null; }
  }
  if (me.ended) return;
  box.classList.toggle('flat', !me.scene);
  box.classList.add('nopanel');
  box.innerHTML = `<div class="lkz">
    <div class="lk-top" id="lkTop"></div>
    <div class="lk-sub" id="lkSub" hidden><b></b><span></span></div>
    <button class="lk-skip" data-lk="skip" hidden>Passer ▶</button>
    <div class="lk-panel" id="lkPanel" hidden></div>
  </div>`;
  box.onclick = onClick;
  box.onsubmit = e => { e.preventDefault(); const inp = $('#lkIn'); const v = inp?.value.trim(); if (v) { inp.value = ''; send(v, false); } };
  me.onKey = e => {
    const tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) return;
    if (me.scene?.walking) { me.scene.skipWalk(); e.preventDefault(); }
    else if (e.code === 'Space' && me.skipLine) { me.skipLine(); e.preventDefault(); }
  };
  addEventListener('keydown', me.onKey);
  // la causerie peut durer un vrai quart d'heure : compte à rebours si un temps est réglé
  me.timer = setInterval(tickTimer, 250);
  drawTop();
  if (me.scene?.walking) {
    $('#locker [data-lk=skip]').hidden = false;
    box.classList.add('walk');
    showSub(me.manager ? me.coachName : firstName(me.people.find(p => p.human) || {}), me.manager ? 'Direction le vestiaire…' : 'Retour au vestiaire…');
    await new Promise(res => { me.scene.onWalkEnd = res; });
    if (me.ended) return;
    box.classList.remove('walk');
    $('#locker [data-lk=skip]').hidden = true;
  }
  hideSub();
  $('#lkPanel').hidden = false;
  box.classList.remove('nopanel');
  draw();
  if (me.manager) {
    showSub('Vestiaire', 'Tout le monde t\'écoute. Parle au groupe, puis à qui tu veux.');
    me.introT = setTimeout(hideSub, 4000);
  } else playerFlow(me);
}

function buildPeople(me) {
  const { m, t } = me, res = m.result();
  return t.pl.filter(pl => !pl.sent).sort((a, b) => a.slot - b.slot).map(pl => {
    const rp = res.players.find(x => x.id === pl.id && x.ti === t.i) || {};
    const u = m.users.find(x => x.side === t.i && x.mode === 'pro' && x.proId === pl.id);
    return {
      id: pl.id, pl, fn: pl.p?.fn || '', name: pl.name, age: pl.p?.age ?? 25, ovr: pl.p ? ovrOf(pl.p) : 70,
      pos: pl.role, posName: POS_NAME[pl.role] || pl.role, r: rp.r ?? 6, g: rp.g || 0, a: rp.a || 0, st: pl.st, num: pl.num,
      human: u ? u.name : null
    };
  });
}
function spec(me, focusId) {
  const t = me.t;
  return {
    ti: me.side, team: { name: t.name, short: t.short, kit: t.kit }, focusId,
    players: me.people.map(p => ({ id: p.id, num: p.num, name: p.name, role: p.pos, skin: p.pl.skin, hair: p.pl.hair, h: p.pl.h, ti: me.side })),
    formation: t.slots.map(s => [s.fx, s.fy]), coachSkin: 2
  };
}
const totalD = (me, id) => clamp((me.teamD.get(id) || 0) + (me.indD.get(id) || 0), -3, 3);
const said = (me, id) => me.teamD.has(id) || me.indD.has(id);
function captain(me) {
  const c = me.people.filter(p => !p.human);
  return (c.length ? c : me.people).slice().sort((a, b) => (b.ovr + (b.age >= 26 ? 3 : 0)) - (a.ovr + (a.age >= 26 ? 3 : 0)))[0];
}
const talkCtx = me => ({ club: me.t.name, opp: me.opp.name, us: me.us, them: me.them, captain: firstName(captain(me)) });

// ---------- sous-titres et voix ----------
function showSub(who, text, think = false) {
  const el = $('#lkSub'); if (!el) return;
  clearTimeout(L?.introT);
  el.hidden = false; el.classList.toggle('think', think);
  el.querySelector('b').textContent = who; el.querySelector('span').textContent = text;
}
function hideSub() { const el = $('#lkSub'); if (el) el.hidden = true; }
// une réplique : sous-titre, voix si activée, et on passe d'un toucher
function line(me, who, text, voice, mood) {
  return new Promise(res => {
    if (me.ended) return res();
    showSub(who, text);
    // la personne qui parle bouge les lèvres au rythme du texte, avec l'humeur de sa réplique
    const sp = voice === 'coach' || who === 'Coach' || who === me.coachName ? 'coach' : typeof voice === 'number' ? me.people.find(p => p.num === voice)?.id : null;
    me.scene?.hush?.();
    if (sp != null) me.scene?.say?.(sp, text, mood || moodOf(text));
    me.log.push({ who, text }); if (me.log.length > 30) me.log.shift();
    if (!me.manager) drawPanel();
    let done = false;
    const fin = () => { if (done) return; done = true; me.skipLine = null; clearTimeout(safe); me.scene?.hush?.(); res(); };
    me.skipLine = () => { stopVoices(); fin(); };
    const read = 1100 + text.length * 42;
    let safe;
    if (voice != null && me.voice) {
      const t0 = performance.now();
      voiceSay(text, voice).then(() => setTimeout(fin, Math.max(350, read * .35 - (performance.now() - t0))));
      safe = setTimeout(fin, 5000 + text.length * 110);
    } else safe = setTimeout(fin, read + 500);
  });
}

// ---------- haut de l'écran ----------
function drawTop() {
  const me = L; if (!me) return;
  const t0 = me.m.teams[0], t1 = me.m.teams[1];
  $('#lkTop').innerHTML = `<div class="lk-score"><b>${esc(t0.short)} ${t0.score} - ${t1.score} ${esc(t1.short)}</b><small>Mi-temps · vestiaire</small></div>
    <span class="lk-time num" id="lkTime" ${S.htTalk ? '' : 'hidden'}></span><span class="sp"></span>
    <button data-lk="voice" aria-label="${me.voice ? 'Couper les voix' : 'Activer les voix'}">${me.voice ? '🔊' : '🔇'}</button>
    <button data-lk="stats">Stats</button>
    ${me.manager ? `<button data-lk="tac">Tactique</button><button data-lk="subs">Changements (${me.t.subsLeft})</button>` : ''}
    <button class="pri" data-lk="go">Retour sur le terrain ▶</button>`;
  tickTimer();
}
function tickTimer() {
  const me = L; if (!me || !S.htTalk) return;
  const left = Math.max(0, S.htTalk - (performance.now() - me.t0) / 1000);
  const el = $('#lkTime'); if (el) el.textContent = '⏱ ' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0');
  if (left <= 0) finish();
}

// ---------- panneau ----------
function draw() { drawTop(); drawPanel(); }
function drawPanel() {
  const me = L, el = $('#lkPanel'); if (!me || !el || el.hidden) return;
  const keep = $('#lkIn')?.value || '';
  el.innerHTML = me.manager ? managerHTML(me) : playerHTML(me);
  const inp = $('#lkIn'); if (inp) inp.value = keep;
  const lg = el.querySelector('.lk-log'); if (lg) lg.scrollTop = lg.scrollHeight;
}
function personRow(me, p) {
  const d = totalD(me, p.id), sel = String(me.sel) === String(p.id);
  const rc = p.r >= 7 ? 'hi' : p.r < 6 ? 'lo' : '';
  return `<button class="lk-p${sel ? ' sel' : ''}" data-lk="sel" data-id="${esc(String(p.id))}" ${me.busy ? 'disabled' : ''}>
    <span class="n">${p.num}</span><span class="nm">${esc(p.name)}${p.human ? ` <i class="hu">${esc(p.human)}</i>` : ''}</span><span class="ps">${esc(p.pos)}</span>
    <b class="r ${rc}">${fr1(p.r)}</b><span class="md">${said(me, p.id) ? mood(Math.round(d)) : ''}</span></button>`;
}
function managerHTML(me) {
  const p = me.sel === 'team' ? null : me.people.find(q => String(q.id) === String(me.sel));
  const dis = me.busy ? 'disabled' : '';
  let to, chips;
  if (!p) {
    to = `<b>Tout le groupe</b>${me.talked ? ' · discours fait' : ''}`;
    chips = me.talked ? `<p class="xs mut">${esc(me.amb || 'Le groupe a entendu ton discours.')} Parle maintenant aux joueurs un par un.</p>`
      : TEAM_TALKS.map(([k, n]) => `<button data-lk="tt" data-k="${k}" ${dis}>${esc(n)}</button>`).join('');
  } else {
    const per = persona(p);
    to = `<b>${p.num} ${esc(firstName(p) !== p.name ? p.fn + ' ' + p.name : p.name)}</b> · ${esc(p.posName)} · ${p.age} ans<br>Note ${fr1(p.r)}${p.g ? ` · ${p.g} but${p.g > 1 ? 's' : ''}` : ''}${p.a ? ` · ${p.a} passe${p.a > 1 ? 's' : ''} déc.` : ''} · forme ${Math.round(p.st * 100)} % · <span title="${esc(PERSONAS[per])}">${PER_TAG[per]}</span>`;
    chips = PLAYER_TALKS.map(([k, n]) => `<button class="${TACTIC[k] ? 't' : ''}" data-lk="pt" data-k="${k}" ${dis}>${esc(n)}</button>`).join('');
  }
  const ask = me.ask ? askHTML(me) : '';
  const team = `<button class="lk-t${me.sel === 'team' ? ' sel' : ''}" data-lk="sel" data-id="team" ${me.busy ? 'disabled' : ''}>👥 Tout le groupe${me.talked ? ' ✓' : ''}</button>`;
  const placeholder = p ? `Écris ce que tu dis à ${firstName(p)}…` : 'Écris ton discours au groupe…';
  const form = !p && me.talked ? '' : `<form class="lk-form"><input id="lkIn" type="text" maxlength="300" autocomplete="off" enterkeyhint="send" placeholder="${esc(placeholder)}" ${dis}>
      ${canListen() ? `<button type="button" class="lk-mic${me.listener?.on ? ' on' : ''}" data-lk="mic" aria-label="Parler au micro" ${dis}>🎤</button>` : ''}
      <button type="submit" class="pri" ${dis}>Dire</button></form>`;
  return `<div class="lk-ros">${team}${me.people.map(q => personRow(me, q)).join('')}</div>
    <div class="lk-talk">${ask || `<div class="lk-to">${to}</div><div class="lk-chips">${chips}</div>${form}
      <p class="xs mut lk-help">${claudeReady() ? 'Dis ce que tu veux, avec tes mots : chacun comprend et réagit à sa façon.' : 'Phrases toutes faites, ou tes propres mots.'} Un bon discours motive, un mauvais vexe.</p>`}</div>`;
}
function askHTML(me) {
  const a = me.ask;
  return `<div class="lk-ask"><div class="lk-to"><b>Réponse de ${esc(a.p.human)}</b> (${esc(a.p.name)})</div>
    <div class="lk-chips">${PRO_REPLIES.map(([k, n]) => `<button data-lk="pr" data-k="${k}">${esc(n)}</button>`).join('')}</div></div>`;
}
function playerHTML(me) {
  return `<div class="lk-flow"><h3>Causerie du coach</h3>
    <div class="lk-log">${me.log.map(x => `<p><b>${esc(x.who)}</b> ${esc(x.text)}</p>`).join('')}</div>
    ${me.ask ? askHTML(me) : ''}
    ${me.flowDone ? '<button class="btn pri" data-lk="go">Retour sur le terrain ▶</button>' : '<p class="xs mut">Touche le sous-titre pour passer une réplique.</p>'}</div>`;
}

// ---------- clics ----------
function onClick(e) {
  const me = L; if (!me) return;
  const b = e.target.closest('[data-lk]');
  if (!b) {
    if (e.target.closest('#lkSub')) { me.skipLine?.(); return; }
    if (me.scene?.walking && !e.target.closest('.lk-panel,.lk-top')) me.scene.skipWalk();
    return;
  }
  const k = b.dataset.lk;
  switch (k) {
    case 'skip': me.scene?.skipWalk(); break;
    case 'go': finish(); break;
    case 'voice': me.voice = !me.voice; S.coachVoice = me.voice; if (me.voice && !S.sound) S.sound = true; saveSettings(); if (!me.voice) stopVoices(); drawTop(); break;
    case 'stats': me.o.openStats(() => draw()); break;
    case 'tac': me.o.openTac(() => draw()); break;
    case 'subs': me.o.openSubs(() => refreshPeople()); break;
    case 'sel': {
      if (me.busy) return;
      const id = b.dataset.id;
      me.sel = id === 'team' ? 'team' : (me.people.find(p => String(p.id) === id)?.id ?? 'team');
      me.scene?.focusOn(me.sel === 'team' ? null : me.sel);
      drawPanel();
      break;
    }
    case 'tt': talkTeam(me, { kind: b.dataset.k }); break;
    case 'pt': { const p = me.people.find(q => String(q.id) === String(me.sel)); if (p) talkPlayer(me, p, { key: b.dataset.k }); break; }
    case 'pr': if (me.ask) { const r = me.ask.res; me.ask = null; drawPanel(); r(b.dataset.k); } break;
    case 'mic': toggleMic(me); break;
  }
}
function toggleMic(me) {
  if (!me.listener) me.listener = createListener({
    onText: txt => { me.listener.stop(); const inp = $('#lkIn'); if (inp) inp.value = ''; if (txt && txt.trim()) send(txt.trim(), true); },
    onPartial: txt => { const inp = $('#lkIn'); if (inp) inp.value = txt; },
    onState: (st, msg) => { $('#locker [data-lk=mic]')?.classList.toggle('on', st === 'on'); if (st === 'error' && msg) toast(msg, 3500); }
  });
  if (me.listener.on) me.listener.stop(); else me.listener.start();
}
function send(text, voiced) {
  const me = L; if (!me || me.busy || !me.manager) return;
  if (me.sel === 'team') { if (me.talked) { toast('Tu as déjà parlé au groupe. Parle maintenant aux joueurs un par un.', 3000); return; } talkTeam(me, { text, voiced }); }
  else { const p = me.people.find(q => String(q.id) === String(me.sel)); if (p) talkPlayer(me, p, { text, voiced }); }
}
async function refreshPeople() {
  const me = L; if (!me) return;
  const before = me.people.map(p => p.id).join();
  me.people = buildPeople(me);
  if (!me.people.some(p => String(p.id) === String(me.sel))) me.sel = 'team';
  if (me.scene && me.LS && me.people.map(p => p.id).join() !== before) {
    me.o.r.cine = null; me.scene.dispose();
    me.scene = new me.LS(me.o.r, spec(me, null));
    me.o.r.cine = me.scene;
  }
  draw();
}

// ---------- discours au groupe (manager) ----------
function kindOf(intents, diff) {
  if (intents.includes('insulte') || intents.includes('critique')) return 'colere';
  if (intents.includes('exige')) return 'mieux';
  if (intents.includes('bravo')) return 'fier';
  if (intents.includes('rassure')) return 'libere';
  if (intents.includes('encourage')) return diff < 0 ? 'croire' : 'libere';
  return null;
}
async function talkTeam(me, { kind, text, voiced }) {
  if (me.busy || me.talked || me.ended) return;
  me.busy = true; drawPanel();
  me.scene?.focusOn('coach');
  const words = kind ? TEAM_TALKS.find(x => x[0] === kind)[2] : text;
  await line(me, me.coachName, words, voiced ? null : 'coach');
  if (me.ended) return;
  let cap = '', amb = '';
  const applyKind = (k, extra = 0) => {
    let sum = 0;
    for (const p of me.people) { const d = clamp((k ? judgeTeam(k, me.diff, p) : 0) + extra - (extra < 0 && persona(p) === 'fier' ? 1 : 0), -3, 3); me.teamD.set(p.id, d); sum += d; }
    return sum / Math.max(1, me.people.length);
  };
  if (kind) { const tr = teamReaction(kind, me.diff, applyKind(kind), me.seed++); cap = tr.captain; amb = tr.mood; }
  else {
    const cpt = captain(me);
    showSub(firstName(cpt), '…', true);
    const c = claudeReady() ? await askTeam(text, talkCtx(me)) : null;
    if (me.ended) return;
    const intents = parseTalk(text);
    if (c) {
      for (const p of me.people) me.teamD.set(p.id, c.d);
      cap = c.captain; amb = c.mood;
    } else {
      const k = kindOf(intents, me.diff), harsh = intents.includes('insulte') ? -1 : 0;
      const avg = applyKind(k, harsh);
      const tr = k ? teamReaction(k, me.diff, avg, me.seed++) : null;
      cap = tr ? tr.captain : intents.some(i => TACTIC[i]) ? 'Compris, coach.' : 'Euh… oui, coach.';
      amb = tr ? tr.mood : harsh ? 'Le ton passe mal.' : 'Les joueurs écoutent.';
    }
    // une consigne de jeu dite au groupe vaut pour tous ceux à qui elle s'applique
    const tk = intents.find(i => TACTIC[i]);
    if (tk) for (const p of me.people) if (tacticFits(p, tk)) me.tac.set(p.id, tk);
  }
  me.talked = true; me.amb = amb;
  const cpt = captain(me);
  me.scene?.focusOn(cpt.id); me.scene?.setTalking(cpt.id);
  await line(me, firstName(cpt) + ' (capitaine)', cap, cpt.num);
  me.scene?.setTalking(null);
  if (me.ended) return;
  showSub('Vestiaire', amb);
  me.busy = false; draw();
}

// ---------- parler à un joueur (manager) ----------
async function talkPlayer(me, p, { key, text, voiced }) {
  if (me.busy || me.ended) return;
  me.busy = true; drawPanel();
  me.scene?.focusOn(p.id);
  const words = key ? pick(CHIP_LINES[key], me.seed++).replace('{fn}', firstName(p)) : text;
  await line(me, me.coachName, words, voiced ? null : 'coach');
  if (me.ended) return;
  const memo = me.memo.get(p.id) || {};
  let j, reply;
  if (key) { j = judge(p, [key], memo); reply = replyFor(p, j, me.seed++); }
  else {
    const intents = parseTalk(text);
    const loc = judge(p, intents, memo);
    let c = null;
    if (claudeReady() && !p.human) { showSub(firstName(p), '…', true); me.scene?.setTalking(p.id); c = await askPlayer(p, text, talkCtx(me)); if (me.ended) return; }
    if (c) { j = { ...loc, d: c.d, tac: c.tac || loc.tac }; reply = c.reply; }
    else { j = loc; reply = replyFor(p, j, me.seed++); }
  }
  // le premier échange compte entièrement, les suivants à moitié : on ne motive pas un joueur à l'infini
  const n = memo.n || 0;
  me.indD.set(p.id, clamp((me.indD.get(p.id) || 0) + j.d * (n ? .5 : 1), -3, 3));
  me.memo.set(p.id, { n: n + 1, last: j.emo || memo.last, harsh: memo.harsh || j.emo === 'critique' || j.emo === 'exige' || j.harsh });
  if (j.tac && TACTIC[j.tac]) me.tac.set(p.id, j.tac);
  me.scene?.setTalking(p.id);
  if (p.human) await humanAnswer(me, p);
  else await line(me, firstName(p), reply, p.num, j.d > .25 ? 'happy' : j.d < -.25 ? (j.harsh || j.emo === 'critique' ? 'angry' : 'sad') : null);
  me.scene?.setTalking(null);
  if (me.ended) return;
  me.busy = false; drawPanel();
}
// un joueur tenu par un humain répond lui-même
async function humanAnswer(me, p) {
  showSub(firstName(p), 'À toi de répondre…', true);
  const k = await new Promise(res => { me.ask = { p, res }; drawPanel(); });
  if (me.ended || !k) return null;
  const eff = proReplyEffect(k, perfOf(p));
  me.indD.set(p.id, clamp((me.indD.get(p.id) || 0) + eff.d, -3, 3));
  me.trust.set(p.id, (me.trust.get(p.id) || 0) + eff.trust);
  await line(me, p.human, PRO_REPLIES.find(x => x[0] === k)[1] + '.', p.num);
  return k;
}

// ---------- carrière joueur : le coach IA mène la causerie ----------
async function playerFlow(me) {
  const kind = aiTeamTalk(me.diff);
  me.scene?.focusOn('coach');
  await line(me, 'Coach', TEAM_TALKS.find(x => x[0] === kind)[2], 'coach');
  if (me.ended) return;
  let sum = 0;
  for (const p of me.people) { const d = judgeTeam(kind, me.diff, p); me.teamD.set(p.id, d); sum += d; }
  const cpt = captain(me);
  const tr = teamReaction(kind, me.diff, sum / Math.max(1, me.people.length), me.seed++);
  me.scene?.focusOn(cpt.id); me.scene?.setTalking(cpt.id);
  await line(me, firstName(cpt) + ' (capitaine)', tr.captain, cpt.num);
  me.scene?.setTalking(null);
  // le coach s'adresse à nos joueurs, puis au meilleur et au moins bon des autres
  const ai = me.people.filter(p => !p.human);
  const best = ai.slice().sort((a, b) => b.r - a.r)[0], worst = ai.slice().sort((a, b) => a.r - b.r)[0];
  const order = me.people.filter(p => p.human);
  if (best && perfOf(best) === 'bon') order.push(best);
  if (worst && worst !== best && perfOf(worst) === 'mauvais') order.push(worst);
  for (const p of order) {
    if (me.ended) return;
    const ln = aiPlayerLine(p, me.seed++);
    me.scene?.focusOn(p.id);
    await line(me, 'Coach', ln.text, 'coach');
    if (me.ended) return;
    const j = judge(p, [ln.intent], {});
    me.indD.set(p.id, j.d);
    me.scene?.setTalking(p.id);
    if (p.human) {
      const k = await humanAnswer(me, p);
      me.scene?.setTalking(null);
      if (me.ended) return;
      const perf = perfOf(p);
      const back = k === 'conteste' ? (perf === 'bon' ? 'D\'accord, c\'était bien. Mais je veux la même chose en deuxième.' : 'On en reparlera après le match. Là, tu fais ce que je te demande.')
        : k === 'promis' ? 'C\'est ce que je veux entendre.' : perf === 'mauvais' ? 'Pas de merci. Montre-le-moi sur le terrain.' : 'Allez.';
      me.scene?.focusOn('coach');
      await line(me, 'Coach', back, 'coach');
    } else {
      await line(me, firstName(p), replyFor(p, j, me.seed++), p.num);
      me.scene?.setTalking(null);
    }
  }
  if (me.ended) return;
  me.scene?.focusOn('coach');
  await line(me, 'Coach', me.diff > 0 ? 'Allez. On reste sérieux et on termine le travail.' : me.diff < 0 ? 'Allez ! Tout le monde debout. On y retourne et on va le chercher.' : 'Allez, on y retourne. Quarante-cinq minutes, tous ensemble.', 'coach');
  if (me.ended) return;
  me.scene?.focusOn(null);
  me.flowDone = true; drawPanel();
}

// ---------- fin de la pause : effets mesurés sur la deuxième mi-temps ----------
function finish() {
  const me = L; if (!me || me.ended) return;
  me.ended = true; L = null;
  clearInterval(me.timer); clearTimeout(me.introT);
  removeEventListener('keydown', me.onKey);
  stopVoices();
  if (me.listener?.on) me.listener.stop();
  if (me.ask) { const r = me.ask.res; me.ask = null; r(null); }
  me.skipLine?.();
  const { m, t } = me;
  let up = 0, down = 0;
  for (const pl of t.pl) {
    if (pl.sent) continue;
    const d = clamp(Math.round(((me.teamD.get(pl.id) || 0) + (me.indD.get(pl.id) || 0)) * 10) / 10, -3, 3);
    if (d >= 1) up++; else if (d <= -1) down++;
    if (d) {
      // au plus ±4 % sur les qualités du joueur, et le moral suit en carrière
      for (const a in pl.A) pl.A[a] = clamp(pl.A[a] * (1 + d * .013), 1, 99);
      if (pl.p && typeof pl.p.morale === 'number') pl.p.morale = clamp(Math.round(pl.p.morale + d * 2), 0, 100);
    }
    const tk = me.tac.get(pl.id);
    if (tk && TACTIC[tk] && !pl.ctrl) pl.ord = { k: TACTIC[tk], h: .8, from: m.time + 2, until: m.time + m.halfLen * .75 };
  }
  const trust = [...me.trust].map(([pid, n]) => ({ pid, trust: n }));
  if (trust.length) me.o.ctx.onLocker?.({ trust });
  if (me.scene) { me.o.r.cine = null; me.scene.dispose(); }
  const box = $('#locker'); box.innerHTML = ''; box.onclick = null; box.onsubmit = null; box.classList.remove('flat', 'walk', 'nopanel');
  document.body.classList.remove('inlocker');
  if (up || down) toast(`Vestiaire : ${up ? `${up} joueur${up > 1 ? 's' : ''} remonté${up > 1 ? 's' : ''}` : 'personne de remonté'}${down ? `, ${down} vexé${down > 1 ? 's' : ''}` : ''}.`, 3200);
  me.o.onDone();
}
export function closeLocker() { if (L) finish(); }
