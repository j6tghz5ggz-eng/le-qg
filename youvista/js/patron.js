// L'espace du patron : tout ce que le site peut rapporter à son propriétaire (et non aux créateurs).
// Réservé au premier compte de l'appareil. Quand les comptes en ligne existeront, ce sera à vérifier côté serveur.
const PATRON = {
  objectif: 100, commission: 10, caisse: [],
  services: { actif: false, titre: "Votre site internet, fait pour vous", texte: "Je crée des sites simples, rapides et agréables sur téléphone. YouVista en est un exemple.", mail: "", offres: [{ nom: "Page simple", prix: 80, mois: false }, { nom: "Site complet", prix: 200, mois: false }, { nom: "Entretien et mises à jour", prix: 25, mois: true }] },
  pubs: { actif: false, prix: 25, l: [] }, avant: { actif: false, prix: 10, v: "", qui: "" }, premium: { actif: false, prix: 3, lien: "" },
};
function patron() { const p = M.e.patron; for (const k of Object.keys(PATRON)) if (p[k] === undefined) p[k] = structuredClone(PATRON[k]); return p; }
const estPatron = () => M.e.actif === "moi";
// Le lien n'apparaît dans les menus qu'après avoir ouvert une première fois l'adresse #/patron : un visiteur ne le voit pas.
const patronVisible = () => estPatron() && M.e.patron.ouvert === true;
const lienSur = t => { try { const u = new URL(String(t).trim()); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } };
const moisDe = t => { const d = new Date(t); return d.getFullYear() * 12 + d.getMonth(); };
let ongletPatron = "caisse";

// Ce que voient les visiteurs.
const LIENS_SITE = () => [...(patron().services.actif ? [["services", "contrat", "Créer votre site"]] : []), ...(patron().premium.actif ? [["premium", "club", "YouVista Premium"]] : []), ...(patronVisible() ? [["patron", "patron", "Espace Patron"]] : [])];
const pubDuJour = () => { const p = patron().pubs; return p.actif && p.l.length ? p.l[Math.floor(Date.now() / 6e4) % p.l.length] : null; };
const cartePub = p => `<article class="carte pub-c"><a class="vignette" href="${esc(p.lien)}" target="_blank" rel="noopener nofollow sponsored" data-pub="${p.id}">${p.img ? `<img src="${esc(p.img)}" alt="">` : `<span class="pub-t">${esc(p.titre)}</span>`}</a><div class="pub-i"><h3><a href="${esc(p.lien)}" target="_blank" rel="noopener nofollow sponsored" data-pub="${p.id}">${esc(p.titre)}</a></h3><p class="meta"><b>Sponsorisé</b> • ${esc(p.qui)}</p></div></article>`;
function compterPub() { for (const id of new Set($$("main [data-pub]").map(a => a.dataset.pub))) { const p = patron().pubs.l.find(x => x.id === id); if (p) { p.vues = (p.vues || 0) + 1; M.garder(); } } }
for (const ev of ["click", "auxclick"]) document.addEventListener(ev, e => { const a = e.target.closest && e.target.closest("[data-pub]"), p = a && patron().pubs.l.find(x => x.id === a.dataset.pub); if (p) { p.clics = (p.clics || 0) + 1; M.garder(); } });
const videoSponso = () => { const a = patron().avant, v = a.actif && video(a.v); return v && !v.flash && !masquee(v) ? v : null; };
const prixDe = o => euros(o.prix) + (o.mois ? " <small>par mois</small>" : "");

