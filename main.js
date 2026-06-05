document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // === LOADER ===
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader?.classList.add('hidden'), 500);
  });

  // === ДАННЫЕ ===
  const services = [
    { title: '🎙️ Запись вокала', desc: 'Профессиональная запись вокальных партий с работой над дикцией, подачей и эмоциями. Идеальная акустика для любого жанра — от рэпа до оперы.', equip: ['Neumann U87', 'Rode NT-1'], price: '800 ₽/час' },
    { title: '🎸 Запись инструментов', desc: 'Многоканальная запись живых инструментов: гитары, бас, клавишные, ударные, струнные. Двойная микрофонная техника для объёмного звучания.', equip: ['Shure SM7B', 'Neve 1073 Preamp'], price: '1 500 ₽/час' },
    { title: '🎧 Подкасты и шоу', desc: 'Студийная запись разговоров, интервью и подкастов. Синхронная многодорожечная запись с шумоподавлением и профессиональным монтажом.', equip: ['Rode PodMic', 'iZotope RX'], price: '2 500 ₽/час' },
    { title: '📖 Аудиокниги', desc: 'Запись художественного и нон-фикшн контента. Редактура, выравнивание дыхания, подготовка под требования Яндекс.Книг, Литрес.', equip: ['Universal Audio 1176', 'iZotope RX'], price: '2 000 ₽/час' },
    { title: '🏢 Аренда студии', desc: 'Полный доступ к оборудованию и залу для самостоятельной работы. Идеально для продюсеров, звукорежиссёров и групп с собственным инженером.', equip: ['PC', 'SSL', 'Миди-клавиатуры', 'Полный райдер'], price: '1 000 ₽/час' },
    { 
      title: '🎛️ Сведение + Мастеринг', 
      desc: 'Финальная обработка трека: баланс, эквализация, компрессия, пространственные эффекты, Loudness под стриминговые платформы.', 
      equip: ['UA Apollo Twin X', 'FabFilter Pro-Q4', 'Ozone 12', 'Universal Audio Plugins'],
      pricing: [
        { label: 'Только сведение:', price: '3 500 ₽ / трек' },
        { label: 'Только мастеринг:', price: '2 000 ₽ / трек' },
        { label: 'Комплекс (сведение + мастер):', price: '4 500 ₽ / трек', isComplex: true }
      ]
    }
  ];

  const tracks = [ 
    { title: 'Studio Session #4', artist: 'SoundCraft', genre: 'Jazz', src: '' },
    { title: 'Bassline Theory', artist: 'Producer X', genre: 'Hip-Hop', src: 'audio/track4.mp3' },
    { title: 'Morning Talk', artist: 'Podcast Demo', genre: 'Подкаст', src: 'audio/track5.mp3' },
    { title: 'Book Chapter 1', artist: 'Voice Actor', genre: 'Озвучка', src: 'audio/track6.mp3' }
  ];

  // === ЭФФЕКТ ПЕЧАТИ ===
  const textEl = document.getElementById('typingText');
  if (textEl) {
    const textToType = textEl.textContent.trim();
    let charIndex = 0;
    textEl.textContent = '';
    const typeCursor = document.createElement('span');
    typeCursor.className = 'cursor';
    textEl.appendChild(typeCursor);

    function typeText() {
      if (charIndex < textToType.length) {
        textEl.insertBefore(document.createTextNode(textToType.charAt(charIndex)), typeCursor);
        charIndex++;
        setTimeout(typeText, 35 + Math.random() * 25);
      } else {
        setTimeout(() => typeCursor.remove(), 2500);
      }
    }
    setTimeout(typeText, 800);
  }

  // === OPTIMIZED SCROLL LOOP ===
  let scrollTicking = false;
  const scrollProgress = document.getElementById('scrollProgress');
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function onScroll() {
    if (!scrollTicking) {
      requestAnimationFrame(updateScrollState);
      scrollTicking = true;
    }
  }

  function updateScrollState() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    
    if (scrollProgress && docH > 0) scrollProgress.style.width = `${(scrollY / docH) * 100}%`;
    if (header) header.classList.toggle('scrolled', scrollY > 50);
    
    let current = '';
    sections.forEach(sec => { if (scrollY >= sec.offsetTop - 100) current = sec.id; });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
    
    scrollTicking = false;
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // === MODAL ===
  const modal = document.getElementById('serviceModal');
  const overlay = modal?.querySelector('.modal__overlay');
  const closeBtn = modal?.querySelector('.modal__close');
  const pricingContainer = document.getElementById('modal-pricing-container');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-desc');
  const equipEl = document.getElementById('modal-equip');

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.dataset.service);
      const s = services[idx];
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      if (equipEl) equipEl.innerHTML = s.equip.map(i => `<span class="modal__equip-tag">${i}</span>`).join('');
      
      if (pricingContainer) {
        pricingContainer.innerHTML = s.pricing 
          ? s.pricing.map(p => `<div class="price-row${p.isComplex ? ' highlight' : ''}"><span>${p.label}</span><strong>${p.price}</strong></div>`).join('')
          : `<div class="price-row"><span>Стоимость:</span><strong>${s.price}</strong></div>`;
      }
      modal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  };
  closeBtn?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // === AUDIO PLAYER + VISUALIZER ===
  const audio = document.getElementById('audio-source');
  const playBtn = document.getElementById('play-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const shuffleBtn = document.getElementById('shuffle-btn');
  const progressContainer = document.getElementById('progress-container');
  const progressBar = document.getElementById('progress-bar');
  const bufferBar = document.querySelector('.player__buffer');
  const playlist = document.getElementById('playlist');
  const cover = document.getElementById('playerCover');
  const trackTitle = document.getElementById('track-title');
  const trackArtist = document.getElementById('track-artist');
  const trackGenre = document.getElementById('track-genre');
  const currTimeEl = document.getElementById('current-time');
  const totalTimeEl = document.getElementById('total-time');
  const volumeSlider = document.getElementById('volume-slider');
  const canvas = document.getElementById('visualizer');
  const ctx = canvas?.getContext('2d');

  let currentTrack = 0;
  let isPlaying = false;
  let isShuffled = false;
  let audioContext, analyser, source, dataArray, animId;

  if (playlist) {
    playlist.innerHTML = tracks.map((t, i) => `<li data-idx="${i}"><div><strong>${t.title}</strong><span>${t.artist}</span></div><span class="track__badge">${t.genre}</span></li>`).join('');
  }

  const loadTrack = (idx) => {
    currentTrack = idx;
    if (audio) audio.src = tracks[idx].src;
    if (trackTitle) trackTitle.textContent = tracks[idx].title;
    if (trackArtist) trackArtist.textContent = tracks[idx].artist;
    if (trackGenre) trackGenre.textContent = tracks[idx].genre;
    
    document.querySelectorAll('.player__list li')?.forEach(li => li.classList.remove('active'));
    document.querySelector(`.player__list li[data-idx="${idx}"]`)?.classList.add('active');
    if (isPlaying) playAudio();
  };

  const playAudio = () => {
    if (!audio) return;
    audio.play().catch(() => {});
    isPlaying = true;
    if (playBtn) playBtn.textContent = '⏸';
    cover?.classList.add('playing');
    if (!audioContext) initVisualizer();
  };

  const pauseAudio = () => {
    if (!audio) return;
    audio.pause();
    isPlaying = false;
    if (playBtn) playBtn.textContent = '▶';
    cover?.classList.remove('playing');
    if (animId) cancelAnimationFrame(animId);
  };

  function initVisualizer() {
    if (audioContext || !canvas || !ctx) return;
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      source = audioContext.createMediaElementSource(audio);
      source.connect(analyser);
      analyser.connect(audioContext.destination);
      dataArray = new Uint8Array(analyser.frequencyBinCount);
      resizeCanvas();
      drawVisualizer();
    } catch (e) { console.warn('Visualizer blocked:', e); }
  }

  function drawVisualizer() {
    if (!isPlaying || !ctx || !analyser || !dataArray) return;
    animId = requestAnimationFrame(drawVisualizer);
    analyser.getByteFrequencyData(dataArray);
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barWidth = (canvas.width / dataArray.length) * 1.6;
    let x = 0;
    for (let i = 0; i < dataArray.length; i++) {
      const h = (dataArray[i] / 255) * canvas.height * 0.85;
      const g = ctx.createLinearGradient(0, canvas.height, 0, 0);
      g.addColorStop(0, '#7c8dff');
      g.addColorStop(0.5, '#a78bfa');
      g.addColorStop(1, '#38bdf8');
      ctx.fillStyle = g;
      ctx.fillRect(x, canvas.height - h, barWidth - 3, h);
      x += barWidth;
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    canvas.width = r.width * window.devicePixelRatio;
    canvas.height = r.height * window.devicePixelRatio;
    ctx?.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // === EVENT LISTENERS ===
  playBtn?.addEventListener('click', () => isPlaying ? pauseAudio() : playAudio());
  prevBtn?.addEventListener('click', () => loadTrack(currentTrack > 0 ? currentTrack - 1 : tracks.length - 1));
  nextBtn?.addEventListener('click', () => loadTrack(currentTrack < tracks.length - 1 ? currentTrack + 1 : 0));
  shuffleBtn?.addEventListener('click', () => {
    isShuffled = !isShuffled;
    shuffleBtn.style.opacity = isShuffled ? '1' : '0.6';
    showToast(isShuffled ? 'Перемешивание включено' : 'Перемешивание выключено', 'success');
  });
  document.querySelectorAll('.player__list li')?.forEach(li => li.addEventListener('click', () => loadTrack(Number(li.dataset.idx))));

  if (audio) {
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        if (progressBar) progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
        if (currTimeEl) currTimeEl.textContent = formatTime(audio.currentTime);
        if (totalTimeEl) totalTimeEl.textContent = formatTime(audio.duration);
      }
    });
    audio.addEventListener('progress', () => {
      if (audio.buffered.length > 0 && bufferBar && audio.duration) bufferBar.style.width = `${(audio.buffered.end(audio.buffered.length - 1) / audio.duration) * 100}%`;
    });
    audio.addEventListener('ended', () => {
      if (isShuffled) loadTrack(Math.floor(Math.random() * tracks.length));
      else loadTrack(currentTrack < tracks.length - 1 ? currentTrack + 1 : 0);
    });
  }

  progressContainer?.addEventListener('click', e => { if (audio?.duration) audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration; });
  volumeSlider?.addEventListener('input', e => { if (audio) audio.volume = e.target.value; });
  if (audio) audio.volume = 0.8;
  if (tracks.length) loadTrack(0);

  function formatTime(s) {
    if (!s || isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  }

  // === FILTERS ===
  document.querySelectorAll('.filter-btn')?.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn')?.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.player__list li')?.forEach(li => {
        li.style.display = (f === 'all' || li.dataset.genre.includes(f)) ? 'flex' : 'none';
      });
    });
  });

  // === SLIDER ===
  const testimonials = document.querySelectorAll('.testimonial');
  const dotsContainer = document.querySelector('.slider__dots');
  const prevSlideBtn = document.querySelector('.slider__btn.prev');
  const nextSlideBtn = document.querySelector('.slider__btn.next');
  
  if (testimonials.length > 0 && dotsContainer) {
    testimonials.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.ariaLabel = `Слайд ${i + 1}`;
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
    
    let currentSlide = 0;
    function goToSlide(idx) {
      testimonials.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.slider__dots button')?.[currentSlide]?.classList.remove('active');
      testimonials[idx]?.classList.add('active');
      document.querySelectorAll('.slider__dots button')?.[idx]?.classList.add('active');
      currentSlide = idx;
    }
    prevSlideBtn?.addEventListener('click', () => goToSlide(currentSlide > 0 ? currentSlide - 1 : testimonials.length - 1));
    nextSlideBtn?.addEventListener('click', () => goToSlide(currentSlide < testimonials.length - 1 ? currentSlide + 1 : 0));
    setInterval(() => goToSlide(currentSlide < testimonials.length - 1 ? currentSlide + 1 : 0), 6000);
  }

  // === FAQ ===
  document.querySelectorAll('.faq-item summary')?.forEach(s => s.addEventListener('click', function() {
    document.querySelectorAll('.faq-item')?.forEach(i => i !== this.parentElement && i.removeAttribute('open'));
  }));

  // === REVEAL ===
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal')?.forEach(el => revealObs.observe(el));

  // === 3D TILT FOR CARDS ===
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = (y - cy) / 15;
      const ry = (cx - x) / 15;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // === NAV ===
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger?.addEventListener('click', () => { burger.classList.toggle('active'); nav?.classList.toggle('open'); });
  nav?.querySelectorAll('.nav__link')?.forEach(link => link.addEventListener('click', () => { burger?.classList.remove('active'); nav?.classList.remove('open'); }));

  document.querySelectorAll('a[href^="#"]')?.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) window.scrollTo({ top: target.offsetTop - (header?.offsetHeight || 76), behavior: 'smooth' });
    });
  });

  // === FORM ===
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const msg = document.getElementById('message')?.value.trim();
    if (!name || !email || !msg) return showToast('Заполните обязательные поля', 'error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showToast('Введите корректный email', 'error');
    
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn?.textContent;
    if (btn) { btn.disabled = true; btn.textContent = 'Отправка...'; }
    
    setTimeout(() => {
      showToast(`Спасибо, ${name}! Заявка принята.`, 'success');
      form.reset();
      if (btn) { btn.disabled = false; btn.textContent = orig; }
    }, 1200);
  });

  // === TOAST ===
  function showToast(msg, type = 'success') {
    const cont = document.getElementById('toastContainer');
    if (!cont) return;
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<div class="toast__title">${type === 'success' ? '✓ Успешно' : '⚠ Ошибка'}</div><div class="toast__message">${msg}</div>`;
    cont.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0'; t.style.transform = 'translateX(40px)';
      setTimeout(() => t.remove(), 300);
    }, 3500);
  }

  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
      this.beginPath(); this.moveTo(x+r, y); this.arcTo(x+w, y, x+w, y+h, r); this.arcTo(x+w, y+h, x, y+h, r); this.arcTo(x, y+h, x, y, r); this.arcTo(x, y, x+w, y, r); this.closePath(); return this;
    };
  }
});