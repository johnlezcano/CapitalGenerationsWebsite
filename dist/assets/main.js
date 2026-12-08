(() => {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const header = document.querySelector('[data-site-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const siteNav = document.querySelector('[data-site-nav]');

  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const headerSentinel = document.querySelector('[data-header-sentinel]');
  if (header && headerSentinel && 'IntersectionObserver' in window) {
    const headerObserver = new IntersectionObserver(([entry]) => {
      header.classList.toggle('is-scrolled', !entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    headerObserver.observe(headerSentinel);
  }

  const menuToggleLabel = menuToggle?.querySelector('.sr-only');

  const setMenuState = (open) => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
    if (menuToggleLabel) menuToggleLabel.textContent = open ? 'Close navigation' : 'Open navigation';
    siteNav.scrollTop = 0;
    if (!open) {
      siteNav.querySelectorAll('.nav-dropdown[open]').forEach((details) => details.removeAttribute('open'));
    }
  };

  const closeMenu = () => setMenuState(false);

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!open);
    });

    siteNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100) closeMenu();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      document.querySelectorAll('.nav-dropdown[open]').forEach((details) => details.removeAttribute('open'));
    }
  });

  document.addEventListener('click', (event) => {
    document.querySelectorAll('.nav-dropdown[open]').forEach((details) => {
      if (!details.contains(event.target)) details.removeAttribute('open');
    });
  });

  const revealNodes = document.querySelectorAll('.reveal');
  const isMobileServicesPage = () =>
    body.dataset.pagePath === '/services' && window.matchMedia('(max-width: 760px)').matches;
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !isMobileServicesPage()) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isMobileServicesPage() && typeof entry.target.animate === 'function') {
              entry.target.animate(
                [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 700, easing: 'ease-out' },
              );
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  const gaId = (html.dataset.gaId || '').trim();
  if (gaId && typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }

  const trackEvent = (name, parameters = {}) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, parameters);
    }
  };

  document.querySelectorAll('[data-track]').forEach((element) => {
    element.addEventListener('click', () => {
      trackEvent(element.dataset.track, {
        link_url: element.getAttribute('href') || '',
        page_path: window.location.pathname,
      });
    });
  });

  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const status = contactForm.querySelector('[data-form-status]');
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const endpoint = (contactForm.dataset.formspreeEndpoint || '').trim();
    const contactEmail = (contactForm.dataset.contactEmail || 'contact@capitalgenerations.com').trim();
    const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
    const emailLink = `<a href="mailto:${encodeURI(contactEmail)}">${escapeHtml(contactEmail)}</a>`;
    const defaultButtonHtml = submitButton ? submitButton.innerHTML : '';

    const showStatus = (message, type) => {
      if (!status) return;
      status.className = `form-status is-visible ${type === 'success' ? 'is-success' : 'is-error'}`;
      status.innerHTML = message;
    };

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      if (!endpoint) {
        showStatus(
          `The form is temporarily unavailable. Please email ${emailLink} or use the Microsoft Bookings link.`,
          'error',
        );
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
      }

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) throw new Error('Form submission failed');

        contactForm.reset();
        showStatus('Thanks. Your inquiry was sent. Capital Generations will follow up shortly.', 'success');
        trackEvent('form_submit_success', { form_name: 'contact', page_path: window.location.pathname });
      } catch (error) {
        showStatus(
          `The form could not be sent. Please try again or email ${emailLink}.`,
          'error',
        );
        trackEvent('form_submit_error', { form_name: 'contact', page_path: window.location.pathname });
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = defaultButtonHtml;
        }
      }
    });
  }

  const introPlayer = document.querySelector('[data-intro-player]');
  if (introPlayer) {
    const videoPreview = document.querySelector('[data-video-play]');
    const videoError = document.querySelector('[data-video-error]');
    const hidePreview = () => { if (videoPreview) videoPreview.hidden = true; };
    if (videoPreview) {
      videoPreview.hidden = false;
      videoPreview.addEventListener('click', () => {
        hidePreview();
        introPlayer.focus();
        const playback = introPlayer.play();
        if (playback) playback.catch(() => { if (videoError) videoError.hidden = false; });
      });
    }
    introPlayer.addEventListener('error', () => {
      hidePreview();
      if (videoError) videoError.hidden = false;
    });
    introPlayer.addEventListener('play', () => {
      hidePreview();
      if (videoError) videoError.hidden = true;
      trackEvent('intro_video_play', { page_path: window.location.pathname });
    });
    introPlayer.addEventListener('ended', () => trackEvent('intro_video_complete', { page_path: window.location.pathname }));
  }
})();

 
// Create the external calendar only after an intentional visitor action.
const bookingTrigger = document.querySelector('[data-booking-load]');
bookingTrigger?.addEventListener('click', () => {
  const container = document.getElementById('booking-calendar');
  if (!container || container.querySelector('iframe')) return;
  const frame = document.createElement('iframe');
  frame.title = 'Schedule a consultation with Capital Generations';
  frame.src = bookingTrigger.dataset.bookingUrl;
  frame.width = '100%';
  frame.height = '1000';
  frame.setAttribute('scrolling', 'yes');
  container.hidden = false;
  container.append(frame);
  bookingTrigger.setAttribute('aria-expanded', 'true');
  bookingTrigger.disabled = true;
  bookingTrigger.querySelector('span').textContent = 'Calendar opened below';
});
