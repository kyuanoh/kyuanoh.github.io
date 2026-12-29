// Theme control: light by default, with the visitor's preference stored locally.
// Loaded in the document head to apply the theme before the first paint.
(() => {
  const KEY = 'theme';
  const root = document.documentElement;

  const saved = () => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  };
  const apply = (theme) => {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0c0c0e' : '#fbfbf9';
    const button = document.querySelector('[data-theme-toggle]');
    if (button) button.setAttribute('aria-checked', String(dark));
  };

  apply(saved());
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch { /* Storage unavailable. */ }
      apply(next);
    });
  });
  // Synchronize the theme across tabs and restored pages.
  window.addEventListener('storage', (event) => { if (event.key === KEY) apply(event.newValue); });
  window.addEventListener('pageshow', (event) => { if (event.persisted) apply(saved()); });
})();
