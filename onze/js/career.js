// Onze : logique des carrières (joueur et manager). Saisons, calendrier, coupes, simulation rapide,
// mercato, contrats, progression, centre de formation, finances, conseil d'administration, récompenses.
import { BOOT_MODELS, BOOT_COLORS, TUCKS, FITS, SOCKS } from './kitstyle.js';
import {
  R, rng, clamp, buildWorld, makePlayer, bestEleven, ovr, ovrAt, valueOf, wageOf, FORMATIONS, LINE, posGroup,
  LEAGUES, CUPS, TRAITS, TRAITS_BY_POS, ATTRS, numberSquad, pickNat, setNextId, nextId, defaultTactics, blankStats, fmtM, colorDist, hexLum
} from './data.js';
import { applyWorld, applyCareer } from './edits.js';

const SAVE_KEY = 'onze.save.';
export const SEASON_START = 2027;

// ---------- sauvegardes ----------
export function listSaves() {
  const out = [];
  for (let i = 1; i <= 3; i++) {
    try { const m = localStorage.getItem(SAVE_KEY + i + '.meta'); if (m) out.push({ slot: i, ...JSON.parse(m) }); else out.push({ slot: i, empty: true }); }
    catch (_) { out.push({ slot: i, empty: true }); }
  }
  return out;
}
async function gz(str) {
  if (typeof CompressionStream === 'undefined') return 'raw:' + str;
  const cs = new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));
  const buf = new Uint8Array(await new Response(cs).arrayBuffer());
  let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return 'gz:' + btoa(bin);
}
async function gunz(s) {
  if (s.startsWith('raw:')) return s.slice(4);
  if (!s.startsWith('gz:')) return s;
  const bin = atob(s.slice(3)), buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  const ds = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return await new Response(ds).text();
}
export async function saveCareer(c) {
  c.world.nextId = nextId();
  const u0 = c.profiles ? c.profiles[0] : c.user;
  const names = c.profiles ? c.profiles.map(u => u.kind === 'manager' ? u.name : c.world.players[u.pid]?.fn).filter(Boolean) : [];
  const meta = { kind: c.type || c.kind, name: u0.kind === 'manager' || c.kind === 'manager' && !c.profiles ? u0.name : fullName(c.world.players[u0.pid]), club: c.world.clubs[c.profiles ? profileClub(c, u0) : clubOf(c)]?.name, season: c.season, day: c.day, at: Date.now(), names: names.length > 1 ? names : undefined };
  try {
    const { user, ...rest } = c; void user;
    const data = await gz(JSON.stringify(rest));
    localStorage.setItem(SAVE_KEY + c.slot, data);
    localStorage.setItem(SAVE_KEY + c.slot + '.meta', JSON.stringify(meta));
    return true;
  } catch (e) { return false; }
}
export async function loadCareer(slot) {
  try {
    const s = localStorage.getItem(SAVE_KEY + slot);
    if (!s) return null;
    const c = JSON.parse(await gunz(s));
    setNextId(c.world.nextId || 100000);
    if (!c.profiles && !c.user) return null;
    if (c.pending?.choose && c.user && !c.user.choose) { c.user.choose = c.pending.choose; delete c.pending.choose; }
    return initProfiles(applyCareer(c));
  } catch (_) { return null; }
}
export function deleteSave(slot) { try { localStorage.removeItem(SAVE_KEY + slot); localStorage.removeItem(SAVE_KEY + slot + '.meta'); } catch (_) { } }

export const fullName = p => p ? p.fn + ' ' + p.ln : '';
export function clubOf(c) { return c.kind === 'manager' ? c.user.club : c.world.players[c.user.pid]?.club; }
const P = (c, id) => c.world.players[id];
const C = (c, id) => c.world.clubs[id];

// ---------- profils : jusqu'à 4 humains dans une carrière (un manager + 3 joueurs, ou 3 joueurs) ----------
// c.user est toujours le profil actif ; c.kind suit le type du profil actif, c.type le type de la carrière.
export function initProfiles(c) {
  if (!c.profiles) { c.user.kind = c.user.kind || c.kind; c.profiles = [c.user]; c.ap = 0; }
  c.type = c.type || c.profiles[0].kind;
  useProfile(c, Math.min(c.ap || 0, c.profiles.length - 1));
  return c;
}
export function useProfile(c, i) { c.ap = i; c.user = c.profiles[i]; c.kind = c.user.kind; }
export function withProfile(c, i, f) { const k = c.ap; useProfile(c, i); try { return f(); } finally { useProfile(c, k); } }
export const profileName = (c, u) => u.kind === 'manager' ? u.name : fullName(c.world.players[u.pid]);
export const profileClub = (c, u) => u.kind === 'manager' ? u.club : c.world.players[u.pid]?.club;
export const managerIdx = c => c.profiles.findIndex(u => u.kind === 'manager');
export const proCount = c => c.profiles.filter(u => u.kind === 'player').length;
export const isLive = u => !u.retired && !u.sacked && !u.choose;
// matchs du jour qui concernent au moins un humain, avec les profils concernés
export function userMatches(c) {
  const d = prepareDay(c); if (!d) return [];
  const out = [];
  c.profiles.forEach((u, i) => {
    if (!isLive(u)) return;
    const cid = profileClub(c, u); if (!cid) return;
    const m = d.matches.find(x => x.h === cid || x.a === cid); if (!m || m.res) return;
    let g = out.find(x => x.m === m); if (!g) out.push(g = { m, idx: [] });
    g.idx.push(i);
  });
  return out;
}
function proProfile(p, arch) {
  return { kind: 'player', pid: p.id, xp: 0, lvl: 1, sp: 2, money: 20, trust: 40, fans: 5, status: 'Espoir', obj: [], offers: [], life: {}, trophies: [], awards: [], seasons: [], caps: 0, intlGoals: 0, setPieces: false, train: null, transferReq: false, retired: false, arch };
}
function makePro(world, { fn, ln, nat, pos, foot, arch, ovr: o = 58 }) {
  const p = makePlayer({ pos, ovr: o, age: 17, nat, pot: 70 }, R);
  p.fn = fn; p.ln = ln; p.foot = foot; p.isPro = true; p.traits = []; p.sm = 3; p.wf = 3;
  const b = ARCHETYPES[arch]?.b || {};
  for (const k in b) p.a[k] = clamp(p.a[k] + b[k], 20, 85);
  p.pot = 94; // le potentiel réel dépend des performances
  world.players[p.id] = p;
  return p;
}
// ajoute un joueur créé : en carrière manager il rejoint le club du manager et y reste
export function addPro(c, o) {
  const mgr = c.type === 'manager';
  const p = makePro(c.world, { ...o, ovr: mgr ? 61 : 58 });
  const u = proProfile(p, o.arch);
  c.profiles.push(u);
  const i = c.profiles.length - 1;
  if (mgr) {
    u.locked = true;
    withProfile(c, i, () => { joinClub(c, p, c.profiles[managerIdx(c)].club, 4, 4); u.trust = 50; updateStatus(c); setObjectives(c); });
    news(c, `${fullName(p)}, 17 ans, signe son premier contrat pro.`);
  } else {
    u.choose = clubChoices(c);
    // une offre du club d'un autre joueur créé, pour jouer ensemble
    for (const o of c.profiles) {
      const cid = o !== u && o.kind === 'player' && isLive(o) ? P(c, o.pid)?.club : null;
      if (!cid || u.choose.some(x => x.club === cid)) continue;
      const big = C(c, cid).rep >= 4;
      u.choose.push({ club: cid, role: big ? 'Espoir' : 'Rotation', wage: big ? 8 : 5, note: `Le club de ${P(c, o.pid).fn} : vous serez coéquipiers.`, mate: true });
    }
  }
  return i;
}
export const squad = (c, cid) => C(c, cid).players.map(id => P(c, id)).filter(Boolean);

// ---------- création ----------
function fixContracts(world) { for (const id in world.players) { const p = world.players[id]; if (p.until < 100) p.until = p.until ? SEASON_START + p.until - 1 : 0; } }
export function newManagerCareer({ slot, name, club, seed }) {
  const world = applyWorld(buildWorld(seed || (Math.random() * 1e9) | 0));
  fixContracts(world);
  const c = { v: 1, slot, kind: 'manager', world, season: SEASON_START, day: 0, inbox: [], news: [], history: [], seed: world.seed };
  const cl = world.clubs[club];
  c.user = {
    name, club, rep: 30 + cl.rep * 8, conf: 70, tactics: { ...cl.tac }, lineup: null, bench: null, train: 'equilibre',
    shortlist: [], scouted: [], offersIn: [], trophies: [], seasons: [], pressDone: {}, youth: [], jobOffers: [], sacked: false
  };
  c.user.tactics.formation = cl.tac.formation;
  c.user.kind = 'manager'; c.profiles = [c.user]; c.ap = 0; c.type = 'manager';
  initSeason(c, true);
  mail(c, 'Le président', 'Bienvenue au club', `Bienvenue à ${cl.name}, coach ${name}. Notre objectif cette saison : ${objText(c)}. Le budget transferts est de ${fmtM(cl.budget)}. Bonne chance !`);
  genYouth(c, 4);
  return c;
}
export const ARCHETYPES = {
  vitesse: { n: 'Flèche', d: 'Très rapide, dribble facile.', b: { acc: 8, vit: 8, dri: 4, for: -5, tet: -4 } },
  technique: { n: 'Artiste', d: 'Contrôle et dribble au-dessus du lot.', b: { ctl: 7, dri: 7, vis: 4, for: -4, tac: -4 } },
  puissance: { n: 'Colosse', d: 'Puissant, bon de la tête.', b: { for: 9, tet: 7, pui: 5, acc: -5, dri: -4 } },
  cerveau: { n: 'Cerveau', d: 'Vision et passes au cordeau.', b: { pas: 7, vis: 8, ctl: 3, vit: -4, for: -3 } },
  equilibre: { n: 'Complet', d: 'Équilibré partout.', b: {} }
};
export function newPlayerCareer({ slot, fn, ln, nat, pos, foot, arch, seed }) {
  const world = applyWorld(buildWorld(seed || (Math.random() * 1e9) | 0));
  fixContracts(world);
  const c = { v: 1, slot, kind: 'player', world, season: SEASON_START, day: 0, inbox: [], news: [], history: [], seed: world.seed };
  const p = makePro(world, { fn, ln, nat, pos, foot, arch });
  c.user = proProfile(p, arch);
  c.profiles = [c.user]; c.ap = 0; c.type = 'player'; c.kind = 'player';
  c.user.choose = clubChoices(c);
  initSeason(c, true);
  return c;
}
// trois clubs proposent un contrat au jeune joueur
export function clubChoices(c) {
  const w = c.world, out = [];
  const all = Object.values(w.clubs);
  const d2 = all.filter(x => x.div === 2).sort(() => R() - .5)[0];
  const d1s = all.filter(x => x.div === 1 && x.rep <= 3).sort(() => R() - .5)[0];
  const big = all.filter(x => x.div === 1 && x.rep >= 4).sort(() => R() - .5)[0];
  out.push({ club: d2.id, role: 'Titulaire en devenir', wage: 3, note: 'Du temps de jeu tout de suite, pour progresser vite.' });
  out.push({ club: d1s.id, role: 'Rotation', wage: 6, note: 'L\'élite, mais il faudra gagner sa place.' });
  out.push({ club: big.id, role: 'Espoir', wage: 10, note: 'Un grand club. Peu de minutes au début.' });
  return out;
}
export function chooseClub(c, i) {
  const ch = (c.user.choose || c.pending?.choose)[i];
  const p = P(c, c.user.pid);
  joinClub(c, p, ch.club, ch.wage, 3);
  c.user.trust = ch.mate ? 40 : i === 0 ? 55 : i === 1 ? 40 : 25;
  delete c.user.choose; if (c.pending) delete c.pending.choose;
  const cl = C(c, ch.club);
  mail(c, 'Ton agent', 'Contrat signé !', `Tu signes ton premier contrat pro à ${cl.name} (${ch.wage} k€ par semaine, 3 ans). Montre au coach ce que tu vaux à l'entraînement et en match.`);
  updateStatus(c);
  setObjectives(c);
}
function joinClub(c, p, cid, wage, years) {
  if (p.club && C(c, p.club)) { const old = C(c, p.club); old.players = old.players.filter(id => id !== p.id); }
  c.world.free = (c.world.free || []).filter(id => id !== p.id);
  p.club = cid; p.wage = wage; p.until = c.season + years; p.num = 0;
  const cl = C(c, cid); cl.players.push(p.id);
  numberSquad(squad(c, cid));
}

