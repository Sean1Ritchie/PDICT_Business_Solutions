/* ============================================================
   PDICT BUSINESS SOLUTIONS — Motion & Interaction Engine
   Vanilla JS · no dependencies · respects reduced-motion
   ============================================================ */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onReady = (fn) => document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn);

  /* ---- Loader ---- */
  window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if (loader) setTimeout(() => loader.classList.add('is-done'), 650);
  });

  onReady(() => {
    /* ---- Navigation: scroll state ---- */
    const nav = document.querySelector('.nav');
    const onScrollNav = () => {
      if (!nav) return;
      nav.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScrollNav();
    window.addEventListener('scroll', onScrollNav, { passive: true });

    /* ---- Mobile menu ---- */
    const toggle = document.querySelector('.nav__toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        document.body.classList.toggle('menu-open');
        const open = document.body.classList.contains('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      document.querySelectorAll('.nav__menu a').forEach(a =>
        a.addEventListener('click', () => document.body.classList.remove('menu-open')));
    }

    /* ---- Scroll progress bar ---- */
    const progress = document.querySelector('.scroll-progress');
    if (progress) {
      const updateProgress = () => {
        const h = document.documentElement;
        const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
        progress.style.width = (scrolled * 100) + '%';
      };
      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });
    }

    /* ---- Reveal on scroll ---- */
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (reduceMotion) {
      revealEls.forEach(el => el.classList.add('is-visible'));
    } else if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }

    /* ---- Animated counters ---- */
    const counters = document.querySelectorAll('[data-count]');
    const runCounter = (el) => {
      const target = parseFloat(el.dataset.count);
      const dur = 1600, suffix = el.dataset.suffix || '', dec = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (counters.length) {
      if (reduceMotion) {
        counters.forEach(el => el.textContent = parseFloat(el.dataset.count).toFixed(el.dataset.decimals||0) + (el.dataset.suffix||''));
      } else {
        const cio = new IntersectionObserver((entries) => {
          entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
        }, { threshold: 0.6 });
        counters.forEach(el => cio.observe(el));
      }
    }

    /* ---- Magnetic buttons ---- */
    if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('[data-magnetic]').forEach(btn => {
        const strength = 0.32;
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * strength;
          const y = (e.clientY - r.top - r.height / 2) * strength;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });
    }

    /* ---- Card spotlight (follow cursor) ---- */
    if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
          card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        });
      });
    }

    /* ---- Parallax (data-parallax = speed) ---- */
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!reduceMotion && parallaxEls.length) {
      let ticking = false;
      const applyParallax = () => {
        const vh = window.innerHeight;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.15;
          const rect = el.getBoundingClientRect();
          const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
          el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
        });
        ticking = false;
      };
      window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(applyParallax); ticking = true; }
      }, { passive: true });
      applyParallax();
    }

    /* ---- Process timeline progress ---- */
    const timeline = document.querySelector('.timeline');
    const tProgress = document.querySelector('.timeline__progress');
    const tSteps = document.querySelectorAll('.tstep');
    if (timeline && tProgress) {
      const isVertical = () => window.matchMedia('(max-width: 860px)').matches;
      const updateTimeline = () => {
        const r = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = r.height;
        let p = (vh * 0.6 - r.top) / total;
        p = Math.max(0, Math.min(1, p));
        tProgress.style.width = isVertical() ? '2px' : (p * 100) + '%';
        tProgress.style.height = isVertical() ? (p * 100) + '%' : '2px';
        tSteps.forEach((s, i) => {
          if (p >= (i + 0.5) / tSteps.length || p >= i / tSteps.length) s.classList.add('is-visible');
        });
      };
      if (reduceMotion) { tSteps.forEach(s => s.classList.add('is-visible')); tProgress.style.width = '100%'; }
      else { window.addEventListener('scroll', updateTimeline, { passive: true }); updateTimeline(); }
    }

    /* ---- Case study expand ---- */
    document.querySelectorAll('.case-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.case-card');
        const open = card.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });

    /* ---- Industries filter ---- */
    const chips = document.querySelectorAll('.filter-chip');
    if (chips.length) {
      chips.forEach(chip => {
        chip.addEventListener('click', () => {
          chips.forEach(c => c.classList.remove('is-active'));
          chip.classList.add('is-active');
          const f = chip.dataset.filter;
          document.querySelectorAll('.industry-card').forEach(card => {
            const show = f === 'all' || (card.dataset.cat || '').split(' ').includes(f);
            card.classList.toggle('is-hidden', !show);
          });
        });
      });
    }

    /* ---- Hero headline staggered reveal ---- */
    const heroLines = document.querySelectorAll('.hero h1 .line > span');
    if (heroLines.length && !reduceMotion) {
      heroLines.forEach((span, i) => {
        span.style.transform = 'translateY(110%)';
        span.style.transition = `transform 0.9s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.12}s`;
        requestAnimationFrame(() => requestAnimationFrame(() => { span.style.transform = 'translateY(0)'; }));
      });
    }

    /* ---- Custom cursor ---- */
    if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const dot = document.createElement('div');
      const ring = document.createElement('div');
      dot.className = 'cursor-dot'; ring.className = 'cursor-ring';
      document.body.append(dot, ring);
      let rx = 0, ry = 0, mx = 0, my = 0;
      window.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      });
      const loop = () => { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
      loop();
      document.querySelectorAll('a, button, [data-magnetic], .service-card, .case-card').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
      });
    }

    /* ---- Smooth in-page anchor scrolling ---- */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }
      });
    });

    /* ---- Set current year ---- */
    document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

    /* ---- Contact form (front-end demo handler) ---- */
    const form = document.querySelector('#consultation-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const success = document.querySelector('.form__success');
        if (success) { success.classList.add('is-shown'); success.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        form.reset();
      });
    }
  });
})();
