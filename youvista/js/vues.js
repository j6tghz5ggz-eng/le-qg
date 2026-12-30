// Ce que chaque page affiche.
// Les pages personnelles, dans le menu de gauche sur ordinateur et dans « Vous » sur téléphone.
const LIENS_VOUS = [["historique", "histo", "Historique"], ["playlists", "liste", "Playlists"], ["studio", "creer", "Vos vidéos"], ["studio/stats", "stats", "Statistiques"], ["studio/paliers", "cadeau", "Monétisation"], ["l/tard", "tard", "À regarder plus tard"], ["l/aimees", "aime", "Vidéos « J'aime »"]];
let route = { nom: "", id: "", p: new URLSearchParams() }, filtre = "Tous", triChaine = "recent", filtreSuite = "Tous", filtresOuverts = false;
const vids = ids => ids.map(video).filter(Boolean);
const longues = () => VIDEOS.filter(v => !v.flash && listee(v)), flashs = () => VIDEOS.filter(v => v.flash && listee(v));
const avatar = (c, k = "") => CHAINES[c].moi ? `<span class="pastille ${k}" style="background:hsl(${CHAINES[c].teinte} 60% 45%)" aria-hidden="true">${esc([...CHAINES[c].nom][0] || "?").toUpperCase()}</span>` : `<img class="pastille ${k}" src="videos/${CHAINES[c].image}.jpg" alt="" loading="lazy">`;
const vues_ = v => pl(M.vues(v.id), "vue", "Aucune");
const abonnes = c => pl(M.nbAbos(c), "abonné");
const image = (v, k = "") => v.img ? `<img class="${k}" src="${esc(v.img)}" alt="" loading="lazy">` : `<span class="sans-image ${k}">${ico("play")}</span>`;
const lienDe = v => v.flash ? `#/flash/${v.id}` : `#/v/${v.id}`;
const puces = (l, actif, a) => `<div class="puces" role="group">${l.map(c => `<button data-a="${a}" data-id="${esc(c)}" aria-pressed="${c === actif}">${esc(c)}</button>`).join("")}</div>`;

