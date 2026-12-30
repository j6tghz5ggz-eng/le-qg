const page = $("#contenu"), boite = $(".boite"), miniBoite = $(".mini-boite"), idees = $(".idees");
let lecteur = null, flashsActifs = null;

// Messages en bas de l'écran, avec une action possible.
let tt, suiteToast;
function dire(t, mot, f) { const b = $(".toast"); b.innerHTML = `<span>${esc(t)}</span>${mot ? `<button data-a="toast">${mot}</button>` : ""}`; suiteToast = f; b.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => b.classList.remove("on"), mot ? 5000 : 3000); }
async function copier(t) { try { await navigator.clipboard.writeText(t); dire("Lien copié dans le presse-papiers"); return true; } catch { dire("Copie impossible ici : sélectionnez le lien à la main"); return false; } }

// Menus déroulants (feuille en bas de l'écran sur téléphone).
let pop, ancre;
function fermerMenu(rendre) { if (!pop) return; pop.remove(); $(".voile-m").remove(); pop = null; if (ancre) { ancre.removeAttribute("aria-expanded"); if (rendre && ancre.isConnected) ancre.focus(); } }
function ouvrirMenu(b, contenu, k = "") {
  const meme = pop && ancre === b; fermerMenu(); if (meme) return; ancre = b; b.setAttribute("aria-expanded", "true");
  const voile = document.createElement("div"); voile.className = "voile-m"; voile.onclick = () => fermerMenu(true);
  pop = document.createElement("div"); pop.className = "menu-pop " + k; pop.setAttribute("role", Array.isArray(contenu) ? "menu" : "dialog");
  if (Array.isArray(contenu)) {
    const l = contenu.filter(Boolean); pop.innerHTML = l.map((x, i) => x === "-" ? "<hr>" : x.h ? `<h2 class="m-titre">${esc(x.h)}</h2>` : `<button role="${x.c === undefined ? "menuitem" : "menuitemradio"}"${x.c === undefined ? "" : ` aria-checked="${x.c}"`} data-i="${i}">${x.i ? ico(x.i) : ""}<span>${esc(x.t)}</span>${x.e ? `<em>${esc(x.e)}</em>` : ""}</button>`).join("");
    pop.onclick = e => { const b = e.target.closest("[data-i]"); if (b) { fermerMenu(true); l[b.dataset.i].f(); } };
  } else pop.innerHTML = contenu;
  document.body.append(voile, pop);
  if (innerWidth > 700) { const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + w > innerWidth - 8 ? r.right - w : r.left)) + "px"; pop.style.top = Math.max(8, r.bottom + h + 4 > innerHeight ? r.top - h - 4 : r.bottom + 4) + "px"; }
  const p = $('[aria-checked="true"],button,a', pop); if (p) p.focus({ focusVisible: false });
}

// Boîtes de dialogue.
let surFermeture;
function ouvrir(titre, corps, k = "") { surFermeture = null; boite.className = "boite " + k; boite.innerHTML = `<div class="b-tete"><h2 id="boite-titre">${titre}</h2><button class="rond" data-a="fermer" aria-label="Fermer">${ico("croix")}</button></div>${corps}`; if (!boite.open) boite.showModal(); boite.scrollTop = 0; }
function confirmer(titre, texte, mot, f) { ouvrir(titre, `<p class="b-texte">${texte}</p><div class="boutons fin-b"><button class="texte-b" data-a="fermer">Annuler</button><button class="bleu-t" data-a="oui">${mot}</button></div>`, "petite"); boite._oui = f; $('[data-a="oui"]', boite).focus({ focusVisible: false }); }