vues.services = () => {
  const s = patron().services; if (!s.actif) return perdu();
  return ["Créer votre site", `<section class="offre"><h1>${esc(s.titre)}</h1><p>${esc(s.texte)}</p><ul class="offres">${s.offres.map(o => `<li><strong>${esc(o.nom)}</strong><span>${prixDe(o)}</span></li>`).join("")}</ul>${s.mail ? `<a class="bleu" href="mailto:${esc(s.mail)}?subject=${encodeURIComponent("Demande de site")}">${ico("contrat")}Demander un devis</a><p class="meta">${esc(s.mail)}</p>` : '<p class="meta">Contact bientôt disponible.</p>'}</section>`];
};
vues.premium = () => {
  const p = patron().premium; if (!p.actif) return perdu();
  return ["YouVista Premium", `<section class="offre"><h1>YouVista Premium</h1><p class="gros-n">${euros(p.prix)} <small>par mois</small></p><ul class="avant">${["Aucune publicité sur le site", "Un badge à côté de votre nom", "Vous soutenez YouVista"].map(t => `<li>${ico("coche")}${t}</li>`).join("")}</ul>${p.lien ? `<a class="bleu" href="${esc(p.lien)}" target="_blank" rel="noopener">Continuer vers le paiement</a>` : '<p class="meta">Les paiements ne sont pas encore ouverts. Aucun argent ne peut être envoyé pour l\'instant.</p>'}</section>`];
};
const INFOS = {
  mentions: ["Mentions légales", `<h2>Éditeur</h2><p>YouVista est un site personnel, non professionnel, édité par un particulier qui a choisi de ne pas publier son identité.</p><h2>Contact</h2><p>Pour une question, un signalement ou une demande de retrait : <a class="lien" href="https://github.com/j6tghz5ggz-eng/le-qg/issues" target="_blank" rel="noopener">écrire sur la page du projet</a>. Ces messages sont publics : n'y mettez aucune information privée.</p><h2>Hébergeur</h2><p>GitHub, Inc.<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br><a class="lien" href="https://support.github.com" target="_blank" rel="noopener">support.github.com</a></p><h2>Contenus</h2><p>Les vidéos de démonstration, le logo et le nom YouVista ont été créés pour ce site. YouVista est indépendant et n'est lié ni à YouTube ni à Google.</p>`],
  regles: ["Règles de la communauté", `<h2>Ce que vous pouvez publier</h2><p>Vos propres vidéos, ou des vidéos que vous avez le droit d'utiliser. Demandez l'accord des personnes que l'on reconnaît, surtout si elles sont mineures.</p><h2>Ce qui est interdit</h2><ul><li>Les insultes, les menaces et le harcèlement</li><li>La haine envers une personne ou un groupe</li><li>Les contenus sexuels, violents ou dangereux à imiter</li><li>Les arnaques, les faux abonnés et les fausses vues</li><li>Les vidéos, musiques ou images prises à quelqu'un sans autorisation</li><li>Les informations privées d'une autre personne</li></ul><h2>Signaler une vidéo</h2><p>Ouvrez le menu ⋮ de la vidéo, puis choisissez « Signaler ». Pour l'instant, le signalement reste sur votre appareil. Pour prévenir le responsable du site, passez par le contact des <a class="lien" href="#/infos/mentions">mentions légales</a>.</p>`],
  confidentialite: ["Confidentialité", `<h2>Ce qui est enregistré</h2><p>Votre profil, vos abonnements, votre historique, vos commentaires et les vidéos importées sont gardés dans ce navigateur, sur cet appareil. YouVista ne les reçoit pas et ne les vend pas.</p><h2>Hébergement</h2><p>Le site est hébergé par GitHub, qui peut enregistrer votre adresse IP pour des raisons de sécurité.</p><h2>Vidéos ajoutées par lien</h2><p>Ces vidéos sont lues par leur site d'origine, par exemple YouTube ou Dailymotion. Ce site peut alors recevoir votre adresse IP et utiliser ses propres cookies.</p><h2>Effacer vos données</h2><p>Vous pouvez effacer votre historique depuis la page Historique. Pour tout supprimer, effacez les données de ce site dans les réglages de votre navigateur.</p>`],
};
vues.infos = () => Object.hasOwn(INFOS, route.id) ? [INFOS[route.id][0], `<article class="page-t"><h1>${INFOS[route.id][0]}</h1>${INFOS[route.id][1]}</article>`] : perdu();

