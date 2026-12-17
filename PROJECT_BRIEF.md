# Brief du projet — surprise d’anniversaire en famille

## Intention

Créer pour la mère d’Osnyl une surprise personnelle, émouvante et pensée d’abord pour le téléphone. Elle doit se découvrir comme une petite histoire interactive, avec de l’espace, des commandes simples et des animations légères.

Le rendu à revoir suit cinq étapes successives. Les détails visuels pourront être modifiés après l’aperçu.

## Chronologie à respecter

1. **Accueil :** afficher la photo choisie en grand. Le texte s’écrit progressivement en police manuscrite. Le bouton « Découvre ta surprise » lance l’étape suivante.
2. **Compte à rebours :** afficher un court décompte avant la scène 3D, avec une commande pour le passer.
3. **Surprise 3D :** reprendre la galaxie en particules, le cœur lumineux et le HBD de la création d’origine. Faire orbiter les photos avec quelques petits effets festifs, sans compacter la scène. Jouer la chanson associée après l’action de la personne.
4. **Poème :** ouvrir une étape dédiée avec le poème fourni dans un cadre agréable et sa chanson. Garder la signature « Joyeux anniversaire pour tes 52 ans ! » grande et centrée au bas du cadre.
5. **Famille :** terminer avec les photos de famille et sa chanson. L’image souhaitée est une photo réunissant la mère, la sœur et Osnyl.

Chaque étape offre un chemin clair pour revenir en arrière. La commande audio permet de mettre en pause ou de reprendre la chanson. Les animations respectent la préférence de réduction des mouvements de l’appareil.

## Médias disponibles et éléments restant à fournir

- Six photos individuelles sont dans `assets/photos/` : un portrait d’ouverture, trois images pour la galaxie et deux images classées dans le dossier famille.
- Trois chansons sont dans `assets/audio/`. Les fichiers sont des pistes AAC dans des conteneurs M4A; leur extension correspond désormais à leur format réel.
- Le poème original est dans `assets/poems/maman-52-ans.txt`.
- En attendant un texte d’accueil séparé, le site révèle les premières lignes du poème, sans en inventer d’autres.
- Les photos présentes sont des portraits distincts. Aucune photo de groupe des trois personnes n’a été fournie. La dernière scène utilise donc provisoirement trois portraits, sans attribuer d’identité ou de rôle.
- La police manuscrite actuelle est un choix provisoire; Osnyl peut transmettre une référence différente.

## Fichiers et publication

- Dépôt : [osnyl/HBD-Fleury--](https://github.com/osnyl/HBD-Fleury--)
- Site GitHub Pages : <https://osnyl.github.io/HBD-Fleury--/>
- `content.js` regroupe les textes, images et pistes de chaque étape.
- `app.js` pilote l’écriture progressive, le compte à rebours, la navigation, l’audio et la galaxie.
- `index.html` et `style.css` décrivent les cinq scènes et leur présentation mobile.
