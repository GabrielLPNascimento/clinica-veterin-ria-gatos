/* === MAIN.JS — Patas & Flores === */

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    loader.classList.add('hide');
    setTimeout(() => loader.remove(), 700);
  }, 1600);
});

// ===== SCROLL PROGRESS =====
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (window.scrollY / total) * 100;
  scrollProgress.style.width = pct + '%';
}, { passive: true });

// ===== CUSTOM CURSOR =====
const cursorPaw = document.getElementById('cursor-paw');
const cursorTrail = document.getElementById('cursor-trail');
cursorPaw.textContent = '🐾';
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 768) return; // Disable custom cursor logic on mobile
  cursorPaw.style.left = e.clientX + 'px';
  cursorPaw.style.top = e.clientY + 'px';
  trailX += (e.clientX - trailX) * 0.12;
  trailY += (e.clientY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top = trailY + 'px';
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
  const btt = document.getElementById('back-to-top');
  btt.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });

hamburgerBtn.addEventListener('click', () => {
  const expanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
  hamburgerBtn.setAttribute('aria-expanded', !expanded);
  hamburgerBtn.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===== HERO VIDEO + BRAND ANIMATION =====
const heroVideos = document.querySelectorAll('.hero-video');
const heroBrand = document.getElementById('hero-brand');
const brandNameEl = document.getElementById('brand-name');
const brandLine = document.getElementById('brand-line');
const brandTagline = document.getElementById('brand-tagline');
const brandCta = document.getElementById('brand-cta');
const brandAuthor = document.getElementById('brand-author');
const CLINIC_NAME_HTML = '<span style="color: var(--secondary)">Patas</span><span style="color: var(--white)">&amp;</span><span style="color: var(--primary)">Flores</span>';

async function revealBrand() {
  heroBrand.classList.add('visible');
  brandNameEl.style.letterSpacing = '0.5em';
  brandNameEl.style.opacity = '0';
  await new Promise(r => setTimeout(r, 300));
  brandNameEl.style.transition = 'letter-spacing 0.8s ease, opacity 0.5s ease';
  brandNameEl.style.opacity = '1';
  brandNameEl.innerHTML = CLINIC_NAME_HTML;
  brandNameEl.classList.add('revealed');
  await new Promise(r => setTimeout(r, 900));
  brandLine.classList.add('grow');
  await new Promise(r => setTimeout(r, 500));
  brandTagline.classList.add('show');
  await new Promise(r => setTimeout(r, 500));
  brandCta.classList.add('show');
  await new Promise(r => setTimeout(r, 300));
  brandAuthor.classList.add('show');
}

heroVideos.forEach(video => {
  video.addEventListener('ended', () => {
    video.pause();
    revealBrand();
    brandTriggered = true;
  });
});

let brandTriggered = false;
setTimeout(() => {
  if (!brandTriggered) { brandTriggered = true; revealBrand(); }
}, 8000);

// ===== PARALLAX ON SCROLL =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    heroVideo.style.transform = `scale(1.02) translateY(${scrollY * 0.25}px)`;
  }
}, { passive: true });

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      entry.target.classList.remove('animate-out');
    } else {
      entry.target.classList.remove('animate-in');
      entry.target.classList.add('animate-out');
      setTimeout(() => entry.target.classList.remove('animate-out'), 600);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

const lineObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animate-in'); });
}, { threshold: 0.5 });
document.querySelectorAll('.section-line').forEach(el => lineObserver.observe(el));

// ===== INITIALS AVATARS =====
document.querySelectorAll('.testi-avatar-initials').forEach(el => {
  const initials = el.getAttribute('data-initials') || '?';
  const color = el.getAttribute('data-color') || '#C4724A';
  el.style.backgroundColor = color;
  el.style.borderColor = color;
  el.textContent = initials;
});