// ---------- calendrier ----------
function roundRobin(ids, r) {
  const t = ids.slice(); if (t.length % 2) t.push(null);
  for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
  const n = t.length, rounds = [];
  for (let k = 0; k < n - 1; k++) {
    const m = [];
    for (let i = 0; i < n / 2; i++) { const a = t[i], b = t[n - 1 - i]; if (a && b) m.push(k % 2 ? [b, a] : [a, b]); }
    rounds.push(m);
    t.splice(1, 0, t.pop());
  }
  return rounds.concat(rounds.map(rd => rd.map(([a, b]) => [b, a])));
}
const CUP_AFTER = [4, 9, 14, 20, 27]; // journées de championnat après lesquelles se joue la coupe nationale
const EU_AFTER = [6, 12, 18, 25];
export const WINTER = [15, 17];
function initSeason(c, first) {
  const r = rng((c.seed + c.season * 7919) >>> 0);
  const w = c.world;
  c.days = [];
  const lgR = {};
  for (const L of w.leagues) for (const d of [1, 2]) lgR[L.id + d] = roundRobin(L['div' + d], r);
  let li = 0;
  const pushLeague = () => { li++; const ms = []; for (const k in lgR) for (const [h, a] of lgR[k][li - 1]) ms.push({ h, a, comp: k }); c.days.push({ type: 'L', round: li, matches: ms }); };
  for (let i = 0; i < 30; i++) {
    pushLeague();
    const ci = CUP_AFTER.indexOf(li); if (ci >= 0) c.days.push({ type: 'C', round: ci, matches: null });
    const ei = EU_AFTER.indexOf(li); if (ei >= 0) c.days.push({ type: 'E', round: ei, matches: null });
  }
  c.tables = {};
  for (const L of w.leagues) for (const d of [1, 2]) { const t = {}; for (const id of L['div' + d]) t[id] = { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, f: [] }; c.tables[L.id + d] = t; }
  // coupes
  c.cups = {};
  for (const L of w.leagues) c.cups[L.id] = { name: CUPS[L.id], alive: [...L.div1, ...L.div2], rounds: [], winner: null };
  const euTeams = [];
  for (const L of w.leagues) {
    let top;
    if (first || !c.lastTables) top = L.div1.slice().sort((a, b) => C(c, b).strength - C(c, a).strength).slice(0, 4);
    else top = sortTable(c.lastTables[L.id + 1] || c.tables[L.id + 1]).slice(0, 4).map(x => x.id).filter(id => C(c, id).div === 1);
    while (top.length < 4) { const more = L.div1.find(id => !top.includes(id)); top.push(more); }
    euTeams.push(...top);
  }
  c.cups.EU = { name: CUPS.EU, alive: euTeams, rounds: [], winner: null };
  c.day = 0;
  c.seasonStats = {};
  for (const id in w.players) { const p = w.players[id]; p.st = blankStats(); }
}
export function sortTable(t) {
  return Object.entries(t).map(([id, s]) => ({ id, ...s })).sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf);
}
function cupDraw(c, key, r) {
  const cup = c.cups[key];
  const ids = cup.alive.slice();
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  const ms = [];
  for (let i = 0; i + 1 < ids.length; i += 2) {
    let h = ids[i], a = ids[i + 1];
    if (key !== 'EU' && C(c, h).div < C(c, a).div) [h, a] = [a, h]; // le petit reçoit
    ms.push({ h, a, comp: key, ko: true });
  }
  return ms;
}
export function currentDay(c) { return c.days[c.day]; }
export function dayLabel(c, d = currentDay(c)) {
  if (!d) return 'Fin de saison';
  if (d.type === 'L') return 'Journée ' + d.round;
  const names = ['32es de finale', '16es de finale', 'Quarts de finale', 'Demi-finales', 'Finale'];
  if (d.type === 'C') return names[d.round];
  return ['Huitièmes', 'Quarts', 'Demies', 'Finale'][d.round];
}
export function compName(c, comp) {
  if (comp === 'EU') return CUPS.EU;
  if (comp.length === 2) return CUPS[comp];
  const L = c.world.leagues.find(l => l.id === comp[0] + comp[1]);
  return comp[2] === '1' ? L.name : L.d2;
}
// prépare les matchs de coupe du jour s'ils ne sont pas encore tirés
export function prepareDay(c) {
  const d = currentDay(c); if (!d) return null;
  if (!d.matches) {
    const r = rng((c.seed + c.season * 31 + c.day * 977) >>> 0);
    if (d.type === 'C') { d.matches = []; for (const L of c.world.leagues) d.matches.push(...cupDraw(c, L.id, r)); }
    else d.matches = cupDraw(c, 'EU', r);
  }
  return d;
}
export function userMatch(c) {
  const d = prepareDay(c); if (!d) return null;
  const cid = clubOf(c);
  return d.matches.find(m => m.h === cid || m.a === cid) || null;
}

// ---------- équipes pour un match ----------
export function lineupFor(c, cid) {
  const cl = C(c, cid);
  const ps = squad(c, cid);
  const mi = c.profiles ? managerIdx(c) : -1, mu = mi >= 0 ? c.profiles[mi] : null;
  const isUser = !!mu && !mu.sacked && cid === mu.club;
  const tac = isUser ? mu.tactics : cl.tac;
  // joueurs créés (humains) de ce club, quand l'IA fait la compo
  const pros = (c.profiles || []).filter(u => u.kind === 'player' && !u.retired && P(c, u.pid)?.club === cid);
  let xi = null;
  if (isUser && mu.lineup && mu.lineup.length === 11) {
    const ok = mu.lineup.every(id => { const p = P(c, id); return p && p.club === cid && !p.inj && !p.sus; });
    if (ok) xi = mu.lineup.slice();
  }
  if (!xi) {
    let excl = new Set();
    // carrière joueur : le coach décide selon le statut
    if (pros.length && !isUser) {
      for (const u of pros) if (u.status !== 'Titulaire' && !(u.status === 'Rotation' && R() < .5)) excl.add(u.pid);
      xi = bestEleven(ps, tac.formation, excl);
      for (const u of pros) {
        const me = P(c, u.pid);
        if (u.status !== 'Titulaire' || me.inj || me.sus || xi.includes(me.id)) continue;
        // le joueur est titulaire : on remplace le joueur le moins bon de son secteur (jamais un autre humain)
        const slots = FORMATIONS[tac.formation];
        let best = -1, bv = -1;
        slots.forEach(([pos], i) => { if (pos === 'G' || pros.some(q => q.pid === xi[i])) return; const v = ovrAt(me.a, pos) - ovr(P(c, xi[i])) + (pos === me.pos ? 8 : posGroup(pos) === posGroup(me.pos) ? 3 : -10); if (v > bv) { bv = v; best = i; } });
        if (best >= 0) xi[best] = me.id;
      }
    } else xi = bestEleven(ps, tac.formation);
  }
  const benchCands = ps.filter(p => !xi.includes(p.id) && !p.inj && !p.sus).sort((a, b) => ovr(b) - ovr(a));
  let bench = isUser && mu.bench ? mu.bench.filter(id => benchCands.some(p => p.id === id)).map(id => P(c, id)) : [];
  if (bench.length < 7) {
    const gk = benchCands.find(p => p.pos === 'G' && !bench.includes(p));
    if (gk && !bench.some(p => p.pos === 'G')) bench.push(gk);
    for (const p of benchCands) { if (bench.length >= 9) break; if (!bench.includes(p)) bench.push(p); }
  }
  for (const u of pros) {
    const me = P(c, u.pid);
    if (!xi.includes(me.id) && !me.inj && !me.sus) { bench = bench.filter(p => p.id !== me.id); bench.unshift(me); }
  }
  return { club: cl, tac: { ...tac }, xi: xi.map(id => P(c, id)).filter(Boolean), bench: bench.slice(0, 9) };
}
export function kitsFor(hc, ac) {
  const h = kitFor(hc, false);
  let a = kitFor(ac, false);
  const d = (x, y) => colorDist(x, y);
  if (d(h.s, a.s) < 110 || d(h.s, a.sh) < 60) a = kitFor(ac, true);
  if (d(h.s, a.s) < 110) a = { ...a, s: hexLum(h.s) > .5 ? '#1b1f3a' : '#f4f4f4', so: hexLum(h.s) > .5 ? '#1b1f3a' : '#f4f4f4' };
  if (d(a.gk, h.s) < 100 || d(a.gk, a.s) < 100) a.gk = '#ff6a00';
  if (d(h.gk, a.s) < 100 || d(h.gk, h.s) < 100) h.gk = '#8a2be2';
  return [h, a];
}
export function kitFor(cl, away) {
  const s = away ? cl.a1 : cl.c1, sh = away ? cl.a2 : cl.c2;
  const h = ((cl.orig?.name || cl.name).length * 7 + (cl.orig?.short || cl.short).charCodeAt(0)) % 9;
  const pat = cl.kp !== undefined ? +cl.kp : h === 1 ? 1 : h === 2 ? 2 : h === 3 ? 4 : 0;
  return { crest: { id: cl.id, c1: cl.c1, c2: cl.c2, short: cl.short }, s, sh: away ? s : sh, so: s, s2: sh, pat: away ? 0 : pat, gk: away ? '#2bd47c' : '#f6c200', gk2: '#1a1a1a' };
}

