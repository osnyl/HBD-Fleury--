# Surprise d’anniversaire — 52 ans

Site statique en français, pensé d’abord pour le téléphone. Il présente une histoire interactive en quatre scènes principales, avec un court compte à rebours entre l’accueil et la scène 3D.

## Parcours

1. Photo d’ouverture et extrait du poème qui s’écrit à l’écran.
2. Compte à rebours de trois secondes, que l’on peut passer.
3. Galaxie originale en particules avec HBD, cœur lumineux et photos en orbite.
4. Poème complet dans un cadre avec une grande signature, puis conclusion avec les portraits de famille.

La musique est associée à la scène 3D, au poème et à la conclusion. Chaque lecture démarre après une action de la personne pour respecter les règles audio des navigateurs mobiles. Les commandes permettent de mettre en pause ou de reprendre.

## Fichiers principaux

- `index.html` : les écrans de l’expérience et leurs commandes.
- `style.css` : l’apparence responsive.
- `app.js` : la navigation, l’effet d’écriture, le compte à rebours, l’audio et la scène 3D.
- `content.js` : les photos, chansons et textes utilisés.
- `PROJECT_BRIEF.md` : chronologie et décisions de passation.
- `MEDIA_GUIDE.md` : emplacement et format des médias.

## Médias

```text
assets/
├── photos/
│   ├── ouverture/   # photo de la première scène
│   ├── galaxie/     # photos qui tournent autour de la scène 3D
│   └── famille/     # portraits individuels de la dernière scène
├── audio/
│   ├── galaxie/     # chanson de la surprise 3D
│   ├── message/     # chanson du poème
│   └── famille/     # chanson de conclusion
└── poems/           # poèmes ou textes
```

Ajoute les chemins dans `content.js` pour afficher de nouveaux médias. Les noms de fichier sans espaces facilitent le déploiement. Les originaux photo JPG restent conservés; les versions WebP servent à alléger les pages.

La dernière scène présente actuellement trois portraits individuels. Aucune photo de groupe réunissant la mère, la sœur et Osnyl n’a été déposée; les personnes représentées sur les portraits n’ont pas encore été identifiées.

## Tester localement

À la racine du dépôt, lance `python3 -m http.server 8000` puis ouvre `http://localhost:8000`. Aucun outil de compilation n’est nécessaire.
