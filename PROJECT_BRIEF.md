# Brief du projet — surprise d’anniversaire en famille

## Intention

Créer pour la mère d’Osnyl une surprise personnelle, émouvante et pensée d’abord pour le téléphone. Elle se découvre comme une petite histoire interactive, avec de l’espace, des commandes simples et des animations légères.

## Chronologie

1. **Accueil :** grande photo, extrait du poème qui s’écrit en police manuscrite, puis bouton « Découvre ta surprise ».
2. **Compte à rebours :** afficher les heures, minutes et secondes avant le 18 décembre 2026 à 00:00, heure de Paris (UTC+1). Le cadeau reste verrouillé jusque-là; la chanson du poème accompagne l’attente. L’heure est configurée dans `content.js` (`unlockAt`). La page « Tu es prête ? » joue `assets/audio/chanson_compte a rebours.mp3` en même temps qu’un compte à rebours de trois secondes, puis ouvre la surprise (`previewCountdownSeconds: 3`).
3. **Surprise 3D :** galaxie en particules, cœur lumineux et HBD de la création originale. Les photos tournent autour de la scène avec quelques effets festifs. La chanson démarre après l’action de la personne.
4. **Poème :** scène dédiée avec le poème dans un cadre agréable, sa chanson et la signature « Joyeux anniversaire pour tes 52 ans ! » grande et centrée au bas du cadre.
5. **Devinette / mot de passe :** poser la question « Dans 22 ans, j’aurai le double de l’âge que j’avais il y a 15 ans. Quel âge ai-je aujourd’hui ? ». La réponse attendue est 52; accepter « 52 ans » aussi. Une mauvaise réponse garde l’accès famille verrouillé.
6. **Famille :** après la bonne réponse, ouvrir la scène famille et lancer sa chanson. La photo souhaitée réunissant la mère, la sœur et Osnyl n’a pas encore été fournie; trois portraits distincts sont utilisés provisoirement. Le bouton « Revoir la surprise » n’est pas présent sur cette scène.
7. **Question finale :** après les photos, demander qui a fait le meilleur cadeau et qui elle aime le plus. Les options sont Osnyl, Marie Christia et « Nous deux »; les deux dernières s’échappent, tandis qu’Osnyl ouvre la conclusion.
8. **Conclusion :** féliciter Maman avec humour, rappeler qu’elle les aime tous les deux, proposer le retour aux photos, afficher le rappel de l’achat du PC, puis terminer par « HBD Mamounette » en toute dernière signature (pas sur la photo).

Le compte à rebours est une transition, pas un jalon de progression. L’indicateur du site compte les sept scènes principales. Le titre public de la page et de son aperçu de partage est « HBD Mamounette ». La commande audio permet de mettre en pause ou de reprendre la musique. Les animations respectent la préférence de réduction des mouvements de l’appareil.

Le verrou de la devinette est ludique et côté navigateur; il ne protège pas un contenu confidentiel contre quelqu’un qui inspecterait le code source.

## Médias disponibles et éléments restant à fournir

- Six photos individuelles sont dans `assets/photos/` : un portrait d’ouverture, trois images pour la galaxie et deux images classées dans le dossier famille.
- Trois chansons sont dans `assets/audio/`. Ce sont des pistes AAC dans des conteneurs M4A; l’extension correspond au format réel.
- Le poème original est dans `assets/poems/maman-52-ans.txt`.
- En attendant un texte d’accueil distinct, l’accueil révèle les premières lignes du poème, sans en inventer d’autres.
- Aucune photo de groupe des trois personnes n’a été fournie. Les portraits de la dernière scène ne sont pas identifiés par rôle.
- La police manuscrite actuelle est provisoire; Osnyl peut transmettre une référence différente.

## Fichiers et publication

- Dépôt : [osnyl/Maman](https://github.com/osnyl/Maman)
- Site GitHub Pages : <https://osnyl.github.io/Maman/>
- `content.js` regroupe les textes, images et pistes de chaque scène.
- `app.js` pilote l’écriture progressive, le compte à rebours, le verrou de devinette, la navigation, l’audio et la galaxie.
- `index.html` et `style.css` décrivent les scènes et leur présentation mobile.