// ---------- simulation rapide ----------
function poisson(l, r) { let L = Math.exp(-l), k = 0, p = 1; do { k++; p *= r(); } while (p > L); return k - 1; }
function unit(xi, f) { const s = xi.filter(f); return s.length ? s.reduce((a, p) => a + ovr(p) * (p.fit > 60 ? 1 : .93), 0) / s.length : 50; }
export function quickSim(c, m, opts = {}) {
  const r = opts.r || R;
  const H = lineupFor(c, m.h), A = lineupFor(c, m.a);
  const att = x => unit(x.xi, p => LINE[p.pos] >= 2) * .6 + unit(x.xi, p => LINE[p.pos] === 3) * .4;
  const def = x => unit(x.xi, p => LINE[p.pos] <= 1) * .75 + unit(x.xi, p => LINE[p.pos] === 2) * .25;
  const tacMod = x => (x.tac.mentality || 0) * .08;
  const neutral = m.comp === 'EU' && opts.final;
  let lh = 1.38 * Math.exp((att(H) - def(A)) / 15 + tacMod(H)) * (neutral ? 1 : 1.12);
  let la = 1.12 * Math.exp((att(A) - def(H)) / 15 + tacMod(A));
  lh = clamp(lh, .15, 4.5); la = clamp(la, .15, 4.5);
  const from = opts.fromMin || 0, to = opts.toMin || 90, frac = (to - from) / 90;
  let hg = poisson(lh * frac, r), ag = poisson(la * frac, r);
  const goals = [];
  const pickScorer = (xi) => {
    const wts = xi.map(p => ({ p, w: ({ BU: 5, AD: 3, AG: 3, MOC: 2.6, MD: 2, MG: 2, MC: 1.2, MDC: .6, DC: .45, DD: .5, DG: .5, G: 0 }[p.pos] || 1) * (p.a.fin / 70) ** 2 }));
    let tot = wts.reduce((s, x) => s + x.w, 0), x = r() * tot;
    for (const o of wts) { x -= o.w; if (x <= 0) return o.p; } return xi[xi.length - 1];
  };
  const pickAssist = (xi, sc) => {
    if (r() < .28) return null;
    const wts = xi.filter(p => p !== sc).map(p => ({ p, w: ({ MOC: 4, MC: 3, AD: 3, AG: 3, MD: 3, MG: 3, BU: 2, DD: 1.6, DG: 1.6, MDC: 1.2, DC: .4, G: .05 }[p.pos] || 1) * (p.a.vis / 70) ** 2 }));
    let tot = wts.reduce((s, x) => s + x.w, 0), x = r() * tot;
    for (const o of wts) { x -= o.w; if (x <= 0) return o.p; } return null;
  };
  for (const [n, x, ti] of [[hg, H, 0], [ag, A, 1]]) for (let i = 0; i < n; i++) {
    const sc = pickScorer(x.xi), as = pickAssist(x.xi, sc);
    goals.push({ ti, id: sc.id, name: sc.ln, ast: as?.id, astName: as?.ln, min: Math.floor(from + r() * (to - from)) + 1 });
  }
  goals.sort((a, b) => a.min - b.min);
  let pens = null, winner = hg > ag ? 0 : ag > hg ? 1 : -1;
  if (m.ko && winner < 0 && !opts.partial) {
    if (r() < .3) { if (r() < lh / (lh + la)) { hg++; goals.push({ ti: 0, id: pickScorer(H.xi).id, min: 100 + r.int?.(0, 19) || 105 }); } else { ag++; goals.push({ ti: 1, id: pickScorer(A.xi).id, min: 110 }); } winner = hg > ag ? 0 : 1; }
    else { const a = 3 + Math.floor(r() * 3), b = a + (r() < .5 ? 1 : -1); pens = [Math.max(a, b), Math.min(a, b)]; if (r() < .5) pens.reverse(); winner = pens[0] > pens[1] ? 0 : 1; }
  }
  const players = [];
  for (const [x, ti, gf, ga] of [[H, 0, hg, ag], [A, 1, ag, hg]]) {
    const subs = x.bench.slice(0, 3);
    x.xi.forEach((p, i) => {
      const g = goals.filter(o => o.id === p.id).length, a = goals.filter(o => o.ast === p.id).length;
      let rt = 6.3 + r.gauss() * .55 + g * 1 + a * .6 + (gf > ga ? .3 : gf < ga ? -.25 : 0) + (ovr(p) - 70) * .02;
      if ((LINE[p.pos] <= 1) && ga === 0) rt += .5; if (LINE[p.pos] <= 1) rt -= ga * .2;
      const subbed = i >= 8 && i < 11 && r() < .45 && subs.length;
      players.push({ id: p.id, ti, min: subbed ? 70 : 90, g, a, r: clamp(Math.round(rt * 10) / 10, 4, 10), yc: r() < .1 ? 1 : 0, rc: r() < .006 ? 1 : 0, inj: r() < .012 ? 1 + Math.floor(r() * 4) : 0, gc: ga, pos: p.pos });
    });
    subs.forEach(p => { if (r() < .8) players.push({ id: p.id, ti, min: 20, g: 0, a: 0, r: clamp(Math.round((6.2 + r.gauss() * .4) * 10) / 10, 5, 8.5), yc: 0, rc: 0, inj: 0, gc: 0, pos: p.pos }); });
  }
  const motm = players.slice().sort((a, b) => b.r - a.r)[0]?.id;
  return { score: [hg, ag], goals, players, motm, pens, winner, sim: true };
}

// ---------- application des résultats ----------
export function applyResult(c, m, res) {
  m.res = res.score.slice(); m.pens = res.pens || (res.shoot ? res.shoot : null); m.goals = res.goals.map(g => ({ ti: g.ti, id: g.id, min: g.min }));
  const winner = res.winner ?? (res.score[0] > res.score[1] ? 0 : res.score[1] > res.score[0] ? 1 : -1);
  m.winner = winner;
  if (!m.ko && c.tables[m.comp]) {
    const t = c.tables[m.comp], th = t[m.h], ta = t[m.a];
    const [hg, ag] = res.score;
    for (const [s, gf, ga] of [[th, hg, ag], [ta, ag, hg]]) {
      s.p++; s.gf += gf; s.ga += ga;
      if (gf > ga) { s.w++; s.pts += 3; s.f.push('V'); } else if (gf === ga) { s.d++; s.pts++; s.f.push('N'); } else { s.l++; s.f.push('D'); }
      if (s.f.length > 5) s.f.shift();
    }
  }
  if (m.ko) {
    const cup = c.cups[m.comp];
    const loser = winner === 0 ? m.a : m.h;
    cup.alive = cup.alive.filter(id => id !== loser);
    if (cup.alive.length === 1) { cup.winner = cup.alive[0]; }
  }
  // joueurs
  const userClub = clubOf(c), mgrC = c.kind === 'manager' || (c.profiles || []).some(u => u.kind === 'manager');
  for (const pr of res.players) {
    const p = P(c, pr.id); if (!p || pr.min <= 0) continue;
    const s = p.st;
    s.mj++; s.b += pr.g; s.pd += pr.a; s.nt += pr.r; s.min += pr.min;
    // sanctions comme dans les vrais règlements : le deuxième jaune ne compte pas dans le cumul
    const mine = (mgrC && p.club === userClub) || p.id === c.user?.pid || (c.profiles || []).some(u => u.pid === p.id);
    if (pr.yc) {
      s.j++;
      if (pr.redK !== 'second') {
        p.yc = (p.yc || 0) + 1;
        if (p.yc >= 5) { p.sus = Math.max(p.sus || 0, 1); p.yc = 0; p.susDay = c.day; if (mine) mail(c, 'Commission de discipline', 'Suspension : ' + fullName(p), `${fullName(p)} a reçu son 5e carton jaune : il est suspendu pour le prochain match.`); }
      }
    }
    if (pr.rc) {
      s.r++;
      const k = pr.redK || 'direct';
      const n = k === 'violent' ? 3 : k === 'dissent' ? 2 : k === 'second' ? 1 : 1 + (R() < .3 ? 1 : 0);
      p.sus = Math.max(p.sus || 0, n); p.susDay = c.day;
      if (mine) mail(c, 'Commission de discipline', 'Suspension : ' + fullName(p), `${fullName(p)} est suspendu ${n} match${n > 1 ? 's' : ''} (${k === 'second' ? 'deux cartons jaunes dans le même match' : k === 'violent' ? 'geste violent' : k === 'dissent' ? 'propos envers l\'arbitre' : 'carton rouge direct'}).`);
    }
    if ((pr.pos === 'G' || LINE[pr.pos] === 1) && pr.gc === 0 && pr.min >= 60) s.cs++;
    p.fit = clamp(p.fit - pr.min / 90 * (24 - p.a.end / 7), 30, 100);
    p.form = Math.round((p.form * .6 + pr.r * .4) * 10) / 10;
    if (pr.inj) { p.inj = Math.max(p.inj, pr.inj); if (p.club === userClub) mail(c, 'Le staff médical', 'Blessure : ' + fullName(p), `${fullName(p)} est blessé pour ${pr.inj} semaine${pr.inj > 1 ? 's' : ''}.`); }
    p.morale = clamp(p.morale + (pr.r >= 7 ? 3 : pr.r < 5.8 ? -3 : 0), 10, 100);
  }
  // moral des équipes
  for (const [cid, ti] of [[m.h, 0], [m.a, 1]]) {
    const d = winner === ti ? 4 : winner < 0 ? 0 : -4;
    for (const p of squad(c, cid)) p.morale = clamp(p.morale + d * (res.players.some(x => x.id === p.id) ? 1 : .4), 10, 100);
  }
}

// avance d'une journée : joue tous les autres matchs du jour
export function playDay(c, userRes) {
  const d = prepareDay(c); if (!d) return;
  const um = userMatch(c);
  const r = rng((c.seed + c.season * 131 + c.day * 7) >>> 0);
  for (const m of d.matches) {
    if (m.res) continue;
    if (userRes instanceof Map) { if (userRes.has(m)) { applyResult(c, m, userRes.get(m)); continue; } }
    else if (m === um && userRes) { applyResult(c, m, userRes); continue; }
    applyResult(c, m, quickSim(c, m, { r, final: d.type === 'E' && d.round === 3 }));
  }
  afterDay(c, d, um);
  c.day++;
  if (c.day >= c.days.length) endSeason(c);
}

function afterDay(c, d, um) {
  const w = c.world, cid = clubOf(c);
  const r = R;
  // récupération, blessures, progression
  for (const id in w.players) {
    const p = w.players[id];
    if (p.inj > 0) p.inj--;
    else if (p.sus > 0 && p.club && (um ? true : true)) { /* la suspension se purge en jouant */ }
    const cl = p.club ? C(c, p.club) : null;
    const fac = cl ? cl.fac.train : 1;
    p.fit = clamp(p.fit + 14 + fac * 2, 0, 100);
    grow(c, p, fac);
  }
  // suspensions purgées quand le club a joué sans le joueur suspendu
  for (const m of d.matches) for (const id of [m.h, m.a]) for (const p of squad(c, id)) if (p.sus > 0 && p.susDay !== c.day) p.sus--;
  // mercato des clubs IA
  if (windowOpen(c)) aiTransfers(c, r);
  // finances et conseil (manager), vie des joueurs créés
  const k0 = c.ap;
  (c.profiles || [c.user]).forEach((u, i) => {
    if (u.retired || u.sacked || u.choose) return;
    if (c.profiles) useProfile(c, i);
    const um2 = userMatch(c);
    if (c.kind === 'manager') managerWeek(c, d, um2); else playerWeek(c, d, um2);
  });
  if (c.profiles) useProfile(c, k0);
  void um;
  // nouvelles du jour
  if (d.type === 'C' && d.round === 4) { const ws = Object.keys(c.cups).filter(k => k !== 'EU').map(k => c.cups[k].winner).filter(Boolean); ws.forEach(w2 => news(c, `${C(c, w2).name} remporte la ${c.cups[C(c, w2).lg].name} !`)); }
  if (d.type === 'E' && d.round === 3 && c.cups.EU.winner) news(c, `${C(c, c.cups.EU.winner).name} soulève la ${CUPS.EU} !`);
}
function grow(c, p, fac) {
  const o = ovr(p);
  const age = p.age;
  let rate;
  if (age <= 20) rate = .02; else if (age <= 23) rate = .014; else if (age <= 27) rate = .007; else if (age <= 30) rate = .002; else rate = 0;
  const mins = p.st.mj ? p.st.min / Math.max(1, p.st.mj) : 0;
  const playF = .5 + Math.min(1, mins / 70) * .7 + (p.form > 7 ? .2 : 0);
  let gap = p.pot - o;
  if (p.isPro) gap = Math.max(0, Math.min(p.pot, 60 + (c.user.lvl || 1) * 2 + 30) - o) * .6;
  const chance = Math.max(0, gap) * rate * playF * (.8 + fac * .1);
  if (R() < chance) {
    const w = posWeights(p.pos), keys = Object.keys(w);
    let x = R() * keys.reduce((s, k) => s + w[k], 0);
    for (const k of keys) { x -= w[k]; if (x <= 0) { p.a[k] = Math.min(99, p.a[k] + 1); break; } }
  }
}
function posWeights(pos) {
  const base = { acc: 1, vit: 1, fin: 1, pui: 1, pas: 1, vis: 1, ctl: 1, dri: 1, tac: 1, pla: 1, for: 1, end: 1, tet: 1, gb: 0 };
  const g = posGroup(pos);
  if (g === 'G') return { gb: 6, pla: 2, ctl: .5, vis: .5, acc: .3, for: .3 };
  if (g === 'D') Object.assign(base, { tac: 4, pla: 4, for: 2, tet: 2, fin: .2, dri: .4 });
  if (g === 'M') Object.assign(base, { pas: 4, vis: 3, ctl: 3, dri: 2, end: 2 });
  if (g === 'A') Object.assign(base, { fin: 4, acc: 3, vit: 3, dri: 3, ctl: 2, tac: .2, pla: .2 });
  return base;
}

