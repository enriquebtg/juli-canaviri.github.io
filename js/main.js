// ============================================
// MAIN JAVASCRIPT - Juli Mari Personal Website
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // === NAVBAR SCROLL ===
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar-links a, .mobile-menu a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveSection();
  }, { passive: true });

  function highlightActiveSection() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // === HAMBURGER MENU ===
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // === REVEAL ON SCROLL ===
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.delay || 0);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // === PROGRESS BARS ANIMATION ===
  const progressBars = document.querySelectorAll('.progress-bar');
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const target = bar.dataset.width || '0%';
        setTimeout(() => {
          bar.style.width = target;
        }, 200);
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  progressBars.forEach(bar => {
    bar.style.width = '0%';
    progressObserver.observe(bar);
  });

  // === SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // === COUNTER ANIMATION ===
  function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.value));
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // === TIMELINE INTERACTION ===
  document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.querySelector('.timeline-dot')?.style.setProperty('transform', 'scale(1.2)');
    });
    item.addEventListener('mouseleave', () => {
      item.querySelector('.timeline-dot')?.style.setProperty('transform', 'scale(1)');
    });
  });

  // === CONTACT FORM ===
  const form = document.querySelector('#contact-form');
  const formSuccess = document.querySelector('.form-success');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      formSuccess.classList.add('show');
    }, 1200);
  });

  // === STAGGER REVEAL FOR CARDS ===
  document.querySelectorAll('.bento-grid .card, .logro-card, .exp-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 60}ms`;
  });

  // === PARALLAX SUBTLE ===
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    document.querySelectorAll('.parallax').forEach(el => {
      const speed = parseFloat(el.dataset.speed || '0.3');
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }, { passive: true });

  // === TYPEWRITER EFFECT FOR HERO ===
  const typewriterEl = document.querySelector('.typewriter');
  if (typewriterEl) {
    const texts = typewriterEl.dataset.texts?.split('|') || [];
    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWrite() {
      const current = texts[currentIndex];
      if (isDeleting) {
        typewriterEl.textContent = current.slice(0, charIndex--);
      } else {
        typewriterEl.textContent = current.slice(0, charIndex++);
      }

      let delay = isDeleting ? 60 : 110;

      if (!isDeleting && charIndex === current.length + 1) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % texts.length;
        charIndex = 0;
        delay = 400;
      }

      setTimeout(typeWrite, delay);
    }

    setTimeout(typeWrite, 800);
  }

  // === VENN DIAGRAM HOVER ===
  document.querySelectorAll('.venn-circle').forEach(circle => {
    circle.addEventListener('mouseenter', () => {
      document.querySelectorAll('.venn-circle').forEach(c => c.style.opacity = '0.5');
      circle.style.opacity = '1';
      circle.style.transform = 'scale(1.05)';
    });
    circle.addEventListener('mouseleave', () => {
      document.querySelectorAll('.venn-circle').forEach(c => {
        c.style.opacity = '1';
        c.style.transform = 'scale(1)';
      });
    });
  });

  console.log('🌟 Juli Mari Website Initialized');
});
