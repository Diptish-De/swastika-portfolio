/* ============================================================
   SWASTIKA BHATTACHARYYA — ARCHITECT PORTFOLIO
   Premium JavaScript: Lenis, GSAP, SplitType, Magnetic, etc.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // LENIS SMOOTH SCROLL
  // ============================================
  // ============================================
  // LENIS SMOOTH SCROLL & GSAP SETUP
  // ============================================
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      smoothWheel: true,
      infinite: false,
    });

    // Register ScrollTrigger if GSAP is available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    } else {
      // Fallback loop if GSAP is not loaded
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  const hasSplitType = typeof SplitType !== 'undefined';

  // ============================================
  // PRELOADER (show only once per session)
  // ============================================
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    if (sessionStorage.getItem('sb-preloader-shown')) {
      preloader.remove();
    } else {
      sessionStorage.setItem('sb-preloader-shown', '1');
      setTimeout(() => { preloader.classList.add('done'); }, 3000);
      setTimeout(() => { preloader.remove(); }, 3600);
    }
  }

  // ============================================
  // THEME TOGGLE (Dark/Light)
  // ============================================
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('sb-theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      if (next === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      localStorage.setItem('sb-theme', next);
    });
  }

  // ============================================
  // CUSTOM CURSOR
  // ============================================
  const cursor = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor-dot');
  if (cursor && cursorDot) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      dotX += (mouseX - dotX) * 0.25;
      dotY += (mouseY - dotY) * 0.25;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      cursorDot.style.left = dotX + 'px';
      cursorDot.style.top = dotY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverElements = document.querySelectorAll('a, button, .project-card, .filter-btn, input, textarea, select, .horizontal-showcase__card');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));
    });
  }

  // ============================================
  // GSAP HERO TEXT SPLIT ANIMATIONS
  // ============================================
  if (hasGSAP && hasSplitType) {
    const heroTag = document.querySelector('.hero__tag');
    const heroTitle = document.querySelector('.hero__title');
    const heroSubtitle = document.querySelector('.hero__subtitle');
    const heroCta = document.querySelector('.hero__cta');
    const heroScroll = document.querySelector('.hero__scroll');

    // Remove CSS animations — GSAP takes over
    [heroTag, heroTitle, heroSubtitle, heroCta, heroScroll].forEach(el => {
      if (el) {
        el.style.animation = 'none';
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
      }
    });

    if (heroTitle) {
      const split = new SplitType(heroTitle, { types: 'lines, words, chars' });

      // Wrap each line in overflow-hidden container
      if (split.lines) {
        split.lines.forEach(line => {
          const wrapper = document.createElement('div');
          wrapper.style.overflow = 'hidden';
          wrapper.style.display = 'block';
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });
      }

      gsap.set(heroTitle, { opacity: 1, transform: 'none' });

      const tl = gsap.timeline({ delay: 0.5 });

      if (heroTag) {
        tl.to(heroTag, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0);
      }
      if (split.chars) {
        tl.fromTo(split.chars,
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.7, stagger: 0.015, ease: 'power4.out' },
          0.3
        );
      }
      if (heroSubtitle) {
        tl.to(heroSubtitle, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.9);
      }
      if (heroCta) {
        tl.to(heroCta, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.1);
      }
      if (heroScroll) {
        tl.to(heroScroll, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.3);
      }
    }

    // Section titles — word reveal on scroll
    document.querySelectorAll('.section__title').forEach(title => {
      const split = new SplitType(title, { types: 'lines, words' });
      if (split.lines) {
        split.lines.forEach(line => {
          const wrapper = document.createElement('div');
          wrapper.style.overflow = 'hidden';
          wrapper.style.display = 'block';
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });
      }
      if (split.words) {
        gsap.fromTo(split.words,
          { y: '105%', opacity: 0 },
          {
            y: '0%', opacity: 1,
            duration: 0.6, stagger: 0.03, ease: 'power3.out',
            scrollTrigger: { trigger: title, start: 'top 85%', once: true }
          }
        );
      }
    });

    // Philosophy quote — word reveal
    const quoteEl = document.querySelector('.philosophy__quote');
    if (quoteEl) {
      const split = new SplitType(quoteEl, { types: 'lines, words' });
      if (split.lines) {
        split.lines.forEach(line => {
          const wrapper = document.createElement('div');
          wrapper.style.overflow = 'hidden';
          wrapper.style.display = 'block';
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });
      }
      if (split.words) {
        gsap.fromTo(split.words,
          { y: '105%', opacity: 0 },
          {
            y: '0%', opacity: 1,
            duration: 0.5, stagger: 0.02, ease: 'power3.out',
            scrollTrigger: { trigger: quoteEl, start: 'top 80%', once: true }
          }
        );
      }
    }

    // About page heading
    const aboutH1 = document.querySelector('.about-hero__text h1');
    if (aboutH1) {
      const split = new SplitType(aboutH1, { types: 'lines, words' });
      if (split.lines) {
        split.lines.forEach(line => {
          const wrapper = document.createElement('div');
          wrapper.style.overflow = 'hidden';
          wrapper.style.display = 'block';
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });
      }
      if (split.words) {
        gsap.fromTo(split.words,
          { y: '105%', opacity: 0 },
          {
            y: '0%', opacity: 1,
            duration: 0.6, stagger: 0.04, ease: 'power3.out',
            scrollTrigger: { trigger: aboutH1, start: 'top 85%', once: true }
          }
        );
      }
    }
  }

  // ============================================
  // IMAGE REVEAL (Gold Wipe Observer)
  // ============================================
  const revealImages = document.querySelectorAll('.reveal-image');
  if (revealImages.length > 0) {
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), 150);
          imgObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    revealImages.forEach(el => imgObserver.observe(el));
  }

  // ============================================
  // MAGNETIC BUTTONS
  // ============================================
  const magneticEls = document.querySelectorAll('.hero__cta, .filter-btn, .form-submit, .contact-socials a, .theme-toggle');
  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      el.style.transition = 'transform 0.1s linear';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
  });

  // ============================================
  // HORIZONTAL SCROLL SHOWCASE (GSAP ScrollTrigger)
  // ============================================
  if (hasGSAP) {
    const hSection = document.querySelector('.horizontal-showcase');
    const hTrack = document.querySelector('.horizontal-showcase__track');
    if (hSection && hTrack) {
      const getScrollAmount = () => hTrack.scrollWidth - window.innerWidth;
      gsap.to(hTrack, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: hSection,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
        }
      });
    }
  }

  // ============================================
  // SCROLL REVEAL (IntersectionObserver)
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ============================================
  // NAVBAR SCROLL
  // ============================================
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    });
  }

  // ============================================
  // HAMBURGER MENU
  // ============================================
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.nav__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // PAGE TRANSITION
  // ============================================
  const transitionOverlay = document.querySelector('.page-transition');
  if (transitionOverlay) {
    transitionOverlay.classList.add('entering');
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          transitionOverlay.classList.remove('entering');
          transitionOverlay.classList.add('leaving');
          setTimeout(() => { window.location.href = href; }, 200);
        });
      }
    });
  }

  // ============================================
  // ACTIVE NAV LINK
  // ============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ============================================
  // PORTFOLIO FILTER
  // ============================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.portfolio-grid .project-card');
  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }

  // ============================================
  // CONTACT FORM
  // ============================================
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.form-submit');
      submitBtn.textContent = 'MESSAGE SENT ✓';
      submitBtn.style.background = '#2a4d8f';
      submitBtn.style.color = '#f0ede8';
      setTimeout(() => {
        submitBtn.textContent = 'SEND MESSAGE';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ============================================
  // TILT EFFECT ON PROJECT CARDS
  // ============================================
  if (window.innerWidth > 768) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -4;
        const rotateY = (x - centerX) / centerX * 4;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
      });
    });
  }

  // ============================================
  // ENHANCED COUNTER (easeOutExpo)
  // ============================================
  const statNumbers = document.querySelectorAll('.stat__number[data-count]');
  if (statNumbers.length > 0) {
    const easeOutExpo = (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const duration = 2000;
          const startTime = performance.now();
          function updateCounter(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutExpo(progress);
            el.textContent = Math.floor(easedProgress * target) + suffix;
            if (progress < 1) requestAnimationFrame(updateCounter);
          }
          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => counterObserver.observe(el));
  }

});
