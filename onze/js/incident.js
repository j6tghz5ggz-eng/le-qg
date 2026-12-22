// Scènes d'arbitrage après une faute : l'arbitre montre les cartons, les joueurs contestent,
// et de temps en temps ça s'énerve, voire ça part en échauffourée.
// tension 0 : contestations ; 1 : ça s'énerve puis ça se calme ; 2 : ça monte puis ça part en vrille ; 3 : ça part en vrille tout de suite
import { P } from './engine.js';

const DT = 1 / 60;
const hyp = Math.hypot;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const INC_ACTS = new Set(['protest', 'argue', 'shove', 'pushed', 'restrain', 'down', 'walkoff']);

// faut-il une scène, et laquelle ?
export function planIncident(m, off, vic, card, hard) {
  if (m.cfg.scenes === false) return null;
  const lvl = m.cfg.brawls ?? 1; // 0 jamais, 1 parfois, 2 souvent
  const kind = card === 'yellow' && off.yc >= 1 ? 'second' : card;
  let tension = 0;
  if (lvl > 0) {
    const mul = lvl === 2 ? 2.5 : 1;
    const pB = (kind === 'red' ? .22 : kind === 'second' ? .12 : hard ? .1 : kind === 'yellow' ? .05 : .012) * mul;
    const pT = (kind ? .18 : .05) * mul;
    const r = m.r();
    if (r < pB) tension = m.r() < .5 ? 2 : 3;
    else if (r < pB + pT) tension = 1;
  }
  if (!kind && !tension && m.r() > .22) return null;
  return { kind, tension, quick: !kind && !tension, hard };
}

export function startIncident(m, off, vic, plan, after) {
  const R = m.r, T = plan.tension;
  const cx = (off.x + vic.x) / 2, cy = (off.y + vic.y) / 2;
  const near = (ti, ex, n) => m.active(m.teams[ti]).filter(p => p.role !== 'G' && !ex.includes(p))
    .sort((a, b) => hyp(a.x - cx, a.y - cy) - hyp(b.x - cx, b.y - cy)).slice(0, n);
  const om = near(off.ti, [off], T >= 2 ? 3 : 2), vm = near(vic.ti, [vic], T >= 2 ? 3 : 2);
  const inc = {
    t: 0, kind: plan.kind === 'yellow' && off.yc >= 1 ? 'second' : plan.kind, tension: T, quick: plan.quick, hard: !!plan.hard, off, vic, om, vm, x: cx, y: cy, after,
    cards: [], cur: null, walk: [], sty: R.int(0, 3), who: [off, vic, ...om, ...vm].filter(Boolean),
    tCards: plan.quick ? 99 : T === 0 ? 1.7 : T === 1 ? 3.1 : T === 2 ? 5.4 : 4.6, dur: plan.quick ? 2.3 : 99,
    pairs: []
  };
  if (plan.kind) inc.cards.push({ pl: off, c: plan.kind === 'red' ? 'red' : 'yellow' });
  if (T >= 2) {
    // celui qui a déclenché l'échauffourée est sanctionné aussi, parfois un autre en plus
    const inst = T === 3 ? vic : vm[0];
    inc.inst = inst;
    if (inst) inc.cards.push({ pl: inst, c: R() < (T === 3 ? .2 : .12) ? 'violent' : 'yellow' });
    if (om[0] && R() < .35) inc.cards.push({ pl: om[0], c: 'yellow' });
    // duos qui se bousculent
    const a = [T === 3 ? vic : vm[0], vm[1], vm[2]], b = [off, om[1], om[2]];
    for (let i = 0; i < 3; i++) if (a[i] && b[i]) inc.pairs.push({ a: a[i], b: b[i], ang: R() * Math.PI * 2, ph: R(), slot: i, met: -1 });
    // d'autres joueurs accourent et s'énervent autour
    const taken = [off, vic, ...om, ...vm];
    inc.crowd = [...near(off.ti, taken, 2), ...near(vic.ti, taken, 2)];
    inc.who.push(...inc.crowd);
  }
  for (const pl of m.players) { pl.look = null; }
  off.vx *= .3; off.vy *= .3;
  m.inc = inc; m.phase = 'incident';
  m.emit('incident', { tension: T, kind: inc.kind, quick: plan.quick });
  if (T === 3) m.say(vic.name + ' se relève et repousse ' + off.name + ' : ça part en vrille !', 'big');
}