// L'espace lui-même.
const inter2 = (q, on, t) => `<button class="bascule-l" role="switch" aria-checked="${on}" data-a="p-actif" data-id="${q}"><span>${t}</span><i></i></button>`;
const boutonP = (t = "Enregistrer") => `<p class="erreur" role="alert"></p><div class="boutons fin-b"><button class="bleu">${t}</button></div>`;
const PAGES_P = {
  caisse: ["Caisse", p => {
    const m = moisDe(Date.now()), du = p.caisse.filter(c => moisDe(c.le) === m), t = du.reduce((n, c) => n + c.n, 0), reste = Math.max(0, p.objectif - t), s = p.services;
    const pistes = [...s.offres.map(o => [o.nom, o.prix, o.mois ? "client par mois" : "client"]), ["Emplacement publicitaire", p.pubs.prix, "annonceur"], ["Vidéo mise en avant", p.avant.prix, "créateur"]].filter(x => x[1] > 0);
    return `<div class="caisse"><p class="gros-n">${euros(t)} <small>encaissés ce mois-ci sur ${euros(p.objectif)}</small></p><div class="cond"><i><u style="width:${Math.min(100, t / p.objectif * 100)}%"></u></i></div>
      <h3 class="sim-h">${reste ? `Il manque ${euros(reste)}. Choisissez une façon d'y arriver` : "Objectif du mois atteint"}</h3>${reste ? `<ul class="sources">${pistes.map(([n, x, q]) => { const k = Math.ceil(reste / x); return `<li><span>${esc(n)} à ${euros(x)}</span><b>${pl(k, q.split(" ")[0])}${q.includes(" ") ? " par mois" : ""}</b></li>`; }).join("")}</ul>` : ""}
      <h3 class="sim-h">Noter un encaissement réel</h3><form class="patron-f duo" data-quoi="caisse">${champ("quoi", "Reçu pour", "", 'required maxlength="60" placeholder="Site du club de foot"')}${champ("n", "Montant en €", "", 'type="number" min="0.01" max="100000" step="0.01" required')}${boutonP("Ajouter à la caisse")}</form>
      ${p.caisse.length ? `<ul class="prods">${p.caisse.slice(0, 40).map(c => `<li><span><strong>${esc(c.quoi)}</strong><em>${new Intl.DateTimeFormat("fr", { day: "numeric", month: "long", year: "numeric" }).format(c.le)}</em></span><b>${euros(c.n)}</b><button class="rond petit" data-a="p-caisse-x" data-id="${c.id}" aria-label="Retirer ${esc(c.quoi)}">${ico("poubelle")}</button></li>`).join("")}</ul>` : ""}
      <form class="patron-f" data-quoi="objectif">${champ("objectif", "Objectif par mois, en euros", p.objectif, 'type="number" min="1" max="100000" step="1" required')}${boutonP()}</form></div>`; }],
  services: ["Vos services", p => `<p class="meta">Vous vendez la création de sites. C'est la seule source qui peut rapporter sans visiteurs : un client suffit.</p>${inter2("services", p.services.actif, "Montrer cette page aux visiteurs")}${p.services.actif ? '<p><a class="lien" href="#/services">Voir la page</a></p>' : ""}
    <form class="patron-f" data-quoi="services">${champ("titre", "Titre", p.services.titre, 'required maxlength="70"')}${zoneT("texte", "Présentation", p.services.texte)}${champ("mail", "E-mail de contact, visible par tous", p.services.mail, 'type="email" maxlength="100"')}<h3 class="sim-h">Vos offres</h3>${p.services.offres.map((o, i) => `<fieldset class="trio"><legend class="invisible">Offre ${i + 1}</legend>${champ("nom" + i, "Nom", o.nom, 'maxlength="50"')}${champ("prix" + i, "Prix en €", o.prix, 'type="number" min="1" max="100000" step="1" required')}${inter("mois" + i, "Par mois", o.mois)}</fieldset>`).join("")}${boutonP()}</form>`],
  pubs: ["Publicités", p => `<p class="meta">Vendez un emplacement à un commerce ou à une association de votre choix, sans passer par une régie. La pub s'affiche sur l'accueil avec la mention « Sponsorisé ».</p>${inter2("pubs", p.pubs.actif, "Afficher les pubs sur l'accueil")}
    ${p.pubs.l.length ? `<ul class="prods">${p.pubs.l.map(x => `<li><span><strong>${esc(x.titre)}</strong><em>${esc(x.qui)}, ${pl(x.vues || 0, "affichage", "0")}, ${pl(x.clics || 0, "clic", "0")}</em></span><button class="rond petit" data-a="p-pub-x" data-id="${x.id}" aria-label="Retirer ${esc(x.titre)}">${ico("poubelle")}</button></li>`).join("")}</ul>` : ""}
    ${p.pubs.l.length < 5 ? `<h3 class="sim-h">Ajouter une pub</h3><form class="patron-f" data-quoi="pub">${champ("qui", "Annonceur", "", 'required maxlength="40"')}${champ("titre", "Texte de la pub", "", 'required maxlength="70"')}${champ("lien", "Lien vers son site", "", 'type="url" required placeholder="https://"')}<label class="champ-t"><span>Image, facultative</span><input name="img" type="file" accept="image/*"></label>${boutonP("Ajouter la pub")}</form>` : '<p class="meta">5 pubs au maximum. Retirez-en une pour en ajouter une autre.</p>'}
    <form class="patron-f" data-quoi="prixpub">${champ("prix", "Votre prix par mois, en euros", p.pubs.prix, 'type="number" min="1" max="100000" step="1" required')}${boutonP()}</form>`],
  avant: ["Mises en avant", p => `<p class="meta">Un créateur vous paie pour que sa vidéo soit la première de l'accueil, avec la mention « Sponsorisé ».</p>${inter2("avant", p.avant.actif, "Afficher la vidéo en premier")}
    <form class="patron-f" data-quoi="avant"><label class="champ-t"><span>Vidéo</span><select name="v"><option value="">Aucune</option>${longues().map(v => `<option value="${v.id}"${v.id === p.avant.v ? " selected" : ""}>${esc(v.titre)}</option>`).join("")}</select></label>${champ("prix", "Votre prix, en euros", p.avant.prix, 'type="number" min="1" max="100000" step="1" required')}${boutonP()}</form>`],
  premium: ["Premium", p => `<p class="meta">Un abonnement mensuel pour regarder sans pub. Tant que les comptes en ligne n'existent pas, le site ne peut pas savoir qui a payé : gardez-le éteint.</p>${inter2("premium", p.premium.actif, "Afficher la page Premium")}${p.premium.actif ? '<p><a class="lien" href="#/premium">Voir la page</a></p>' : ""}
    <form class="patron-f" data-quoi="premium">${champ("prix", "Prix par mois, en euros", p.premium.prix, 'type="number" min="1" max="100" step="0.5" required')}${champ("lien", "Lien de paiement, facultatif", p.premium.lien, 'type="url" placeholder="https://"')}${boutonP()}</form>`],
  commission: ["Commission", p => { const n = p.commission; return `<p class="meta">Votre part sur chaque don, club ou achat fait à un créateur. Elle s'appliquera quand les paiements passeront par YouVista.</p>
    <form class="patron-f" data-quoi="commission">${champ("commission", "Votre part, en %", n, 'type="number" min="0" max="50" step="1" required')}${boutonP()}</form><h3 class="sim-h">Sur un don de 10 €</h3><ul class="sources"><li><span>Le créateur reçoit</span><b>${euros(10 - n / 10)}</b></li><li><span>Vous recevez</span><b>${euros(n / 10)}</b></li></ul><p class="meta">Avant les frais du service de paiement.${n ? ` Pour gagner ${euros(p.objectif)} avec la seule commission, il faudrait ${euros(Math.ceil(p.objectif * 100 / n))} de dons par mois sur le site.` : ""}</p>`; }],
  signalements: ["Signalements", () => M.e.signalements.length ? `<ul class="prods">${M.e.signalements.map(s => { const v = video(s.v); return `<li><span><strong>${v ? `<a href="${lienDe(v)}">${esc(v.titre)}</a>` : "Vidéo supprimée"}</strong><em>${esc(s.motif)}, ${ilYa(s.le)}</em></span><button class="gris" data-a="p-classer" data-id="${s.id}">Classer</button></li>`; }).join("")}</ul>` : '<p class="meta">Aucun signalement. Quand quelqu\'un signale une vidéo, elle apparaît ici.</p>'],
};
vues.patron = () => {
  if (!estPatron()) return perdu(); if (!M.e.patron.ouvert) { M.e.patron.ouvert = true; M.garder(); } if (route.id) ongletPatron = route.id; else ongletPatron = "caisse"; if (!Object.hasOwn(PAGES_P, ongletPatron)) return perdu(); const p = patron(), n = M.e.signalements.length;
  return ["Espace Patron", `<div class="st-tete"><span class="p-ico patron-i">${ico("patron")}</span><div><h1>Espace Patron</h1><p class="meta">Ce que YouVista vous rapporte, à vous</p></div></div><nav class="onglets" aria-label="Espace Patron">${Object.entries(PAGES_P).map(([k, [t]]) => `<a href="#/patron${k === "caisse" ? "" : "/" + k}"${k === ongletPatron ? ' aria-current="page"' : ""}>${t}${k === "signalements" && n ? ` (${n})` : ""}</a>`).join("")}</nav>
    <section class="rev">${PAGES_P[ongletPatron][1](p)}</section><p class="meta p-note">Ces réglages ne sont visibles que sur cet appareil pour l'instant.</p>`];
};

const MOTIFS = ["Contenu sexuel", "Violence ou danger", "Harcèlement ou haine", "Arnaque ou spam", "Vidéo prise sans autorisation", "Autre raison"];
function signaler(v) { ouvrir("Signaler la vidéo", `<form class="patron-f" data-quoi="signaler" data-id="${v.id}"><p class="b-texte">Quel est le problème avec « ${esc(v.titre)} » ?</p><div class="motifs">${MOTIFS.map((m, i) => `<label class="choix-l"><input type="radio" name="motif" value="${i}" required>${m}</label>`).join("")}</div><div class="boutons fin-b"><button type="button" class="texte-b" data-a="fermer">Annuler</button><button class="bleu">Signaler</button></div></form>`, "petite"); }

async function reduireImage(f) { const i = await createImageBitmap(f), k = Math.min(1, 640 / i.width), c = document.createElement("canvas"); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .8); }
async function enregistrerPatron(f) {
  const d = new FormData(f), t = k => String(d.get(k) || "").trim(), n = k => Math.max(0, Number(d.get(k)) || 0), p = patron(), non = m => { $(".erreur", f).textContent = m; }; let mot = "Réglages enregistrés";
  switch (f.dataset.quoi) {
    case "signaler": M.e.signalements.unshift({ id: M.nouvelId(), v: f.dataset.id, motif: MOTIFS[+d.get("motif")] || MOTIFS.at(-1), le: Date.now() }); M.garder(); boite.close(); return dire("Signalement enregistré sur cet appareil");
    case "caisse": p.caisse.unshift({ id: M.nouvelId(), quoi: t("quoi"), n: Math.round(n("n") * 100) / 100, le: Date.now() }); mot = "Encaissement ajouté"; break;
    case "objectif": p.objectif = Math.max(1, n("objectif")); break;
    case "commission": p.commission = Math.min(50, n("commission")); break;
    case "prixpub": p.pubs.prix = Math.max(1, n("prix")); break;
    case "avant": p.avant.v = t("v"); p.avant.prix = Math.max(1, n("prix")); break;
    case "premium": { const l = lienSur(t("lien")); if (t("lien") && !l) return non("Le lien doit commencer par https://"); p.premium.lien = l; p.premium.prix = Math.max(1, n("prix")); break; }
    case "services": Object.assign(p.services, { titre: t("titre"), texte: t("texte"), mail: t("mail"), offres: p.services.offres.map((o, i) => ({ nom: t("nom" + i) || o.nom, prix: Math.max(1, n("prix" + i)), mois: d.has("mois" + i) })) }); break;
    case "pub": { const lien = lienSur(t("lien")), im = d.get("img"); if (!lien) return non("Le lien doit commencer par https://"); let img = ""; if (im && im.size) try { img = await reduireImage(im); } catch { return non("Cette image ne peut pas être lue. Essayez en JPG ou PNG."); } p.pubs.l.unshift({ id: M.nouvelId(), qui: t("qui"), titre: t("titre"), lien, img, vues: 0, clics: 0 }); mot = p.pubs.actif ? "Pub ajoutée" : "Pub ajoutée. Activez l'affichage pour la montrer"; }
  }
  M.garder(); refaire(); dire(mot);
}
Object.assign(actionsStudio, {
  "p-actif": b => { const x = patron()[b.dataset.id]; if (b.dataset.id === "services" && !x.actif && !x.mail) return dire("Ajoutez d'abord un e-mail de contact, puis enregistrez"); x.actif = !x.actif; M.garder(); refaire(); menus(); $(`[data-a="p-actif"]`).focus({ preventScroll: true }); },
  "p-caisse-x": b => { const p = patron(), i = p.caisse.findIndex(c => c.id === b.dataset.id), x = p.caisse[i]; if (!x) return; p.caisse.splice(i, 1); M.garder(); refaire(); dire("Encaissement retiré", "Annuler", () => { p.caisse.splice(i, 0, x); M.garder(); refaire(); }); },
  "p-pub-x": b => { const l = patron().pubs.l, i = l.findIndex(c => c.id === b.dataset.id), x = l[i]; if (!x) return; l.splice(i, 1); M.garder(); refaire(); dire("Pub retirée", "Annuler", () => { l.splice(i, 0, x); M.garder(); refaire(); }); },
  "p-classer": b => { M.e.signalements = M.e.signalements.filter(s => s.id !== b.dataset.id); M.garder(); refaire(); dire("Signalement classé"); },
});
