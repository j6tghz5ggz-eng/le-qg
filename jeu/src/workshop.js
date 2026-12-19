// Atelier de montage (le sac) : on monte sa ligne pièce par pièce, avec un schéma qui suit
// chaque réglage, des jauges pour gérer les poids, les conseils du moniteur et un guide pas à pas.
import { input, G } from './input.js';
import {
  RODS, REELS, LINES, FLOATS, HOOKS, LEADERS, SPOONS, BOMBETTES, PLOMBS, MODES, MODE_BAITS, BAIT_NAME, PRESETS, DEFAULT_RIG,
  analyze, presetRig, sanitize, unlocked, lineKg, f1, fmtMm, fmtG, fmtKgS
} from './fishing/tackle.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NUM = new Set(['line', 'float', 'hook', 'spoon', 'bombette', 'plomb', 'lead', 'depth', 'drag']);
const BAIT_SUB = { ver: 'tous poissons', asticot: 'gardon, chevesne', mais: 'carpe, tanche', bouillette: 'grosses carpes', alevin: 'brochet' };
const fmtLead = (g) => (g < 2 ? (Math.round(g * 100) / 100) : Math.round(g * 10) / 10).toString().replace('.', ',') + ' g';
const pct = (x) => Math.max(0, Math.min(100, x * 100)).toFixed(1) + '%';

// ---------- guide « Apprendre à monter sa canne » ----------
const GUIDE = [
  {
    id: 'intro', title: 'Monter sa canne',
    text: 'Monter une canne, c\'est assembler les pièces dans l\'ordre : la canne, le moulinet, le fil qu\'on passe dans les anneaux, puis le flotteur, les plombs, le bas de ligne, l\'hameçon et l\'appât. Ensuite on règle la profondeur et le frein. On le fait ensemble, pièce par pièce, et le schéma montre chaque étape.',
    btn: 'Commencer'
  },
  {
    id: 'rod', sec: 'rod', title: 'La canne',
    text: 'Choisis ta canne. Regarde sa <b>puissance</b> (par exemple 2–12 g) : c\'est le poids qu\'elle lance bien. Trop léger, elle ne se plie pas et lance court. Trop lourd, elle peut casser. Pour pêcher au flotteur, la canne bambou est parfaite.',
    ok: (W) => W.g.touched.rod,
    okText: (a) => `${a.rod.name} : elle lance bien de ${a.rod.cw[0]} à ${a.rod.cw[1]} g. Retiens ces chiffres, on va peser le montage.`
  },
  {
    id: 'reel', sec: 'reel', title: 'Le moulinet',
    text: 'Fixe le moulinet sous la canne. Son chiffre (1000, 2500, 4000) est sa taille : plus il est gros, plus il contient de fil et plus son <b>frein</b> peut serrer fort. Un 2500 va bien avec une canne légère.',
    ok: (W) => W.g.touched.reel,
    okText: (a) => `${a.reel.name} fixé : son frein serre jusqu'à ${a.reel.maxDrag} kg.`
  },
  {
    id: 'line', sec: 'line', title: 'Le fil',
    text: 'Remplis la bobine avec le <b>corps de ligne</b>. Plus le fil est épais, plus il est solide, mais plus les poissons le voient et moins tu lances loin. Pour débuter, 0,18 mm (3,6 kg) est un bon choix.',
    ok: (W) => W.g.touched.line,
    okText: (a) => `${fmtMm(a.rig.line)} : il tient ${fmtKgS(a.mainKg)}. Ta bobine en contient environ ${a.capacity} m.`
  },
  {
    id: 'thread', title: 'Passer le fil dans les anneaux',
    text: 'Passe le fil dans les anneaux, du plus gros (près du moulinet) au plus petit (le scion, au bout). <b>Touche les anneaux dans l\'ordre</b>, sur le schéma ou ci-dessous : du plus gros au plus petit.',
    ok: (W) => W.g.threaded >= 5,
    okText: () => 'Le fil passe dans tous les anneaux jusqu\'au scion. Un anneau oublié et le fil frotte, s\'use et casse.'
  },
  {
    id: 'float', sec: 'float', title: 'Le flotteur',
    text: 'Enfile le flotteur sur le fil. Son poids en grammes est sa <b>portance</b> : le poids de plomb qu\'il peut porter. Petit flotteur : plus sensible. Gros flotteur : plus stable, il porte plus loin et il est obligatoire pour un vif. Prends un 2 g.',
    ok: (W) => W.g.touched.float,
    okText: (a) => `Flotteur de ${a.rig.float} g : il peut porter environ ${a.rig.float} g de plomb.`
  },
  {
    id: 'lead', sec: 'lead', title: 'La plombée',
    text: 'Pince les plombs sous le flotteur. C\'est le plus important pour bien <b>gérer le poids</b> : vise 85 à 100 % de sa portance, pour que seule l\'antenne dépasse de l\'eau. Pas assez : il se couche et les touches se voient mal. Trop : il coule. Regarde le flotteur sur le schéma.',
    ok: (W, a) => a.balance && a.balance.state === 'parfait',
    hint: (a) => ({ sous: 'Il est couché : ajoute du plomb.', moyen: 'Il dépasse encore trop : un peu plus de plomb.', coule: 'Trop de plomb : il coule ! Enlèves-en un peu.' }[a.balance.state]),
    okText: (a) => `${fmtLead(a.rig.lead)} pour un flotteur de ${a.rig.float} g : seule l'antenne dépasse. La moindre touche le fera bouger.`
  },
  {
    id: 'term', sec: 'leader', also: ['hook'], title: 'Bas de ligne et hameçon',
    text: 'Attache le <b>bas de ligne</b> : un fil un peu plus fin au bout de la ligne. Il est plus discret, et si tu accroches le fond, tu ne perds que lui. Puis choisis l\'<b>hameçon</b> : plus le numéro est grand, plus il est petit. N°16 pour les gardons, n°12 pour les perches, n°4 pour les vifs.',
    ok: (W) => W.rig.leader !== 'aucun' && W.g.touched.hook,
    hint: (a, W) => (W.rig.leader === 'aucun' ? 'Choisis un bas de ligne.' : 'Choisis un hameçon.'),
    okText: (a) => `Bas de ligne ${a.rig.leader === 'acier' ? 'en acier' : 'fluoro de ' + fmtMm(a.leaderD)}, hameçon n°${a.rig.hook}.`
  },
  {
    id: 'bait', sec: 'bait', title: 'L\'appât',
    text: 'Accroche l\'appât sur l\'hameçon. Le ver plaît à presque tous les poissons. L\'alevin, un petit poisson vivant, attire les brochets. Il se débloque au niveau 2.',
    ok: (W) => W.g.touched.bait,
    okText: (a) => (a.rig.bait === 'alevin' ? 'Vif piqué par la lèvre : il reste vivant et nage sous le flotteur.' : 'Ver bien piqué : la pointe de l\'hameçon dépasse un peu pour bien ferrer.')
  },
  {
    id: 'depth', sec: 'depth', title: 'La profondeur',
    text: 'Règle la <b>profondeur</b> : la distance entre le flotteur et l\'hameçon. Au bout du ponton, il y a environ 4 à 6 m d\'eau. Règle entre 2,5 et 3,5 m pour pêcher entre deux eaux, là où chassent les perches. Après chaque lancer, la sonde t\'indique le fond.',
    ok: (W) => W.rig.depth >= 2.45 && W.rig.depth <= 3.55,
    hint: (a, W) => (W.rig.depth < 2.45 ? 'Un peu plus profond.' : 'Un peu moins profond.'),
    okText: (a) => `Ton appât pêchera à ${f1(a.rig.depth)} m sous la surface.`
  },
  {
    id: 'drag', sec: 'drag', title: 'Le frein',
    text: 'Règle le <b>frein</b> du moulinet : quand un poisson tire fort, il laisse filer du fil avant que le fil casse. La règle : environ <b>un tiers</b> de la solidité du maillon le plus faible. Trop serré : le fil casse. Trop desserré : tu ne ramènes jamais le poisson.',
    ok: (W, a) => a.dragRatio >= 0.245 && a.dragRatio <= 0.405,
    hint: (a) => (a.dragRatio < 0.245 ? `Serre un peu (vise ${f1(a.strength / 3)} kg).` : `Desserre un peu (vise ${f1(a.strength / 3)} kg).`),
    okText: (a) => `Frein à ${fmtKgS(a.rig.drag)} : il glisse bien avant les ${fmtKgS(a.strength)} qui cassent le fil. En combat, le trait blanc de la jauge de tension montre ce réglage.`
  },
  {
    id: 'end', title: 'Ta canne est montée !',
    text: 'Bravo ! Regarde les conseils du moniteur : tout est au vert. Reviens ici quand tu veux pour changer de montage selon le poisson que tu cherches. Les montages tout prêts t\'aident aussi. Ferme l\'atelier et va pêcher !',
    btn: 'Terminer'
  }
];
const GI = Object.fromEntries(GUIDE.map((g, i) => [g.id, i]));

