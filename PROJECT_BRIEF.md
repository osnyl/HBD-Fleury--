# Brief du projet — surprise d’anniversaire en famille

> Document de passation pour reprendre le projet avec un autre assistant ou développeur. Il décrit l’intention et les prochaines étapes ; il ne constitue pas une demande de modifier le site immédiatement.

## Intention

Créer une surprise personnelle et émouvante pour la mère d’Osnyl, pensée en priorité pour un téléphone. L’expérience doit se découvrir progressivement, comme une petite histoire interactive. Le rendu doit être beau, doux et généreux, avec de l’espace : les scènes 3D et les photos ne doivent pas paraître compactes ou surchargées.

Le but est de partir d’un premier rendu, de le regarder ensemble, puis de le modifier selon les retours. Les choix visuels ou de navigation qui ne sont pas encore arrêtés doivent rester faciles à changer.

## Parcours envisagé

### 1. Accueil — photo et texte qui s’écrit

- Au premier chargement du lien, afficher une photo en grand.
- Faire apparaître le texte d’introduction progressivement, comme s’il s’écrivait à l’écran.
- Utiliser une police cursive / manuscrite. Osnyl fournira le texte et une référence de style ou de police.
- En bas, afficher un bouton du type **« Découvre ta surprise »**.
- Le texte à révéler sera préparé à l’avance à partir des mots d’Osnyl ; ne pas inventer son message à la place de l’auteur.

### 2. Transition et compte à rebours

- Après l’appui sur le bouton, proposer éventuellement un court compte à rebours juste avant la scène 3D.
- La présence, la durée, le style et la possibilité de passer le compte à rebours restent à valider en regardant le rendu.

### 3. Scène 3D — la surprise

- Faire apparaître la création 3D d’anniversaire déjà réalisée par Osnyl dans l’ancien site : une galaxie / univers de particules en mouvement, le cœur lumineux et l’esprit de fête de cette scène.
- Ne pas remplacer cette création par un globe terrestre générique.
- Prévoir la chanson choisie pour cette étape.
- Faire tourner ou orbiter les photos dans la scène, avec des émojis et de petites animations, tout en gardant les éléments lisibles, espacés et fluides.
- Le mouvement doit être adapté aux téléphones et ne pas nuire à la fluidité. Prévoir une expérience réduisant les mouvements si la préférence d’accessibilité de l’appareil le demande.
- Le nombre et le comportement précis des photos, émojis et effets seront ajustés après le premier aperçu.

### 4. Scène du message

- Un bouton depuis la scène 3D mène à une autre étape / page.
- Afficher un texte dans un cadre soigné, agréable à lire, accompagné de la chanson associée à cette scène.
- Le texte et le morceau seront fournis par Osnyl.

### 5. Scène de famille — conclusion

- Un autre bouton mène à la dernière étape.
- Mettre en valeur une photo réunissant la mère d’Osnyl, sa sœur et Osnyl, afin de représenter leur petite famille.
- Accompagner cette scène de la chanson choisie pour elle.
- Une phrase de clôture peut être proposée ensuite, mais elle devra être approuvée par Osnyl.

## Principes d’expérience à conserver

- Le premier clic de la personne déclenche la lecture audio ; ne pas compter sur la lecture automatique avant interaction, car les navigateurs mobiles peuvent la bloquer.
- Prévoir une commande discrète pour mettre en pause / reprendre la musique.
- Garder une navigation évidente entre les étapes. Un indicateur de progression et un moyen de revenir en arrière sont des suggestions à examiner, pas encore des décisions.
- Ne pas multiplier les animations au point de distraire de l’affection du message ou de rendre la page fatigante.
- Concevoir pour les petits écrans, avec des commandes faciles à toucher et des textes lisibles.
- Construire un premier rendu puis itérer avec Osnyl : l’architecture (pages séparées ou scènes dans une expérience continue), la durée du compte à rebours, les transitions et les détails visuels restent ouverts.

## Éléments qu’Osnyl fournira ou choisira

- Texte exact de l’accueil.
- Référence de police cursive ou exemple de texte manuscrit souhaité.
- Photo d’ouverture.
- Photos à faire tourner dans la scène 3D.
- Texte pour le cadre de message.
- Photo familiale réunissant sa mère, sa sœur et lui.
- Une chanson par étape, avec les fichiers audio correspondants.
- Émojis, mots ou petits détails personnels à intégrer, s’il le souhaite.

## État du dépôt au moment de cette note

- Dépôt GitHub : [osnyl/HBD-Fleury--](https://github.com/osnyl/HBD-Fleury--)
- Site public : <https://osnyl.github.io/HBD-Fleury--/>
- La base actuelle comprend une page responsive, des sections de contenu, une galaxie 3D avec particules, HBD lumineux et cœur pulsant. Les photos, chansons et poèmes personnels ne sont pas encore configurés dans cette base.
- La scène 3D actuelle n’est pas encore intégrée au parcours en plusieurs étapes décrit dans ce brief.
- Le prochain travail sera de présenter un premier rendu de ce parcours et de le revoir avec Osnyl avant de décider des détails.
- Ce brief est une spécification de produit en langage naturel. Ne pas commencer de modifications supplémentaires du site sans s’appuyer sur les prochaines instructions d’Osnyl.
