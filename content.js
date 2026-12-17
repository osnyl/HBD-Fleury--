/* Contenus personnels, associés aux étapes de la surprise. */
window.SURPRISE_CONTENT = {
  // Déverrouillage à minuit le jour de l’anniversaire (heure de Paris, UTC+1).
  unlockAt: '2026-12-18T00:00:00+01:00',
  // Aperçu temporaire demandé : mettre à 0 pour rétablir l’attente jusqu’au jour anniversaire.
  previewCountdownSeconds: 3,
  opening: {
    photo: 'assets/photos/ouverture/photo-ouverture.webp',
    photoAlt: 'Portrait pour ouvrir la surprise',
    // Extrait verbatim du poème fourni par Osnyl, révélé avec un effet d’écriture.
    typedText: 'Joyeux anniversaire, maman ❤️\n\nMaman…\n\nIl y a des femmes qui donnent la vie,\nEt puis il y a celles qui consacrent leur vie à faire grandir leurs enfants.\nToi, tu fais partie de ces femmes rares',
    button: 'Découvre ta surprise'
  },
  photos: [
    { src: 'assets/photos/ouverture/photo-ouverture.webp', alt: 'Portrait souvenir' },
    { src: 'assets/photos/galaxie/photo-01.webp', alt: 'Portrait avec foulard bleu' },
    { src: 'assets/photos/galaxie/photo-02.webp', alt: 'Portrait dans une église' },
    { src: 'assets/photos/galaxie/photo-03.webp', alt: 'Portrait dans un jardin' },
    { src: 'assets/photos/famille/photo-famille-02.webp', alt: 'Portrait souvenir' },
    { src: 'assets/photos/famille/photo-famille.webp', alt: 'Selfie souvenir' }
  ],
  songs: {
    galaxie: { src: 'assets/audio/galaxie/chanson-galaxie.m4a', title: 'La chanson de la surprise' },
    message: { src: 'assets/audio/message/chanson-message.m4a', title: 'La chanson du poème' },
    compteARebours: { src: 'assets/audio/chanson_compte a rebours.mp3', title: 'La chanson du compte à rebours' },
    famille: { src: 'assets/audio/famille/chanson-famille.m4a', title: 'La chanson de la famille' }
  },
  poem: {
    src: 'assets/poems/maman-52-ans.txt',
    title: '🌹 Maman, mon premier amour, ma plus grande force',
    signature: 'Joyeux anniversaire pour tes 52 ans !'
  },
  family: {
    // Présentés comme des portraits séparés en attendant une vraie photo de groupe.
    photos: [
      'assets/photos/ouverture/photo-ouverture.webp',
      'assets/photos/famille/photo-famille-02.webp',
      'assets/photos/famille/photo-famille.webp'
    ]
  }
};
