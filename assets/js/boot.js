// Marks the page as script-enabled and applies saved theme before paint.
document.documentElement.classList.add('js');
try {
  if (localStorage.getItem('npi-theme') === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
} catch (e) {}
