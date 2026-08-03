document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navToggle = document.getElementById('navToggle');
  const mobilePanel = document.getElementById('mobilePanel');
  if (navToggle && mobilePanel) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobilePanel.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobilePanel.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
        document.body.style.overflow = '';
      });
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760 && mobilePanel) {
      mobilePanel.classList.remove('is-open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }, { passive: true });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  const form = document.getElementById('leadForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (form && status && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const action = form.getAttribute('action') || '';
      if (!action || action.includes('YOUR_FORM_ID')) {
        status.textContent = 'The form is ready for your Formspree endpoint. Replace the form action in index.html before publishing.';
        status.className = 'form-status error show';
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending';
      status.className = 'form-status';
      status.textContent = '';
      try {
        const res = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          status.textContent = 'Thanks. Your request is on its way. We will be in touch within one business day.';
          status.className = 'form-status success show';
          form.reset();
        } else {
          const payload = await res.json().catch(() => null);
          const msg = payload && payload.errors ? payload.errors.map((err) => err.message).join(', ') : 'Something went wrong. Please try again or email us directly.';
          status.textContent = msg;
          status.className = 'form-status error show';
        }
      } catch (err) {
        status.textContent = 'Network error. Please check your connection and try again.';
        status.className = 'form-status error show';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Request';
      }
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover && !reduceMotion) {
    const glow = document.getElementById('cursorGlow');
    if (glow) {
      let raf = 0;
      let x = window.innerWidth / 2;
      let y = window.innerHeight / 2;
      let tx = x;
      let ty = y;
      window.addEventListener('pointermove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        glow.style.opacity = '.8';
        if (!raf) {
          raf = requestAnimationFrame(() => {
            x += (tx - x) * .15;
            y += (ty - y) * .15;
            glow.style.left = `${x}px`;
            glow.style.top = `${y}px`;
            raf = 0;
          });
        }
      }, { passive: true });
    }

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(1000px) rotateX(${py * -2.5}deg) rotateY(${px * 3.5}deg) translateY(-6px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.dynamic-card, .world-card, .hero-visual').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty('transform', `perspective(1200px) rotateX(${py * -1.5}deg) rotateY(${px * 2}deg)`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('transform');
      });
    });
  }

  const counters = [
    { el: document.querySelector('.dash-main .dash-card-top b'), value: 18.6, suffix: '%', prefix: '+' },
    { el: document.querySelectorAll('.dash-number')[0], value: 94, suffix: '%' },
    { el: document.querySelectorAll('.dash-number')[1], value: 37, suffix: 'h' },
    { el: document.querySelectorAll('.dash-number')[2], value: 4.8, suffix: '×' }
  ];

  const animateCounter = (item) => {
    if (!item.el || item.el.dataset.animated) return;
    item.el.dataset.animated = 'true';
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = item.value * eased;
      const display = item.value % 1 === 0 ? Math.round(current) : current.toFixed(1);
      item.el.textContent = `${item.prefix || ''}${display}${item.suffix || ''}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const dashboard = document.getElementById('performance');
  if (dashboard && 'IntersectionObserver' in window && !reduceMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        counters.forEach(animateCounter);
        counterObserver.disconnect();
      }
    }, { threshold: .25 });
    counterObserver.observe(dashboard);
  } else {
    counters.forEach((item) => { if (item.el) item.el.dataset.animated = 'true'; });
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }
});