function menus() {
  const ou = location.hash.replace(/^#\/?/, "").split("?")[0], perso = /^(vous|historique|playlists|studio|temps|parametres|simulation|patron|l\/)/.test(ou) || ou === "c/" + M.e.actif, ici = h => h === "" ? ou === "" || ou === "accueil" : ou === h || h === "flash" && ou.startsWith("flash");
  const lien = ([h, i, t]) => `<a href="#/${h}"${ici(h) ? ' aria-current="page"' : ""} title="${t}">${i.startsWith("<") ? i : ico(i, ici(h))}<span>${t}</span></a>`;
  const P = [["", "accueil", "Accueil"], ["flash", "flash", "Flashs"], ["abonnements", "abos", "Abonnements"]], X = [["explorer", "explorer", "Explorer"], ["simulation", "simulation", "Simulation"]], abos = M.e.abos.filter(c => CHAINES[c]);
  $(".cote").innerHTML = `<div class="rail">${[...P, ["vous", "vous", "Vous"]].map(lien).join("")}</div><div class="long"><div class="tiroir-tete"><button class="rond" data-a="menu" aria-label="Fermer le menu">${ico("menu")}</button><a class="logo" href="#/" aria-label="Accueil YouVista"><img class="l-sombre" src="logo/logo-fond-sombre.svg" alt=""><img class="l-clair" src="logo/logo-fond-clair.svg" alt=""></a></div>${[...P, ...X].map(lien).join("")}<hr><a class="titre" href="#/vous">Vous${ico("droite")}</a>${LIENS_VOUS.map(lien).join("")}${LIENS_SITE().length ? "<hr>" + LIENS_SITE().map(lien).join("") : ""}
    ${abos.length ? `<hr><h2 class="titre">Abonnements</h2>${abos.map(c => lien(["c/" + c, avatar(c, "s"), esc(CHAINES[c].nom)])).join("")}` : ""}<hr><button data-a="raccourcis">${ico("clavier")}<span>Raccourcis clavier</span></button><p class="pied"><a href="#/infos/regles">Règles</a> <a href="#/infos/confidentialite">Confidentialité</a> <a href="#/infos/mentions">Mentions légales</a><br>© 2026 YouVista</p></div>`;
  // En bas, sur téléphone : l'endroit où l'on est garde son icône pleine, même dans ses sous-pages.
  const enBas = ([h, i, t], o) => `<a href="#/${h}"${o ? ` aria-current="${ici(h) ? "page" : "true"}"` : ""} title="${t}">${i.startsWith("<") ? i : ico(i, o)}<span>${t}</span></a>`, dansFlash = ou.startsWith("flash");
  $(".bas").innerHTML = enBas(P[0], !perso && !dansFlash && !/^(v\/|infos)/.test(ou)) + enBas(P[1], dansFlash) + `<button data-a="importer" aria-label="Mettre en ligne une vidéo"><i>${ico("plus")}</i></button>` + enBas(["vous", avatar(M.e.actif, "p"), "Vous"], perso);
  // En-tête du téléphone : le titre des Flashs ou les comptes, à la place du logo.
  $(".tete-m").innerHTML = ou.startsWith("flash") ? `<button class="f-choix" data-a="f-choix" aria-haspopup="menu"><span>${ongletFlash === "vous" ? "Flashs" : ONGLETS_F[ongletFlash]}</span>${ico("bas")}</button>` : ou === "vous" ? `<button class="gris" data-a="${Reseau.actif ? "compte" : "comptes"}" aria-haspopup="menu">Comptes${ico("bas")}</button>` : "";
  $(".extra-m").innerHTML = ou.startsWith("flash") ? `<button class="rond" data-a="f-menu" aria-label="Autres actions" aria-haspopup="menu">${ico("points")}</button>` : ou === "vous" ? `<a class="rond" href="#/parametres" aria-label="Paramètres">${ico("reglages")}</a>` : "";
  const invite = Reseau.actif && !Reseau.connecte(); $(".moi-b").innerHTML = invite ? `<span class="invite">${ico("vous")}<b>Se connecter</b></span>` : avatar(M.e.actif, "p"); const n = M.e.notifs.filter(n => !n.lu).length;
  $(".cloche-b").innerHTML = ico("cloche") + (n ? `<b>${n > 9 ? "9+" : n}</b>` : ""); $(".cloche-b").setAttribute("aria-label", n ? `Notifications, ${n} non lues` : "Notifications");
}

// Mini-lecteur.
function enMini() { miniBoite.hidden = false; miniBoite.innerHTML = `<div class="m-place"></div><div class="m-infos"><button class="m-texte" data-a="agrandir"><strong>${esc(lecteur.v.titre)}</strong><span>${esc(CHAINES[lecteur.v.chaine].nom)}</span></button><button class="rond m-lire" data-a="m-lire" aria-label="Lecture ou pause">${ico("pause")}</button><button class="rond m-x" data-a="m-fermer" aria-label="Fermer le mini-lecteur">${ico("croix")}</button></div>`; lecteur.mini(true); lecteur.poser($(".m-place")); document.body.classList.add("avec-mini"); }
function finMini() { miniBoite.hidden = true; document.body.classList.remove("avec-mini"); }
function fermerLecteur() { if (lecteur) { lecteur.fermer(); lecteur = null; } finMini(); miniBoite.innerHTML = ""; }
let adresseLecteur = "";
function poserLecteur() {
  const v = video(route.id), scene = $(".scene"), t = +route.p.get("t") || 0; adresseLecteur = location.hash;
  const suivre = () => { const p = prendreListe(new URLSearchParams(adresseLecteur.split("?")[1]).get("l") || "") || (file.includes(v.id) ? prendreListe("file") : null), l = p ? vids(p.v).filter(x => !x.flash) : [], i = l.indexOf(v), n = i >= 0 ? l[i + 1] : aSuivre(v)[0]; return { n, q: i >= 0 && n ? "?l=" + p.id : "" }; };
  if (lecteur && lecteur.v === v && !lecteur.embed) { lecteur.mini(false); lecteur.poser(scene, true); finMini(); lecteur.clip = clipDe(v); if (t) lecteur.aller(t); return; }
  fermerLecteur();
  lecteur = creerLecteur(v, { debut: t, suite: () => suivre().n, mur: () => aSuivre(v).slice(0, 6),
    surTemps: suivreLecture, versSuivante() { const { n, q } = suivre(), s = n || aSuivre(v)[0]; if (s) aller(`#/v/${s.id}${q}`); },
    surLarge() { $(".regarder").classList.toggle("large"); }, surMini() { retour(); },
    agrandir() { aller(adresseLecteur); }, fermerMini: fermerLecteur,
    surVue() { const b = $(".nb-vues"); if (b && route.id === v.id) b.textContent = vues_(v); }, surEtat(p) { const b = $(".m-lire"); if (b) b.innerHTML = ico(p ? "play" : "pause"); } });
  lecteur.clip = clipDe(v); scene.append(lecteur.lueur, lecteur.el);
}

// Flashs : une vidéo à la fois, on passe à la suivante en faisant défiler.
let vitesseF = 1;
// Le menu s'ouvre sous le doigt : tant qu'on n'a pas touché de nouveau l'écran, le relâchement ne choisit rien.
function relache() { const k = new AbortController(), o = { capture: true, signal: k.signal }; document.addEventListener("click", e => { if (e.detail) { e.preventDefault(); e.stopPropagation(); } }, o); document.addEventListener("pointerdown", () => k.abort(), o); }
function lancerFlashs() {
  const d = $(".defile"); if (!d) return; let ici = null, muet = M.e.muet, tst; const vues = new Set(), stop = new AbortController(), pages = $$(".f-page", d), calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const vid = s => s && $("video", s), rejouer = (s, c, h) => { const b = $(c, s); if (h) b.innerHTML = h; b.classList.remove("on"); void b.offsetWidth; b.classList.add("on"); };
  const son = () => { d.classList.toggle("sans-son", muet); $$(".f-son", d).forEach(b => { b.innerHTML = ico(muet ? "muet" : "son"); }); $$(".f-vol input", d).forEach(i => { i.value = muet ? 0 : M.e.volume; }); };
  const jouer = x => { x.muted = muet; x.volume = M.e.volume || 1; x.playbackRate = vitesseF; const p = x.play(); if (p) p.catch(e => { if (e.name === "NotAllowedError" && !muet) { muet = true; son(); jouer(x); } }); };
  const bascule = (x, sans) => { const p = x.paused; if (p) jouer(x); else x.pause(); if (!sans) rejouer(ici, ".bulle", ico(p ? "play" : "pause")); };
  const vers = s => { if (s) s.scrollIntoView({ behavior: calme ? "auto" : "smooth" }); }, pas = n => vers(pages[pages.indexOf(ici) + n]);
  const reposer = s => { s.classList.remove("vite", "verrou"); const x = vid(s); if (x) { x.pause(); x.currentTime = 0; } const f = $("iframe", s); if (f) f.remove(); };
  const boucler = () => { const x = vid(ici); if (x) x.loop = !M.e.flashAuto; };
  const sousTitres = () => { const x = vid(ici), v = ici && video(ici.dataset.f); if (!x) return; const p = $(".f-st", ici); if (!M.e.soustitres || !v.st) { p.textContent = ""; return; } if (!x.textTracks.length) { const u = URL.createObjectURL(new Blob([v.st], { type: "text/vtt" })), k = Object.assign(document.createElement("track"), { kind: "subtitles", src: u }); x.append(k); k.addEventListener("load", () => URL.revokeObjectURL(u), { once: true }); } const t = x.textTracks[0]; t.mode = "hidden"; t.oncuechange = () => { const c = t.activeCues && t.activeCues[0]; p.textContent = c && M.e.soustitres ? c.text.replace(/<[^>]+>/g, "") : ""; }; t.oncuechange(); };
  const activer = s => {
    if (ici === s) return; if (ici) reposer(ici); ici = s; const id = s.dataset.f; if (!id) { fermerTiroir(); return; } const v = video(id), x = vid(s); if (!v) return;
    if (x) { boucler(); jouer(x); sousTitres(); } else { const f = document.createElement("iframe"); f.src = v.embed + (v.embed.includes("youtube") ? "&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin) : ""); f.title = v.titre; f.allow = "autoplay; fullscreen; encrypted-media"; f.referrerPolicy = "strict-origin-when-cross-origin"; f.onload = () => { try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1 }), "https://www.youtube-nocookie.com"); } catch {} }; $(".f-embed", s).append(f); }
    const n = vid(pages[pages.indexOf(s) + 1]); if (n) n.preload = "auto";
    if (!vues.has(id)) { vues.add(id); M.vue(id); } route.id = id; document.title = v.titre + " | YouVista"; history.replaceState(history.state, "", "#/flash/" + id); adresse = location.hash; majTiroir(id);
  };
  const io = new IntersectionObserver(l => { const e = l.filter(e => e.isIntersecting).pop(); if (e) activer(e.target); }, { root: d, threshold: .6 }); pages.forEach(s => io.observe(s));
  // Un Short YouTube reçoit ses ordres par message : seule la vitesse peut changer d'ici.
  const vitesseYT = () => { const f = ici && $("iframe", ici); if (f && f.src.includes("youtube")) try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "setPlaybackRate", args: [vitesseF] }), "https://www.youtube-nocookie.com"); } catch {} };
  // Écran dégagé : plus rien que l'image, jusqu'au prochain appui.
  const degager = o => { document.body.classList.toggle("degage", o); if (o) dire("Touchez l'écran pour tout réafficher"); };
  addEventListener("keydown", e => { if (e.key === "Escape" && !pop && !boite.open) degager(false); }, { signal: stop.signal });
  // Un appui : pause. Deux appuis : j'aime. Appui long : les options, ou la vitesse x2 sur les bords. En glissant vers le bas, x2 reste.
  const aimer = (s, e) => { if (Reseau.exige("aime")) return; const c = $(".f-coeur", s), r = $(".f-cadre", s).getBoundingClientRect(); c.style.left = e.clientX - r.left + "px"; c.style.top = e.clientY - r.top + "px"; rejouer(s, ".f-coeur"); if (M.e.avis[s.dataset.f] !== 1) { M.avis(s.dataset.f, 1); majAvis(s.dataset.f); $('[data-a="aime"]', s).classList.add("eclat"); } };
  for (const s of pages) {
    const x = vid(s), cadre = $(".f-cadre", s); if (!cadre) continue; let un = null, fini = 0, long = false, appui, dep = null;
    // Partout sur l'image : le deuxième appui met « j'aime » tout de suite, et les suivants relancent le cœur.
    cadre.onclick = e => {
      if (long || e.target.closest("a,button,input,iframe,.f-lien .f-infos button")) return; const n = performance.now(); if (s.classList.contains("verrou")) return normal();
      if (n - fini < 600) { fini = n; return aimer(s, e); } if (un) { clearTimeout(un); un = null; fini = n; return aimer(s, e); }
      un = setTimeout(() => { un = null; if (document.body.classList.contains("degage")) degager(false); else if (x && ici === s) bascule(x); }, 280);
    };
    const normal = () => { if (x) x.playbackRate = vitesseF; s.classList.remove("vite", "verrou"); }, options = () => { const b = $('[data-a="carte-menu"]', s); clearTimeout(un); un = null; menuCarte(b); relache(); };
    const fin = () => { clearTimeout(appui); dep = null; if (long) { if (!s.classList.contains("verrou")) normal(); setTimeout(() => { long = false; }, 60); } };
    cadre.addEventListener("pointerdown", e => {
      if (e.button || !e.isPrimary || e.target.closest("a,button,input,iframe")) return; clearTimeout(appui); long = false; dep = [e.clientX, e.clientY]; const r = cadre.getBoundingClientRect(), k = (e.clientX - r.left) / r.width, bord = x && (k < .2 || k > .8);
      appui = setTimeout(() => { if (ici !== s || pop) return; long = true; if (navigator.vibrate) navigator.vibrate(12); if (bord && !x.paused) { x.playbackRate = 2; $(".f-vite", s).textContent = "Vitesse x2"; s.classList.remove("verrou"); s.classList.add("vite"); } else options(); }, 450);
    });
    cadre.addEventListener("pointermove", e => {
      if (!dep) return; const dx = e.clientX - dep[0], dy = e.clientY - dep[1]; if (!long) { if (Math.hypot(dx, dy) > 10) { clearTimeout(appui); dep = null; } return; }
      if (dy > 50 && s.classList.contains("vite") && !s.classList.contains("verrou")) { s.classList.add("verrou"); $(".f-vite", s).textContent = "x2 verrouillé, touchez pour arrêter"; }
    });
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) cadre.addEventListener(n, fin);
    // Sans cela, relâcher le doigt compterait comme un appui et refermerait les options.
    for (const n of ["touchmove", "touchend"]) cadre.addEventListener(n, e => { if (long && e.cancelable) e.preventDefault(); }, { passive: false });
    cadre.oncontextmenu = e => { if (e.target.closest("a,input")) return; e.preventDefault(); if (e.pointerType !== "touch" && !long && !pop && ici === s) options(); };
    if (!x) continue; suivreDebit(x, video(s.dataset.f)); const t = $(".f-temps", s), bulle = $(".f-tps", s); let avantT = 0, somme = 0, glisse = false;
    x.ontimeupdate = () => { const n = performance.now(); if (!x.paused) somme += Math.min(1, (n - avantT) / 1000); avantT = n; if (somme > 2) { M.temps(s.dataset.f, somme); somme = 0; } if (x.duration) t.max = x.duration; if (!glisse) t.value = x.currentTime; t.style.setProperty("--p", t.value / t.max * 100 + "%"); };
    x.onplay = x.onpause = () => { $(".f-lire", s).innerHTML = ico(x.paused ? "play" : "pause"); s.classList.toggle("en-pause", x.paused); }; x.onended = () => { if (M.e.flashAuto && !document.hidden && $(".tiroir").hidden && !boite.open && !pop) pas(1); else if (ici === s) { x.currentTime = 0; jouer(x); } }; x.onwaiting = () => s.classList.add("attend"); x.onplaying = () => s.classList.remove("attend");
    t.oninput = () => { glisse = true; x.currentTime = t.value; t.style.setProperty("--p", t.value / t.max * 100 + "%"); bulle.hidden = false; bulle.textContent = `${duree(+t.value)} / ${duree(+t.max)}`; }; t.onchange = () => { glisse = false; bulle.hidden = true; };
    $(".f-vol input", s).oninput = e => { const n = +e.target.value; muet = !n; if (n) M.regler("volume", n); M.regler("muet", muet); x.volume = n || 1; x.muted = muet; $(".f-son", s).innerHTML = ico(muet ? "muet" : "son"); };
  }
  addEventListener("message", e => { if (e.origin !== "https://www.youtube-nocookie.com" || !ici) return; const f = $("iframe", ici); if (!f || e.source !== f.contentWindow) return; try { const m = JSON.parse(e.data); if ((m.event === "onReady" || m.event === "initialDelivery") && vitesseF !== 1) vitesseYT(); if (M.e.flashAuto && (m.event === "onStateChange" ? m.info : (m.info || {}).playerState) === 0 && $(".tiroir").hidden) pas(1); } catch {} }, { signal: stop.signal });
  son(); d.focus({ preventScroll: true });
  flashsActifs = { pas, boucler, sousTitres, debut: () => vers(pages[0]), vitesse(n) { vitesseF = n; const x = vid(ici); if (x) { x.playbackRate = n; ici.classList.remove("vite", "verrou"); } else vitesseYT(); dire(`Vitesse : ${motVitF(n).toLowerCase()}`); }, degager, qualite(q) { M.regler("qualite", q); for (const s of pages) { const x = vid(s), v = video(s.dataset.f); if (x && v) changerSrc(x, srcQ(v)); } dire("Qualité : " + motQ(video(ici.dataset.f), vid(ici))); }, muet() { muet = !muet; M.regler("muet", muet); son(); const x = vid(ici); if (x) x.muted = muet; }, pause(sans) { const x = vid(ici); if (x) bascule(x, sans === true); }, aussi: () => vid(ici), fermer() { io.disconnect(); stop.abort(); document.body.classList.remove("degage"); clearTimeout(tst); $$("video", d).forEach(x => { x.onpause = x.ontimeupdate = x.onended = null; x.pause(); x.removeAttribute("src"); x.load(); }); } };
}
// Panneau des Flashs : commentaires ou description.
function ouvrirTiroir(mode, id) { const t = $(".tiroir"); if (!t.hidden && t.dataset.mode === mode) return fermerTiroir(); t.hidden = false; t.dataset.mode = mode; page.classList.add("avec-tiroir"); majTiroir(id); $(".t-x", t).focus({ focusVisible: false }); }
function majTiroir(id) { const t = $(".tiroir"); if (!t || t.hidden) return; editeur = null; const c = t.dataset.mode === "coms"; t.innerHTML = `<button class="rond t-x" data-a="f-fermer" aria-label="Fermer">${ico("croix")}</button>${c ? `<section class="coms" data-coms="${id}"></section>` : `<section class="f-desc">${descFlash(video(id))}</section>`}`; if (c) rendreComs(); }
function fermerTiroir() { const t = $(".tiroir"); if (!t || t.hidden) return; t.hidden = true; t.innerHTML = ""; page.classList.remove("avec-tiroir"); $(".defile").focus({ preventScroll: true }); }

