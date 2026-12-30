// La mise en ligne : choix du fichier ou du lien, analyse du format, conversion si besoin, puis les étapes de publication.
let envoi = null, fileEnvoi = [];
let _mb; const outilVideo = () => _mb = _mb || import("./lib/mediabunny.min.js").catch(e => { _mb = null; throw e; });
const attendre = (el, ev, ms) => new Promise((ok, non) => { const t = setTimeout(() => non(new Error("délai")), ms); el.addEventListener(ev, () => { clearTimeout(t); ok(); }, { once: true }); el.addEventListener("error", () => { clearTimeout(t); non(new Error("lecture")); }, { once: true }); });
const EXT = /\.(mp4|m4v|mov|qt|webm|mkv|ts|m2ts|mts|3gp|avi|wmv|flv|mpg|mpeg|ogv)$/i, FLASH_MAX = 180;
const LANGUES = ["Français", "Anglais", "Arabe", "Espagnol", "Portugais", "Allemand", "Italien", "Autre", "Sans paroles"];
const VISIBILITES = { public: ["Publique", "Tout le monde peut la trouver et la regarder"], lien: ["Non répertoriée", "Seules les personnes qui ont le lien peuvent la regarder"], prive: ["Privée", "Vous seul pouvez la regarder"], prog: ["Programmer", "Elle devient publique à la date choisie"] };
const visDe = v => v.prog && v.prog > Date.now() ? "prog" : v.vis || "public";
const listee = v => visDe(v) === "public", regardable = v => ["public", "lien"].includes(visDe(v)) || estMoi(v.chaine);

let typeEnvoi = "video";
function boitePublier() {
  if (Reseau.exige("publier") || exigeChaine(boitePublier)) return;
  envoi = null; fileEnvoi = []; if (typeEnvoi === "post") typeEnvoi = "video"; const T = { video: "Vidéo", flash: "Flash", post: "Post", lien: "Lien" };
  ouvrir("Mettre en ligne des vidéos", `<label class="depot"><i>${ico("envoi")}</i><strong><span class="sur-pc">Glissez-déposez vos fichiers vidéo</span><span class="sur-tel">Choisissez dans votre galerie</span></strong><span class="meta">MP4, MOV, WebM, MKV... même lourds. YouVista vérifie le format et convertit si besoin.${Reseau.connecte() ? " Un fichier reste sur cet appareil : pour que tout le monde voie la vidéo, utilisez un lien." : ""}</span><input type="file" accept="video/*,.mkv,.mov,.m4v,.webm,.ts,.mts,.m2ts" multiple class="invisible"><b class="bleu"><span class="sur-pc">Sélectionner des fichiers</span><span class="sur-tel">Ouvrir la galerie</span></b></label><label class="filmer sur-tel">${ico("creer")}Filmer maintenant<input type="file" accept="video/*" capture="environment" class="invisible"></label><p class="meta place-l" aria-live="polite"></p><p class="ou">ou</p><form class="par-lien"><label class="champ-t"><span>Lien d'une vidéo déjà en ligne</span><input id="url" type="url" required placeholder="https://" inputmode="url"></label><p class="meta">YouTube, Dailymotion, Vimeo, Internet Archive ou lien direct .mp4. N'utilise aucun espace.</p><p class="erreur" role="alert"></p><button class="gris">Continuer</button></form>${Simu ? Simu.essais() : ""}<div class="type-e sur-tel" role="group" aria-label="Type de contenu">${Object.entries(T).map(([k, t]) => `<button data-a="type-e" data-id="${k}" aria-pressed="${k === typeEnvoi}">${t}</button>`).join("")}</div>`, "publier choix-e"); boite.dataset.type = typeEnvoi;
  Coffre.libre().then(n => { const z = $(".place-l"); if (z && n) z.textContent = `Place disponible sur cet appareil : environ ${mo(n)}`; });
}