// ===== TESTIMONIALS CAROUSEL (BUG-FIXED) =====
(function initCarousel() {
  const carousel = document.querySelector('.testimonials-carousel');
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testi-dots');
  const cards = document.querySelectorAll('.testimonial-card');
  let dots = [];
  let currentSlide = 0;
  let autoplayTimer;
  let isAnimating = false;

  function visibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function maxSlide() {
    return Math.max(0, cards.length - visibleCount());
  }

  function getCardWidth() {
    if (!cards[0]) return 0;
    // Full card width including the gap (24px)
    return cards[0].getBoundingClientRect().width + 24;
  }

  function renderDots() {
    const total = maxSlide() + 1;
    if (dots.length === total) return; // No need to re-render if count is same

    dotsContainer.innerHTML = '';
    dots = [];
    for (let i = 0; i < total; i++) {
      const d = document.createElement('span');
      d.className = 'testi-dot' + (i === currentSlide ? ' active' : '');
      d.setAttribute('role', 'button');
      d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
      dotsContainer.appendChild(d);
      dots.push(d);
    }
  }

  function goToSlide(n) {
    if (isAnimating) return;
    const total = maxSlide();
    currentSlide = Math.max(0, Math.min(n, total));
    
    const offset = currentSlide * getCardWidth();
    track.style.transform = `translateX(-${offset}px)`;

    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));

    isAnimating = true;
    setTimeout(() => { isAnimating = false; }, 520);
  }

  document.getElementById('testi-next').addEventListener('click', () => {
    const next = currentSlide >= maxSlide() ? 0 : currentSlide + 1;
    goToSlide(next);
    resetAutoplay();
  });

  document.getElementById('testi-prev').addEventListener('click', () => {
    const prev = currentSlide <= 0 ? maxSlide() : currentSlide - 1;
    goToSlide(prev);
    resetAutoplay();
  });

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      goToSlide(currentSlide >= maxSlide() ? 0 : currentSlide + 1);
    }, 5000);
  }
  function resetAutoplay() { clearInterval(autoplayTimer); startAutoplay(); }
  
  // Initial setup
  renderDots();
  goToSlide(0);
  startAutoplay();

  carousel.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  carousel.addEventListener('mouseleave', startAutoplay);

  // Keyboard navigation
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { goToSlide(currentSlide + 1); resetAutoplay(); }
    if (e.key === 'ArrowLeft') { goToSlide(currentSlide - 1); resetAutoplay(); }
  });

  // Recalculate on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderDots();
      goToSlide(Math.min(currentSlide, maxSlide()));
    }, 200);
  }, { passive: true });
})();

// ===== BACK TO TOP =====
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== CONTACT FORM =====
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formSuccess = document.getElementById('form-success');

submitBtn.addEventListener('click', (e) => {
  const rect = submitBtn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  submitBtn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'Enviando...';
  setTimeout(() => {
    form.querySelectorAll('input,select,textarea').forEach(el => el.value = '');
    formSuccess.classList.add('show');
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').textContent = 'Enviar Mensagem';
    launchPawConfetti();
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1200);
});

// ===== PAW CONFETTI =====
function launchPawConfetti() {
  const container = document.getElementById('paw-confetti');
  const emojis = ['🐾', '🐱', '🐶', '❤️', '✨'];
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.classList.add('paw-particle');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = '-50px';
      el.style.animationDuration = (1.5 + Math.random()) + 's';
      el.style.fontSize = (1 + Math.random()) + 'rem';
      container.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }, i * 60);
  }
}

