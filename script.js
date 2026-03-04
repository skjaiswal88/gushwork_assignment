/* =============================================================
   SCRIPT.JS — Mangalam HDPE Pipes Product Page
   =============================================================
   Features:
   1. Sticky Header (hidden first, shows on scroll up after fold)
   2. Image Carousel with arrow nav, thumbnails, and zoom
   3. Mobile Menu Toggle + Dropdown
   4. FAQ Accordion (single-open)
   5. Applications Carousel (arrow + touch)
   6. Manufacturing Process Tabs (desktop) + Carousel (mobile)
   7. Testimonials Drag/Touch scroll
   8. Email Catalogue Form
   9. Contact Form Handling
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------
  // 1. STICKY HEADER
  // ---------------------------------------------------------------
  const header = document.querySelector('.header');
  let lastScrollY = window.scrollY;
  const stickyThreshold = window.innerHeight * 0.6;

  function handleScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > stickyThreshold) {
      header.classList.add('is-sticky');

      if (currentScrollY > lastScrollY) {
        // Scrolling down => hide
        header.classList.add('is-hidden');
      } else {
        // Scrolling up => show
        header.classList.remove('is-hidden');
      }
    } else {
      header.classList.remove('is-sticky', 'is-hidden');
    }

    lastScrollY = currentScrollY;
  }

  if (header) {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ---------------------------------------------------------------
  // 2. IMAGE CAROUSEL + ZOOM
  // ---------------------------------------------------------------
  const mainImage = document.querySelector('.product__main-image');
  const thumbnails = document.querySelectorAll('.product__thumb');
  const prevBtn = document.querySelector('.product__arrow--left');
  const nextBtn = document.querySelector('.product__arrow--right');
  const zoomPreview = document.querySelector('.product__zoom-preview');
  const mainImageWrap = document.querySelector('.product__main-image-wrap');
  let currentIndex = 0;
  const images = [];

  // Build images array from thumbnails (use data-full for high-res, fallback to src)
  thumbnails.forEach((thumb, i) => {
    images.push(thumb.getAttribute('data-full') || thumb.src);
  });

  function setActiveImage(idx) {
    if (!images.length || !mainImage) return;
    currentIndex = (idx + images.length) % images.length;
    mainImage.src = images[currentIndex];

    // Sync zoom preview if currently visible (e.g. keyboard nav while hovering)
    if (zoomPreview && zoomPreview.style.display === 'block') {
      zoomPreview.style.backgroundImage = `url('${mainImage.src}')`;
    }

    thumbnails.forEach((t, i) => {
      t.classList.toggle('product__thumb--active', i === currentIndex);
    });
  }

  // Thumbnail click
  thumbnails.forEach((thumb, i) => {
    thumb.addEventListener('click', () => setActiveImage(i));
  });

  // Arrow navigation
  if (prevBtn) {
    prevBtn.addEventListener('click', () => setActiveImage(currentIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => setActiveImage(currentIndex + 1));
  }

  // Keyboard navigation (skip when user is typing in a form field)
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowLeft' && images.length) setActiveImage(currentIndex - 1);
    if (e.key === 'ArrowRight' && images.length) setActiveImage(currentIndex + 1);
  });

  // Zoom on hover
  if (mainImageWrap && zoomPreview && mainImage) {
    mainImageWrap.addEventListener('mouseenter', () => {
      zoomPreview.style.display = 'block';
      zoomPreview.style.backgroundImage = `url('${mainImage.src}')`;
    });

    mainImageWrap.addEventListener('mousemove', (e) => {
      const rect = mainImageWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;

      zoomPreview.style.backgroundPosition = `${percentX}% ${percentY}%`;

      // Position the zoom preview to the right of the gallery
      zoomPreview.style.left = `${rect.width + 20}px`;
      zoomPreview.style.top = `${y - 100}px`;
    });

    mainImageWrap.addEventListener('mouseleave', () => {
      zoomPreview.style.display = 'none';
    });
  }

  // ---------------------------------------------------------------
  // 3. MOBILE MENU TOGGLE + DROPDOWN
  // ---------------------------------------------------------------
  const menuToggle = document.querySelector('.header__menu-toggle');
  const nav = document.querySelector('.header__nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      const isOpen = nav.classList.contains('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (nav && nav.classList.contains('is-open')) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Dropdown toggle
  const dropdowns = document.querySelectorAll('.header__dropdown');
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.header__dropdown-toggle');
    const menu = dropdown.querySelector('.header__dropdown-menu');

    if (toggle && menu) {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        menu.classList.toggle('is-open');
      });
    }
  });

  // Close dropdowns on clicking outside
  document.addEventListener('click', (e) => {
    dropdowns.forEach(dropdown => {
      const menu = dropdown.querySelector('.header__dropdown-menu');
      if (menu && !dropdown.contains(e.target)) {
        menu.classList.remove('is-open');
      }
    });
  });

  // ---------------------------------------------------------------
  // 4. FAQ ACCORDION (single-open)
  // ---------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq__question');

    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-active');

        // Close all
        faqItems.forEach(fi => {
          fi.classList.remove('is-active');
          const answer = fi.querySelector('.faq__answer');
          if (answer) answer.setAttribute('aria-hidden', 'true');
          const btn = fi.querySelector('.faq__question');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        // Open clicked (if it wasn't already open)
        if (!isOpen) {
          item.classList.add('is-active');
          const answer = item.querySelector('.faq__answer');
          if (answer) answer.setAttribute('aria-hidden', 'false');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // ---------------------------------------------------------------
  // 5. APPLICATIONS CAROUSEL
  // ---------------------------------------------------------------
  const appPrevBtn = document.getElementById('appPrev');
  const appNextBtn = document.getElementById('appNext');
  const appTrack = document.querySelector('.applications__track');

  if (appTrack) {
    let appScrollPos = 0;
    const cardWidth = 324; // card width (300) + gap (24)

    if (appPrevBtn) {
      appPrevBtn.addEventListener('click', () => {
        appScrollPos = Math.max(0, appScrollPos - cardWidth);
        appTrack.style.transform = `translateX(-${appScrollPos}px)`;
      });
    }

    if (appNextBtn) {
      appNextBtn.addEventListener('click', () => {
        const maxScroll = appTrack.scrollWidth - appTrack.parentElement.offsetWidth;
        appScrollPos = Math.min(maxScroll, appScrollPos + cardWidth);
        appTrack.style.transform = `translateX(-${appScrollPos}px)`;
      });
    }

    // Touch swipe support for applications carousel
    let appTouchStartX = 0;
    let appTouchEndX = 0;

    appTrack.addEventListener('touchstart', (e) => {
      appTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    appTrack.addEventListener('touchend', (e) => {
      appTouchEndX = e.changedTouches[0].screenX;
      const diff = appTouchStartX - appTouchEndX;

      // Skip custom swipe if carousel is in native-scroll mode (mobile)
      const isNativeScroll = getComputedStyle(appTrack.parentElement).overflowX === 'auto';
      if (isNativeScroll) return;

      if (Math.abs(diff) > 50) {
        if (diff > 0 && appNextBtn) {
          appNextBtn.click();
        } else if (diff < 0 && appPrevBtn) {
          appPrevBtn.click();
        }
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------------
  // 6. MANUFACTURING PROCESS — Desktop Tabs
  // ---------------------------------------------------------------
  const processTabs = document.querySelectorAll('.process__tab');
  const processPanels = document.querySelectorAll('.process__panel');

  processTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // Remove active from all tabs & panels
      processTabs.forEach(t => {
        t.classList.remove('process__tab--active');
        t.setAttribute('aria-selected', 'false');
      });
      processPanels.forEach(p => p.classList.remove('process__panel--active'));

      // Activate selected
      tab.classList.add('process__tab--active');
      tab.setAttribute('aria-selected', 'true');

      const targetPanel = document.getElementById('panel-' + target);
      if (targetPanel) {
        targetPanel.classList.add('process__panel--active');
      }
    });
  });

  // ---------------------------------------------------------------
  // 6b. MANUFACTURING PROCESS — Mobile Carousel
  // ---------------------------------------------------------------
  class ManufacturingCarousel {
    constructor() {
      this.slides = document.querySelectorAll('.process__slide');
      this.prevBtn = document.getElementById('processPrev');
      this.nextBtn = document.getElementById('processNext');
      this.stepBadge = document.querySelector('.process__step-badge');
      this.currentSlide = 0;
      this.totalSlides = this.slides.length;

      if (this.totalSlides === 0) return;
      this.init();
    }

    init() {
      this.updateSlide();
      this.bindEvents();
    }

    bindEvents() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.prev());
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.next());
      }

      // Touch/swipe support
      const slidesContainer = document.querySelector('.process__slides');
      if (slidesContainer) {
        let touchStartX = 0;
        let touchEndX = 0;

        slidesContainer.addEventListener('touchstart', (e) => {
          touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slidesContainer.addEventListener('touchend', (e) => {
          touchEndX = e.changedTouches[0].screenX;
          const diff = touchStartX - touchEndX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) this.next();
            else this.prev();
          }
        }, { passive: true });
      }
    }

    updateSlide() {
      this.slides.forEach((slide, i) => {
        slide.classList.toggle('process__slide--active', i === this.currentSlide);
      });

      if (this.stepBadge) {
        const stepNames = ['Raw Material', 'Extrusion', 'Cooling', 'Sizing', 'Quality Control', 'Marking', 'Cutting', 'Packaging'];
        const name = stepNames[this.currentSlide] || '';
        this.stepBadge.textContent = `Step ${this.currentSlide + 1}/${this.totalSlides}: ${name}`;
      }

      if (this.prevBtn) {
        this.prevBtn.disabled = this.currentSlide === 0;
      }
      if (this.nextBtn) {
        this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
      }
    }

    prev() {
      if (this.currentSlide > 0) {
        this.currentSlide--;
        this.updateSlide();
      }
    }

    next() {
      if (this.currentSlide < this.totalSlides - 1) {
        this.currentSlide++;
        this.updateSlide();
      }
    }
  }

  new ManufacturingCarousel();

  // ---------------------------------------------------------------
  // 7. TESTIMONIALS — Drag / Touch scroll
  // ---------------------------------------------------------------
  const testimonialsCarousel = document.querySelector('.testimonials__carousel');

  if (testimonialsCarousel) {
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialsCarousel.addEventListener('mousedown', (e) => {
      isDown = true;
      testimonialsCarousel.style.cursor = 'grabbing';
      startX = e.pageX - testimonialsCarousel.offsetLeft;
      scrollLeft = testimonialsCarousel.scrollLeft;
    });

    testimonialsCarousel.addEventListener('mouseleave', () => {
      isDown = false;
      testimonialsCarousel.style.cursor = 'grab';
    });

    testimonialsCarousel.addEventListener('mouseup', () => {
      isDown = false;
      testimonialsCarousel.style.cursor = 'grab';
    });

    testimonialsCarousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialsCarousel.offsetLeft;
      const walk = (x - startX) * 2;
      testimonialsCarousel.scrollLeft = scrollLeft - walk;
    });

    testimonialsCarousel.style.cursor = 'grab';
  }

  // ---------------------------------------------------------------
  // 8. EMAIL CATALOGUE FORM
  // ---------------------------------------------------------------
  const sendCatalogueBtn = document.getElementById('sendCatalogueBtn');
  const emailInput = document.querySelector('.faq__email-input');

  if (sendCatalogueBtn && emailInput) {
    sendCatalogueBtn.addEventListener('click', () => {
      const email = emailInput.value.trim();
      if (!email) {
        alert('Please enter your email address.');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(email)) {
        alert('Thank you! The catalogue will be sent to ' + email);
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }

  // ---------------------------------------------------------------
  // 9. CONTACT FORM HANDLING
  // ---------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = contactForm.querySelector('input[name="fullName"]');
      const contactEmailInput = contactForm.querySelector('input[name="email"]');
      const name = nameInput ? nameInput.value.trim() : '';
      const email = contactEmailInput ? contactEmailInput.value.trim() : '';

      if (name && email) {
        alert(`Thank you, ${name}! We'll contact you at ${email} shortly.`);
        contactForm.reset();
      } else {
        alert('Please fill in all required fields.');
      }
    });
  }

  // ---------------------------------------------------------------
  // 10. INTERSECTION OBSERVER — Fade-in animations
  // ---------------------------------------------------------------
  const animateElements = document.querySelectorAll(
    '.features__card, .portfolio__card, .specs__table, ' +
    '.faq__item, .applications__card, .testimonials__card'
  );

  if ('IntersectionObserver' in window && animateElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);

          // After fade-in completes, remove inline styles so CSS hover transitions work
          setTimeout(() => {
            entry.target.style.transition = '';
            entry.target.style.opacity = '';
            entry.target.style.transform = '';
          }, 700);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animateElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // ---------------------------------------------------------------
  // 11. SMOOTH SCROLL for anchor links
  // ---------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return; // skip bare fragment links
      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } catch (_) { /* invalid selector, ignore */ }
    });
  });

  // Initialize first image
  if (thumbnails.length > 0) {
    setActiveImage(0);
  }
});
