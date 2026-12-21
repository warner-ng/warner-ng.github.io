(function () {
  var root = document.documentElement;
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var preference;
  var button;

  function readPreference() {
    try {
      preference = localStorage.getItem('theme');
      if (preference !== 'light' && preference !== 'dark') preference = null;
    } catch (error) {
      // Retain this page's choice when browser storage is unavailable.
    }
  }
  readPreference();

  function applyTheme() {
    var theme = preference || (systemTheme.matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
    if (button) {
      var label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
  }

  // Set the theme before the page paints to avoid a flash of the wrong colors.
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme' || event.key === null) {
      readPreference();
      applyTheme();
    }
  });
  window.addEventListener('pageshow', function () {
    readPreference();
    applyTheme();
  });

  document.addEventListener('DOMContentLoaded', function () {
    button = document.querySelector('.theme-toggle');
    if (!button) return;
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', function () {
      preference = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch (error) {
        // Keep the selected theme for this page even if it cannot be saved.
      }
    });
  });
})();
