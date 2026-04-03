// ============================================================
//  SAFFRON FEAST — THEME MODULE
//  theme.js
// ============================================================

const Theme = (() => {

  const STORAGE_KEY = 'sf_theme';

  function getCurrent() {
    return localStorage.getItem(STORAGE_KEY) || 'light';
  }

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    const btn = document.getElementById('theme-btn');
    if (btn) {
      btn.innerHTML = theme === 'dark'
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
      btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  }

  function toggle() {
    const next = getCurrent() === 'light' ? 'dark' : 'light';
    apply(next);
    App.showToast(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
  }

  function init() {
    apply(getCurrent());
    document.getElementById('theme-btn')?.addEventListener('click', toggle);
  }

  return { init, toggle, getCurrent, apply };
})();