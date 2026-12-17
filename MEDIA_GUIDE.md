# Médias du site

Les médias sont rangés dans `assets/` par scène. Les chemins utilisés sont inscrits dans `content.js`.

## Photos présentes

Les originaux JPG sont conservés. Le site utilise des copies WebP plus légères pour accélérer le chargement sur téléphone.

| Usage | Fichiers utilisés |
| --- | --- |
| Photo d’ouverture | `assets/photos/ouverture/photo-ouverture.webp` |
| Photos en orbite dans la scène 3D | `assets/photos/galaxie/photo-01.webp` à `photo-03.webp` |
| Portraits classés dans le dossier famille | `assets/photos/famille/photo-famille-02.webp` et `photo-famille.webp` |

La scène finale montre trois portraits individuels : la photo d’ouverture et les deux images du dossier famille. Aucune photo de groupe réunissant la mère, la sœur et Osnyl n’a été fournie. Les identités ne sont pas attribuées aux portraits.

Pour ajouter des images, place les originaux JPG ou WebP dans le dossier correspondant et inscris leur chemin dans `content.js`.

## Chansons présentes

Les fichiers fournis sont des pistes AAC dans un conteneur M4A. Leur extension a été corrigée en `.m4a` pour correspondre à leur format réel; le contenu audio n’a pas été réencodé.

| Scène | Fichier |
| --- | --- |
| Surprise 3D | `assets/audio/galaxie/chanson-galaxie.m4a` |
| Poème dans son cadre | `assets/audio/message/chanson-message.m4a` |
| Conclusion famille | `assets/audio/famille/chanson-famille.m4a` |

La musique démarre après une action de la personne. Une commande permet de mettre la musique en pause ou de la reprendre.

## Poème et devinette

Le poème est conservé dans `assets/poems/maman-52-ans.txt`. Il s’affiche dans une scène dédiée, avec la signature centrée « Joyeux anniversaire pour tes 52 ans ! » au bas du cadre.

Après le poème, l’énigme « Dans 22 ans, j’aurai le double de l’âge que j’avais il y a 15 ans » verrouille la scène famille. Il faut répondre `52`; `52 ans` et « cinquante-deux » sont aussi acceptés. C’est un verrou ludique côté navigateur, pas une protection de sécurité.

Les étapes, textes, chemins photo et pistes audio sont centralisés dans `content.js`; `index.html`, `app.js` et `style.css` mettent en place la navigation et le rendu.