// ---------- schéma ----------
const VW = 520, VH = 250, WL = 112, FX = 330;
const ROD_ANG = 28 * Math.PI / 180, BUTT = [46, 104];
const RINGS = [[0.3, 6.5], [0.46, 5], [0.6, 4], [0.73, 3.2], [0.86, 2.6]];
const ROD_LEN = { bambou: 3, lancer: 2.4, carbone: 3.6, feeder: 3.6 };
const ROD_COL = { bambou: '#b89a5a', lancer: '#45628c', carbone: '#26302c', feeder: '#2a5a3e' };
const REEL_SZ = { r1000: 0.82, r2500: 1, r4000: 1.2, r6000: 1.38 };

// appât dessiné au bout de l'hameçon (hx, hy : œillet ; s : taille de l'hameçon)
function baitSvg(bait, hx, hy, s) {
  const X = (v) => v.toFixed(1);
  if (bait === 'asticot') {
    let g = '';
    for (const [dx, dy, r] of [[-2, 4, -20], [3, 7, 25], [-1, 10, -8]]) g += `<ellipse cx="${X(hx + dx)}" cy="${X(hy + s * 0.5 + dy)}" rx="4.6" ry="1.9" fill="#efe6cf" stroke="#b9ab88" stroke-width=".5" transform="rotate(${r} ${X(hx + dx)} ${X(hy + s * 0.5 + dy)})"/>`;
    return g;
  }
  if (bait === 'mais') return `<circle cx="${X(hx + 1)}" cy="${X(hy + s * 0.4)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/><circle cx="${X(hx + 2)}" cy="${X(hy + s * 0.4 + 6)}" r="3.6" fill="#f2c230" stroke="#b98a12" stroke-width=".6"/>`;
  if (bait === 'bouillette') return `<line x1="${X(hx)}" y1="${X(hy + s * 1.5)}" x2="${X(hx - 3)}" y2="${X(hy + s * 1.5 + 6)}" stroke="#d8d4c8" stroke-width=".8"/><circle cx="${X(hx - 4)}" cy="${X(hy + s * 1.5 + 11)}" r="6" fill="#c9855a" stroke="#8a4f2e" stroke-width=".8"/><circle cx="${X(hx - 6)}" cy="${X(hy + s * 1.5 + 9)}" r="1.4" fill="#e4b28a"/>`;
  return `<path d="M${X(hx - 1)} ${X(hy + 1)} c6 3 -5 6 1 9 s-5 6 2 9 s-6 3 -2 7" fill="none" stroke="#d98a96" stroke-width="3" stroke-linecap="round"/>`;
}