// Lecture rapide par le navigateur : durée, dimensions, images pour la miniature.
async function analyser(src, local) {
  const x = Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "auto", src }); await attendre(x, "loadedmetadata", 15000);
  if (!isFinite(x.duration)) { const p = attendre(x, "durationchange", 4000).catch(() => {}); x.currentTime = 1e7; await p; }
  const d = isFinite(x.duration) ? x.duration : 0, r = { duree: d, l: x.videoWidth, h: x.videoHeight, flash: x.videoHeight > x.videoWidth && d <= FLASH_MAX, images: [] }; if (!x.videoWidth) throw new Error("lecture");
  if (local) for (const p of [.1, .5, .85]) try { const s = attendre(x, "seeked", 6000); x.currentTime = Math.max(.01, d * p); await s; r.images.push(reduite(x, x.videoWidth, x.videoHeight)); } catch { break; }
  x.removeAttribute("src"); x.load(); return r;
}
const reduite = (src, l, h) => { const k = document.createElement("canvas"), e = Math.min(1, 640 / Math.max(l, h)); k.width = Math.max(1, Math.round(l * e)); k.height = Math.max(1, Math.round(h * e)); k.getContext("2d").drawImage(src, 0, 0, k.width, k.height); return k.toDataURL("image/jpeg", .8); };

// Lecture approfondie : le vrai contenu du fichier (format, image, son).
const NOMS = { avc: "H.264", hevc: "H.265 (HEVC)", vp8: "VP8", vp9: "VP9", av1: "AV1", aac: "AAC", mp3: "MP3", opus: "Opus", vorbis: "Vorbis", flac: "FLAC", ac3: "Dolby AC-3", eac3: "Dolby E-AC-3" }, nomDe = c => c ? NOMS[c] || (/^pcm/.test(c) ? "PCM" : c.toUpperCase()) : "inconnu";
async function examiner(f) {
  const B = await outilVideo(), entree = new B.Input({ source: new B.BlobSource(f), formats: B.ALL_FORMATS });
  try {
    const v = await entree.getPrimaryVideoTrack(); if (!v) throw new Error("sans image"); const a = await entree.getPrimaryAudioTrack(), st = await v.computePacketStats(120);
    const r = { type: (await entree.getFormat()).name, video: v.codec, audio: a ? a.codec : null, l: v.displayWidth, h: v.displayHeight, ips: Math.round(st.averagePacketRate), duree: await entree.computeDuration(), lisible: await v.canDecode(), sonLisible: a ? await a.canDecode() : true, images: [] };
    if (r.lisible) { const s = new B.CanvasSink(v, { width: Math.min(640, r.l) }); for (const p of [.1, .5, .85]) try { const w = await s.getCanvas(r.duree * p); if (w) r.images.push(reduite(w.canvas, w.canvas.width, w.canvas.height)); } catch { break; } }
    return r;
  } finally { entree.dispose && entree.dispose(); }
}
// Partout = ce que tous les téléphones et navigateurs savent lire.
const universel = i => i && /mp4|quicktime/i.test(i.type) && i.video === "avc" && (!i.audio || ["aac", "mp3"].includes(i.audio));

async function choisir(fichiers) {
  const l = [...(fichiers || [])].filter(f => f.type.startsWith("video/") || EXT.test(f.name)); if (!l.length) return fichiers && fichiers.length ? dire("Ce fichier n'est pas une vidéo") : undefined;
  fileEnvoi = l.slice(1, 15); preparer(l[0]);
}
async function preparer(f) {
  const la = envoi = { blob: f }; ouvrir("Mettre en ligne une vidéo", `<div class="attente-e"><div class="rond-attente on"></div><p>Analyse de « ${esc(f.name)} » (${mo(f.size)})...</p></div>`, "publier"); const url = URL.createObjectURL(f);
  const [n, i] = await Promise.all([analyser(url, true).catch(() => null), examiner(f).catch(() => null)]); if (envoi !== la || !boite.open) return URL.revokeObjectURL(url);
  if (!n && !(i && i.lisible)) { URL.revokeObjectURL(url); boitePublier(); $(".par-lien .erreur").textContent = i ? `Ce navigateur ne sait pas lire l'image de ce fichier (${nomDe(i.video)}). Essayez avec Chrome ou Safari à jour, ou enregistrez la vidéo en MP4.` : "Ce fichier est abîmé ou dans un format trop ancien (AVI, WMV, FLV...). Enregistrez-le en MP4, puis réessayez."; return; }
  const im = n && n.images.length ? n.images : i ? i.images : [], d = n && n.duree || i && i.duree || 0, l = n ? n.l : i.l, h = n ? n.h : i.h;
  formulaire({ duree: d, l, h, natif: !!n, info: i, images: im, flash: typeEnvoi === "flash" || h > l && d <= FLASH_MAX, blob: f, src: url, img: im[1] || im[0] || "", titre: f.name.replace(/\.\w+$/, "").replace(/[_-]+/g, " ").slice(0, 100), texte: "", cat: "Vlog", debut: 0, fin: d, qualite: "auto", son: true });
}

