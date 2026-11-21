(function () {
  var btn = document.querySelector('.np-hero-next');
  if (!btn) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bobTimer = null;
  var bobbed = false;

  function syncScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var hide = y > vh * 0.4;
    btn.setAttribute('data-hide', hide ? '1' : '0');
    btn.setAttribute('aria-hidden', hide ? 'true' : 'false');
    btn.tabIndex = hide ? -1 : 0;
    if (y > 4 && bobTimer) {
      clearTimeout(bobTimer);
      bobTimer = null;
      btn.removeAttribute('data-bob');
    }
  }

  btn.addEventListener('click', function (e) {
    var href = btn.getAttribute('href');
    if (!href || href.charAt(0) !== '#') return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('resize', syncScroll, { passive: true });
  syncScroll();

  if (!reduce && (window.scrollY || 0) <= 4 && !bobbed) {
    bobTimer = setTimeout(function () {
      bobTimer = null;
      if ((window.scrollY || 0) <= 4) {
        bobbed = true;
        btn.setAttribute('data-bob', '1');
      }
    }, 3000);
  }
})();
