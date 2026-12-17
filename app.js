(() => {
  'use strict';
  const content = window.SURPRISE_CONTENT || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const steps = [...document.querySelectorAll('[data-step]')];
  const stepNames = steps.map(step => step.dataset.step);
  const progressLabel = $('#progress-label');
  const progressBars = [...$('#progress-track').children];
  const typedIntro = $('#typed-intro');
  const beginButton = $('#begin-surprise');
  const familyForm = $('#family-riddle-form');
  const familyAnswer = $('#family-answer');
  const riddleFeedback = $('#riddle-feedback');
  const audio = new Audio();
  const audioDock = $('#audio-dock');
  const audioToggle = $('#audio-toggle');
  const audioLabel = $('#audio-label');
  const audioState = $('#audio-state');
  const liveMessage = $('#live-message');
  let currentTrack = null;
  let countdownTimer = null;
  let typingTimer = null;
  let animationFrame = 0;
  let galaxyActive = false;
  let familyUnlocked = false;
  try { familyUnlocked = sessionStorage.getItem('hbd-family-unlocked') === '1'; } catch (error) {}

  function announce(message) {
    liveMessage.textContent = message;
  }

  function currentStepFromUrl() {
    const requested = decodeURIComponent(location.hash.slice(1));
    return stepNames.includes(requested) ? requested : 'accueil';
  }

  function showStep(name, push = true) {
    if (!stepNames.includes(name)) name = 'accueil';
    if (name === 'famille' && !familyUnlocked) {
      name = 'enigme';
      if (location.hash !== '#enigme') history.replaceState({ step: name }, '', '#enigme');
    }
    clearTimeout(countdownTimer);
    countdownTimer = null;
    steps.forEach(section => {
      const active = section.dataset.step === name;
      section.hidden = !active;
      section.setAttribute('aria-hidden', String(!active));
    });
    const mainStep = name === 'compte-a-rebours' ? 'accueil' : name;
    const progressIndex = ['accueil', 'galaxie', 'message', 'enigme', 'famille'].indexOf(mainStep);
    progressLabel.textContent = `Étape ${progressIndex + 1} sur 5`;
    progressBars.forEach((bar, i) => {
      bar.classList.toggle('is-current', i === progressIndex);
      bar.classList.toggle('is-done', i < progressIndex);
    });
    document.body.dataset.step = name;
    if (push && location.hash !== `#${name}`) history.pushState({ step: name }, '', `#${name}`);
    galaxyActive = name === 'galaxie';
    document.dispatchEvent(new CustomEvent('story:step', { detail: { step: name } }));
    if (name === 'accueil') startTyping();
    else clearTimeout(typingTimer);
    if (name === 'message') $('#poem-scroll').scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startTyping() {
    clearTimeout(typingTimer);
    const text = content.opening?.typedText || '';
    typedIntro.textContent = '';
    beginButton.disabled = true;
    let index = 0;
    const typeNext = () => {
      if (document.body.dataset.step !== 'accueil') return;
      if (index >= text.length) {
        beginButton.disabled = false;
        return;
      }
      typedIntro.textContent += text[index++];
      const char = text[index - 1];
      const delay = char === '\n' ? 180 : /[.!?…]/.test(char) ? 220 : 28;
      typingTimer = setTimeout(typeNext, delay);
    };
    typingTimer = setTimeout(typeNext, 450);
  }

  function updateAudioButton() {
    const playing = !audio.paused && !audio.ended;
    audioToggle.setAttribute('aria-pressed', String(playing));
    audioToggle.setAttribute('aria-label', playing ? 'Mettre la musique en pause' : 'Reprendre la musique');
    audioState.textContent = playing ? 'Ⅱ' : '▶';
  }

  function playTrack(key) {
    const track = content.songs?.[key];
    if (!track?.src) return;
    if (currentTrack !== key) {
      audio.pause();
      audio.src = track.src;
      audio.load();
      currentTrack = key;
      audioLabel.textContent = track.title || 'Musique';
    }
    audioDock.hidden = false;
    const playback = audio.play();
    updateAudioButton();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(() => {
        updateAudioButton();
        announce('La lecture audio n’a pas démarré. Appuie sur le bouton musique pour réessayer.');
      });
    }
  }

  function startCountdown() {
    showStep('compte-a-rebours');
    const number = $('#countdown-number');
    let value = 3;
    number.textContent = String(value);
    const tick = () => {
      value -= 1;
      if (value <= 0) {
        number.textContent = '♥';
        countdownTimer = setTimeout(() => showStep('galaxie'), 500);
        return;
      }
      number.textContent = String(value);
      countdownTimer = setTimeout(tick, 850);
    };
    countdownTimer = setTimeout(tick, 850);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-go]');
    if (!button) return;
    const destination = button.dataset.go;
    const track = button.dataset.track;
    if (track) playTrack(track);
    if (destination === 'compte-a-rebours') {
      // Démarrer au premier geste afin que les navigateurs mobiles autorisent le son.
      playTrack('galaxie');
      startCountdown();
    } else {
      showStep(destination);
    }
  });

  familyForm.addEventListener('submit', event => {
    event.preventDefault();
    const answer = familyAnswer.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const accepted = ['52', '52ans', 'cinquantedeux', 'cinquantedeuxans'];
    if (!accepted.includes(answer)) {
      riddleFeedback.dataset.state = 'error';
      riddleFeedback.textContent = 'Ce n’est pas encore la bonne réponse. Réessaie !';
      const card = $('#riddle-card');
      card.classList.remove('is-shaking');
      void card.offsetWidth;
      card.classList.add('is-shaking');
      familyAnswer.select();
      return;
    }
    familyUnlocked = true;
    try { sessionStorage.setItem('hbd-family-unlocked', '1'); } catch (error) {}
    riddleFeedback.dataset.state = 'success';
    riddleFeedback.textContent = 'Bravo ! La dernière page s’ouvre…';
    $('#unlock-family').disabled = true;
    playTrack('famille');
    countdownTimer = setTimeout(() => showStep('famille'), 650);
  });

  window.addEventListener('popstate', () => showStep(currentStepFromUrl(), false));
  window.addEventListener('hashchange', () => {
    const requested = currentStepFromUrl();
    if (document.body.dataset.step !== requested) showStep(requested, false);
  });
  audioToggle.addEventListener('click', () => {
    if (!currentTrack) return;
    if (audio.paused) {
      const playback = audio.play();
      if (playback?.catch) playback.catch(() => announce('Impossible de reprendre la musique.'));
    } else audio.pause();
    updateAudioButton();
  });
  audio.addEventListener('play', updateAudioButton);
  audio.addEventListener('pause', updateAudioButton);
  audio.addEventListener('ended', updateAudioButton);
  audio.addEventListener('error', () => announce('Ce fichier audio ne peut pas être lu.'));

  const openingPhoto = $('#opening-photo');
  if (content.opening?.photo) openingPhoto.src = content.opening.photo;
  if (content.opening?.photoAlt) openingPhoto.alt = content.opening.photoAlt;
  beginButton.textContent = `${content.opening?.button || 'Découvre ta surprise'} `;
  beginButton.insertAdjacentHTML('beforeend', '<span aria-hidden="true">→</span>');

  const poemTitle = content.poem?.title;
  if (poemTitle) $('#poem-title').textContent = poemTitle;
  if (content.poem?.signature) $('.poem-signature strong').textContent = content.poem.signature;
  fetch(content.poem?.src || 'assets/poems/maman-52-ans.txt')
    .then(response => {
      if (!response.ok) throw new Error('Poème introuvable');
      return response.text();
    })
    .then(text => { $('#poem-copy').textContent = text; })
    .catch(() => { $('#poem-copy').textContent = 'Le poème n’a pas pu être chargé. Réessaie avec une connexion active.'; });

  const familyGallery = $('#family-gallery');
  (content.family?.photos || []).forEach((src, index) => {
    const figure = document.createElement('figure');
    figure.className = `family-photo family-photo-${index + 1}`;
    const image = document.createElement('img');
    image.src = src;
    image.alt = `Portrait souvenir ${index + 1}`;
    image.loading = 'lazy';
    image.decoding = 'async';
    figure.append(image);
    familyGallery.append(figure);
  });

  // Initialiser la scène d'origine, uniquement pendant son étape pour économiser la batterie.
  function initMemoryGalaxy() {
    const host = $('#galaxy-container');
    if (!host || !window.THREE) return;
    const THREE = window.THREE;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 80);
    camera.position.set(0, 1.0, 7.4);
    camera.lookAt(0, 0.12, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(1, 1);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.append(renderer.domElement);

    const starCount = window.innerWidth < 600 ? 1600 : 2800;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [[1,.76,.49],[1,.42,.64],[.61,.73,1]];
    for (let i = 0; i < starCount; i++) {
      const radius = .25 + Math.random() * 4.2;
      const arm = i % 3;
      const angle = arm * Math.PI * 2 / 3 + radius * 1.15 + (Math.random() - .5) * .48;
      positions[i*3] = Math.cos(angle) * radius;
      positions[i*3+1] = (Math.random() - .5) * (.12 + radius * .035);
      positions[i*3+2] = Math.sin(angle) * radius;
      const intensity = .5 + Math.random() * .5;
      colors[i*3] = palette[arm][0] * intensity;
      colors[i*3+1] = palette[arm][1] * intensity;
      colors[i*3+2] = palette[arm][2] * intensity;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const galaxy = new THREE.Points(starGeometry, new THREE.PointsMaterial({ size: .022, vertexColors: true, transparent: true, opacity: .9, depthWrite: false }));
    scene.add(galaxy);

    const titleCanvas = document.createElement('canvas');
    titleCanvas.width = 420; titleCanvas.height = 170;
    const titleContext = titleCanvas.getContext('2d', { willReadFrequently: true });
    titleContext.font = '700 112px Arial, sans-serif';
    titleContext.textAlign = 'center'; titleContext.textBaseline = 'middle';
    titleContext.fillStyle = '#fff'; titleContext.fillText('HBD', 210, 88);
    const pixels = titleContext.getImageData(0, 0, titleCanvas.width, titleCanvas.height).data;
    const titlePoints = [];
    for (let y = 0; y < titleCanvas.height; y += 4) for (let x = 0; x < titleCanvas.width; x += 4) {
      if (pixels[(y * titleCanvas.width + x) * 4 + 3] > 100) titlePoints.push((x - 210) * .009, (85 - y) * .009 + 1.03, (Math.random() - .5) * .12);
    }
    const titleGeometry = new THREE.BufferGeometry();
    titleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(titlePoints, 3));
    const titleStars = new THREE.Points(titleGeometry, new THREE.PointsMaterial({ color: 0xffd487, size: .034, transparent: true, opacity: .98 }));
    scene.add(titleStars);

    const heartPositions = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      const t = Math.random() * Math.PI * 2, fill = Math.sqrt(Math.random());
      heartPositions[i*3] = 16 * Math.pow(Math.sin(t), 3) * fill * .043;
      heartPositions[i*3+1] = (13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)) * fill * .043 - .38;
      heartPositions[i*3+2] = (Math.random() - .5) * .22;
    }
    const heartGeometry = new THREE.BufferGeometry();
    heartGeometry.setAttribute('position', new THREE.BufferAttribute(heartPositions, 3));
    const heart = new THREE.Points(heartGeometry, new THREE.PointsMaterial({ color: 0xff6eaa, size: .027, transparent: true, opacity: .86, depthWrite: false }));
    scene.add(heart);

    const photoGroup = new THREE.Group();
    const loader = new THREE.TextureLoader();
    (content.photos || []).slice(0, 6).forEach((photo, index, all) => {
      loader.load(photo.src, texture => {
        const aspect = (texture.image?.width || 1) / (texture.image?.height || 1);
        const height = .72;
        const width = Math.min(.7, Math.max(.32, height * aspect));
        const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, color: 0xffffff });
        const frame = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
        const angle = index / all.length * Math.PI * 2;
        frame.position.set(Math.cos(angle) * 2.1, -.3 + Math.sin(index * 1.25) * .12, Math.sin(angle) * 2.1);
        frame.rotation.y = -angle + Math.PI / 2;
        photoGroup.add(frame);
      }, undefined, () => {});
    });
    scene.add(photoGroup);

    let running = false;
    const render = () => {
      if (!running || document.hidden || !galaxyActive) return;
      animationFrame = requestAnimationFrame(render);
      if (!reducedMotion) {
        galaxy.rotation.y += .0012;
        titleStars.rotation.y += .0017;
        photoGroup.rotation.y += .0013;
        heart.scale.setScalar(1 + Math.sin(performance.now() * .0018) * .055);
        heart.rotation.y += .0018;
      }
      renderer.render(scene, camera);
    };
    const start = () => {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height; camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      running = true;
      render();
      $('#galaxy-scene').classList.add('is-ready');
    };
    const stop = () => { running = false; cancelAnimationFrame(animationFrame); };
    const observer = new ResizeObserver(() => { if (galaxyActive) start(); });
    observer.observe(host);
    document.addEventListener('story:step', event => event.detail.step === 'galaxie' ? start() : stop());
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : (galaxyActive && start()));
    if (galaxyActive) start();
  }

  if (window.THREE) initMemoryGalaxy();
  else window.addEventListener('load', initMemoryGalaxy, { once: true });
  showStep(currentStepFromUrl(), false);
})();