// ---------- mercato ----------
export function windowOpen(c) { const d = c.days[c.day]; return c.day <= 3 || (d && d.type === 'L' && d.round >= WINTER[0] && d.round <= WINTER[1]); }
function aiTransfers(c, r) {
  const w = c.world;
  const clubs = Object.values(w.clubs).filter(cl => cl.id !== clubOf(c) || c.kind === 'player');
  for (let k = 0; k < 4; k++) {
    const buyer = clubs[Math.floor(r() * clubs.length)];
    if (c.kind === 'manager' && buyer.id === c.user.club) continue;
    const sq = squad(c, buyer.id);
    if (sq.length >= 28) continue;
    // poste le plus faible parmi les titulaires
    const xi = bestEleven(sq, buyer.tac.formation).map(id => P(c, id));
    const weakest = xi.filter(Boolean).sort((a, b) => ovr(a) - ovr(b))[0];
    if (!weakest) continue;
    const want = ovr(weakest) + 2;
    const pool = Object.values(w.players).filter(p => p.pos === weakest.pos && ovr(p) >= want && ovr(p) <= want + 8 && p.club !== buyer.id && !p.isPro && (!p.club || C(c, p.club).rep <= buyer.rep) && valueOf(p) <= buyer.budget);
    if (!pool.length) continue;
    const t = pool[Math.floor(r() * pool.length)];
    if (c.kind === 'manager' && t.club === c.user.club) { incomingOffer(c, t, buyer, Math.round(valueOf(t) * (1.05 + r() * .35) * 100) / 100); continue; }
    const fee = Math.round(valueOf(t) * (1 + r() * .3) * 100) / 100;
    const seller = t.club ? C(c, t.club) : null;
    if (seller) { if (squad(c, seller.id).length <= 18) continue; seller.budget += fee; }
    buyer.budget -= fee;
    joinClub(c, t, buyer.id, wageOf(t), 2 + Math.floor(r() * 3));
    if (seller && (seller.rep >= 3 || buyer.rep >= 4) && r() < .6) news(c, `Transfert : ${fullName(t)} quitte ${seller.name} pour ${buyer.name} (${fmtM(fee)}).`);
    // le vendeur se renforce dans les agents libres si besoin
    if (seller && squad(c, seller.id).length < 20) signFree(c, seller.id, t.pos);
  }
}
function signFree(c, cid, pos) {
  const w = c.world, cl = C(c, cid);
  const f = (w.free || []).map(id => P(c, id)).filter(p => p && (!pos || p.pos === pos)).sort((a, b) => ovr(b) - ovr(a))[0];
  if (f) { joinClub(c, f, cid, wageOf(f), 1 + Math.floor(R() * 2)); return; }
  const lg = LEAGUES.find(l => l.id === cl.lg);
  const p = makePlayer({ pos: pos || 'MC', ovr: clamp(cl.strength - 6, 45, 80), age: 18 + Math.floor(R() * 10), nat: pickNat(lg.mix, R) }, R);
  w.players[p.id] = p; joinClub(c, p, cid, wageOf(p), 2);
}
function incomingOffer(c, p, buyer, fee) {
  if (c.user.offersIn.some(o => o.pid === p.id)) return;
  c.user.offersIn.push({ pid: p.id, club: buyer.id, fee, day: c.day });
  mail(c, buyer.name, 'Offre pour ' + fullName(p), `${buyer.name} propose ${fmtM(fee)} pour ${fullName(p)}. Réponds depuis l'onglet Mercato.`, { kind: 'offerIn', pid: p.id });
}
// réponse d'un club à une offre du joueur humain (manager)
export function bidResponse(c, pid, fee) {
  const p = P(c, pid);
  const seller = p.club ? C(c, p.club) : null;
  const buyer = C(c, c.user.club);
  if (!windowOpen(c)) return { ok: false, msg: 'Le mercato est fermé.' };
  if (fee > buyer.budget + 1e-9) return { ok: false, msg: 'Budget insuffisant.' };
  if (!seller) return { ok: true, free: true, msg: 'Agent libre : on passe directement au contrat.' };
  const sq = squad(c, seller.id);
  const rank = sq.filter(q => q.pos === p.pos).sort((a, b) => ovr(b) - ovr(a)).indexOf(p);
  const key = rank === 0 ? .35 : rank === 1 ? .15 : 0;
  const ask = valueOf(p) * (1.05 + key + (seller.rep > buyer.rep ? .15 : 0));
  if (p.until <= c.season && c.day > 3) { if (fee >= valueOf(p) * .5) return { ok: true, msg: 'Contrat en fin de course : le club accepte.' }; }
  if (fee >= ask) return { ok: true, msg: `${seller.name} accepte l'offre.` };
  if (fee >= ask * .8) return { ok: false, counter: Math.round(ask * 100) / 100, msg: `${seller.name} refuse mais demande ${fmtM(ask)}.` };
  return { ok: false, msg: `${seller.name} refuse : offre trop basse.` };
}
export function wageDemand(c, p, toClub) {
  const cl = C(c, toClub), from = p.club ? C(c, p.club) : null;
  let w = wageOf(p) * 1.15;
  if (from && from.rep > cl.rep) w *= 1 + (from.rep - cl.rep) * .25;
  if (p.age >= 31) w *= .9;
  return Math.max(1, Math.round(w));
}
export function contractAccept(c, p, toClub, wage, years) {
  const need = wageDemand(c, p, toClub);
  if (p.age >= 32 && years > 2) return { ok: false, msg: 'Il veut un contrat plus court (2 ans max).' };
  if (wage >= need) return { ok: true };
  if (wage >= need * .9 && R() < .5) return { ok: true };
  return { ok: false, msg: `Il réclame au moins ${need} k€ par semaine.` };
}
export function completeSigning(c, pid, fee, wage, years) {
  const p = P(c, pid), buyer = C(c, c.user.club);
  const seller = p.club ? C(c, p.club) : null;
  if (seller) { seller.budget += fee; }
  buyer.budget = Math.round((buyer.budget - fee) * 100) / 100;
  joinClub(c, p, buyer.id, wage, years);
  p.morale = 85;
  news(c, `${buyer.name} s'offre ${fullName(p)} pour ${fmtM(fee)}.`);
  if (seller && squad(c, seller.id).length < 20) signFree(c, seller.id, p.pos);
  c.user.shortlist = c.user.shortlist.filter(id => id !== pid);
}
export function sellPlayer(c, offerIdx, accept) {
  const o = c.user.offersIn[offerIdx]; if (!o) return;
  c.user.offersIn.splice(offerIdx, 1);
  if (!accept) return;
  const p = P(c, o.pid), buyer = C(c, o.club), me = C(c, c.user.club);
  if (!windowOpen(c)) return;
  me.budget = Math.round((me.budget + o.fee) * 100) / 100; buyer.budget -= o.fee;
  joinClub(c, p, buyer.id, wageOf(p), 3);
  c.user.lineup = null;
  news(c, `${fullName(p)} est vendu à ${buyer.name} pour ${fmtM(o.fee)}.`);
}
export function listForSale(c, pid) {
  const p = P(c, pid);
  const buyers = Object.values(c.world.clubs).filter(cl => cl.id !== c.user.club && cl.budget > valueOf(p) * .8 && cl.rep >= C(c, c.user.club).rep - 2);
  if (!buyers.length || !windowOpen(c)) return false;
  const b = buyers[Math.floor(R() * buyers.length)];
  incomingOffer(c, p, b, Math.round(valueOf(p) * (.85 + R() * .3) * 100) / 100);
  return true;
}
export function releasePlayer(c, pid) {
  const p = P(c, pid), me = C(c, c.user.club);
  const cost = Math.round(p.wage * Math.max(0, p.until - c.season + 1) * 20 / 1000 * 100) / 100;
  me.budget = Math.round((me.budget - cost) * 100) / 100;
  me.players = me.players.filter(id => id !== pid);
  p.club = null; c.world.free.push(pid);
  c.user.lineup = null;
  return cost;
}
export function renewContract(c, pid, wage, years) {
  const p = P(c, pid);
  const need = Math.round(wageOf(p) * (p.form > 7 ? 1.25 : 1.1));
  if (wage >= need || (wage >= need * .92 && R() < .5)) { p.wage = wage; p.until = c.season + years; p.morale = clamp(p.morale + 8, 0, 100); return { ok: true }; }
  return { ok: false, msg: `${fullName(p)} veut au moins ${need} k€ par semaine.` };
}
export function scout(c, pid) { if (!c.user.scouted.includes(pid)) c.user.scouted.push(pid); }
export function searchPlayers(c, f) {
  const out = [];
  for (const id in c.world.players) {
    const p = c.world.players[id];
    if (p.club === c.user.club || p.retired) continue;
    if (f.pos && f.pos !== 'tous' && p.pos !== f.pos && posGroup(p.pos) !== f.pos) continue;
    if (f.maxAge && p.age > f.maxAge) continue;
    const o = ovr(p);
    if (f.minOvr && o < f.minOvr) continue;
    if (f.maxVal && valueOf(p) > f.maxVal) continue;
    if (f.lg && f.lg !== 'tous' && (f.lg === 'libre' ? p.club : C(c, p.club || '')?.lg !== f.lg)) continue;
    if (f.q && !fullName(p).toLowerCase().includes(f.q.toLowerCase())) continue;
    out.push(p);
  }
  return out.sort((a, b) => ovr(b) - ovr(a)).slice(0, 80);
}

// ---------- semaine du manager ----------
function managerWeek(c, d, um) {
  const cl = C(c, c.user.club);
  const sq = squad(c, cl.id);
  const wages = sq.reduce((s, p) => s + p.wage, 0) / 1000; // M€ par semaine
  let income = (cl.div === 1 ? .35 : .08) * (1 + cl.rep * .25);
  if (um && um.h === cl.id) income += cl.cap * (cl.div === 1 ? 45 : 22) / 1e6;
  if (um && um.ko && um.winner === (um.h === cl.id ? 0 : 1)) income += um.comp === 'EU' ? 2.5 : .4;
  cl.budget = Math.round((cl.budget + income - wages * .55) * 100) / 100;
  // confiance du conseil
  if (um && um.res) {
    const ti = um.h === cl.id ? 0 : 1;
    const opp = C(c, ti ? um.h : um.a);
    const exp = cl.strength - opp.strength + (ti === 0 ? 2 : -2);
    const res = um.winner === ti ? 1 : um.winner < 0 ? 0 : -1;
    const delta = res * 3 - exp * .12 * (res === 1 ? 1 : -1) * .3 + (res < 0 && exp > 4 ? -3 : 0);
    c.user.conf = clamp(Math.round(c.user.conf + delta), 0, 100);
    c.user.rep = clamp(c.user.rep + res * .4, 0, 100);
  }
  if (cl.budget < -5) c.user.conf = clamp(c.user.conf - 2, 0, 100);
  // entraînement de l'équipe
  const focus = c.user.train;
  const map = { attaque: ['fin', 'dri', 'ctl'], defense: ['tac', 'pla', 'tet'], physique: ['end', 'for', 'acc'], technique: ['pas', 'vis', 'ctl'] };
  if (map[focus]) for (const p of sq) if (R() < .06 * cl.fac.train && p.age < 31) { const k = map[focus][Math.floor(R() * 3)]; p.a[k] = Math.min(99, p.a[k] + 1); }
  if (focus === 'recup') for (const p of sq) p.fit = clamp(p.fit + 8, 0, 100);
  // conférence de presse avant gros match
  if (c.user.conf < 12 && c.day > 8) sack(c);
  // offres d'emploi si réputation élevée
  if (R() < .02 && c.user.rep > 55) {
    const cand = Object.values(c.world.clubs).filter(x => x.id !== cl.id && x.rep > cl.rep && x.rep * 14 <= c.user.rep + 20);
    if (cand.length) { const j = cand[Math.floor(R() * cand.length)]; if (!c.user.jobOffers.includes(j.id)) { c.user.jobOffers.push(j.id); mail(c, j.name, 'Proposition de poste', `${j.name} aimerait vous confier son équipe. Répondez depuis l'onglet Club.`, { kind: 'job', club: j.id }); } }
  }
  // demandes de joueurs mécontents
  for (const p of sq) if (p.morale < 25 && R() < .08 && !p._unhappy) { p._unhappy = true; mail(c, fullName(p), 'Je veux jouer', `${fullName(p)} se plaint de son temps de jeu. Son moral est au plus bas.`); }
}
function sack(c) {
  if (c.user.sacked) return;
  c.user.sacked = true;
  const cl = C(c, c.user.club);
  mail(c, 'Le président', 'Vous êtes limogé', `Les résultats ne sont pas au rendez-vous. ${cl.name} met fin à votre contrat. Des clubs plus modestes pourraient vous contacter.`);
  const cand = Object.values(c.world.clubs).filter(x => x.rep <= Math.max(1, cl.rep - 1) && x.id !== cl.id).sort(() => R() - .5).slice(0, 3);
  c.user.jobOffers = cand.map(x => x.id);
}
export function takeJob(c, cid) {
  const old = C(c, c.user.club);
  c.user.seasons.push({ season: c.season, club: old.name, note: 'Départ en cours de saison' });
  c.user.club = cid; c.user.sacked = false; c.user.conf = 65; c.user.lineup = null; c.user.bench = null;
  c.user.tactics = { ...C(c, cid).tac }; c.user.jobOffers = []; c.user.offersIn = [];
  mail(c, 'Le président', 'Bienvenue', `Bienvenue à ${C(c, cid).name}. Objectif : ${objText(c)}.`);
}
export function objective(c) {
  const cl = C(c, c.user.club);
  if (cl.div === 2) return cl.rep >= 3 ? { kind: 'top', pos: 2, txt: 'monter en première division (top 2)' } : { kind: 'top', pos: 8, txt: 'finir dans la première moitié' };
  if (cl.rep >= 5) return { kind: 'top', pos: 1, txt: 'remporter le championnat' };
  if (cl.rep === 4) return { kind: 'top', pos: 4, txt: 'finir dans le top 4' };
  if (cl.rep === 3) return { kind: 'top', pos: 8, txt: 'finir dans la première moitié' };
  return { kind: 'top', pos: 13, txt: 'assurer le maintien' };
}
export function objText(c) { return objective(c).txt; }

