(() => {
  'use strict';
  const content = window.SURPRISE_CONTENT || { photos: [], songs: [], poems: [] };
  const $ = (selector, root = document) => root.querySelector(selector);
  const safeText = (value) => String(value ?? '');
  const photoGrid = $('#photo-grid');
  const songList = $('#song-list');
  const poemGrid = $('#poem-grid');
  const dialog = $('#media-dialog');
  const dialogContent = $('#dialog-content');
  const liveMessage = $('#live-message');
  const menuToggle = $('.menu-toggle');
  const mainNav = $('#main-nav');
  let activeAudio = null;
  let activeButton = null;

  function addEmptyState(container, title, copy, number) {
    container.innerHTML = '';
    const card = document.createElement('article');
    card.className = 'empty-card';
    card.innerHTML = `<span class="card-number">${number} / À VENIR</span><div><h3>${title}</h3><p>${copy}</p></div>`;
    container.append(card);
  }

  function openDialog(markup) {
    dialogContent.replaceChildren();
    dialogContent.insertAdjacentHTML('afterbegin', markup);
    if (!dialog.open) dialog.showModal();
  }

  function renderPhotos() {
    const photos = Array.isArray(content.photos) ? content.photos.filter(item => item && item.src) : [];
    if (!photos.length) {
      addEmptyState(photoGrid, 'Les photos viendront ici', 'Ajoute tes images dans assets/photos et décris-les dans content.js.', '01');
      return;
    }
    photoGrid.replaceChildren();
    photos.forEach((photo, index) => {
      const card = document.createElement('article');
      card.className = 'photo-card';
      const button = document.createElement('button');
      button.className = 'photo-button';
      button.type = 'button';
      button.setAttribute('aria-label', `Agrandir la photo : ${safeText(photo.title || `Souvenir ${index + 1}`)}`);
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = safeText(photo.alt || photo.title || 'Photo souvenir');
      image.loading = 'lazy';
      image.decoding = 'async';
      button.append(image);
      button.addEventListener('click', () => {
        const expanded = document.createElement('img');
        expanded.className = 'dialog-photo';
        expanded.src = photo.src;
        expanded.alt = image.alt;
        dialogContent.replaceChildren(expanded);
        if (photo.title || photo.caption) {
          const caption = document.createElement('p');
          caption.className = 'dialog-caption';
          caption.textContent = [photo.title, photo.caption].filter(Boolean).join(' — ');
          dialogContent.append(caption);
        }
        if (!dialog.open) dialog.showModal();
      });
      const caption = document.createElement('div');
      caption.className = 'photo-caption';
      const title = document.createElement('h3');
      title.textContent = safeText(photo.title || `Souvenir ${index + 1}`);
      const description = document.createElement('p');
      description.textContent = safeText(photo.caption || '');
      caption.append(title, description);
      card.append(button, caption);
      photoGrid.append(card);
    });
  }

  function updateAudioButtons() {
    if (activeButton) {
      activeButton.setAttribute('aria-pressed', 'false');
      activeButton.textContent = '▶';
      activeButton.setAttribute('aria-label', 'Écouter la chanson');
    }
    activeAudio = null;
    activeButton = null;
  }

  function renderSongs() {
    const songs = Array.isArray(content.songs) ? content.songs.filter(item => item && item.src) : [];
    if (!songs.length) {
      addEmptyState(songList, 'Ta playlist personnelle', 'Dépose les fichiers audio dans assets/audio et ajoute leurs titres dans content.js.', '02');
      return;
    }
    songList.replaceChildren();
    songs.forEach((song, index) => {
      const row = document.createElement('article');
      row.className = 'song-card';
      const button = document.createElement('button');
      button.className = 'play-button';
      button.type = 'button';
      button.textContent = '▶';
      button.setAttribute('aria-label', `Écouter ${safeText(song.title || `Chanson ${index + 1}`)}`);
      button.setAttribute('aria-pressed', 'false');
      const audio = new Audio(song.src);
      audio.preload = 'none';
      button.addEventListener('click', async () => {
        if (activeAudio === audio && !audio.paused) {
          audio.pause();
          updateAudioButtons();
          liveMessage.textContent = 'Lecture en pause.';
          return;
        }
        if (activeAudio) activeAudio.pause();
        updateAudioButtons();
        activeAudio = audio;
        activeButton = button;
        button.textContent = 'Ⅱ';
        button.setAttribute('aria-label', `Mettre en pause ${safeText(song.title || `Chanson ${index + 1}`)}`);
        button.setAttribute('aria-pressed', 'true');
        try {
          await audio.play();
          liveMessage.textContent = `Lecture : ${safeText(song.title || `Chanson ${index + 1}`)}.`;
        } catch (error) {
          updateAudioButtons();
          liveMessage.textContent = 'Impossible de lire ce fichier audio. Vérifie son chemin.';
        }
      });
      audio.addEventListener('ended', () => { if (activeAudio === audio) updateAudioButtons(); });
      const details = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = safeText(song.title || `Chanson ${index + 1}`);
      const note = document.createElement('p');
      note.textContent = safeText(song.note || 'Une mélodie choisie avec amour.');
      details.append(title, note);
      const duration = document.createElement('span');
      duration.className = 'song-duration';
      duration.textContent = safeText(song.duration || '♫');
      row.append(button, details, duration);
      songList.append(row);
    });
  }

  function renderPoems() {
    const poems = Array.isArray(content.poems) ? content.poems.filter(item => item && item.text) : [];
    if (!poems.length) {
      addEmptyState(poemGrid, 'Les mots du cœur', 'Prépare un poème ou quelques lignes et ajoute-les à la liste poems dans content.js.', '03');
      return;
    }
    poemGrid.replaceChildren();
    poems.forEach((poem, index) => {
      const button = document.createElement('button');
      button.className = 'poem-card';
      button.type = 'button';
      button.setAttribute('aria-label', `Lire le texte : ${safeText(poem.title || `Quelques mots ${index + 1}`)}`);
      const mark = document.createElement('span');
      mark.className = 'poem-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '“';
      const title = document.createElement('h3');
      title.textContent = safeText(poem.title || `Quelques mots ${index + 1}`);
      const excerpt = document.createElement('p');
      excerpt.textContent = safeText(poem.excerpt || poem.text.slice(0, 90));
      button.append(mark, title, excerpt);
      button.addEventListener('click', () => {
        const article = document.createElement('article');
        article.className = 'dialog-poem';
        const heading = document.createElement('h2');
        heading.textContent = safeText(poem.title || 'Pour toi');
        const text = document.createElement('p');
        text.textContent = safeText(poem.text);
        article.append(heading, text);
        dialogContent.replaceChildren(article);
        if (!dialog.open) dialog.showModal();
      });
      poemGrid.append(button);
    });
  }

  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Ouvrir le menu' : 'Fermer le menu');
    mainNav.classList.toggle('is-open', !expanded);
  });
  mainNav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    }
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => dialogContent.replaceChildren());

  renderPhotos();
  renderSongs();
  renderPoems();
})();
