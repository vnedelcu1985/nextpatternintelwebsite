(function () {
  'use strict';

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var headWrap = document.querySelector('.ab-headwrap');
  var fab = document.querySelector('.np-mfab');
  var fabBtn = document.querySelector('.np-mfab-btn');
  var mback = document.querySelector('.np-mback');
  var mcard = document.querySelector('.np-mcard');
  var themeBtns = document.querySelectorAll('[data-theme-toggle]');

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function syncThemeUI() {
    var dark = isDark();
    for (var i = 0; i < themeBtns.length; i++) {
      var b = themeBtns[i];
      if (b.getAttribute('role') === 'switch') {
        b.setAttribute('aria-checked', dark ? 'true' : 'false');
      } else {
        b.setAttribute('aria-pressed', dark ? 'true' : 'false');
        b.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
      }
      var lIcon = b.querySelector('[data-icon="light"]');
      var dIcon = b.querySelector('[data-icon="dark"]');
      if (lIcon) lIcon.style.display = dark ? 'none' : '';
      if (dIcon) dIcon.style.display = dark ? '' : 'none';
    }
  }

  function toggleTheme() {
    var next = isDark() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('npi-theme', next); } catch (e) {}
    syncThemeUI();
  }

  for (var t = 0; t < themeBtns.length; t++) {
    themeBtns[t].addEventListener('click', toggleTheme);
  }
  syncThemeUI();

  var menuOpen = false;
  function setMenu(open) {
    menuOpen = !!open;
    if (fabBtn) {
      fabBtn.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
      fabBtn.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
    }
    if (fab) fab.setAttribute('data-flip', menuOpen ? '1' : '0');
    if (mback) mback.hidden = !menuOpen;
    if (mcard) mcard.hidden = !menuOpen;
  }

  if (fabBtn) fabBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  if (mback) mback.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
  });

  var curLinks = document.querySelectorAll('.ab-tab[aria-current="page"], .ab-mtab[aria-current="page"]');
  for (var cl = 0; cl < curLinks.length; cl++) {
    curLinks[cl].addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (typeof e.button === 'number' && e.button !== 0)) return;
      e.preventDefault();
      if (menuOpen) setMenu(false);
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  var scrolled = false;
  function syncHeader() {
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var nextSc = scrolled ? y > 16 : y > 54;
    if (nextSc !== scrolled) {
      scrolled = nextSc;
      if (headWrap) headWrap.setAttribute('data-sc', scrolled ? '1' : '0');
    }
    if (fab && window.innerWidth <= 760) {
      var past = y > vh * 1.1;
      var lbl = past && !menuOpen ? '1' : '0';
      if (fab.getAttribute('data-lbl') !== lbl) fab.setAttribute('data-lbl', lbl);
    }
  }

  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('resize', syncHeader, { passive: true });
  syncHeader();
})();