const setAct = (pl, a, v) => { if (pl.act !== a) { pl.act = a; pl.actT = 0; pl.actDir = v ?? 0; } pl.actDur = 99; };
const clearAct = pl => { if (INC_ACTS.has(pl.act)) { pl.act = ''; pl.actT = 0; } };

export function incidentTick(m) {
  const inc = m.inc, f = m.refP;
  inc.t += DT;
  const t = inc.t, T = inc.tension, { off, vic, om, vm } = inc;
  for (const pl of m.players) if (pl.act && !pl.sent && pl.actDur < 90) { pl.actT += DT; if (pl.actT >= pl.actDur) pl.act = ''; }
  for (const pl of m.players) if (pl.act && pl.actDur >= 90) pl.actT += DT;
  const go = (pl, x, y, u = .6, lx, ly, hard) => {
    if (!pl || pl.sent) return;
    m._goTo(pl, x, y, u); pl.sprint = u > .85;
    pl.look = lx === undefined ? null : [lx, ly, !!hard];
  };
  const stay = (pl, lx, ly) => { if (!pl || pl.sent) return; pl.dvx = 0; pl.dvy = 0; pl.sprint = false; pl.look = [lx, ly, true]; };
  const toward = (pl, tg, gap, u = .7) => {
    if (!pl || !tg || pl.sent) return;
    const d = hyp(pl.x - tg.x, pl.y - tg.y) || 1;
    go(pl, tg.x + (pl.x - tg.x) / d * gap, tg.y + (pl.y - tg.y) / d * gap, u, tg.x, tg.y, d < gap + 1.5);
  };
  // tous les autres : ils s'arrêtent et regardent la scène
  for (const pl of m.players) {
    if (pl.sent || inc.who.includes(pl)) continue;
    const d = hyp(pl.x - inc.x, pl.y - inc.y);
    if (d > 24) go(pl, inc.x + (pl.x - inc.x) / d * 21, inc.y + (pl.y - inc.y) / d * 21, .3, inc.x, inc.y);
    else stay(pl, inc.x, inc.y);
  }
  const cur = inc.cur;
  // ---------- les cartons ----------
  if (!cur && inc.cards.length && t >= inc.tCards) inc.cur = { ...inc.cards.shift(), t0: t, stage: 0 };
  if (inc.cur) {
    const cc = inc.cur, dt = t - cc.t0, pl = cc.pl;
    // l'arbitre se plante devant le joueur
    const d = hyp(f.x - pl.x, f.y - pl.y) || 1;
    const fx = pl.x + (f.x - pl.x) / d * 1.7, fy = pl.y + (f.y - pl.y) / d * 1.7;
    m._refMove(fx, fy, .75, pl.x, pl.y);
    stay(pl, f.x, f.y);
    if (dt > .2 && cc.stage === 0 && !pl.act) setAct(pl, 'protest', (inc.sty + 1) % 4);
    if (dt >= .55 && cc.stage === 0) {
      cc.stage = 1; cc.res = m._applyCard(pl, cc.c);
      f.card = 'yellow'; if (cc.res === 'red') f.card = 'red';
      f.act = 'card'; f.actT = 0; f.actDur = cc.res === 'second' ? 1 : 1.35;
      clearAct(pl);
    }
    if (cc.res === 'second' && dt >= 1.6 && cc.stage === 1) { cc.stage = 2; f.card = 'red'; f.act = 'card'; f.actT = 0; f.actDur = 1.35; }
    // le joueur exclu se prend la tête
    if (cc.res && cc.res !== 'yellow' && dt > (cc.res === 'second' ? 2 : 1)) setAct(pl, 'protest', 1);
    // ses coéquipiers protestent
    for (const [i, mt] of (pl.ti === off.ti ? om : vm).entries()) if (i < 2 && mt && !mt.sent && mt !== pl && (cc.res !== 'yellow' || i === 0)) { toward(mt, f, 1.9 + i * .5, .55); if (hyp(mt.x - f.x, mt.y - f.y) < 3) setAct(mt, 'protest', (inc.sty + 2 + i) % 4); }
    const end = cc.res === 'second' ? 3 : cc.pl === off ? 1.95 : 1.6;
    if (dt >= end) {
      f.card = null;
      if (cc.res && cc.res !== 'yellow') { inc.walk.push(pl); setAct(pl, 'walkoff'); }
      inc.cur = null; inc.tCards = t + .3;
      if (!inc.cards.length) inc.dur = t + (inc.walk.length ? 1.9 : 1.1);
    }
  } else if (!inc.quick && !inc.cards.length && inc.dur > 90 && t > inc.tCards) inc.dur = t + 1;
  // ---------- les joueurs exclus quittent le terrain ----------
  for (const pl of inc.walk) { if (pl.sent) continue; go(pl, pl.x * .9, -P.HW - 2.5, .42); setAct(pl, 'walkoff'); }
  // ---------- l'arbitre ----------
  let brawl = T >= 2 ? (T === 2 ? [1.9, 4.3] : [.55, 3.6]) : null;
  if (brawl) {
    // la bagarre dure le temps que chaque duo se soit bousculé un moment
    const lastMet = Math.max(0, ...inc.pairs.map(p => p.met));
    brawl = [brawl[0], Math.min(brawl[1] + 2.5, Math.max(brawl[1], brawl[0] + lastMet + 1.6))];
    if (!inc.cur && inc.tCards < brawl[1] + 1) inc.tCards = brawl[1] + 1;
  }
  if (!inc.cur) {
    if (brawl && t > brawl[0] + .9 && t < brawl[1] + .6) {
      // il fonce au milieu et écarte les bras
      const c = centroid(inc.pairs.flatMap(p => [p.a, p.b]).filter(p => !p.sent));
      m._refMove(c.x, c.y, .95, c.x, c.y);
      if (hyp(f.x - c.x, f.y - c.y) < 2.5) { f.act = 'separate'; f.actT = f.act === 'separate' ? f.actT : 0; f.actDur = .4; }
    } else if (T === 1 && t > 1.2 && t < 2.8) {
      const c = centroid([off, vm[0]].filter(Boolean));
      m._refMove(c.x + 1, c.y - 1, .9, c.x, c.y);
      if (hyp(f.x - c.x, f.y - c.y) < 2.5) { f.act = 'separate'; f.actDur = .4; }
    } else {
      // il rejoint le lieu de la faute, face au fautif
      const d = hyp(f.x - off.x, f.y - off.y) || 1;
      m._refMove(off.x + (f.x - off.x) / d * 2.4, off.y + (f.y - off.y) / d * 2.4, t < 1 ? .95 : .6, off.x, off.y);
    }
  }
  if (inc.cur) { inc.dur = Math.max(inc.dur, t + .5); }
  // ---------- la victime ----------
  if (!inc.walk.includes(vic) && !(inc.cur && inc.cur.pl === vic)) {
    const getUp = T === 3 ? .4 : T >= 1 ? 1.7 : inc.quick ? 1.6 : 2.4;
    if (t < getUp) { setAct(vic, 'down'); vic.dvx = vic.dvy = 0; vic.look = null; }
    else if (vic.act === 'down') clearAct(vic);
  }
  // ---------- scènes ----------
  if (T === 0) {
    // contestations : le fautif plaide sa cause, un coéquipier le suit, l'équipe adverse réclame un carton
    if (!inc.cur || inc.cur.pl !== off) {
      if (!inc.walk.includes(off)) { toward(off, f, 1.5, .55); if (t > .5 && hyp(off.x - f.x, off.y - f.y) < 3) setAct(off, 'protest', inc.sty); }
      if (om[0] && (!inc.cur || inc.cur.pl !== om[0])) { toward(om[0], f, 2.1, .6); if (t > .9 && hyp(om[0].x - f.x, om[0].y - f.y) < 3.5) setAct(om[0], 'protest', (inc.sty + 2) % 4); }
    }
    if (vm[0]) { toward(vm[0], vic, .9, .7); if (t > .7 && inc.kind !== null && (!inc.cur || inc.cur.stage === 0)) setAct(vm[0], 'protest', 4); else if (inc.cur && inc.cur.stage) clearAct(vm[0]); }
    if (vm[1]) toward(vm[1], vic, 1.6, .5);
    if (om[1]) toward(om[1], off, 3.5, .4);
  } else if (T === 1) {
    // ça s'énerve : un adversaire vient front contre front, chacun est retenu, l'arbitre sépare
    const a = vm[0];
    if (t < 2.7) {
      if (!inc.cur) stay(off, (a || vic).x, (a || vic).y);
      if (a) { toward(a, off, .75, .95); if (hyp(a.x - off.x, a.y - off.y) < 1.2) { setAct(a, 'argue'); setAct(off, 'argue'); stay(off, a.x, a.y); } }
      if (t > 1.3 && om[0]) { goBehind(go, om[0], off, a || vic, .55); setAct(om[0], 'restrain'); }
      if (t > 1.6 && vm[1] && a) { goBehind(go, vm[1], a, off, .55); setAct(vm[1], 'restrain'); }
    } else {
      // on se sépare
      for (const p of [a, om[0], vm[1]]) if (p) clearAct(p);
      if (!inc.cur || inc.cur.pl !== off) { clearAct(off); toward(off, f, 1.6, .5); }
      if (a) go(a, vic.x + 1.2, vic.y + .8, .5, off.x, off.y);
      if (om[0]) toward(om[0], off, 2, .4);
      if (vm[1]) toward(vm[1], vic, 1.8, .4);
    }
    if (om[1]) toward(om[1], off, 3, .5);
  } else {
    // échauffourée : on se bouscule par paires, les coéquipiers retiennent, l'arbitre s'interpose
    const [b0, b1] = brawl, c0 = { x: inc.x, y: inc.y };
    const lead = inc.pairs[0];
    if (T === 2 && t < b0 && lead) {
      // ça monte : front contre front
      stay(lead.b, lead.a.x, lead.a.y);
      toward(lead.a, lead.b, .75, .95);
      if (hyp(lead.a.x - lead.b.x, lead.a.y - lead.b.y) < 1.2) { setAct(lead.a, 'argue'); setAct(lead.b, 'argue'); stay(lead.b, lead.a.x, lead.a.y); }
      for (const p of inc.pairs.slice(1)) { toward(p.a, c0, 3.2, .7); toward(p.b, c0, 3.4, .7); }
    } else if (t < b1) {
      const tb = t - b0;
      inc.pairs.forEach((p, i) => {
        if (p.a.sent || p.b.sent) return;
        // chaque duo a sa place dans la mêlée ; ils ne se bousculent qu'une fois au contact
        const ang = p.ang, r = i === 0 ? 0 : 1.5;
        const px = c0.x + Math.cos(ang + i * 2.1) * r, py = c0.y + Math.sin(ang + i * 2.1) * r;
        const ax = Math.cos(ang), ay = Math.sin(ang);
        const dab = hyp(p.a.x - p.b.x, p.a.y - p.b.y);
        if (p.met < 0) {
          if (tb >= i * .35 && dab < 1.7) p.met = tb;
          else {
            go(p.a, px - ax * .55, py - ay * .55, .95, p.b.x, p.b.y, dab < 4);
            go(p.b, px + ax * .55, py + ay * .55, .95, p.a.x, p.a.y, dab < 4);
            if (dab < 4 && !p.a.act) setAct(p.a, 'argue');
            return;
          }
        }
        const tm = tb - p.met;
        const cyc = Math.floor(tm / .6 + p.ph * 2) % 2, sw = (tm % .6) / .6;
        const push = cyc ? 1 : -1, o2 = push * (.12 + .3 * sw);
        go(p.a, px - ax * (.5 - o2), py - ay * (.5 - o2), .9, p.b.x, p.b.y, true);
        go(p.b, px + ax * (.5 + o2), py + ay * (.5 + o2), .9, p.a.x, p.a.y, true);
        setAct(cyc ? p.a : p.b, 'shove'); setAct(cyc ? p.b : p.a, 'pushed');
      });
      // les autres s'approchent, gesticulent et crient
      (inc.crowd || []).forEach((q, i) => {
        if (q.sent) return;
        const a2 = i * 1.6 + .7, rr = 3.6 + (i % 2) * .8;
        go(q, c0.x + Math.cos(a2) * rr, c0.y + Math.sin(a2) * rr, .85, c0.x, c0.y, hyp(q.x - c0.x, q.y - c0.y) < 6);
        if (hyp(q.x - c0.x, q.y - c0.y) < 6) setAct(q, 'protest', i % 2 ? 0 : 3);
      });
      // les autres retiennent leurs coéquipiers à la fin
      if (t > b1 - 1.2) {
        if (om[0] && om[0] !== lead?.b) { goBehind(go, om[0], off, c0, .55); setAct(om[0], 'restrain'); }
        if (vm[1] && lead && vm[1] !== lead.a && !inc.pairs.some(p => p.a === vm[1])) { goBehind(go, vm[1], lead.a, c0, .55); setAct(vm[1], 'restrain'); }
      }
    } else {
      // tout le monde se sépare, le calme revient
      for (const p of inc.pairs) {
        for (const q of [p.a, p.b]) {
          if (q.sent || (inc.cur && inc.cur.pl === q) || inc.walk.includes(q)) continue;
          if (q.act === 'shove' || q.act === 'pushed' || q.act === 'argue' || q.act === 'restrain') clearAct(q);
          const d = hyp(q.x - c0.x, q.y - c0.y) || 1;
          go(q, c0.x + (q.x - c0.x) / d * 3.2, c0.y + (q.y - c0.y) / d * 3.2, .45, f.x, f.y);
        }
      }
      for (const q of [om[0], vm[1]]) if (q && q.act === 'restrain') clearAct(q);
      for (const q of inc.crowd || []) { if (q.sent || (inc.cur && inc.cur.pl === q)) continue; if (q.act === 'protest') clearAct(q); const d = hyp(q.x - c0.x, q.y - c0.y) || 1; go(q, c0.x + (q.x - c0.x) / d * 6, c0.y + (q.y - c0.y) / d * 6, .4, f.x, f.y); }
    }
  }
  if (t >= inc.dur) finishIncident(m);
}

