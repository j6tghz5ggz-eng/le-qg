// Créer sa chaîne et la personnaliser : nom, pseudo, logo, bannière, description.
const chaineCreee = () => Reseau.connecte() || !!M.e.profil.cree || M.e.profil.nom !== "Moi" || M.e.posts.length > 0 || VIDEOS.some(v => estMoi(v.chaine));
let apresChaine = null, photos = {};
// Au départ, un compte n'a pas de chaîne : on la crée au moment d'en avoir besoin, puis on reprend ce qu'on faisait.
const exigeChaine = suite => { if (chaineCreee()) return false; boiteProfil("creer", suite); return true; };
const inviteChaine = () => `<div class="rien sans-chaine">${ico("vous")}<h2>Vous n'avez pas encore de chaîne</h2><p>Créez-la pour publier des vidéos, des Flashs et des posts. Il faut un nom, un pseudo et, si vous voulez, un logo et une bannière.</p><button class="blanc" data-a="chaine-creer">Créer une chaîne</button></div>`;
const banniereDe = (c, x = "") => { const t = Number(c.teinte) || 0; return c.banniere ? `<div class="banniere"${x}><img src="${esc(c.banniere)}" alt=""></div>` : c.image ? `<div class="banniere"${x}><img src="videos/${c.image}.jpg" alt=""></div>` : `<div class="banniere"${x} style="background:linear-gradient(120deg,hsl(${t} 60% 40%),hsl(${t + 60} 70% 50%))"></div>`; };
// Une image réduite et recadrée au centre, pour ne presque rien peser.
function recadrer(src, l, h, q) { const k = document.createElement("canvas"), e = Math.max(l / src.width, h / src.height), a = l / e, b = h / e; k.width = l; k.height = h; const x = k.getContext("2d"); x.fillStyle = "#231C3A"; x.fillRect(0, 0, l, h); x.imageSmoothingQuality = "high"; x.drawImage(src, (src.width - a) / 2, (src.height - b) / 2, a, b, 0, 0, l, h); return k.toDataURL("image/jpeg", q); }
// La version légère, pour les autres : elle doit tenir dans le profil en ligne.
const legere = (im, l, h, max) => { for (const q of [.72, .55, .4, .25, .12]) { const t = recadrer(im, l, h, q); if (t.length <= max) return t; } return ""; };
const pseudoPris = (at, c) => Object.keys(CHAINES).some(x => x !== c && CHAINES[x].at === at);
function boiteProfil(mode, suite) {
  const neuf = mode === true, creer = mode === "creer", p = neuf ? { nom: "", texte: "", teinte: Math.floor(Math.random() * 360) } : { ...M.e.profil }; if (creer && p.nom === "Moi") p.nom = ""; apresChaine = suite || null; photos = { logo: p.logo || "", logoM: p.logoM || "", banniere: p.banniere || "", banniereM: p.banniereM || "" };
  let vraie = null; if (SIMU && creer) try { const v = JSON.parse(localStorage.getItem("youvista")).profil; if (v && v.nom && v.nom !== "Moi") vraie = v; } catch {}
  ouvrir(neuf ? "Ajouter un compte" : creer ? "Créer votre chaîne" : "Personnaliser la chaîne", `<form class="profil"${neuf ? " data-neuf" : creer ? " data-creer" : ""}>${vraie ? `<button type="button" class="gris large-b" data-a="chaine-vraie">${ico("vous")}Reprendre ma vraie chaîne (${esc(String(vraie.nom).slice(0, 40))})</button>` : ""}
    <div class="apercu-c"><div class="ap-ban"></div><label class="ap-b1">${ico("crayon")}Bannière<input type="file" accept="image/*" class="invisible" data-photo="banniere"></label><div class="apercu-p"></div><label class="ap-b2">${ico("crayon")}Logo<input type="file" accept="image/*" class="invisible" data-photo="logo"></label></div><div class="boutons ap-x"></div>
    <label class="champ-t"><span>Nom</span><input id="p-nom" required maxlength="50" value="${esc(p.nom)}" placeholder="Le nom de votre chaîne"></label>${Reseau.connecte() ? "" : `<label class="champ-t champ-at"><span>Pseudo</span><span class="at-l">@<input id="p-at" required maxlength="24" minlength="3" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(p.nom ? p.at || slug(p.nom).slice(0, 24) : "")}"${p.at ? " data-choisi" : ""} placeholder="votrepseudo"></span></label>`}
    <label class="champ-t"><span>Description</span><textarea id="p-texte" rows="3" maxlength="1000" placeholder="De quoi parle votre chaîne ?">${esc(p.texte)}</textarea></label><label class="champ-t"><span>Couleur, s'il n'y a pas d'image</span><input id="p-teinte" type="range" min="0" max="359" value="${Number(p.teinte) || 0}"></label><p class="erreur" role="alert"></p>
    <div class="boutons fin-b"><button type="button" class="texte-b" data-a="fermer">Annuler</button><button class="bleu">${neuf ? "Créer le compte" : creer ? "Créer la chaîne" : "Enregistrer"}</button></div></form>`, "petite"); apercuChaine();
}
function apercuChaine() {
  const f = $("form.profil"), t = $("#p-teinte").value, n = $("#p-nom").value.trim(); $(".ap-ban", f).innerHTML = banniereDe({ teinte: t, banniere: photos.banniere });
  $(".apercu-p", f).innerHTML = photos.logo ? `<img class="pastille xl" src="${esc(photos.logo)}" alt="">` : `<span class="pastille xl" style="background:hsl(${Number(t) || 0} 60% 45%)">${esc([...n][0] || "+").toUpperCase()}</span>`;
  $(".ap-x", f).innerHTML = [["logo", "Retirer le logo"], ["banniere", "Retirer la bannière"]].filter(([k]) => photos[k]).map(([k, m]) => `<button type="button" class="texte-b" data-a="photo-x" data-id="${k}">${m}</button>`).join("");
}
function choisirPhoto(k, fichier) {
  const im = new Image(), u = URL.createObjectURL(fichier); im.onerror = () => { URL.revokeObjectURL(u); dire("Cette image ne peut pas être lue"); };
  im.onload = () => { URL.revokeObjectURL(u); if (!$("form.profil")) return; if (k === "logo") { photos.logo = recadrer(im, 256, 256, .85); photos.logoM = legere(im, 88, 88, 3400); } else { photos.banniere = recadrer(im, 1240, 200, .8); photos.banniereM = legere(im, 372, 60, 3900); } apercuChaine(); }; im.src = u;
}
function enregistrerChaine(f) {
  const er = $(".erreur", f), nom = $("#p-nom").value.trim(), z = $("#p-at"), at = z ? slugLibre(z.value) : "", neuf = f.dataset.neuf !== undefined, creer = f.dataset.creer !== undefined; if (!nom) { er.textContent = "Donnez un nom à votre chaîne."; return; }
  if (z && at.length < 3) { er.textContent = "Le pseudo doit avoir au moins 3 lettres ou chiffres."; return; } if (z && pseudoPris(at, neuf ? "" : M.e.actif)) { er.textContent = `@${at} est déjà pris. Essayez @${at.slice(0, 22)}${Math.floor(Math.random() * 90 + 10)}.`; return; }
  const p = { nom, texte: $("#p-texte").value.trim(), teinte: +$("#p-teinte").value, cree: true, ...(z ? { at } : M.e.profil.at ? { at: M.e.profil.at } : {}), ...Object.fromEntries(Object.entries(photos).filter(([, v]) => v)) }, suite = apresChaine; apresChaine = null;
  if (neuf) { const id = "moi-" + M.nouvelId(); M.changer(id, p); declarer(id); boite.close(); accueillir(); compteChange(); return; }
  M.regler("profil", p); boite.close(); menus(); if (creer) { M.notifier("Votre chaîne est créée. Publiez votre première vidéo !"); menus(); } if (route.nom === "v") rendreComs(); else refaire(); dire(creer ? "Votre chaîne est créée" : "Chaîne mise à jour"); if (creer) { if (suite) suite(); else if (!SIMU) aller("#/c/" + M.e.actif); }
}
const slugLibre = t => plat(t).replace(/[^a-z0-9]/g, "").slice(0, 24);
document.addEventListener("input", e => { const t = e.target; if (!t.closest("form.profil")) return; if (t.id === "p-at") { t.dataset.choisi = ""; const v = slugLibre(t.value); if (v !== t.value) t.value = v; } if (t.id === "p-nom" && $("#p-at") && $("#p-at").dataset.choisi === undefined) $("#p-at").value = slugLibre(t.value); if (t.id === "p-nom" || t.id === "p-teinte") apercuChaine(); });
document.addEventListener("change", e => { const t = e.target; if (t.dataset.photo && t.files[0]) { choisirPhoto(t.dataset.photo, t.files[0]); t.value = ""; } });
const actionsChaine = {
  "chaine-creer": () => { fermerMenu(); if (!Reseau.exige("publier")) boiteProfil("creer"); }, "photo-x": b => { const k = b.dataset.id; photos[k] = photos[k + "M"] = ""; apercuChaine(); },
  "chaine-vraie": () => { try { const v = JSON.parse(localStorage.getItem("youvista")).profil, im = s => /^data:image\/jpeg;base64,[\w+/=]+$/.test(s || "") ? s : ""; $("#p-nom").value = String(v.nom).slice(0, 50); $("#p-at").value = slugLibre(v.at || v.nom); $("#p-at").dataset.choisi = ""; $("#p-texte").value = String(v.texte || "").slice(0, 1000); $("#p-teinte").value = Number(v.teinte) || 0; for (const k of ["logo", "logoM", "banniere", "banniereM"]) photos[k] = im(v[k]); apercuChaine(); } catch { dire("Votre vraie chaîne n'a pas pu être lue"); } },
};

// Hashtags suggérés pour une vidéo : d'après son titre, sa catégorie, son format et ce qui marche sur le site.
const TAGS_CAT = { ASMR: ["asmr", "chuchotement", "roleplay", "détente", "dormir", "relaxation"], Nature: ["nature", "paysage", "détente", "relaxation", "calme", "voyage"], Espace: ["espace", "astronomie", "planètes", "étoiles", "science", "univers"], Jeux: ["jeux", "gaming", "gamer", "gameplay", "jeuxvideo", "retro"], Maths: ["maths", "logique", "science", "apprendre", "algorithme", "satisfaisant"], Art: ["art", "dessin", "création", "couleurs", "satisfaisant", "artiste"], Musique: ["musique", "son", "chanson", "rap", "cover", "playlist"], Vlog: ["vlog", "vlogfr", "monquotidien", "storytime", "viedetouslesjours"], Sport: ["sport", "foot", "fitness", "entrainement", "motivation"], Humour: ["humour", "drole", "blague", "comedie", "sketch"], Tutoriel: ["tuto", "tutoriel", "astuce", "apprendre", "conseils", "débutant"] };
const TAGS_MOTS = [[/minecraft/, ["minecraft", "minecraftfr", "survie", "gaming"]], [/fortnite/, ["fortnite", "fortnitefr", "battleroyale", "gaming"]], [/roblox/, ["roblox", "robloxfr", "gaming"]], [/\bfifa|\bfc ?2\d|foot|\bbut\b|mbappe|messi|ronaldo/, ["foot", "football", "but", "sport"]], [/\bgta\b/, ["gta", "gtarp", "gaming"]], [/cuisine|recette|gateau|manger/, ["cuisine", "recette", "facile", "food"]], [/chat|chien|animal|animaux/, ["animaux", "mignon", "chat", "chien"]], [/voiture|moto|drift/, ["voiture", "auto", "vitesse"]], [/ecole|college|lycee|devoir/, ["école", "révisions", "étudiant"]], [/mer|plage|vague/, ["mer", "plage", "vacances"]], [/pluie|orage|dormir|sommeil/, ["pluie", "dormir", "asmr"]], [/manga|anime|naruto|one piece/, ["anime", "manga", "otaku"]], [/muscu|sport|pompe/, ["musculation", "fitness", "motivation"]], [/danse|choregraphie/, ["danse", "choré", "dance"]], [/dessin|peinture/, ["dessin", "peinture", "art"]], [/defi|challenge/, ["défi", "challenge"]], [/voyage|vacances/, ["voyage", "vacances", "découverte"]], [/telephone|iphone|ordi|code/, ["tech", "astuce", "high-tech"]]];
const VIDES = new Set("alors apres aussi autre avant avec avoir bien cela celle celui cette ceux chaque chez comme comment contre dans deja depuis derniere dernier deux donc elle elles encore entre est etait etre faire fait font hier ici jamais jour juste leur leurs mais meme mes mieux moins mon nos notre nous nouveau nouvelle pas pendant peut plus pour pourquoi premier premiere puis quand que quel quelle qui quoi sans ses son sont sous sur tes ton toujours tous tout toute toutes tres trop une vers video videos voici voila vos votre vous".split(" "));
const hashtagsDe = c => TAGS_CAT[c] || [];
const tagsDans = t => (t.match(/#[\p{L}\p{N}_]+/gu) || []).map(h => plat(h.slice(1)));
function suggererTags({ titre = "", cat = "", flash = false }) {
  const p = plat(titre), mots = (titre.match(/[\p{L}\p{N}]{4,20}/gu) || []).filter(m => !VIDES.has(plat(m)) && !/^\d+$/.test(m)).map(m => m.toLowerCase()), freq = {}; for (const v of VIDEOS) if (v.cat === cat && listee(v)) for (const h of new Set(v.texte.match(/#[\p{L}\p{N}_]+/gu) || [])) freq[h.slice(1).toLowerCase()] = (freq[h.slice(1).toLowerCase()] || 0) + 1;
  const pop = Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 3), l = [...(flash ? ["flash", "pourtoi"] : []), ...TAGS_MOTS.filter(([r]) => r.test(p)).flatMap(x => x[1]), ...mots.slice(0, 4), ...hashtagsDe(cat), ...pop, ...(flash ? ["tendance"] : ["youvista"])], vu = new Set();
  return l.map(h => h.replace(/[^\p{L}\p{N}_]/gu, "")).filter(h => h && !vu.has(plat(h)) && vu.add(plat(h))).slice(0, 12);
}
let toutTags = [];
function majTags() {
  const z = $(".tags-s"), t = $("#d-texte"); if (!z || !t || !envoi) return; const mis = tagsDans(t.value), l = suggererTags({ titre: $("#d-titre").value, cat: $("#d-cat").value, flash: envoi.flash }), cle = l.join() + "|" + l.filter(h => mis.includes(plat(h))).join(); if (z.dataset.cle === cle) return; z.dataset.cle = cle; toutTags = l;
  z.innerHTML = l.map(h => { const o = mis.includes(plat(h)); return `<button type="button" data-a="tag" data-id="${esc(h)}" aria-pressed="${o}">#${esc(h)}${ico(o ? "coche" : "plus")}</button>`; }).join(""); $(".tags-n").textContent = `Hashtags suggérés pour ${envoi.flash ? "ce Flash" : "cette vidéo"}`;
}
// Un appui ajoute le hashtag à la fin de la description, un autre le retire.
function basculerTag(h, t = $("#d-texte")) {
  const mis = tagsDans(t.value).includes(plat(h)); if (mis) t.value = t.value.replace(/[ \t]?#[\p{L}\p{N}_]+/gu, m => plat(m.trim().slice(1)) === plat(h) ? "" : m).replace(/\n+$/, "").trimStart();
  else { const a = t.value.trimEnd(), der = a.split("\n").pop(), v = a + (!a ? "" : /^(#[\p{L}\p{N}_]+ ?)+$/u.test(der) ? " " : "\n\n") + "#" + h; if (v.length > t.maxLength) return dire("La description est trop longue"); t.value = v; }
}
actionsChaine.tag = b => { const h = b.dataset.id; basculerTag(h); suivreForme(); const n = $$(".tags-s button").find(x => x.dataset.id === h); if (n) n.focus({ focusVisible: false, preventScroll: true }); };
