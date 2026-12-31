// Posts et sondages, playlists publiques, file d'attente, clips, transcription, Explorer, temps de visionnage.

// --- Ce qu'une chaîne rend public en plus de ses vidéos.
const POSTS_MAX = 20, idPost = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), n => String.fromCharCode(97 + n % 26)).join("");
const chaineLocale = c => CHAINES[c] && CHAINES[c].moi && !CHAINES[c].reseau;
const postsDe = c => { const ote = patron().retires || []; return (chaineLocale(c) ? M.sac(c).posts || [] : (CHAINES[c].rev || {}).posts || []).filter(p => !ote.includes(p.id)); };
const listesDe = c => chaineLocale(c) ? (M.sac(c).listes || []).filter(l => l.pub) : (CHAINES[c].rev || {}).listes || [];
const trouverPost = id => { const i = String(id).split("-")[0]; for (const c of Object.keys(CHAINES)) { const p = postsDe(c).find(p => p.id === i); if (p) return { p, c }; } };
const listePublique = id => { for (const c of Object.keys(CHAINES)) { const l = listesDe(c).find(l => l.id === id); if (l) return { ...l, v: l.v.filter(i => { const v = video(i); return v && regardable(v); }), pub: true, chaine: c, fixe: true }; } };

// --- Posts.
const carteP = (p, c, seul) => {
  const v = p.v && video(p.v), n = (p.s || []).map((_, i) => M.nbAimes(`${p.id}-${i}`)), total = n.reduce((a, b) => a + b, 0), choix = (p.s || []).findIndex((_, i) => M.e.avis[`${p.id}-${i}`] === 1), o = M.e.avis[p.id] === 1, nc = M.nbComs(p.id);
  return `<article class="post" data-post="${p.id}"><div class="po-tete"><a href="#/c/${c}">${avatar(c, "m")}</a><p><a href="#/c/${c}"><b>${esc(CHAINES[c].nom)}</b></a> <a class="meta" href="#/post/${p.id}">${ilYa(p.le)}</a></p><button class="rond petit" data-a="post-menu" data-id="${p.id}" aria-label="Autres actions" aria-haspopup="menu">${ico("points")}</button></div>
    <div class="po-texte">${riche(p.t)}</div>
    ${p.s && p.s.length ? `<div class="sondage" role="group" aria-label="Sondage">${p.s.map((t, i) => { const pc = total ? Math.round(n[i] / total * 100) : 0; return `<button data-a="voter" data-id="${p.id}" data-i="${i}" aria-pressed="${choix === i}">${choix >= 0 ? `<i style="width:${pc}%"></i>` : ""}<span>${esc(t)}</span>${choix >= 0 ? `<b>${pc} %</b>` : ""}</button>`; }).join("")}<p class="meta">${pl(total, "vote")}</p></div>` : ""}
    ${v && regardable(v) ? carte(v, { forme: "res" }) : ""}
    <div class="po-act"><button data-a="post-aime" data-id="${p.id}" aria-pressed="${o}" aria-label="J'aime ce post">${ico("aime")}<span>${M.nbAimes(p.id) || ""}</span></button>${seul ? "" : `<a href="#/post/${p.id}" aria-label="Commentaires">${ico("com")}<span>${nc || ""}</span></a>`}<button data-a="post-lien" data-id="${p.id}" aria-label="Partager">${ico("partage")}</button></div></article>`;
};
function majPost(id) { const x = trouverPost(id); if (x) $$(`[data-post="${x.p.id}"]`).forEach(e => { e.outerHTML = carteP(x.p, x.c, route.nom === "post"); }); }
const fluxPosts = l => l.length ? `<div class="posts">${l.map(({ p, c }) => carteP(p, c)).join("")}</div>` : "";
function boitePost(id) {
  if (Reseau.exige("publier") || exigeChaine(() => boitePost(id))) return; const x = id && trouverPost(id), p = x ? x.p : { t: "", v: "", s: [] }, miennes = VIDEOS.filter(v => estMoi(v.chaine) && regardable(v) && visDe(v) === "public");
  ouvrir(x ? "Modifier le post" : "Créer un post", `<form class="post-f" data-id="${x ? p.id : ""}"><label class="champ-t"><span>Votre message<b data-compte="po-t"></b></span><textarea id="po-t" rows="5" maxlength="800" placeholder="Partagez une nouvelle, une question, une idée...">${esc(p.t)}</textarea></label>
    ${x ? "" : `<div class="po-sond" hidden><h3>Sondage</h3>${[1, 2, 3, 4].map(i => `<label class="champ-t"><span>Choix ${i}${i > 2 ? " (facultatif)" : ""}</span><input name="choix" maxlength="65"></label>`).join("")}</div><button type="button" class="gris" data-a="post-sondage" aria-pressed="false">${ico("stats")}Ajouter un sondage</button>`}
    ${miennes.length ? `<label class="champ-t"><span>Joindre une de vos vidéos</span><select id="po-v"><option value="">Aucune</option>${miennes.map(v => `<option value="${v.id}"${v.id === p.v ? " selected" : ""}>${esc(v.titre)}</option>`).join("")}</select></label>` : ""}
    <p class="meta">${Reseau.connecte() ? "Vos abonnés verront ce post. Les plus récents restent en ligne." : "Pour l'instant, ce post est visible uniquement sur cet appareil."}</p><p class="erreur" role="alert"></p><div class="boutons fin-b"><button type="button" class="texte-b" data-a="fermer">Annuler</button><button class="bleu">${x ? "Enregistrer" : "Publier"}</button></div></form>`); $("#po-t").focus();
}
function publierPost(f) {
  const t = $("#po-t").value.trim(), z = $(".po-sond", f), s = z && !z.hidden ? $$("[name=choix]", z).map(i => i.value.trim()).filter(Boolean) : [], v = $("#po-v") ? $("#po-v").value : "", er = $(".erreur", f);
  if (!t) { er.textContent = "Écrivez un message."; return; } if (z && !z.hidden && s.length < 2) { er.textContent = "Un sondage a besoin d'au moins deux choix."; return; } if (new Set(s).size !== s.length) { er.textContent = "Deux choix du sondage sont identiques."; return; }
  const a = f.dataset.id && M.e.posts.find(p => p.id === f.dataset.id); if (a) Object.assign(a, { t, v }); else M.e.posts = [{ id: idPost(), t, v, s, le: Date.now() }, ...M.e.posts].slice(0, POSTS_MAX);
  M.garder(); boite.close(); dire(a ? "Post modifié" : "Post publié"); if (a) refaire(); else aller(`#/c/${M.e.actif}?o=posts`);
}