function goBehind(go, pl, mate, from, gap) {
  // se placer derrière un coéquipier pour le tirer en arrière
  const d = hyp(mate.x - from.x, mate.y - from.y) || 1;
  go(pl, mate.x + (mate.x - from.x) / d * gap, mate.y + (mate.y - from.y) / d * gap, .9, mate.x, mate.y, true);
}
function centroid(list) {
  if (!list.length) return { x: 0, y: 0 };
  let x = 0, y = 0; for (const p of list) { x += p.x; y += p.y; }
  return { x: x / list.length, y: y / list.length };
}

// passer la scène : les cartons restants tombent d'un coup
export function skipIncident(m) {
  const inc = m.inc; if (!inc || inc.t < .8) return false;
  const cc = inc.cur;
  if (cc && cc.stage === 0) { cc.res = m._applyCard(cc.pl, cc.c); }
  if (cc && cc.res && cc.res !== 'yellow' && !inc.walk.includes(cc.pl)) inc.walk.push(cc.pl);
  for (const k of inc.cards) { const res = m._applyCard(k.pl, k.c); if (res !== 'yellow') inc.walk.push(k.pl); }
  inc.cards = []; inc.cur = null;
  finishIncident(m);
  return true;
}

export function finishIncident(m) {
  const inc = m.inc; if (!inc) return;
  for (const pl of inc.walk) if (!pl.sent) m._sendOff(pl);
  for (const pl of m.players) { pl.look = null; clearAct(pl); pl.sprint = false; }
  m.refP.card = null; m.refP.act = '';
  m.inc = null; m.phase = 'play';
  const a = inc.after;
  m._stop(a.type, a.ti, a.x, a.y);
}

