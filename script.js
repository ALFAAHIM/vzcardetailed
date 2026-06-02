// ================================================================
//  VZ DETAILED – Premium Interactions & Animations
// ================================================================

(function() {
  'use strict';

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Scrolled class
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile Menu ----------
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-links');

  function closeMenu() {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        hamburger.classList.add('open');
        navMenu.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }
    });

    // Close on link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ---------- Hero Canvas Scroll Animation ----------
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const loader = document.getElementById('hero-loader');
  const loaderPercentage = document.getElementById('loader-percentage');
  const loaderBar = document.getElementById('loader-bar');
  const heroBrand = document.getElementById('hero-title');
  const heroSection = document.getElementById('home');
  const heroGlow = document.getElementById('hero-glow');

  const frameCount = 120;
  const images = [];
  let loadedCount = 0;
  let lastFrameDrawn = -1;
  let lastWidth = window.innerWidth;

  function getFramePath(index) {
    const padIndex = String(index).padStart(3, '0');
    return `images/hero-scroll/ezgif-frame-${padIndex}.png`;
  }

  let canvasDimensionsSet = false;

  function setCanvasDimensions(img) {
    if (canvasDimensionsSet || !canvas) return;
    
    // Set fixed canvas size matching the source images resolution (prevents scaling artifacts and keeps visual quality 100% sharp)
    canvas.width = img.naturalWidth || 1920;
    canvas.height = img.naturalHeight || 1080;
    
    // Configure high quality scaling smoothing
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }
    
    canvasDimensionsSet = true;
  }

  function renderFrame(index) {
    if (!ctx || !canvas || images.length === 0) return;
    const imgIndex = Math.min(frameCount, Math.max(1, index)) - 1;
    const img = images[imgIndex];
    if (img && img.complete && img.naturalWidth !== 0) {
      if (!canvasDimensionsSet) {
        setCanvasDimensions(img);
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastFrameDrawn = index;
    }
  }

  function getScrollFraction() {
    if (!heroSection) return 0;
    const heroHeight = heroSection.offsetHeight || window.innerHeight;
    const currentScroll = window.scrollY;
    return Math.min(1, Math.max(0, currentScroll / heroHeight));
  }

  let ticking = false;

  function updateSequence() {
    const fraction = getScrollFraction();
    const frameIndex = Math.min(frameCount, Math.max(1, Math.ceil(fraction * frameCount)));

    if (frameIndex !== lastFrameDrawn) {
      renderFrame(frameIndex);
    }

    // Parallax effect on the canvas itself (moves slower than the page scroll)
    if (canvas) {
      const translateY = window.scrollY * 0.18; // Moves canvas down relative to section at 18% scroll rate
      canvas.style.transform = `translateY(${translateY}px)`;
    }

    // Hero title fade and scale parallax effect
    if (heroBrand) {
      const textFadeFraction = Math.min(1, fraction / 0.5); // Fades out completely by 50% scroll
      const opacity = 1 - textFadeFraction;
      const scale = 1 + textFadeFraction * 0.12;
      const translateY = -textFadeFraction * 60; // Moves up 60px as it fades

      heroBrand.style.opacity = opacity;
      heroBrand.style.transform = `scale(${scale}) translateY(${translateY}px)`;
    }

    // Hero glow parallax offset
    if (heroGlow) {
      heroGlow.style.transform = `translateX(-50%) translateY(${fraction * -120}px)`;
    }
  }

  function onScrollSequence() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateSequence();
        ticking = false;
      });
      ticking = true;
    }
  }

  function resizeCanvas() {
    // Canvas dimensions are fixed to the source image resolution.
    // CSS handles the cover scaling dynamically, so we only need to trigger a redraw.
    updateSequence();
  }

  function preloadImages() {
    return new Promise((resolve) => {
      let hasResolved = false;
      
      const timeout = setTimeout(() => {
        if (!hasResolved) {
          console.warn("Preload timeout reached, enabling animation.");
          resolve();
        }
      }, 15000);

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
          loadedCount++;
          const percent = Math.round((loadedCount / frameCount) * 100);
          if (loaderPercentage) loaderPercentage.textContent = `${percent}%`;
          if (loaderBar) loaderBar.style.width = `${percent}%`;

          // Draw first frame immediately when it's loaded to avoid blank canvas
          if (i === 1 && loadedCount < frameCount) {
            renderFrame(1);
          }

          if (loadedCount === frameCount) {
            clearTimeout(timeout);
            hasResolved = true;
            resolve();
          }
        };
        img.onerror = () => {
          loadedCount++;
          const percent = Math.round((loadedCount / frameCount) * 100);
          if (loaderPercentage) loaderPercentage.textContent = `${percent}%`;
          if (loaderBar) loaderBar.style.width = `${percent}%`;

          if (loadedCount === frameCount) {
            clearTimeout(timeout);
            hasResolved = true;
            resolve();
          }
        };
        images.push(img);
      }
    });
  }

  // Initialize scroll sequence
  preloadImages().then(() => {
    // Hide loader
    if (loader) {
      loader.classList.add('fade-out');
      // Completely remove from accessibility tree after transition
      setTimeout(() => {
        loader.style.display = 'none';
      }, 800);
    }

    // Set canvas dimensions
    resizeCanvas();

    // Bind event listeners
    window.addEventListener('scroll', onScrollSequence, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Initial render
    updateSequence();

    // Trigger hero text reveal content
    setTimeout(() => {
      document.querySelectorAll('.hero .reveal-up').forEach(el => {
        el.classList.add('visible');
      });
    }, 150);
  });

  // ---------- Scroll Reveal ----------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  // ---------- Service Cards Hover Glow Tracking ----------
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });

  // ---------- Contact Form ----------
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const inputs = contactForm.querySelectorAll('[required]');
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#ef4444';
          input.addEventListener('input', () => {
            input.style.borderColor = '';
          }, { once: true });
        }
      });

      if (!valid) return;

      // Simulate send
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="animation: spin 1s linear infinite">
            <circle cx="12" cy="12" r="10" stroke-dasharray="31.4" stroke-dashoffset="10"/>
          </svg>
          Sending...
        `;
      }

      setTimeout(() => {
        if (formSuccess) {
          formSuccess.removeAttribute('hidden');
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        contactForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            Send Enquiry
          `;
        }
      }, 1800);
    });
  }

  // ---------- Smooth scroll for anchor links ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---------- Gallery Lightbox (simple) ----------
  const galleryItems = document.querySelectorAll('.gallery-item');

  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image viewer');
  lightbox.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,0.95);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; pointer-events: none;
    transition: opacity 0.3s cubic-bezier(0.4,0,0.2,1);
    padding: 20px;
    cursor: zoom-out;
    backdrop-filter: blur(8px);
  `;

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = `
    max-width: min(90vw, 1000px); max-height: 85vh;
    border-radius: 14px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.8);
    transform: scale(0.92);
    transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
    object-fit: contain;
    cursor: default;
  `;

  const lightboxClose = document.createElement('button');
  lightboxClose.innerHTML = '✕';
  lightboxClose.setAttribute('aria-label', 'Close image viewer');
  lightboxClose.style.cssText = `
    position: absolute; top: 20px; right: 24px;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.2);
    color: white; font-size: 1.2rem; font-weight: 700;
    width: 44px; height: 44px; border-radius: 50%;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
  `;
  lightboxClose.addEventListener('mouseenter', () => lightboxClose.style.background = 'rgba(255,255,255,0.2)');
  lightboxClose.addEventListener('mouseleave', () => lightboxClose.style.background = 'rgba(255,255,255,0.1)');

  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(lightboxClose);
  document.body.appendChild(lightbox);

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.style.pointerEvents = 'all';
    requestAnimationFrame(() => {
      lightbox.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.92)';
    setTimeout(() => {
      lightbox.style.pointerEvents = 'none';
      document.body.style.overflow = '';
    }, 300);
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) openLightbox(img.src, img.alt);
    });
    item.style.cursor = 'pointer';
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ---------- Add spin animation for form loading ----------
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  // ---------- Stat Counter Animation ----------
  function animateValue(el, start, end, suffix, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(easeOut * (end - start) + start) + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNums = entry.target.querySelectorAll('.stat-num');
        statNums.forEach(num => {
          const text = num.textContent;
          const numMatch = text.match(/\d+/);
          const suffix = text.replace(/\d+/, '').replace(num.querySelector('.stat-plus')?.textContent || '', '');
          if (numMatch) {
            const end = parseInt(numMatch[0]);
            num.innerHTML = `0<span class="stat-plus">${num.querySelector('.stat-plus')?.textContent || ''}</span>`;
            const span = num.childNodes[0];
            animateValue({ set textContent(v) { span.textContent = v; } }, 0, end, '', 1200);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.getElementById('hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

})();
