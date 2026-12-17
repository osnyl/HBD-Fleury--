# HBD Mamounette

Site statique public en français, pensé d’abord pour le téléphone. Il présente une histoire interactive en sept scènes principales, avec un compte à rebours jusqu’à l’ouverture du cadeau.

## Parcours

1. Photo d’ouverture et extrait du poème qui s’écrit à l’écran.
2. Compte à rebours en heures, minutes et secondes jusqu’au 18 décembre 2026 à minuit, heure de Paris (UTC+1). L’accès aux autres scènes reste verrouillé avant l’heure; la chanson du poème accompagne l’attente. La page « Tu es prête ? » joue la chanson dédiée pendant le compte à rebours de trois secondes, puis ouvre la galaxie.
3. Galaxie originale en particules avec HBD, cœur lumineux et photos en orbite.
4. Poème complet sur une page ouverte, décorée aux coins; le défilement de page permet de lire la suite, avec une grande signature.
5. Devinette dont la bonne réponse — 52 — déverrouille la scène famille et lance sa chanson.
6. Après les photos de famille, une question décorée propose Osnyl, Marie Christia ou « Nous deux » : Marie Christia et « Nous deux » s’échappent, tandis qu’Osnyl ouvre la conclusion. Le bouton « Revoir la surprise » a été retiré de cette scène.
7. Écran final complice avec le rappel de l’achat du PC, puis la signature manuscrite « HBD Mamounette » tout à la fin — jamais sur la photo.

La devinette et la question finale sont des jeux, pas des protections pour du contenu confidentiel. Les chansons démarrent après une action de la personne, conformément aux règles des navigateurs mobiles, et passent sans étiquette ni commande musicale visible.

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

La scène famille montre actuellement trois portraits individuels. Aucune photo de groupe réunissant la mère, la sœur et Osnyl n’a été déposée; les personnes représentées n’ont pas encore été identifiées.

## Tester localement

À la racine du dépôt, lance `python3 -m http.server 8000` puis ouvre `http://localhost:8000`. Aucun outil de compilation n’est nécessaire.
