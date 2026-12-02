(function () {
  'use strict';

  var storySeen = document.documentElement.getAttribute('data-story-seen') === '1';
  try {
    if (!storySeen && sessionStorage.getItem('npi-hero-story') === '1') {
      storySeen = true;
      document.documentElement.setAttribute('data-story-seen', '1');
    }
    sessionStorage.setItem('npi-intro-d', '1');
    sessionStorage.setItem('npi-hero-story', '1');
  } catch (e) {}
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var btn = document.querySelector('.np-hero-next');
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

  var bobTimer = null;
  var bobbed = false;

  function syncScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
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

  if (btn && !reduce && !storySeen && (window.scrollY || 0) <= 4 && !bobbed) {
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

  // Scroll-triggered animations: Section 6 teaching path
  if (reduce || !('IntersectionObserver' in window)) {
    if (teachEl) teachEl.setAttribute('data-drawn', '1');
  } else {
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