// ---------- derbies ----------
// chaque club a son rival historique (clubs appariés deux à deux dans leur championnat) ; les deux plus grands forment le Classique
export function rivalOf(id) { const mm = /^(.*)-(\d+)$/.exec(String(id || '')); return mm ? mm[1] + '-' + (+mm[2] ^ 1) : null; }
export function isDerby(a, b) { return !!a && !!b && rivalOf(a) === b; }
export function derbyName(c, a, b) {
  if (!isDerby(a, b)) return '';
  const ia = +String(a).split('-').pop(), ib = +String(b).split('-').pop(), ca = C(c, a), cb = C(c, b);
  return Math.min(ia, ib) === 0 && ca?.div === 1 ? 'Le Classique' : `Derby ${ca?.short || ''}-${cb?.short || ''}`;
}
// enjeu : le derby compte double pour les supporters, le vestiaire et le président
export function derbyDone(c, won, draw) {
  const u = c.user;
  if (c.kind === 'manager') {
    const sq = squad(c, u.club), d = won ? 5 : draw ? 0 : -5;
    for (const p of sq) p.morale = clamp(p.morale + d, 0, 100);
    u.conf = clamp(u.conf + (won ? 4 : draw ? 0 : -4), 0, 100);
    return won ? 'Derby gagné : le président jubile (confiance +4), moral +5.' : draw ? 'Derby nul : personne n\'est content.' : 'Derby perdu : la pilule passe mal (confiance −4, moral −5).';
  }
  u.fans = clamp(u.fans + (won ? 4 : draw ? 0 : -2), 0, 100);
  const p = me(c); if (p) p.morale = clamp((p.morale ?? 70) + (won ? 5 : draw ? 0 : -4), 0, 100);
  return won ? 'Derby gagné : les supporters t\'adorent (popularité +4).' : draw ? 'Derby nul.' : 'Derby perdu : les supporters râlent (popularité −2).';
}

// ---------- interview d'après-match ----------
// question selon le match (résultat, buts, note, derby) ; trois tons de réponse : collectif, sûr de soi, piquant
export function interviewFor(c, x) {
  const mgr = c.kind === 'manager', J = ['Léa, Radio Onze', 'Marc, Le Quotidien du Foot', 'Inès, Onze TV', 'Hugo, Tribune Sport'][(c.day + c.season) % 4];
  let q;
  if (x.derby && x.won) q = mgr ? 'Vous remportez le derby ! Un message pour les supporters ?' : 'Le derby est pour vous ! Qu\'est-ce que ça représente ?';
  else if (x.derby && !x.won && !x.draw) q = mgr ? 'Perdre le derby, ça fait mal. Comment l\'expliquez-vous ?' : 'Derby perdu. Comment tu le vis ?';
  else if (!mgr && x.g >= 2) q = (x.g >= 3 ? 'Un triplé' : 'Un doublé') + ' ce soir ! Tu peux nous raconter ?';
  else if (!mgr && x.r >= 8) q = 'Énorme match de ta part. C\'est quoi le secret ?';
  else if (!mgr && x.r < 6) q = 'Soirée compliquée pour toi. Que s\'est-il passé ?';
  else if (x.won) q = mgr ? 'Belle victoire. Qu\'est-ce qui a fait la différence ?' : 'La victoire au bout. Content ?';
  else if (x.draw) q = mgr ? 'Un nul : point gagné ou deux points perdus ?' : 'Match nul. Un sentiment mitigé ?';
  else q = mgr ? 'Défaite ce soir. Qu\'est-ce qui n\'a pas marché ?' : 'La défaite. Qu\'est-ce qui a manqué ?';
  const res = x.won ? 0 : x.draw ? 1 : 2, pick = L => L[res];
  const a = mgr ? [
    [pick(['« Tout le mérite revient aux joueurs, ils ont tout donné. »', '« On reste soudés, ce point peut compter. »', '« Je protège mes joueurs, la responsabilité est collective. »']), 'team'],
    [pick(['« Le plan a marché, je l\'avais préparé toute la semaine. »', '« J\'assume mes choix, on a été solides. »', '« Je sais ce qu\'il faut corriger, on va se relever. »']), 'self'],
    [x.won ? '« On ne fait que commencer, les autres sont prévenus. »' : '« L\'arbitrage ce soir, il faudra en parler. »', 'spicy']
  ] : [
    [pick(['« C\'est le collectif qui gagne, merci aux coéquipiers. »', '« On a tout donné ensemble, on prend ce point. »', '« On perd ensemble, on se relèvera ensemble. »']), 'team'],
    [x.won || x.r >= 7.5 ? '« Je savais que j\'allais peser sur ce match. »' : x.r >= 6.8 ? '« J\'ai fait mon match, il a manqué un peu de réussite. »' : '« Je vais travailler, je reviendrai plus fort. »', 'self'],
    [x.won ? (x.derby ? '« La ville est à nous, ils peuvent le noter. »' : '« Qu\'on me donne le brassard, je suis prêt. »') : x.derby ? '« Ils ont eu de la chance, le prochain derby sera pour nous. »' : '« Certains n\'étaient pas au niveau ce soir. »', 'spicy']
  ];
  return { who: J, q, a };
}
export function interviewAnswer(c, tone, x) {
  const u = c.user;
  if (c.kind === 'manager') {
    const sq = squad(c, u.club), mor = d => { for (const p of sq) p.morale = clamp(p.morale + d, 0, 100); };
    if (tone === 'team') { mor(3); return 'Le vestiaire apprécie (moral +3).'; }
    if (tone === 'self') { u.conf = clamp(u.conf + 2, 0, 100); return 'Le président aime ton assurance (confiance +2).'; }
    if (x.won) { mor(2); u.conf = clamp(u.conf + 1, 0, 100); return 'La phrase fait la une. Les joueurs sont gonflés à bloc (moral +2).'; }
    u.conf = clamp(u.conf - 3, 0, 100); return 'La commission de discipline n\'apprécie pas (confiance −3).';
  }
  const p = me(c);
  if (tone === 'team') { u.trust = clamp((u.trust ?? 50) + 3, 0, 100); return 'Le coach et les coéquipiers apprécient (confiance +3).'; }
  if (tone === 'self') { u.fans = clamp(u.fans + 2, 0, 100); if (p) p.morale = clamp((p.morale ?? 70) + 3, 0, 100); return 'Les supporters aiment ton caractère (popularité +2, moral +3).'; }
  if (x.won || x.derby) { u.fans = clamp(u.fans + 4, 0, 100); u.trust = clamp((u.trust ?? 50) - 2, 0, 100); return 'Buzz garanti (popularité +4), le coach te trouve un peu excessif (confiance −2).'; }
  u.trust = clamp((u.trust ?? 50) - 5, 0, 100); return 'Le vestiaire n\'a pas aimé (confiance −5).';
}

// conférence de presse (choix -> effets)
export const PRESS = [
  { q: 'On vous dit favori pour ce match. Pression ?', a: [['Nous sommes prêts, on va gagner.', { morale: 4, conf: 1, risk: true }], ['Chaque match est difficile, respect à l\'adversaire.', { morale: 1 }], ['Les favoris, ça n\'existe pas.', { morale: 0, fans: -1 }]] },
  { q: 'Vos joueurs semblent fatigués. Allez-vous faire tourner ?', a: [['Je fais confiance à tout l\'effectif.', { morale: 3 }], ['Les meilleurs joueront, point.', { morale: -2, conf: 1 }], ['On verra le jour du match.', {}]] },
  { q: 'Un mot sur les critiques de la presse ?', a: [['Elles nous motivent.', { morale: 2 }], ['Je ne lis pas les journaux.', { fans: -1 }], ['Elles sont injustes et je le dis.', { morale: 3, conf: -2 }]] },
  { q: 'Votre attaquant vedette est-il à vendre ?', a: [['Il n\'est pas à vendre.', { morale: 3, fans: 2 }], ['Tout le monde a un prix.', { morale: -3, conf: 2 }], ['Pas de commentaire.', {}]] }
];
export function pressAnswer(c, qi, ai) {
  const eff = PRESS[qi].a[ai][1];
  const sq = squad(c, c.user.club);
  if (eff.morale) for (const p of sq) p.morale = clamp(p.morale + eff.morale, 0, 100);
  if (eff.conf) c.user.conf = clamp(c.user.conf + eff.conf, 0, 100);
  c.user.pressDone[c.day] = true;
}

// ---------- centre de formation ----------
export function genYouth(c, n) {
  const cl = C(c, clubOf(c)), lg = LEAGUES.find(l => l.id === cl.lg);
  const list = c.kind === 'manager' ? c.user.youth : null;
  if (!list) return;
  for (let i = 0; i < n; i++) {
    const pos = ['G', 'DC', 'DD', 'DG', 'MDC', 'MC', 'MOC', 'MD', 'MG', 'AD', 'AG', 'BU', 'BU', 'MC'][Math.floor(R() * 14)];
    const pot = clamp(Math.round(62 + cl.fac.youth * 5 + R.gauss() * 7 + (R() < .08 ? 10 : 0)), 55, 95);
    const p = makePlayer({ pos, ovr: clamp(Math.round(pot - 18 - R() * 8), 40, 70), age: 16 + Math.floor(R() * 2), nat: pickNat(lg.mix, R), pot }, R);
    p.youth = true; c.world.players[p.id] = p; list.push(p.id);
  }
}
export function promoteYouth(c, pid) {
  c.user.youth = c.user.youth.filter(id => id !== pid);
  const p = P(c, pid); p.youth = false;
  joinClub(c, p, c.user.club, Math.max(1, Math.round(wageOf(p) * .7)), 3);
}
export function releaseYouth(c, pid) { c.user.youth = c.user.youth.filter(id => id !== pid); delete c.world.players[pid]; }
export function upgradeFacility(c, kind) {
  const cl = C(c, c.user.club);
  const lvl = cl.fac[kind];
  if (lvl >= 5) return { ok: false, msg: 'Déjà au niveau maximal.' };
  const cost = [0, 2, 5, 10, 18, 30][lvl];
  if (cl.budget < cost) return { ok: false, msg: `Il faut ${fmtM(cost)}.` };
  cl.budget = Math.round((cl.budget - cost) * 100) / 100; cl.fac[kind]++;
  return { ok: true, msg: 'Travaux terminés !' };
}
export function facilityCost(c, kind) { const lvl = C(c, c.user.club).fac[kind]; return lvl >= 5 ? null : [0, 2, 5, 10, 18, 30][lvl]; }

