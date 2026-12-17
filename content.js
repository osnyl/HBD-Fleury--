/*
  Contenus personnalisés du site.
  Les originaux photo JPG restent conservés dans assets/photos/ ; les versions WebP
  ci-dessous sont plus légères pour le chargement sur téléphone.
*/
window.SURPRISE_CONTENT = {
  // Photos affichées dans l’album et en orbite autour de la galaxie.
  photos: [
    {
      src: 'assets/photos/ouverture/photo-ouverture.webp',
      title: 'Un sourire qui nous guide',
      caption: 'Un souvenir à garder près du cœur.',
      alt: 'Portrait à l’extérieur'
    },
    {
      src: 'assets/photos/galaxie/photo-01.webp',
      title: 'Un moment précieux',
      caption: 'Un joli souvenir en famille.',
      alt: 'Portrait avec un foulard bleu'
    },
    {
      src: 'assets/photos/galaxie/photo-02.webp',
      title: 'Un instant de recueillement',
      caption: 'Un souvenir plein de douceur.',
      alt: 'Portrait dans une église'
    },
    {
      src: 'assets/photos/galaxie/photo-03.webp',
      title: 'Au jardin',
      caption: 'Une belle journée dehors.',
      alt: 'Portrait dans un jardin fleuri'
    },
    {
      src: 'assets/photos/famille/photo-famille-02.webp',
      title: 'Un beau portrait',
      caption: 'Un visage cher à la famille.',
      alt: 'Portrait souvenir'
    },
    {
      src: 'assets/photos/famille/photo-famille.webp',
      title: 'Un souvenir à garder',
      caption: 'Avec tout notre amour.',
      alt: 'Portrait en selfie'
    }
  ],

  // Les fichiers fournis sont des pistes AAC dans un conteneur M4A.
  songs: [
    {
      src: 'assets/audio/galaxie/chanson-galaxie.m4a',
      title: 'La chanson de la surprise',
      note: 'Pour accompagner la galaxie et ses souvenirs.'
    },
    {
      src: 'assets/audio/message/chanson-message.m4a',
      title: 'La chanson du poème',
      note: 'À écouter en découvrant les mots du cœur.'
    },
    {
      src: 'assets/audio/famille/chanson-famille.m4a',
      title: 'La chanson de la famille',
      note: 'Pour la dernière étape de la surprise.'
    }
  ],

  poems: [
    {
      src: 'assets/poems/maman-52-ans.txt',
      title: '🌹 Maman, mon premier amour, ma plus grande force',
      excerpt: 'Un poème d’amour, de gratitude et de fierté, écrit pour tes 52 ans.',
      signature: 'Joyeux anniversaire pour tes 52 ans !'
    }
  ],

  // Préparation du futur parcours en plusieurs étapes.
  journey: {
    opening: {
      photo: 'assets/photos/ouverture/photo-ouverture.webp',
      text: '',
      handwritingFont: ''
    },
    galaxy: {
      song: 'assets/audio/galaxie/chanson-galaxie.m4a'
    },
    message: {
      poemFile: 'assets/poems/maman-52-ans.txt',
      song: 'assets/audio/message/chanson-message.m4a'
    },
    family: {
      photos: [
        'assets/photos/ouverture/photo-ouverture.webp',
        'assets/photos/famille/photo-famille-02.webp',
        'assets/photos/famille/photo-famille.webp'
      ],
      song: 'assets/audio/famille/chanson-famille.m4a'
    }
  }
};
