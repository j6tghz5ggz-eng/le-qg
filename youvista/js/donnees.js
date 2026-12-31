// Dans la simulation, tout le site suit une horloge à part, que l'on peut accélérer. Le vrai site garde l'heure normale.
const SIMU = new URLSearchParams(location.search).has("simulation");
const Horloge = SIMU ? (() => {
  const D = Date, CLE = "youvista-horloge"; let h = { t: D.now(), v: 600 }, reel = D.now(), dort = false, efface = false;
  try { const x = JSON.parse(localStorage.getItem(CLE)); if (x && x.t > 0) { h = { t: x.t, v: [0, 60, 600, 3600].includes(x.v) ? x.v : 600 }; if (h.v) h.t += Math.min(6048e5, Math.max(0, reel - x.reel || 0)); } } catch {}
  const t = () => h.t + (D.now() - reel) * (dort ? Math.min(1, h.v) : h.v), caler = () => { h.t = t(); reel = D.now(); }, garder = () => { caler(); if (!efface) try { localStorage.setItem(CLE, JSON.stringify({ ...h, reel })); } catch {} };
  globalThis.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(t()); } static now() { return t(); } };
  return { t, garder, get v() { return h.v; }, get efface() { return efface; }, regler(v) { caler(); h.v = v; garder(); }, sauter(n) { h.t += n; }, dormir(o) { caler(); dort = o; }, oublier() { efface = true; localStorage.removeItem(CLE); } };
})() : null;
// Vidéos de démonstration, en attendant celles des membres.
const CHAINES = {
  murmure: { nom: "Murmure", at: "murmure", image: "oreilles", texte: "Des ASMR chuchotés, à écouter au casque avant de dormir. Personnages en 3D et voix fabriquée par ordinateur." },
  large:  { nom: "Grand Large", at: "grandlarge", image: "mer", texte: "Des paysages calmes à regarder, ou à laisser tourner en fond." },
  cosmos: { nom: "Petit Cosmos", at: "petitcosmos", image: "planetes", texte: "L'espace expliqué simplement, en images." },
  arcade: { nom: "Salle d'arcade", at: "salledarcade", image: "serpent", texte: "Des jeux rétro qui se jouent tout seuls." },
  formes: { nom: "Formes et logique", at: "formesetlogique", image: "spiro", texte: "Des maths qu'on peut regarder." },
};
const CATEGORIES = ["Nature", "Espace", "Jeux", "Maths", "Art", "Musique", "ASMR", "Vlog", "Sport", "Humour", "Tutoriel"];
const VIDEOS = [
  { id: "oreilles", titre: "ASMR médecin : la docteure Lila s'occupe de tes oreilles", chaine: "murmure", cat: "ASMR", duree: 145, le: Date.UTC(2026, 11, 31, 1, 30), mots: "asmr chuchotement roleplay docteur medecin oreilles gants brosse dormir detente", texte: "Mets ton casque : les sons passent vraiment d'une oreille à l'autre.\n\n0:00 Installe-toi\n0:19 Les gants\n0:29 Massage des oreilles\n0:58 La petite lumière\n1:19 La brosse douce\n1:52 De gauche à droite\n2:12 Bonne nuit\n\nLes personnages sont dessinés en 3D et la voix est fabriquée par ordinateur, puis chuchotée. C'est un jeu pour se détendre, pas un vrai examen médical.\n\n#asmr #roleplay #chuchotement", dits: [[1.2, 4.3, "Bonsoir. Entre, installe-toi bien."], [4.6, 9.2, "Je suis la docteure Lila. Et ce soir, je m'occupe de toi."], [9.6, 14.1, "On va faire un petit examen des oreilles, tout en douceur."], [14.4, 19.2, "Tu n'as rien à faire. Juste écouter ma voix, et te détendre."], [19.6, 22.4, "Je vais mettre mes gants, tout doucement."], [29.0, 31.9, "Je commence par ton oreille gauche."], [42.5, 45.6, "Voilà. C'est parfait. Respire doucement."], [45.9, 48.1, "Et maintenant, la droite."], [58.7, 62.3, "Je vais regarder avec ma petite lumière."], [69.9, 72.2, "C'est très joli, là-dedans."], [79.8, 83.9, "Il y a juste un peu de poussière. Je vais la brosser."], [112.8, 115.2, "Et est-ce que tu m'entends ici ?"], [116.1, 118.5, "Et maintenant, de ce côté ?"], [118.8, 120.3, "Très bien."], [132.9, 135.5, "Tes oreilles sont en pleine forme."], [135.9, 139.2, "Je te prescris une bonne nuit de sommeil."], [139.6, 142.2, "Ferme les yeux. Et dors bien."]] },
  { id: "docteur", titre: "ASMR médecin : le docteur Noé t'ausculte avant la nuit", chaine: "murmure", cat: "ASMR", duree: 142, le: Date.UTC(2026, 11, 31, 1, 25), mots: "asmr chuchotement roleplay medecin coeur stethoscope lumiere tapotement homme dormir", texte: "Un médecin tranquille, ton cœur qui bat, une petite lumière à suivre. Avec un casque, c'est encore mieux.\n\n0:00 Bonsoir\n0:12 Ton cœur\n0:36 Suis la lumière\n0:59 Les tapotements\n1:18 Massage des oreilles\n1:44 La brosse douce\n2:12 Bonne nuit\n\nLes personnages sont dessinés en 3D et la voix est fabriquée par ordinateur, puis chuchotée. C'est un jeu pour se détendre, pas un vrai examen médical.\n\n#asmr #roleplay #dormir", dits: [[1.2, 3.8, "Salut. C'est le docteur Noé."], [4.2, 7.5, "Je passe te voir, juste avant la nuit."], [7.9, 11.9, "Je vais t'ausculter, tout doucement. Laisse-toi faire."], [12.2, 14.2, "J'écoute ton cœur."], [26.8, 28.9, "Inspire doucement."], [33.5, 36.2, "Il est calme. C'est très bien."], [36.5, 39.7, "Maintenant, suis ma lumière avec tes yeux."], [56.3, 59.3, "À gauche. Puis à droite. Encore."], [59.6, 64.0, "Je tapote un petit peu, pour détendre tes oreilles."], [78.6, 81.3, "Tu sens comme c'est agréable ?"], [91.9, 94.2, "L'autre côté, aussi."], [104.8, 107.9, "Un petit coup de brosse, pour finir."], [132.8, 136.1, "Tout va bien. Tu peux dormir tranquille."], [136.5, 139.4, "Je reste près de toi. Bonne nuit."]] },
  { id: "mer", titre: "Coucher de soleil sur la mer", chaine: "large", cat: "Nature", duree: 20, mots: "vagues ocean plage detente", texte: "Le soleil descend, les vagues montent. Mettez le son pour entendre la mer.\n\n0:00 Le soleil touche l'horizon\n0:10 Les reflets sur l'eau" },
  { id: "serpent", titre: "Le serpent joue tout seul : jusqu'où ira-t-il ?", chaine: "arcade", cat: "Jeux", duree: 24, mots: "snake retro robot score", texte: "Ici, personne ne tient la manette. À chaque pas, le serpent cherche le chemin le plus court vers la pomme.\n\nPlus il mange, plus il s'allonge, et plus il risque de se coincer." },
  { id: "aurore", titre: "Aurores boréales au-dessus de la forêt", chaine: "large", cat: "Nature", duree: 18, mots: "nuit ciel etoiles detente", texte: "Une nuit claire, une forêt et le ciel qui danse." },
  { id: "tri", titre: "80 barres rangées en 16 secondes", chaine: "formes", cat: "Maths", duree: 18, mots: "tri rapide algorithme code informatique", texte: "C'est le tri rapide. On choisit une barre, on met les plus petites à gauche et les plus grandes à droite, puis on recommence de chaque côté.\n\n0:00 Tout est mélangé\n0:16 Tout est rangé" },
  { id: "espace", titre: "Voyage à la vitesse de la lumière", chaine: "cosmos", cat: "Espace", duree: 15, mots: "etoiles fusee hyperespace galaxie", texte: "Attachez votre ceinture et regardez le centre de l'écran." },
  { id: "kaleido", titre: "Kaléidoscope géant", chaine: "formes", cat: "Art", duree: 18, mots: "couleurs symetrie hypnotique", texte: "Un seul dessin, répété douze fois en miroir." },
  { id: "pluie", titre: "Pluie sur la ville, la nuit", chaine: "large", cat: "Nature", duree: 20, mots: "dormir detente orage immeubles", texte: "Le bruit de la pluie et les fenêtres allumées. Parfait pour se détendre." },
  { id: "planetes", titre: "Le Système solaire en mouvement", chaine: "cosmos", cat: "Espace", duree: 20, mots: "planete soleil terre mars saturne jupiter", texte: "Plus une planète est proche du Soleil, plus elle tourne vite autour de lui.\n\nLes tailles et les distances ne sont pas à l'échelle." },
  { id: "labyrinthe", titre: "Un labyrinthe se construit, puis se résout", chaine: "formes", cat: "Maths", duree: 20, mots: "chemin algorithme code", texte: "D'abord l'ordinateur creuse le labyrinthe au hasard. Ensuite, il trace en rose le chemin jusqu'à la sortie.\n\n0:00 Construction\n0:10 Recherche de la sortie" },
  { id: "pong", titre: "Pong : robot violet contre robot rose", chaine: "arcade", cat: "Jeux", duree: 20, mots: "retro match duel balle", texte: "Un duel entre deux robots, et la balle accélère à chaque échange. Vous pariez sur qui ?" },
  { id: "feu", titre: "Feu de camp sous les étoiles", chaine: "large", cat: "Nature", duree: 20, mots: "dormir detente nuit cheminee", texte: "Le feu crépite, la nuit tombe. Il ne manque que les guimauves." },
  { id: "spiro", titre: "Le dessin parfait en une seule ligne", chaine: "formes", cat: "Art", duree: 18, mots: "spirographe cercles hypnotique", texte: "Trois crayons tournent en rond, et le motif apparaît petit à petit." },
  { id: "brosse", flash: true, titre: "ASMR : la brosse qui chatouille les oreilles", chaine: "murmure", cat: "ASMR", duree: 24, le: Date.UTC(2026, 11, 31, 1, 20), mots: "asmr brosse micro chuchotement detente", texte: "À écouter au casque. #asmr #brosse", dits: [[0.4, 3.7, "Bonsoir. Écoute bien ce petit bruit."], [20.5, 22.7, "Ça fait du bien, non ?"]] },
  { id: "tapote", flash: true, titre: "ASMR : ferme les yeux, je m'occupe de toi", chaine: "murmure", cat: "ASMR", duree: 24, le: Date.UTC(2026, 11, 31, 1, 15), mots: "asmr tapotement micro chuchotement homme detente", texte: "À écouter au casque. #asmr #tapotement", dits: [[0.4, 3.5, "Ferme les yeux. Je m'occupe de toi."], [20.4, 22.7, "Voilà. Tu peux dormir."]] },
  { id: "meduse", flash: true, titre: "Trois méduses dans le grand bleu", chaine: "large", cat: "Nature", duree: 14, mots: "mer ocean detente animal", texte: "" },
  { id: "balles", flash: true, titre: "12 balles, 12 rythmes : écoutez bien", chaine: "formes", cat: "Musique", duree: 12, mots: "rebond son maths hypnotique", texte: "" },
  { id: "artifice", flash: true, titre: "Feu d'artifice sur la ville", chaine: "large", cat: "Art", duree: 10, mots: "nuit fete couleurs", texte: "" },
  { id: "tunnel", flash: true, titre: "Ne clignez pas des yeux", chaine: "cosmos", cat: "Espace", duree: 12, mots: "neon vitesse tunnel hypnotique", texte: "" },
  { id: "lave", flash: true, titre: "La lampe à lave la plus calme du monde", chaine: "formes", cat: "Art", duree: 14, mots: "detente couleurs retro", texte: "" },
];
const JOUR0 = Date.UTC(2026, 11, 29, 0, 15);
// Sous-titres écrits en clair : [début, fin, phrase], en secondes.
const enVtt = l => "WEBVTT\n\n" + l.map(([a, b, x]) => { const h = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23); return `${h(a)} --> ${h(b)}\n${x}`; }).join("\n\n");
VIDEOS.forEach((v, i) => { v.le = v.le || JOUR0 - i * 6e4; if (v.dits) { v.st = enVtt(v.dits); v.langue = "Français"; } v.src = `videos/${v.id}.mp4`; v.img = `videos/${v.id}.jpg`; });
const video = id => VIDEOS.find(v => v.id === id);

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plat = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
const duree = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); };
const secondes = t => t.split(":").reduce((a, b) => a * 60 + +b, 0);
const court = n => new Intl.NumberFormat("fr", { notation: "compact", maximumFractionDigits: 1 }).format(n);
const pl = (n, mot, aucun = "Aucun") => n ? `${court(n)} ${mot}${n > 1 ? "s" : ""}` : `${aucun} ${mot}`;
function ilYa(t) {
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return "à l'instant";
  for (const [d, u, inv] of [[31536e3, "an"], [2592e3, "mois", 1], [604800, "semaine"], [86400, "jour"], [3600, "heure"], [60, "minute"]])
    if (s >= d) { const n = Math.floor(s / d); return `il y a ${n} ${u}${n > 1 && !inv ? "s" : ""}`; }
}