// ---------- carrière joueur ----------
export function me(c) { return P(c, c.user.pid); }
export function xpNeed(lvl) { return 100 + (lvl - 1) * 45; }
export function addXp(c, x) {
  const u = c.user;
  u.xp += Math.round(x * (u.life.coach ? 1.15 : 1));
  let up = 0;
  while (u.xp >= xpNeed(u.lvl)) { u.xp -= xpNeed(u.lvl); u.lvl++; u.sp += 2; up++; }
  if (up) mail(c, 'Ton coach perso', 'Niveau ' + u.lvl + ' !', `Tu passes au niveau ${u.lvl}. Tu gagnes ${up * 2} points de compétence à dépenser dans l'onglet Joueur.`);
  return up;
}
export function attrCost(v) { return v < 70 ? 1 : v < 80 ? 2 : v < 88 ? 3 : 4; }
export function spendAttr(c, k) {
  const p = me(c), cost = attrCost(p.a[k]);
  if (c.user.sp < cost || p.a[k] >= 99) return false;
  c.user.sp -= cost; p.a[k]++; return true;
}
export function traitCost(c) { return 5 + me(c).traits.length * 2; }
export function buyTrait(c, t) {
  const p = me(c), cost = traitCost(c);
  if (c.user.sp < cost || p.traits.includes(t) || c.user.lvl < 3) return false;
  c.user.sp -= cost; p.traits.push(t); return true;
}
// styles de jeu « + » : la version renforcée d'un style déjà acquis
export const PLUS_LVL = 8;
export function plusCost(c) { return 10 + (me(c).traits2 || []).length * 3; }
export function upgradeTrait(c, t) {
  const p = me(c), cost = plusCost(c);
  p.traits2 = p.traits2 || [];
  if (c.user.sp < cost || !p.traits.includes(t) || p.traits2.includes(t) || c.user.lvl < PLUS_LVL) return false;
  c.user.sp -= cost; p.traits2.push(t); return true;
}
// gestes techniques et mauvais pied : une étoile de plus
export const starCost = v => v * 3;
export function buyStar(c, k) {
  const p = me(c), v = p[k] || 1, cost = starCost(v);
  if (v >= 5 || c.user.sp < cost) return false;
  c.user.sp -= cost; p[k] = v + 1; return true;
}
// célébrations de but : certaines se débloquent avec le niveau ou les buts marqués
export const CELEBS = {
  poing: { n: 'Poing rageur', d: 'Le bras qui cogne l\'air, le cri vers la tribune.', i: '✊' },
  avion: { n: 'L\'avion', d: 'Bras écartés, il plane le long de la ligne.', i: '✈️' },
  genoux: { n: 'Glissade à genoux', d: 'La glissade sur la pelouse, bras au ciel.', i: '🧎' },
  saut: { n: 'Le saut de la star', d: 'Vrille en l\'air, réception jambes écartées, bras ouverts.', i: '🌟', lvl: 5 },
  chut: { n: 'Chut !', d: 'Le doigt sur la bouche pour faire taire le stade adverse.', i: '🤫', lvl: 3 },
  coeur: { n: 'Mains en cœur', d: 'Un cœur pour les supporters.', i: '🫶', goals: 5 },
  salut: { n: 'Le salut', d: 'Droit comme un i, la main au front.', i: '🫡', lvl: 7 },
  danse: { n: 'Petite danse', d: 'Quelques pas de danse avec les coéquipiers.', i: '🕺', goals: 15 }
};
export function careerGoals(c) { const u = c.user, p = me(c); return u.seasons.reduce((a, s) => a + (s.b || 0), 0) + (p?.st?.b || 0); }
export function celebLock(c, k) {
  const e = CELEBS[k]; if (!e) return 'Inconnue';
  if (e.lvl && c.user.lvl < e.lvl) return 'Niveau ' + e.lvl;
  if (e.goals && careerGoals(c) < e.goals) return e.goals + ' buts en carrière';
  return '';
}
export function setCeleb(c, k) { if (celebLock(c, k)) return false; me(c).celeb = k; return true; }
// style du joueur (crampons, maillot, chaussettes) et courses d'élan sur coups de pied arrêtés
const STYLE_OK = { boot: v => BOOT_MODELS[v], bc: v => v >= 0 && v < BOOT_COLORS.length, ba: v => v >= 0 && v < BOOT_COLORS.length, tuck: v => TUCKS[v], fit: v => FITS[v], socks: v => SOCKS[v] };
export function setStyle(c, k, v) {
  if (!STYLE_OK[k]) return false;
  if (k === 'bc' || k === 'ba') v = +v;
  if (!STYLE_OK[k](v)) return false;
  const p = me(c); p.style = { ...(p.style || {}), [k]: v }; return true;
}
export function setRun(c, kind, key) { const p = me(c); if (kind === 'pen') p.penRun = key; else p.fkRun = key; return true; }
// numéro de maillot : s'il est pris, les deux joueurs échangent
export function setNumber(c, n) {
  n = Math.round(+n); if (!(n >= 1 && n <= 99)) return false;
  const p = me(c); if (!p.club) return false;
  if (n === 1 && p.pos !== 'G') return false;
  const other = squad(c, p.club).find(q => q.id !== p.id && q.num === n);
  if (other) other.num = p.num || 0;
  p.num = n; return other ? other : true;
}

// ---------- décisions : la vie d'un joueur hors du terrain ----------
const chAttr = (p, k, v) => { p.a[k] = clamp(p.a[k] + v, 1, 99); };
const NEXT_POS = { BU: ['MOC', 'AG', 'AD'], AD: ['BU', 'MD'], AG: ['BU', 'MG'], MOC: ['MC', 'BU'], MC: ['MDC', 'MOC'], MD: ['AD', 'MC'], MG: ['AG', 'MC'], MDC: ['MC', 'DC'], DC: ['MDC', 'DD'], DD: ['MD', 'DC'], DG: ['MG', 'DC'] };
export const EVENTS = {
  interview: {
    if: c => c.user.status !== 'Titulaire',
    t: 'Micro tendu', d: 'Un journaliste te demande en zone mixte si tu mérites plus de temps de jeu.',
    ch: [
      ['« Je travaille, j\'attends ma chance. »', c => { c.user.trust += 4; c.user.fans += 1; return 'Le coach apprécie ta patience (confiance +4).'; }],
      ['« Oui, je devrais jouer plus. »', c => { c.user.fans += 4; c.user.trust -= 6; me(c).morale += 4; return 'Les supporters adorent (popularité +4), le coach beaucoup moins (confiance −6).'; }],
      ['« Pas de commentaire. »', c => { c.user.trust += 1; return 'Tu restes discret.'; }]
    ]
  },
  extra: {
    t: 'Séance en plus', d: 'Un coéquipier te propose de rester une heure de plus pour travailler après l\'entraînement.',
    ch: [
      ['On y va', c => { const p = me(c); p.fit -= 10; addXp(c, 25); const ks = posGroup(p.pos) === 'G' ? ['gb', 'pla'] : posGroup(p.pos) === 'D' ? ['tac', 'pla', 'tet'] : posGroup(p.pos) === 'M' ? ['pas', 'vis', 'ctl'] : ['fin', 'dri', 'acc']; const k = ks[Math.floor(R() * ks.length)]; chAttr(p, k, 1); c.user.trust += 2; return `+25 XP et ${ATTR_LABEL[k]} +1, mais forme −10.`; }],
      ['Je préfère récupérer', c => { me(c).fit += 8; return 'Forme +8.'; }]
    ]
  },
  party: {
    t: 'Soirée d\'anniversaire', d: 'Un coéquipier fête son anniversaire la veille du prochain match. Tout le vestiaire y va.',
    ch: [
      ['J\'y vais, mais je rentre tôt', c => { const p = me(c); p.morale += 6; p.fit -= 4; return 'Moral +6, forme −4.'; }],
      ['J\'y vais et je profite', c => { const p = me(c); p.morale += 12; p.fit -= 15; if (R() < .35) { c.user.trust -= 10; return 'Le coach l\'a su… (confiance −10). Moral +12, forme −15.'; } return 'Grosse soirée ! Moral +12, forme −15.'; }],
      ['Je reste au calme', c => { me(c).fit += 5; c.user.trust += 2; return 'Forme +5, confiance +2.'; }]
    ]
  },
  sponsor: {
    if: c => c.user.fans >= 12,
    t: 'Contrat d\'image', d: 'Une marque de crampons veut faire de toi son nouveau visage.',
    ch: [
      ['Signer', c => { const g = 60 + Math.round(c.user.fans * 4); c.user.money += g; c.user.fans += 3; me(c).fit -= 5; return `+${g} k€, popularité +3 (le tournage fatigue un peu).`; }],
      ['Refuser pour rester concentré', c => { c.user.trust += 3; return 'Le coach note ton sérieux (confiance +3).'; }]
    ]
  },
  position: {
    if: c => !!NEXT_POS[me(c).pos],
    t: 'Nouveau poste ?', d: c => `Le coach veut t'essayer ${POS_TXT[c.user.evArg] || 'à un autre poste'}.`,
    arg: c => { const l = NEXT_POS[me(c).pos]; return l[Math.floor(R() * l.length)]; },
    ch: [
      [c => 'Accepter : ' + (POS_TXT[c.user.evArg] || c.user.evArg), c => { const p = me(c); p.pos = c.user.evArg; c.user.trust += 8; return `Tu joues désormais ${POS_TXT[p.pos] || p.pos} (confiance +8).`; }],
      ['Je reste à mon poste', c => { c.user.trust -= 4; return 'Le coach respecte ton choix, sans plus (confiance −4).'; }]
    ]
  },
  penalty: {
    if: c => { const p = me(c); return !p.setPieces && p.pos !== 'G' && ovr(p) >= 64; },
    t: 'Le tireur désigné', d: 'Le coach cherche quelqu\'un pour tirer les penaltys et les coups francs.',
    ch: [
      ['« Je veux les tirer. »', c => { me(c).setPieces = true; c.user.fans += 2; return 'C\'est toi qui frapperas les coups de pied arrêtés.'; }],
      ['« Laisse-les au capitaine. »', c => { c.user.trust += 1; return 'Le capitaine garde la responsabilité.'; }]
    ]
  },
  mentor: {
    if: c => me(c).age <= 22,
    t: 'Le vétéran', d: 'Le plus ancien du vestiaire propose de te prendre sous son aile.',
    ch: [
      ['Accepter', c => { const p = me(c); addXp(c, 40); chAttr(p, 'vis', 1); p.morale += 4; return '+40 XP, vision +1, moral +4.'; }],
      ['Je me débrouille seul', c => { c.user.fans += 1; return 'Tu traces ta route.'; }]
    ]
  },
  charity: {
    t: 'Tournoi des enfants', d: 'Une association te demande de parrainer un tournoi pour les jeunes du quartier.',
    ch: [
      ['Avec plaisir', c => { c.user.fans += 5; c.user.money -= 20; me(c).morale += 5; return 'Les gamins sont fous de joie. Popularité +5, moral +5 (−20 k€).'; }],
      ['Pas le temps', c => { c.user.fans -= 1; return 'Popularité −1.'; }]
    ]
  },
  agent: {
    if: c => ovr(me(c)) >= 70 && !c.user.transferReq,
    t: 'Ton agent s\'agite', d: 'Ton agent pense que tu vaux un club plus grand et veut faire monter les enchères.',
    ch: [
      ['Fais-le', c => { c.user.transferReq = true; c.user.fans += 2; c.user.trust -= 6; return 'Les grands clubs sont prévenus. Le coach n\'aime pas (confiance −6).'; }],
      ['Je suis bien ici', c => { c.user.trust += 6; me(c).morale += 3; return 'Le club apprécie ta fidélité (confiance +6, moral +3).'; }]
    ]
  },
  thigh: {
    t: 'Une gêne à la cuisse', d: 'Tu sens une petite douleur à la cuisse à la fin de l\'entraînement.',
    ch: [
      ['Je ne dis rien et je joue', c => { const p = me(c); if (R() < .3) { p.inj = 2; return 'Ça lâche : blessé deux semaines.'; } c.user.trust += 2; return 'Ça tient. Le coach te sait solide (confiance +2).'; }],
      ['Je préviens le staff', c => { me(c).fit += 10; return 'Soins et repos : forme +10.'; }]
    ]
  },
  buzz: {
    t: 'Ta vidéo fait le buzz', d: 'Ton dernier dribble tourne partout sur les réseaux.',
    ch: [
      ['J\'en poste encore plus', c => { c.user.fans += 6; c.user.trust -= 2; return 'Popularité +6, le coach te trouve un peu dispersé (confiance −2).'; }],
      ['Je reste discret', c => { c.user.trust += 2; me(c).morale += 1; return 'Confiance +2.'; }]
    ]
  },
  captain: {
    if: c => c.user.trust >= 70 && me(c).age >= 22 && !c.user.captain,
    t: 'Le brassard', d: 'Le capitaine est blessé pour longtemps. Le coach te demande de porter le brassard.',
    ch: [
      ['Accepter avec fierté', c => { c.user.captain = true; me(c).morale += 8; c.user.fans += 4; c.user.trust += 4; return 'Tu es le nouveau capitaine !'; }],
      ['Je ne suis pas prêt', c => { c.user.trust -= 2; return 'Le brassard ira à un autre.'; }]
    ]
  },
  diet: {
    t: 'Le nutritionniste', d: 'Le nutritionniste du club te propose un programme strict pour les prochaines semaines.',
    ch: [
      ['Je m\'y mets', c => { const p = me(c); p.fit += 6; if (R() < .5) chAttr(p, 'end', 1); p.morale -= 3; return 'Forme +6, endurance en hausse, mais moral −3.'; }],
      ['Non merci', c => { me(c).morale += 2; return 'Moral +2.'; }]
    ]
  }
};
const POS_TXT = { G: 'au but', DD: 'latéral droit', DC: 'en défense centrale', DG: 'latéral gauche', MDC: 'en sentinelle', MC: 'au milieu', MD: 'milieu droit', MG: 'milieu gauche', MOC: 'en meneur de jeu', AD: 'ailier droit', AG: 'ailier gauche', BU: 'en pointe' };
const ATTR_LABEL = { vit: 'vitesse', acc: 'accélération', fin: 'finition', pui: 'puissance', pas: 'passes', vis: 'vision', dri: 'dribble', ctl: 'contrôle', tac: 'tacle', pla: 'placement', tet: 'jeu de tête', for: 'force', end: 'endurance', gb: 'gardien' };
export const evText = (c, v) => typeof v === 'function' ? v(c) : v;
function maybeEvent(c) {
  const u = c.user;
  if (u.event) { delete u.event; delete u.evArg; } // pas de réponse : l'occasion est passée
  if (R() > .38) return;
  u.evSeen = u.evSeen || {};
  const keys = Object.keys(EVENTS).filter(k => u.evSeen[k] !== c.season && (!EVENTS[k].if || EVENTS[k].if(c)));
  if (!keys.length) return;
  const k = keys[Math.floor(R() * keys.length)], ev = EVENTS[k];
  u.event = k; u.evSeen[k] = c.season;
  if (ev.arg) u.evArg = ev.arg(c);
}
export function answerEvent(c, i) {
  const u = c.user, ev = EVENTS[u.event]; if (!ev || !ev.ch[i]) return null;
  const msg = ev.ch[i][1](c);
  const p = me(c);
  u.trust = clamp(u.trust, 0, 100); u.fans = clamp(u.fans, 0, 100); p.morale = clamp(p.morale, 0, 100); p.fit = clamp(p.fit, 20, 100); u.money = Math.max(0, u.money);
  mail(c, 'Carnet de bord', evText(c, ev.t), evText(c, ev.d) + ' Ton choix : ' + evText(c, ev.ch[i][0]) + ' ' + msg);
  delete u.event; delete u.evArg;
  return msg;
}

