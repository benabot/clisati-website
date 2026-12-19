(() => {
  try {
    const theme = localStorage.getItem('clisati-theme');

    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // Storage unavailable: retain the system preference.
  }
})();
