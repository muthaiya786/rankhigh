/* Minimal Vanilla JS — Navigation, Dropdown, FAQ Accordion & Contact Form */
(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');

  function closeMobileNav(returnFocus) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (returnFocus) {
      menuToggle.focus();
    }
  }

  function openMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
  }

  if (menuToggle && mobileNav) {
    mobileNav.setAttribute('aria-hidden', 'true');

    menuToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileNav(false);
      } else {
        openMobileNav();
      }
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMobileNav(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (
        mobileNav.classList.contains('is-open') &&
        !mobileNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileNav(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileNav(true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 860 && mobileNav.classList.contains('is-open')) {
        closeMobileNav(false);
      }
    });
  }

  /* 2. Accessible Services Dropdown */
  var dropdown = document.querySelector('[data-dropdown]');
  if (dropdown) {
    var trigger = dropdown.querySelector('[data-dropdown-trigger]');
    if (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        var isOpen = dropdown.classList.contains('is-open');
        dropdown.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });

      dropdown.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          dropdown.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', function (event) {
        if (!dropdown.contains(event.target)) {
          dropdown.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && dropdown.classList.contains('is-open')) {
          dropdown.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });
    }
  }

  /* 3. Smooth Single-Open FAQ Behaviour (Progressive Enhancement) */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  /* 4. Contact Form Validation & Confirmation Feedback */
  var contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    var statusBox = contactForm.querySelector('[data-form-status]');

    function showError(fieldId, message) {
      var errEl = contactForm.querySelector('[data-error-for="' + fieldId + '"]');
      var inputEl = contactForm.querySelector('#' + fieldId);
      if (errEl) {
        if (!errEl.id) {
          errEl.id = fieldId + '-error';
        }
        errEl.textContent = message;
      }
      if (inputEl) {
        inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message && errEl) {
          inputEl.setAttribute('aria-describedby', errEl.id);
        } else {
          inputEl.removeAttribute('aria-describedby');
        }
      }
    }

    function clearErrors() {
      contactForm.querySelectorAll('[data-error-for]').forEach(function (el) {
        el.textContent = '';
      });
      contactForm.querySelectorAll('[aria-invalid="true"]').forEach(function (el) {
        el.setAttribute('aria-invalid', 'false');
        el.removeAttribute('aria-describedby');
      });
    }

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      var name = contactForm.querySelector('#full-name').value.trim();
      var email = contactForm.querySelector('#email').value.trim();
      var phone = contactForm.querySelector('#phone').value.trim();
      var service = contactForm.querySelector('#service').value.trim();
      var website = contactForm.querySelector('#website').value.trim();
      var valid = true;

      if (name.length < 2) {
        showError('full-name', 'Please enter your full name.');
        valid = false;
      }

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showError('email', 'Please enter a valid business email address.');
        valid = false;
      }

      var digits = phone.replace(/\D/g, '');
      if (digits.length < 10) {
        showError('phone', 'Please enter a valid 10-digit phone or WhatsApp number.');
        valid = false;
      }

      if (!service) {
        showError('service', 'Please select the primary service you need.');
        valid = false;
      }

      if (!valid) {
        if (statusBox) {
          statusBox.className = 'form-status is-error';
          statusBox.textContent = 'Please correct the highlighted fields and submit again.';
        }
        return;
      }

      if (statusBox) {
        var targetNote = website ? ' for ' + website : '';
        statusBox.className = 'form-status is-success';
        statusBox.textContent =
          'Thank you, ' +
          name +
          '. Your free audit request' +
          targetNote +
          ' has been recorded. Replace this handler in assets/js/main.js with your form endpoint or email backend to receive live submissions.';
      }

      contactForm.reset();
    });
  }

  /* 5. Dynamic Copyright Year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