const radio = (nom, val, t, d, on, x = "") => `<label class="choix-r"><input type="radio" name="${nom}" value="${val}"${on ? " checked" : ""} ${x}><span><strong>${t}</strong>${d ? `<em>${d}</em>` : ""}</span></label>`;
const chrono = s => duree(Math.floor(s)) + (s % 1 ? "," + Math.floor(s % 1 * 10) : "");
function formulaire(f, modif) {
  envoi = { ...f, modif }; const im = f.images || [], fichier = !!f.blob && !modif, E = [["details", "Détails"], ...(fichier ? [["fichier", "Vidéo et son"]] : []), ["elements", "Éléments"], ["visibilite", "Visibilité"]];
  const vis = visDe(f), dl = new Date((f.prog && f.prog > Date.now() ? f.prog : Date.now() + 864e5) - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  ouvrir(modif ? "Modifier la vidéo" : fileEnvoi.length ? `Mettre en ligne (encore ${pl(fileEnvoi.length, "vidéo")} après)` : "Mettre en ligne", `<form class="details" novalidate><ol class="etapes">${E.map(([k, t]) => `<li><button type="button" data-a="etape" data-id="${k}"><i></i>${t}</button></li>`).join("")}</ol>
  <div class="d-corps">
    <section data-etape="details"><label class="champ-t"><span>Titre (obligatoire)<b data-compte="d-titre"></b></span><input id="d-titre" required maxlength="100" value="${esc(f.titre || "")}" placeholder="Ajoutez un titre décrivant votre vidéo"></label><label class="champ-t"><span>Description<b data-compte="d-texte"></b></span><textarea id="d-texte" rows="5" maxlength="5000" placeholder="Présentez votre vidéo à vos spectateurs. Écrivez 0:00 Intro pour créer des chapitres, #mot pour un hashtag.">${esc(f.texte || "")}</textarea></label>
      <h3 class="tags-n"></h3><div class="tags-s" role="group" aria-label="Hashtags suggérés"></div>
      <h3>Miniature</h3><div class="minis">${im.map((s, i) => `<button type="button" data-a="miniature" data-i="${i}" aria-pressed="${s === f.img}" aria-label="Image ${i + 1}"><img src="${s}" alt=""></button>`).join("")}<label class="importer">${ico("plus")}Importer<input type="file" accept="image/*" class="invisible" data-image></label></div>
      ${modif ? "" : `<label class="champ-t"><span>Playlist</span><select id="d-liste"><option value="">Aucune</option>${M.e.listes.map(l => `<option value="${esc(l.id)}">${esc(l.nom)}</option>`).join("")}</select></label>`}
      <h3>Audience</h3><p class="meta">Cette vidéo est-elle conçue pour les enfants ?</p>${radio("d-enfants", "1", "Oui, elle est conçue pour les enfants", "Les commentaires seront désactivés", f.enfants === true)}${radio("d-enfants", "0", "Non, elle n'est pas conçue pour les enfants", "", f.enfants === false || !!modif && f.enfants !== true, "required")}
      <details class="plus-o"><summary>Plus d'options</summary><label class="champ-t"><span>Catégorie</span><select id="d-cat">${CATEGORIES.map(c => `<option${c === f.cat ? " selected" : ""}>${c}</option>`).join("")}</select></label><label class="champ-t"><span>Tags, séparés par des virgules<b data-compte="d-tags"></b></span><input id="d-tags" maxlength="500" value="${esc(f.tags || "")}"></label><label class="champ-t"><span>Langue de la vidéo</span><select id="d-langue"><option value="">Non précisée</option>${LANGUES.map(c => `<option${c === f.langue ? " selected" : ""}>${c}</option>`).join("")}</select></label><label class="champ-t"><span>Licence</span><select id="d-licence"><option value="">Licence YouVista standard</option><option value="cc"${f.licence === "cc" ? " selected" : ""}>Creative Commons, réutilisation autorisée</option></select></label>${inter("d-promo", "Contient une communication commerciale (placement de produit, sponsor)", f.promo)}</details></section>
    ${fichier ? `<section data-etape="fichier">${etatFichier(f)}
      <h3>Format</h3>${radio("d-format", "video", "Vidéo", "Affichée en entier, sans limite de durée", !f.flash)}${radio("d-format", "flash", "Flash", "Vertical, 3 minutes maximum. Une vidéo large est recadrée au centre.", f.flash)}
      <h3>Couper</h3><div class="coupe"><video src="${esc(f.src)}#t=0.1" muted playsinline preload="metadata"${f.natif ? "" : " hidden"}></video><label>Début <b>${chrono(0)}</b><input type="range" id="d-debut" min="0" max="${f.duree}" step="0.1" value="0"></label><label>Fin <b>${chrono(f.duree)}</b><input type="range" id="d-fin" min="0" max="${f.duree}" step="0.1" value="${f.duree}"></label></div>
      <label class="champ-t"><span>Qualité</span><select id="d-qualite"></select></label>${inter("d-son", "Garder le son", true)}<p class="meta bilan" aria-live="polite"></p></section>` : ""}
    <section data-etape="elements">${f.embed ? '<p class="meta">Les sous-titres d\'une vidéo ajoutée par lien se règlent sur son site d\'origine.</p>' : `<h3>Sous-titres</h3><p class="meta">Importez un fichier .srt ou .vtt.</p><p class="st-etat">${f.st ? "Sous-titres ajoutés" : "Aucun sous-titre"}</p><div class="boutons"><label class="gris">${ico("envoi")}Importer des sous-titres<input type="file" accept=".srt,.vtt,text/vtt" class="invisible" data-st></label><button type="button" class="texte-b" data-a="st-x"${f.st ? "" : " hidden"}>Retirer</button></div>`}
      <h3>Commentaires</h3>${radio("d-com", "1", "Activés", "", f.sansCom !== true)}${radio("d-com", "0", "Désactivés", "", f.sansCom === true)}
      ${modif ? "" : `<h3>Droits d'auteur</h3>${inter("d-droits", "J'ai créé cette vidéo, ou j'ai l'autorisation de l'utiliser, musique comprise", false)}<p class="meta">YouVista ne vérifie pas les droits automatiquement : c'est votre responsabilité.</p>`}</section>
    <section data-etape="visibilite"><h3>Qui peut la regarder ?</h3>${Object.entries(VISIBILITES).map(([k, [t, d]]) => radio("d-vis", k, t, d, k === vis)).join("")}<label class="champ-t date-p" hidden><span>Date et heure</span><input type="datetime-local" id="d-prog" value="${dl}"></label><p class="meta">${porteeAvant(f)}</p></section>
  </div>
  <aside><div class="d-image">${f.img ? `<img src="${esc(f.img)}" alt="">` : ico("play")}</div><p class="meta">${f.blob ? `Fichier : ${esc(f.blob.name || "")} (${mo(f.blob.size)})` : f.site ? `Lien ${esc(f.site)}, aucun espace utilisé` : ""}</p><p class="meta f-dest"></p></aside>
  <p class="erreur" role="alert"></p><div class="avance" hidden><div class="cond"><i><u></u></i></div><p role="status"></p></div>
  <div class="boutons fin-b"><button type="button" class="texte-b" data-a="etape-r" hidden>Retour</button><button type="button" class="blanc" data-a="etape-s">Suivant</button><button class="bleu" hidden>${modif ? "Enregistrer" : "Publier"}</button></div></form>`, "publier grande");
  envoi.etapes = E.map(e => e[0]); allerEtape(envoi.etapes[0]); suivreForme(); if (!modif) $("#d-titre").select();
}
function etatFichier(f) {
  const i = f.info, ok = universel(i), L = [];
  if (i) L.push(["Image", `${nomDe(i.video)}, ${i.l} × ${i.h}, ${i.ips} images par seconde`, i.lisible || f.natif], ["Son", i.audio ? nomDe(i.audio) : "Aucun son dans ce fichier", !i.audio || i.sonLisible], ["Lecture partout", ok ? "Ce fichier fonctionne sur tous les appareils" : "Certains appareils ne savent pas le lire. La qualité « Conseillée » le convertit.", ok]);
  else L.push(["Lecture", "Ce navigateur lit ce fichier, mais il ne peut pas le convertir.", true]);
  return `<h3>Vérification du fichier</h3><ul class="controle">${L.map(([t, d, b]) => `<li class="${b ? "" : "alerte"}">${ico(b ? "coche" : "info")}<span><strong>${t}</strong><em>${d}</em></span></li>`).join("")}</ul>`;
}
function allerEtape(k) {
  const l = envoi.etapes, n = l.indexOf(k); envoi.etape = k; $$("[data-etape]", boite).forEach(s => { s.hidden = s.dataset.etape !== k; });
  $$(".etapes button", boite).forEach((b, i) => { b.toggleAttribute("aria-current", i === n); if (i === n) b.setAttribute("aria-current", "step"); b.classList.toggle("faite", i < n); });
  $('[data-a="etape-r"]', boite).hidden = !n; $('[data-a="etape-s"]', boite).hidden = n === l.length - 1; $(".details .fin-b .bleu", boite).hidden = !envoi.modif && n < l.length - 1; $(".details>.erreur", boite).textContent = ""; boite.scrollTop = 0;
}
// Vérifie une étape ; renvoie vrai si on peut continuer.
function etapeValide(k) {
  const s = $(`[data-etape="${k}"]`, boite); allerEtape(k); for (const c of $$("input,select,textarea", s)) if (!c.checkValidity()) { const d = c.closest("details"); if (d) d.open = true; if (c.type === "radio") { $(".details>.erreur", boite).textContent = "Dites si la vidéo est conçue pour les enfants."; c.focus(); } else c.reportValidity(); return false; }
  const non = m => { $(".details>.erreur", boite).textContent = m; return false; };
  if (k === "elements" && $('[name="d-droits"]', s) && !$('[name="d-droits"]', s).checked) return non("Confirmez que vous avez le droit d'utiliser cette vidéo.");
  if (k === "fichier") { const f = envoi, t = plan(); if (f.fin - f.debut < .5) return non("La vidéo doit durer au moins une demi-seconde."); if (f.flash && f.fin - f.debut > FLASH_MAX + .5) return non("Un Flash dure 3 minutes maximum. Coupez la vidéo, ou choisissez le format Vidéo."); if (t.convertir && !t.possible) return non(t.pourquoi); }
  if (k === "visibilite" && $('[name="d-vis"]:checked', s).value === "prog" && !(new Date($("#d-prog").value).getTime() > Date.now())) return non("Choisissez une date dans le futur.");
  return true;
}

// Ce qu'il faudra faire du fichier selon les choix.
function plan() {
  const f = envoi, i = f.info, coupe = f.debut > .05 || f.fin < f.duree - .05, large = f.flash && f.l >= f.h * .99 && f.l !== f.h, q = f.qualite, cote = Math.min(f.l, f.h), cible = /^\d+$/.test(q) ? Math.min(+q, large ? f.h : cote) : 0;
  const convertir = coupe || large || !f.son && !!(i && i.audio) || !!cible && cible < (large ? f.h : cote) || q === "auto" && !universel(i) && !!i && i.lisible || !f.natif;
  const possible = !!(i && i.lisible && window.VideoEncoder), d = Math.max(0, f.fin - f.debut), p = cible || (large ? f.h : cote), sec = p >= 2160 ? 26e6 : p >= 1440 ? 14e6 : p >= 1080 ? 7e6 : p >= 720 ? 4e6 : p >= 480 ? 1.8e6 : 1e6;
  const recode = large || !!cible && cible < (large ? f.h : cote) || convertir && i && i.video !== "avc";
  return { convertir, possible, coupe, large, cible, taille: convertir ? recode ? Math.min(d * sec / 8, f.blob.size * 3) : f.blob.size * d / (f.duree || 1) : f.blob.size, pourquoi: window.VideoEncoder ? "Ce navigateur ne peut pas modifier ce fichier. Gardez la qualité « Fichier d'origine », sans couper ni recadrer." : "Ce navigateur ne sait pas convertir les vidéos. Mettez-le à jour, ou gardez le fichier d'origine sans couper." };
}
function suivreForme() {
  const f = envoi, B = boite; for (const c of $$("[data-compte]", B)) { const x = $("#" + c.dataset.compte, B); c.textContent = `${x.value.length}/${x.maxLength}`; }
  const vis = $('[name="d-vis"]:checked', B).value; $(".date-p", B).hidden = vis !== "prog"; const fl = $('[name="d-format"]:checked', B); if (fl) f.flash = fl.value === "flash"; majTags();
  $(".f-dest", B).textContent = `${f.flash ? "Publiée dans les Flashs" : "Publiée dans les Vidéos"}, visibilité : ${VISIBILITES[vis][0].toLowerCase()}.`;
  const q = $("#d-qualite", B); if (!q) return; const cote = f.flash && f.l > f.h ? f.h : Math.min(f.l, f.h), i = f.info;
  const O = [["auto", universel(i) || !i ? "Conseillée : fichier d'origine" : "Conseillée : convertir pour tous les appareils"], ...(f.natif && i && !universel(i) ? [["origine", "Fichier d'origine, sans conversion"]] : []), ...(i ? [2160, 1440, 1080, 720, 480, 360].filter(p => p < cote).map(p => [String(p), `Réduire en ${p}p${p >= 2160 ? " (4K)" : ""}`]) : [])];
  const cle = O.map(o => o[0]).join(); if (q.dataset.cle !== cle) { q.innerHTML = O.map(([v, t]) => `<option value="${v}">${t}</option>`).join(""); q.dataset.cle = cle; if (O.some(o => o[0] === f.qualite)) q.value = f.qualite; } f.qualite = q.value;
  f.debut = +$("#d-debut", B).value; f.fin = +$("#d-fin", B).value; f.son = $('[name="d-son"]', B).checked; $("#d-debut", B).previousElementSibling.textContent = chrono(f.debut); $("#d-fin", B).previousElementSibling.textContent = chrono(f.fin);
  const p = plan(); $(".bilan", B).textContent = `Durée : ${duree(Math.max(0, f.fin - f.debut))}. ${p.convertir ? `Taille estimée : environ ${mo(p.taille)}. La préparation se fait au moment de publier.` : `Taille : ${mo(p.taille)}. Aucune conversion nécessaire.`}`;
}

// Convertit, coupe et recadre directement sur l'appareil. Le résultat est écrit au fur et à mesure sur le disque : la mémoire ne se remplit pas.
async function convertir(f, p, nom, avance) {
  const B = await outilVideo(), entree = new B.Input({ source: new B.BlobSource(f.blob), formats: B.ALL_FORMATS }); let sortie = null;
  try {
    const mp4 = await B.canEncodeVideo("avc"), l = f.l, h = f.h, W = p.large ? Math.floor(h * 9 / 16 / 2) * 2 : l, H = h, video = {}, audio = {}, garderSon = f.info.audio && f.son;
    const aac = garderSon && (f.info.audio === "aac" || await B.canEncodeAudio("aac")), ext = mp4 || f.info.video === "avc" && !p.large && !p.cible ? "mp4" : "webm";
    if (p.large) { video.crop = { left: Math.floor((l - W) / 2), top: 0, width: W, height: Math.floor(H / 2) * 2 }; } if (p.cible) { const k = p.cible / Math.min(W, H); if (k < 1) { video.width = Math.round(W * k / 2) * 2; video.height = Math.round(H * k / 2) * 2; video.fit = "fill"; } }
    video.codec = ext === "mp4" ? "avc" : await B.getFirstEncodableVideoCodec(["vp9", "av1", "vp8"]); video.quality = new B.Quality("high");
    if (!garderSon) audio.discard = true; else { audio.codec = ext === "webm" ? "opus" : aac ? "aac" : f.info.audio === "mp3" ? "mp3" : "opus"; if (audio.codec !== f.info.audio) audio.quality = new B.Quality("high"); }
    sortie = await Coffre.fichierNeuf(`${nom}.${ext}`); const cible = sortie ? new B.StreamTarget(sortie.flux, { chunked: true }) : new B.BufferTarget();
    const out = new B.Output({ format: ext === "mp4" ? new B.Mp4OutputFormat({ fastStart: sortie ? false : "in-memory" }) : new B.WebMOutputFormat(), target: cible });
    const c = await B.Conversion.init({ input: entree, output: out, tracks: "primary", video, audio, ...(p.coupe ? { trim: { start: f.debut, end: f.fin } } : {}), showWarnings: false });
    if (!c.isValid || c.discardedTracks.some(d => d.track.type === "video" || d.track.type === "audio" && garderSon)) throw new Error("conversion"); f.arret = () => c.cancel(); c.onProgress = avance; await c.execute();
    return sortie ? { fichier: `${nom}.${ext}`, blob: await Coffre.lireFichier(`${nom}.${ext}`) } : { blob: new Blob([cible.buffer], { type: "video/" + ext }) };
  } catch (e) { if (sortie) await Coffre.jeterFichier(sortie.nom); throw e; } finally { entree.dispose && entree.dispose(); f.arret = null; }
}
const versVtt = t => { t = t.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").trim(); if (!/\d\d:\d\d[.,]\d{3}\s*-->/.test(t)) return ""; return /^WEBVTT/.test(t) ? t : "WEBVTT\n\n" + t.replace(/(\d\d:\d\d:\d\d),(\d{3})/g, "$1.$2"); };

async function publier(form) {
  const f = envoi; if (!f || f.enCours) return; for (const k of f.etapes) if (!etapeValide(k)) return; allerEtape(f.etapes.at(-1));
  const val = n => { const c = $(`[name="${n}"]:checked`, form); return c && c.value; }, vis = val("d-vis"), prog = vis === "prog" ? new Date($("#d-prog").value).getTime() : 0, enfants = val("d-enfants") === "1";
  const x = { titre: $("#d-titre").value.trim(), texte: $("#d-texte").value.trim(), cat: $("#d-cat").value, img: f.img || "", tags: $("#d-tags").value.trim(), langue: $("#d-langue").value, licence: $("#d-licence").value, promo: !!val("d-promo"), enfants, sansCom: enfants || val("d-com") === "0", vis: vis === "prog" ? "public" : vis, prog, st: f.st || "" };
  if (!x.titre) { etapeValide("details"); $(".details>.erreur", form).textContent = "Ajoutez un titre."; return; }
  const b = $(".fin-b .bleu", form), av = $(".avance", form), err = m => { av.hidden = true; b.disabled = false; b.textContent = f.modif ? "Enregistrer" : "Publier"; f.enCours = false; $(".details>.erreur", form).textContent = m; }, dit = (t, n) => { av.hidden = false; $("u", av).style.width = Math.round(n * 100) + "%"; $("p", av).textContent = `${t} ${Math.round(n * 100)} %. Gardez cette page ouverte.`; };
  b.disabled = true; b.textContent = "Enregistrement..."; f.enCours = true; $(".details>.erreur", form).textContent = ""; let veille = null, garde = null;
  try {
    if (f.modif) { await (video(f.id).reseau ? Reseau : Coffre).modifier(f.id, x); f.enCours = false; boite.close(); afficher(false); return dire("Modifications enregistrées"); }
    const id = "m-" + M.nouvelId(); let r = {}, d = f.duree || 0; const liste = $("#d-liste").value;
    if (f.blob) {
      const p = plan(), libre = await Coffre.libre(); if (libre && p.taille > libre) return err(`Il manque de la place : la vidéo prend environ ${mo(p.taille)}, il reste ${mo(libre)}. Réduisez la qualité, ou ajoutez-la avec un lien.`);
      try { veille = await navigator.wakeLock.request("screen"); } catch {}
      if (p.convertir) { dit("Conversion :", 0); r = await convertir(f, p, id, n => dit("Conversion :", n)); d = f.fin - f.debut; } else { dit("Enregistrement :", 0); r = await Coffre.copier(f.blob, id, n => dit("Enregistrement :", n), a => { f.arret = a; }); }
      if (envoi !== f) { if (r.fichier) await Coffre.jeterFichier(r.fichier); return; } garde = r.fichier;
    }
    const v = await (enLigne() && !f.blob ? Reseau : Coffre).ajouter({ id, chaine: M.e.actif, ...x, le: Date.now(), duree: d, flash: !!f.flash, blob: r.blob, fichier: r.fichier, embed: f.embed, lien: f.lien }); garde = null; lacher(f.src); envoi = null;
    if (liste && M.liste(liste)) M.dansListe(liste, id); M.notifier(visDe(v) === "prog" ? `Votre vidéo « ${v.titre} » est programmée` : `Votre vidéo « ${v.titre} » est en ligne`, v.id); refaire(); menus();
    const suite = fileEnvoi.length; ouvrir(visDe(v) === "prog" ? "Vidéo programmée" : "Vidéo publiée", `<div class="publiee"><a href="${lienDe(v)}">${image(v)}</a><strong>${esc(v.titre)}</strong><p class="meta">${visDe(v) === "prog" ? `Publique le ${new Intl.DateTimeFormat("fr", { dateStyle: "long", timeStyle: "short" }).format(v.prog)}. ` : ""}${v.taille ? `${mo(v.taille)} sur cet appareil. ` : ""}${portee(v)}</p></div><div class="boutons fin-b"><button class="texte-b" data-a="fermer">Fermer</button><a class="${suite ? "gris" : "bleu"}" href="${lienDe(v)}">Regarder</a>${suite ? `<button class="bleu" data-a="envoi-suite">Vidéo suivante (${suite})</button>` : ""}</div>`, "petite");
  } catch (e) { if (garde) Coffre.jeterFichier(garde); if (envoi !== f) return; err(e && e.code ? e.code === "RESEAU" ? "Pas de connexion internet. Réessayez dans un instant." : "Le serveur a refusé la vidéo. Rechargez la page, puis réessayez." : e && e.name === "QuotaExceededError" ? "Il n'y a plus assez de place sur cet appareil. Supprimez une vidéo, réduisez la qualité, ou ajoutez-la avec un lien." : e && e.message === "conversion" ? "Ce navigateur ne peut pas convertir cette vidéo. Choisissez « Fichier d'origine » si l'option existe, ou essayez avec Chrome à jour." : "L'enregistrement a échoué. Le navigateur bloque peut-être le stockage (navigation privée)."); }
  finally { if (veille) veille.release().catch(() => {}); }
}
const enLigne = () => Reseau.connecte(), portee = v => enLigne() && !v.taille ? "Elle est sur votre chaîne." : "Elle est sur votre chaîne, visible sur cet appareil.";
const porteeAvant = f => enLigne() ? f.blob || f.taille ? "Un fichier reste sur cet appareil. Pour que les autres voient la vidéo, ajoutez-la avec un lien." : "" : "Tant que vous n'êtes pas connecté à un compte en ligne, la vidéo est visible uniquement sur cet appareil.";
const lacher = src => { const x = $(".coupe video"); if (x) { x.removeAttribute("src"); x.load(); } if (src && src.startsWith("blob:")) URL.revokeObjectURL(src); };
function finirEnvoi() { const f = envoi; if (f && f.arret) f.arret(); if (f && !f.modif) lacher(f.src); envoi = null; }
addEventListener("beforeunload", e => { if (envoi && envoi.enCours) e.preventDefault(); });
const actionsEnvoi = {
  etape: b => { const l = envoi.etapes, n = l.indexOf(b.dataset.id), ici = l.indexOf(envoi.etape); if (envoi.enCours) return; if (n > ici) for (let i = ici; i < n; i++) if (!etapeValide(l[i])) return; allerEtape(b.dataset.id); },
  "etape-s": () => { const l = envoi.etapes, n = l.indexOf(envoi.etape); if (etapeValide(l[n])) allerEtape(l[n + 1]); }, "etape-r": () => { if (!envoi.enCours) allerEtape(envoi.etapes[envoi.etapes.indexOf(envoi.etape) - 1]); },
  "st-x": b => { envoi.st = ""; b.hidden = true; $(".st-etat").textContent = "Aucun sous-titre"; }, "envoi-suite": () => { const f = fileEnvoi.shift(); if (f) preparer(f); },
};
$(".boite").addEventListener("input", e => { if (!envoi || !envoi.etapes || !e.target.closest(".details")) return; const t = e.target; if (t.id === "d-debut" || t.id === "d-fin") { const a = $("#d-debut"), z = $("#d-fin"); if (+a.value > +z.value) (t === a ? z : a).value = t.value; const v = $(".coupe video"); if (v && !v.hidden) v.currentTime = +t.value; } suivreForme(); });
$(".boite").addEventListener("change", async e => { const t = e.target; if (!envoi || !t.matches("[data-st]") || !t.files[0]) return; const f = t.files[0], s = f.size < 2e6 ? versVtt(await f.text()) : ""; t.value = ""; if (!s) return dire("Ce fichier de sous-titres n'est pas reconnu"); envoi.st = s; $(".st-etat").textContent = `Sous-titres ajoutés : ${f.name}`; $('[data-a="st-x"]').hidden = false; });