function diagram(a, o) {
  const r = a.rig;
  const vis = (id) => o.gi === null || o.gi >= GI[id];
  const hl = (id) => (o.hl === id ? ' hl' : '');
  const L = 58 * ROD_LEN[r.rod];
  const dx = Math.cos(ROD_ANG), dy = -Math.sin(ROD_ANG), nx = Math.sin(ROD_ANG), ny = Math.cos(ROD_ANG);
  const P = (f, off = 0) => [BUTT[0] + dx * L * f + nx * off, BUTT[1] + dy * L * f + ny * off];
  const tip = P(1);
  const B = o.bottom;
  const ppm = (VH - 10 - WL) / Math.max(5, B + 1.4);
  const yAt = (m) => WL + m * ppm;
  const bAt = (x) => Math.max(0.8, B + (x - FX) * 0.006);
  const lw = 0.7 + (r.line - 0.14) * 7;
  const out = [];
  out.push(`<defs>
    <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21606b"/><stop offset="1" stop-color="#0d282c"/></linearGradient>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0.47" stop-color="#e0471f"/><stop offset="0.47" stop-color="#f0ece0"/></linearGradient>
  </defs>`);
  // eau, fond, ponton
  out.push(`<rect x="0" y="${WL}" width="${VW}" height="${VH - WL}" fill="url(#wg)"/>`);
  let bp = `M0 ${yAt(bAt(0)).toFixed(1)}`;
  for (let x = 40; x <= VW; x += 40) bp += ` L${x} ${(yAt(bAt(x)) + Math.sin(x * 0.07) * 2).toFixed(1)}`;
  out.push(`<path d="${bp} L${VW} ${VH} L0 ${VH}Z" fill="#3a3122"/>`);
  out.push(`<g fill="#5d4530"><rect x="14" y="${WL - 4}" width="6" height="${VH - WL}"/><rect x="92" y="${WL - 4}" width="6" height="${VH - WL}"/></g>`);
  out.push(`<rect x="0" y="${WL - 12}" width="128" height="8" rx="1.5" fill="#7a5a3a"/>`);

  // canne
  const rc = ROD_COL[r.rod];
  const seg = (f0, f1_, w, c) => { const a0 = P(f0), a1 = P(f1_); return `<line x1="${a0[0].toFixed(1)}" y1="${a0[1].toFixed(1)}" x2="${a1[0].toFixed(1)}" y2="${a1[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  let rod = seg(0, 0.2, 6.5, '#a8825a') + seg(0.2, 0.45, 4.2, rc) + seg(0.45, 0.75, 3, rc) + seg(0.75, 1, 1.9, rc);
  if (r.rod === 'bambou') for (let f = 0.3; f < 1; f += 0.14) { const q = P(f, -2.6), w = P(f, 2.6); rod += `<line x1="${q[0].toFixed(1)}" y1="${q[1].toFixed(1)}" x2="${w[0].toFixed(1)}" y2="${w[1].toFixed(1)}" stroke="#7e6532" stroke-width="1.2"/>`; }
  // anneaux
  RINGS.forEach(([f, rr], i) => {
    const c = P(f, rr + 2);
    const done = o.gi === null || o.gi > GI.thread || i < o.threaded;
    const next = o.gi === GI.thread && i === o.threaded;
    rod += `<circle class="ring${next ? ' next' : ''}" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${rr}" fill="none" stroke="${done ? '#d8d6cf' : '#8c8f8a'}" stroke-width="1.4"/>`;
    if (o.gi === GI.thread) rod += `<circle data-ring="${i}" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="15" fill="transparent" class="hit"/><text class="rn" x="${c[0].toFixed(1)}" y="${(c[1] + rr + 13).toFixed(1)}">${i + 1}</text>`;
  });
  out.push(`<g class="part${hl('rod')}${hl('rings')}">${rod}</g>`);
  if (vis('rod')) {
    const lp = P(0.56, -9);
    out.push(`<text class="lbl" x="${lp[0].toFixed(1)}" y="${lp[1].toFixed(1)}" text-anchor="middle" transform="rotate(-28 ${lp[0].toFixed(1)} ${lp[1].toFixed(1)})">${esc(a.rod.short)} · ${a.rod.cw[0]}–${a.rod.cw[1]} g</text>`);
  }

  // moulinet
  const rs = REEL_SZ[r.reel] || 1;
  const rcen = P(0.12, 17 * rs);
  if (vis('reel')) {
    const [cx, cy] = rcen;
    const R = 10 * rs;
    const st = P(0.12, 2);
    let g = `<line x1="${st[0].toFixed(1)}" y1="${st[1].toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;
    g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`;
    if (vis('line')) g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 0.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(R * 0.38).toFixed(1)}" opacity=".85"/>`;
    g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 0.28).toFixed(1)}" fill="#c9cbc6" class="knob${o.hl === 'drag' ? ' hl' : ''}"/>`;
    g += `<line x1="${(cx + R).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + R + 6).toFixed(1)}" y2="${(cy + 8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(cx + R + 6).toFixed(1)}" cy="${(cy + 8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`;
    out.push(`<g class="part${hl('reel')}${hl('drag')}">${g}</g>`);
    out.push(`<text class="lbl sm" x="${(cx - 4).toFixed(1)}" y="${(cy + R + 15).toFixed(1)}" text-anchor="middle">${esc(a.reel.short)}</text>`);
  }

  // fil dans les anneaux
  const threadedAll = o.gi === null || o.gi > GI.thread;
  const linePts = [];
  if (vis('thread')) {
    linePts.push([rcen[0] + 2, rcen[1] - 10 * rs * 0.5]);
    const n = threadedAll ? 5 : o.threaded;
    for (let i = 0; i < n; i++) { const [f, rr] = RINGS[i]; linePts.push(P(f, rr + 2)); }
    if (threadedAll) linePts.push(tip);
    else if (n > 0) { const l = linePts[linePts.length - 1]; linePts.push([l[0] + 4, l[1] + 14]); }
  }
  const lineAttr = `fill="none" stroke="#ecebe2" stroke-opacity=".9" stroke-width="${lw.toFixed(2)}"`;
  if (linePts.length > 1) out.push(`<polyline class="part${hl('line')}" points="${linePts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" ${lineAttr}/>`);
  if (vis('line') && o.gi !== null && o.gi <= GI.line) out.push(`<text class="lbl sm" x="${(rcen[0] + 20).toFixed(1)}" y="${(rcen[1] + 4).toFixed(1)}">Fil ${fmtMm(r.line)}</text>`);

  const under = [];   // sous l'eau (assombri par la surface)
  const over = [];    // au-dessus
  const labels = [];
  const leaderStroke = r.leader === 'acier' ? 'stroke="#a7b0b5" stroke-width="1.7" stroke-dasharray="3 1.6"'
    : r.leader === 'fluoro' ? `stroke="#a8e6ff" stroke-width="${Math.max(0.6, lw * 0.8).toFixed(2)}"` : `stroke="#ecebe2" stroke-width="${lw.toFixed(2)}"`;

  if (a.mode === 'flotteur' && threadedAll && vis('float')) {
    const sz = Math.cbrt(r.float / 2);
    const rx = 4.2 * sz, ry = 10 * sz, ant = 12 * sz;
    const st = vis('lead') ? a.balance.state : 'sous';
    let cy = WL + ry * 0.25, rot = 0;
    if (st === 'parfait') cy = WL + ry - 1;
    if (st === 'sous') { cy = WL - 1.5; rot = 74; }
    if (st === 'coule') cy = WL + 30 + ry;
    // fil du scion au flotteur
    const top = rot ? [FX - ry, cy] : [FX, cy - ry - ant];
    const ctl = [(tip[0] + top[0]) / 2, Math.max(tip[1], top[1]) + 26];
    over.push(`<path class="part${hl('line')}" d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${ctl[0].toFixed(1)} ${ctl[1].toFixed(1)} ${top[0].toFixed(1)} ${top[1].toFixed(1)}" ${lineAttr}/>`);
    const bz = (t, i) => (1 - t) * (1 - t) * tip[i] + 2 * (1 - t) * t * ctl[i] + t * t * top[i];
    labels.push(`<text class="lbl sm" x="${(bz(0.45, 0) - 6).toFixed(1)}" y="${(bz(0.45, 1) + 4).toFixed(1)}" text-anchor="end">Fil ${fmtMm(r.line)}</text>`);
    // sous le flotteur : ligne, plombs, bas de ligne, hameçon, appât
    const bottomHere = bAt(FX);
    const dEff = Math.min(r.depth, bottomHere);
    const keel = rot ? [FX + ry * 0.9, cy + 2] : [FX, cy + ry + 7 * sz];
    const yH = yAt(dEff);
    let hx = FX;
    if (vis('lead')) {
      let g = `<line x1="${keel[0].toFixed(1)}" y1="${keel[1].toFixed(1)}" x2="${FX}" y2="${(rot ? keel[1] + 6 : keel[1]).toFixed(1)}" ${lineAttr}/>`;
      const showLeader = vis('term');
      const leadL = showLeader ? Math.max(16, (yH - WL) * 0.2) : 0;
      const yKnot = Math.max(keel[1] + 8, yH - leadL);
      g += `<line x1="${FX}" y1="${(rot ? keel[1] + 6 : keel[1]).toFixed(1)}" x2="${FX}" y2="${yKnot.toFixed(1)}" ${lineAttr}/>`;
      if (r.depth > bottomHere + 0.05 && showLeader) {
        // l'excédent de fil traîne sur le fond
        hx = FX + Math.min(60, (r.depth - bottomHere) * ppm);
        g += `<line x1="${FX}" y1="${yKnot.toFixed(1)}" x2="${FX}" y2="${(yH - 1).toFixed(1)}" ${leaderStroke}/><line x1="${FX}" y1="${(yH - 1).toFixed(1)}" x2="${hx.toFixed(1)}" y2="${(yAt(bAt(hx)) - 1).toFixed(1)}" ${leaderStroke}/>`;
      } else if (showLeader) {
        g += `<line x1="${FX}" y1="${yKnot.toFixed(1)}" x2="${FX}" y2="${yH.toFixed(1)}" ${leaderStroke}/><circle cx="${FX}" cy="${yKnot.toFixed(1)}" r="1.8" fill="none" stroke="#cfcfcf" stroke-width="1"/>`;
      }
      // plombs
      const n = Math.min(12, Math.round(r.lead / 0.25));
      const yS = WL + (yKnot - WL) * 0.62;
      let shots = '';
      for (let i = 0; i < n; i++) shots += `<circle cx="${FX}" cy="${(yS + (i - (n - 1) / 2) * 5.2).toFixed(1)}" r="2.5" fill="#8d9296" stroke="#5c6064" stroke-width=".6"/>`;
      g += `<g class="part${hl('lead')}">${shots}</g>`;
      under.push(g);
      if (n) labels.push(`<text class="lbl sm" x="${FX + 9}" y="${(yS + 4).toFixed(1)}">Plombs ${fmtLead(r.lead)}</text>`);
      // hameçon + appât
      if (showLeader) {
        const hy = r.depth > bottomHere + 0.05 ? yAt(bAt(hx)) - 4 : yH;
        const s = [4, 5.5, 7, 9][a.hookSize - 1];
        let hk = `<path d="M${hx.toFixed(1)} ${(hy - 1).toFixed(1)} L${hx.toFixed(1)} ${(hy + s * 0.9).toFixed(1)} Q${hx.toFixed(1)} ${(hy + s * 1.6).toFixed(1)} ${(hx + s * 0.6).toFixed(1)} ${(hy + s * 1.6).toFixed(1)} Q${(hx + s * 1.15).toFixed(1)} ${(hy + s * 1.5).toFixed(1)} ${(hx + s * 1.05).toFixed(1)} ${(hy + s * 0.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;
        if (vis('bait')) {
          if (r.bait === 'alevin') {
            const fx0 = hx + 2, fy0 = hy + s * 0.9;
            hk = `<g><ellipse cx="${(fx0 + 13).toFixed(1)}" cy="${fy0.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(fx0 + 24).toFixed(1)} ${fy0.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(fx0 + 4).toFixed(1)}" cy="${(fy0 - 1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(fx0 + 8).toFixed(1)} ${(fy0 - 3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>` + hk;
          } else {
            hk += baitSvg(r.bait, hx, hy, s);
          }
        }
        under.push(`<g class="part${hl('hook')}${hl('bait')}">${hk}</g>`);
        const lx = hx + (r.bait === 'alevin' && vis('bait') ? 40 : 14);
        labels.push(`<text class="lbl sm" x="${lx.toFixed(1)}" y="${(hy + 6).toFixed(1)}">Hameçon n°${r.hook}${vis('bait') ? ' · ' + BAIT_NAME[r.bait].toLowerCase() : ''}</text>`);
        if (r.leader !== 'aucun') labels.push(`<text class="lbl sm" x="${FX - 8}" y="${(yKnot + 10).toFixed(1)}" text-anchor="end">${r.leader === 'acier' ? 'Acier' : 'Fluoro'}</text>`);
      }
      // règle de profondeur
      if (vis('depth')) {
        const x = FX - 34;
        labels.push(`<g class="part${hl('depth')}"><line x1="${x}" y1="${WL + 2}" x2="${x}" y2="${yH.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${x - 4}" y1="${WL + 2}" x2="${x + 4}" y2="${WL + 2}" stroke="#ffc65c" stroke-width="1.3"/><line x1="${x - 4}" y1="${yH.toFixed(1)}" x2="${x + 4}" y2="${yH.toFixed(1)}" stroke="#ffc65c" stroke-width="1.3"/>
          <text class="lbl dep" x="${x - 6}" y="${((WL + yH) / 2 + 5).toFixed(1)}" text-anchor="end">${f1(r.depth)} m</text></g>`);
      }
    }
    // le flotteur lui-même
    const fl = `<g class="part${hl('float')}" transform="translate(${FX} ${cy.toFixed(1)}) rotate(${rot})">
      <line x1="0" y1="${ry.toFixed(1)}" x2="0" y2="${(ry + 7 * sz).toFixed(1)}" stroke="#222" stroke-width="1.3"/>
      <rect x="-0.9" y="${(-ry - ant).toFixed(1)}" width="1.8" height="${ant.toFixed(1)}" fill="#ff7a1a"/>
      <ellipse cx="0" cy="0" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#fg)" stroke="#5a2a18" stroke-width=".6"/></g>`;
    if (st === 'coule') under.push(fl); else over.push(fl);
    const stTxt = { parfait: ['ok', 'Bien équilibré'], moyen: ['warn', 'Dépasse trop'], sous: ['warn', 'Couché : pas assez de plomb'], coule: ['bad', 'Il coule : trop de plomb !'] }[st];
    labels.push(`<text class="lbl" x="${FX + 14}" y="${WL - 30}">Flotteur ${r.float} g</text>`);
    if (vis('lead')) labels.push(`<text class="lbl st ${stTxt[0]}" x="${FX + 14}" y="${WL - 14}">${stTxt[1]}</text>`);
  } else if (a.mode === 'leurre' && threadedAll) {
    const k = [0.8, 1, 1.25][r.spoon - 1];
    const ex = FX - 30, sx = FX + 70, sy = yAt(Math.min(1.6, bAt(FX) - 0.4));
    over.push(`<path d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${((tip[0] + ex) / 2).toFixed(1)} ${(WL - 6).toFixed(1)} ${ex} ${WL}" ${lineAttr}/>`);
    const lx = sx - 26;
    const lyy = WL + (sy - WL) * (lx - ex) / (sx - ex);
    under.push(`<line x1="${ex}" y1="${WL}" x2="${lx.toFixed(1)}" y2="${lyy.toFixed(1)}" ${lineAttr}/><line x1="${lx.toFixed(1)}" y1="${lyy.toFixed(1)}" x2="${sx - 8}" y2="${(sy - 1).toFixed(1)}" ${leaderStroke}/>`);
    under.push(`<g class="part${hl('spoon')}" transform="translate(${sx} ${sy.toFixed(1)}) rotate(14) scale(${k})">
      <ellipse cx="2" cy="-3" rx="7.5" ry="4.2" fill="#dcd9cf" stroke="#9a978f" stroke-width=".7"/>
      <rect x="-8" y="-1.6" width="16" height="3.2" rx="1.5" fill="#9b1d14"/>
      <path d="M8 0 l5 0 M13 0 q4 0 4 4 M13 0 q4 0 4 -4 M13 0 q1 5 -2 6" stroke="#cfcfc9" stroke-width="1" fill="none"/></g>`);
    labels.push(`<text class="lbl" x="${sx + 22}" y="${(sy + 4).toFixed(1)}">Cuillère n°${r.spoon} · ${SPOONS[r.spoon - 1].g} g</text>`);
    labels.push(`<text class="lbl sm" x="${(sx - 6).toFixed(1)}" y="${(sy + 26).toFixed(1)}">← mouline doucement</text>`);
    labels.push(`<text class="lbl sm" x="${((tip[0] + ex) / 2).toFixed(1)}" y="${(WL - 16).toFixed(1)}">Fil ${fmtMm(r.line)}</text>`);
  } else if (a.mode === 'bombette' && threadedAll) {
    const bs = 6 * Math.cbrt(r.bombette / 10);
    const bx = FX - 20, fx = FX + 150;
    over.push(`<path d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${((tip[0] + bx) / 2).toFixed(1)} ${(WL - 8).toFixed(1)} ${(bx - bs).toFixed(1)} ${WL - 1}" ${lineAttr}/>`);
    over.push(`<path d="M${(bx + bs).toFixed(1)} ${WL - 0.5} q40 -3 75 0 t${(fx - bx - bs - 75).toFixed(1)} 0" fill="none" ${leaderStroke}/>`);
    over.push(`<g class="part${hl('bombette')}"><circle cx="${bx}" cy="${WL}" r="${bs.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(bx - bs).toFixed(1)} ${WL} a${bs.toFixed(1)} ${bs.toFixed(1)} 0 0 0 ${(2 * bs).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`);
    over.push(`<g transform="translate(${fx} ${WL - 2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`);
    labels.push(`<text class="lbl" x="${bx - 10}" y="${WL - 22}" text-anchor="middle">Bombette ${r.bombette} g</text>`);
    labels.push(`<text class="lbl sm" x="${(bx + fx) / 2}" y="${WL + 18}" text-anchor="middle">bas de ligne ~1,5 m</text>`);
    labels.push(`<text class="lbl" x="${fx}" y="${WL - 16}" text-anchor="middle">Mouche</text>`);
  } else if (a.mode === 'fond' && threadedAll) {
    // pêche au fond : la ligne plonge en biais jusqu'au plomb posé sur la vase
    const ex = FX - 40, px = FX + 60, py = yAt(bAt(px)) - 5;
    over.push(`<path class="part${hl('line')}" d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${((tip[0] + ex) / 2).toFixed(1)} ${(WL - 4).toFixed(1)} ${ex} ${WL}" ${lineAttr}/>`);
    under.push(`<line x1="${ex}" y1="${WL}" x2="${px - 3}" y2="${(py - 5).toFixed(1)}" ${lineAttr}/>`);
    const k = Math.cbrt(r.plomb / 20);
    under.push(`<g class="part${hl('plomb')}" transform="translate(${px} ${py.toFixed(1)}) scale(${k.toFixed(2)})"><path d="M0 -9 C5 -9 7 2 6 4 C5 7 -5 7 -6 4 C-7 2 -5 -9 0 -9z" fill="#8d9296" stroke="#5c6064" stroke-width=".8"/><circle cx="0" cy="-10" r="1.6" fill="none" stroke="#cfcfcf" stroke-width="1"/></g>`);
    // bas de ligne couché sur le fond jusqu'à l'hameçon
    const hx = px + 46, hy = yAt(bAt(hx)) - 12;
    under.push(`<path d="M${px + 3} ${(py - 2).toFixed(1)} Q${px + 24} ${(py + 3).toFixed(1)} ${hx} ${hy.toFixed(1)}" fill="none" ${leaderStroke}/>`);
    const s = [4, 5.5, 7, 9][a.hookSize - 1];
    const hk = `<path d="M${hx} ${(hy - 1).toFixed(1)} L${hx} ${(hy + s * 0.9).toFixed(1)} Q${hx} ${(hy + s * 1.6).toFixed(1)} ${(hx + s * 0.6).toFixed(1)} ${(hy + s * 1.6).toFixed(1)} Q${(hx + s * 1.15).toFixed(1)} ${(hy + s * 1.5).toFixed(1)} ${(hx + s * 1.05).toFixed(1)} ${(hy + s * 0.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;
    under.push(`<g class="part${hl('hook')}${hl('bait')}">${baitSvg(r.bait, hx, hy, s)}${hk}</g>`);
    labels.push(`<text class="lbl" x="${px}" y="${(py - 18).toFixed(1)}" text-anchor="middle">Plomb ${r.plomb} g</text>`);
    labels.push(`<text class="lbl sm" x="${hx + 14}" y="${(hy + 26).toFixed(1)}" text-anchor="end">Hameçon n°${r.hook} · ${BAIT_NAME[r.bait].toLowerCase()}</text>`);
    labels.push(`<text class="lbl sm" x="${((tip[0] + ex) / 2).toFixed(1)}" y="${(WL - 14).toFixed(1)}">Fil ${fmtMm(r.line)}</text>`);
    // le scion, qui montre les touches
    labels.push(`<g class="part${hl('rod')}"><circle cx="${tip[0].toFixed(1)}" cy="${tip[1].toFixed(1)}" r="7" fill="none" stroke="#ffc65c" stroke-width="1.3" stroke-dasharray="3 2"/><text class="lbl sm" x="${(tip[0] + 10).toFixed(1)}" y="${(tip[1] + 4).toFixed(1)}">Scion : surveille-le !</text></g>`);
  } else if (threadedAll) {
    // fil prêt, rien au bout encore
    over.push(`<line x1="${tip[0].toFixed(1)}" y1="${tip[1].toFixed(1)}" x2="${(tip[0] + 6).toFixed(1)}" y2="${(tip[1] + 26).toFixed(1)}" ${lineAttr}/>`);
  }

  out.push(under.join(''));
  out.push(`<rect x="0" y="${WL}" width="${VW}" height="${VH - WL}" fill="rgba(28,86,98,.38)"/>`);
  out.push(`<line x1="0" y1="${WL}" x2="${VW}" y2="${WL}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`);
  out.push(over.join(''));
  out.push(labels.join(''));
  out.push(`<text class="lbl sm" x="8" y="${VH - 8}">Fond ≈ ${f1(B)} m${o.sonde ? ' (ton dernier lancer)' : ' (bout du ponton)'}</text>`);
  return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Schéma du montage">${out.join('')}</svg>`;
}

