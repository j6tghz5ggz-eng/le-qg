const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plat = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
const M = Memoire, page = $("#contenu");
let lecteur = null, filtre = "Tout", route = { nom: "", id: "", p: new URLSearchParams() };

const vids = ids => ids.map(video).filter(Boolean);
const pastille = c => `<img class="pastille" src="videos/${CHAINES[c].image}.jpg" alt="" loading="lazy">`;
const nb = n => n ? `${n} vidéo${n > 1 ? "s" : ""}` : "Aucune vidéo";
function ilYa(t) {
  const m = Math.round((Date.now() - t) / 6e4), f = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });
  return m < 1 ? "à l'instant" : m < 60 ? f.format(-m, "minute") : m < 1440 ? f.format(-Math.round(m / 60), "hour") : f.format(-Math.round(m / 1440), "day");
}
function carte(v, { lien = `#/v/${v.id}`, forme = "", oter = "", ici = false } = {}) {
  const h = M.e.histo.find(h => h.id === v.id), pc = h ? Math.min(100, h.pos / v.duree * 100) : 0;
  return `<article class="carte ${forme}${ici ? " ici" : ""}">
    <a class="vignette" href="${lien}" data-v="${v.id}" tabindex="-1" aria-hidden="true"><img class="halo" src="videos/${v.id}.jpg" alt="" loading="lazy"><img src="videos/${v.id}.jpg" alt="" width="640" height="360" loading="lazy"><span class="duree">${duree(v.duree)}</span>${pc > 2 ? `<span class="vu" style="width:${pc}%"></span>` : ""}</a>
    ${forme ? "" : `<a class="qui" href="#/c/${v.chaine}" tabindex="-1" aria-hidden="true">${pastille(v.chaine)}</a>`}
    <div class="infos"><h3><a href="${lien}"${ici ? ' aria-current="true"' : ""}>${v.titre}</a></h3><a class="nom" href="#/c/${v.chaine}">${CHAINES[v.chaine].nom}</a></div>
    ${oter ? `<button class="rond petit" data-a="${oter}" data-id="${v.id}" aria-label="Retirer « ${v.titre} »">${ico("croix")}</button>` : `<button class="rond petit" data-a="garder" data-id="${v.id}" aria-label="Enregistrer « ${v.titre} »">${ico("garder")}</button>`}
  </article>`;
}
const grille = l => `<div class="grille">${l.map(v => carte(v)).join("")}</div>`;
const rien = (t, p, lien = "#/", mot = "Voir les vidéos") => `<div class="rien"><h2>${t}</h2><p>${p}</p><a class="plein-btn" href="${lien}">${mot}</a></div>`;
const btnAbo = c => { const o = M.e.abos.includes(c); return `<button class="${o ? "calme" : "plein-btn"} abo" data-a="abo" data-id="${c}" aria-pressed="${o}">${o ? "Abonné" : "S'abonner"}</button>`; };

function chercher(q) {
  const mots = plat(q).split(/\s+/).filter(Boolean); if (!mots.length) return [];
  return VIDEOS.map(v => {
    const t = plat(v.titre), tout = [t, plat(CHAINES[v.chaine].nom), plat(v.cat), v.mots, plat(v.texte)].join(" ");
    return { v, n: mots.every(m => tout.includes(m)) ? 1 + mots.filter(m => t.includes(m)).length : 0 };
  }).filter(x => x.n).sort((a, b) => b.n - a.n).map(x => x.v);
}
// Même chaîne et même catégorie d'abord ; ce qui a déjà été vu passe après.
function aSuivre(v) {
  const note = x => (x.cat === v.cat ? 3 : 0) + (x.chaine === v.chaine ? 2 : 0) + (M.e.abos.includes(x.chaine) ? 1 : 0) - (M.e.histo.some(h => h.id === x.id) ? 6 : 0);
  return VIDEOS.filter(x => x !== v).sort((a, b) => note(b) - note(a));
}
const LISTES = { tard: { nom: "À regarder plus tard", ids: () => M.e.tard }, aimees: { nom: "Vidéos aimées", ids: M.aimees } };
const prendreListe = id => Object.hasOwn(LISTES, id) ? { id, nom: LISTES[id].nom, v: LISTES[id].ids(), fixe: true } : M.liste(id);

