/* ==========================================================================
   Lake Okanagan Homes — Shared Interactive Script
   Navigation, Scroll Reveal, Lake Filtering, Lightbox, FAQ & Contact Form
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /* 1. Sticky Header Scroll State */
  const header = document.getElementById('site-header');
  if (header && header.classList.contains('site-header--transparent')) {
    const updateHeader = () => {
      if (window.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuClose = document.getElementById('mobile-menu-close');

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    if (menuClose) {
      menuClose.addEventListener('click', closeDrawer);
    }

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* 3. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 4. Home Page Lake Directory & Comparison Filter */
  const filterButtons = document.querySelectorAll('[data-lake-filter]');
  const lakeCards = document.querySelectorAll('[data-lake-tags]');
  const comparisonRows = document.querySelectorAll('[data-row-tags]');

  if (filterButtons.length && lakeCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-lake-filter');
        filterButtons.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });

        lakeCards.forEach((card) => {
          const tags = (card.getAttribute('data-lake-tags') || '').split(' ');
          const match = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !match);
        });

        comparisonRows.forEach((row) => {
          const tags = (row.getAttribute('data-row-tags') || '').split(' ');
          const match = filter === 'all' || tags.includes(filter);
          row.classList.toggle('is-dimmed', !match);
        });
      });
    });
  }

  /* 5. Editorial Image Lightbox */
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-src]');
  if (lightboxTriggers.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'image-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Enlarged scenic photograph');
    lightbox.innerHTML = `
      <div class="lightbox__dialog">
        <div class="lightbox__bar">
          <span class="lightbox__caption" id="lightbox-caption"></span>
          <button type="button" class="lightbox__close" id="lightbox-close">Close (Esc)</button>
        </div>
        <img class="lightbox__img" id="lightbox-img" src="" alt="" />
      </div>
    `;
    document.body.appendChild(lightbox);

    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbClose = document.getElementById('lightbox-close');

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    lightboxTriggers.forEach((trigger) => {
      trigger.setAttribute('tabindex', '0');
      trigger.setAttribute('role', 'button');
      const open = () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const caption = trigger.getAttribute('data-lightbox-caption') || '';
        const alt = trigger.getAttribute('data-lightbox-alt') || caption;
        lbImg.src = src;
        lbImg.alt = alt;
        lbCaption.textContent = caption;
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        lbClose.focus();
      };
      trigger.addEventListener('click', open);
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeDrawer();
      }
    });
  }

  /* 6. FAQ Accordion */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.classList.toggle('is-open', !expanded);
      }
    });
  });

  /* 7. Contact Page Query Pre-selection & Form Validation */
  const contactForm = document.getElementById('lake-inquiry-form');
  if (contactForm) {
    // Pre-select lake from ?lake= query parameter
    const params = new URLSearchParams(window.location.search);
    const lakeParam = (params.get('lake') || '').toLowerCase();
    if (lakeParam) {
      const checkbox = contactForm.querySelector(`input[name="lakes"][value="${CSS.escape(lakeParam)}"]`);
      if (checkbox) checkbox.checked = true;
    }

    const successPanel = document.getElementById('form-success');
    const summaryText = document.getElementById('form-success-summary');
    const resetBtn = document.getElementById('form-reset-btn');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameEl = document.getElementById('inquiry-name');
      const emailEl = document.getElementById('inquiry-email');
      const messageEl = document.getElementById('inquiry-message');

      const checks = [
        { el: nameEl, errId: 'error-name', test: (v) => v.trim().length >= 2 },
        { el: emailEl, errId: 'error-email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { el: messageEl, errId: 'error-message', test: (v) => v.trim().length >= 10 }
      ];

      checks.forEach(({ el, errId, test }) => {
        const err = document.getElementById(errId);
        const ok = test(el.value);
        el.classList.toggle('is-invalid', !ok);
        if (err) err.classList.toggle('is-visible', !ok);
        if (!ok) valid = false;
      });

      if (!valid) return;

      const selectedLakes = Array.from(contactForm.querySelectorAll('input[name="lakes"]:checked'))
        .map((c) => c.getAttribute('data-label'))
        .filter(Boolean);
      const topicEl = document.getElementById('inquiry-topic');
      const topicLabel = topicEl ? topicEl.options[topicEl.selectedIndex].text : 'Lake Property Inquiry';

      if (summaryText) {
        const lakeSummary = selectedLakes.length
          ? `regarding ${selectedLakes.join(', ')}`
          : 'regarding Okanagan lakefront property information';
        summaryText.textContent = `Thank you, ${nameEl.value.trim()}. Your ${topicLabel.toLowerCase()} note ${lakeSummary} has been logged for follow-up at ${emailEl.value.trim()}.`;
      }

      contactForm.style.display = 'none';
      if (successPanel) {
        successPanel.classList.add('is-visible');
        successPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = '';
        if (successPanel) successPanel.classList.remove('is-visible');
      });
    }
  }
})();
