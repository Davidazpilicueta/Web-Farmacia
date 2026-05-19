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
