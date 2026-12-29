// Header state, active navigation link, and entry animation.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Update the header background and the active navigation link on scroll.
  const header = document.querySelector('.site-header');
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"], .site-nav a[data-section]')];
  const navSections = navLinks
    .map((link) => ({ link, section: document.getElementById(link.dataset.section || link.hash.slice(1)) }))
    .filter((entry) => entry.section);

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (!navSections.length) return;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const next = [...document.querySelectorAll('.site-main > [id]')]
      .filter((el) => el.getBoundingClientRect().top <= 160).pop();
    navSections.forEach(({ link, section }, i) => {
      const active = atEnd && window.scrollY > 0 ? i === navSections.length - 1 : section === next;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal entries sequentially when they first enter the viewport.
  const entrySelector = [
    '.section > h2', '.section-heading', '.author-note',
    '.news-list > article', '.news-pager',
    '.entry-list > .entry', '.entry > h3', '.entry-row',
    '.publication-list > article', '.award-list > article',
    '.year-label', '#contact > p',
  ].join(', ');

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((changes) => {
      changes
        .filter((change) => change.isIntersecting)
        .sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)
        .forEach(({ target }, order) => {
          target.style.setProperty('--delay', `${Math.min(order, 9) * 70}ms`);
          target.classList.add('is-visible');
          observer.unobserve(target);
        });
    }, { rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll(entrySelector).forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
})();
