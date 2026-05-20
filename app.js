// ===== VALMIKI GROUP - MAIN APPLICATION =====

// --- Preloader ---
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initAnimations();
  }, 1600);
});

// --- Navbar Scroll ---
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const st = window.scrollY;
  navbar.classList.toggle('scrolled', st > 60);
  lastScroll = st;
});

// --- Mobile Menu ---
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// --- SPA Routing ---
function navigateTo(page, countryKey) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  if (page === 'home') {
    document.getElementById('page-home').classList.add('active');
  } else if (page === 'country' && countryKey) {
    const el = document.getElementById('page-country');
    el.innerHTML = getCountryPage(countryKey);
    el.classList.add('active');
  } else if (pageTemplates[page]) {
    const el = document.getElementById('page-' + page);
    if (el) {
      el.innerHTML = pageTemplates[page];
      el.classList.add('active');
    }
  } else {
    // fallback to home
    document.getElementById('page-home').classList.add('active');
    page = 'home';
  }

  // Update nav active states
  document.querySelectorAll('.nav-links a, .mbn-item').forEach(a => a.classList.remove('active'));
  document.querySelectorAll(`[data-nav="${page}"]`).forEach(a => a.classList.add('active'));

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Show/hide footer (show on all pages)
  document.getElementById('footer').style.display = 'block';

  // Re-init animations for new page
  setTimeout(() => {
    initScrollAnimations();
    initCountdownTimers();
  }, 100);
}

// Handle all navigation clicks
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-nav]');
  if (link) {
    e.preventDefault();
    const page = link.dataset.nav;
    const country = link.dataset.country;
    navigateTo(page, country);
  }
});

// Hash-based routing
function handleHash() {
  const hash = window.location.hash.slice(1) || 'home';
  if (hash.startsWith('country-')) {
    const key = hash.replace('country-', '');
    navigateTo('country', key);
  } else {
    navigateTo(hash);
  }
}
window.addEventListener('hashchange', handleHash);
// Initial route
handleHash();

// --- Animated Counters ---
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    if (counter.dataset.animated) return;
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
      const current = Math.floor(eased * target);

      if (target >= 100000) {
        counter.textContent = Math.floor(current / 1000) + 'K' + suffix;
      } else {
        counter.textContent = current + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (target >= 100000) {
          counter.textContent = '1 Lakh' + suffix;
        } else {
          counter.textContent = target + suffix;
        }
        counter.dataset.animated = 'true';
      }
    }
    requestAnimationFrame(update);
  });
}

// --- Scroll Animations (AOS-like) ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        // Trigger counters when hero stats come into view
        if (entry.target.closest('.hero-stats') || entry.target.querySelector('.stat-number')) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

  // Also observe hero stats
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animateCounters();
    }, { threshold: 0.3 });
    statsObserver.observe(heroStats);
  }
}

// --- Testimonial Carousel ---
function initCarousel() {
  const track = document.querySelector('.testimonial-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');

  if (!track || !cards.length) return;

  let currentIndex = 0;
  let cardsPerView = 3;

  function updateCardsPerView() {
    if (window.innerWidth < 768) cardsPerView = 1;
    else if (window.innerWidth < 1024) cardsPerView = 2;
    else cardsPerView = 3;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - cardsPerView);
  }

  function updateCarousel() {
    updateCardsPerView();
    const cardWidth = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    updateDots();
  }

  function updateDots() {
    const maxIdx = getMaxIndex();
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
      dot.addEventListener('click', () => { currentIndex = i; updateCarousel(); });
      dotsContainer.appendChild(dot);
    }
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
    updateCarousel();
  });

  window.addEventListener('resize', () => {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    updateCarousel();
  });

  updateCarousel();

  // Auto-play
  setInterval(() => {
    currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
    updateCarousel();
  }, 5000);
}

// --- Countdown Timers ---
function initCountdownTimers() {
  document.querySelectorAll('.event-countdown').forEach(el => {
    const targetDate = new Date(el.dataset.date);
    function update() {
      const now = new Date();
      const diff = targetDate - now;
      if (diff <= 0) {
        el.querySelector('.cd-num').textContent = '0';
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const items = el.querySelectorAll('.countdown-item');
      if (items[0]) items[0].querySelector('.cd-num').textContent = days;
      if (items[1]) items[1].querySelector('.cd-num').textContent = hours;
      if (items[2]) items[2].querySelector('.cd-num').textContent = mins;
    }
    update();
    setInterval(update, 60000);
  });
}

// --- Hero Canvas (Particle World Map Effect) ---
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height, particles = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(80, Math.floor(width * height / 8000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255, 138, 0, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 194, 71, ${p.opacity})`;
      ctx.fill();

      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener('resize', () => { resize(); createParticles(); });
}

// --- IELTS Calculator ---
window.calculateIELTS = function() {
  const l = parseFloat(document.getElementById('calc-listening')?.value) || 0;
  const r = parseFloat(document.getElementById('calc-reading')?.value) || 0;
  const w = parseFloat(document.getElementById('calc-writing')?.value) || 0;
  const s = parseFloat(document.getElementById('calc-speaking')?.value) || 0;

  if (l === 0 && r === 0 && w === 0 && s === 0) return;

  const avg = (l + r + w + s) / 4;
  const band = Math.round(avg * 2) / 2; // round to nearest 0.5

  const resultEl = document.getElementById('ieltsResult');
  const scoreEl = document.getElementById('ieltsScore');
  if (resultEl && scoreEl) {
    resultEl.style.display = 'block';
    scoreEl.textContent = band.toFixed(1);
  }
};

// --- Init All ---
function initAnimations() {
  initHeroCanvas();
  initScrollAnimations();
  initCarousel();
  initCountdownTimers();
}

// Run immediately if already loaded
if (document.readyState === 'complete') {
  setTimeout(initAnimations, 100);
}