const vues = {
  ""() {
    const l = filtre === "Tout" ? VIDEOS : VIDEOS.filter(v => v.cat === filtre);
    return ["", `<h1 class="invisible">Accueil</h1><div class="filtres" role="group" aria-label="Catégories">${["Tout", ...CATEGORIES].map(c => `<button data-a="filtre" data-id="${c}" aria-pressed="${c === filtre}">${c}</button>`).join("")}</div>${grille(l)}`];
  },
  recherche() {
    const q = (route.p.get("q") || "").trim(), l = chercher(q);
    return [q ? `${q} : recherche` : "Recherche", l.length ? `<h1>Résultats pour « ${esc(q)} »</h1><div class="longue">${l.map(v => carte(v, { forme: "couchee" })).join("")}</div>`
      : rien(q ? `Aucun résultat pour « ${esc(q)} »` : "Que veux-tu regarder ?", "Essaie un mot plus simple, comme « espace », « jeux » ou « détente ».")];
  },
  abonnements() {
    const l = VIDEOS.filter(v => M.e.abos.includes(v.chaine));
    return ["Abonnements", l.length ? `<h1>Abonnements</h1><div class="chaines">${M.e.abos.filter(c => CHAINES[c]).map(c => `<a href="#/c/${c}">${pastille(c)}<span>${CHAINES[c].nom}</span></a>`).join("")}</div>${grille(l)}`
      : rien("Aucun abonnement", "Abonne-toi à une chaîne pour retrouver ses vidéos ici.", "#/", "Trouver des chaînes")];
  },
  historique() {
    const l = M.e.histo.filter(h => video(h.id));
    return ["Historique", l.length ? `<div class="tete"><h1>Historique</h1><button class="calme" data-a="vider">Tout effacer</button></div><div class="longue">${l.map(h => carte(video(h.id), { forme: "couchee", oter: "oublier" })).join("")}</div>`
      : rien("Ton historique est vide", "Les vidéos que tu regardes s'afficheront ici.")];
  },
  bibliotheque() {
    const l = [prendreListe("tard"), prendreListe("aimees"), ...M.e.listes];
    return ["Bibliothèque", `<div class="tete"><h1>Bibliothèque</h1><button class="plein-btn" data-a="nouvelle">Créer une playlist</button></div><div class="grille">${l.map(p => { const v = vids(p.v); return `<a class="pile" href="#/l/${p.id}"><span class="couv">${v[0] ? `<img src="videos/${v[0].id}.jpg" alt="">` : ico("liste")}</span><strong>${esc(p.nom)}</strong><span>${nb(v.length)}</span></a>`; }).join("")}</div>`];
  },
  l() {
    const p = prendreListe(route.id); if (!p) return perdu();
    const l = vids(p.v);
    return [p.nom, `<div class="tete"><div><h1>${esc(p.nom)}</h1><p>${nb(l.length)}</p></div><div class="boutons">${l.length ? `<a class="plein-btn" href="#/v/${l[0].id}?l=${p.id}">Tout lire</a>` : ""}${p.fixe ? "" : `<button class="calme" data-a="suppr-liste" data-id="${p.id}">Supprimer</button>`}</div></div>${l.length ? `<div class="longue">${l.map(v => carte(v, { forme: "couchee", oter: "oter", lien: `#/v/${v.id}?l=${p.id}` })).join("")}</div>`
      : rien("Rien ici pour l'instant", route.id === "aimees" ? "Appuie sur « J'aime » sous une vidéo pour la retrouver ici." : "Appuie sur « Enregistrer » sous une vidéo pour l'ajouter.")}`];
  },
  c() {
    const c = Object.hasOwn(CHAINES, route.id) && CHAINES[route.id]; if (!c) return perdu();
    const l = VIDEOS.filter(v => v.chaine === route.id);
    return [c.nom, `<div class="banniere"><img src="videos/${c.image}.jpg" alt=""></div><div class="fiche">${pastille(route.id)}<div><h1>${c.nom}</h1><p>${c.texte}</p><p>${nb(l.length)}</p></div>${btnAbo(route.id)}</div>${grille(l)}`];
  },
  v() {
    const v = video(route.id); if (!v) return perdu();
    const p = prendreListe(route.p.get("l") || ""), a = M.e.avis[v.id];
    return [v.titre, `<div class="regarder"><div class="scene"></div>
      <div class="detail"><h1>${v.titre}</h1>
        <div class="barre"><a class="auteur" href="#/c/${v.chaine}">${pastille(v.chaine)}<strong>${CHAINES[v.chaine].nom}</strong></a>${btnAbo(v.chaine)}
          <div class="boutons"><span class="duo"><button class="calme" data-a="aime" data-id="${v.id}" aria-pressed="${a === 1}">${ico("aime")}J'aime</button><button class="calme non" data-a="aimepas" data-id="${v.id}" aria-pressed="${a === -1}" aria-label="Je n'aime pas">${ico("aime")}</button></span>
          <button class="calme" data-a="partager" data-id="${v.id}">${ico("partage")}Partager</button><button class="calme" data-a="garder" data-id="${v.id}">${ico("garder")}Enregistrer</button></div></div>
        <div class="desc"><p>${v.texte}</p><a href="#/" data-a="cat" data-id="${v.cat}">Voir plus de vidéos ${v.cat}</a></div>
        <section class="coms" aria-label="Commentaires"></section></div>
      <aside class="suite">${p ? `<h2>${esc(p.nom)}</h2><div class="file">${vids(p.v).map(x => carte(x, { forme: "mini", lien: `#/v/${x.id}?l=${p.id}`, ici: x === v })).join("")}</div>` : ""}
        <div class="tete"><h2>À suivre</h2><label class="inter"><input type="checkbox" role="switch" data-a="auto"${M.e.auto ? " checked" : ""}>Lecture auto</label></div>
        ${aSuivre(v).map(x => carte(x, { forme: "mini" })).join("")}</aside></div>`];
  },
};
const perdu = () => ["Page introuvable", rien("Cette page n'existe pas", "Le lien est peut-être incomplet, ou la playlist a été supprimée.", "#/", "Retour à l'accueil")];

