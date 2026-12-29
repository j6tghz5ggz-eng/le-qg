// Le lecteur vidéo de YouVista.
const duree = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const T = {
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>', pause: '<path d="M7 5v14M17 5v14" stroke-width="4"/>',
  suivant: '<path d="M5 5v14l10-7z" fill="currentColor"/><path d="M19 5v14"/>',
  son: '<path d="M4 9.5v5h3.5L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
  muet: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="m16 9.500 5 5m0-5-5 5"/>',
  plein: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', large: '<rect x="3" y="6" width="18" height="12" rx="2"/>',
  pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11.500" width="6.500" height="5" rx="1" fill="currentColor"/>',
  accueil: '<path d="m4 11 8-7 8 7v9h-5.500v-6h-5v6H4z"/>', abos: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M5.500 5.500h13M8 2.500h8"/><path d="M10.500 12v5l4-2.500z" fill="currentColor"/>',
  histo: '<path d="M4 5v5h5"/><path d="M4.500 10a8 8 0 1 1-.5 4M12 8v4.500l3 2"/>', tard: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500l3.500 2"/>',
  biblio: '<path d="M4 4v16M9 4v16"/><rect x="13" y="4" width="7" height="16" rx="1.500"/>', liste: '<path d="M4 6h16M4 12h9M4 18h9"/><path d="M16 12v7l5-3.500z" fill="currentColor"/>',
  aime: '<path d="M7 10v10H4V10zM7 10l4-7c1.700 0 2.500 1.200 2.200 2.800L12.500 9H18a2 2 0 0 1 2 2.400l-1.300 7A2 2 0 0 1 16.700 20H7"/>',
  partage: '<path d="M13 5l7 6.500-7 6.500v-4C8 14 5.500 15.500 4 19c0-6 3-9.500 9-10z"/>', garder: '<path d="M4 6h11M4 12h11M4 18h7M18 12v8M14 16h8"/>',
  menu: '<path d="M4 6.500h16M4 12h16M4 17.500h16"/>', loupe: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',
  theme: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>', poubelle: '<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13"/>', croix: '<path d="m6 6 12 12M18 6 6 18"/>',
};
const ico = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${T[n]}</svg>`;

function creerLecteur(boite, v, { suivante, versSuivante, surLarge }) {
  boite.innerHTML = `
  <canvas class="lueur" width="32" height="18" aria-hidden="true"></canvas>
  <div class="lecteur" tabindex="-1">
    <video src="videos/${v.id}.mp4" poster="videos/${v.id}.jpg" playsinline preload="metadata"></video>
    <button class="gros" data-l="lire" aria-label="Lire la vidéo">${ico("play")}</button>
    <div class="saut" aria-hidden="true"></div>
    <div class="fin" hidden></div>
    <div class="panne" role="alert" hidden><p>Cette vidéo ne se charge pas. Vérifie ta connexion, puis réessaie.</p><button class="plein-btn" data-l="retenter">Réessayer</button></div>
    <div class="commandes">
      <input class="temps" type="range" min="0" max="${v.duree}" step="0.1" value="0" aria-label="Avancement de la vidéo">
      <div class="ligne">
        <button data-l="lire" class="b-lire" aria-label="Lire"></button>
        <button data-l="suivant" aria-label="Vidéo suivante">${ico("suivant")}</button>
        <button data-l="muet" class="b-son" aria-label="Couper le son"></button>
        <input class="volume" type="range" min="0" max="1" step="0.05" aria-label="Volume">
        <span class="chrono"><span class="ici">0:00</span> / <span class="tout">${duree(v.duree)}</span></span>
        <span class="vide"></span>
        <select class="vitesse" aria-label="Vitesse de lecture">${[.25, .5, .75, 1, 1.25, 1.5, 2].map(x => `<option value="${x}"${x === 1 ? " selected" : ""}>${String(x).replace(".", ",")}×</option>`).join("")}</select>
        <button data-l="pip" aria-label="Petite fenêtre">${ico("pip")}</button>
        <button data-l="large" class="b-large" aria-label="Mode large">${ico("large")}</button>
        <button data-l="plein" aria-label="Plein écran">${ico("plein")}</button>
      </div>
    </div>
  </div>`;
  const $ = s => boite.querySelector(s), vid = $("video"), L = $(".lecteur"), temps = $(".temps"), vol = $(".volume"), fin = $(".fin");
  const arret = new AbortController(), on = (el, ev, f) => el.addEventListener(ev, f, { signal: arret.signal });
  const pinceau = $(".lueur").getContext("2d");
  let cache, compte, dernier = 0, vue = false, boucle, tape = 0, attente, debut = Memoire.reprise(v.id);
  const total = () => isFinite(vid.duration) && vid.duration || v.duree;

  const eclairer = () => { try { pinceau.drawImage(vid, 0, 0, 32, 18); } catch {} };
  const affiche = new Image(); affiche.onload = () => { if (!vid.currentTime) pinceau.drawImage(affiche, 0, 0, 32, 18); }; affiche.src = `videos/${v.id}.jpg`;
  const majSon = () => {
    const m = vid.muted || !vid.volume; $(".b-son").innerHTML = ico(m ? "muet" : "son");
    $(".b-son").setAttribute("aria-label", m ? "Remettre le son" : "Couper le son");
    vol.value = m ? 0 : vid.volume; vol.style.setProperty("--p", vol.value * 100 + "%");
  };
  const majLire = () => {
    const p = vid.paused; $(".b-lire").innerHTML = ico(p ? "play" : "pause"); $(".b-lire").setAttribute("aria-label", p ? "Lire" : "Pause");
    L.classList.toggle("en-pause", p); montrer();
  };
  const majTemps = () => {
    const t = vid.currentTime, d = total(); temps.max = d; temps.value = t; temps.style.setProperty("--p", t / d * 100 + "%");
    const b = vid.buffered; temps.style.setProperty("--b", (b.length ? b.end(b.length - 1) / d * 100 : 0) + "%");
    temps.setAttribute("aria-valuetext", `${duree(t)} sur ${duree(d)}`); $(".ici").textContent = duree(t); $(".tout").textContent = duree(d);
  };
  const montrer = () => { L.classList.remove("cache"); clearTimeout(cache); if (!vid.paused) cache = setTimeout(() => { if (!L.querySelector(".commandes :focus-visible")) L.classList.add("cache"); }, 2600); };
  const annuler = () => { clearInterval(compte); fin.hidden = true; };
  const lire = () => { annuler(); if (vid.paused) { const p = vid.play(); if (p) p.catch(() => {}); } else vid.pause(); };
  const sauter = s => { annuler(); vid.currentTime = Math.min(total() - .1, Math.max(0, vid.currentTime + s)); const b = $(".saut"); b.textContent = (s > 0 ? "+" : "−") + Math.abs(s) + " s"; b.classList.toggle("droite", s > 0); b.classList.remove("on"); void b.offsetWidth; b.classList.add("on"); montrer(); };
  const reglerVol = x => { vid.volume = Math.min(1, Math.max(0, x)); vid.muted = vid.volume === 0; };
  const plein = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (L.requestFullscreen) L.requestFullscreen().catch(() => {});
    else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  };
  const actions = {
    lire, suivant: versSuivante, plein, large: surLarge,
    muet() { if (vid.muted || !vid.volume) { if (!vid.volume) vid.volume = .5; vid.muted = false; } else vid.muted = true; },
    pip() { if (document.pictureInPictureElement) document.exitPictureInPicture(); else vid.requestPictureInPicture().catch(() => {}); },
    retenter() { $(".panne").hidden = true; vid.load(); lire(); },
    rejouer() { annuler(); vid.currentTime = 0; lire(); }, rester: annuler,
  };
  if (!document.pictureInPictureEnabled) $('[data-l="pip"]').remove();

  vid.volume = Memoire.e.volume; vid.muted = Memoire.e.muet; majSon(); majLire(); majTemps();
  on(L, "click", e => { const b = e.target.closest("[data-l]"); if (b) actions[b.dataset.l](); });
  on(vid, "pointerup", e => {
    if (e.pointerType === "mouse") { if (e.button === 0) lire(); return; }
    const m = Date.now(), r = vid.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (m - tape < 300) { clearTimeout(attente); if (x < .4) sauter(-10); else if (x > .6) sauter(10); else lire(); }
    else attente = setTimeout(() => { if (L.classList.contains("cache") || vid.paused) montrer(); else L.classList.add("cache"); }, 300);
    tape = m;
  });
  on(vid, "dblclick", e => { if (matchMedia("(hover:hover)").matches) plein(); });
  on(L, "pointermove", e => { if (e.pointerType === "mouse") montrer(); }); on(L, "focusin", montrer);
  on(temps, "input", () => { annuler(); vid.currentTime = +temps.value; majTemps(); });
  on(vol, "input", () => reglerVol(+vol.value));
  on($(".vitesse"), "change", e => { vid.playbackRate = +e.target.value; });
  on(vid, "volumechange", () => { majSon(); Memoire.regler("volume", vid.volume); Memoire.regler("muet", vid.muted); });
  on(vid, "loadedmetadata", () => { if (debut > 3 && debut < total() - 3) vid.currentTime = debut; debut = 0; majTemps(); });
  on(vid, "loadeddata", eclairer); on(vid, "seeked", eclairer); on(vid, "progress", majTemps);
  on(vid, "play", () => { L.classList.add("lancee"); annuler(); if (!vue) { vue = true; Memoire.vue(v.id); } clearInterval(boucle); boucle = setInterval(eclairer, matchMedia("(prefers-reduced-motion:reduce)").matches ? 4000 : 160); majLire(); });
  on(vid, "pause", () => { clearInterval(boucle); if (vue) Memoire.position(v.id, vid.currentTime); majLire(); });
  on(vid, "timeupdate", () => { majTemps(); if (vue && Math.abs(vid.currentTime - dernier) > 2) { dernier = vid.currentTime; Memoire.position(v.id, dernier); } });
  on(vid, "error", () => { $(".panne").hidden = false; });
  on(vid, "ended", () => {
    Memoire.position(v.id, total()); let n = 5; const auto = Memoire.e.auto && suivante;
    fin.innerHTML = `<p class="dans"></p>${suivante ? `<p class="apres">${suivante.titre}</p>` : ""}<div><button class="calme" data-l="rejouer">Revoir</button>${auto ? '<button class="calme" data-l="rester">Annuler</button>' : ""}${suivante ? '<button class="plein-btn" data-l="suivant">Lire maintenant</button>' : ""}</div>`;
    const dit = () => { fin.firstChild.textContent = auto ? `Vidéo suivante dans ${n} s` : suivante ? "Vidéo suivante" : "C'est fini !"; }; dit(); fin.hidden = false;
    if (auto) compte = setInterval(() => { if (--n <= 0) { annuler(); versSuivante(); } else dit(); }, 1000);
  });
  on(document, "keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
    const c = e.target, t = c.tagName; if (/^(TEXTAREA|SELECT)$/.test(t) || t === "INPUT" && c.type !== "range") return;
    const k = e.key.toLowerCase(); if ((k === " " || k === "enter") && /^(BUTTON|A)$/.test(t)) return; if (k.startsWith("arrow") && t === "INPUT") return;
    const f = { " ": lire, k: lire, j: () => sauter(-10), l: () => sauter(10), arrowleft: () => sauter(-5), arrowright: () => sauter(5), m: actions.muet, f: plein, t: surLarge,
      arrowup: L.contains(c) && (() => reglerVol(vid.volume + .1)), arrowdown: L.contains(c) && (() => reglerVol(vid.volume - .1)) }[k]
      || (/^\d$/.test(k) && (() => { annuler(); vid.currentTime = total() * k / 10; }));
    if (f) { e.preventDefault(); f(); }
  });
  const essai = vid.play(); if (essai) essai.catch(() => {});
  return { fermer() { if (vue && !vid.ended) Memoire.position(v.id, vid.currentTime); arret.abort(); clearInterval(boucle); clearInterval(compte); clearTimeout(cache); clearTimeout(attente); vid.pause(); vid.removeAttribute("src"); vid.load(); } };
}
