(function () {
  'use strict';

  var loadedAt = Date.now();
  var MULTI_DATE = false; // Set to true and add another option to SESSION_DATES if a second session opens.
  var SESSION_DATES = ['Tuesday, February 9, 2027'];
  var EVENT_TITLES = {
    'dialogue': 'The Architecture of Leadership',
    'architecture-of-leadership': 'The Architecture of Leadership'
  };

  function byId(id) { return document.getElementById(id); }

  var titleEl = byId('rg-event-title');
  try {
    var params = new URLSearchParams(window.location.search || '');
    var evSlug = (params.get('event') || '').trim().toLowerCase();
    if (evSlug && EVENT_TITLES[evSlug]) {
      if (titleEl) titleEl.textContent = EVENT_TITLES[evSlug];
    }
    var dateEl = byId('rg-thanks-date');
    if (dateEl) {
      dateEl.textContent = SESSION_DATES[0] + ', 8:30 a.m. to 4:30 p.m. · Le Germain Maple Leaf Square, Toronto';
      dateEl.hidden = false;
    }
  } catch (e) {}

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var scrollLinks = document.querySelectorAll('[data-scroll-form]');
  for (var sl = 0; sl < scrollLinks.length; sl++) {
    scrollLinks[sl].addEventListener('click', function (ev) {
      var href = ev.currentTarget.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      var target = byId(href.slice(1));
      if (!target) return;
      ev.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      try { history.replaceState(null, '', href); } catch (e2) {}
    });
  }

  // Event poster carousel on /architecture-of-leadership/
  var carousel = byId('rg-carousel');
  var track = byId('rg-poster-track');
  if (carousel && track) {
    var slides = track.querySelectorAll('.rg-poster-slide');
    var dots = document.querySelectorAll('.rg-poster-dot');
    var prevBtn = byId('rg-prev');
    var nextBtn = byId('rg-next');
    var curSlide = 0;
    var maxSlide = Math.max(0, slides.length - 1);

    function goSlide(idx) {
      curSlide = Math.max(0, Math.min(maxSlide, idx));
      track.style.transform = 'translateX(-' + (curSlide * 100) + '%)';
      for (var s = 0; s < slides.length; s++) {
        slides[s].setAttribute('aria-hidden', s === curSlide ? 'false' : 'true');
      }
      for (var d = 0; d < dots.length; d++) {
        dots[d].setAttribute('aria-pressed', d === curSlide ? 'true' : 'false');
      }
      if (prevBtn) prevBtn.disabled = curSlide === 0;
      if (nextBtn) nextBtn.disabled = curSlide === maxSlide;
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goSlide(curSlide - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goSlide(curSlide + 1); });
    for (var d = 0; d < dots.length; d++) {
      (function (btnEl) {
        btnEl.addEventListener('click', function () {
          var n = parseInt(btnEl.getAttribute('data-slide') || '0', 10);
          if (!isNaN(n)) goSlide(n);
        });
      })(dots[d]);
    }

    carousel.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); goSlide(curSlide - 1); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); goSlide(curSlide + 1); }
    });

    var touchX = 0;
    carousel.addEventListener('touchstart', function (ev) {
      if (ev.touches && ev.touches.length === 1) touchX = ev.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', function (ev) {
      if (!touchX || !ev.changedTouches || ev.changedTouches.length !== 1) return;
      var dx = ev.changedTouches[0].clientX - touchX;
      touchX = 0;
      if (Math.abs(dx) > 40) goSlide(dx < 0 ? curSlide + 1 : curSlide - 1);
    }, { passive: true });

    goSlide(0);
  }

  var form = byId('rg-form');
  if (!form) return;
  form.setAttribute('novalidate', '');

  var btn = byId('rg-submit');
  var formErr = byId('rg-form-err');
  var sending = false;

  function setErr(fieldKey, msg) {
    var errEl = byId('rg-err-' + fieldKey);
    var inputEl = byId('rg-' + fieldKey);
    if (errEl) {
      errEl.textContent = msg || '';
      errEl.hidden = !msg;
    }
    if (inputEl) inputEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function clearErr(fieldKey) {
    setErr(fieldKey, '');
    if (formErr) { formErr.textContent = ''; formErr.hidden = true; }
  }

  ['name', 'email', 'role', 'message'].forEach(function (k) {
    var el = byId('rg-' + k);
    if (el) el.addEventListener('input', function () { clearErr(k); });
  });

  if (MULTI_DATE) {
    var dateRadios = form.querySelectorAll('input[name="sessionDate"]');
    for (var i = 0; i < dateRadios.length; i++) {
      dateRadios[i].addEventListener('change', function () { clearErr('sessionDate'); });
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;

    var checkedDate = MULTI_DATE ? form.querySelector('input[name="sessionDate"]:checked') : null;
    var sessionDate = MULTI_DATE ? (checkedDate ? checkedDate.value : '') : SESSION_DATES[0];
    var name = String((byId('rg-name') || {}).value || '').trim();
    var email = String((byId('rg-email') || {}).value || '').trim();
    var organization = String((byId('rg-organization') || {}).value || '').trim();
    var role = String((byId('rg-role') || {}).value || '').trim();
    var phone = String((byId('rg-phone') || {}).value || '').trim();
    var message = String((byId('rg-message') || {}).value || '').trim();
    var hp = String((form.querySelector('input[name="company_website"]') || {}).value || '');

    var errs = {};
    if (MULTI_DATE && !sessionDate) errs.sessionDate = 'Select an available date.';
    if (!name) errs.name = 'Add your name.';
    if (!email) errs.email = 'Add your email address.';
    else if (!/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(email)) {
      errs.email = 'Check your email address (for example name@company.com).';
    }
    if (!role) errs.role = 'Add your role and title.';
    if (!message) errs.message = 'Share a sentence or two about what’s top of mind for you.';

    var errKeys = MULTI_DATE ? ['sessionDate', 'name', 'email', 'role', 'message'] : ['name', 'email', 'role', 'message'];
    errKeys.forEach(function (k) {
      setErr(k, errs[k] || '');
    });

    if (Object.keys(errs).length > 0) {
      if (formErr) {
        formErr.textContent = 'Please check the highlighted fields below.';
        formErr.hidden = false;
      }
      return;
    }

    sending = true;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    if (formErr) { formErr.textContent = ''; formErr.hidden = true; }

    var payload = {
      name: name,
      email: email,
      organization: organization,
      role: role,
      phone: phone,
      message: message,
      company_website: hp,
      loadedAt: loadedAt
    };
    if (MULTI_DATE) payload.sessionDate = sessionDate;

    fetch('/api/register.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          return { ok: res.ok, body: body };
        });
      })
      .then(function (result) {
        if (result.ok && result.body && result.body.ok) {
          window.location.assign(result.body.redirect || '/register/thanks/');
          return;
        }
        sending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Send my expression of interest'; }
        var fe = (result.body && result.body.fieldErrors) || {};
        errKeys.forEach(function (k) {
          setErr(k, fe[k] || '');
        });
        if (formErr) {
          formErr.textContent = (result.body && result.body.error) || 'We couldn’t send your expression of interest right now. Please try again or email info@nextpatternintel.com.';
          formErr.hidden = false;
        }
      })
      .catch(function () {
        sending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Send my expression of interest'; }
        if (formErr) {
          formErr.textContent = 'We couldn’t reach the server right now. Please try again or email info@nextpatternintel.com.';
          formErr.hidden = false;
        }
      });
  });
})();
