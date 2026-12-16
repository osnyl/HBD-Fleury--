# Un cadeau pour toi

Site statique en français, conçu pour une surprise d’anniversaire à découvrir sur téléphone. La scène centrale reprend l’univers 3D du projet d’origine : galaxie de particules, HBD lumineux, cœur pulsant et photos facultatives en orbite.

## Fichiers principaux

- `index.html` : structure de la page actuelle.
- `style.css` : apparence responsive et styles de la galaxie.
- `app.js` : affichage des contenus, commandes audio et scène 3D.
- `content.js` : contenus du site et emplacements prévus pour le futur parcours en plusieurs étapes.
- `PROJECT_BRIEF.md` : intention complète et notes de passation.
- `MEDIA_GUIDE.md` : où déposer les fichiers et comment les relier.

## Dossiers pour les médias

```text
assets/
├── photos/
│   ├── ouverture/   # photo de la première scène
│   ├── galaxie/     # photos qui tournent autour de la scène 3D
│   └── famille/     # photo finale de la mère, de la sœur et d’Osnyl
├── audio/
│   ├── galaxie/     # chanson de la surprise 3D
│   ├── message/     # chanson du message dans son cadre
│   └── famille/     # chanson de la photo finale
└── poems/           # textes ou poèmes à conserver comme fichiers
```

Dépose les photos et chansons dans le dossier correspondant. Pour savoir comment les nommer et les relier dans `content.js`, suis le [guide des médias](MEDIA_GUIDE.md).

## Ajouter des contenus à la page actuelle

La page actuelle lit ses photos, chansons et poèmes dans `content.js`. Un fichier déposé dans `assets/` n’apparaît pas tout seul ; son chemin doit aussi être inscrit dans la configuration. Le guide contient des exemples prêts à adapter.

Les champs `journey.opening`, `journey.galaxy`, `journey.message` et `journey.family` préparent la structure du futur parcours. Les étapes en plusieurs pages ou scènes ne sont pas encore reliées à l’interface. Le parcours sera ajusté après examen d’un premier rendu.

## Tester localement

À la racine du dépôt, lance `python3 -m http.server 8000` et ouvre `http://localhost:8000`. Aucun outil de compilation n’est nécessaire.
