// Onze : écrans des carrières. Tableau de bord manager (effectif, tactique, mercato, club) et joueur
// (progression, entraînement, contrat, vie privée, palmarès), avant-match, après-match et bilan de saison.
import * as K from './career.js';
import {
  ovr, ovrAt, faceStats, ATTRS, ATTR_NAME, POS_NAME, FORMATIONS, TRAITS, TRAITS_BY_POS, posGroup,
  valueOf, fmtM, fmtK, NAT, R, clamp, LEAGUES
} from './data.js';
import { S, $, esc, fr1, modal, closeModal, toast, badge, posTag, ovrTag, bar, stars, seg, setActs, confirmBox } from './ui-kit.js';
import { startMatch, tacticsHTML, tacticsActs } from './match-ui.js';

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

export function openCareer(c, home) { C = c; HOME = home; TAB = 'home'; SUB.comp = null; hub(); }
async function save() { const ok = await K.saveCareer(C); if (!ok) toast('Sauvegarde impossible (stockage du navigateur plein ou bloqué).', 3500); return ok; }
function show(html, acts) { scr.hidden = false; scr.className = 'solid'; scr.innerHTML = html; setActs('screen', acts); }

// ---------- tableau de bord ----------
const MGR_TABS = [['home', 'Accueil'], ['squad', 'Effectif'], ['tactics', 'Tactique'], ['market', 'Mercato'], ['comps', 'Compétitions'], ['club', 'Club'], ['inbox', 'Messages']];
const PL_TABS = [['home', 'Accueil'], ['me', 'Joueur'], ['train', 'Entraînement'], ['contract', 'Contrat'], ['life', 'Vie'], ['comps', 'Compétitions'], ['honours', 'Palmarès'], ['inbox', 'Messages']];

