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
