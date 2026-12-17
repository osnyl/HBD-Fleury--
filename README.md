# Surprise d’anniversaire — 52 ans

Site statique en français, pensé d’abord pour le téléphone. Il présente une histoire interactive en cinq scènes, avec un court compte à rebours entre l’accueil et la surprise 3D.

## Parcours

1. Photo d’ouverture et extrait du poème qui s’écrit à l’écran.
2. Question « T’es prête ? 🥰😉 » puis compte à rebours de trois secondes, annoncé par la voix française du navigateur (« Trois, deux, un »).
3. Galaxie originale en particules avec HBD, cœur lumineux et photos en orbite.
4. Poème complet sur une page ouverte, décorée aux coins; le défilement de page permet de lire la suite, avec une grande signature.
5. Devinette dont la bonne réponse — 52 — déverrouille la scène famille et lance sa chanson.

Le cadenas de la dernière étape est un jeu, pas une protection pour du contenu confidentiel. Les chansons démarrent après une action de la personne, conformément aux règles des navigateurs mobiles, et passent sans étiquette ni commande musicale visible.

## Fichiers principaux

- `index.html` : les écrans de l’expérience et leurs commandes.
- `style.css` : l’apparence responsive.
- `app.js` : la navigation, l’effet d’écriture, le décompte, le contrôle de la devinette, l’audio et la scène 3D.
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

Ajoute les chemins dans `content.js` pour afficher de nouveaux médias. Les originaux photo JPG restent conservés; les versions WebP servent à alléger les pages.

La dernière scène montre actuellement trois portraits individuels. Aucune photo de groupe réunissant la mère, la sœur et Osnyl n’a été déposée; les personnes représentées n’ont pas encore été identifiées.

## Tester localement

À la racine du dépôt, lance `python3 -m http.server 8000` puis ouvre `http://localhost:8000`. Aucun outil de compilation n’est nécessaire.
