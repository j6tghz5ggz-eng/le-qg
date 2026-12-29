// Onze : écrans des carrières. Tableau de bord manager (effectif, tactique, mercato, club) et joueur
// (progression, entraînement, contrat, vie privée, palmarès), avant-match, après-match et bilan de saison.
import * as K from './career.js';
import {
  ovr, ovrAt, faceStats, ATTRS, ATTR_NAME, POS_NAME, FORMATIONS, TRAITS, TRAITS_BY_POS, posGroup,
  valueOf, fmtM, fmtK, NAT, R, clamp, LEAGUES, POS
} from './data.js';
import { S, $, esc, fr1, modal, closeModal, toast, badge, posTag, ovrTag, bar, stars, seg, setActs, confirmBox } from './ui-kit.js';
import { startMatch, tacticsHTML, tacticsActs, input } from './match-ui.js';
import { USER_COLORS } from './input.js';
import { BOOT_MODELS, BOOT_COLORS, TUCKS, FITS, SOCKS, SOCK_RULE, TUCK_RULE, styleOf, bootLook } from './kitstyle.js';
import { PEN_RUNS, FK_RUNS } from './kicks.js';
import { SKINS } from './data.js';

// aperçu 2D du style choisi, aux couleurs du club
function styleSvg(st, kit, skin) {
  const f = FITS[st.fit], w = f.x * (st.fit === 'ample' ? 1.04 : 1), b = bootLook(st), sk = skin;
  const cx = 60, sh = 27 * w, wa = (st.fit === 'moulant' ? 19 : st.fit === 'ample' ? 25 : 22), hem = st.tuck === 'libre' ? 112 : 101, hw = st.tuck === 'libre' ? wa + 4 : wa - 1;
  const shirt = `<path d="M${cx - sh} 44 Q${cx} 36 ${cx + sh} 44 L${cx + wa + 1} 78 L${cx + hw} ${hem} L${cx - hw} ${hem} L${cx - wa - 1} 78 Z" fill="${kit.s}" stroke="rgba(0,0,0,.25)"/>`
    + `<path d="M${cx - sh} 44 l-${10 * f.sl} ${20 * f.sly} l${8 * f.sl} 4 l4 -12 Z M${cx + sh} 44 l${10 * f.sl} ${20 * f.sly} l-${8 * f.sl} 4 l-4 -12 Z" fill="${kit.s}" stroke="${kit.s2}" stroke-width="1.5"/>`
    + `<path d="M${cx - 6} 40 L${cx} 47 L${cx + 6} 40" fill="none" stroke="${kit.s2}" stroke-width="2"/>`;
  const shorts = `<path d="M${cx - 23} 100 L${cx + 23} 100 L${cx + 26} 132 L${cx + 3} 132 L${cx} 118 L${cx - 3} 132 L${cx - 26} 132 Z" fill="${kit.sh}" stroke="rgba(0,0,0,.25)"/><rect x="${cx - 23}" y="99" width="46" height="4" fill="${kit.s2}" opacity=".8"/>`;
  const arms = `<rect x="${cx - sh - 12}" y="64" width="8" height="34" rx="4" fill="${sk}"/><rect x="${cx + sh + 4}" y="64" width="8" height="34" rx="4" fill="${sk}"/>`;
  let legs = '';
  for (const x of [cx - 14, cx + 6]) {
    legs += `<rect x="${x}" y="130" width="9" height="56" rx="4" fill="${sk}"/>`;
    const top = st.socks === 'haut' ? 140 : st.socks === 'bas' ? 170 : 153;
    legs += `<rect x="${x - .5}" y="${top}" width="10" height="${188 - top}" rx="3" fill="${kit.so}"/><rect x="${x - .5}" y="${top}" width="10" height="${st.socks === 'bas' ? 4 : 3}" fill="${kit.s2}"/>`;
    if (b.collar) legs += `<rect x="${x - .5}" y="180" width="10" height="9" rx="2" fill="${b.c}"/>`;
    legs += `<path d="M${x - 2} 188 h12 q8 0 10 6 v3 h-22 Z" fill="${b.c}" stroke="rgba(0,0,0,.3)"/><rect x="${x - 2}" y="188" width="4" height="8" fill="${b.a}"/><rect x="${x - 2}" y="196" width="22" height="2.5" fill="${b.sole}"/>`;
  }
  const body = st.tuck === 'libre' ? shorts + shirt : shirt + shorts;
  return `<svg viewBox="0 0 120 202" width="120" height="202" aria-hidden="true"><circle cx="${cx}" cy="22" r="13" fill="${sk}"/><rect x="${cx - 5}" y="32" width="10" height="9" fill="${sk}"/>${arms}${legs}${body}</svg>`;
}

let C = null, HOME = null, TAB = 'home';
const SUB = { sq: 'pos', mk: 'search', f: { pos: 'tous', maxAge: 40, minOvr: 0, budget: true, lg: 'tous', q: '' }, comp: null, sel: null };
const scr = $('#screen');
const cl = id => C.world.clubs[id];
const pl = id => C.world.players[id];
const isMgr = () => C.kind === 'manager';
const myId = () => K.clubOf(C);
const my = () => cl(myId());
const seasonTxt = () => C.season + '-' + String(C.season + 1).slice(2);
const pn = p => p ? esc(K.fullName(p)) : '<span class="mut">(retraité)</span>';
const profLabel = u => u.kind === 'manager' ? 'Coach ' + u.name : (pl(u.pid)?.fn || '?');

export function openCareer(c, home) { C = c; HOME = home; TAB = 'home'; SUB.comp = null; hub(); }
async function save() { const ok = await K.saveCareer(C); if (!ok) toast('Sauvegarde impossible (stockage du navigateur plein ou bloqué).', 3500); return ok; }
function show(html, acts) { scr.hidden = false; scr.className = 'solid'; scr.innerHTML = html; setActs('screen', acts); }

// ---------- tableau de bord ----------
const MGR_TABS = [['home', 'Accueil'], ['squad', 'Effectif'], ['tactics', 'Tactique'], ['market', 'Mercato'], ['comps', 'Compétitions'], ['club', 'Club'], ['inbox', 'Messages']];
const PL_TABS = [['home', 'Accueil'], ['me', 'Joueur'], ['train', 'Entraînement'], ['contract', 'Contrat'], ['life', 'Vie'], ['comps', 'Compétitions'], ['honours', 'Palmarès'], ['inbox', 'Messages']];

