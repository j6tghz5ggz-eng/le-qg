# Lac d'altitude : jeu de pêche réaliste

Un jeu de pêche à la première personne sur un lac de montagne, du lever du soleil jusqu'au clair de lune. Tout tourne dans le navigateur, en **HTML + JavaScript** avec la bibliothèque [Three.js](https://threejs.org) (WebGL). Aucune image, aucun modèle 3D ni aucun son n'est téléchargé : le relief, les textures, les arbres, les poissons et l'ambiance sonore sont générés par le code au lancement.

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

Tu peux passer une étape (P, ou haut de la croix à la manette) ou quitter le tuto, et le recommencer depuis le menu. Pour aller au bout du ponton, « M'y emmener » (ou Entrée) t'y amène directement. Sur téléphone, le panneau du tuto laisse passer les doigts ; « Réduire » le range en une petite pastille, et il se range tout seul quand l'écran est à l'horizontale.

## Commandes

Le jeu se joue au clavier et à la souris, à la manette ou au doigt. Il reconnaît tout seul ce que tu utilises : dès que tu touches la manette, les touches affichées deviennent celles de la manette (Xbox ou PlayStation), et elles redeviennent celles du clavier quand tu tapes une touche.

Le bouton d'action change de nom selon ce que tu fais : **Lancer** (canne prête), **Relâcher pour lancer** (pendant la charge), **Ferrer** (ligne à l'eau), **Mouliner** (combat). La barre du bas montre à chaque instant les deux ou trois touches utiles, avec la bonne touche dessinée.