function commentaires() {
  const s = $(".coms"), l = M.e.com[route.id] || []; if (!s) return;
  s.innerHTML = `<h2>${l.length ? `${l.length} commentaire${l.length > 1 ? "s" : ""}` : "Commentaires"}</h2><p class="note">Pour l'instant, tes commentaires sont visibles seulement sur cet appareil.</p>
  <form class="ecrire"><textarea rows="1" maxlength="1000" aria-label="Ton commentaire" placeholder="Écris un commentaire"></textarea><button class="plein-btn" disabled>Publier</button></form>
  ${l.map(c => `<article class="com"><div><strong>Toi</strong> <time>${ilYa(c.le)}</time><p>${esc(c.t)}</p></div><button class="rond petit" data-a="decom" data-id="${c.id}" aria-label="Supprimer ce commentaire">${ico("poubelle")}</button></article>`).join("")}`;
}
function menus() {
  const P = [["", "accueil", "Accueil"], ["abonnements", "abos", "Abonnements"], ["historique", "histo", "Historique"], ["bibliotheque", "biblio", "Bibliothèque"]];
  const lien = ([h, i, t]) => { const ici = location.hash.replace(/^#\/?/, "").split("?")[0] === h; return `<a href="#/${h}"${ici ? ' aria-current="page"' : ""}>${ico(i)}<span>${t}</span></a>`; };
  $(".bas").innerHTML = P.map(lien).join("");
  $(".cote").innerHTML = P.map(lien).join("") + '<div class="plus">' + [["l/tard", "tard", "À regarder plus tard"], ["l/aimees", "aime", "Vidéos aimées"]].map(lien).join("")
    + (M.e.abos.length ? `<h2>Tes chaînes</h2>${M.e.abos.filter(c => CHAINES[c]).map(c => `<a href="#/c/${c}">${pastille(c)}<span>${CHAINES[c].nom}</span></a>`).join("")}` : "") + "</div>";
}
const lire = () => { const [ch, q] = location.hash.replace(/^#\/?/, "").split("?"), [nom, id = ""] = ch.split("/"); return { nom, id, p: new URLSearchParams(q) }; };

const hauteurs = new Map(); let clic = false, adresse = location.hash;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function afficher(neuf) {
  if (lecteur) { lecteur.fermer(); lecteur = null; }
  route = lire(); const [titre, html] = (Object.hasOwn(vues, route.nom) ? vues[route.nom] : perdu)();
  document.title = titre ? `${titre} | YouVista` : "YouVista"; page.innerHTML = html; page.dataset.page = route.nom; menus();
  $("#q").value = route.nom === "recherche" ? route.p.get("q") || "" : "";
  if (route.nom === "v" && video(route.id)) {
    commentaires(); const v = video(route.id), p = prendreListe(route.p.get("l") || ""), l = p ? vids(p.v) : [], i = l.indexOf(v);
    const n = i >= 0 ? l[i + 1] : aSuivre(v)[0], vers = i >= 0 ? `?l=${p.id}` : "";
    lecteur = creerLecteur($(".scene"), v, { suivante: n, versSuivante() { const s = n || aSuivre(v)[0]; aller(`#/v/${s.id}${n ? vers : ""}`); }, surLarge() { $(".regarder").classList.toggle("large"); } });
  }
  if (neuf) { page.focus({ preventScroll: true }); scrollTo(0, clic ? 0 : hauteurs.get(location.hash) || 0); }
  clic = false;
}
const aller = h => { clic = true; if (location.hash === h) afficher(true); else location.hash = h; };
const refaire = () => { const y = scrollY; afficher(false); scrollTo(0, y); };
addEventListener("scroll", () => { if (location.hash === adresse) hauteurs.set(adresse, scrollY); }, { passive: true });
addEventListener("hashchange", () => { fermerIdees(); adresse = location.hash; afficher(true); });

let tt; function dire(t) { const b = $(".toast"); b.textContent = t; b.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => b.classList.remove("on"), 2800); }
const boite = $(".boite");
function ouvrirGarder(id) {
  boite.innerHTML = `<h2 id="boite-titre">${id ? "Enregistrer dans" : "Créer une playlist"}</h2>${id ? `<div class="choix">${[{ id: "tard", nom: LISTES.tard.nom, v: M.e.tard }, ...M.e.listes].map(l => `<label><input type="checkbox" data-liste="${l.id}" data-id="${id}"${l.v.includes(id) ? " checked" : ""}>${esc(l.nom)}</label>`).join("")}</div>` : ""}
  <form class="creer" data-id="${id || ""}"><input required maxlength="60" placeholder="Nom de la playlist" aria-label="Nom de la nouvelle playlist"><button class="calme">Créer</button></form><button class="plein-btn" data-a="fermer">${id ? "Terminé" : "Annuler"}</button>`;
  if (!boite.open) boite.showModal();
}
function confirmer(q, mot, f) {
  boite.innerHTML = `<h2 id="boite-titre">${q}</h2><div class="boutons"><button class="calme" data-a="fermer">Annuler</button><button class="plein-btn" data-a="oui">${mot}</button></div>`;
  boite._oui = f; boite.showModal();
}
function theme(t) { document.documentElement.dataset.theme = t; $('meta[name="theme-color"]').content = t === "clair" ? "#FAF8FF" : "#0F0B1A"; }
const presse = b => { const a = M.e.avis[b.dataset.id]; $('[data-a="aime"]').setAttribute("aria-pressed", a === 1); $('[data-a="aimepas"]').setAttribute("aria-pressed", a === -1); };

const actions = {
  passer: (b, e) => { e.preventDefault(); page.focus(); },
  menu: () => { M.regler("etroit", document.body.classList.toggle("etroit")); },
  loupe: () => { document.body.classList.add("cherche"); $("#q").focus(); },
  theme: () => { const t = M.e.theme === "clair" ? "sombre" : "clair"; M.regler("theme", t); theme(t); },
  filtre: b => { filtre = b.dataset.id; refaire(); $(`.filtres [data-id="${filtre}"]`).focus(); },
  cat: b => { filtre = b.dataset.id; },
  abo: b => { const c = b.dataset.id, o = M.abo(c); b.outerHTML = btnAbo(c); $(`.abo[data-id="${c}"]`).focus(); menus(); dire(o ? `Abonné à ${CHAINES[c].nom}` : `Désabonné de ${CHAINES[c].nom}`); },
  aime: b => { dire(M.avis(b.dataset.id, 1) ? "Ajoutée aux vidéos aimées" : "Retirée des vidéos aimées"); presse(b); },
  aimepas: b => { M.avis(b.dataset.id, -1); presse(b); },
  garder: b => ouvrirGarder(b.dataset.id), nouvelle: () => ouvrirGarder(), fermer: () => boite.close(),
  oui: () => { boite.close(); boite._oui(); },
  oublier: b => { M.oublier(b.dataset.id); refaire(); dire("Retirée de l'historique"); },
  vider: () => confirmer("Effacer tout l'historique ?", "Tout effacer", () => { M.oublier(); refaire(); dire("Historique effacé"); }),
  oter: b => { const id = b.dataset.id; if (route.id === "tard") M.tard(id); else if (route.id === "aimees") M.avis(id, 1); else M.dansListe(route.id, id); refaire(); dire("Vidéo retirée"); },
  "suppr-liste": b => confirmer("Supprimer cette playlist ?", "Supprimer", () => { M.supprimerListe(b.dataset.id); aller("#/bibliotheque"); dire("Playlist supprimée"); }),
  decom: b => { M.decommenter(route.id, b.dataset.id); commentaires(); dire("Commentaire supprimé"); },
  async partager(b) {
    const url = location.href.split("#")[0] + "#/v/" + b.dataset.id;
    if (navigator.share && matchMedia("(pointer:coarse)").matches) try { return await navigator.share({ title: video(b.dataset.id).titre, url }); } catch (x) { if (x.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); dire("Lien copié"); } catch {
      boite.innerHTML = `<h2 id="boite-titre">Copie ce lien</h2><input readonly aria-label="Lien de la vidéo" value="${esc(url)}"><button class="plein-btn" data-a="fermer">Terminé</button>`; boite.showModal(); $("input", boite).select(); }
  },
};
document.addEventListener("click", e => {
  if (e.target === boite) return boite.close();
  const b = e.target.closest("[data-a]"); if (b && actions[b.dataset.a]) actions[b.dataset.a](b, e);
  const a = e.target.closest('a[href^="#/"]'); if (a) { clic = true; if (a.getAttribute("href") === (location.hash || "#/")) { if (route.nom === "") filtre = "Tout"; e.preventDefault(); afficher(true); } }
  if (!e.target.closest(".recherche,.loupe")) fermerIdees();
});
document.addEventListener("change", e => {
  const c = e.target; if (c.dataset.a === "auto") M.regler("auto", c.checked);
  if (c.dataset.liste) { const l = c.dataset.liste, o = l === "tard" ? M.tard(c.dataset.id) : M.dansListe(l, c.dataset.id); dire(o ? "Vidéo enregistrée" : "Vidéo retirée"); }
});
document.addEventListener("input", e => { if (e.target.matches(".ecrire textarea")) { const t = e.target; t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; t.form.lastElementChild.disabled = !t.value.trim(); } });
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target;
  if (f.matches(".ecrire")) { const t = f.firstElementChild.value.trim(); if (t) { M.commenter(route.id, t); commentaires(); dire("Commentaire publié"); } }
  if (f.matches(".creer")) { const n = f.firstElementChild.value.trim(), id = f.dataset.id; if (!n) return; M.creerListe(n, id); dire(id ? `Vidéo enregistrée dans ${n}` : `Playlist ${n} créée`); if (id) ouvrirGarder(id); else { boite.close(); if (route.nom === "bibliotheque") refaire(); } }
  if (f.matches(".recherche")) { const q = $("#q").value.trim(); if (q) { fermerIdees(); $("#q").blur(); aller("#/recherche?q=" + encodeURIComponent(q)); } }
});
boite.addEventListener("close", () => { if (route.nom === "l") refaire(); });

const idees = $(".idees");
function fermerIdees() { idees.hidden = true; document.body.classList.remove("cherche"); }
$("#q").addEventListener("input", e => { const l = chercher(e.target.value).slice(0, 6); idees.innerHTML = l.map(v => `<li><a href="#/v/${v.id}">${ico("loupe")}${v.titre}</a></li>`).join(""); idees.hidden = !l.length; });
$(".recherche").addEventListener("keydown", e => {
  if (e.key === "Escape") { fermerIdees(); $("#q").focus(); $("#q").blur(); }
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp" || idees.hidden) return;
  e.preventDefault(); const l = [$("#q"), ...$$("a", idees)], i = l.indexOf(document.activeElement); l[(i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length].focus();
});

// Aperçu animé quand la souris reste sur une miniature.
let apercu, tm; const stop = () => { clearTimeout(tm); if (apercu) { apercu.remove(); apercu = null; } };
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  page.addEventListener("mouseover", e => {
    const a = e.target.closest(".vignette"); if (!a || a.contains(e.relatedTarget)) return; stop();
    tm = setTimeout(() => { apercu = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, src: `videos/${a.dataset.v}.mp4` }); a.append(apercu); apercu.play().catch(() => {}); }, 450);
  });
  page.addEventListener("mouseout", e => { const a = e.target.closest(".vignette"); if (a && !a.contains(e.relatedTarget)) stop(); });
}

$(".menu").innerHTML = ico("menu"); $(".loupe").innerHTML = $(".recherche button").innerHTML = ico("loupe"); $(".theme").innerHTML = ico("theme");
theme(M.e.theme); document.body.classList.toggle("etroit", M.e.etroit); afficher(false);