// Navigation.
const hauteurs = new Map(); let clic = false, adresse = location.hash, precedente = null;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const lireRoute = () => { const [ch, q] = location.hash.replace(/^#\/?/, "").split("?"), [nom, id = ""] = ch.split("/"); return { nom, id, p: new URLSearchParams(q) }; };
// Chaque page visitée porte son rang : on sait ainsi s'il y a une page YouVista avant celle-ci.
const rang = () => (history.state && history.state.rang) || 0;
let dernierRang = rang();
function numeroter() { if (!history.state || history.state.rang === undefined) history.replaceState({ rang: dernierRang + 1 }, ""); dernierRang = rang(); }
if (!history.state) history.replaceState({ rang: 0 }, "");
const retour = () => { if (rang() > 0) history.back(); else aller("#/"); };
const cherchees = new Set();
function afficher(neuf) {
  fermerMenu(); document.body.classList.remove("ouvert"); stopApercu(); if (flashsActifs) { flashsActifs.fermer(); flashsActifs = null; }
  const avant = route; route = lireRoute(); editeur = null; if (route.nom !== avant.nom || route.id !== avant.id) { triChaine = "recent"; if (neuf) filtreSuite = "Tous"; }
  const memeV = route.nom === "v" && lecteur && !lecteur.embed && lecteur.v.id === route.id;
  if (lecteur && !memeV) { if (route.nom === "v" || route.nom === "flash" || lecteur.embed || miniBoite.hidden && lecteur.vid.paused) fermerLecteur(); else if (miniBoite.hidden) enMini(); } else if (memeV && miniBoite.hidden) miniBoite.append(lecteur.el);
  if (Reseau.actif && ["v", "flash"].includes(route.nom) && route.id && !video(route.id) && !cherchees.has(route.id)) { const id = route.id; cherchees.add(id); Reseau.lien(id).then(async v => { if (v) { await Reseau.pieces([v]); if (route.id === id) afficher(false); } }); }
  if (route.nom === "flash") Reseau.compterComs(flashs().slice(0, 30).map(v => v.id)).then(() => $$('[data-a="f-coms"]').forEach(b => { $("span", b).textContent = M.nbComs(b.dataset.id); }));
  const [titre, html] = (Object.hasOwn(vues, route.nom) ? vues[route.nom] : perdu)();
  document.title = titre ? `${titre} | YouVista` : "YouVista"; page.innerHTML = html; verifierPaliers(); document.body.dataset.page = route.nom; $(".retour").hidden = !route.nom || route.nom === "accueil"; menus();
  $("#q").value = route.nom === "recherche" ? route.p.get("q") || "" : ""; $(".vider-q").hidden = !$("#q").value;
  if (route.nom === "v" && video(route.id)) { poserLecteur(); const f = $(".file .ici"); if (f) f.parentNode.scrollTop = f.offsetTop - f.parentNode.offsetTop - 8; } rendreComs();
  if (route.nom === "flash") lancerFlashs(); if (route.nom === "studio") lancerStudio(); if (route.nom === "patron") calerOnglet(); if (neuf) compterPub();
  if (neuf) { if (route.nom !== "flash") page.focus({ preventScroll: true }); scrollTo(0, clic ? 0 : hauteurs.get(location.hash) || 0); const f = $(".fil"); f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }
  clic = false;
}
const aller = h => { clic = true; if ((location.hash || "#/") === h) afficher(true); else location.hash = h; };
const refaire = () => { if (route.nom === "v") return; const y = scrollY; afficher(false); scrollTo(0, y); };
addEventListener("scroll", () => { if (location.hash === adresse) hauteurs.set(adresse, scrollY); }, { passive: true });
addEventListener("hashchange", () => { if (boite.open) boite.close(); fermerIdees(); precedente = adresse; adresse = location.hash; numeroter(); afficher(true); });
async function jauge() { const p = await Coffre.place(), j = $(".jauge"); if (!j) return; j.innerHTML = `${p && p.total ? `<p>Sur cet appareil : <b>${mo(p.pris)}</b> utilisés sur environ ${mo(p.total)} autorisés par le navigateur</p><div><i style="width:${Math.min(100, p.pris / p.total * 100)}%"></i></div>` : ""}<p class="meta">Les vidéos ajoutées par lien n'utilisent aucun espace. ${Reseau.connecte() ? "Elles sont en ligne ; les fichiers, eux, restent sur cet appareil." : "Pour l'instant, tout ce que vous ajoutez est visible uniquement sur cet appareil."}</p>`; }

const majAbo = c => { $$(`[data-abo="${c}"]`).forEach(z => { z.outerHTML = btnAbo(c); }); $$(`[data-nbabo="${c}"]`).forEach(z => { z.textContent = abonnes(c); }); menus(); };
function sabonner(c) { M.abo(c); majAbo(c); $$(`[data-abo="${c}"]`).forEach(z => { z.classList.add("fete"); setTimeout(() => z.classList.remove("fete"), 1100); }); dire("Abonnement ajouté"); }
function desabonner(c) { confirmer(`Se désabonner de ${esc(CHAINES[c].nom)} ?`, "Ses nouvelles vidéos n'apparaîtront plus dans vos abonnements.", "Se désabonner", () => { const k = M.e.cloches[c]; M.abo(c); majAbo(c); dire("Abonnement supprimé", "Annuler", () => { M.abo(c); M.e.cloches[c] = k; M.garder(); majAbo(c); if (route.nom === "abonnements") refaire(); }); if (route.nom === "abonnements") refaire(); }); }
function majAvis(id) { const v = video(id); if (!v) return majPost(id); if (route.nom === "flash") { const s = $(`[data-f="${id}"] .f-actions`); if (s) { s.children[0].outerHTML = btnF("aime", "coeurv", v); s.children[1].outerHTML = btnF("aimepas", "aime", v); } } else { const d = $(".duo"); if (d) d.innerHTML = btnAime(v); } }
function tard(id) { const o = M.tard(id); dire(o ? "Ajoutée à la playlist \"À regarder plus tard\"" : "Supprimée de la playlist \"À regarder plus tard\"", o ? "Afficher" : "Annuler", () => { if (o) aller("#/l/tard"); else { M.tard(id); if (route.nom === "l") refaire(); } }); if (route.nom === "l" && route.id === "tard") refaire(); }

function basculerStF() { M.regler("soustitres", !M.e.soustitres); flashsActifs.sousTitres(); dire(M.e.soustitres ? "Sous-titres activés" : "Sous-titres désactivés"); }
const motVitF = n => n === 1 ? "Normale" : String(n).replace(".", ",") + "x";
// Les options d'un Flash : par un appui long sur l'image, ou par les trois points.
const menuFlash = (b, v) => {
  const x = flashsActifs.aussi(), yt = v.embed && v.embed.includes("youtube"), q = choixQ(v);
  return [
    { i: "reglages", t: "Qualité", e: v.embed ? "Auto" : motQ(v, x), f: () => { if (v.embed) return dire("La qualité de ce Flash est réglée par le site d'où il vient"); if (!q) return dire(`Ce Flash n'existe que dans sa qualité d'origine${tailleDe(x) ? ", " + tailleDe(x) : ""}`); ouvrirMenu(b, [{ h: "Qualité" }, ...q.map(([t, n, c]) => ({ i: "coche", t: n ? t : `Auto (${autoQ()}p)`, c, f: () => flashsActifs.qualite(n) }))]); } },
    (!v.embed || yt) && { i: "vitesse", t: "Vitesse de lecture", e: motVitF(vitesseF), f: () => ouvrirMenu(b, [{ h: "Vitesse de lecture" }, ...[.25, .5, .75, 1, 1.25, 1.5, 1.75, 2].map(n => ({ i: "coche", t: motVitF(n), c: n === vitesseF, f: () => flashsActifs.vitesse(n) }))]) },
    !v.embed && { i: "st", t: "Sous-titres", e: !v.st ? "Aucun" : M.e.soustitres ? "Activés" : "Désactivés", f: () => v.st ? basculerStF() : dire("Ce Flash n'a pas de sous-titres") },
    !v.embed && { i: "plein", t: "Écran dégagé", f: () => flashsActifs.degager(true) },
    { i: "bas", t: "Défilement automatique", e: M.e.flashAuto ? "Activé" : "Désactivé", f: () => { M.regler("flashAuto", !M.e.flashAuto); flashsActifs.boucler(); dire(M.e.flashAuto ? "Le Flash suivant se lancera tout seul" : "Chaque Flash se répète"); } },
    { i: "liste", t: "Description", f: () => ouvrirTiroir("desc", v.id) }, innerWidth <= 700 && { i: "non", t: M.e.avis[v.id] === -1 ? "Retirer « Je n'aime pas »" : "Je n'aime pas", f: () => actions.aimepas({ dataset: { id: v.id } }) }, "-"];
};
function menuCarte(b) {
  const id = b.dataset.id, v = video(id), ctx = b.dataset.ctx, l = ctx.startsWith("liste:") && prendreListe(ctx.slice(6)), c = b.closest("[data-carte]");
  const cacher = (liste, val, mot) => { M.bascule(liste, val); if (ctx === "flash" && flashsActifs) flashsActifs.pas(1); if (!c || !["", undefined].includes(route.nom)) { dire(mot, "Annuler", () => { M.bascule(liste, val); }); return; } const t = document.createElement("div"); t.className = "retiree"; t.innerHTML = `<p>${mot}</p><button class="bleu-t">Annuler</button>`; t.lastChild.onclick = () => { M.bascule(liste, val); t.replaceWith(c); }; c.replaceWith(t); t.lastChild.focus(); };
  const deplacer = fin => { const p = M.liste(l.id), a = p.v.filter(x => x !== id); fin ? a.push(id) : a.unshift(id); p.v = a; M.garder(); refaire(); };
  ouvrirMenu(b, [
    ...(ctx === "flash" ? menuFlash(b, v) : []), !v.flash && (file.includes(id) ? { i: "liste", t: "Retirer de la file d'attente", f: () => { file = file.filter(x => x !== id); majFile(); dire("Retirée de la file d'attente"); } } : { i: "liste", t: "Ajouter à la file d'attente", f: () => enFile(id) }), !v.flash && lecteur && lecteur.v.id !== id && { i: "suivant", t: "Lire juste après", f: () => enFile(id, true) }, { i: "tard", t: M.e.tard.includes(id) ? "Retirer de « À regarder plus tard »" : "Enregistrer dans « À regarder plus tard »", f: () => tard(id) }, { i: "garder", t: "Enregistrer dans une playlist", f: () => boiteGarder(id) }, { i: "partage", t: "Partager", f: () => partager(id) }, estMoi(v.chaine) && v.src && !v.embed && { i: "bas2", t: "Télécharger", f: () => { const a = Object.assign(document.createElement("a"), { href: v.src, download: v.titre.replace(/[\\/:*?"<>|]+/g, " ").trim() + ".mp4" }); a.click(); } },
    ctx === "histo" && { i: "poubelle", t: "Supprimer de l'historique des vidéos regardées", f: () => { const h = [...M.e.histo]; M.oublier(id); refaire(); dire("Vidéo supprimée de l'historique", "Annuler", () => { M.regler("histo", h); refaire(); }); } },
    l && l.id !== "file" && !l.chaine && route.nom === "l" && { i: "poubelle", t: `Supprimer de ${l.nom}`, f: () => { if (l.id === "tard") return tard(id); if (l.id === "aimees") M.avis(id, 1); else M.dansListe(l.id, id); refaire(); dire(`Supprimée de ${l.nom}`); } }, l && !l.fixe && route.nom === "l" && { i: "haut", t: "Placer au début", f: () => deplacer(false) }, l && !l.fixe && route.nom === "l" && { i: "bas", t: "Placer à la fin", f: () => deplacer(true) },
    estMoi(v.chaine) ? "-" : null, estMoi(v.chaine) && { i: "crayon", t: "Modifier la vidéo", f: () => formulaire({ ...v }, true) }, estMoi(v.chaine) && { i: "poubelle", t: "Supprimer définitivement", f: () => supprimerVideo(id) },
    !estMoi(v.chaine) && "-", (ctx === "" || ctx === "flash") && !estMoi(v.chaine) && { i: "non", t: "Pas intéressé", f: () => cacher(M.e.masquees, id, "Vidéo masquée") }, (ctx === "" || ctx === "flash") && !estMoi(v.chaine) && { i: "non", t: "Ne pas recommander la chaîne", f: () => cacher(M.e.chainesMasquees, v.chaine, "Nous ne vous recommanderons plus les vidéos de cette chaîne") },
    !estMoi(v.chaine) && { i: "drapeau", t: "Signaler", f: () => signaler(v) },
  ]);
}
function boiteGarder(id) {
  ouvrir("Enregistrer dans...", `<div class="choix">${[{ id: "tard", nom: LISTES.tard.nom, v: M.e.tard }, ...M.e.listes].map(l => `<label><input type="checkbox" data-liste="${l.id}" data-id="${id}"${l.v.includes(id) ? " checked" : ""}><span>${esc(l.nom)}</span></label>`).join("")}</div><button class="gris large-b" data-a="nouvelle" data-id="${id}">${ico("plus")}Nouvelle playlist</button>`, "petite");
}
function boiteListe(id, l) { ouvrir(l ? "Modifier la playlist" : "Nouvelle playlist", `<form class="creer" data-id="${id || ""}" data-l="${l ? l.id : ""}"><label class="champ-t"><span>Titre (obligatoire)</span><input id="nom-liste" required maxlength="150" value="${l ? esc(l.nom) : ""}"></label><div class="boutons fin-b"><button type="button" class="texte-b" data-a="fermer">Annuler</button><button class="bleu">${l ? "Enregistrer" : "Créer"}</button></div></form>`, "petite"); $("#nom-liste").focus(); }
function partager(id) {
  const v = video(id), t = lecteur && lecteur.v === v ? Math.floor(lecteur.temps()) : 0, base = location.href.split("#")[0] + lienDe(v), R = [["WhatsApp", "#1FA855", "https://wa.me/?text=", 1], ["Facebook", "#1877F2", "https://www.facebook.com/sharer/sharer.php?u="], ["X", "#000", "https://twitter.com/intent/tweet?url="], ["E-mail", "#777085", "mailto:?subject=" + encodeURIComponent(v.titre) + "&body="]];
  ouvrir("Partager", `<div class="reseaux">${R.map(([n, c, u]) => `<a href="${esc(u + encodeURIComponent(base))}" target="_blank" rel="noopener"><i style="background:${c}">${n[0]}</i>${n}</a>`).join("")}</div><div class="copie"><input readonly value="${esc(base)}" aria-label="Lien de la vidéo"><button class="bleu" data-a="copier">Copier</button></div>${v.flash || v.embed ? "" : `<label class="choix-l"><input type="checkbox" data-depuis="${t}" data-base="${esc(base)}">Démarrer à ${duree(t)}</label>`}${CHAINES[v.chaine].moi && !v.reseau ? '<p class="meta">Cette vidéo est sur votre appareil : le lien ne marchera pas chez les autres pour l\'instant.</p>' : ""}`, "petite");
}
function menuCompte(b) {
  const invite = Reseau.actif && !Reseau.connecte(), session = invite ? `<button data-a="co" data-id="entrer">${ico("vous")}<span>Se connecter</span></button><button data-a="co" data-id="creer">${ico("plus")}<span>Créer un compte</span></button>` : Reseau.connecte() ? `<button data-a="co-sortir">${ico("vous")}<span>Se déconnecter</span></button>` : `<button data-a="comptes">${ico("vous")}<span>Changer de compte</span>${ico("droite")}</button>`;
  const p = moi(), T3 = { appareil: "Thème de l'appareil", sombre: "Thème sombre", clair: "Thème clair" };
  ouvrirMenu(b, `<div class="cpt">${avatar(M.e.actif)}<div><strong>${esc(p.nom)}</strong><span>@${p.at}</span>${chaineCreee() ? `<a href="#/c/${M.e.actif}">Voir votre chaîne</a>` : `<button class="lien" data-a="chaine-creer">Créer une chaîne</button>`}</div></div><hr>${session}${chaineCreee() ? `<button data-a="profil">${ico("crayon")}<span>Personnaliser la chaîne</span></button>` : ""}<a href="#/studio">${ico("creer")}<span>Vos vidéos</span></a><a href="#/studio/stats">${ico("stats")}<span>Statistiques</span></a><a href="#/studio/paliers">${ico("cadeau")}<span>Monétisation</span></a>${patronVisible() ? `<a href="#/patron">${ico("patron")}<span>Espace Patron</span></a>` : ""}<hr><button data-a="apparence">${ico("theme")}<span>Apparence : ${T3[M.e.theme] || T3.sombre}</span>${ico("droite")}</button>${M.e.masquees.length + M.e.chainesMasquees.length ? `<button data-a="demasquer">${ico("recharger")}<span>Réafficher les vidéos masquées</span></button>` : ""}<button data-a="raccourcis">${ico("clavier")}<span>Raccourcis clavier</span></button>${Reseau.connecte() ? `<button data-a="co" data-id="fin">${ico("poubelle")}<span>Supprimer mon compte</span></button>` : ""}`, "compte");
}
const clair = matchMedia("(prefers-color-scheme:light)");
function theme() { const t = M.e.theme === "appareil" ? clair.matches ? "clair" : "sombre" : M.e.theme === "clair" ? "clair" : "sombre"; document.documentElement.dataset.theme = t; $('meta[name="theme-color"]').content = t === "clair" ? "#FAF8FF" : "#0F0B1A"; }
clair.addEventListener("change", theme);

// Mise en ligne : depuis un fichier ou avec un lien.
function supprimerVideo(id) { confirmer("Supprimer définitivement cette vidéo ?", `« ${esc(video(id).titre)} » et ses commentaires seront supprimés. Cette action est irréversible.`, "Supprimer définitivement", async () => { try { await (video(id).reseau ? Reseau : Coffre).supprimer(id); } catch { return dire("La suppression a échoué"); } if (lecteur && lecteur.v.id === id) fermerLecteur(); M.purger(id); dire("Vidéo supprimée"); if (route.id === id) aller("#/studio"); else afficher(false); }); }

const comDe = k => { const [a, b] = k.split("/"), l = M.coms($("[data-coms]").dataset.coms), c = l.find(c => c.id === a), r = b && (c.r || []).find(r => r.id === b); return { l, c, x: r || c, r }; };
const avisCom = n => b => { const { x } = comDe(b.dataset.k), a = M.avCom(x); M.e.avisCom[x.id] = a === n ? 0 : n; Reseau.aimeCom(x, a, M.e.avisCom[x.id]); M.garder(); rendreComs(); };
const actions = {
  passer: (b, e) => { e.preventDefault(); page.focus(); }, toast: () => { $(".toast").classList.remove("on"); if (suiteToast) suiteToast(); },
  menu: () => { if (innerWidth <= 1200 || ["v", "flash"].includes(route.nom) || document.body.classList.contains("ouvert")) { const o = document.body.classList.toggle("ouvert"); if (o) $(".tiroir-tete button").focus({ focusVisible: false }); } else M.regler("etroit", document.body.classList.toggle("etroit")); },
  loupe: () => { document.body.classList.add("cherche"); $("#q").focus(); }, "fermer-r": () => fermerIdees(), "vider-q": () => { $("#q").value = ""; $(".vider-q").hidden = true; $("#q").focus(); suggerer(); },
  creer: b => ouvrirMenu(b, [{ i: "envoi", t: "Mettre en ligne une vidéo", f: boitePublier }, { i: "post", t: "Créer un post", f: () => boitePost() }, { i: "liste", t: "Nouvelle playlist", f: () => boiteListe() }]), publier: boitePublier, profil: () => { fermerMenu(); if (!exigeChaine()) boiteProfil(); }, compte: menuCompte,
  apparence: x => { const b = x.closest(".menu-pop") ? ancre : x; fermerMenu(); ouvrirMenu(b, [["appareil", "Thème de l'appareil"], ["sombre", "Thème sombre"], ["clair", "Thème clair"]].map(([k, t]) => ({ i: "coche", t, c: M.e.theme === k, f: () => { M.regler("theme", k); theme(); } }))); },
  demasquer: () => { fermerMenu(); M.regler("masquees", []); M.regler("chainesMasquees", []); refaire(); dire("Les vidéos masquées sont de nouveau affichées"); },
  notifs: b => { const l = M.e.notifs; ouvrirMenu(b, `<h2>Notifications</h2>${l.length ? l.map(n => { const v = n.v && video(n.v), po = !v && n.v && trouverPost(n.v); return `<a class="notif${n.lu ? "" : " neuve"}" href="${v ? lienDe(v) : po ? "#/post/" + po.p.id : "#/"}">${v || po ? avatar(v ? v.chaine : po.c) : '<img class="pastille" src="logo/icone-app.svg" alt="">'}<span>${esc(n.t)}<em>${ilYa(n.le)}</em></span>${v ? `<span class="n-img">${image(v)}</span>` : ""}</a>`; }).join("") : `<div class="rien">${ico("cloche")}<p>Vos notifications s'affichent ici</p></div>`}`, "notifs"); l.forEach(n => { n.lu = true; }); M.garder(); const x = $(".cloche-b b"); if (x) x.remove(); },
  raccourcis: () => { fermerMenu(); document.body.classList.remove("ouvert"); ouvrir("Raccourcis clavier", `<div class="touches">${[["Lecture", [["Lecture / Pause", "k"], ["Reculer de 10 secondes", "j"], ["Avancer de 10 secondes", "l"], ["Reculer / avancer de 5 secondes", "← →"], ["Image précédente (en pause)", ","], ["Image suivante (en pause)", "."], ["Ralentir la lecture", "<"], ["Accélérer la lecture", ">"], ["Aller à un moment (7 = 70 %)", "0 à 9"], ["Vidéo suivante", "Maj + n"]]], ["Général", [["Plein écran", "f"], ["Mode cinéma", "t"], ["Mini-lecteur", "i"], ["Couper ou remettre le son", "m"], ["Régler le volume (lecteur sélectionné)", "↑ ↓"], ["Rechercher", "/"], ["Afficher les raccourcis", "?"]]]].map(([t, l]) => `<section><h3>${t}</h3>${l.map(([a, k]) => `<p>${a}<kbd>${esc(k)}</kbd></p>`).join("")}</section>`).join("")}</div>`, "grande"); },
  filtre: b => { filtre = b.dataset.id; refaire(); scrollTo(0, 0); $(".puces [aria-pressed=true]").focus({ preventScroll: true }); }, "tri-chaine": b => { triChaine = b.dataset.id; refaire(); }, "filtre-suite": b => { filtreSuite = b.dataset.id; $$(".suite .puces button").forEach(x => x.setAttribute("aria-pressed", x === b)); $(".suite-l").innerHTML = suiteHtml(video(route.id)); }, filtres: b => { filtresOuverts = !filtresOuverts; $(".filtres-r").hidden = !filtresOuverts; b.setAttribute("aria-expanded", filtresOuverts); }, cat: b => { filtre = b.dataset.id; },
  abo: b => sabonner(b.dataset.id), "abo-menu": b => { const c = b.dataset.id; ouvrirMenu(b, [...Object.entries(CLOCHES).map(([k, [i, t]]) => ({ i, t, c: (M.e.cloches[c] || "perso") === k, f: () => { M.e.cloches[c] = k; M.garder(); majAbo(c); dire(k === "toutes" ? "Toutes les notifications sont activées pour cette chaîne" : k === "perso" ? "Les notifications personnalisées sont activées pour cette chaîne" : "Les notifications sont désactivées pour cette chaîne"); } })), { i: "vous", t: "Se désabonner", f: () => desabonner(c) }]); },
  aime: b => { const id = b.dataset.id, o = M.avis(id, 1); majAvis(id); if (o) { const n = $(`[data-a="aime"][data-id="${id}"]`); n.classList.add("eclat"); } dire(o ? "Ajoutée à la playlist \"Vidéos « J'aime »\"" : "Supprimée de la playlist \"Vidéos « J'aime »\""); }, aimepas: b => { const id = b.dataset.id, o = M.avis(id, -1); majAvis(id); dire(o ? "Avis enregistré" : "Avis supprimé"); },
  "carte-menu": menuCarte, garder: b => boiteGarder(b.dataset.id), partager: b => partager(b.dataset.id), copier: async () => { const i = $(".copie input"); if (!await copier(i.value)) i.select(); else boite.close(); }, nouvelle: b => boiteListe(b.dataset.id), fermer: () => boite.close(), oui: () => { const f = boite._oui; boite.close(); f(); },
  "partager-l": b => copier(`${location.href.split("#")[0]}#/l/${b.dataset.id}`), "liste-menu": b => { const l = M.liste(b.dataset.id), tri = (t, f) => ({ i: "tri", t, f: () => { l.v = vids(l.v).sort(f).map(v => v.id); M.garder(); refaire(); dire("Playlist triée"); } }); ouvrirMenu(b, [{ i: l.pub ? "cadenas" : "partage", t: l.pub ? "Rendre privée" : "Rendre publique", f: () => { l.pub = !l.pub; M.garder(); refaire(); dire(l.pub ? "Cette playlist apparaît sur votre chaîne" : "Vous seul voyez cette playlist"); } }, l.v.length > 1 && tri("Trier : les plus récentes d'abord", (a, b) => b.le - a.le), l.v.length > 1 && tri("Trier : les plus vues d'abord", (a, b) => M.vues(b.id) - M.vues(a.id)), { i: "crayon", t: "Modifier le titre", f: () => boiteListe("", l) }, { i: "poubelle", t: "Supprimer la playlist", f: () => confirmer("Supprimer la playlist ?", `Voulez-vous vraiment supprimer <b>${esc(l.nom)}</b> ? Les vidéos, elles, ne seront pas supprimées.`, "Supprimer", () => { M.supprimerListe(l.id); aller("#/playlists"); dire("Playlist supprimée"); }) }]); },
  hasard: b => { const l = vids(prendreListe(b.dataset.id).v).filter(v => !v.flash), v = l[Math.floor(Math.random() * l.length)]; aller(`#/v/${v.id}?l=${b.dataset.id}`); },
  vider: () => confirmer("Effacer l'historique des vidéos regardées ?", "Vos vidéos regardées seront effacées sur cet appareil et les recommandations repartiront de zéro.", "Effacer l'historique", () => { M.oublier(); refaire(); dire("Historique effacé"); }), "vider-r": () => { M.regler("cherches", []); refaire(); dire("Historique des recherches effacé"); }, "pause-histo": () => { const p = !M.e.pauseHisto; const f = () => { M.regler("pauseHisto", p); refaire(); dire(p ? "Historique suspendu" : "Historique activé"); }; if (p) confirmer("Suspendre l'historique ?", "Les vidéos regardées et les recherches ne seront plus enregistrées.", "Suspendre", f); else f(); },
  desc: (b, e) => { if (!b.classList.contains("ouverte") && !e.target.closest("a,button")) actions["desc-b"](); }, "desc-b": () => { const d = $(".desc"), o = d.classList.toggle("ouverte"), b = $(".d-bouton"); b.textContent = o ? "Moins" : "...plus"; b.setAttribute("aria-expanded", o); }, temps: b => { if (lecteur) { lecteur.aller(+b.dataset.t); scrollTo({ top: 0, behavior: "smooth" }); } },
  agrandir: () => aller(adresseLecteur), "m-fermer": fermerLecteur, "m-lire": () => { const x = lecteur.vid; if (x.paused) x.play().catch(() => {}); else x.pause(); },
  "f-son": () => flashsActifs.muet(), "f-prec": () => flashsActifs.pas(-1), "f-suiv": () => flashsActifs.pas(1), importer: () => { if (Reseau.exige("publier") || exigeChaine(boitePublier)) return; boitePublier(); const i = typeEnvoi !== "lien" && $(".depot input", boite); if (i) i.click(); }, "type-e": b => { if (b.dataset.id === "post") return boitePost(); typeEnvoi = boite.dataset.type = b.dataset.id; $$(".type-e button").forEach(x => x.setAttribute("aria-pressed", x === b)); $(".par-lien .erreur").textContent = ""; },
  "f-choix": b => ouvrirMenu(b, Object.entries(ONGLETS_F).map(([k, t]) => ({ i: "coche", t, c: k === ongletFlash, f: () => actions["f-onglet"]({ dataset: { id: k } }) }))), "f-menu": b => { const p = route.id && video(route.id); if (!p) return; b.dataset.id = p.id; b.dataset.ctx = "flash"; menuCarte(b); },
  regle: b => { const k = b.dataset.id; M.regler(k, !M.e[k]); b.setAttribute("aria-checked", !!M.e[k]); },
  "rang-menu": b => { const l = prendreListe(b.dataset.id), v = l ? vids(l.v) : []; if (l) ouvrirMenu(b, [v[0] && { i: "play", t: "Tout lire", f: () => aller(`#/v/${v[0].id}?l=${l.id}`) }, v.some(x => !x.flash) && { i: "hasard", t: "Lecture aléatoire", f: () => actions.hasard({ dataset: { id: l.id } }) }, { i: "liste", t: "Afficher la playlist", f: () => aller("#/l/" + l.id) }]); },
  "f-lire": () => flashsActifs.pause(true), "f-debut": () => flashsActifs.debut(), "f-coms": b => ouvrirTiroir("coms", b.dataset.id), "f-desc": b => ouvrirTiroir("desc", b.dataset.id), "f-fermer": fermerTiroir, "f-onglet": b => { ongletFlash = b.dataset.id; route.id = ""; history.replaceState(history.state, "", "#/flash"); adresse = location.hash; afficher(false); const o = $('.f-onglets [aria-current]'); if (o) o.focus({ preventScroll: true, focusVisible: false }); },
  comptes: x => { const b = x.closest(".menu-pop") ? ancre : x; fermerMenu(); ouvrirMenu(b, `<h2 class="m-titre">Comptes</h2>${M.comptes().map(c => `<button data-a="compte-va" data-id="${c}" aria-checked="${estMoi(c)}" role="menuitemradio">${avatar(c, "p")}<span>${esc(CHAINES[c].nom)}<em>@${CHAINES[c].at}, ${abonnes(c)}</em></span></button>`).join("")}<hr><button data-a="compte-plus">${ico("plus")}<span>Ajouter un compte</span></button>`, "compte"); },
  "compte-va": b => { const c = b.dataset.id; fermerMenu(); if (estMoi(c)) return; M.changer(c); accueillir(); compteChange(); }, "compte-plus": () => { fermerMenu(); boiteProfil(true); }, ...actionsStudio, ...actionsEnvoi, ...actionsPlus, ...actionsChaine, ...actionsSimu, retour, co: b => { const m = b.dataset.id; fermerMenu(); Reseau.boiteCo(m); }, "co-sortir": () => { fermerMenu(); Reseau.sortir(); },
  editer: b => formulaire({ ...video(b.dataset.id) }, true), "suppr-video": b => supprimerVideo(b.dataset.id), miniature: b => { envoi.img = envoi.images[b.dataset.i]; $$(".minis button").forEach(x => x.setAttribute("aria-pressed", x === b)); $(".d-image").innerHTML = `<img src="${envoi.img}" alt="">`; },
  "com-annuler": b => { if (b.form.dataset.genre === "neuf") { const t = $("textarea", b.form); t.value = ""; grandir(t); t.blur(); b.form.classList.remove("actif"); } else { editeur = null; rendreComs(); } }, "com-aime": avisCom(1), "com-aimepas": avisCom(-1), "com-rep": b => { editeur = { g: "rep", k: b.dataset.k }; rendreComs(); }, "com-voir": b => { const k = b.dataset.k; repOuvertes.has(k) ? repOuvertes.delete(k) : repOuvertes.add(k); rendreComs(); },
  "com-tri": b => ouvrirMenu(b, [["top", "Top des commentaires"], ["recent", "Les plus récents d'abord"]].map(([k, t]) => ({ t, c: triComs === k, f: () => { triComs = k; rendreComs(); } }))),
  "com-menu": b => { const k = b.dataset.k, { l, c, x, r } = comDe(k), v = video($("[data-coms]").dataset.coms) || { chaine: "" }; ouvrirMenu(b, [!r && estMoi(v.chaine) && { i: "epingle", t: c.epin ? "Ne plus épingler" : "Épingler", f: () => { const o = !c.epin; l.forEach(y => { delete y.epin; }); if (o) c.epin = true; M.garder(); rendreComs(); dire(o ? "Commentaire épinglé" : "Commentaire retiré de l'épingle"); } }, (x.par || "moi") === M.e.actif && { i: "crayon", t: "Modifier", f: () => { editeur = { g: "modif", k }; rendreComs(); } }, ((x.par || "moi") === M.e.actif || estMoi(v.chaine)) && { i: "poubelle", t: "Supprimer", f: () => confirmer("Supprimer le commentaire", "Supprimer définitivement ce commentaire ?", "Supprimer", () => { if (r) c.r = c.r.filter(y => y !== x); else l.splice(l.indexOf(c), 1); M.garder(); rendreComs(); dire("Commentaire supprimé"); }) }]); },
};
const EXIGE = { abo: "abo", aime: "aime", aimepas: "aime", "com-aime": "aime", "com-aimepas": "aime", "com-rep": "com" };
document.addEventListener("click", e => {
  if (e.target === boite) return boite.close(); const b = e.target.closest("[data-a]"); if (b && EXIGE[b.dataset.a] && Reseau.exige(EXIGE[b.dataset.a])) return; if (b && actions[b.dataset.a]) actions[b.dataset.a](b, e);
  const a = e.target.closest('a[href^="#/"]'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { fermerMenu(); if (boite.open) boite.close(); clic = true; if (a.getAttribute("href") === (location.hash || "#/")) { e.preventDefault(); if (route.nom === "v") { clic = false; document.body.classList.remove("ouvert"); scrollTo({ top: 0, behavior: "smooth" }); } else { if (!route.nom && !b) filtre = "Tous"; afficher(true); } } }
  if (!e.target.closest(".recherche,.loupe")) fermerIdees();
});
document.addEventListener("focusin", e => { if (e.target.matches(".ecrire textarea") && Reseau.actif && !Reseau.connecte()) { e.target.blur(); Reseau.exige("com"); return; } if (e.target.matches(".ecrire textarea")) e.target.form.classList.add("actif"); });
document.addEventListener("input", e => { const t = e.target; if (t.matches(".ecrire textarea")) grandir(t); });
document.addEventListener("change", e => {
  const c = e.target;
  if (c.dataset.liste) { const l = c.dataset.liste, id = c.dataset.id, o = l === "tard" ? M.tard(id) : M.dansListe(l, id), n = l === "tard" ? LISTES.tard.nom : M.liste(l).nom; dire(o ? `Enregistrée dans ${n}` : `Supprimée de ${n}`); }
  if (c.dataset.depuis) $(".copie input").value = c.dataset.base + (c.checked ? "?t=" + c.dataset.depuis : "");
  if (c.matches(".depot input,.filmer input")) choisir(c.files);
  if (c.matches("[data-image]") && c.files[0]) { const im = new Image(), u = URL.createObjectURL(c.files[0]); im.onload = () => { const k = document.createElement("canvas"), s = Math.min(1, 640 / Math.max(im.width, im.height)); k.width = im.width * s; k.height = im.height * s; k.getContext("2d").drawImage(im, 0, 0, k.width, k.height); envoi.img = k.toDataURL("image/jpeg", .85); URL.revokeObjectURL(u); $$(".minis button").forEach(x => x.setAttribute("aria-pressed", false)); $(".d-image").innerHTML = `<img src="${envoi.img}" alt="">`; }; im.onerror = () => { URL.revokeObjectURL(u); dire("Cette image ne peut pas être lue"); }; im.src = u; }
});
document.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; if (f.matches(".reglage")) return enregistrerReglage(f); if (f.matches(".patron-f")) return enregistrerPatron(f); if (f.matches(".produit")) return ajouterProduit(f);
  if (f.matches(".connexion")) return Reseau.valider(f); if (f.matches(".recherche")) return rechercher($("#q").value);
  if (f.matches(".ecrire")) { if (Reseau.exige("com")) return;
    const t = $("textarea", f).value.trim(); if (!t) return; const g = f.dataset.genre; const l = M.coms($("[data-coms]").dataset.coms);
    if (g === "neuf") l.unshift({ id: M.nouvelId(), t, le: Date.now(), par: M.e.actif }); else { const { c, x } = comDe(f.dataset.c); if (g === "modif") { if (x.t !== t) { x.t = t; x.mod = true; } } else { (c.r = c.r || []).push({ id: M.nouvelId(), t, le: Date.now(), par: M.e.actif }); repOuvertes.add(c.id); } }
    M.garder(); editeur = null; rendreComs(); dire(g === "neuf" ? "Commentaire ajouté" : g === "modif" ? "Commentaire modifié" : "Réponse ajoutée");
  }
  if (f.matches(".creer")) { const n = $("input", f).value.trim(), id = f.dataset.id; if (!n) return; if (f.dataset.l) { M.liste(f.dataset.l).nom = n; M.garder(); } else { const l = M.creerListe(n, id); dire(id ? `Enregistrée dans ${n}` : "Playlist créée", "Afficher", () => aller("#/l/" + l.id)); } boite.close(); refaire(); }
  if (f.matches(".profil")) return enregistrerChaine(f);
  if (f.matches(".par-lien")) { const r = Coffre.lire($("#url").value), er = $(".erreur", f), b = $("button", f); if (!r) { er.textContent = "Ce lien n'est pas reconnu. Copiez l'adresse complète de la page de la vidéo, avec https://."; return; } er.textContent = ""; const base = { ...r, lien: $("#url").value.trim(), titre: "", texte: "", cat: "Vlog" };
    if (r.embed) return formulaire(base); b.disabled = true; b.textContent = "Vérification..."; try { formulaire({ ...base, src: "", ...await analyser(r.src) }); } catch { if (er.isConnected) { b.disabled = false; b.textContent = "Continuer"; er.textContent = "Impossible de lire cette vidéo. Vérifiez que le lien est public."; } } }
  if (f.matches(".details")) publier(f);
});
for (const x of ["dragover", "drop", "dragleave"]) boite.addEventListener(x, e => { const d = $(".depot", boite); if (!d) return; e.preventDefault(); d.classList.toggle("dessus", x === "dragover"); if (x === "drop") choisir(e.dataTransfer.files); });
boite.addEventListener("close", () => { if (surFermeture) { const f = surFermeture; surFermeture = null; f(); } finirEnvoi(); if (route.nom === "l") refaire(); });

// Recherche.
function fermerIdees() { idees.hidden = true; document.body.classList.remove("cherche"); }
function rechercher(q) { q = q.trim(); if (!q) return; M.chercher(q); fermerIdees(); $("#q").blur(); aller("#/recherche?q=" + encodeURIComponent(q)); }
function suggerer() {
  const q = $("#q").value.trim(), n = plat(q), h = M.e.cherches.filter(c => plat(c).startsWith(n)).slice(0, q ? 3 : 10), s = q ? [...new Set([...Object.values(CHAINES).filter(c => !c.moi || c.reseau).map(c => c.nom.toLowerCase()), ...VIDEOS.filter(listee).map(v => v.titre.toLowerCase().split(/ ?[:?]/)[0])])].filter(t => plat(t).includes(n) && !h.includes(t)).sort((a, b) => plat(b).startsWith(n) - plat(a).startsWith(n)).slice(0, 8) : [];
  const gras = t => q && plat(t).startsWith(n) && plat(t).length === t.length ? esc(t.slice(0, n.length)) + `<b>${esc(t.slice(n.length))}</b>` : esc(t);
  idees.innerHTML = [...h.map(t => [t, "histo"]), ...s.map(t => [t, "loupe"])].map(([t, i]) => `<li><button type="button" class="idee" data-q="${esc(t)}">${ico(i)}<span>${gras(t)}</span></button>${i === "histo" ? `<button type="button" class="oter" data-oter="${esc(t)}">Supprimer</button>` : ""}</li>`).join(""); idees.hidden = !idees.innerHTML;
}
$("#q").addEventListener("focus", suggerer); $("#q").addEventListener("input", () => { $(".vider-q").hidden = !$("#q").value; suggerer(); });
idees.addEventListener("click", e => { const b = e.target.closest("[data-q]"), o = e.target.closest("[data-oter]"); if (b) rechercher(b.dataset.q); if (o) { M.regler("cherches", M.e.cherches.filter(c => c !== o.dataset.oter)); $("#q").focus(); suggerer(); } });
$(".recherche").addEventListener("keydown", e => { if (e.key === "Escape") { fermerIdees(); $("#q").blur(); } if (e.key !== "ArrowDown" && e.key !== "ArrowUp" || idees.hidden) return; e.preventDefault(); const l = [$("#q"), ...$$(".idee", idees)], i = l.indexOf(document.activeElement); l[(i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length].focus(); if (document.activeElement.dataset.q) $("#q").value = document.activeElement.dataset.q; });

document.addEventListener("keydown", e => {
  if (pop) { if (e.key === "Escape") { e.preventDefault(); fermerMenu(true); } if (/^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); const l = $$("button,a", pop), i = l.indexOf(document.activeElement); if (l.length) l[(i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length].focus(); } if (e.key === "Tab") fermerMenu(true); return; }
  if (e.target.matches(".ecrire textarea")) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) e.target.form.requestSubmit(); return; }
  if (boite.open || e.target.matches("input:not([type=range]),textarea,select") || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape") document.body.classList.remove("ouvert"); if (e.key === "/") { e.preventDefault(); if (innerWidth <= 700) actions.loupe(); else $("#q").focus(); } if (e.key === "?") actions.raccourcis();
  if (flashsActifs && e.key === "Escape") return fermerTiroir();
  if (flashsActifs && !e.target.closest("input") && (/^Arrow/.test(e.key) || !e.target.closest("button,a"))) { const f = { ArrowDown: () => flashsActifs.pas(1), ArrowUp: () => flashsActifs.pas(-1), " ": () => flashsActifs.pause(), k: () => flashsActifs.pause(), m: flashsActifs.muet, c: () => basculerStF() }[e.key]; if (f) { e.preventDefault(); f(); } }
});

// Aperçu animé quand la souris reste sur une miniature.
let apercu, tm; function lancerApercu(a) { const v = video(a.dataset.v); if (!v || !v.src) return; apercu = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, src: v.src }); if (v.filtre) apercu.style.filter = v.filtre; a.append(apercu); apercu.play().catch(() => {}); }
function stopApercu() { clearTimeout(tm); if (apercu) { apercu.remove(); apercu = null; } }
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  page.addEventListener("mouseover", e => { const a = e.target.closest(".vignette"); if (!a || a.contains(e.relatedTarget)) return; stopApercu(); tm = setTimeout(() => lancerApercu(a), 500); });
  page.addEventListener("mouseout", e => { const a = e.target.closest(".vignette"); if (a && !a.contains(e.relatedTarget)) stopApercu(); });
}
document.addEventListener("error", e => { if (e.target.tagName === "IMG" && e.target.closest(".vignette,.couv,.t-img,.n-img")) e.target.style.visibility = "hidden"; }, true);

$(".menu").innerHTML = ico("menu"); $(".loupe").innerHTML = $(".go").innerHTML = ico("loupe"); $(".micro").innerHTML = ico("micro"); $(".micro").hidden = !Ecoute; $(".vider-q").innerHTML = ico("croix"); $(".retour-r").innerHTML = $(".retour").innerHTML = ico("retour"); $(".creer-b").innerHTML = ico("plus") + "<span>Créer</span>";
function accueillir() { if (!M.e.accueilli) { M.regler("accueilli", true); M.notifier(Reseau.connecte() ? "Bienvenue sur YouVista ! Votre chaîne est prête." : "Bienvenue sur YouVista ! Vos vidéos, abonnements et commentaires restent sur cet appareil pour l'instant."); } }
function compteChange() { if (route.nom === "v") fermerLecteur(); clic = true; afficher(true); dire(`Compte actif : ${moi().nom}`); }
accueillir();
theme(); document.body.classList.toggle("etroit", M.e.etroit); Coffre.charger().then(async () => {
  if (Simu) { Simu.demarrer(); if (lireRoute().nom === "" && !chaineCreee()) history.replaceState(history.state, "", "#/simulation"); adresse = location.hash; afficher(false); return Simu.accueil(); }
  if (!Reseau.actif) return afficher(false); const r = lireRoute(), attendu = ["v", "flash"].includes(r.nom) && r.id && !video(r.id) || r.nom === "c" && !Object.hasOwn(CHAINES, r.id) || r.nom === "patron" || r.nom === "post" || r.nom === "l" && !prendreListe(r.id);
  if (attendu) page.innerHTML = '<div class="attente-e"><div class="rond-attente on"></div><p>Chargement...</p></div>'; else afficher(false);
  await Reseau.demarrer(); if (attendu) afficher(false); else Reseau.rafraichir();
});

// Sur téléphone, la vidéo au milieu de l'accueil se lance sans le son.
if (matchMedia("(hover:none) and (prefers-reduced-motion:no-preference)").matches) {
  let t; const choisirApercu = () => {
    if (route.nom || !M.e.apercus || document.hidden || boite.open || pop || !miniBoite.hidden) return stopApercu();
    const m = innerHeight * .4; let a = null, pres = innerHeight * .45;
    for (const x of $$(".grille>.carte>.vignette[data-v],.sponso .vignette[data-v]", page)) { const r = x.getBoundingClientRect(), e = Math.abs((r.top + r.bottom) / 2 - m); if (e < pres) { a = x; pres = e; } }
    if (a && apercu && a.contains(apercu)) return; stopApercu(); if (a) lancerApercu(a);
  };
  const bientot = () => { clearTimeout(t); t = setTimeout(choisirApercu, 450); };
  addEventListener("scroll", bientot, { passive: true }); addEventListener("hashchange", bientot); document.addEventListener("visibilitychange", bientot); bientot();
}
