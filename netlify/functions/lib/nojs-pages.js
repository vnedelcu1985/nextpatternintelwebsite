'use strict';

const { escapeHtml } = require('./form-utils');

function renderShell({ title, bodyHtml, robots = 'noindex, nofollow' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="robots" content="${escapeHtml(robots)}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/site.css?v=20261124-01">
<link rel="stylesheet" href="/.netlify/functions/form-guard">
<script src="/assets/js/boot.js"></script>
</head>
<body>
<div class="ab">
  <header class="ab-header">
    <a href="/" class="npi-brand" aria-label="Next Pattern Intel, home"><span class="npi-logo ab-logo"></span><span class="npi-brand-txt" aria-hidden="true">Next Pattern Intel</span></a>
    <nav aria-label="Pages" class="tabbar" style="display:flex;flex-wrap:wrap;align-items:center;gap:0 24px">
      <a href="/" class="ab-tab">Home</a>
      <a href="/how-we-work" class="ab-tab">How we work</a>
      <a href="/events" class="ab-tab">Events</a>
      <a href="/our-story/" class="ab-tab">Our story</a>
      <a href="/lets-talk" class="ab-cta-top">Let’s talk</a>
    </nav>
  </header>
  <main style="max-width:760px;margin:0 auto;padding:56px 5vw 96px">
    ${bodyHtml}
  </main>
</div>
</body>
</html>`;
}

function renderBookingButtonsHtml(oksanaUrl, valentinUrl) {
  const oBtn = oksanaUrl
    ? `<a href="${escapeHtml(oksanaUrl)}" class="np-send-btn" target="_blank" rel="noopener noreferrer">Book a 15-min call with Oksana</a>`
    : `<button type="button" class="np-send-btn np-btn-placeholder" aria-disabled="true" disabled>Book a 15-min call with Oksana (coming soon)</button>`;
  const vBtn = valentinUrl
    ? `<a href="${escapeHtml(valentinUrl)}" class="np-send-btn" target="_blank" rel="noopener noreferrer">Book a 15-min call with Valentin</a>`
    : `<button type="button" class="np-send-btn np-btn-placeholder" aria-disabled="true" disabled>Book a 15-min call with Valentin (coming soon)</button>`;
  const note = (!oksanaUrl || !valentinUrl)
    ? `<p class="np-form-note">Online scheduling links are being finalized — we will follow up by email with available times.</p>`
    : '';
  return `<div class="np-thanks-btns">${oBtn}${vBtn}</div>${note}`;
}

function renderContactErrorHtml({ values, fieldErrors = {}, formError = '' }) {
  const reasons = [
    'Our organization feels stuck',
    'We’re ready to grow',
    'The Dialogue series',
    'The Sensing and Shaping series',
    'General enquiry'
  ];
  const errLine = (key) => fieldErrors[key] ? `<p class="np-err" role="alert">${escapeHtml(fieldErrors[key])}</p>` : '';
  const bodyHtml = `
    <h1 style="margin:0 0 12px;font-size:clamp(34px,4vw,52px);line-height:1.05;font-weight:650">Let’s talk.</h1>
    <p style="margin:0 0 32px;font-size:18px;line-height:1.5;color:#5B6270">Please check the highlighted details below and send again.</p>
    ${formError ? `<div role="alert" aria-live="polite" class="np-err" style="margin:0 0 28px;font-size:15px">${escapeHtml(formError)}</div>` : ''}
    <form method="POST" action="/.netlify/functions/contact" class="np-form" novalidate>
      <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Company website <input type="text" name="company_website" tabindex="-1" autocomplete="off" value=""></label></div>
      <div class="np-form-row">
        <div>
          <label class="np-label" for="nj-c-name">Your name</label>
          <input id="nj-c-name" class="np-field" type="text" name="name" maxlength="120" required value="${escapeHtml(values.name)}" aria-invalid="${fieldErrors.name ? 'true' : 'false'}">
          ${errLine('name')}
        </div>
        <div>
          <label class="np-label" for="nj-c-email">Email</label>
          <input id="nj-c-email" class="np-field" type="email" name="email" maxlength="254" required value="${escapeHtml(values.email)}" aria-invalid="${fieldErrors.email ? 'true' : 'false'}">
          ${errLine('email')}
        </div>
      </div>
      <div class="np-form-row">
        <div>
          <label class="np-label" for="nj-c-org">Organization</label>
          <input id="nj-c-org" class="np-field" type="text" name="organization" maxlength="160" required value="${escapeHtml(values.organization)}" aria-invalid="${fieldErrors.organization ? 'true' : 'false'}">
          ${errLine('organization')}
        </div>
        <div>
          <label class="np-label" for="nj-c-role">Role or title (optional)</label>
          <input id="nj-c-role" class="np-field" type="text" name="role" maxlength="120" value="${escapeHtml(values.role)}">
        </div>
      </div>
      <div class="np-form-half">
        <label class="np-label" for="nj-c-phone">Phone (optional)</label>
        <input id="nj-c-phone" class="np-field" type="tel" name="phone" maxlength="40" value="${escapeHtml(values.phone)}">
      </div>
      <div>
        <label class="np-label" for="nj-c-reason">What brings you here?</label>
        <select id="nj-c-reason" class="np-field np-select" name="reason" required aria-invalid="${fieldErrors.reason ? 'true' : 'false'}">
          <option value="" disabled ${!values.reason ? 'selected' : ''}>Choose one</option>
          ${reasons.map((r) => `<option value="${escapeHtml(r)}" ${values.reason === r ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('')}
        </select>
        ${errLine('reason')}
      </div>
      <div>
        <label class="np-label" for="nj-c-msg">What’s on your mind?</label>
        <textarea id="nj-c-msg" class="np-field np-textarea" name="message" rows="4" maxlength="1000" required aria-invalid="${fieldErrors.message ? 'true' : 'false'}">${escapeHtml(values.message)}</textarea>
        <p class="np-hint">A few sentences is plenty.</p>
        ${errLine('message')}
      </div>
      <div>
        <button type="submit" class="np-send-btn">SEND</button>
        <p class="np-form-note">We only use your details to reply to you.</p>
      </div>
    </form>`;
  return renderShell({ title: 'Let’s talk — Next Pattern Intel', bodyHtml });
}

function renderContactThanksHtml({ name, oksanaUrl, valentinUrl }) {
  const bodyHtml = `
    <div style="display:flex;flex-direction:column;gap:20px;padding:16px 0">
      <p class="np-label" style="margin:0">Note received</p>
      <h1 style="margin:0;font-size:clamp(30px,3.6vw,44px);line-height:1.1;font-weight:650">Thanks, ${escapeHtml(name)}. We’ve got your note.</h1>
      <p style="margin:0;max-width:54ch;font-size:18px;line-height:1.55;color:#5B6270">We’ll reply within two business days. You can also book a call with Oksana or Valentin.</p>
      ${renderBookingButtonsHtml(oksanaUrl, valentinUrl)}
      <p style="margin:12px 0 0"><a href="/" style="font-weight:600;color:#1F6F78;text-decoration:underline;text-underline-offset:4px">Back to home</a></p>
    </div>`;
  return renderShell({ title: 'Thank you — Next Pattern Intel', bodyHtml });
}

function renderRegisterErrorHtml({ values, fieldErrors = {}, formError = '', eventName }) {
  const errLine = (key) => fieldErrors[key] ? `<p class="np-err" role="alert">${escapeHtml(fieldErrors[key])}</p>` : '';
  const bodyHtml = `
    <p class="np-label" style="margin:0 0 10px">The Dialogue Series · Registration</p>
    <h1 style="margin:0 0 12px;font-size:clamp(32px,3.8vw,48px);line-height:1.05;font-weight:650">${escapeHtml(eventName)}</h1>
    <p style="margin:0 0 28px;font-size:17px;line-height:1.5;color:#5B6270">$1,800 plus HST per participant · February 8 or February 9, 2027 (one-day session) · <a href="https://www.google.com/maps/search/?api=1&query=Le+Germain+Hotel+Toronto" target="_blank" rel="noopener noreferrer" style="color:#1F6F78;font-weight:600">Le Germain Hotel, Toronto</a></p>
    ${formError ? `<div role="alert" aria-live="polite" class="np-err" style="margin:0 0 28px;font-size:15px">${escapeHtml(formError)}</div>` : ''}
    <form method="POST" action="/.netlify/functions/register" class="np-form" novalidate>
      <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Company website <input type="text" name="company_website" tabindex="-1" autocomplete="off" value=""></label></div>
      <fieldset style="margin:0;padding:0;border:none">
        <legend class="np-label" style="margin-bottom:12px">Preferred session date</legend>
        <div class="np-date-grid">
          <label class="np-date-opt"><input type="radio" name="sessionDate" value="February 8, 2027" required ${values.sessionDate === 'February 8, 2027' ? 'checked' : ''}><span>February 8, 2027</span></label>
          <label class="np-date-opt"><input type="radio" name="sessionDate" value="February 9, 2027" required ${values.sessionDate === 'February 9, 2027' ? 'checked' : ''}><span>February 9, 2027</span></label>
        </div>
        ${errLine('sessionDate')}
      </fieldset>
      <div class="np-form-row">
        <div>
          <label class="np-label" for="nj-r-name">Name</label>
          <input id="nj-r-name" class="np-field" type="text" name="name" maxlength="120" required value="${escapeHtml(values.name)}" aria-invalid="${fieldErrors.name ? 'true' : 'false'}">
          ${errLine('name')}
        </div>
        <div>
          <label class="np-label" for="nj-r-email">Email</label>
          <input id="nj-r-email" class="np-field" type="email" name="email" maxlength="254" required value="${escapeHtml(values.email)}" aria-invalid="${fieldErrors.email ? 'true' : 'false'}">
          ${errLine('email')}
        </div>
      </div>
      <div class="np-form-row">
        <div>
          <label class="np-label" for="nj-r-org">Organization</label>
          <input id="nj-r-org" class="np-field" type="text" name="organization" maxlength="160" required value="${escapeHtml(values.organization)}" aria-invalid="${fieldErrors.organization ? 'true' : 'false'}">
          ${errLine('organization')}
        </div>
        <div>
          <label class="np-label" for="nj-r-role">Role and title</label>
          <input id="nj-r-role" class="np-field" type="text" name="role" maxlength="120" required value="${escapeHtml(values.role)}" aria-invalid="${fieldErrors.role ? 'true' : 'false'}">
          ${errLine('role')}
        </div>
      </div>
      <div class="np-form-half">
        <label class="np-label" for="nj-r-phone">Phone (optional)</label>
        <input id="nj-r-phone" class="np-field" type="tel" name="phone" maxlength="40" value="${escapeHtml(values.phone)}">
      </div>
      <div>
        <label class="np-label" for="nj-r-msg">What’s top of mind for you?</label>
        <textarea id="nj-r-msg" class="np-field np-textarea" name="message" rows="4" maxlength="500" required aria-invalid="${fieldErrors.message ? 'true' : 'false'}">${escapeHtml(values.message)}</textarea>
        <p class="np-hint">A sentence or two is plenty.</p>
        ${errLine('message')}
      </div>
      <div>
        <button type="submit" class="np-send-btn">REGISTER</button>
        <p class="np-form-note">We only use your details to contact you about this event.</p>
      </div>
    </form>`;
  return renderShell({ title: `Register: ${eventName} — Next Pattern Intel`, bodyHtml });
}

module.exports = {
  renderBookingButtonsHtml,
  renderContactErrorHtml,
  renderContactThanksHtml,
  renderRegisterErrorHtml
};
