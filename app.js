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
    const poems = Array.isArray(content.poems) ? content.poems.filter(item => item && (item.text || item.src)) : [];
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
      excerpt.textContent = safeText(poem.excerpt || (poem.text || '').slice(0, 90));
      button.append(mark, title, excerpt);
      button.addEventListener('click', async () => {
        try {
          const response = poem.text ? null : await fetch(poem.src);
          if (response && !response.ok) throw new Error('Le fichier du poème est introuvable.');
          const poemText = poem.text || await response.text();
          const article = document.createElement('article');
          article.className = 'dialog-poem';
          const label = document.createElement('p');
          label.className = 'poem-label';
          label.textContent = 'Une lettre pour Maman';
          const heading = document.createElement('h2');
          heading.className = 'poem-title';
          heading.textContent = safeText(poem.title || 'Pour toi');
          const divider = document.createElement('div');
          divider.className = 'poem-divider';
          divider.setAttribute('aria-hidden', 'true');
          const scrollArea = document.createElement('div');
          scrollArea.className = 'poem-scroll';
          const text = document.createElement('p');
          text.className = 'poem-copy';
          text.textContent = safeText(poemText);
          scrollArea.append(text);
          const signature = document.createElement('footer');
          signature.className = 'poem-signature';
          const signatureLabel = document.createElement('span');
          signatureLabel.className = 'poem-signature-label';
          signatureLabel.textContent = 'Avec tout mon amour';
          const signatureText = document.createElement('strong');
          signatureText.className = 'poem-signature-text';
          signatureText.textContent = safeText(poem.signature || 'Joyeux anniversaire !');
          signature.append(signatureLabel, signatureText);
          article.append(label, heading, divider, scrollArea, signature);
          dialog.classList.add('media-dialog-poem');
          dialogContent.replaceChildren(article);
          if (!dialog.open) dialog.showModal();
        } catch (error) {
          liveMessage.textContent = 'Impossible d’ouvrir le poème. Vérifie le fichier indiqué dans content.js.';
        }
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
  dialog.addEventListener('close', () => {
    dialogContent.replaceChildren();
    dialog.classList.remove('media-dialog-poem');
  });

  renderPhotos();
  renderSongs();
  renderPoems();
})();


