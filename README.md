# Un cadeau pour toi

Petit site statique personnel en français, conçu pour présenter un album photo, une playlist et des poèmes autour d’un globe animé. Aucun framework ni outil de compilation n’est nécessaire ; les contenus sont séparés de la mise en page pour être faciles à remplacer.

## Structure

- `index.html` : sections, navigation et structure accessible de la page.
- `style.css` : identité visuelle, mise en page responsive et globe animé.
- `app.js` : affichage des souvenirs, lecture audio et fenêtres de lecture.
- `content.js` : seul fichier à modifier pour ajouter les contenus.
- `assets/photos/` : photos de l’album.
- `assets/audio/` : fichiers audio (`.mp3`, `.ogg` ou format supporté par le navigateur).
- `assets/poems/` : emplacement prévu pour les textes si on décide de les déplacer en fichiers séparés.

## Ajouter des contenus

Dans `content.js`, ajoute une entrée dans la liste correspondante. Les chemins sont relatifs à la racine du site.

```js
window.SURPRISE_CONTENT = {
  photos: [
    { src: 'assets/photos/photo-01.jpg', title: 'Un beau jour', caption: 'Notre promenade au soleil.', alt: 'Nous deux dehors' }
  ],
  songs: [
    { src: 'assets/audio/chanson-01.mp3', title: 'Notre chanson', note: 'Celle qui me fait penser à toi.' }
  ],
  poems: [
    { title: 'Pour toi', excerpt: 'Quelques mots du cœur…', text: 'Mon poème ici.\nLes retours à la ligne sont conservés.' }
  ]
};
```

Les médias précédents ont été retirés de la version de travail à la demande ; Git conserve les versions antérieures dans l’historique du dépôt.

## Lancer localement

À la racine du dossier, exécuter `python3 -m http.server 8000` puis ouvrir `http://localhost:8000`. Un serveur local est recommandé pour le test, même si cette version n’a pas de compilation.

Le globe respecte le réglage système « réduire les animations ». Les images sont chargées en différé et les fichiers audio ne sont préchargés qu’à la demande.
