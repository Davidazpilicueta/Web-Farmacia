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