function hub(keepScroll = false) {
  const y = scr.scrollTop;
  if (C.pending?.summary) return seasonSummary();
  if (C.pending?.forceRetire && !C.user.retired) return forceRetire();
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
   <nav class="tabs" aria-label="Sections">${tabs.map(([k, n]) => `<button data-act="tab" data-arg="${k}" aria-current="${k === TAB}">${n}${k === 'inbox' && unread ? `<span class="dot" aria-label="${unread} non lus"></span>` : ''}</button>`).join('')}</nav>
   ${body.html}</div>`;
  show(html, { ...body.acts, tab: k => { TAB = k; hub(); }, next: advance, menu: careerMenu });
  if (keepScroll) scr.scrollTop = y;
}
const rerender = () => hub(true);

function careerMenu() {
  modal(`<h2>Carrière</h2><div class="col">
   <button class="btn" data-act="save">Sauvegarder</button>
   <button class="btn" data-act="quit">Menu principal</button>
   <button class="btn ghost" data-act="close">Fermer</button></div>`, {
    acts: {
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
  const um = K.userMatch(C);
  if (!um) return `<div class="card"><h3>${esc(K.dayLabel(C, d))}</h3><p class="mut">${d.type === 'L' ? '' : 'Ton équipe ne dispute pas ce tour.'} Les autres matchs seront simulés.</p><button class="btn pri" data-act="next">Passer la journée</button></div>`;
  const H = cl(um.h), A = cl(um.a);
  const f = id => C.tables[um.comp]?.[id]?.f || C.tables[cl(id).lg + cl(id).div]?.[id]?.f || [];
  const posTxt = id => { const p = tablePos(cl(id).lg + cl(id).div, id); return p ? p + 'e' : ''; };
  return `<div class="hero" style="--c1:${my().c1};--c2:${my().c2}"><div class="shade"></div>
    <div class="row"><span class="chip acc">${esc(K.compName(C, um.comp))}</span><span class="chip">${esc(K.dayLabel(C, d))}</span>${um.ko ? '<span class="chip y">Élimination directe</span>' : ''}</div>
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
    return {
      html: `${nextCard()}
      <div class="grid" style="margin-top:12px">
        <div class="card"><h3>Ta situation</h3><p><span class="chip ${stCol}">${esc(u.status)}</span> <span class="chip">${esc(POS_NAME[p.pos])}</span> <span class="chip">${p.age} ans</span></p>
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
      acts: { goMe: () => { TAB = 'me'; hub(); }, goContract: () => { TAB = 'contract'; hub(); } }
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
    const tc = K.traitCost(C);
    return {
      html: `<div class="grid">
       <div class="card"><div class="row"><div><b style="font:800 64px/1 var(--fc);color:var(--acc2)">${ovr(p)}</b><div class="pos ${g}" style="display:inline-block">${p.pos}</div></div><div class="sp"><b style="font:800 26px/1 var(--fc)">${esc(K.fullName(p))}</b><div class="sm mut">${esc(NAT[p.nat] || p.nat)} · ${p.age} ans · pied ${p.foot === 'G' ? 'gauche' : 'droit'} · ${p.h} cm</div><div class="sm">Gestes ${'★'.repeat(p.sm)} · Mauvais pied ${'★'.repeat(p.wf)}</div></div></div>
         <div class="face" style="margin-top:12px">${faceStats(p.a).map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div></div>
       <div class="card"><h3>Points de compétence : ${u.sp}</h3><p class="xs mut">Tu en gagnes 2 à chaque niveau. Plus un attribut est haut, plus il coûte cher.</p>
         ${ATTRS.filter(k => k !== 'gb' || p.pos === 'G').map(k => { const cst = K.attrCost(p.a[k]); return `<div class="attr"><span>${esc(ATTR_NAME[k])}</span><span class="v" style="color:${p.a[k] >= 80 ? 'var(--acc2)' : p.a[k] >= 70 ? 'var(--ok)' : 'inherit'}">${p.a[k]}</span><button class="btn sm" data-act="attr" data-arg="${k}" ${u.sp >= cst && p.a[k] < 99 ? '' : 'disabled'} aria-label="Améliorer ${esc(ATTR_NAME[k])} pour ${cst} point${cst > 1 ? 's' : ''}">+${cst}</button></div>`; }).join('')}</div>
       <div class="card"><h3>Styles de jeu</h3>${p.traits.length ? `<div class="row w" style="margin-bottom:8px">${p.traits.map(t => `<span class="chip acc" title="${esc(TRAITS[t].d)}">${esc(TRAITS[t].n)}</span>`).join('')}</div>` : ''}
         ${u.lvl < 3 ? '<p class="sm mut">Débloqués au niveau 3.</p>' : `<p class="xs mut">Coût : ${tc} points.</p><div class="list">${avail.map(t => `<div class="li"><span class="sp"><b>${esc(TRAITS[t].n)}</b><br><span class="xs mut">${esc(TRAITS[t].d)}</span></span><button class="btn sm" data-act="trait" data-arg="${t}" ${u.sp >= tc ? '' : 'disabled'}>Acheter</button></div>`).join('')}</div>`}</div>
      </div>`,
      acts: {
        attr: k => { if (K.spendAttr(C, k)) rerender(); },
        trait: async t => { if (K.buyTrait(C, t)) { toast('Nouveau style : ' + TRAITS[t].n); await save(); rerender(); } }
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
async function advance() {
  const d = K.prepareDay(C);
  if (!d) { hub(); return; }
  const um = K.userMatch(C);
  if (!um) {
    K.playDay(C, null);
    await save();
    toast(K.dayLabel(C, d) + ' : journée simulée.');
    hub();
    return;
  }
  preMatch(um, d);
}

function preMatch(um, d) {
  const ti = um.h === myId() ? 0 : 1;
  const H = K.lineupFor(C, um.h), A = K.lineupFor(C, um.a);
  const mine = ti === 0 ? H : A, opp = ti === 0 ? A : H;
  const u = C.user;
  let info = '', btns = '';
  if (isMgr()) {
    const changed = u.lineup && !u.lineup.every((id, i) => mine.xi[i]?.id === id);
    info = `<div class="card"><h3>Ton onze (${esc(mine.tac.formation)})</h3>${changed ? '<p class="sm" style="color:var(--acc2)">Composition ajustée : un titulaire est blessé ou suspendu.</p>' : ''}<div class="list">${mine.xi.map(p => `<div class="li" style="padding:5px 8px">${posTag(p.pos)}<span class="sp sm">${esc(K.fullName(p))}</span><span style="width:50px">${bar(p.fit)}</span>${ovrTag(ovr(p))}</div>`).join('')}</div></div>`;
    const pressOk = !u.pressDone[C.day] && (d.type !== 'L' || C.day % 3 === 1);
    btns = `${pressOk ? '<button class="btn" data-act="press">Conférence de presse</button>' : ''}<button class="btn" data-act="edit">Modifier la compo</button><button class="btn" data-act="sim">Simuler</button><button class="btn pri" data-act="play">Jouer le match ▶</button>`;
  } else {
    const me = K.me(C);
    const starts = mine.xi.some(p => p.id === me.id);
    const out = me.inj ? 'Tu es blessé : ton équipe joue sans toi.' : me.sus ? 'Tu es suspendu pour ce match.' : starts ? 'Tu es dans le onze de départ !' : 'Tu commences sur le banc. Le coach peut te faire entrer en seconde période.';
    info = `<div class="card"><h3>Avant le match</h3><p>${esc(out)}</p>${u.obj.length && !me.inj && !me.sus ? `<p class="sm mut">Objectifs du coach :</p><ul class="sm" style="margin:0;padding-left:18px">${u.obj.map(o => `<li>${esc(o.t)}</li>`).join('')}</ul>` : ''}</div>`;
    btns = me.inj || me.sus ? '<button class="btn pri" data-act="sim">Simuler le match</button>' : `<button class="btn" data-act="sim">Simuler</button><button class="btn pri" data-act="playPro">${starts ? 'Jouer ▶' : 'Attendre mon entrée ▶'}</button>`;
  }
  const oppBest = opp.xi.slice().sort((a, b) => ovr(b) - ovr(a)).slice(0, 3);
  show(`<div class="page"><div class="top"><button class="back" data-act="back" aria-label="Retour">←</button><h1>${esc(K.compName(C, um.comp))}</h1></div>
    <div class="hero" style="--c1:${cl(um.h).c1};--c2:${cl(um.a).c1}"><div class="shade"></div>
     <p class="c"><span class="chip">${esc(K.dayLabel(C, d))}</span> ${um.ko ? '<span class="chip y">Élimination directe</span>' : ''} <span class="chip">${esc(cl(um.h).stadium)}</span></p>
     <div class="vs"><div>${badge(cl(um.h), 60)}<br><b>${esc(cl(um.h).name)}</b><div class="xs">${stars(cl(um.h).strength)}</div></div><div class="x">VS</div><div>${badge(cl(um.a), 60)}<br><b>${esc(cl(um.a).name)}</b><div class="xs">${stars(cl(um.a).strength)}</div></div></div></div>
    <div class="grid" style="margin-top:12px">${info}
     <div class="card"><h3>Adversaire à surveiller</h3><div class="list">${oppBest.map(p => `<div class="li" style="padding:5px 8px">${posTag(p.pos)}<span class="sp sm">${esc(K.fullName(p))}</span>${ovrTag(ovr(p))}</div>`).join('')}</div><p class="xs mut" style="margin-top:6px">Système : ${esc(opp.tac.formation)} · ${['', 'défensif', 'équilibré', 'offensif', ''][(opp.tac.mentality || 0) + 2] || 'équilibré'}</p></div></div>
    <div class="row w" style="margin-top:14px;justify-content:flex-end">${btns}</div></div>`, {
    back: () => hub(),
    edit: () => { TAB = 'tactics'; hub(); },
    press: () => pressModal(() => preMatch(um, d)),
    sim: () => simulate(um, d),
    play: () => playManager(um, d),
    playPro: () => playPro(um, d)
  });
}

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

function simulate(um, d) {
  const res = K.quickSim(C, um, { final: d.type === 'E' && d.round === 3 });
  finishMatch(res, um, d, null);
}

function playManager(um, d) {
  const H = K.lineupFor(C, um.h), A = K.lineupFor(C, um.a);
  const [kh, ka] = K.kitsFor(H.club, A.club);
  const ti = um.h === myId() ? 0 : 1;
  startMatch({ home: sideOf(H, kh), away: sideOf(A, ka), control: { mode: 'team', side: ti }, knockout: !!um.ko }, {
    kind: 'career',
    onEnd: res => finishMatch(res, um, d, null),
    onQuit: m => finishMatch(completeRest(m, um), um, d, null)
  });
}

function playPro(um, d) {
  const me = K.me(C);
  const H = K.lineupFor(C, um.h), A = K.lineupFor(C, um.a);
  const [kh, ka] = K.kitsFor(H.club, A.club);
  const ti = um.h === myId() ? 0 : 1;
  const mine = ti === 0 ? H : A;
  let part = null, sm = 0, outP = null;
  if (!mine.xi.some(p => p.id === me.id)) {
    const chance = { Rotation: .9, Remplaçant: .68, Espoir: .55 }[C.user.status] ?? .6;
    if (R() > chance) {
      const res = K.quickSim(C, um, { final: d.type === 'E' && d.round === 3 });
      res.players = res.players.filter(p => p.id !== me.id);
      finishMatch(res, um, d, 'Le coach ne t\'a pas fait entrer cette fois.');
      return;
    }
    sm = 56 + Math.floor(R() * 20);
    part = K.quickSim(C, um, { fromMin: 0, toMin: sm, partial: true });
    const g = posGroup(me.pos);
    let idx = -1, worst = 1e9;
    mine.xi.forEach((p, i) => { if (p.pos === 'G' && g !== 'G') return; if (g === 'G' && p.pos !== 'G') return; const v = ovr(p) - (posGroup(p.pos) === g ? 20 : 0) + (p.pos === me.pos ? -5 : 0); if (v < worst) { worst = v; idx = i; } });
    if (idx < 0) idx = mine.xi.length - 1;
    outP = mine.xi[idx];
    mine.xi[idx] = me;
    mine.bench = mine.bench.filter(p => p.id !== me.id);
  }
  startMatch({ home: sideOf(H, kh), away: sideOf(A, ka), control: { mode: 'pro', side: ti, proId: me.id }, knockout: !!um.ko, startMinute: sm || 0, startScore: part ? part.score : null }, {
    kind: 'career', meId: me.id,
    onEnd: res => finishMatch(part ? mergePart(res, part, sm, outP, ti) : res, um, d, part ? `Tu es entré en jeu à la ${sm}e minute.` : null),
    onQuit: m => { let r = completeRest(m, um); if (part) r = mergePart(r, part, sm, outP, ti); finishMatch(r, um, d, null); }
  });
}
// fusionne la première partie simulée avec la fin jouée
function mergePart(r, part, sm, outP, ti) {
  const meId = C.user.pid;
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

async function finishMatch(res, um, d, note) {
  const ti = um.h === myId() ? 0 : 1;
  const confBefore = isMgr() ? C.user.conf : 0;
  let out = null, pr = null;
  const lvlBefore = C.user.lvl;
  if (!isMgr()) {
    pr = res.players.find(p => p.id === C.user.pid && p.min > 0) || null;
    if (pr && res.sim) pr.sim = true;
    out = K.playerMatchDone(C, pr, res.winner === ti);
  }
  const dayMatches = d.matches;
  const winnerName = res.winner === 0 ? cl(um.h).name : res.winner === 1 ? cl(um.a).name : null;
  K.playDay(C, res);
  await save();
  postMatch(res, um, ti, out, pr, dayMatches, note, confBefore, lvlBefore, winnerName);
}

function postMatch(res, um, ti, out, pr, dayMatches, note, confBefore, lvlBefore, winnerName) {
  const H = cl(um.h), A = cl(um.a);
  const won = res.winner === ti, draw = res.winner < 0;
  const name = id => { const p = pl(id); return p ? p.ln : '?'; };
  const goals = t => res.goals.filter(g => g.ti === t).map(g => `${esc(g.name || name(g.id))} ${g.min}'`).join(', ');
  const others = dayMatches.filter(m => m.comp === um.comp && m !== um && m.res);
  let mine = '';
  if (isMgr()) {
    const dc = C.user.conf - confBefore;
    mine = `<div class="card"><h3>Le président</h3><div class="row sm"><span>Confiance</span><span class="sp">${bar(C.user.conf)}</span><b class="num">${C.user.conf}</b> <span class="${dc >= 0 ? '' : ''}" style="color:${dc > 0 ? 'var(--ok)' : dc < 0 ? 'var(--bad)' : 'var(--mut)'}">${dc > 0 ? '+' : ''}${dc}</span></div></div>`;
  } else {
    const lvUp = C.user.lvl > lvlBefore;
    mine = `<div class="card"><h3>Ta performance</h3>${pr ? `<div class="face" style="grid-template-columns:repeat(4,1fr)"><div><b style="color:${pr.r >= 8 ? 'var(--acc2)' : pr.r >= 7 ? 'var(--ok)' : pr.r < 6 ? 'var(--bad)' : 'inherit'}">${fr1(pr.r)}</b><span>Note</span></div><div><b>${pr.min}'</b><span>Minutes</span></div><div><b>${pr.g}</b><span>Buts</span></div><div><b>${pr.a}</b><span>Passes D</span></div></div>` : '<p class="mut">Tu n\'as pas joué.</p>'}
      ${out?.obj?.length ? `<ul class="sm" style="margin:10px 0 0;padding-left:0;list-style:none">${out.obj.map(o => `<li>${o.ok ? '✅' : '❌'} ${esc(o.t)}</li>`).join('')}</ul>` : ''}
      <p class="sm" style="margin-top:8px"><span class="chip y">+${out?.xp || 0} XP</span> ${lvUp ? `<span class="chip acc">Niveau ${C.user.lvl} !</span> +${(C.user.lvl - lvlBefore) * 2} points de compétence` : ''}</p></div>`;
  }
  show(`<div class="page"><div class="top"><h1>${won ? 'Victoire !' : draw ? 'Match nul' : 'Défaite'}</h1></div>
    <div class="hero" style="--c1:${H.c1};--c2:${A.c1}"><div class="shade"></div>
     <p class="c"><span class="chip">${esc(K.compName(C, um.comp))}</span></p>
     <div class="vs"><div>${badge(H, 52)}<br><b>${esc(H.name)}</b><div class="xs">${goals(0)}</div></div><div class="x num">${res.score[0]} - ${res.score[1]}${res.shoot || res.pens ? `<div class="xs">tab ${(res.shoot || res.pens).join('-')}</div>` : ''}</div><div>${badge(A, 52)}<br><b>${esc(A.name)}</b><div class="xs">${goals(1)}</div></div></div>
     ${um.ko && winnerName ? `<p class="c sm">${esc(winnerName)} se qualifie.</p>` : ''}</div>
    ${note ? `<p class="mut" style="margin-top:10px">${esc(note)}</p>` : ''}
    <div class="grid" style="margin-top:12px">${mine}
     ${others.length ? `<div class="card"><h3>Autres résultats</h3><div class="list">${others.map(m => `<div class="row sm" style="padding:3px 0"><span class="sp" style="text-align:right">${esc(cl(m.h).name)}</span><b class="num" style="min-width:44px;text-align:center">${m.res[0]}-${m.res[1]}</b><span class="sp">${esc(cl(m.a).name)}</span></div>`).join('')}</div></div>` : ''}
     ${um.comp.length === 3 && C.tables[um.comp] ? `<div class="card"><h3>Classement</h3>${miniTable(um.comp, 3)}</div>` : ''}
    </div>
    <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok" style="min-width:180px">Continuer</button></div></div>`, { ok: () => { TAB = 'home'; hub(); } });
}

// ---------- fin de saison, retraite, licenciement ----------
function seasonSummary() {
  const s = C.pending.summary;
  const cn = id => id && cl(id) ? esc(cl(id).name) : '-';
  const pnm = id => { const p = pl(id); return p ? `${esc(K.fullName(p))} <span class="xs mut">${p.club ? esc(cl(p.club).short) : ''}</span>` : '-'; };
  const u = s.user || {};
  const mine = isMgr()
    ? `<p>Ton équipe termine <b>${u.pos}e</b>. Objectif ${u.okObj ? '<span class="chip ok">atteint</span>' : '<span class="chip bad">manqué</span>'}</p>${u.tro?.length ? `<p>Trophées : ${u.tro.map(t => `<span class="chip acc">${esc(t)}</span>`).join(' ')}</p>` : ''}`
    : `<p>${u.mj || 0} matchs, ${u.b || 0} buts, ${u.pd || 0} passes décisives, note moyenne ${u.note ? fr1(u.note) : '-'}.</p>${u.tro?.length ? `<p>${u.tro.map(t => `<span class="chip acc">${esc(t)}</span>`).join(' ')}</p>` : ''}`;
  show(`<div class="page"><div class="top"><h1>Bilan de la saison ${s.season}-${String(s.season + 1).slice(2)}</h1></div>
   <div class="card" style="margin-bottom:12px"><h3>Ta saison</h3>${mine}</div>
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
   <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn pri" data-act="ok">Nouvelle saison ▶</button></div></div>`, {
    ok: async () => { delete C.pending.summary; await save(); TAB = 'home'; hub(); }
  });
}
function forceRetire() {
  show(`<div class="page"><div class="top"><h1>L'heure de raccrocher</h1></div><div class="card"><p>À ${K.me(C).age} ans, ton corps dit stop. Il est temps de dire au revoir aux terrains.</p><button class="btn pri" data-act="ok">Prendre ma retraite</button></div></div>`, {
    ok: async () => { K.retire(C); delete C.pending.forceRetire; await save(); hub(); }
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
