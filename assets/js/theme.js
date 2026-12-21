(function () {
  var root = document.documentElement;
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var preference;
  var button;

  try {
    preference = localStorage.getItem('theme');
  } catch (error) {
    // The toggle still works when browser storage is unavailable.
  }

  if (preference !== 'light' && preference !== 'dark') preference = null;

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
