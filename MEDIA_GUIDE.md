# Médias du site

Les médias sont rangés par étape dans `assets/`. Les chemins sans espace dans les noms sont inscrits dans `content.js`.

## Photos déjà ajoutées

Les originaux JPG sont conservés. Des copies WebP plus légères sont utilisées sur le site pour accélérer le chargement sur téléphone.

| Usage | Fichier affiché |
| --- | --- |
| Photo d’ouverture | `assets/photos/ouverture/photo-ouverture.webp` |
| Images en orbite et dans l’album | `assets/photos/galaxie/photo-01.webp` à `photo-03.webp` |
| Portraits déposés dans le dossier famille | `assets/photos/famille/photo-famille.webp` et `photo-famille-02.webp` |

Les deux images du dossier famille sont des portraits séparés, pas une photo de groupe. Le montage final pourra les réunir avec la photo d’ouverture. Il faudra confirmer qui apparaît sur chaque portrait avant d’ajouter les noms.

Pour ajouter d’autres images, dépose les originaux JPG ou WebP dans le dossier voulu. Si tu ajoutes un JPG volumineux, une version WebP légère pourra être préparée pour l’affichage.

## Chansons déjà ajoutées

Les fichiers déposés sont des pistes AAC dans un conteneur M4A. Leur extension a été corrigée en `.m4a` pour correspondre à leur format réel ; leur contenu n’a pas été modifié.

| Étape | Fichier utilisé |
| --- | --- |
| Scène 3D / surprise | `assets/audio/galaxie/chanson-galaxie.m4a` |
| Poème dans le cadre | `assets/audio/message/chanson-message.m4a` |
| Scène famille | `assets/audio/famille/chanson-famille.m4a` |

Les fichiers sont présents et lisibles. La musique se lance sur interaction, car les navigateurs mobiles bloquent souvent la lecture automatique.

## Poème et configuration

Le poème est conservé dans `assets/poems/maman-52-ans.txt`. Son titre, son extrait et sa signature d’anniversaire sont configurés dans `content.js`. Le site affiche « Joyeux anniversaire pour tes 52 ans ! » en signature centrée sous le poème.

Les photos et chansons de la page actuelle sont aussi référencées dans `content.js`. Les champs `journey.opening`, `journey.galaxy`, `journey.message` et `journey.family` sont prêts pour le futur parcours en plusieurs étapes. Cette navigation n’est pas encore connectée aux boutons de la page.

Pour les photos ou chansons ajoutées plus tard, copie le chemin dans la liste `photos` ou `songs` de `content.js`. Un fichier déposé dans un dossier ne s’affiche pas automatiquement.
