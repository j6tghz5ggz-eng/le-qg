// Le banc d'essai : une fausse vie de chaîne pour tester les statistiques, les déblocages et les revenus.
// Tout reste dans « essai », en mémoire : les vrais chiffres ne sont jamais touchés et tout disparaît au rechargement.
const DEPARTS = [
  { id: "zero", nom: "Chaîne toute neuve", texte: "0 abonné, 0 vue", abos: 0, vues: 0 },
  { id: "vues", nom: "Beaucoup de vues", texte: "25 abonnés, 9 000 vues", abos: 25, vues: 9000 },
  { id: "fans", nom: "Beaucoup de fans", texte: "210 abonnés, 600 vues", abos: 210, vues: 600 },
  { id: "tout", nom: "Tout débloqué", texte: "250 abonnés, 10 000 vues", abos: 250, vues: 10000 },
];
const hasard = (a, b) => a + Math.random() * (b - a), tirer = x => Math.floor(x) + (Math.random() < x % 1 ? 1 : 0);
const jourVide = () => ({ vues: 0, temps: 0, abos: 0 });
function nouvelEssai(d) { return { abos: d.abos, vues: d.vues, rev: {}, jours: Array.from({ length: 180 }, jourVide), videos: [], gains: {}, journal: [], passes: 0, prets: PALIERS.filter(p => atteint(p, d)).map(p => p.id) }; }
function noterEssai(t) { essai.journal.unshift({ t, j: essai.passes }); essai.journal.length = Math.min(essai.journal.length, 12); }
function gagner(id, n) { essai.gains[id] = Math.round(((essai.gains[id] || 0) + n) * 100) / 100; }
const totalGains = () => Object.values(essai.gains).reduce((a, b) => a + b, 0);
function compterEssai(vues, abos, v) {
  const j = essai.jours.at(-1), s = vues * hasard(8, 16); essai.vues += vues; essai.abos += abos; j.vues += vues; j.abos += abos; j.temps += s;
  if (v) { v.vues += vues; v.temps += s; }
  if (essai.rev.pubs) gagner("pubs", vues * .002);
}
function guetter() { for (const p of PALIERS) if (atteint(p, essai) && !essai.prets.includes(p.id)) { essai.prets.push(p.id); noterEssai(`« ${p.nom} » peut être activé`); } }
function publierEssai(buzz) {
  const v = { nom: `${buzz ? "Vidéo qui buzz" : "Vidéo"} n° ${essai.videos.length + 1}`, force: buzz ? hasard(1800, 3200) : hasard(30, 70) + essai.abos * .4, vues: 0, temps: 0 }; essai.videos.push(v);
  const vues = Math.round(v.force), abos = tirer(vues * hasard(.006, .014)); compterEssai(vues, abos, v); v.force *= .6;
  noterEssai(`${v.nom} publiée : +${pl(vues, "vue")}, ${abos ? "+" + pl(abos, "abonné") : "aucun abonné"}`); guetter();
}
function passerJours(n) {
  const a = essai.abos, b = essai.vues, g = totalGains();
  for (let i = 0; i < n; i++) {
    essai.passes++; essai.jours.push(jourVide()); essai.jours.shift(); const avant = essai.vues;
    for (const v of essai.videos) { const x = tirer(v.force * hasard(.7, 1.2)); if (x) compterEssai(x, tirer(x * .009), v); v.force *= .72; }
    const x = tirer(essai.abos * hasard(.05, .15)); if (x) compterEssai(x, 0);
    const r = essai.rev, vus = essai.vues - avant;
    if (r.dons) { const m = r.dons.montants.split(", ").map(Number); for (let k = tirer(essai.abos * .002); k > 0; k--) gagner("dons", m[Math.floor(Math.random() * m.length)]); }
    if (r.supercom) gagner("supercom", tirer(essai.abos * .0015) * r.supercom.min);
    if (r.club) gagner("club", Math.floor(essai.abos * .03) * r.club.prix / 30);
    if (r.boutique && r.boutique.produits.length) gagner("boutique", tirer(vus * .001) * r.boutique.produits[Math.floor(Math.random() * r.boutique.produits.length)].prix);
    if (r.marques && Math.random() < .05) noterEssai("Une marque imaginaire vous propose un partenariat");
  }
  noterEssai(`${n === 1 ? "Un jour passe" : n + " jours passent"} : +${pl(essai.vues - b, "vue", "0")}, +${pl(essai.abos - a, "abonné", "0")}${totalGains() > g ? `, ${euros(Math.round((totalGains() - g) * 100) / 100)} simulés` : ""}`); guetter();
}
const serieEssai = (m, n, decal) => essai.jours.slice(180 - decal - n, 180 - decal).map((j, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - decal - n + 1 + i); return { t: d.getTime(), x: j[m] }; });