// Scène 3D inspirée de l’expérience originale : une galaxie en spirale,
// un cœur qui pulse, le titre HBD et les photos fournies dans content.js.
(function initMemoryGalaxy() {
  const host = document.getElementById('galaxy-container');
  if (!host || !window.THREE) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
  camera.position.set(0, 1.25, 7.2);
  camera.lookAt(0, 0.15, 0);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(host.clientWidth, host.clientHeight);
  if ('outputEncoding' in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
  host.appendChild(renderer.domElement);

  // Trois bras spiraux, dans l’esprit de la scène d’origine, avec moins de points.
  const starCount = window.innerWidth < 600 ? 2300 : 3600;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const palette = [[1, .72, .42], [1, .38, .62], [.53, .67, 1]];
  for (let i = 0; i < starCount; i++) {
    const radius = .35 + Math.random() * 4.1;
    const arm = i % 3;
    const angle = arm * (Math.PI * 2 / 3) + radius * 1.2 + (Math.random() - .5) * .48;
    starPositions[i * 3] = Math.cos(angle) * radius;
    starPositions[i * 3 + 1] = (Math.random() - .5) * (.12 + radius * .035);
    starPositions[i * 3 + 2] = Math.sin(angle) * radius;
    const tint = palette[arm];
    const brightness = .5 + Math.random() * .5;
    starColors[i * 3] = tint[0] * brightness;
    starColors[i * 3 + 1] = tint[1] * brightness;
    starColors[i * 3 + 2] = tint[2] * brightness;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const galaxy = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .022, vertexColors: true, transparent: true, opacity: .9, depthWrite: false }));
  scene.add(galaxy);

  // HBD en poussière d’étoiles dorées.
  const textCanvas = document.createElement('canvas');
  textCanvas.width = 420; textCanvas.height = 170;
  const textContext = textCanvas.getContext('2d', { willReadFrequently: true });
  textContext.font = '700 112px Arial, sans-serif';
  textContext.textAlign = 'center';
  textContext.textBaseline = 'middle';
  textContext.fillStyle = '#fff';
  textContext.fillText('HBD', 210, 88);
  const pixels = textContext.getImageData(0, 0, textCanvas.width, textCanvas.height).data;
  const textPoints = [];
  for (let y = 0; y < textCanvas.height; y += 4) {
    for (let x = 0; x < textCanvas.width; x += 4) {
      if (pixels[(y * textCanvas.width + x) * 4 + 3] > 100) {
        textPoints.push((x - 210) * .009, (85 - y) * .009 + 1.02, (Math.random() - .5) * .12);
      }
    }
  }
  const textGeometry = new THREE.BufferGeometry();
  textGeometry.setAttribute('position', new THREE.Float32BufferAttribute(textPoints, 3));
  const titleStars = new THREE.Points(textGeometry, new THREE.PointsMaterial({ color: 0xffd487, size: .034, transparent: true, opacity: .98 }));
  scene.add(titleStars);

  // Cœur volumétrique rose, qui respire lentement.
  const heartCount = 720;
  const heartPositions = new Float32Array(heartCount * 3);
  for (let i = 0; i < heartCount; i++) {
    const t = Math.random() * Math.PI * 2;
    const fill = Math.sqrt(Math.random());
    const x = 16 * Math.pow(Math.sin(t), 3) * fill;
    const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * fill;
    heartPositions[i * 3] = x * .043;
    heartPositions[i * 3 + 1] = y * .043 - .38;
    heartPositions[i * 3 + 2] = (Math.random() - .5) * .22;
  }
  const heartGeometry = new THREE.BufferGeometry();
  heartGeometry.setAttribute('position', new THREE.BufferAttribute(heartPositions, 3));
  const heart = new THREE.Points(heartGeometry, new THREE.PointsMaterial({ color: 0xff6eaa, size: .027, transparent: true, opacity: .86, depthWrite: false }));
  scene.add(heart);

  // Petites légendes en orbite, qui relient la scène aux sections du site.
  const labelsGroup = new THREE.Group();
  ['Souvenirs', 'Chansons', 'Poèmes'].forEach((label, index, all) => {
    const canvas = document.createElement('canvas');
    canvas.width = 420; canvas.height = 100;
    const ctx = canvas.getContext('2d');
    ctx.font = '600 34px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff0db'; ctx.shadowColor = '#ff8fba'; ctx.shadowBlur = 12;
    ctx.fillText(label, 210, 50);
    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    const angle = index / all.length * Math.PI * 2;
    sprite.position.set(Math.cos(angle) * 2.65, .38, Math.sin(angle) * 2.65);
    sprite.scale.set(.95, .23, 1);
    labelsGroup.add(sprite);
  });
  scene.add(labelsGroup);

  // Photos personnelles : elles restent facultatives, ajoutées depuis content.js.
  const photosGroup = new THREE.Group();
  const photos = (window.SURPRISE_CONTENT?.photos || []).filter(photo => photo && photo.src);
  const loader = new THREE.TextureLoader();
  photos.slice(0, 8).forEach((photo, index, all) => {
    loader.load(photo.src, texture => {
      const angle = index / all.length * Math.PI * 2;
      const imageAspect = (texture.image?.width || 1) / (texture.image?.height || 1);
      const cardHeight = .76;
      const cardWidth = Math.min(.84, Math.max(.34, cardHeight * imageAspect));
      const frame = new THREE.Mesh(
        new THREE.PlaneGeometry(cardWidth, cardHeight),
        new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, color: 0xffffff })
      );
      const orbitAngle = angle;
      frame.position.set(Math.cos(orbitAngle) * 2.05, -.3 + Math.sin(index * 1.3) * .12, Math.sin(orbitAngle) * 2.05);
      frame.rotation.y = -orbitAngle + Math.PI / 2;
      photosGroup.add(frame);
    }, undefined, () => {});
  });
  scene.add(photosGroup);

  let frameId = 0;
  let running = false;
  const render = () => {
    if (!running || document.hidden) return;
    frameId = requestAnimationFrame(render);
    if (!reducedMotion) {
      galaxy.rotation.y += .0012;
      titleStars.rotation.y += .0017;
      labelsGroup.rotation.y += .0015;
      photosGroup.rotation.y += .0013;
      const pulse = 1 + Math.sin(performance.now() * .0018) * .055;
      heart.scale.setScalar(pulse);
      heart.rotation.y += .0018;
    }
    renderer.render(scene, camera);
  };
  const start = () => { if (!running) { running = true; render(); } };
  const stop = () => { running = false; cancelAnimationFrame(frameId); };
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  const resizeObserver = new ResizeObserver(() => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    renderer.render(scene, camera);
  });
  resizeObserver.observe(host);
  document.querySelector('.hero-art')?.classList.add('is-ready');
  start();
})();