// ---------- l'atelier ----------
export class Workshop {
  constructor({ root, title, fishing, progress, isTouch, onEvent }) {
    Object.assign(this, { root, title, fishing, progress, isTouch, onEvent: onEvent || (() => {}) });
    this.rig = { ...progress.d.rig };
    this.g = null;          // guide en cours
    this.note = '';
    root.addEventListener('click', (e) => this._click(e));
    root.addEventListener('input', (e) => this._input(e));
    root.addEventListener('change', (e) => this._change(e));
  }

  get level() { return this.progress.level; }
  has(kind, v) { return unlocked(kind, v, this.level, this.progress.d.gift); }
  lockTxt(kind, v, lvl) {
    if (kind === 'spoon' && v === 1 && !this.progress.d.gift && this.level < 2) return 'Tuto ou niv. 2';
    return `Niv. ${lvl}`;
  }

  analysis() {
    return analyze(this.rig, { vifs: this.progress.d.vifs });
  }

  // ---------- rendu ----------
  render() {
    if (!this.g) this.rig = { ...this.fishing.rig };
    const busy = this.fishing.busy;
    this.title.textContent = 'Atelier de montage';
    this.root.innerHTML = `
      <div class="ws${this.g ? ' guiding' : ''}">
        <div class="wstop"></div>
        <div class="wsgrid">
          <div class="wsleft">
            <div class="wsdiag"></div>
            <div class="wsstats"></div>
            <div class="wschecks"></div>
          </div>
          <div class="wsright">
            ${busy ? `<p class="warn">Ta ligne est à l'eau : ramène-la (${input.device === 'touch' ? '<b>Ramener</b>' : G('reel')}) pour changer ton montage.</p>` : ''}
            <fieldset class="wsparts" ${busy ? 'disabled' : ''}></fieldset>
          </div>
        </div>
      </div>`;
    this._top();
    this._parts();
    this._live();
  }

  _top() {
    const el = this.root.querySelector('.wstop');
    if (!el) return;
    el.classList.toggle('g', !!this.g);
    el.classList.toggle('n', !this.g && !!this.note);
    if (this.g) {
      const st = GUIDE[this.g.i];
      const inSec = !!st.sec;
      el.innerHTML = `<div class="gbar"><b>Guide · étape ${this.g.i + 1}/${GUIDE.length}</b><span class="gprog"><i style="width:${pct(this.g.i / (GUIDE.length - 1))}"></i></span><button data-g="quit">Quitter le guide</button></div>
        ${inSec ? '' : this._bubble(st)}`;
      return;
    }
    const pre = PRESETS.map((p, i) => {
      const ok = !!presetRig(p.id, this.level, this.progress.d.gift);
      return `<button class="pre" data-preset="${p.id}" ${ok && !this.fishing.busy ? '' : 'disabled'} title="${esc(p.desc)}">${input.device === 'kbm' ? `<kbd>${i + 1}</kbd> ` : ''}${esc(p.name)}${ok ? '' : ' <small>(verrouillé)</small>'}</button>`;
    }).join('');
    el.innerHTML = `<div class="wspre"><span class="wsl">Montages tout prêts</span><div class="wsprel">${pre}</div></div>
      <button class="primary wsguide" data-g="start" ${this.fishing.busy ? 'disabled' : ''}>${this.progress.d.guideDone ? '' : '<span class="new">Nouveau</span> '}Apprendre à monter sa canne</button>
      ${this.note ? `<p class="wsnote">${this.note}</p>` : ''}`;
  }

  _bubble(st) {
    const a = this.analysis();
    const ok = st.ok ? st.ok(this, a) : true;
    let fb = '';
    if (st.ok) {
      if (ok) fb = `<p class="gok">✓ ${st.okText(a, this)}</p>`;
      else if (this.g.msg) fb = `<p class="gno">${this.g.msg}</p>`;
      else if (st.hint && this._touchedStep(st)) fb = `<p class="gno">${st.hint(a, this)}</p>`;
    }
    const btn = st.btn ? `<button class="primary" data-g="next">${st.btn}</button>` : `<button class="${ok ? 'primary' : ''}" data-g="next" ${ok ? '' : 'disabled'}>Suivant</button>`;
    // anneaux à toucher aussi ici (plus grands que sur le schéma), dans le désordre : du plus gros au plus petit
    const rings = st.id === 'thread' ? `<div class="rings" role="group" aria-label="Anneaux de la canne">${[2, 0, 4, 1, 3].map((i) => {
      const d = Math.round(RINGS[i][1] * 4.2);
      const done = i < this.g.threaded;
      return `<button class="ringbtn${done ? ' done' : ''}" data-ring="${i}" ${done ? 'disabled' : ''} aria-label="Anneau ${['le plus gros', 'gros', 'moyen', 'petit', 'le plus petit'][i]}"><i style="width:${d}px;height:${d}px"></i></button>`;
    }).join('')}</div>` : '';
    return `<div class="gbub" data-step="${st.id}"><h4>${esc(st.title)}</h4><p class="gt">${st.text}</p>${rings}<div class="gfb">${fb}</div><div class="gbtn">${btn}</div></div>`;
  }

  _touchedStep(st) {
    if (st.id === 'lead') return this.rig.lead > 0;
    if (st.id === 'depth') return this.g.touched.depth;
    if (st.id === 'drag') return this.g.touched.drag;
    if (st.id === 'term') return this.g.touched.leader || this.g.touched.hook;
    return false;
  }

  _parts() {
    const el = this.root.querySelector('.wsparts');
    if (!el) return;
    const r = this.rig, a = this.analysis();
    const guide = this.g ? GUIDE[this.g.i] : null;
    const secs = [];
    let n = 0;
    const chip = (k, v, title, sub, lockLvl, kind = k) => {
      const has = this.has(kind, v);
      const on = r[k] === v;
      return `<button class="chip${on ? ' on' : ''}" data-k="${k}" data-v="${v}" ${has ? '' : 'disabled'} aria-pressed="${on}"><b>${title}</b><span>${has ? sub : this.lockTxt(kind, v, lockLvl)}</span></button>`;
    };
    const sec = (id, title, help, body) => {
      const focus = guide && (guide.sec === id || (guide.also || []).includes(id));
      const hidden = this.g && !this._guideShows(id);
      if (hidden) return;
      n++;
      secs.push(`<section class="wsec${focus ? ' focus' : ''}" data-sec="${id}"><h4><span class="n">${n}</span>${title}</h4><p class="help">${help}</p>${body}${focus && guide.sec === id ? this._bubble(guide) : ''}</section>`);
    };
    const slider = (k, label, min, max, step, val, out, zone) => `<div class="sl">
      <button class="stp" data-k="${k}" data-d="${-step}" aria-label="${label} : moins">−</button>
      <span class="slw">${zone ? `<i class="zone" style="left:${pct((zone[0] - min) / (max - min))};width:${pct((zone[1] - zone[0]) / (max - min))}"></i>` : ''}<input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}"></span>
      <button class="stp" data-k="${k}" data-d="${step}" aria-label="${label} : plus">+</button>
      <output data-o="${k}">${out}</output></div>`;

    sec('rod', 'Canne', 'Sa <b>puissance</b> (en grammes) est le poids qu\'elle lance bien.',
      `<div class="chips">${Object.values(RODS).map((x) => chip('rod', x.id, x.short, `${x.cw[0]}–${x.cw[1]} g`, x.level)).join('')}</div>`);
    sec('reel', 'Moulinet', 'Plus il est gros, plus il contient de fil et plus son frein serre fort.',
      `<div class="chips">${Object.values(REELS).map((x) => chip('reel', x.id, x.short, `frein ${x.maxDrag} kg`, x.level)).join('')}</div>`);
    sec('line', 'Fil (corps de ligne)', 'Plus épais : plus solide, mais plus visible et il lance moins loin.',
      `<div class="chips">${LINES.map((l) => chip('line', l.d, fmtMm(l.d), fmtKgS(lineKg(l.d)), l.level)).join('')}</div>`);
    sec('mode', 'Technique', 'Flotteur et appât naturel, leurre qu\'on ramène, ou mouche lancée avec une bombette.',
      `<div class="chips">${Object.values(MODES).map((m) => chip('mode', m.id, m.name, { flotteur: 'appât naturel', leurre: 'à mouliner', bombette: 'en surface', fond: 'scion, carpe' }[m.id], m.level)).join('')}</div>`);
    if (r.mode === 'flotteur') {
      sec('float', 'Flotteur', 'Son poids est sa <b>portance</b> : le plomb qu\'il peut porter.',
        `<div class="chips">${FLOATS.map((f) => chip('float', f.g, f.g + ' g', f.g <= 1 ? 'très sensible' : f.g <= 2 ? 'polyvalent' : f.g <= 4 ? 'stable, vif' : 'gros vif, loin', f.level)).join('')}</div>`);
      const lmax = Math.max(2, Math.round(r.float * 1.5)), lstep = r.float <= 1 ? 0.05 : 0.1;
      sec('lead', 'Plombée', `Vise 85 à 100 % de la portance (${fmtLead(r.float * 0.85)} à ${r.float} g) : seule l'antenne dépasse.`,
        slider('lead', 'Plombée', 0, lmax, lstep, r.lead, this._out('lead', a), [r.float * 0.85, r.float]));
      sec('depth', 'Profondeur', 'Distance entre le flotteur et l\'hameçon : à quelle hauteur d\'eau pêche ton appât.',
        slider('depth', 'Profondeur', 0.3, 8, 0.1, r.depth, this._out('depth', a)));
      sec('leader', 'Bas de ligne', 'Le bout de ligne, juste avant l\'hameçon.',
        `<div class="chips">${Object.values(LEADERS).map((x) => chip('leader', x.id, x.name, x.id === 'aucun' ? 'fil direct' : x.id === 'fluoro' ? fmtMm(Math.max(0.12, Math.round((r.line - 0.02) * 100) / 100)) : '9 kg, anti-dents', x.level)).join('')}</div>`);
      sec('hook', 'Hameçon', 'Plus le numéro est grand, plus l\'hameçon est petit.',
        `<div class="chips">${HOOKS.map((h) => chip('hook', h.n, 'n°' + h.n, ['petit', 'moyen', 'gros', 'très gros'][h.size - 1], h.level)).join('')}</div>`);
      const v = this.progress.d.vifs;
      sec('bait', 'Appât', this.has('bait', 'alevin') ? `Seau à vifs : <b>${v}</b> alevin${v > 1 ? 's' : ''}. Garde de petits gardons ou perches (moins de 200 g) pour le remplir.` : 'Ver de terre. Les asticots et l\'alevin vivant (pour le brochet) arrivent au niveau 2.',
        `<div class="chips">${MODE_BAITS.flotteur.map((b) => chip('bait', b, b === 'alevin' ? 'Alevin' : BAIT_NAME[b], b === 'alevin' && this.has('bait', 'alevin') ? `${v} vif${v > 1 ? 's' : ''}` : BAIT_SUB[b], ({ ver: 1, asticot: 2, mais: 3, alevin: 2 })[b])).join('')}</div>`);
    } else if (r.mode === 'fond') {
      sec('plomb', 'Plomb', 'Il emmène l\'appât au fond et le tient en place. Plus lourd : il lance plus loin, mais il faut une canne assez puissante.',
        `<div class="chips">${PLOMBS.map((p) => chip('plomb', p.g, p.g + ' g', p.g <= 10 ? 'près du bord' : p.g <= 20 ? 'polyvalent' : 'très loin', p.level)).join('')}</div>`);
      sec('leader', 'Bas de ligne', 'Entre le plomb et l\'hameçon : il reste couché sur le fond.',
        `<div class="chips">${Object.values(LEADERS).map((x) => chip('leader', x.id, x.name, x.id === 'aucun' ? 'fil direct' : x.id === 'fluoro' ? 'discret' : 'inutile ici', x.level)).join('')}</div>`);
      sec('hook', 'Hameçon', 'Petit pour les asticots, moyen pour le maïs, gros pour la bouillette.',
        `<div class="chips">${HOOKS.map((h) => chip('hook', h.n, 'n°' + h.n, ['petit', 'moyen', 'gros', 'très gros'][h.size - 1], h.level)).join('')}</div>`);
      sec('bait', 'Appât', 'Au fond, on pêche les poissons qui fouillent la vase : tanches, carpes, et la nuit… les lottes.',
        `<div class="chips">${MODE_BAITS.fond.map((b) => chip('bait', b, BAIT_NAME[b], BAIT_SUB[b], ({ ver: 1, asticot: 2, mais: 3, bouillette: 5 })[b])).join('')}</div>`);
    } else if (r.mode === 'leurre') {
      sec('spoon', 'Cuillère', 'Plus grosse : elle lance plus loin et attire les gros carnassiers.',
        `<div class="chips">${SPOONS.map((s) => chip('spoon', s.n, 'n°' + s.n, s.g + ' g', s.level)).join('')}</div>`);
      sec('leader', 'Bas de ligne', 'Contre les dents du brochet, seul l\'acier résiste.',
        `<div class="chips">${Object.values(LEADERS).map((x) => chip('leader', x.id, x.name, x.id === 'aucun' ? 'fil direct' : x.id === 'fluoro' ? 'discret' : '9 kg, anti-dents', x.level)).join('')}</div>`);
    } else {
      sec('bombette', 'Bombette', 'Une bulle qu\'on remplit d\'eau : elle donne le poids pour lancer la mouche.',
        `<div class="chips">${BOMBETTES.map((b) => chip('bombette', b.g, b.g + ' g', b.g <= 6 ? 'canne légère' : 'plus loin', b.level)).join('')}</div>`);
      sec('leader', 'Bas de ligne', 'Long et fin : la mouche doit se poser sans méfiance.',
        `<div class="chips">${Object.values(LEADERS).map((x) => chip('leader', x.id, x.name, x.id === 'aucun' ? 'fil direct' : x.id === 'fluoro' ? 'très discret' : 'inutile ici', x.level)).join('')}</div>`);
    }
    const dmax = a.reel.maxDrag;
    sec('drag', 'Frein du moulinet', `Il laisse filer le fil avant qu'il casse. Règle : <b>un tiers</b> de la solidité (${fmtKgS(a.strength)} → ${f1(a.strength / 3)} kg).`,
      slider('drag', 'Frein', 0.2, dmax, 0.1, r.drag, this._out('drag', a), [Math.min(dmax, a.strength * 0.25), Math.min(dmax, a.strength * 0.4)]));
    el.innerHTML = secs.join('');
  }

  _guideShows(id) {
    // pendant le guide : les pièces déjà vues et celle de l'étape en cours
    const order = { rod: 'rod', reel: 'reel', line: 'line', float: 'float', lead: 'lead', leader: 'term', hook: 'term', bait: 'bait', depth: 'depth', drag: 'drag' };
    const st = order[id];
    return !!st && this.g.i >= GI[st];
  }

  _out(k, a) {
    const r = this.rig;
    if (k === 'lead') return `${fmtLead(r.lead)} · ${Math.round(r.lead / r.float * 100)} %`;
    if (k === 'depth') return `${f1(r.depth)} m`;
    return `${fmtKgS(r.drag)} · ${Math.round(a.dragRatio * 100)} %`;
  }

  _live() {
    const a = this.analysis();
    const diag = this.root.querySelector('.wsdiag');
    if (!diag) return;
    const lc = this.fishing.lastCast;
    const sonde = lc && lc.ok && lc.depth > 0.5;
    diag.innerHTML = diagram(a, {
      gi: this.g ? this.g.i : null, threaded: this.g ? this.g.threaded : 5,
      hl: this.g ? this._hl() : null, bottom: sonde ? lc.depth : 5, sonde
    });
    this.root.querySelector('.wsstats').innerHTML = this._stats(a);
    this.root.querySelector('.wschecks').innerHTML = this._checks(a);
    for (const o of this.root.querySelectorAll('output[data-o]')) o.textContent = this._out(o.dataset.o, a);
    // bulle du guide (retour en direct)
    if (this.g) {
      const st = GUIDE[this.g.i];
      const bub = this.root.querySelector('.gbub');
      if (bub && st.ok) {
        const tmp = document.createElement('div');
        tmp.innerHTML = this._bubble(st);
        const nb = tmp.firstElementChild;
        bub.querySelector('.gfb').innerHTML = nb.querySelector('.gfb').innerHTML;
        bub.querySelector('.gbtn').innerHTML = nb.querySelector('.gbtn').innerHTML;
        const rg = bub.querySelector('.rings'), nrg = nb.querySelector('.rings');
        if (rg && nrg) rg.innerHTML = nrg.innerHTML;
      }
    }
  }

  _hl() {
    const id = GUIDE[this.g.i].id;
    return { rod: 'rod', reel: 'reel', line: 'line', thread: 'rings', float: 'float', lead: 'lead', term: 'hook', bait: 'bait', depth: 'depth', drag: 'drag' }[id] || null;
  }

  _stats(a) {
    const r = a.rig;
    const gauge = (label, val, max, band, red, mark, sub, status) => `<div class="gg">
      <div class="gl"><span>${label}</span><b class="${status}">${val}</b></div>
      <div class="gb"><i class="gz" style="left:${pct(band[0] / max)};width:${pct((band[1] - band[0]) / max)}"></i>${red < max ? `<i class="gr" style="left:${pct(red / max)}"></i>` : ''}<i class="gm ${status}" style="left:${pct(mark / max)}"></i></div>
      <div class="gs">${sub}</div></div>`;
    const bar = (label, v, txt) => `<div class="sb"><span>${label}</span><em>${txt}</em><i><b style="width:${pct(v)}"></b></i></div>`;
    const cw = a.rod.cw;
    const cst = a.overload ? 'bad' : a.castW < cw[0] || a.castW > cw[1] ? 'warn' : 'ok';
    let html = gauge('Poids à lancer', fmtG(a.castW), Math.max(cw[1] * 1.5, a.castW * 1.1), cw, cw[1] * 1.2, a.castW, `Puissance de la canne : ${cw[0]} à ${cw[1]} g`, cst);
    if (a.float && (!this.g || this.g.i >= GI.lead)) {
      const s = a.balance.state;
      html += gauge('Plombée / portance', `${fmtLead(r.lead)} / ${r.float} g`, r.float * 1.35, [r.float * 0.85, r.float], r.float * 1.04, Math.min(r.lead, r.float * 1.35),
        { parfait: 'Seule l\'antenne dépasse', moyen: 'Il dépasse trop de l\'eau', sous: 'Il se couche sur l\'eau', coule: 'Il coule !' }[s], s === 'parfait' ? 'ok' : s === 'coule' ? 'bad' : 'warn');
    }
    const dst = a.dragRatio > 0.6 ? 'bad' : a.dragRatio > 0.45 || a.dragRatio < 0.18 ? 'warn' : 'ok';
    if (!this.g || this.g.i >= GI.drag) html += gauge('Frein', `${fmtKgS(r.drag)} · ${Math.round(a.dragRatio * 100)} %`, a.strength, [a.strength * 0.25, a.strength * 0.4], a.strength * 0.6, Math.min(r.drag, a.strength), `Le fil casse à ${fmtKgS(a.strength)}${a.weakest === 'leader' ? ' (bas de ligne)' : ''}`, dst);
    const disc = a.scores.discret;
    const sens = a.fond ? bar('Scion', a.scores.sens, a.tipSens >= 1.5 ? 'très sensible' : a.tipSens >= 1 ? 'sensible' : 'raide') : '';
    html += `<div class="sbs">${bar('Distance', a.scores.dist, `≈ ${Math.round(a.castDist + 4)} m`)}${bar('Solidité', a.scores.solid, fmtKgS(a.strength))}${bar('Discrétion', disc, disc > 0.7 ? 'très discret' : disc > 0.45 ? 'discret' : disc > 0.25 ? 'assez visible' : 'très visible')}${bar('Fil en bobine', Math.min(1, a.capacity / 400), a.capacity + ' m')}${sens}</div>`;
    return html;
  }

  // pendant le guide : seulement ce qui est déjà monté
  _reached(key) {
    if (!this.g) return true;
    const step = { rod: 'rod', reel: 'reel', line: 'line', float: 'float', lead: 'lead', leader: 'term', hook: 'term', bait: 'bait', depth: 'depth', drag: 'drag' }[key];
    return !step || this.g.i > GI[step] || (this.g.i === GI[step] && this._stepOk());
  }

  _stepOk() {
    const st = GUIDE[this.g.i];
    return !st.ok || !!st.ok(this, this.analysis());
  }

  _checks(a) {
    const order = { bad: 0, warn: 1, ok: 2, info: 3 };
    const ic = { bad: '✕', warn: '!', ok: '✓', info: 'i' };
    const list = a.checks.filter((c) => this._reached(c.key)).sort((x, y) => order[x.lvl] - order[y.lvl]);
    if (!list.length) return '';
    const nb = list.filter((c) => c.lvl === 'bad').length, nw = list.filter((c) => c.lvl === 'warn').length;
    const head = nb ? `<b class="bad">${nb} problème${nb > 1 ? 's' : ''}</b>` : nw ? `<b class="warn">${nw} point${nw > 1 ? 's' : ''} à améliorer</b>` : '<b class="ok">Montage équilibré</b>';
    return `<h4>Conseils du moniteur · ${head}</h4><ul>${list.map((c) => `<li class="${c.lvl}"><span class="ci" aria-hidden="true">${ic[c.lvl]}</span><div><b>${esc(c.title)}</b> ${esc(c.text)}</div></li>`).join('')}</ul>`;
  }

  // ---------- actions ----------
  _apply(save = true) {
    this.rig = sanitize(this.rig, this.level, this.progress.d.gift);
    if (this.g) return;
    this.fishing.setRig(this.rig, save);
    this.rig = { ...this.fishing.rig };
  }

  set(k, v) {
    if (this.fishing.busy) return;
    if (NUM.has(k)) v = Number(v);
    const was = this.rig[k];
    this.rig[k] = v;
    if (k === 'float' && was !== v && !this.g) {
      // on garde le même équilibre en changeant de flotteur
      this.rig.lead = Math.round(this.rig.lead / was * v * 20) / 20;
    }
    if (k === 'bait' && v === 'alevin' && !this.g) {
      if (this.rig.float < 4 && this.has('float', 4)) { this.rig.float = 4; this.rig.lead = 3.6; }
      if (this.rig.hook !== 4 && this.has('hook', 4)) this.rig.hook = 4;
    }
    if (k === 'bait' && v === 'bouillette' && !this.g && this.rig.hook > 8) this.rig.hook = 8;
    if (k === 'mode' && v === 'fond' && was !== 'fond' && !this.g && !MODE_BAITS.fond.includes(this.rig.bait)) this.rig.bait = 'ver';
    if (this.g) { this.g.touched[k] = true; this.g.msg = ''; }
    this.note = '';
    this._apply();
    this._parts();
    this._live();
    this._focus(k, v);
    this.onEvent('rig', this.rig);
  }

  _focus(k, v) {
    const b = this.root.querySelector(`.chip[data-k="${k}"][data-v="${v}"]`);
    if (b && document.activeElement && document.activeElement !== document.body && !this.isTouch) b.focus({ preventScroll: true });
  }

  preset(id) {
    if (this.fishing.busy || this.g) return false;
    const r = presetRig(id, this.level, this.progress.d.gift);
    if (!r) return false;
    this.rig = r;
    this._apply();
    const p = PRESETS.find((x) => x.id === id);
    this.note = `<b>${esc(p.name)}</b> : ${esc(p.desc)}`;
    this.render();
    this.onEvent('preset', id);
    return true;
  }

  presetIndex(i) { const p = PRESETS[i]; return p ? this.preset(p.id) : false; }

  // ---------- guide ----------
  startGuide() {
    if (this.fishing.busy) return;
    this.saved = { ...this.fishing.rig };
    const cur = this.fishing.rig;
    this.rig = sanitize({ ...DEFAULT_RIG, rod: cur.rod, reel: cur.reel, line: cur.line, mode: 'flotteur', lead: 0, depth: 1, leader: 'aucun', hook: 12, bait: 'ver', drag: 99 }, this.level, this.progress.d.gift);
    this.g = { i: 0, threaded: 0, touched: {}, msg: '' };
    this.render();
    this._scrollTop();
  }

  quitGuide(restore = true) {
    if (!this.g) return;
    this.g = null;
    if (restore && this.saved) this.fishing.setRig(this.saved);
    this.render();
  }

  nextStep() {
    const g = this.g;
    if (!g) return;
    const st = GUIDE[g.i];
    if (st.ok && !st.ok(this, this.analysis())) return;
    if (g.i === GUIDE.length - 1) { this._finishGuide(); return; }
    g.i++;
    g.msg = '';
    this.render();
    const ns = GUIDE[g.i];
    if (ns.sec) {
      const s = this.root.querySelector(`.wsec[data-sec="${ns.sec}"]`);
      if (s) s.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else this._scrollTop();
  }

  _scrollTop() {
    const card = this.root.closest('.mcard');
    if (card) card.scrollTop = 0;
  }

  _finishGuide() {
    const rig = { ...this.rig };
    this.g = null;
    this.fishing.setRig(rig);
    this.rig = { ...this.fishing.rig };
    const res = this.progress.finishGuide();
    let note = res.challenge ? `Défi réussi : <b>${esc(res.challenge.name)}</b> (+${res.challenge.xp} XP). ` : '';
    if (res.levelUp) note += `<b>Niveau ${res.levelUp} !</b> `;
    if (res.unlocked.length) note += `Débloqué : ${res.unlocked.map((u) => `<b>${esc(u)}</b>`).join(', ')}. `;
    if (res.vifGift) note += 'Cadeau : <b>6 alevins</b> dans ton seau à vifs. ';
    this.note = note + 'Ta canne est montée, va pêcher !';
    this.render();
    this.onEvent('guide', res);
  }

  _thread(i) {
    const g = this.g;
    if (!g || g.i !== GI.thread || g.threaded >= 5) return;
    if (i === g.threaded) { g.threaded++; g.msg = ''; }
    else if (i < g.threaded) return;
    else g.msg = g.threaded === 0 ? 'Pas celui-là : commence par le plus gros anneau, près du moulinet.' : 'Tu as sauté un anneau ! Il faut les passer tous, du plus gros au plus petit.';
    this._live();
  }

  // ---------- évènements ----------
  _click(e) {
    const t = e.target;
    const ring = t.closest && t.closest('[data-ring]');
    if (ring) { this._thread(Number(ring.getAttribute('data-ring'))); return; }
    const b = t.closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.g === 'start') { this.startGuide(); return; }
    if (b.dataset.g === 'quit') { this.quitGuide(); return; }
    if (b.dataset.g === 'next') { this.nextStep(); return; }
    if (b.dataset.preset) { this.preset(b.dataset.preset); return; }
    if (b.classList.contains('chip')) { this.set(b.dataset.k, b.dataset.v); return; }
    if (b.classList.contains('stp')) {
      const k = b.dataset.k, inp = this.root.querySelector(`input[data-k="${k}"]`);
      if (!inp || this.fishing.busy) return;
      const step = Number(b.dataset.d);
      const v = Math.min(Number(inp.max), Math.max(Number(inp.min), Math.round((this.rig[k] + step) / Math.abs(step)) * Math.abs(step)));
      inp.value = String(v);
      this._slide(k, v, true);
    }
  }

  _input(e) {
    const inp = e.target;
    if (inp.type !== 'range' || !inp.dataset.k) return;
    this._slide(inp.dataset.k, Number(inp.value), false);
  }

  _change(e) {
    const inp = e.target;
    if (inp.type !== 'range' || !inp.dataset.k) return;
    this._apply(true);
    this.onEvent('rig', this.rig);
  }

  _slide(k, v, save) {
    if (this.fishing.busy) return;
    this.rig[k] = Math.round(v * 100) / 100;
    if (this.g) { this.g.touched[k] = true; this.g.msg = ''; }
    this.rig = sanitize(this.rig, this.level, this.progress.d.gift);
    if (!this.g) { this.fishing.setRig(this.rig, save); this.rig = { ...this.fishing.rig }; }
    this._live();
  }

  onClose() {
    this.note = '';
  }
}
