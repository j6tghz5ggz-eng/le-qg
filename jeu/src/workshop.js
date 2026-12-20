// Atelier de montage (le sac). Un porte-cannes de trois cannes ; chaque canne a des emplacements
// (canne, moulinet, fil, bout de ligne, bas de ligne, hameçon, appât) et des réglages (plombée,
// profondeur, frein). On touche un emplacement, le catalogue montre les pièces qui s'y montent,
// avec ce que chacune change au montage. Un schéma suit chaque pièce, des jauges aident à gérer
// les poids, le moniteur donne ses conseils, et un guide apprend à monter sa canne pas à pas.
// Sur ordinateur : trois colonnes. Sur téléphone : le catalogue s'ouvre en panneau par-dessus.
import { input, G } from './input.js';
import {
  RODS, REELS, LINES, FLOATS, HOOKS, LEADERS, SPOONS, BOMBETTES, PLOMBS, MODE_BAITS, BAIT_NAME, BAIT_LEVEL, PRESETS, DEFAULT_RIG,
  PARTS, NEEDS, naturalBait, partName, listFr, analyze, presetRig, sanitize, unlocked, lineKg, f1, fmtMm, fmtG, fmtKgS
} from './fishing/tackle.js';
import { boxFor, BOXES } from './gear.js';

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
    id: 'float', sec: 'term', title: 'Le flotteur',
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
  const off = o.off || [];
  const on = (k) => !off.includes(k);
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

  // porte-canne vide : la silhouette d'une canne en pointillés
  if (!on('rod')) {
    const t = P(1);
    out.push(`<line x1="${BUTT[0]}" y1="${BUTT[1]}" x2="${t[0].toFixed(1)}" y2="${t[1].toFixed(1)}" stroke="#cfd8d2" stroke-opacity=".55" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>`);
    out.push(`<rect x="0" y="${WL}" width="${VW}" height="${VH - WL}" fill="rgba(28,86,98,.38)"/><line x1="0" y1="${WL}" x2="${VW}" y2="${WL}" stroke="#a9d8dd" stroke-opacity=".6" stroke-width="1.2"/>`);
    out.push(`<text class="lbl" x="${VW / 2 + 40}" y="${WL - 40}" text-anchor="middle">Emplacement vide</text><text class="lbl sm" x="${VW / 2 + 40}" y="${WL - 22}" text-anchor="middle">Commence par choisir une canne</text>`);
    return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Schéma du montage : porte-canne vide">${out.join('')}</svg>`;
  }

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
  if (vis('reel') && on('reel')) {
    const [cx, cy] = rcen;
    const R = 10 * rs;
    const st = P(0.12, 2);
    let g = `<line x1="${st[0].toFixed(1)}" y1="${st[1].toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#3b3d3f" stroke-width="3"/>`;
    g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R.toFixed(1)}" fill="#2f3234" stroke="#9a9c98" stroke-width="1.2"/>`;
    if (vis('line') && on('line')) g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 0.68).toFixed(1)}" fill="none" stroke="#e8e5d8" stroke-width="${(R * 0.38).toFixed(1)}" opacity=".85"/>`;
    g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 0.28).toFixed(1)}" fill="#c9cbc6" class="knob${o.hl === 'drag' ? ' hl' : ''}"/>`;
    g += `<line x1="${(cx + R).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + R + 6).toFixed(1)}" y2="${(cy + 8).toFixed(1)}" stroke="#9a9c98" stroke-width="2"/><circle cx="${(cx + R + 6).toFixed(1)}" cy="${(cy + 8).toFixed(1)}" r="2.6" fill="#6a4a2a"/>`;
    out.push(`<g class="part${hl('reel')}${hl('drag')}">${g}</g>`);
    out.push(`<text class="lbl sm" x="${(cx - 4).toFixed(1)}" y="${(cy + R + 15).toFixed(1)}" text-anchor="middle">${esc(a.reel.short)}</text>`);
  }

  // fil dans les anneaux
  const threadedAll = (o.gi === null || o.gi > GI.thread) && on('line');
  const linePts = [];
  if (vis('thread') && on('line')) {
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

  const term = threadedAll && on('term');
  if (a.mode === 'flotteur' && term && vis('float')) {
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
      if (showLeader && on('hook')) {
        const hy = r.depth > bottomHere + 0.05 ? yAt(bAt(hx)) - 4 : yH;
        const s = [4, 5.5, 7, 9][a.hookSize - 1];
        let hk = `<path d="M${hx.toFixed(1)} ${(hy - 1).toFixed(1)} L${hx.toFixed(1)} ${(hy + s * 0.9).toFixed(1)} Q${hx.toFixed(1)} ${(hy + s * 1.6).toFixed(1)} ${(hx + s * 0.6).toFixed(1)} ${(hy + s * 1.6).toFixed(1)} Q${(hx + s * 1.15).toFixed(1)} ${(hy + s * 1.5).toFixed(1)} ${(hx + s * 1.05).toFixed(1)} ${(hy + s * 0.85).toFixed(1)}" fill="none" stroke="#d2d2cc" stroke-width="1.4" stroke-linecap="round"/>`;
        const baitOn = vis('bait') && on('bait');
        if (baitOn) {
          if (r.bait === 'alevin') {
            const fx0 = hx + 2, fy0 = hy + s * 0.9;
            hk = `<g><ellipse cx="${(fx0 + 13).toFixed(1)}" cy="${fy0.toFixed(1)}" rx="12" ry="4.2" fill="#c3ccc9"/><path d="M${(fx0 + 24).toFixed(1)} ${fy0.toFixed(1)} l7 -5 v10z" fill="#9fa9a6"/><circle cx="${(fx0 + 4).toFixed(1)}" cy="${(fy0 - 1).toFixed(1)}" r="1.1" fill="#1a1a1a"/><path d="M${(fx0 + 8).toFixed(1)} ${(fy0 - 3.5).toFixed(1)} h12" stroke="#7d8a86" stroke-width="1"/></g>` + hk;
          } else {
            hk += baitSvg(r.bait, hx, hy, s);
          }
        }
        under.push(`<g class="part${hl('hook')}${hl('bait')}">${hk}</g>`);
        const lx = hx + (r.bait === 'alevin' && baitOn ? 40 : 14);
        labels.push(`<text class="lbl sm" x="${lx.toFixed(1)}" y="${(hy + 6).toFixed(1)}">Hameçon n°${r.hook}${baitOn ? ' · ' + BAIT_NAME[r.bait].toLowerCase() : ''}</text>`);
      }
      if (showLeader) {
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
  } else if (a.mode === 'leurre' && term) {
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
  } else if (a.mode === 'bombette' && term) {
    const bs = 6 * Math.cbrt(r.bombette / 10);
    const bx = FX - 20, fx = FX + 150;
    over.push(`<path d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${((tip[0] + bx) / 2).toFixed(1)} ${(WL - 8).toFixed(1)} ${(bx - bs).toFixed(1)} ${WL - 1}" ${lineAttr}/>`);
    over.push(`<path d="M${(bx + bs).toFixed(1)} ${WL - 0.5} q40 -3 75 0 t${(fx - bx - bs - 75).toFixed(1)} 0" fill="none" ${leaderStroke}/>`);
    over.push(`<g class="part${hl('bombette')}"><circle cx="${bx}" cy="${WL}" r="${bs.toFixed(1)}" fill="rgba(225,240,236,.28)" stroke="#e8f2ee" stroke-width="1"/><path d="M${(bx - bs).toFixed(1)} ${WL} a${bs.toFixed(1)} ${bs.toFixed(1)} 0 0 0 ${(2 * bs).toFixed(1)} 0z" fill="rgba(90,160,180,.6)"/></g>`);
    over.push(`<g transform="translate(${fx} ${WL - 2})"><ellipse cx="0" cy="0" rx="4.5" ry="1.8" fill="#5a3d22"/><path d="M-1 -1 l-2 -8 M1 -1 l2 -8" stroke="#f3f0e6" stroke-width="1.6"/><path d="M-4 0 h8" stroke="#a07a4a" stroke-width="1"/></g>`);
    labels.push(`<text class="lbl" x="${bx - 10}" y="${WL - 22}" text-anchor="middle">Bombette ${r.bombette} g</text>`);
    labels.push(`<text class="lbl sm" x="${(bx + fx) / 2}" y="${WL + 18}" text-anchor="middle">bas de ligne ~1,5 m</text>`);
    labels.push(`<text class="lbl" x="${fx}" y="${WL - 16}" text-anchor="middle">Mouche</text>`);
  } else if (a.mode === 'fond' && term) {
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
    if (on('hook')) {
      under.push(`<g class="part${hl('hook')}${hl('bait')}">${on('bait') ? baitSvg(r.bait, hx, hy, s) : ''}${hk}</g>`);
      labels.push(`<text class="lbl sm" x="${hx + 14}" y="${(hy + 26).toFixed(1)}" text-anchor="end">Hameçon n°${r.hook}${on('bait') ? ' · ' + BAIT_NAME[r.bait].toLowerCase() : ''}</text>`);
    }
    labels.push(`<text class="lbl" x="${px}" y="${(py - 18).toFixed(1)}" text-anchor="middle">Plomb ${r.plomb} g</text>`);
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

// ---------- emplacements, pièces et icônes ----------
const TUNE = ['lead', 'depth', 'drag'];
const TERM_KEY = { flotteur: 'float', fond: 'plomb', leurre: 'spoon', bombette: 'bombette' };
// conseil du moniteur → emplacement qu'il concerne ; certains conseils dépendent aussi d'une autre pièce
const CHECK_SLOT = { rod: 'rod', reel: 'reel', line: 'line', float: 'term', plomb: 'term', spoon: 'term', bombette: 'term', lead: 'lead', leader: 'leader', hook: 'hook', bait: 'bait', depth: 'depth', drag: 'drag' };
const CHECK_ALSO = { rod: 'term', reel: 'line', drag: 'line', leader: 'term', hook: 'bait', line: 'bait' };
const TITLE = { rod: 'Canne', reel: 'Moulinet', line: 'Fil', term: 'Bout de ligne', leader: 'Bas de ligne', hook: 'Hameçon', bait: 'Appât', lead: 'Plombée', depth: 'Profondeur', drag: 'Frein' };
const TERM_TITLE = { flotteur: 'Flotteur', fond: 'Plomb de fond', leurre: 'Cuillère', bombette: 'Bombette + mouche' };
const TERM_ICON = { flotteur: 'float', fond: 'plomb', leurre: 'spoon', bombette: 'bombette' };
const GSTEP = { rod: 'rod', reel: 'reel', line: 'line', term: 'float', lead: 'lead', leader: 'term', hook: 'term', bait: 'bait', depth: 'depth', drag: 'drag' };
const HELP = {
  rod: 'Sa <b>puissance</b> (en grammes) est le poids qu\'elle lance bien. Tout le reste du montage se règle sur elle.',
  reel: 'Plus il est gros, plus il contient de fil et plus son <b>frein</b> serre fort.',
  line: 'Le corps de ligne. Plus épais : plus solide, mais plus visible, et il lance moins loin.',
  term: 'Ce que tu mets au bout du fil donne ta technique : flotteur et appât naturel, plomb posé au fond, cuillère à mouliner, ou bombette et mouche.',
  leader: 'Le bout de ligne juste avant l\'hameçon ou le leurre. Facultatif, mais plus discret ; l\'acier résiste aux dents du brochet.',
  hook: 'Plus le numéro est grand, plus l\'hameçon est petit. Il doit aller avec l\'appât et la bouche du poisson.',
  bait: 'Ce que le poisson va manger. Chaque appât attire d\'autres poissons.',
  lead: (a) => `Les plombs pincés sous le flotteur. Vise 85 à 100 % de sa portance (${fmtLead(a.rig.float * 0.85)} à ${a.rig.float} g) : seule l'antenne dépasse.`,
  depth: 'Distance entre le flotteur et l\'hameçon : à quelle hauteur d\'eau pêche ton appât.',
  drag: (a) => `Il laisse filer le fil avant qu'il casse. Règle : <b>un tiers</b> de la solidité (${fmtKgS(a.strength)} → ${f1(a.strength / 3)} kg).`,
  presets: 'Des montages complets, prêts à pêcher. Ils remplacent celui de la canne en main.'
};
const LINE_USE = { 0.14: 'Très discret : gardons, chevesnes', 0.18: 'Polyvalent : perches, truites', 0.22: 'Solide : belles perches, petits brochets', 0.28: 'Brochets et carpes', 0.35: 'Carpes et poissons géants' };
const FLOAT_USE = { 1: 'Très sensible, pour les poissons méfiants', 2: 'Polyvalent, le plus courant', 4: 'Stable, il porte un vif', 8: 'Gros vif, il pêche loin' };
const SPOON_USE = { 1: 'Perches et truites', 2: 'Polyvalente', 3: 'Brochets et grosses truites' };
const PLOMB_USE = { 10: 'Près du bord', 20: 'Polyvalent', 40: 'Très loin, il faut une canne puissante' };
const HOOK_USE = { 16: 'Asticots, petits gardons', 12: 'Ver : perches et gardons', 8: 'Maïs, belles perches, tanches', 4: 'Vifs et bouillettes' };
const PRE_ICON = { gardon: 'float', perche: 'float', cuillere: 'spoon', vif: 'alevin', mouche: 'bombette', carpe: 'plomb', chevesne: 'asticot' };
const MARK = { ok: '✓', warn: '!', bad: '✕', empty: '+', lock: '', opt: '' };
const RANK = { bad: 0, warn: 1, ok: 2, info: 2 };
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);

const ico = (body) => `<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${body}</svg>`;
const ICON = {
  rod: (c) => `<path d="M5 27L27 5" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M5 27l5.5-5.5" stroke="#a8825a" stroke-width="5" stroke-linecap="round"/><circle cx="15.5" cy="16.5" r="1.7" fill="none" stroke="#d8d6cf" stroke-width="1.2"/><circle cx="21" cy="11" r="1.3" fill="none" stroke="#d8d6cf" stroke-width="1.2"/>`,
  reel: '<circle cx="14" cy="18" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="18" r="3.2" fill="currentColor"/><path d="M14 10V5h8M22 18h5v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="25" r="2" fill="#a8825a"/>',
  line: '<rect x="8" y="5" width="16" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10.5h12M10 14.5h12M10 18.5h12M10 22.5h12" stroke="#ecebe2" stroke-width="1.4" opacity=".75"/>',
  float: '<path d="M16 2v8" stroke="#ff7a1a" stroke-width="2.6" stroke-linecap="round"/><path d="M16 9c3.5 0 5.2 5 5.2 8.2 0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8C10.8 14 12.5 9 16 9z" fill="#e0471f"/><path d="M10.8 17.2h10.4c0 3-2.2 8.8-5.2 8.8s-5.2-5.8-5.2-8.8z" fill="#f0ece0"/><path d="M16 26v4" stroke="currentColor" stroke-width="1.6"/>',
  plomb: '<circle cx="16" cy="5.5" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 8c4.5 0 7 12 6.5 15.5S9.5 27 9.5 23.5 11.5 8 16 8z" fill="#8d9296" stroke="#c9cdd0" stroke-width="1"/>',
  spoon: '<g transform="rotate(-28 14 13)"><ellipse cx="14" cy="13" rx="6" ry="9.5" fill="#dcd9cf" stroke="#9a978f"/><rect x="10.5" y="11.5" width="7" height="3" rx="1.5" fill="#9b1d14"/></g><path d="M19 22l3 3.5m0 0c2.2 0 3.2 1.2 3.2 3.2m-3.2-3.2c0 2.2-1.2 3.2-3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  bombette: '<path d="M2 16h7.5M22.5 16H30" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="6.5" fill="rgba(225,240,236,.22)" stroke="#e8f2ee" stroke-width="1.5"/><path d="M9.5 16a6.5 6.5 0 0 0 13 0z" fill="rgba(90,160,180,.85)"/>',
  leader: '<path d="M16 2v9" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="11" width="5" height="6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 17v13" stroke="#a8e6ff" stroke-width="1.8" stroke-dasharray="3 2"/>',
  hook: '<circle cx="19" cy="5" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19 7.3v13.7a6 6 0 0 1-12 0v-2.5l3.6 2.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
  ver: '<path d="M5 22c3-6 6 2 9-4s6 2 9-4 4-4 4-4" fill="none" stroke="#d98a96" stroke-width="3.6" stroke-linecap="round"/>',
  asticot: '<ellipse cx="11" cy="11" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-20 11 11)"/><ellipse cx="20" cy="17.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(25 20 17.5)"/><ellipse cx="12.5" cy="23.5" rx="6" ry="2.7" fill="#efe6cf" transform="rotate(-8 12.5 23.5)"/>',
  mais: '<circle cx="12" cy="12.5" r="5.4" fill="#f2c230" stroke="#b98a12"/><circle cx="19.5" cy="20" r="5.4" fill="#f2c230" stroke="#b98a12"/>',
  bouillette: '<circle cx="16" cy="17" r="9" fill="#c9855a" stroke="#8a4f2e" stroke-width="1.2"/><circle cx="12.5" cy="13.5" r="2.3" fill="#e4b28a"/>',
  alevin: '<ellipse cx="14" cy="16" rx="10" ry="4.8" fill="#c3ccc9"/><path d="M23 16l7-5.5v11z" fill="#9fa9a6"/><circle cx="8" cy="15" r="1.4" fill="#1a1a1a"/>',
  lead: '<path d="M16 2v28" stroke="currentColor" stroke-width="1.4"/><circle cx="16" cy="10.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="17.5" r="3.1" fill="#8d9296"/><circle cx="16" cy="24" r="2.5" fill="#8d9296"/>',
  depth: '<path d="M3 8.5c3-2 5 2 8 0s5 2 8 0 5 2 8 0" fill="none" stroke="#a9d8dd" stroke-width="1.7"/><path d="M16 12v15m-4.5-4.5L16 27l4.5-4.5" fill="none" stroke="#ffc65c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  drag: '<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="currentColor"/><path d="M16 3v3.5M16 25.5V29M3 16h3.5M25.5 16H29" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  presets: '<rect x="5" y="5" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 11.5h12M10 16h12M10 20.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
};

// mise en page « téléphone » : le catalogue devient un panneau qui s'ouvre par-dessus
const COMPACT = '(max-width: 979px), (max-height: 559px)';
const compact = () => typeof matchMedia === 'function' && matchMedia(COMPACT).matches;
const sideSheet = () => typeof matchMedia === 'function' && matchMedia('(max-height: 559px) and (orientation: landscape)').matches;

// ---------- l'atelier ----------
export class Workshop {
  // place : { home() : le joueur est au chalet, go() : l'y emmener }
  constructor({ root, title, fishing, progress, isTouch, onEvent, place }) {
    Object.assign(this, { root, title, fishing, progress, isTouch, onEvent: onEvent || (() => {}) });
    this.place = place || { home: () => true, go: () => {} };
    this.rig = { ...progress.d.rig };
    this.g = null;          // guide en cours
    this.note = '';
    this.sel = null;        // emplacement montré dans le catalogue (ou 'presets')
    this.sheet = false;     // catalogue ouvert (téléphone)
    root.addEventListener('click', (e) => this._click(e));
    root.addEventListener('input', (e) => this._input(e));
    root.addEventListener('change', (e) => this._change(e));
    if (typeof matchMedia === 'function') {
      const mq = matchMedia(COMPACT);
      if (mq.addEventListener) mq.addEventListener('change', () => this._sheetUI());
    }
  }

  get level() { return this.progress.level; }

  // ---------- au chalet ou au bord de l'eau ----------
  // Au chalet, tout le matériel est là. Ailleurs : canne, moulinet et fil restent ceux de la canne,
  // et on ne monte que ce qui est dans le gilet (le guide, lui, apprend avec tout le matériel).
  get field() { return !this.g && !this.place.home(); }
  _away(k, v) {
    if (!this.field) return null;
    const cur = this.rig;
    if (k === 'rod' || k === 'reel' || k === 'line') {
      if (!this.off.includes(k) && String(cur[k]) === String(v)) return null;
      return 'À l\'établi';
    }
    const box = boxFor(k, v);
    if (!box || this.progress.packed(box)) return null;
    if (k === 'term' && !this.off.includes('term') && this._isItemOn({ k, v: String(v) })) return null;
    if (k !== 'term' && !this.off.includes(k) && String(cur[k]) === String(v)) return null;
    return 'Au chalet';
  }
  // un montage tout prêt au bord de l'eau : il garde la canne, le moulinet et le fil
  _fieldPreset(id) {
    const r = presetRig(id, this.level, this.progress.d.gift);
    if (!r) return { rig: null, why: null };
    if (!this.field) return { rig: r, why: null };
    if (['rod', 'reel', 'line'].some((p) => this.off.includes(p))) return { rig: null, why: 'Canne à finir à l\'établi' };
    const m = { ...r, rod: this.rig.rod, reel: this.rig.reel, line: this.rig.line };
    const need = [boxFor('mode', m.mode), naturalBait(m.mode) ? boxFor('hook', m.hook) : null, naturalBait(m.mode) ? boxFor('bait', m.bait) : null, boxFor('leader', m.leader)];
    const miss = need.find((b) => b && !this.progress.packed(b));
    if (miss) return { rig: null, why: `${BOXES[miss].short} au chalet` };
    m.drag = Math.min(REELS[m.reel].maxDrag, Math.round(analyze(m).strength * 0.32 * 10) / 10);
    return { rig: m, why: null };
  }
  has(kind, v) { return unlocked(kind, v, this.level, this.progress.d.gift); }
  lockTxt(kind, v, lvl) {
    if (kind === 'spoon' && v === 1 && !this.progress.d.gift && this.level < 2) return 'Tuto ou niv. 2';
    return `Niv. ${lvl}`;
  }

  analysis(rig = this.rig) {
    return analyze(rig, { vifs: this.progress.d.vifs });
  }

  // ---------- emplacements ----------
  get off() { return this.g ? [] : this.progress.setup.off; }
  _isOn(p, off = this.off) { return !PARTS.includes(p) || !off.includes(p); }
  // la pièce la plus à la base qui manque avant de pouvoir monter celle-ci
  _blocked(p, off = this.off) {
    let b = null;
    for (let q = NEEDS[p]; q; q = NEEDS[q]) if (off.includes(q)) b = q;
    return b;
  }
  _usable(p, off = this.off) { return this._isOn(p, off) && !this._blocked(p, off); }
  _dependsOn(q, p) { for (let x = NEEDS[q]; x; x = NEEDS[x]) if (x === p) return true; return false; }
  _slotList(mode = this.rig.mode) {
    return {
      parts: ['rod', 'reel', 'line', 'term', 'leader', ...(naturalBait(mode) ? ['hook', 'bait'] : [])],
      tune: [...(mode === 'flotteur' ? ['lead', 'depth'] : []), 'drag']
    };
  }
  _selectable(s) {
    if (s === 'presets') return true;
    const l = this._slotList();
    return l.parts.includes(s) || l.tune.includes(s);
  }
  _firstMissing() {
    const off = this.off, parts = this._slotList().parts;
    return PARTS.find((p) => off.includes(p) && parts.includes(p)) || null;
  }
  // les conseils qui comptent : ceux des pièces montées (et, dans le guide, des étapes déjà faites)
  _checksOf(a, off = this.off) {
    return a.checks.filter((c) => {
      const s = CHECK_SLOT[c.key] || 'rod';
      if (!this._usable(s, off)) return false;
      const also = CHECK_ALSO[c.key];
      if (also && !this._usable(also, off)) return false;
      return this._reached(c.key);
    });
  }
  _issues(a, off) {
    const m = new Map();
    for (const c of this._checksOf(a, off)) if (c.lvl === 'bad' || c.lvl === 'warn') m.set(c.lvl + '|' + c.title, c);
    return m;
  }

  // ---------- rendu ----------
  render() {
    if (!this.g) this.rig = { ...this.fishing.rig };
    const busy = this.fishing.busy;
    this.title.textContent = 'Atelier de montage';
    if (!this.g && (!this.sel || !this._selectable(this.sel))) this.sel = this._firstMissing() || 'rod';
    const sel = this.sel === 'presets';
    this.root.innerHTML = `
      <div class="ws${this.g ? ' guiding' : ''}">
        <div class="wstop">${this.g ? '' : `
          <div class="wsrack" role="group" aria-label="Porte-cannes">${this._rack()}</div>
          <div class="wsacts">
            <button class="wspbtn${sel ? ' sel' : ''}" data-sel="presets">${ico(ICON.presets)}<span class="lg">Montages tout prêts</span><span class="sh">Tout prêts</span></button>
            <button class="primary wsguide" data-g="start" ${busy ? 'disabled' : ''}>${this.progress.d.guideDone ? '' : '<span class="new">Nouveau</span> '}<span class="lg">Guide de montage</span><span class="sh">Guide</span></button>
          </div>`}</div>
        ${busy ? `<p class="warn wsbusy">Ta ligne est à l'eau : ramène-la (${input.device === 'touch' ? '<b>Ramener</b>' : G('reel')}) pour changer ton montage.</p>` : ''}
        ${this.field && !busy ? `<p class="wsfield"><span><b>Au bord de l'eau</b> : tu montes ce qu'il y a dans ton gilet. Canne, moulinet et fil se changent à l'établi du chalet.</span><button data-go="home">Aller au chalet</button></p>` : ''}
        <div class="wsgrid">
          <div class="wsslots" role="group" aria-label="Emplacements de la canne"></div>
          <div class="wsmid">
            <div class="wsview"><div class="wsdiag"></div><div class="wsstate" aria-live="polite"></div></div>
            <div class="wsstats"></div>
            <div class="wschecks"></div>
          </div>
          <div class="wscat" role="region" aria-label="Catalogue des pièces"></div>
        </div>
        <div class="wsback" data-sheet="close"></div>
      </div>`;
    this._slots();
    this._cat();
    this._live();
    this._sheetUI();
  }

  _refresh(keep = true) {
    const rk = this.root.querySelector('.wsrack');
    if (rk) rk.innerHTML = this._rack();
    this._slots();
    this._cat(keep);
    this._live();
  }

  // porte-cannes : blanc = vide, rouge = il manque des pièces, vert = prête à pêcher
  _rack() {
    const d = this.progress.d, busy = this.fishing.busy;
    return d.setups.map((s, i) => {
      const miss = this.progress.missing(i);
      const st = s.off.includes('rod') ? 'empty' : miss.length ? 'bad' : 'ok';
      const sub = st === 'empty' ? 'Vide' : st === 'bad' ? `Il manque ${miss.length} pièce${miss.length > 1 ? 's' : ''}` : `${RODS[s.rig.rod].short} · ${this._short(s.rig)}`;
      const act = i === d.active;
      const lbl = { empty: 'vide', bad: 'pas prête', ok: 'prête' }[st];
      return `<button class="rk st-${st}${act ? ' on' : ''}" data-setup="${i}" ${act ? 'aria-current="true"' : ''} ${busy && !act ? 'disabled' : ''} aria-label="Canne ${i + 1}, ${lbl}${act ? ', en main' : ''}"><i class="dot"></i><span><b>Canne ${i + 1}</b><em>${esc(sub)}</em></span>${act ? '<small>En main</small>' : ''}</button>`;
    }).join('');
  }

  _short(r) {
    if (r.mode === 'leurre') return `cuillère n°${r.spoon}`;
    if (r.mode === 'bombette') return 'mouche';
    return `${r.mode === 'fond' ? 'fond' : 'flotteur'} · ${BAIT_NAME[r.bait].toLowerCase()}`;
  }

  _icon(p, r = this.rig) {
    if (p === 'rod') return ico(ICON.rod(ROD_COL[r.rod]));
    if (p === 'term') return ico(ICON[TERM_ICON[r.mode]]);
    if (p === 'bait') return ico(ICON[r.bait]);
    return ico(ICON[p]);
  }

  _val(p, a) {
    const r = a.rig;
    switch (p) {
      case 'rod': return [a.rod.short, `puissance ${a.rod.cw[0]}–${a.rod.cw[1]} g`];
      case 'reel': return [a.reel.name.replace(/^Moulinet /, ''), `frein ${a.reel.maxDrag} kg max`];
      case 'line': return [fmtMm(r.line), `${fmtKgS(a.mainKg)} · ${a.capacity} m`];
      case 'term':
        if (r.mode === 'flotteur') return [`${r.float} g`, 'portance'];
        if (r.mode === 'fond') return [`${r.plomb} g`, 'plomb coulissant'];
        if (r.mode === 'leurre') return [`n°${r.spoon}`, fmtG(SPOONS[r.spoon - 1].g)];
        return [`${r.bombette} g`, 'avec une mouche'];
      case 'leader': return r.leader === 'aucun' ? ['Aucun', 'facultatif'] : r.leader === 'acier' ? ['Acier', '9 kg, anti-dents'] : ['Fluoro', fmtMm(a.leaderD)];
      case 'hook': return [`n°${r.hook}`, ['petit', 'moyen', 'gros', 'très gros'][(a.hookSize || 2) - 1]];
      case 'bait': return [BAIT_NAME[r.bait], r.bait === 'alevin' ? `${this.progress.d.vifs} dans le seau` : BAIT_SUB[r.bait]];
      case 'lead': return [fmtLead(r.lead), `${Math.round(r.lead / r.float * 100)} % de la portance`];
      case 'depth': return [`${f1(r.depth)} m`, 'sous le flotteur'];
      default: return [fmtKgS(r.drag), `${Math.round(a.dragRatio * 100)} % de la solidité`];
    }
  }

  _slots() {
    const el = this.root.querySelector('.wsslots');
    if (!el) return;
    const a = this.analysis(), checks = this._checksOf(a);
    const { parts, tune } = this._slotList();
    el.innerHTML = `<h5>Pièces</h5>${parts.map((p) => this._slotBtn(p, a, checks)).join('')}<h5>Réglages</h5>${tune.map((p) => this._slotBtn(p, a, checks)).join('')}`;
  }

  _slotBtn(p, a, checks) {
    const r = a.rig;
    const on = this._isOn(p);
    const title = p === 'term' && on ? TERM_TITLE[r.mode] : TITLE[p];
    let st = null, name = '', sub = '', dis = false, focus = false;
    if (this.g) {
      const cur = GUIDE[this.g.i];
      focus = cur.sec === p || (cur.also || []).includes(p);
      if (this.g.i < GI[GSTEP[p]]) { st = 'lock'; name = 'À venir'; sub = 'plus tard dans le guide'; dis = true; } else dis = !focus;
    }
    if (!st) {
      const b = this._blocked(p);
      if (b) { st = 'lock'; name = 'Pas encore'; sub = `monte d'abord ${partName(b, r.mode)}`; } else if (!on) { st = 'empty'; name = 'Vide'; sub = this.isTouch ? 'touche pour choisir' : 'choisis une pièce'; } else {
        [name, sub] = this._val(p, a);
        const mine = checks.filter((c) => CHECK_SLOT[c.key] === p).sort((x, y) => RANK[x.lvl] - RANK[y.lvl]);
        st = mine.length ? (mine[0].lvl === 'info' ? 'ok' : mine[0].lvl) : 'ok';
        if (p === 'leader' && r.leader === 'aucun' && st === 'ok') st = 'opt';
      }
    }
    const sel = this.g ? focus : this.sel === p;
    return `<button class="slot st-${st}${sel ? ' sel' : ''}${focus ? ' focus' : ''}" data-slot="${p}" ${dis ? 'disabled' : ''} aria-label="${esc(title)} : ${esc(name)}, ${esc(sub)}"><span class="sic">${this._icon(p)}</span><span class="stx"><small>${esc(title)}</small><b>${esc(name)}</b><em>${esc(sub)}</em></span><span class="sst" aria-hidden="true">${MARK[st]}</span></button>`;
  }

  // ---------- catalogue ----------
  _cat(keep = false) {
    const el = this.root.querySelector('.wscat');
    if (!el) return;
    const top = el.scrollTop;
    el.innerHTML = this.g ? this._catGuide() : this.sel === 'presets' ? this._catPresets() : this._catSlot(this.sel);
    el.scrollTop = keep ? top : 0;
  }

  _catHead(icon, small, title) {
    return `<div class="cathead"><span class="sic">${icon}</span><div class="cht"><small>${small}</small><h4>${esc(title)}</h4></div><button class="catx" data-sheet="close" aria-label="Fermer le catalogue">✕</button></div>`;
  }

  _catSlot(p) {
    const a = this.analysis(), r = a.rig, busy = this.fishing.busy;
    const on = this._isOn(p), b = this._blocked(p), tune = TUNE.includes(p);
    const title = p === 'term' && on ? TERM_TITLE[r.mode] : TITLE[p];
    let h = this._catHead(this._icon(p), `Canne ${this.progress.d.active + 1} · ${tune ? 'réglage' : on ? 'emplacement' : 'emplacement vide'}`, title);
    const help = HELP[p];
    h += `<p class="help">${typeof help === 'function' ? help(a) : help}</p>`;
    if (this.field && ['rod', 'reel', 'line'].includes(p)) h += `<p class="catfield">${on ? 'Pour en changer' : 'Pour la monter'}, passe à l'établi du chalet.</p>`;
    if (b) h += `<div class="catblk"><span>Monte d'abord ${partName(b, r.mode)}.</span><button data-slot="${b}">${TITLE[b]}</button></div>`;
    if (tune) return h + (b ? '' : this._tune(p, a));
    if (on && !b && p !== 'leader' && !busy && !(this.field && ['rod', 'reel', 'line'].includes(p))) {
      const parts = this._slotList().parts;
      const after = PARTS.filter((q) => this._dependsOn(q, p) && this._isOn(q) && parts.includes(q));
      const n = after.length, s = n > 1 ? 's' : '';
      h += `<button class="catrm" data-rm="${p}">${p === 'rod' ? 'Démonter toute la canne' : `Retirer ${partName(p, r.mode)}${n ? ` <small>et ${n} pièce${s} montée${s} dessus</small>` : ''}`}</button>`;
    }
    const base = this._issues(a, this.off);
    for (const grp of this._items(p)) {
      h += `<div class="cgroup">${grp.title ? `<h5>${grp.title}</h5>` : ''}<div class="items">${grp.items.map((it) => this._itemBtn(it, p, a, base, !!b || busy)).join('')}</div></div>`;
    }
    return h;
  }

  _items(p) {
    const r = this.rig;
    const it = (k, v, name, stats, desc, has, lock, icon) => ({ k, v: String(v), name, stats, desc, has, lock, icon });
    const reel = REELS[r.reel];
    switch (p) {
      case 'rod': return [{ items: Object.values(RODS).map((x) => it('rod', x.id, x.name, `Puissance ${x.cw[0]}–${x.cw[1]} g · frein max ${x.maxDrag} kg`, x.desc.replace(/\s*Puissance .*$/, ''), this.has('rod', x.id), this.lockTxt('rod', x.id, x.level), ico(ICON.rod(ROD_COL[x.id])))) }];
      case 'reel': return [{ items: Object.values(REELS).map((x) => it('reel', x.id, x.name, `Frein max ${x.maxDrag} kg · ${Math.round(x.k / (r.line * r.line))} m de ${fmtMm(r.line)}`, x.desc, this.has('reel', x.id), this.lockTxt('reel', x.id, x.level), ico(ICON.reel))) }];
      case 'line': return [{ items: LINES.map((l) => it('line', l.d, `Nylon ${fmtMm(l.d)}`, `Solidité ${fmtKgS(lineKg(l.d))} · ${Math.round(reel.k / (l.d * l.d))} m sur le ${reel.short}`, LINE_USE[l.d], this.has('line', l.d), this.lockTxt('line', l.d, l.level), ico(ICON.line))) }];
      case 'term': {
        const groups = [{ title: 'Flotteurs · appât naturel', items: FLOATS.map((f) => it('term', 'flotteur:' + f.g, `Flotteur ${f.g} g`, `Portance ${f.g} g`, FLOAT_USE[f.g], this.has('float', f.g), this.lockTxt('float', f.g, f.level), ico(ICON.float))) }];
        if (this.g) return groups;
        const fond = this.has('mode', 'fond'), leurre = this.has('mode', 'leurre'), bomb = this.has('mode', 'bombette');
        groups.push({ title: 'Plombs de fond', items: PLOMBS.map((x) => it('term', 'fond:' + x.g, `Plomb ${x.g} g`, 'Posé au fond, surveille le scion', PLOMB_USE[x.g], fond && this.has('plomb', x.g), `Niv. ${Math.max(3, x.level)}`, ico(ICON.plomb))) });
        groups.push({ title: 'Leurres', items: SPOONS.map((s) => it('term', 'leurre:' + s.n, `Cuillère n°${s.n}`, `${s.g} g · à mouliner`, SPOON_USE[s.n], leurre && this.has('spoon', s.n), this.lockTxt('spoon', s.n, s.level), ico(ICON.spoon))) });
        groups.push({ title: 'Bombette et mouche', items: BOMBETTES.map((b) => it('term', 'bombette:' + b.g, `Bombette ${b.g} g`, 'Mouche en surface', b.g <= 6 ? 'Pour une canne légère' : 'Lance plus loin', bomb, `Niv. ${b.level}`, ico(ICON.bombette))) });
        return groups;
      }
      case 'leader': {
        const fl = fmtMm(Math.max(0.12, Math.round((r.line - 0.02) * 100) / 100));
        const info = { aucun: ['Fil direct jusqu\'au bout', 'Le plus simple'], fluoro: [`Fluorocarbone ${fl}`, 'Plus fin et plus discret ; si ça accroche, tu ne perds que lui'], acier: ['Câble d\'acier, 9 kg', 'Les dents du brochet ne le coupent pas'] };
        return [{ items: Object.values(LEADERS).map((x) => it('leader', x.id, x.id === 'aucun' ? 'Aucun bas de ligne' : x.id === 'fluoro' ? 'Fluoro fin' : 'Bas de ligne acier', info[x.id][0], info[x.id][1], this.has('leader', x.id), `Niv. ${x.level}`, ico(ICON.leader))) }];
      }
      case 'hook': return [{ items: HOOKS.map((x) => it('hook', x.n, `Hameçon n°${x.n}`, ['Petit', 'Moyen', 'Gros', 'Très gros'][x.size - 1], HOOK_USE[x.n], this.has('hook', x.n), this.lockTxt('hook', x.n, x.level), ico(ICON.hook))) }];
      default: {
        const v = this.progress.d.vifs;
        return [{ items: (MODE_BAITS[r.mode] || MODE_BAITS.flotteur).map((b) => it('bait', b, b === 'alevin' ? 'Alevin (vif)' : BAIT_NAME[b], b === 'alevin' && this.has('bait', b) ? `${v} vif${v > 1 ? 's' : ''} dans le seau` : `Pour : ${BAIT_SUB[b]}`, b === 'alevin' ? 'Garde de petits gardons ou perches pour remplir le seau' : '', this.has('bait', b), `Niv. ${BAIT_LEVEL[b]}`, ico(ICON[b]))) }];
      }
    }
  }

  _isItemOn(it) {
    const r = this.rig;
    if (it.k === 'term') { const [m, x] = it.v.split(':'); return r.mode === m && String(r[TERM_KEY[m]]) === x; }
    return String(r[it.k]) === it.v;
  }

  _itemBtn(it, p, a, base, lockAll) {
    const on = this._isOn(p) && this._isItemOn(it);
    const away = it.has && !on ? this._away(it.k, it.v) : null;
    let fit = null;
    if (it.has && !lockAll && !this.g && !away) fit = on ? this._fitOn(p, a) : this._fit(it.k, it.v, p, base);
    const mk = fit ? `<span class="fit ${fit.lvl}">${MARK[fit.lvl]} ${esc(fit.text)}</span>` : '';
    const tag = on ? '<span class="itag">Monté</span>' : !it.has ? `<span class="itag lock">${esc(it.lock)}</span>` : away ? `<span class="itag home">${esc(away)}</span>` : '';
    return `<button class="item${on ? ' on' : ''}${fit ? ' f-' + fit.lvl : ''}${away ? ' away' : ''}" data-k="${it.k}" data-v="${esc(it.v)}" ${!it.has || lockAll || away ? 'disabled' : ''}><span class="iic">${it.icon}</span><span class="itx"><b>${esc(it.name)}</b><em>${esc(it.stats)}</em>${it.desc ? `<small>${esc(it.desc)}</small>` : ''}${mk}</span>${tag}</button>`;
  }

  // la pièce montée : ce que le moniteur en dit
  _fitOn(p, a) {
    const c = this._checksOf(a).filter((x) => CHECK_SLOT[x.key] === p && (x.lvl === 'bad' || x.lvl === 'warn')).sort((x, y) => RANK[x.lvl] - RANK[y.lvl]);
    return c.length ? { lvl: c[0].lvl, text: c[0].title } : { lvl: 'ok', text: 'Va bien avec ton montage' };
  }

  // une autre pièce : ce qu'elle changerait (problème en plus, ou problème réglé)
  _fit(k, v, p, base) {
    const cand = sanitize(this._mutate({ ...this.rig }, k, v), this.level, this.progress.d.gift);
    const off = this.off.filter((q) => q !== p);
    const nx = this._issues(this.analysis(cand), off);
    const added = [...nx.entries()].filter(([key]) => !base.has(key)).map(([, c]) => c);
    const bad = added.find((c) => c.lvl === 'bad'), warn = added.find((c) => c.lvl === 'warn');
    if (bad) return { lvl: 'bad', text: bad.title };
    if (warn) return { lvl: 'warn', text: warn.title };
    const fixed = [...base.entries()].filter(([key]) => !nx.has(key)).map(([, c]) => c);
    if (fixed.length) return { lvl: 'ok', text: 'Règle : ' + lc(fixed[0].title) };
    return { lvl: 'ok', text: 'Compatible' };
  }

  _slider(k, label, min, max, step, val, out, zone) {
    const dis = this.fishing.busy ? 'disabled' : '';
    return `<div class="sl">
      <button class="stp" data-k="${k}" data-d="${-step}" aria-label="${label} : moins" ${dis}>−</button>
      <span class="slw">${zone ? `<i class="zone" style="left:${pct((zone[0] - min) / (max - min))};width:${pct((zone[1] - zone[0]) / (max - min))}"></i>` : ''}<input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}" ${dis}></span>
      <button class="stp" data-k="${k}" data-d="${step}" aria-label="${label} : plus" ${dis}>+</button>
      <output data-o="${k}">${out}</output></div>`;
  }

  _tune(p, a) {
    const r = a.rig, dis = this.fishing.busy ? 'disabled' : '';
    let h = '<div class="tune">';
    if (p === 'lead') {
      const lmax = Math.max(2, Math.round(r.float * 1.5)), lstep = r.float <= 1 ? 0.05 : 0.1;
      h += this._slider('lead', 'Plombée', 0, lmax, lstep, r.lead, this._out('lead', a), [r.float * 0.85, r.float]);
      if (!this.g) h += `<div class="quick"><button data-quick="lead" data-val="${Math.round(r.float * 0.92 / lstep) * lstep}" ${dis}>Équilibrer : ${fmtLead(Math.round(r.float * 0.92 / lstep) * lstep)}</button></div>`;
    } else if (p === 'depth') {
      h += this._slider('depth', 'Profondeur', 0.3, 8, 0.1, r.depth, this._out('depth', a));
      if (!this.g) {
        const lc = this.fishing.lastCast, son = lc && lc.ok && lc.depth > 0.5 ? lc.depth : null;
        const q = [['Sous la surface', 0.8], ['Entre deux eaux', 2.5], [son ? 'Près du fond (sonde)' : 'Près du fond', son ? Math.max(0.5, son - 0.3) : 4.5]];
        h += `<div class="quick">${q.map(([t, v]) => `<button data-quick="depth" data-val="${Math.round(v * 10) / 10}" ${dis}>${t} · ${f1(v)} m</button>`).join('')}</div>`;
      }
    } else {
      const dmax = a.reel.maxDrag, third = Math.min(dmax, Math.round(a.strength / 3 * 10) / 10);
      h += this._slider('drag', 'Frein', 0.2, dmax, 0.1, r.drag, this._out('drag', a), [Math.min(dmax, a.strength * 0.25), Math.min(dmax, a.strength * 0.4)]);
      if (!this.g) h += `<div class="quick"><button data-quick="drag" data-val="${third}" ${dis}>Un tiers : ${fmtKgS(third)}</button></div>`;
    }
    return h + '</div>';
  }

  _catPresets() {
    const busy = this.fishing.busy, kb = input.device === 'kbm';
    let h = this._catHead(ico(ICON.presets), `Canne ${this.progress.d.active + 1}`, 'Montages tout prêts') + `<p class="help">${HELP.presets}</p><div class="items">`;
    if (this.field) h += '<p class="catfield">Au bord de l\'eau, le montage se fait sur ta canne, ton moulinet et ton fil, avec les boîtes de ton gilet.</p>';
    h += PRESETS.map((p, i) => {
      const unl = !!presetRig(p.id, this.level, this.progress.d.gift);
      const fp = unl ? this._fieldPreset(p.id) : { rig: null, why: null };
      const ok = !!fp.rig;
      const tag = !unl ? '<span class="itag lock">Verrouillé</span>' : fp.why ? `<span class="itag home">${esc(fp.why)}</span>` : '';
      return `<button class="item pre${fp.why ? ' away' : ''}" data-preset="${p.id}" ${ok && !busy ? '' : 'disabled'}><span class="iic">${ico(ICON[PRE_ICON[p.id]])}</span><span class="itx"><b>${kb ? `<kbd>${i + 1}</kbd> ` : ''}${esc(p.name)}</b><small>${esc(p.desc)}</small></span>${tag}</button>`;
    }).join('');
    return h + '</div>';
  }

  _catGuide() {
    const st = GUIDE[this.g.i];
    let items = '';
    if (st.sec) {
      const a = this.analysis();
      for (const p of [st.sec, ...(st.also || [])]) {
        items += `<div class="gsec" data-sec="${p}"><h5>${p === 'term' ? 'Flotteurs' : TITLE[p]}</h5>`;
        if (TUNE.includes(p)) items += this._tune(p, a);
        else for (const grp of this._items(p)) items += `<div class="items">${grp.items.map((it) => this._itemBtn(it, p, a, null, this.fishing.busy)).join('')}</div>`;
        items += '</div>';
      }
    }
    return `<div class="gbar"><b>Guide · étape ${this.g.i + 1}/${GUIDE.length}</b><span class="gprog"><i style="width:${pct(this.g.i / (GUIDE.length - 1))}"></i></span><button data-g="quit">Quitter</button></div>${this._bubble(st, items)}`;
  }

  _bubble(st, items = '') {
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
    return `<div class="gbub" data-step="${st.id}"><h4>${esc(st.title)}</h4><p class="gt">${st.text}</p>${rings}${items}<div class="gfb">${fb}</div><div class="gbtn">${btn}</div></div>`;
  }

  _touchedStep(st) {
    if (st.id === 'lead') return this.rig.lead > 0;
    if (st.id === 'depth') return this.g.touched.depth;
    if (st.id === 'drag') return this.g.touched.drag;
    if (st.id === 'term') return this.g.touched.leader || this.g.touched.hook;
    return false;
  }

  _out(k, a) {
    const r = this.rig;
    if (k === 'lead') return `${fmtLead(r.lead)} · ${Math.round(r.lead / r.float * 100)} %`;
    if (k === 'depth') return `${f1(r.depth)} m`;
    return `${fmtKgS(r.drag)} · ${Math.round(a.dragRatio * 100)} %`;
  }

  // ---------- schéma, état, jauges, conseils ----------
  _live() {
    const a = this.analysis();
    const diag = this.root.querySelector('.wsdiag');
    if (!diag) return;
    const lc = this.fishing.lastCast;
    const sonde = lc && lc.ok && lc.depth > 0.5;
    diag.innerHTML = diagram(a, {
      gi: this.g ? this.g.i : null, threaded: this.g ? this.g.threaded : 5,
      hl: this.g ? this._hl() : null, bottom: sonde ? lc.depth : 5, sonde, off: this.off
    });
    this.root.querySelector('.wsstate').innerHTML = this._state(a);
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

  _state(a) {
    if (this.g) return '';
    const miss = this.progress.missing(), n = this.progress.d.active + 1;
    let cls, head, sub;
    if (miss.includes('rod')) { cls = 'empty'; head = `Canne ${n} : porte-canne vide`; sub = 'Choisis une canne pour commencer le montage.'; } else if (miss.length) { cls = 'bad'; head = `Canne ${n} pas prête`; sub = `Il manque ${listFr(miss.map((p) => partName(p, a.mode)))}.`; } else {
      const live = this._checksOf(a);
      const nb = live.filter((c) => c.lvl === 'bad').length, nw = live.filter((c) => c.lvl === 'warn').length;
      cls = 'ok'; head = `Canne ${n} prête à pêcher`;
      sub = nb ? `${nb} problème${nb > 1 ? 's' : ''} : lis les conseils du moniteur.` : nw ? `${nw} point${nw > 1 ? 's' : ''} à améliorer.` : 'Montage bien équilibré.';
    }
    return `<div class="wsst ${cls}"><i class="dot"></i><div><b>${head}</b><span>${sub}</span></div></div>${this.note ? `<p class="wsnote">${this.note}</p>` : ''}`;
  }

  _stats(a) {
    if (!this.g && this.progress.missing().length) return '<p class="wsmiss">Monte toutes les pièces pour voir les jauges : poids à lancer, plombée, frein, distance…</p>';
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
    const ic = { bad: '✕', warn: '!', ok: '✓', info: 'i' };
    const order = { bad: 0, warn: 1, ok: 2, info: 3 };
    const list = this._checksOf(a).sort((x, y) => order[x.lvl] - order[y.lvl]);
    if (!list.length) return '';
    const nb = list.filter((c) => c.lvl === 'bad').length, nw = list.filter((c) => c.lvl === 'warn').length;
    const head = nb ? `<b class="bad">${nb} problème${nb > 1 ? 's' : ''}</b>` : nw ? `<b class="warn">${nw} point${nw > 1 ? 's' : ''} à améliorer</b>` : '<b class="ok">Montage équilibré</b>';
    return `<h4>Conseils du moniteur · ${head}</h4><ul>${list.map((c) => `<li class="${c.lvl}"><span class="ci" aria-hidden="true">${ic[c.lvl]}</span><div><b>${esc(c.title)}</b> ${esc(c.text)}</div></li>`).join('')}</ul>`;
  }

  // ---------- panneau du catalogue (téléphone) ----------
  _sheetUI() {
    const ws = this.root.querySelector('.ws');
    if (!ws) return;
    const open = !!this.g || this.sheet;
    ws.classList.toggle('sheet', open);
    const block = open && !this.g && compact();
    for (const el of ws.querySelectorAll('.wstop, .wsslots, .wsview, .wsstats, .wschecks')) el.toggleAttribute('inert', block);
  }

  _openSheet(on) {
    this.sheet = on && compact();
    this._sheetUI();
    if (this.sheet) this._showDiagram();
    else if (input.device === 'pad') {
      const s = this.root.querySelector(`.slot[data-slot="${this.sel}"]`) || this.root.querySelector('.wspbtn');
      if (s) input.focusEl(s);
    }
  }

  // téléphone en hauteur : le schéma reste visible au-dessus du panneau
  _showDiagram() {
    const card = this.root.closest('.mcard'), v = this.root.querySelector('.wsview');
    if (!card || !v || !compact() || sideSheet()) return;
    const dy = v.getBoundingClientRect().top - card.getBoundingClientRect().top;
    if (dy > 24) card.scrollTop += dy;
  }

  // Échap / bouton B : fermer d'abord le panneau du catalogue ;
  // à la manette sur ordinateur, B revient du catalogue à l'emplacement
  back(pad = false) {
    if (!this.g && this.sheet && compact()) { this._openSheet(false); return true; }
    const a = document.activeElement;
    if (pad && !this.g && a && a.closest && a.closest('.wscat')) {
      const s = this.root.querySelector(`.slot[data-slot="${this.sel}"]`) || this.root.querySelector('.wspbtn');
      if (s) { input.focusEl(s); return true; }
    }
    return false;
  }

  select(s) {
    if (this.g || !this._selectable(s)) return;
    const changed = this.sel !== s;
    this.sel = s;
    for (const el of this.root.querySelectorAll('.slot')) el.classList.toggle('sel', el.dataset.slot === s);
    const pb = this.root.querySelector('.wspbtn');
    if (pb) pb.classList.toggle('sel', s === 'presets');
    if (changed) this._cat();
    this._openSheet(true);
    if (input.device === 'pad') {
      const f = this.root.querySelector('.wscat .item.on:not([disabled])') || this.root.querySelector('.wscat button:not([disabled]):not(.catx)');
      if (f) input.focusEl(f);
    }
  }

  // ---------- actions ----------
  _apply(save = true) {
    this.rig = sanitize(this.rig, this.level, this.progress.d.gift);
    if (this.g) return;
    this.fishing.setRig(this.rig, save);
    this.rig = { ...this.fishing.rig };
  }

  // change une pièce dans un montage (et ce qui doit suivre : plombée, hameçon pour un vif…)
  _mutate(r, k, v) {
    if (k === 'term') {
      const s = String(v), i = s.indexOf(':');
      const m = s.slice(0, i), x = Number(s.slice(i + 1));
      this._mutate(r, 'mode', m);
      if (m === 'flotteur') this._mutate(r, 'float', x);
      else r[TERM_KEY[m]] = x;
      return r;
    }
    if (NUM.has(k)) v = Number(v);
    const was = r[k], free = !this.g;
    r[k] = v;
    // on garde le même équilibre en changeant de flotteur
    if (k === 'float' && was !== v && free && was > 0) r.lead = Math.round(r.lead / was * v * 20) / 20;
    if (k === 'bait' && v === 'alevin' && free) {
      if (r.float < 4 && this.has('float', 4)) { r.float = 4; r.lead = 3.6; }
      if (r.hook !== 4 && this.has('hook', 4)) r.hook = 4;
    }
    if (k === 'bait' && v === 'bouillette' && free && r.hook > 8) r.hook = 8;
    if (k === 'mode' && v === 'fond' && was !== 'fond' && free && !MODE_BAITS.fond.includes(r.bait)) r.bait = 'ver';
    return r;
  }

  set(k, v) {
    if (this.fishing.busy) return;
    if (!this.g && this._blocked(k)) return;
    if (this._away(k, v)) return;
    const wasOff = !this.g && PARTS.includes(k) && this.off.includes(k);
    this._mutate(this.rig, k, v);
    if (this.g) { this.g.touched[k === 'term' ? TERM_KEY[this.rig.mode] : k] = true; this.g.msg = ''; }
    this.note = '';
    if (wasOff) this.progress.setOff(this.off.filter((p) => p !== k), false);
    // fil neuf sur une canne vide : le frein part d'un tiers de sa solidité, comme le ferait un pêcheur
    if (wasOff && k === 'line') {
      const st = this.analysis(sanitize(this.rig, this.level, this.progress.d.gift)).strength;
      this.rig.drag = Math.min(REELS[this.rig.reel].maxDrag, Math.round(st / 3 * 10) / 10);
    }
    this._apply();
    // emplacement rempli : le catalogue passe à la pièce suivante qui manque
    let moved = false;
    if (wasOff) { const nx = this._firstMissing(); if (nx) { this.sel = nx; moved = true; } }
    this._refresh(!moved);
    this._focusAfter(moved ? '.wscat .item:not([disabled])' : `.item[data-k="${k}"][data-v="${v}"]`);
    this.onEvent('rig', this.rig);
  }

  // retire une pièce, et celles qui étaient montées dessus
  remove(p) {
    if (this.fishing.busy || this.g || !PARTS.includes(p)) return;
    if (this.field && ['rod', 'reel', 'line'].includes(p)) return;
    const off = new Set(this.off);
    off.add(p);
    for (const q of PARTS) if (this._dependsOn(q, p)) off.add(q);
    this.progress.setOff([...off], false);
    this.note = '';
    this._apply();
    this._refresh(true);
    this._focusAfter('.wscat .item:not([disabled])');
    this.onEvent('rig', this.rig);
  }

  selectSetup(i) {
    if (this.g || i === this.progress.d.active) return;
    if (this.fishing.busy) return;
    this.fishing.selectSetup(i);
    this.rig = { ...this.fishing.rig };
    this.note = '';
    this.sel = this._firstMissing() || this.sel;
    this.render();
    this._focusAfter(`.rk[data-setup="${i}"]`);
    this.onEvent('setup', i);
  }

  _focusAfter(sel) {
    const el = this.root.querySelector(sel);
    if (!el) return;
    if (input.device === 'pad') input.focusEl(el);
    else if (this._kbd) el.focus({ preventScroll: true });
  }

  _quick(k, v) {
    if (this.fishing.busy) return;
    this.rig[k] = Number(v);
    this._apply(true);
    this._slots();
    this._cat(true);
    this._live();
    this.onEvent('rig', this.rig);
  }

  preset(id) {
    if (this.fishing.busy || this.g) return false;
    const r = this._fieldPreset(id).rig;
    if (!r) return false;
    this.rig = r;
    this.progress.setOff([], false);
    this._apply();
    const p = PRESETS.find((x) => x.id === id);
    this.note = `<b>${esc(p.name)}</b> monté sur la canne ${this.progress.d.active + 1} : ${esc(p.desc)}`;
    this.sheet = false;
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
    this._showDiagram();
  }

  quitGuide(restore = true) {
    if (!this.g) return;
    this.g = null;
    this.sheet = false;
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
    const f = this.root.querySelector('.slot.focus');
    if (f && !compact()) f.scrollIntoView({ block: 'nearest' });
    this._showDiagram();
    if (input.device === 'pad') {
      const b = this.root.querySelector('.wscat .item:not([disabled]), .wscat .ringbtn:not([disabled]), .wscat .stp:not([disabled]), .wscat [data-g="next"]:not([disabled])');
      if (b) input.focusEl(b);
    }
  }

  _finishGuide() {
    const rig = { ...this.rig };
    this.g = null;
    this.sheet = false;
    this.progress.setOff([], false);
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
    if (i === g.threaded) { g.threaded++; g.msg = ''; } else if (i < g.threaded) return;
    else g.msg = g.threaded === 0 ? 'Pas celui-là : commence par le plus gros anneau, près du moulinet.' : 'Tu as sauté un anneau ! Il faut les passer tous, du plus gros au plus petit.';
    this._live();
  }

  // ---------- évènements ----------
  _click(e) {
    const t = e.target;
    this._kbd = e.detail === 0;   // bouton activé au clavier
    const ring = t.closest && t.closest('[data-ring]');
    if (ring) { this._thread(Number(ring.getAttribute('data-ring'))); return; }
    if (t.closest('[data-sheet]')) { this._openSheet(false); return; }
    const b = t.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.go === 'home') { this.place.go(); return; }
    if (d.g === 'start') { this.startGuide(); return; }
    if (d.g === 'quit') { this.quitGuide(); return; }
    if (d.g === 'next') { this.nextStep(); return; }
    if (d.setup !== undefined) { this.selectSetup(Number(d.setup)); return; }
    if (d.sel) { this.select(d.sel); return; }
    if (d.slot) { this.select(d.slot); return; }
    if (d.rm) { this.remove(d.rm); return; }
    if (d.quick) { this._quick(d.quick, d.val); return; }
    if (d.preset) { this.preset(d.preset); return; }
    if (d.k && b.classList.contains('item')) { this.set(d.k, d.v); return; }
    if (b.classList.contains('stp')) {
      const k = d.k, inp = this.root.querySelector(`input[data-k="${k}"]`);
      if (!inp || this.fishing.busy) return;
      const step = Number(d.d);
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
    this._slots();
    this._live();
  }

  onClose() {
    this.note = '';
    this.sheet = false;
  }
}
