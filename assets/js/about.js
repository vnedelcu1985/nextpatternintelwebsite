(function () {
  'use strict';

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var headWrap = document.querySelector('.ab-headwrap');
  var btn = document.querySelector('.np-hero-next');
  var fab = document.querySelector('.np-mfab');
  var fabBtn = document.querySelector('.np-mfab-btn');
  var mback = document.querySelector('.np-mback');
  var mcard = document.querySelector('.np-mcard');
  var themeBtns = document.querySelectorAll('[data-theme-toggle]');
  var shiftEl = document.querySelector('.ab-shift');
  var teachEl = document.querySelector('.ab-teach-wrap');
  var chipBtns = document.querySelectorAll('.ab-chip-btn');
  var replyWrap = document.getElementById('ab-chat-reply');
  var replyText = document.getElementById('ab-reply-text');
  var replyApproach = document.getElementById('ab-reply-approach');

  var REPLIES = {
    grow: [
      'You may capture the opportunity sooner, but your team could face more pressure. The question becomes whether your capacity can sustain the pace.',
      'Here’s how we’d approach it. We’d find where your team is stretched thinnest, free up time there first, and pace the growth so it doesn’t outrun your people.'
    ],
    capacity: [
      'You may strengthen operations and free up room to grow sustainably, but you could miss an immediate opportunity. The question becomes how much time you can afford before expanding.',
      'Here’s how we’d approach it. We’d start with the few changes that free up the most capacity fastest, agree on the point where you’re ready to grow, and keep the opportunity in view while you get there.'
    ]
  };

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

  if (fabBtn) {
    fabBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  }
  if (mback) {
    mback.addEventListener('click', function () { setMenu(false); });
  }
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

  var bobTimer = null;
  var bobbed = false;
  var scrolled = false;

  function syncScroll() {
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
    if (btn) {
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
  }

  if (btn) {
    btn.addEventListener('click', function (e) {
      var href = btn.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }

  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('resize', syncScroll, { passive: true });
  syncScroll();

  if (btn && !reduce && (window.scrollY || 0) <= 4 && !bobbed) {
    bobTimer = setTimeout(function () {
      bobTimer = null;
      if ((window.scrollY || 0) <= 4) {
        bobbed = true;
        btn.setAttribute('data-bob', '1');
      }
    }, 3000);
  }

  // Trade-off conversation (Section 3, navy)
  function pickChoice(choice) {
    if (!REPLIES[choice]) return;
    for (var i = 0; i < chipBtns.length; i++) {
      var c = chipBtns[i];
      var on = c.getAttribute('data-choice') === choice;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (replyText) replyText.textContent = REPLIES[choice][0];
    if (replyApproach) replyApproach.textContent = REPLIES[choice][1];
    if (replyWrap) {
      replyWrap.hidden = false;
      if (!reduce) {
        replyWrap.style.animation = 'none';
        void replyWrap.offsetWidth;
        replyWrap.style.animation = '';
      }
    }
  }

  for (var c = 0; c < chipBtns.length; c++) {
    chipBtns[c].addEventListener('click', function (e) {
      var k = e.currentTarget.getAttribute('data-choice');
      pickChoice(k);
    });
  }

  // Scroll-triggered animations: Section 2 question shift & Section 6 teaching path
  if (reduce || !('IntersectionObserver' in window)) {
    if (shiftEl) shiftEl.setAttribute('data-shifted', '1');
    if (teachEl) teachEl.setAttribute('data-drawn', '1');
  } else {
    if (shiftEl) {
      var thinkSec = document.getElementById('how-we-think') || shiftEl;
      var shiftIO = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            shiftIO.disconnect();
            setTimeout(function () {
              shiftEl.setAttribute('data-shifted', '1');
            }, 650);
            break;
          }
        }
      }, { threshold: 0.25 });
      shiftIO.observe(thinkSec);
    }
    if (teachEl) {
      var teachIO = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            teachIO.disconnect();
            teachEl.setAttribute('data-drawn', '1');
            break;
          }
        }
      }, { threshold: 0.25 });
      teachIO.observe(teachEl);
    }
  }
})();
