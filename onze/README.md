# Onze · football carrière

Jeu de football jouable dans le navigateur, sur téléphone comme sur ordinateur. Tous les clubs, joueurs et compétitions sont inventés.

## Ce qu'il y a dedans

**Match**
- Moteur de match maison : physique du ballon (effet, rebonds, lobs), contrôles orientés, passes dosées, passes en profondeur, centres, tirs enroulés, piqués, frappes lourdes, têtes.
- Gestes techniques (crochet, retrait, roulette, crochet long), tacles debout et glissés, pressing collectif, jockey.
- IA d'équipe : bloc qui monte et descend, marquage, appels en profondeur, soutien du porteur, gardien qui lit la trajectoire.
- Règles : hors-jeu, fautes, cartons, penaltys, coups francs avec mur, corners, touches, prolongations, tirs au but, temps additionnel.
- Ralentis après les buts, commentaires, statistiques (xG, possession, notes des joueurs).
- VAR : les hors-jeu très serrés et les fautes au ras de la surface sont revus, avec les lignes tracées sur l'image (option dans les réglages).
- La météo change le jeu : pluie (ballon qui fuse, gardiens qui relâchent, glissades), neige (ballon orange qui freine), vent qui dévie les ballons aériens.
- Remise du trophée après une finale gagnée ou un titre : podium, capitaine qui soulève la coupe, confettis.
- Tactique en direct : 8 formations, mentalité, pressing, ligne, largeur, rythme, style de passe. Remplacements.

**Deux moteurs graphiques, le même jeu**
- 3D (Three.js) : stade complet, public animé aux couleurs des clubs, panneaux LED, projecteurs, filets qui bougent, ombres, ambiance nuit, soir ou jour, 6 caméras. Qualité basse, moyenne ou haute, avec ajustement automatique de la résolution pour rester fluide.
- 2D vue du dessus : très léger, pour les vieux téléphones.

**Carrière joueur**
- Crée ton joueur (poste, pied, profil), choisis parmi trois offres de contrat.
- Joue tes matchs en contrôlant uniquement ton joueur (caméra joueur), demande le ballon, fais tes appels. Si tu commences sur le banc, tu entres en cours de match.
- Expérience, niveaux, points de compétence, styles de jeu à débloquer, entraînement quotidien (mini-jeu), confiance du coach, statut (titulaire, rotation, remplaçant).
- Offres de transfert, prolongations, demande de transfert, sélection nationale, vie privée (achats), palmarès, distinctions, retraite.

**Carrière manager**
- 128 clubs, 4 championnats à 2 divisions, montées et descentes, coupes nationales et coupe européenne.
- Composition, tactique, entraînement de la semaine, conférences de presse.
- Mercato (été et hiver) : recherche, supervision, liste de suivi, offres, contre-offres, négociation de salaire, ventes, libérations, prolongations.
- Finances, installations, centre de formation, confiance du président, licenciement et offres d'emploi.

## Commandes

- **Tactile** : joystick à gauche, boutons à droite (leur rôle change en attaque et en défense). Maintenir pour doser.
- **Clavier** (positions physiques, AZERTY ou QWERTY) : flèches, S passe, D tir, W profondeur, A centre, E sprint, F geste, Q changer, Échap pause.
- **Manette** : A passe, B tir, X centre, Y profondeur, RT sprint, LT/RB geste, LB changer, Start pause.

## Lancer en local

Aucune compilation : ce sont des modules JavaScript servis tels quels.

```sh
cd onze
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Organisation du code

| Fichier | Rôle |
|---|---|
| `js/data.js` | Monde fictif : championnats, clubs, génération des joueurs, formations |
| `js/engine.js` | Moteur de match (indépendant de l'affichage) |
| `js/render3d.js` | Affichage 3D (Three.js) |
| `js/render2d.js` | Affichage 2D vue du dessus |
| `js/input.js` | Clavier, manette, écran tactile |
| `js/audio.js` | Sons de stade synthétisés |
| `js/career.js` | Logique des carrières (saisons, mercato, progression) |
| `js/ui.js`, `js/match-ui.js`, `js/career-ui.js`, `js/ui-kit.js` | Interface |
| `vendor/` | Three.js 0.180 (licence MIT, voir `vendor/THREE-LICENSE`) |

Les carrières sont enregistrées dans le navigateur (localStorage, compressées), 3 emplacements.
