// La simulation : une copie de YouVista, sur cet appareil seulement, où des chaînes inventées vivent toutes seules.
// Elle s'ouvre avec l'adresse « ?simulation » et garde ses données à part : le vrai YouVista n'est jamais modifié.
const LIEN_SIMU = "?simulation#/", Simu = (() => {
  if (!SIMU) return null;
  const CLE = "youvista-monde", JOUR = 864e5, HEURE = 36e5, hasard = (a = 1, b = 0) => b + Math.random() * (a - b), tirer = l => l[Math.floor(Math.random() * l.length)];
  const cloche = s => Math.exp(s * Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())), empreinte = t => { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h % 9973) / 9973; };

  // Des chaînes inventées : nom, pseudo, catégorie, vidéos possibles, abonnés au départ, jours entre deux vidéos, description.
  const L = {
    vagues: ["Bord de vague", "borddevague", "Nature", ["mer", "meduse", "pluie"], 48200, 2, "La mer, tous les jours, sans parler."],
    nuitclaire: ["Nuit claire", "nuitclaire", "Nature", ["aurore", "feu", "espace"], 12700, 3, "Des ciels de nuit pour s'endormir."],
    cabane: ["La cabane de Léo", "lacabanedeleo", "Nature", ["feu", "pluie", "aurore"], 830, 2.5, "Un feu, de la pluie et rien d'autre."],
    abysse: ["Abysse", "abyssevideo", "Nature", ["meduse", "mer"], 215000, 2, "Les profondeurs en images."],
    orbite: ["Orbite basse", "orbitebasse", "Espace", ["planetes", "espace", "tunnel"], 96400, 3, "Le ciel expliqué en moins d'une minute."],
    novae: ["Nova et moi", "novaetmoi", "Espace", ["espace", "aurore", "tunnel"], 3400, 1.5, "Je découvre l'espace et je partage tout."],
    comete: ["Comète 404", "comete404", "Espace", ["tunnel", "planetes"], 190, 1.2, "Petite chaîne, grandes étoiles."],
    pixel: ["Pixel tranquille", "pixeltranquille", "Jeux", ["serpent", "pong"], 157000, 1.5, "Du rétro, rien que du rétro."],
    manette: ["Manette perdue", "manetteperdue", "Jeux", ["pong", "serpent", "labyrinthe"], 27300, 1.2, "Des parties courtes et des défis."],
    boss: ["Boss final", "bossfinal", "Jeux", ["serpent", "labyrinthe"], 1240, 1, "On recommence jusqu'à gagner."],
    robo: ["Robo duel", "roboduel", "Jeux", ["pong"], 460, 1.4, "Deux robots, une balle, un gagnant."],
    logique: ["Minute logique", "minutelogique", "Maths", ["tri", "labyrinthe", "spiro"], 74100, 2.5, "Une idée de maths par vidéo."],
    algo: ["Algo facile", "algofacile", "Maths", ["tri", "labyrinthe"], 18900, 2, "Les algorithmes sans se prendre la tête."],
    chiffres: ["Chiffres en vrac", "chiffresenvrac", "Maths", ["balles", "tri", "spiro"], 620, 1.6, "Des nombres qui bougent."],
    mandala: ["Atelier mandala", "ateliermandala", "Art", ["kaleido", "spiro"], 41600, 2.2, "Des motifs qui se dessinent tout seuls."],
    neon: ["Néon Studio", "neonstudio", "Art", ["lave", "tunnel", "artifice"], 332000, 1.3, "Lumières et couleurs, en vertical."],
    encre: ["Encre et lumière", "encreetlumiere", "Art", ["spiro", "artifice", "kaleido"], 2100, 2, "Un dessin par jour, ou presque."],
    bulles: ["Bulles de couleur", "bullesdecouleur", "Art", ["lave", "kaleido"], 310, 1, "Regardez, respirez."],
    rythme: ["Rythme et rebond", "rythmeetrebond", "Musique", ["balles", "lave"], 88700, 1.4, "Chaque balle est une note."],
    tempo: ["Tempo doux", "tempodoux", "Musique", ["pluie", "balles", "feu"], 5600, 2, "Des sons pour travailler ou dormir."],
  }, ANCIENNES = { murmure: [87000, 4], large: [126000, 3], cosmos: [64000, 3.5], arcade: [38500, 2.5], formes: [21900, 3] };
  const TITRES = {
    mer: ["10 minutes de calme au bord de l'eau", "Le soleil se couche et tout ralentit", "Vagues du soir, sans musique", "La plage quand tout le monde est parti", "Respirez avec la mer"],
    aurore: ["Le ciel a changé de couleur cette nuit", "Aurores au-dessus des sapins", "Ce que l'on voit très au nord", "Une nuit entière sous les aurores"],
    pluie: ["Pluie douce pour dormir", "La ville sous l'orage", "Fenêtre ouverte, pluie dehors", "Le bruit parfait pour réviser"],
    feu: ["Feu de bois et étoiles", "Une soirée au coin du feu", "Le feu qui ne s'éteint pas", "Camping en solitaire"],
    espace: ["Et si on partait à la vitesse de la lumière ?", "Traversée des étoiles", "Le voyage le plus rapide possible", "Seul entre deux galaxies"],
    planetes: ["Qui tourne le plus vite autour du Soleil ?", "Les 8 planètes en une image", "Pourquoi les planètes ne tombent pas", "Notre système solaire vu de haut"],
    serpent: ["J'ai laissé l'ordinateur jouer", "Le serpent va-t-il se coincer ?", "Record battu, sans les mains", "La partie la plus longue de la semaine"],
    pong: ["Le match le plus serré du mois", "Violet contre rose : la revanche", "Aucun des deux ne veut perdre", "Balle de match !"],
    labyrinthe: ["Peut-on sortir de ce labyrinthe ?", "Trouvez la sortie avant lui", "Le labyrinthe impossible", "Comment un robot trouve son chemin"],
    tri: ["Ranger 80 barres sans se tromper", "Le tri rapide expliqué en images", "Pourquoi l'ordinateur range si vite", "Du désordre à l'ordre parfait"],
    kaleido: ["Un seul dessin, douze miroirs", "Kaléidoscope hypnotique", "Ne le regardez pas trop longtemps", "Des couleurs à l'infini"],
    spiro: ["Une ligne, aucun arrêt", "Le motif apparaît à la fin", "Trois cercles et un stylo", "Le dessin le plus satisfaisant"],
    meduse: ["Elles flottent, c'est tout", "Danse sous l'eau", "3 méduses, 0 stress"], balles: ["Écoutez jusqu'au bout", "12 balles, 1 mélodie", "Le rebond parfait"],
    artifice: ["Le bouquet final", "Boum, sans danger", "Feu d'artifice vu du toit"], tunnel: ["Tunnel sans fin", "Vous clignez, vous perdez", "Vitesse maximum"], lave: ["Lampe à lave, version nuit", "Hypnose en 14 secondes", "Couleurs lentes"],
  };
  const MOTS = ["J'adore cette chaîne !", "Je regarde ça tous les soirs", "Trop bien fait", "Première fois que je tombe sur ta chaîne, je m'abonne", "Quelqu'un d'autre l'a regardée deux fois ?", "Le début est incroyable", "On veut la suite !", "Merci pour la vidéo", "C'est exactement ce qu'il me fallait", "Le passage du milieu est parfait", "Comment tu fais ça ?", "Abonné depuis le début, bravo", "Je la partage à mes amis", "Franchement, ça mérite plus de vues", "Vidéo très reposante", "Tu publies quand la prochaine ?", "Ça m'a donné envie d'essayer", "La miniature m'a attiré, je ne regrette pas", "Un peu court, mais super", "La qualité s'améliore à chaque vidéo", "Je l'ai mise en boucle", "Meilleure vidéo de la semaine", "Qui regarde ça en 2027 ?", "J'attendais cette vidéo", "Simple et efficace", "Bien joué !"];
  const SONDAGES = { Nature: ["Quel son pour s'endormir ?", ["La mer", "La pluie", "Le feu"]], Espace: ["Votre planète préférée ?", ["Mars", "Saturne", "Jupiter"]], Jeux: ["Qui va gagner le prochain match ?", ["Le violet", "Le rose"]], Maths: ["Sujet de la prochaine vidéo ?", ["Les tris", "Les labyrinthes", "Les spirales"]], Art: ["Quelle palette pour demain ?", ["Violet et rose", "Bleu et vert", "Orange"]], Musique: ["Vous écoutez quand ?", ["En travaillant", "Avant de dormir"]] };
  const MOTIF = { Nature: '<circle cx="66" cy="34" r="12"/><path d="M0 62q12-10 24 0t24 0 24 0 24 0v34H0z" opacity=".75"/>', Espace: '<circle cx="48" cy="48" r="17"/><ellipse cx="48" cy="48" rx="33" ry="9" fill="none" stroke="#fff" stroke-width="4" transform="rotate(-20 48 48)"/>', Jeux: '<path d="M40 24h16v16h16v16H56v16H40V56H24V40h16z"/>', Maths: '<path d="M48 22 76 72H20z" fill="none" stroke="#fff" stroke-width="6"/><circle cx="48" cy="56" r="7"/>', Art: [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="48" cy="31" rx="8" ry="16" opacity=".7" transform="rotate(${a} 48 48)"/>`).join(""), Musique: [[22, 30], [36, 46], [50, 26], [64, 40]].map(([x, h]) => `<rect x="${x}" y="${72 - h}" width="9" height="${h}" rx="4"/>`).join("") };
  const uri = s => "data:image/svg+xml," + encodeURIComponent(s), degrade = (h, g) => `<linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h} 65% 48%)"/><stop offset="1" stop-color="hsl(${h + g} 70% 32%)"/></linearGradient>`;
  let n = 0; for (const [id, [nom, at, cat, , , , texte]] of Object.entries(L)) {
    const h = n++ * 137 % 360, g = 40 + n * 23 % 70, m = MOTIF[cat];
    CHAINES[id] = { nom, at, texte, cat, rev: { posts: [], listes: [] }, logo: uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">${degrade(h, g)}<path fill="url(#g)" d="M0 0h96v96H0z"/><g fill="#fff">${m}</g></svg>`), banniere: uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 100" preserveAspectRatio="xMidYMid slice">${degrade(h, g)}<path fill="url(#g)" d="M0 0h620v100H0z"/><g fill="#fff" opacity=".28">${[-10, 120, 250, 380, 510].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 22 : -18}) scale(1.05)">${m}</g>`).join("")}</g></svg>`) };
  }

  let S; const DEMO = VIDEOS.map(v => ({ ...v })), base = id => DEMO.find(v => v.id === id), lettres = (t, k) => { let r = ""; for (let i = 0; i < k; i++) r += String.fromCharCode(97 + Math.floor(empreinte(t + i) * 26)); return r; };
  const T = () => Horloge.t(), evenement = (t, lien) => { S.ev = [{ t, lien, le: T() }, ...S.ev].slice(0, 25); };
  function montrer(x) { // Une vidéo du monde simulé, à partir d'une des images du site.
    const b = base(x.b), v = { id: x.i, titre: x.t, chaine: x.c, cat: L[x.c][2], duree: b.duree, mots: b.mots, texte: b.flash ? "" : `${L[x.c][6]}\n\n${hashtagsDe(L[x.c][2]).slice(0, 3).map(h => "#" + h).join(" ")}`, flash: !!b.flash, le: x.le, src: b.src, img: b.img, simule: true, filtre: x.f ? `hue-rotate(${x.f}deg)` : "" };
    const i = VIDEOS.findIndex(o => o.le <= v.le); VIDEOS.splice(i < 0 ? VIDEOS.length : i, 0, v); return v;
  }
  function publierPour(c, le, neuf) {
    const b = tirer(L[c][3]), k = S.k++, deja = S.v.filter(v => v.c === c).map(v => v.t); let t = tirer(TITRES[b]); const fois = deja.filter(x => x.replace(/ \(épisode \d+\)$/, "") === t).length; if (fois) t += ` (épisode ${fois + 1})`; while (deja.includes(t)) t = t.replace(/\d+(?=\)$)/, x => +x + 1);
    const x = { i: "sv" + k, b, t, c, le, f: Math.round(hasard(-40, 40)), n: 0, V: Math.round((40 + S.c[c].a * hasard(.7, .12)) * cloche(.5) * (base(b).flash ? 1.8 : 1)), d: base(b).flash ? 1.2 : 2.6 };
    S.v.push(x); montrer(x); if (S.v.length > 150) { const o = S.v.shift(), i = VIDEOS.findIndex(v => v.id === o.i); if (i >= 0 && !(lecteur && lecteur.v.id === o.i) && route.id !== o.i) VIDEOS.splice(i, 1); }
    if (neuf) { evenement(`${CHAINES[c].nom} publie « ${t} »`, lienDe(video(x.i))); if (M.e.abos.includes(c) && M.e.cloches[c] !== "aucune") M.notifier(`${CHAINES[c].nom} a mis en ligne : ${t}`, x.i); }
  }
  function naitre() {
    S = { k: 1, der: T(), c: {}, v: [], m: {}, moi: {}, com: {}, ev: [], or: 0 };
    for (const [c, [, , , , a, f]] of Object.entries(L)) { S.c[c] = { a: a * hasard(1.15, .85), p: T() + hasard(f) * JOUR, h: [] }; for (let i = 6; i; i--) publierPour(c, T() - (i - hasard(.9, .1)) * f * JOUR, false); }
    for (const [c, [a]] of Object.entries(ANCIENNES)) S.c[c] = { a, h: [] };
    for (const v of S.v) v.n = v.V * (1 - Math.exp(-(T() - v.le) / JOUR / v.d));
    S.v.sort((a, b) => a.le - b.le);
  }
  const sauver = () => { if (!Horloge.efface) try { localStorage.setItem(CLE, JSON.stringify(S)); } catch {} };
  try { S = JSON.parse(localStorage.getItem(CLE)); } catch {}
  if (S && S.c && S.v && S.m) S.v.forEach(montrer); else S = null;
  // Chaque chaîne inventée a son post du moment, avec un sondage.
  const poser = () => { for (const c in L) { const s = SONDAGES[L[c][2]], sem = Math.floor(T() / (5 * JOUR) + empreinte(c)); CHAINES[c].rev.posts = [{ id: lettres(c + sem, 12), t: s[0], s: s[1], v: "", le: Math.max(0, (sem - empreinte(c)) * 5 * JOUR) }]; } };

  // Visibilité de vos vidéos : une note simple, avec ce qu'il reste à améliorer.
  function visibilite(v) {
    const t = v.titre.trim().length, h = (v.texte.match(/#[\p{L}\p{N}_]+/gu) || []).length, R = [[t >= 20 && t <= 70, 25, "Un titre entre 20 et 70 caractères"], [v.texte.replace(/#\S+/g, "").trim().length >= 40, 15, "Une description de quelques phrases"], [h >= 3 && h <= 12, 25, "Entre 3 et 12 hashtags"], [!!v.img, 10, "Une miniature"], [v.flash ? v.duree <= 60 : v.duree >= 15, 10, v.flash ? "Un Flash de moins d'une minute" : "Une vidéo de plus de 15 secondes"], [!v.sansCom, 5, "Les commentaires activés"], [VIDEOS.some(x => x !== v && x.chaine === v.chaine && Math.abs(x.le - v.le) < 7 * JOUR), 10, "Au moins deux vidéos par semaine"]];
    return { note: R.reduce((n, r) => n + (r[0] ? r[1] : 0), 0), conseils: R.filter(r => !r[0]).map(r => r[2]) };
  }
  const miennes = () => VIDEOS.filter(v => CHAINES[v.chaine] && CHAINES[v.chaine].moi), compteDe = c => S.moi[c] = S.moi[c] || { a: 0, h: [] };
  const PALIERS_A = [10, 50, 100, 500, 1e3, 5e3, 1e4, 5e4, 1e5, 1e6];
  // Fait passer « dt » millisecondes dans le monde.
  function avancer(t0, dt) {
    const t1 = t0 + dt, dj = dt / JOUR, pousse = (x, le) => { const a = Math.max(0, t0 - le) / JOUR, b = (t1 - le) / JOUR; return b <= 0 ? 0 : (x.V * (Math.exp(-a / x.d) - Math.exp(-b / x.d)) + x.V * .004 * dj) * hasard(1.4, .6); };
    for (const c in L) { const s = S.c[c]; while (s.p <= t1) { publierPour(c, s.p, true); s.p += L[c][5] * JOUR * hasard(1.5, .5); } }
    for (const v of S.v) { const p = pousse(v, v.le), s = S.c[v.c]; v.n += p; s.a += p * (s.a > 5e4 ? .006 : s.a > 5e3 ? .012 : .025); }
    for (const c in ANCIENNES) S.c[c].a *= 1 + .004 * dj * hasard(1.5);
    for (const c in L) S.c[c].a = Math.max(20, S.c[c].a * (1 - .0012 * dj * hasard()));
    const j = M.jour(t1), J = M.e.jours[j] = M.e.jours[j] || {}, A = M.e.joursAbo[j] = M.e.joursAbo[j] || {}; let change = false;
    for (const v of miennes()) {
      if (!listee(v)) continue; const m = S.m[v.id] = S.m[v.id] || { le: t0, r: 0, lk: 0, ch: Math.min(4, cloche(.6)) * (Math.random() < .06 ? hasard(22, 8) : 1), d: v.flash ? 1.5 : 3 }, k = compteDe(v.chaine), q = visibilite(v).note;
      m.V = (120 + k.a * .6 + 2600 * (q / 60) ** 2 * (v.flash ? 1.6 : 1)) * m.ch; m.r += pousse(m, m.le); const e = Math.floor(m.r); m.r -= e; if (!e) continue; change = true;
      M.e.vuesN[v.id] = (M.e.vuesN[v.id] || 0) + e; const x = J[v.id] = J[v.id] || [0, 0]; x[0] += e; x[1] += Math.round(e * Math.min(v.duree || 20, 240) * hasard(.7, .35)); m.lk += e * (.03 + q / 1400);
      const avant = Math.floor(k.a); k.a += e * (.012 + q / 8000) * hasard(1.4, .6); const plus = Math.floor(k.a) - avant; if (plus) A[v.chaine] = (A[v.chaine] || 0) + plus;
      for (const p of PALIERS_A) if (avant < p && k.a >= p) { const t = `${CHAINES[v.chaine].nom} dépasse ${nombre(p)} abonnés`; evenement(t, "#/c/" + v.chaine); M.notifier("Bravo ! " + t); }
      if (m.ch > 6 && !m.dit) { m.dit = 1; evenement(`« ${v.titre} » est en train d'exploser`, lienDe(v)); M.notifier(`« ${v.titre} » est en tendance`, v.id); }
      if (plus && Math.random() < .15) evenement(`@${CHAINES[tirer(Object.keys(L))].at} s'abonne à ${CHAINES[v.chaine].nom}`, "#/c/" + v.chaine);
      const R = M.sac(v.chaine).revenus || {}; S.or += (R.pubs ? e * .0018 : 0) + (R.dons && Math.random() < e * .0004 ? tirer([2, 5, 10]) : 0) + (R.supercom && Math.random() < e * .0006 ? Math.max(1, +R.supercom.min || 1) : 0) + (R.club ? Math.floor(k.a * .01) * (+R.club.prix || 0) / 30 * dj : 0);
    }
    S.der = t1; return change;
  }
  function battre() {
    let dt = T() - S.der, c = false; if (dt <= 0) return; const pas = Math.max(HEURE, dt / 400);
    while (dt > 0) { const p = Math.min(pas, dt); c = avancer(S.der, p) || c; dt -= p; }
    const j = M.jour(); if (S.j !== j) { S.j = j; for (const s of [...Object.values(S.c), ...Object.values(S.moi)]) s.h = [...(s.h || []), Math.floor(s.a)].slice(-8); poser(); }
    verifierPaliers(); sauver(); Horloge.garder(); M.garder(); vivre();
  }
  // Met à jour les chiffres déjà affichés, sans toucher au reste de la page.
  let dernierCom = 0, dernierePage = 0; const ecrireN = (e, t) => { if (e && e.textContent !== t) { e.textContent = t; e.classList.remove("bouge"); void e.offsetWidth; e.classList.add("bouge"); } };
  function vivre() {
    if (document.hidden) return; $$("[data-nbabo]").forEach(e => { if (CHAINES[e.dataset.nbabo]) ecrireN(e, abonnes(e.dataset.nbabo)); }); $$("[data-vues]").forEach(e => { const v = video(e.dataset.vues); if (v) ecrireN(e, vues_(v)); }); $$("[data-aimes]").forEach(e => { const k = M.nbAimes(e.dataset.aimes); if (k) ecrireN(e, court(k)); });
    const v = video(route.id), r = performance.now(); if (route.nom === "v" && v) ecrireN($(".nb-vues"), vues_(v)); const z = $("[data-coms]");
    if (z && r - dernierCom > 6000 && !$(".ecrire.actif") && !editeur && !pop && !boite.open && (S.vuCom !== z.dataset.coms + M.nbComs(z.dataset.coms))) { dernierCom = r; M.coms(z.dataset.coms); S.vuCom = z.dataset.coms + M.nbComs(z.dataset.coms); rendreComs(); }
    const b = $(".simu-h"); if (b) b.textContent = heure(); const n = M.e.notifs.filter(n => !n.lu).length, cb = $(".cloche-b b"); if (n && !cb) menus(); else if (cb) cb.textContent = n > 9 ? "9+" : n;
    if (route.nom === "simulation") { const d = $(".simu-vif"); if (d && !d.contains(document.activeElement)) d.innerHTML = vif(); } else if (route.nom === "studio" && ["stats", "paliers"].includes(route.id) && r - dernierePage > 7000 && !boite.open && !pop && !$(".trace:hover,main details[open]") && !page.contains(document.activeElement)) { dernierePage = r; refaire(); }
  }
  const heure = () => new Intl.DateTimeFormat("fr", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(T());

  // Le reste du site lit ces chiffres comme si c'étaient les vrais.
  const O = { vues: M.vues, nbAbos: M.nbAbos, nbAimes: M.nbAimes, coms: M.coms, nbComs: M.nbComs }, sv = id => S.v.find(v => v.i === id), ancienne = v => S.c[v.chaine].a * (.3 + empreinte(v.id) * 1.6) * (1 - Math.exp(-(T() - v.le) / JOUR / 3 - .5));
  const abosDe = c => S.c[c] ? S.c[c].a : S.moi[c] ? S.moi[c].a : 0, postDe = id => { const x = trouverPost(id); return x && !CHAINES[x.c].moi && x; };
  const vuesSim = id => { const x = sv(id); if (x) return Math.floor(x.n); const v = video(id); return v && ANCIENNES[v.chaine] ? Math.floor(ancienne(v)) : 0; };
  const combien = id => { const v = video(id); if (v && v.sansCom) return 0; if (v) return Math.min(40, Math.floor((v.simule || ANCIENNES[v.chaine] ? vuesSim(id) : M.vues(id)) * .006 * (.5 + empreinte(id)))); const p = postDe(id); if (p) return Math.min(12, Math.floor(abosDe(p.c) * .0004)); const m = trouverPost(id); return m ? Math.min(12, Math.floor(abosDe(m.c) * .01 * Math.min(1, (T() - m.p.le) / JOUR))) : 0; };
  const reaction = id => { const [i, k] = String(id).split("-"), x = trouverPost(i); if (!x) return 0; const mur = Math.min(1, Math.max(0, T() - x.p.le) / (2 * JOUR)); return Math.floor(abosDe(x.c) * mur * (k === undefined ? .03 : .05 * empreinte(id))); };
  Object.assign(M, {
    vues: id => vuesSim(id) + O.vues(id), nbAbos: c => Math.floor(abosDe(c)) + O.nbAbos(c),
    nbAimes: id => { const v = video(id); return O.nbAimes(id) + (v ? S.m[id] ? Math.floor(S.m[id].lk) : Math.floor(vuesSim(id) * (.03 + empreinte(id) * .05)) : reaction(id)); },
    nbAimesCom: x => (x.sim ? Math.floor(empreinte(x.id) ** 3 * 60) : 0) + (M.e.avisCom[x.id] === 1 ? 1 : 0),
    coms(id) { const l = O.coms(id), n = combien(id); let k = S.com[id] || 0; const v = video(id), d0 = v ? v.le : T() - JOUR; for (const deja = l.map(c => c.t); k < n; k++) { const libre = MOTS.filter(m => !deja.includes(m)), t = tirer(libre.length ? libre : MOTS); deja.push(t); l.unshift({ id: M.nouvelId(), t, sim: true, par: tirer(Object.keys(L).filter(c => !v || c !== v.chaine)), le: S.com[id] ? T() - hasard(6e4) : Math.min(T(), d0 + (T() - d0) * (k + .5) / n) }); } S.com[id] = k; return l; },
    nbComs: id => O.nbComs(id) + Math.max(0, combien(id) - (S.com[id] || 0)),
  });

  // La page « Simulation » : l'horloge, vos chiffres, le classement et ce qui se passe.
  const VITESSES = [[0, "Pause"], [60, "1 s = 1 min"], [600, "1 s = 10 min"], [3600, "1 s = 1 h"]];
  const vif = () => {
    const c = M.e.actif, l = VIDEOS.filter(v => v.chaine === c), k = chaineCreee(), gains = PALIERS.some(p => M.e.revenus[p.id]) || S.or >= 1, tous = [...Object.keys(S.c), ...(k ? [c] : [])].sort((a, b) => M.nbAbos(b) - M.nbAbos(a)), rang = tous.indexOf(c), vus = tous.length > 12 && rang > 11 ? [...tous.slice(0, 11), c] : tous.slice(0, 12);
    return `<section class="simu-moi">${k ? `<dl><div><dt>Abonnés</dt><dd>${nombre(M.nbAbos(c))}</dd></div><div><dt>Vues</dt><dd>${nombre(l.reduce((n, v) => n + M.vues(v.id), 0))}</dd></div><div><dt>J'aime</dt><dd>${nombre(l.reduce((n, v) => n + M.nbAimes(v.id), 0))}</dd></div>${gains ? `<div><dt>Revenus fictifs</dt><dd>${euros(Math.floor(S.or * 100) / 100)}</dd></div>` : ""}</dl>` : ""}
      ${l.length ? `<h2>Visibilité de vos vidéos</h2><ul class="simu-v">${l.slice(0, 6).map(v => { const q = visibilite(v); return `<li><a href="${lienDe(v)}"><span class="t-img">${image(v)}</span><span><strong>${esc(v.titre)}</strong><em>${listee(v) ? vues_(v) : "Non publique, donc aucune vue"}</em></span><b>${q.note} %</b></a><i class="simu-j"><u style="width:${q.note}%"></u></i>${q.conseils.length ? `<p class="meta">À améliorer : ${q.conseils.slice(0, 2).map(t => t[0].toLowerCase() + t.slice(1)).join(", ")}</p>` : '<p class="meta">Tout est bon.</p>'}</li>`; }).join("")}</ul>` : ""}</section>
      <section><h2>Classement des chaînes</h2><ol class="simu-r">${vus.map(x => { const s = S.c[x] || S.moi[x] || {}, h = (s.h || [])[Math.max(0, (s.h || []).length - 7)], d = h === undefined ? 0 : Math.floor(s.a - h); return `<li${x === c ? ' class="ici"' : ""}><b>${tous.indexOf(x) + 1}</b><a href="#/c/${x}">${avatar(x, "p")}<span>${esc(CHAINES[x].nom)}</span></a><span>${abonnes(x)}<em class="${d < 0 ? "moins" : ""}">${d ? `${d > 0 ? "+" : "-"}${court(Math.abs(d))}` : "="}</em></span></li>`; }).join("")}</ol></section>
      <section><h2>En ce moment</h2>${S.ev.length ? `<ul class="simu-e">${S.ev.slice(0, 10).map(e => `<li><a href="${e.lien}">${esc(e.t)}</a><span class="meta">${ilYa(e.le)}</span></li>`).join("")}</ul>` : '<p class="meta">Les chaînes vont bientôt publier. Accélérez le temps pour voir la suite.</p>'}</section>`;
  };
  const pageSim = () => ["Simulation", `<div class="simu-p"><h1>Simulation</h1><p class="simu-att">${ico("info")}<span><strong>Attention, tout ici est simulé.</strong> Les chaînes, les vues, les abonnés, les commentaires et l'argent sont inventés. Rien ne sort de cet appareil et votre vrai YouVista ne change pas.</span></p>
    ${chaineCreee() ? `<div class="boutons"><button class="bleu" data-a="publier">${ico("envoi")}Publier une vidéo</button><a class="gris" href="#/c/${M.e.actif}">Ma chaîne simulée</a></div>` : `<section class="simu-debut"><h2>Commencez par créer votre chaîne</h2><p>Choisissez un nom, un pseudo, un logo et une bannière. Ensuite, publiez : les gens inventés viendront regarder.</p><button class="bleu" data-a="chaine-creer">Créer ma chaîne</button></section>`}
    <section class="simu-t"><h2>Vitesse du temps</h2><div class="puces" role="group" aria-label="Vitesse du temps">${VITESSES.map(([n, t]) => `<button data-a="simu-v" data-id="${n}" aria-pressed="${Horloge.v === n}">${t}</button>`).join("")}</div><div class="boutons"><button class="contour" data-a="simu-saut" data-id="1">Avancer d'un jour</button><button class="contour" data-a="simu-saut" data-id="7">Avancer d'une semaine</button></div></section>
    <div class="simu-vif">${vif()}</div><div class="boutons simu-fin"><button class="texte-b" data-a="simu-zero">${ico("recharger")}Recommencer la simulation</button><a class="gris" href="./#/">Revenir au vrai YouVista</a></div></div>`];
  const actionsS = {
    "simu-v": b => { Horloge.regler(+b.dataset.id); $$('[data-a="simu-v"]').forEach(x => x.setAttribute("aria-pressed", x === b)); bandeau(); },
    "simu-saut": b => { battre(); Horloge.sauter(+b.dataset.id * JOUR); battre(); const d = $(".simu-vif"); if (d) d.innerHTML = vif(); dire(b.dataset.id === "1" ? "Un jour est passé" : "Une semaine est passée"); },
    "simu-zero": () => confirmer("Recommencer la simulation ?", "Votre chaîne simulée, ses vidéos et tous les chiffres inventés seront effacés. Votre vrai YouVista ne change pas.", "Recommencer", async () => { clearInterval(battement); fermerLecteur(); for (const v of miennes()) try { await Coffre.supprimer(v.id); } catch {} Horloge.oublier(); for (const k of [CLE, "youvista-simulation"]) localStorage.removeItem(k); location.hash = "#/simulation"; location.reload(); }),
    "simu-essai": b => { const v = base(b.dataset.id); formulaire({ src: v.src, lien: v.src, img: v.img, duree: v.duree, flash: !!v.flash, titre: "", texte: "", cat: v.cat, essai: true }); },
  };
  function bandeau() { const z = $(".simu-b"); z.innerHTML = `<a href="#/simulation" title="Régler la simulation">${ico("simulation")}<b>Simulation</b><span class="simu-l">Tout est inventé</span><span class="simu-h">${heure()}</span></a><a class="simu-x" href="./#/">Quitter</a>`; z.hidden = false; }
  let battement;
  return {
    essais: () => `<section class="essais"><h3>Pas de vidéo sous la main ? Prenez une vidéo d'essai</h3><div class="rangee">${DEMO.map(v => `<button type="button" data-a="simu-essai" data-id="${v.id}"><img src="${v.img}" alt="" class="${v.flash ? "haute" : ""}"><span>${v.flash ? "Flash" : "Vidéo"}</span></button>`).join("")}</div></section>`,
    page: pageSim, actions: actionsS, battre,
    demarrer() {
      if (!S) naitre(); poser(); document.documentElement.dataset.simulation = ""; bandeau(); battre(); battement = setInterval(battre, 1500);
      document.addEventListener("visibilitychange", () => { if (document.hidden) { battre(); Horloge.dormir(true); } else { Horloge.dormir(false); battre(); } }); addEventListener("pagehide", () => { sauver(); Horloge.garder(); });
    },
    accueil() { let vu; try { vu = sessionStorage.getItem("simu-vu"); sessionStorage.setItem("simu-vu", "1"); } catch {} if (vu || boite.open) return; ouvrir("Attention, ceci est une simulation", `<div class="rappel">${ico("simulation")}<p class="b-texte">Les chaînes, les vues, les abonnés, les commentaires et l'argent sont inventés. C'est fait pour s'entraîner : rien n'est visible par les autres et votre vrai YouVista ne change pas.</p></div><div class="boutons fin-b"><a class="texte-b" href="./#/">Quitter</a><button class="bleu" data-a="${chaineCreee() ? "fermer" : "simu-suite"}">J'ai compris</button></div>`, "petite"); },
  };
})();
// Dans le vrai YouVista, l'onglet explique ce que c'est et y mène.
vues.simulation = () => Simu ? Simu.page() : ["Simulation", `<div class="simu-p"><h1>Simulation</h1><p class="simu-att">${ico("info")}<span><strong>Attention, tout y est simulé.</strong> Ce n'est pas le vrai YouVista : c'est un endroit à part, pour s'entraîner.</span></p>
  <ul class="simu-quoi"><li>${ico("abos")}<span>Une vingtaine de chaînes inventées qui publient, commentent et gagnent des abonnés toutes seules</span></li><li>${ico("creer")}<span>Votre chaîne à créer de zéro : pseudo, logo, bannière, puis vos vidéos et vos Flashs</span></li><li>${ico("stats")}<span>Des vues et des abonnés qui montent selon vos titres, vos hashtags et votre rythme</span></li><li>${ico("cadenas")}<span>Seulement sur cet appareil : votre vraie chaîne et vos vrais chiffres ne changent jamais</span></li></ul>
  <a class="bleu simu-go" href="${LIEN_SIMU}">Entrer dans la simulation</a></div>`];
const actionsSimu = Simu ? { ...Simu.actions, "simu-suite": () => { boite.close(); if (route.nom !== "simulation") aller("#/simulation"); } } : {};