const T = {
  patron: '<path d="M4 18.5h16M4.5 15.5 3 7l5 3.5L12 5l4 5.5L21 7l-1.5 8.5z"/>', drapeau: '<path d="M6 21V4h12l-2.5 4L18 12H6"/>',
  retour: '<path d="M20 12H4.5M11 5l-7 7 7 7"/>',
  don: '<path d="M12 20C5 15.5 3.5 12 3.5 9a4.3 4.3 0 0 1 8.5-1.2A4.3 4.3 0 0 1 20.5 9c0 3-1.5 6.5-8.5 11z"/>', supercom: '<path d="M4 4.5h16V17h-8.5L7 21v-4H4z"/><path d="m12 7 1.2 2.5 2.7.3-2 1.900.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.900 2.7-.3z" fill="currentColor" stroke="none"/>',
  pub: '<path d="M4 10v4h3l9 4.5v-13L7 10zM19 9.5a4 4 0 0 1 0 5M8 14.5l1 5h2.5l-1-4"/>', club: '<path d="m12 3.5 2.6 5.4 5.900.8-4.3 4.100 1 5.900-5.2-2.800-5.2 2.800 1-5.900-4.3-4.100 5.900-.8z"/>', boutique: '<path d="M5 8h14l1 12H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>',
  contrat: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M8.5 7.5V5h7v2.5M3 12.5h18M12 11.5v2.5"/>', stats: '<path d="M4 20h16M7 16.5v-5M12 16.5V5M17 16.5V9" stroke-width="2.2"/>', cadeau: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4.3 4.3 0 1 0 0 7M7 11h6M7 13.5h5"/>', cadenas: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>', pause: '<path d="M7.5 5.5v13M16.5 5.5v13" stroke-width="4"/>',
  suivant: '<path d="M5 5v14l10-7z" fill="currentColor"/><path d="M19 5v14" stroke-width="2.4"/>',
  son: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
  muet: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5"/>',
  plein: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', large: '<rect x="3" y="6" width="18" height="12" rx="2"/>',
  mini: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11.5" width="6.5" height="5" rx="1" fill="currentColor"/>',
  accueil: '<path d="m4 11 8-7 8 7v9h-5.5v-6h-5v6H4z"/>', abos: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M5.5 5.5h13M8 2.5h8"/><path d="M10.5 12v5l4-2.5z" fill="currentColor"/>',
  flash: '<path d="M13.5 2.5 5 13.5h6l-1 8 9-11.5h-6.5z"/>', histo: '<path d="M4 5v5h5"/><path d="M4.5 10a8 8 0 1 1-.5 4M12 8v4.5l3 2"/>', tard: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',
  vous: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1-3 3-4 5.5-4s4.5 1 5.5 4"/>', liste: '<path d="M4 6h16M4 12h9M4 18h9"/><path d="M16 12v7l5-3.5z" fill="currentColor"/>',
  aime: '<path d="M7 10v10H4V10zM7 10l4-7c1.7 0 2.5 1.2 2.2 2.800L12.5 9H18a2 2 0 0 1 2 2.4l-1.3 7A2 2 0 0 1 16.7 20H7"/>',
  partage: '<path d="M13 5l7 6.5-7 6.5v-4C8 14 5.5 15.5 4 19c0-6 3-9.5 9-10z"/>', garder: '<path d="M6.5 4h11v16L12 15.5 6.5 20z"/>',
  menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>', loupe: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  theme: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>', poubelle: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>', croix: '<path d="m6 6 12 12M18 6 6 18"/>',
  points: '<g fill="currentColor" stroke="none"><circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/></g>',
  cloche: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4"/>', clocheoui: '<path d="M7 16.5V11a5 5 0 0 1 10 0v5.5l1.5 1.5h-13zM10 20.5h4" fill="currentColor"/><path d="M3 9.5a8 8 0 0 1 2.5-5M21 9.5a8 8 0 0 0-2.5-5"/>', clochenon: '<path d="M6 16.5V11c0-1 .3-2 .7-2.800M9 5.7A6 6 0 0 1 18 11v4M16 18H4.5L6 16.5M10 20.5h4M4 3.5l16 17"/>',
  bas: '<path d="m6 9.5 6 6 6-6"/>', droite: '<path d="m9.5 6 6 6-6 6"/>', gauche: '<path d="m14.5 6-6 6 6 6"/>', plus: '<path d="M12 4.5v15M4.5 12h15"/>', creer: '<rect x="3" y="6" width="12.5" height="12" rx="2.5"/><path d="m15.5 11 5.5-3v8l-5.5-3M9.2 9.5v5M6.7 12h5"/>',
  reglages: '<circle cx="12" cy="12" r="3"/><path d="M10.3 3h3.4l.5 2.6 2 1.2 2.5-.9 1.7 3-2 1.7v2.800l2 1.7-1.7 3-2.5-.9-2 1.2-.5 2.6h-3.4l-.5-2.6-2-1.2-2.5.9-1.7-3 2-1.7v-2.800l-2-1.7 1.7-3 2.5.9 2-1.2z"/>',
  non: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>', coche: '<path d="m5 12.5 5 5L19.5 7"/>', crayon: '<path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z"/>', tri: '<path d="M4 7h16M4 12h11M4 17h6"/>',
  com: '<path d="M4 5h16v11.5h-8.5L7 20.5v-4H4z"/>', boucle: '<path d="M17 3.5 20 6.5l-3 3M20 6.5H7a3 3 0 0 0-3 3V12M7 20.5l-3-3 3-3M4 17.5h13a3 3 0 0 0 3-3V12"/>', hasard: '<path d="M4 7h3.5l9 10H20M4 17h3.5l2.5-2.800M13.5 9.800 16.5 7H20M17.5 4 20.5 7l-3 3M17.5 14l3 3-3 3"/>',
  post: '<path d="M4 5h16v14H4zM8 9.500h8M8 14h5"/>', micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', explorer: '<circle cx="12" cy="12" r="9"/><path d="m15.800 8.200-2.300 5.300-5.300 2.300 2.300-5.300z"/>', clip: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="m8.200 8 11.300 9M8.200 16 19.500 7"/>', tendance: '<path d="M3.500 17 9.500 11l4 4 7-8M15 7h5.500v5.500"/>', bas2: '<path d="M12 4v11M7 10.500l5 5 5-5M5 20h14"/>',
  simulation: '<path d="M9 3h6M10.200 3v6.200L4.900 18.300A1.800 1.800 0 0 0 6.500 21h11a1.800 1.800 0 0 0 1.600-2.700L13.800 9.200V3M7.300 15h9.400"/>',
  coeurv: '<path d="M12 20.5S3.5 15.6 3.5 9.2A4.7 4.7 0 0 1 12 6.4 4.7 4.7 0 0 1 20.5 9.2c0 6.4-8.5 11.3-8.5 11.3z"/>',
  coeur: '<path d="M12 20.5S3.5 15.6 3.5 9.2A4.7 4.7 0 0 1 12 6.4A4.7 4.7 0 0 1 20.5 9.2c0 6.4-8.5 11.3-8.5 11.3z" fill="currentColor"/>',
  st: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M10.5 10.3a2 2 0 1 0 0 3.4M17.5 10.3a2 2 0 1 0 0 3.4"/>',
  lien: '<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7L12 7M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7L12 17"/>', envoi: '<path d="M12 16V4.5M7 9l5-5 5 5M4.5 19.5h15" stroke-width="2.2"/>', clavier: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14.5h8"/>',
  vitesse: '<path d="M5 18a9 9 0 1 1 14 0M12 14l4-5"/>', lueur: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>', epingle: '<path d="M9 4h6l-.7 6 2.7 3H7l2.7-3zM12 13v7"/>', haut: '<path d="m6 14.5 6-6 6 6"/>', recharger: '<path d="M19.5 5v5h-5M19 10a7.5 7.5 0 1 0 .5 4"/>',
};
// Quand on est dans un endroit, son icône est pleine.
const VIDE_ = 'fill="var(--fond)" stroke="none"', TRAIT_ = 'stroke="var(--fond)" stroke-width="2"', PLEINES = {
  abos: `<rect x="3" y="9" width="18" height="11" rx="2" fill="currentColor"/><path d="M5.5 5.5h13M8 2.5h8" stroke-width="2.2"/><path d="M10.200 11.500v6l5-3z" ${VIDE_}/>`,
  explorer: `<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="m15.800 8.200-2.300 5.300-5.300 2.300 2.300-5.300z" ${VIDE_}/>`,
  histo: `<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M12 7v5.500l3.500 2" ${TRAIT_}/>`, tard: `<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M12 7v5.500l3.500 2" ${TRAIT_}/>`,
  cadeau: `<circle cx="12" cy="12" r="9.500" fill="currentColor"/><path d="M15.500 8.500a4.300 4.300 0 1 0 0 7M7 11h6M7 13.500h5" ${TRAIT_}/>`,
  vous: `<circle cx="12" cy="12" r="9.500" fill="currentColor"/><circle cx="12" cy="10" r="3" ${VIDE_}/><path d="M6.500 18.500c1-3 3-4 5.500-4s4.500 1 5.500 4" ${TRAIT_}/>`,
  creer: `<rect x="3" y="6" width="12.500" height="12" rx="2.500" fill="currentColor"/><path d="m15.500 11 5.500-3v8l-5.500-3" fill="currentColor"/><path d="M9.200 9.500v5M6.700 12h5" ${TRAIT_}/>`,
  stats: T.stats.replace('"2.2"', '"4"'), liste: '<path d="M4 6h16M4 12h9M4 18h9" stroke-width="3"/><path d="M16 12v7l5-3.500z" fill="currentColor"/>',
  simulation: '<path d="M9 3h6" stroke-width="2.600"/><path d="M10.200 3v6.200L4.900 18.300A1.800 1.800 0 0 0 6.500 21h11a1.800 1.800 0 0 0 1.600-2.700L13.800 9.200V3z" fill="currentColor"/>',
  contrat: `<path d="M8.500 7.500V5h7v2.500"/><rect x="3" y="7.500" width="18" height="12" rx="2" fill="currentColor"/><path d="M3 12.500h18" ${TRAIT_}/>`,
};
for (const n of ["accueil", "flash", "aime", "club", "patron"]) PLEINES[n] = T[n].replace("/>", ' fill="currentColor"/>');
const ico = (n, plein) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${plein && PLEINES[n] || T[n]}</svg>`;

// Qualité : les vidéos du site existent en trois tailles. 0 veut dire « Auto ». Les autres vidéos n'ont que leur qualité d'origine.
const QUALITES = [540, 360, 240], aQualites = v => /^videos\/[a-z]+\.mp4$/.test(v.src || "");
let frein = 540;
const autoQ = () => { const c = navigator.connection || {}, r = c.saveData || /2g/.test(c.effectiveType) ? 240 : c.effectiveType === "3g" ? 360 : 540; return Math.min(r, frein); };
const qualiteDe = () => QUALITES.includes(M.e.qualite) ? M.e.qualite : autoQ();
const srcQ = v => { const q = qualiteDe(); return aQualites(v) && q !== 540 ? v.src.replace("videos/", `videos/${q}/`) : v.src; };
const tailleDe = x => x && x.videoWidth ? Math.min(x.videoWidth, x.videoHeight) + "p" : "";
const motQ = (v, x) => aQualites(v) ? QUALITES.includes(M.e.qualite) ? M.e.qualite + "p" : `Auto (${qualiteDe()}p)` : `Originale${tailleDe(x) ? ` (${tailleDe(x)})` : ""}`;
const choixQ = v => aQualites(v) ? [[`Auto`, 0, !QUALITES.includes(M.e.qualite)], ...QUALITES.map(q => [q + "p", q, q === M.e.qualite])] : null;
// Change de fichier sans perdre l'endroit, la vitesse ni la lecture.
function changerSrc(x, src) {
  if (x.getAttribute("src") === src) return; const t = x.currentTime, joue = !x.paused, r = x.playbackRate; x.src = src;
  x.addEventListener("loadedmetadata", () => { if (t) x.currentTime = t; x.playbackRate = r; }, { once: true }); if (joue) { const p = x.play(); if (p) p.catch(() => {}); }
}
// En « Auto », si la vidéo attend plus de 3 secondes, on passe à la taille en dessous.
function suivreDebit(x, v) {
  let t; const stop = () => clearTimeout(t), voir = () => { stop(); t = setTimeout(() => { if (x.paused || x.readyState > 2 || !x.isConnected || !aQualites(v) || QUALITES.includes(M.e.qualite)) return; const n = QUALITES.find(q => q < qualiteDe()); if (n) { frein = n; changerSrc(x, srcQ(v)); voir(); } }, 3000); };
  x.addEventListener("waiting", voir); for (const e of ["playing", "pause", "emptied"]) x.addEventListener(e, stop);
}
