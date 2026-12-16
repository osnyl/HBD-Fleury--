# Où ajouter les photos et les chansons

Les dossiers sont déjà créés dans `assets/`. Dépose simplement les fichiers dans le dossier correspondant. Utilise des noms courts, sans espaces ni accents, par exemple `photo-01.jpg` ou `chanson-message.mp3`.

## Photos

| Type de photo | Dossier | Exemple de nom |
| --- | --- | --- |
| Grande photo d’ouverture | `assets/photos/ouverture/` | `photo-ouverture.jpg` |
| Photos qui tourneront autour de la galaxie 3D | `assets/photos/galaxie/` | `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg` |
| Photo finale de ta mère, ta sœur et toi | `assets/photos/famille/` | `photo-famille.jpg` |

Formats conseillés : JPG ou WebP pour les photos. Garde les originaux en bonne qualité, mais vise des fichiers optimisés pour le web afin que la page charge vite sur téléphone.

## Chansons

| Étape | Dossier | Exemple de nom |
| --- | --- | --- |
| Scène 3D / surprise | `assets/audio/galaxie/` | `chanson-galaxie.mp3` |
| Texte dans le cadre | `assets/audio/message/` | `chanson-message.mp3` |
| Photo de famille finale | `assets/audio/famille/` | `chanson-famille.mp3` |

Le format MP3 est le choix le plus compatible avec les téléphones. Assure-toi d’avoir le droit d’utiliser et de partager les fichiers choisis. La lecture démarrera après un appui de la personne sur la page, car les navigateurs mobiles bloquent souvent la musique automatique.

## Après avoir déposé un fichier

Mettre un fichier dans son dossier ne l’affiche pas automatiquement : il faut aussi indiquer son chemin dans `content.js`. Les entrées déjà utilisées par la page actuelle sont `photos`, `songs` et `poems`. Les champs `journey.opening`, `journey.galaxy`, `journey.message` et `journey.family` préparent le futur parcours, mais celui-ci n’est pas encore câblé à l’interface.

Exemple de photo pour la scène 3D et la galerie :

```js
photos: [
  {
    src: 'assets/photos/galaxie/photo-01.jpg',
    title: 'Un beau souvenir',
    caption: 'Un petit moment ensemble.',
    alt: 'Description de ce que montre la photo'
  }
]
```

Exemple de chanson pour la liste actuelle :

```js
songs: [
  {
    src: 'assets/audio/galaxie/chanson-galaxie.mp3',
    title: 'Notre chanson',
    note: 'Quelques mots sur ce choix.'
  }
]
```

Les chemins sont relatifs à la racine du dépôt. Respecte exactement les majuscules et minuscules des noms. Si tu préfères ne pas éditer le fichier toi-même, tu peux déposer les médias et me dire leurs noms ; on pourra ensuite relier le tout.
