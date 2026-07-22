// ============================================
// THAYALAN RAMASAMY — PORTFOLIO SCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Ambient floating bubbles background ---------- */
  const sparksCanvas = document.getElementById('sparksCanvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (sparksCanvas && !prefersReducedMotion) {
    const ctx = sparksCanvas.getContext('2d');
    const bubbleColors = ['249,115,22', '251,146,60', '245,158,11'];
    let particles = [];
    let width, height, dpr;

    const isMobile = window.innerWidth <= 720;
    const particleCount = isMobile ? 18 : 32;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      sparksCanvas.width = width * dpr;
      sparksCanvas.height = height * dpr;
      sparksCanvas.style.width = width + 'px';
      sparksCanvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const makeParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 16 + 8,
      speedY: Math.random() * 0.22 + 0.06,
      wobbleAmp: Math.random() * 20 + 6,
      wobbleSpeed: Math.random() * 0.006 + 0.002,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.16 + 0.06,
      color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)]
    });

    const initParticles = () => {
      particles = Array.from({ length: particleCount }, makeParticle);
    };

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.phase += p.wobbleSpeed;
        const x = p.x + Math.sin(p.phase) * p.wobbleAmp;

        const grad = ctx.createRadialGradient(
          x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.1,
          x, p.y, p.r
        );
        grad.addColorStop(0, `rgba(${p.color},${p.alpha * 1.6})`);
        grad.addColorStop(0.7, `rgba(${p.color},${p.alpha * 0.5})`);
        grad.addColorStop(1, `rgba(${p.color},0)`);

        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${p.color},${p.alpha * 0.9})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        p.y -= p.speedY;
        if (p.y < -p.r * 2) {
          p.y = height + p.r * 2;
          p.x = Math.random() * width;
        }
      });
      rafId = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    draw();

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        cancelAnimationFrame(rafId);
        resize();
        initParticles();
        draw();
      }, 200);
    }, { passive: true });
  }

  /* ---------- Floating social button ---------- */
  const socialFab = document.getElementById('socialFab');
  const socialFabToggle = document.getElementById('socialFabToggle');
  if (socialFab && socialFabToggle) {
    socialFabToggle.addEventListener('click', () => {
      socialFab.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!socialFab.contains(e.target)) socialFab.classList.remove('open');
    });
  }

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 30) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('mobile-open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('mobile-open');
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const sections = document.querySelectorAll('main section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Skill bar fill animation ---------- */
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const val = target.getAttribute('data-fill') || 0;
        requestAnimationFrame(() => {
          target.style.width = val + '%';
          target.style.opacity = 1;
        });
        obs.unobserve(target);
      }
    });
  }, { threshold: 0.28 });
  skillFills.forEach(el => {
    el.style.opacity = 0.85;
    skillObserver.observe(el);
  });

  /* ---------- Animated stat counters ---------- */
  const counters = document.querySelectorAll('.count');
  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------- Card tilt interaction ---------- */
  const tiltItems = document.querySelectorAll('.project-card, .focus-card, .skill-card, .ach-card, .contact-card');
  tiltItems.forEach(card => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 12;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      card.style.transform = `translateY(-2px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.18s ease';
    });
  });

  /* ---------- Typed text effect (hero) ---------- */
  const typedEl = document.getElementById('typed');
  const phrases = [
    'connected IoT systems.',
    'cloud-backed dashboards.',
    'web apps that just work.',
    'mobile apps end to end.'
  ];
  let phraseIndex = 0, charIndex = 0, deleting = false;

  const typeLoop = () => {
    const current = phrases[phraseIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 55);
  };
  if (typedEl) typeLoop();

  /* ---------- Achievement filter tabs ---------- */
  const tabs = document.querySelectorAll('.ach-tab');
  const achCards = document.querySelectorAll('.ach-card');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      achCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

});
