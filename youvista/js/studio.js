// Le studio du créateur : contenu, statistiques, revenus et paliers de monétisation du compte sélectionné.
// Ce n'est pas une échelle : plus un système demande de vues, moins il demande d'abonnés. Aucun n'est « au-dessus » d'un autre.
const PALIERS = [
  { id: "dons", i: "don", nom: "Dons", abos: 80, vues: 1000, texte: "Un bouton « Soutenir » sous vos vidéos.", base: { montants: "2, 5, 10", merci: "Merci pour votre soutien !" } },
  { id: "pubs", i: "pub", nom: "Publicités", abos: 20, vues: 8000, texte: "Une part des revenus des pubs autour de vos vidéos.", base: { avant: true, fin: false, flashs: true } },
  { id: "supercom", i: "supercom", nom: "Super commentaires", abos: 120, vues: 500, texte: "Vos fans paient pour mettre leur commentaire en avant.", base: { min: 1 } },
  { id: "boutique", i: "boutique", nom: "Boutique", abos: 60, vues: 2500, texte: "Un onglet Boutique avec vos produits sur votre chaîne.", base: { produits: [] } },
  { id: "club", i: "club", nom: "Club", abos: 200, vues: 250, texte: "Un abonnement mensuel payant avec des avantages.", base: { nom: "Le Club", prix: 3, avantages: "Badge à côté du nom\nVidéos en avant-première" } },
  { id: "marques", i: "contrat", nom: "Partenariats", abos: 40, vues: 5000, texte: "Un contact professionnel pour les marques.", base: { mail: "", mot: "" } },
];
const palier = id => PALIERS.find(p => p.id === id), nombre = n => new Intl.NumberFormat("fr").format(n), euros = n => new Intl.NumberFormat("fr", { style: "currency", currency: "EUR", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
// Mode essai : des chiffres d'exemple gardés seulement en mémoire, jamais mélangés aux vrais.
let essai = null, periode = 28, mesure = "vues", ongletRev = "apercu";
const mesVideos = () => VIDEOS.filter(v => estMoi(v.chaine));
const vrais = () => ({ abos: M.nbAbos(M.e.actif), vues: mesVideos().reduce((n, v) => n + M.vues(v.id), 0) });
const chiffres = () => essai || vrais(), revenus = () => essai ? essai.rev : M.e.revenus;
const atteint = (p, c) => c.abos >= p.abos && c.vues >= p.vues, actives = () => PALIERS.filter(p => revenus()[p.id]);
// Ce que les spectateurs voient sur une chaîne.
const revDe = c => CHAINES[c].moi && M.sac(c).revenus || {}, produits = c => (revDe(c).boutique || {}).produits || [];
const btnClub = c => revDe(c).club ? `<button class="contour" data-a="soutenir" data-id="${c}" data-quoi="club">Rejoindre</button>` : "";
const contactPro = c => { const m = revDe(c).marques; return m && m.mail ? `<p class="meta">${esc(m.mot || "Contact professionnel")} : <a class="lien" href="mailto:${esc(m.mail)}">${esc(m.mail)}</a></p>` : ""; };
const rayonBoutique = c => `<div class="produits">${produits(c).map(p => `<a href="${esc(p.lien)}" target="_blank" rel="noopener nofollow"><i>${ico("boutique")}</i><strong>${esc(p.nom)}</strong><span>${euros(p.prix)}</span></a>`).join("")}</div>`;
function verifierPaliers() { const c = vrais(); for (const p of PALIERS) if (atteint(p, c) && !M.e.paliersVus.includes(p.id)) { M.e.paliersVus.push(p.id); M.notifier(`Conditions remplies : vous pouvez activer « ${p.nom} » dans Monétisation`); } }

function pageStudio() {
  const o = route.id || "contenu", rev = actives().length, P = { contenu: ["Contenu", contenuStudio], stats: ["Statistiques", pageStats], revenus: ["Revenus", pageRevenus], paliers: ["Déblocage", pagePaliers], simulation: ["Simulation", pageSimulation] };
  if (!Object.hasOwn(P, o)) return perdu(); const c = moi();
  return [P[o][0], `<div class="st-tete">${avatar(M.e.actif, "m")}<div><h1>${esc(c.nom)}</h1><p class="meta">@${c.at} • ${essai && o !== "contenu" ? pl(essai.abos, "abonné") + " (simulation)" : abonnes(M.e.actif)}</p></div></div>
    <nav class="onglets" aria-label="Studio">${Object.keys(P).filter(k => k !== "revenus" || rev).map(k => `<a href="#/studio${k === "contenu" ? "" : "/" + k}"${k === o ? ' aria-current="page"' : ""}>${P[k][0]}</a>`).join("")}</nav>
    ${essai && o !== "contenu" ? `<div class="essai-b" role="status">${ico("info")}<span>Simulation en cours : ces chiffres sont inventés et rien n'est enregistré.</span>${o === "simulation" ? "" : `<a class="gris" href="#/studio/simulation">Continuer les tests</a>`}<button class="gris" data-a="essai-fin">Arrêter</button></div>` : ""}${P[o][1]()}`];
}
function contenuStudio() {
    const l = VIDEOS.filter(v => estMoi(v.chaine));
    return `<div class="tete"><h2>Contenu de la chaîne</h2><button class="blanc" data-a="publier">${ico("envoi")}Mettre en ligne</button></div><div class="jauge" aria-live="polite"></div>
      ${l.length ? `<div class="tableau"><div class="t-tete"><span>Vidéo</span><span>Date</span><span>Vues</span><span>Commentaires</span><span>Actions</span></div>${l.map(v => `<div class="t-ligne"><a class="t-v" href="${lienDe(v)}"><span class="t-img">${image(v)}</span><span><strong>${esc(v.titre)}</strong><em>${v.embed || v.lien ? "Par lien, 0 Mo utilisé" : "Fichier, " + mo(v.taille)}</em></span></a><span data-t="Date">${new Date(v.le).toLocaleDateString("fr")}</span><span data-t="Vues">${M.vues(v.id)}</span><span data-t="Commentaires">${M.nbComs(v.id)}</span><span class="boutons"><button class="rond petit" data-a="editer" data-id="${v.id}" aria-label="Modifier ${esc(v.titre)}">${ico("crayon")}</button><button class="rond petit" data-a="suppr-video" data-id="${v.id}" aria-label="Supprimer ${esc(v.titre)}">${ico("poubelle")}</button></span></div>`).join("")}</div>` : `<div class="rien">${ico("creer")}<h2>Aucun contenu disponible</h2><p>Ajoutez votre première vidéo depuis un fichier ou avec un lien.</p></div>`}`;
}
function lancerStudio() { jauge(); const caler = () => { const n = $(".onglets"), i = n && $("[aria-current]", n); if (i) n.scrollLeft = i.offsetLeft - n.clientWidth / 2 + i.offsetWidth / 2; }; caler(); document.fonts.ready.then(caler); if (route.id === "stats") tracer(); }

// Statistiques.
const MESURES = { vues: ["Vues", "vues"], temps: ["Durée de visionnage", "durée"], abos: ["Abonnés", "abonnés"] };
const enTemps = s => s < 60 ? Math.round(s) + " s" : s < 3600 ? Math.round(s / 60) + " min" : (s / 3600).toFixed(1).replace(".", ",") + " h";
function serie(m, n, decal = 0) {
  if (essai) return serieEssai(m, n, decal);
  const ids = new Set(mesVideos().map(v => v.id)), r = [], a = new Date(); a.setHours(12, 0, 0, 0); a.setDate(a.getDate() - decal - n + 1);
  for (let i = 0; i < n; i++, a.setDate(a.getDate() + 1)) { const j = M.jour(a.getTime()); let x = 0; if (m === "abos") x = (M.e.joursAbo[j] || {})[M.e.actif] || 0; else for (const [id, d] of Object.entries(M.e.jours[j] || {})) if (ids.has(id)) x += d[m === "vues" ? 0 : 1]; r.push({ t: a.getTime(), x }); }
  return r;
}
const somme = l => l.reduce((n, d) => n + d.x, 0), montre = (m, x) => m === "temps" ? enTemps(x) : (m === "abos" && x > 0 ? "+" : "") + nombre(x);
function pageStats() {
  const ids = mesVideos(), debut = serie("vues", periode)[0].t - 432e5, parVid = ids.map(v => { let a = 0, s = 0; for (const [j, d] of Object.entries(M.e.jours)) if (d[v.id] && new Date(j + "T12:00").getTime() >= debut) { a += d[v.id][0]; s += d[v.id][1]; } return { v, a, s }; }).sort((x, y) => y.a - x.a || y.s - x.s);
  const va = essai ? somme(serie("vues", periode)) : parVid.reduce((n, x) => n + x.a, 0), ts = essai ? somme(serie("temps", periode)) : parVid.reduce((n, x) => n + x.s, 0), c = chiffres(), k = Object.keys(MESURES).map(m => { const t = somme(serie(m, periode)), d = t - somme(serie(m, periode, periode)); return `<button role="tab" data-a="mesure" data-id="${m}" aria-selected="${m === mesure}"><span>${MESURES[m][0]}</span><strong>${montre(m, t)}</strong><em>${d === 0 ? "Comme la période précédente" : `${m === "temps" ? enTemps(Math.abs(d)) : nombre(Math.abs(d))} de ${d > 0 ? "plus" : "moins"} que la période précédente`}</em></button>`; });
  return `<div class="tete"><h2>${va ? `Votre chaîne a obtenu ${nombre(va)} vue${va > 1 ? "s" : ""} au cours des ${periode} derniers jours` : `Aucune vue au cours des ${periode} derniers jours`}</h2><div class="puces st-p" role="group" aria-label="Période">${[7, 28, 90].map(n => `<button data-a="periode" data-id="${n}" aria-pressed="${n === periode}">${n} jours</button>`).join("")}</div></div>
    <section class="graphe"><div class="kpis" role="tablist" aria-label="Mesure affichée">${k.join("")}</div><div class="trace"></div><details><summary>Voir les chiffres jour par jour</summary><div class="t-jours"><table><thead><tr><th>Jour</th><th>Vues</th><th>Durée</th><th>Abonnés</th></tr></thead><tbody>${(() => { const a = serie("vues", periode), b = serie("temps", periode), d = serie("abos", periode); return a.map((x, i) => `<tr><td>${jourCourt(x.t)}</td><td>${nombre(x.x)}</td><td>${enTemps(b[i].x)}</td><td>${montre("abos", d[i].x)}</td></tr>`).reverse().join(""); })()}</tbody></table></div></details></section>
    <div class="st-deux"><section><h2>Vos meilleures vidéos</h2>${essai ? essai.videos.length ? `<ol class="tops">${videosEssai()}</ol>` : '<p class="meta">Publiez une vidéo dans Simulation pour voir ses résultats ici.</p>' : parVid.length ? `<ol class="tops">${parVid.slice(0, 5).map(x => `<li><a href="${lienDe(x.v)}"><span class="t-img">${image(x.v)}</span><span><strong>${esc(x.v.titre)}</strong><em>${enTemps(x.s)} regardées, ${M.nbAimes(x.v.id)} J'aime, ${pl(M.nbComs(x.v.id), "commentaire", "0")}</em></span><b>${pl(x.a, "vue", "0")}</b></a></li>`).join("")}</ol>` : '<p class="meta">Mettez une vidéo en ligne pour voir ses résultats ici.</p><p><button class="blanc" data-a="publier">Mettre en ligne une vidéo</button></p>'}</section>
    <section><h2>Depuis le début</h2><dl class="total"><dt>Abonnés</dt><dd>${nombre(c.abos)}</dd><dt>Vues</dt><dd>${nombre(c.vues)}</dd>${essai ? "" : `<dt>J'aime</dt><dd>${nombre(ids.reduce((n, v) => n + M.nbAimes(v.id), 0))}</dd><dt>Commentaires</dt><dd>${nombre(ids.reduce((n, v) => n + M.nbComs(v.id), 0))}</dd>`}<dt>Durée moyenne par vue (${periode} jours)</dt><dd>${va ? enTemps(ts / va) : "0 s"}</dd></dl></section></div>`;
}
const jourCourt = t => new Intl.DateTimeFormat("fr", { day: "numeric", month: "short" }).format(t);
function tracer() {
  const z = $(".trace"); if (!z) return; const d = serie(mesure, periode), W = z.clientWidth, H = 240, g = 8, dr = 52, h = 12, b = 28;
  let max = Math.max(...d.map(p => p.x), 0), min = Math.min(...d.map(p => p.x), 0); const unite = mesure === "temps" ? max >= 7200 ? 3600 : max >= 120 ? 60 : 1 : 1; max /= unite; min /= unite;
  const brut = Math.max(max - min, 4) / 4, dix = 10 ** Math.floor(Math.log10(brut)), pas = Math.max(1, [1, 2, 5, 10].map(x => x * dix).find(x => x >= brut)), bas = Math.floor(min / pas) * pas, haut = Math.max(Math.ceil(max / pas), 1) * pas, sup = Math.max(haut, bas + pas * 4);
  const X = i => g + i / (d.length - 1) * (W - g - dr), Y = v => h + (sup - v) / (sup - bas) * (H - h - b), pts = d.map((p, i) => `${X(i).toFixed(1)},${Y(p.x / unite).toFixed(1)}`), traits = []; for (let v = bas; v <= sup + 1e-9; v += pas) traits.push(v);
  const nl = W < 500 ? 3 : 5, dates = [...Array(nl)].map((_, k) => Math.round(k * (d.length - 1) / (nl - 1)));
  z.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${MESURES[mesure][0]} par jour sur ${periode} jours, total ${montre(mesure, somme(d))}">${traits.map(v => `<line x1="${g}" x2="${W - dr}" y1="${Y(v)}" y2="${Y(v)}" class="${v === 0 ? "zero" : "grille-l"}"/><text x="${W - dr + 8}" y="${Y(v) + 4}">${nombre(v)}${mesure === "temps" ? { 1: " s", 60: " min", 3600: " h" }[unite] : ""}</text>`).join("")}${dates.map((i, k) => `<text x="${X(i)}" y="${H - 8}" text-anchor="${k === 0 ? "start" : "middle"}">${jourCourt(d[i].t)}</text>`).join("")}<polygon class="aire" points="${X(0)},${Y(0)} ${pts.join(" ")} ${X(d.length - 1)},${Y(0)}"/><polyline class="courbe" points="${pts.join(" ")}"/><g class="viseur" hidden><line y1="${h}" y2="${H - b}"/><circle r="5"/></g></svg><div class="bulle-g" hidden></div>`;
  const s = $("svg", z), vis = $(".viseur", z), bu = $(".bulle-g", z); vis.style.display = "none";
  s.onpointermove = s.onpointerdown = e => { const x = e.clientX - s.getBoundingClientRect().left, i = Math.min(d.length - 1, Math.max(0, Math.round((x - g) / (W - g - dr) * (d.length - 1)))); vis.style.display = ""; $("line", vis).setAttribute("x1", X(i)); $("line", vis).setAttribute("x2", X(i)); $("circle", vis).setAttribute("cx", X(i)); $("circle", vis).setAttribute("cy", Y(d[i].x / unite)); bu.hidden = false; bu.innerHTML = `<strong>${montre(mesure, d[i].x)}</strong>${new Intl.DateTimeFormat("fr", { weekday: "short", day: "numeric", month: "short" }).format(d[i].t)}`; bu.style.left = Math.min(W - bu.offsetWidth, Math.max(0, X(i) - bu.offsetWidth / 2)) + "px"; };
  s.onpointerleave = () => { vis.style.display = "none"; bu.hidden = true; };
}
let tr; addEventListener("resize", () => { clearTimeout(tr); tr = setTimeout(() => { if (route.nom === "studio" && route.id === "stats") tracer(); }, 120); });

// Paliers.
function pagePaliers() {
  const c = chiffres(), prets = PALIERS.filter(p => atteint(p, c) && !revenus()[p.id]), reste = PALIERS.filter(p => !atteint(p, c) && !revenus()[p.id]);
  const part = p => (Math.min(1, c.abos / p.abos) + Math.min(1, c.vues / p.vues)) / 2, proche = c.abos + c.vues ? reste.sort((x, y) => part(y) - part(x))[0] : null;
  const manque = p => [p.abos > c.abos && pl(p.abos - c.abos, "abonné"), p.vues > c.vues && nombre(p.vues - c.vues) + (p.vues - c.vues > 1 ? " vues" : " vue")].filter(Boolean).join(" et ");
  const barre = (n, max, mot) => `<div class="cond${n >= max ? " ok" : ""}"><span>${n >= max ? ico("coche") : ""}<b>${nombre(Math.min(n, max))}</b> sur ${nombre(max)} ${mot}</span><i><u style="width:${Math.min(100, n / max * 100)}%"></u></i></div>`;
  return `<div class="tete"><div><h2>${prets.length ? `Vous pouvez activer ${prets.map(p => "« " + p.nom + " »").join(", ")}` : reste.length ? "Débloquez vos sources de revenus" : "Tout est débloqué"}</h2><p class="meta">${proche ? `Le plus proche : ${proche.nom}, encore ${manque(proche)}.` : reste.length ? "Chacune a ses propres conditions, sans ordre à suivre : certaines demandent surtout des vues, d'autres surtout des abonnés." : "Bravo, votre chaîne a tout atteint."}</p></div>${essai ? "" : `<a class="contour" href="#/studio/simulation">Faire une simulation</a>`}</div>
    <ul class="paliers">${PALIERS.map(p => { const o = !!revenus()[p.id], a = atteint(p, c); return `<li class="${o ? "actif" : a ? "pret" : ""}"><span class="p-ico">${ico(p.i)}</span><div class="p-txt"><h3>${p.nom}</h3><p class="meta">${p.texte}</p></div><div class="p-cond">${barre(c.abos, p.abos, "abonnés")}${barre(c.vues, p.vues, "vues")}</div><div class="p-act">${o ? `<button class="gris" data-a="rev" data-id="${p.id}">Gérer</button>` : a ? `<button class="bleu" data-a="activer" data-id="${p.id}">Activer</button>` : `<span class="meta verrou">${ico("cadenas")}Verrouillé</span>`}</div></li>`; }).join("")}</ul>
    <p class="meta p-note">Une fois activée, une source de revenus reste acquise même si vos chiffres baissent. Les paiements ne sont pas encore ouverts : aucun argent ne circule pour l'instant.</p>`;
}

// Revenus : un sous-onglet par système activé.
const champ = (n, t, v, x = "") => `<label class="champ-t"><span>${t}</span><input name="${n}" value="${esc(v)}" ${x}></label>`, zoneT = (n, t, v) => `<label class="champ-t"><span>${t}</span><textarea name="${n}" rows="3" maxlength="500">${esc(v)}</textarea></label>`, inter = (n, t, v) => `<label class="choix-l"><input type="checkbox" name="${n}"${v ? " checked" : ""}>${t}</label>`;
const REGLAGES = {
  dons: r => champ("montants", "Montants proposés, en euros (3 au maximum)", r.montants, 'required maxlength="30"') + champ("merci", "Message de remerciement", r.merci, 'maxlength="120"'),
  supercom: r => champ("min", "Prix minimum, en euros", r.min, 'type="number" min="1" max="100" step="1" required'),
  pubs: r => inter("avant", "Avant la vidéo", r.avant) + inter("fin", "À la fin de la vidéo", r.fin) + inter("flashs", "Entre les Flashs", r.flashs),
  club: r => champ("nom", "Nom du club", r.nom, 'required maxlength="40"') + champ("prix", "Prix par mois, en euros", r.prix, 'type="number" min="1" max="100" step="0.5" required') + zoneT("avantages", "Avantages, un par ligne", r.avantages),
  marques: r => champ("mail", "E-mail professionnel, affiché sur votre chaîne", r.mail, 'type="email" maxlength="100"') + champ("mot", "Texte affiché devant l'e-mail", r.mot, 'maxlength="80" placeholder="Contact professionnel"'),
};
function pageRevenus() {
  const l = actives(); if (!l.length) return rien("Aucun revenu activé", "Débloquez une première source de revenus pour ouvrir cet onglet.", "#/studio/paliers", "Voir les conditions", "cadenas");
  if (ongletRev !== "apercu" && !revenus()[ongletRev]) ongletRev = "apercu"; const p = palier(ongletRev), r = p && revenus()[p.id];
  return `<div class="puces rev-p" role="group" aria-label="Systèmes de rémunération">${[["apercu", "Aperçu"], ...l.map(p => [p.id, p.nom])].map(([k, t]) => `<button data-a="rev" data-id="${k}" aria-pressed="${k === ongletRev}">${t}</button>`).join("")}</div>
    ${p ? `<section class="rev"><div class="rev-t"><span class="p-ico">${ico(p.i)}</span><div><h2>${p.nom}</h2><p class="meta">${p.texte}</p></div></div>
      ${p.id === "boutique" ? `${r.produits.length ? `<ul class="prods">${r.produits.map((x, i) => `<li><span><strong>${esc(x.nom)}</strong><em>${euros(x.prix)}</em></span><button class="rond petit" data-a="prod-x" data-i="${i}" aria-label="Retirer ${esc(x.nom)}">${ico("poubelle")}</button></li>`).join("")}</ul>` : '<p class="meta">Aucun produit pour le moment. L\'onglet Boutique apparaîtra sur votre chaîne dès le premier.</p>'}<form class="produit">${champ("nom", "Nom du produit", "", 'required maxlength="60"')}${champ("prix", "Prix, en euros", "", 'type="number" min="0" step="0.01" required')}${champ("lien", "Lien vers la page de vente", "", 'type="url" required placeholder="https://"')}<p class="erreur" role="alert"></p><button class="bleu">Ajouter le produit</button></form>` : `<form class="reglage" data-id="${p.id}">${REGLAGES[p.id](r)}<div class="boutons fin-b"><button class="bleu">Enregistrer</button></div></form>`}
      ${p.id === "pubs" ? '<p class="meta">Aucune pub n\'est diffusée tant qu\'une régie publicitaire n\'est pas reliée au site.</p>' : ""}<hr><button class="texte-b" data-a="desactiver" data-id="${p.id}">Désactiver ${p.nom}</button></section>`
    : `<section class="rev"><h2>Revenus de la chaîne</h2><p class="gros-n">${euros(essai ? totalGains() : 0)}${essai ? " <small>simulés</small>" : ""}</p><p class="meta">${essai ? "De l'argent inventé pour tester. Activez une source, puis faites passer des jours dans Simulation." : "Les paiements ne sont pas encore reliés à YouVista : rien n'est encaissé pour l'instant."}</p><ul class="sources">${l.filter(p => p.id !== "marques").map(p => `<li>${ico(p.i)}<span>${p.nom}</span><b>${euros(essai && essai.gains[p.id] || 0)}</b></li>`).join("")}</ul></section>`}`;
}
const garderRev = () => { if (!essai) M.garder(); };
function enregistrerReglage(f) {
  const id = f.dataset.id, r = revenus()[id], d = new FormData(f);
  if (id === "dons") { const l = [...new Set(String(d.get("montants")).split(/[,;\s]+/).map(Number).filter(n => n >= 1 && n <= 500))].slice(0, 3); if (!l.length) return dire("Indiquez au moins un montant entre 1 et 500 €"); r.montants = l.join(", "); r.merci = String(d.get("merci")).trim(); }
  else for (const k of Object.keys(r)) r[k] = id === "pubs" ? d.has(k) : k === "min" || k === "prix" ? Number(d.get(k)) : String(d.get(k)).trim();
  garderRev(); refaire(); dire(essai ? "Réglages modifiés pour l'essai" : "Réglages enregistrés");
}
function ajouterProduit(f) { const d = new FormData(f); let u; try { u = new URL(d.get("lien")); } catch {} if (!u || u.protocol !== "https:") { $(".erreur", f).textContent = "Le lien doit commencer par https://"; return; } revenus().boutique.produits.push({ nom: String(d.get("nom")).trim(), prix: Number(d.get("prix")) || 0, lien: u.href }); garderRev(); refaire(); dire("Produit ajouté"); }
const actionsStudio = {
  periode: b => { periode = +b.dataset.id; refaire(); }, mesure: b => { mesure = b.dataset.id; $$(".kpis button").forEach(x => x.setAttribute("aria-selected", x === b)); tracer(); },
  activer: b => { const p = palier(b.dataset.id); if (!atteint(p, chiffres())) return; revenus()[p.id] = structuredClone(p.base); garderRev(); ongletRev = p.id; refaire(); if (essai) noterEssai(`« ${p.nom} » activé`), route.id === "simulation" && refaire(); dire(`${p.nom} : activé`, "Régler", () => aller("#/studio/revenus")); },
  rev: b => { ongletRev = b.dataset.id; if (route.id === "revenus") { refaire(); $(".rev-p [aria-pressed=true]").focus({ preventScroll: true }); } else aller("#/studio/revenus"); },
  desactiver: b => { const p = palier(b.dataset.id); confirmer(`Désactiver ${p.nom} ?`, "Vos réglages seront effacés. Pour le réactiver, il faudra remplir de nouveau ses conditions.", "Désactiver", () => { delete revenus()[p.id]; garderRev(); ongletRev = "apercu"; if (actives().length) refaire(); else aller("#/studio/paliers"); dire(`${p.nom} : désactivé`); }); },
  "prod-x": b => { revenus().boutique.produits.splice(+b.dataset.i, 1); garderRev(); refaire(); dire("Produit retiré"); },
  soutenir: b => { const c = b.dataset.id, q = b.dataset.quoi, r = revDe(c), nom = esc(CHAINES[c].nom), non = '<p class="meta">Les paiements ne sont pas encore ouverts sur YouVista. Aucun argent ne peut être envoyé pour l\'instant.</p><div class="boutons fin-b"><button class="bleu" data-a="fermer">J\'ai compris</button></div>';
    if (q === "dons") ouvrir(`Soutenir ${nom}`, `<div class="montants">${r.dons.montants.split(", ").map(m => `<span>${euros(Number(m))}</span>`).join("")}</div>${non}`, "petite"); else if (q === "supercom") ouvrir("Super commentaire", `<p class="b-texte">Votre commentaire est mis en avant sous la vidéo, à partir de ${euros(r.supercom.min)}.</p>${non}`, "petite"); else ouvrir(esc(r.club.nom), `<p class="gros-n">${euros(r.club.prix)} <small>par mois</small></p><ul class="avant">${r.club.avantages.split("\n").filter(Boolean).map(a => `<li>${ico("coche")}${esc(a)}</li>`).join("")}</ul>${non}`, "petite"); },
};
document.addEventListener("input", e => { if (!essai || !/^e-(abos|vues)$/.test(e.target.id)) return; const id = e.target.id; if (id === "e-abos") essai.abos = +e.target.value; else essai.vues = e.target.value ** 2; e.target.parentNode.querySelector("b").textContent = nombre(essai[id.slice(2)]); });
document.addEventListener("change", e => { if (essai && /^e-(abos|vues)$/.test(e.target.id)) { const id = e.target.id; guetter(); refaire(); $("#" + id).focus({ preventScroll: true }); } });
