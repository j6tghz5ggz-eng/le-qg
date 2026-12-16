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
- le carnet, puis l'atelier de montage, où un guide t'apprend à monter ta canne ;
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
| B : atelier de montage · J : carnet · 1 à 5 (atelier ouvert) : montages tout prêts | Icônes hameçon (atelier) et carnet en haut |
| T / Y : avancer ou reculer l'heure | Toucher l'heure en haut, puis glisser le curseur |
| H : mode photo · M : son · Échap : menu | Icônes appareil photo, son et pause en haut |

La qualité (Basse / Moyenne / Haute) se règle dans le menu. La résolution baisse toute seule si l'appareil peine.

## Comment on pêche

1. **Lancer** : maintiens le clic ; la jauge monte et descend. Relâche-la en haut pour lancer loin. Lever un peu les yeux allonge le lancer.
2. **Touche** : au ver, le bouchon tremble quand le poisson goûte, puis il plonge. C'est à ce moment qu'il faut **ferrer**. Ferrer trop tôt fait fuir le poisson. Au vif, le flotteur part d'abord sur le côté : attends qu'il plonge.
3. **Combat** :
   - Mouliner rapproche le poisson mais fait monter la tension. Dans le rouge, relâche, sinon la ligne casse. Au-delà du réglage du frein (trait blanc), le fil glisse et le poisson en reprend.
   - Penche la canne du côté opposé au poisson : il se fatigue plus vite et ne peut pas filer dans les herbes.
   - Quand il fonce vers toi, le fil devient mou : mouline vite.
   - Quand il saute, arrête de mouliner.
4. **Prise** : une fiche indique l'espèce, le poids et la taille. Relâcher le poisson rapporte 25 % d'expérience en plus.

## L'atelier de montage

Touche **B** (ou l'icône hameçon) : c'est là que tu montes ta ligne, pièce par pièce. Un schéma montre chaque réglage en direct : le flotteur qui se couche ou qui coule, les plombs, la profondeur de l'appât, le fil qui passe dans les anneaux.

| Pièce | Ce qu'elle change |
|---|---|
| Canne (bambou 3 m, lancer 2,4 m, carbone 3,6 m) | sa **puissance** (par exemple 2 à 12 g) est le poids qu'elle lance bien. Trop léger, elle lance court ; trop lourd, le montage casse au lancer |
| Moulinet (1000, 2500, 4000) | combien de fil il contient, la force de son frein, la vitesse de moulinage |
| Fil (0,14 à 0,35 mm) | plus épais, il est plus solide (2,3 à 12,9 kg), mais plus visible et il lance moins loin |
| Flotteur (1 à 8 g) | sa **portance** : le poids de plomb qu'il porte |
| Plombée | entre 85 et 100 % de la portance, seule l'antenne dépasse et les touches se voient bien. Pas assez : il se couche. Trop : il coule |
| Profondeur | à quelle hauteur d'eau pêche l'appât. Chaque espèce a sa couche d'eau, et la sonde donne le fond après chaque lancer |
| Bas de ligne | fluoro plus fin (plus discret), ou acier contre les dents du brochet |
| Hameçon (n°16 à n°4) | plus le numéro est grand, plus il est petit. Trop gros, les petits poissons ne mordent pas ; trop petit, les gros se décrochent |
| Appât | ver, ou alevin vivant (le vif) pour le brochet. Garder un petit gardon ou une petite perche remplit le seau à vifs |
| Frein | il doit glisser avant que le fil casse. La règle : **un tiers** de la solidité. En combat, un trait blanc le montre sur la jauge de tension |

Les **conseils du moniteur** expliquent ce qui va et ce qui ne va pas. Cinq **montages tout prêts** (gardon, perche, cuillère, brochet au vif, truite à la mouche) s'adaptent au matériel débloqué. Le guide **Apprendre à monter sa canne** fait tout monter dans l'ordre : canne, moulinet, fil, anneaux, flotteur, plombs, bas de ligne, hameçon, appât, profondeur et frein.

## Les poissons

On peut attraper six espèces : gardon, perche, truite fario, brochet, omble chevalier, et la légendaire truite dorée, qu'on ne trouve qu'à l'heure dorée en eau profonde. Le poisson qui mord dépend :

- de l'appât (ver, vif, cuillère, mouche) et du montage (discrétion du fil, taille de l'hameçon, profondeur de l'appât) ;
- de la profondeur de l'eau ;
- de l'heure ;
- des gobages, ces ronds qui apparaissent à la surface.

Le matériel se débloque avec les niveaux : canne lancer, cuillères, bas de ligne acier et alevins au niveau 2 ; bombette et mouche au niveau 3 ; canne carbone, moulinet 4000 et gros fils au niveau 4. La progression est enregistrée dans le navigateur.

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
| `src/fishing/species.js` | espèces, appâts, niveaux et défis |
| `src/fishing/tackle.js` | matériel et montage : effets sur le lancer, la solidité, la discrétion, conseils, montages tout prêts |
| `src/workshop.js` | atelier de montage : schéma, jauges, pièces, guide pas à pas |
| `src/fishing/rod.js` | canne qui plie, moulinet, fil, bouchon, cuillère, mouche, bombette |
| `src/fishing/fishmesh.js` | poissons procéduraux et leur robe |
| `src/fishing/effects.js` | ronds dans l'eau et éclaboussures |
| `src/fishing/hud.js` | jauges, fiche de prise, carnet |
| `src/tutorial.js` | tutoriel guidé |
| `src/progress.js` | sauvegarde : expérience, records, défis, montage, seau à vifs |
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

Barque pour pêcher au large, météo (pluie, vent qui fait dériver le bouchon), cycle jour/nuit qui avance tout seul, concours de pêche chronométré, pêche au coup et à l'anglaise, nœuds à faire soi-même.