// ---------- répondre à l'arbitre ----------
// réponses toutes prêtes (le joueur sanctionné peut aussi écrire ou dire la sienne)
export const REPLIES = [
  { k: 'pass', txt: 'Pardon, monsieur l\'arbitre.', tone: 'calme' },
  { k: 'shoot', txt: 'J\'ai joué le ballon !', tone: 'argue' },
  { k: 'lob', txt: 'Il a plongé, c\'est du cinéma !', tone: 'argue' },
  { k: 'through', txt: 'C\'est une blague ?!', tone: 'conteste' },
  { k: 'switch', txt: 'Ne rien dire', tone: 'silence' }
];
const NRM = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
const INSULT = /\b(connard|connasse|con|conne|encule|enfoire|fdp|fils de pute|pute|salope|batard|ta gueule|ferme la|nique|ntm|va te faire|tocard|abruti|debile|cretin|imbecile|clown|guignol|merde)\b/;
const DISSENT = /\b(nul|nulle|n'importe quoi|nimporte quoi|honte|honteux|scandale|scandaleux|aveugle|voleur|vole|vendu|achete|blague|serieux|ridicule|c'est pas possible|incompetent|lunettes|tu vois rien|vous voyez rien|t'as rien vu|vous n'avez rien vu|mais non|arrete)\b/;
const SORRY = /\b(pardon|desole|desolee|excuse|excusez|d'accord|daccord|ok|vous avez raison|tu as raison|merci|je me calme|pas fait expres|pas voulu|ca ne se reproduira|c'etait pas mechant)\b/;
const ARGUE = /\b(ballon|touche|rien fait|simul|simulation|plonge|plongeon|cinema|comedien|il se jette|epaule|regulier|propre|pas faute|il est tombe|tout seul|contact leger)\b/;
export function toneOf(text) {
  const t = NRM(text);
  if (!t) return 'silence';
  if (INSULT.test(t)) return 'insulte';
  if (DISSENT.test(t)) return 'conteste';
  if (SORRY.test(t)) return 'calme';
  if (ARGUE.test(t)) return 'argue';
  return 'neutre';
}
// l'arbitre répond ; le ton compte : des excuses peuvent lui éviter le carton, la contestation et les insultes coûtent cher
export function refReply(m, pl, text, tone0) {
  const inc = m.inc; if (!inc) return null;
  const tone = tone0 || toneOf(text), R = m.r;
  const pick = a => a[Math.floor(R() * a.length)];
  const already = pl.sent || inc.walk.includes(pl) || inc.cards.some(c => c.pl === pl && c.c !== 'yellow') || (pl === inc.off && (inc.kind === 'red' || inc.kind === 'second')) || (pl.yc >= 1 && inc.cards.some(c => c.pl === pl && c.c === 'yellow'));
  let ans = '', out = 'rien';
  if (tone === 'calme') {
    ans = pick(['D\'accord. Mais calme-toi, maintenant.', 'Je prends note. Fais attention à tes interventions.', 'Merci. Que ça ne se reproduise pas.']);
    pl.refCredit = .75;
    const k = inc.cards.findIndex(c => c.pl === pl && c.c === 'yellow');
    if (k >= 0 && !inc.hard && inc.tension < 2 && R() < (inc.kind === 'second' && pl === inc.off ? .12 : .25)) { inc.cards.splice(k, 1); ans = 'Bon… je me contente d\'un avertissement. La prochaine fois, c\'est le carton.'; out = 'gracie'; }
  } else if (tone === 'argue') ans = pick(['Non, tu n\'as pas touché le ballon.', 'J\'ai bien vu : il y a contact, je siffle.', 'Il n\'a pas plongé. C\'est faute, point.']);
  else if (tone === 'conteste') {
    ans = pick(['Attention à ce que tu dis !', 'Encore un mot et je sors le carton.', 'Ça suffit maintenant !']);
    if (!already && R() < .45) { inc.cards.push({ pl, c: 'yellow' }); ans = 'Ça suffit ! Carton pour contestation.'; out = 'jaune'; }
  } else if (tone === 'insulte') {
    if (!already) {
      if (R() < .85) { inc.cards.push({ pl, c: 'dissent' }); ans = 'Tu ne me parles pas comme ça. Dehors !'; out = 'rouge'; }
      else { inc.cards.push({ pl, c: 'yellow' }); ans = 'Je n\'ai pas tout entendu… mais c\'est carton.'; out = 'jaune'; }
    } else { ans = 'Ce sera dans mon rapport.'; pl.s.report = true; out = 'rapport'; }
  } else if (tone === 'neutre') ans = pick(['Allez, on rejoue.', 'C\'est noté.', 'Pas de discussion, on reprend.']);
  if (out === 'jaune' || out === 'rouge') {
    if (inc.quick) { inc.quick = false; inc.dur = 99; }
    if (inc.tCards > 90) inc.tCards = inc.t + .5;
  }
  if (tone !== 'silence' && text) m.say(pl.name + ' à l\'arbitre : « ' + text + ' »', '');
  if (ans) m.say('L\'arbitre : « ' + ans + ' »', '');
  m.emit('refReply', { tone, out, ans, name: pl.name });
  return { tone, ans, out };
}