function carte(v, { lien = lienDe(v), forme = "", ctx = "", num = 0, ici = false } = {}) {
  const h = M.e.histo.find(h => h.id === v.id), pc = h && v.duree ? Math.min(100, h.pos / v.duree * 100) : 0, c = CHAINES[v.chaine];
  return `<article class="carte ${forme}${ici ? " ici" : ""}" data-carte="${v.id}">${num ? `<span class="num">${ici ? ico("play") : num}</span>` : ""}
    <a class="vignette" href="${lien}" data-v="${v.id}" tabindex="-1" aria-hidden="true">${image(v, "halo")}${image(v)}${v.duree ? `<span class="duree">${duree(v.duree)}</span>` : ""}${pc > 2 ? `<span class="vu"><i style="width:${pc}%"></i></span>` : ""}</a>
    ${forme ? "" : `<a class="qui" href="#/c/${v.chaine}" tabindex="-1" aria-hidden="true">${avatar(v.chaine)}</a>`}
    <div class="infos"><h3><a href="${lien}"${ici ? ' aria-current="true"' : ""} title="${esc(v.titre)}">${esc(v.titre)}</a></h3>${forme === "res" ? `<p class="meta">${vues_(v)} • ${ilYa(v.le)}</p><a class="nom" href="#/c/${v.chaine}">${avatar(v.chaine, "s")}${esc(c.nom)}</a><p class="extrait">${esc(v.texte.split("\n")[0])}</p>` : `<a class="nom" href="#/c/${v.chaine}">${esc(c.nom)}</a><p class="meta">${vues_(v)} • ${ilYa(v.le)}</p>`}</div>
    <button class="rond petit pts" data-a="carte-menu" data-id="${v.id}" data-ctx="${ctx}" aria-label="Autres actions" aria-haspopup="menu">${ico("points")}</button></article>`;
}
const carteFlash = v => `<article class="flash" data-carte="${v.id}"><a href="#/flash/${v.id}" data-v="${v.id}" class="vignette">${image(v)}</a><div><h3><a href="#/flash/${v.id}">${esc(v.titre)}</a></h3><p class="meta">${vues_(v)}</p></div><button class="rond petit pts" data-a="carte-menu" data-id="${v.id}" data-ctx="" aria-label="Autres actions" aria-haspopup="menu">${ico("points")}</button></article>`;
const rayon = l => l.length ? `<section class="rayon"><h2>${ico("flash")}Flashs</h2><div class="rangee">${l.map(carteFlash).join("")}</div></section>` : "";
const grille = l => `<div class="grille">${l.map(v => carte(v)).join("")}</div>`;
const rien = (t, p, lien = "#/", mot = "Voir des vidéos", i = "abos") => `<div class="rien">${ico(i)}<h2>${t}</h2><p>${p}</p>${mot ? `<a class="blanc" href="${lien}">${mot}</a>` : ""}</div>`;
const CLOCHES = { toutes: ["clocheoui", "Toutes"], perso: ["cloche", "Personnalisées"], aucune: ["clochenon", "Aucune"] };
const btnAbo = c => {
  if (estMoi(c)) return `<span class="abo-zone boutons"><button class="gris" data-a="profil">Personnaliser la chaîne</button><a class="gris" href="#/studio">Gérer les vidéos</a></span>`;
  const k = Object.hasOwn(CLOCHES, M.e.cloches[c]) ? M.e.cloches[c] : "perso";
  return `<span class="abo-zone" data-abo="${c}">${M.e.abos.includes(c) ? `<button class="gris abonne" data-a="abo-menu" data-id="${c}" aria-haspopup="menu" aria-label="Abonné, notifications : ${CLOCHES[k][1]}">${ico(CLOCHES[k][0])}Abonné${ico("bas")}</button>` : `<button class="blanc sabonner" data-a="abo" data-id="${c}">S'abonner</button>`}</span>`;
};
function riche(t) {
  let r = "", d = 0;
  for (const m of t.matchAll(/(https?:\/\/[^\s<>"]+)|(#[\p{L}\p{N}_]+)|((?:\d+:)?\d{1,2}:\d{2})/gu)) {
    r += esc(t.slice(d, m.index)); d = m.index + m[0].length;
    r += m[1] ? `<a href="${esc(m[1])}" target="_blank" rel="noopener nofollow">${esc(m[1])}</a>` : m[2] ? `<a href="#/hashtag/${encodeURIComponent(m[2].slice(1))}">${esc(m[2])}</a>` : `<button class="lien" data-a="temps" data-t="${secondes(m[3])}">${m[3]}</button>`;
  }
  return r + esc(t.slice(d));
}
function chercher(q) {
  const mots = plat(q).split(/[^a-z0-9]+/).filter(Boolean).map(m => m.length > 3 ? m.replace(/[sx]$/, "") : m); if (!mots.length) return [];
  return VIDEOS.filter(listee).map(v => { const t = plat(v.titre), tout = [t, plat(CHAINES[v.chaine].nom), plat(v.cat), v.mots, plat(v.texte)].join(" "); return { v, n: mots.every(m => tout.includes(m)) ? 1 + mots.filter(m => t.includes(m)).length : 0 }; }).filter(x => x.n).sort((a, b) => b.n - a.n).map(x => x.v);
}
// Même catégorie et même chaîne d'abord ; ce qui a déjà été vu passe après.
function aSuivre(v) {
  const note = x => (x.cat === v.cat ? 3 : 0) + (x.chaine === v.chaine ? 2 : 0) + (M.e.abos.includes(x.chaine) ? 1 : 0) - (M.e.histo.some(h => h.id === x.id) ? 6 : 0);
  return longues().filter(x => x !== v && !masquee(x)).sort((a, b) => note(b) - note(a));
}
const masquee = v => M.e.masquees.includes(v.id) || M.e.chainesMasquees.includes(v.chaine);
const LISTES = { tard: { nom: "À regarder plus tard", ids: () => M.e.tard }, aimees: { nom: "Vidéos « J'aime »", ids: M.aimees } };
const prendreListe = id => Object.hasOwn(LISTES, id) ? { id, nom: LISTES[id].nom, v: LISTES[id].ids(), fixe: true } : M.liste(id) || listePublique(id);
const pile = p => { const v = vids(p.v); return `<article class="pile"><a href="${v[0] ? `#/v/${v[0].id}?l=${p.id}` : `#/l/${p.id}`}"><span class="couv">${v[0] ? image(v[0]) : ico("liste")}<b>${ico("liste")}${pl(v.length, "vidéo", "Aucune")}</b></span><strong>${esc(p.nom)}</strong></a><p class="meta">${p.pub ? "Publique" : "Privée"}</p><a class="meta" href="#/l/${p.id}">Afficher la playlist complète</a></article>`; };
const jourDe = t => { const j = d => new Date(d).setHours(0, 0, 0, 0), n = Math.round((j(Date.now()) - j(t)) / 864e5); return n < 1 ? "Aujourd'hui" : n === 1 ? "Hier" : n < 7 ? new Intl.DateTimeFormat("fr", { weekday: "long" }).format(t).replace(/^./, c => c.toUpperCase()) : new Intl.DateTimeFormat("fr", { day: "numeric", month: "long" }).format(t); };
const perdu = () => ["Page introuvable", rien("Cette page n'est pas disponible", "Le lien est peut-être incomplet, ou le contenu a été supprimé.", "#/", "Retour à l'accueil", "info")];
const suiteHtml = v => { const l = aSuivre(v), f = filtreSuite === "Tous" ? l : filtreSuite.startsWith("De ") ? l.filter(x => x.chaine === v.chaine) : l.filter(x => x.cat === v.cat); return f.map(x => carte(x, { forme: "mini" })).join("") || '<p class="meta">Aucune autre vidéo pour ce filtre.</p>'; };

// Flashs : les onglets et l'ordre de passage.
const ONGLETS_F = { vous: "Pour vous", abos: "Abonnements", tendances: "Tendances", neufs: "Nouveautés", aimes: "Aimés" };
let ongletFlash = "vous";
function listeFlashs() {
  const vus = new Set(M.e.histo.map(h => h.id)), chaud = v => M.vues(v.id) + 3 * M.nbAimes(v.id) + 2 * M.nbComs(v.id); let l = flashs().filter(v => !masquee(v) || v.id === route.id);
  if (ongletFlash === "abos") l = l.filter(v => M.e.abos.includes(v.chaine)); if (ongletFlash === "aimes") l = l.filter(v => M.e.avis[v.id] === 1);
  if (ongletFlash === "tendances") l.sort((a, b) => chaud(b) - chaud(a) || b.le - a.le); if (["neufs", "abos"].includes(ongletFlash)) l.sort((a, b) => b.le - a.le);
  if (ongletFlash === "vous") l.sort((a, b) => vus.has(a.id) - vus.has(b.id) || M.e.abos.includes(b.chaine) - M.e.abos.includes(a.chaine));
  const ici = route.id && video(route.id); return ici && ici.flash && regardable(ici) ? [ici, ...l.filter(v => v !== ici)] : l;
}
function pageFlash(v) {
  const e = !!v.embed, infos = `<div class="f-infos"><div><a href="#/c/${v.chaine}">${avatar(v.chaine, "p")}<b>@${CHAINES[v.chaine].at}</b></a>${estMoi(v.chaine) ? "" : btnAbo(v.chaine)}</div><p>${riche(v.titre)}</p>${v.texte ? `<button class="f-plus" data-a="f-desc" data-id="${v.id}">...plus</button>` : ""}</div>`;
  return `<section class="f-page${e ? " f-lien" : ""}" data-f="${v.id}"><div class="f-cadre">${e ? '<div class="f-embed"></div>' : `<video src="${esc(v.src)}"${v.img ? ` poster="${esc(v.img)}"` : ""} playsinline preload="none"></video><div class="bulle" aria-hidden="true"></div><div class="f-coeur" aria-hidden="true">${ico("coeur")}</div><div class="f-vite" aria-hidden="true">Vitesse x2</div><p class="f-st" aria-live="off"></p><div class="f-haut"><button class="rond f-lire" data-a="f-lire" aria-label="Lecture ou pause">${ico("pause")}</button><span class="f-vol"><button class="rond f-son" data-a="f-son" aria-label="Activer ou désactiver le son"></button><input type="range" min="0" max="1" step="0.05" aria-label="Volume"></span></div>`}${infos}${e ? "" : `<div class="f-tps" hidden></div><input class="f-temps" type="range" min="0" max="${v.duree || 1}" step="0.05" value="0" aria-label="Barre de progression">`}</div>
      <div class="f-actions">${btnF("aime", "coeurv", v)}${btnF("aimepas", "aime", v)}<button data-a="f-coms" data-id="${v.id}" aria-label="Commentaires"><i>${ico("com")}</i><span>${M.nbComs(v.id) || "0"}</span></button><button data-a="garder" data-id="${v.id}"><i>${ico("garder")}</i><span>Enregistrer</span></button><button data-a="partager" data-id="${v.id}"><i>${ico("partage")}</i><span>Partager</span></button><button data-a="carte-menu" data-id="${v.id}" data-ctx="flash" aria-label="Autres actions" aria-haspopup="menu"><i>${ico("points")}</i></button><a class="f-chaine" href="#/c/${v.chaine}?o=flashs" aria-label="Flashs de ${esc(CHAINES[v.chaine].nom)}">${avatar(v.chaine, "m")}</a></div></section>`;
}
// Description d'un Flash, dans le panneau.
const descFlash = v => `<h2>Description</h2><p class="f-d-titre">${riche(v.titre)}</p><dl class="f-chiffres"><div><dd>${court(M.nbAimes(v.id))}</dd><dt>J'aime</dt></div><div><dd>${court(M.vues(v.id))}</dd><dt>${M.vues(v.id) > 1 ? "vues" : "vue"}</dt></div><div><dd>${new Intl.DateTimeFormat("fr", { day: "numeric", month: "short" }).format(v.le)}</dd><dt>${new Date(v.le).getFullYear()}</dt></div></dl><div class="d-texte">${riche(v.texte) || '<span class="meta">Aucune description.</span>'}</div><a class="d-chaine" href="#/c/${v.chaine}?o=flashs">${avatar(v.chaine, "m")}<span><strong>${esc(CHAINES[v.chaine].nom)}</strong><em class="meta" data-nbabo="${v.chaine}">${abonnes(v.chaine)}</em></span></a>`;
// Onglets Tout / Vidéos / Flashs, dans les listes.
const ongletsTri = (base, o, posts) => `<nav class="puces" aria-label="Type de vidéo">${[["", "Tout"], ["videos", "Vidéos"], ["flashs", "Flashs"], ...(posts ? [["posts", "Posts"]] : [])].map(([k, t]) => `<a href="#/${base}${k ? "?o=" + k : ""}"${k === o ? ' aria-current="true"' : ""}>${t}</a>`).join("")}</nav>`;
const parType = (l, o) => o === "flashs" ? l.filter(v => v.flash) : o === "videos" ? l.filter(v => !v.flash) : l;

// Sur téléphone, « Abonnements » est un onglet de l'accueil.
const ongletsAccueil = () => `<nav class="puces sur-tel" aria-label="Accueil"><a href="#/">Accueil</a><a href="#/abonnements" aria-current="page">Abonnements</a></nav>`;

const vues = {
  ""() {
    let l = longues().filter(v => !masquee(v)); const cats = CATEGORIES.filter(c => l.some(v => v.cat === c));
    if (filtre === "Récemment mises en ligne") l = [...l].sort((a, b) => b.le - a.le); else if (filtre === "Déjà regardées") l = l.filter(v => M.vues(v.id)); else if (cats.includes(filtre)) l = l.filter(v => v.cat === filtre); else filtre = "Tous";
    const sp = filtre === "Tous" && videoSponso(), pub = filtre === "Tous" && pubDuJour(); if (sp) l = [sp, ...l.filter(v => v !== sp)];
    const c = l.map(v => v === sp ? `<div class="sponso">${carte(v)}<b>Sponsorisé</b></div>` : carte(v)); if (pub) c.splice(Math.min(2, c.length), 0, cartePub(pub)); if (filtre === "Tous") c.splice(Math.min(4, c.length), 0, rayon(flashs().filter(v => !masquee(v))));
    return ["", `<h1 class="invisible">Accueil</h1>${puces(["Tous", ...cats, "Récemment mises en ligne", "Déjà regardées"], filtre, "filtre").replace(">Tous</button>", '><span class="sur-pc">Tous</span><span class="sur-tel">Accueil</span></button><a class="sur-tel" href="#/abonnements">Abonnements</a><a class="sur-tel" href="#/explorer">Explorer</a>')}${l.length ? `<div class="grille">${c.join("")}</div>` : rien("Aucune vidéo ici", "Regardez quelques vidéos, elles apparaîtront ici.", "#/", "")}`];
  },
  recherche() {
    const q = (route.p.get("q") || "").trim(), type = route.p.get("type") || "", tri = route.p.get("tri") || "", date = route.p.get("date") || "", long = route.p.get("duree") || "", avec = route.p.get("avec") || "", P = { type, tri, date, duree: long, avec }; let l = chercher(q);
    const age = { jour: 1, semaine: 7, mois: 31, an: 366 }[date]; if (age > 0) l = l.filter(v => v.le > Date.now() - age * 864e5); const D = { court: [0, 240], moyen: [240, 1200.01], long: [1200.01, 1e9] }[long]; if (Array.isArray(D)) l = l.filter(v => v.duree >= D[0] && v.duree < D[1]); if (avec === "st") l = l.filter(v => v.st); if (avec === "cc") l = l.filter(v => v.licence === "cc");
    const ch = type && type !== "chaine" || date || long || avec ? [] : Object.keys(CHAINES).filter(c => q && plat(CHAINES[c].nom + " " + CHAINES[c].at).includes(plat(q)));
    if (type === "video") l = l.filter(v => !v.flash); if (type === "flash") l = l.filter(v => v.flash); if (type === "chaine") l = [];
    if (tri === "date") l.sort((a, b) => b.le - a.le); if (tri === "vues") l.sort((a, b) => M.vues(b.id) - M.vues(a.id));
    const f = (cle, val, t) => { const on = P[cle] === val, p = new URLSearchParams({ q, ...Object.fromEntries(Object.entries({ ...P, [cle]: on ? "" : val }).filter(([, x]) => x)) }); return `<a href="#/recherche?${esc(p)}"${on ? ' aria-current="true"' : ""}>${t}${on && val ? ico("croix") : ""}</a>`; };
    const lg = l.filter(v => !v.flash), fl = l.filter(v => v.flash);
    return [q || "Recherche", `<h1 class="invisible">Résultats pour ${esc(q)}</h1><div class="barre-f"><nav class="puces" aria-label="Type de résultat">${[["", "Tous"], ["video", "Vidéos"], ["flash", "Flashs"], ["chaine", "Chaînes"]].map(([k, t]) => `<a href="#/recherche?${esc(new URLSearchParams({ q, type: k, tri }))}"${k === type ? ' aria-current="true"' : ""}>${t}</a>`).join("")}</nav><button class="gris" data-a="filtres" aria-expanded="${filtresOuverts}">${ico("tri")}Filtres</button></div>
      <div class="filtres-r"${filtresOuverts ? "" : " hidden"}><div><h2>Type</h2>${f("type", "video", "Vidéos")}${f("type", "flash", "Flashs")}${f("type", "chaine", "Chaînes")}</div><div><h2>Date de mise en ligne</h2>${f("date", "jour", "Aujourd'hui")}${f("date", "semaine", "Cette semaine")}${f("date", "mois", "Ce mois-ci")}${f("date", "an", "Cette année")}</div><div><h2>Durée</h2>${f("duree", "court", "Moins de 4 minutes")}${f("duree", "moyen", "De 4 à 20 minutes")}${f("duree", "long", "Plus de 20 minutes")}</div><div><h2>Avec</h2>${f("avec", "st", "Sous-titres")}${f("avec", "cc", "Creative Commons")}</div><div><h2>Trier par</h2>${f("tri", "", "Pertinence")}${f("tri", "date", "Date de mise en ligne")}${f("tri", "vues", "Nombre de vues")}</div></div>
      ${ch.length + l.length ? `<div class="resultats">${ch.map(c => `<div class="res-chaine"><a href="#/c/${c}">${avatar(c, "g")}</a><div><h3><a href="#/c/${c}">${esc(CHAINES[c].nom)}</a></h3><p class="meta">@${CHAINES[c].at} • ${abonnes(c)}</p><p class="meta">${esc(CHAINES[c].texte)}</p></div>${btnAbo(c)}</div>`).join("")}${lg.slice(0, 2).map(v => carte(v, { forme: "res" })).join("")}${type === "flash" ? `<div class="grille-f">${fl.map(carteFlash).join("")}</div>` : rayon(fl)}${lg.slice(2).map(v => carte(v, { forme: "res" })).join("")}</div>` : rien("Aucun résultat trouvé", "Essayez d'autres mots clés ou supprimez les filtres de recherche.", "#/", "", "loupe")}`];
  },
  abonnements() {
    const c = M.e.abos.filter(c => CHAINES[c]), l = VIDEOS.filter(v => c.includes(v.chaine) && listee(v)).sort((a, b) => b.le - a.le);
    if (!c.length) return ["Abonnements", ongletsAccueil() + rien("Ne manquez aucune nouvelle vidéo", "Abonnez-vous à des chaînes pour retrouver leurs vidéos ici.", "#/", "Découvrir des chaînes")];
    const o = route.p.get("o") || "", P = c.flatMap(c => postsDe(c).map(p => ({ p, c }))).sort((a, b) => b.p.le - a.p.le);
    if (o === "posts") return ["Abonnements", `${ongletsAccueil()}${ongletsTri("abonnements", o, 1)}<h1>Posts</h1>${fluxPosts(P.slice(0, 60)) || '<p class="meta">Vos abonnements n\'ont pas encore publié de post.</p>'}`];
    return ["Abonnements", `${ongletsAccueil()}<div class="chaines">${c.map(c => `<a href="#/c/${c}">${avatar(c, "m")}<span>${esc(CHAINES[c].nom)}</span></a>`).join("")}</div>${ongletsTri("abonnements", o, 1)}<h1>Les plus récentes</h1>${route.p.get("o") === "flashs" ? parType(l, "flashs").length ? `<div class="grille-f">${parType(l, "flashs").map(carteFlash).join("")}</div>` : '<p class="meta">Vos abonnements n\'ont pas encore publié de Flash.</p>' : grille(parType(l, "videos")) + (route.p.get("o") ? "" : rayon(parType(l, "flashs")))}`];
  },
  historique() {
    const o = route.p.get("o") || "", l = M.e.histo.filter(h => video(h.id) && (!o || (o === "flashs") === !!video(h.id).flash)); let j = "";
    return ["Historique", `<h1>Historique des vidéos regardées</h1>${ongletsTri("historique", o)}<div class="histo"><div class="longue">${l.map(h => { const n = jourDe(h.le), t = n !== j ? `<h2>${n}</h2>` : ""; j = n; return t + carte(video(h.id), { forme: "res", ctx: "histo" }); }).join("") || '<p class="meta">Cette liste ne contient aucune vidéo.</p>'}</div>
      <aside><button class="ligne-b" data-a="vider"${l.length ? "" : " disabled"}>${ico("poubelle")}Effacer tout l'historique des vidéos regardées</button><button class="ligne-b" data-a="pause-histo">${ico(M.e.pauseHisto ? "play" : "pause")}${M.e.pauseHisto ? "Activer l'historique" : "Suspendre l'historique"}</button><button class="ligne-b" data-a="vider-r"${M.e.cherches.length ? "" : " disabled"}>${ico("loupe")}Effacer l'historique des recherches</button></aside></div>`];
  },
  playlists() { return ["Playlists", `<div class="tete"><h1>Playlists</h1><button class="gris" data-a="nouvelle">${ico("plus")}Nouvelle playlist</button></div><div class="grille">${[prendreListe("tard"), prendreListe("aimees"), ...M.e.listes].map(pile).join("")}</div>`]; },
  vous() {
    const invite = Reseau.actif && !Reseau.connecte(), prem = patron().premium.actif, miennes = VIDEOS.filter(v => estMoi(v.chaine)).sort((a, b) => b.le - a.le);
    const rang = (href, nom, sous, v, i, id) => `<article class="rang"><a href="${href}"><span class="couv">${v ? `${image(v, "halo")}${image(v)}` : ""}<i>${ico(i)}</i></span><span><strong>${esc(nom)}</strong><em class="meta">${sous}</em></span></a>${id ? `<button class="rond petit" data-a="rang-menu" data-id="${esc(id)}" aria-label="Autres actions pour ${esc(nom)}" aria-haspopup="menu">${ico("points")}</button>` : ""}</article>`;
    const liste = (p, i) => { const v = vids(p.v); return rang("#/l/" + p.id, p.nom, `${p.pub ? "Publique" : "Privée"} • ${pl(v.length, "vidéo", "Aucune")}`, v[0], i, p.id); };
    // Les Flashs regardés à la suite tiennent dans une seule carte.
    const suite = []; for (const v of vids(M.e.histo.map(h => h.id))) { const d = suite[suite.length - 1]; if (v.flash && d && d[0].flash) d.push(v); else suite.push([v]); }
    const histo = suite.slice(0, 12).map(g => g.length > 1 ? `<article class="carte etroite groupe-f"><a class="vignette" href="#/historique?o=flashs" tabindex="-1" aria-hidden="true">${g.slice(0, 3).map(v => image(v)).join("")}<i>${ico("flash")}</i></a><div class="infos"><h3><a href="#/historique?o=flashs">Flashs</a></h3><p class="meta">${g.length} vidéos regardées</p></div></article>` : carte(g[0], { forme: "etroite", ctx: "histo" })).join("");
    return ["Vous", `<div class="fiche moi-f">${avatar(M.e.actif, "xl")}<div><h1>${esc(moi().nom)}</h1><p class="meta">@${moi().at} • <span data-nbabo="${M.e.actif}">${abonnes(M.e.actif)}</span></p></div></div>
      <div class="boutons moi-b2">${invite ? `<button class="bleu" data-a="co" data-id="entrer">Se connecter</button><button class="gris" data-a="co" data-id="creer">Créer un compte</button>` : `<a class="blanc" href="#/c/${M.e.actif}">Afficher la chaîne</a>${prem ? `<a class="gris" href="#/premium">S'abonner à Premium</a>` : `<button class="gris" data-a="profil">Modifier le profil</button>`}`}<button class="gris sur-pc" data-a="${Reseau.actif ? "compte" : "comptes"}" aria-haspopup="menu">Comptes</button><a class="gris sur-pc" href="#/parametres">${ico("reglages")}Paramètres</a></div>
      <section class="bloc"><h2 class="titre-r"><a href="#/historique">Historique${ico("droite")}</a></h2>${histo ? `<div class="rangee">${histo}</div>` : '<p class="meta">Les vidéos que vous regardez s\'affichent ici.</p>'}</section>
      <section class="bloc"><div class="tete"><h2>Bibliothèque</h2><button class="rond petit" data-a="nouvelle" aria-label="Nouvelle playlist">${ico("plus")}</button></div><div class="rangs">${liste(prendreListe("aimees"), "aime")}${rang("#/studio", "Vos vidéos", pl(miennes.length, "vidéo", "Aucune"), miennes[0], "creer")}${liste(prendreListe("tard"), "tard")}${M.e.listes.map(l => liste(l, "liste")).join("")}</div></section>
      <section class="bloc"><h2>Plus</h2><nav class="raccourcis" aria-label="Vos pages">${[["abonnements", "abos", "Abonnements"], ["explorer", "explorer", "Explorer"], ["playlists", "liste", "Playlists"], ["temps", "tard", "Temps de visionnage"], ["studio/stats", "stats", "Statistiques"], ["studio/paliers", "cadeau", "Monétisation"], ...LIENS_SITE(), ["parametres", "reglages", "Paramètres"]].map(([h, i, t]) => `<a href="#/${h}">${ico(i)}<span>${t}</span></a>`).join("")}<button data-a="apparence" aria-haspopup="menu">${ico("theme")}<span>Apparence</span></button></nav></section>
      <p class="pied-v"><a href="#/infos/regles">Règles</a><a href="#/infos/confidentialite">Confidentialité</a><a href="#/infos/mentions">Mentions légales</a></p>`];
  },
  parametres() {
    const b = (a, i, t, d = "", x = "") => `<button class="reg" data-a="${a}" ${x}>${ico(i)}<span><strong>${t}</strong>${d ? `<em class="meta">${d}</em>` : ""}</span></button>`;
    const sw = (k, i, t, d) => `<button class="reg" data-a="regle" data-id="${k}" role="switch" aria-checked="${!!M.e[k]}">${ico(i)}<span><strong>${t}</strong><em class="meta">${d}</em></span><u class="bascule"></u></button>`, bloc = (t, l) => `<section class="regs"><h2>${t}</h2>${l}</section>`, masq = M.e.masquees.length + M.e.chainesMasquees.length;
    return ["Paramètres", `<div class="reglages-p"><h1>Paramètres</h1>
      ${bloc("Compte", b("profil", "crayon", "Modifier le profil", `${esc(moi().nom)}, @${moi().at}`) + (Reseau.connecte() ? b("co-sortir", "vous", "Se déconnecter") + b("co", "poubelle", "Supprimer mon compte", "Efface votre chaîne et vos données en ligne", 'data-id="fin"') : Reseau.actif ? b("co", "vous", "Se connecter", "", 'data-id="entrer"') + b("co", "plus", "Créer un compte", "", 'data-id="creer"') : b("comptes", "vous", "Changer de compte", "", 'aria-haspopup="menu"')))}
      ${bloc("Lecture", sw("auto", "suivant", "Lecture automatique", "Lance la vidéo suivante à la fin") + sw("flashAuto", "flash", "Défilement automatique des Flashs", "Passe au Flash suivant à la fin") + sw("soustitres", "st", "Sous-titres", "Les afficher quand la vidéo en propose") + sw("apercus", "play", "Aperçus sur l'accueil", "Les vidéos se lancent sans le son quand vous défilez"))}
      ${bloc("Historique", b("pause-histo", M.e.pauseHisto ? "play" : "pause", M.e.pauseHisto ? "Activer l'historique" : "Suspendre l'historique") + b("vider", "poubelle", "Effacer les vidéos regardées", "", M.e.histo.length ? "" : "disabled") + b("vider-r", "loupe", "Effacer les recherches", "", M.e.cherches.length ? "" : "disabled"))}
      ${bloc("Affichage", b("apparence", "theme", "Apparence", { appareil: "Thème de l'appareil", clair: "Thème clair" }[M.e.theme] || "Thème sombre", 'aria-haspopup="menu"') + (masq ? b("demasquer", "recharger", "Réafficher les vidéos masquées") : ""))}</div>`];
  },
  l() {
    const p = prendreListe(route.id); if (!p) return perdu(); const l = vids(p.v), a = l.filter(v => !v.flash);
    return [p.nom, `<div class="page-liste"><section class="panneau">${l[0] && l[0].img ? `<img class="flou" src="${esc(l[0].img)}" alt="">` : ""}<div class="couv">${l[0] ? image(l[0]) : ico("liste")}</div><h1>${esc(p.nom)}</h1><a href="#/c/${p.chaine || M.e.actif}">${esc(CHAINES[p.chaine || M.e.actif].nom)}</a><p>${pl(l.length, "vidéo", "Aucune")} • ${p.id === "file" ? "Pour cette visite" : p.pub ? "Publique" : "Privée"}</p>
      <div class="boutons">${a.length ? `<a class="blanc" href="#/v/${a[0].id}?l=${p.id}">${ico("play")}Tout lire</a><button class="gris" data-a="hasard" data-id="${p.id}">${ico("hasard")}Aléatoire</button>` : ""}${p.id === "file" && l.length ? `<button class="gris" data-a="file-vider">Vider</button>` : ""}${p.pub ? `<button class="rond gris-r" data-a="partager-l" data-id="${p.id}" aria-label="Copier le lien de la playlist">${ico("partage")}</button>` : ""}${p.fixe ? "" : `<button class="rond gris-r" data-a="liste-menu" data-id="${p.id}" aria-label="Menu Action" aria-haspopup="menu">${ico("points")}</button>`}</div></section>
      <div class="longue">${l.map((v, i) => carte(v, { forme: "num-l", num: i + 1, ctx: "liste:" + p.id, lien: v.flash ? lienDe(v) : `#/v/${v.id}?l=${p.id}` })).join("") || '<p class="meta">Cette playlist ne contient aucune vidéo.</p>'}</div></div>`];
  },
  c() {
    const c = Object.hasOwn(CHAINES, route.id) && CHAINES[route.id]; if (!c) return perdu();
    const tout = VIDEOS.filter(v => v.chaine === route.id && listee(v)), lg = tout.filter(v => !v.flash), fl = tout.filter(v => v.flash), P = postsDe(route.id), L = listesDe(route.id).filter(l => l.v.some(video)), plein = tout.length || P.length || L.length, o = route.p.get("o") || (plein ? "accueil" : "videos"), q = o === "recherche" ? route.p.get("q") || "" : "", trouve = q ? chercher(q).filter(v => v.chaine === route.id) : [];
    const tri = { recent: (a, b) => b.le - a.le, vues: (a, b) => M.vues(b.id) - M.vues(a.id), vieux: (a, b) => a.le - b.le }[triChaine], N = { recent: "Récentes", vues: "Populaires", vieux: "Anciennes" };
    const l = [...(o === "flashs" ? fl : lg)].sort(tri), ong = (k, t) => `<a href="#/c/${route.id}?o=${k}"${o === k ? ' aria-current="page"' : ""}>${t}</a>`;
    return [c.nom, `${c.moi ? `<div class="banniere" style="background:linear-gradient(120deg,hsl(${c.teinte} 60% 40%),hsl(${c.teinte + 60} 70% 50%))"></div>` : `<div class="banniere"><img src="videos/${c.image}.jpg" alt=""></div>`}
      <div class="fiche">${avatar(route.id, "xl")}<div><h1>${esc(c.nom)}</h1><p class="meta"><b>@${c.at}</b> • <span data-nbabo="${route.id}">${abonnes(route.id)}</span> • ${pl(tout.length, "vidéo", "Aucune")}</p><button class="a-propos" data-a="apropos" data-id="${route.id}"><span>${esc((c.texte || "En savoir plus sur cette chaîne").split("\n")[0])}</span><b>...plus</b></button>${contactPro(route.id)}<div class="boutons">${btnAbo(route.id)}${btnClub(route.id)}</div></div></div>
      <nav class="onglets" aria-label="Contenu de la chaîne">${plein ? ong("accueil", "Accueil") : ""}${lg.length || !fl.length ? ong("videos", "Vidéos") : ""}${fl.length ? ong("flashs", "Flashs") : ""}${L.length ? ong("playlists", "Playlists") : ""}${P.length || estMoi(route.id) ? ong("posts", "Posts") : ""}${produits(route.id).length ? ong("boutique", "Boutique") : ""}<form class="cherche-c" role="search">${ico("loupe")}<input type="search" placeholder="Rechercher" aria-label="Rechercher dans la chaîne" maxlength="80" value="${esc(q)}"></form></nav>
      ${o === "accueil" && plein ? accueilChaine(route.id, lg, fl) : o === "recherche" ? trouve.length ? `<div class="resultats">${trouve.map(v => carte(v, { forme: "res" })).join("")}</div>` : `<p class="meta vide-c">Aucune vidéo de cette chaîne ne correspond à « ${esc(q)} ».</p>` : o === "playlists" ? `<div class="grille">${L.map(l => pile({ ...l, pub: true })).join("")}</div>` : o === "posts" ? `${estMoi(route.id) ? `<button class="po-neuf" data-a="poster">${avatar(route.id, "m")}<span>Que voulez-vous partager ?</span></button>` : ""}${fluxPosts(P.map(p => ({ p, c: route.id }))) || '<p class="meta vide-c">Aucun post pour l\'instant.</p>'}` : o === "boutique" ? rayonBoutique(route.id) : l.length ? `<div class="puces">${Object.keys(N).map(k => `<button data-a="tri-chaine" data-id="${k}" aria-pressed="${k === triChaine}">${N[k]}</button>`).join("")}</div>${o === "flashs" ? `<div class="grille-f">${l.map(carteFlash).join("")}</div>` : grille(l)}` : estMoi(route.id) ? `<div class="rien">${ico("creer")}<h2>Créez du contenu sur n'importe quel appareil</h2><p>Les vidéos que vous mettez en ligne s'affichent ici.</p><button class="blanc" data-a="publier">Mettre en ligne une vidéo</button></div>` : rien("Cette chaîne ne propose aucun contenu", "", "#/", "")}`];
  },
  studio: () => pageStudio(),
  flash() {
    const l = listeFlashs(); if (route.id && !l.some(v => v.id === route.id)) return perdu();
    const tete = `<h1 class="invisible">Flashs</h1><nav class="f-onglets" aria-label="Flashs">${Object.entries(ONGLETS_F).map(([k, t]) => `<button data-a="f-onglet" data-id="${k}"${k === ongletFlash ? ' aria-current="page"' : ""}>${t}</button>`).join("")}</nav>`;
    if (!l.length) return ["Flashs", `${tete}<div class="f-vide">${ongletFlash === "abos" ? rien("Aucun Flash de vos abonnements", "Abonnez-vous à des chaînes qui publient des Flashs pour les voir ici.", "", "", "flash") : ongletFlash === "aimes" ? rien("Aucun Flash aimé", "Touchez deux fois un Flash pour l'aimer, il s'affichera ici.", "", "", "flash") : rien("Aucun Flash pour l'instant", "Mettez en ligne une vidéo verticale pour lancer les Flashs.", "", "", "flash")}</div>`];
    return [l[0].titre, `${tete}<div class="defile" tabindex="0" aria-label="Flashs, utilisez les flèches haut et bas">${l.map(pageFlash).join("")}<section class="f-page f-fin"><div class="rien">${ico("coche")}<h2>Vous avez tout vu</h2><p>De nouveaux Flashs arriveront ici.</p><button class="blanc" data-a="f-debut">Revoir depuis le début</button></div></section></div><div class="f-nav"><button class="rond" data-a="f-prec" aria-label="Flash précédent">${ico("haut")}</button><button class="rond" data-a="f-suiv" aria-label="Flash suivant">${ico("bas")}</button></div><aside class="tiroir" aria-label="Détails du Flash" hidden></aside>`];
  },
  v() {
    const v = video(route.id); if (!v || !regardable(v)) return perdu(); const p = prendreListe(route.p.get("l") || "") || (file.includes(v.id) ? prendreListe("file") : null), clip = clipDe(v), c = CHAINES[v.chaine];
    if (!["Tous", "De " + c.nom, "Similaires"].includes(filtreSuite)) filtreSuite = "Tous";
    return [v.titre, `<div class="regarder"><div class="scene"></div>
      <div class="detail">${clip ? `<p class="clip-b">${ico("clip")}<span>Clip de ${duree(clip.d)} à ${duree(clip.f)}</span><button class="lien" data-a="clip-fin">Regarder la vidéo entière</button></p>` : ""}${visDe(v) !== "public" || v.promo ? `<p class="marques-v">${visDe(v) !== "public" ? `<span>${VISIBILITES[visDe(v)][0].replace("Programmer", "Programmée")}</span>` : ""}${v.promo ? "<span>Communication commerciale</span>" : ""}</p>` : ""}<h1>${esc(v.titre)}</h1>
        <div class="barre"><a class="auteur" href="#/c/${v.chaine}">${avatar(v.chaine)}<span><strong>${esc(c.nom)}</strong><em data-nbabo="${v.chaine}">${abonnes(v.chaine)}</em></span></a>${btnClub(v.chaine)}${btnAbo(v.chaine)}
          <div class="boutons actions"><span class="duo">${btnAime(v)}</span><button class="gris" data-a="partager" data-id="${v.id}">${ico("partage")}Partager</button>${revDe(v.chaine).dons ? `<button class="gris" data-a="soutenir" data-id="${v.chaine}" data-quoi="dons">${ico("don")}Soutenir</button>` : ""}<button class="gris" data-a="garder" data-id="${v.id}">${ico("garder")}Enregistrer</button>${!v.embed && v.duree >= 10 && visDe(v) !== "prive" ? `<button class="gris" data-a="clip" data-id="${v.id}">${ico("clip")}Clip</button>` : ""}<button class="rond gris-r" data-a="carte-menu" data-id="${v.id}" data-ctx="page" aria-label="Autres actions" aria-haspopup="menu">${ico("points")}</button></div></div>
        <div class="desc" data-a="desc"><p class="d-tete"><b class="nb-vues">${vues_(v)}</b> <b class="court">${ilYa(v.le)}</b><b class="exact">${new Intl.DateTimeFormat("fr", { day: "numeric", month: "short", year: "numeric" }).format(v.le)}</b> <a href="#/" data-a="cat" data-id="${v.cat}">#${v.cat}</a></p><div class="d-texte">${riche(v.texte) || "Aucune description n'a été ajoutée à cette vidéo."}</div>${v.langue || v.licence ? `<p class="meta">${[v.langue && "Langue : " + esc(v.langue), v.licence === "cc" && "Licence Creative Commons, réutilisation autorisée"].filter(Boolean).join("<br>")}</p>` : ""}
          <div class="d-plus">${reperes(v)}<a class="d-chaine" href="#/c/${v.chaine}">${avatar(v.chaine, "m")}<span><strong>${esc(c.nom)}</strong><em class="meta" data-nbabo="${v.chaine}">${abonnes(v.chaine)}</em></span></a><div class="boutons"><a class="contour" href="#/c/${v.chaine}">${ico("abos")}Vidéos</a></div></div><button class="lien d-bouton" data-a="desc-b" aria-expanded="false">...plus</button></div>
        <section class="coms" data-coms="${v.id}" aria-label="Commentaires"></section></div>
      <aside class="suite">${fileHtml(v, p)}${puces(["Tous", "De " + c.nom, "Similaires"], filtreSuite, "filtre-suite")}<div class="suite-l">${suiteHtml(v)}</div></aside></div>`];
  },
};
const mo = o => o > 1e9 ? (o / 1e9).toFixed(1).replace(".", ",") + " Go" : o > 1e6 ? Math.round(o / 1e6) + " Mo" : Math.max(o ? 1 : 0, Math.round(o / 1e3)) + " Ko";
const btnAime = v => { const a = M.e.avis[v.id]; return `<button class="gris" data-a="aime" data-id="${v.id}" aria-pressed="${a === 1}" aria-label="J'aime cette vidéo">${ico("aime")}<span>${M.nbAimes(v.id) ? court(M.nbAimes(v.id)) : "J'aime"}</span></button><button class="gris non" data-a="aimepas" data-id="${v.id}" aria-pressed="${a === -1}" aria-label="Je n'aime pas cette vidéo">${ico("aime")}</button>`; };
function btnF(a, i, v) { const n = a === "aime" ? 1 : -1, o = M.e.avis[v.id] === n; return `<button data-a="${a}" data-id="${v.id}" class="${n < 0 ? "non" : ""}" aria-pressed="${o}" aria-label="${n > 0 ? "J'aime" : "Je n'aime pas"}"><i>${ico(i)}</i><span>${n > 0 ? (M.nbAimes(v.id) ? court(M.nbAimes(v.id)) : "J'aime") : "Je n'aime pas"}</span></button>`; }

// Commentaires.
let triComs = "top", editeur = null, repOuvertes = new Set();
const ecrire = (k, { val = "", mot = "Ajouter un commentaire", ph = "Ajoutez un commentaire...", rep = "", ouvert = false } = {}) => `<form class="ecrire${ouvert ? " actif" : ""}" data-genre="${k}" data-c="${rep}">${avatar(M.e.actif, k === "neuf" ? "" : "p")}<div><textarea rows="1" maxlength="2000" aria-label="${ph}" placeholder="${ph}">${esc(val)}</textarea><div class="boutons"><button type="button" class="texte-b" data-a="com-annuler">Annuler</button><button class="bleu" disabled>${mot}</button></div></div></form>`;
function unCom(c, vid, parent) {
  const v = video(vid) || { chaine: (trouverPost(vid) || {}).c }, k = parent ? parent.id + "/" + c.id : c.id;
  const par = Object.hasOwn(CHAINES, c.par || "") ? c.par : "moi", qui = CHAINES[par], av = M.avCom(c);
  if (editeur && editeur.k === k && editeur.g === "modif") return ecrire("modif", { val: c.t, mot: "Enregistrer", rep: k, ouvert: true });
  return `<article class="com" data-k="${k}">${avatar(par, parent ? "p" : "")}<div class="c-corps">${c.epin ? `<p class="epin">${ico("epingle")}Épinglé par @${CHAINES[v.chaine].at}</p>` : ""}<p class="c-qui"><b${v && v.chaine === par ? ' class="auteur-v"' : ""}>@${qui.at}</b> <span>${ilYa(c.le)}${c.mod ? " (modifié)" : ""}</span></p><p class="c-texte">${riche(c.t)}</p>
    <div class="c-act"><button class="rond petit" data-a="com-aime" data-k="${k}" aria-pressed="${av === 1}" aria-label="J'aime ce commentaire">${ico("aime")}</button><span>${M.nbAimesCom(c) || ""}</span><button class="rond petit non" data-a="com-aimepas" data-k="${k}" aria-pressed="${av === -1}" aria-label="Je n'aime pas ce commentaire">${ico("aime")}</button><button class="texte-b" data-a="com-rep" data-k="${k}">Répondre</button></div>
    ${editeur && editeur.k === k && editeur.g === "rep" ? ecrire("rep", { val: parent ? `@${qui.at} ` : "", mot: "Répondre", ph: "Ajoutez une réponse...", rep: k, ouvert: true }) : ""}
    ${!parent && c.r && c.r.length ? `<button class="bleu-t" data-a="com-voir" data-k="${c.id}" aria-expanded="${repOuvertes.has(c.id)}">${ico(repOuvertes.has(c.id) ? "haut" : "bas")}${c.r.length} réponse${c.r.length > 1 ? "s" : ""}</button>${repOuvertes.has(c.id) ? c.r.map(r => unCom(r, vid, c)).join("") : ""}` : ""}</div>
    <button class="rond petit pts" data-a="com-menu" data-k="${k}" aria-label="Menu Action" aria-haspopup="menu">${ico("points")}</button></article>`;
}
function rendreComs() {
  const s = $("[data-coms]"); if (!s) return; const id = s.dataset.coms, sujet = video(id) || {}, n = M.nbComs(id);
  const l = [...M.coms(id)].sort((a, b) => !!b.epin - !!a.epin || (triComs === "top" ? M.nbAimesCom(b) - M.nbAimesCom(a) || (b.r || []).length - (a.r || []).length : 0) || b.le - a.le);
  Reseau.syncComs(id); Reseau.lireComs(id); if (sujet.sansCom) { s.innerHTML = '<p class="meta coms-off">Les commentaires sont désactivés.</p>'; return; }
  s.innerHTML = `<div class="c-tete"><h2>${n ? `${n} commentaire${n > 1 ? "s" : ""}` : "0 commentaire"}</h2><button class="texte-b" data-a="com-tri" aria-haspopup="menu">${ico("tri")}Trier par</button>${sujet.chaine && revDe(sujet.chaine).supercom ? `<button class="texte-b" data-a="soutenir" data-quoi="supercom" data-id="${sujet.chaine}">${ico("supercom")}Super commentaire</button>` : ""}</div>${ecrire("neuf")}${Reseau.actif && !sujet.taille ? "" : '<p class="meta local">Vos commentaires sont visibles uniquement sur cet appareil pour l\'instant.</p>'}${l.map(c => unCom(c, id)).join("")}`;
  const b = $('.f-actions [data-a="f-coms"][data-id="' + id + '"] span'); if (b) b.textContent = n;
  const t = $(".ecrire.actif textarea", s); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); grandir(t); }
}
const grandir = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; $(".bleu", t.form).disabled = !t.value.trim(); };
