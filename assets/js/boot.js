// Marks the page as script-enabled, applies saved theme, and restores seen hero state before paint.
document.documentElement.classList.add('js');
try {
  if (localStorage.getItem('npi-theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
  if (p === '/our-story' && sessionStorage.getItem('npi-hero-story') === '1') {
    document.documentElement.setAttribute('data-story-seen', '1');
  }
} catch (e) {}
