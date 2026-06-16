// =========================================================
// NUESTRO ANIVERSARIO — Edición Hawkins v2
// Interacciones mejoradas: cursor, scroll reveal, partículas,
// progress bar, luces de colores, efectos VHS
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Custom cursor ---------- */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  if (cursor && cursorRing && !prefersReducedMotion) {
    let mouseX = 0, mouseY = 0;
    let ringX  = 0, ringY  = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    // Lag for ring
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();

    // Scale on hover interactive elements
    document.querySelectorAll('button, a, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width  = '20px';
        cursor.style.height = '20px';
        cursorRing.style.width  = '52px';
        cursorRing.style.height = '52px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width  = '12px';
        cursor.style.height = '12px';
        cursorRing.style.width  = '36px';
        cursorRing.style.height = '36px';
      });
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  /* ---------- Progress bar ---------- */
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop    = window.scrollY;
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
      const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }

  /* ---------- Scroll to top ---------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Intro: sound toggle + continue ---------- */
  const introVideo  = document.getElementById('introVideo');
  const soundToggle = document.getElementById('soundToggle');
  const introScroll = document.getElementById('introScroll');

  if (soundToggle && introVideo) {
    const label = soundToggle.querySelector('.intro__sound-label');
    soundToggle.addEventListener('click', () => {
      const willUnmute = introVideo.muted;
      introVideo.muted = !willUnmute;
      soundToggle.setAttribute('aria-pressed', String(willUnmute));
      if (label) label.textContent = willUnmute ? 'Desactivar sonido' : 'Activar sonido';
      if (willUnmute) introVideo.play().catch(() => {});
    });
  }

  if (introScroll) {
    introScroll.addEventListener('click', () => {
      const target = document.querySelector('.hero');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const scrollBtn = document.getElementById('scrollBtn');
  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const target = document.querySelector('.transmission');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- Scroll reveal for cards ---------- */
  const cards = document.querySelectorAll('.card');

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    cards.forEach(card => revealObs.observe(card));
  } else {
    cards.forEach(card => card.classList.add('is-visible'));
  }

  /* ---------- Upside Down flash on section entry ---------- */
  const upsideFlash = document.getElementById('upsideFlash');

  if (upsideFlash && !prefersReducedMotion) {
    const letterSection = document.querySelector('.letter');
    if (letterSection) {
      const flashObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            upsideFlash.style.transition = 'opacity 0.08s ease';
            upsideFlash.style.opacity    = '0.18';
            setTimeout(() => {
              upsideFlash.style.transition = 'opacity 0.6s ease';
              upsideFlash.style.opacity    = '0';
            }, 100);
            flashObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      flashObs.observe(letterSection);
    }
  }

  /* ---------- Floating spores (Upside Down particles) ---------- */
  const sporeContainer = document.getElementById('spores');

  if (sporeContainer && !prefersReducedMotion) {
    const SPORE_COUNT = 28;
    const COLORS = [
      { bg: 'rgba(255,94,58,0.85)',  shadow: 'rgba(255,94,58,0.5)'   },
      { bg: 'rgba(62,198,198,0.7)',  shadow: 'rgba(62,198,198,0.45)' },
      { bg: 'rgba(243,177,60,0.7)',  shadow: 'rgba(243,177,60,0.4)'  },
      { bg: 'rgba(200,190,210,0.5)', shadow: 'rgba(200,190,210,0.3)' },
    ];

    for (let i = 0; i < SPORE_COUNT; i++) {
      const spore = document.createElement('span');
      spore.className = 'spore';

      const col      = COLORS[Math.floor(Math.random() * COLORS.length)];
      const left     = Math.random() * 100;
      const duration = 14 + Math.random() * 18;
      const delay    = Math.random() * 20;
      const drift    = (Math.random() - 0.5) * 100;
      const size     = 2 + Math.random() * 4.5;

      spore.style.left             = left + '%';
      spore.style.width            = size + 'px';
      spore.style.height           = size + 'px';
      spore.style.background       = col.bg;
      spore.style.boxShadow        = `0 0 ${size * 2}px ${size}px ${col.shadow}`;
      spore.style.animationDuration = duration + 's';
      spore.style.animationDelay   = delay + 's';
      spore.style.setProperty('--drift', drift + 'px');

      sporeContainer.appendChild(spore);
    }
  }

  /* ---------- Footer fairy lights (colored) ---------- */
  const footerLights = document.getElementById('footerLights');
  if (footerLights) {
    const BULB_CLASSES = ['bulb-red','bulb-yellow','bulb-teal','bulb-white','bulb-purple'];
    const BULB_COUNT   = 18;
    const sequence     = [0,1,2,3,4,2,1,0,3,4,1,2,0,4,3,1,2,0];

    for (let i = 0; i < BULB_COUNT; i++) {
      const bulb       = document.createElement('span');
      const colorClass = BULB_CLASSES[sequence[i % sequence.length]];
      bulb.className   = `bulb ${colorClass}`;
      bulb.style.animationDelay    = (i * 0.16).toFixed(2) + 's';
      bulb.style.animationDuration = (2 + Math.random() * 1.5).toFixed(2) + 's';
      footerLights.appendChild(bulb);
    }
  }

  /* ---------- Middle lights divider ---------- */
  const lightsDivider = document.getElementById('lightsDivider');
  if (lightsDivider) {
    const DIV_CLASSES  = ['bulb-red','bulb-yellow','bulb-teal','bulb-white','bulb-purple'];
    const DIV_COUNT    = 12;
    const sequence     = [0,1,2,3,4,2,0,3,1,4,2,1];

    for (let i = 0; i < DIV_COUNT; i++) {
      const bulb       = document.createElement('span');
      const colorClass = DIV_CLASSES[sequence[i % sequence.length]];
      bulb.className   = `bulb ${colorClass}`;
      bulb.style.animationDelay    = (i * 0.2).toFixed(2) + 's';
      bulb.style.animationDuration = (1.8 + Math.random() * 1.2).toFixed(2) + 's';
      lightsDivider.appendChild(bulb);
    }
  }

  /* ---------- Occasional hero static flicker ---------- */
  const triggerDocFlicker = () => {
    if (prefersReducedMotion) return;
    const body = document.body;
    body.style.transition = 'filter 0.05s ease';
    body.style.filter     = 'brightness(0.92) saturate(1.05)';
    setTimeout(() => {
      body.style.filter = 'brightness(1)';
      setTimeout(() => {
        body.style.filter = 'brightness(0.96)';
        setTimeout(() => {
          body.style.filter = '';
          body.style.transition = '';
          const next = 7000 + Math.random() * 12000;
          setTimeout(triggerDocFlicker, next);
        }, 60);
      }, 40);
    }, 50);
  };
  if (!prefersReducedMotion) {
    setTimeout(triggerDocFlicker, 5000);
  }

  /* ---------- Smooth section entrance animations ---------- */
  const sections = document.querySelectorAll('.transmission, .video-message, .letter, .footer');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const sectionObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          sectionObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    sections.forEach(s => {
      s.style.opacity    = '0';
      s.style.transform  = 'translateY(30px)';
      s.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
      sectionObs.observe(s);
    });
  }

});