function hub(keepScroll = false) {
  const y = scr.scrollTop;
  if (C.pending?.summary) return seasonSummary();
  // profil actif terminé (retraite, renvoi) : on passe à un autre humain encore en course
  if (C.profiles.length > 1 && (C.user.retired || C.user.sacked)) { const j = C.profiles.findIndex(u => !u.retired && !u.sacked); if (j >= 0) K.useProfile(C, j); }
  if (C.user.choose) return chooseClubView(C, async () => { await save(); hub(); }, C.profiles.length > 1 ? () => { K.useProfile(C, 0); hub(); } : HOME);
  if ((C.pending?.forceRetire || C.user.mustRetire) && !C.user.retired) return forceRetire();
  if (!isMgr() && C.user.retired) return retiredScreen();
  if (isMgr() && C.user.sacked) return sackedScreen();
  const tabs = isMgr() ? MGR_TABS : PL_TABS;
  const unread = C.inbox.filter(m => !m.read).length;
  const c0 = my();
  const d = K.currentDay(C);
  const money = isMgr() ? fmtM(c0.budget) : fmtK(C.user.money);
  const body = TABS[TAB]();
  const html = `<div class="page">
   <div class="row" style="margin-bottom:12px">
     <button class="back" data-act="menu" aria-label="Menu">☰</button>
     ${badge(c0, 38)}
     <div class="sp"><b style="font:800 22px/1 var(--fc)">${esc(isMgr() ? c0.name : K.fullName(K.me(C)))}</b><div class="xs mut">${isMgr() ? 'Coach ' + esc(C.user.name) : esc(c0.name)} · ${seasonTxt()} · ${esc(K.dayLabel(C, d))}</div></div>
     <span class="chip num" title="${isMgr() ? 'Budget transferts' : 'Économies'}">${money}</span>
     <button class="btn pri" data-act="next">${d ? 'Continuer ▶' : 'Fin de saison'}</button>
   </div>
   ${profilesRow()}
   <nav class="tabs" aria-label="Sections">${tabs.map(([k, n]) => `<button data-act="tab" data-arg="${k}" aria-current="${k === TAB}">${n}${k === 'inbox' && unread ? `<span class="dot" aria-label="${unread} non lus"></span>` : ''}</button>`).join('')}</nav>
   ${body.html}</div>`;
  show(html, { ...body.acts, tab: k => { TAB = k; hub(); }, next: advance, menu: careerMenu, prof: v => { K.useProfile(C, +v); TAB = 'home'; hub(); }, addPro: addProFlow });
  if (keepScroll) scr.scrollTop = y;
}
const rerender = () => hub(true);
// les humains de la carrière : un bouton par profil, et de quoi en créer un nouveau
function profilesRow() {
  const canAdd = K.proCount(C) < 3 && !(C.type === 'manager' && C.profiles[K.managerIdx(C)]?.sacked);
  if (C.profiles.length < 2 && !canAdd) return '';
  return `<div class="row w" style="gap:6px;margin:-4px 0 10px" role="group" aria-label="Humains de la carrière">${C.profiles.map((u, i) => `<button class="chip${i === C.ap ? ' acc' : ''}" data-act="prof" data-arg="${i}" aria-pressed="${i === C.ap}" style="cursor:pointer;border:0;min-height:32px;padding:0 12px">${esc(profLabel(u))}${u.retired ? ' · retraité' : u.sacked ? ' · sans club' : ''}</button>`).join('')}${canAdd ? `<button class="chip" data-act="addPro" style="cursor:pointer;border:1px dashed rgba(255,255,255,.4);background:none;min-height:32px;padding:0 12px">+ Créer un joueur</button>` : ''}</div>`;
}
function addProFlow() {
  const mgr = C.type === 'manager', mu = mgr ? C.profiles[K.managerIdx(C)] : null;
  proForm({
    title: 'Nouveau joueur',
    intro: mgr ? `Il signe son premier contrat pro à ${cl(mu.club).name} et y reste : le coach ${mu.name} décide de son temps de jeu. En match, il se contrôle avec sa propre manette ou son côté du clavier.` : 'Il recevra trois offres de clubs. Vous pourrez être coéquipiers ou adversaires ; chaque match qui vous concerne se joue à la suite.',
    cta: mgr ? 'Créer et signer' : 'Recevoir les offres',
    onBack: () => hub(),
    onCreate: async o => { const i = K.addPro(C, o); K.useProfile(C, i); TAB = 'home'; await save(); hub(); }
  });
}
// formulaire de création d'un joueur (carrière joueur, ou joueur ajouté à une carrière)
export function proForm({ title, intro, cta, onCreate, onBack }) {
  const st = { fn: '', ln: '', nat: 'FR', pos: 'BU', foot: 'D', arch: 'equilibre' };
  const draw = () => {
    show(`<div class="page"><div class="top"><button class="back" data-act="back" aria-label="Retour">←</button><h1>${esc(title)}</h1></div>
     <div class="grid">
      <div class="card"><h3>Identité</h3><div class="col">
        <label class="f">Prénom<input type="text" maxlength="18" value="${esc(st.fn)}" data-in="fn" placeholder="Prénom"></label>
        <label class="f">Nom<input type="text" maxlength="20" value="${esc(st.ln)}" data-in="ln" placeholder="Nom"></label>
        <label class="f">Nationalité<select data-in="nat">${Object.entries(NAT).sort((a, b) => a[1].localeCompare(b[1], 'fr')).map(([k, v]) => `<option value="${k}"${k === st.nat ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
      </div></div>
      <div class="card"><h3>Poste</h3><div class="col">
        <label class="f">Poste<select data-in="pos">${POS.map(p => `<option value="${p}"${p === st.pos ? ' selected' : ''}>${esc(POS_NAME[p])} (${p})</option>`).join('')}</select></label>
        <div><div class="mut sm">Pied fort</div>${seg('foot', [['D', 'Droit'], ['G', 'Gauche']], st.foot)}</div>
      </div></div>
     </div>
     <h3 style="margin:16px 0 8px;font-size:24px">Profil de jeu</h3>
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))">${Object.entries(K.ARCHETYPES).map(([k, a]) => `<button class="li${st.arch === k ? ' sel' : ''}" data-act="arch" data-arg="${k}" style="flex-direction:column;align-items:flex-start;padding:14px"><b style="font:800 22px var(--fc)">${esc(a.n)}</b><span class="sm mut">${esc(a.d)}</span></button>`).join('')}</div>
     <p class="sm mut" style="margin-top:12px">${esc(intro)}</p>
     <div style="position:sticky;bottom:0;padding:12px 0;background:linear-gradient(transparent,var(--bg) 30%)"><button class="btn pri" style="width:100%" data-act="go">${esc(cta)}</button></div></div>`, {
      back: onBack,
      fn: (_, el) => { st.fn = el.value; }, ln: (_, el) => { st.ln = el.value; },
      nat: (_, el) => { st.nat = el.value; }, pos: (_, el) => { st.pos = el.value; },
      foot: v => { st.foot = v; draw(); }, arch: v => { st.arch = v; draw(); },
      go: () => onCreate({ fn: st.fn.trim() || 'Noah', ln: st.ln.trim() || 'Rivière', nat: st.nat, pos: st.pos, foot: st.foot, arch: st.arch })
    });
  };
  draw();
}
// les trois premières offres d'un jeune joueur
export function chooseClubView(c, onSigned, onBack) {
  const ch = c.user.choose;
  const p = K.me(c);
  show(`<div class="page"><div class="top"><button class="back" data-act="back" aria-label="Retour">←</button><h1>Premières offres</h1></div>
   <p class="mut">${esc(K.fullName(p))}, ${esc(POS_NAME[p.pos])}, ${p.age} ans, note ${ovr(p)}. Son agent a reçu trois propositions.</p>
   <div class="grid" style="margin-top:12px">${ch.map((o, i) => { const cb = c.world.clubs[o.club]; return `<div class="card"><div class="row">${badge(cb, 48)}<div><b style="font:800 24px var(--fc)">${esc(cb.name)}</b><div class="sm mut">${esc(K.compName(c, cb.lg + cb.div))}</div></div></div>
     <p style="margin:10px 0 4px"><span class="chip acc">${esc(o.role)}</span> <span class="chip">${o.wage} k€ / semaine</span> <span class="chip">3 ans</span></p><p class="sm mut">${esc(o.note)}</p>
     <p class="sm">Niveau de l'équipe : ${stars(cb.strength)}</p>${(c.profiles || []).some(u => u !== c.user && u.kind === 'player' && !u.choose && c.world.players[u.pid]?.club === o.club) ? `<p class="sm"><span class="chip ok">Coéquipier de ${esc((c.profiles || []).filter(u => u !== c.user && u.kind === 'player' && c.world.players[u.pid]?.club === o.club).map(u => c.world.players[u.pid].fn).join(', '))}</span></p>` : ''}<button class="btn pri" style="width:100%" data-act="sign" data-arg="${i}">Signer</button></div>`; }).join('')}</div></div>`, {
    back: onBack,
    sign: v => { K.chooseClub(c, +v); onSigned(); }
  });
}

function careerMenu() {
  modal(`<h2>Carrière</h2><div class="col">
   ${K.proCount(C) < 3 && !(C.type === 'manager' && C.profiles[K.managerIdx(C)]?.sacked) ? `<button class="btn" data-act="addPro">Créer un joueur (${K.proCount(C)}/3)</button>` : ''}
   <button class="btn" data-act="save">Sauvegarder</button>
   <button class="btn" data-act="quit">Menu principal</button>
   <button class="btn ghost" data-act="close">Fermer</button></div>`, {
    acts: {
      addPro: () => { closeModal(); addProFlow(); },
      save: async () => { if (await save()) toast('Carrière sauvegardée.'); closeModal(); },
      quit: async () => { await save(); closeModal(); HOME(); },
      close: closeModal
    }
  });
}

// ---------- cartes communes ----------
function formDots(f = []) { return f.map(x => `<span title="${x === 'V' ? 'Victoire' : x === 'N' ? 'Nul' : 'Défaite'}" style="display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:2px;font:800 11px/16px var(--fc);text-align:center;background:${x === 'V' ? '#1f7a4b' : x === 'N' ? '#6b6b4a' : '#7a2626'}">${x}</span>`).join(''); }
function tablePos(comp, cid) { const t = C.tables[comp]; if (!t || !t[cid]) return null; return K.sortTable(t).findIndex(x => x.id === cid) + 1; }
function nextCard() {
  const d = K.prepareDay(C);
  if (!d) return `<div class="card"><h3>Saison terminée</h3></div>`;
  const gs = K.userMatches(C);
  const own = gs.find(x => x.idx.includes(C.ap));
  const um = own?.m || gs[0]?.m;
  if (!um) return `<div class="card"><h3>${esc(K.dayLabel(C, d))}</h3><p class="mut">${d.type === 'L' ? '' : C.profiles.length > 1 ? 'Aucun de vos clubs ne dispute ce tour.' : 'Ton équipe ne dispute pas ce tour.'} Les autres matchs seront simulés.</p><button class="btn pri" data-act="next">Passer la journée</button></div>`;
  const who = C.profiles.length > 1 ? gs.map(x => x.idx.map(i => profLabel(C.profiles[i])).join(' + ')) : [];
  const H = cl(um.h), A = cl(um.a);
  const f = id => C.tables[um.comp]?.[id]?.f || C.tables[cl(id).lg + cl(id).div]?.[id]?.f || [];
  const posTxt = id => { const p = tablePos(cl(id).lg + cl(id).div, id); return p ? p + 'e' : ''; };
  return `<div class="hero" style="--c1:${my().c1};--c2:${my().c2}"><div class="shade"></div>
    <div class="row"><span class="chip acc">${esc(K.compName(C, um.comp))}</span><span class="chip">${esc(K.dayLabel(C, d))}</span>${um.ko ? '<span class="chip y">Élimination directe</span>' : ''}</div>
    ${who.length ? `<p class="sm" style="margin:8px 0 0">${gs.length > 1 ? `Aujourd'hui, ${gs.length} matchs à jouer : ` : 'Sur le terrain : '}${who.map(w => `<b>${esc(w)}</b>`).join(gs.length > 1 ? ', puis ' : '')}</p>` : ''}
    <div class="vs" style="margin:12px 0">
      <div>${badge(H, 54)}<br><b>${esc(H.name)}</b><div class="xs">${stars(H.strength)} <span class="mut">${posTxt(um.h)}</span></div><div style="margin-top:4px">${formDots(f(um.h))}</div></div>
      <div class="x">VS</div>
      <div>${badge(A, 54)}<br><b>${esc(A.name)}</b><div class="xs">${stars(A.strength)} <span class="mut">${posTxt(um.a)}</span></div><div style="margin-top:4px">${formDots(f(um.a))}</div></div>
    </div>
    <div class="row" style="justify-content:center"><button class="btn pri" data-act="next" style="min-width:220px">Aller au match ▶</button></div></div>`;
}
function newsCard(n = 6) {
  return `<div class="card"><h3>Actualités</h3>${C.news.length ? `<div class="list">${C.news.slice(0, n).map(x => `<div class="sm" style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)">${esc(x.txt)}</div>`).join('')}</div>` : '<p class="mut sm">Rien pour l\'instant.</p>'}</div>`;
}
function recentResults(n = 5) {
  const out = [];
  for (let i = C.day - 1; i >= 0 && out.length < n; i--) {
    const d = C.days[i]; if (!d.matches) continue;
    const m = d.matches.find(x => (x.h === myId() || x.a === myId()) && x.res);
    if (m) out.push([d, m]);
  }
  if (!out.length) return '<p class="mut sm">Pas encore de match joué cette saison.</p>';
  return `<div class="list">${out.map(([d, m]) => { const ti = m.h === myId() ? 0 : 1; const w = m.winner === ti ? 'V' : m.winner < 0 ? 'N' : 'D'; return `<div class="row sm" style="padding:4px 0">${formDots([w])}<span class="sp">${esc(cl(m.h).short)} <b class="num">${m.res[0]}-${m.res[1]}</b> ${esc(cl(m.a).short)}${m.pens ? ` <span class="xs mut">(tab ${m.pens[0]}-${m.pens[1]})</span>` : ''}</span><span class="xs mut">${esc(K.compName(C, m.comp))}</span></div>`; }).join('')}</div>`;
}
function miniTable(comp, around = 2) {
  const t = K.sortTable(C.tables[comp] || {});
  const i = t.findIndex(x => x.id === myId());
  const a = Math.max(0, Math.min(t.length - (around * 2 + 1), i - around));
  return tableHTML(t.slice(a, a + around * 2 + 1), a, false);
}
function tableHTML(rows, start = 0, full = true) {
  return `<div class="scroll"><table><thead><tr><th>#</th><th>Club</th><th class="num">J</th>${full ? '<th class="num">G</th><th class="num">N</th><th class="num">P</th>' : ''}<th class="num">Diff</th><th class="num">Pts</th>${full ? '<th>Forme</th>' : ''}</tr></thead><tbody>${rows.map((r, k) => `<tr class="${r.id === myId() ? 'me' : ''}"><td class="num">${start + k + 1}</td><td><span class="row" style="gap:6px">${badge(cl(r.id), 20)}${esc(full ? cl(r.id).name : cl(r.id).short)}</span></td><td class="num">${r.p}</td>${full ? `<td class="num">${r.w}</td><td class="num">${r.d}</td><td class="num">${r.l}</td>` : ''}<td class="num">${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td><td class="num"><b>${r.pts}</b></td>${full ? `<td style="white-space:nowrap">${formDots(r.f)}</td>` : ''}</tr>`).join('')}</tbody></table></div>`;
}

// ---------- onglets ----------
const TABS = {
  home() {
    if (isMgr()) {
      const c0 = my(), u = C.user;
      const wages = K.squad(C, c0.id).reduce((s, p) => s + p.wage, 0);
      const offers = u.offersIn.length;
      return {
        html: `${nextCard()}
        <div class="grid" style="margin-top:12px">
          <div class="card"><h3>Le président</h3><p class="sm">Objectif : <b>${esc(K.objText(C))}</b></p><div class="row sm"><span>Confiance</span><span class="sp">${bar(u.conf)}</span><b class="num">${u.conf}</b></div><div class="row sm" style="margin-top:6px"><span>Réputation</span><span class="sp">${bar(u.rep, 'y')}</span><b class="num">${Math.round(u.rep)}</b></div></div>
          <div class="card"><h3>Finances</h3><p class="sm">Budget transferts : <b>${fmtM(c0.budget)}</b><br>Masse salariale : <b>${fmtK(wages)}</b> par semaine</p>${K.windowOpen(C) ? '<span class="chip ok">Mercato ouvert</span>' : '<span class="chip">Mercato fermé</span>'} ${offers ? `<button class="btn sm" data-act="goMarket">${offers} offre${offers > 1 ? 's' : ''} reçue${offers > 1 ? 's' : ''}</button>` : ''}</div>
          <div class="card"><h3>Classement</h3>${miniTable(c0.lg + c0.div)}</div>
          <div class="card"><h3>Derniers résultats</h3>${recentResults()}</div>
          ${newsCard()}
        </div>`,
        acts: { goMarket: () => { TAB = 'market'; SUB.mk = 'offers'; hub(); } }
      };
    }
    const u = C.user, p = K.me(C), st = p.st;
    const stCol = { Titulaire: 'ok', Rotation: 'y', Remplaçant: 'bad', Espoir: '' }[u.status] || '';
    const ev = u.event ? K.EVENTS[u.event] : null;
    return {
      html: `${ev ? `<div class="card evcard" style="margin-bottom:12px"><div class="xs mut">Décision à prendre</div><h3>${esc(K.evText(C, ev.t))}</h3><p class="sm">${esc(K.evText(C, ev.d))}</p>
        <div class="row w">${ev.ch.map((x, i) => `<button class="btn${i === 0 ? ' pri' : ''}" data-act="evc" data-arg="${i}">${esc(K.evText(C, x[0]))}</button>`).join('')}</div>
        <p class="xs mut" style="margin:8px 0 0">Sans réponse avant le prochain match, l'occasion passe.</p></div>` : ''}
      ${nextCard()}
      <div class="grid" style="margin-top:12px">
        <div class="card"><h3>Ta situation</h3><p><span class="chip ${stCol}">${esc(u.status)}</span> <span class="chip">${esc(POS_NAME[p.pos])}</span> <span class="chip">${p.age} ans</span>${p.num ? ` <span class="chip">n° ${p.num}</span>` : ''}${u.captain ? ' <span class="chip acc">Capitaine</span>' : ''}${p.setPieces ? ' <span class="chip y">Tireur désigné</span>' : ''}</p>
          <div class="row sm"><span style="width:110px">Confiance du coach</span><span class="sp">${bar(u.trust)}</span><b class="num">${Math.round(u.trust)}</b></div>
          <div class="row sm" style="margin-top:6px"><span style="width:110px">Popularité</span><span class="sp">${bar(u.fans, 'y')}</span><b class="num">${Math.round(u.fans)}</b></div>
          <div class="row sm" style="margin-top:6px"><span style="width:110px">Forme physique</span><span class="sp">${bar(p.fit)}</span><b class="num">${Math.round(p.fit)}</b></div>
          ${p.inj ? `<p class="sm" style="color:var(--bad)">Blessé encore ${p.inj} semaine${p.inj > 1 ? 's' : ''}.</p>` : ''}${p.sus ? '<p class="sm" style="color:var(--bad)">Suspendu pour le prochain match.</p>' : ''}</div>
        <div class="card"><h3>Niveau ${u.lvl}</h3><div class="row sm"><span class="sp">${bar(u.xp / K.xpNeed(u.lvl) * 100, 'y')}</span><span class="num">${u.xp} / ${K.xpNeed(u.lvl)} XP</span></div>
          <p class="sm" style="margin-top:8px">Note générale <b style="font:800 28px var(--fc)">${ovr(p)}</b> · ${u.sp} point${u.sp > 1 ? 's' : ''} de compétence ${u.sp ? '<button class="btn sm" data-act="goMe">Dépenser</button>' : ''}</p></div>
        <div class="card"><h3>Objectifs du coach</h3>${u.obj.length ? `<ul class="sm" style="margin:0;padding-left:18px">${u.obj.map(o => `<li>${esc(o.t)}</li>`).join('')}</ul>` : '<p class="mut sm">Aucun pour l\'instant.</p>'}</div>
        <div class="card"><h3>Ta saison</h3><div class="face" style="grid-template-columns:repeat(4,1fr)"><div><b>${st.mj}</b><span>Matchs</span></div><div><b>${st.b}</b><span>Buts</span></div><div><b>${st.pd}</b><span>Passes D</span></div><div><b>${st.mj ? fr1(st.nt / st.mj) : '-'}</b><span>Note moy.</span></div></div></div>
        <div class="card"><h3>Derniers résultats</h3>${recentResults()}</div>
        ${u.offers.length ? `<div class="card"><h3>Offres de clubs</h3><p class="sm">${u.offers.length} club${u.offers.length > 1 ? 's' : ''} veu${u.offers.length > 1 ? 'lent' : 't'} te recruter.</p><button class="btn" data-act="goContract">Voir</button></div>` : ''}
        ${newsCard(4)}
      </div>`,
      acts: {
        goMe: () => { TAB = 'me'; hub(); }, goContract: () => { TAB = 'contract'; hub(); },
        evc: async i => { const msg = K.answerEvent(C, +i); if (msg) { toast(msg, 4200); await save(); } rerender(); }
      }
    };
  },

  // ----- manager : effectif -----
  squad() {
    const sq = K.squad(C, myId());
    const order = { G: 0, D: 1, M: 2, A: 3 };
    const sorts = { pos: (a, b) => order[posGroup(a.pos)] - order[posGroup(b.pos)] || ovr(b) - ovr(a), ovr: (a, b) => ovr(b) - ovr(a), age: (a, b) => a.age - b.age, val: (a, b) => valueOf(b) - valueOf(a) };
    sq.sort(sorts[SUB.sq]);
    const xi = new Set(K.lineupFor(C, myId()).xi.map(p => p.id));
    return {
      html: `<div class="row w" style="margin-bottom:10px"><span class="mut sm">Trier :</span>${seg('sort', [['pos', 'Poste'], ['ovr', 'Note'], ['age', 'Âge'], ['val', 'Valeur']], SUB.sq)}<span class="sp"></span><span class="mut sm">${sq.length} joueurs</span></div>
       <div class="card scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th class="num">Âge</th><th class="num">Note</th><th class="num">Pot.</th><th>Forme</th><th class="num">Moral</th><th class="num">Valeur</th><th class="num">Contrat</th></tr></thead><tbody>
       ${sq.map(p => `<tr class="tap" data-act="player" data-arg="${p.id}"><td>${posTag(p.pos)}</td><td>${xi.has(p.id) ? '<b>' : ''}${esc(p.fn[0] + '. ' + p.ln)}${xi.has(p.id) ? '</b>' : ''} ${p.inj ? `<span class="chip bad">Blessé ${p.inj} sem.</span>` : ''}${p.sus ? '<span class="chip bad">Suspendu</span>' : ''}${p.youth ? '<span class="chip">Formé au club</span>' : ''}</td><td class="num">${p.age}</td><td class="num">${ovrTag(ovr(p))}</td><td class="num mut">${potTxt(p, true)}</td><td style="min-width:70px">${bar(p.fit)}</td><td class="num">${moodIcon(p.morale)}</td><td class="num">${fmtM(valueOf(p))}</td><td class="num">${p.until ? p.until + 1 : '-'}</td></tr>`).join('')}
       </tbody></table></div>`,
      acts: { sort: v => { SUB.sq = v; rerender(); }, player: v => playerModal(+v) }
    };
  },

  // ----- manager : tactique et composition -----
  tactics() {
    const u = C.user;
    const tac = u.tactics;
    ensureLineup();
    const ids = u.lineup;
    const slots = FORMATIONS[tac.formation];
    const sq = K.squad(C, myId());
    const inXI = new Set(ids);
    const res = sq.filter(p => !inXI.has(p.id)).sort((a, b) => ovr(b) - ovr(a));
    const sel = SUB.sel;
    const slotHTML = slots.map(([pos, fx, fy], i) => {
      const p = pl(ids[i]);
      const left = 50 - fy * 40, top = 91 - fx / .8 * 80;
      const bad = !p || p.inj || p.sus;
      const fit = p ? ovrAt(p.a, pos) : 0;
      return `<button class="slot${sel === 's' + i ? ' sel' : ''}" data-act="slot" data-arg="${i}" style="left:${left}%;top:${top}%" aria-label="${pos} ${p ? esc(K.fullName(p)) : 'vide'}"><span class="disc" style="background:${bad ? '#7a2626' : my().c1};color:${hexText(my().c1)}">${fit || '?'}</span><span class="nm">${pos} ${p ? esc(p.ln) : '—'}</span></button>`;
    }).join('');
    return {
      html: `<div class="grid">
        <div class="card"><h3>Composition</h3><p class="xs mut">Touche un joueur sur le terrain puis un autre (terrain ou liste) pour les échanger. Le chiffre est sa note à ce poste.</p>
          <div class="pitch">${slotHTML}</div>
          <div class="row w" style="margin-top:10px"><button class="btn sm" data-act="auto">Compo automatique</button></div>
          <h3 style="margin-top:12px;font-size:18px">Remplaçants et réserve</h3>
          <div class="list">${res.map(p => `<button class="li${sel === 'p' + p.id ? ' sel' : ''}" data-act="res" data-arg="${p.id}">${posTag(p.pos)}<span class="sp">${esc(K.fullName(p))} ${p.inj ? '<span class="chip bad">Blessé</span>' : ''}${p.sus ? '<span class="chip bad">Suspendu</span>' : ''}</span><span style="width:60px">${bar(p.fit)}</span>${ovrTag(ovr(p))}</button>`).join('')}</div></div>
        <div class="col">
          <div class="card"><h3>Consignes</h3>${tacticsHTML(tac)}</div>
          <div class="card"><h3>Entraînement de la semaine</h3>${seg('train', [['equilibre', 'Équilibré'], ['attaque', 'Attaque'], ['defense', 'Défense'], ['physique', 'Physique'], ['technique', 'Technique'], ['recup', 'Récupération']], u.train)}<p class="xs mut" style="margin-top:6px">Les séances font progresser les joueurs de moins de 31 ans. Plus le centre d'entraînement est bon, plus les progrès sont rapides.</p></div>
        </div></div>`,
      acts: {
        ...tacticsActs(tac, rerender, () => { }),
        form: v => { tac.formation = v; u.lineup = null; SUB.sel = null; ensureLineup(); rerender(); },
        auto: () => { u.lineup = null; ensureLineup(true); SUB.sel = null; rerender(); },
        train: v => { u.train = v; rerender(); },
        slot: v => {
          const i = +v;
          if (!SUB.sel) SUB.sel = 's' + i;
          else if (SUB.sel[0] === 's') { const j = +SUB.sel.slice(1); [ids[i], ids[j]] = [ids[j], ids[i]]; SUB.sel = null; }
          else { ids[i] = +SUB.sel.slice(1); SUB.sel = null; }
          rerender();
        },
        res: v => {
          if (SUB.sel && SUB.sel[0] === 's') { ids[+SUB.sel.slice(1)] = +v; SUB.sel = null; }
          else SUB.sel = SUB.sel === 'p' + v ? null : 'p' + v;
          rerender();
        }
      }
    };
  },

  // ----- manager : mercato -----
  market() {
    const c0 = my(), u = C.user, open = K.windowOpen(C);
    const d = K.currentDay(C);
    const status = open ? (C.day <= 3 ? 'Mercato d\'été ouvert (jusqu\'à la 3e journée)' : 'Mercato d\'hiver ouvert') : (d && d.type === 'L' && d.round < K.WINTER[0] ? `Mercato fermé : réouverture à la journée ${K.WINTER[0]}` : 'Mercato fermé jusqu\'à l\'été');
    let body = '', acts = {};
    if (SUB.mk === 'search') {
      const f = SUB.f;
      const list = K.searchPlayers(C, { pos: f.pos === 'tous' ? null : f.pos, maxAge: f.maxAge, minOvr: f.minOvr, maxVal: f.budget ? Math.max(0, c0.budget) : null, lg: f.lg, q: f.q }).slice(0, 50);
      body = `<div class="card" style="margin-bottom:10px"><div class="col">
         <div class="row w">${seg('fpos', [['tous', 'Tous'], ['G', 'Gardiens'], ['D', 'Défenseurs'], ['M', 'Milieux'], ['A', 'Attaquants']], f.pos)}</div>
         <div class="row w">${seg('flg', [['tous', 'Toutes ligues'], ...LEAGUES.map(l => [l.id, l.name]), ['libre', 'Libres']], f.lg)}</div>
         <div class="row w"><label class="f" style="flex:1">Âge max <select data-in="fage">${[40, 30, 27, 24, 21].map(a => `<option value="${a}"${a === f.maxAge ? ' selected' : ''}>${a === 40 ? 'Peu importe' : a + ' ans'}</option>`).join('')}</select></label>
         <label class="f" style="flex:1">Note min <select data-in="fovr">${[0, 60, 65, 70, 75, 80, 85].map(a => `<option value="${a}"${a === f.minOvr ? ' selected' : ''}>${a || 'Peu importe'}</option>`).join('')}</select></label>
         <label class="f" style="flex:2">Nom <input type="text" value="${esc(f.q)}" data-in="fq" placeholder="Chercher un nom"></label></div>
         <div>${seg('fbud', [['1', 'Dans mon budget'], ['0', 'Tous les prix']], f.budget ? '1' : '0')}</div></div></div>
       <div class="card scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th>Club</th><th class="num">Âge</th><th class="num">Note</th><th class="num">Pot.</th><th class="num">Valeur</th></tr></thead><tbody>
       ${list.length ? list.map(p => `<tr class="tap" data-act="player" data-arg="${p.id}"><td>${posTag(p.pos)}</td><td>${esc(p.fn[0] + '. ' + p.ln)} ${u.shortlist.includes(p.id) ? '★' : ''}</td><td class="sm">${p.club ? esc(cl(p.club).short) : '<span class="chip">Libre</span>'}</td><td class="num">${p.age}</td><td class="num">${ovrTag(ovr(p))}</td><td class="num mut">${potTxt(p)}</td><td class="num">${fmtM(valueOf(p))}</td></tr>`).join('') : '<tr><td colspan="7" class="mut">Aucun joueur ne correspond.</td></tr>'}</tbody></table></div>`;
      const reset = () => rerender();
      acts = {
        fpos: v => { f.pos = v; reset(); }, flg: v => { f.lg = v; reset(); }, fbud: v => { f.budget = v === '1'; reset(); },
        fage: (_, el) => { f.maxAge = +el.value; reset(); }, fovr: (_, el) => { f.minOvr = +el.value; reset(); },
        fq: (_, el) => { f.q = el.value; clearTimeout(SUB.qT); SUB.qT = setTimeout(() => { rerender(); const i = scr.querySelector('[data-in=fq]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 450); },
        player: v => playerModal(+v)
      };
    } else if (SUB.mk === 'short') {
      const list = u.shortlist.map(pl).filter(Boolean);
      body = `<div class="card">${list.length ? `<div class="list">${list.map(p => `<button class="li" data-act="player" data-arg="${p.id}">${posTag(p.pos)}<span class="sp">${esc(K.fullName(p))}<br><span class="xs mut">${p.club ? esc(cl(p.club).name) : 'Libre'} · ${p.age} ans</span></span>${ovrTag(ovr(p))}<span class="num sm">${fmtM(valueOf(p))}</span></button>`).join('')}</div>` : '<p class="mut">Ajoute des joueurs à ta liste depuis la recherche (★).</p>'}</div>`;
      acts = { player: v => playerModal(+v) };
    } else {
      body = `<div class="card">${u.offersIn.length ? `<div class="list">${u.offersIn.map((o, i) => { const p = pl(o.pid); return p ? `<div class="li">${posTag(p.pos)}<span class="sp"><b>${esc(K.fullName(p))}</b><br><span class="sm">${esc(cl(o.club).name)} propose <b>${fmtM(o.fee)}</b> <span class="mut">(valeur ${fmtM(valueOf(p))})</span></span></span><button class="btn sm pri" data-act="acc" data-arg="${i}" ${open ? '' : 'disabled'}>Vendre</button><button class="btn sm ghost" data-act="ref" data-arg="${i}">Refuser</button></div>` : ''; }).join('')}</div>` : '<p class="mut">Aucune offre pour tes joueurs.</p>'}</div>`;
      acts = {
        acc: async v => { const o = u.offersIn[+v]; const p = pl(o.pid); if (await confirmBox('Vendre ' + K.fullName(p) + ' ?', `${cl(o.club).name} paie ${fmtM(o.fee)}.`, 'Vendre')) { K.sellPlayer(C, +v, true); await save(); toast('Transfert conclu.'); } rerender(); },
        ref: v => { K.sellPlayer(C, +v, false); rerender(); }
      };
    }
    return {
      html: `<div class="card" style="margin-bottom:10px"><div class="row w"><span class="chip ${open ? 'ok' : ''}">${esc(status)}</span><span class="sp"></span><span class="sm">Budget <b>${fmtM(c0.budget)}</b></span></div></div>
        <div class="row w" style="margin-bottom:10px">${seg('mk', [['search', 'Recherche'], ['short', 'Liste de suivi (' + u.shortlist.length + ')'], ['offers', 'Offres reçues (' + u.offersIn.length + ')']], SUB.mk)}</div>${body}`,
      acts: { ...acts, mk: v => { SUB.mk = v; rerender(); } }
    };
  },

  // ----- compétitions (commun) -----
  comps() {
    const c0 = my();
    const comp = SUB.comp || (c0.lg + c0.div);
    const isLeague = comp.length === 3;
    let body;
    if (isLeague) {
      const t = K.sortTable(C.tables[comp]);
      const sc = K.topScorers(C, comp, 10);
      body = `<div class="grid"><div class="card" style="grid-column:1/-1"><h3>${esc(K.compName(C, comp))}</h3>${tableHTML(t)}<p class="xs mut" style="margin-top:6px">${comp[2] === '1' ? 'Les 3 derniers descendent. Les 4 premiers jouent la ' + esc(K.compName(C, 'EU')) + ' la saison suivante.' : 'Les 3 premiers montent.'}</p></div>
        <div class="card"><h3>Buteurs</h3>${sc.length ? `<table><tbody>${sc.map((p, i) => `<tr class="${p.club === myId() ? 'me' : ''}"><td class="num">${i + 1}</td><td>${esc(K.fullName(p))}<br><span class="xs mut">${esc(cl(p.club).name)}</span></td><td class="num"><b>${p.st.b}</b></td></tr>`).join('')}</tbody></table>` : '<p class="mut sm">Pas encore de but.</p>'}</div></div>`;
    } else {
      const cup = C.cups[comp];
      const alive = cup.alive.map(cl).sort((a, b) => b.strength - a.strength);
      body = `<div class="card"><h3>${esc(cup.name)}</h3>${cup.winner ? `<p>Vainqueur : <b>${esc(cl(cup.winner).name)}</b></p>` : `<p class="sm">${alive.length} équipes encore en course. ${cup.alive.includes(myId()) ? '<span class="chip ok">Tu es qualifié</span>' : (comp === 'EU' || comp === c0.lg) ? '<span class="chip">Éliminé ou non qualifié</span>' : ''}</p>`}
        <div class="list" style="max-height:420px;overflow:auto">${alive.map(x => `<div class="li${x.id === myId() ? ' sel' : ''}">${badge(x, 24)}<span class="sp">${esc(x.name)}</span><span class="xs mut">${esc(K.compName(C, x.lg + x.div))}</span></div>`).join('')}</div></div>`;
    }
    const opts = [];
    for (const L of C.world.leagues) { opts.push([L.id + '1', L.name]); opts.push([L.id + '2', L.d2]); }
    for (const k in C.cups) opts.push([k, C.cups[k].name]);
    return {
      html: `<label class="f" style="margin-bottom:10px">Compétition<select data-in="comp">${opts.map(([k, n]) => `<option value="${k}"${k === comp ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>${body}`,
      acts: { comp: (_, el) => { SUB.comp = el.value; rerender(); } }
    };
  },

  // ----- manager : club -----
  club() {
    const c0 = my(), u = C.user;
    const wages = K.squad(C, c0.id).reduce((s, p) => s + p.wage, 0);
    const youth = u.youth.map(pl).filter(Boolean);
    const fac = (k, n, d) => { const cost = K.facilityCost(C, k); return `<div class="li"><span class="sp"><b>${n}</b> <span class="chip">Niveau ${c0.fac[k]} / 5</span><br><span class="xs mut">${d}</span></span>${cost === null ? '<span class="chip ok">Maximum</span>' : `<button class="btn sm" data-act="up" data-arg="${k}" ${c0.budget >= cost ? '' : 'disabled'}>Améliorer · ${fmtM(cost)}</button>`}</div>`; };
    return {
      html: `<div class="grid">
       <div class="card"><h3>${esc(c0.name)}</h3><p class="sm">${esc(c0.stadium)} · ${c0.cap.toLocaleString('fr-FR')} places<br>Budget transferts : <b>${fmtM(c0.budget)}</b><br>Salaires : <b>${fmtK(wages)}</b> par semaine</p>
         <p class="xs mut">Recettes : droits TV chaque semaine, billetterie à domicile, primes de coupe. Les salaires sont prélevés chaque semaine.</p></div>
       <div class="card"><h3>Installations</h3><div class="list">${fac('train', 'Centre d\'entraînement', 'Accélère la progression et la récupération.')}${fac('youth', 'Centre de formation', 'Meilleurs jeunes chaque saison.')}</div></div>
       <div class="card"><h3>Centre de formation</h3>${youth.length ? `<div class="list">${youth.map(p => `<div class="li">${posTag(p.pos)}<span class="sp">${esc(K.fullName(p))}<br><span class="xs mut">${p.age} ans · potentiel ${p.pot - 3}-${Math.min(99, p.pot + 3)}</span></span>${ovrTag(ovr(p))}<button class="btn sm" data-act="promo" data-arg="${p.id}">Promouvoir</button><button class="btn sm ghost" data-act="rel" data-arg="${p.id}" aria-label="Libérer">✕</button></div>`).join('')}</div>` : '<p class="mut sm">Pas de jeune prometteur pour l\'instant. De nouveaux arrivent chaque été.</p>'}</div>
       ${u.jobOffers.length ? `<div class="card"><h3>Propositions de poste</h3><div class="list">${u.jobOffers.map(id => `<div class="li">${badge(cl(id), 28)}<span class="sp">${esc(cl(id).name)}<br><span class="xs mut">${esc(K.compName(C, cl(id).lg + cl(id).div))}</span></span><button class="btn sm" data-act="job" data-arg="${id}">Accepter</button></div>`).join('')}</div></div>` : ''}
       <div class="card"><h3>Palmarès</h3>${u.trophies.length ? `<ul class="sm" style="margin:0;padding-left:18px">${u.trophies.map(t => `<li>${esc(t.t)} (${t.season}-${String(t.season + 1).slice(2)})</li>`).join('')}</ul>` : '<p class="mut sm">Aucun trophée pour l\'instant.</p>'}
         ${u.seasons.length ? `<table style="margin-top:8px"><thead><tr><th>Saison</th><th>Club</th><th>Classement</th><th>Objectif</th></tr></thead><tbody>${u.seasons.map(s => `<tr><td>${s.season}</td><td>${esc(s.club)}</td><td>${s.pos ? s.pos + 'e' : '-'}</td><td>${s.obj === undefined ? '-' : s.obj ? '✓' : '✗'}</td></tr>`).join('')}</tbody></table>` : ''}</div>
      </div>`,
      acts: {
        up: async k => { const r = K.upgradeFacility(C, k); toast(r.msg); if (r.ok) await save(); rerender(); },
        promo: async v => { K.promoteYouth(C, +v); toast('Le jeune signe son premier contrat pro.'); await save(); rerender(); },
        rel: async v => { if (await confirmBox('Libérer ce jeune ?', 'Il quittera le centre de formation.', 'Libérer')) { K.releaseYouth(C, +v); await save(); } rerender(); },
        job: async id => { if (await confirmBox('Rejoindre ' + cl(id).name + ' ?', 'Tu quittes ton club actuel immédiatement.', 'Signer')) { K.takeJob(C, id); SUB.sel = null; await save(); TAB = 'home'; } hub(); }
      }
    };
  },

  // ----- messages (commun) -----
  inbox() {
    return {
      html: `<div class="card">${C.inbox.length ? `<div class="list">${C.inbox.map((m, i) => `<button class="li" data-act="open" data-arg="${i}">${m.read ? '' : '<span class="chip acc">Nouveau</span>'}<span class="sp"><b>${esc(m.subj)}</b><br><span class="xs mut">${esc(m.from)} · ${m.season}-${String(m.season + 1).slice(2)}</span></span></button>`).join('')}</div>` : '<p class="mut">Boîte vide.</p>'}
        ${C.inbox.some(m => !m.read) ? '<button class="btn sm" data-act="all" style="margin-top:10px">Tout marquer comme lu</button>' : ''}</div>`,
      acts: {
        open: v => {
          const m = C.inbox[+v]; m.read = true;
          const a = m.act;
          modal(`<h2 style="font-size:26px">${esc(m.subj)}</h2><p class="xs mut">De : ${esc(m.from)}</p><p>${esc(m.body)}</p><div class="row" style="justify-content:flex-end;margin-top:12px">${a?.kind === 'offerIn' ? '<button class="btn" data-act="go" data-arg="offers">Voir l\'offre</button>' : ''}${a?.kind === 'job' ? '<button class="btn" data-act="go" data-arg="club">Voir le poste</button>' : ''}<button class="btn pri" data-act="ok">OK</button></div>`,
            { acts: { ok: closeModal, go: k => { closeModal(); if (k === 'offers') { TAB = 'market'; SUB.mk = 'offers'; } else TAB = 'club'; hub(); } }, onClose: rerender });
        },
        all: () => { C.inbox.forEach(m => { m.read = true; }); rerender(); }
      }
    };
  },

  // ----- joueur : progression -----
  me() {
    const p = K.me(C), u = C.user;
    const g = posGroup(p.pos);
    const avail = TRAITS_BY_POS[g].filter(t => !p.traits.includes(t));
    const tc = K.traitCost(C), pc = K.plusCost(C), plus = p.traits2 || [];
    const starRow = (k, label) => { const v = p[k] || 1, cst = K.starCost(v); return `<div class="attr"><span>${label}</span><span class="v stars5">${'★'.repeat(v)}<span class="mut">${'★'.repeat(5 - v)}</span></span><button class="btn sm" data-act="star" data-arg="${k}" ${v < 5 && u.sp >= cst ? '' : 'disabled'}>${v < 5 ? '+★ · ' + cst : 'Max'}</button></div>`; };
    const cur = p.celeb || '';
    const form = (u.form || []).slice(-6);
    const sty = styleOf({ id: p.id, p: { style: p.style } });
    const club = cl(K.clubOf(C)), kit = club ? K.kitFor(club, false) : { s: '#2a6cff', sh: '#ffffff', so: '#2a6cff', s2: '#ffffff' };
    const chip = (k, v, n, d) => `<button class="li cel${sty[k] === v ? ' sel' : ''}" data-act="sty" data-arg="${k}:${v}"><span class="sp"><b>${esc(n)}</b><br><span class="xs mut">${esc(d)}</span></span>${sty[k] === v ? '<span class="chip ok">Choisi</span>' : ''}</button>`;
    const sw = (k) => `<div class="row w" style="gap:6px">${BOOT_COLORS.map(([n, c], i) => `<button class="swatch${sty[k] === i ? ' sel' : ''}" data-act="sty" data-arg="${k}:${i}" title="${esc(n)}" aria-label="${esc(n)}" style="background:${c}"></button>`).join('')}</div>`;
    const runList = (tbl, kind, curK) => `<div class="celebs">${Object.entries(tbl).map(([k, e]) => `<button class="li cel${curK === k ? ' sel' : ''}" data-act="run" data-arg="${kind}:${k}"><span class="sp"><b>${esc(e.n)}</b><br><span class="xs mut">${esc(e.d)}</span></span>${curK === k ? '<span class="chip ok">Choisie</span>' : ''}</button>`).join('')}</div>`;
    const styleCard = `<div class="card"><h3>Ton style</h3><p class="xs mut" style="margin-top:-4px">Ce que ton joueur porte sur le terrain en 3D. Marques et modèles inventés.</p>
         <div class="row" style="align-items:flex-start;gap:14px"><div class="stylepv">${styleSvg(sty, kit, SKINS[p.skin ?? 1] || SKINS[1])}</div><div class="sp">
         <h4>Crampons</h4><div class="celebs">${Object.entries(BOOT_MODELS).map(([k, e]) => chip('boot', k, e.n, e.d)).join('')}</div>
         <p class="xs mut" style="margin:8px 0 4px">Couleur</p>${sw('bc')}<p class="xs mut" style="margin:8px 0 4px">Talon</p>${sw('ba')}</div></div>
         <h4>Maillot</h4><div class="celebs">${Object.entries(TUCKS).map(([k, e]) => chip('tuck', k, e.n, e.d)).join('')}</div><p class="xs mut" style="margin:4px 0 0">${esc(TUCK_RULE)}</p>
         <h4>Coupe du maillot</h4><div class="celebs">${Object.entries(FITS).map(([k, e]) => chip('fit', k, e.n, e.d)).join('')}</div>
         <h4>Chaussettes</h4><div class="celebs">${Object.entries(SOCKS).map(([k, e]) => chip('socks', k, e.n, e.d)).join('')}</div><p class="xs mut" style="margin:4px 0 0">${esc(SOCK_RULE)}</p></div>
       <div class="card"><h3>Courses d'élan</h3><p class="xs mut" style="margin-top:-4px">Ton geste avant de frapper. Il change un peu la puissance ou la précision.</p>
         <h4>Penalty</h4>${runList(PEN_RUNS, 'pen', PEN_RUNS[p.penRun] ? p.penRun : 'classique')}
         <h4>Coup franc direct</h4>${runList(FK_RUNS, 'fk', FK_RUNS[p.fkRun] ? p.fkRun : 'classique')}</div>`;
    return {
      html: `<div class="grid">
       <div class="card"><div class="row"><div><b style="font:800 64px/1 var(--fc);color:var(--acc2)">${ovr(p)}</b><div class="pos ${g}" style="display:inline-block">${p.pos}</div></div><div class="sp"><b style="font:800 26px/1 var(--fc)">${esc(K.fullName(p))}</b><div class="sm mut">${esc(NAT[p.nat] || p.nat)} · ${p.age} ans · pied ${p.foot === 'G' ? 'gauche' : 'droit'} · ${p.h} cm</div><div class="sm">Gestes ${'★'.repeat(p.sm)} · Mauvais pied ${'★'.repeat(p.wf)}</div></div></div>
         <div class="face" style="margin-top:12px">${faceStats(p.a).map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
         ${form.length ? `<div class="row sm" style="margin-top:10px;gap:6px"><span class="mut">Forme</span>${form.map(r => `<span class="chip ${r >= 7.5 ? 'ok' : r < 6 ? 'bad' : ''}" style="min-width:38px;justify-content:center">${fr1(r)}</span>`).join('')}</div>` : ''}
         <div class="row w" style="margin-top:12px;align-items:flex-end"><label class="f" style="width:120px">Numéro<input type="number" min="1" max="99" value="${p.num || ''}" data-in="num" inputmode="numeric"></label><button class="btn sm" data-act="setNum">Prendre ce numéro</button></div>
         <p class="xs mut" style="margin:6px 0 0">S'il est déjà pris, tu l'échanges avec le coéquipier qui le porte.</p></div>
       <div class="card"><h3>Points de compétence : ${u.sp}</h3><p class="xs mut">Tu en gagnes 2 à chaque niveau. Plus un attribut est haut, plus il coûte cher.</p>
         ${ATTRS.filter(k => k !== 'gb' || p.pos === 'G').map(k => { const cst = K.attrCost(p.a[k]); return `<div class="attr"><span>${esc(ATTR_NAME[k])}</span><span class="v" style="color:${p.a[k] >= 80 ? 'var(--acc2)' : p.a[k] >= 70 ? 'var(--ok)' : 'inherit'}">${p.a[k]}</span><button class="btn sm" data-act="attr" data-arg="${k}" ${u.sp >= cst && p.a[k] < 99 ? '' : 'disabled'} aria-label="Améliorer ${esc(ATTR_NAME[k])} pour ${cst} point${cst > 1 ? 's' : ''}">+${cst}</button></div>`; }).join('')}
         <h3 style="margin-top:14px">Technique</h3>
         ${starRow('sm', 'Gestes techniques')}${starRow('wf', 'Mauvais pied')}
         <p class="xs mut" style="margin:6px 0 0">Plus d'étoiles de gestes : dribbles et feintes qui passent mieux. Mauvais pied : tes frappes et passes de l'autre pied deviennent aussi justes (5 étoiles = aucune différence).</p></div>
       <div class="card"><h3>Styles de jeu</h3>${p.traits.length ? `<div class="list" style="margin-bottom:10px">${p.traits.map(t => { const isP = plus.includes(t); return `<div class="li"><span class="sp"><b>${esc(TRAITS[t].n)}${isP ? ' +' : ''}</b> ${isP ? '<span class="chip acc">Style +</span>' : ''}<br><span class="xs mut">${esc(TRAITS[t].d)}${isP ? ' Effet renforcé.' : ''}</span></span>${isP ? '' : u.lvl >= K.PLUS_LVL ? `<button class="btn sm" data-act="plus" data-arg="${t}" ${u.sp >= pc ? '' : 'disabled'}>Passer en + · ${pc}</button>` : ''}</div>`; }).join('')}</div>${u.lvl < K.PLUS_LVL ? `<p class="xs mut">Au niveau ${K.PLUS_LVL}, chaque style peut passer en version + (effet renforcé).</p>` : ''}` : ''}
         ${u.lvl < 3 ? '<p class="sm mut">Débloqués au niveau 3.</p>' : `<p class="xs mut">Nouveau style : ${tc} points.</p><div class="list">${avail.map(t => `<div class="li"><span class="sp"><b>${esc(TRAITS[t].n)}</b><br><span class="xs mut">${esc(TRAITS[t].d)}</span></span><button class="btn sm" data-act="trait" data-arg="${t}" ${u.sp >= tc ? '' : 'disabled'}>Acheter</button></div>`).join('')}</div>`}</div>
       <div class="card"><h3>Ta célébration</h3><p class="xs mut" style="margin-top:-4px">Ton joueur la fait en 3D quand il marque.</p>
         <div class="celebs">${Object.entries(K.CELEBS).map(([k, e]) => { const lock = K.celebLock(C, k); return `<button class="li cel${cur === k ? ' sel' : ''}" data-act="celeb" data-arg="${k}" ${lock ? 'disabled' : ''}><span class="ci">${e.i}</span><span class="sp"><b>${esc(e.n)}</b><br><span class="xs mut">${lock ? '🔒 ' + esc(lock) : esc(e.d)}</span></span>${cur === k ? '<span class="chip ok">Choisie</span>' : ''}</button>`; }).join('')}</div></div>
       ${styleCard}
      </div>`,
      acts: {
        attr: k => { if (K.spendAttr(C, k)) rerender(); },
        trait: async t => { if (K.buyTrait(C, t)) { toast('Nouveau style : ' + TRAITS[t].n); await save(); rerender(); } },
        plus: async t => { if (K.upgradeTrait(C, t)) { toast(TRAITS[t].n + ' passe en version + !'); await save(); rerender(); } },
        star: async k => { if (K.buyStar(C, k)) { toast(k === 'sm' ? 'Gestes techniques : une étoile de plus !' : 'Mauvais pied : une étoile de plus !'); await save(); rerender(); } },
        celeb: async k => { if (K.setCeleb(C, k)) { toast('Célébration : ' + K.CELEBS[k].n); await save(); rerender(); } },
        sty: async a => { const [k, v] = a.split(':'); if (K.setStyle(C, k, v)) { await save(); rerender(); } },
        run: async a => { const [kind, k] = a.split(':'); const T = kind === 'pen' ? PEN_RUNS : FK_RUNS; if (!T[k]) return; K.setRun(C, kind, k); toast((kind === 'pen' ? 'Penalty' : 'Coup franc') + ' : ' + T[k].n); await save(); rerender(); },
        num: () => { },
        setNum: async () => { const v = +($('#screen input[data-in=num]')?.value || 0); const r = K.setNumber(C, v); if (!r) { toast(v === 1 ? 'Le n° 1 est réservé aux gardiens.' : 'Choisis un numéro entre 1 et 99.'); return; } toast(r === true ? 'Tu portes désormais le n° ' + v + '.' : `Tu prends le n° ${v} ; ${r.fn} ${r.ln} récupère ton ancien numéro.`, 3600); await save(); rerender(); }
      }
    };
  },

  // ----- joueur : entraînement -----
  train() {
    const p = K.me(C), u = C.user;
    const done = u.trainedDay === C.day;
    const list = Object.entries(K.TRAININGS).filter(([k]) => (k === 'gardien') === (p.pos === 'G') || k === 'repos' || (p.pos === 'G' && k === 'physique'));
    return {
      html: `<div class="card" style="margin-bottom:12px"><div class="row sm"><span style="width:120px">Forme physique</span><span class="sp">${bar(p.fit)}</span><b class="num">${Math.round(p.fit)}</b></div><p class="xs mut" style="margin-top:6px">Une séance par journée. Réussis l'exercice pour progresser plus vite et gagner la confiance du coach. Attention à la fatigue avant les matchs.</p></div>
        ${done ? '<div class="card"><h3>Séance terminée</h3><p class="mut">Reviens après le prochain match.</p></div>' : `<div class="grid">${list.map(([k, t]) => `<button class="li" data-act="go" data-arg="${k}" style="flex-direction:column;align-items:flex-start;padding:14px"><b style="font:800 22px var(--fc)">${esc(t.n)}</b><span class="sm mut">${t.a.length ? t.a.map(a => ATTR_NAME[a]).join(', ') : 'Récupère ' + (-t.f) + ' de forme'}</span><span class="xs">${t.f > 0 ? 'Fatigue −' + t.f : 'Forme +' + (-t.f)} · ${t.xp} XP</span></button>`).join('')}</div>`}`,
      acts: { go: k => trainingGame(k) }
    };
  },

  // ----- joueur : contrat -----
  contract() {
    const p = K.me(C), u = C.user, c0 = my();
    return {
      html: `<div class="grid">
       <div class="card"><div class="row">${badge(c0, 44)}<div><b style="font:800 24px var(--fc)">${esc(c0.name)}</b><div class="sm mut">${esc(K.compName(C, c0.lg + c0.div))}</div></div></div>
         <p class="sm" style="margin-top:10px">Salaire : <b>${fmtK(p.wage)}</b> par semaine<br>Contrat jusqu'en ${p.until + 1}<br>Statut : <b>${esc(u.status)}</b> · valeur estimée ${fmtM(valueOf(p))}</p>
         <div class="row w"><button class="btn" data-act="raise" ${u.raiseDay !== undefined && C.day - u.raiseDay < 5 && u.raiseSeason === C.season ? 'disabled' : ''}>Demander une prolongation</button>
         <button class="btn ${u.transferReq ? 'pri' : ''}" data-act="req">${u.transferReq ? 'Retirer ma demande de transfert' : 'Demander un transfert'}</button></div>
         <p class="xs mut">Une demande de transfert attire plus d'offres pendant le mercato, mais le coach n'aime pas ça.</p></div>
       <div class="card"><h3>Offres reçues</h3>${u.offers.length ? `<div class="list">${u.offers.map((o, i) => { const x = cl(o.club); return `<div class="li">${badge(x, 30)}<span class="sp"><b>${esc(x.name)}</b><br><span class="sm">${esc(o.role)} · ${fmtK(o.wage)}/sem · ${o.years} ans · ${stars(x.strength)}</span></span><button class="btn sm pri" data-act="acc" data-arg="${i}">Signer</button></div>`; }).join('')}</div><p class="xs mut">Les offres arrivent pendant les mercatos (été et hiver).</p>` : '<p class="mut sm">Aucune offre pour l\'instant. Les clubs regardent tes matchs pendant les mercatos.</p>'}</div>
      </div>`,
      acts: {
        raise: async () => { const r = K.askRaise(C); u.raiseDay = C.day; u.raiseSeason = C.season; toast(r.msg, 3500); if (r.ok) await save(); rerender(); },
        req: () => { u.transferReq = !u.transferReq; if (u.transferReq) u.trust = clamp(u.trust - 8, 0, 100); rerender(); },
        acc: async v => { const o = u.offers[+v]; if (await confirmBox('Signer à ' + cl(o.club).name + ' ?', `${o.role}, ${fmtK(o.wage)} par semaine pendant ${o.years} ans.`, 'Signer')) { K.acceptOffer(C, +v); await save(); toast('Bienvenue à ' + cl(o.club).name + ' !'); TAB = 'home'; } hub(); }
      }
    };
  },

  // ----- joueur : vie privée -----
  life() {
    const u = C.user;
    return {
      html: `<div class="card" style="margin-bottom:12px"><h3>Économies : ${fmtK(u.money)}</h3><p class="xs mut">Ton salaire tombe chaque semaine. Investis pour ton confort et ta carrière.</p></div>
       <div class="grid">${Object.entries(K.LIFESTYLE).map(([k, it]) => `<div class="card"><h3>${esc(it.n)}</h3><p class="sm mut">${esc(it.d)}</p>${u.life[k] ? '<span class="chip ok">Acquis</span>' : `<button class="btn" data-act="buy" data-arg="${k}" ${u.money >= it.cost ? '' : 'disabled'}>Acheter · ${fmtK(it.cost)}</button>`}</div>`).join('')}</div>`,
      acts: { buy: async k => { if (K.buyLife(C, k)) { toast('Achat effectué : ' + K.LIFESTYLE[k].n); await save(); } rerender(); } }
    };
  },

  // ----- joueur : palmarès -----
  honours() {
    const u = C.user, p = K.me(C);
    const tot = u.seasons.reduce((a, s) => ({ mj: a.mj + s.mj, b: a.b + s.b, pd: a.pd + s.pd }), { mj: 0, b: 0, pd: 0 });
    tot.mj += p.st.mj; tot.b += p.st.b; tot.pd += p.st.pd;
    return {
      html: `<div class="grid">
       <div class="card"><h3>Carrière</h3><div class="face" style="grid-template-columns:repeat(5,1fr)"><div><b>${tot.mj}</b><span>Matchs</span></div><div><b>${tot.b}</b><span>Buts</span></div><div><b>${tot.pd}</b><span>Passes D</span></div><div><b>${u.caps}</b><span>Sélections</span></div><div><b>${u.intlGoals}</b><span>Buts sélec.</span></div></div></div>
       <div class="card"><h3>Trophées et distinctions</h3>${u.trophies.length + u.awards.length ? `<ul class="sm" style="margin:0;padding-left:18px">${[...u.trophies, ...u.awards].sort((a, b) => a.season - b.season).map(t => `<li>${esc(t.t)} (${t.season}-${String(t.season + 1).slice(2)})</li>`).join('')}</ul>` : '<p class="mut sm">Le premier trophée arrive bientôt.</p>'}</div>
       <div class="card" style="grid-column:1/-1"><h3>Saisons</h3>${u.seasons.length ? `<div class="scroll"><table><thead><tr><th>Saison</th><th>Club</th><th class="num">Matchs</th><th class="num">Buts</th><th class="num">Passes D</th><th class="num">Note</th><th class="num">Niveau</th></tr></thead><tbody>${u.seasons.map(s => `<tr><td>${s.season}-${String(s.season + 1).slice(2)}</td><td>${esc(s.club)}</td><td class="num">${s.mj}</td><td class="num">${s.b}</td><td class="num">${s.pd}</td><td class="num">${s.note ? fr1(s.note) : '-'}</td><td class="num">${s.ovr}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mut sm">Ta première saison est en cours.</p>'}</div>
       ${p.age >= 33 ? '<div class="card"><h3>Fin de carrière</h3><p class="sm mut">Tu peux raccrocher les crampons quand tu le souhaites.</p><button class="btn" data-act="retire">Prendre ma retraite</button></div>' : ''}
      </div>`,
      acts: { retire: async () => { if (await confirmBox('Prendre ta retraite ?', 'Ta carrière se termine ici.', 'Raccrocher')) { K.retire(C); await save(); hub(); } } }
    };
  }
};

// ---------- outils de l'effectif ----------
const moodIcon = v => v >= 75 ? '😀' : v >= 55 ? '🙂' : v >= 35 ? '😐' : '😠';
function potTxt(p, own = false) {
  if (own || (isMgr() && C.user.scouted.includes(p.id)) || p.youth) return `${Math.max(ovr(p), p.pot - 3)}-${Math.min(99, p.pot + 3)}`;
  return '?';
}
function hexText(h) { const n = parseInt(h.slice(1), 16); const l = (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255; return l > .58 ? '#111' : '#fff'; }
function ensureLineup(force = false) {
  const u = C.user;
  if (!force && u.lineup && u.lineup.length === 11 && u.lineup.every(id => pl(id)?.club === myId())) return;
  u.lineup = null;
  const L = K.lineupFor(C, myId());
  u.lineup = L.xi.map(p => p.id);
  while (u.lineup.length < 11) { const extra = K.squad(C, myId()).find(p => !u.lineup.includes(p.id)); if (!extra) break; u.lineup.push(extra.id); }
}

// ---------- fiche joueur ----------
function playerModal(pid) {
  const p = pl(pid); if (!p) return;
  const own = isMgr() && p.club === myId();
  const u = C.user;
  const st = p.st;
  const draw = () => modal(`<div class="row">${p.club ? badge(cl(p.club), 40) : ''}<div class="sp"><h2 style="margin:0">${esc(K.fullName(p))}</h2><div class="sm mut">${esc(POS_NAME[p.pos])} · ${p.age} ans · ${esc(NAT[p.nat] || p.nat)} · ${p.club ? esc(cl(p.club).name) : 'Libre'}</div></div><b style="font:800 52px/1 var(--fc);color:var(--acc2)">${ovr(p)}</b></div>
    <div class="face" style="margin:12px 0">${faceStats(p.a).map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:4px 18px">${ATTRS.filter(k => k !== 'gb' || p.pos === 'G').map(k => `<div class="attr"><span class="sm">${esc(ATTR_NAME[k])}</span><span class="v" style="color:${p.a[k] >= 80 ? 'var(--acc2)' : p.a[k] >= 70 ? 'var(--ok)' : p.a[k] < 50 ? 'var(--bad)' : 'inherit'}">${p.a[k]}</span><span></span></div>`).join('')}</div>
    ${p.traits?.length ? `<div class="row w" style="margin-top:8px">${p.traits.map(t => `<span class="chip acc" title="${esc(TRAITS[t].d)}">${esc(TRAITS[t].n)}</span>`).join('')}</div>` : ''}
    <div class="grid" style="margin-top:12px">
      <div class="card"><h3 style="font-size:18px">Saison</h3><p class="sm">${st.mj} matchs · ${st.b} buts · ${st.pd} passes D · note ${st.mj ? fr1(st.nt / st.mj) : '-'}</p></div>
      <div class="card"><h3 style="font-size:18px">Contrat</h3><p class="sm">${p.club ? `${fmtK(p.wage)}/sem · fin ${p.until + 1}` : 'Sans club'}<br>Valeur ${fmtM(valueOf(p))} · potentiel ${potTxt(p, own)}<br>Moral ${moodIcon(p.morale)} · forme ${Math.round(p.fit)} %</p></div>
    </div>
    ${p.hist?.length ? `<details style="margin-top:8px"><summary class="sm">Historique</summary><table class="sm"><tbody>${p.hist.map(h => `<tr><td>${h[0]}</td><td>${esc(h[1])}</td><td>${h[2]} m.</td><td>${h[3]} b.</td><td>${h[4]} p.d.</td><td>${h[5] ? fr1(h[5]) : ''}</td></tr>`).join('')}</tbody></table></details>` : ''}
    <div class="row w" style="margin-top:14px;justify-content:flex-end">
     ${own ? `<button class="btn" data-act="renew">Prolonger</button><button class="btn" data-act="sell">Mettre en vente</button><button class="btn ghost" data-act="release">Libérer</button>` : ''}
     ${isMgr() && !own ? `${C.user.scouted.includes(p.id) ? '' : '<button class="btn" data-act="scout">Superviser</button>'}<button class="btn" data-act="short">${u.shortlist.includes(p.id) ? '★ Suivi' : '☆ Suivre'}</button><button class="btn pri" data-act="bid">${p.club ? 'Faire une offre' : 'Proposer un contrat'}</button>` : ''}
     <button class="btn ghost" data-act="close">Fermer</button></div>`, {
    wide: true,
    acts: {
      close: closeModal,
      scout: () => { K.scout(C, p.id); toast('Rapport du recruteur : potentiel ' + potTxt(p)); draw(); },
      short: () => { const i = u.shortlist.indexOf(p.id); if (i >= 0) u.shortlist.splice(i, 1); else u.shortlist.push(p.id); draw(); },
      bid: () => bidModal(p),
      sell: () => { const ok = K.listForSale(C, p.id); toast(ok ? 'Joueur proposé aux clubs : une offre est arrivée (onglet Mercato).' : 'Aucun club intéressé (ou mercato fermé).', 3500); closeModal(); rerender(); },
      release: async () => { const cost = Math.round(p.wage * Math.max(0, p.until - C.season + 1) * 20 / 1000 * 100) / 100; if (await confirmBox('Libérer ' + K.fullName(p) + ' ?', `Indemnités de départ : ${fmtM(cost)}.`, 'Libérer')) { K.releasePlayer(C, p.id); await save(); } rerender(); },
      renew: () => renewModal(p)
    }
  });
  draw();
}
function bidModal(p) {
  let fee = p.club ? Math.round(valueOf(p) * 100) / 100 : 0;
  const draw = (msg = '') => modal(`<h2>${p.club ? 'Offre pour ' : 'Contrat pour '}${esc(K.fullName(p))}</h2>
    <p class="sm mut">Valeur estimée ${fmtM(valueOf(p))} · ton budget ${fmtM(my().budget)}</p>
    ${p.club ? `<label class="f">Indemnité de transfert (M€)<input type="number" min="0" step="0.1" value="${fee}" data-in="fee"></label>` : ''}
    ${msg ? `<p style="color:var(--acc2)">${esc(msg)}</p>` : ''}
    <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="back">Retour</button><button class="btn pri" data-act="send">${p.club ? 'Envoyer l\'offre' : 'Négocier le salaire'}</button></div>`,
    {
      acts: {
        fee: (_, el) => { fee = Math.max(0, +el.value || 0); },
        back: () => playerModal(p.id),
        send: () => {
          const r = K.bidResponse(C, p.id, fee);
          if (r.ok) { contractModal(p, r.free ? 0 : fee, r.msg); return; }
          if (r.counter) fee = r.counter;
          draw(r.msg);
        }
      }
    });
  draw();
}
function contractModal(p, fee, intro) {
  let wage = K.wageDemand(C, p, myId()), years = p.age >= 32 ? 2 : 3;
  const draw = (msg = '') => modal(`<h2>Contrat</h2><p class="sm">${esc(intro || '')}</p>
    <label class="f">Salaire (k€ par semaine)<input type="number" min="1" step="1" value="${wage}" data-in="wage"></label>
    <div style="margin-top:10px"><div class="mut sm">Durée</div>${seg('yrs', [[1, '1 an'], [2, '2 ans'], [3, '3 ans'], [4, '4 ans'], [5, '5 ans']], years)}</div>
    ${msg ? `<p style="color:var(--acc2)">${esc(msg)}</p>` : ''}
    <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="cancel">Abandonner</button><button class="btn pri" data-act="ok">Proposer</button></div>`,
    {
      acts: {
        wage: (_, el) => { wage = Math.max(1, Math.round(+el.value || 1)); },
        yrs: v => { years = +v; draw(msg); },
        cancel: closeModal,
        ok: async () => {
          const r = K.contractAccept(C, p, myId(), wage, years);
          if (!r.ok) { draw(r.msg); return; }
          K.completeSigning(C, p.id, fee, wage, years);
          await save(); closeModal(); toast(K.fullName(p) + ' signe au club !', 3000); rerender();
        }
      }
    });
  draw();
}
function renewModal(p) {
  let wage = Math.round(p.wage * 1.15) || 1, years = 3;
  const draw = (msg = '') => modal(`<h2>Prolonger ${esc(K.fullName(p))}</h2><p class="sm mut">Salaire actuel ${fmtK(p.wage)}/sem · fin de contrat ${p.until + 1}</p>
    <label class="f">Nouveau salaire (k€ par semaine)<input type="number" min="1" value="${wage}" data-in="wage"></label>
    <div style="margin-top:10px">${seg('yrs', [[1, '1 an'], [2, '2 ans'], [3, '3 ans'], [4, '4 ans'], [5, '5 ans']], years)}</div>
    ${msg ? `<p style="color:var(--acc2)">${esc(msg)}</p>` : ''}
    <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="back">Retour</button><button class="btn pri" data-act="ok">Proposer</button></div>`,
    {
      acts: {
        wage: (_, el) => { wage = Math.max(1, Math.round(+el.value || 1)); }, yrs: v => { years = +v; draw(); },
        back: () => playerModal(p.id),
        ok: async () => { const r = K.renewContract(C, p.id, wage, years); if (r.ok) { await save(); toast('Prolongation signée.'); playerModal(p.id); } else draw(r.msg); }
      }
    });
  draw();
}

// ---------- mini-jeu d'entraînement ----------
function trainingGame(key) {
  const t = K.TRAININGS[key];
  if (key === 'repos') { finishTraining(key, 1); return; }
  let raf = 0, t0 = performance.now(), stopped = false, round = 0, score = 0;
  const speed = 1.6 + Math.random() * .6;
  const box = modal(`<h2>${esc(t.n)}</h2><p class="sm mut">Arrête le curseur dans la zone verte. Trois essais.</p>
    <div style="position:relative;height:46px;border-radius:12px;background:var(--bg2);margin:18px 0;overflow:hidden">
      <div style="position:absolute;left:42%;width:16%;top:0;bottom:0;background:rgba(77,223,140,.3)"></div>
      <div style="position:absolute;left:47%;width:6%;top:0;bottom:0;background:rgba(255,210,63,.55)"></div>
      <div id="cur" style="position:absolute;top:4px;bottom:4px;width:6px;border-radius:3px;background:#fff;left:0"></div></div>
    <p class="c" id="tgMsg" aria-live="polite">Essai 1 sur 3</p>
    <button class="btn pri" style="width:100%;min-height:60px;font-size:20px" data-act="stop" autofocus>STOP</button>`, { dismiss: false, acts: { stop: () => hit() }, onClose: () => cancelAnimationFrame(raf) });
  const cur = box.querySelector('#cur'), msg = box.querySelector('#tgMsg');
  let pos = 0;
  const loop = now => { const s = (now - t0) / 1000 * speed * (1 + round * .25); pos = (Math.sin(s * Math.PI) + 1) / 2; cur.style.left = `calc(${pos * 100}% - 3px)`; if (!stopped) raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  const key2 = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); hit(); } };
  addEventListener('keydown', key2);
  function hit() {
    if (stopped) return;
    const d = Math.abs(pos - .5);
    const pts = d < .03 ? 3 : d < .08 ? 2 : d < .16 ? 1 : 0;
    score += pts; round++;
    msg.textContent = (pts === 3 ? 'Parfait !' : pts === 2 ? 'Très bien' : pts === 1 ? 'Correct' : 'Raté') + (round < 3 ? ` · essai ${round + 1} sur 3` : '');
    if (round >= 3) {
      stopped = true; cancelAnimationFrame(raf); removeEventListener('keydown', key2);
      const grade = score >= 8 ? 1.6 : score >= 5 ? 1.2 : score >= 3 ? .9 : .6;
      setTimeout(() => finishTraining(key, grade), 600);
    }
  }
}
async function finishTraining(key, grade) {
  const gains = K.doTraining(C, key, grade);
  await save();
  const t = K.TRAININGS[key];
  modal(`<h2>Séance terminée</h2><p>${key === 'repos' ? 'Tu as bien récupéré.' : grade >= 1.5 ? 'Séance parfaite, le coach est impressionné.' : grade >= 1.1 ? 'Bonne séance.' : grade >= .8 ? 'Séance correcte.' : 'Séance difficile.'}</p>
   ${gains.length ? `<p>Progrès : ${gains.map(g => `<span class="chip ok">${esc(ATTR_NAME[g])} +1</span>`).join(' ')}</p>` : key === 'repos' ? '' : '<p class="mut sm">Pas de progrès visible aujourd\'hui, mais l\'expérience est là.</p>'}
   <p class="sm mut">+${Math.round(t.xp * (.6 + grade * .5))} XP</p><div class="row" style="justify-content:flex-end"><button class="btn pri" data-act="ok">OK</button></div>`, { acts: { ok: closeModal }, onClose: rerender });
}

// ---------- avancer dans le calendrier ----------
// ---------- jour de match ----------
// Chaque match qui concerne un humain (le manager ou un joueur créé) se joue à la suite, le même jour.
// Le résultat de chaque match est enregistré tout de suite ; les autres matchs du jour sont simulés à la fin.
let DAY = null;
const DEV_DEF = ['auto', 'kbR', 'pad1', 'pad2'];
const dayKey = () => C.season + ':' + C.day;
const mgrProf = () => { const i = K.managerIdx(C); return i >= 0 ? C.profiles[i] : null; };
async function advance() {
  const d = K.prepareDay(C);
  if (!d) { hub(); return; }
  if (!DAY || DAY.key !== dayKey()) DAY = { key: dayKey(), d, done: [], conf0: mgrProf()?.conf ?? 0 };
  const gs = K.userMatches(C);
  if (!gs.length) return endDay();
  preMatch(gs[0], d, gs.length);
}
// tous les matchs des humains sont joués : on simule le reste de la journée
async function endDay() {
  const d = DAY.d, done = DAY.done;
  const dayMatches = d.matches;
  K.playDay(C, null);
  await save();
  const conf0 = DAY.conf0;
  DAY = null;
  if (!done.length) { toast(K.dayLabel(C, d) + ' : journée simulée.'); hub(); return; }
  dayRecap(done, dayMatches, conf0);
}

function preMatch(g, d, left) {
  const m = g.m, mu = g.idx.map(i => C.profiles[i]).find(u => u.kind === 'manager') || null;
  const H = K.lineupFor(C, m.h), A = K.lineupFor(C, m.a);
  const sideOf2 = cid => cid === m.h ? 0 : 1;
  const mgrTi = mu ? sideOf2(mu.club) : -1;
  const pros = g.idx.filter(i => C.profiles[i].kind === 'player').map(i => {
    const u = C.profiles[i], p = pl(u.pid), ti = sideOf2(p.club), L = ti ? A : H;
    return { i, u, p, ti, starts: L.xi.some(x => x.id === p.id), avail: !p.inj && !p.sus };
  });
  const playable = pros.filter(x => x.avail);
  const st = g.st || (g.st = { coach: false });
  // les humains qui tiennent une manette pendant ce match
  const humans = () => [...(mu && !st.coach ? [{ i: C.profiles.indexOf(mu), name: mu.name, mode: 'team', ti: mgrTi }] : []), ...playable.map(x => ({ i: x.i, name: x.p.fn, mode: 'pro', ti: x.ti, x }))];
  const draw = () => {
    const hs = humans();
    let cards = '';
    if (mu) {
      const mine = mgrTi ? A : H;
      const changed = mu.lineup && !mu.lineup.every((id, k) => mine.xi[k]?.id === id);
      cards += `<div class="card"><h3>${C.profiles.length > 1 ? 'Coach ' + esc(mu.name) + ' : le onze' : 'Ton onze'} (${esc(mine.tac.formation)})</h3>${changed ? '<p class="sm" style="color:var(--acc2)">Composition ajustée : un titulaire est blessé ou suspendu.</p>' : ''}<div class="list">${mine.xi.map(p => `<div class="li" style="padding:5px 8px">${posTag(p.pos)}<span class="sp sm">${esc(K.fullName(p))}${pros.some(x => x.p.id === p.id) ? ' <span class="chip acc">créé</span>' : ''}</span><span style="width:50px">${bar(p.fit)}</span>${ovrTag(ovr(p))}</div>`).join('')}</div></div>`;
    }
    for (const x of pros) {
      const multi = C.profiles.length > 1, nm = multi ? esc(x.p.fn) : 'Tu';
      const out = x.p.inj ? `${nm} ${multi ? 'est' : 'es'} blessé : l'équipe joue sans ${multi ? 'lui' : 'toi'}.` : x.p.sus ? `${nm} ${multi ? 'est' : 'es'} suspendu pour ce match.` : x.starts ? `${multi ? nm + ' est' : 'Tu es'} dans le onze de départ !` : mu && mu.club === x.p.club ? `${multi ? nm + ' commence' : 'Tu commences'} sur le banc : le coach ${esc(mu.name)} décide ${multi ? 's\'il entre' : 'si tu entres'}.` : `${multi ? nm + ' commence' : 'Tu commences'} sur le banc. Le coach peut ${multi ? 'le' : 'te'} faire entrer en seconde période.`;
      cards += `<div class="card"><h3>${multi ? esc(K.fullName(x.p)) + ' <span class="xs mut">' + esc(cl(x.p.club).short) + '</span>' : 'Avant le match'}</h3><p>${out}</p>${x.u.obj.length && x.avail ? `<p class="sm mut">Objectifs du coach :</p><ul class="sm" style="margin:0;padding-left:18px">${x.u.obj.map(o => `<li>${esc(o.t)}</li>`).join('')}</ul>` : ''}${mu && mu.club === x.p.club && x.avail && !x.starts ? `<button class="btn sm" data-act="startPro" data-arg="${x.i}" style="margin-top:10px">Le faire commencer</button>` : ''}</div>`;
    }
    if (mu && playable.length) cards += `<div class="card"><h3>Le coach ${esc(mu.name)}</h3>${seg('coach', [['0', 'Joue avec l\'équipe'], ['1', 'Reste sur le banc']], st.coach ? '1' : '0')}<p class="sm mut" style="margin-top:6px">${st.coach ? 'Le coach regarde, change la tactique et fait les remplacements depuis la pause. Les joueurs créés jouent avec leur manette.' : 'Le coach contrôle les autres joueurs de l\'équipe, les joueurs créés gardent le leur.'}</p></div>`;
    if (hs.length > 1) {
      const devs = [['auto', 'Auto'], ...input.devices(false)];
      cards += `<div class="card"><h3>Manettes</h3><div class="col">${hs.map((h, k) => `<div class="row"><span style="width:12px;height:12px;border-radius:50%;background:${USER_COLORS[k]}"></span><span class="sp"><b>${esc(h.name)}</b> <span class="xs mut">${h.mode === 'team' ? 'équipe' : 'joueur'} · ${esc(cl(h.ti ? m.a : m.h).short)}</span></span><select data-in="dev" data-arg="${h.i}" aria-label="Commande de ${esc(h.name)}" style="max-width:170px">${devs.map(([v, n]) => `<option value="${v}"${(C.profiles[h.i].dev || DEV_DEF[k]) === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></div>`).join('')}</div><p class="xs mut" style="margin-top:6px">Un clavier se partage à deux : ZQSD à gauche, flèches à droite. Une manette par joueur en plus.</p></div>`;
    }
    if (K.isDerby(m.h, m.a)) cards = `<div class="card derby"><h3>🔥 ${esc(K.derbyName(C, m.h, m.a))}</h3><p class="sm">Le match que toute la ville attend : tifo géant, tribunes en feu, chants plus forts. Une victoire compte double pour les supporters et le vestiaire, une défaite fera parler toute la semaine.</p></div>` + cards;
    const opp = mu ? (mgrTi ? H : A) : pros[0] ? (pros[0].ti ? H : A) : A;
    const oppBest = opp.xi.slice().sort((a, b) => ovr(b) - ovr(a)).slice(0, 3);
    cards += `<div class="card"><h3>Adversaire à surveiller</h3><div class="list">${oppBest.map(p => `<div class="li" style="padding:5px 8px">${posTag(p.pos)}<span class="sp sm">${esc(K.fullName(p))}</span>${ovrTag(ovr(p))}</div>`).join('')}</div><p class="xs mut" style="margin-top:6px">Système : ${esc(opp.tac.formation)} · ${['', 'défensif', 'équilibré', 'offensif', ''][(opp.tac.mentality || 0) + 2] || 'équilibré'}</p></div>`;
    let btns = '';
    if (mu) {
      const pressOk = !mu.pressDone[C.day] && (d.type !== 'L' || C.day % 3 === 1);
      btns += `${pressOk ? '<button class="btn" data-act="press">Conférence de presse</button>' : ''}<button class="btn" data-act="edit">Modifier la compo</button>`;
    }
    const lone = !mu && playable.length === 1 && pros.length === 1 ? playable[0] : null;
    btns += `<button class="btn${hs.length ? '' : ' pri'}" data-act="sim">Simuler${hs.length ? '' : ' le match'}</button>`;
    if (hs.length) btns += `<button class="btn pri" data-act="play">${lone && !lone.starts ? 'Attendre mon entrée ▶' : hs.length > 1 ? `Jouer à ${hs.length} ▶` : 'Jouer le match ▶'}</button>`;
    const who = g.idx.map(i => C.profiles[i]);
    show(`<div class="page"><div class="top"><button class="back" data-act="back" aria-label="Retour">←</button><h1>${esc(K.compName(C, m.comp))}</h1></div>
    ${left > 1 ? `<p class="sm mut" style="margin:-6px 0 8px">Aujourd'hui, ${left} matchs avec vos joueurs : ils se jouent l'un après l'autre.</p>` : ''}
    <div class="hero" style="--c1:${cl(m.h).c1};--c2:${cl(m.a).c1}"><div class="shade"></div>
     <p class="c"><span class="chip">${esc(K.dayLabel(C, d))}</span> ${m.ko ? '<span class="chip y">Élimination directe</span>' : ''} <span class="chip">${esc(cl(m.h).stadium)}</span>${C.profiles.length > 1 ? ' ' + who.map(u => `<span class="chip acc">${esc(profLabel(u))}</span>`).join(' ') : ''}</p>
     <div class="vs"><div>${badge(cl(m.h), 60)}<br><b>${esc(cl(m.h).name)}</b><div class="xs">${stars(cl(m.h).strength)}</div></div><div class="x">VS</div><div>${badge(cl(m.a), 60)}<br><b>${esc(cl(m.a).name)}</b><div class="xs">${stars(cl(m.a).strength)}</div></div></div></div>
    <div class="grid" style="margin-top:12px">${cards}</div>
    <div class="row w" style="margin-top:14px;justify-content:flex-end">${btns}</div></div>`, {
      back: () => hub(),
      edit: () => { K.useProfile(C, C.profiles.indexOf(mu)); TAB = 'tactics'; hub(); },
      press: () => withMgr(mu, () => pressModal(() => preMatch(g, d, left))),
      coach: v => { st.coach = v === '1'; draw(); },
      // le coach titularise un joueur créé : il prend la place du moins bon de son secteur
      startPro: v => {
        const x = pros.find(y => y.i === +v), mine = mgrTi ? A : H;
        const ids = mine.xi.map(p => p.id), slots = FORMATIONS[mine.tac.formation];
        let best = -1, bv = -1e9;
        slots.forEach(([pos], k) => { if ((pos === 'G') !== (x.p.pos === 'G') || pros.some(q => q.p.id === ids[k])) return; const v2 = ovrAt(x.p.a, pos) - ovr(pl(ids[k])) + (pos === x.p.pos ? 8 : posGroup(pos) === posGroup(x.p.pos) ? 3 : -10); if (v2 > bv) { bv = v2; best = k; } });
        if (best < 0) return toast('Pas de place à son poste.');
        ids[best] = x.p.id; mu.lineup = ids; if (mu.bench) mu.bench = mu.bench.filter(id => id !== x.p.id);
        toast(`${x.p.fn} sera titulaire.`);
        preMatch(g, d, left);
      },
      dev: (i, el) => { C.profiles[+i].dev = el.value; },
      sim: () => simulateG(g, d, pros),
      play: () => playG(g, d, pros, humans(), st, lone)
    });
  };
  draw();
}
// la conférence de presse parle au nom du manager, même si un autre profil est actif
function withMgr(mu, f) { if (mu && C.user !== mu) K.useProfile(C, C.profiles.indexOf(mu)); f(); }

function pressModal(back) {
  const qi = (C.day + C.season) % K.PRESS.length, q = K.PRESS[qi];
  modal(`<h2>Conférence de presse</h2><p>« ${esc(q.q)} »</p><div class="col">${q.a.map((a, i) => `<button class="btn" data-act="ans" data-arg="${i}" style="justify-content:flex-start;text-align:left;height:auto;padding:10px 14px">${esc(a[0])}</button>`).join('')}</div>`, {
    acts: {
      ans: v => {
        K.pressAnswer(C, qi, +v);
        const eff = q.a[+v][1];
        closeModal();
        toast(eff.morale > 2 ? 'Le vestiaire apprécie ton discours.' : eff.morale < 0 ? 'Certains joueurs font la tête.' : eff.conf > 0 ? 'Le président apprécie ta fermeté.' : 'Réponse notée par les journalistes.', 3000);
        back();
      }
    }
  });
}

const sideOf = (L, kit) => ({ name: L.club.name, short: L.club.short, kit, tactics: L.tac, players: L.xi, bench: L.bench });
const isFinal = d => d.type === 'E' && d.round === 3;
// finale de coupe nationale ou européenne : si un humain la gagne, remise du trophée sur le terrain
const trophyCfg = (d, m, sides) => (isFinal(d) || (d.type === 'C' && d.round === 4)) ? { trophy: { name: K.compName(C, m.comp), kind: 'cup', sides } } : {};

function simulateG(g, d, pros) {
  const res = K.quickSim(C, g.m, { final: isFinal(d) });
  finishGroup(g, d, res, null);
}

const derbyCfg = m => K.isDerby(m.h, m.a) ? { derby: true, derbyName: K.derbyName(C, m.h, m.a) } : {};
function playG(g, d, pros, hs, st, lone) {
  const m = g.m;
  const H = K.lineupFor(C, m.h), A = K.lineupFor(C, m.a);
  const [kh, ka] = K.kitsFor(H.club, A.club);
  // un joueur seul qui commence sur le banc : la première partie est simulée, il entre en jeu ensuite
  if (lone && !lone.starts) return playLoneSub(g, d, lone, H, A, kh, ka);
  const mu = g.idx.map(i => C.profiles[i]).find(u => u.kind === 'manager');
  const users = hs.map(h => h.mode === 'team' ? { side: h.ti, mode: 'team', name: h.name } : { side: h.ti, mode: 'pro', proId: h.x.p.id, name: h.name });
  const devs = hs.length > 1 ? hs.map((h, k) => C.profiles[h.i].dev || DEV_DEF[k]) : null;
  // entrées en jeu des joueurs créés remplaçants, quand aucun coach humain ne décide pour leur équipe
  const bench = [], notes = [];
  for (const h of hs) {
    if (h.mode !== 'pro' || h.x.starts) continue;
    const coachHere = mu && mu.club === h.x.p.club;
    if (coachHere) continue;
    const chance = { Rotation: .9, Remplaçant: .68, Espoir: .55 }[h.x.u.status] ?? .6;
    if (R() < chance) bench.push({ side: h.ti, pid: h.x.p.id, min: 56 + Math.floor(R() * 20), name: h.name });
    else notes.push(`Le coach n'a pas fait entrer ${h.name}.`);
  }
  const cfg = { home: sideOf(H, kh), away: sideOf(A, ka), users, knockout: !!m.ko, ...derbyCfg(m), ...trophyCfg(d, m, [...new Set(hs.map(h => h.ti))]) };
  if (mu && st.coach) cfg.coach = { side: mu.club === m.h ? 0 : 1 };
  if (devs) cfg.devs = devs;
  if (!users.length) cfg.control = { mode: 'none' };
  const proIds = hs.filter(h => h.mode === 'pro').map(h => h.x.p.id);
  startMatch(cfg, {
    kind: 'career', meId: proIds[0], meIds: proIds, bench, coachName: mu ? mu.name : null,
    onLocker: ({ trust }) => { for (const x of trust) { const u = C.profiles.find(q => q.kind === 'player' && String(q.pid) === String(x.pid)); if (u) u.trust = Math.max(0, Math.min(100, u.trust + x.trust)); } },
    onEnd: res => finishGroup(g, d, res, notes.join(' ') || null),
    onQuit: mm => finishGroup(g, d, completeRest(mm, m), null)
  });
}

function playLoneSub(g, d, x, H, A, kh, ka) {
  const m = g.m, me = x.p, ti = x.ti, mine = ti ? A : H;
  const chance = { Rotation: .9, Remplaçant: .68, Espoir: .55 }[x.u.status] ?? .6;
  if (R() > chance) {
    const res = K.quickSim(C, m, { final: isFinal(d) });
    res.players = res.players.filter(p => p.id !== me.id);
    return finishGroup(g, d, res, C.profiles.length > 1 ? `Le coach n'a pas fait entrer ${me.fn} cette fois.` : 'Le coach ne t\'a pas fait entrer cette fois.');
  }
  const sm = 56 + Math.floor(R() * 20);
  const part = K.quickSim(C, m, { fromMin: 0, toMin: sm, partial: true });
  const grp = posGroup(me.pos);
  let idx = -1, worst = 1e9;
  mine.xi.forEach((p, i) => { if (p.pos === 'G' && grp !== 'G') return; if (grp === 'G' && p.pos !== 'G') return; const v = ovr(p) - (posGroup(p.pos) === grp ? 20 : 0) + (p.pos === me.pos ? -5 : 0); if (v < worst) { worst = v; idx = i; } });
  if (idx < 0) idx = mine.xi.length - 1;
  const outP = mine.xi[idx];
  mine.xi[idx] = me;
  mine.bench = mine.bench.filter(p => p.id !== me.id);
  const who = C.profiles.length > 1 ? me.fn + ' est entré' : 'Tu es entré';
  startMatch({ home: sideOf(H, kh), away: sideOf(A, ka), control: { mode: 'pro', side: ti, proId: me.id }, users: [{ side: ti, mode: 'pro', proId: me.id, name: me.fn }], knockout: !!m.ko, ...trophyCfg(d, m, [ti]), startMinute: sm, startScore: part.score, ...derbyCfg(m) }, {
    kind: 'career', meId: me.id,
    onEnd: res => finishGroup(g, d, mergePart(res, part, sm, outP, ti, me.id), `${who} en jeu à la ${sm}e minute.`),
    onQuit: mm => finishGroup(g, d, mergePart(completeRest(mm, m), part, sm, outP, ti, me.id), null)
  });
}
// fusionne la première partie simulée avec la fin jouée
function mergePart(r, part, sm, outP, ti, meId) {
  for (const p of r.players) if (p.id !== meId && p.min > 0) p.min = Math.min(90, p.min + sm);
  for (const g of part.goals) {
    const s = r.players.find(p => p.id === g.id); if (s) s.g++;
    const a = g.ast && r.players.find(p => p.id === g.ast); if (a) a.a++;
  }
  if (outP && !r.players.some(p => p.id === outP.id)) {
    const pp = part.players.find(p => p.id === outP.id);
    r.players.push({ id: outP.id, ti, name: outP.ln, pos: outP.pos, min: sm, g: part.goals.filter(g => g.id === outP.id).length, a: part.goals.filter(g => g.ast === outP.id).length, r: pp ? pp.r : 6.4, yc: 0, rc: 0, inj: 0, gc: 0 });
  }
  r.goals = part.goals.concat(r.goals);
  return r;
}
// match abandonné : on simule la fin à partir du score actuel
function completeRest(m, um) {
  const r = m.result();
  if (m.phase === 'end') return r;
  const min = Math.floor(m.minute());
  if (min < 90) {
    const rest = K.quickSim(C, um, { fromMin: min, toMin: 90, partial: true });
    r.score = [r.score[0] + rest.score[0], r.score[1] + rest.score[1]];
    r.goals = r.goals.concat(rest.goals);
    for (const g of rest.goals) { const s = r.players.find(p => p.id === g.id); if (s) s.g++; const a = g.ast && r.players.find(p => p.id === g.ast); if (a) a.a++; }
    for (const p of r.players) if (p.min > 0) p.min = Math.min(90, p.min + (90 - min));
  }
  r.winner = r.score[0] > r.score[1] ? 0 : r.score[1] > r.score[0] ? 1 : -1;
  if (um.ko && r.winner < 0) { r.winner = R() < .5 ? 0 : 1; r.shoot = r.winner === 0 ? [5, 4] : [4, 5]; }
  return r;
}

// un match des humains est terminé : bilan de chaque joueur créé, résultat enregistré
async function finishGroup(g, d, res, note) {
  const m = g.m, k0 = C.ap;
  const outs = [];
  for (const i of g.idx) {
    const u = C.profiles[i];
    if (u.kind !== 'player') { outs.push({ i, mgr: true, ti: u.club === m.h ? 0 : 1 }); continue; }
    K.useProfile(C, i);
    const p = pl(u.pid), ti = p.club === m.h ? 0 : 1, lvl0 = u.lvl;
    const pr = res.players.find(x => x.id === u.pid && x.min > 0) || null;
    if (pr && res.sim) pr.sim = true;
    const out = K.playerMatchDone(C, pr, res.winner === ti);
    if (K.isDerby(m.h, m.a)) out.derby = K.derbyDone(C, res.winner === ti, res.winner < 0);
    outs.push({ i, ti, pr, out, lvl0 });
  }
  if (K.isDerby(m.h, m.a)) for (const o of outs) if (o.mgr) o.derby = K.withProfile(C, o.i, () => K.derbyDone(C, res.winner === o.ti, res.winner < 0));
  K.useProfile(C, k0);
  const winnerName = res.winner === 0 ? cl(m.h).name : res.winner === 1 ? cl(m.a).name : null;
  K.applyResult(C, m, res);
  DAY.done.push({ m, res, outs, note, winnerName });
  await save();
  const more = K.userMatches(C).length;
  postMatch(DAY.done[DAY.done.length - 1], more ? () => advance() : () => endDay(), more);
}

function perfCard(o) {
  const u = C.profiles[o.i], p = pl(u.pid), multi = C.profiles.length > 1, pr = o.pr, out = o.out;
  const lvUp = u.lvl > o.lvl0;
  const pct = (a, b) => b ? Math.round(a / b * 100) + ' %' : '-';
  const rows = pr && !pr.sim ? [
    p.pos === 'G' ? ['Arrêts', pr.sv || 0] : ['Tirs (cadrés)', `${pr.sh || 0} (${pr.sot || 0})`],
    ['Passes réussies', `${pr.pc || 0}/${pr.pa || 0} · ${pct(pr.pc || 0, pr.pa || 0)}`],
    ['Passes clés', pr.kp || 0], ['Dribbles réussis', pr.drb || 0],
    ['Tacles gagnés', pr.tk || 0], ['Interceptions', pr.ic || 0],
    ...(pr.xg ? [['Buts attendus (xG)', fr1(pr.xg)]] : []), ...(pr.fo ? [['Fautes', pr.fo]] : [])
  ] : [];
  const coach = !pr ? '' : pr.r >= 8.5 ? 'Monstrueux. Le vestiaire ne parle que de toi.' : pr.r >= 7.5 ? 'Très bon match, continue comme ça.' : pr.r >= 6.8 ? 'Correct, mais tu peux peser plus.' : pr.r >= 6 ? 'Discret. J\'attends plus de toi.' : 'Match à oublier. On en reparle à l\'entraînement.';
  const xb = out?.xpb || [];
  return `<div class="card"><h3>${multi ? esc(K.fullName(p)) : 'Ta performance'}</h3>${pr ? `<div class="face" style="grid-template-columns:repeat(4,1fr)"><div><b style="color:${pr.r >= 8 ? 'var(--acc2)' : pr.r >= 7 ? 'var(--ok)' : pr.r < 6 ? 'var(--bad)' : 'inherit'}">${fr1(pr.r)}</b><span>Note</span></div><div><b>${pr.min}'</b><span>Minutes</span></div><div><b>${pr.g}</b><span>Buts</span></div><div><b>${pr.a}</b><span>Passes D</span></div></div>
      ${rows.length ? `<table class="sm perf" style="margin-top:10px"><tbody>${rows.map(([k, v]) => `<tr><td class="mut">${esc(k)}</td><td class="num"><b>${esc(String(v))}</b></td></tr>`).join('')}</tbody></table>` : pr.sim ? '<p class="xs mut" style="margin:8px 0 0">Match simulé : pas de statistiques détaillées.</p>' : ''}
      <p class="sm" style="margin:10px 0 0"><span class="mut">Le coach :</span> « ${esc(coach)} »</p>` : `<p class="mut">${multi ? esc(p.fn) + ' n\'a pas joué.' : 'Tu n\'as pas joué.'}</p>`}
      ${out?.obj?.length ? `<ul class="sm" style="margin:10px 0 0;padding-left:0;list-style:none">${out.obj.map(x => `<li>${x.ok ? '✅' : '❌'} ${esc(x.t)}</li>`).join('')}</ul>` : ''}
      <p class="sm" style="margin-top:8px"><span class="chip y">+${out?.xp || 0} XP</span> ${lvUp ? `<span class="chip acc">Niveau ${u.lvl} !</span> +${(u.lvl - o.lvl0) * 2} points de compétence` : ''}</p>
      ${xb.length ? `<p class="xs mut" style="margin:4px 0 0">${xb.map(([k, v]) => `${esc(k)} ${v > 0 ? '+' : ''}${v}`).join(' · ')}</p>` : ''}
      <div class="row sm" style="margin-top:6px"><span class="mut">Niveau ${u.lvl}</span><span class="sp">${bar(u.xp / K.xpNeed(u.lvl) * 100, 'y')}</span><span class="num xs">${u.xp}/${K.xpNeed(u.lvl)}</span></div></div>`;
}

function postMatch(dn, next, more) {
  const { m, res, outs, note, winnerName } = dn;
  const H = cl(m.h), A = cl(m.a);
  const ti = outs[0]?.ti ?? 0;
  const won = res.winner === ti, draw = res.winner < 0;
  const name = id => { const p = pl(id); return p ? p.ln : '?'; };
  const goals = t => res.goals.filter(x => x.ti === t).map(x => `${esc(x.name || name(x.id))} ${x.min}'`).join(', ');
  const rival = new Set(outs.map(o => o.ti)).size > 1;
  const title = rival ? (draw ? 'Match nul' : `Victoire de ${esc(res.winner === 0 ? H.name : A.name)}`) : won ? 'Victoire !' : draw ? 'Match nul' : 'Défaite';
  const derbyTxt = outs.map(o => o.derby || o.out?.derby).filter(Boolean).slice(0, 2).map(esc).join(' '), iv = interviewOf(dn);
  show(`<div class="page"><div class="top"><h1>${title}</h1></div>
    <div class="hero" style="--c1:${H.c1};--c2:${A.c1}"><div class="shade"></div>
     <p class="c"><span class="chip">${esc(K.compName(C, m.comp))}</span></p>
     <div class="vs"><div>${badge(H, 52)}<br><b>${esc(H.name)}</b><div class="xs">${goals(0)}</div></div><div class="x num">${res.score[0]} - ${res.score[1]}${res.shoot || res.pens ? `<div class="xs">tab ${(res.shoot || res.pens).join('-')}</div>` : ''}</div><div>${badge(A, 52)}<br><b>${esc(A.name)}</b><div class="xs">${goals(1)}</div></div></div>
     ${m.ko && winnerName ? `<p class="c sm">${esc(winnerName)} se qualifie.</p>` : ''}</div>
    ${note ? `<p class="mut" style="margin-top:10px">${esc(note)}</p>` : ''}
    ${derbyTxt ? `<p class="sm" style="margin-top:10px">🔥 ${derbyTxt}</p>` : ''}
    <div class="grid" style="margin-top:12px">${iv ? ivCard(iv) : ''}${outs.filter(o => !o.mgr).map(perfCard).join('')}</div>
    <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok" style="min-width:200px">${more ? 'Match suivant ▶' : 'Résultats de la journée ▶'}</button></div></div>`, {
    ok: next,
    iv: v => {
      if (!iv || iv.done) return;
      const tone = iv.a[+v][1], fb = K.withProfile(C, iv.i, () => K.interviewAnswer(C, tone, iv.x));
      iv.done = { ans: iv.a[+v][0], fb }; save();
      const el = document.getElementById('ivCard'); if (el) el.outerHTML = ivCard(iv);
    }
  });
}
// interview d'après-match : un journaliste tend le micro au premier humain qui a joué (ou au coach)
function interviewOf(dn) {
  const { m, res, outs } = dn;
  if (res.sim || dn.iv === false) return null;
  if (dn.iv) return dn.iv;
  const o = outs.find(x => x.mgr) || outs.find(x => x.pr && !x.pr.sim);
  if (!o) return (dn.iv = false, null);
  const x = { won: res.winner === o.ti, draw: res.winner < 0, derby: K.isDerby(m.h, m.a), g: o.pr?.g || 0, r: o.pr?.r || 6.5 };
  const q = K.withProfile(C, o.i, () => K.interviewFor(C, x));
  const u = C.profiles[o.i];
  return (dn.iv = { i: o.i, x, ...q, name: u.kind === 'manager' ? u.name : K.fullName(pl(u.pid)) });
}
function ivCard(iv) {
  return `<div class="card" id="ivCard"><h3>🎤 Interview d'après-match</h3><p class="xs mut" style="margin:0 0 6px">${esc(iv.who)}${C.profiles.length > 1 ? ' · à ' + esc(iv.name) : ''}</p><p>« ${esc(iv.q)} »</p>${iv.done
    ? `<p class="sm" style="margin:8px 0 0"><b>${esc(iv.done.ans)}</b></p><p class="sm mut" style="margin:6px 0 0">${esc(iv.done.fb)}</p>`
    : `<div class="col" style="gap:6px">${iv.a.map((a, k) => `<button class="btn" data-act="iv" data-arg="${k}" style="justify-content:flex-start;text-align:left;height:auto;padding:9px 12px">${esc(a[0])}</button>`).join('')}</div>`}</div>`;
}

// fin de journée : tous les résultats, le président, les classements
function dayRecap(done, dayMatches, conf0) {
  const mu = mgrProf();
  const comps = [...new Set(done.map(x => x.m.comp))];
  const others = dayMatches.filter(x => comps.includes(x.comp) && x.res && !done.some(dn => dn.m === x));
  const mine = done.map(dn => `<div class="row sm" style="padding:4px 0"><span class="sp" style="text-align:right">${esc(cl(dn.m.h).name)}</span><b class="num" style="min-width:44px;text-align:center">${dn.res.score[0]}-${dn.res.score[1]}</b><span class="sp">${esc(cl(dn.m.a).name)}</span></div>`).join('');
  let pres = '';
  if (mu && !mu.sacked) {
    const dc = mu.conf - conf0;
    pres = `<div class="card"><h3>Le président</h3><div class="row sm"><span>Confiance</span><span class="sp">${bar(mu.conf)}</span><b class="num">${mu.conf}</b> <span style="color:${dc > 0 ? 'var(--ok)' : dc < 0 ? 'var(--bad)' : 'var(--mut)'}">${dc > 0 ? '+' : ''}${dc}</span></div></div>`;
  }
  const lg = comps.find(x => x.length === 3 && C.tables[x]);
  show(`<div class="page"><div class="top"><h1>Résultats de la journée</h1></div>
    <div class="grid">
     <div class="card"><h3>${done.length > 1 ? 'Vos matchs' : 'Votre match'}</h3><div class="list">${mine}</div></div>
     ${pres}
     ${others.length ? `<div class="card"><h3>Autres résultats</h3><div class="list">${others.map(x => `<div class="row sm" style="padding:3px 0"><span class="sp" style="text-align:right">${esc(cl(x.h).name)}</span><b class="num" style="min-width:44px;text-align:center">${x.res[0]}-${x.res[1]}</b><span class="sp">${esc(cl(x.a).name)}</span></div>`).join('')}</div></div>` : ''}
     ${lg ? `<div class="card"><h3>Classement</h3>${miniTable(lg, 3)}</div>` : ''}
    </div>
    <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok" style="min-width:180px">Continuer</button></div></div>`, { ok: () => { TAB = 'home'; hub(); } });
}

// ---------- fin de saison, retraite, licenciement ----------
// titres de champion gagnés par un club d'humain cette saison
function titlesOf(s) {
  const mine = new Set(C.profiles.map(u => u.kind === 'manager' ? u.club : C.world.players[u.pid]?.club).filter(Boolean));
  const out = [];
  for (const L of C.world.leagues) for (const dv of ['1', '2']) { const id = s.champs[dv === '1' ? L.id : L.id + '2']; if (id && mine.has(id)) out.push({ id, name: K.compName(C, L.id + dv) }); }
  return out;
}
// remise du trophée seule, dans le stade du club
function celebrateTitle(x) {
  if (!x) return;
  const H = K.lineupFor(C, x.id), A = K.lineupFor(C, C.world.clubs[K.rivalOf(x.id)] ? K.rivalOf(x.id) : Object.keys(C.world.clubs).find(id => id !== x.id));
  const [kh, ka] = K.kitsFor(H.club, A.club);
  startMatch({ home: sideOf(H, kh), away: sideOf(A, ka), control: { mode: 'none' }, replays: false, var: false, weather: 'clair', ceremony: { ti: 0, name: x.name, kind: 'league' } }, { kind: 'ceremony', onEnd: () => seasonSummary() });
}
function seasonSummary() {
  const s = C.pending.summary, titles = titlesOf(s);
  const cn = id => id && cl(id) ? esc(cl(id).name) : '-';
  const pnm = id => { const p = pl(id); return p ? `${esc(K.fullName(p))} <span class="xs mut">${p.club ? esc(cl(p.club).short) : ''}</span>` : '-'; };
  const line = u => u.kind === 'manager'
    ? `<p>${u.pos ? `L'équipe termine <b>${u.pos}e</b>. ` : ''}Objectif ${u.okObj ? '<span class="chip ok">atteint</span>' : '<span class="chip bad">manqué</span>'}</p>${u.tro?.length ? `<p>Trophées : ${u.tro.map(t => `<span class="chip acc">${esc(t)}</span>`).join(' ')}</p>` : ''}`
    : `<p>${u.mj || 0} matchs, ${u.b || 0} buts, ${u.pd || 0} passes décisives, note moyenne ${u.note ? fr1(u.note) : '-'}.</p>${u.tro?.length ? `<p>${u.tro.map(t => `<span class="chip acc">${esc(t)}</span>`).join(' ')}</p>` : ''}`;
  const us = s.users?.length ? s.users : s.user ? [{ kind: C.type, ...s.user }] : [];
  const multi = us.length > 1;
  show(`<div class="page"><div class="top"><h1>Bilan de la saison ${s.season}-${String(s.season + 1).slice(2)}</h1></div>
   <div class="grid" style="margin-bottom:12px">${us.map(u => `<div class="card"><h3>${multi ? (u.kind === 'manager' ? 'Coach ' : '') + esc(u.name || '') : 'Ta saison'}</h3>${line(u)}</div>`).join('')}</div>
   <div class="grid">
    <div class="card"><h3>Champions</h3><table class="sm"><tbody>${C.world.leagues.map(L => `<tr><td>${esc(L.name)}</td><td><b>${cn(s.champs[L.id])}</b></td></tr>`).join('')}</tbody></table></div>
    <div class="card"><h3>Coupes</h3><table class="sm"><tbody>${Object.entries(s.cups).map(([k, id]) => `<tr><td>${esc(k === 'EU' ? K.compName(C, 'EU') : K.compName(C, k))}</td><td><b>${cn(id)}</b></td></tr>`).join('')}</tbody></table></div>
    <div class="card"><h3>Récompenses</h3><table class="sm"><tbody>
      <tr><td>Ballon de Cristal</td><td>${pnm(s.awards.cristal)}</td></tr>
      <tr><td>Joueur de la saison</td><td>${pnm(s.awards.joueur)}</td></tr>
      <tr><td>Soulier d'or</td><td>${pnm(s.awards.buteur)}</td></tr>
      <tr><td>Meilleur espoir</td><td>${pnm(s.awards.espoir)}</td></tr></tbody></table></div>
   </div>
   <p class="mut sm" style="margin-top:10px">Promus : ${(s.up || []).map(cn).join(', ')}.<br>Relégués : ${(s.down || []).map(cn).join(', ')}.</p>
   <div class="row" style="margin-top:14px;justify-content:flex-end">${titles.map((x, k) => `<button class="btn" data-act="cer" data-arg="${k}">🏆 Fêter le titre${titles.length > 1 ? ' de ' + esc(cl(x.id).short) : ''}</button>`).join('')}<button class="btn pri" data-act="ok">Nouvelle saison ▶</button></div></div>`, {
    ok: async () => { delete C.pending.summary; await save(); TAB = 'home'; hub(); },
    cer: v => celebrateTitle(titles[+v])
  });
}
function forceRetire() {
  show(`<div class="page"><div class="top"><h1>L'heure de raccrocher</h1></div><div class="card"><p>À ${K.me(C).age} ans, ton corps dit stop. Il est temps de dire au revoir aux terrains.</p><button class="btn pri" data-act="ok">Prendre ma retraite</button></div></div>`, {
    ok: async () => { K.retire(C); if (C.pending) delete C.pending.forceRetire; delete C.user.mustRetire; await save(); hub(); }
  });
}
function retiredScreen() {
  const u = C.user, p = K.me(C);
  const tot = u.seasons.reduce((a, s) => ({ mj: a.mj + s.mj, b: a.b + s.b, pd: a.pd + s.pd }), { mj: 0, b: 0, pd: 0 });
  show(`<div class="page"><div class="top"><h1>Merci pour tout, ${esc(p.fn)}</h1></div>
   <div class="card"><p>${esc(K.fullName(p))} prend sa retraite après ${u.seasons.length} saison${u.seasons.length > 1 ? 's' : ''} : ${tot.mj} matchs, ${tot.b} buts, ${tot.pd} passes décisives, ${u.caps} sélections.</p>
   ${u.trophies.length + u.awards.length ? `<p>${[...u.trophies, ...u.awards].map(t => `<span class="chip acc">${esc(t.t)} ${t.season}</span>`).join(' ')}</p>` : ''}
   <button class="btn pri" data-act="home">Menu principal</button></div></div>`, { home: () => HOME() });
}
function sackedScreen() {
  const u = C.user;
  if (!u.jobOffers.length) { const cand = Object.values(C.world.clubs).filter(x => x.div === 2 && x.id !== u.club).sort(() => R() - .5).slice(0, 3); u.jobOffers = cand.map(x => x.id); }
  show(`<div class="page"><div class="top"><h1>Limogé</h1></div><div class="card"><p>Le président de ${esc(my().name)} a mis fin à ton contrat. Ces clubs veulent te donner ta chance :</p>
   <div class="list">${u.jobOffers.map(id => `<button class="li" data-act="job" data-arg="${id}">${badge(cl(id), 32)}<span class="sp"><b>${esc(cl(id).name)}</b><br><span class="xs mut">${esc(K.compName(C, cl(id).lg + cl(id).div))}</span></span>${stars(cl(id).strength)}</button>`).join('')}</div>
   <button class="btn ghost" data-act="home" style="margin-top:10px">Menu principal</button></div></div>`, {
    job: async id => { K.takeJob(C, id); ensureLineup(true); await save(); TAB = 'home'; hub(); },
    home: async () => { await save(); HOME(); }
  });
}
// accès de débogage (tests automatiques)
window.__onzeCareer = () => ({ C, hub });
