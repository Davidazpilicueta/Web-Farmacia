/* ===== navigation.js ===== */
/**
 * navigation.js — Farmacia Vero Salvador
 * Gestiona: menú hamburguesa, header scroll, nav activa, smooth scroll
 */

(function () {
  'use strict';

  const header     = document.getElementById('header');
  const hamburger  = document.getElementById('hamburger');
  const mainNav    = document.getElementById('mainNav');
  const navLinks   = document.querySelectorAll('.header__nav-link');
  const sections   = document.querySelectorAll('section[id], div[id="inicio"]');

  // ── Header scroll ──────────────────────────

  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  function updateHeader() {
    if (lastScrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
    updateActiveNavLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ── Hamburguesa / Mobile Nav ────────────────

  function openMenu() {
    hamburger.classList.add('open');
    mainNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Focus primer enlace para accesibilidad
    const firstLink = mainNav.querySelector('.header__nav-link');
    if (firstLink) firstLink.focus();
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mainNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = mainNav.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Cerrar al hacer click en un enlace
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Cerrar al hacer click fuera del menú
  document.addEventListener('click', function (e) {
    if (
      mainNav.classList.contains('open') &&
      !mainNav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // Cerrar al redimensionar a desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024 && mainNav.classList.contains('open')) {
      closeMenu();
    }
  });

  // ── Smooth Scroll ───────────────────────────

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = parseInt(
        getComputedStyle(document.documentElement)
          .getPropertyValue('--header-height')
      ) || 72;

      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  });

  // ── Enlace activo según sección visible ─────

  function updateActiveNavLink() {
    const scrollMid = window.scrollY + window.innerHeight * 0.4;
    let current = '';

    sections.forEach(function (section) {
      const top = section.offsetTop;
      if (scrollMid >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current);
    });
  }

  // Inicializar en load
  updateActiveNavLink();

  // ── Marcar enlace activo en páginas internas ─

  (function detectPageLink() {
    const page = window.location.pathname.split('/').pop();
    if (!page || page === 'index.html' || page === '') return;

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === page) link.classList.add('active');
    });
  })();

})();


/* ===== animations.js ===== */
/**
 * animations.js — Farmacia Vero Salvador
 * Gestiona: scroll animations (Intersection Observer), contadores animados
 */

(function () {
  'use strict';

  // ── Fade-in al scroll (Intersection Observer) ──

  const animatedEls = document.querySelectorAll(
    '.animate-fade-up, .animate-fade-left, .animate-fade-right, .animate-fade-in'
  );

  if ('IntersectionObserver' in window && animatedEls.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Retrasar hijos en grids para efecto cascada
            const siblings = Array.from(
              entry.target.parentElement.querySelectorAll(
                '.animate-fade-up, .animate-fade-left, .animate-fade-right, .animate-fade-in'
              )
            );
            const idx = siblings.indexOf(entry.target);
            const delay = Math.min(idx * 80, 400); // máx 400ms

            setTimeout(function () {
              entry.target.classList.add('visible');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '-60px 0px -60px 0px',
        threshold: 0.12,
      }
    );

    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: mostrar todo sin animación
    animatedEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ── Contador animado en Hero ────────────────

  const counters = document.querySelectorAll('.hero__stat-number[data-target]');

  function animateCounter(el) {
    const target  = parseInt(el.getAttribute('data-target'), 10);
    const suffix  = el.getAttribute('data-suffix') || '';
    const duration = 1800; // ms
    const start    = performance.now();

    function easeOutQuad(t) {
      return t * (2 - t);
    }

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOutQuad(progress) * target);

      el.textContent = value.toLocaleString('es-ES') + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('es-ES') + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      counter.textContent = '0';
      counterObserver.observe(counter);
    });
  }


})();


/* ===== form.js ===== */
/**
 * form.js — Farmacia Vero Salvador
 * Validación completa del formulario de contacto
 */