export const TRAININGS = {
  finition: { n: 'Atelier finition', a: ['fin', 'pui'], f: 8, xp: 18 },
  passes: { n: 'Toro et jeu en une touche', a: ['pas', 'vis'], f: 6, xp: 16 },
  dribble: { n: 'Slalom et conduite de balle', a: ['dri', 'ctl'], f: 7, xp: 16 },
  vitesse: { n: 'Sprints et explosivité', a: ['acc', 'vit'], f: 12, xp: 15 },
  defense: { n: 'Duels et placement', a: ['tac', 'pla'], f: 9, xp: 16 },
  physique: { n: 'Musculation et endurance', a: ['for', 'end', 'tet'], f: 12, xp: 15 },
  gardien: { n: 'Réflexes et plongeons', a: ['gb', 'pla'], f: 8, xp: 18 },
  repos: { n: 'Récupération', a: [], f: -18, xp: 4 }
};
export function doTraining(c, key, grade = 1) {
  const t = TRAININGS[key], p = me(c);
  const gains = [];
  for (const k of t.a) if (R() < .22 * grade) { p.a[k] = Math.min(99, p.a[k] + 1); gains.push(k); }
  p.fit = clamp(p.fit - t.f, 20, 100);
  addXp(c, t.xp * (.6 + grade * .5));
  if (key !== 'repos') c.user.trust = clamp(c.user.trust + grade * 1.2, 0, 100);
  c.user.trainedDay = c.day;
  return gains;
}
export const LIFESTYLE = {
  appart: { n: 'Appartement en ville', cost: 60, d: 'Moral +5 en permanence.' },
  villa: { n: 'Villa avec piscine', cost: 900, d: 'Moral +10, attire les grands clubs.' },
  voiture: { n: 'Voiture de sport', cost: 250, d: 'Popularité +5.' },
  chef: { n: 'Chef cuisinier', cost: 180, d: 'Récupération physique plus rapide.' },
  coach: { n: 'Préparateur personnel', cost: 300, d: '+15 % d\'expérience.' },
  kine: { n: 'Kiné personnel', cost: 220, d: 'Blessures plus courtes.' }
};
export function buyLife(c, k) {
  const it = LIFESTYLE[k];
  if (c.user.life[k] || c.user.money < it.cost) return false;
  c.user.money -= it.cost; c.user.life[k] = true;
  if (k === 'voiture') c.user.fans = clamp(c.user.fans + 5, 0, 100);
  return true;
}
export function updateStatus(c) {
  const p = me(c); if (!p || !p.club) return;
  const sq = squad(c, p.club).filter(q => q.id !== p.id && posGroup(q.pos) === posGroup(p.pos));
  const mine = ovr(p) + (c.user.trust - 50) / 8;
  const better = sq.filter(q => ovr(q) > mine).length;
  const slots = { G: 1, D: 4, M: 4, A: 2 }[posGroup(p.pos)];
  let st = better < slots ? 'Titulaire' : better < slots + 2 ? 'Rotation' : 'Remplaçant';
  if (p.age < 19 && st === 'Remplaçant') st = 'Espoir';
  if (st !== c.user.status) mail(c, 'Le coach', 'Ton statut : ' + st, st === 'Titulaire' ? 'Tu as gagné ta place dans le onze. Ne la lâche pas.' : st === 'Rotation' ? 'Tu feras partie de la rotation : saisis chaque occasion.' : 'Pour l\'instant tu commences sur le banc. Montre-toi à l\'entraînement.');
  c.user.status = st;
}
export function setObjectives(c) {
  const p = me(c), g = posGroup(p.pos);
  const o = [];
  if (g === 'A') o.push({ k: 'g', n: 1, t: 'Marquer au moins 1 but' });
  if (g === 'M') o.push({ k: 'ga', n: 1, t: 'Être décisif (but ou passe)' });
  if (g === 'D') o.push({ k: 'tk', n: 3, t: 'Gagner 3 duels' });
  if (g === 'G') o.push({ k: 'sv', n: 3, t: 'Faire 3 arrêts' });
  o.push({ k: 'r', n: c.user.trust > 70 ? 7.5 : 7, t: 'Obtenir une note de ' + (c.user.trust > 70 ? '7,5' : '7,0') + ' ou plus' });
  c.user.obj = o;
}
export function evalObjectives(c, pr) {
  if (!pr) return [];
  const res = c.user.obj.map(o => {
    let ok = false;
    if (o.k === 'g') ok = pr.g >= o.n; else if (o.k === 'ga') ok = pr.g + pr.a >= o.n; else if (o.k === 'tk') ok = (pr.tk || 0) + (pr.ic || 0) >= o.n || (pr.sim && pr.r >= 7);
    else if (o.k === 'sv') ok = (pr.sv || 0) >= o.n || (pr.sim && pr.r >= 7); else if (o.k === 'r') ok = pr.r >= o.n;
    return { ...o, ok };
  });
  const n = res.filter(x => x.ok).length;
  c.user.trust = clamp(c.user.trust + n * 4 - (res.length - n) * 2, 0, 100);
  return res;
}
function playerWeek(c, d, um) {
  const u = c.user, p = me(c);
  if (!p) return;
  u.money += p.wage;
  if (u.life.chef) p.fit = clamp(p.fit + 6, 0, 100);
  if (u.life.kine && p.inj > 0 && R() < .35) p.inj--;
  if (u.life.appart) p.morale = clamp(p.morale + 1, 0, 100);
  if (u.life.villa) p.morale = clamp(p.morale + 2, 0, 100);
  updateStatus(c);
  setObjectives(c);
  maybeEvent(c);
  // sélection nationale
  if (ovr(p) >= 76 && R() < .06) { u.caps++; if (R() < (posGroup(p.pos) === 'A' ? .35 : .1)) u.intlGoals++; mail(c, 'Sélection nationale', 'Convocation !', `Tu es appelé avec la sélection (${u.caps} sélection${u.caps > 1 ? 's' : ''}).`); }
  // offres de clubs pendant le mercato
  if (!u.locked && windowOpen(c) && R() < (u.transferReq ? .5 : .18)) {
    const o = ovr(p), cur = C(c, p.club);
    const cands = Object.values(c.world.clubs).filter(x => x.id !== p.club && Math.abs(x.strength - o) < 7 && x.rep >= cur.rep - 1);
    if (cands.length) {
      const cl = cands[Math.floor(R() * cands.length)];
      if (!u.offers.some(x => x.club === cl.id)) {
        const role = cl.strength <= o ? 'Titulaire' : 'Rotation';
        const wage = Math.round(wageOf(p) * (1.1 + R() * .5) + (u.fans / 10));
        u.offers.push({ club: cl.id, role, wage, years: 3 + Math.floor(R() * 2), day: c.day });
        mail(c, 'Ton agent', 'Offre de ' + cl.name, `${cl.name} veut te recruter (${role}, ${wage} k€/sem). Réponds depuis l'onglet Contrat.`);
      }
    }
  }
}
export function acceptOffer(c, i) {
  const o = c.user.offers[i]; if (!o) return;
  const p = me(c); const from = C(c, p.club);
  joinClub(c, p, o.club, o.wage, o.years);
  c.user.offers = []; c.user.transferReq = false;
  c.user.trust = o.role === 'Titulaire' ? 60 : 45;
  news(c, `${fullName(p)} quitte ${from.name} pour ${C(c, o.club).name}.`);
  updateStatus(c);
}
export function askRaise(c) {
  const p = me(c);
  const deserve = wageOf(p) * (1 + c.user.fans / 200);
  if (p.wage < deserve * .95 && c.user.trust > 45) { p.wage = Math.round(deserve); p.until = Math.max(p.until, c.season + 2); return { ok: true, msg: `Prolongation signée : ${p.wage} k€ par semaine jusqu'en ${p.until + 1}.` }; }
  return { ok: false, msg: 'Le club refuse pour l\'instant. Enchaîne les bonnes performances.' };
}
// après un match de carrière joueur
export function playerMatchDone(c, pr, won) {
  const u = c.user;
  if (!pr) { addXp(c, 6); return { xp: 6, obj: [] }; }
  const obj = evalObjectives(c, pr);
  const xpb = [['Temps de jeu', Math.round(pr.min / 90 * 30)], ['Note', Math.round((pr.r - 6) * 22)], ['Buts', pr.g * 25], ['Passes D', pr.a * 15], ['Objectifs', obj.filter(o => o.ok).length * 15], ['Victoire', won ? 10 : 0]].filter(([, v]) => v);
  const xp = xpb.reduce((a, [, v]) => a + v, 0);
  addXp(c, Math.max(5, xp));
  u.fans = clamp(u.fans + pr.g * 2 + (pr.r >= 8 ? 2 : 0), 0, 100);
  u.form = (u.form || []).concat(pr.r).slice(-6);
  return { xp: Math.max(5, xp), obj, xpb };
}
export function retire(c) {
  const p = me(c);
  c.user.retired = true;
  c.user.seasons.push(seasonLine(c, p));
}

