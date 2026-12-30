// Le lecteur vidéo de YouVista. Il survit aux changements de page pour passer en mini-lecteur.
function creerLecteur(v, o) {
  const L = document.createElement("div"); L.className = "lecteur en-pause"; L.tabIndex = -1;
  const lueur = Object.assign(document.createElement("canvas"), { className: "lueur", width: 32, height: 18 }); lueur.setAttribute("aria-hidden", "true");
  if (v.embed) {
    L.innerHTML = `<iframe src="${esc(v.embed)}" title="${esc(v.titre)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    M.vue(v.id); return { v, el: L, lueur, embed: true, options: o, temps: () => 0, aller() {}, mini() {}, fermer() { L.remove(); lueur.remove(); } };
  }
  L.innerHTML = `
  <video src="${esc(srcQ(v))}"${v.img ? ` poster="${esc(v.img)}"` : ""} playsinline preload="auto"${v.filtre ? ` style="filter:${v.filtre}"` : ""}></video>
  <button class="gros" data-l="lire" aria-label="Lire">${ico("play")}</button>
  <div class="rond-attente" aria-hidden="true"></div><div class="bulle" aria-hidden="true"></div><div class="etiquette" aria-hidden="true"></div>
  <div class="saut" aria-hidden="true"></div><button class="activer" data-l="muet" hidden>${ico("muet")}Appuyez pour activer le son</button>
  <div class="fin" hidden></div><div class="stats" hidden></div>
  <div class="panne" role="alert" hidden><p>Cette vidéo ne se charge pas. Vérifiez votre connexion, puis réessayez.</p><button class="blanc" data-l="retenter">Réessayer</button></div>
  <div class="reglages" role="menu" hidden></div>
  <div class="mini-haut"><button data-l="agrandir" aria-label="Agrandir (i)">${ico("plein")}</button><button data-l="fermermini" aria-label="Fermer le mini-lecteur">${ico("croix")}</button></div>
  <div class="commandes">
    <div class="survol" hidden><canvas width="160" height="90"></canvas><span></span></div>
    <input class="temps" type="range" min="0" max="${v.duree || 1}" step="0.05" value="0" aria-label="Barre de progression">
    <div class="ligne">
      <button data-l="lire" class="b-lire"></button>
      <button data-l="suivant" class="b-suivant" aria-label="Suivante (Maj+n)">${ico("suivant")}</button>
      <span class="zone-son"><button data-l="muet" class="b-son"></button><input class="volume" type="range" min="0" max="1" step="0.05" aria-label="Volume"></span>
      <button class="chrono" data-l="restant" aria-label="Durée"><span class="ici">0:00</span> / <span class="tout">${duree(v.duree)}</span></button><span class="chapitre"></span>
      <span class="vide"></span>
      <button data-l="auto" class="b-auto" role="switch"><i></i></button>
      ${v.st ? `<button data-l="st" class="b-st" role="switch" aria-label="Sous-titres (c)">${ico("st")}</button>` : ""}
      <button data-l="reglages" class="b-regl" aria-label="Paramètres" aria-haspopup="menu">${ico("reglages")}</button>
      <button data-l="mini" class="b-mini" aria-label="Mini-lecteur (i)">${ico("mini")}</button>
      <button data-l="large" class="b-large" aria-label="Mode cinéma (t)">${ico("large")}</button>
      <button data-l="plein" class="b-plein" aria-label="Plein écran (f)">${ico("plein")}</button>
    </div>
  </div>`;
  const q = s => $(s, L), vid = q("video"), temps = q(".temps"), vol = q(".volume"), fin = q(".fin"), regl = q(".reglages");
  const arret = new AbortController(), on = (el, ev, f) => el.addEventListener(ev, f, { signal: arret.signal });
  let urlSt; if (v.st) { urlSt = URL.createObjectURL(new Blob([v.st], { type: "text/vtt" })); vid.append(Object.assign(document.createElement("track"), { kind: "subtitles", label: v.langue || "Sous-titres", srclang: "fr", src: urlSt })); on(vid.lastChild, "load", () => { for (const c of vid.textTracks[0].cues || []) { c.snapToLines = false; c.line = 80; } }); }
  const majSt = () => { if (!v.st) return; vid.textTracks[0].mode = M.e.soustitres ? "showing" : "hidden"; q(".b-st").setAttribute("aria-checked", M.e.soustitres); };
  const pinceau = lueur.getContext("2d"), chapitres = [...(v.texte || "").matchAll(/^((?:\d+:)?\d{1,2}:\d{2})\s+(.+)$/gm)].map(m => ({ t: secondes(m[1]), nom: m[2] }));
  let cache, compte, dernier = 0, vue = false, boucle, tape = 0, attente, appui, rapide = false, restant = false, force = false, veille, vapercu, tst, mini = false, vitesse = 1, avantT = 0, somme = 0;
  let debut = o.debut || M.reprise(v.id);
  const total = () => isFinite(vid.duration) && vid.duration || v.duree || 1;
  const nomme = (s, n) => { const b = q(s); b.setAttribute("aria-label", n); };
  const rejouer = (s, t) => { const b = q(s); if (t !== undefined) b.innerHTML = t; b.classList.remove("on"); void b.offsetWidth; b.classList.add("on"); };

  const eclairer = () => { if (M.e.lueur && !mini) try { pinceau.drawImage(vid, 0, 0, 32, 18); } catch {} };
  if (v.img) { const a = new Image(); a.onload = () => { if (!vid.currentTime && M.e.lueur) pinceau.drawImage(a, 0, 0, 32, 18); }; a.src = v.img; }
  const majSon = () => { const m = vid.muted || !vid.volume; q(".b-son").innerHTML = ico(m ? "muet" : "son"); nomme(".b-son", m ? "Réactiver le son (m)" : "Désactiver le son (m)"); vol.value = m ? 0 : vid.volume; vol.style.setProperty("--p", vol.value * 100 + "%"); };
  const majLire = () => { const p = vid.paused; q(".b-lire").innerHTML = ico(vid.ended ? "recharger" : p ? "play" : "pause"); nomme(".b-lire", vid.ended ? "Revoir (k)" : p ? "Lecture (k)" : "Pause (k)"); L.classList.toggle("en-pause", p); montrer(); if (o.surEtat) o.surEtat(p); };
  const majAuto = () => { const a = M.e.auto; q(".b-auto").setAttribute("aria-checked", a); nomme(".b-auto", a ? "La lecture automatique est activée" : "La lecture automatique est désactivée"); };
  const majTemps = () => {
    const t = vid.currentTime, d = total(); temps.max = d; if (document.activeElement !== temps || !vid.seeking) temps.value = t; temps.style.setProperty("--p", t / d * 100 + "%"); L.style.setProperty("--avance", t / d * 100 + "%");
    const b = vid.buffered; temps.style.setProperty("--b", (b.length ? b.end(b.length - 1) / d * 100 : 0) + "%"); temps.setAttribute("aria-valuetext", `${duree(t)} sur ${duree(d)}`);
    q(".ici").textContent = restant ? "-" + duree(d - t) : duree(t); q(".tout").textContent = duree(d);
    const c = chapitres.filter(c => c.t <= t).pop(); q(".chapitre").textContent = c ? c.nom : ""; if (o.surTemps) o.surTemps(t, d);
  };
  const montrer = () => { L.classList.remove("cache"); clearTimeout(cache); if (!vid.paused && regl.hidden) cache = setTimeout(() => { if (!q(".commandes :focus-visible")) L.classList.add("cache"); }, 2600); };
  const annuler = () => { clearInterval(compte); fin.hidden = true; };
  const jouer = () => { const p = vid.play(); if (p) p.catch(() => {}); };
  const lire = () => { annuler(); const p = vid.paused; if (p) jouer(); else vid.pause(); rejouer(".bulle", ico(p ? "play" : "pause")); };
  const aller = t => { annuler(); vid.currentTime = Math.min(total() - .05, Math.max(0, t)); if (vid.paused && vue) jouer(); };
  const sauter = s => { aller(vid.currentTime + s); q(".saut").classList.toggle("droite", s > 0); rejouer(".saut", `<b>${s > 0 ? "›››" : "‹‹‹"}</b>${Math.abs(s)} secondes`); montrer(); };
  const reglerVol = x => { force = false; vid.volume = Math.round(Math.min(1, Math.max(0, x)) * 20) / 20; vid.muted = !vid.volume; rejouer(".etiquette", Math.round(vid.volume * 100) + " %"); };
  const reglerVit = x => { vitesse = x; vid.playbackRate = x; rejouer(".etiquette", String(x).replace(".", ",") + "x"); };
  const VIT = [.25, .5, .75, 1, 1.25, 1.5, 1.75, 2], motVit = x => x === 1 ? "Normale" : String(x).replace(".", ",");
  const plein = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (L.requestFullscreen) L.requestFullscreen().catch(() => {}); else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen(); };
  const lien = t => location.href.split("#")[0] + "#/v/" + v.id + (t ? "?t=" + Math.floor(t) : "");

  // Panneau des paramètres et menu du clic droit.
  const ligne = (a, i, t, val, coche) => `<button data-l="${a}" role="${coche === undefined ? "menuitem" : "menuitemcheckbox"}"${coche === undefined ? "" : ` aria-checked="${coche}"`}>${ico(i)}<span>${t}</span>${coche === undefined ? `<em>${val || ""}</em>${val ? ico("droite") : ""}` : "<i></i>"}</button>`;
  const panneau = (html, x) => { regl.innerHTML = html; regl.hidden = false; regl.classList.toggle("libre", !!x); regl.style.cssText = x ? `left:${Math.max(0, Math.min(x[0], L.clientWidth - 300))}px;top:${Math.max(0, Math.min(x[1], L.clientHeight - regl.offsetHeight))}px` : ""; montrer(); const b = $("button", regl); if (b) b.focus({ focusVisible: false }); };
  const fermerRegl = () => { if (!regl.hidden) { regl.hidden = true; montrer(); } };
  const pagePrinc = () => panneau(ligne("r-lueur", "lueur", "Lueur d'ambiance", "", M.e.lueur) + ligne("r-boucle", "boucle", "Lecture en boucle", "", vid.loop) + ligne("r-veille", "tard", "Minuteur de veille", veille ? "Activé" : "Désactivé") + ligne("r-vit", "vitesse", "Vitesse de lecture", motVit(vitesse)) + ligne("r-qual", "reglages", "Qualité", motQ(v, vid)));
  const sous = (titre, l) => panneau(`<button class="retour" data-l="r-retour">${ico("gauche")}<span>${titre}</span></button>${l.map(([t, a, x, c]) => `<button data-l="${a}" data-x="${x}" role="menuitemradio" aria-checked="${c}">${ico("coche")}<span>${t}</span></button>`).join("")}`);
  const majStats = () => { const f = vid.getVideoPlaybackQuality ? vid.getVideoPlaybackQuality() : {}, b = vid.buffered; q(".stats").innerHTML = `<button data-l="stats" aria-label="Fermer les statistiques">${ico("croix")}</button><dl>${[["ID de la vidéo", v.id], ["Fenêtre", `${L.clientWidth}×${L.clientHeight}`], ["Résolution", `${vid.videoWidth}×${vid.videoHeight}`], ["Images perdues", `${f.droppedVideoFrames || 0} sur ${f.totalVideoFrames || 0}`], ["Volume", Math.round(vid.volume * 100) + " %"], ["Vitesse", vitesse + "x"], ["Mémoire tampon", (b.length ? Math.max(0, b.end(b.length - 1) - vid.currentTime) : 0).toFixed(1).replace(".", ",") + " s"]].map(([a, c]) => `<dt>${a}</dt><dd>${esc(c)}</dd>`).join("")}</dl>`; };
  const actions = {
    lire, plein, suivant: () => o.versSuivante(), large: () => o.surLarge(), mini: () => o.surMini(), agrandir: () => o.agrandir(), fermermini: () => o.fermerMini(),
    muet() { if (vid.muted || !vid.volume) { if (!vid.volume) vid.volume = .5; vid.muted = false; } else vid.muted = true; force = false; q(".activer").hidden = true; },
    st() { if (!v.st) return dire("Aucun sous-titre pour cette vidéo"); M.regler("soustitres", !M.e.soustitres); majSt(); rejouer(".etiquette", M.e.soustitres ? "Sous-titres activés" : "Sous-titres désactivés"); },
    restant() { restant = !restant; majTemps(); },
    auto() { M.regler("auto", !M.e.auto); majAuto(); rejouer(".etiquette", M.e.auto ? "Lecture automatique activée" : "Lecture automatique désactivée"); },
    reglages() { if (regl.hidden || regl.classList.contains("libre")) pagePrinc(); else fermerRegl(); }, "r-retour": pagePrinc,
    "r-lueur"() { M.regler("lueur", !M.e.lueur); lueur.hidden = !M.e.lueur; eclairer(); pagePrinc(); },
    "r-boucle"() { vid.loop = !vid.loop; if (regl.classList.contains("libre")) fermerRegl(); else pagePrinc(); },
    "r-vit"() { sous("Vitesse de lecture", VIT.map(x => [motVit(x), "vit", x, x === vitesse])); }, vit(b) { reglerVit(+b.dataset.x); fermerRegl(); },
    "r-qual"() { sous("Qualité", (choixQ(v) || [[motQ(v, vid), 0, true]]).map(([t, x, c]) => [t, "qual", x, c])); }, qual(b) { if (choixQ(v)) { M.regler("qualite", +b.dataset.x); changerSrc(vid, srcQ(v)); rejouer(".etiquette", motQ(v, vid)); } fermerRegl(); },
    "r-veille"() { sous("Minuteur de veille", [["Désactivé", 0], ["10 minutes", 10], ["20 minutes", 20], ["30 minutes", 30], ["45 minutes", 45], ["60 minutes", 60]].map(([t, x]) => [t, "veille", x, x === (veille ? veille.x : 0)])); },
    veille(b) { const x = +b.dataset.x; if (veille) clearTimeout(veille.t); veille = x ? { x, t: setTimeout(() => { vid.pause(); veille = null; dire("Le minuteur de veille a mis la vidéo en pause"); }, x * 6e4) } : null; fermerRegl(); dire(x ? `La vidéo s'arrêtera dans ${x} minutes` : "Minuteur de veille désactivé"); },
    url() { fermerRegl(); copier(lien()); }, urlt() { fermerRegl(); copier(lien(vid.currentTime)); },
    stats() { fermerRegl(); const s = q(".stats"); s.hidden = !s.hidden; clearInterval(tst); if (!s.hidden) { majStats(); tst = setInterval(majStats, 1000); } },
    retenter() { q(".panne").hidden = true; vid.load(); jouer(); }, revoir() { annuler(); vid.currentTime = 0; jouer(); }, rester: annuler,
  };

  suivreDebit(vid, v); vid.volume = M.e.volume; vid.muted = M.e.muet; lueur.hidden = !M.e.lueur; majSon(); majLire(); majTemps(); majAuto(); majSt();
  if (chapitres.length > 1) temps.style.setProperty("--marques", chapitres.filter(c => c.t).map(c => { const p = c.t / (v.duree || 1) * 100; return `linear-gradient(90deg,transparent calc(${p}% - 2px),#000 calc(${p}% - 2px),#000 calc(${p}% + 1px),transparent calc(${p}% + 1px))`; }).join(","));
  on(L, "click", e => { const b = e.target.closest("[data-l]"); if (b) { e.stopPropagation(); actions[b.dataset.l](b); } else if (!e.target.closest(".reglages")) fermerRegl(); });
  on(document, "pointerdown", e => { if (!e.target.closest(".reglages,.b-regl")) { const o = !regl.hidden; fermerRegl(); if (o && e.target === vid) tape = -1; } });
  on(L, "contextmenu", e => { if (e.target !== vid || mini || !matchMedia("(hover:hover)").matches) return; e.preventDefault(); const r = L.getBoundingClientRect(); panneau(ligne("r-boucle", "boucle", "Lecture en boucle", "", vid.loop) + ligne("url", "lien", "Copier l'URL de la vidéo") + ligne("urlt", "lien", "Copier l'URL à partir de cet instant") + ligne("stats", "info", "Statistiques avancées"), [e.clientX - r.left, e.clientY - r.top]); });
  // Appui long : lecture en vitesse x2.
  const finRapide = () => { clearTimeout(appui); if (rapide) { rapide = false; vid.playbackRate = vitesse; L.classList.remove("rapide"); return true; } };
  on(vid, "pointerdown", e => { if (e.button) return; clearTimeout(appui); appui = setTimeout(() => { if (!vid.paused && !mini) { rapide = true; vid.playbackRate = 2; L.classList.add("rapide"); q(".etiquette").textContent = "Vitesse x2"; } }, 550); });
  on(vid, "pointercancel", finRapide); on(vid, "pointerleave", finRapide);
  on(vid, "pointerup", e => {
    if (e.button || finRapide()) return; if (tape === -1) { tape = 0; return; } if (mini) return o.agrandir();
    if (e.pointerType === "mouse") return lire();
    const m = Date.now(), r = vid.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (m - tape < 300) { clearTimeout(attente); if (x < .4) sauter(-10); else if (x > .6) sauter(10); else lire(); } else attente = setTimeout(() => { if (L.classList.contains("cache") || vid.paused) montrer(); else L.classList.add("cache"); }, 300);
    tape = m;
  });
  on(vid, "dblclick", () => { if (!mini && matchMedia("(hover:hover)").matches) plein(); });
  on(L, "pointermove", e => { if (e.pointerType === "mouse") montrer(); }); on(L, "pointerleave", e => { if (e.pointerType === "mouse" && !vid.paused && regl.hidden) L.classList.add("cache"); }); on(L, "focusin", montrer);
  on(document, "fullscreenchange", () => { const f = document.fullscreenElement === L; nomme(".b-plein", f ? "Quitter le plein écran (f)" : "Plein écran (f)"); });
  on(temps, "input", () => { annuler(); vid.currentTime = +temps.value; majTemps(); });
  // Aperçu de l'image au-dessus de la barre.
  const survol = q(".survol");
  on(temps, "pointermove", e => {
    if (e.pointerType !== "mouse") return; const r = temps.getBoundingClientRect(), p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), t = p * total(), c = chapitres.filter(c => c.t <= t).pop();
    survol.hidden = false; survol.style.left = Math.min(r.width - 80, Math.max(80, p * r.width)) + 14 + "px"; $("span", survol).textContent = (c ? c.nom + "  " : "") + duree(t);
    if (!vapercu) { vapercu = Object.assign(document.createElement("video"), { muted: true, preload: "auto", src: v.src }); on(vapercu, "seeked", () => { const k = $("canvas", survol); k.getContext("2d").drawImage(vapercu, 0, 0, 160, 90); if (vapercu.vers !== undefined) { const n = vapercu.vers; vapercu.vers = undefined; vapercu.currentTime = n; } }); }
    if (vapercu.seeking) vapercu.vers = t; else vapercu.currentTime = t;
  });
  on(temps, "pointerleave", () => { survol.hidden = true; });
  on(vol, "input", () => reglerVol(+vol.value));
  on(vid, "volumechange", () => { majSon(); if (!vid.muted) q(".activer").hidden = true; if (!force) { M.e.volume = vid.volume || M.e.volume; M.regler("muet", vid.muted); } });
  on(vid, "loadedmetadata", () => { if (debut > 3 && debut < total() - 3 || o.debut) vid.currentTime = Math.min(debut, total() - .1); debut = 0; vid.playbackRate = vitesse; majTemps(); });
  on(vid, "loadeddata", eclairer); on(vid, "seeked", eclairer); on(vid, "progress", majTemps);
  on(vid, "waiting", () => L.classList.add("attend")); for (const x of ["playing", "canplay", "error"]) on(vid, x, () => L.classList.remove("attend"));
  on(vid, "play", () => { L.classList.add("lancee"); annuler(); if (!vue) { vue = true; M.vue(v.id); if (o.surVue) o.surVue(); } clearInterval(boucle); boucle = setInterval(eclairer, matchMedia("(prefers-reduced-motion:reduce)").matches ? 4000 : 160); majLire(); });
  on(vid, "pause", () => { compter(); clearInterval(boucle); if (vue) M.position(v.id, vid.currentTime); majLire(); });
  const compter = () => { if (somme > 0) M.temps(v.id, somme); somme = 0; };
  on(vid, "timeupdate", () => { majTemps(); if (o.surTemps) o.surTemps(vid.currentTime); const n = performance.now(); if (!vid.paused) somme += Math.min(1, (n - avantT) / 1000); avantT = n; if (somme > 2) compter(); if (vue && Math.abs(vid.currentTime - dernier) > 2) { dernier = vid.currentTime; M.position(v.id, dernier); } });
  on(vid, "error", () => { q(".panne").hidden = false; });
  on(vid, "ended", () => {
    M.position(v.id, total()); majLire(); const s = o.suite(); let n = 5;
    if (mini) return;
    if (M.e.auto && s) {
      fin.className = "fin"; fin.innerHTML = `<p>À suivre dans <b>5</b></p><img src="${esc(s.img)}" alt=""><strong>${esc(s.titre)}</strong><span>${esc(CHAINES[s.chaine].nom)}</span><div><button class="gris" data-l="rester">Annuler</button><button class="blanc" data-l="suivant">Lire maintenant</button></div>`;
      compte = setInterval(() => { if (--n <= 0) { annuler(); o.versSuivante(); } else $("b", fin).textContent = n; }, 1000);
    } else { fin.className = "fin mur"; fin.innerHTML = o.mur().map(x => `<a href="#/v/${x.id}"><img src="${esc(x.img)}" alt=""><strong>${esc(x.titre)}</strong></a>`).join("") + `<button class="blanc" data-l="revoir">${ico("recharger")}Revoir</button>`; }
    fin.hidden = false;
  });
  on(document, "keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open],.menu-pop")) return;
    const c = e.target, t = c.tagName; if (/^(TEXTAREA|SELECT)$/.test(t) || t === "INPUT" && c.type !== "range" || c.isContentEditable) return;
    const k = e.key.toLowerCase(); if (k === "escape") { if (!regl.hidden) { fermerRegl(); q(".b-regl").focus(); } else if (mini) o.fermerMini(); return; }
    if (!regl.hidden) { if (/^arrow(up|down)$/.test(k)) { e.preventDefault(); const l = $$("button", regl), i = l.indexOf(document.activeElement); l[(i + (k === "arrowdown" ? 1 : -1) + l.length) % l.length].focus(); } return; }
    if ((k === " " || k === "enter") && /^(BUTTON|A)$/.test(t)) return; if (k.startsWith("arrow") && t === "INPUT") return;
    if (e.shiftKey && k === "n") { e.preventDefault(); return o.versSuivante(); }
    if (mini && !/^[ kmi]$/.test(k)) return;
    const i = VIT.indexOf(vitesse), f = { " ": lire, k: lire, j: () => sauter(-10), l: () => sauter(10), arrowleft: () => sauter(-5), arrowright: () => sauter(5), m: actions.muet, c: actions.st, f: plein, t: () => o.surLarge(), i: () => mini ? o.agrandir() : o.surMini(), home: () => aller(0), end: () => aller(total()),
      "<": () => reglerVit(VIT[Math.max(0, i - 1)]), ">": () => reglerVit(VIT[Math.min(VIT.length - 1, i + 1)]), ",": () => { if (vid.paused) vid.currentTime -= 1 / 24; }, ".": () => { if (vid.paused) vid.currentTime += 1 / 24; },
      arrowup: L.contains(c) && (() => reglerVol(vid.volume + .05)), arrowdown: L.contains(c) && (() => reglerVol(vid.volume - .05)) }[k] || (/^\d$/.test(k) && !e.shiftKey && (() => aller(total() * k / 10)));
    if (f) { e.preventDefault(); f(); }
  });
  const depart = vid.play(); if (depart) depart.catch(x => { if (x.name !== "NotAllowedError" || vid.muted) return; force = true; vid.muted = true; const p = vid.play(); if (p) p.then(() => { q(".activer").hidden = false; }, () => { vid.muted = false; force = false; }); });
  return { v, el: L, lueur, vid, options: o, aller, temps: () => vid.currentTime,
    mini(x) { mini = x; fermerRegl(); annuler(); L.classList.toggle("mini", x); },
    // Déplacer une vidéo dans la page la met en pause : on la relance.
    poser(ou, avant) { const joue = !vid.paused; if (avant) ou.append(lueur); ou.append(L); if (joue) jouer(); },
    fermer() { if (urlSt) URL.revokeObjectURL(urlSt); compter(); if (vue && !vid.ended) M.position(v.id, vid.currentTime); arret.abort(); clearInterval(boucle); clearInterval(compte); clearInterval(tst); clearTimeout(cache); clearTimeout(attente); clearTimeout(appui); if (veille) clearTimeout(veille.t); vid.pause(); vid.removeAttribute("src"); vid.load(); if (vapercu) vapercu.removeAttribute("src"); L.remove(); lueur.remove(); } };
}