(function () {
  'use strict';

  const form        = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name:    { el: document.getElementById('name'),    err: document.getElementById('nameError')    },
    email:   { el: document.getElementById('email'),   err: document.getElementById('emailError')   },
    phone:   { el: document.getElementById('phone'),   err: document.getElementById('phoneError')   },
    message: { el: document.getElementById('message'), err: document.getElementById('messageError') },
  };

  const submitBtn   = form.querySelector('.form-submit');
  const successMsg  = document.getElementById('formSuccess');

  // ── Expresiones regulares ───────────────────

  const REGEX = {
    email: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
    phone: /^(\+34\s?)?[6-9]\d{2}[\s\-]?\d{3}[\s\-]?\d{3}$/,
  };

  // ── Validadores individuales ────────────────

  const validators = {
    name: function (val) {
      if (!val.trim()) return 'El nombre es obligatorio.';
      if (val.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
      if (val.trim().length > 100) return 'El nombre es demasiado largo.';
      return '';
    },
    email: function (val) {
      if (!val.trim()) return 'El email es obligatorio.';
      if (!REGEX.email.test(val.trim())) return 'Introduce un email válido (ej: nombre@email.com).';
      return '';
    },
    phone: function (val) {
      if (!val.trim()) return ''; // Opcional
      if (!REGEX.phone.test(val.trim())) return 'Introduce un teléfono español válido (ej: 600 123 456).';
      return '';
    },
    message: function (val) {
      if (!val.trim()) return 'El mensaje es obligatorio.';
      if (val.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
      if (val.trim().length > 2000) return 'El mensaje no puede superar los 2000 caracteres.';
      return '';
    },
  };

  // ── Mostrar / ocultar error ─────────────────

  function setError(fieldName, message) {
    const { el, err } = fields[fieldName];
    err.textContent = message;
    if (message) {
      el.classList.add('error');
      el.classList.remove('success');
      el.setAttribute('aria-invalid', 'true');
      err.setAttribute('role', 'alert');
    } else {
      el.classList.remove('error');
      el.classList.add('success');
      el.setAttribute('aria-invalid', 'false');
      err.removeAttribute('role');
    }
  }

  function clearState(fieldName) {
    const { el, err } = fields[fieldName];
    el.classList.remove('error', 'success');
    el.removeAttribute('aria-invalid');
    err.textContent = '';
  }

  // ── Validación en tiempo real ───────────────

  Object.keys(fields).forEach(function (name) {
    const { el } = fields[name];

    el.addEventListener('input', function () {
      if (el.value.trim() === '' && name !== 'phone') {
        clearState(name);
        return;
      }
      const error = validators[name](el.value);
      setError(name, error);
    });

    el.addEventListener('blur', function () {
      const error = validators[name](el.value);
      setError(name, error);
    });
  });

  // ── Envío del formulario ────────────────────

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validar todos los campos
    let hasErrors = false;
    Object.keys(fields).forEach(function (name) {
      const error = validators[name](fields[name].el.value);
      setError(name, error);
      if (error) hasErrors = true;
    });

    if (hasErrors) {
      // Focus al primer campo con error
      const firstError = form.querySelector('.form-input.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simular envío
    sendForm();
  });

  function sendForm() {
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    // Simular latencia de red
    setTimeout(function () {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Enviar Mensaje <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg>';

      // Mostrar éxito
      if (successMsg) {
        successMsg.removeAttribute('hidden');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Resetear formulario
      form.reset();
      Object.keys(fields).forEach(clearState);

      // Ocultar mensaje de éxito tras 6 segundos
      setTimeout(function () {
        if (successMsg) successMsg.setAttribute('hidden', '');
      }, 6000);

    }, 1500);
  }

})();


/* ===== main.js ===== */
/**
 * main.js — Farmacia Vero Salvador
 * Inicialización principal: scroll-to-top, lightbox galería
 */

(function () {
  'use strict';

  // ── Scroll To Top ───────────────────────────

  const scrollTopBtn = document.getElementById('scrollTop');

  if (scrollTopBtn) {
    window.addEventListener(
      'scroll',
      function () {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
      },
      { passive: true }
    );

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Lightbox / Modal de Galería ─────────────

  const modal      = document.getElementById('galleryModal');
  const modalImg   = document.getElementById('modalImg');
  const modalCap   = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');
  const modalPrev  = document.getElementById('modalPrev');
  const modalNext  = document.getElementById('modalNext');

  if (!modal) return;

  let currentIndex = 0;
  let galleryImages = [];

  function buildGalleryList() {
    galleryImages = Array.from(
      document.querySelectorAll('.gallery__item:not([aria-hidden="true"])')
    );
  }

  function openModal(index) {
    buildGalleryList();
    if (!galleryImages.length) return;

    currentIndex = ((index % galleryImages.length) + galleryImages.length) % galleryImages.length;
    showModalImage(currentIndex);

    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    modal.focus();
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function showModalImage(index) {
    const item    = galleryImages[index];
    const img     = item.querySelector('.gallery__img');
    const caption = item.getAttribute('data-caption') || item.querySelector('.gallery__placeholder span')?.textContent || '';

    if (img) {
      modalImg.removeAttribute('style');
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    } else {
      // Ítem sin imagen real — renderizar el placeholder como bloque coloreado
      const ph = item.querySelector('.gallery__placeholder');
      if (ph) {
        const bg = window.getComputedStyle(ph).background || ph.style.background;
        modalImg.style.background  = ph.style.background || bg;
        modalImg.style.width       = '100%';
        modalImg.style.maxWidth    = '800px';
        modalImg.style.height      = '480px';
        modalImg.style.objectFit  = 'none';
        modalImg.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
        modalImg.alt = caption;
      }
    }

    if (modalCap) modalCap.textContent = '';

    // Ocultar botones prev/next si solo hay 1 imagen
    if (galleryImages.length <= 1) {
      modalPrev.style.display = 'none';
      modalNext.style.display = 'none';
    } else {
      modalPrev.style.display = '';
      modalNext.style.display = '';
    }
  }

  // Abrir modal al hacer click en item
  document.addEventListener('click', function (e) {
    const item = e.target.closest('.gallery__item');
    if (!item) return;
    buildGalleryList();
    const idx = galleryImages.indexOf(item);
    if (idx !== -1) openModal(idx);
  });

  // Cerrar
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  // Navegación prev/next
  if (modalPrev) {
    modalPrev.addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      showModalImage(currentIndex);
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % galleryImages.length;
      showModalImage(currentIndex);
    });
  }

  // Teclado: flechas + Escape
  document.addEventListener('keydown', function (e) {
    if (modal.hasAttribute('hidden')) return;

    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && galleryImages.length > 1) {
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      showModalImage(currentIndex);
    }
    if (e.key === 'ArrowRight' && galleryImages.length > 1) {
      currentIndex = (currentIndex + 1) % galleryImages.length;
      showModalImage(currentIndex);
    }
  });

  // Swipe en móvil
  let touchStartX = 0;

  modal.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  modal.addEventListener('touchend', function (e) {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) < 50) return;
    if (delta < 0) {
      currentIndex = (currentIndex + 1) % galleryImages.length;
    } else {
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    }
    showModalImage(currentIndex);
  }, { passive: true });

  // ── Lazy loading manual (polyfill básico) ──

  if ('loading' in HTMLImageElement.prototype === false) {
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    const lazyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          lazyObserver.unobserve(img);
        }
      });
    });
    lazyImgs.forEach(function (img) { lazyObserver.observe(img); });
  }

})();