// --- File d'attente : elle dure le temps de la visite.
let file = []; LISTES.file = { nom: "File d'attente", ids: () => file };
const fileHtml = (v, p) => { if (!p) return ""; const l = vids(p.v).filter(x => !x.flash); return `<section class="file"><h2><a href="#/l/${esc(p.id)}">${esc(p.nom)}</a></h2><p class="meta">${esc(CHAINES[p.chaine || M.e.actif].nom)} - ${l.indexOf(v) + 1}/${l.length}</p><div>${l.map((x, i) => carte(x, { forme: "mini", num: i + 1, lien: `#/v/${x.id}?l=${p.id}`, ici: x === v, ctx: "liste:" + p.id })).join("")}</div></section>`; };
function enFile(id, ensuite) {
  const ici = lecteur && lecteur.v.id; if (id === ici) return dire("Cette vidéo est déjà en cours"); if (ici && !file.includes(ici)) file = [ici];
  file = file.filter(x => x !== id); file.splice(ensuite && ici ? file.indexOf(ici) + 1 : file.length, 0, id); majFile();
  if (ici) dire(ensuite ? "Elle sera lue juste après" : "Ajoutée à la file d'attente", "Afficher", () => aller("#/l/file")); else dire("Ajoutée à la file d'attente", "Lire", () => aller(`#/v/${file[0]}?l=file`));
}
function majFile() { if (route.nom === "l" && route.id === "file") return refaire(); const s = $(".suite"), v = route.nom === "v" && video(route.id); if (!s || !v || route.p.get("l") && route.p.get("l") !== "file") return; const a = $(".file", s); if (a) a.remove(); if (file.includes(v.id)) s.insertAdjacentHTML("afterbegin", fileHtml(v, prendreListe("file"))); }

// --- Chapitres et transcription, sous la description.
const chapitresDe = v => [...(v.texte || "").matchAll(/^((?:\d+:)?\d{1,2}:\d{2})\s+(.+)$/gm)].map(m => ({ t: secondes(m[1]), nom: m[2] }));
const lignesSt = st => (st || "").replace(/\r/g, "").split(/\n\n+/).map(b => { const m = b.match(/((?:\d+:)?\d{1,2}:\d{2})[.,]\d+\s*-->[^\n]*\n([\s\S]+)/); return m && { t: secondes(m[1]), x: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() }; }).filter(x => x && x.x);
function reperes(v) {
  if (v.embed) return ""; const c = chapitresDe(v), l = lignesSt(v.st);
  return `${c.length > 1 ? `<section class="chaps"><h3>Chapitres</h3><div class="rangee">${c.map(x => `<button data-a="temps" data-t="${x.t}"><b>${duree(x.t)}</b><span>${esc(x.nom)}</span></button>`).join("")}</div></section>` : ""}${l.length ? `<section class="transc"><h3>Transcription</h3><button class="gris" data-a="transcription" aria-expanded="false">Afficher la transcription</button><div class="tr-l" hidden>${l.map(x => `<button data-a="temps" data-t="${x.t}"><b>${duree(x.t)}</b><span>${esc(x.x)}</span></button>`).join("")}</div></section>` : ""}`;
}
function suivreLecture(t) {
  const clip = lecteur && lecteur.clip; if (clip && !clip.dedans) clip.dedans = t >= clip.d - .5 && t < clip.f; if (clip && clip.dedans && (t >= clip.f - .15 || t < clip.d - 1)) { if (t >= clip.f - .15 && t < clip.f + 1) return lecteur.aller(clip.d); fermerClip(); }
  for (const z of [".chaps", ".tr-l:not([hidden])"]) { const l = $$(z + " [data-t]"); if (!l.length) continue; const i = l.findLastIndex(b => +b.dataset.t <= t + .3); if (l[i] && !l[i].classList.contains("ici")) { l.forEach((b, j) => b.classList.toggle("ici", j === i)); const p = l[i].parentNode; if (p.matches(".tr-l")) p.scrollTop = l[i].offsetTop - p.offsetTop - p.clientHeight / 2; } }
}

// --- Clips : un extrait de 5 à 60 secondes qui se partage par un lien.
function boiteClip(id) {
  const v = video(id), d = Math.floor(v.duree), t = Math.min(Math.max(0, d - 5), lecteur && lecteur.v === v ? Math.floor(lecteur.temps()) : 0), n = Math.min(15, d - t);
  ouvrir("Créer un clip", `<form class="clip-f" data-id="${v.id}" data-d="${d}"><p class="b-texte">Choisissez un extrait de 5 à 60 secondes. Il tourne en boucle pour la personne qui ouvre le lien.</p><video src="${esc(v.src)}" poster="${esc(v.img)}" muted playsinline preload="metadata"></video><label class="champ-t"><span>Début : <b data-r="d"></b></span><input type="range" name="d" min="0" max="${d - 5}" value="${t}"></label><label class="champ-t"><span>Durée : <b data-r="n"></b></span><input type="range" name="n" min="5" max="60" value="${n}"></label><div class="copie"><input readonly aria-label="Lien du clip"><button type="button" class="bleu" data-a="copier">Copier</button></div></form>`, "petite"); majClip();
}
function majClip(e) {
  const f = $(".clip-f"), D = +f.dataset.d, d = +f.elements.d.value, n = f.elements.n; n.max = Math.min(60, D - d); const fin = d + +n.value, x = $("video", f);
  $("[data-r=d]", f).textContent = duree(d); $("[data-r=n]", f).textContent = `${n.value} secondes`; $(".copie input", f).value = `${location.href.split("#")[0]}#/v/${f.dataset.id}?t=${d}&f=${fin}`; if (!e || e.target.name === "d") x.currentTime = d + .05;
}
const clipDe = v => { const d = +route.p.get("t") || 0, f = +route.p.get("f") || 0; return f - d >= 4 && f - d <= 61 && f <= v.duree + 1 && !v.embed ? { d, f: Math.min(f, v.duree - .3) } : null; };
function fermerClip() { if (lecteur) lecteur.clip = null; const b = $(".clip-b"); if (b) b.remove(); }

// --- Explorer.
const chaleur = v => M.vues(v.id) + 3 * M.nbAimes(v.id) + 2 * M.nbComs(v.id), chaudes = l => [...l].sort((a, b) => chaleur(b) - chaleur(a) || b.le - a.le);
const TEINTES = { Nature: 145, Espace: 235, Jeux: 95, Maths: 200, Art: 320, Musique: 350, ASMR: 275, Vlog: 30, Sport: 15, Humour: 48, Tutoriel: 180 };
const pageExplorer = () => {
  const c = CATEGORIES.includes(route.p.get("c")) ? route.p.get("c") : "", l = VIDEOS.filter(v => listee(v) && !masquee(v) && (!c || v.cat === c)), lg = chaudes(l.filter(v => !v.flash)).slice(0, 30), fl = chaudes(l.filter(v => v.flash)).slice(0, 12);
  return [c || "Explorer", `<h1>${c || "Explorer"}</h1>${c ? `<a class="contour" href="#/explorer">${ico("gauche")}Toutes les catégories</a>` : `<nav class="tuiles" aria-label="Catégories">${CATEGORIES.map(k => `<a href="#/explorer?c=${k}" style="--t:${TEINTES[k]}">${k}</a>`).join("")}</nav>`}${lg.length ? `<h2 class="titre-t">${ico("tendance")}Tendances</h2><div class="longue">${lg.map((v, i) => carte(v, { forme: "num-l", num: i + 1 })).join("")}</div>` : ""}${rayon(fl)}${l.length ? "" : rien("Rien ici pour l'instant", `Soyez la première personne à publier dans ${c}.`, "", "", "creer")}`];
};
const pageHashtag = () => { let h = ""; try { h = decodeURIComponent(route.id); } catch {} const m = plat(h).replace(/[^\p{L}\p{N}_]/gu, ""); if (!m) return perdu(); const re = new RegExp("(^|[^\\p{L}\\p{N}_])#" + m + "(?![\\p{L}\\p{N}_])", "u"), l = chaudes(VIDEOS.filter(v => listee(v) && (re.test(plat(v.titre + " " + v.texte)) || (v.tags || "").split(",").some(t => plat(t).trim().replace(/^#/, "") === m) || plat(v.cat) === m))), ch = new Set(l.map(v => v.chaine)).size;
  return ["#" + h, `<div class="hash"><h1>#${esc(h)}</h1><p class="meta">${pl(l.length, "vidéo", "Aucune")} • ${pl(ch, "chaîne", "Aucune")}</p></div>${l.length ? grille(l.filter(v => !v.flash)) + rayon(l.filter(v => v.flash)) : rien("Aucune vidéo avec ce hashtag", "", "#/", "Retour à l'accueil", "loupe")}`]; };

// --- Temps de visionnage, mesuré sur cet appareil.
const tempsJour = j => Object.entries(M.e.jours[j] || {}).reduce((s, [id, x]) => { const v = video(id); return s + (v && v.reseau && estMoi(v.chaine) ? 0 : x[1] || 0); }, 0);
const enClair = s => { if (s > 0 && s < 60) return "moins d'1 min"; const m = Math.round(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? " " + m % 60 + " min" : ""}` : `${m} min`; };
const pageTemps = () => {
  const J = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { n: i === 6 ? "Auj." : new Intl.DateTimeFormat("fr", { weekday: "short" }).format(d), s: tempsJour(M.jour(+d)) }; }), max = Math.max(60, ...J.map(j => j.s)), tot = J.reduce((a, j) => a + j.s, 0);
  return ["Temps de visionnage", `<div class="reglages-p"><h1>Temps de visionnage</h1><p class="tps-g">${enClair(tot / 7)}</p><p class="meta">En moyenne par jour, sur les 7 derniers jours. Total : ${enClair(tot)}.</p><ol class="barres">${J.map(j => `<li><b>${j.s ? enClair(j.s) : ""}</b><i style="height:${Math.round(j.s / max * 130)}px"></i><span>${j.n}</span></li>`).join("")}</ol><p class="meta">Mesuré sur cet appareil. Les vidéos lues par un autre site, comme YouTube, ne sont pas comptées.</p>
    <section class="regs"><h2>Rappels</h2><label class="reg">${ico("tard")}<span><strong>Me rappeler de faire une pause</strong></span><select data-rappel="pauseMin">${[[0, "Jamais"], [15, "15 min"], [30, "30 min"], [60, "1 heure"], [90, "1 h 30"], [120, "2 heures"]].map(([n, t]) => `<option value="${n}"${M.e.pauseMin === n ? " selected" : ""}>${t}</option>`).join("")}</select></label><label class="reg">${ico("theme")}<span><strong>Me rappeler d'aller dormir</strong><em class="meta">Laissez vide pour ne rien recevoir</em></span><input type="time" data-rappel="coucher" value="${esc(M.e.coucher)}"></label></section></div>`];
};
let assis = 0, couche = "";
const lectureEnCours = () => { if (document.hidden) return null; const x = lecteur && lecteur.vid || $$(".f-page video").find(v => !v.paused); return x && !x.paused ? x : $(".f-embed iframe,.lecteur iframe"); };
function veiller(pas = 15) {
  const x = !SIMU && lectureEnCours(); if (!x) return; assis += pas; const pause = () => { if (x.pause) x.pause(); }, d = new Date(), h = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; if (boite.open) return;
  const rappel = (i, t, p) => { pause(); ouvrir(t, `<div class="rappel">${ico(i)}<p class="b-texte">${p}</p></div><div class="boutons fin-b"><a class="texte-b" href="#/temps">Réglages</a><button class="bleu" data-a="fermer">D'accord</button></div>`, "petite"); };
  if (M.e.coucher && h === M.e.coucher && couche !== M.jour()) { couche = M.jour(); return rappel("theme", "Il est l'heure de dormir", "La vidéo vous attendra demain, là où vous l'avez laissée."); }
  if (M.e.pauseMin && assis >= M.e.pauseMin * 60) { assis = 0; rappel("tard", "Une petite pause ?", `Vous regardez des vidéos depuis ${enClair(M.e.pauseMin * 60)}.`); }
}
setInterval(veiller, 15000);

// --- Recherche vocale, là où le navigateur la propose.
const Ecoute = window.SpeechRecognition || window.webkitSpeechRecognition;
function ecouter() {
  if (!Ecoute) return dire("La recherche vocale n'existe pas dans ce navigateur"); const r = new Ecoute(); let fini = false; r.lang = "fr-FR"; r.interimResults = true;
  ouvrir("Recherche vocale", `<div class="voix"><i>${ico("micro")}</i><p aria-live="polite">Parlez maintenant...</p></div>`, "petite"); const p = $(".voix p");
  r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(""); if (p.isConnected) p.textContent = t; if (e.results[e.results.length - 1].isFinal && t.trim()) { fini = true; boite.close(); rechercher(t); } };
  r.onerror = e => { if (p.isConnected) p.textContent = { "not-allowed": "Autorisez le micro dans les réglages du navigateur, puis réessayez.", "no-speech": "Je n'ai rien entendu. Réessayez.", network: "Pas de connexion internet." }[e.error] || "La recherche vocale n'a pas marché. Réessayez."; fini = true; };
  r.onend = () => { if (!fini && p.isConnected) p.textContent = "Je n'ai rien entendu. Réessayez."; }; surFermeture = () => r.abort(); try { r.start(); } catch { p.textContent = "La recherche vocale n'a pas marché. Réessayez."; }
}

// --- Chaîne : informations et accueil.
function aPropos(c) {
  const x = CHAINES[c], l = VIDEOS.filter(v => v.chaine === c && listee(v)), u = `${location.href.split("#")[0]}#/c/${c}`;
  ouvrir(esc(x.nom), `<div class="d-texte">${riche(x.texte || "") || '<span class="meta">Aucune description.</span>'}</div><h3>En savoir plus</h3><ul class="infos-c"><li>${ico("lien")}<span>${esc(u)}</span></li><li>${ico("vous")}<span>${abonnes(c)}</span></li><li>${ico("creer")}<span>${pl(l.length, "vidéo", "Aucune")}</span></li><li>${ico("tendance")}<span>${pl(l.reduce((n, v) => n + M.vues(v.id), 0), "vue", "Aucune")}</span></li></ul><div class="copie"><input readonly value="${esc(u)}" aria-label="Lien de la chaîne"><button class="bleu" data-a="copier">Copier</button></div>`, "petite");
}
function accueilChaine(c, lg, fl) {
  const pop = chaudes(lg), une = pop[0], p = postsDe(c)[0], L = listesDe(c).filter(l => l.v.some(video)), sec = (t, o, html) => `<section class="bloc"><h2 class="titre-r"><a href="#/c/${c}?o=${o}">${t}${ico("droite")}</a></h2>${html}</section>`, bande = l => `<div class="rangee">${l.map(v => carte(v, { forme: "etroite" })).join("")}</div>`;
  return `${une ? `<div class="une">${carte(une, { forme: "res" })}</div>` : ""}${lg.length > 1 ? sec("Vidéos", "videos", bande([...lg].sort((a, b) => b.le - a.le).slice(0, 12))) : ""}${fl.length ? sec("Flashs", "flashs", `<div class="rangee">${fl.slice(0, 12).map(carteFlash).join("")}</div>`) : ""}${pop.length > 3 ? sec("Vidéos populaires", "videos", bande(pop.slice(0, 12))) : ""}${L.length ? sec("Playlists", "playlists", `<div class="rangee">${L.map(l => pile({ ...l, pub: true })).join("")}</div>`) : ""}${p ? sec("Posts", "posts", fluxPosts([{ p, c }])) : ""}`;
}
Object.assign(vues, {
  explorer: pageExplorer, hashtag: pageHashtag, temps: pageTemps,
  post() { const x = trouverPost(route.id); return x && x.p.id === route.id ? ["Post de " + CHAINES[x.c].nom, `<div class="post-page">${carteP(x.p, x.c, true)}<section class="coms" data-coms="${x.p.id}" aria-label="Commentaires"></section></div>`] : perdu(); },
});

const actionsPlus = {
  "post-aime": b => { if (Reseau.exige("aime")) return; const o = M.avis(b.dataset.id, 1); majPost(b.dataset.id); dire(o ? "Vous aimez ce post" : "Avis supprimé"); },
  voter: b => { if (Reseau.exige("aime")) return; const { p } = trouverPost(b.dataset.id), k = `${p.id}-${b.dataset.i}`, avant = p.s.map((_, i) => `${p.id}-${i}`).find(x => M.e.avis[x] === 1); if (avant && avant !== k) M.avis(avant, 1); M.avis(k, 1); majPost(p.id); const n = $(`[data-post="${p.id}"] [data-i="${b.dataset.i}"]`); if (n) n.focus({ focusVisible: false }); },
  "post-lien": b => copier(`${location.href.split("#")[0]}#/post/${b.dataset.id}`), poster: () => { fermerMenu(); boitePost(); },
  "post-sondage": b => { const z = $(".po-sond"), o = z.hidden; z.hidden = !o; b.setAttribute("aria-pressed", o); b.lastChild.textContent = o ? "Retirer le sondage" : "Ajouter un sondage"; if (o) $("input", z).focus(); },
  "post-menu": b => { const { p, c } = trouverPost(b.dataset.id); ouvrirMenu(b, estMoi(c) ? [{ i: "crayon", t: "Modifier", f: () => boitePost(p.id) }, { i: "poubelle", t: "Supprimer", f: () => confirmer("Supprimer ce post ?", "Le post et son sondage ne seront plus visibles.", "Supprimer", () => { M.e.posts = M.e.posts.filter(x => x !== p); M.garder(); dire("Post supprimé"); if (route.nom === "post") aller(`#/c/${c}?o=posts`); else refaire(); }) }] : [{ i: "partage", t: "Copier le lien", f: () => actionsPlus["post-lien"](b) }, { i: "drapeau", t: "Signaler", f: () => signaler({ id: p.id, titre: p.t.slice(0, 60) }) }]); },
  transcription: b => { const z = $(".tr-l"), o = z.hidden; z.hidden = !o; b.setAttribute("aria-expanded", o); b.textContent = o ? "Masquer la transcription" : "Afficher la transcription"; },
  clip: b => boiteClip(b.dataset.id), "clip-fin": () => { fermerClip(); history.replaceState(history.state, "", "#/v/" + route.id); adresse = adresseLecteur = location.hash; }, voix: ecouter, apropos: b => aPropos(b.dataset.id),
  "file-vider": () => { file = []; refaire(); dire("File d'attente vidée"); },
  "p-retirer-post": b => { const q = patron(); q.retires = [b.dataset.id, ...(q.retires || [])].slice(0, 300); M.garder(); refaire(); dire("Post retiré du site"); },
};
document.addEventListener("submit", e => { if (e.target.matches(".post-f")) { e.preventDefault(); publierPost(e.target); } if (e.target.matches(".cherche-c")) { e.preventDefault(); const q = $("input", e.target).value.trim(); if (q) aller(`#/c/${route.id}?o=recherche&q=${encodeURIComponent(q)}`); } if (e.target.matches(".clip-f")) e.preventDefault(); });
document.addEventListener("input", e => { if (e.target.closest(".clip-f") && e.target.type === "range") majClip(e); const k = e.target.id === "po-t" && $('[data-compte="po-t"]'); if (k) k.textContent = `${e.target.value.length}/800`; });
document.addEventListener("change", e => { const k = e.target.dataset.rappel; if (!k) return; M.regler(k, k === "pauseMin" ? +e.target.value : e.target.value); assis = 0; dire("Rappel enregistré"); });
