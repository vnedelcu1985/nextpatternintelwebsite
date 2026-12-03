(function () {
  'use strict';

  var loadedAt = Date.now();
  var EVENT_DATE_LINE = 'Tuesday, February 9, 2027, 8:30 a.m. to 4:30 p.m. · Le Germain Maple Leaf Square, Toronto';
  var STORAGE_KEY = 'npi-forum-booking-state';
  var VALID_CAREER_STAGES = [
    'Emerging leader or high-potential individual contributor',
    'Team lead or first-time manager',
    'Mid-level manager or functional lead',
    'Senior leader or director',
    'Founder or business owner',
    'Other'
  ];
  var SEND_FAIL_MSG = 'Something went wrong and your details weren’t sent. Please try again, or email info@nextpatternintel.com.';

  function byId(id) { return document.getElementById(id); }

  function isSafeHttpsUrl(val) {
    return typeof val === 'string' && /^https:\/\//i.test(val);
  }

  function readSessionState() {
    try {
      if (typeof sessionStorage === 'undefined') return null;
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      if (parsed.state === 'booked') return { state: 'booked' };
      if (parsed.state === 'joined') {
        return { state: 'joined', bookingUrl: isSafeHttpsUrl(parsed.bookingUrl) ? parsed.bookingUrl : '' };
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function writeSessionState(obj) {
    try {
      if (typeof sessionStorage === 'undefined') return;
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function clearSessionState() {
    try {
      if (typeof sessionStorage === 'undefined') return;
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  if (document.body && document.body.getAttribute('data-forum-booked') === '1') {
    writeSessionState({ state: 'booked' });
  }

  var dateEl = byId('rg-thanks-date');
  if (dateEl) {
    dateEl.textContent = EVENT_DATE_LINE;
    dateEl.hidden = false;
  }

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

  var FIELD_IDS = {
    name: 'rg-name',
    email: 'rg-email',
    organization: 'rg-organization',
    role: 'rg-role',
    career_stage: 'rg-career-stage',
    linkedin: 'rg-linkedin',
    phone: 'rg-phone',
    leadership_step: 'rg-leadership-step'
  };
  var VALIDATED_KEYS = ['name', 'email', 'role', 'career_stage', 'linkedin', 'leadership_step'];

  var btn = byId('rg-submit');
  var formErr = byId('rg-form-err');
  var formWrap = byId('rg-form-wrap');
  var confirmEl = byId('rg-confirm');
  var confirmHeading = byId('rg-confirm-h');
  var bookedEl = byId('rg-booked');
  var bookedHeading = byId('rg-booked-h');
  var bookBtn = byId('rg-book-btn');
  var markBookedBtn = byId('rg-mark-booked');
  var joinAnotherBtn = byId('rg-join-another');
  var srStatus = byId('rg-sr-status');
  var careerStageEl = byId(FIELD_IDS.career_stage);
  var sending = false;

  function syncSelectEmpty() {
    if (!careerStageEl) return;
    careerStageEl.setAttribute('data-empty', careerStageEl.value === '' ? '1' : '0');
  }
  syncSelectEmpty();

  function setErr(fieldKey, msg) {
    var errEl = byId('rg-err-' + fieldKey);
    var inputEl = byId(FIELD_IDS[fieldKey]);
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

  function announceStatus(msg) {
    if (!srStatus) return;
    srStatus.textContent = '';
    setTimeout(function () { srStatus.textContent = msg || ''; }, 20);
  }

  function focusQuiet(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }

  function scrollFormSectionIntoView() {
    var sec = byId('join-the-table') || byId('expression-of-interest');
    if (!sec) return;
    var rect = sec.getBoundingClientRect();
    if (rect.top < 80 || rect.top > window.innerHeight * 0.65) {
      sec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function applyState(stateName, bookingUrl, opts) {
    opts = opts || {};
    if (stateName === 'joined') {
      if (formWrap && confirmEl) {
        if (bookBtn) {
          if (isSafeHttpsUrl(bookingUrl)) {
            bookBtn.setAttribute('href', bookingUrl);
            bookBtn.hidden = false;
          } else {
            bookBtn.removeAttribute('href');
            bookBtn.hidden = true;
          }
        }
        formWrap.hidden = true;
        if (bookedEl) bookedEl.hidden = true;
        confirmEl.hidden = false;
        if (opts.scroll) scrollFormSectionIntoView();
        if (opts.focus) focusQuiet(confirmHeading);
        if (opts.announce) announceStatus('Thanks, you’re on your way to the table. The next step is a 15-minute introductory call.');
        return;
      }
      window.location.assign('/register/thanks/');
      return;
    }
    if (stateName === 'booked') {
      if (formWrap && bookedEl) {
        formWrap.hidden = true;
        if (confirmEl) confirmEl.hidden = true;
        bookedEl.hidden = false;
        if (opts.scroll) scrollFormSectionIntoView();
        if (opts.focus) focusQuiet(bookedHeading);
        if (opts.announce) announceStatus('You’re all set. Calendly has emailed you the time and the Zoom link.');
      }
      return;
    }
    // State 0: empty form
    if (confirmEl) confirmEl.hidden = true;
    if (bookedEl) bookedEl.hidden = true;
    if (formWrap) formWrap.hidden = false;
    form.reset();
    syncSelectEmpty();
    VALIDATED_KEYS.forEach(function (k) { setErr(k, ''); });
    if (formErr) { formErr.textContent = ''; formErr.hidden = true; }
    loadedAt = Date.now();
    if (opts.focus) focusQuiet(byId(FIELD_IDS.name));
    if (opts.announce) announceStatus('Form cleared. Join the table for someone else.');
  }

  function restoreFromSession() {
    var saved = readSessionState();
    if (saved && saved.state === 'booked') {
      applyState('booked', '', { focus: false, scroll: false, announce: false });
    } else if (saved && saved.state === 'joined') {
      applyState('joined', saved.bookingUrl, { focus: false, scroll: false, announce: false });
    }
  }

  restoreFromSession();
  window.addEventListener('pageshow', function (ev) {
    if (ev && ev.persisted) restoreFromSession();
  });

  if (markBookedBtn) {
    markBookedBtn.addEventListener('click', function () {
      writeSessionState({ state: 'booked' });
      applyState('booked', '', { focus: true, scroll: false, announce: true });
    });
  }

  if (joinAnotherBtn) {
    joinAnotherBtn.addEventListener('click', function () {
      clearSessionState();
      applyState('form', '', { focus: true, scroll: false, announce: true });
    });
  }

  function normalizeLinkedin(raw) {
    var s = String(raw || '').trim();
    if (!s) return { ok: true, value: '' };
    if (/[\s<>"'`\r\n\0]/.test(s)) return { ok: false, value: '' };
    var hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(s);
    if (hasScheme && !/^https?:\/\//i.test(s)) return { ok: false, value: '' };
    var candidate = hasScheme ? s : 'https://' + s;
    if (candidate.length > 200) return { ok: false, value: '' };
    try {
      var u = new URL(candidate);
      var host = u.hostname.toLowerCase();
      var validHost = host === 'linkedin.com' || host.slice(-13) === '.linkedin.com';
      var hasSlashAfterHost = /linkedin\.com\//i.test(candidate);
      if (!validHost || !hasSlashAfterHost) return { ok: false, value: '' };
      return { ok: true, value: candidate };
    } catch (e) {
      return { ok: false, value: '' };
    }
  }

  VALIDATED_KEYS.forEach(function (k) {
    var el = byId(FIELD_IDS[k]);
    if (!el) return;
    var evName = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evName, function () {
      if (k === 'career_stage') syncSelectEmpty();
      clearErr(k);
    });
  });

  function showConfirmation(bookingUrl) {
    var safeUrl = isSafeHttpsUrl(bookingUrl) ? bookingUrl : '';
    writeSessionState({ state: 'joined', bookingUrl: safeUrl });
    applyState('joined', safeUrl, { focus: true, scroll: true, announce: true });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;

    var name = String((byId(FIELD_IDS.name) || {}).value || '').trim();
    var email = String((byId(FIELD_IDS.email) || {}).value || '').trim();
    var organization = String((byId(FIELD_IDS.organization) || {}).value || '').trim();
    var role = String((byId(FIELD_IDS.role) || {}).value || '').trim();
    var careerStage = String((byId(FIELD_IDS.career_stage) || {}).value || '').trim();
    var linkedinRaw = String((byId(FIELD_IDS.linkedin) || {}).value || '').trim();
    var phone = String((byId(FIELD_IDS.phone) || {}).value || '').trim();
    var leadershipStep = String((byId(FIELD_IDS.leadership_step) || {}).value || '').trim();
    var hp = String((form.querySelector('input[name="company_website"]') || {}).value || '');

    var linkedinCheck = normalizeLinkedin(linkedinRaw);

    var errs = {};
    if (!name || name.length > 100) errs.name = 'Please enter your name.';
    if (!email || email.length > 254 || !/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!role || role.length > 150) errs.role = 'Please enter your role or title.';
    if (VALID_CAREER_STAGES.indexOf(careerStage) === -1) {
      errs.career_stage = 'Please choose your career stage.';
    }
    if (!linkedinCheck.ok) {
      errs.linkedin = 'Please enter a LinkedIn profile link, or leave this blank.';
    }
    if (!leadershipStep || leadershipStep.length > 2000) {
      errs.leadership_step = 'Please tell us where you feel the most pressure.';
    }

    var firstInvalid = null;
    VALIDATED_KEYS.forEach(function (k) {
      setErr(k, errs[k] || '');
      if (errs[k] && !firstInvalid) firstInvalid = byId(FIELD_IDS[k]);
    });

    if (Object.keys(errs).length > 0) {
      if (formErr) {
        formErr.textContent = 'Please check the highlighted fields below.';
        formErr.hidden = false;
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    sending = true;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    if (formErr) { formErr.textContent = ''; formErr.hidden = true; }

    var payload = {
      name: name,
      email: email,
      organization: organization.slice(0, 150),
      role: role,
      career_stage: careerStage,
      linkedin: linkedinCheck.value,
      phone: phone.slice(0, 30),
      leadership_step: leadershipStep,
      company_website: hp,
      loadedAt: loadedAt
    };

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
          sending = false;
          if (btn) { btn.disabled = false; btn.textContent = 'Join the table'; }
          showConfirmation(result.body.bookingUrl || '');
          return;
        }
        sending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Join the table'; }
        var fe = (result.body && result.body.fieldErrors) || {};
        var firstServerInvalid = null;
        VALIDATED_KEYS.forEach(function (k) {
          setErr(k, fe[k] || '');
          if (fe[k] && !firstServerInvalid) firstServerInvalid = byId(FIELD_IDS[k]);
        });
        if (formErr) {
          formErr.textContent = (result.body && result.body.error) || SEND_FAIL_MSG;
          formErr.hidden = false;
        }
        if (firstServerInvalid) firstServerInvalid.focus();
      })
      .catch(function () {
        sending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Join the table'; }
        if (formErr) {
          formErr.textContent = SEND_FAIL_MSG;
          formErr.hidden = false;
        }
      });
  });
})();