// ===== ACTIVE SECTION NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinksAll.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ===== FEEDBACK MODAL SYSTEM =====
(function initFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  const overlay = document.getElementById('fb-modal-overlay');
  const closeBtn = document.getElementById('fb-modal-close');
  const openBtn = document.getElementById('open-feedback-modal');

  const authView = document.getElementById('fb-auth-view');
  const reviewView = document.getElementById('fb-review-view');

  // Simple localStorage-based auth simulation
  const DB_KEY = 'patas_users';
  const SESSION_KEY = 'patas_session';

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(DB_KEY)) || {}; } catch { return {}; }
  }
  function saveUsers(u) { localStorage.setItem(DB_KEY, JSON.stringify(u)); }
  function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
  }
  function saveSession(u) { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); }

  function openModal() {
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    // Check if already logged in
    const session = getSession();
    if (session) {
      showReviewView(session);
    } else {
      showAuthView();
    }
    setTimeout(() => modal.querySelector('.fb-modal-panel').focus?.(), 50);
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openModal);
  overlay.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
  });

  // ── AUTH VIEWS ──
  function showAuthView() {
    authView.removeAttribute('hidden');
    reviewView.setAttribute('hidden', '');
    switchTab('login');
  }

  function showReviewView(user) {
    authView.setAttribute('hidden', '');
    reviewView.removeAttribute('hidden');
    document.getElementById('fb-review-greeting').textContent =
      `Olá, ${user.name}! Compartilhe sua experiência com a ${user.petName ? user.petName + ' e ' : ''}a equipe da Patas & Flores.`;
    document.getElementById('fb-profile-initials').textContent =
      user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  // ── TAB SWITCHING ──
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const loginForm = document.getElementById('fb-login-form');
  const registerForm = document.getElementById('fb-register-form');
  const forgotForm = document.getElementById('fb-forgot-form');

  function switchTab(tab) {
    loginForm.hidden = tab !== 'login';
    registerForm.hidden = tab !== 'register';
    forgotForm.hidden = tab !== 'forgot';
    tabLogin.classList.toggle('active', tab === 'login');
    tabRegister.classList.toggle('active', tab === 'register');
    tabLogin.setAttribute('aria-selected', tab === 'login');
    tabRegister.setAttribute('aria-selected', tab === 'register');
    clearErrors();
  }

  tabLogin.addEventListener('click', () => switchTab('login'));
  tabRegister.addEventListener('click', () => switchTab('register'));
  document.getElementById('fb-forgot-link').addEventListener('click', () => switchTab('forgot'));
  document.getElementById('fb-back-to-login').addEventListener('click', () => switchTab('login'));

  function clearErrors() {
    document.querySelectorAll('.fb-field-error').forEach(e => e.textContent = '');
    document.querySelectorAll('.fb-form-error').forEach(e => e.classList.remove('show'));
  }

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function showFormError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.classList.add('show'); }
  }

  function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  // ── LOGIN ──
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const email = document.getElementById('fb-login-email').value.trim();
    const pass = document.getElementById('fb-login-pass').value;
    let valid = true;

    if (!isValidEmail(email)) { showError('fb-login-email-err', 'Informe um e-mail válido.'); valid = false; }
    if (!pass) { showError('fb-login-pass-err', 'Informe sua senha.'); valid = false; }
    if (!valid) return;

    const users = getUsers();
    const user = users[email];
    if (!user || user.password !== pass) {
      showFormError('fb-login-error', 'E-mail ou senha incorretos. Verifique e tente novamente.');
      return;
    }
    saveSession(user);
    showReviewView(user);
  });

  // ── REGISTER ──
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const name = document.getElementById('fb-reg-name').value.trim();
    const email = document.getElementById('fb-reg-email').value.trim();
    const pass = document.getElementById('fb-reg-pass').value;
    const pet = document.getElementById('fb-reg-pet').value.trim();
    let valid = true;

    if (name.length < 3) { showError('fb-reg-name-err', 'Informe seu nome completo.'); valid = false; }
    if (!isValidEmail(email)) { showError('fb-reg-email-err', 'Informe um e-mail válido.'); valid = false; }
    if (pass.length < 8) { showError('fb-reg-pass-err', 'A senha deve ter pelo menos 8 caracteres.'); valid = false; }
    if (!pet) { showError('fb-reg-pet-err', 'Informe o nome do seu pet.'); valid = false; }
    if (!valid) return;

    const users = getUsers();
    if (users[email]) {
      showFormError('fb-register-error', 'Este e-mail já está cadastrado. Faça login.');
      return;
    }

    const user = { name, email, password: pass, petName: pet };
    users[email] = user;
    saveUsers(users);
    saveSession(user);
    showReviewView(user);
  });

  // ── FORGOT PASSWORD ──
  forgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const email = document.getElementById('fb-forgot-email').value.trim();
    if (!isValidEmail(email)) {
      showError('fb-forgot-email-err', 'Informe um e-mail válido.');
      return;
    }
    // Simulate email sent
    forgotForm.innerHTML = `
      <div style="text-align:center;padding:24px 0">
        <div style="font-size:2.5rem;margin-bottom:12px">📧</div>
        <h4 style="font-family:'Playfair Display',serif;color:var(--primary);margin-bottom:8px">E-mail enviado!</h4>
        <p style="color:var(--text-muted);font-size:0.9rem">Se ${email} estiver cadastrado, você receberá um link de recuperação em breve.</p>
      </div>`;
  });

  // ── REVIEW FORM ──
  let selectedRating = 0;
  const reviewForm = document.getElementById('fb-review-form');
  const reviewSuccess = document.getElementById('fb-review-success');
  const reviewSubmitBtn = document.getElementById('fb-review-submit');
  const reviewTextArea = document.getElementById('fb-review-text');
  const charCount = document.getElementById('fb-char-count');

  // Star Rating
  const starBtns = document.querySelectorAll('.fb-star-btn');
  starBtns.forEach(btn => {
    const star = parseInt(btn.dataset.star);

    btn.addEventListener('mouseenter', () => {
      starBtns.forEach(b => {
        b.classList.toggle('hovered', parseInt(b.dataset.star) <= star);
        b.classList.remove('selected');
      });
    });

    btn.addEventListener('mouseleave', () => {
      starBtns.forEach(b => {
        b.classList.remove('hovered');
        b.classList.toggle('selected', parseInt(b.dataset.star) <= selectedRating);
      });
    });

    btn.addEventListener('click', () => {
      selectedRating = star;
      starBtns.forEach(b => {
        b.classList.toggle('selected', parseInt(b.dataset.star) <= selectedRating);
        b.classList.remove('hovered');
      });
      checkReviewReady();
    });
  });

  // Character counter
  reviewTextArea.addEventListener('input', () => {
    const len = reviewTextArea.value.length;
    charCount.textContent = len;
    checkReviewReady();
  });

  function checkReviewReady() {
    const textLen = reviewTextArea.value.trim().length;
    reviewSubmitBtn.disabled = selectedRating === 0 || textLen < 30;
  }

  // Photo Upload (drag & drop + click)
  const photoDropZone = document.getElementById('fb-photo-drop');
  const photoInput = document.getElementById('fb-photo-input');
  const photoPreview = document.getElementById('fb-photo-preview');
  let uploadedPhotos = [];

  photoDropZone.addEventListener('click', () => photoInput.click());
  photoDropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') photoInput.click(); });

  photoDropZone.addEventListener('dragover', (e) => { e.preventDefault(); photoDropZone.classList.add('drag-over'); });
  photoDropZone.addEventListener('dragleave', () => photoDropZone.classList.remove('drag-over'));
  photoDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    photoDropZone.classList.remove('drag-over');
    handlePhotoFiles(Array.from(e.dataTransfer.files));
  });

  photoInput.addEventListener('change', () => handlePhotoFiles(Array.from(photoInput.files)));

  function handlePhotoFiles(files) {
    const MAX = 5;
    const MAX_SIZE = 5 * 1024 * 1024;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];

    files.forEach(file => {
      if (uploadedPhotos.length >= MAX) return;
      if (!allowed.includes(file.type)) return;
      if (file.size > MAX_SIZE) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        uploadedPhotos.push(ev.target.result);
        renderPhotoThumbs();
      };
      reader.readAsDataURL(file);
    });
    photoInput.value = '';
  }

  function renderPhotoThumbs() {
    photoPreview.innerHTML = '';
    uploadedPhotos.forEach((src, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'fb-preview-thumb';
      wrap.innerHTML = `
        <img src="${src}" alt="Preview ${idx + 1}" loading="lazy" />
        <button class="fb-remove-thumb" aria-label="Remover foto ${idx + 1}" type="button">&times;</button>`;
      wrap.querySelector('.fb-remove-thumb').addEventListener('click', () => {
        uploadedPhotos.splice(idx, 1);
        renderPhotoThumbs();
      });
      photoPreview.appendChild(wrap);
    });
  }

  // Profile Photo Upload
  const profileDrop = document.getElementById('fb-profile-drop');
  const profileInput = document.getElementById('fb-profile-input');
  const profileAvatar = document.getElementById('fb-profile-avatar-preview');

  profileDrop.addEventListener('click', () => profileInput.click());
  profileDrop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') profileInput.click(); });

  profileInput.addEventListener('change', () => {
    const file = profileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      profileAvatar.innerHTML = `<img src="${ev.target.result}" alt="Foto de perfil" />`;
    };
    reader.readAsDataURL(file);
    profileInput.value = '';
  });

  // Review Form Submit
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const text = reviewTextArea.value.trim();
    const service = document.getElementById('fb-service-select').value;

    if (selectedRating === 0) { showError('fb-star-err', 'Selecione uma nota de 1 a 5 estrelas.'); return; }
    if (text.length < 30) { showError('fb-text-err', 'Escreva pelo menos 30 caracteres.'); return; }

    reviewSubmitBtn.disabled = true;
    reviewSubmitBtn.textContent = 'Enviando...';

    // Simulate async submission
    setTimeout(() => {
      // Store as pending review in localStorage
      const session = getSession();
      const reviews = JSON.parse(localStorage.getItem('patas_reviews') || '[]');
      reviews.push({
        id: Date.now(),
        author: session?.name || 'Anônimo',
        petName: session?.petName || '',
        rating: selectedRating,
        service,
        text,
        photos: uploadedPhotos,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('patas_reviews', JSON.stringify(reviews));

      reviewForm.setAttribute('hidden', '');
      reviewSuccess.removeAttribute('hidden');
      launchPawConfetti();
    }, 1000);
  });
})();

// ===== LIGHTBOX MODAL LOGIC =====
(function initLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');

  if (!lightbox || !lightboxImg) return;

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  // Attach click to existing and future testimonial images
  document.addEventListener('click', (e) => {
    if (e.target.matches('.testi-pet-photo img, .fb-preview-thumb img')) {
      openLightbox(e.target.src);
    }
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxOverlay.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });
})();
