(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, { page_path: window.location.pathname, ...params });
  };

  // Delegation also covers cards appended by Load more, without double binding.
  document.addEventListener('click', (event) => {
    const card = event.target.closest('[data-insight-card]');
    if (card) track('insights_card_click', { article_slug: card.dataset.insightCard, link_url: card.getAttribute('href') });
  });

  const more = document.querySelector('[data-insights-more]');
  const grid = document.querySelector('[data-insights-grid]');
  const status = document.querySelector('[data-insights-status]');
  if (more && grid) {
    more.addEventListener('click', async (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      if (more.getAttribute('aria-disabled') === 'true') return;
      more.setAttribute('aria-disabled', 'true');
      more.setAttribute('aria-busy', 'true');
      const label = more.querySelector('span');
      if (label) label.textContent = 'Loading…';
      try {
        const next = new URL(more.href);
        if (next.origin !== window.location.origin) throw new Error('Unexpected archive origin');
        const response = await fetch(next.href, { credentials: 'same-origin' });
        if (!response.ok) throw new Error('Archive could not be loaded');
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const cards = [...doc.querySelectorAll('[data-insights-grid] > .insights-card')];
        if (!cards.length) throw new Error('Archive is empty');
        const oldSlugs = new Set([...grid.querySelectorAll('[data-insight-card]')].map((link) => link.dataset.insightCard));
        const inserted = [];
        for (const card of cards) {
          const slug = card.querySelector('[data-insight-card]')?.dataset.insightCard;
          if (slug && !oldSlugs.has(slug)) { const node = document.importNode(card, true); grid.append(node); inserted.push(node); }
        }
        const nextLink = doc.querySelector('[data-insights-more]');
        if (status) status.textContent = `${grid.children.length} of ${more.dataset.total} insights`;
        if (nextLink) more.setAttribute('href', nextLink.getAttribute('href'));
        else more.hidden = true;
        inserted[0]?.querySelector('a')?.focus({ preventScroll: true });
        inserted[0]?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      } catch {
        // Preserve the ordinary HTML navigation if progressive loading fails.
        window.location.assign(more.href);
      } finally {
        more.removeAttribute('aria-disabled');
        more.removeAttribute('aria-busy');
        if (label) label.textContent = 'Load more';
      }
    });
  }

  document.querySelectorAll('[data-insights-carousel]').forEach((carousel) => {
    const trackElement = carousel.querySelector('[data-insights-slides]');
    const controls = carousel.querySelector('[data-carousel-controls]');
    const previous = carousel.querySelector('[data-slide-previous]');
    const next = carousel.querySelector('[data-slide-next]');
    const dots = [...carousel.querySelectorAll('[data-slide-index]')];
    const status = carousel.querySelector('[data-slide-status]');
    let selected = 0;
    let frame = 0;
    const go = (index) => trackElement.scrollTo({ left: Math.max(0, Math.min(dots.length - 1, index)) * trackElement.clientWidth, behavior: reducedMotion ? 'instant' : 'smooth' });
    const update = () => {
      selected = Math.max(0, Math.min(dots.length - 1, Math.round(trackElement.scrollLeft / Math.max(trackElement.clientWidth, 1))));
      previous.disabled = selected === 0;
      next.disabled = selected === dots.length - 1;
      dots.forEach((dot, i) => i === selected ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
      if (status) status.textContent = `Slide ${selected + 1} of ${dots.length}`;
      frame = 0;
    };
    previous.addEventListener('click', () => go(selected - 1));
    next.addEventListener('click', () => go(selected + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    trackElement.addEventListener('scroll', () => { if (!frame) frame = window.requestAnimationFrame(update); }, { passive: true });
    trackElement.addEventListener('keydown', (event) => {
      if (event.target !== trackElement) return;
      const target = { ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: dots.length - 1 }[event.key];
      if (target !== undefined) { event.preventDefault(); go(target); }
    });
    window.addEventListener('resize', update, { passive: true });
    controls.hidden = false;
    update();
  });

  document.querySelectorAll('[data-insights-document]').forEach((details) => {
    details.addEventListener('toggle', () => {
      const container = details.querySelector('[data-document-container]');
      if (!details.open || container.querySelector('iframe')) return;
      const frame = document.createElement('iframe');
      frame.title = container.dataset.documentTitle;
      frame.src = container.dataset.documentSrc;
      frame.loading = 'lazy';
      container.append(frame);
    });
  });
})();