function pageSimulation() {
  if (!essai) return `<div class="tete"><div><h2>Testez votre chaîne sans attendre</h2><p class="meta">Publiez de fausses vidéos, avancez dans le temps et jouez le spectateur pour voir réagir les statistiques, les déblocages et les revenus. Vos vrais chiffres ne changent pas.</p></div></div>
    <h3 class="sim-h">Choisissez un point de départ</h3><div class="departs">${DEPARTS.map(d => `<button data-a="essai" data-id="${d.id}"><strong>${d.nom}</strong><span>${d.texte}</span></button>`).join("")}</div>`;
  const r = essai.rev, spect = [["abo", "abos", "S'abonner"], ["vues", "play", "Regarder 100 fois"], ...(r.dons ? [["dons", "don", "Faire un don"]] : []), ...(r.supercom ? [["supercom", "supercom", "Super commentaire"]] : []), ...(r.club ? [["club", "club", "Rejoindre le club"]] : []), ...(r.boutique && r.boutique.produits.length ? [["boutique", "boutique", "Acheter un produit"]] : [])];
  return `<dl class="sim-n"><div><dt>Abonnés</dt><dd>${nombre(essai.abos)}</dd></div><div><dt>Vues</dt><dd>${nombre(essai.vues)}</dd></div><div><dt>Revenus simulés</dt><dd>${euros(totalGains())}</dd></div><div><dt>Jours passés</dt><dd>${nombre(essai.passes)}</dd></div></dl>
    <div class="sim"><div>
      <h3 class="sim-h">Vous, le créateur</h3><div class="sim-b"><button data-a="sim-video">${ico("creer")}Publier une vidéo</button><button data-a="sim-buzz">${ico("flash")}Publier une vidéo qui buzz</button></div>
      <h3 class="sim-h">Le temps</h3><div class="sim-b"><button data-a="sim-jour" data-id="1">${ico("droite")}Passer 1 jour</button><button data-a="sim-jour" data-id="7">${ico("suivant")}Passer 7 jours</button></div>
      <h3 class="sim-h">Un spectateur</h3><div class="sim-b">${spect.map(([k, i, t]) => `<button data-a="sim-spect" data-id="${k}">${ico(i)}${t}</button>`).join("")}</div>${Object.keys(r).length ? "" : '<p class="meta">D\'autres gestes apparaîtront ici, comme le don, dès qu\'une source de revenus sera activée.</p>'}
      <h3 class="sim-h">Régler directement</h3><div class="essai"><label>Abonnés <b>${nombre(essai.abos)}</b><input type="range" id="e-abos" min="0" max="${Math.max(250, essai.abos)}" step="1" value="${essai.abos}"></label><label>Vues <b>${nombre(essai.vues)}</b><input type="range" id="e-vues" min="0" max="${Math.max(100, Math.ceil(Math.sqrt(essai.vues)))}" step="1" value="${Math.round(Math.sqrt(essai.vues))}"></label></div>
    </div><div>
      <h3 class="sim-h">Sources de revenus</h3><ul class="sim-s">${PALIERS.map(p => { const a = atteint(p, essai); return `<li>${ico(p.i)}<span><strong>${p.nom}</strong><em>${nombre(p.abos)} abonnés, ${nombre(p.vues)} vues</em></span>${r[p.id] ? `<button class="gris" data-a="rev" data-id="${p.id}">Gérer</button>` : a ? `<button class="bleu" data-a="activer" data-id="${p.id}">Activer</button>` : `<span class="meta verrou">${ico("cadenas")}Verrouillé</span>`}</li>`; }).join("")}</ul>
      <h3 class="sim-h">Ce qui s'est passé</h3><ol class="sim-j" role="log">${essai.journal.map(l => `<li><span>Jour ${l.j}</span>${esc(l.t)}</li>`).join("") || '<li>Rien pour l\'instant. Publiez une première vidéo.</li>'}</ol>
    </div></div>
    <p class="meta p-note">Les vues, les abonnés et l'argent sont inventés au hasard pour tester. Ce n'est pas une prévision de ce que gagnera votre chaîne.</p>`;
}
function payerEssai(q, m) { gagner(q, m); noterEssai({ dons: `Don de ${euros(m)}, simulé`, supercom: `Super commentaire à ${euros(m)}, simulé`, club: `Un membre rejoint le club : ${euros(m)}, simulé`, boutique: `Un produit acheté ${euros(m)}, simulé` }[q]); boite.close(); refaire(); dire(q === "dons" && essai.rev.dons.merci || "Paiement simulé"); }
const videosEssai = () => [...essai.videos].sort((a, b) => b.vues - a.vues).slice(0, 5).map(v => `<li><a><span class="t-img sim-i">${ico("play")}</span><span><strong>${v.nom}</strong><em>${enTemps(v.temps)} regardées, vidéo simulée</em></span><b>${pl(v.vues, "vue", "0")}</b></a></li>`).join("");
Object.assign(actionsStudio, {
  essai: b => { essai = nouvelEssai(DEPARTS.find(d => d.id === b.dataset.id) || DEPARTS[0]); ongletRev = "apercu"; refaire(); scrollTo(0, 0); },
  "essai-fin": () => { essai = null; ongletRev = "apercu"; if (route.id === "revenus" && !actives().length) aller("#/studio/paliers"); else refaire(); dire("Simulation terminée"); },
  "sim-video": () => { publierEssai(false); refaire(); }, "sim-buzz": () => { publierEssai(true); refaire(); }, "sim-jour": b => { passerJours(+b.dataset.id); refaire(); },
  "sim-spect": b => { const q = b.dataset.id, r = essai.rev; if (q === "abo") { compterEssai(0, 1); noterEssai("Un spectateur s'abonne"); guetter(); return refaire(); } if (q === "vues") { compterEssai(100, 0, essai.videos.at(-1)); noterEssai("+100 vues"); guetter(); return refaire(); }
    const choix = { dons: () => r.dons.montants.split(", ").map(Number), supercom: () => [1, 2, 5].map(k => k * r.supercom.min), club: () => [r.club.prix], boutique: () => [...new Set(r.boutique.produits.map(p => p.prix))].slice(0, 3) }[q]();
    ouvrir({ dons: "Faire un don", supercom: "Super commentaire", club: esc(r.club ? r.club.nom : ""), boutique: "Acheter un produit" }[q], `<p class="b-texte">Choisissez un montant. C'est un faux paiement : rien n'est débité.</p><div class="montants">${choix.map(m => `<button data-a="sim-payer" data-quoi="${q}" data-m="${m}">${euros(m)}${q === "club" ? "<small> par mois</small>" : ""}</button>`).join("")}</div>`, "petite"); },
  "sim-payer": b => payerEssai(b.dataset.quoi, Number(b.dataset.m)),
});
