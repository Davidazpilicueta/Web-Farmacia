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
