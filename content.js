/*
  CONFIGURATION DES SOUVENIRS
  Les chemins indiqués dans MEDIA_GUIDE.md correspondent aux dossiers du dépôt.
  Ajoute les fichiers dans leurs dossiers, puis indique leur chemin ici.
  Laisser les listes vides jusqu'à ce que les vrais médias soient prêts.
*/
window.SURPRISE_CONTENT = {
  // Photos de la scène 3D et de la galerie. Ex.: { src: 'assets/photos/galaxie/photo-01.jpg', title: 'Titre', caption: 'Souvenir', alt: 'Description' }
  photos: [],

  // Playlist de la page actuelle. Ex.: { src: 'assets/audio/galaxie/chanson-galaxie.mp3', title: 'Titre', note: 'Petit mot' }
  songs: [],

  // Poèmes visibles sur le site actuel. Les textes restent à fournir.
  poems: [],

  // Emplacements prévus pour le futur parcours en plusieurs étapes.
  journey: {
    opening: {
      photo: '',
      text: '',
      handwritingFont: ''
    },
    galaxy: {
      song: ''
    },
    message: {
      text: '',
      song: ''
    },
    family: {
      photo: '',
      song: ''
    }
  }
};
