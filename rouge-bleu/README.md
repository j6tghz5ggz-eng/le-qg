# Rouge & Bleu

Appli d'entraînement au poids du corps pour Lenny (rouge) et Arthur (bleu), pensée pour le téléphone.

- `index.html` : la page, les styles et les écrans.
- `config.js` : l'adresse de la base de données Firebase.
- `data.js` : les exercices (échelles de niveaux), les séances types, les échauffements et le questionnaire.
- `anim.js` : mini vidéos des mouvements (personnages en bâton animés en SVG), une par exercice et par niveau, plus l'échauffement et le retour au calme.
- `app.js` : le moteur (placement, progression, adaptation réussite / échec), la synchro et les écrans.
- `sw.js` : garde une copie de l'appli sur le téléphone pour l'ouvrir même sans réseau.
- `icon-180.png` : l'icône sur l'écran d'accueil.

## En ligne, sans Claude

L'appli est servie par GitHub Pages (`…github.io/le-qg/rouge-bleu/`) et enregistre tout dans une
base Firebase Realtime Database gratuite, par son API REST (aucune bibliothèque à charger).

- Les données sont rangées sous la clé du groupe : `/<clé>/A/<id>` (profils), `/<clé>/S/<id>/<séance>`,
  `/<clé>/W/<id>/<pesée>`. Chaque document est stocké en texte JSON.
- La clé du groupe n'est pas dans le code : elle est dans le lien de l'appli (`…/rouge-bleu/#g=<clé>`).
  Le téléphone la retient après la première ouverture.
- Les règles de la base n'ouvrent que cette clé :

```json
{ "rules": { "<clé>": { ".read": true, ".write": true } } }
```

- Chaque écriture passe d'abord par une file gardée sur le téléphone : sans réseau rien n'est perdu,
  tout part dès que la connexion revient. Les changements de l'autre arrivent en direct.

Ouverte comme artefact Claude, l'appli utilise toujours la base de l'artefact. Sans adresse Firebase
ni clé, elle passe en mode local et garde tout sur le téléphone.
