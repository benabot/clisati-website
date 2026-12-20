(() => {
  'use strict';

  const STORAGE_KEY = 'clisati-theme';
  const root = document.documentElement;
  const selector = document.querySelector('[data-theme-selector]');

  // Both homepages share the same anchors. Keep the native link usable
  // without JavaScript and update its destination when the fragment changes.
  const languageLink = document.querySelector('[data-preserve-anchor]');
  if (languageLink) {
    const destination = new URL(languageLink.href);
    const updateLanguageLink = () => {
      const fragment = window.location.hash;
      destination.hash = document.getElementById(fragment.slice(1)) ? fragment : '';
      languageLink.href = destination.href;
    };
    updateLanguageLink();
    window.addEventListener('hashchange', updateLanguageLink);
  }

  if (!selector) return;

  const select = selector.querySelector('select');

  if (!select) return;

  const isExplicitTheme = (theme) =>
    theme === 'light' || theme === 'dark';

  function applyTheme(theme) {
    if (isExplicitTheme(theme)) {
      root.dataset.theme = theme;
      select.value = theme;
    } else {
      delete root.dataset.theme;
      select.value = 'system';
    }
  }

  function saveTheme(theme) {
    try {
      if (isExplicitTheme(theme)) {
        localStorage.setItem(STORAGE_KEY, theme);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // The preference remains active for the current page.
    }
  }

  applyTheme(root.dataset.theme);

  select.addEventListener('change', () => {
    applyTheme(select.value);
    saveTheme(select.value);
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyTheme(event.newValue);
    }
  });

  selector.hidden = false;
})();
