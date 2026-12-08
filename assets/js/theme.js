(() => {
  'use strict';

  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'portfolio-theme';
  let choice = null;
  let button;

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') choice = saved;
  } catch (error) {
    // Storage can be unavailable in private or restricted browsing contexts.
    choice = null;
  }

  function applyTheme() {
    const theme = choice || (preference.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (button) {
      button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
      button.setAttribute('title', button.getAttribute('aria-label'));
    }
  }

  applyTheme();
  preference.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme-toggle');
    button.hidden = false;
    applyTheme();
    button.addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        window.localStorage.setItem(storageKey, choice);
      } catch (error) {
        // The selected theme still works for this page without persistence.
      }
    });
  });
})();