| Action | Clavier et souris | Manette (Xbox · PlayStation) | Téléphone / tablette |
|---|---|---|---|
| Marcher | ZQSD ou WASD (ou flèches) | stick gauche | pouce dans le cercle en bas à gauche (jusqu'au bord = courir) |
| Regarder | souris | stick droit | glisser à droite |
| Courir · sauter | Maj · Espace | clic du stick gauche (L3) · A / ✕ (canne rangée) | boutons « Courir » et « Sauter » |
| Sortir / ranger la canne | F | Y / △ | bouton « Canne » |
| Lancer (maintenir), ferrer, mouliner (maintenir) | clic gauche ou E | gâchette droite (RT / R2) | gros bouton, qui affiche Lancer, Ferrer ou Mouliner |
| Ramener la ligne | R | B / ○ | bouton « Ramener » |
| **Pencher la canne pendant un combat** | Q / D (A / D en QWERTY), ou la souris | **stick gauche** (le stick droit marche aussi) | **pouce gauche dans le cercle** (le joystick de marche) |
| Garder · relâcher le poisson | G · R | X / □ · B / ○ | boutons de la fiche |
| Au chalet : porte, coffre, lit, établi, porte-cannes | E (ou clic) en regardant l'objet | A / ✕ en regardant l'objet | le bouton qui apparaît (Ouvrir, Coffre, Dormir…) |
| Atelier de montage · carnet | B · J | LB / L1 · RB / R1 | icônes hameçon et carnet en haut |
| Montages tout prêts | 1 à 7 (atelier ouvert) | croix + A dans l'atelier | toucher la carte |
| Heure | T / Y | croix gauche / droite | toucher l'heure, puis glisser le curseur |
| Mode photo · son · menu | H · M · Échap | Affichage / Create · bouton Son du menu · Menu / Options | icônes en haut |

Pendant un combat, on ne tourne pas la vue : la vue reste sur le poisson, et le joystick de marche sert à pencher la canne du côté opposé à la flèche orange.

À la manette, les menus, l'atelier et le carnet se parcourent à la croix ou au stick (A / ✕ pour valider, B / ○ pour revenir, stick droit pour faire défiler). La manette vibre à la touche, au ferrage, au lancer, quand le poisson tire fort et quand il se décroche. Si elle se débranche, le jeu se met en pause.

Les raccourcis suivent la lettre écrite sur la touche, donc ils marchent en AZERTY comme en QWERTY ; les déplacements, eux, suivent la place des touches (ZQSD en AZERTY, WASD en QWERTY), et le jeu affiche les bonnes lettres.

La qualité (Basse / Moyenne / Haute) se règle dans le menu. La résolution baisse toute seule si l'appareil peine.

## Comment on pêche

1. **Lancer** : maintiens le clic ; la jauge monte et descend. Relâche-la en haut pour lancer loin. Lever un peu les yeux allonge le lancer.
2. **Touche** : au ver, le bouchon tremble quand le poisson goûte, puis il plonge. C'est à ce moment qu'il faut **ferrer**. Ferrer trop tôt fait fuir le poisson. Au vif, le flotteur part d'abord sur le côté : attends qu'il plonge. **Au fond**, il n'y a pas de bouchon : surveille le **scion** (le bout de la canne). Il tape quand le poisson goûte, le grelot tinte, puis il plonge d'un coup : ferre. La nuit, un starlite vert éclaire le scion.
3. **Combat** :
   - Mouliner rapproche le poisson mais fait monter la tension. Dans le rouge, relâche, sinon la ligne casse. Au-delà du réglage du frein (trait blanc), le fil glisse et le poisson en reprend.
   - Penche la canne du côté opposé au poisson : il se fatigue plus vite et ne peut pas filer dans les herbes.
   - Quand il fonce vers toi, le fil devient mou : mouline vite.
   - Quand il saute, arrête de mouliner.
4. **Prise** : une fiche indique l'espèce, le poids et la taille. Relâcher le poisson rapporte 25 % d'expérience en plus.

## Le chalet et l'équipement

Le chalet est juste à droite du point de départ, la porte tournée vers le lac. On ouvre la porte en la regardant (**E**, **A / ✕** ou le bouton à l'écran). Dedans : la cheminée, le porte-cannes avec tes trois cannes, l'établi, le coffre et le lit.

- **Le coffre** : ce que tu portes et ce que tu emportes.
  - **Aux pieds** : chaussures (on reste au sec), bottes (on marche dans 20 cm d'eau) ou waders (on entre jusqu'à la taille, mais le fond descend vite par endroits). Le jeu t'arrête quand l'eau devient trop profonde pour ce que tu as aux pieds.
  - **Vêtements** : veste de pluie, polaire, mitaines, lampe frontale. Le bandeau du coffre donne la température de l'heure et jusqu'à combien de degrés ta tenue te garde au chaud.
  - **À emporter** : l'épuisette et la bourriche.
  - **Le gilet** a 6 places pour les boîtes (flotteurs, hameçons, vers, cuillères, asticots, puis mouches, plombs, maïs, bouillettes avec les niveaux).
- **Le froid** : trop léger pour l'heure, ou dans l'eau sans waders, tu as froid. La canne tremble, et le lancer devient moins précis ; les mitaines réduisent ce tremblement de moitié. Près du feu ou dans le chalet, on se réchauffe. Le feu s'allume tout seul le matin, le soir et la nuit.
- **La lampe frontale** s'allume à la nuit tombée et s'éteint au chalet.
- **Le lit** : dormir jusqu'à l'aube, le matin, l'après-midi ou le soir. On se réveille réchauffé.
- **L'épuisette** sort les poissons de plus de 1,5 kg. Sans elle, un gros poisson peut se décrocher au moment de le sortir de l'eau (plus souvent depuis le ponton).
- **La bourriche** garde jusqu'à 10 poissons vivants dans l'eau. On les relâche tous à la fin (bouton « Tout relâcher » dans le carnet ou dans le coffre), et chacun rapporte son bonus de relâche.
- **Préparer sa sortie** : à l'établi du chalet, on change tout. Au bord de l'eau, on ne change que ce qui est dans le gilet. La canne, le moulinet et le fil se changent à l'établi, et le reste est marqué « Au chalet ». Le bouton « Aller au chalet » de l'atelier y ramène.

## L'atelier de montage

Touche **B** (ou l'icône hameçon) : c'est là que tu montes ta ligne, pièce par pièce. Un schéma montre chaque réglage en direct : le flotteur qui se couche ou qui coule, les plombs, la profondeur de l'appât, le fil qui passe dans les anneaux.

- **Le porte-cannes** garde trois cannes, chacune avec son montage. Un voyant donne son état : blanc, l'emplacement est vide ; rouge, il manque des pièces ; vert, elle est prête à pêcher. Une canne qui n'est pas prête ne lance pas.
- **Les emplacements** de la canne : canne, moulinet, fil, bout de ligne (flotteur, plomb de fond, cuillère ou bombette), bas de ligne, hameçon et appât, puis les réglages (plombée, profondeur, frein). Une pièce se monte après celle qui la porte : le moulinet sur la canne, le fil sur le moulinet, etc. On peut retirer une pièce, et ce qui était monté dessus part avec.
- **Le catalogue** montre les pièces qui vont sur l'emplacement choisi, avec leurs chiffres et un badge : compatible, à revoir, problème, ou le souci qu'elle règle.
- **Sur ordinateur**, trois colonnes : emplacements, schéma et jauges, catalogue. **Sur téléphone**, le catalogue s'ouvre en panneau par-dessus (en bas debout, à droite couché), et le schéma reste visible au-dessus.

| Pièce | Ce qu'elle change |
|---|---|
| Canne (bambou 3 m, lancer 2,4 m, carbone 3,6 m, feeder 3,6 m) | sa **puissance** (par exemple 2 à 12 g) est le poids qu'elle lance bien. Trop léger, elle lance court ; trop lourd, le montage casse au lancer. Le feeder a un scion très sensible qui montre les touches au fond |
| Moulinet (1000, 2500, 4000, carpe 6000) | combien de fil il contient, la force de son frein, la vitesse de moulinage |
| Fil (0,14 à 0,35 mm) | plus épais, il est plus solide (2,3 à 12,9 kg), mais plus visible et il lance moins loin |
| Flotteur (1 à 8 g) | sa **portance** : le poids de plomb qu'il porte |
| Plombée | entre 85 et 100 % de la portance, seule l'antenne dépasse et les touches se voient bien. Pas assez : il se couche. Trop : il coule |
| Plomb de fond (10, 20, 40 g) | pêche au fond : il tient l'appât posé sur la vase et donne le poids du lancer. Il doit rester dans la puissance de la canne |
| Profondeur | à quelle hauteur d'eau pêche l'appât. Chaque espèce a sa couche d'eau, et la sonde donne le fond après chaque lancer |
| Bas de ligne | fluoro plus fin (plus discret), ou acier contre les dents du brochet |
| Hameçon (n°16 à n°4) | plus le numéro est grand, plus il est petit. Trop gros, les petits poissons ne mordent pas ; trop petit, les gros se décrochent |
| Appât | ver, asticots, maïs, bouillette, ou alevin vivant (le vif) pour le brochet. Chaque appât a ses poissons et son hameçon : petit pour l'asticot, gros pour la bouillette. Garder un petit gardon ou une petite perche remplit le seau à vifs |
| Frein | il doit glisser avant que le fil casse. La règle : **un tiers** de la solidité. En combat, un trait blanc le montre sur la jauge de tension |

Les **conseils du moniteur** expliquent ce qui va et ce qui ne va pas. Sept **montages tout prêts** (gardon, perche, cuillère, brochet au vif, truite à la mouche, carpe au fond, chevesne à l'asticot) s'adaptent au matériel débloqué. Le **Guide de montage** fait tout monter dans l'ordre : canne, moulinet, fil, anneaux, flotteur, plombs, bas de ligne, hameçon, appât, profondeur et frein.

## Les poissons

On peut attraper douze espèces :

- gardon, perche, truite fario, brochet, omble chevalier ;
- chevesne (méfiant, juste sous la surface), tanche (près du fond, à l'aube) ;
- carpe commune (jusqu'à 15 kg, surtout la nuit) ;
- cristivomer, le grand omble des eaux les plus profondes ;
- lotte, qui ne sort que la nuit ;
- deux légendes : la truite dorée, à l'heure dorée en eau profonde, et **la Reine du lac**, une carpe miroir de plus de 16 kg qui ne sort que la nuit et ne regarde que les bouillettes.

Le poisson qui mord dépend :

- de l'appât (ver, asticot, maïs, bouillette, vif, cuillère, mouche) et du montage (discrétion du fil, taille de l'hameçon, profondeur de l'appât ou pêche au fond) ;
- de la profondeur de l'eau ;
- de l'heure ;
- des gobages, ces ronds qui apparaissent à la surface.

Les gros poissons tirent fort : avec une ligne trop faible, ils font des rushs qui la cassent. Pour la Reine, il faut le moulinet 6000, du gros fil et un frein bien réglé.

Le matériel se débloque avec les niveaux (15 au total) :

- niveau 2 : canne lancer, cuillères, bas de ligne acier, alevins, asticots ;
- niveau 3 : pêche au fond, canne feeder, plombs 10 et 20 g, maïs, bombette et mouche ;
- niveau 4 : canne carbone, moulinet 4000, gros fils ;
- niveau 5 : moulinet carpe 6000, plomb 40 g, bouillettes.

Les **défis** du carnet vont de la première prise à la Reine du lac : une carpe ou une tanche au fond, un poisson de plus de 5 kg, une lotte la nuit, un cristivomer, toutes les espèces sauf les légendes. La progression est enregistrée dans le navigateur.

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
| `src/workshop.js` | atelier de montage : porte-cannes, emplacements, catalogue avec compatibilité, schéma, jauges, guide pas à pas (trois colonnes sur ordinateur, panneau sur téléphone) |
| `src/fishing/rod.js` | canne en main : flexion, anneaux, moulinet animé, fil, bouchon, cuillère, mouche, bombette, starlite |
| `src/fishing/rodmodel.js` | modèles détaillés des quatre cannes et des quatre moulinets : poignée liège ou EVA, porte-moulinet, ligatures, anneaux, scion, textures (carbone tissé, bambou, vernis) |
| `src/fishing/fishmesh.js` | poissons procéduraux et leur robe |
| `src/fishing/effects.js` | ronds dans l'eau et éclaboussures |
| `src/fishing/hud.js` | jauges, fiche de prise, carnet, barre des touches qui change selon l'action (Lancer, Ferrer, Mouliner) |
| `src/tutorial.js` | tutoriel guidé |
| `src/chalet.js` | chalet du pêcheur : murs, toit, porte, cheminée et feu, lit, coffre, établi, porte-cannes, matériel accroché, collisions, sol, lueur du feu et de la lanterne |
| `src/gear.js` | équipement : chaussures, bottes, waders, vêtements, épuisette, bourriche, boîtes du gilet, température selon l'heure, froid et tremblement |
| `src/kitpanel.js` | fenêtres du coffre (tenue, matériel, gilet, bourriche) et du lit |
| `src/progress.js` | sauvegarde : expérience, records, défis, porte-cannes (trois montages et leurs emplacements vides), seau à vifs, équipement, bourriche |
| `src/dock.js` | ponton en bois |
| `src/heightmap.js` | forme du relief (collines, lac, montagnes), ombres portées des montagnes |
| `src/terrain.js` | maillage et matériau du sol (herbe, roche, galets, neige, berge mouillée) |
| `src/grass.js` | herbe animée par le vent (jusqu'à 260 000 brins) |
| `src/trees.js`, `src/forest.js` | pins procéduraux, placement des forêts, deux niveaux de détail |
| `src/rocks.js` | rochers déformés avec mousse |
| `src/water.js` | lac : reflet, transparence selon la profondeur, reflet du soleil et chemin de lune |
| `src/sky.js` | ciel physique, nuages, soleil, lune et clair de lune, bleu de nuit et ciel étoilé, heure du jour, exposition automatique |
| `src/horizon.js` | chaînes de montagnes lointaines |
| `src/player.js` | déplacements, collisions, commandes tactiles |
| `src/input.js` | appareil utilisé (clavier, manette, doigt), manette (Gamepad API, vibrations, navigation dans les menus), dessin des touches selon l'appareil |
| `src/audio.js` | vent, clapotis, oiseaux, pas, moulinet, grelot, plouf (Web Audio) |
| `src/textures.js` | textures dessinées par le GPU (herbe, roche, galets, écorce, bois, eau) |

## Techniques utilisées

- Éclairage physique (PBR), ciel à diffusion atmosphérique, éclairage d'ambiance calculé à partir du ciel
- Ombres douces qui suivent le joueur, plus ombres des montagnes calculées par lancer de rayons sur le GPU
- Brume en hauteur qui prend la couleur du ciel (perspective aérienne)
- Herbe instanciée sur GPU, translucidité à contre-jour, joueur qui écarte les brins
- Reflets plans sur le lac et transparence selon la profondeur ; sous la surface, les poissons s'estompent comme dans l'eau
- Cannes modélisées en détail (blank effilé, liège, porte-moulinet, ligatures vernies, anneaux à insert céramique) qui plient selon la tension, avec le fil qui passe dans chaque anneau ; moulinet animé (rotor, bobine qui va et vient, pick-up qui s'ouvre au lancer)
- Fil qui pend quand il est mou, bouchon qui oscille, scion qui tape aux touches
- La nuit : clair de lune, chemin de lune sur le lac, lampe frontale sur le poisson sorti de l'eau
- Lampe frontale, feu de cheminée et lanterne calculés dans les matériaux, sans vraies lumières en plus (rien à recompiler, léger pour les téléphones)
- Tone mapping ACES, bloom léger calculé sur l'image exposée et plafonné (pas de voile autour du soleil), vignettage et grain

## Pistes pour aller plus loin

Mode en ligne (voir les autres pêcheurs au bord du lac, classement des records), barque pour pêcher au large, rivière avec du courant pour les waders, météo (pluie, vent qui fait dériver le bouchon), cycle jour/nuit qui avance tout seul, concours de pêche chronométré, pêche au coup et à l'anglaise, nœuds à faire soi-même.