// ---------- fin de saison ----------
function seasonLine(c, p) {
  const s = p.st;
  return { season: c.season, club: C(c, p.club || '')?.name || 'Libre', mj: s.mj, b: s.b, pd: s.pd, note: s.mj ? Math.round(s.nt / s.mj * 100) / 100 : 0, ovr: ovr(p) };
}
function endSeason(c) {
  const w = c.world;
  const summary = { season: c.season, champs: {}, cups: {}, awards: {} };
  c.lastTables = JSON.parse(JSON.stringify(c.tables));
  // champions, montées, descentes
  for (const L of w.leagues) {
    const t1 = sortTable(c.tables[L.id + 1]), t2 = sortTable(c.tables[L.id + 2]);
    summary.champs[L.id] = t1[0].id; summary.champs[L.id + '2'] = t2[0].id;
    const down = t1.slice(-3).map(x => x.id), up = t2.slice(0, 3).map(x => x.id);
    L.div1 = L.div1.filter(id => !down.includes(id)).concat(up);
    L.div2 = L.div2.filter(id => !up.includes(id)).concat(down);
    for (const id of up) C(c, id).div = 1; for (const id of down) C(c, id).div = 2;
    summary.cups[L.id] = c.cups[L.id].winner;
    summary.up = (summary.up || []).concat(up); summary.down = (summary.down || []).concat(down);
  }
  summary.cups.EU = c.cups.EU.winner;
  // récompenses
  const all = Object.values(w.players).filter(p => p.club && p.st.mj >= 10);
  const byGoals = all.slice().sort((a, b) => b.st.b - a.st.b);
  const byNote = all.filter(p => p.st.mj >= 15).sort((a, b) => b.st.nt / b.st.mj - a.st.nt / a.st.mj);
  const young = byNote.filter(p => p.age <= 21);
  const ballon = all.slice().sort((a, b) => scoreBallon(c, b) - scoreBallon(c, a));
  summary.awards = { buteur: byGoals[0]?.id, joueur: byNote[0]?.id, espoir: young[0]?.id, cristal: ballon[0]?.id, podium: ballon.slice(0, 3).map(p => p.id) };
  for (const L of w.leagues) { const lg = all.filter(p => C(c, p.club).lg === L.id && C(c, p.club).div === 1).sort((a, b) => b.st.b - a.st.b)[0]; if (lg) summary.awards['buteur' + L.id] = lg.id; }
  // bilan de chaque humain
  const k0 = c.ap;
  summary.users = [];
  (c.profiles || [c.user]).forEach((pu, pi) => {
  if (pu.choose || pu.retired) return;
  if (c.profiles) useProfile(c, pi);
  if (c.kind === 'manager') {
    if (c.user.sacked) return;
    const cl = C(c, c.user.club);
    const tk = cl.lg + (summary.up?.includes(cl.id) ? 2 : summary.down?.includes(cl.id) ? 1 : cl.div);
    const tbl = sortTable(c.lastTables[tk]);
    const pos = tbl.findIndex(x => x.id === cl.id) + 1;
    const obj = objective({ ...c, world: { ...w, clubs: { ...w.clubs, [cl.id]: { ...cl, div: tk[2] === '1' ? 1 : 2 } } } });
    const okObj = pos <= obj.pos;
    const tro = [];
    if (pos === 1) tro.push(compName(c, tk));
    for (const k of Object.keys(c.cups)) if (c.cups[k].winner === cl.id) tro.push(c.cups[k].name);
    c.user.trophies.push(...tro.map(t => ({ t, season: c.season })));
    c.user.conf = clamp(c.user.conf + (okObj ? 15 : -25) + tro.length * 10, 0, 100);
    c.user.rep = clamp(c.user.rep + (okObj ? 6 : -4) + tro.length * 5, 0, 100);
    c.user.seasons.push({ season: c.season, club: cl.name, pos, comp: compName(c, tk), tro, obj: okObj });
    summary.user = { pos, okObj, tro };
    if (c.user.conf < 20) sack(c);
    cl.budget = Math.round((cl.budget + (cl.div === 1 ? 12 : 3) * (1 + cl.rep * .2) + (17 - pos) * .4) * 100) / 100;
    mail(c, 'Le président', 'Bilan de la saison', `Classement final : ${pos}e. Objectif ${okObj ? 'atteint, bravo' : 'manqué'}.${tro.length ? ' Trophées : ' + tro.join(', ') + '.' : ''} Nouveau budget : ${fmtM(cl.budget)}.`);
  } else {
    const p = me(c);
    const line = seasonLine(c, p);
    const cl = C(c, p.club);
    line.tro = [];
    const tk = cl.lg + cl.div;
    if (summary.champs[cl.lg] === cl.id || summary.champs[cl.lg + '2'] === cl.id) line.tro.push(compName(c, cl.lg + (summary.champs[cl.lg] === cl.id ? '1' : '2')));
    for (const k of Object.keys(c.cups)) if (c.cups[k].winner === cl.id) line.tro.push(c.cups[k].name);
    c.user.trophies.push(...line.tro.map(t => ({ t, season: c.season })));
    for (const [k, n] of [['buteur', 'Soulier d\'or'], ['joueur', 'Joueur de la saison'], ['espoir', 'Meilleur espoir'], ['cristal', 'Ballon de Cristal']]) if (summary.awards[k] === p.id) { c.user.awards.push({ t: n, season: c.season }); line.tro.push(n); }
    c.user.seasons.push(line);
    summary.user = line;
    void tk;
  }
  summary.users.push({ i: pi, kind: c.kind, name: profileName(c, c.user), ...summary.user });
  });
  if (c.profiles) useProfile(c, 0);
  c.history.push(summary);
  c.lastSummary = summary;
  // vieillissement, retraites, contrats
  for (const id in w.players) {
    const p = w.players[id];
    p.age++;
    if (p.age >= 31 && !p.isPro) { const drop = Math.floor((p.age - 30) * .7 + R() * 2); for (let i = 0; i < drop; i++) { const k = ['acc', 'vit', 'end', 'for', 'dri'][Math.floor(R() * 5)]; p.a[k] = Math.max(20, p.a[k] - 1 - Math.floor(R() * 2)); } }
    if (p.isPro && p.age >= 31) { for (const k of ['acc', 'vit', 'end']) p.a[k] = Math.max(30, p.a[k] - Math.floor(R() * 3)); }
    p.hist = p.hist || []; if (p.st.mj) { const l = seasonLine(c, p); p.hist.push([l.season, C(c, p.club || '')?.short || '-', l.mj, l.b, l.pd, l.note]); }
    if (p.hist.length > (p.isPro ? 30 : 4)) p.hist.shift();
    if (!p.isPro && (p.age >= 37 || (p.age >= 34 && R() < (p.age - 33) * .25))) { retireAI(c, p); continue; }
    if (p.club && p.until < c.season + 1 && !p.isPro) {
      // fin de contrat : prolongation automatique pour les IA, départ libre sinon
      if (c.kind === 'manager' && p.club === c.user.club) { leaveFree(c, p); continue; }
      if (R() < .75) p.until = c.season + 1 + Math.floor(R() * 3); else leaveFree(c, p);
    }
    p.yc = 0; p.sus = 0; p.inj = 0; p.fit = 100; p.morale = clamp(p.morale + 10, 30, 90); p._unhappy = false;
    p.value = valueOf(p); p.wage = p.club ? p.wage : wageOf(p);
  }
  // les joueurs humains : contrat
  (c.profiles || [c.user]).forEach((pu, pi) => {
    if (pu.kind !== 'player' || pu.retired || pu.choose) return;
    if (c.profiles) useProfile(c, pi);
    const p = me(c);
    if (p.until < c.season + 1) { p.until = c.season + 2; mail(c, 'Agent de ' + p.fn, 'Contrat prolongé', `${fullName(p)} : le club prolonge le contrat de 2 ans aux mêmes conditions.`); }
    if (p.age >= 38) { pu.mustRetire = true; if (!c.profiles || c.profiles.length === 1) c.pending = { forceRetire: true }; }
  });
  if (c.profiles) useProfile(c, 0);
  // nouvelles recrues générées (regens) pour garder des effectifs complets
  for (const id in w.clubs) {
    const cl = w.clubs[id]; cl.strength = Math.round(teamStrength(c, id));
    while (cl.players.length < 22) signFree(c, id, null);
    if (cl.div === 1) cl.budget = Math.max(cl.budget, 3 + cl.rep * 3);
  }
  c.season++;
  initSeason(c, false);
  (c.profiles || [c.user]).forEach((pu, pi) => {
    if (pu.retired || pu.sacked || pu.choose) return;
    if (c.profiles) useProfile(c, pi);
    if (c.kind === 'manager') { genYouth(c, 2 + C(c, c.user.club).fac.youth); c.user.lineup = null; mail(c, 'Le président', 'Nouvelle saison', `Saison ${c.season}-${String(c.season + 1).slice(2)}. Objectif : ${objText(c)}. Le mercato d'été est ouvert.`); }
    else { updateStatus(c); setObjectives(c); }
  });
  if (c.profiles) useProfile(c, k0);
  c.pending = c.pending || {}; c.pending.summary = summary;
}
function scoreBallon(c, p) {
  const s = p.st; const cl = C(c, p.club);
  let v = s.b * 2 + s.pd * 1.2 + (s.mj ? s.nt / s.mj : 6) * 6 + ovr(p) * .5 + (cl.rep * 2);
  for (const k of Object.keys(c.cups)) if (c.cups[k].winner === cl.id) v += k === 'EU' ? 18 : 6;
  return v;
}
function teamStrength(c, id) {
  const sq = squad(c, id).sort((a, b) => ovr(b) - ovr(a)).slice(0, 14);
  return sq.length ? sq.reduce((s, p) => s + ovr(p), 0) / sq.length : 50;
}
function retireAI(c, p) {
  if (p.club) { const cl = C(c, p.club); cl.players = cl.players.filter(id => id !== p.id); }
  c.world.free = (c.world.free || []).filter(id => id !== p.id);
  delete c.world.players[p.id];
  if (c.kind === 'manager') c.user.scouted = c.user.scouted.filter(id => id !== p.id);
}
function leaveFree(c, p) {
  const cl = C(c, p.club); cl.players = cl.players.filter(id => id !== p.id);
  p.club = null; p.until = 0; (c.world.free = c.world.free || []).push(p.id);
  if (c.kind === 'manager' && cl.id === c.user.club) mail(c, 'Le directeur sportif', 'Départ libre', `${fullName(p)} quitte le club en fin de contrat.`);
}

// ---------- boîte de réception et nouvelles ----------
export function mail(c, from, subj, body, act) {
  c.inbox.unshift({ id: Date.now() + Math.random(), from, subj, body, read: false, act, season: c.season, day: c.day });
  if (c.inbox.length > 60) c.inbox.pop();
}
export function news(c, txt) { c.news.unshift({ txt, season: c.season, day: c.day }); if (c.news.length > 40) c.news.pop(); }

// ---------- statistiques ----------
export function topScorers(c, comp, n = 10) {
  const lg = comp.slice(0, 2), div = +comp[2];
  const ids = c.world.leagues.find(l => l.id === lg)['div' + div];
  const ps = [];
  for (const cid of ids) for (const p of squad(c, cid)) if (p.st.b > 0) ps.push(p);
  return ps.sort((a, b) => b.st.b - a.st.b || b.st.pd - a.st.pd).slice(0, n);
}
export function userComp(c) { const cl = C(c, clubOf(c)); return cl.lg + cl.div; }
export { ATTRS, TRAITS, TRAITS_BY_POS };
