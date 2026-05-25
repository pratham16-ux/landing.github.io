document.addEventListener('DOMContentLoaded', () => {

 
  const nav          = document.getElementById('nav');
  const hamburger    = document.getElementById('hamburger');    
  const mobileDrawer = document.getElementById('mobileDrawer');
  const overlay      = document.getElementById('drawerOverlay');
 
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  });
 
  const openDrawer = () => {
    if (!hamburger || !mobileDrawer || !overlay) return;
    hamburger.classList.add('open');
    mobileDrawer.classList.add('open');
    overlay.classList.add('show');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!hamburger || !mobileDrawer || !overlay) return;
    hamburger.classList.remove('open');
    mobileDrawer.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileDrawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
  }

  if (overlay)  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) closeDrawer();
  });

  
  document.querySelectorAll('.mob-link, .mob-btns a, .mob-btns button').forEach(el => {
    el.addEventListener('click', () => setTimeout(closeDrawer, 120));
  });


  const particleWrap = document.getElementById('particles');
  if (particleWrap) {
    const chars = ['01', '10', '{}', '/>', '[]', '()', '/*', '*/', '=>', '::'];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.textContent = chars[Math.floor(Math.random() * chars.length)];
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        animation-duration: ${8 + Math.random() * 12}s;
        animation-delay: ${Math.random() * 10}s;
        opacity: ${0.08 + Math.random() * 0.12};
      `;
      particleWrap.appendChild(p);
    }
  }


 const slides = document.querySelectorAll('.hslide');
  const dots   = document.querySelectorAll('.sdot');
  let current  = 0;
  let timer    = null;

  const goSlide = (idx) => {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');
  };

  const startCarousel = () => {
    if (!slides.length) return;
    timer = setInterval(() => goSlide(current + 1), 3000);
  };

  const stopCarousel  = () => clearInterval(timer);

  if (slides.length) {
    slides[0].classList.add('active');
    dots[0]?.classList.add('active');
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { stopCarousel(); goSlide(i); startCarousel(); });
  });

  const heroSlides = document.querySelector('.hero-slides');
  if (heroSlides) {
    heroSlides.addEventListener('mouseenter', stopCarousel);
    heroSlides.addEventListener('mouseleave', startCarousel);
  }

  startCarousel();


 
  const howPanels  = document.querySelectorAll('.how-panel');
  const howTabs    = document.querySelectorAll('.how-tab');
  const howPrev    = document.getElementById('howPrev');
  const howNext    = document.getElementById('howNext');
  const howCounter = document.getElementById('howCounter');
  const howFill    = document.getElementById('howProgressFill');
  const total      = howPanels.length;
  let   step       = 0;

  const refreshHow = () => {
    if (howFill)    howFill.style.width = ((step + 1) / total * 100) + '%';
    if (howCounter) howCounter.textContent = `${step + 1} / ${total}`;
    howTabs.forEach((t, i) => t.classList.toggle('active', i === step));
    if (howPrev) howPrev.disabled = step === 0;
    if (howNext) howNext.disabled = step === total - 1;
  };

  const goStep = (idx, dir = 'forward') => {
    if (idx < 0 || idx >= total) return;
    const prev = step;
    step = idx;

    howPanels[prev].classList.remove('active');
    howPanels[prev].classList.add('exit');

    howPanels[step].style.transform = dir === 'backward' ? 'translateX(-60px)' : 'translateX(60px)';
    void howPanels[step].offsetWidth;             // force reflow
    howPanels[step].style.transform = '';
    howPanels[step].classList.add('active');

    setTimeout(() => howPanels[prev].classList.remove('exit'), 500);
    refreshHow();
  };

  if (howPrev) howPrev.addEventListener('click', () => goStep(step - 1, 'backward'));
  if (howNext) howNext.addEventListener('click', () => goStep(step + 1, 'forward'));

  howTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => goStep(i, i > step ? 'forward' : 'backward'));
  });

  document.addEventListener('keydown', (e) => {
    const sec = document.getElementById('how');
    if (!sec) return;
    const r = sec.getBoundingClientRect();
    if (r.top >= window.innerHeight || r.bottom <= 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goStep(step + 1, 'forward');  }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); goStep(step - 1, 'backward'); }
  });

  if (howPanels.length) {
    howPanels[0].classList.add('active');
    refreshHow();
  }



  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      setTimeout(() => entry.target.classList.add('visible'), siblings.indexOf(entry.target) * 80);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
 const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const t0     = performance.now();
    const tick   = (now) => {
      const p = Math.min((now - t0) / 2200, 1);
      el.textContent = Math.round(easeOut(p) * target).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('en-IN');
    };
    requestAnimationFrame(tick);
  };

  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      animateCount(e.target);
      countObs.unobserve(e.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.count').forEach(el => countObs.observe(el));


  
  const ecoTrack = document.getElementById('ecoTrack');
  if (ecoTrack) {
    const w = ecoTrack.parentElement;
    w.addEventListener('mouseenter', () => ecoTrack.style.animationPlayState = 'paused');
    w.addEventListener('mouseleave', () => ecoTrack.style.animationPlayState = 'running');
  }



  const tickerRow = document.querySelector('.ticker-row');
  if (tickerRow) {
    const tw = tickerRow.closest('.ticker');
    if (tw) {
      tw.addEventListener('mouseenter', () => tickerRow.style.animationPlayState = 'paused');
      tw.addEventListener('mouseleave', () => tickerRow.style.animationPlayState = 'running');
    }
  }


  
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links li a');

  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) cur = s.id; });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${cur}`);
    });
  }, { passive: true });



  const nlBtn   = document.querySelector('.nl-row button');
  const nlInput = document.querySelector('.nl-row input');

  if (nlBtn && nlInput) {
    const subscribe = () => {
      const v = nlInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        nlInput.style.outline = '1.5px solid tomato';
        setTimeout(() => nlInput.style.outline = '', 1500);
        return;
      }
      nlBtn.textContent      = '✓ Done!';
      nlBtn.style.background = 'var(--accent)';
      nlInput.value          = '';
      nlInput.placeholder    = 'Thanks! 🎉';
      setTimeout(() => {
        nlBtn.textContent      = 'Subscribe';
        nlBtn.style.background = '';
        nlInput.placeholder    = 'your@email.com';
      }, 3000);
    };
    nlBtn.addEventListener('click', subscribe);
    nlInput.addEventListener('keydown', e => { if (e.key === 'Enter') subscribe(); });
  }


 
  document.querySelectorAll('.srv-card, .testi-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x =  ((e.clientX - r.left) / r.width  - 0.5) * 8;
      const y = -((e.clientY - r.top)  / r.height - 0.5) * 8;
      card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });


}); 