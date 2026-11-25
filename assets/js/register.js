(function () {
  'use strict';

  var loadedAt = Date.now();
  var EVENT_TITLES = {
    'dialogue': 'The Architecture of Leadership',
    'architecture-of-leadership': 'The Architecture of Leadership'
  };

  function byId(id) { return document.getElementById(id); }

  // Event name from URL query (?event=...) on /register/
  var titleEl = byId('rg-event-title');
  var feeEventEl = byId('rg-fee-event');
  try {
    var params = new URLSearchParams(window.location.search || '');
    var evSlug = (params.get('event') || '').trim().toLowerCase();
    if (evSlug && EVENT_TITLES[evSlug]) {
      if (titleEl) titleEl.textContent = EVENT_TITLES[evSlug];
      if (feeEventEl) feeEventEl.textContent = EVENT_TITLES[evSlug];
    }
    var dateEl = byId('rg-thanks-date');
    var dSlug = (params.get('date') || '').trim().toLowerCase();
    if (dateEl && (dSlug === 'feb-8' || dSlug === 'feb-9')) {
      dateEl.textContent = 'Selected session: ' + (dSlug === 'feb-8' ? 'February 8, 2027' : 'February 9, 2027') + ' (one-day session) · Le Germain Hotel, Toronto';
      dateEl.hidden = false;
    }
  } catch (e) {}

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

  ['name', 'email', 'organization', 'role', 'message'].forEach(function (k) {
    var el = byId('rg-' + k);
    if (el) el.addEventListener('input', function () { clearErr(k); });
  });

  var dateRadios = form.querySelectorAll('input[name="sessionDate"]');
  for (var i = 0; i < dateRadios.length; i++) {
    dateRadios[i].addEventListener('change', function () { clearErr('sessionDate'); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;

    var checkedDate = form.querySelector('input[name="sessionDate"]:checked');
    var sessionDate = checkedDate ? checkedDate.value : '';
    var name = String((byId('rg-name') || {}).value || '').trim();
    var email = String((byId('rg-email') || {}).value || '').trim();
    var organization = String((byId('rg-organization') || {}).value || '').trim();
    var role = String((byId('rg-role') || {}).value || '').trim();
    var phone = String((byId('rg-phone') || {}).value || '').trim();
    var message = String((byId('rg-message') || {}).value || '').trim();
    var hp = String((form.querySelector('input[name="company_website"]') || {}).value || '');

    var errs = {};
    if (!sessionDate) errs.sessionDate = 'Select February 8 or February 9, 2027.';
    if (!name) errs.name = 'Add your name.';
    if (!email) errs.email = 'Add your email address.';
    else if (!/^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/.test(email)) {
      errs.email = 'Check your email address (for example name@company.com).';
    }
    if (!organization) errs.organization = 'Add your organization.';
    if (!role) errs.role = 'Add your role and title.';
    if (!message) errs.message = 'Share a sentence or two about what’s top of mind for you.';

    ['sessionDate', 'name', 'email', 'organization', 'role', 'message'].forEach(function (k) {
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
    if (btn) { btn.disabled = true; btn.textContent = 'REGISTERING...'; }
    if (formErr) { formErr.textContent = ''; formErr.hidden = true; }

    fetch('/.netlify/functions/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sessionDate: sessionDate,
        name: name,
        email: email,
        organization: organization,
        role: role,
        phone: phone,
        message: message,
        company_website: hp,
        loadedAt: loadedAt
      })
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
        if (btn) { btn.disabled = false; btn.textContent = 'REGISTER'; }
        var fe = (result.body && result.body.fieldErrors) || {};
        ['sessionDate', 'name', 'email', 'organization', 'role', 'message'].forEach(function (k) {
          setErr(k, fe[k] || '');
        });
        if (formErr) {
          formErr.textContent = (result.body && result.body.error) || 'We couldn’t complete your registration right now. Please try again or email info@nextpatternintel.com.';
          formErr.hidden = false;
        }
      })
      .catch(function () {
        sending = false;
        if (btn) { btn.disabled = false; btn.textContent = 'REGISTER'; }
        if (formErr) {
          formErr.textContent = 'We couldn’t reach the server right now. Please try again or email info@nextpatternintel.com.';
          formErr.hidden = false;
        }
      });
  });
})();
