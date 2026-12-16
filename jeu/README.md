# Lac d'altitude : jeu de pêche réaliste

Un jeu de pêche à la première personne sur un lac de montagne, au coucher du soleil. Tout tourne dans le navigateur, en **HTML + JavaScript** avec la bibliothèque [Three.js](https://threejs.org) (WebGL). Aucune image, aucun modèle 3D ni aucun son n'est téléchargé : le relief, les textures, les arbres, les poissons et l'ambiance sonore sont générés par le code au lancement.

## Lancer le jeu

- **Le plus simple** : ouvrir `index.html` dans Chrome, Edge, Firefox ou Safari (double-clic). Le jeu fonctionne sans serveur.
- **En ligne** : activer GitHub Pages sur le dépôt, puis ouvrir `…/jeu/`.

Au premier lancement, un **tutoriel en 22 étapes** présente chaque fonctionnalité. Chaque étape se valide dès que tu l'as réussie :

- regarder, marcher, courir, sauter et aller au bout du ponton ;
- sortir la canne, lancer, attendre la touche et ferrer ;
- mouliner, surveiller la tension, contrer le poisson et le sortir de l'eau ;
- le garder ou le relâcher ;
- le carnet, le sac et les appâts ;
- la pêche au leurre, l'heure de pêche, les gobages et le mode photo.

Tu peux passer une étape (P) ou quitter le tuto, et le recommencer depuis le menu. Pour aller au bout du ponton, « M'y emmener » (ou Entrée) t'y amène directement. Sur téléphone, le panneau du tuto laisse passer les doigts ; « Réduire » le range en une petite pastille, et il se range tout seul quand l'écran est à l'horizontale.

## Commandes

| Ordinateur | Téléphone / tablette |
|---|---|
| ZQSD ou WASD (ou flèches) : marcher | Pouce dans le cercle en bas à gauche : se déplacer (jusqu'au bord = courir) |
| Souris : regarder | Glisser à droite : regarder |
| Maj : courir · Espace : sauter | Boutons « Courir » et « Sauter » |
| F : sortir / ranger la canne | Bouton « Canne » |
| Clic gauche ou E : maintenir pour lancer et mouliner, cliquer pour ferrer | Bouton « Action » |
| R : ramener la ligne · R / G sur la fiche : relâcher / garder | Bouton « Ramener », boutons de la fiche |
| Pendant un combat, souris ou Q / D : pencher la canne | Pendant un combat, glisser le doigt |
| B : sac (appâts, cannes) · J : carnet · 1 à 5 : changer d'appât ou de canne | Icônes sac et carnet en haut |
| T / Y : avancer ou reculer l'heure | Toucher l'heure en haut, puis glisser le curseur |
| H : mode photo · M : son · Échap : menu | Icônes appareil photo, son et pause en haut |

La qualité (Basse / Moyenne / Haute) se règle dans le menu. La résolution baisse toute seule si l'appareil peine.

## Comment on pêche

1. **Lancer** : maintiens le clic ; la jauge monte et descend. Relâche-la en haut pour lancer loin. Lever un peu les yeux allonge le lancer.
2. **Touche** : au ver, le bouchon tremble quand le poisson goûte, puis il plonge. C'est à ce moment qu'il faut **ferrer**. Ferrer trop tôt fait fuir le poisson.
3. **Combat** :
   - Mouliner rapproche le poisson mais fait monter la tension. Dans le rouge, relâche, sinon la ligne casse ; le frein laisse alors filer du fil.
   - Penche la canne du côté opposé au poisson : il se fatigue plus vite et ne peut pas filer dans les herbes.
   - Quand il fonce vers toi, le fil devient mou : mouline vite.
   - Quand il saute, arrête de mouliner.
4. **Prise** : une fiche indique l'espèce, le poids et la taille. Relâcher le poisson rapporte 25 % d'expérience en plus.

On peut attraper six espèces : gardon, perche, truite fario, brochet, omble chevalier, et la légendaire truite dorée, qu'on ne trouve qu'à l'heure dorée en eau profonde. Le poisson qui mord dépend :

- de l'appât (ver, cuillère, mouche) ;
- de la profondeur ;
- de l'heure ;
- des gobages, ces ronds qui apparaissent à la surface.

La mouche se débloque au niveau 3, la canne en carbone au niveau 4. La progression est enregistrée dans le navigateur.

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
| `src/main.js` | chargement, boucle de rendu, interface, commandes, post-traitement |
| `src/config.js` | taille du monde, point de départ, ponton, réglages de qualité |
| `src/fishing/fishing.js` | partie de pêche : lancer, touches, ferrage, combat, prise, gobages |
| `src/fishing/fight.js` | physique du combat : tension, frein, rushs, sauts, fatigue |
| `src/fishing/species.js` | espèces, appâts, cannes, niveaux et défis |
| `src/fishing/rod.js` | canne qui plie, moulinet, fil, bouchon, cuillère, mouche |
| `src/fishing/fishmesh.js` | poissons procéduraux et leur robe |
| `src/fishing/effects.js` | ronds dans l'eau et éclaboussures |
| `src/fishing/hud.js` | jauges, fiche de prise, carnet, sac |
| `src/tutorial.js` | tutoriel guidé |
| `src/progress.js` | sauvegarde : expérience, records, défis |
| `src/dock.js` | ponton en bois |
| `src/heightmap.js` | forme du relief (collines, lac, montagnes), ombres portées des montagnes |
| `src/terrain.js` | maillage et matériau du sol (herbe, roche, galets, neige, berge mouillée) |
| `src/grass.js` | herbe animée par le vent (jusqu'à 260 000 brins) |
| `src/trees.js`, `src/forest.js` | pins procéduraux, placement des forêts, deux niveaux de détail |
| `src/rocks.js` | rochers déformés avec mousse |
| `src/water.js` | lac : reflet, transparence selon la profondeur, reflet du soleil |
| `src/sky.js` | ciel physique, nuages, soleil, heure du jour, exposition automatique |
| `src/horizon.js` | chaînes de montagnes lointaines |
| `src/player.js` | déplacements, collisions, commandes tactiles |
| `src/audio.js` | vent, clapotis, oiseaux, pas, moulinet, plouf (Web Audio) |
| `src/textures.js` | textures dessinées par le GPU (herbe, roche, galets, écorce, bois, eau) |

## Techniques utilisées

- Éclairage physique (PBR), ciel à diffusion atmosphérique, éclairage d'ambiance calculé à partir du ciel
- Ombres douces qui suivent le joueur, plus ombres des montagnes calculées par lancer de rayons sur le GPU
- Brume en hauteur qui prend la couleur du ciel (perspective aérienne)
- Herbe instanciée sur GPU, translucidité à contre-jour, joueur qui écarte les brins
- Reflets plans sur le lac et transparence selon la profondeur ; sous la surface, les poissons s'estompent comme dans l'eau
- Canne qui plie selon la tension, fil qui pend quand il est mou, bouchon qui oscille
- Tone mapping ACES, bloom léger, vignettage et grain

## Pistes pour aller plus loin

Barque pour pêcher au large, météo (pluie, vent qui fait dériver le bouchon), cycle jour/nuit qui avance tout seul, concours de pêche chronométré, boutique d'appâts.
