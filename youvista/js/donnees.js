// Vidéos de démonstration. À l'étape 5, elles seront remplacées par les vidéos envoyées par les membres.
const CHAINES = {
  large:  { nom: "Grand Large", image: "mer", texte: "Des paysages calmes à regarder, ou à laisser tourner en fond." },
  cosmos: { nom: "Petit Cosmos", image: "planetes", texte: "L'espace expliqué simplement, en images." },
  arcade: { nom: "Salle d'arcade", image: "serpent", texte: "Des jeux rétro qui se jouent tout seuls." },
  formes: { nom: "Formes et logique", image: "spiro", texte: "Des maths qu'on peut regarder." },
};
const CATEGORIES = ["Nature", "Espace", "Jeux", "Maths", "Art"];
const VIDEOS = [
  { id: "mer", titre: "Coucher de soleil sur la mer", chaine: "large", cat: "Nature", duree: 20, mots: "vagues ocean plage detente", texte: "Le soleil descend, les vagues montent. Mets le son pour entendre la mer." },
  { id: "serpent", titre: "Le serpent joue tout seul : jusqu'où ira-t-il ?", chaine: "arcade", cat: "Jeux", duree: 24, mots: "snake retro robot score", texte: "Ici, personne ne tient la manette. À chaque pas, le serpent cherche le chemin le plus court vers la pomme." },
  { id: "aurore", titre: "Aurores boréales au-dessus de la forêt", chaine: "large", cat: "Nature", duree: 18, mots: "nuit ciel etoiles detente", texte: "Une nuit claire, une forêt et le ciel qui danse." },
  { id: "tri", titre: "80 barres rangées en 16 secondes", chaine: "formes", cat: "Maths", duree: 18, mots: "tri rapide algorithme code informatique", texte: "C'est le tri rapide. On choisit une barre, on met les plus petites à gauche et les plus grandes à droite, puis on recommence de chaque côté." },
  { id: "espace", titre: "Voyage à la vitesse de la lumière", chaine: "cosmos", cat: "Espace", duree: 15, mots: "etoiles fusee hyperespace galaxie", texte: "Attache ta ceinture et regarde le centre de l'écran." },
  { id: "kaleido", titre: "Kaléidoscope géant", chaine: "formes", cat: "Art", duree: 18, mots: "couleurs symetrie hypnotique", texte: "Un seul dessin, répété douze fois en miroir." },
  { id: "pluie", titre: "Pluie sur la ville, la nuit", chaine: "large", cat: "Nature", duree: 20, mots: "dormir detente orage immeubles", texte: "Le bruit de la pluie et les fenêtres allumées. Parfait pour se détendre." },
  { id: "planetes", titre: "Le Système solaire en mouvement", chaine: "cosmos", cat: "Espace", duree: 20, mots: "planete soleil terre mars saturne jupiter", texte: "Plus une planète est proche du Soleil, plus elle tourne vite autour de lui. Les tailles et les distances ne sont pas à l'échelle." },
  { id: "labyrinthe", titre: "Un labyrinthe se construit, puis se résout", chaine: "formes", cat: "Maths", duree: 20, mots: "chemin algorithme code", texte: "D'abord l'ordinateur creuse le labyrinthe au hasard. Ensuite, il trace en rose le chemin le plus court jusqu'à la sortie." },
  { id: "pong", titre: "Pong : robot violet contre robot rose", chaine: "arcade", cat: "Jeux", duree: 20, mots: "retro match duel balle", texte: "Un duel entre deux robots, et la balle accélère à chaque échange. Tu paries sur qui ?" },
  { id: "feu", titre: "Feu de camp sous les étoiles", chaine: "large", cat: "Nature", duree: 20, mots: "dormir detente nuit cheminee", texte: "Le feu crépite, la nuit tombe. Il ne manque que les guimauves." },
  { id: "spiro", titre: "Le dessin parfait en une seule ligne", chaine: "formes", cat: "Art", duree: 18, mots: "spirographe cercles hypnotique", texte: "Trois crayons tournent en rond, et le motif apparaît petit à petit." },
];
const video = id => VIDEOS.find(v => v.id === id);
