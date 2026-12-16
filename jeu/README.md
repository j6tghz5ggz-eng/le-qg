# Lac d'altitude : démo de rendu réaliste

Une vallée de montagne avec un lac, à parcourir à la première personne. Tout tourne dans le navigateur, en **HTML + JavaScript** avec la bibliothèque [Three.js](https://threejs.org) (WebGL). Aucune image, aucun modèle 3D ni aucun son n'est téléchargé : le relief, les textures, les arbres et l'ambiance sonore sont générés par le code au lancement.

## Lancer la démo

- **Le plus simple** : ouvrir `index.html` dans Chrome, Edge, Firefox ou Safari (double-clic). Le jeu fonctionne sans serveur.
- **En ligne** : activer GitHub Pages sur le dépôt, puis ouvrir `…/jeu/`.

## Commandes

| Ordinateur | Téléphone / tablette |
|---|---|
| ZQSD ou WASD (ou flèches) : marcher | Pouce gauche : se déplacer (à fond = courir) |
| Souris : regarder | Glisser à droite : regarder |
| Maj : courir · Espace : sauter | Boutons « Courir » et « Sauter » |
| T / Y : avancer ou reculer l'heure | Curseur « Heure » en haut |
| H : mode photo · M : son · Échap : menu | |

La qualité (Basse / Moyenne / Haute) se règle dans le menu. La résolution baisse toute seule si l'appareil peine.

## Modifier le jeu

Le code source est dans `src/`. Le fichier `game.js` est construit à partir de `src/` :

```bash
cd jeu
npm install        # une seule fois (installe three et esbuild)
npm run dev        # reconstruit game.js à chaque sauvegarde
npm run build      # version finale, compressée
```

| Fichier | Rôle |
|---|---|
| `src/main.js` | chargement, boucle de rendu, interface, post-traitement |
| `src/config.js` | taille du monde, position de départ, réglages de qualité |
| `src/heightmap.js` | forme du relief (collines, lac, montagnes), ombres portées des montagnes |
| `src/terrain.js` | maillage et matériau du sol (herbe, roche, galets, neige, berge mouillée) |
| `src/grass.js` | herbe animée par le vent (jusqu'à 260 000 brins) |
| `src/trees.js`, `src/forest.js` | pins procéduraux, placement des forêts, deux niveaux de détail |
| `src/rocks.js` | rochers déformés avec mousse |
| `src/water.js` | lac : reflet, transparence selon la profondeur, reflet du soleil |
| `src/sky.js` | ciel physique, nuages, soleil, heure du jour, exposition automatique |
| `src/horizon.js` | chaînes de montagnes lointaines |
| `src/player.js` | déplacements, collisions, commandes tactiles |
| `src/audio.js` | vent, clapotis, oiseaux, bruits de pas (Web Audio) |
| `src/textures.js` | textures dessinées par le GPU |

## Techniques utilisées

- Éclairage physique (PBR), ciel à diffusion atmosphérique, éclairage d'ambiance calculé à partir du ciel
- Ombres douces qui suivent le joueur, plus ombres des montagnes calculées par lancer de rayons sur le GPU
- Brume en hauteur qui prend la couleur du ciel (perspective aérienne)
- Herbe instanciée sur GPU, translucidité à contre-jour, joueur qui écarte les brins
- Reflets plans sur le lac, transparence selon la profondeur
- Tone mapping ACES, bloom léger, vignettage et grain

## Pistes pour en faire un jeu

Objets à trouver autour du lac, cycle jour/nuit complet avec étoiles, météo (pluie, brouillard), animaux, barque sur le lac, sauvegarde de la progression.
